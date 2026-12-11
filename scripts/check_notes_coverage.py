import glob
import re

opera_notes = {}
total_lines = 0
total_notes = 0

for fn in sorted(glob.glob("src/data/**/*.ts", recursive=True)):
    if "act" not in fn:
        continue
    op = fn.split("/")[-2]
    if op not in opera_notes:
        opera_notes[op] = {"lines": 0, "notes": 0}
    with open(fn, encoding="utf-8") as f:
        c = f.read()
    # Match lines (id has _l)
    lines = re.findall(r'"id":\s*"[^"]*_l\d+"', c)
    notes = re.findall(r'"grammarNote":\s*"[^"]*"', c)
    opera_notes[op]["lines"] += len(lines)
    opera_notes[op]["notes"] += len(notes)
    total_lines += len(lines)
    total_notes += len(notes)

print(f"Total lines: {total_lines}, Total grammarNotes: {total_notes}\n")
for op, counts in sorted(opera_notes.items()):
    lcount = counts["lines"]
    ncount = counts["notes"]
    pct = (ncount / max(1, lcount)) * 100
    print(f"{op:22} | Lines: {lcount:5} | Notes: {ncount:4} ({pct:4.1f}%)")
