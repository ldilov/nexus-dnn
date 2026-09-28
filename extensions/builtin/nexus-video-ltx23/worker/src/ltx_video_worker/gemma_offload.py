"""Bounded-VRAM placement for the Gemma text encoder.

Only the embeddings, final norm and the first N decoder layers live on the GPU;
the other layers stream from host RAM through accelerate hooks during the one
encode forward. Weights move, numerics do not.
"""

from __future__ import annotations

from typing import Any

ALL_RESIDENT = -1
DEFAULT_BUDGET_BYTES = 6 * 1024**3


def module_bytes(module: Any) -> int:
    tensors = list(module.parameters()) + list(module.buffers())
    return sum(t.numel() * t.element_size() for t in tensors)


def find_decoder_layers(model: Any) -> list[Any]:
    """The heaviest `ModuleList` in the model is the decoder stack."""
    import torch

    lists = [m for m in model.modules() if isinstance(m, torch.nn.ModuleList) and len(m) > 1]
    if not lists:
        raise RuntimeError("gemma_offload: no decoder layer stack found")
    return list(max(lists, key=module_bytes))


def default_resident_layers(
    layer_bytes: int,
    other_bytes: int,
    n_layers: int,
    budget_bytes: int = DEFAULT_BUDGET_BYTES,
) -> int:
    """Layers that fit the budget after non-layer weights and one streaming layer."""
    per_layer = max(layer_bytes // max(n_layers, 1), 1)
    room = budget_bytes - other_bytes - per_layer
    return max(0, min(n_layers, room // per_layer))


def _to_device(module: Any, device: Any) -> None:
    for t in list(module.parameters()) + list(module.buffers()):
        t.data = t.data.to(device)


def place_encoder(encoder: Any, device: Any, resident_layers: int | None) -> int:
    """Place `encoder`; returns the resident layer count (all layers if -1).

    Streamed weights stay pageable, not pinned: the CPU copy is the only copy,
    and pinning 24 GB of a 96 GB host costs more than the transfer saves.
    """
    from accelerate.hooks import AlignDevicesHook, add_hook_to_module

    layers = find_decoder_layers(encoder)
    if resident_layers is None:
        layer_bytes = sum(module_bytes(layer) for layer in layers)
        other = module_bytes(encoder) - layer_bytes
        resident_layers = default_resident_layers(layer_bytes, other, len(layers))
    if resident_layers < 0 or resident_layers >= len(layers):
        _to_device(encoder, device)
        return len(layers)

    streaming = layers[resident_layers:]
    streaming_ids = {id(t) for layer in streaming for t in layer.parameters()}
    for t in list(encoder.parameters()):
        if id(t) not in streaming_ids:
            t.data = t.data.to(device)
    streaming_bufs = {id(b) for layer in streaming for b in layer.buffers()}
    for buf in list(encoder.buffers()):
        if id(buf) not in streaming_bufs:
            buf.data = buf.data.to(device)
    for layer in streaming:
        add_hook_to_module(
            layer,
            AlignDevicesHook(
                execution_device=device,
                offload=True,
                io_same_device=True,
                offload_buffers=True,
                place_submodules=True,
            ),
            append=True,
        )
    return resident_layers


def release_encoder(encoder: Any) -> None:
    """Detach every offload hook so nothing keeps the encoder's weights alive."""
    from accelerate.hooks import remove_hook_from_module

    for layer in find_decoder_layers(encoder):
        remove_hook_from_module(layer, recurse=True)
