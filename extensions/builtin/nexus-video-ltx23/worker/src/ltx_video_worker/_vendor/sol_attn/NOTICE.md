# Sol-Attn (vendored subset)

- Source: https://github.com/NVlabs/Sana, branch `sol-engine`,
  commit `b4f23614124de8333141ca08ecf847b81db8dd5b`, `techniques/sparse_backends/sol_attn`
- License: Apache-2.0 (see `LICENSE`)
- Included: the Triton forward kernel and its preprocessing. The CuTe DSL and Metal kernels are not.
- Changes: `interface.py` keeps only `_validate_inputs` and `_sink_block_range`;
  `triton_ref/fwd.py` imports it relatively.
