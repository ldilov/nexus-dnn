"""Pure rendering and phrase planning; source text remains owned by its segment."""

from __future__ import annotations

import re
from collections.abc import Callable
from dataclasses import dataclass

_DASH = re.compile(r"[—–]|(?<=\s)-(?=\s)")
_MARKER = re.compile(r"^(\s*)[-—–]\s+(?=[^\W\d_]|[\"'“‘])")
_MATH = re.compile(r"=|\b(?:equals?|minus|subtract)\b", re.IGNORECASE)
_ABBREVIATIONS = {"dr", "mr", "mrs", "ms", "prof", "sr", "jr", "st", "vs", "etc"}
_SENTENCE = re.compile(r"[.!?。！？]+[\"'”’»)]*(?=\s|$)|[。！？]+[\"'”’»)]*")
_CLAUSE = re.compile(r"[,;:，；：]+[\"'”’»)]*(?=\s|$)|[，；：]+[\"'”’»)]*")
_ANNOTATION = re.compile(r"<[^|>\n]+\|[^>\n]+>")
_SENTENCE_SCAN = re.compile(
    f"(?P<annotation>{_ANNOTATION.pattern})|(?P<sentence>{_SENTENCE.pattern})"
    r"|(?P<paragraph>\n\s*\n)"
)
_INITIALISM = re.compile(r"(?:[^\W\d_]\.)+[^\W\d_]", re.UNICODE)
_LINE_PAUSE = re.compile(r"\s*\n")
_SENTENCE_FAST_PATH_CHARS = 256
_BOUNDARY = re.compile(
    f"(?P<annotation>{_ANNOTATION.pattern})|(?P<clause>{_CLAUSE.pattern})"
    r"|(?P<space>\s+)|[\u3040-\u30ff\u3400-\u9fff]"
)


def _inside_annotation(text: str, offset: int) -> bool:
    return any(match.start() < offset < match.end() for match in _ANNOTATION.finditer(text))


@dataclass(frozen=True)
class SpeechPhrase:
    text: str
    token_count: int
    start: int
    end: int
    pause_after_ms: int


class UnbreakablePhraseError(ValueError):
    """An indivisible word exceeds the speech token budget."""


def render_text(source: str) -> str:
    """Normalize prose dashes on a copy, preserving numeric and compound uses."""
    lines = []
    for original in source.splitlines(keepends=True):
        mathematical = bool(_MATH.search(original))
        line = original if mathematical else _MARKER.sub(r"\1", original)

        def replace_dash(
            match: re.Match[str], line: str = line, mathematical: bool = mathematical
        ) -> str:
            if _inside_annotation(line, match.start()):
                return match.group()
            left = line[: match.start()].rstrip()
            right = line[match.end() :].lstrip()
            if not left or not right or mathematical:
                return match.group()
            if left[-1].isdigit() or right[0].isdigit():
                return match.group()
            if match.group() == "-" and len(left.split()[-1]) == len(right.split()[0]) == 1:
                return match.group()
            return " " if left[-1] in ",;:.!?，；：。！？" else ", "

        converted = _DASH.sub(replace_dash, line)
        if converted != line:
            parts = re.split(f"({_ANNOTATION.pattern})", converted)
            for index in range(0, len(parts), 2):
                prose = re.sub(r"[ \t]+([,，])", r"\1", parts[index])
                prose = re.sub(r"([,，])[ \t]+", r"\1 ", prose)
                parts[index] = re.sub(r"([.!?。！？])[ \t]{2,}", r"\1 ", prose)
            line = "".join(parts)
        lines.append(line)
    return "".join(lines)


def _sentence_ends(text: str, check_cancel: Callable[[], None] | None = None) -> list[int]:
    ends = []
    if check_cancel is not None:
        check_cancel()
    for match in _SENTENCE_SCAN.finditer(text):
        if check_cancel is not None:
            check_cancel()
        if match.lastgroup == "annotation":
            continue
        if match.lastgroup == "paragraph":
            ends.append(match.start())
            continue
        if match.group().startswith("."):
            start = match.start()
            while start > 0 and (text[start - 1].isalnum() or text[start - 1] in "_."):
                start -= 1
            word = text[start:match.start()]
            if (word.lower() in _ABBREVIATIONS or (len(word) == 1 and word.isalpha())
                    or _INITIALISM.fullmatch(word)):
                continue
        ends.append(match.end())
    if not ends or ends[-1] != len(text):
        ends.append(len(text))
    return ends


def _pause(text: str, end: int) -> int:
    if _LINE_PAUSE.match(text, end):
        return 320
    while end > 0 and text[end - 1] in "\"'”’»)":
        end -= 1
    tail = text[end - 1] if end else ""
    if tail and tail in ".!?。！？":
        return 240
    if tail and tail in ",;:，；：":
        return 120
    return 0


def plan_phrases(
    rendered_text: str,
    *,
    max_tokens: int,
    count_tokens: Callable[[str], int],
    check_cancel: Callable[[], None] | None = None,
) -> list[SpeechPhrase]:
    """Plan bounded phrases with exact rendered offsets and trailing pause hints."""
    if type(max_tokens) is not int or max_tokens < 1:
        raise ValueError("max_tokens must be a positive integer")
    phrases = []
    cursor = 0
    for sentence_end in _sentence_ends(rendered_text, check_cancel):
        while cursor < sentence_end:
            while cursor < sentence_end and rendered_text[cursor].isspace():
                cursor += 1
            end = sentence_end
            while end > cursor and rendered_text[end - 1].isspace():
                end -= 1
            if cursor == end:
                break
            end, count = _bounded_end(rendered_text, cursor, end, max_tokens, count_tokens, check_cancel)
            phrases.append(SpeechPhrase(rendered_text[cursor:end], count, cursor, end, _pause(rendered_text, end)))
            cursor = end
        cursor = sentence_end
    if phrases:
        last = phrases[-1]
        phrases[-1] = SpeechPhrase(last.text, last.token_count, last.start, last.end, 0)
    return phrases


def _bounded_end(
    text: str,
    start: int,
    end: int,
    max_tokens: int,
    count_tokens: Callable[[str], int],
    check_cancel: Callable[[], None] | None = None,
) -> tuple[int, int]:
    # A bounded whole-sentence probe avoids repeated normalization; characters never decide token fit.
    if end - start <= _SENTENCE_FAST_PATH_CHARS:
        if check_cancel is not None:
            check_cancel()
        count = count_tokens(text[start:end])
        if check_cancel is not None:
            check_cancel()
        if count <= max_tokens:
            return end, count

    def candidates():
        for match in _BOUNDARY.finditer(text, start, end):
            if match.lastgroup != "annotation":
                yield (match.start() if match.lastgroup == "space" else match.end(), match.lastgroup == "clause")
        yield end, False

    fitting = None
    previous = start
    for candidate, clause in candidates():
        if candidate <= previous:
            continue
        previous = candidate
        if check_cancel is not None:
            check_cancel()
        count = count_tokens(text[start:candidate])
        if check_cancel is not None:
            check_cancel()
        if count > max_tokens:
            break
        if candidate == end:
            return candidate, count
        # Stop at the first overflow; only measured fitting prefixes can be emitted.
        choice = (clause, candidate, count)
        fitting = choice if fitting is None else max(fitting, choice)
    if fitting is None:
        raise UnbreakablePhraseError(f"Unbreakable speech text at offset {start} exceeds {max_tokens} tokens")
    _, boundary, count = fitting
    return boundary, count
