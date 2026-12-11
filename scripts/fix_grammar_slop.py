#!/usr/bin/env python3
"""
Sweep src/data/ for grammar-explanation meanings (e.g. "third-person singular present indicative of ...")
and replace them with actual English translations using Google Translate's gtx endpoint.
"""
import os
import re
import json
import time
import urllib.request
import urllib.parse

DATA_DIR = "src/data"
CACHE_PATH = "scripts/grammar_slop_cache.json"

OPERA_LANG = {
    "carmen": "fr",
    "faust": "fr",
    "dieZauberfloete": "de",
    "fidelio": "de",
    "tannhaeuser": "de",
}

PATTERN = re.compile(
    r'("word":\s*"([^"]+)",\s*"lemma":\s*"([^"]+)",\s*"(?:pos|partOfSpeech)":\s*"([^"]+)",\s*"meaning":\s*")([^"]+)(")'
)

GRAMMAR_RE = re.compile(
    r'\b(first-person|second-person|third-person|singular|plural|indicative|subjunctive|imperative|participle|infinitive|gerund|preterite|imperfect|pluperfect|conditional|past tense|present tense|future tense|masculine|feminine|neuter|nominative|accusative|dative|genitive|vocative|ablative|form of|contraction of|diminutive of|augmentative of|superlative of|comparative of)\b',
    re.I,
)

def get_lang(filepath: str) -> str:
    rel = os.path.relpath(filepath, DATA_DIR)
    opera = rel.split(os.sep)[0]
    return OPERA_LANG.get(opera, "it")

def translate_batch(words: list[str], sl: str) -> dict[str, str]:
    if not words:
        return {}
    text = "\n".join(words)
    url = (
        f"https://translate.googleapis.com/translate_a/single"
        f"?client=gtx&sl={sl}&tl=en&dt=t&q=" + urllib.parse.quote(text)
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    translated_full = "".join(seg[0] for seg in data[0] if seg[0])
    lines = [line.strip() for line in translated_full.split("\n")]
    result = {}
    if len(lines) == len(words):
        for w, t in zip(words, lines):
            result[w] = t
    else:
        for w in words:
            try:
                u = (
                    f"https://translate.googleapis.com/translate_a/single"
                    f"?client=gtx&sl={sl}&tl=en&dt=t&q=" + urllib.parse.quote(w)
                )
                r = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(r, timeout=10) as resp2:
                    d2 = json.loads(resp2.read().decode("utf-8"))
                result[w] = "".join(seg[0] for seg in d2[0] if seg[0]).strip()
            except Exception:
                result[w] = ""
            time.sleep(0.05)
    return result

def main():
    cache = {}
    if os.path.exists(CACHE_PATH):
        with open(CACHE_PATH, "r", encoding="utf-8") as f:
            cache = json.load(f)

    needed = set()
    files_to_scan = []
    for root, _, files in os.walk(DATA_DIR):
        for fname in files:
            if fname.endswith(".ts"):
                files_to_scan.append(os.path.join(root, fname))

    for fpath in files_to_scan:
        lang = get_lang(fpath)
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()
        for m in PATTERN.finditer(content):
            w, l, p, mean = m.group(2), m.group(3), m.group(4), m.group(5)
            if GRAMMAR_RE.search(mean):
                key = f"{lang}:{w}"
                if key not in cache:
                    needed.add((lang, w))

    print(f"Unique (lang, word) pairs with grammar-slop meanings: {len(needed)}")

    by_lang: dict[str, list[str]] = {}
    for lang, w in sorted(needed):
        by_lang.setdefault(lang, []).append(w)

    for lang, words in by_lang.items():
        batch_size = 35
        for i in range(0, len(words), batch_size):
            batch = words[i : i + batch_size]
            try:
                res = translate_batch(batch, lang)
                for w, t in res.items():
                    cache[f"{lang}:{w}"] = t
            except Exception as e:
                print(f"Batch error ({lang}, {i}): {e}")
            time.sleep(0.2)
            if (i // batch_size) % 10 == 0:
                print(f"  [{lang}] {min(i + batch_size, len(words))}/{len(words)}")

    with open(CACHE_PATH, "w", encoding="utf-8") as f:
        json.dump(cache, f, ensure_ascii=False, indent=2)

    total_replaced = 0
    files_modified = 0
    for fpath in files_to_scan:
        lang = get_lang(fpath)
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()

        file_replaced = 0

        def replacer(m):
            nonlocal file_replaced
            prefix, w, l, p, mean, suffix = m.groups()
            if GRAMMAR_RE.search(mean):
                t = cache.get(f"{lang}:{w}", "")
                if t and not GRAMMAR_RE.search(t):
                    t_escaped = t.replace('"', '\\"')
                    file_replaced += 1
                    return f"{prefix}{t_escaped}{suffix}"
            return m.group(0)

        new_content = PATTERN.sub(replacer, content)
        if file_replaced > 0:
            with open(fpath, "w", encoding="utf-8") as f:
                f.write(new_content)
            files_modified += 1
            total_replaced += file_replaced

    print(f"Done! Replaced {total_replaced} grammar-slop meanings across {files_modified} files.")

if __name__ == "__main__":
    main()
