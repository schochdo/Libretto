#!/usr/bin/env python3
"""
Local SQLite database for Libretto lexicon & token management.
Usage:
  python3 scripts/db_sync.py import         # Import all src/data/**/*.ts into scripts/libretto.db
  python3 scripts/db_sync.py audit          # Instant SQL audit of remaining issues
  python3 scripts/db_sync.py apply-lexicon  # Push lexicon meanings back to src/data/**/*.ts
"""
import os
import re
import sys
import sqlite3

DB_PATH = "scripts/libretto.db"
DATA_DIR = "src/data"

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

def get_lang(filepath: str) -> str:
    rel = os.path.relpath(filepath, DATA_DIR)
    opera = rel.split(os.sep)[0]
    return OPERA_LANG.get(opera, "it")

def init_db(conn: sqlite3.Connection):
    conn.executescript("""
        CREATE TABLE IF NOT EXISTS lexicon (
            lang TEXT NOT NULL,
            word TEXT NOT NULL,
            pos TEXT NOT NULL,
            meaning TEXT NOT NULL,
            PRIMARY KEY (lang, word, pos)
        );
        CREATE TABLE IF NOT EXISTS tokens (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            opera TEXT NOT NULL,
            lang TEXT NOT NULL,
            file_path TEXT NOT NULL,
            word TEXT NOT NULL,
            lemma TEXT NOT NULL,
            pos TEXT NOT NULL,
            meaning TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS opera_status (
            opera TEXT NOT NULL,
            act TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'python_cleaned',
            notes TEXT DEFAULT '',
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (opera, act)
        );
        CREATE INDEX IF NOT EXISTS idx_tokens_word ON tokens(lang, word, pos);
    """)

def cmd_import():
    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)
    conn = sqlite3.connect(DB_PATH)
    init_db(conn)

    token_rows = []
    lex_counts: dict[tuple[str, str, str], dict[str, int]] = {}

    for root, _, files in os.walk(DATA_DIR):
        for fname in sorted(files):
            if not fname.endswith(".ts"):
                continue
            fpath = os.path.join(root, fname)
            opera = os.path.relpath(fpath, DATA_DIR).split(os.sep)[0]
            lang = get_lang(fpath)
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()
            for m in PATTERN.finditer(content):
                w, l, p, mean = m.group(2), m.group(3), m.group(4), m.group(5)
                token_rows.append((opera, lang, fpath, w, l, p, mean))
                key = (lang, w, p)
                lex_counts.setdefault(key, {})
                lex_counts[key][mean] = lex_counts[key].get(mean, 0) + 1

    conn.executemany(
        "INSERT INTO tokens (opera, lang, file_path, word, lemma, pos, meaning) VALUES (?, ?, ?, ?, ?, ?, ?)",
        token_rows,
    )

    lex_rows = []
    for (lang, w, p), counts in lex_counts.items():
        best_meaning = max(counts.items(), key=lambda kv: kv[1])[0]
        lex_rows.append((lang, w, p, best_meaning))

    conn.executemany(
        "INSERT OR REPLACE INTO lexicon (lang, word, pos, meaning) VALUES (?, ?, ?, ?)",
        lex_rows,
    )
    # Populate opera_status for every opera/act
    acts_seen = set()
    for _, _, fpath, _, _, _, _ in token_rows:
        rel = os.path.relpath(fpath, DATA_DIR)
        parts = rel.split(os.sep)
        if len(parts) == 2:
            acts_seen.add((parts[0], parts[1].replace(".ts", "")))
    conn.executemany(
        "INSERT OR IGNORE INTO opera_status (opera, act, status) VALUES (?, ?, 'python_cleaned')",
        sorted(acts_seen),
    )
    conn.commit()
    print(f"Imported {len(token_rows)} tokens and {len(lex_rows)} unique lexicon entries into {DB_PATH}.")
    conn.close()

def cmd_audit():
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    total = cur.execute("SELECT COUNT(*) FROM tokens").fetchone()[0]
    same = cur.execute("SELECT COUNT(*) FROM tokens WHERE lower(word) = lower(meaning)").fetchone()[0]
    long_m = cur.execute("SELECT COUNT(*) FROM tokens WHERE length(meaning) > 60").fetchone()[0]
    unique_lex = cur.execute("SELECT COUNT(*) FROM lexicon").fetchone()[0]
    print(f"Database Audit ({DB_PATH}):")
    print(f"  Total tokens:       {total}")
    print(f"  Unique lexicon:     {unique_lex}")
    print(f"  word == meaning:    {same}")
    print(f"  meaning > 60 chars: {long_m}")
    conn.close()

def cmd_apply_lexicon():
    conn = sqlite3.connect(DB_PATH)
    lex = {}
    for lang, w, p, mean in conn.execute("SELECT lang, word, pos, meaning FROM lexicon"):
        lex[(lang, w, p)] = mean
    conn.close()

    total_updated = 0
    files_modified = 0
    for root, _, files in os.walk(DATA_DIR):
        for fname in sorted(files):
            if not fname.endswith(".ts"):
                continue
            fpath = os.path.join(root, fname)
            lang = get_lang(fpath)
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()

            file_updated = 0

            def replacer(m):
                nonlocal file_updated
                prefix, w, l, p, mean, suffix = m.groups()
                new_mean = lex.get((lang, w, p))
                if new_mean and new_mean != mean:
                    file_updated += 1
                    return f"{prefix}{new_mean}{suffix}"
                return m.group(0)

            new_content = PATTERN.sub(replacer, content)
            if file_updated > 0:
                with open(fpath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                files_modified += 1
                total_updated += file_updated

    print(f"Applied lexicon: updated {total_updated} tokens across {files_modified} files.")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "audit"
    if cmd == "import":
        cmd_import()
    elif cmd == "audit":
        cmd_audit()
    elif cmd == "apply-lexicon":
        cmd_apply_lexicon()
    else:
        print("Usage: python3 scripts/db_sync.py [import|audit|apply-lexicon]")
