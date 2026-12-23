import type { RuntimeHealth } from "./runtime_client";

const MIB_PER_GIB = 1024;

export function gpuWarning(health: RuntimeHealth | null): string | null {
  if (!health?.gpu?.isLow) {
    return null;
  }
  const free = (health.gpu.freeMib / MIB_PER_GIB).toFixed(1);
  const total = (health.gpu.totalMib / MIB_PER_GIB).toFixed(1);
  return `Only ${free} of ${total} GB GPU memory is free. Speech may run many times slower. Close games and other apps that use the GPU.`;
}
