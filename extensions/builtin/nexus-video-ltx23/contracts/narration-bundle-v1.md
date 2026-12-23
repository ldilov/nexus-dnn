# Narration bundle v1

A producer of speech hands a finished run to an editor through this data contract. Neither side knows the other: no shared code, extension id or route name.

## ZIP file

| Entry | Content |
|---|---|
| `manifest.json` | UTF-8 JSON at the top level |
| `audio/<filename>` | One audio file per finished passage: WAV, MP3, FLAC, Ogg or M4A |

The importer ignores every other entry and every unlisted field.

```typescript
type NarrationManifest = { entries: {
  global_index: number;      // spoken order, ascending
  status: string;            // only "completed" is imported
  text?: string | null;      // caption text; empty means no caption
  filename?: string | null;  // plain name inside audio/, without path syntax
}[] };
```

`character_display` and `duration_ms` may be present. They are not used: timing comes from the decoded audio.

## Import result

- Completed passages with an `audio/` file are joined in `global_index` order into one 48 kHz mono sound, with 0.25 s of silence between them.
- The asset carries `narration = { cues: {start,end,text}[], passage_count, skipped_count }`. Times are exact rationals in seconds from the start of the sound.
- Entries that are not completed, or whose audio is absent, count as skipped. A bundle with no usable passage fails.

| Limit | Value |
|---|---|
| Files, and manifest entries | 5,000 |
| Manifest / caption text | 8 MiB / 1 MiB |
| One audio file / all audio, uncompressed | 512 MiB / 2 GiB |
| Compression ratio of entries above 1 MiB | 200:1 |
| Joined duration | 60 minutes |

A listed name with `/`, `\`, `:`, a control character, `.` or `..` fails the import. Entry paths never become file names on disk. ZIP64 archives are refused.

## Browser handoff

The producer writes one JSON record to `localStorage` under `nexus:handoff:narration-bundle.v1`:

```typescript
type NarrationHandoff = { version: 1; url: string; title: string; createdAt: string /* ISO 8601 */ };
```

- `url` is a same-origin path to the ZIP. It must begin `/api/v1/extensions/` and use only unreserved URL characters. A scheme, `//`, `.`/`..` segments, percent-encoding, a backslash or a fragment makes the record invalid.
- A newer record replaces an older one.
- The consumer removes the record only after a successful import or when the user dismisses it, so it survives a page refresh.
