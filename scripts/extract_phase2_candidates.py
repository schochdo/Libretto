#!/usr/bin/env python3
"""
Extract ALL candidate misaligned / swapped / truncated / inversion cues across all 21 operas
for Phase 2 Strict Hybrid Alignment cleanup.

Writes compact per-opera review files under scratch/phase2_candidates/<opera>.txt.
"""

import json
import re
from collections import defaultdict
from pathlib import Path

DATA_DIR = Path("/Users/macstudio/Documents/Antigravity/Libretto/src/data")
OUT_DIR = Path("/tmp/libretto_scratch/phase2_candidates")
OUT_DIR.mkdir(parents=True, exist_ok=True)

OPERA_LANG = {
    "carmen": "fr",
    "faust": "fr",
    "dieZauberfloete": "de",
    "fidelio": "de",
    "tannhaeuser": "de",
}

EN_STOP = {
    "the","a","an","of","to","in","on","at","by","for","from","with","about","into","over","after",
    "and","or","but","so","if","as","is","am","are","was","were","be","been","being","have","has","had",
    "do","does","did","will","would","shall","should","can","could","may","might","must","i","me","my",
    "you","your","he","him","his","she","her","it","its","we","us","our","they","them","their",
    "this","that","these","those","who","whom","whose","which","what","where","when","why","how",
    "not","no","yes","oh","ah","o","all","one","up","out","here","there","now","then","than","too","very","just","only","still","yet"
}

ENGLISH_NEG_RE = re.compile(
    r"\b(no|not|never|nothing|none|nobody|neither|nor|without|cannot|can't|won't|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|wouldn't|couldn't|shouldn't|mustn't|hardly|barely|scarcely|forbid|stop|cease|lack|lacks|lacking|fail|fails|refuse|refuses|vain|impossible|unworthy|unable|unknown|unseen|unheard|untrue|unfaithful|unhappy|unjust|untouched|unarmed|unmoved|helpless|hopeless|lifeless|heartless|endless|fearless|speechless|merciless|pitiless|restless|worthless|meaningless|useless|unless|except|save)\b|n't\b",
    re.I,
)

SOURCE_NEG_RE = {
    "it": re.compile(r"\b(non|nol|né|nulla|niente|nessun|nessuno|nessuna|niun|giammai)\b", re.I),
    "fr": re.compile(r"\b(pas|jamais|rien|personne|aucun|aucune|point|guère|nul|nulle|ni)\b", re.I),
    "de": re.compile(r"\b(nicht|nichts|nie|niemals|nimmer|nimmermehr|kein|keine|keinen|keinem|keiner|keines|niemand|nirgends)\b", re.I),
}

WORD_RE = re.compile(r"[A-Za-zÀ-ÖØ-öø-ÿŒœÆæß']+")


def load_act(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^(export const \w+\s*:\s*Act\s*=\s*)(\{.*\})(\s*;?\s*)$", text, re.S | re.M)
    return json.loads(m.group(2))


def get_kws(l):
    kws = set()
    for t in l.get("tokens") or []:
        if t.get("pos") not in ("noun", "verb", "adjective", "adverb"):
            continue
        m = re.sub(r"\([^)]*\)", " ", t.get("meaning", ""))
        for w in re.findall(r"[A-Za-z]{4,}", m.lower()):
            if w not in EN_STOP:
                kws.add(w)
    return kws


def mscore(kws, text):
    if not kws:
        return 0.0
    twords = set(re.findall(r"[a-z]{3,}", text.lower()))
    hits = 0
    for kw in kws:
        stem = kw[:5] if len(kw) >= 6 else kw[:4]
        if kw in twords or any(tw.startswith(stem) for tw in twords):
            hits += 1
    return hits / len(kws)


def extract_proper_nouns(orig: str):
    names = set()
    for m in re.finditer(r"(?<![.!?\n—\-:«\"'(])\s+([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,})\b", orig):
        names.add(m.group(1))
    return names


def main():
    total_flagged_lines = 0
    total_flagged_cues = 0

    for op_dir in sorted(DATA_DIR.iterdir()):
        if not op_dir.is_dir() or op_dir.name in ("samples", "__pycache__"):
            continue
        op = op_dir.name
        lang = OPERA_LANG.get(op, "it")
        op_records = []

        for af in sorted(op_dir.glob("act*.ts")):
            act = af.stem
            data = load_act(af)
            for sc in data["scenes"]:
                snum = sc["sceneNumber"]
                for cue in sc["cues"]:
                    lines = cue.get("lines", [])
                    if not lines:
                        continue
                    kws_list = [get_kws(l) for l in lines]
                    flags = defaultdict(list)  # idx -> list of reasons

                    for i, l in enumerate(lines):
                        orig = l["original"].strip()
                        lit = l["literal"].strip()
                        ow = len(WORD_RE.findall(orig))
                        lw = len(WORD_RE.findall(lit))
                        kws = kws_list[i]

                        # 1. Cross-line keyword shift (dist 1 & 2, slightly more sensitive threshold)
                        if len(kws) >= 2:
                            s_self = mscore(kws, lit)
                            if s_self <= 0.40:
                                for d in (-2, -1, 1, 2):
                                    j = i + d
                                    if 0 <= j < len(lines) and lines[j]["original"].strip().lower() != orig.lower():
                                        sj = mscore(kws, lines[j]["literal"])
                                        if sj >= 0.45 and sj >= s_self + 0.28:
                                            flags[i].append(f"SHIFT(d={d:+d},self={s_self:.2f},nbr={sj:.2f})")
                                            flags[j].append(f"SHIFT_TARGET(from={i+1})")
                                            break

                        # 2. Proper-noun shift (non-German)
                        if lang != "de":
                            p_i = extract_proper_nouns(orig)
                            for d in (-1, 1):
                                j = i + d
                                if 0 <= j < len(lines):
                                    p_j = extract_proper_nouns(lines[j]["original"])
                                    for name in p_i - p_j:
                                        if name.lower() not in lit.lower() and name.lower() in lines[j]["literal"].lower():
                                            flags[i].append(f"NAME_SHIFT('{name}',d={d:+d})")
                                            flags[j].append(f"NAME_TARGET('{name}')")

                        # 3. Negation shifted to neighbor (super reliable Italian/German inversion indicator!)
                        if SOURCE_NEG_RE[lang].search(orig) and not ENGLISH_NEG_RE.search(lit):
                            # Exclude French 'pas' = step
                            if not (lang == "fr" and re.search(r"\bpas\b", orig, re.I) and any(t.get("word","").lower()=="pas" and "step" in t.get("meaning","").lower() for t in (l.get("tokens") or []))):
                                # Check if neighbor has negation without source negation
                                shifted_neg = False
                                for d in (-1, 1):
                                    j = i + d
                                    if 0 <= j < len(lines) and ENGLISH_NEG_RE.search(lines[j]["literal"]) and not SOURCE_NEG_RE[lang].search(lines[j]["original"]):
                                        flags[i].append(f"NEG_SHIFT(d={d:+d})")
                                        flags[j].append("NEG_TARGET")
                                        shifted_neg = True
                                        break
                                if not shifted_neg and re.search(r"\b(non|nol|nicht|kein|keine|ne|rien|jamais)\b", orig, re.I):
                                    flags[i].append("NEG_DROP")

                        # 4. Severe length mismatch / truncation
                        if ow >= 4 and lw >= 1 and (lw / ow) < 0.45:
                            flags[i].append(f"COMPR({ow}w->{lw}w)")
                        elif ow <= 2 and lw >= 7:
                            flags[i].append(f"BLOAT({ow}w->{lw}w)")
                        elif ow >= 6 and lw <= 2:
                            flags[i].append(f"TRUNC({ow}w->{lw}w)")

                        # 5. Zero grounding on 3+ content tokens
                        if len(kws) >= 3 and mscore(kws, lit) == 0.0:
                            flags[i].append("ZERO_GRD")

                    if flags:
                        total_flagged_cues += 1
                        total_flagged_lines += len(flags)
                        op_records.append((act, snum, cue, flags))

        # Write per-opera candidate file
        out_path = OUT_DIR / f"{op}.txt"
        buf = [f"# PHASE 2 CANDIDATES: {op} ({lang}) — {len(op_records)} cues\n"]
        for act, snum, cue, flags in op_records:
            lines = cue["lines"]
            # Determine line indices to display (flagged + 1 neighbor padding)
            show = set()
            for idx in flags:
                for k in range(max(0, idx - 1), min(len(lines), idx + 2)):
                    show.add(k)
            buf.append(f"\n## [{op} {act} S{snum}] {cue['id']} ({cue['speaker']})")
            prev = -2
            for idx in sorted(show):
                if idx > prev + 1 and prev != -2:
                    buf.append("  ...")
                prev = idx
                l = lines[idx]
                fstr = " [" + ", ".join(flags[idx]) + "]" if idx in flags else ""
                mark = ">>" if idx in flags else "  "
                buf.append(f"  {mark} {l['id']}: {l['original']}  ||  {l['literal']}{fstr}")
        out_path.write_text("\n".join(buf) + "\n", encoding="utf-8")
        print(f"  {op:20}: {len(op_records):3} flagged cues -> {out_path.name}")

    print(f"\nTOTAL: {total_flagged_cues} flagged cues, {total_flagged_lines} flagged lines across 21 operas.")


if __name__ == "__main__":
    main()
