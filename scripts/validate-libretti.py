#!/usr/bin/env python3
"""Deterministic validation gate for all opera libretto data files."""

import glob
import json
import re
import sys

ALLOWED_EMPTY_SCENES = {
    ("madamaButterfly/act2.ts", 6),  # Coro a bocca chiusa (wordless humming chorus)
}

# Verbatim Latin Angelus prayer in Tosca Act 1 Scene 2
ALLOWED_ARCHAIC_LINES = {
    ("tosca/act1.ts", "a1_s2_c1_l10"),
    ("tosca/act1.ts", "a1_s2_c1_l11"),
}

ITALIAN_PRONOUNS = {
    "io", "tu", "lui", "lei", "noi", "voi", "loro",
    "mi", "ti", "ci", "vi", "si", "me", "te", "sé", "egli", "ella",
}
ITALIAN_ARTICLES = {"il", "lo", "la", "i", "gli", "le", "un", "uno", "una"}
ITALIAN_PREPS = {"di", "a", "da", "in", "con", "su", "per", "tra", "fra"}

FRENCH_PRONOUNS = {
    "je", "tu", "il", "elle", "nous", "vous", "ils", "elles",
    "me", "te", "se", "lui", "leur", "y", "en",
}
FRENCH_ARTICLES = {"le", "la", "les", "un", "une", "des", "du", "au", "aux"}
FRENCH_PREPS = {
    "de", "à", "dans", "sur", "sous", "pour", "par", "avec", "sans", "chez", "entre", "vers",
}

GERMAN_PRONOUNS = {
    "ich", "du", "er", "sie", "es", "wir", "ihr",
    "mich", "dich", "sich", "uns", "euch", "mir", "dir", "ihm", "ihnen",
}
GERMAN_ARTICLES = {
    "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "eines", "einer",
}
GERMAN_PREPS = {
    "in", "an", "auf", "unter", "über", "vor", "hinter", "neben", "zwischen",
    "mit", "nach", "bei", "seit", "von", "zu", "aus", "für", "ohne", "gegen", "durch", "um",
}

CONN_WORDS = {"e", "ed", "et", "und", "con", "di", "del", "della", "i", "gli", "le", "la"}
ALLCAPS_LEAK_RE = re.compile(r"^[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ\s,\.e&/:]+$")
EXCLAMATION_RE = re.compile(
    r"^(AH|OH|NO|SI|SÌ|HA|EH|O|I|VIVA|BRAVO|BRAVA|SILENZIO|BASTA|AIUTO|PIETÀ|CORAGGIO|GUERRA|PACE|MORTE|FUOCO)[!.,\s]*$"
)

BRACKET_GLOSS_RE = re.compile(r"\[[^\]]+\]")
HYPHEN_CALQUE_RE = re.compile(
    r"\b(to|of|from|in|on|with|by|for)-(me|you|him|her|it|us|them|the|a|an|my|your|his|our|their)\b",
    re.I,
)
BROKEN_CALQUE_RE = re.compile(
    r"\b((?:me|him|her|you)\s+not\s+at[!?.]|not\s+at[!?.]|goes he|comes he|what think you|now are we alone|are we a pair|what' a)\b",
    re.I,
)
ARCHAIC_RE = re.compile(
    r"\b(methinks|forsooth|prithee|hither|thither|whither|tarry|nevermore|woe|alas|behold|hark|thee|thou|thy|ye|befits|dally|what think you|maiden|slay|slain|naught|aught|ere|perchance|betwixt|whereupon|therein|thereof|wherein|fie|aye|embitters|bring forth|bringest|findest|callest|fleest|lookest|listenest|wantest|hearest|speakest|knowest|believest|openest|returnest|givest|comest|seest|goest)\b|\'tis\b",
    re.I,
)
WORD_RE = re.compile(r"[A-Za-zÀ-ÖØ-öø-ÿŒœÆæß']+")
GERMAN_OPERAS = {"fidelio", "dieZauberfloete", "tannhaeuser"}
LEAKED_SPEAKER_PREFIX_RE = re.compile(
    r"^(FALSTAFF|FORD|ALICE|MEG|QUICKLY|FATE|NANNETTA|FENTON|BARDOLFO|PISTOLA|CAJUS|LE AMICHE|CORO degl'INVITATI|SCHAUNARD e COLLINE|CUGINA, e dei PARENTI|MADRE, ed altre PARENTI)\b"
)


def is_leaked_speaker(orig: str) -> bool:
    s = orig.strip()
    if len(s) < 4 or EXCLAMATION_RE.match(s):
        return False
    if LEAKED_SPEAKER_PREFIX_RE.match(s):
        return True
    if ALLCAPS_LEAK_RE.match(s) and s == s.upper():
        return True
    words = [w.strip(",.:;!") for w in s.split() if w.strip(",.:;!")]
    if (
        len(words) >= 2
        and all((w.isupper() or w in CONN_WORDS) for w in words)
        and any(len(w) >= 3 and w.isupper() for w in words)
    ):
        return True
    return False


def main() -> int:
    errors: list[str] = []
    files = sorted(glob.glob("src/data/*/act*.ts"))
    if not files:
        print("No act files found under src/data/*/act*.ts", file=sys.stderr)
        return 1

    for path in files:
        rel = path.split("src/data/")[-1]
        with open(path, "r", encoding="utf-8") as f:
            raw = f.read()
        if " = " not in raw:
            continue
        _, rest = raw.split(" = ", 1)
        try:
            data = json.loads(rest.rstrip(";\n "))
        except json.JSONDecodeError as e:
            errors.append(f"{rel}: invalid JSON ({e})")
            continue

        op_name = rel.split("/")[0]
        act_orig_words = 0
        act_cov_words = 0

        for scene in data.get("scenes", []):
            s_num = scene.get("sceneNumber")
            cues = scene.get("cues", [])
            if len(cues) == 0 and (rel, s_num) not in ALLOWED_EMPTY_SCENES:
                errors.append(f"{rel} Scene {s_num} ({scene.get('title')}): empty cues []")

            desc = scene.get("description") or ""
            if ARCHAIC_RE.search(desc):
                errors.append(f"{rel} Scene {s_num} description: archaic word in '{desc[:80]}'")

            for cue in cues:
                for line in cue.get("lines", []):
                    lid = line.get("id", "?")
                    orig = line.get("original") or ""
                    lit = line.get("literal") or ""
                    if not orig or not lit:
                        errors.append(f"{rel} {lid}: missing original or literal")
                    if is_leaked_speaker(orig):
                        errors.append(f"{rel} {lid}: leaked speaker header '{orig}'")
                    if BRACKET_GLOSS_RE.search(lit):
                        errors.append(f"{rel} {lid}: bracketed gloss in literal '{lit}'")
                    if HYPHEN_CALQUE_RE.search(lit):
                        errors.append(f"{rel} {lid}: hyphenated calque in literal '{lit}'")
                    if BROKEN_CALQUE_RE.search(lit):
                        errors.append(f"{rel} {lid}: broken calque in literal '{lit}'")
                    if (rel, lid) not in ALLOWED_ARCHAIC_LINES and ARCHAIC_RE.search(lit):
                        errors.append(f"{rel} {lid}: archaic idiom in literal '{lit}'")

                    gn = (line.get("grammarNote") or "").strip()
                    if len(gn) > 180:
                        errors.append(f"{rel} {lid}: overly long grammarNote ({len(gn)} chars)")

                    toks = line.get("tokens", [])
                    tok_words = set()
                    for tok in toks:
                        w = tok.get("word", "")
                        wl = w.lower()
                        pos = tok.get("pos", "")
                        meaning = tok.get("meaning", "")
                        if not w or not tok.get("lemma") or not pos or not meaning:
                            errors.append(f"{rel} {lid} ({w}): empty token field")
                        if "/" in meaning:
                            errors.append(f"{rel} {lid} ({w}): slash in token meaning '{meaning}'")
                        if BRACKET_GLOSS_RE.search(meaning):
                            errors.append(f"{rel} {lid} ({w}): bracketed gloss in token meaning '{meaning}'")
                        if HYPHEN_CALQUE_RE.search(meaning):
                            errors.append(f"{rel} {lid} ({w}): hyphenated calque in token meaning '{meaning}'")
                        if (rel, lid) not in ALLOWED_ARCHAIC_LINES and ARCHAIC_RE.search(meaning):
                            errors.append(f"{rel} {lid} ({w}): archaic word in token meaning '{meaning}'")
                        if len(meaning) > 45:
                            errors.append(f"{rel} {lid} ({w}): verbose token meaning ({len(meaning)} chars): '{meaning}'")
                        if meaning.count(",") >= 2 and "(" not in meaning:
                            errors.append(f"{rel} {lid} ({w}): comma synonym dump in token meaning '{meaning}'")
                        if op_name not in GERMAN_OPERAS and ("..." in w or "…" in w):
                            errors.append(f"{rel} {lid} ({w}): punctuation-merged token word")
                        if wl == "sei" and pos == "noun" and meaning == "six":
                            errors.append(f"{rel} {lid} ({w}): 'sei' tagged as 'six' (noun)")
                        if pos == "noun" and (
                            wl in ITALIAN_PRONOUNS
                            or wl in ITALIAN_ARTICLES
                            or wl in ITALIAN_PREPS
                            or wl in FRENCH_PRONOUNS
                            or wl in FRENCH_ARTICLES
                            or wl in FRENCH_PREPS
                            or wl in GERMAN_PRONOUNS
                            or wl in GERMAN_ARTICLES
                            or wl in GERMAN_PREPS
                        ):
                            errors.append(f"{rel} {lid} ({w}): closed-class word tagged as 'noun'")
                        for sw in WORD_RE.findall(wl):
                            sw = sw.strip("'")
                            if sw:
                                tok_words.add(sw)
                                for p in sw.split("'"):
                                    if p:
                                        tok_words.add(p)

                    for rw in WORD_RE.findall(orig):
                        rw = rw.strip("'")
                        if not rw:
                            continue
                        act_orig_words += 1
                        rl = rw.lower()
                        parts = [p for p in rl.split("'") if p]
                        if rl in tok_words or (len(parts) > 1 and max(parts, key=len) in tok_words):
                            act_cov_words += 1

        if act_orig_words > 0 and (act_cov_words / act_orig_words) < 0.985:
            pct = act_cov_words / act_orig_words * 100
            errors.append(f"{rel}: token coverage too low ({pct:.1f}%, {act_cov_words}/{act_orig_words})")

    if errors:
        print(f"FAILED: {len(errors)} validation error(s):", file=sys.stderr)
        for err in errors[:50]:
            print(f"  - {err}", file=sys.stderr)
        if len(errors) > 50:
            print(f"  ... and {len(errors) - 50} more", file=sys.stderr)
        return 1

    print(f"OK: validated {len(files)} act files with 0 errors.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
