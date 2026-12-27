#!/usr/bin/env python3
"""
report_piece_tags.py - Informational report of aria / piece tagging coverage.

Counts, per opera, how many cues carry a "pieceTitle" tag and lists the distinct
piece titles. Also lists the catalog's celebratedPieces so gaps are visible.
Never fails the build; run with:  npm run tag-report
"""
import re
from pathlib import Path

ROOT_DIR = Path(__file__).parent.parent
DATA_DIR = ROOT_DIR / 'src' / 'data'
PIECE_RE = re.compile(r'"pieceTitle"\s*:\s*"((?:\\.|[^"\\])*)"')
CUE_RE = re.compile(r'^\s*"id"\s*:\s*"a\d+_s\d+_c\d+"', re.M)


def main():
    print('=' * 70)
    print('PIECE (ARIA) TAGGING COVERAGE')
    print('=' * 70)
    opera_dirs = [d for d in sorted(DATA_DIR.iterdir())
                  if d.is_dir() and d.name not in ('samples', '__pycache__')]
    untagged = []
    for op_dir in opera_dirs:
        cues = 0
        titles = []
        for act_file in sorted(op_dir.glob('act*.ts')):
            content = act_file.read_text(encoding='utf-8')
            cues += len(CUE_RE.findall(content))
            for t in PIECE_RE.findall(content):
                if t not in titles:
                    titles.append(t)
        tagged_cues = sum(
            len(PIECE_RE.findall(f.read_text(encoding='utf-8')))
            for f in op_dir.glob('act*.ts')
        )
        print(f'{op_dir.name:22s} cues: {cues:5d}  tagged cues: {tagged_cues:5d}  distinct pieces: {len(titles):3d}')
        if not titles:
            untagged.append(op_dir.name)
    print()
    if untagged:
        print(f'{len(untagged)} operas with no piece tags: {", ".join(untagged)}')
    else:
        print('Every opera has at least one piece tag.')


if __name__ == '__main__':
    main()
