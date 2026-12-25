#!/usr/bin/env python3
"""
Comprehensive catalog-wide translation & token quality diagnostic sweep.
Reads all 21 operas in src/data/*/act*.ts and reports objective, verifiable metrics
for:
  1. Line-to-translation matching & shifted splits
  2. Omitted words (both in literal translations and in word-by-word tokens)
  3. Verbose descriptions / gloss clutter / residual artifacts
  4. Stage direction & scene description alignment / verbosity
"""

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

DATA_DIR = Path("/Users/macstudio/Documents/Antigravity/Libretto/src/data")
OUT_DIR = Path("/tmp/libretto_scratch")

OPERA_LANG = {
    "carmen": "fr",
    "faust": "fr",
    "dieZauberfloete": "de",
    "fidelio": "de",
    "tannhaeuser": "de",
}

ENGLISH_NEG_RE = re.compile(
    r"\b(no|not|never|nothing|none|nobody|no one|nowhere|neither|nor|without|cannot|can't|won't|don't|doesn't|didn't|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|wouldn't|couldn't|shouldn't|mustn't|shan't|hardly|barely|scarcely|forbid|stop|cease|lack|lacks|lacking|fail|fails|refuse|refuses|vain|pointless|impossible|unworthy|unable|unknown|unseen|unheard|untrue|unfaithful|unhappy|unjust|untouched|unarmed|unmoved|helpless|hopeless|lifeless|heartless|endless|fearless|speechless|merciless|pitiless|restless|worthless|meaningless|useless|harmless|powerless|guiltless|blameless|shameless|careless|senseless|breathless|sleepless|tireless|remorseless|unless|except|save|nay|nope)\b|n't\b",
    re.I,
)

SOURCE_NEG_PATTERNS = {
    "it": re.compile(r"\b(non|nol|né|mai|nulla|niente|nessun|nessuno|nessuna|niun|niuno|niuna|giammai)\b", re.I),
    "fr": re.compile(r"\b(ne|n'|pas|jamais|rien|personne|aucun|aucune|point|guère|nul|nulle|ni)\b", re.I),
    "de": re.compile(r"\b(nicht|nichts|nie|niemals|nimmer|nimmermehr|kein|keine|keinen|keinem|keiner|keines|niemand|niemanden|niemandem|nirgends|nirgend|weder)\b", re.I),
}

WORD_RE = re.compile(r"[A-Za-zÀ-ÖØ-öø-ÿŒœÆæß']+")

EN_STOP = {
    "the", "a", "an", "of", "to", "in", "on", "at", "by", "for", "from", "with", "about",
    "into", "over", "after", "and", "or", "but", "so", "if", "as", "is", "am", "are",
    "was", "were", "be", "been", "being", "have", "has", "had", "do", "does", "did",
    "will", "would", "shall", "should", "can", "could", "may", "might", "must",
    "i", "me", "my", "mine", "you", "your", "yours", "he", "him", "his", "she", "her",
    "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "their", "theirs",
    "this", "that", "these", "those", "who", "whom", "whose", "which", "what", "where",
    "when", "why", "how", "not", "no", "yes", "oh", "ah", "o", "all", "one", "up", "out",
    "here", "there", "now", "then", "than", "too", "very", "just", "only", "still", "yet",
}

VERBOSE_PHRASE_RE = re.compile(
    r"\b(used to|referring to|refers to|a type of|a kind of|female equivalent|male equivalent|"
    r"diminutive of|augmentative of|pejorative of|plural of|past participle|present participle|"
    r"imperative of|infinitive of|subjunctive of|ellipsis of|abbreviation of|initialism of|"
    r"contraction of|apocopic|archaic|poetic|literally|figuratively|colloquial|slang|"
    r"given name|surname|synonym of|variant of|alternative form|specifically|especially|"
    r"literally:|lit\.|e\.g\.|i\.e\.|in particular|also known as|characterized by|pertaining to)\b",
    re.I,
)

HYPHEN_PREP_RE = re.compile(
    r"\b(to|of|from|in|on|with|by|for|at)-(the|a|an|this|that|my|your|his|her|our|their)\b",
    re.I,
)

STATIC_IDIOM_PAREN_RE = re.compile(r"\([^()]*:[^()]*\)")


def load_act(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"^(export const \w+\s*:\s*Act\s*=\s*)(\{.*\})(\s*;?\s*)$", text, re.S | re.M)
    if not m:
        raise ValueError(f"Could not parse {path}")
    return json.loads(m.group(2))


def extract_words(text: str):
    return [w.strip("'") for w in WORD_RE.findall(text) if w.strip("'")]


def split_elisions(word: str, lang: str):
    """Split Italian/French apostrophe elisions like l'amore -> ['l', 'amore'] for coverage checking."""
    if lang in ("it", "fr") and "'" in word:
        parts = [p for p in word.split("'") if p]
        return parts
    return [word.replace("'", "")]


def token_coverage(orig: str, tokens: list, lang: str):
    """Return (orig_word_count, covered_count, missing_words)."""
    raw_words = extract_words(orig)
    if not raw_words:
        return 0, 0, []
    tok_strs = set()
    for t in tokens:
        w = t.get("word", "").lower().strip()
        if not w:
            continue
        tok_strs.add(w)
        # Also split multi-word tokens or elided tokens
        for sub in re.split(r"[\s''\-/]+", w):
            if sub:
                tok_strs.add(sub)
    covered = 0
    missing = []
    for rw in raw_words:
        rl = rw.lower()
        if rl in tok_strs:
            covered += 1
            continue
        # Check elision parts: e.g. l'amor -> if 'amor' or "l'amor" or 'l' is in tok_strs
        parts = [p.lower() for p in split_elisions(rw, lang)]
        if len(parts) > 1:
            # Count as covered if stem (longest part) is covered, or both parts are covered
            stem = max(parts, key=len)
            if stem in tok_strs:
                covered += 1
                continue
        # Check if raw word is a substring of any multi-word token
        if any(rl in ts.split() for ts in tok_strs if " " in ts):
            covered += 1
            continue
        missing.append(rw)
    return len(raw_words), covered, missing


def clean_meaning_keywords(tokens: list):
    """Extract distinctive English content words (>=4 chars, not stop words) from token meanings."""
    kws = set()
    for t in tokens:
        if t.get("pos") not in ("noun", "verb", "adjective", "adverb"):
            continue
        m = t.get("meaning", "")
        # remove parentheticals
        m = re.sub(r"\([^)]*\)", " ", m)
        for w in re.findall(r"[A-Za-z]{4,}", m.lower()):
            if w not in EN_STOP:
                kws.add(w)
    return kws


def match_score(kws: set, text: str):
    if not kws:
        return 0.0
    tl = text.lower()
    twords = set(re.findall(r"[a-z]{3,}", tl))
    hits = 0
    for kw in kws:
        stem = kw[:5] if len(kw) >= 6 else kw[:4]
        if kw in twords or any(tw.startswith(stem) for tw in twords):
            hits += 1
    return hits / len(kws)


def extract_proper_nouns(orig: str):
    """Find capitalized words NOT at start of sentence (likely proper names / vocatives)."""
    # Split on sentence-ending punctuation
    names = set()
    # Find tokens preceded by space and not sentence-start punctuation
    for m in re.finditer(r"(?<![.!?\n—\-:«\"'(])\s+([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]{2,})\b", orig):
        w = m.group(1)
        names.add(w)
    return names


def main():
    opera_dirs = [d for d in sorted(DATA_DIR.iterdir()) if d.is_dir() and d.name not in ("samples", "__pycache__")]

    summary_rows = []
    findings = defaultdict(list)
    missing_word_counters = defaultdict(Counter)

    totals = Counter()

    for op_dir in opera_dirs:
        op = op_dir.name
        lang = OPERA_LANG.get(op, "it")
        act_files = sorted(op_dir.glob("act*.ts"))

        st = Counter()

        for af in act_files:
            act_num = af.stem
            data = load_act(af)
            for sc in data.get("scenes", []):
                sc_num = sc.get("sceneNumber")
                # Scene description check
                od = (sc.get("originalDescription") or "").strip()
                ed = (sc.get("description") or "").strip()
                if od and ed:
                    st["scene_descs"] += 1
                    if len(ed) > 250 and len(ed) > len(od) * 1.6:
                        st["verbose_scene_desc"] += 1
                        findings["verbose_scene_desc"].append((op, act_num, sc_num, len(od), len(ed), od[:100], ed[:160]))
                elif od and not ed:
                    st["missing_scene_desc"] += 1

                for cue in sc.get("cues", []):
                    sd = (cue.get("stageDirection") or "").strip()
                    sdt = (cue.get("stageDirectionTranslation") or "").strip()
                    if sd:
                        st["stage_dirs"] += 1
                        if not sdt or sdt.lower() == sd.lower():
                            # Ignore single-word or universal terms
                            if len(sd.split()) >= 2:
                                st["untranslated_sd"] += 1
                                findings["untranslated_sd"].append((op, act_num, cue["id"], sd))
                        elif len(sdt) > 120 and len(sdt) > len(sd) * 1.7:
                            st["verbose_sd"] += 1
                            findings["verbose_sd"].append((op, act_num, cue["id"], sd, sdt))

                    lines = cue.get("lines", [])
                    line_kws = []
                    for l in lines:
                        st["lines"] += 1
                        orig = (l.get("original") or "").strip()
                        lit = (l.get("literal") or "").strip()
                        toks = l.get("tokens") or []
                        st["tokens"] += len(toks)

                        # 1. Token coverage
                        ow_cnt, cov_cnt, missing_ws = token_coverage(orig, toks, lang)
                        st["orig_words"] += ow_cnt
                        st["covered_words"] += cov_cnt
                        if ow_cnt >= 3 and len(toks) == 0:
                            st["zero_token_lines"] += 1
                            findings["zero_token_lines"].append((op, act_num, l["id"], orig, lit))
                        elif ow_cnt >= 4 and cov_cnt / ow_cnt < 0.5:
                            st["low_token_cov_lines"] += 1
                            findings["low_token_cov_lines"].append((op, act_num, l["id"], orig, lit, missing_ws))
                        for mw in missing_ws:
                            missing_word_counters[op][mw.lower()] += 1
                            missing_word_counters["_ALL_" + lang][mw.lower()] += 1

                        # 2. Length ratios
                        lit_words = extract_words(lit)
                        lw_cnt = len(lit_words)
                        if ow_cnt >= 1 and lw_cnt >= 1:
                            ratio = lw_cnt / ow_cnt
                            if ow_cnt <= 2 and lw_cnt >= 7:
                                st["len_bloat"] += 1
                                findings["len_bloat"].append((op, act_num, l["id"], orig, lit, ow_cnt, lw_cnt))
                            elif ow_cnt >= 6 and lw_cnt <= 2:
                                st["len_trunc"] += 1
                                findings["len_trunc"].append((op, act_num, l["id"], orig, lit, ow_cnt, lw_cnt))
                            elif ow_cnt >= 4 and ratio < 0.45:
                                st["severe_compression"] += 1
                                findings["severe_compression"].append((op, act_num, l["id"], orig, lit, ow_cnt, lw_cnt))
                            elif ow_cnt >= 3 and ratio > 2.8:
                                st["severe_expansion"] += 1
                                findings["severe_expansion"].append((op, act_num, l["id"], orig, lit, ow_cnt, lw_cnt))

                        # 3. Question mark mismatch
                        orig_q = "?" in orig
                        lit_q = "?" in lit
                        if orig_q != lit_q:
                            st["qmark_mismatch"] += 1
                            findings["qmark_mismatch"].append((op, act_num, l["id"], orig, lit))

                        # 4. Negation mismatch
                        src_has_neg = bool(SOURCE_NEG_PATTERNS[lang].search(orig))
                        # Avoid Italian "ne" or French "ne" false positives; check strictly
                        if lang == "fr":
                            # French negation needs ne/n' + negator or pas/jamais/rien/point/personne/aucun
                            src_has_neg = bool(re.search(r"\b(pas|jamais|rien|personne|aucun|aucune|point|guère|nul|nulle|ni)\b", orig, re.I))
                        lit_has_neg = bool(ENGLISH_NEG_RE.search(lit))
                        if src_has_neg and not lit_has_neg:
                            # Exclude French "pas" = "step" if token says step, etc.
                            if not (lang == "fr" and re.search(r"\bpas\b", orig, re.I) and any(t.get("word","").lower()=="pas" and "step" in t.get("meaning","").lower() for t in toks)):
                                st["neg_dropped"] += 1
                                findings["neg_dropped"].append((op, act_num, l["id"], orig, lit))

                        # 5. Token verbosity & gloss clutter
                        for t in toks:
                            m = (t.get("meaning") or "").strip()
                            notes = (t.get("notes") or "").strip()
                            if len(m) > 35:
                                st["tok_meaning_gt35"] += 1
                                findings["tok_meaning_gt35"].append((op, act_num, l["id"], t["word"], m, orig))
                            if len(m) > 55:
                                st["tok_meaning_gt55"] += 1
                            if VERBOSE_PHRASE_RE.search(m):
                                st["tok_verbose_phrase"] += 1
                                findings["tok_verbose_phrase"].append((op, act_num, l["id"], t["word"], m, orig))
                            if ";" in m:
                                st["tok_semicolon"] += 1
                                findings["tok_semicolon"].append((op, act_num, l["id"], t["word"], m))
                            if "/" in m:
                                st["tok_slash"] += 1
                            if HYPHEN_PREP_RE.search(m):
                                st["tok_hyphen_prep"] += 1
                            if STATIC_IDIOM_PAREN_RE.search(m):
                                st["tok_static_idiom"] += 1
                                findings["tok_static_idiom"].append((op, act_num, l["id"], t["word"], m, orig))
                            if m.count(",") >= 2 and "(" not in m:
                                st["tok_synonym_dump"] += 1
                                findings["tok_synonym_dump"].append((op, act_num, l["id"], t["word"], m))
                            if notes:
                                st["tok_notes"] += 1
                                if len(notes) > 120:
                                    st["tok_notes_gt120"] += 1
                                    findings["tok_notes_gt120"].append((op, act_num, l["id"], t["word"], notes))

                        # 6. Grammar note & poeticContext verbosity
                        gn = (l.get("grammarNote") or "").strip()
                        if gn:
                            st["grammar_notes"] += 1
                            if len(gn) > 160:
                                st["grammar_notes_gt160"] += 1
                                findings["grammar_notes_gt160"].append((op, act_num, l["id"], orig, gn))
                        pc = (l.get("poeticContext") or "").strip()
                        if pc:
                            st["poetic_contexts"] += 1

                        # Save kws for cross-line shift check
                        kws = clean_meaning_keywords(toks)
                        line_kws.append((l, kws))

                    # 7. Adjacent-line alignment checks within cue
                    for i in range(len(lines) - 1):
                        l1, kws1 = line_kws[i]
                        l2, kws2 = line_kws[i + 1]
                        o1, t1 = l1["original"].strip(), l1["literal"].strip()
                        o2, t2 = l2["original"].strip(), l2["literal"].strip()

                        # 7a. Identical literal for different original
                        if o1.lower() != o2.lower() and t1.lower() == t2.lower() and len(t1) >= 8:
                            st["dup_lit_diff_orig"] += 1
                            findings["dup_lit_diff_orig"].append((op, act_num, l1["id"], l2["id"], o1, t1, o2, t2))

                        # 7b. Cross-line keyword bleed (shifted split signature!)
                        if len(kws1) >= 2 and len(kws2) >= 2:
                            s11 = match_score(kws1, t1)
                            s12 = match_score(kws1, t2)
                            s22 = match_score(kws2, t2)
                            s21 = match_score(kws2, t1)
                            # Flag if line1's tokens match line2's translation significantly better than line1's own translation
                            # (and line1 isn't identical to line2)
                            if o1.lower() != o2.lower():
                                if s12 >= 0.5 and s12 > s11 + 0.35 and s11 <= 0.35:
                                    st["cross_line_shift"] += 1
                                    findings["cross_line_shift"].append((op, act_num, l1["id"], l2["id"], f"L1->L2 ({s11:.2f} vs {s12:.2f})", o1, t1, o2, t2))
                                elif s21 >= 0.5 and s21 > s22 + 0.35 and s22 <= 0.35:
                                    st["cross_line_shift"] += 1
                                    findings["cross_line_shift"].append((op, act_num, l1["id"], l2["id"], f"L2->L1 ({s22:.2f} vs {s21:.2f})", o1, t1, o2, t2))

                        # 7c. Proper noun shift (for non-German, since German capitalizes all nouns)
                        if lang != "de":
                            p1 = extract_proper_nouns(o1)
                            p2 = extract_proper_nouns(o2)
                            for name in p1 - p2:
                                if name.lower() not in t1.lower() and name.lower() in t2.lower():
                                    st["name_shift"] += 1
                                    findings["name_shift"].append((op, act_num, l1["id"], l2["id"], f"Name '{name}' L1->L2", o1, t1, o2, t2))
                            for name in p2 - p1:
                                if name.lower() not in t2.lower() and name.lower() in t1.lower():
                                    st["name_shift"] += 1
                                    findings["name_shift"].append((op, act_num, l1["id"], l2["id"], f"Name '{name}' L2->L1", o1, t1, o2, t2))

                    # 7d. Zero-grounding single lines (content tokens >= 3, 0% match in literal)
                    for l, kws in line_kws:
                        if len(kws) >= 3:
                            sc_self = match_score(kws, l["literal"])
                            if sc_self == 0.0:
                                st["zero_grounding"] += 1
                                findings["zero_grounding"].append((op, act_num, l["id"], l["original"], l["literal"], sorted(kws)))

        cov_pct = (st["covered_words"] / st["orig_words"] * 100) if st["orig_words"] else 0.0
        summary_rows.append((op, lang, st, cov_pct))
        totals.update(st)

    # Print summary table
    print("=== CATALOG-WIDE DIAGNOSTIC SWEEP (ALL 21 OPERAS) ===\n")
    hdr = (
        f"{'Opera':18} {'Lg':2} {'Lines':5} {'TokCov%':7} {'0Tok':4} {'Shift':5} {'NmSh':4} "
        f"{'0Grd':4} {'DupL':4} {'QMis':4} {'NegDr':5} {'Compr':5} {'Bloat':5} "
        f"{'M>35':4} {'Verb':4} {'Semi':4} {'Idm':3} {'HypP':4} {'GN>160':6} {'UntSD':5}"
    )
    print(hdr)
    print("-" * len(hdr))
    for op, lang, st, cov_pct in summary_rows:
        print(
            f"{op:18} {lang:2} {st['lines']:5} {cov_pct:6.1f}% {st['zero_token_lines']:4} "
            f"{st['cross_line_shift']:5} {st['name_shift']:4} {st['zero_grounding']:4} "
            f"{st['dup_lit_diff_orig']:4} {st['qmark_mismatch']:4} {st['neg_dropped']:5} "
            f"{st['severe_compression']:5} {st['len_bloat']:5} "
            f"{st['tok_meaning_gt35']:4} {st['tok_verbose_phrase']:4} {st['tok_semicolon']:4} "
            f"{st['tok_static_idiom']:3} {st['tok_hyphen_prep']:4} {st['grammar_notes_gt160']:6} {st['untranslated_sd']:5}"
        )
    print("-" * len(hdr))
    tot_cov = (totals["covered_words"] / totals["orig_words"] * 100) if totals["orig_words"] else 0.0
    print(
        f"{'TOTAL':18} {'':2} {totals['lines']:5} {tot_cov:6.1f}% {totals['zero_token_lines']:4} "
        f"{totals['cross_line_shift']:5} {totals['name_shift']:4} {totals['zero_grounding']:4} "
        f"{totals['dup_lit_diff_orig']:4} {totals['qmark_mismatch']:4} {totals['neg_dropped']:5} "
        f"{totals['severe_compression']:5} {totals['len_bloat']:5} "
        f"{totals['tok_meaning_gt35']:4} {totals['tok_verbose_phrase']:4} {totals['tok_semicolon']:4} "
        f"{totals['tok_static_idiom']:3} {totals['tok_hyphen_prep']:4} {totals['grammar_notes_gt160']:6} {totals['untranslated_sd']:5}"
    )

    # Save detailed findings JSON for inspection
    out_data = {
        "totals": dict(totals),
        "per_opera": {op: dict(st) for op, _, st, _ in summary_rows},
        "top_missing_tokens_by_lang": {
            k: missing_word_counters[k].most_common(40)
            for k in ("_ALL_de", "_ALL_it", "_ALL_fr")
        },
        "top_missing_tokens_by_opera": {
            op: missing_word_counters[op].most_common(20)
            for op, _, _, _ in summary_rows
        },
        "findings": {k: v for k, v in findings.items()},
    }
    out_path = OUT_DIR / "sweep_audit_results.json"
    out_path.write_text(json.dumps(out_data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nDetailed findings written to {out_path}")
    print("\nCategory counts:")
    for k, v in sorted(findings.items(), key=lambda x: -len(x[1])):
        print(f"  {k:25}: {len(v)}")


if __name__ == "__main__":
    main()
