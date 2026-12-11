#!/usr/bin/env python3
"""
Quick scriptable cleanup for dictionary/Wiktionary boilerplate and cross-opera note leaks in src/data/.
"""
import os
import re

DATA_DIR = "src/data"
PATTERN = re.compile(
    r'("word":\s*"([^"]+)",\s*"lemma":\s*"([^"]+)",\s*"(?:pos|partOfSpeech)":\s*"([^"]+)",\s*"meaning":\s*")([^"]+)(")'
)

LETTER_RE = re.compile(r'^The \w+ letter of the .+ alphabet.*$', re.I)
RELATED_TO_RE = re.compile(r'^meanings related to [^:]+:\s*/\s*', re.I)
MIMI_NOTE_RE = re.compile(r'\s*\(Mim[ìi]\'s baptismal name\)', re.I)

def clean_meaning(word: str, mean: str, opera: str) -> str:
    new_mean = mean

    # 1. Cross-opera character note leak (e.g. Lucia (Mimì's baptismal name) in Lucia di Lammermoor)
    if opera != "laBoheme" and MIMI_NOTE_RE.search(new_mean):
        new_mean = MIMI_NOTE_RE.sub("", new_mean).strip()

    # 2. Wiktionary alphabet boilerplate
    if LETTER_RE.match(new_mean):
        new_mean = word

    # 3. "meanings related to X: / ..." prefix
    new_mean = RELATED_TO_RE.sub("", new_mean).strip()

    # 4. Trim overly long dictionary dumps (> 60 chars) to first concise sense(s)
    if len(new_mean) > 60 and " / " in new_mean:
        parts = [p.strip() for p in new_mean.split(" / ") if p.strip()]
        trimmed = parts[0]
        if len(parts) > 1 and len(trimmed) + len(parts[1]) + 3 <= 55:
            trimmed = f"{trimmed} / {parts[1]}"
        new_mean = trimmed

    return new_mean

def main():
    total_cleaned = 0
    files_modified = 0

    for root, _, files in os.walk(DATA_DIR):
        for fname in files:
            if not fname.endswith(".ts"):
                continue
            fpath = os.path.join(root, fname)
            opera = os.path.relpath(fpath, DATA_DIR).split(os.sep)[0]

            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()

            file_cleaned = 0

            def replacer(m):
                nonlocal file_cleaned
                prefix, w, l, p, mean, suffix = m.groups()
                cleaned = clean_meaning(w, mean, opera)
                if cleaned and cleaned != mean:
                    file_cleaned += 1
                    return f"{prefix}{cleaned}{suffix}"
                return m.group(0)

            new_content = PATTERN.sub(replacer, content)
            if file_cleaned > 0:
                with open(fpath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                files_modified += 1
                total_cleaned += file_cleaned

    print(f"Done! Cleaned {total_cleaned} entries across {files_modified} files.")

if __name__ == "__main__":
    main()
