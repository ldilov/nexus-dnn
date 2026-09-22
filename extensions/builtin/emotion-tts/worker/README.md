# emotion-tts-worker

IndexTTS-2 synthesis worker for the EmotionTTS Nexus extension (spec 031).
Speaks JSON-RPC/NDJSON over stdio to the host-side Rust shim.

Managed by `uv` and built by `hatchling`. Not intended to be installed
manually — the host Extension Dependency Installer (spec 035) provisions
the embedded interpreter and runs `uv sync` against this project.

## Storyboard phrase rendering

Storyboard keeps one passage/job and submits `speech_render_policy: "phrases-v1"`.
The worker makes a separate synthesis copy, converts prose dashes to pause punctuation,
and splits it at sentence, clause, word or CJK character boundaries. The selected
tokenizer counts normalized text; the default budget is 80 tokens, configurable from
40 to 120. Pronunciation annotations remain intact. Original text is preserved.

Phrases run sequentially with the same speaker, emotion and intensity. Text emotion
is resolved once for the whole passage. Completed phrase audio moves to CPU memory,
then is assembled with boundary pauses and published as one file using atomic replace.
Cancellation, model failure or speech-token truncation never publishes a partial file.
The entire inference call runs without gradient tracking, including reference conditioning.

`num_beams` accepts integers 5–10, defaults to 10, and is never lowered automatically.
Other speech requests default to `legacy-v1`, which retains one upstream inference call.
Both policies normalize prose dashes; numeric ranges, negative numbers and hyphenated
words are preserved. The policy and normalization revision participate in the cache key.

## Experimental IndexTTS-2.5

The UI checkbox **Use IndexTTS-2.5 (experimental)** persists the deployment's
`modelFamily: "indextts-2-5"`. Existing/default deployments use `indextts-2`.
Changing models while work is queued or running is rejected. The next run acquires
the selected engine and checks its handshake identity before cache lookup.

The explicit **Download IndexTTS-2.5** button queues its eight required files in one
model-store job. Wait for installation to finish before generating. Toggling the
checkbox does not download anything. First start may download supporting models.
Failed or missing 2.5 installations never fall back to 2.0 silently. Languages exposed
are EN, ZH, JA and ES; unsupported language tags fail before synthesis. Spanish
number/date normalization additionally requires the optional upstream NeMo normalizer.

2.0 loads `indextts.infer_v2.IndexTTS2` with FP16; 2.5 loads
`indextts.infer_v2_5.IndexTTS2` with BF16. Qwen emotion guidance is optional in 2.5;
text-emotion requests reuse installed 2.0 Qwen weights when present, otherwise return
an explicit error. Vector/audio emotion does not require Qwen in 2.5.

Both engines use upstream revision `ee40fa7d6c6b8a2c7f06105f9f1e65775b74868c`.
The lock requires Python 3.11, NumPy 2.2.6 and compatible OpenCV 4.10, retaining
Torch/Torchaudio 2.11 and TorchCodec 0.14 CUDA 13 wheels. Updating the worker package
environment is required before selecting 2.5; changing source files alone does not
upgrade an already installed environment.

Phrase budgets limit each inference request, but are not a measured VRAM guarantee.
Validate long-passage peak dedicated/shared memory, runtime and audible joins on the
target GPU, especially at 10 beams and strong emotion.
