import glob
import re

opera_files = sorted(glob.glob("src/data/**/*.ts", recursive=True))

patterns = [
    (r"\bill-\w+", "ill- prefix"),
    (r"\bwell-\w+", "well- prefix"),
    (r"is not worth [A-Z]", "inverted worth"),
    (r"gives [a-z ]*into", "gives into idiom"),
    (r"\bworth of\b", "worth of"),
    (r"\bto me makes\b", "German word order calque"),
    (r"\bmakes to me\b", "German word order calque"),
    (r"\bthe heart is\b", "invented copula heart"),
    (r"\bthe soul is\b", "invented copula soul"),
    (r"\bthe mind is\b", "invented copula mind"),
    (r"\bwho to (?:her|him|them)\b", "word-for-word calque"),
]

matches_found = []

for fn in opera_files:
    if "act" not in fn:
        continue
    op = fn.split("/")[-2]
    with open(fn, encoding="utf-8") as f:
        content = f.read()

    # match lines
    # can be with or without quotes on keys
    lines = re.findall(
        r'(?:["\']?id["\']?):\s*["\']([^"\']+)["\'],\s*'
        r'(?:["\']?original["\']?):\s*["\']([^"\']+)["\'],\s*'
        r'(?:["\']?literal["\']?):\s*["\']([^"\']+)["\']',
        content
    )

    for lid, orig, lit in lines:
        for p, label in patterns:
            m = re.search(p, lit, re.IGNORECASE)
            if m:
                matches_found.append((op, fn, lid, orig, lit, label, m.group(0)))

print(f"Total suspicious patterns found: {len(matches_found)}\n")
for op, fn, lid, orig, lit, label, matched in matches_found[:100]:
    print(f"[{op}] {lid}: '{orig}' -> '{lit}' ({label}: '{matched}')")
