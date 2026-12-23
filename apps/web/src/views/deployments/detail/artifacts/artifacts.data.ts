export interface ArtifactRow {
  readonly id: string;
  readonly runId: string;
  readonly index: number | null;
  readonly label: string;
  readonly description: string;
  readonly mediaType: string;
  readonly outputFormat: string;
  readonly durationMs: number | null;
  readonly finishedAt: number | null;
  readonly filename: string;
  readonly edited: boolean;
}

const nonemptyString = z.string().refine((value) => value.trim().length > 0);
const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
const duration = z.number().finite().nonnegative().max(Number.MAX_SAFE_INTEGER);
const timestamp = z
  .number()
  .finite()
  .refine((value) => Number.isFinite(new Date(value * 1000).getTime()));
const artifactSchema = z.object({
  id: nonemptyString.optional(),
  utteranceId: nonemptyString.optional(),
  runId: nonemptyString,
  globalIndex: count.optional(),
  label: z.string().optional(),
  characterDisplay: z.string().optional(),
  description: z.string().optional(),
  text: z.string().optional(),
  mediaType: z
    .string()
    .regex(/^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i)
    .optional(),
  outputFormat: nonemptyString,
  durationMs: duration.nullish(),
  finishedAt: timestamp.nullish(),
  filename: nonemptyString,
  edited: z.boolean().optional(),
});
const responseSchema = z.object({
  artifacts: z.array(artifactSchema),
  total: count.optional(),
  canDelete: z.boolean().optional(),
  canExportZip: z.boolean().optional(),
});

export interface ArtifactsResponse {
  readonly artifacts: readonly ArtifactRow[];
  readonly total: number;
  readonly canDelete: boolean;
  readonly canExportZip: boolean;
}

export function normalizeArtifacts(payload: unknown): ArtifactsResponse {
  const parsed = responseSchema.safeParse(payload);
  if (!parsed.success) throw new Error("The artifact response is invalid.");
  const response = parsed.data;
  return {
    total: response.total ?? response.artifacts.length,
    canDelete: response.canDelete ?? true,
    canExportZip: response.canExportZip ?? true,
    artifacts: response.artifacts.map((row) => {
      const id = row.id ?? row.utteranceId;
      if (!id) throw new Error("An artifact is missing its ID.");
      const format = row.outputFormat.toLowerCase();
      const audioType = format === "mp3" ? "audio/mpeg" : `audio/${format}`;
      return {
        id,
        runId: row.runId,
        index: row.globalIndex ?? null,
        label: row.label ?? row.characterDisplay ?? row.filename,
        description: row.description ?? row.text ?? "",
        mediaType: row.mediaType ?? audioType,
        outputFormat: row.outputFormat,
        durationMs: row.durationMs ?? null,
        finishedAt: row.finishedAt ?? null,
        filename: row.filename,
        edited: row.edited ?? false,
      };
    }),
  };
}

export function buildArtifactPath(extensionId: string, deploymentId: string, suffix = ""): string {
  return `/api/v1/extensions/${encodeURIComponent(extensionId)}/deployments/${encodeURIComponent(deploymentId)}/artifacts${suffix}`;
}
import { z } from "zod";
