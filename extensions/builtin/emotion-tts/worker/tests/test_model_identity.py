"""Immutable cache identity is optional and never guessed from timestamps."""

import json
from types import SimpleNamespace

from emotion_tts_worker import model_identity
from emotion_tts_worker.model_loader import REQUIRED_FILES, probe_model_dir


def test_missing_weights_do_not_claim_immutable_identity(tmp_path):
    (tmp_path / "manifest.json").write_text(json.dumps({"files": ["gpt.pth"]}))
    assert model_identity.cache_model_version(tmp_path, tmp_path / "qwen", "indextts-2") is None


def test_cache_identity_separates_snapshot_and_upstream_revisions(tmp_path, monkeypatch):
    package = {"vcs_info": {"commit_id": "a" * 40}}
    monkeypatch.setattr(model_identity.metadata, "distribution", lambda _: SimpleNamespace(
        read_text=lambda _: json.dumps(package),
    ))
    for filename in REQUIRED_FILES:
        (tmp_path / filename).write_bytes(b"initial")
    first = model_identity.cache_model_version(tmp_path, tmp_path / "qwen", "indextts-2")
    (tmp_path / "gpt.pth").write_bytes(b"changed")
    second = model_identity.cache_model_version(tmp_path, tmp_path / "qwen", "indextts-2")
    package["vcs_info"]["commit_id"] = "d" * 40
    third = model_identity.cache_model_version(tmp_path, tmp_path / "qwen", "indextts-2")
    assert len({first, second, third}) == 3 and None not in {first, second, third}
    monkeypatch.setattr(model_identity, "RENDER_REVISION", "next-renderer")
    assert model_identity.cache_model_version(tmp_path, tmp_path / "qwen", "indextts-2") != third


def test_identity_includes_external_qwen_and_auxiliary_weights(tmp_path):
    root = tmp_path / "speech"
    root.mkdir()
    for filename in REQUIRED_FILES:
        (root / filename).write_bytes(b"initial")
    qwen = tmp_path / "qwen"
    qwen.mkdir()
    weights = qwen / "model.safetensors"
    weights.write_bytes(b"first")
    first = model_identity.cache_model_version(root, qwen, "indextts-2")
    weights.write_bytes(b"other")
    second = model_identity.cache_model_version(root, qwen, "indextts-2")
    auxiliary = root / "hf_cache"
    auxiliary.mkdir()
    (auxiliary / "semantic.pth").write_bytes(b"semantic")
    third = model_identity.cache_model_version(root, qwen, "indextts-2")
    assert len({first, second, third}) == 3


def test_adapter_hashes_only_once_per_loaded_model(tmp_path, monkeypatch):
    from emotion_tts_worker.indextts_adapter import AdapterSettings, IndexTtsAdapter

    calls = []
    monkeypatch.setattr(model_identity, "cache_model_version", lambda *_: calls.append(True) or "content-id")
    adapter = IndexTtsAdapter(AdapterSettings(str(tmp_path)))
    assert adapter.model_version_for_cache() is None and calls == []
    adapter._model = SimpleNamespace()
    assert adapter.model_version_for_cache() == "content-id"
    assert adapter.model_version_for_cache() == "content-id"
    assert calls == [True]


def test_identity_tracks_materialized_auxiliaries_and_reloaded_weights(tmp_path, monkeypatch, capfd):
    from emotion_tts_worker import _indextts_compat, indextts_adapter
    from emotion_tts_worker.indextts_adapter import AdapterSettings, IndexTtsAdapter
    from emotion_tts_worker.warm import WARM_DONE

    for filename in REQUIRED_FILES:
        (tmp_path / filename).write_bytes(b"initial")
    WARM_DONE.set()
    auxiliary = tmp_path / "hf_cache" / "semantic.pth"
    hash_calls = []
    original_hash = model_identity.cache_model_version

    def identity(*args):
        assert auxiliary.is_file()
        hash_calls.append(True)
        return original_hash(*args)

    def constructor(**_):
        auxiliary.parent.mkdir(exist_ok=True)
        auxiliary.write_bytes(b"materialized during model construction")
        return SimpleNamespace()

    monkeypatch.setattr(model_identity, "cache_model_version", identity)
    monkeypatch.setattr(_indextts_compat, "patch_indextts_text_normalizer", lambda: None)
    monkeypatch.setattr(indextts_adapter.importlib, "import_module", lambda _: SimpleNamespace(IndexTTS2=constructor))
    monkeypatch.setattr(indextts_adapter, "_cuda_allocated_bytes", lambda _: 0)
    monkeypatch.setattr(indextts_adapter, "_cuda_empty_cache", lambda: None)
    adapter = IndexTtsAdapter(AdapterSettings(str(tmp_path), use_cuda_kernel=False))
    assert adapter.model_version_for_cache() is None
    assert not auxiliary.exists() and hash_calls == []
    adapter.ensure_model()
    first = adapter.model_version_for_cache()
    adapter.ensure_model()
    assert first is not None and hash_calls == [True]
    adapter.unload()
    assert adapter.model_version_for_cache() is None
    (tmp_path / "gpt.pth").write_bytes(b"replacement checkpoint")
    adapter.ensure_model()
    assert adapter.model_version_for_cache() != first
    assert hash_calls == [True, True]


def test_speech_only_2_0_install_does_not_require_qwen(tmp_path):
    for filename in REQUIRED_FILES:
        (tmp_path / filename).touch()
    assert probe_model_dir(str(tmp_path), "indextts-2").present
    assert not probe_model_dir(str(tmp_path), "indextts-2", include_qwen=True).present
