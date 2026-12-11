import glob
import re

sd_words = [
    r"^entra\b", r"^entrano\b", r"^esce\b", r"^escono\b", r"^parte\b", r"^partono\b",
    r"^siede\b", r"^si alza\b", r"^sviene\b", r"^cade\b", r"^cala la tela\b", r"^sipario\b",
    r"^entre\b", r"^sort\b", r"^sortent\b", r"^il s.éloigne\b",
    r"^ab\b", r"^geht ab\b", r"^abgehen\b", r"^vorhang\b",
    r"^partent\b", r"^s.assied\b"
]

found = []
for fn in sorted(glob.glob("src/data/**/*.ts", recursive=True)):
    if "act" not in fn:
        continue
    op = fn.split("/")[-2]
    with open(fn, encoding="utf-8") as f:
        c = f.read()
    lines = re.findall(r'["\']?id["\']?:\s*["\']([^"\']+)["\'],\s*["\']?original["\']?:\s*["\']([^"\']+)["\']', c)
    for lid, orig in lines:
        for p in sd_words:
            if re.search(p, orig.strip(), re.I):
                found.append((op, fn, lid, orig))

print(f"Total potential leaked stage directions: {len(found)}")
for op, fn, lid, orig in found:
    print(f"[{op}] {lid}: \"{orig}\"")
