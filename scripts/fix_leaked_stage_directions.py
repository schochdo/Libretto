#!/usr/bin/env python3
"""
fix_leaked_stage_directions.py

Removes stage directions that were erroneously parsed as sung dialogue lines
in automated batch imports, moving them to their proper cue stageDirection fields.
"""

import re
from pathlib import Path

ROOT = Path(__file__).parent.parent
DATA = ROOT / 'src' / 'data'

def fix_traviata():
    path = DATA / 'laTraviata' / 'act1.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove a1_s5_c1_l50 ("Entra a sinistra")
    pattern = r',\s*\{\s*"id":\s*"a1_s5_c1_l50",\s*"original":\s*"Entra a sinistra".*?\}\s*\]'
    content = re.sub(pattern, ']', content, flags=re.DOTALL)
    
    # Update stage direction of a1_s5_c1
    content = content.replace(
        '"stageDirection": "Resta concentrata un istante, poi dice",',
        '"stageDirection": "Resta concentrata un istante; alla fine dell\'aria esce rapidamente a sinistra.",'
    )
    content = content.replace(
        '"stageDirectionTranslation": "She stays focused for a moment, then says"',
        '"stageDirectionTranslation": "She remains focused for a moment; at the end of the aria she exits rapidly to the left."'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed laTraviata act1")

def fix_barbiere():
    path = DATA / 'barbiereDiSiviglia' / 'act2.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove a2_s3_c20_l9 and l10 from c20
    pattern = r',\s*\{\s*"id":\s*"a2_s3_c20_l9",\s*"original":\s*"Entra Figaro coi bacile.*?\}\s*\]\s*\}\s*,\s*\{\s*"id":\s*"a2_s3_c21"'
    replacement = r']\n        },\n        {\n          "id": "a2_s3_c21"'
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)

    # Update c21 stageDirection
    content = content.replace(
        '"stageDirection": "avvedendosi di Figaro",',
        '"stageDirection": "Entra Figaro col bacile sotto il braccio, e si pone dietro Bartolo imitando il canto con caricatura; Bartolo se ne avvede.",'
    )
    content = content.replace(
        '"stageDirectionTranslation": "noticing Figaro",',
        '"stageDirectionTranslation": "Figaro enters with the basin under his arm and stands behind Bartolo mimicking his singing in caricature; Bartolo notices him.",'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed barbiereDiSiviglia act2")

def fix_falstaff():
    path = DATA / 'falstaff' / 'act1.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove a1_s2_c147_l2 and l3 from c147
    pattern = r',\s*\{\s*id:\s*"a1_s2_c147_l2",\s*original:\s*"Escono rapidamente.*?\}\s*\]\s*\}\s*,\s*\{\s*id:\s*"a1_s2_c148"'
    replacement = r']\n        },\n        {\n          id: "a1_s2_c148"'
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)

    # Update c148 stageDirection
    content = content.replace(
        'id: "a1_s2_c148",\n          speaker: "Fenton",',
        'id: "a1_s2_c148",\n          speaker: "Fenton",\n          stageDirection: "Escono rapidamente da destra Alice, Meg, Quickly. Nannetta resta, Fenton le torna accanto.",\n          stageDirectionTranslation: "Alice, Meg, and Quickly exit rapidly to the right. Nannetta remains; Fenton returns to her side.",'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed falstaff act1")

def fix_butterfly():
    path = DATA / 'madamaButterfly' / 'act2.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove a2_s3_c36_l2 ("entra trascinando...")
    pattern = r',\s*\{\s*"id":\s*"a2_s3_c36_l2",\s*"original":\s*"entra trascinando.*?\}\s*\]'
    content = re.sub(pattern, ']', content, flags=re.DOTALL)

    # Update stageDirection
    content = content.replace(
        '"stageDirection": "di fuori, gridando",',
        '"stageDirection": "di fuori, gridando; entra trascinando con violenza Goro che tenta inutilmente di sfuggirle.",'
    )
    content = content.replace(
        '"stageDirectionTranslation": "outside, shouting",',
        '"stageDirectionTranslation": "outside, shouting; she enters violently dragging Goro, who tries in vain to escape from her.",'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed madamaButterfly act2")

def fix_figaro():
    path = DATA / 'nozzeDiFigaro' / 'act1.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove a1_s8_c29_l25 ("Partono tutti alla militare")
    pattern = r',\s*\{\s*"id":\s*"a1_s8_c29_l25",\s*"original":\s*"Partono tutti alla militare\.\\n".*?\}\s*\]'
    content = re.sub(pattern, ']', content, flags=re.DOTALL)

    # Add stage direction on c29
    content = content.replace(
        '"pieceTitle": "Non più andrai, farfallone amoroso (Aria)"',
        '"pieceTitle": "Non più andrai, farfallone amoroso (Aria)",\n          "stageDirection": "Partono tutti alla militare.",\n          "stageDirectionTranslation": "They all depart in military fashion."'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed nozzeDiFigaro act1")

def fix_rigoletto():
    path = DATA / 'rigoletto' / 'act1.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # In c17: remove l2 and l3
    pattern1 = r',\s*\{\s*"id":\s*"a1_s1_c17_l2".*?\}\s*,\s*\{\s*"id":\s*"a1_s1_c17_l3".*?\}\s*\]'
    content = re.sub(pattern1, ']', content, flags=re.DOTALL)

    # In c17 add stageDirection
    content = content.replace(
        '"id": "a1_s1_c17",\n          "speaker": "La Contessa di Ceprano",',
        '"id": "a1_s1_c17",\n          "speaker": "La Contessa di Ceprano",\n          "stageDirection": "Il Duca le dà il braccio ed esce con lei.",\n          "stageDirectionTranslation": "The Duke gives her his arm and exits with her.",'
    )

    # In c28: remove l4 ("Sviene")
    pattern2 = r',\s*\{\s*"id":\s*"a1_s6_c28_l4",\s*"original":\s*"Sviene".*?\}\s*\]'
    content = re.sub(pattern2, ']', content, flags=re.DOTALL)

    # In c28 update stageDirection
    content = content.replace(
        '"stageDirection": "Si tocca gli occhi.",\n          "stageDirectionTranslation": "He touches his eyes."',
        '"stageDirection": "Si tocca gli occhi, strappa la benda e cade svenuto.",\n          "stageDirectionTranslation": "He touches his eyes, tears off the blindfold and collapses unconscious."'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed rigoletto act1")

def fix_tosca1():
    path = DATA / 'tosca' / 'act1.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # In a1_s8_c11: remove l2 ("entrano nella Cappella...") and l3 ("fra sé")
    pattern = r',\s*\{\s*"id":\s*"a1_s8_c11_l2".*?\}\s*,\s*\{\s*"id":\s*"a1_s8_c11_l3".*?\}\s*,\s*\{\s*"id":\s*"a1_s8_c11_l4"'
    replacement = r',\n            {\n              "id": "a1_s8_c11_l2"'
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)

    # Re-index remaining lines l4..l12 to l2..l10
    for old_i in range(4, 13):
        content = content.replace(f'"a1_s8_c11_l{old_i}"', f'"a1_s8_c11_l{old_i - 2}"')

    # Update stageDirection
    content = content.replace(
        '"stageDirection": "agitandolo in aria",\n          "stageDirectionTranslation": "waving it in the air"',
        '"stageDirection": "Entrano nella Cappella, poi ritornano: Scarpia, assai contrariato, ha fra le mani un ventaglio chiuso che agita nervosamente; parla fra sé.",\n          "stageDirectionTranslation": "They enter the Chapel, then return: Scarpia, highly vexed, holds a closed fan in his hands which he nervously shakes; speaking to himself."'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed tosca act1")

def fix_tosca2():
    path = DATA / 'tosca' / 'act2.ts'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # In a2_s5_c44: remove l2 ("esce") and l3 ("Scarpia, ritto...")
    pattern = r',\s*\{\s*"id":\s*"a2_s5_c44_l2",\s*"original":\s*"esce".*?\}\s*\]'
    content = re.sub(pattern, ']', content, flags=re.DOTALL)

    # Update c44 stageDirection
    content = content.replace(
        '"stageDirection": "con intenzione",\n          "stageDirectionTranslation": "with intention",',
        '"stageDirection": "con intenzione; poi esce.",\n          "stageDirectionTranslation": "meaningfully; then exits.",'
    )

    # Update c45 stageDirection
    content = content.replace(
        '"id": "a2_s5_c45",\n          "speaker": "Il Barone Scarpia",',
        '"id": "a2_s5_c45",\n          "speaker": "Il Barone Scarpia",\n          "stageDirection": "Scarpia, ritto presso la porta, ascolta Spoletta allontanarsi, poi trasformato nel viso e nei gesti si avvicina con grande passione a Tosca.",\n          "stageDirectionTranslation": "Scarpia, standing near the door, listens to Spoletta depart, then with transformed expression and gestures approaches Tosca with fierce passion.",'
    )

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed tosca act2")

if __name__ == '__main__':
    fix_traviata()
    fix_barbiere()
    fix_falstaff()
    fix_butterfly()
    fix_figaro()
    fix_rigoletto()
    fix_tosca1()
    fix_tosca2()
