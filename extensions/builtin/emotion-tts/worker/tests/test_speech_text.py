"""Behavioral coverage for bounded speech rendering without model imports."""

import re

import pytest

from emotion_tts_worker.speech_text import (
    UnbreakablePhraseError,
    plan_phrases,
    render_text,
)


def words(text: str) -> int:
    return len(text.split())


@pytest.mark.parametrize(
    ("source", "expected"),
    [
        ("Wait — I can explain.", "Wait, I can explain."),
        ("Wait–I can explain.", "Wait, I can explain."),
        ("Wait - I can explain.", "Wait, I can explain."),
        ("— Hello there.\n- Welcome home.", "Hello there.\nWelcome home."),
        ("It is well-known; GPT-5-nano works.", "It is well-known; GPT-5-nano works."),
        ("It is -5 to −2 degrees, pages 10–20 and 10-20.", "It is -5 to −2 degrees, pages 10–20 and 10-20."),
        ("2024—2025; 10 - 20; x - y = z.", "2024—2025; 10 - 20; x - y = z."),
        ("The number is –5.", "The number is –5."),
        ("Five - three equals two.", "Five - three equals two."),
        ("- x = y", "- x = y"),
        ("  - x equals y", "  - x equals y"),
        ("Really? — Yes!", "Really? Yes!"),
    ],
)
def test_render_only_changes_prose_dash_punctuation(source, expected):
    assert render_text(source) == expected
    assert render_text(expected) == expected


@pytest.mark.parametrize(
    "annotation",
    ["<pause—here|P AW Z>", "<pause–here|P — AW Z>", "<pause - here|P - AW Z>",
     "<pause ,  here|P.  AW,\t Z>"],
)
def test_render_preserves_annotations_with_adjacent_prose_dashes(annotation):
    assert render_text(f"Read {annotation} clearly.") == f"Read {annotation} clearly."
    source = f"Wait — read {annotation} — clearly."
    expected = f"Wait, read {annotation}, clearly."
    assert render_text(source) == expected
    assert render_text(expected) == expected


def test_bounded_sentences_preserve_all_rendered_words_and_offsets():
    rendered = render_text("Wait — I can explain. Stay close, and listen carefully to me.")
    phrases = plan_phrases(rendered, max_tokens=5, count_tokens=words)
    assert [p.text for p in phrases] == [
        "Wait, I can explain.",
        "Stay close,",
        "and listen carefully to me.",
    ]
    assert all(p.token_count <= 5 for p in phrases)
    assert all(rendered[p.start : p.end] == p.text for p in phrases)
    assert " ".join(p.text for p in phrases).split() == rendered.split()
    assert phrases[0].pause_after_ms > phrases[1].pause_after_ms > 0
    assert phrases[-1].pause_after_ms == 0


def test_word_fallback_never_drops_words():
    text = "one two three four five six seven"
    phrases = plan_phrases(text, max_tokens=3, count_tokens=words)
    assert [p.text for p in phrases] == ["one two three", "four five six", "seven"]
    assert " ".join(p.text for p in phrases) == text


def test_token_counter_controls_budget_not_character_or_word_guess():
    phrases = plan_phrases("hello tiny world", max_tokens=10, count_tokens=len)
    assert [p.text for p in phrases] == ["hello tiny", "world"]
    assert [p.token_count for p in phrases] == [10, 5]


def test_long_unbreakable_span_is_explicit_failure():
    with pytest.raises(UnbreakablePhraseError, match="exceeds"):
        plan_phrases("a verylongidentifier", max_tokens=5, count_tokens=len)


def test_sentence_boundaries_preserve_decimals_abbreviations_and_quotes():
    text = 'Dr. Jones paid 3.14 dollars. "Stay here!" Then wait.'
    phrases = plan_phrases(text, max_tokens=20, count_tokens=words)
    assert [p.text for p in phrases] == [
        "Dr. Jones paid 3.14 dollars.",
        '"Stay here!"',
        "Then wait.",
    ]


@pytest.mark.parametrize("initialism", ["U.S.", "U.K.", "e.g.", "i.e."])
def test_initialisms_do_not_introduce_sentence_pauses(initialism):
    text = f"Consider {initialism} this example. Next sentence."
    phrases = plan_phrases(text, max_tokens=20, count_tokens=words)
    assert [phrase.text for phrase in phrases] == [
        f"Consider {initialism} this example.", "Next sentence.",
    ]


def test_many_sentences_have_linear_text_copying():
    class TrackedText(str):
        copied = 0

        def __getitem__(self, key):
            result = super().__getitem__(key)
            if isinstance(key, slice):
                self.copied += len(result)
            return result

    text = TrackedText("A short sentence. " * 2000)
    phrases = plan_phrases(text, max_tokens=80, count_tokens=words)
    assert len(phrases) == 2000
    assert text.copied < 4 * len(text)


def test_cancellation_interrupts_sentence_scanning_before_tokenization():
    from emotion_tts_worker.cancellation import CancelledError

    checks = 0

    def check_cancel():
        nonlocal checks
        checks += 1
        if checks == 2:
            raise CancelledError("cancelled during preprocessing")

    with pytest.raises(CancelledError):
        plan_phrases(
            "A short sentence. " * 2000, max_tokens=80,
            count_tokens=lambda _: pytest.fail("tokenized before preprocessing cancellation"),
            check_cancel=check_cancel,
        )


def test_unicode_clauses_need_no_whitespace():
    text = "请坐下，听我说。然后回家。"
    phrases = plan_phrases(text, max_tokens=5, count_tokens=len)
    assert [p.text for p in phrases] == ["请坐下，", "听我说。", "然后回家。"]
    assert "".join(p.text for p in phrases) == text


def test_paragraphs_and_blank_input():
    assert plan_phrases(" \n\t", max_tokens=10, count_tokens=words) == []
    phrases = plan_phrases("First paragraph\n\nNext paragraph", max_tokens=10, count_tokens=words)
    assert [p.text for p in phrases] == ["First paragraph", "Next paragraph"]
    assert phrases[0].pause_after_ms > 0


@pytest.mark.parametrize("budget", [0, -1, True, 1.5])
def test_invalid_budget_fails_before_rendering(budget):
    with pytest.raises(ValueError):
        plan_phrases("hello", max_tokens=budget, count_tokens=words)


def test_a4_scale_retains_every_word_in_order():
    source = " ".join(f"Sentence {i} — holds the same emotion." for i in range(80))
    rendered = render_text(source)
    phrases = plan_phrases(rendered, max_tokens=12, count_tokens=words)
    assert re.findall(r"\w+", " ".join(p.text for p in phrases)) == re.findall(r"\w+", source)
    assert len(phrases) == 80
    assert all(p.token_count <= 12 for p in phrases)
def test_pronunciation_annotations_remain_atomic():
    from emotion_tts_worker.speech_text import plan_phrases

    annotation = "<going|G OW1 . IH0 NG>"
    phrases = plan_phrases(f"We are {annotation} now. Next sentence.", max_tokens=7,
                           count_tokens=lambda text: len(text.split()))
    assert any(annotation in phrase.text for phrase in phrases)
    assert " ".join(phrase.text for phrase in phrases) == f"We are {annotation} now. Next sentence."


def test_long_cjk_phrase_is_bounded_without_whitespace_or_character_loss():
    text = "今日は良い天気です" * 20
    phrases = plan_phrases(text, max_tokens=40, count_tokens=len)
    assert all(phrase.token_count <= 40 for phrase in phrases)
    assert "".join(phrase.text for phrase in phrases) == text


def test_long_sentence_has_bounded_tokenizer_work():
    text = " ".join(["word"] * 1000)
    measured = []

    def count(fragment):
        measured.append(len(fragment))
        return words(fragment)

    phrases = plan_phrases(text, max_tokens=5, count_tokens=count)
    assert " ".join(phrase.text for phrase in phrases) == text
    assert all(phrase.token_count <= 5 for phrase in phrases)
    assert len(measured) <= 1250
    assert max(measured) <= 256
    assert sum(measured) < 30000


def test_nonmonotonic_counts_only_emit_measured_fitting_prefixes():
    a, b, c, d = (letter * 70 for letter in "abcd")
    text = f"{a} {b} {c} {d}"
    counts = {a: 2, f"{a} {b}": 1, f"{a} {b} {c}": 4, text: 2, c: 2, f"{c} {d}": 3}
    phrases = plan_phrases(text, max_tokens=3, count_tokens=counts.__getitem__)
    assert [phrase.text for phrase in phrases] == [f"{a} {b}", f"{c} {d}"]
    assert [phrase.token_count for phrase in phrases] == [1, 3]


def test_short_sentence_only_tokenizes_once_when_it_fits():
    text = "A complete short sentence should only be normalized once."
    calls = []

    def count(fragment):
        calls.append(fragment)
        return words(fragment)

    phrases = plan_phrases(text, max_tokens=20, count_tokens=count)
    assert calls == [text]
    assert len(phrases) == 1 and phrases[0].text == text
    assert phrases[0].token_count == words(text)


def test_short_sentence_fast_path_still_obeys_actual_token_budget():
    text = "one two three"
    phrases = plan_phrases(text, max_tokens=1, count_tokens=words)
    assert [phrase.text for phrase in phrases] == text.split()
    assert all(phrase.token_count == 1 for phrase in phrases)


def test_short_sentence_fast_path_observes_cancellation_during_count():
    from emotion_tts_worker.cancellation import CancelledError, CancelToken

    token = CancelToken()
    token.bind("plan")
    calls = []

    def count(fragment):
        calls.append(fragment)
        token.cancel("plan")
        return words(fragment)

    with pytest.raises(CancelledError):
        plan_phrases("Short sentence.", max_tokens=20, count_tokens=count, check_cancel=token.check)
    assert calls == ["Short sentence."]


def test_planning_cancels_between_tokenizations():
    from emotion_tts_worker.cancellation import CancelledError, CancelToken

    token = CancelToken()
    token.bind("plan")
    calls = []

    def count(fragment):
        calls.append(fragment)
        if len(calls) == 3:
            token.cancel("plan")
        return words(fragment)

    with pytest.raises(CancelledError):
        plan_phrases("word " * 1000, max_tokens=5, count_tokens=count, check_cancel=token.check)
    assert len(calls) == 3


def test_pre_cancelled_plan_never_tokenizes():
    from emotion_tts_worker.cancellation import CancelledError, CancelToken

    token = CancelToken()
    token.bind("plan")
    token.cancel("plan")
    with pytest.raises(CancelledError):
        plan_phrases("hello", max_tokens=5, count_tokens=lambda _: pytest.fail("tokenized"), check_cancel=token.check)
