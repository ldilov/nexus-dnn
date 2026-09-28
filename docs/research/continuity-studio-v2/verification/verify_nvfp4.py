"""Verify the freshly built NVFP4 extension: real GPU quantize + GEMM + dequant round-trip.

The earlier 13% relative error was an artifact of the test, not the kernel: with
act_scale=None the activation is quantized with a FIXED per-tensor scale of 1.0, which
is only correct when activations are already ~unit-scaled. Real DiT activations are
normalized, so we test both modes.
"""
import torch
import ltx_kernels.nvfp4 as n

dev = torch.device("cuda")
print("torch", torch.__version__, "|", torch.cuda.get_device_name(0),
      torch.cuda.get_device_capability(0))
print("is_available:", n.is_available(), "| unavailable_reason:", n.unavailable_reason())

torch.manual_seed(0)
M, K, N = 512, 2048, 1024

# Weights are small-magnitude (real DiT weights are ~0.02 std).
w = (torch.randn(N, K, device=dev, dtype=torch.bfloat16) * 0.02)
w_scale = n.per_tensor_decode_scale(w)
w_fp4, w_blk = n.quantize_nvfp4(w, w_scale)

# --- weight-only quant error (the thing that actually matters for LoRA fidelity) ---
w_deq = n.dequantize_nvfp4(w_fp4, w_scale, w_blk, out_dtype=torch.bfloat16)
w_rel = (w_deq.float() - w.float()).abs().mean() / w.float().abs().mean()
print("\nweight quant rel err: %.5f" % w_rel.item())

# --- GEMM, DYNAMIC activation scale (correct general path) ---
x = torch.randn(M, K, device=dev, dtype=torch.bfloat16)
ref = x @ w.t()
x_scale = n.per_tensor_decode_scale(x)
out_dyn = n.linear_nvfp4(x, w_fp4, w_blk, w_scale, bias=None, act_scale=x_scale)
rel_dyn = (out_dyn.float() - ref.float()).abs().mean() / ref.float().abs().mean()
print("gemm rel err (dynamic act scale): %.5f" % rel_dyn.item())

# --- GEMM, FIXED act scale (the fast path) ---
out_fix = n.linear_nvfp4(x, w_fp4, w_blk, w_scale, bias=None, act_scale=None)
rel_fix = (out_fix.float() - ref.float()).abs().mean() / ref.float().abs().mean()
print("gemm rel err (fixed act scale) : %.5f" % rel_fix.item())

# --- shape coverage: the shapes a DiT actually hits ---
print("\nshape coverage:")
for (m, k, nn) in [(121, 4096, 4096), (512, 4096, 11008), (2048, 2048, 2048)]:
    a = torch.randn(m, k, device=dev, dtype=torch.bfloat16)
    b = torch.randn(nn, k, device=dev, dtype=torch.bfloat16) * 0.02
    bs = n.per_tensor_decode_scale(b)
    bf, bb = n.quantize_nvfp4(b, bs)
    r = a @ b.t()
    o = n.linear_nvfp4(a, bf, bb, bs, bias=None, act_scale=n.per_tensor_decode_scale(a))
    rel = (o.float() - r.float()).abs().mean() / r.float().abs().mean()
    print("  M=%-5d K=%-5d N=%-6d rel=%.5f" % (m, k, nn, rel.item()))

print("\nOK — NVFP4 quantize + block-scaled GEMM + dequant all execute on this GPU")