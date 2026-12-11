#!/usr/bin/env python3
"""
Update laTraviata Act 1:
- Brindisi (a1_s2_c35, c36, c37)
- Scena ed Aria (a1_s5_c1)
Fixes broken enjambments, false friend translations, POS tags, and adds rich grammarNotes.
"""

from pathlib import Path
import re

ROOT = Path(__file__).parent.parent
FILE = ROOT / 'src' / 'data' / 'laTraviata' / 'act1.ts'

with open(FILE, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Brindisi a1_s2_c35
c35_clean = """{
          "id": "a1_s2_c35",
          "speaker": "Alfredo",
          "pieceTitle": "Libiamo ne' lieti calici (Brindisi)",
          "lines": [
            {
              "id": "a1_s2_c35_l1",
              "original": "Libiam ne' lieti calici",
              "literal": "Let us drink from the joyful chalices,",
              "tokens": [
                {
                  "word": "Libiam",
                  "lemma": "libare",
                  "pos": "verb",
                  "meaning": "let us drink / sip (1st plural hortative)"
                },
                {
                  "word": "ne'",
                  "lemma": "nei",
                  "pos": "preposition",
                  "meaning": "in the / from the (in + i)"
                },
                {
                  "word": "lieti",
                  "lemma": "lieto",
                  "pos": "adjective",
                  "meaning": "joyful / glad (masculine plural)"
                },
                {
                  "word": "calici",
                  "lemma": "calice",
                  "pos": "noun",
                  "meaning": "chalices / drinking glasses"
                }
              ],
              "grammarNote": "The celebrated Brindisi (Drinking Song). 'Libiam' is the apocopated hortative subjunctive ('let us drink/sip'), and 'ne\\'' is the poetic contraction of 'nei' (in the / from the)."
            },
            {
              "id": "a1_s2_c35_l2",
              "original": "Che la bellezza infiora,",
              "literal": "which beauty adorns with flowers,",
              "tokens": [
                {
                  "word": "Che",
                  "lemma": "che",
                  "pos": "pronoun",
                  "meaning": "which / that"
                },
                {
                  "word": "la",
                  "lemma": "il",
                  "pos": "particle",
                  "meaning": "the (feminine singular)"
                },
                {
                  "word": "bellezza",
                  "lemma": "bellezza",
                  "pos": "noun",
                  "meaning": "beauty"
                },
                {
                  "word": "infiora",
                  "lemma": "infiorare",
                  "pos": "verb",
                  "meaning": "adorns with flowers / garlands (3rd singular present)"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l3",
              "original": "E la fuggevol ora",
              "literal": "and let the fleeting hour",
              "tokens": [
                {
                  "word": "E",
                  "lemma": "e",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "la",
                  "lemma": "il",
                  "pos": "particle",
                  "meaning": "the (feminine singular)"
                },
                {
                  "word": "fuggevol",
                  "lemma": "fuggevole",
                  "pos": "adjective",
                  "meaning": "fleeting / transient"
                },
                {
                  "word": "ora",
                  "lemma": "ora",
                  "pos": "noun",
                  "meaning": "hour / moment"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l4",
              "original": "S'inebri a voluttà.",
              "literal": "intoxicate itself with delight.",
              "tokens": [
                {
                  "word": "S'",
                  "lemma": "si",
                  "pos": "pronoun",
                  "meaning": "itself (reflexive pronoun)"
                },
                {
                  "word": "inebri",
                  "lemma": "inebriare",
                  "pos": "verb",
                  "meaning": "intoxicate / inebriate (3rd singular subjunctive)"
                },
                {
                  "word": "a",
                  "lemma": "a",
                  "pos": "preposition",
                  "meaning": "with / to"
                },
                {
                  "word": "voluttà",
                  "lemma": "voluttà",
                  "pos": "noun",
                  "meaning": "pleasure / sensual delight"
                }
              ],
              "grammarNote": "Enjambment from the previous line: 'E la fuggevol ora s\\'inebri a voluttà' forms a complete optative clause: 'and may the fleeting hour intoxicate itself with pleasure!'"
            },
            {
              "id": "a1_s2_c35_l5",
              "original": "Libiam ne' dolci fremiti",
              "literal": "Let us drink amid the sweet thrills",
              "tokens": [
                {
                  "word": "Libiam",
                  "lemma": "libare",
                  "pos": "verb",
                  "meaning": "let us drink / sip (1st plural hortative)"
                },
                {
                  "word": "ne'",
                  "lemma": "nei",
                  "pos": "preposition",
                  "meaning": "in the / amid the (in + i)"
                },
                {
                  "word": "dolci",
                  "lemma": "dolce",
                  "pos": "adjective",
                  "meaning": "sweet (plural)"
                },
                {
                  "word": "fremiti",
                  "lemma": "fremito",
                  "pos": "noun",
                  "meaning": "thrills / shudders / quivers"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l6",
              "original": "Che suscita l'amore,",
              "literal": "that love awakens,",
              "tokens": [
                {
                  "word": "Che",
                  "lemma": "che",
                  "pos": "pronoun",
                  "meaning": "that / which"
                },
                {
                  "word": "suscita",
                  "lemma": "suscitare",
                  "pos": "verb",
                  "meaning": "awakens / arouses / inspires (3rd singular present)"
                },
                {
                  "word": "l'",
                  "lemma": "il",
                  "pos": "particle",
                  "meaning": "the (elided)"
                },
                {
                  "word": "amore",
                  "lemma": "amore",
                  "pos": "noun",
                  "meaning": "love"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l7",
              "original": "Poiché quell'occhio al core",
              "literal": "for that eye directly to the heart",
              "tokens": [
                {
                  "word": "Poiché",
                  "lemma": "poiché",
                  "pos": "conjunction",
                  "meaning": "since / because / for"
                },
                {
                  "word": "quell'",
                  "lemma": "quello",
                  "pos": "adjective",
                  "meaning": "that (elided)"
                },
                {
                  "word": "occhio",
                  "lemma": "occhio",
                  "pos": "noun",
                  "meaning": "eye"
                },
                {
                  "word": "al",
                  "lemma": "al",
                  "pos": "preposition",
                  "meaning": "to the (a + il)"
                },
                {
                  "word": "core",
                  "lemma": "cuore",
                  "pos": "noun",
                  "meaning": "heart (poetic form)"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l8",
              "original": "Onnipotente va.",
              "literal": "strikes all-powerfully.",
              "tokens": [
                {
                  "word": "Onnipotente",
                  "lemma": "onnipotente",
                  "pos": "adverb",
                  "meaning": "all-powerfully / omnipotently"
                },
                {
                  "word": "va",
                  "lemma": "andare",
                  "pos": "verb",
                  "meaning": "goes / strikes (3rd singular present)"
                }
              ],
              "grammarNote": "Syntactic enjambment: 'Poiché quell\\'occhio al core onnipotente va' ('For that eye strikes all-powerfully to the heart'). Alfredo looks directly into Violetta's eyes, declaring the irresistible power of her gaze."
            },
            {
              "id": "a1_s2_c35_l9",
              "original": "Libiamo, amor fra i calici",
              "literal": "Let us drink: love, amid the chalices,",
              "tokens": [
                {
                  "word": "Libiamo",
                  "lemma": "libare",
                  "pos": "verb",
                  "meaning": "let us drink (1st plural hortative)"
                },
                {
                  "word": "amor",
                  "lemma": "amore",
                  "pos": "noun",
                  "meaning": "love (shortened poetic form)"
                },
                {
                  "word": "fra",
                  "lemma": "fra",
                  "pos": "preposition",
                  "meaning": "among / amid"
                },
                {
                  "word": "i",
                  "lemma": "il",
                  "pos": "particle",
                  "meaning": "the (masculine plural)"
                },
                {
                  "word": "calici",
                  "lemma": "calice",
                  "pos": "noun",
                  "meaning": "chalices / cups"
                }
              ]
            },
            {
              "id": "a1_s2_c35_l10",
              "original": "Più caldi baci avrà.",
              "literal": "shall have warmer kisses.",
              "tokens": [
                {
                  "word": "Più",
                  "lemma": "più",
                  "pos": "adverb",
                  "meaning": "more"
                },
                {
                  "word": "caldi",
                  "lemma": "caldo",
                  "pos": "adjective",
                  "meaning": "warm / ardent (masculine plural)"
                },
                {
                  "word": "baci",
                  "lemma": "bacio",
                  "pos": "noun",
                  "meaning": "kisses"
                },
                {
                  "word": "avrà",
                  "lemma": "avere",
                  "pos": "verb",
                  "meaning": "will have (3rd singular future)"
                }
              ],
              "grammarNote": "The climax of Alfredo's stanza: 'amor fra i calici più caldi baci avrà' ('love amid the wine cups shall reap warmer kisses')."
            }
          ]
        },
        {\\n          \\"id\\": \\"a1_s2_c36\\","""

content = re.sub(r'\{\s*"id":\s*"a1_s2_c35".*?\{\s*"id":\s*"a1_s2_c36",', c35_clean, content, flags=re.DOTALL)

# 2. Update a1_s2_c36 literals
content = content.replace(
    '"literal": "Libiamo, love among the glasses"',
    '"literal": "Let us drink: love, amid the chalices,"'
)
content = content.replace(
    '"literal": "The warmer kisses he will have."',
    '"literal": "shall have warmer kisses."'
)

# 3. Update a1_s2_c37 Violetta's stanza
content = content.replace(
    '"literal": "I will know how to divide between you"',
    '"literal": "Among you I shall share"'
)
content = content.replace(
    '"literal": "My joyful time;"',
    '"literal": "my joyful hours;"'
)
content = content.replace(
    '"literal": "Everything is madness in the world"',
    '"literal": "All is folly in the world"'
)
content = content.replace(
    '"literal": "What is not pleasure."',
    '"literal": "that is not pleasure."'
)
content = content.replace(
    '"literal": "Let\'s enjoy, fleeting and quick"',
    '"literal": "Let us enjoy: fleeting and swift"'
)
content = content.replace(
    '"literal": "It is the joy of love;"',
    '"literal": "is the joy of love;"'
)

# 4. Update a1_s5_c1 (Violetta's Scena ed Aria)
replacements = [
    ('"literal": "It\'s strange! it\'s strange! in core"', '"literal": "It is strange! It is strange! In my heart"'),
    ('"literal": "Sculpted I have those accents!"', '"literal": "I have those words engraved!"'),
    ('"literal": "Would serious love be misfortune for me?"', '"literal": "Would a serious love be a misfortune for me?"'),
    ('"literal": "What do you resolve, my troubled soul?"', '"literal": "What do you resolve, o my troubled soul?"'),
    ('"literal": "No man yet ignited you with O joy"', '"literal": "No man had ever kindled you... O joy"'),
    ('"literal": "That I did not know, to be loved by loving!"', '"literal": "that I never knew: to be loved while loving!"'),
    ('"literal": "And I can disdain her"', '"literal": "And could I disdain it"'),
    ('"literal": "For the arid follies of my life?"', '"literal": "for the barren follies of my life?"'),
    ('"literal": "Ah, perhaps he is the soul"', '"literal": "Ah, perhaps he is the one whom my soul,"'),
    ('"literal": "Alone in the riots"', '"literal": "solitary amid the social whirl,"'),
    ('"literal": "He often enjoyed playing"', '"literal": "often rejoiced to paint"'),
    ('"literal": "Of its occult colors!"', '"literal": "with its own secret colors!"'),
    ('"literal": "He is modest and alert"', '"literal": "He who, modest and watchful,"'),
    ('"literal": "To the egret ascended thresholds,"', '"literal": "climbed to my ailing threshold,"'),
    ('"literal": "And new fever ignited,"', '"literal": "and kindled a new fever,"'),
    ('"literal": "Waking up to love."', '"literal": "awakening me to love."'),
    ('"literal": "To that love that is heartbeat"', '"literal": "To that love which is the pulse"'),
    ('"literal": "Of the entire universe,"', '"literal": "of the entire universe,"'),
    ('"literal": "Mysterious, haughty,"', '"literal": "mysterious, sublime,"'),
    ('"literal": "Cross and delight to the heart."', '"literal": "cross and delight to the heart."'),
    ('"literal": "To me, girl, a candid"', '"literal": "To me as a maiden, a pure"'),
    ('"literal": "And trepid desire"', '"literal": "and trembling desire"'),
    ('"literal": "He portrayed him as very sweet"', '"literal": "this love portrayed as the sweetest"'),
    ('"literal": "Lord of the future,"', '"literal": "master of my future,"'),
    ('"literal": "When the ray in the skies"', '"literal": "when in the heavens the radiance"'),
    ('"literal": "I saw her beauty,"', '"literal": "of its beauty I saw,"'),
    ('"literal": "And all of me grazed"', '"literal": "and my whole being nourished itself"'),
    ('"literal": "Of that divine error."', '"literal": "on that divine illusion."'),
    ('"literal": "Feel what love is a heartbeat"', '"literal": "I felt that love is the pulse"'),
    ('"literal": "Cross and delight the heart!"', '"literal": "cross and delight to the heart!"'),
    ('"literal": "Crazy! madness, vain delirium, this is it!"', '"literal": "Folly! Folly! A vain delirium is this!"'),
    ('"literal": "Poor woman, alone"', '"literal": "Poor woman, alone,"'),
    ('"literal": "Abandoned in this"', '"literal": "abandoned in this"'),
    ('"literal": "Populous desert"', '"literal": "populous desert"'),
    ('"literal": "Which call Paris,"', '"literal": "which they call Paris,"'),
    ('"literal": "What more do I hope for?"', '"literal": "what more do I hope for now?"'),
    ('"literal": "What should I do!"', '"literal": "What must I do!"'),
    ('"literal": "Of voluptuousness in the vortices perish."', '"literal": "and perish in the whirlpools of pleasure!"'),
    ('"literal": "Always free of myself"', '"literal": "Always free must I"'),
    ('"literal": "Fooling from joy to joy,"', '"literal": "frolic from joy to joy,"'),
    ('"literal": "I want my life to flow"', '"literal": "I will that my life flow"'),
    ('"literal": "Along the paths of pleasure,"', '"literal": "along the paths of pleasure,"'),
    ('"literal": "Let the day be born, or the day die,"', '"literal": "whether the day be born, or the day die,"'),
    ('"literal": "Always happy to meet you"', '"literal": "ever joyful in the gatherings,"'),
    ('"literal": "Always new delights"', '"literal": "to ever-new delights"'),
    ('"literal": "My thoughts fly."', '"literal": "must my thoughts take flight."')
]

for old, new in replacements:
    content = content.replace(old, new)

# Add rich grammar notes
note1 = "A famous 4-verse enjambment: 'Ah, fors\'è lui che l\'anima solinga ne\' tumulti godea sovente pingere de\' suoi colori occulti' ('Ah, perhaps he is the one whom my soul, lonely in the bustle of worldly life, often took pleasure in painting in its secret colors')."
content = content.replace(
    '"id": "a1_s5_c1_l10",\n              "original": "Solinga ne\' tumulti",\n              "literal": "solitary amid the social whirl,"',
    f'"id": "a1_s5_c1_l10",\n              "original": "Solinga ne\' tumulti",\n              "literal": "solitary amid the social whirl,",\n              "grammarNote": "{note1}"'
)

note2 = "'All\'egre soglie' is poetic Italian from Latin 'aeger' (sick/ailing) and 'soglia' (threshold) — referring to Alfredo discreetly coming daily to inquire about Violetta when she was bedridden with tuberculosis."
content = content.replace(
    '"id": "a1_s5_c1_l14",\n              "original": "All\'egre soglie ascese,",\n              "literal": "climbed to my ailing threshold,"',
    f'"id": "a1_s5_c1_l14",\n              "original": "All\'egre soglie ascese,",\n              "literal": "climbed to my ailing threshold,",\n              "grammarNote": "{note2}"'
)

note3 = "'Croce e delizia al cor' (cross and delight to the heart) is Piave's defining oxymoron for love throughout La traviata: an ecstatic source of divine bliss that brings inescapable suffering and sacrifice."
content = content.replace(
    '"id": "a1_s5_c1_l20",\n              "original": "Croce e delizia al cor.",\n              "literal": "cross and delight to the heart."',
    f'"id": "a1_s5_c1_l20",\n              "original": "Croce e delizia al cor.",\n              "literal": "cross and delight to the heart.",\n              "grammarNote": "{note3}"'
)

note4 = "'Vo\'' is the apocopated form of 'voglio' (I want / I will), asserting her defiant agency against her tragic fate."
content = content.replace(
    '"id": "a1_s5_c1_l44",\n              "original": "Vo\' che scorra il viver mio",\n              "literal": "I will that my life flow"',
    f'"id": "a1_s5_c1_l44",\n              "original": "Vo\' che scorra il viver mio",\n              "literal": "I will that my life flow",\n              "grammarNote": "{note4}"'
)

with open(FILE, 'w', encoding='utf-8') as f:
    f.write(content)

print("laTraviata Act 1 updated successfully.")
