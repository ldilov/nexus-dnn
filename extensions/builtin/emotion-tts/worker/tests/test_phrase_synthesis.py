"""Exercise the adapter boundary without loading GPU weights."""

from __future__ import annotations

import re
import sys
import warnings
from pathlib import Path
from types import SimpleNamespace

import numpy as np
import pytest
import soundfile as sf

from emotion_tts_worker.cancellation import CancelToken
from emotion_tts_worker.indextts_adapter import AdapterSettings, IndexTtsAdapter, SynthesisSegment
from emotion_tts_worker.model_loader import REQUIRED_FILES_2_5, probe_model_dir


@pytest.fixture
def rig(tmp_path):
    voice = tmp_path / "voice.wav"
    voice.write_bytes(b"reference")
    adapter = IndexTtsAdapter(AdapterSettings(str(tmp_path)))
    calls = []

    def infer(**kwargs):
        import torch

        assert not torch.is_grad_enabled()
        calls.append(kwargs)
        return 1000, np.full((100, 1), 8192, dtype=np.int16)

    adapter._model = SimpleNamespace(
        infer=infer, tokenizer=SimpleNamespace(tokenize=lambda text: text.split()),
    )
    segment = SynthesisSegment(
        "passage-1", 0, "First thought — with feeling. Second thought.", str(voice),
        str(tmp_path / "output.wav"), "emotion_vector", emotion_vector=[0.1] * 8,
        emotion_alpha=0.65,
        generation={"speech_render_policy": "phrases-v1", "num_beams": 7, "max_text_tokens_per_segment": 40,
                    "text_normalization_revision": "prose-dashes-v1"},
    )
    return adapter, segment, calls


def test_passage_assembles_once_with_fixed_conditioning(rig):
    adapter, segment, calls = rig
    original = segment.text
    result = adapter.synthesise(segment, "req")
    assert result.status == "completed"
    assert [call["text"] for call in calls] == ["First thought, with feeling.", "Second thought."]
    assert segment.text == original
    assert all(call["num_beams"] == 7 and call["emo_alpha"] == 0.65 for call in calls)
    assert all(call["emo_vector"] == [0.1] * 8 for call in calls)
    assert all(call["spk_audio_prompt"] == segment.speaker_audio_abs for call in calls)
    assert all("speech_render_policy" not in call and "lang" not in call for call in calls)
    assert all("text_normalization_revision" not in call for call in calls)
    wave, rate = sf.read(result.output_path_abs)
    assert rate == 1000 and len(wave) == 440
    assert result.duration_ms == 440 and result.sample_rate == 1000


def test_page_is_bounded_without_losing_words(rig):
    adapter, segment, calls = rig
    segment.text = " ".join(f"word{i}" for i in range(500))
    assert adapter.synthesise(segment, "req").status == "completed"
    assert len(calls) > 10
    assert all(len(call["text"].split()) <= 40 for call in calls)
    assert " ".join(call["text"] for call in calls) == segment.text


@pytest.mark.parametrize("beams", [5, 6, 7, 8, 9, 10])
def test_requested_beams_reach_model_unchanged(rig, beams):
    adapter, segment, calls = rig
    segment.generation["num_beams"] = beams
    assert adapter.synthesise(segment, "req").status == "completed"
    assert all(call["num_beams"] == beams for call in calls)


@pytest.mark.parametrize("beams", [3, 4, 11, 5.5, "7", True])
def test_invalid_beams_fail_before_inference(rig, beams):
    adapter, segment, calls = rig
    segment.generation["num_beams"] = beams
    result = adapter.synthesise(segment, "req")
    assert result.status == "failed" and "num_beams" in result.failure_detail
    assert calls == []


def test_legacy_workflow_is_single_call_and_drops_language(rig):
    adapter, segment, calls = rig
    segment.generation = {"lang": "EN"}
    assert adapter.synthesise(segment, "req").status == "completed"
    assert len(calls) == 1 and calls[0]["num_beams"] == 10
    assert "lang" not in calls[0]


def test_qwen_runs_once_for_whole_passage(rig):
    adapter, segment, calls = rig
    prompts = []
    adapter._model.qwen_emo = SimpleNamespace(inference=lambda text: prompts.append(text) or {str(i): 0.1 for i in range(8)})
    segment.emotion_mode = "qwen_template"
    segment.emotion_qwen_template = "Calm throughout: {seg}"
    assert adapter.synthesise(segment, "req").status == "completed"
    assert prompts == ["Calm throughout: " + segment.text]
    assert all("use_emo_text" not in call and call["emo_alpha"] == 0.65 for call in calls)


@pytest.mark.parametrize("kind", ["cancel", "truncated", "failed", "rate"])
def test_partial_passage_never_replaces_existing_output(rig, kind):
    from pathlib import Path

    adapter, segment, calls = rig
    target = Path(segment.output_target_abs)
    target.write_bytes(b"old successful output")
    token = CancelToken()
    token.bind("req")

    def infer(**kwargs):
        calls.append(kwargs)
        if kind == "cancel":
            token.cancel("req")
        if len(calls) == 2:
            if kind == "truncated":
                warnings.warn("WARN: generation stopped due to exceeding `max_mel_tokens` (3000).", RuntimeWarning, stacklevel=2)
            if kind == "failed":
                raise RuntimeError("out of memory")
        return (2000 if kind == "rate" and len(calls) == 2 else 1000), np.zeros(100, np.int16)

    adapter._model.infer = infer
    result = adapter.synthesise(segment, "req", token)
    assert result.status == ("cancelled" if kind == "cancel" else "failed")
    assert target.read_bytes() == b"old successful output"
    assert not list(target.parent.glob("*.tmp.wav"))


def test_2_5_has_distinct_required_weights_and_optional_qwen(tmp_path):
    for name in REQUIRED_FILES_2_5:
        (tmp_path / name).touch()
    assert probe_model_dir(str(tmp_path), "indextts-2-5").present
    assert not probe_model_dir(str(tmp_path), "indextts-2").present
    (tmp_path / "codec.pth").unlink()
    assert "codec.pth" in probe_model_dir(str(tmp_path), "indextts-2-5").missing_files


def test_2_5_has_explicit_language_and_separate_identity(rig):
    adapter, segment, _ = rig
    adapter._model_family = "indextts-2-5"
    assert adapter._build_infer_kwargs(segment)["lang"] == "EN"
    segment.generation["lang"] = "JA"
    assert adapter._build_infer_kwargs(segment)["lang"] == "JA"


def test_unknown_family_cannot_fall_back(tmp_path):
    with pytest.raises(ValueError, match="unsupported model family"):
        IndexTtsAdapter(AdapterSettings(str(tmp_path)), model_family="typo")


def test_cancelled_phrase_emits_no_success_notification(rig):
    from emotion_tts_worker.indextts_adapter import SegmentOutcome
    from emotion_tts_worker.synthesis import SynthesisService

    adapter, segment, _ = rig
    adapter.synthesise = lambda *_: SegmentOutcome(segment.segment_id, "cancelled")
    events = []
    service = SynthesisService(adapter, events.append, CancelToken())
    result = service._process_batch("req", {}, [segment], priority=False)
    assert result["status"] == "cancelled"
    assert all(event["method"] != "segment_completed" for event in events)


@pytest.mark.parametrize("family, module, precision", [
    ("indextts-2", "indextts.infer_v2", "use_fp16"),
    ("indextts-2-5", "indextts.infer_v2_5", "use_bf16"),
])
def test_selected_family_constructs_correct_engine(tmp_path, monkeypatch, capfd, family, module, precision):
    from emotion_tts_worker import _indextts_compat, indextts_adapter
    from emotion_tts_worker.warm import WARM_DONE

    WARM_DONE.set()
    imports = []
    arguments = []
    monkeypatch.setattr(_indextts_compat, "patch_indextts_text_normalizer", lambda: None)

    def importer(name):
        imports.append(name)
        return SimpleNamespace(IndexTTS2=lambda **kwargs: arguments.append(kwargs) or SimpleNamespace())

    monkeypatch.setattr(indextts_adapter.importlib, "import_module", importer)
    adapter = IndexTtsAdapter(AdapterSettings(str(tmp_path), use_cuda_kernel=False), model_family=family)
    adapter.ensure_model()
    assert imports == [module]
    assert f"imported {module}.IndexTTS2 — about to construct" in capfd.readouterr().err
    assert arguments[0][precision] is True
    assert arguments[0]["model_dir"] == str(tmp_path)
    assert arguments[0]["use_qwen_emo"] is False


@pytest.mark.parametrize("family", ["indextts-2", "indextts-2-5"])
@pytest.mark.asyncio
async def test_real_handshake_matches_rust_family_contract(rig, family):
    from emotion_tts_worker.handlers import register_phase4_handlers
    from emotion_tts_worker.main import Worker

    adapter, _, _ = rig
    adapter._model_family = family
    worker = Worker()
    register_phase4_handlers(worker, adapter=adapter)
    result = await worker._handlers["handshake"]({"protocol_version": "1.0"})
    assert result["model_family_id"] == family
    assert result["model_identity_version"] == 1


def test_2_5_missing_qwen_fails_explicitly(rig):
    adapter, _, _ = rig
    adapter._model_family = "indextts-2-5"
    with pytest.raises(ValueError, match="Qwen emotion weights"):
        adapter._ensure_qwen()


@pytest.fixture
def experimental_rig(rig, monkeypatch):
    adapter, segment, calls = rig
    stages = []
    encoded = []

    def normalize(text):
        stages.append("normalize")
        return text.replace("7", "seven")

    def nemo(text, lang):
        stages.append(f"nemo:{lang}")
        return text.replace("7", "nana" if lang == "ja" else "siete")

    def annotations(text):
        stages.append("annotations")
        return re.sub(r"<[^|>]+\|([^>]+)>", lambda match: f"<|SPECIAL_TOKEN_1|>{match[1].upper()}<|SPECIAL_TOKEN_1|>", text)

    def japanese(text):
        stages.append("japanese")
        return text.replace("あ", "ア").replace("SPECIAL_TOKEN_1", "special_token_1")

    def encode(text, *, allowed_special):
        assert allowed_special == "all"
        encoded.append(text)
        return re.findall(r"<\|[^|]+\|>|[^\s]", text)

    monkeypatch.setitem(sys.modules, "indextts.infer_v2_5", SimpleNamespace(
        nemo_text_normalize=nemo, apply_pronunciation_annotations=annotations,
    ))
    adapter._model_family = "indextts-2-5"
    adapter._model.text_process = SimpleNamespace(
        clean_pattern=re.compile("@"), char_rep_map={"@": " "}, normalize=normalize,
    )
    adapter._model.ja_text_process = SimpleNamespace(process_ja_text=japanese)
    adapter._model.tokenizer = SimpleNamespace(encode=encode)

    def infer_generator(**kwargs):
        yield adapter._model.infer(**kwargs)

    adapter._model.infer_generator = infer_generator
    return adapter, segment, calls, stages, encoded


@pytest.mark.parametrize("value", [0, -0.1, float("nan"), float("inf"), "0.8", True])
def test_invalid_temperature_fails_before_model_load(rig, value):
    adapter, segment, calls = rig
    segment.generation["temperature"] = value
    result = adapter.synthesise(segment, "req")
    assert result.status == "failed" and "finite positive" in result.failure_detail
    assert not calls


def test_experimental_bounded_path_bypasses_low_vram_wrapper(experimental_rig):
    adapter, segment, calls, _, _ = experimental_rig
    segment.text = " ".join(["a"] * 25) + " <go|G OW>"
    segment.generation["max_text_tokens_per_segment"] = 80
    upstream_infer = adapter._model.infer
    closed = []

    def generator(**kwargs):
        try:
            yield upstream_infer(**kwargs)
        finally:
            closed.append(True)

    def forbidden(**_):
        raise AssertionError("Low-VRAM wrapper must not receive a preplanned phrase")

    adapter._model.low_vram = True
    adapter._model.infer_generator = generator
    adapter._model.infer = forbidden
    assert adapter.synthesise(segment, "req").status == "completed"
    assert len(calls) == 1 and calls[0]["text"] == segment.text
    assert calls[0]["stream_return"] is False and closed == [True]


def test_cancel_winning_before_publication_keeps_previous_file(rig, monkeypatch):
    from emotion_tts_worker.phrase_audio import PhraseAudioWriter

    adapter, segment, _ = rig
    token = CancelToken()
    token.bind("req")
    target = Path(segment.output_target_abs)
    target.write_bytes(b"previous")
    original_finish = PhraseAudioWriter.finish

    def finish(audio):
        original_finish(audio)
        assert token.cancel("req")

    monkeypatch.setattr(PhraseAudioWriter, "finish", finish)
    assert adapter.synthesise(segment, "req", token).status == "cancelled"
    assert target.read_bytes() == b"previous"
    assert not list(target.parent.glob(".*.tmp.wav"))


def test_final_publication_winning_rejects_late_cancel(rig, monkeypatch):
    import threading

    adapter, segment, _ = rig
    token = CancelToken()
    token.bind("req")
    entered = threading.Event()
    attempted = threading.Event()
    accepted = []
    original_replace = Path.replace

    def cancel():
        assert entered.wait(5)
        attempted.set()
        accepted.append(token.cancel("req"))

    def replace(path, target):
        entered.set()
        assert attempted.wait(5)
        return original_replace(path, target)

    monkeypatch.setattr(Path, "replace", replace)
    thread = threading.Thread(target=cancel)
    thread.start()
    result = adapter.synthesise(segment, "req", token)
    thread.join(5)
    assert not thread.is_alive()
    assert result.status == "completed" and accepted == [False]
    assert not token.is_cancelled() and Path(segment.output_target_abs).is_file()


def test_batch_remains_cancellable_after_first_published_segment(rig):
    from dataclasses import replace
    from emotion_tts_worker.synthesis import SynthesisService

    adapter, segment, calls = rig
    second = replace(segment, segment_id="second", output_target_abs=segment.output_target_abs + ".second.wav")
    token = CancelToken()
    events = []

    def emit(event):
        events.append(event)
        if event["method"] == "segment_completed":
            assert token.cancel("req")

    service = SynthesisService(adapter, emit, token)
    result = service._process_batch("req", {}, [segment, second], priority=False)
    assert result["status"] == "partial"
    assert [item["status"] for item in result["segments"]] == ["completed", "cancelled"]
    assert len(calls) == 2 and not Path(second.output_target_abs).exists()


@pytest.mark.parametrize("extension", ["wav", "flac"])
def test_phrase_writer_streams_stereo_and_smooths_only_bounded_edges(rig, extension):
    adapter, segment, _ = rig
    segment.output_target_abs = str(Path(segment.output_target_abs).with_suffix("." + extension))
    segment.generation["output_channels"] = 2
    result = adapter.synthesise(segment, "req")
    assert result.status == "completed"
    wave, _ = sf.read(result.output_path_abs, always_2d=True)
    assert wave.shape == (440, 2) and np.array_equal(wave[:, 0], wave[:, 1])
    assert wave[0, 0] == wave[99, 0] == wave[340, 0] == wave[-1, 0] == 0
    assert wave[50, 0] == 0.25
    segment.generation["speech_render_policy"] = "legacy-v1"
    result = adapter.synthesise(segment, "req")
    wave, _ = sf.read(result.output_path_abs)
    assert np.all(wave == 0.25)


@pytest.mark.parametrize("lang", ["EN", "ZH", "JA", "ES"])
@pytest.mark.parametrize("normalization", [True, False])
def test_experimental_planning_and_synthesis_follow_selected_language(experimental_rig, lang, normalization):
    adapter, segment, calls, stages, encoded = experimental_rig
    segment.text = "Say@7 <go|G OW> あ"
    segment.generation.update(lang=lang, text_normalization=normalization)
    kwargs = adapter._build_infer_kwargs(segment)
    phrases = adapter._plan(segment.text, kwargs)
    number = {"EN": "seven", "ZH": "seven", "JA": "nana", "ES": "SIETE"}[lang] if normalization else "7"
    expected = f"<|{lang.lower()}|> {'SAY' if lang == 'ES' else 'say'} {number} <|SPECIAL_TOKEN_1|>G OW<|SPECIAL_TOKEN_1|> {'ア' if lang == 'JA' else 'あ'}"
    assert encoded[-1] == expected
    assert len(phrases) == 1 and phrases[0].text == segment.text
    assert phrases[0].token_count == len(re.findall(r"<\|[^|]+\|>|[^\s]", expected)) + 1
    assert ("normalize" in stages) is (normalization and lang in {"EN", "ZH"})
    assert any(stage.startswith("nemo:") for stage in stages) is (normalization and lang in {"JA", "ES"})
    assert ("japanese" in stages) is (lang == "JA")
    assert adapter.synthesise(segment, "req").status == "completed"
    assert len(calls) == 1 and calls[0]["text"] == segment.text
    assert calls[0]["lang"] == lang and calls[0]["text_normalization"] is normalization


@pytest.mark.parametrize("lang", ["EN", "ZH", "JA", "ES"])
def test_experimental_budget_accounts_for_prefix_and_trailing_token(experimental_rig, lang):
    adapter, segment, calls, _, _ = experimental_rig
    segment.text = " ".join(["abc"] * 20)
    segment.generation.update(lang=lang, max_text_tokens_per_segment=41)
    kwargs = adapter._build_infer_kwargs(segment)
    phrases = adapter._plan(segment.text, kwargs)
    assert [phrase.token_count for phrase in phrases] == [41, 23]
    assert " ".join(phrase.text for phrase in phrases) == segment.text
    assert adapter.synthesise(segment, "req").status == "completed"
    assert [call["text"] for call in calls] == [phrase.text for phrase in phrases]
    kwargs["max_text_tokens_per_segment"] = 40
    assert [phrase.token_count for phrase in adapter._plan(segment.text, kwargs)] == [38, 26]


def test_experimental_unbreakable_word_reserves_both_overhead_tokens(experimental_rig):
    from emotion_tts_worker.speech_text import UnbreakablePhraseError

    adapter, segment, _, _, _ = experimental_rig
    kwargs = adapter._build_infer_kwargs(segment)
    assert adapter._plan("x" * 38, kwargs)[0].token_count == 40
    with pytest.raises(UnbreakablePhraseError):
        adapter._plan("x" * 39, kwargs)


@pytest.mark.parametrize("lang", ["ZHEN", "zhen"])
def test_experimental_rejects_unregistered_zhen_before_planning_or_inference(experimental_rig, lang):
    adapter, segment, calls, stages, encoded = experimental_rig
    segment.generation["lang"] = lang
    result = adapter.synthesise(segment, "req")
    assert result.status == "failed"
    assert "language must be EN, ZH, JA or ES" in result.failure_detail
    assert calls == [] and stages == [] and encoded == []
    assert not Path(segment.output_target_abs).exists()


def test_synthesis_cancels_inside_planner_without_publishing(rig):
    adapter, segment, calls = rig
    token = CancelToken()
    token.bind("req")
    segment.text = "word " * 1000
    count_calls = []

    def tokenize(text):
        count_calls.append(text)
        token.cancel("req")
        return text.split()

    adapter._model.tokenizer.tokenize = tokenize
    result = adapter.synthesise(segment, "req", token)
    assert result.status == "cancelled"
    assert len(count_calls) == 1 and calls == []
    assert not Path(segment.output_target_abs).exists()
