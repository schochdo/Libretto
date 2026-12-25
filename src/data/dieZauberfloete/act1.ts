import { Act } from '../../types/libretto';

export const dieZauberfloeteAct1: Act = {
  "actNumber": 1,
  "title": "Act I",
  "originalSetting": "Das Theater ist eine felsige Gegend, hier und da mit Bäumen überwachsen; auf beiden Seiten sind gangbare Berge, nebst einem runden Tempel.",
  "setting": "The stage is a rocky landscape, overgrown here and there with trees; on both sides are mountains with paths, beside a round temple.",
  "scenes": [
    {
      "sceneNumber": 1,
      "title": "Zu Hilfe! Zu Hilfe! (Introduktion)",
      "titleTranslation": "To help! To help! (Introduction)",
      "originalDescription": "Tamino im prächtigen Jagdkleide eilt von einem Felsen herunter, eine Schlange verfolgt ihn. Drei verschleierte Damen der Königin der Nacht erscheinen und töten das Ungeheuer.",
      "description": "Tamino, in magnificent hunting clothes, rushes down from a rock with a serpent chasing him. Three veiled ladies of the Queen of the Night appear and kill the monster.",
      "cues": [
        {
          "id": "a1_s1_c1",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c1_l1",
              "original": "Zu Hilfe! Zu Hilfe! sonst bin ich verloren,",
              "literal": "Help! Help! Or I'm doomed,",
              "tokens": [
                {
                  "word": "Zu Hilfe",
                  "lemma": "Hilfe",
                  "pos": "noun",
                  "meaning": "help!",
                  "notes": "Idiomatic cry for help ('To help!')."
                },
                {
                  "word": "sonst",
                  "lemma": "sonst",
                  "pos": "adverb",
                  "meaning": "otherwise"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "verloren",
                  "lemma": "verlieren",
                  "pos": "verb",
                  "meaning": "lost",
                  "notes": "Past participle describing state (e.g. 'lost', 'ruined')."
                }
              ],
              "grammarNote": "In German, the verb always takes the second spot. Starting with 'Otherwise' (Sonst) pushes the verb 'am' (bin) ahead of the subject 'I' (ich): 'sonst bin ich' = 'otherwise I am'."
            },
            {
              "id": "a1_s1_c1_l2",
              "original": "der listigen Schlange zum Opfer erkoren –",
              "literal": "chosen as prey for the cunning serpent—",
              "tokens": [
                {
                  "word": "der listigen Schlange",
                  "lemma": "Schlange",
                  "pos": "noun",
                  "meaning": "to the cunning serpent",
                  "notes": "Dative singular feminine with weak adjective ending '-en'."
                },
                {
                  "word": "zum Opfer",
                  "lemma": "Opfer",
                  "pos": "noun",
                  "meaning": "as prey",
                  "notes": "Contraction of 'zu dem Opfer'."
                },
                {
                  "word": "erkoren",
                  "lemma": "erkiesen",
                  "pos": "verb",
                  "meaning": "chosen",
                  "notes": "Archaic past participle of erkiesen (to choose/destine)."
                }
              ]
            },
            {
              "id": "a1_s1_c1_l3",
              "original": "barmherzige Götter! Schon nahet sie sich,",
              "literal": "merciful gods! Already it's getting closer,",
              "tokens": [
                {
                  "word": "barmherzige",
                  "lemma": "barmherzig",
                  "pos": "adjective",
                  "meaning": "merciful"
                },
                {
                  "word": "Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "Gods"
                },
                {
                  "word": "Schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "nahet",
                  "lemma": "nahen",
                  "pos": "verb",
                  "meaning": "approaches",
                  "notes": "Archaic third-person singular inflection '-et'."
                },
                {
                  "word": "sie sich",
                  "lemma": "sich nahen",
                  "pos": "pronoun",
                  "meaning": "it itself",
                  "notes": "Reflexive verb 'sich nahen'."
                }
              ],
              "grammarNote": "Starting with 'Already' (Schon) pulls the verb ahead of the subject ('nahet sie sich' = 'it is drawing near'). In German, 'sich nahen' (to near oneself) is reflexive, meaning 'to approach' or 'to draw near'."
            },
            {
              "id": "a1_s1_c1_l4",
              "original": "ach rettet mich, ach rettet, schützet mich!",
              "literal": "oh save me, oh save me, protect me!",
              "tokens": [
                {
                  "word": "ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "rettet",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "save"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "schützet",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c2",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 1: Introduktion",
          "stageDirection": "Er fällt in Ohnmacht; sogleich öffnet sich die Pforte des Tempels; drei verschleierte Damen kommen heraus, jede mit einem silbernen Wurfspieß.",
          "stageDirectionTranslation": "He faints; at once the temple doors open; three veiled ladies come out, each holding a silver spear.",
          "lines": []
        },
        {
          "id": "a1_s1_c3",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c3_l1",
              "original": "Stirb, Ungeheuer, durch uns're Macht!",
              "literal": "Die, monster, by our power!",
              "tokens": [
                {
                  "word": "Stirb",
                  "lemma": "sterben",
                  "pos": "verb",
                  "meaning": "Die"
                },
                {
                  "word": "Ungeheuer",
                  "lemma": "Ungeheuer",
                  "pos": "noun",
                  "meaning": "monster"
                },
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "uns're",
                  "lemma": "unser",
                  "pos": "pronoun",
                  "meaning": "our"
                },
                {
                  "word": "Macht",
                  "lemma": "Macht",
                  "pos": "noun",
                  "meaning": "Power"
                }
              ]
            },
            {
              "id": "a1_s1_c3_l2",
              "original": "Triumph! Triumph! Sie ist vollbracht",
              "literal": "Triumph! Triumph! It is accomplished,",
              "tokens": [
                {
                  "word": "Triumph",
                  "lemma": "Triumph",
                  "pos": "noun",
                  "meaning": "triumph"
                },
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "vollbracht",
                  "lemma": "vollbringen",
                  "pos": "verb",
                  "meaning": "accomplished",
                  "notes": "Inseparable prefix verb voll-bringen; past participle."
                }
              ]
            },
            {
              "id": "a1_s1_c3_l3",
              "original": "die Heldentat! Er ist befreit",
              "literal": "the heroic deed! He is freed",
              "tokens": [
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Heldentat",
                  "lemma": "Heldentat",
                  "pos": "noun",
                  "meaning": "heroic deed (Held + Tat)"
                },
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "befreit",
                  "lemma": "befreien",
                  "pos": "verb",
                  "meaning": "freed"
                }
              ]
            },
            {
              "id": "a1_s1_c3_l4",
              "original": "durch uns'res Armes Tapferkeit.",
              "literal": "by the bravery of our arms.",
              "tokens": [
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "uns'res Armes",
                  "lemma": "Arm",
                  "pos": "noun",
                  "meaning": "our arms"
                },
                {
                  "word": "Tapferkeit",
                  "lemma": "Tapferkeit",
                  "pos": "noun",
                  "meaning": "bravery"
                }
              ],
              "grammarNote": "Genitive construction: 'uns'res Armes Tapferkeit' = the bravery of our arm."
            }
          ]
        },
        {
          "id": "a1_s1_c4",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "stageDirection": "ihn betrachtend",
          "stageDirectionTranslation": "looking at him",
          "lines": [
            {
              "id": "a1_s1_c4_l1",
              "original": "Ein holder Jüngling, sanft und schön!",
              "literal": "What a charming young man, gentle and handsome!",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "holder",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "charming"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "sanft",
                  "lemma": "sanft",
                  "pos": "adjective",
                  "meaning": "gentle"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c5",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c5_l1",
              "original": "So schön, als ich noch nie geseh'n.",
              "literal": "Handsomer than anyone I've ever seen.",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "noch nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never before"
                },
                {
                  "word": "geseh'n",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "seen",
                  "notes": "The helping verb 'have' is omitted in classical verse."
                }
              ],
              "grammarNote": "In classical verse, the helping verb 'have' (habe) is often dropped at the end of a clause: 'gesehen [habe]' = 'have seen'."
            }
          ]
        },
        {
          "id": "a1_s1_c6",
          "speaker": "Third Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c6_l1",
              "original": "Ja, ja, gewiß! zum Malen schön.",
              "literal": "Yes, yes, indeed! Handsome enough to paint.",
              "tokens": [
                {
                  "word": "gewiß",
                  "lemma": "gewiss",
                  "pos": "adverb",
                  "meaning": "indeed"
                },
                {
                  "word": "zum Malen schön",
                  "lemma": "malen",
                  "pos": "idiom",
                  "meaning": "picture-perfect handsome",
                  "notes": "Literally 'handsome enough to paint'."
                },
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c7",
          "speaker": "All Three Ladies",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c7_l1",
              "original": "Würd' ich mein Herz der Liebe weih'n,",
              "literal": "If I were to devote my heart to love,",
              "tokens": [
                {
                  "word": "Würd'",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "were I to (subjunctive)",
                  "notes": "Verb-first conditional: 'Würde ich' = If I were to..."
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "weih'n",
                  "lemma": "weihen",
                  "pos": "verb",
                  "meaning": "to devote"
                }
              ],
              "grammarNote": "Just like saying 'Were I to...' in English, German can express an 'if' condition without using 'wenn' simply by putting the verb first: 'Würd' ich...' (Were I to... / If I were to...)."
            },
            {
              "id": "a1_s1_c7_l2",
              "original": "so müßt' es dieser Jüngling sein.",
              "literal": "it would have to be this young man.",
              "tokens": [
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "müßt'",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "would have to"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "dieser Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "this young man"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            },
            {
              "id": "a1_s1_c7_l3",
              "original": "Laßt uns zu uns'rer Fürstin eilen,",
              "literal": "Let's hurry to our princess,",
              "tokens": [
                {
                  "word": "Laßt uns",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let us (let us)"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "Fürstin",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess"
                },
                {
                  "word": "eilen",
                  "lemma": "eilen",
                  "pos": "verb",
                  "meaning": "hurry"
                }
              ]
            },
            {
              "id": "a1_s1_c7_l4",
              "original": "ihr diese Nachricht zu erteilen.",
              "literal": "to give her this news.",
              "tokens": [
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Nachricht",
                  "lemma": "Nachricht",
                  "pos": "noun",
                  "meaning": "news"
                },
                {
                  "word": "zu erteilen",
                  "lemma": "erteilen",
                  "pos": "verb",
                  "meaning": "to give"
                }
              ],
              "grammarNote": "Infinitive clause with 'zu erteilen' taking dative 'ihr' and accusative 'diese Nachricht'."
            },
            {
              "id": "a1_s1_c7_l5",
              "original": "Vielleicht daß dieser schöne Mann,",
              "literal": "Perhaps this handsome man",
              "tokens": [
                {
                  "word": "Vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "perhaps"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "dieser",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "schöne",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                }
              ]
            },
            {
              "id": "a1_s1_c7_l6",
              "original": "die vor'ge Ruh' ihr geben kann.",
              "literal": "can restore her former peace of mind.",
              "tokens": [
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "vor'ge",
                  "lemma": "vorig",
                  "pos": "adjective",
                  "meaning": "former"
                },
                {
                  "word": "Ruh'",
                  "lemma": "Ruhe",
                  "pos": "noun",
                  "meaning": "peace"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "geben kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can give",
                  "notes": "Verb-final in subordinate clause introduced by 'daß'."
                }
              ],
              "grammarNote": "Subordinate clause word order: finite verb 'kann' placed at the very end."
            }
          ]
        },
        {
          "id": "a1_s1_c8",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c8_l1",
              "original": "So geht und sagt es ihr,",
              "literal": "Then go and tell her,",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "geht",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "sagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                }
              ]
            },
            {
              "id": "a1_s1_c8_l2",
              "original": "ich bleib' indessen hier. –",
              "literal": "I'll stay here in the meantime.",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bleib'",
                  "lemma": "bleiben",
                  "pos": "verb",
                  "meaning": "stay"
                },
                {
                  "word": "indessen",
                  "lemma": "indessen",
                  "pos": "adverb",
                  "meaning": "in the meantime"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c9",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c9_l1",
              "original": "Nein, nein, geht ihr nur hin,",
              "literal": "No, no, you go ahead,",
              "tokens": [
                {
                  "word": "Nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                },
                {
                  "word": "geht",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "nur hin",
                  "lemma": "hin",
                  "pos": "particle",
                  "meaning": "ahead (go on)"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just (encouraging)"
                }
              ]
            },
            {
              "id": "a1_s1_c9_l2",
              "original": "ich wache hier für ihn!",
              "literal": "I'll keep watch over him here!",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wache",
                  "lemma": "wachen",
                  "pos": "verb",
                  "meaning": "keep watch"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "für ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "for him"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c10",
          "speaker": "Third Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c10_l1",
              "original": "Nein, nein, das kann nicht sein,",
              "literal": "No, no, that can't be,",
              "tokens": [
                {
                  "word": "Nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "kann nicht sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "cannot be"
                }
              ]
            },
            {
              "id": "a1_s1_c10_l2",
              "original": "ich schütze ihn allein!",
              "literal": "I'll guard him on my own!",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "schütze",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "on my own"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c11",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c11_l1",
              "original": "Ich bleib' indessen hier ...",
              "literal": "I'll stay here in the meantime...",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bleib",
                  "lemma": "bleiben",
                  "pos": "verb",
                  "meaning": "Stay"
                },
                {
                  "word": "indessen",
                  "lemma": "indessen",
                  "pos": "adverb",
                  "meaning": "in the meantime"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c12",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c12_l1",
              "original": "Ich wache hier für ihn ...",
              "literal": "I'll keep watch over him here...",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wache",
                  "lemma": "wachen",
                  "pos": "verb",
                  "meaning": "keep watch"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "für",
                  "lemma": "fürlegen",
                  "pos": "preposition",
                  "meaning": "for (over)"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him (acc.)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c13",
          "speaker": "Third Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c13_l1",
              "original": "Ich schütze ihn allein ...",
              "literal": "I'll guard him on my own...",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "schütze",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him (acc.)"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "on my own"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c14",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c14_l1",
              "original": "... ich bleibe ...",
              "literal": "...I'll stay...",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bleibe",
                  "lemma": "bleiben",
                  "pos": "verb",
                  "meaning": "remain"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c15",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c15_l1",
              "original": "... ich wache ...",
              "literal": "...I'll watch...",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wache",
                  "lemma": "wachen",
                  "pos": "verb",
                  "meaning": "watch"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c16",
          "speaker": "Third Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c16_l1",
              "original": "... ich schütze ...",
              "literal": "...I'll guard...",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "schütze",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c17",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c17_l1",
              "original": "... ich!",
              "literal": "...I will!",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c18",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c18_l1",
              "original": "... ich!",
              "literal": "...I will!",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c19",
          "speaker": "Third Lady",
          "pieceTitle": "Nr. 1: Introduktion",
          "lines": [
            {
              "id": "a1_s1_c19_l1",
              "original": "... ich!",
              "literal": "...I will!",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s1_c20",
          "speaker": "All Three Ladies",
          "pieceTitle": "Nr. 1: Introduktion",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s1_c20_l1",
              "original": "Ich sollte fort! Ei, ei! wie fein!",
              "literal": "I should leave! Oh, how clever!",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "sollte fort",
                  "lemma": "fortsollen",
                  "pos": "verb",
                  "meaning": "should leave",
                  "notes": "Modal 'sollen' with directional adverb 'fort' acting as verb."
                },
                {
                  "word": "Ei, ei",
                  "lemma": "ei",
                  "pos": "interjection",
                  "meaning": "well, well!"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "fein",
                  "lemma": "fein",
                  "pos": "adjective",
                  "meaning": "clever"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l2",
              "original": "Sie wären gern bei ihm allein.",
              "literal": "They'd love to be alone with him.",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "wären gern",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "would love to be",
                  "notes": "Subjunctive II 'wären' + adverb 'gern'."
                },
                {
                  "word": "bei",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "ihm",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "to him"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l3",
              "original": "Nein, nein, das kann nicht sein!",
              "literal": "No, no, that can't happen!",
              "tokens": [
                {
                  "word": "Nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "particle",
                  "meaning": "not"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "to be"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l4",
              "original": "Was sollte ich darum nicht geben,",
              "literal": "What wouldn't I give",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "sollte",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "darum",
                  "lemma": "darum",
                  "pos": "pronoun",
                  "meaning": "for that"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "geben",
                  "lemma": "geben",
                  "pos": "verb",
                  "meaning": "give"
                }
              ],
              "grammarNote": "Rhetorical question: 'What would I not give for that...'"
            },
            {
              "id": "a1_s1_c20_l5",
              "original": "könnt' ich mit diesem Jüngling leben!",
              "literal": "if I could live with this young man!",
              "tokens": [
                {
                  "word": "könnt' ich",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "could I (hypothetical wish)"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "diesem",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "leben",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live"
                }
              ],
              "grammarNote": "Placing the verb first expresses a wish: 'könnt' ich...' means 'Could I but...' or 'If only I could...'."
            },
            {
              "id": "a1_s1_c20_l6",
              "original": "Hätt' ich ihn doch so ganz allein!",
              "literal": "If only I had him all to myself!",
              "tokens": [
                {
                  "word": "Hätt' ich",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "if only I had"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "only (wish particle)"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "completely"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ],
              "grammarNote": "Putting the verb first with 'doch' expresses an earnest wish: 'Hätt' ich ihn doch...' = 'If only I had him!'."
            },
            {
              "id": "a1_s1_c20_l7",
              "original": "Doch keine geht, es kann nicht sein.",
              "literal": "Yet none of us is leaving, it's no use.",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "yet"
                },
                {
                  "word": "keine",
                  "lemma": "kein",
                  "pos": "pronoun",
                  "meaning": "none"
                },
                {
                  "word": "geht",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "leaves"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l8",
              "original": "Am besten ist es nun, ich geh'.",
              "literal": "The best thing now is for me to go.",
              "tokens": [
                {
                  "word": "Am besten",
                  "lemma": "gut",
                  "pos": "adjective",
                  "meaning": "best"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "geh'",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l9",
              "original": "Du Jüngling schön und liebevoll,",
              "literal": "You young man, handsome and loving,",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "liebevoll",
                  "lemma": "liebevoll",
                  "pos": "adjective",
                  "meaning": "loving"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l10",
              "original": "du trauter Jüngling, lebe wohl,",
              "literal": "you dear young man, goodbye,",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "trauter",
                  "lemma": "traut",
                  "pos": "adjective",
                  "meaning": "dear"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "lebe wohl",
                  "lemma": "leben",
                  "pos": "idiom",
                  "meaning": "farewell (literally: live well)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "adverb",
                  "meaning": "well (in 'lebe wohl': farewell)"
                }
              ]
            },
            {
              "id": "a1_s1_c20_l11",
              "original": "bis ich dich wiederseh'.",
              "literal": "until I see you again.",
              "tokens": [
                {
                  "word": "bis",
                  "lemma": "bis",
                  "pos": "conjunction",
                  "meaning": "until"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wiederseh'",
                  "lemma": "wiedersehen",
                  "pos": "verb",
                  "meaning": "see again (separable prefix verb in subordinate clause)"
                }
              ],
              "grammarNote": "Separable verb prefix 'wieder-' stays attached to verb stem at end of subordinate clause."
            }
          ]
        },
        {
          "id": "a1_s1_c21",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "erwacht, sieht furchtsam umher",
          "stageDirectionTranslation": "wakes up, looks around fearfully",
          "lines": [
            {
              "id": "a1_s1_c21_l1",
              "original": "Wo bin ich! Ist's Fantasie, daß ich noch lebe? oder hat eine höhere Macht mich gerettet?",
              "literal": "Where am I! Am I imagining that I'm still alive? Or did a higher power save me?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is it"
                },
                {
                  "word": "Fantasie",
                  "lemma": "Fantasie",
                  "pos": "noun",
                  "meaning": "illusion (imagination)"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that",
                  "notes": "Historical spelling 'daß' for modern 'dass'."
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "lebe",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "höhere Macht",
                  "lemma": "Macht",
                  "pos": "noun",
                  "meaning": "higher power"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "gerettet",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "saved"
                }
              ],
              "grammarNote": "In direct questions, the verb immediately follows the question word ('Wo bin ich' = 'Where am I'). In clauses starting with 'daß' (that), the verb 'lebe' (live) moves to the very end of the clause."
            }
          ]
        },
        {
          "id": "a1_s1_c22",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "steht auf, sieht umher",
          "stageDirectionTranslation": "stands up, looks around",
          "lines": [
            {
              "id": "a1_s1_c22_l1",
              "original": "Wie? – Die bösartige Schlange liegt todt zu meinen Füßen? –",
              "literal": "What? The vicious serpent lies dead at my feet?",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "what"
                },
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "bösartige",
                  "lemma": "bösartig",
                  "pos": "adjective",
                  "meaning": "vicious"
                },
                {
                  "word": "Schlange",
                  "lemma": "Schlange",
                  "pos": "noun",
                  "meaning": "serpent"
                },
                {
                  "word": "liegt",
                  "lemma": "liegen",
                  "pos": "verb",
                  "meaning": "lies"
                },
                {
                  "word": "todt",
                  "lemma": "tot",
                  "pos": "adjective",
                  "meaning": "dead",
                  "notes": "Historical spelling 'todt' for modern 'tot'."
                },
                {
                  "word": "zu meinen Füßen",
                  "lemma": "Fuß",
                  "pos": "idiom",
                  "meaning": "at my feet"
                }
              ],
              "grammarNote": "Archaic spelling 'todt' (modern 'tot'). Declarative word order used as an incredulous rhetorical question."
            }
          ]
        },
        {
          "id": "a1_s1_c23",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "Man hört von fern ein Waldflötchen, worunter das Orchester piano accompagnirt. Tamino spricht unter dem Ritornell",
          "stageDirectionTranslation": "A small woodland flute is heard from far away, while the orchestra accompanies softly. Tamino speaks during the ritornello",
          "lines": [
            {
              "id": "a1_s1_c23_l1",
              "original": "Was hör' ich? Wo bin ich? Welch' unbekannter Ort! –",
              "literal": "What's that I hear? Where am I? What an unfamiliar place!",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "hör'",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "hear",
                  "notes": "Shortened poetic form of 'höre' (to hear)."
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "Welch'",
                  "lemma": "welch",
                  "pos": "adjective",
                  "meaning": "what a"
                },
                {
                  "word": "unbekannter",
                  "lemma": "unbekannt",
                  "pos": "adjective",
                  "meaning": "unfamiliar"
                },
                {
                  "word": "Ort",
                  "lemma": "Ort",
                  "pos": "noun",
                  "meaning": "place"
                }
              ],
              "grammarNote": "In questions, the verb naturally comes before the subject ('What do I hear?', 'Where am I?'). 'Welch'' is a shortened, poetic form of 'Welcher' ('What an unknown place!')."
            },
            {
              "id": "a1_s1_c23_l2",
              "original": "Ha, eine männliche Figur nähert sich dem Thal.",
              "literal": "Aha, a man's figure is approaching the valley.",
              "tokens": [
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "aha"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "männliche",
                  "lemma": "männlich",
                  "pos": "adjective",
                  "meaning": "male"
                },
                {
                  "word": "Figur",
                  "lemma": "Figur",
                  "pos": "noun",
                  "meaning": "figure"
                },
                {
                  "word": "nähert sich",
                  "lemma": "nähern",
                  "pos": "verb",
                  "meaning": "is approaching"
                },
                {
                  "word": "dem Thal",
                  "lemma": "Tal",
                  "pos": "noun",
                  "meaning": "the valley",
                  "notes": "Archaic spelling 'Thal' for modern 'Tal'; dative singular."
                }
              ],
              "grammarNote": "Reflexive verb 'sich nähern' governing the dative object 'dem Thal'."
            }
          ]
        },
        {
          "id": "a1_s1_c24",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "versteckt sich hinter einem Baume",
          "stageDirectionTranslation": "hides behind a tree",
          "lines": []
        }
      ]
    },
    {
      "sceneNumber": 2,
      "title": "Der Vogelfänger bin ich ja (Lied)",
      "titleTranslation": "The bird-catcher am I indeed (Song)",
      "originalDescription": "Papageno kommt einen Fußsteig herunter mit einer großen Vogelsteige auf dem Rücken und einer fünftönigen Panflöte in der Hand.",
      "description": "Papageno comes down a footpath with a large birdcage on his back and a five-tone panpipe in his hand.",
      "cues": [
        {
          "id": "a1_s2_c1",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 2: Lied",
          "lines": [
            {
              "id": "a1_s2_c1_l1",
              "original": "Der Vogelfänger bin ich ja –",
              "literal": "I'm the birdcatcher, yes indeed—",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Vogelfänger",
                  "lemma": "Vogelfänger",
                  "pos": "noun",
                  "meaning": "bird-catcher (Vogel + Fänger)"
                },
                {
                  "word": "bin ich",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am I"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "indeed (modal)"
                }
              ],
              "grammarNote": "Putting 'The birdcatcher' (Der Vogelfänger) at the very front puts dramatic spotlight on his job. In German, this pushes the verb 'am' (bin) ahead of 'I' (ich): literally 'The birdcatcher am I!'."
            },
            {
              "id": "a1_s2_c1_l2",
              "original": "stets lustig heißa hopsasa!",
              "literal": "always cheerful, hey-ho, tra-la-la!",
              "tokens": [
                {
                  "word": "stets",
                  "lemma": "stets",
                  "pos": "adverb",
                  "meaning": "always"
                },
                {
                  "word": "lustig",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "cheerful"
                },
                {
                  "word": "heißa",
                  "lemma": "heißa",
                  "pos": "interjection",
                  "meaning": "hey-ho"
                },
                {
                  "word": "hopsasa",
                  "lemma": "hopsasa",
                  "pos": "interjection",
                  "meaning": "tra-la-la"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l3",
              "original": "Ich Vogelfänger bin bekannt",
              "literal": "I, the birdcatcher, am well known",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Vogelfänger",
                  "lemma": "Vogelfänger",
                  "pos": "noun",
                  "meaning": "birdcatcher"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "bekannt",
                  "lemma": "kennen",
                  "pos": "adjective",
                  "meaning": "well known"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l4",
              "original": "bei Alt und Jung im ganzen Land.",
              "literal": "to young and old across the whole country.",
              "tokens": [
                {
                  "word": "bei Alt und Jung",
                  "lemma": "alt",
                  "pos": "idiom",
                  "meaning": "to young and old alike"
                },
                {
                  "word": "im",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in the"
                },
                {
                  "word": "ganzen",
                  "lemma": "ganz",
                  "pos": "adjective",
                  "meaning": "whole"
                },
                {
                  "word": "Land",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "country"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l5",
              "original": "Weiß mit dem Locken umzugehn",
              "literal": "I know how to handle lures",
              "tokens": [
                {
                  "word": "Weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Locken",
                  "lemma": "locken",
                  "pos": "noun",
                  "meaning": "lures (bird-calling)"
                },
                {
                  "word": "umzugehn",
                  "lemma": "umgehen",
                  "pos": "verb",
                  "meaning": "to handle"
                }
              ],
              "grammarNote": "Infinitive construction with separable prefix: 'um-zu-gehen'."
            },
            {
              "id": "a1_s2_c1_l6",
              "original": "und mich aufs Pfeifen zu verstehn!",
              "literal": "and how to whistle with the best of them!",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "aufs Pfeifen",
                  "lemma": "Pfeifen",
                  "pos": "noun",
                  "meaning": "at whistling"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "verstehn",
                  "lemma": "sich verstehen auf",
                  "pos": "verb",
                  "meaning": "to be skilled at"
                }
              ],
              "grammarNote": "'sich auf etwas verstehen' is an idiom meaning 'to be skilled at something' or 'to know one's craft' (literally: 'to understand oneself upon something')."
            },
            {
              "id": "a1_s2_c1_l7",
              "original": "Drum kann ich froh und lustig sein,",
              "literal": "That's why I can be happy and carefree,",
              "tokens": [
                {
                  "word": "Drum",
                  "lemma": "darum",
                  "pos": "adverb",
                  "meaning": "that's why"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "froh",
                  "lemma": "froh",
                  "pos": "adjective",
                  "meaning": "happy"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "lustig",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "cheerful"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ],
              "grammarNote": "Starting with 'drum' (short for darum / 'that's why') pulls the verb before the subject."
            },
            {
              "id": "a1_s2_c1_l8",
              "original": "denn alle Vögel sind ja mein.",
              "literal": "because all the birds are mine.",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "pronoun",
                  "meaning": "mine (predicative possessive)"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l9",
              "original": "Der Vogelfänger bin ich ja –",
              "literal": "I'm the birdcatcher, yes indeed—",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Vogelfänger",
                  "lemma": "Vogelfänger",
                  "pos": "noun",
                  "meaning": "bird-catcher (Vogel + Fänger)"
                },
                {
                  "word": "bin ich",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am I"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "indeed (modal)"
                }
              ],
              "grammarNote": "Putting 'The birdcatcher' (Der Vogelfänger) at the very front puts dramatic spotlight on his job. In German, this pushes the verb 'am' (bin) ahead of 'I' (ich): literally 'The birdcatcher am I!'."
            },
            {
              "id": "a1_s2_c1_l10",
              "original": "stets lustig, heißa hopsasa!",
              "literal": "always cheerful, hey-ho, tra-la-la!",
              "tokens": [
                {
                  "word": "stets",
                  "lemma": "stets",
                  "pos": "adverb",
                  "meaning": "always"
                },
                {
                  "word": "lustig",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "cheerful"
                },
                {
                  "word": "heißa",
                  "lemma": "heißa",
                  "pos": "interjection",
                  "meaning": "hey-ho!"
                },
                {
                  "word": "hopsasa",
                  "lemma": "hopsasa",
                  "pos": "interjection",
                  "meaning": "tra-la-la!"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l11",
              "original": "Ich Vogelfänger bin bekannt",
              "literal": "I, the birdcatcher, am well known",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Vogelfänger",
                  "lemma": "Vogelfänger",
                  "pos": "noun",
                  "meaning": "birdcatcher"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "bekannt",
                  "lemma": "kennen",
                  "pos": "adjective",
                  "meaning": "well known"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l12",
              "original": "bei Alt und Jung im ganzen Land.",
              "literal": "to young and old across the whole country.",
              "tokens": [
                {
                  "word": "bei Alt und Jung",
                  "lemma": "alt",
                  "pos": "idiom",
                  "meaning": "to young and old alike"
                },
                {
                  "word": "im",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in the"
                },
                {
                  "word": "ganzen",
                  "lemma": "ganz",
                  "pos": "adjective",
                  "meaning": "whole"
                },
                {
                  "word": "Land",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "country"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l13",
              "original": "Ein Netz für Mädchen möchte ich,",
              "literal": "I'd love a net for girls,",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Netz",
                  "lemma": "Netz",
                  "pos": "noun",
                  "meaning": "Net"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "Girls"
                },
                {
                  "word": "möchte",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "would like"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ],
              "grammarNote": "Papageno puts 'A net...' at the front to emphasize what he wants, which pushes the verb 'would like' (möchte) ahead of 'I' (ich): literally 'A net would I like'."
            },
            {
              "id": "a1_s2_c1_l14",
              "original": "ich fing' sie dutzendweis' für mich.",
              "literal": "I'd catch them by the dozen for myself.",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "fing'",
                  "lemma": "fangen",
                  "pos": "verb",
                  "meaning": "would catch"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "them"
                },
                {
                  "word": "dutzendweis'",
                  "lemma": "dutzendweise",
                  "pos": "adverb",
                  "meaning": "by the dozen"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l15",
              "original": "Dann sperrte ich sie bei mir ein,",
              "literal": "Then I'd lock them up at my place,",
              "tokens": [
                {
                  "word": "Dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "sperrte",
                  "lemma": "einsperren",
                  "pos": "verb",
                  "meaning": "would lock up (with 'ein')"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "them"
                },
                {
                  "word": "bei mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "at my place"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                }
              ],
              "grammarNote": "Separable verb prefix 'ein' at the clause bracket end."
            },
            {
              "id": "a1_s2_c1_l16",
              "original": "und alle Mädchen wären mein.",
              "literal": "and all the girls would be mine.",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girls"
                },
                {
                  "word": "wären",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "would be"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l17",
              "original": "Wenn alle Mädchen wären mein,",
              "literal": "If all the girls were mine,",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girls"
                },
                {
                  "word": "wären",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l18",
              "original": "so tauschte ich brav Zucker ein:",
              "literal": "I'd gladly trade for sugar:",
              "tokens": [
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "tauschte",
                  "lemma": "eintauschen",
                  "pos": "verb",
                  "meaning": "would trade (with 'ein')"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "brav",
                  "lemma": "brav",
                  "pos": "adverb",
                  "meaning": "gladly"
                },
                {
                  "word": "Zucker",
                  "lemma": "Zucker",
                  "pos": "noun",
                  "meaning": "sugar"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l19",
              "original": "die, welche mir am liebsten wär',",
              "literal": "whichever one I liked the best,",
              "tokens": [
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "the one"
                },
                {
                  "word": "welche",
                  "lemma": "welcher",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "am liebsten",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "best (preferred)"
                },
                {
                  "word": "wär'",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                }
              ],
              "grammarNote": "Dative of interest ('mir am liebsten')."
            },
            {
              "id": "a1_s2_c1_l20",
              "original": "der gäb' ich gleich den Zucker her.",
              "literal": "I'd give her the sugar right away.",
              "tokens": [
                {
                  "word": "der",
                  "lemma": "die",
                  "pos": "pronoun",
                  "meaning": "the"
                },
                {
                  "word": "gäb'",
                  "lemma": "hergeben",
                  "pos": "verb",
                  "meaning": "would give (with 'her')"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "gleich",
                  "lemma": "gleich",
                  "pos": "adverb",
                  "meaning": "right away"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Zucker",
                  "lemma": "Zucker",
                  "pos": "noun",
                  "meaning": "sugar"
                },
                {
                  "word": "her",
                  "lemma": "her",
                  "pos": "particle",
                  "meaning": "over"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l21",
              "original": "Und küßte sie mich zärtlich dann,",
              "literal": "And if she kissed me tenderly then,",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "küßte",
                  "lemma": "küssen",
                  "pos": "verb",
                  "meaning": "kissed"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "zärtlich",
                  "lemma": "zärtlich",
                  "pos": "adverb",
                  "meaning": "tenderly"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                }
              ],
              "grammarNote": "Hypothetical condition expressed through verb-initial syntax ('küßte sie mich...')."
            },
            {
              "id": "a1_s2_c1_l22",
              "original": "wär' sie mein Weib und ich ihr Mann.",
              "literal": "she'd be my wife and I her husband.",
              "tokens": [
                {
                  "word": "wär'",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "would be"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "wife"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "husband"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l23",
              "original": "Sie schlief' an meiner Seite ein,",
              "literal": "She'd fall asleep right by my side,",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "schlief'",
                  "lemma": "einschlafen",
                  "pos": "verb",
                  "meaning": "would fall asleep (with ein)"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "meiner",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Seite",
                  "lemma": "Seite",
                  "pos": "noun",
                  "meaning": "side"
                }
              ]
            },
            {
              "id": "a1_s2_c1_l24",
              "original": "ich wiegte wie ein Kind sie ein.",
              "literal": "I'd rock her gently like a child.",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wiegte",
                  "lemma": "einwiegen",
                  "pos": "verb",
                  "meaning": "would rock to sleep (with ein)"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Kind",
                  "lemma": "Kind",
                  "pos": "noun",
                  "meaning": "child"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c2",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "nimmt ihn bey der Hand",
          "stageDirectionTranslation": "takes him by the hand",
          "lines": [
            {
              "id": "a1_s2_c2_l1",
              "original": "He da!",
              "literal": "Hey there!",
              "tokens": [
                {
                  "word": "He da",
                  "lemma": "he da",
                  "pos": "interjection",
                  "meaning": "hey there!"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c3",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c3_l1",
              "original": "Was do!",
              "literal": "What's that!",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "do",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there",
                  "notes": "Dialectal Viennese form 'do' for standard 'da'."
                }
              ],
              "grammarNote": "Viennese dialect coloring 'Was do!' for standard German 'Was da!'."
            }
          ]
        },
        {
          "id": "a1_s2_c4",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c4_l1",
              "original": "Sag mir, du lustiger Freund, wer du seyst?",
              "literal": "Tell me, my cheerful friend, who are you?",
              "tokens": [
                {
                  "word": "Sag",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "Say"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "lustiger",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "cheerful"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "seyst",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "might be",
                  "notes": "Archaic spelling 'seyst' for modern subjunctive I 'seist'."
                }
              ],
              "grammarNote": "Subjunctive I 'seyst' in indirect question with verb-final placement."
            }
          ]
        },
        {
          "id": "a1_s2_c5",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c5_l1",
              "original": "Wer ich bin?",
              "literal": "Who am I?",
              "tokens": [
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c6",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c6_l1",
              "original": "Dumme Frage!",
              "literal": "Stupid question!",
              "tokens": [
                {
                  "word": "Dumme",
                  "lemma": "dumm",
                  "pos": "adjective",
                  "meaning": "stupid"
                },
                {
                  "word": "Frage",
                  "lemma": "Frage",
                  "pos": "noun",
                  "meaning": "question"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c7",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "laut",
          "stageDirectionTranslation": "aloud",
          "lines": [
            {
              "id": "a1_s2_c7_l1",
              "original": "Ein Mensch, wie du. – Wenn ich dich nun fragte, wer du bist? –",
              "literal": "A human being, like you. What if I asked you who you are?",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Mensch",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "human being"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "conjunction",
                  "meaning": "like"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "fragte",
                  "lemma": "fragen",
                  "pos": "verb",
                  "meaning": "asked (subjunctive)"
                },
                {
                  "word": "wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                }
              ],
              "grammarNote": "Hypothetical conditional clause with subjunctive II 'fragte' and verb-final order."
            }
          ]
        },
        {
          "id": "a1_s2_c8",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c8_l1",
              "original": "So würde ich dir antworten, daß ich aus fürstlichem Geblüte bin.",
              "literal": "Then I would answer that I come from royal blood.",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "antworten",
                  "lemma": "antworten",
                  "pos": "verb",
                  "meaning": "answer"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "aus",
                  "lemma": "aus",
                  "pos": "preposition",
                  "meaning": "out of"
                },
                {
                  "word": "fürstlichem",
                  "lemma": "fürstlich",
                  "pos": "adjective",
                  "meaning": "princely"
                },
                {
                  "word": "Geblüte",
                  "lemma": "Geblüt",
                  "pos": "noun",
                  "meaning": "blood (lineage)",
                  "notes": "Archaic dative form 'Geblüte' for modern 'Geblüt'."
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                }
              ],
              "grammarNote": "Starting with 'So' (Then) puts the verb before the subject ('würde ich' = 'would I'), and the clause starting with 'daß' (that) places the verb 'bin' (am) at the very end."
            }
          ]
        },
        {
          "id": "a1_s2_c9",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c9_l1",
              "original": "Das ist mir zu hoch. – Mußt dich deutlicher erklären, wenn ich dich verstehen soll!",
              "literal": "That's over my head. You'll have to explain yourself more clearly if you want me to understand you!",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "zu hoch",
                  "lemma": "hoch",
                  "pos": "idiom",
                  "meaning": "over my head"
                },
                {
                  "word": "Mußt",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "deutlicher",
                  "lemma": "deutlich",
                  "pos": "adverb",
                  "meaning": "more clearly"
                },
                {
                  "word": "erklären",
                  "lemma": "erklären",
                  "pos": "verb",
                  "meaning": "explain"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "verstehen",
                  "lemma": "verstehen",
                  "pos": "verb",
                  "meaning": "understand"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "am to"
                }
              ],
              "grammarNote": "'Das ist mir zu hoch' is an idiom literally meaning 'That is too high for me' (it's over my head / beyond me). In casual spoken German, Papageno drops the pronoun 'Du' (You) before 'Mußt' (You must)."
            }
          ]
        },
        {
          "id": "a1_s2_c10",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c10_l1",
              "original": "Mein Vater ist Fürst, der über viele Länder und Menschen herrscht; darum nennt man mich Prinz.",
              "literal": "My father is a prince who rules over many lands and people; that's why they call me a prince.",
              "tokens": [
                {
                  "word": "Mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vater",
                  "lemma": "Vater",
                  "pos": "noun",
                  "meaning": "father"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Fürst",
                  "lemma": "Fürst",
                  "pos": "noun",
                  "meaning": "prince (sovereign)"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "über",
                  "lemma": "über",
                  "pos": "preposition",
                  "meaning": "over"
                },
                {
                  "word": "viele",
                  "lemma": "viel",
                  "pos": "adjective",
                  "meaning": "many"
                },
                {
                  "word": "Länder",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "lands"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "people"
                },
                {
                  "word": "herrscht",
                  "lemma": "herrschen",
                  "pos": "verb",
                  "meaning": "rules"
                },
                {
                  "word": "darum",
                  "lemma": "darum",
                  "pos": "adverb",
                  "meaning": "therefore"
                },
                {
                  "word": "nennt",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "calls"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince (king's son)"
                }
              ],
              "grammarNote": "In 18th-century German, 'Fürst' denotes a reigning sovereign, whereas 'Prinz' is the son of a ruler. Starting with 'darum' (therefore) pulls the verb before the subject ('darum nennt man mich')."
            }
          ]
        },
        {
          "id": "a1_s2_c11",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c11_l1",
              "original": "Länder? – Menschen? – Prinz? –",
              "literal": "Lands? People? Prince?",
              "tokens": [
                {
                  "word": "Länder",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "lands"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "people"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c12",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c12_l1",
              "original": "Daher frag' ich dich! –",
              "literal": "That's why I'm asking you!",
              "tokens": [
                {
                  "word": "Daher",
                  "lemma": "daher",
                  "pos": "adverb",
                  "meaning": "that's why"
                },
                {
                  "word": "frag'",
                  "lemma": "fragen",
                  "pos": "verb",
                  "meaning": "ask"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ],
              "grammarNote": "Starting with 'Daher' (That's why) pulls the verb before the subject ('Daher frag' ich dich' = 'That's why I'm asking you'). The final 'e' in 'frage' is dropped for natural spoken rhythm."
            }
          ]
        },
        {
          "id": "a1_s2_c13",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c13_l1",
              "original": "Langsam! laß mich fragen. – Sag du mir zuvor: Gibt's außer diesen Bergen auch noch Länder und Menschen?",
              "literal": "Slow down! Let me ask the questions. Tell me first: beyond these mountains, are there really other lands and people?",
              "tokens": [
                {
                  "word": "Langsam",
                  "lemma": "langsam",
                  "pos": "adverb",
                  "meaning": "slowly"
                },
                {
                  "word": "laß",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "fragen",
                  "lemma": "fragen",
                  "pos": "verb",
                  "meaning": "ask"
                },
                {
                  "word": "Sag",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "zuvor",
                  "lemma": "zuvor",
                  "pos": "adverb",
                  "meaning": "first"
                },
                {
                  "word": "Gibt's",
                  "lemma": "geben",
                  "pos": "verb",
                  "meaning": "are there"
                },
                {
                  "word": "außer",
                  "lemma": "außer",
                  "pos": "preposition",
                  "meaning": "beyond"
                },
                {
                  "word": "diesen",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Bergen",
                  "lemma": "Berg",
                  "pos": "noun",
                  "meaning": "mountains"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "Länder",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "lands"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "people"
                }
              ],
              "grammarNote": "Contraction 'Gibt's' for 'gibt es'. Dative after preposition 'außer'."
            }
          ]
        },
        {
          "id": "a1_s2_c14",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c14_l1",
              "original": "Viele Tausende!",
              "literal": "Many thousands!",
              "tokens": [
                {
                  "word": "Viele",
                  "lemma": "viel",
                  "pos": "pronoun",
                  "meaning": "many"
                },
                {
                  "word": "Tausende",
                  "lemma": "Tausend",
                  "pos": "noun",
                  "meaning": "thousands"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c15",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c15_l1",
              "original": "Da ließ sich eine Speculation mit meinen Vögeln machen.",
              "literal": "There's a business venture I could run with my birds.",
              "tokens": [
                {
                  "word": "Da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "ließ sich",
                  "lemma": "sich lassen",
                  "pos": "idiom",
                  "meaning": "could be done (with 'machen')"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Speculation",
                  "lemma": "Spekulation",
                  "pos": "noun",
                  "meaning": "business venture",
                  "notes": "Historical spelling with 'c'."
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "meinen",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vögeln",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "machen",
                  "lemma": "machen",
                  "pos": "verb",
                  "meaning": "make"
                }
              ],
              "grammarNote": "'Da ließe sich...' is an idiom meaning 'There is a business opportunity to be had' (literally: 'there let itself a speculation be made')."
            }
          ]
        },
        {
          "id": "a1_s2_c16",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c16_l1",
              "original": "Nun sag' du mir, in welcher Gegend wir sind. –",
              "literal": "Now tell me what region we're in.",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "sag'",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "say"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "welcher",
                  "lemma": "welcher",
                  "pos": "adjective",
                  "meaning": "which"
                },
                {
                  "word": "Gegend",
                  "lemma": "Gegend",
                  "pos": "noun",
                  "meaning": "region"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                }
              ],
              "grammarNote": "Indirect question 'in welcher Gegend wir sind' with verb-final placement."
            }
          ]
        },
        {
          "id": "a1_s2_c17",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "sieht sich um",
          "stageDirectionTranslation": "looks around",
          "lines": [
            {
              "id": "a1_s2_c17_l1",
              "original": "In welcher Gegend? Zwischen Thälern und Bergen.",
              "literal": "What region? Between valleys and mountains.",
              "tokens": [
                {
                  "word": "In",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "welcher",
                  "lemma": "welcher",
                  "pos": "adjective",
                  "meaning": "which"
                },
                {
                  "word": "Gegend",
                  "lemma": "Gegend",
                  "pos": "noun",
                  "meaning": "region"
                },
                {
                  "word": "Zwischen",
                  "lemma": "zwischen",
                  "pos": "preposition",
                  "meaning": "between"
                },
                {
                  "word": "Thälern",
                  "lemma": "Tal",
                  "pos": "noun",
                  "meaning": "valleys",
                  "notes": "Archaic spelling 'Thälern' with 'h'."
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Bergen",
                  "lemma": "Berg",
                  "pos": "noun",
                  "meaning": "mountains"
                }
              ],
              "grammarNote": "Archaic spelling 'Thälern' (modern 'Tälern'). Two-way preposition 'zwischen' takes dative for location."
            }
          ]
        },
        {
          "id": "a1_s2_c18",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c18_l1",
              "original": "Schon recht! aber wie nennt man eigentlich diese Gegend? – wer beherrscht sie?",
              "literal": "Fair enough! But what is this region actually called? Who rules it?",
              "tokens": [
                {
                  "word": "Schon recht",
                  "lemma": "recht",
                  "pos": "idiom",
                  "meaning": "fair enough"
                },
                {
                  "word": "Schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "fair enough (in 'schon recht')"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "nennt",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "calls"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "eigentlich",
                  "lemma": "eigentlich",
                  "pos": "adverb",
                  "meaning": "actually"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Gegend",
                  "lemma": "Gegend",
                  "pos": "noun",
                  "meaning": "region"
                },
                {
                  "word": "wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "beherrscht",
                  "lemma": "beherrschen",
                  "pos": "verb",
                  "meaning": "rules"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it [this region]"
                }
              ],
              "grammarNote": "'Schon recht!' is an idiom meaning 'Fair enough!' or 'Right you are!' (literally: 'Already right!')."
            }
          ]
        },
        {
          "id": "a1_s2_c19",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c19_l1",
              "original": "Das kann ich dir eben so wenig beantworten, als ich weiß, wie ich auf die Welt gekommen bin.",
              "literal": "I can answer that about as well as I know how I came into this world.",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "eben so wenig",
                  "lemma": "wenig",
                  "pos": "adverb",
                  "meaning": "just as little"
                },
                {
                  "word": "eben",
                  "lemma": "eben",
                  "pos": "adverb",
                  "meaning": "just (as)"
                },
                {
                  "word": "beantworten",
                  "lemma": "beantworten",
                  "pos": "verb",
                  "meaning": "answer"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "auf die Welt gekommen",
                  "lemma": "Welt",
                  "pos": "idiom",
                  "meaning": "born (lit. come into the world)"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                }
              ],
              "grammarNote": "'auf die Welt kommen' is the German idiom for 'to be born' (literally: 'to come onto the world')."
            }
          ]
        },
        {
          "id": "a1_s2_c20",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "lacht",
          "stageDirectionTranslation": "laughs",
          "lines": [
            {
              "id": "a1_s2_c20_l1",
              "original": "Wie? Du wüßtest nicht, wo du geboren, oder wer deine Ältern waren? –",
              "literal": "What? You don't know where you were born, or who your parents were?",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wüßtest",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "would know"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "geboren",
                  "lemma": "gebären",
                  "pos": "verb",
                  "meaning": "born"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Ältern",
                  "lemma": "Eltern",
                  "pos": "noun",
                  "meaning": "parents",
                  "notes": "Historical spelling 'Ältern' for modern 'Eltern'."
                },
                {
                  "word": "waren",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                }
              ],
              "grammarNote": "Tamino asks in disbelief: 'You mean you wouldn't even know...?' The helping verb 'were' is omitted in 'wo du geboren [wurdest]' (where you were born)."
            }
          ]
        },
        {
          "id": "a1_s2_c21",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c21_l1",
              "original": "Kein Wort! – Ich weiß nicht mehr, und nicht weniger, als daß mich ein alter, aber sehr lustiger Mann auferzogen, und ernährt hat.",
              "literal": "Not a word! I know no more and no less than that an old, very jolly man raised and fed me.",
              "tokens": [
                {
                  "word": "Kein Wort",
                  "lemma": "Wort",
                  "pos": "idiom",
                  "meaning": "not a word"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "weniger",
                  "lemma": "wenig",
                  "pos": "adverb",
                  "meaning": "less"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "alter",
                  "lemma": "alt",
                  "pos": "adjective",
                  "meaning": "old"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                },
                {
                  "word": "lustiger",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "jolly"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                },
                {
                  "word": "auferzogen",
                  "lemma": "auferziehen",
                  "pos": "verb",
                  "meaning": "raised",
                  "notes": "Archaic past participle of auferziehen."
                },
                {
                  "word": "ernährt",
                  "lemma": "ernähren",
                  "pos": "verb",
                  "meaning": "fed"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                }
              ],
              "grammarNote": "Correlative formula 'nicht mehr und nicht weniger, als daß...'. Archaic verb 'auferziehen' (to raise/educate)."
            }
          ]
        },
        {
          "id": "a1_s2_c22",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c22_l1",
              "original": "Das war vermuthlich dein Vater? –",
              "literal": "Presumably that was your father?",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "vermuthlich",
                  "lemma": "vermutlich",
                  "pos": "adverb",
                  "meaning": "presumably",
                  "notes": "Historical spelling with 'th'."
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Vater",
                  "lemma": "Vater",
                  "pos": "noun",
                  "meaning": "father"
                }
              ],
              "grammarNote": "Historical spelling 'vermuthlich' (modern 'vermutlich')."
            }
          ]
        },
        {
          "id": "a1_s2_c23",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c23_l1",
              "original": "Das weiß ich nicht.",
              "literal": "I don't know.",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c24",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c24_l1",
              "original": "Hattest du denn deine Mutter nicht gekannt?",
              "literal": "Didn't you ever know your mother, then?",
              "tokens": [
                {
                  "word": "Hattest",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "had (with gekannt: had known)"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (modal)"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "gekannt",
                  "lemma": "kennen",
                  "pos": "verb",
                  "meaning": "known"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c25",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c25_l1",
              "original": "Gekannt hab' ich sie nicht; erzählen ließ ich mir's einige Mahl, daß meine Mutter einst da in diesem verschlossenen Gebäude bey der nächtlich sternflammenden Königinn gedient hätte. –",
              "literal": "I never knew her; I heard the story a few times that my mother once served the star-blazing Queen of the Night over there in that locked building.",
              "tokens": [
                {
                  "word": "Gekannt",
                  "lemma": "kennen",
                  "pos": "verb",
                  "meaning": "known"
                },
                {
                  "word": "hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her [my mother]"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "erzählen ließ ich mir's",
                  "lemma": "erzählen",
                  "pos": "idiom",
                  "meaning": "I was told"
                },
                {
                  "word": "einige Mahl",
                  "lemma": "Mal",
                  "pos": "adverb",
                  "meaning": "several times",
                  "notes": "Historical spelling 'Mahl'."
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "einst",
                  "lemma": "einst",
                  "pos": "adverb",
                  "meaning": "once"
                },
                {
                  "word": "diesem",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "verschlossenen",
                  "lemma": "verschließen",
                  "pos": "adjective",
                  "meaning": "locked"
                },
                {
                  "word": "Gebäude",
                  "lemma": "Gebäude",
                  "pos": "noun",
                  "meaning": "building"
                },
                {
                  "word": "bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "nächtlich",
                  "lemma": "nächtlich",
                  "pos": "adverb",
                  "meaning": "nocturnally"
                },
                {
                  "word": "sternflammenden Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "star-flaming Queen",
                  "notes": "Archaic spelling with double n."
                },
                {
                  "word": "gedient hätte",
                  "lemma": "dienen",
                  "pos": "verb",
                  "meaning": "had served (reported)"
                }
              ],
              "grammarNote": "Papageno puts 'Known' (Gekannt) first for emphasis: 'Known her I have not' (I never knew her). He uses the reported speech form 'hätte gedient' (reportedly served) because he is relating what others told him."
            },
            {
              "id": "a1_s2_c25_l2",
              "original": "Ob sie noch lebt, oder was aus ihr geworden ist, weiß ich nicht. –",
              "literal": "Whether she's still alive, or what became of her, I don't know.",
              "tokens": [
                {
                  "word": "Ob",
                  "lemma": "ob",
                  "pos": "conjunction",
                  "meaning": "whether"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [my mother]"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "lives"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "aus ihr geworden ist",
                  "lemma": "werden",
                  "pos": "idiom",
                  "meaning": "has become of her"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ],
              "grammarNote": "Coordinated indirect questions functioning as the direct object of 'weiß ich nicht'."
            },
            {
              "id": "a1_s2_c25_l3",
              "original": "Ich weiß nur so viel, daß nicht weit von hier meine Strohhütte steht, die mich vor Regen und Kälte schützt.",
              "literal": "All I know is that not far from here stands my straw hut, which keeps me out of the rain and cold.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "this"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "pronoun",
                  "meaning": "much"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "weit",
                  "lemma": "weit",
                  "pos": "adverb",
                  "meaning": "far"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Strohhütte",
                  "lemma": "Strohhütte",
                  "pos": "noun",
                  "meaning": "straw hut"
                },
                {
                  "word": "steht",
                  "lemma": "stehen",
                  "pos": "verb",
                  "meaning": "stands"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "which"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "Regen",
                  "lemma": "Regen",
                  "pos": "noun",
                  "meaning": "rain"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Kälte",
                  "lemma": "Kälte",
                  "pos": "noun",
                  "meaning": "cold"
                },
                {
                  "word": "schützt",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "shelters"
                }
              ],
              "grammarNote": "The 1791 text has 'sieht' (archaic/typesetting error for 'steht'). Relative clause 'die mich... schützt' with dative preposition 'vor'."
            }
          ]
        },
        {
          "id": "a1_s2_c26",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c26_l1",
              "original": "Aber wie lebst du?",
              "literal": "But how do you make a living?",
              "tokens": [
                {
                  "word": "Aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "lebst",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c27",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c27_l1",
              "original": "Von Essen und Trinken, wie alle Menschen.",
              "literal": "By eating and drinking, like everyone else.",
              "tokens": [
                {
                  "word": "Von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "Essen",
                  "lemma": "Essen",
                  "pos": "noun",
                  "meaning": "eating"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Trinken",
                  "lemma": "Trinken",
                  "pos": "noun",
                  "meaning": "drinking"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "people"
                }
              ],
              "grammarNote": "Substantivized infinitives 'Essen und Trinken' governed by preposition 'von'."
            }
          ]
        },
        {
          "id": "a1_s2_c28",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c28_l1",
              "original": "Wodurch erhältst du das?",
              "literal": "How do you get that?",
              "tokens": [
                {
                  "word": "Wodurch",
                  "lemma": "wodurch",
                  "pos": "adverb",
                  "meaning": "through what"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "erhältst",
                  "lemma": "erhalten",
                  "pos": "verb",
                  "meaning": "get"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c29",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c29_l1",
              "original": "Durch Tausch. – Ich fange für die sternflammende Königinn und ihre Jungfrauen verschiedene Vögel;",
              "literal": "By trading. I catch different kinds of birds for the star-blazing Queen and her young ladies;",
              "tokens": [
                {
                  "word": "Durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "Tausch",
                  "lemma": "Tausch",
                  "pos": "noun",
                  "meaning": "trading"
                },
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "fange",
                  "lemma": "fangen",
                  "pos": "verb",
                  "meaning": "catch"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "sternflammende Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "star-flaming Queen"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ihre",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Jungfrauen",
                  "lemma": "Jungfrau",
                  "pos": "noun",
                  "meaning": "young ladies"
                },
                {
                  "word": "verschiedene",
                  "lemma": "verschieden",
                  "pos": "adjective",
                  "meaning": "various"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                }
              ]
            },
            {
              "id": "a1_s2_c29_l2",
              "original": "dafür erhalt' ich täglich Speis' und Trank von ihr.",
              "literal": "in return I get food and drink from her every day.",
              "tokens": [
                {
                  "word": "dafür",
                  "lemma": "dafür",
                  "pos": "adverb",
                  "meaning": "in return"
                },
                {
                  "word": "erhalt'",
                  "lemma": "erhalten",
                  "pos": "verb",
                  "meaning": "receive"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "täglich",
                  "lemma": "täglich",
                  "pos": "adverb",
                  "meaning": "daily"
                },
                {
                  "word": "Speis' und Trank",
                  "lemma": "Speise und Trank",
                  "pos": "idiom",
                  "meaning": "food and drink"
                },
                {
                  "word": "von ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "from her [the Queen]"
                }
              ],
              "grammarNote": "'Speis' und Trank' is a classic pairing meaning 'food and drink' (sustenance)."
            }
          ]
        },
        {
          "id": "a1_s2_c30",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c30_l1",
              "original": "Sternflammende Königinn! – Wenn es etwa gar die mächtige Herrscherin der Nacht wäre! –",
              "literal": "Star-blazing Queen! Could that actually be the mighty ruler of the night?",
              "tokens": [
                {
                  "word": "Sternflammende",
                  "lemma": "sternflammend",
                  "pos": "adjective",
                  "meaning": "star-blazing"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "etwa gar",
                  "lemma": "gar",
                  "pos": "adverb",
                  "meaning": "perhaps even"
                },
                {
                  "word": "etwa",
                  "lemma": "etwa",
                  "pos": "particle",
                  "meaning": "perhaps (modal)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "mächtige",
                  "lemma": "mächtig",
                  "pos": "adjective",
                  "meaning": "mighty"
                },
                {
                  "word": "Herrscherin",
                  "lemma": "Herrscherin",
                  "pos": "noun",
                  "meaning": "ruler"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Nacht",
                  "lemma": "Nacht",
                  "pos": "noun",
                  "meaning": "night"
                },
                {
                  "word": "wäre",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                }
              ],
              "grammarNote": "Exclamatory conditional with subjunctive II 'wäre'."
            }
          ]
        },
        {
          "id": "a1_s2_c31",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c31_l1",
              "original": "Sag mir, guter Freund! warst du schon so glücklich, diese Göttinn der Nacht zu sehen?",
              "literal": "Tell me, good friend! Have you already been lucky enough to see this goddess of the night?",
              "tokens": [
                {
                  "word": "Sag",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "guter Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "good friend"
                },
                {
                  "word": "warst",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "glücklich",
                  "lemma": "glücklich",
                  "pos": "adjective",
                  "meaning": "lucky"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Göttinn",
                  "lemma": "Göttin",
                  "pos": "noun",
                  "meaning": "goddess",
                  "notes": "Archaic spelling with double n."
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Nacht",
                  "lemma": "Nacht",
                  "pos": "noun",
                  "meaning": "night"
                },
                {
                  "word": "zu sehen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "to see"
                }
              ],
              "grammarNote": "Infinitive clause 'zu sehen' dependent on predicate adjective 'glücklich'."
            }
          ]
        },
        {
          "id": "a1_s2_c32",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "der bisher öfters auf seiner Flöte geblasen",
          "stageDirectionTranslation": "who has been playing his flute repeatedly",
          "lines": [
            {
              "id": "a1_s2_c32_l1",
              "original": "Deine letzte alberne Frage überzeugt mich, daß du aus einem fremden Lande geboren bist. –",
              "literal": "Your latest silly question convinces me you were born in a foreign country.",
              "tokens": [
                {
                  "word": "Deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "letzte",
                  "lemma": "letzt",
                  "pos": "adjective",
                  "meaning": "latest"
                },
                {
                  "word": "alberne",
                  "lemma": "albern",
                  "pos": "adjective",
                  "meaning": "silly"
                },
                {
                  "word": "Frage",
                  "lemma": "Frage",
                  "pos": "noun",
                  "meaning": "question"
                },
                {
                  "word": "überzeugt",
                  "lemma": "überzeugen",
                  "pos": "verb",
                  "meaning": "convinces"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "aus",
                  "lemma": "aus",
                  "pos": "preposition",
                  "meaning": "out of"
                },
                {
                  "word": "einem",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "fremden",
                  "lemma": "fremd",
                  "pos": "adjective",
                  "meaning": "foreign"
                },
                {
                  "word": "Lande",
                  "lemma": "Land",
                  "pos": "noun",
                  "meaning": "country"
                },
                {
                  "word": "geboren",
                  "lemma": "gebären",
                  "pos": "verb",
                  "meaning": "born"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                }
              ],
              "grammarNote": "Subordinate clause with 'daß' and verb-final placement 'geboren bist'."
            }
          ]
        },
        {
          "id": "a1_s2_c33",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c33_l1",
              "original": "Sey darüber nicht ungehalten, lieber Freund! ich dachte nur –",
              "literal": "Don't get upset about it, dear friend! I only thought—",
              "tokens": [
                {
                  "word": "Sey",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be (imperative)",
                  "notes": "Archaic spelling 'Sey' for modern 'Sei'."
                },
                {
                  "word": "darüber",
                  "lemma": "darüber",
                  "pos": "adverb",
                  "meaning": "about that"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "ungehalten",
                  "lemma": "ungehalten",
                  "pos": "adjective",
                  "meaning": "upset"
                },
                {
                  "word": "lieber",
                  "lemma": "lieb",
                  "pos": "adjective",
                  "meaning": "dear"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "dachte",
                  "lemma": "denken",
                  "pos": "verb",
                  "meaning": "thought"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                }
              ],
              "grammarNote": "Archaic spelling 'Sey' for modern 'Sei'."
            }
          ]
        },
        {
          "id": "a1_s2_c34",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c34_l1",
              "original": "Sehen? – Die sternflammende Königinn sehen? –",
              "literal": "See her? See the star-blazing Queen?",
              "tokens": [
                {
                  "word": "Sehen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                },
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "sternflammende Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "star-flaming Queen"
                }
              ]
            },
            {
              "id": "a1_s2_c34_l2",
              "original": "Wenn du noch mit einer solchen albernen Frage an mich kommst, so sperr' ich dich, so wahr ich Papageno heiße, wie einen Gimpel in mein Vogelhaus,",
              "literal": "If you come at me with another silly question like that, I swear by my name Papageno, I'll lock you up in my birdcage like a bullfinch,",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "again"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "einer",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "solchen",
                  "lemma": "solcher",
                  "pos": "adjective",
                  "meaning": "such a"
                },
                {
                  "word": "albernen",
                  "lemma": "albern",
                  "pos": "adjective",
                  "meaning": "silly"
                },
                {
                  "word": "Frage",
                  "lemma": "Frage",
                  "pos": "noun",
                  "meaning": "question"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "at"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "kommst",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "come"
                },
                {
                  "word": "sperr'",
                  "lemma": "sperren",
                  "pos": "verb",
                  "meaning": "lock up"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "so wahr ich Papageno heiße",
                  "lemma": "heißen",
                  "pos": "idiom",
                  "meaning": "as truly as my name is Papageno"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "einen",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Gimpel",
                  "lemma": "Gimpel",
                  "pos": "noun",
                  "meaning": "bullfinch"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vogelhaus",
                  "lemma": "Vogelhaus",
                  "pos": "noun",
                  "meaning": "birdcage"
                }
              ],
              "grammarNote": "'so wahr ich ... heiße' is an idiom meaning 'as sure as my name is...' (an emphatic oath)."
            },
            {
              "id": "a1_s2_c34_l3",
              "original": "verhandle dich dann mit meinen übrigen Vögeln an die nächtliche Königinn und ihre Jungfrauen, dann mögen sie dich meinetwegen sieden oder braten.",
              "literal": "then trade you along with the rest of my birds to the Queen of the Night and her young ladies, and for all I care they can boil or roast you.",
              "tokens": [
                {
                  "word": "verhandle",
                  "lemma": "verhandeln",
                  "pos": "verb",
                  "meaning": "trade",
                  "notes": "Archaic sense: to sell or trade."
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "meinen",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "übrigen",
                  "lemma": "übrig",
                  "pos": "adjective",
                  "meaning": "rest of the"
                },
                {
                  "word": "Vögeln",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "nächtliche",
                  "lemma": "nächtlich",
                  "pos": "adjective",
                  "meaning": "nocturnal"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ihre",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Jungfrauen",
                  "lemma": "Jungfrau",
                  "pos": "noun",
                  "meaning": "young ladies"
                },
                {
                  "word": "mögen",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "may"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they [the Queen and her maidens]"
                },
                {
                  "word": "meinetwegen",
                  "lemma": "meinetwegen",
                  "pos": "adverb",
                  "meaning": "for all I care"
                },
                {
                  "word": "sieden",
                  "lemma": "sieden",
                  "pos": "verb",
                  "meaning": "boil"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "braten",
                  "lemma": "braten",
                  "pos": "verb",
                  "meaning": "roast"
                }
              ],
              "grammarNote": "Archaic usage 'verhandeln an' (to sell to). Antecedent 'sie' = 'they [the Queen and her maidens]'."
            }
          ]
        },
        {
          "id": "a1_s2_c35",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c35_l1",
              "original": "Ein wunderlicher Mann!",
              "literal": "What a strange man!",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "wunderlicher",
                  "lemma": "wunderlich",
                  "pos": "adjective",
                  "meaning": "strange"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c36",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c36_l1",
              "original": "Sehen? – Die sternflammende Königinn sehen? – Welcher Sterbliche kann sich rühmen, sie je gesehen zu haben? –",
              "literal": "See her? See the star-blazing Queen? What mortal could boast of ever having seen her?",
              "tokens": [
                {
                  "word": "Sehen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "to see"
                },
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "sternflammende",
                  "lemma": "sternflammend",
                  "pos": "adjective",
                  "meaning": "star-blazing"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "Welcher",
                  "lemma": "welcher",
                  "pos": "adjective",
                  "meaning": "what"
                },
                {
                  "word": "Sterbliche",
                  "lemma": "Sterbliche",
                  "pos": "noun",
                  "meaning": "mortal (adjective used as a noun)"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "sich rühmen",
                  "lemma": "rühmen",
                  "pos": "verb",
                  "meaning": "to boast"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her [the Queen]"
                },
                {
                  "word": "je",
                  "lemma": "je",
                  "pos": "adverb",
                  "meaning": "ever"
                },
                {
                  "word": "gesehen zu haben",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "to have seen"
                }
              ],
              "grammarNote": "Reflexive verb 'sich rühmen' governing perfect infinitive. Antecedent 'sie' = 'her [the Queen]'."
            },
            {
              "id": "a1_s2_c36_l2",
              "original": "Welches Menschen Auge würde durch ihren schwarz durchwebten Schleyer blicken können?",
              "literal": "What human eye could see through her black-woven veil?",
              "tokens": [
                {
                  "word": "Welches Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "what human's (gen.)"
                },
                {
                  "word": "Auge",
                  "lemma": "Auge",
                  "pos": "noun",
                  "meaning": "eye"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "ihren",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "her [the Queen's]"
                },
                {
                  "word": "schwarz durchwebten",
                  "lemma": "schwarz durchwebt",
                  "pos": "adjective",
                  "meaning": "interwoven with black"
                },
                {
                  "word": "Schleyer",
                  "lemma": "Schleier",
                  "pos": "noun",
                  "meaning": "veil",
                  "notes": "Archaic spelling 'Schleyer'."
                },
                {
                  "word": "blicken",
                  "lemma": "blicken",
                  "pos": "verb",
                  "meaning": "look"
                },
                {
                  "word": "können",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "be able"
                }
              ],
              "grammarNote": "Pre-nominal genitive 'Welches Menschen Auge'. Subjunctive II modal 'würde ... blicken können'. Historical spelling 'Schleyer'."
            }
          ]
        },
        {
          "id": "a1_s2_c37",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c37_l1",
              "original": "Nun ist's klar; es ist eben diese nächtliche Königinn, von der mein Vater mir so oft erzählte. –",
              "literal": "Now it's clear; she is the very Queen of the Night my father told me about so often.",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                },
                {
                  "word": "klar",
                  "lemma": "klar",
                  "pos": "adjective",
                  "meaning": "clear"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "eben",
                  "lemma": "eben",
                  "pos": "adverb",
                  "meaning": "the very"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "nächtliche Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "nightly Queen"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "whom"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vater",
                  "lemma": "Vater",
                  "pos": "noun",
                  "meaning": "father"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "oft",
                  "lemma": "oft",
                  "pos": "adverb",
                  "meaning": "often"
                },
                {
                  "word": "erzählte",
                  "lemma": "erzählen",
                  "pos": "verb",
                  "meaning": "told"
                }
              ],
              "grammarNote": "Relative clause 'von der mein Vater... erzählte' with dative feminine relative pronoun."
            },
            {
              "id": "a1_s2_c37_l2",
              "original": "Aber zu fassen, wie ich mich hierher verirrte, ist außer meiner Macht. – Unfehlbar ist auch dieser Mann kein gewöhnlicher Mensch. – Vieleicht einer ihrer dienstbaren Geister.",
              "literal": "But figuring out how I wandered here is beyond my power. Surely this man is no ordinary person either—perhaps one of her attendant spirits.",
              "tokens": [
                {
                  "word": "Aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "zu fassen",
                  "lemma": "fassen",
                  "pos": "verb",
                  "meaning": "to grasp"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "hierher verirrte",
                  "lemma": "verirren",
                  "pos": "verb",
                  "meaning": "wandered here"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "außer meiner Macht",
                  "lemma": "Macht",
                  "pos": "idiom",
                  "meaning": "beyond my power"
                },
                {
                  "word": "einer",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Unfehlbar",
                  "lemma": "unfehlbar",
                  "pos": "adverb",
                  "meaning": "surely"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "dieser",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                },
                {
                  "word": "kein",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "gewöhnlicher",
                  "lemma": "gewöhnlich",
                  "pos": "adjective",
                  "meaning": "ordinary"
                },
                {
                  "word": "Mensch",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "person"
                },
                {
                  "word": "Vieleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "perhaps"
                },
                {
                  "word": "ihrer",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "dienstbaren Geister",
                  "lemma": "Geist",
                  "pos": "noun",
                  "meaning": "ministering spirits"
                }
              ],
              "grammarNote": "Archaic spelling 'Vieleicht' (modern 'Vielleicht'). Antecedent 'ihrer' = 'her [the Queen's]'."
            }
          ]
        },
        {
          "id": "a1_s2_c38",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c38_l1",
              "original": "Wie er mich so starr anblickt! Bald fang' ich an, mich vor ihm zu fürchten. –",
              "literal": "Look how hard he's staring at me! I'm starting to feel scared of him.",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "starr",
                  "lemma": "starr",
                  "pos": "adverb",
                  "meaning": "hard (fixedly)"
                },
                {
                  "word": "anblickt",
                  "lemma": "anblicken",
                  "pos": "verb",
                  "meaning": "is staring at"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "to begin"
                },
                {
                  "word": "Bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "fang'",
                  "lemma": "anfangen",
                  "pos": "verb",
                  "meaning": "start (with 'an')"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "ihm",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "to him"
                },
                {
                  "word": "zu fürchten",
                  "lemma": "fürchten",
                  "pos": "verb",
                  "meaning": "to be scared"
                }
              ],
              "grammarNote": "The verb 'anfangen' (to begin) splits apart: 'fang' ich an' = 'I begin'. Starting with 'Bald' (Soon) puts the verb before the subject."
            }
          ]
        },
        {
          "id": "a1_s2_c39",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c39_l1",
              "original": "Warum siehst du so verdächtig und schelmisch nach mir?",
              "literal": "Why are you looking at me so suspiciously and slyly?",
              "tokens": [
                {
                  "word": "Warum",
                  "lemma": "warum",
                  "pos": "adverb",
                  "meaning": "why"
                },
                {
                  "word": "siehst",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "look"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "verdächtig",
                  "lemma": "verdächtig",
                  "pos": "adverb",
                  "meaning": "suspiciously"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "schelmisch",
                  "lemma": "schelmisch",
                  "pos": "adverb",
                  "meaning": "slyly"
                },
                {
                  "word": "nach mir",
                  "lemma": "nach",
                  "pos": "preposition",
                  "meaning": "at me"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c40",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c40_l1",
              "original": "Weil – weil ich zweifle, ob du Mensch bist. –",
              "literal": "Because—because I doubt whether you're human.",
              "tokens": [
                {
                  "word": "Weil",
                  "lemma": "weil",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "zweifle",
                  "lemma": "zweifeln",
                  "pos": "verb",
                  "meaning": "doubt"
                },
                {
                  "word": "ob",
                  "lemma": "ob",
                  "pos": "conjunction",
                  "meaning": "whether"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Mensch",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "human"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                }
              ],
              "grammarNote": "Subordinating 'ob' clause with verb-final placement."
            }
          ]
        },
        {
          "id": "a1_s2_c41",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c41_l1",
              "original": "Wie war das?",
              "literal": "Excuse me?",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "what"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c42",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c42_l1",
              "original": "Nach deinen Federn, die dich bedecken, halt' ich dich –",
              "literal": "Judging by the feathers covering you, I take you—",
              "tokens": [
                {
                  "word": "Nach",
                  "lemma": "nach",
                  "pos": "preposition",
                  "meaning": "after"
                },
                {
                  "word": "deinen",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Federn",
                  "lemma": "Feder",
                  "pos": "noun",
                  "meaning": "feathers"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "which"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bedecken",
                  "lemma": "bedecken",
                  "pos": "verb",
                  "meaning": "cover"
                },
                {
                  "word": "halt'",
                  "lemma": "halten",
                  "pos": "verb",
                  "meaning": "I take [you for]"
                },
                {
                  "word": "halt",
                  "lemma": "halten",
                  "pos": "verb",
                  "meaning": "take (for)"
                }
              ],
              "grammarNote": "Aposiopesis: sentence interrupted before completing the idiom 'halten für' (take someone for)."
            }
          ]
        },
        {
          "id": "a1_s2_c43",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "geht auf ihn zu",
          "stageDirectionTranslation": "walks over to him",
          "lines": []
        },
        {
          "id": "a1_s2_c44",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c44_l1",
              "original": "Doch für keinen Vogel? – Bleib zurück, sag' ich, und traue mir nicht; – denn ich habe Riesenkraft, wenn ich jemand packe. –",
              "literal": "Not for a bird, I hope? Stay back, I'm telling you, and don't trust me—because I have the strength of a giant when I grab someone.",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "surely not (modal)"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "keinen",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "Vogel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "bird"
                },
                {
                  "word": "Bleib zurück",
                  "lemma": "zurückbleiben",
                  "pos": "verb",
                  "meaning": "Stay back"
                },
                {
                  "word": "sag'",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "say"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "traue",
                  "lemma": "trauen",
                  "pos": "verb",
                  "meaning": "trust"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "because"
                },
                {
                  "word": "habe",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "Riesenkraft",
                  "lemma": "Riesenkraft",
                  "pos": "noun",
                  "meaning": "giant's strength"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "jemand",
                  "lemma": "jemand",
                  "pos": "pronoun",
                  "meaning": "someone"
                },
                {
                  "word": "packe",
                  "lemma": "packen",
                  "pos": "verb",
                  "meaning": "grab"
                }
              ],
              "grammarNote": "Modal particle 'doch' completing Tamino's unfinished sentence. Dative object with 'trauen' ('traue mir nicht')."
            },
            {
              "id": "a1_s2_c44_l2",
              "original": "Wenn er sich nicht bald von mir schrecken läßt, so lauf' ich davon.",
              "literal": "If he doesn't get scared off by me soon, I'm running away.",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he [Tamino]"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "schrecken läßt",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "lets [himself] be frightened"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "lauf'",
                  "lemma": "davonlaufen",
                  "pos": "verb",
                  "meaning": "I run away (with davon)"
                },
                {
                  "word": "davon",
                  "lemma": "davon",
                  "pos": "particle",
                  "meaning": "away"
                }
              ],
              "grammarNote": "Reflexive causative passive 'sich schrecken lassen'. Antecedent 'er' = 'he [Tamino]'."
            }
          ]
        },
        {
          "id": "a1_s2_c45",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "er sieht auf die Schlange",
          "stageDirectionTranslation": "he looks at the serpent",
          "lines": [
            {
              "id": "a1_s2_c45_l1",
              "original": "Riesenkraft? Also warst du wohl gar mein Erretter, der diese giftige Schlange bekämpfte?",
              "literal": "Strength of a giant? So you were actually my savior, the one who fought this venomous serpent?",
              "tokens": [
                {
                  "word": "Riesenkraft",
                  "lemma": "Riesenkraft",
                  "pos": "noun",
                  "meaning": "giant's strength"
                },
                {
                  "word": "Also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "warst",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "actually (modal)"
                },
                {
                  "word": "gar",
                  "lemma": "gar",
                  "pos": "adverb",
                  "meaning": "even"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Erretter",
                  "lemma": "Erretter",
                  "pos": "noun",
                  "meaning": "savior"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "giftige",
                  "lemma": "giftig",
                  "pos": "adjective",
                  "meaning": "venomous"
                },
                {
                  "word": "Schlange",
                  "lemma": "Schlange",
                  "pos": "noun",
                  "meaning": "serpent"
                },
                {
                  "word": "bekämpfte",
                  "lemma": "bekämpfen",
                  "pos": "verb",
                  "meaning": "fought"
                }
              ],
              "grammarNote": "Modal particles 'wohl gar' (perhaps even / indeed). Relative clause with past tense 'bekämpfte'."
            }
          ]
        },
        {
          "id": "a1_s2_c46",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "sieht sich um, weicht zitternd einige Schritte zurück",
          "stageDirectionTranslation": "looks around, steps back a few paces, trembling",
          "lines": [
            {
              "id": "a1_s2_c46_l1",
              "original": "Schlange! Was da! ist sie todt, oder lebendig?",
              "literal": "Serpent! What's that! Is it dead, or alive?",
              "tokens": [
                {
                  "word": "Schlange",
                  "lemma": "Schlange",
                  "pos": "noun",
                  "meaning": "serpent"
                },
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it [the serpent]"
                },
                {
                  "word": "todt",
                  "lemma": "tot",
                  "pos": "adjective",
                  "meaning": "dead",
                  "notes": "Historical spelling 'todt'."
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "lebendig",
                  "lemma": "lebendig",
                  "pos": "adjective",
                  "meaning": "alive"
                }
              ],
              "grammarNote": "Antecedent 'sie' refers to feminine noun 'die Schlange' (resolved as 'it [the serpent]')."
            }
          ]
        },
        {
          "id": "a1_s2_c47",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c47_l1",
              "original": "Du willst durch deine bescheidene Frage meinen Dank ablehnen – aber ich muß dir sagen, daß ich ewig für deine so tapfere Handlung dankbar seyn werde.",
              "literal": "You're trying to brush off my thanks with your modest question—but I must tell you that I'll be forever grateful for your brave deed.",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "willst",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want"
                },
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "bescheidene",
                  "lemma": "bescheiden",
                  "pos": "adjective",
                  "meaning": "modest"
                },
                {
                  "word": "Frage",
                  "lemma": "Frage",
                  "pos": "noun",
                  "meaning": "question"
                },
                {
                  "word": "meinen",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Dank",
                  "lemma": "Dank",
                  "pos": "noun",
                  "meaning": "thanks"
                },
                {
                  "word": "ablehnen",
                  "lemma": "ablehnen",
                  "pos": "verb",
                  "meaning": "brush off"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "muß",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "sagen",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "ewig",
                  "lemma": "ewig",
                  "pos": "adverb",
                  "meaning": "forever"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "tapfere",
                  "lemma": "tapfer",
                  "pos": "adjective",
                  "meaning": "brave"
                },
                {
                  "word": "Handlung",
                  "lemma": "Handlung",
                  "pos": "noun",
                  "meaning": "deed"
                },
                {
                  "word": "dankbar",
                  "lemma": "dankbar",
                  "pos": "adjective",
                  "meaning": "grateful"
                },
                {
                  "word": "seyn",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be",
                  "notes": "Archaic spelling 'seyn'."
                },
                {
                  "word": "werde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                }
              ],
              "grammarNote": "Future tense in subordinate clause 'dankbar seyn werde' with archaic infinitive 'seyn'."
            }
          ]
        },
        {
          "id": "a1_s2_c48",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c48_l1",
              "original": "Schweigen wir davon still – Freuen wir uns, daß sie glücklich überwunden ist.",
              "literal": "Let's keep quiet about it—let's just be glad it's safely defeated.",
              "tokens": [
                {
                  "word": "Schweigen",
                  "lemma": "stillschweigen",
                  "pos": "verb",
                  "meaning": "let us keep silent (with still)"
                },
                {
                  "word": "davon",
                  "lemma": "davon",
                  "pos": "adverb",
                  "meaning": "about it"
                },
                {
                  "word": "still",
                  "lemma": "still",
                  "pos": "adverb",
                  "meaning": "quiet"
                },
                {
                  "word": "Freuen wir uns",
                  "lemma": "freuen",
                  "pos": "verb",
                  "meaning": "let us rejoice (reflexive)"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it [the serpent]"
                },
                {
                  "word": "glücklich",
                  "lemma": "glücklich",
                  "pos": "adverb",
                  "meaning": "safely"
                },
                {
                  "word": "überwunden",
                  "lemma": "überwinden",
                  "pos": "verb",
                  "meaning": "defeated"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                }
              ],
              "grammarNote": "Cohortative imperatives (1st person plural). Antecedent 'sie' = 'it [the serpent]'."
            }
          ]
        },
        {
          "id": "a1_s2_c49",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c49_l1",
              "original": "Aber um alles in der Welt, Freund! wie hast du dieses Ungeheuer bekämpft? – Du bist ohne Waffen.",
              "literal": "But for heaven's sake, friend! How did you fight this monster? You don't have any weapons.",
              "tokens": [
                {
                  "word": "Aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "um alles in der Welt",
                  "lemma": "Welt",
                  "pos": "idiom",
                  "meaning": "for heaven's sake"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "dieses",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Ungeheuer",
                  "lemma": "Ungeheuer",
                  "pos": "noun",
                  "meaning": "monster"
                },
                {
                  "word": "bekämpft",
                  "lemma": "bekämpfen",
                  "pos": "verb",
                  "meaning": "fought"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "ohne",
                  "lemma": "ohne",
                  "pos": "preposition",
                  "meaning": "without"
                },
                {
                  "word": "Waffen",
                  "lemma": "Waffe",
                  "pos": "noun",
                  "meaning": "weapons"
                }
              ],
              "grammarNote": "'um alles in der Welt' is an idiom meaning 'for heaven's sake' or 'in the whole wide world' (literally: 'for all in the world')."
            }
          ]
        },
        {
          "id": "a1_s2_c50",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c50_l1",
              "original": "Brauch keine! – Bey mir ist ein starker Druck mit der Hand mehr, als Waffen.",
              "literal": "Don't need any! For me, a good strong squeeze with my hand beats any weapon.",
              "tokens": [
                {
                  "word": "Brauch",
                  "lemma": "brauchen",
                  "pos": "verb",
                  "meaning": "need"
                },
                {
                  "word": "keine",
                  "lemma": "kein",
                  "pos": "pronoun",
                  "meaning": "none"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "starker",
                  "lemma": "stark",
                  "pos": "adjective",
                  "meaning": "strong"
                },
                {
                  "word": "Druck",
                  "lemma": "Druck",
                  "pos": "noun",
                  "meaning": "squeeze"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Hand",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "hand"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "Waffen",
                  "lemma": "Waffe",
                  "pos": "noun",
                  "meaning": "weapons"
                }
              ],
              "grammarNote": "Colloquial omission of subject pronoun 'Ich'. Archaic preposition spelling 'Bey' for 'Bei'."
            }
          ]
        },
        {
          "id": "a1_s2_c51",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c51_l1",
              "original": "Du hast sie also erdrosselt?",
              "literal": "So you strangled it?",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it [the serpent]"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "erdrosselt",
                  "lemma": "erdrosseln",
                  "pos": "verb",
                  "meaning": "strangled"
                }
              ],
              "grammarNote": "Antecedent 'sie' = 'it [the serpent]'."
            }
          ]
        },
        {
          "id": "a1_s2_c52",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s2_c52_l1",
              "original": "Erdrosselt!",
              "literal": "Strangled it!",
              "tokens": [
                {
                  "word": "Erdrosselt",
                  "lemma": "erdrosseln",
                  "pos": "verb",
                  "meaning": "strangled"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s2_c53",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s2_c53_l1",
              "original": "Bin in meinem Leben nicht so stark gewesen, als heute.",
              "literal": "I've never been so strong in my life as today.",
              "tokens": [
                {
                  "word": "Bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "meinem",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Leben",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "life"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "stark",
                  "lemma": "stark",
                  "pos": "adjective",
                  "meaning": "strong"
                },
                {
                  "word": "gewesen",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "been"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "heute",
                  "lemma": "heute",
                  "pos": "adverb",
                  "meaning": "today"
                }
              ],
              "grammarNote": "Elliptical colloquial omission of subject pronoun 'Ich'. Comparative 'nicht so stark ... als' (archaic/regional for modern 'wie')."
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 3,
      "title": "Dies Bildnis ist bezaubernd schön (Arie)",
      "titleTranslation": "This portrait is enchantingly beautiful (Aria)",
      "originalDescription": "Tamino betrachtet das Bildnis Paminas, das ihm die drei Damen übergeben haben.",
      "description": "Tamino looks at the portrait of Pamina that the three ladies gave him.",
      "cues": [
        {
          "id": "a1_s3_c1",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "stageDirection": "drohen und rufen zugleich",
          "stageDirectionTranslation": "threaten and call at the same time",
          "lines": [
            {
              "id": "a1_s3_c1_l1",
              "original": "Papageno!",
              "literal": "Papageno!",
              "tokens": [
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c2",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c2_l1",
              "original": "Aha! das geht mich an. – Sieh dich um, Freund!",
              "literal": "Aha! That's for me. Look around, friend!",
              "tokens": [
                {
                  "word": "Aha",
                  "lemma": "aha",
                  "pos": "interjection",
                  "meaning": "aha!"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "geht",
                  "lemma": "angehen",
                  "pos": "verb",
                  "meaning": "is for (concerns, with 'an')"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "concerns"
                },
                {
                  "word": "Sieh dich um",
                  "lemma": "umsehen",
                  "pos": "verb",
                  "meaning": "Look around"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                }
              ],
              "grammarNote": "'Das geht mich an' is an idiom meaning 'That concerns me' or 'That's meant for me'."
            }
          ]
        },
        {
          "id": "a1_s3_c3",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c3_l1",
              "original": "Wer sind diese Damen?",
              "literal": "Who are these ladies?",
              "tokens": [
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Damen",
                  "lemma": "Dame",
                  "pos": "noun",
                  "meaning": "ladies"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c4",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c4_l1",
              "original": "Wer sie eigentlich sind, weis ich selbst nicht. – –",
              "literal": "Who they actually are, I don't know myself.",
              "tokens": [
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they [the Ladies]"
                },
                {
                  "word": "eigentlich",
                  "lemma": "eigentlich",
                  "pos": "adverb",
                  "meaning": "actually"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "weis",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know",
                  "notes": "Historical spelling 'weis' for modern 'weiß'."
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "selbst",
                  "lemma": "selbst",
                  "pos": "particle",
                  "meaning": "myself"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ],
              "grammarNote": "Historical spelling 'weis' (modern 'weiß'). Antecedent 'sie' = 'they [the Ladies]'."
            },
            {
              "id": "a1_s3_c4_l2",
              "original": "Ich weis nur so viel, daß sie mir täglich meine Vögel abnehmen, und mir dafür Wein, Zuckerbrod, und süße Feigen bringen.",
              "literal": "All I know is that every day they take my birds from me and bring me wine, sweetbread, and sweet figs in return.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "weis",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "this"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "pronoun",
                  "meaning": "much"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "täglich",
                  "lemma": "täglich",
                  "pos": "adverb",
                  "meaning": "daily"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "abnehmen",
                  "lemma": "abnehmen",
                  "pos": "verb",
                  "meaning": "take from"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "dafür",
                  "lemma": "dafür",
                  "pos": "adverb",
                  "meaning": "in return"
                },
                {
                  "word": "Wein",
                  "lemma": "Wein",
                  "pos": "noun",
                  "meaning": "wine"
                },
                {
                  "word": "Zuckerbrod",
                  "lemma": "Zuckerbrot",
                  "pos": "noun",
                  "meaning": "sweetbread",
                  "notes": "Historical spelling with 'd'."
                },
                {
                  "word": "süße",
                  "lemma": "süß",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "Feigen",
                  "lemma": "Feige",
                  "pos": "noun",
                  "meaning": "figs"
                },
                {
                  "word": "bringen",
                  "lemma": "bringen",
                  "pos": "verb",
                  "meaning": "bring"
                }
              ],
              "grammarNote": "Separable prefix verb 'abnehmen' in subordinate clause with final placement. Antecedent 'sie' = 'they [the Ladies]'."
            }
          ]
        },
        {
          "id": "a1_s3_c5",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c5_l1",
              "original": "Sie sind vermuthlich sehr schön?",
              "literal": "Presumably they're very beautiful?",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "They [the Ladies]"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "vermuthlich",
                  "lemma": "vermutlich",
                  "pos": "adverb",
                  "meaning": "presumably"
                },
                {
                  "word": "sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "beautiful"
                }
              ],
              "grammarNote": "Antecedent 'Sie' = 'They [the Ladies]'."
            }
          ]
        },
        {
          "id": "a1_s3_c6",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c6_l1",
              "original": "Ich denke nicht! – denn wenn sie schön wären, würden sie ihre Gesichter nicht bedecken.",
              "literal": "I don't think so! Because if they were beautiful, they wouldn't cover their faces.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "denke",
                  "lemma": "denken",
                  "pos": "verb",
                  "meaning": "think"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "beautiful"
                },
                {
                  "word": "wären",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "würden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "ihre",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "their"
                },
                {
                  "word": "Gesichter",
                  "lemma": "Gesicht",
                  "pos": "noun",
                  "meaning": "faces"
                },
                {
                  "word": "bedecken",
                  "lemma": "bedecken",
                  "pos": "verb",
                  "meaning": "cover"
                }
              ],
              "grammarNote": "Unreal conditional (irrealis) with subjunctive II 'wären' and compound subjunctive 'würden bedecken'. Antecedent 'sie' = 'they [the Ladies]'."
            }
          ]
        },
        {
          "id": "a1_s3_c7",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "stageDirection": "drohend",
          "stageDirectionTranslation": "threateningly",
          "lines": [
            {
              "id": "a1_s3_c7_l1",
              "original": "Papageno! –",
              "literal": "Papageno!",
              "tokens": [
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c8",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c8_l1",
              "original": "Sey still! sie drohen mir schon. –",
              "literal": "Be quiet! They're already threatening me.",
              "tokens": [
                {
                  "word": "Sey still",
                  "lemma": "still sein",
                  "pos": "verb",
                  "meaning": "Be quiet"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "drohen",
                  "lemma": "drohen",
                  "pos": "verb",
                  "meaning": "threaten"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                }
              ],
              "grammarNote": "Archaic spelling 'Sey' for 'Sei'. 'drohen' takes dative 'mir'. Antecedent 'sie' = 'they [the Ladies]'."
            },
            {
              "id": "a1_s3_c8_l2",
              "original": "Du fragst, ob sie schön sind, und ich kann dir darauf nichts antworten, als daß ich in meinem Leben nichts Reitzenders sah. – Jetzt werden sie bald wieder gut werden. – –",
              "literal": "You ask if they're beautiful, and all I can answer is that I've never seen anything lovelier in my life. Now they'll soon calm down again.",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "fragst",
                  "lemma": "fragen",
                  "pos": "verb",
                  "meaning": "ask"
                },
                {
                  "word": "ob",
                  "lemma": "ob",
                  "pos": "conjunction",
                  "meaning": "whether"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "beautiful"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "darauf",
                  "lemma": "darauf",
                  "pos": "adverb",
                  "meaning": "to that"
                },
                {
                  "word": "nichts",
                  "lemma": "nichts",
                  "pos": "pronoun",
                  "meaning": "nothing"
                },
                {
                  "word": "antworten",
                  "lemma": "antworten",
                  "pos": "verb",
                  "meaning": "answer"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "except"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "meinem",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Leben",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "life"
                },
                {
                  "word": "Reitzenders",
                  "lemma": "reizend",
                  "pos": "adjective",
                  "meaning": "lovelier",
                  "notes": "Historical spelling with 'tz'."
                },
                {
                  "word": "sah",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw"
                },
                {
                  "word": "Jetzt",
                  "lemma": "jetzt",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "wieder",
                  "lemma": "wieder",
                  "pos": "adverb",
                  "meaning": "again"
                },
                {
                  "word": "gut werden",
                  "lemma": "gut",
                  "pos": "idiom",
                  "meaning": "to calm down"
                }
              ],
              "grammarNote": "'gut werden' is an idiom here meaning 'to calm down' or 'to get back in good humor' (literally: 'to become good again')."
            }
          ]
        },
        {
          "id": "a1_s3_c9",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "stageDirection": "drohend",
          "stageDirectionTranslation": "threateningly",
          "lines": [
            {
              "id": "a1_s3_c9_l1",
              "original": "Papageno!",
              "literal": "Papageno!",
              "tokens": [
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c10",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c10_l1",
              "original": "Was muß ich denn heute verbrochen haben, daß sie gar so aufgebracht wider mich sind? –",
              "literal": "What could I have done wrong today to make them so furious with me?",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "muß",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in questions)"
                },
                {
                  "word": "heute",
                  "lemma": "heute",
                  "pos": "adverb",
                  "meaning": "today"
                },
                {
                  "word": "verbrochen",
                  "lemma": "verbrechen",
                  "pos": "verb",
                  "meaning": "done wrong"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "gar",
                  "lemma": "gar",
                  "pos": "adverb",
                  "meaning": "quite"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "aufgebracht",
                  "lemma": "aufbringen",
                  "pos": "verb",
                  "meaning": "furious",
                  "notes": "Past participle describing the completed action."
                },
                {
                  "word": "wider",
                  "lemma": "wider",
                  "pos": "preposition",
                  "meaning": "against"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                }
              ],
              "grammarNote": "Preposition 'wider' takes accusative 'mich'. Antecedent 'sie' = 'they [the Ladies]'."
            },
            {
              "id": "a1_s3_c10_l2",
              "original": "Hier, meine Schönen, übergeb' ich meine Vögel.",
              "literal": "Here, my beauties, I'm handing over my birds.",
              "tokens": [
                {
                  "word": "Hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Schönen",
                  "lemma": "Schöne",
                  "pos": "noun",
                  "meaning": "beauties"
                },
                {
                  "word": "übergeb'",
                  "lemma": "übergeben",
                  "pos": "verb",
                  "meaning": "hand over"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c11",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "reicht ihm eine schöne Bouteille Wasser",
          "stageDirectionTranslation": "hands him a nice bottle of water",
          "lines": [
            {
              "id": "a1_s3_c11_l1",
              "original": "Dafür schickt dir unsre Fürstinn heute zum ersten Mahl statt Wein reines helles Wasser.",
              "literal": "In return, today for the first time our princess sends you pure, clear water instead of wine.",
              "tokens": [
                {
                  "word": "Dafür",
                  "lemma": "dafür",
                  "pos": "adverb",
                  "meaning": "in return"
                },
                {
                  "word": "schickt",
                  "lemma": "schicken",
                  "pos": "verb",
                  "meaning": "sends"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "unsre",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Fürstinn",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess",
                  "notes": "Archaic spelling with double n."
                },
                {
                  "word": "heute",
                  "lemma": "heute",
                  "pos": "adverb",
                  "meaning": "today"
                },
                {
                  "word": "zum ersten Mahl",
                  "lemma": "Mal",
                  "pos": "adverb",
                  "meaning": "for the first time",
                  "notes": "Historical spelling 'Mahl'."
                },
                {
                  "word": "statt",
                  "lemma": "statt",
                  "pos": "preposition",
                  "meaning": "instead of"
                },
                {
                  "word": "Wein",
                  "lemma": "Wein",
                  "pos": "noun",
                  "meaning": "wine"
                },
                {
                  "word": "reines",
                  "lemma": "rein",
                  "pos": "adjective",
                  "meaning": "pure"
                },
                {
                  "word": "helles",
                  "lemma": "hell",
                  "pos": "adjective",
                  "meaning": "clear"
                },
                {
                  "word": "Wasser",
                  "lemma": "Wasser",
                  "pos": "noun",
                  "meaning": "water"
                }
              ],
              "grammarNote": "Historical spelling 'Fürstinn' and 'Mahl'. Preposition 'statt' taking uninflected noun 'Wein'."
            }
          ]
        },
        {
          "id": "a1_s3_c12",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c12_l1",
              "original": "Und mir befahl sie, daß ich, statt Zuckerbrod, diesen Stein dir überbringen soll. –",
              "literal": "And she ordered me to bring you this stone instead of sweetbread.",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "befahl",
                  "lemma": "befehlen",
                  "pos": "verb",
                  "meaning": "ordered"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "statt",
                  "lemma": "statt",
                  "pos": "preposition",
                  "meaning": "instead of"
                },
                {
                  "word": "Zuckerbrod",
                  "lemma": "Zuckerbrot",
                  "pos": "noun",
                  "meaning": "sweetbread"
                },
                {
                  "word": "diesen",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Stein",
                  "lemma": "Stein",
                  "pos": "noun",
                  "meaning": "stone"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "überbringen",
                  "lemma": "überbringen",
                  "pos": "verb",
                  "meaning": "deliver"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                }
              ],
              "grammarNote": "Antecedent 'sie' = 'she [the Queen]'."
            },
            {
              "id": "a1_s3_c12_l2",
              "original": "Ich wünsche, daß er dir wohl bekommen möge.",
              "literal": "I hope it agrees with you.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wünsche",
                  "lemma": "wünschen",
                  "pos": "verb",
                  "meaning": "hope"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "wohl bekommen",
                  "lemma": "bekommen",
                  "pos": "idiom",
                  "meaning": "to agree with you"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "adverb",
                  "meaning": "well (wohl bekommen: agree with you)"
                },
                {
                  "word": "möge",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "may"
                }
              ],
              "grammarNote": "'wohl bekommen' is an idiom wishing someone good health or digestion from food (literally: 'may it agree with you well'). Here the Lady uses it sarcastically as she hands Papageno a stone instead of food."
            }
          ]
        },
        {
          "id": "a1_s3_c13",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c13_l1",
              "original": "Was? Steine soll ich fressen?",
              "literal": "What? I'm supposed to eat stones?",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "Steine",
                  "lemma": "Stein",
                  "pos": "noun",
                  "meaning": "stones"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "am supposed to"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "fressen",
                  "lemma": "fressen",
                  "pos": "verb",
                  "meaning": "eat (like a beast)"
                }
              ],
              "grammarNote": "Putting 'Steine' (Stones) first highlights his shock. 'Fressen' (the verb used for animals eating) shows his outrage at being treated like a beast."
            }
          ]
        },
        {
          "id": "a1_s3_c14",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "sie schlägt ihm das Schloß vor",
          "stageDirectionTranslation": "she clamps the padlock onto his mouth",
          "lines": [
            {
              "id": "a1_s3_c14_l1",
              "original": "Und statt der süßen Feigen hab' ich die Ehre, dir dieß goldene Schloß vor den Mund zu schlagen.",
              "literal": "And instead of sweet figs, I have the honor of clamping this golden padlock over your mouth.",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "statt",
                  "lemma": "statt",
                  "pos": "preposition",
                  "meaning": "instead of"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "süßen",
                  "lemma": "süß",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "Feigen",
                  "lemma": "Feige",
                  "pos": "noun",
                  "meaning": "figs"
                },
                {
                  "word": "hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "die Ehre",
                  "lemma": "Ehre",
                  "pos": "noun",
                  "meaning": "the honor"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "dieß",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this",
                  "notes": "Archaic spelling."
                },
                {
                  "word": "goldene",
                  "lemma": "golden",
                  "pos": "adjective",
                  "meaning": "golden ones"
                },
                {
                  "word": "Schloß",
                  "lemma": "Schloss",
                  "pos": "noun",
                  "meaning": "padlock"
                },
                {
                  "word": "vor den Mund zu schlagen",
                  "lemma": "schlagen",
                  "pos": "idiom",
                  "meaning": "to clamp over the mouth"
                }
              ],
              "grammarNote": "'ein Schloß vor etwas schlagen' is an idiom meaning 'to put a padlock on something' or 'to lock shut'."
            }
          ]
        },
        {
          "id": "a1_s3_c15",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "hat seinen Scherz durch Geberden",
          "stageDirectionTranslation": "jokes around with gestures",
          "lines": []
        },
        {
          "id": "a1_s3_c16",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c16_l1",
              "original": "Du willst vermuthlich wissen, warum die Fürstinn dich heute so wunderbar bestraft?",
              "literal": "You probably want to know why the princess is punishing you so strangely today?",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "willst",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want"
                },
                {
                  "word": "vermuthlich",
                  "lemma": "vermutlich",
                  "pos": "adverb",
                  "meaning": "probably"
                },
                {
                  "word": "wissen",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "to know"
                },
                {
                  "word": "warum",
                  "lemma": "warum",
                  "pos": "adverb",
                  "meaning": "why"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Fürstinn",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "heute",
                  "lemma": "heute",
                  "pos": "adverb",
                  "meaning": "today"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "wunderbar",
                  "lemma": "wunderbar",
                  "pos": "adverb",
                  "meaning": "strangely",
                  "notes": "18th-century usage: remarkably, extraordinarily."
                },
                {
                  "word": "bestraft",
                  "lemma": "bestrafen",
                  "pos": "verb",
                  "meaning": "punishes"
                }
              ],
              "grammarNote": "'wunderbar' here bears its older meaning of 'strangely / extraordinarily'."
            }
          ]
        },
        {
          "id": "a1_s3_c17",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "bejaht es",
          "stageDirectionTranslation": "nods yes",
          "lines": []
        },
        {
          "id": "a1_s3_c18",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c18_l1",
              "original": "Damit du künftig nie mehr Fremde belügst.",
              "literal": "So that from now on you never lie to strangers again.",
              "tokens": [
                {
                  "word": "Damit",
                  "lemma": "damit",
                  "pos": "conjunction",
                  "meaning": "so that"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "künftig",
                  "lemma": "künftig",
                  "pos": "adverb",
                  "meaning": "from now on"
                },
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                },
                {
                  "word": "Fremde",
                  "lemma": "Fremde",
                  "pos": "noun",
                  "meaning": "strangers"
                },
                {
                  "word": "belügst",
                  "lemma": "belügen",
                  "pos": "verb",
                  "meaning": "lie to"
                }
              ],
              "grammarNote": "Adverbial purpose clause introduced by 'Damit' acting as an elliptical imperative."
            }
          ]
        },
        {
          "id": "a1_s3_c19",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c19_l1",
              "original": "Und daß du nie dich der Heldenthaten rühmst, die andre vollzogen. –",
              "literal": "And so you never boast about heroic deeds that others accomplished.",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Heldenthaten",
                  "lemma": "Heldentat",
                  "pos": "noun",
                  "meaning": "heroic deeds",
                  "notes": "Archaic spelling with 'th'."
                },
                {
                  "word": "rühmst",
                  "lemma": "rühmen",
                  "pos": "verb",
                  "meaning": "boast"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "andre",
                  "lemma": "anderer",
                  "pos": "pronoun",
                  "meaning": "others"
                },
                {
                  "word": "vollzogen",
                  "lemma": "vollziehen",
                  "pos": "verb",
                  "meaning": "accomplished"
                }
              ],
              "grammarNote": "Reflexive 'sich rühmen' governing genitive 'der Heldenthaten' (archaic spelling with 'th')."
            }
          ]
        },
        {
          "id": "a1_s3_c20",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c20_l1",
              "original": "Sag' an! Hast du diese Schlange bekämpft?",
              "literal": "Speak up! Did you fight this serpent?",
              "tokens": [
                {
                  "word": "Sag' an",
                  "lemma": "ansagen",
                  "pos": "verb",
                  "meaning": "speak up!"
                },
                {
                  "word": "Hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Schlange",
                  "lemma": "Schlange",
                  "pos": "noun",
                  "meaning": "serpent"
                },
                {
                  "word": "bekämpft",
                  "lemma": "bekämpfen",
                  "pos": "verb",
                  "meaning": "fought"
                }
              ],
              "grammarNote": "Separable imperative 'Sag' an'."
            }
          ]
        },
        {
          "id": "a1_s3_c21",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "deutet nein",
          "stageDirectionTranslation": "gestures no",
          "lines": []
        },
        {
          "id": "a1_s3_c22",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c22_l1",
              "original": "Wer denn also?",
              "literal": "Who was it, then?",
              "tokens": [
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "then"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c23",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "deutet, er wisse es nicht",
          "stageDirectionTranslation": "gestures that he doesn't know",
          "lines": []
        },
        {
          "id": "a1_s3_c24",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s3_c24_l1",
              "original": "Wir waren's, Jüngling, die dich befreyten. – Zittre nicht! dich erwartet Freude und Entzücken. –",
              "literal": "We were the ones, young man, who freed you. Don't tremble! Joy and delight await you.",
              "tokens": [
                {
                  "word": "Wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "waren's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were the ones"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "befreyten",
                  "lemma": "befreien",
                  "pos": "verb",
                  "meaning": "freed",
                  "notes": "Archaic spelling with 'y'."
                },
                {
                  "word": "Zittre",
                  "lemma": "zittern",
                  "pos": "verb",
                  "meaning": "tremble"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "erwartet",
                  "lemma": "erwarten",
                  "pos": "verb",
                  "meaning": "awaits"
                },
                {
                  "word": "Freude",
                  "lemma": "Freude",
                  "pos": "noun",
                  "meaning": "joy"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Entzücken",
                  "lemma": "Entzücken",
                  "pos": "noun",
                  "meaning": "delight"
                }
              ],
              "grammarNote": "The object 'dich' (you) is put first for dramatic warmth: 'dich erwartet...' = 'joy and delight await you'."
            },
            {
              "id": "a1_s3_c24_l2",
              "original": "Hier, dies Gemälde schickt dir die große Fürstinn; es ist das Bildniß ihrer Tochter –",
              "literal": "Here, the great princess sends you this painting; it is the portrait of her daughter—",
              "tokens": [
                {
                  "word": "Hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "Gemälde",
                  "lemma": "Gemälde",
                  "pos": "noun",
                  "meaning": "painting"
                },
                {
                  "word": "schickt",
                  "lemma": "schicken",
                  "pos": "verb",
                  "meaning": "sends"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "große",
                  "lemma": "groß",
                  "pos": "adjective",
                  "meaning": "great"
                },
                {
                  "word": "Fürstinn",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Bildniß",
                  "lemma": "Bildnis",
                  "pos": "noun",
                  "meaning": "portrait",
                  "notes": "Historical spelling with 'ß'."
                },
                {
                  "word": "ihrer",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "daughter"
                }
              ],
              "grammarNote": "Putting 'dies Gemälde' (this portrait) first puts all the focus on the picture Tamino is holding."
            },
            {
              "id": "a1_s3_c24_l3",
              "original": "findest du, sagte sie, daß diese Züge dir nicht gleichgültig sind, dann ist Glück, Ehr' und Ruhm dein Loos. – Auf Wiedersehen.",
              "literal": "if you find, she said, that these features don't leave you indifferent, then happiness, honor, and glory will be your lot. See you soon.",
              "tokens": [
                {
                  "word": "findest",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "sagte",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "said"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Züge",
                  "lemma": "Zug",
                  "pos": "noun",
                  "meaning": "features"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "gleichgültig",
                  "lemma": "gleichgültig",
                  "pos": "adjective",
                  "meaning": "indifferent"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "happiness"
                },
                {
                  "word": "Ehr'",
                  "lemma": "Ehre",
                  "pos": "noun",
                  "meaning": "honor"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Ruhm",
                  "lemma": "Ruhm",
                  "pos": "noun",
                  "meaning": "glory"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Loos",
                  "lemma": "Los",
                  "pos": "noun",
                  "meaning": "lot",
                  "notes": "Historical spelling 'Loos'."
                },
                {
                  "word": "Auf Wiedersehen",
                  "lemma": "auf Wiedersehen",
                  "pos": "idiom",
                  "meaning": "see you soon"
                }
              ],
              "grammarNote": "'nicht gleichgültig sein' is an idiom meaning 'to touch someone's heart / not leave someone indifferent'."
            }
          ]
        },
        {
          "id": "a1_s3_c25",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "geht ab",
          "stageDirectionTranslation": "exits",
          "lines": []
        },
        {
          "id": "a1_s3_c26",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "geht ab",
          "stageDirectionTranslation": "exits",
          "lines": [
            {
              "id": "a1_s3_c26_l1",
              "original": "Adieu, Monsieur Papageno!",
              "literal": "Goodbye, Monsieur Papageno!",
              "tokens": [
                {
                  "word": "Adieu",
                  "lemma": "adieu",
                  "pos": "interjection",
                  "meaning": "goodbye"
                },
                {
                  "word": "Monsieur",
                  "lemma": "Monsieur",
                  "pos": "noun",
                  "meaning": "Monsieur"
                },
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s3_c27",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "geht lachend ab",
          "stageDirectionTranslation": "exits laughing",
          "lines": [
            {
              "id": "a1_s3_c27_l1",
              "original": "Fein nicht zu hastig getrunken!",
              "literal": "Careful not to drink too fast!",
              "tokens": [
                {
                  "word": "Fein",
                  "lemma": "fein",
                  "pos": "particle",
                  "meaning": "careful (take care)",
                  "notes": "Colloquial particle urging care."
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "adverb",
                  "meaning": "too"
                },
                {
                  "word": "hastig",
                  "lemma": "hastig",
                  "pos": "adverb",
                  "meaning": "fast"
                },
                {
                  "word": "getrunken",
                  "lemma": "trinken",
                  "pos": "verb",
                  "meaning": "drunk"
                }
              ],
              "grammarNote": "Elliptical imperative formed with the past participle 'getrunken' and particle 'fein'."
            }
          ]
        },
        {
          "id": "a1_s3_c28",
          "speaker": "Papageno",
          "pieceTitle": "Dialog",
          "stageDirection": "hat immer sein stummes Spiel gehabt",
          "stageDirectionTranslation": "has been miming the whole time",
          "lines": []
        },
        {
          "id": "a1_s3_c29",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "ist gleich bey Empfang des Bildnisses aufmerksam geworden; seine Liebe nimmt zu, ob er gleich für alle diese Reden taub schien",
          "stageDirectionTranslation": "immediately became attentive upon receiving the portrait; his love grows, even though he seemed deaf to everything they said",
          "lines": []
        },
        {
          "id": "a1_s3_c30",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 3: Arie",
          "lines": [
            {
              "id": "a1_s3_c30_l1",
              "original": "Dies Bildnis ist bezaubernd schön,",
              "literal": "This portrait is enchantingly beautiful,",
              "tokens": [
                {
                  "word": "Dies Bildnis",
                  "lemma": "Bildnis",
                  "pos": "noun",
                  "meaning": "This portrait"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "bezaubernd",
                  "lemma": "bezaubern",
                  "pos": "adjective",
                  "meaning": "enchanting"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "beautiful"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l2",
              "original": "wie noch kein Auge je geseh'n.",
              "literal": "like no eye has ever seen before.",
              "tokens": [
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "yet"
                },
                {
                  "word": "kein Auge",
                  "lemma": "Auge",
                  "pos": "noun",
                  "meaning": "no eye"
                },
                {
                  "word": "je",
                  "lemma": "je",
                  "pos": "adverb",
                  "meaning": "ever"
                },
                {
                  "word": "geseh'n",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "seen"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l3",
              "original": "Ich fühl' es, wie dies Götterbild",
              "literal": "I feel how this divine image",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "fühl'",
                  "lemma": "fühlen",
                  "pos": "verb",
                  "meaning": "feel"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Götterbild",
                  "lemma": "Götterbild",
                  "pos": "noun",
                  "meaning": "divine image"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l4",
              "original": "mein Herz mit neuer Regung füllt.",
              "literal": "fills my heart with a new emotion.",
              "tokens": [
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "neuer",
                  "lemma": "neu",
                  "pos": "adjective",
                  "meaning": "new"
                },
                {
                  "word": "Regung",
                  "lemma": "Regung",
                  "pos": "noun",
                  "meaning": "emotion"
                },
                {
                  "word": "füllt",
                  "lemma": "füllen",
                  "pos": "verb",
                  "meaning": "fills"
                }
              ],
              "grammarNote": "Verb-final in subordinate clause introduced by 'wie'."
            },
            {
              "id": "a1_s3_c30_l5",
              "original": "Dies Etwas kann ich zwar nicht nennen,",
              "literal": "I can't put a name to this feeling,",
              "tokens": [
                {
                  "word": "Dies Etwas",
                  "lemma": "etwas",
                  "pos": "noun",
                  "meaning": "this feeling (lit. this something)"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "zwar",
                  "lemma": "zwar",
                  "pos": "adverb",
                  "meaning": "admittedly"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "nennen",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "name"
                }
              ],
              "grammarNote": "Tamino puts 'Dies Etwas' (This something) first for emphasis, which causes the verb 'kann' (can) to come before 'ich' (I): 'This something I cannot name'."
            },
            {
              "id": "a1_s3_c30_l6",
              "original": "doch fühl' ich's hier wie Feuer brennen;",
              "literal": "yet I feel it burning here like fire;",
              "tokens": [
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "yet"
                },
                {
                  "word": "fühl' ich's",
                  "lemma": "fühlen",
                  "pos": "verb",
                  "meaning": "feel I it (contraction: fühle ich es)"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "wie Feuer",
                  "lemma": "Feuer",
                  "pos": "noun",
                  "meaning": "like fire"
                },
                {
                  "word": "brennen",
                  "lemma": "brennen",
                  "pos": "verb",
                  "meaning": "burning"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l7",
              "original": "soll die Empfindung Liebe sein?",
              "literal": "could this sensation be love?",
              "tokens": [
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "could"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Empfindung",
                  "lemma": "Empfindung",
                  "pos": "noun",
                  "meaning": "sensation"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ],
              "grammarNote": "Verb-first question syntax ('soll die Empfindung...')."
            },
            {
              "id": "a1_s3_c30_l8",
              "original": "Ja, ja, die Liebe ist's allein.",
              "literal": "Yes, yes, it is love alone.",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "ist's allein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is alone"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l9",
              "original": "O wenn ich sie nur finden könnte!",
              "literal": "Oh, if only I could find her!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "finden könnte",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "could find"
                }
              ],
              "grammarNote": "Unfulfilled wish clause with 'wenn' and subjunctive II 'könnte' at clause end."
            },
            {
              "id": "a1_s3_c30_l10",
              "original": "O wenn sie doch schon vor mir stünde!",
              "literal": "Oh, if only she were already standing before me!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "only (wish modal)"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "stünde",
                  "lemma": "stehen",
                  "pos": "verb",
                  "meaning": "would stand"
                }
              ],
              "grammarNote": "Subjunctive II form 'stünde' expresses an ardent hypothetical wish."
            },
            {
              "id": "a1_s3_c30_l11",
              "original": "Ich würde – würde – warm und rein –",
              "literal": "I would—would—warmly and purely—",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "warm und rein",
                  "lemma": "rein",
                  "pos": "adjective",
                  "meaning": "warm and pure"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l12",
              "original": "was würde ich?",
              "literal": "what would I do?",
              "tokens": [
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l13",
              "original": "Ich würde sie voll Entzücken",
              "literal": "Full of rapture, I would",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "voll Entzücken",
                  "lemma": "Entzücken",
                  "pos": "noun",
                  "meaning": "full of rapture"
                }
              ]
            },
            {
              "id": "a1_s3_c30_l14",
              "original": "an diesen heißen Busen drücken,",
              "literal": "press her to this ardent heart,",
              "tokens": [
                {
                  "word": "an diesen heißen Busen",
                  "lemma": "Busen",
                  "pos": "noun",
                  "meaning": "to this ardent heart (lit. bosom)"
                },
                {
                  "word": "drücken",
                  "lemma": "drücken",
                  "pos": "verb",
                  "meaning": "to press"
                }
              ],
              "grammarNote": "Preposition 'an' + accusative indicating movement towards the body."
            },
            {
              "id": "a1_s3_c30_l15",
              "original": "und ewig wäre sie dann mein!",
              "literal": "and then she would be mine forever!",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ewig",
                  "lemma": "ewig",
                  "pos": "adverb",
                  "meaning": "forever"
                },
                {
                  "word": "wäre sie",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "would she be (hypothetical wish)"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 4,
      "title": "O zitt're nicht, mein lieber Sohn (Rezitativ und Arie)",
      "titleTranslation": "O tremble not, my dear son (Recitative and Aria)",
      "originalDescription": "Die Berge teilen sich unter heftigem Donner auseinander, und die Königin auf ihrem sternenverzierten Thron wird sichtbar.",
      "description": "The mountains part in heavy thunder, and the Queen appears on her star-studded throne.",
      "cues": [
        {
          "id": "a1_s4_c1",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "stageDirection": "Die drey Damen treten auf",
          "stageDirectionTranslation": "The Three Ladies enter",
          "lines": []
        },
        {
          "id": "a1_s4_c2",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c2_l1",
              "original": "Rüste dich mit Muth und Standhaftigkeit, schöner Jüngling! – Die Fürstinn –",
              "literal": "Arm yourself with courage and strength, handsome young man! The princess—",
              "tokens": [
                {
                  "word": "Rüste dich",
                  "lemma": "rüsten",
                  "pos": "verb",
                  "meaning": "arm yourself"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "Muth",
                  "lemma": "Mut",
                  "pos": "noun",
                  "meaning": "courage",
                  "notes": "Archaic spelling with 'th'."
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Standhaftigkeit",
                  "lemma": "Standhaftigkeit",
                  "pos": "noun",
                  "meaning": "steadfastness"
                },
                {
                  "word": "schöner",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "youth"
                },
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Fürstinn",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess",
                  "notes": "Archaic spelling with double n."
                }
              ],
              "grammarNote": "Reflexive imperative 'Rüste dich'. Historical spelling 'Muth' and 'Fürstinn'."
            }
          ]
        },
        {
          "id": "a1_s4_c3",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c3_l1",
              "original": "Hat mir aufgetragen, dir zu sagen –",
              "literal": "Has instructed me to tell you—",
              "tokens": [
                {
                  "word": "Hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "aufgetragen",
                  "lemma": "auftragen",
                  "pos": "verb",
                  "meaning": "instructed"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "zu sagen",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "to say"
                }
              ],
              "grammarNote": "The subject 'Sie' (She [the Queen]) is understood from context. 'Auftragen' (to assign/instruct) takes a dative: 'auftragen lassen' = 'has ordered to be delivered to you'."
            }
          ]
        },
        {
          "id": "a1_s4_c4",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c4_l1",
              "original": "Daß der Weg zu deinem künftigen Glücke nunmehr gebahnt sey.",
              "literal": "That the path to your future happiness is now cleared.",
              "tokens": [
                {
                  "word": "Daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Weg",
                  "lemma": "Weg",
                  "pos": "noun",
                  "meaning": "path"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "deinem",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "künftigen",
                  "lemma": "künftig",
                  "pos": "adjective",
                  "meaning": "future"
                },
                {
                  "word": "Glücke",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "happiness"
                },
                {
                  "word": "nunmehr",
                  "lemma": "nunmehr",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "gebahnt",
                  "lemma": "bahnen",
                  "pos": "verb",
                  "meaning": "cleared"
                },
                {
                  "word": "sey",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be",
                  "notes": "Archaic spelling 'sey' for modern 'sei'."
                }
              ],
              "grammarNote": "'den Weg bahnen' is an idiom meaning 'to pave the way' or 'clear the path'."
            }
          ]
        },
        {
          "id": "a1_s4_c5",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c5_l1",
              "original": "Sie hat jedes deiner Worte gehört, so du sprachst; – sie hat –",
              "literal": "She heard every word you spoke; she has—",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "She [the Queen]"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "jedes",
                  "lemma": "jeder",
                  "pos": "pronoun",
                  "meaning": "every"
                },
                {
                  "word": "deiner",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Worte",
                  "lemma": "Wort",
                  "pos": "noun",
                  "meaning": "words"
                },
                {
                  "word": "gehört",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "heard"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "pronoun",
                  "meaning": "that (rel. pron.)",
                  "notes": "Archaic relative pronoun."
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "sprachst",
                  "lemma": "sprechen",
                  "pos": "verb",
                  "meaning": "spoke"
                }
              ],
              "grammarNote": "Archaic relative particle 'so' functioning as accusative relative pronoun. Antecedent 'Sie' = 'She [the Queen]'."
            }
          ]
        },
        {
          "id": "a1_s4_c6",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c6_l1",
              "original": "Jeden Zug in deinem Gesichte gelesen. – Ja noch mehr, ihr mütterliches Herz –",
              "literal": "Read every expression on your face. Even more, her mother's heart—",
              "tokens": [
                {
                  "word": "Jeden",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "Zug",
                  "lemma": "Zug",
                  "pos": "noun",
                  "meaning": "expression"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "deinem",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Gesichte",
                  "lemma": "Gesicht",
                  "pos": "noun",
                  "meaning": "face"
                },
                {
                  "word": "gelesen",
                  "lemma": "lesen",
                  "pos": "verb",
                  "meaning": "read"
                },
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "even"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "mütterliches",
                  "lemma": "mütterlich",
                  "pos": "adjective",
                  "meaning": "maternal"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                }
              ],
              "grammarNote": "Archaic dative form 'Gesichte'. Antecedent 'ihr' = 'her [the Queen's]'."
            }
          ]
        },
        {
          "id": "a1_s4_c7",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c7_l1",
              "original": "Hat beschlossen, dich ganz glücklich zu machen. –",
              "literal": "Has decided to make you completely happy.",
              "tokens": [
                {
                  "word": "Hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "beschlossen",
                  "lemma": "beschließen",
                  "pos": "verb",
                  "meaning": "decided"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "completely"
                },
                {
                  "word": "glücklich",
                  "lemma": "glücklich",
                  "pos": "adjective",
                  "meaning": "happy"
                },
                {
                  "word": "zu machen",
                  "lemma": "machen",
                  "pos": "verb",
                  "meaning": "to make"
                }
              ]
            },
            {
              "id": "a1_s4_c7_l2",
              "original": "Hat dieser Jüngling, sprach sie, auch so viel Muth und Tapferkeit, als er zärtlich ist, o so ist meine Tochter ganz gewiß gerettet.",
              "literal": "If this young man, she said, has as much courage and bravery as he has tenderness, then my daughter is surely saved.",
              "tokens": [
                {
                  "word": "Hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "dieser",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "sprach",
                  "lemma": "sprechen",
                  "pos": "verb",
                  "meaning": "said"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "as"
                },
                {
                  "word": "o",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "adjective",
                  "meaning": "much"
                },
                {
                  "word": "Muth",
                  "lemma": "Mut",
                  "pos": "noun",
                  "meaning": "courage"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Tapferkeit",
                  "lemma": "Tapferkeit",
                  "pos": "noun",
                  "meaning": "bravery"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "zärtlich",
                  "lemma": "zärtlich",
                  "pos": "adjective",
                  "meaning": "tender"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "daughter"
                },
                {
                  "word": "ganz gewiß",
                  "lemma": "gewiss",
                  "pos": "adverb",
                  "meaning": "surely"
                },
                {
                  "word": "gerettet",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "saved"
                }
              ],
              "grammarNote": "V1 conditional protasis ('Hat dieser Jüngling...'). Comparative correlative 'so viel ... als'. Antecedent 'sie' = 'she [the Queen]'."
            }
          ]
        },
        {
          "id": "a1_s4_c8",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c8_l1",
              "original": "Gerettet? O ewige Dunkelheit! was hör' ich? – Das Original? –",
              "literal": "Saved? Oh, eternal darkness! What am I hearing? The real girl?",
              "tokens": [
                {
                  "word": "Gerettet",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "saved"
                },
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ewige",
                  "lemma": "ewig",
                  "pos": "adjective",
                  "meaning": "eternal"
                },
                {
                  "word": "Dunkelheit",
                  "lemma": "Dunkelheit",
                  "pos": "noun",
                  "meaning": "darkness"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "hör'",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "hear"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Original",
                  "lemma": "Original",
                  "pos": "noun",
                  "meaning": "original [the living Pamina]"
                }
              ],
              "grammarNote": "'Das Original' refers back to the portrait's living subject (Pamina)."
            }
          ]
        },
        {
          "id": "a1_s4_c9",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c9_l1",
              "original": "Hat ein mächtiger, böser Dämon ihr entrissen.",
              "literal": "A powerful, evil demon tore her away from her.",
              "tokens": [
                {
                  "word": "Hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "mächtiger",
                  "lemma": "mächtig",
                  "pos": "adjective",
                  "meaning": "powerful"
                },
                {
                  "word": "böser",
                  "lemma": "böse",
                  "pos": "adjective",
                  "meaning": "evil"
                },
                {
                  "word": "Dämon",
                  "lemma": "Dämon",
                  "pos": "noun",
                  "meaning": "demon"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "from her [the Queen]"
                },
                {
                  "word": "entrissen",
                  "lemma": "entreißen",
                  "pos": "verb",
                  "meaning": "tore away"
                }
              ],
              "grammarNote": "Dative of separation 'ihr entrissen' (torn away from her [the Queen])."
            }
          ]
        },
        {
          "id": "a1_s4_c10",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c10_l1",
              "original": "Entrissen? – O ihr Götter! – sagt, wie konnte das geschehen?",
              "literal": "Tore her away? Oh, gods! Tell me, how could that happen?",
              "tokens": [
                {
                  "word": "Entrissen",
                  "lemma": "entreißen",
                  "pos": "verb",
                  "meaning": "torn away"
                },
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "gods"
                },
                {
                  "word": "sagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "konnte",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "could"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "geschehen",
                  "lemma": "geschehen",
                  "pos": "verb",
                  "meaning": "happen"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c11",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c11_l1",
              "original": "Sie saß an einem schönen Mayentage ganz allein in dem alles belebenden Zipressenwäldchen, welches immer ihr Lieblingsaufenthalt war. –",
              "literal": "She was sitting all alone on a lovely May day in the lifegiving cypress grove, which was always her favorite spot.",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "She [Pamina]"
                },
                {
                  "word": "saß",
                  "lemma": "sitzen",
                  "pos": "verb",
                  "meaning": "sat"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "on"
                },
                {
                  "word": "einem",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "schönen",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "lovely"
                },
                {
                  "word": "Mayentage",
                  "lemma": "Maientag",
                  "pos": "noun",
                  "meaning": "May day",
                  "notes": "Historical spelling with 'y'."
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "all"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adjective",
                  "meaning": "alone"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "alles belebenden",
                  "lemma": "belebend",
                  "pos": "adjective",
                  "meaning": "life-giving"
                },
                {
                  "word": "Zipressenwäldchen",
                  "lemma": "Zypressenwäldchen",
                  "pos": "noun",
                  "meaning": "cypress grove",
                  "notes": "Historical spelling with 'i'."
                },
                {
                  "word": "welches",
                  "lemma": "welcher",
                  "pos": "pronoun",
                  "meaning": "which"
                },
                {
                  "word": "immer",
                  "lemma": "immer",
                  "pos": "adverb",
                  "meaning": "always"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Lieblingsaufenthalt",
                  "lemma": "Lieblingsaufenthalt",
                  "pos": "noun",
                  "meaning": "favorite spot"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                }
              ],
              "grammarNote": "Historical spellings 'Mayentage' and 'Zipressenwäldchen'. Antecedent 'Sie' and 'ihr' = 'she/her [Pamina]'."
            },
            {
              "id": "a1_s4_c11_l2",
              "original": "Der Bösewicht schlich unbemerkt hinein –",
              "literal": "The villain crept inside unnoticed—",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Bösewicht",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villain"
                },
                {
                  "word": "schlich",
                  "lemma": "schleichen",
                  "pos": "verb",
                  "meaning": "crept"
                },
                {
                  "word": "unbemerkt",
                  "lemma": "unbemerkt",
                  "pos": "adverb",
                  "meaning": "unnoticed"
                },
                {
                  "word": "hinein",
                  "lemma": "hinein",
                  "pos": "adverb",
                  "meaning": "inside"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c12",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c12_l1",
              "original": "Belauschte sie, und –",
              "literal": "Spied on her, and—",
              "tokens": [
                {
                  "word": "Belauschte",
                  "lemma": "belauschen",
                  "pos": "verb",
                  "meaning": "spied on"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her [Pamina]"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                }
              ],
              "grammarNote": "Antecedent 'sie' = 'her [Pamina]'."
            }
          ]
        },
        {
          "id": "a1_s4_c13",
          "speaker": "Third Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c13_l1",
              "original": "Er hat nebst seinem bösen Herzen auch noch die Macht, sich in jede erdenkliche Gestalt zu verwandeln; auf solche Weise hat er auch Pamina –",
              "literal": "Along with his evil heart, he also has the power to transform himself into any shape imaginable; in that way he also took Pamina—",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "nebst",
                  "lemma": "nebst",
                  "pos": "preposition",
                  "meaning": "along with"
                },
                {
                  "word": "seinem",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "bösen",
                  "lemma": "böse",
                  "pos": "adjective",
                  "meaning": "evil"
                },
                {
                  "word": "Herzen",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Macht",
                  "lemma": "Macht",
                  "pos": "noun",
                  "meaning": "power"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "jede",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "any"
                },
                {
                  "word": "erdenkliche",
                  "lemma": "erdenklich",
                  "pos": "adjective",
                  "meaning": "imaginable"
                },
                {
                  "word": "Gestalt",
                  "lemma": "Gestalt",
                  "pos": "noun",
                  "meaning": "shape"
                },
                {
                  "word": "zu verwandeln",
                  "lemma": "verwandeln",
                  "pos": "verb",
                  "meaning": "to transform"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "on"
                },
                {
                  "word": "solche",
                  "lemma": "solcher",
                  "pos": "adjective",
                  "meaning": "such"
                },
                {
                  "word": "Weise",
                  "lemma": "Weise",
                  "pos": "noun",
                  "meaning": "way"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                }
              ],
              "grammarNote": "Dative after preposition 'nebst'. Antecedent 'Er' = 'He [the villain / Sarastro]'. Sentence broken off before verb."
            }
          ]
        },
        {
          "id": "a1_s4_c14",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c14_l1",
              "original": "Dieß ist der Name der königlichen Tochter, so ihr anbetet.",
              "literal": "That is the name of the royal daughter you adore.",
              "tokens": [
                {
                  "word": "Dieß",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this",
                  "notes": "Archaic spelling."
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Name",
                  "lemma": "Name",
                  "pos": "noun",
                  "meaning": "name"
                },
                {
                  "word": "königlichen Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "royal daughter"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "pronoun",
                  "meaning": "whom"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "anbetet",
                  "lemma": "anbeten",
                  "pos": "verb",
                  "meaning": "adore"
                }
              ],
              "grammarNote": "Archaic spelling 'Dieß'. Relative particle 'so' for 'die' ('so ihr anbetet' = whom you adore)."
            }
          ]
        },
        {
          "id": "a1_s4_c15",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c15_l1",
              "original": "O Pamina! du mir entrissen – du in der Gewalt eines üppigen Bösewichts! –",
              "literal": "Oh Pamina! Torn away from me—in the power of a lustful villain!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "entrissen",
                  "lemma": "entreißen",
                  "pos": "verb",
                  "meaning": "torn away"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Gewalt",
                  "lemma": "Gewalt",
                  "pos": "noun",
                  "meaning": "power"
                },
                {
                  "word": "eines",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "of a"
                },
                {
                  "word": "üppigen",
                  "lemma": "üppig",
                  "pos": "adjective",
                  "meaning": "lustful",
                  "notes": "18th-century meaning: debauched, lustful."
                },
                {
                  "word": "Bösewichts",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villains"
                }
              ],
              "grammarNote": "'üppig' here bears the archaic meaning of 'lascivious / debauched / insolent'."
            },
            {
              "id": "a1_s4_c15_l2",
              "original": "bist vieleicht in diesem Augenblicke – schrecklicher Gedanke!",
              "literal": "Perhaps at this very moment—terrible thought!",
              "tokens": [
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "vieleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "perhaps",
                  "notes": "Historical spelling 'vieleicht'."
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "diesem",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Augenblicke",
                  "lemma": "Augenblick",
                  "pos": "noun",
                  "meaning": "moment"
                },
                {
                  "word": "schrecklicher",
                  "lemma": "schrecklich",
                  "pos": "adjective",
                  "meaning": "terrible"
                },
                {
                  "word": "Gedanke",
                  "lemma": "Gedanke",
                  "pos": "noun",
                  "meaning": "thought"
                }
              ],
              "grammarNote": "Aposiopesis: abrupt pause leaving the horrifying implication unspoken."
            }
          ]
        },
        {
          "id": "a1_s4_c16",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c16_l1",
              "original": "Schweig, Jüngling! –",
              "literal": "Quiet, young man!",
              "tokens": [
                {
                  "word": "Schweig",
                  "lemma": "schweigen",
                  "pos": "verb",
                  "meaning": "be quiet"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c17",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c17_l1",
              "original": "Lästere der holden Schönheit Tugend nicht! – Trotz aller Pein, so die Unschuld duldet, ist sie sich immer gleich. –",
              "literal": "Don't insult the virtue of sweet beauty! Despite all the torment innocence suffers, she remains true to herself.",
              "tokens": [
                {
                  "word": "Lästere",
                  "lemma": "lästern",
                  "pos": "verb",
                  "meaning": "insult"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "holden",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "Schönheit",
                  "lemma": "Schönheit",
                  "pos": "noun",
                  "meaning": "beauty"
                },
                {
                  "word": "Tugend",
                  "lemma": "Tugend",
                  "pos": "noun",
                  "meaning": "virtue"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "Trotz",
                  "lemma": "trotz",
                  "pos": "preposition",
                  "meaning": "despite"
                },
                {
                  "word": "aller",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "Pein",
                  "lemma": "Pein",
                  "pos": "noun",
                  "meaning": "torment"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Unschuld",
                  "lemma": "Unschuld",
                  "pos": "noun",
                  "meaning": "innocence"
                },
                {
                  "word": "duldet",
                  "lemma": "dulden",
                  "pos": "verb",
                  "meaning": "suffers"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "sich immer gleich",
                  "lemma": "gleich",
                  "pos": "idiom",
                  "meaning": "always true to herself"
                }
              ],
              "grammarNote": "'sich gleich sein' is an idiom meaning 'to remain true to oneself / steadfast' (literally: 'to be equal to oneself')."
            },
            {
              "id": "a1_s4_c17_l2",
              "original": "Weder Zwang, noch Schmeicheley ist vermögend, sie zum Wege des Lasters zu verführen. – –",
              "literal": "Neither force nor flattery can seduce her onto the path of vice.",
              "tokens": [
                {
                  "word": "Weder",
                  "lemma": "weder ... noch",
                  "pos": "conjunction",
                  "meaning": "neither (paired with noch: nor)"
                },
                {
                  "word": "Zwang",
                  "lemma": "Zwang",
                  "pos": "noun",
                  "meaning": "force"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "conjunction",
                  "meaning": "nor"
                },
                {
                  "word": "Schmeicheley",
                  "lemma": "Schmeichelei",
                  "pos": "noun",
                  "meaning": "flattery",
                  "notes": "Archaic spelling with 'ey'."
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "vermögend",
                  "lemma": "vermögend",
                  "pos": "adjective",
                  "meaning": "able"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her [Pamina]"
                },
                {
                  "word": "zum",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to the"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "Wege des Lasters",
                  "lemma": "Laster",
                  "pos": "noun",
                  "meaning": "path of vice"
                },
                {
                  "word": "verführen",
                  "lemma": "verführen",
                  "pos": "verb",
                  "meaning": "seduce"
                }
              ],
              "grammarNote": "Correlative conjunction 'Weder... noch'. Historical spelling 'Schmeicheley'. Antecedent 'sie' = 'her [Pamina]'."
            }
          ]
        },
        {
          "id": "a1_s4_c18",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c18_l1",
              "original": "O sagt, Mädchen! sagt, wo ist des Tyrannen Aufenthalt?",
              "literal": "Oh tell me, ladies! Tell me, where is the tyrant's lair?",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "sagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "maidens"
                },
                {
                  "word": "wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "des",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Tyrannen",
                  "lemma": "Tyrann",
                  "pos": "noun",
                  "meaning": "Tyrants"
                },
                {
                  "word": "Aufenthalt",
                  "lemma": "Aufenthalt",
                  "pos": "noun",
                  "meaning": "lair"
                }
              ],
              "grammarNote": "Pre-nominal genitive 'des Tyrannen Aufenthalt'."
            }
          ]
        },
        {
          "id": "a1_s4_c19",
          "speaker": "Second Lady",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c19_l1",
              "original": "Sehr nahe an unsern Bergen lebt er in einem angenehmen und reitzenden Thale. –",
              "literal": "Very close to our mountains, he lives in a pleasant and charming valley.",
              "tokens": [
                {
                  "word": "Sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                },
                {
                  "word": "nahe",
                  "lemma": "nah",
                  "pos": "adverb",
                  "meaning": "close"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "unsern",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "Bergen",
                  "lemma": "Berg",
                  "pos": "noun",
                  "meaning": "mountains"
                },
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "lives"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "einem",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "angenehmen",
                  "lemma": "angenehm",
                  "pos": "adjective",
                  "meaning": "pleasant"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "reitzenden",
                  "lemma": "reizend",
                  "pos": "adjective",
                  "meaning": "charming",
                  "notes": "Archaic spelling."
                },
                {
                  "word": "Thale",
                  "lemma": "Tal",
                  "pos": "noun",
                  "meaning": "valley",
                  "notes": "Archaic spelling."
                }
              ],
              "grammarNote": "Archaic spellings 'reitzenden' and 'Thale'. Antecedent 'er' = 'he [the tyrant]'."
            },
            {
              "id": "a1_s4_c19_l2",
              "original": "Seine Burg ist prachtvoll, und sorgsam bewacht.",
              "literal": "His fortress is grand and carefully guarded.",
              "tokens": [
                {
                  "word": "Seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "Burg",
                  "lemma": "Burg",
                  "pos": "noun",
                  "meaning": "fortress"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "prachtvoll",
                  "lemma": "prachtvoll",
                  "pos": "adjective",
                  "meaning": "grand"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "sorgsam",
                  "lemma": "sorgsam",
                  "pos": "adverb",
                  "meaning": "carefully"
                },
                {
                  "word": "bewacht",
                  "lemma": "bewachen",
                  "pos": "verb",
                  "meaning": "guarded"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c20",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c20_l1",
              "original": "Kommt, Mädchen! führt mich! – Pamina sey gerettet! –",
              "literal": "Come, ladies! Lead me! Let Pamina be rescued!",
              "tokens": [
                {
                  "word": "Kommt",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "come"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "ladies"
                },
                {
                  "word": "führt",
                  "lemma": "führen",
                  "pos": "verb",
                  "meaning": "lead"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "sey",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "gerettet",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "rescued"
                }
              ],
              "grammarNote": "Subjunctive I of wish/resolution 'Pamina sey gerettet'."
            },
            {
              "id": "a1_s4_c20_l2",
              "original": "Der Bösewicht falle von meinem Arm; das schwör ich bey meiner Liebe, bey meinem Herzen! –",
              "literal": "The villain will fall by my arm; I swear it by my love, by my heart!",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Bösewicht",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villain"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "falle",
                  "lemma": "fallen",
                  "pos": "verb",
                  "meaning": "fall"
                },
                {
                  "word": "von meinem Arm",
                  "lemma": "Arm",
                  "pos": "idiom",
                  "meaning": "by my arm"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "schwör",
                  "lemma": "schwören",
                  "pos": "verb",
                  "meaning": "swear"
                },
                {
                  "word": "bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "meiner",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "Herzen",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                }
              ],
              "grammarNote": "'durch / von jemandes Arm fallen' is a classical idiom meaning to fall in combat by someone's hand (literally: 'by my arm')."
            }
          ]
        },
        {
          "id": "a1_s4_c21",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "Sogleich wird ein heftig erschütternder Accord mit Musik gehört",
          "stageDirectionTranslation": "Immediately a loud, jarring chord of music is heard",
          "lines": [
            {
              "id": "a1_s4_c21_l1",
              "original": "Ihr Götter! was ist das?",
              "literal": "Gods! What is that?",
              "tokens": [
                {
                  "word": "Ihr Götter",
                  "lemma": "Gott",
                  "pos": "idiom",
                  "meaning": "gods!"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c22",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "lines": [
            {
              "id": "a1_s4_c22_l1",
              "original": "Fasse dich!",
              "literal": "Pull yourself together!",
              "tokens": [
                {
                  "word": "Fasse dich",
                  "lemma": "fassen",
                  "pos": "verb",
                  "meaning": "Get a hold of yourself"
                }
              ],
              "grammarNote": "Reflexive imperative 'Fasse dich' (pull yourself together)."
            }
          ]
        },
        {
          "id": "a1_s4_c23",
          "speaker": "First Lady",
          "pieceTitle": "Dialog",
          "stageDirection": "Donner",
          "stageDirectionTranslation": "Thunder",
          "lines": [
            {
              "id": "a1_s4_c23_l1",
              "original": "Es verkündigt die Ankunft unserer Königinn.",
              "literal": "It announces the arrival of our Queen.",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "verkündigt",
                  "lemma": "verkündigen",
                  "pos": "verb",
                  "meaning": "announces"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Ankunft",
                  "lemma": "Ankunft",
                  "pos": "noun",
                  "meaning": "arrival"
                },
                {
                  "word": "unserer",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s4_c24",
          "speaker": "Three Ladies",
          "pieceTitle": "Dialog",
          "stageDirection": "Donner",
          "stageDirectionTranslation": "Thunder",
          "lines": [
            {
              "id": "a1_s4_c24_l1",
              "original": "Sie kommt! – – Sie kommt! – Sie kommt! –",
              "literal": "She's coming! She's coming! She's coming!",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "She [the Queen]"
                },
                {
                  "word": "kommt",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "comes"
                }
              ],
              "grammarNote": "Antecedent 'Sie' = 'She [the Queen]'."
            }
          ]
        },
        {
          "id": "a1_s4_c25",
          "speaker": "Queen of the Night",
          "pieceTitle": "Nr. 4: Rezitativ und Arie",
          "lines": [
            {
              "id": "a1_s4_c25_l1",
              "original": "O zitt're nicht, mein lieber Sohn,",
              "literal": "Oh, don't tremble, my dear son,",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "zitt're",
                  "lemma": "zittern",
                  "pos": "verb",
                  "meaning": "tremble"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "lieber Sohn",
                  "lemma": "Sohn",
                  "pos": "noun",
                  "meaning": "dear son"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l2",
              "original": "du bist unschuldig, weise, fromm –",
              "literal": "you are innocent, wise, and good—",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "unschuldig",
                  "lemma": "unschuldig",
                  "pos": "adjective",
                  "meaning": "innocent"
                },
                {
                  "word": "weise",
                  "lemma": "weise",
                  "pos": "adjective",
                  "meaning": "wise"
                },
                {
                  "word": "fromm",
                  "lemma": "fromm",
                  "pos": "adjective",
                  "meaning": "good"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l3",
              "original": "Ein Jüngling so wie du, vermag am besten,",
              "literal": "a young man like you is best able",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "such"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "vermag",
                  "lemma": "vermögen",
                  "pos": "verb",
                  "meaning": "is able"
                },
                {
                  "word": "am",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "at the"
                },
                {
                  "word": "besten",
                  "lemma": "gut",
                  "pos": "adverb",
                  "meaning": "best"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l4",
              "original": "das tiefbetrübte Mutterherz zu trösten. –",
              "literal": "to comfort a deeply grieving mother's heart.",
              "tokens": [
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "tiefbetrübte",
                  "lemma": "tiefbetrübt",
                  "pos": "adjective",
                  "meaning": "deeply grieving"
                },
                {
                  "word": "Mutterherz",
                  "lemma": "Mutterherz",
                  "pos": "noun",
                  "meaning": "mother's heart (Mutter + Herz)"
                },
                {
                  "word": "zu trösten",
                  "lemma": "trösten",
                  "pos": "verb",
                  "meaning": "to comfort"
                }
              ],
              "grammarNote": "Infinitive construction completing 'vermag am besten'."
            },
            {
              "id": "a1_s4_c25_l5",
              "original": "Zum Leiden bin ich auserkoren,",
              "literal": "I am condemned to suffer,",
              "tokens": [
                {
                  "word": "Zum Leiden",
                  "lemma": "Leiden",
                  "pos": "noun",
                  "meaning": "for suffering (verb used as a noun)"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "auserkoren",
                  "lemma": "auserkiesen",
                  "pos": "verb",
                  "meaning": "condemned (lit. chosen)"
                }
              ],
              "grammarNote": "The Queen puts 'Zum Leiden' (For suffering) at the very start to heighten her tragic sorrow, pulling the verb 'bin' ahead of 'ich': 'For suffering am I chosen'."
            },
            {
              "id": "a1_s4_c25_l6",
              "original": "denn meine Tochter fehlet mir.",
              "literal": "because my daughter is missing from me.",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "daughter"
                },
                {
                  "word": "fehlet mir",
                  "lemma": "fehlen",
                  "pos": "verb",
                  "meaning": "is missing from me",
                  "notes": "German construction: 'jemandem fehlen' = to be missed by someone."
                }
              ],
              "grammarNote": "German uses 'jemand fehlt mir' (literally 'someone is lacking to me') where English says 'I miss someone'."
            },
            {
              "id": "a1_s4_c25_l7",
              "original": "Durch sie ging all mein Glück verloren,",
              "literal": "With her, all my happiness was lost;",
              "tokens": [
                {
                  "word": "Durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "ging",
                  "lemma": "verlorengehen",
                  "pos": "verb",
                  "meaning": "was lost (with verloren)"
                },
                {
                  "word": "all",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "happiness"
                },
                {
                  "word": "verloren",
                  "lemma": "verlieren",
                  "pos": "verb",
                  "meaning": "lost"
                }
              ],
              "grammarNote": "'verlorengehen' is an idiom meaning 'to be lost' or 'to vanish' (literally: 'to go lost')."
            },
            {
              "id": "a1_s4_c25_l8",
              "original": "ein Bösewicht entfloh mit ihr.",
              "literal": "a villain fled with her.",
              "tokens": [
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Bösewicht",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villain"
                },
                {
                  "word": "entfloh",
                  "lemma": "entfliehen",
                  "pos": "verb",
                  "meaning": "escaped"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l9",
              "original": "Noch seh' ich ihr Zittern",
              "literal": "I can still see her trembling",
              "tokens": [
                {
                  "word": "Noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "seh'",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Zittern",
                  "lemma": "Zittern",
                  "pos": "noun",
                  "meaning": "trembling"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l10",
              "original": "mit bangem Erschüttern,",
              "literal": "with fearful shuddering,",
              "tokens": [
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "bangem",
                  "lemma": "bang",
                  "pos": "adjective",
                  "meaning": "anxious"
                },
                {
                  "word": "Erschüttern",
                  "lemma": "erschüttern",
                  "pos": "noun",
                  "meaning": "shuddering"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l11",
              "original": "ihr ängstliches Beben,",
              "literal": "her anxious shaking,",
              "tokens": [
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "ängstliches",
                  "lemma": "ängstlich",
                  "pos": "adjective",
                  "meaning": "anxious"
                },
                {
                  "word": "Beben",
                  "lemma": "Beben",
                  "pos": "noun",
                  "meaning": "shaking"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l12",
              "original": "ihr schüchternes Streben.",
              "literal": "her timid struggling.",
              "tokens": [
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "schüchternes",
                  "lemma": "schüchtern",
                  "pos": "adjective",
                  "meaning": "timid"
                },
                {
                  "word": "Streben",
                  "lemma": "Streben",
                  "pos": "noun",
                  "meaning": "struggling"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l13",
              "original": "Ich mußte sie mir rauben sehen,",
              "literal": "I had to watch her stolen from me;",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "mußte",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "had to"
                },
                {
                  "word": "sie mir rauben sehen",
                  "lemma": "sehen",
                  "pos": "idiom",
                  "meaning": "see her being stolen from me",
                  "notes": "Double infinitive construction with modal 'mußte'."
                }
              ],
              "grammarNote": "The Queen laments watching her daughter abducted: 'sie mir rauben sehen' = 'to watch her being robbed from me'."
            },
            {
              "id": "a1_s4_c25_l14",
              "original": "ach helft!, war alles was sie sprach –",
              "literal": "'Oh, help!' was all she could say—",
              "tokens": [
                {
                  "word": "ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "helft",
                  "lemma": "helfen",
                  "pos": "verb",
                  "meaning": "help (imperative pl.)"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "alles",
                  "lemma": "all",
                  "pos": "pronoun",
                  "meaning": "everything"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "sprach",
                  "lemma": "sprechen",
                  "pos": "verb",
                  "meaning": "said"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l15",
              "original": "allein vergebens war ihr Flehen,",
              "literal": "but her pleading was in vain,",
              "tokens": [
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "conjunction",
                  "meaning": "yet"
                },
                {
                  "word": "vergebens",
                  "lemma": "vergebens",
                  "pos": "adverb",
                  "meaning": "in vain"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Flehen",
                  "lemma": "Flehen",
                  "pos": "noun",
                  "meaning": "pleading"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l16",
              "original": "denn meine Hilfe war zu schwach.",
              "literal": "for my help was too weak.",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "for"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Hilfe",
                  "lemma": "Hilfe",
                  "pos": "noun",
                  "meaning": "help"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "zu schwach",
                  "lemma": "schwach",
                  "pos": "adjective",
                  "meaning": "too weak"
                }
              ]
            },
            {
              "id": "a1_s4_c25_l17",
              "original": "Du wirst sie zu befreien gehen,",
              "literal": "You will go to set her free,",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wirst",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "you will (with gehen: will go)"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "zu befreien",
                  "lemma": "befreien",
                  "pos": "verb",
                  "meaning": "to set free"
                },
                {
                  "word": "gehen",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                }
              ],
              "grammarNote": "Future tense 'wirst ... gehen' governing the final infinitive 'zu befreien'."
            },
            {
              "id": "a1_s4_c25_l18",
              "original": "du wirst der Tochter Retter sein.",
              "literal": "you will be my daughter's savior.",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wirst",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "der Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "the daughter"
                },
                {
                  "word": "Retter",
                  "lemma": "Retter",
                  "pos": "noun",
                  "meaning": "savior"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ],
              "grammarNote": "Pre-nominal genitive 'der Tochter Retter' = the savior of my daughter."
            },
            {
              "id": "a1_s4_c25_l19",
              "original": "Und werd' ich dich als Sieger sehen,",
              "literal": "And when I see you return victorious,",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "werd' ich",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "I will"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "Sieger",
                  "lemma": "Sieger",
                  "pos": "noun",
                  "meaning": "victor"
                },
                {
                  "word": "sehen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                }
              ],
              "grammarNote": "Putting the verb first creates an 'if' thought: 'and if I see you as victor, you shall be her deliverer'."
            },
            {
              "id": "a1_s4_c25_l20",
              "original": "so sei sie dann auf ewig dein.",
              "literal": "then let her be yours forever.",
              "tokens": [
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "sei sie",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be her"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "auf ewig",
                  "lemma": "ewig",
                  "pos": "idiom",
                  "meaning": "forever"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                }
              ],
              "grammarNote": "Subjunctive I 'sei' used in third-person imperative / promissory sense ('so let her be yours')."
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 5,
      "title": "Hm! hm! hm! hm! (Quintett)",
      "titleTranslation": "Hm! hm! hm! hm! (Quintet)",
      "originalDescription": "Papageno hat ein goldenes Schloß vor dem Mund. Die drei Damen befreien ihn und bringen Tamino die Zauberflöte und Papageno das Glockenspiel.",
      "description": "Papageno has a golden padlock over his mouth. The three ladies free him and bring Tamino the magic flute and Papageno the glockenspiel.",
      "cues": [
        {
          "id": "a1_s5_c1",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "Das Theater verwandelt sich wieder so, wie es vorher war. Tamino nach einer Pause",
          "stageDirectionTranslation": "The stage changes back to how it was before. Tamino, after a pause",
          "lines": [
            {
              "id": "a1_s5_c1_l1",
              "original": "Ists denn auch Wirklichkeit, was ich sah? oder betäubten mich meine Sinnen? –",
              "literal": "Is what I saw really true? Or did my senses deceive me?",
              "tokens": [
                {
                  "word": "Ists",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is it",
                  "notes": "Contraction of ist es without apostrophe."
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "really (modal)"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "Wirklichkeit",
                  "lemma": "Wirklichkeit",
                  "pos": "noun",
                  "meaning": "reality"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "sah",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "betäubten",
                  "lemma": "betäuben",
                  "pos": "verb",
                  "meaning": "deceived (dazed)"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Sinnen",
                  "lemma": "Sinn",
                  "pos": "noun",
                  "meaning": "senses",
                  "notes": "Archaic weak plural 'Sinnen' for modern 'Sinne'."
                }
              ],
              "grammarNote": "Archaic spelling 'Ists' without apostrophe. Archaic plural 'Sinnen' for modern 'Sinne'."
            },
            {
              "id": "a1_s5_c1_l2",
              "original": "O ihr guten Götter täuscht mich nicht! oder ich unterliege eurer Prüfung. –",
              "literal": "Oh, good gods, don't mislead me! Otherwise I will fail your test.",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "guten Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "good gods"
                },
                {
                  "word": "täuscht",
                  "lemma": "täuschen",
                  "pos": "verb",
                  "meaning": "mislead (imperative pl.)"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "unterliege",
                  "lemma": "unterliegen",
                  "pos": "verb",
                  "meaning": "fail"
                },
                {
                  "word": "eurer",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Prüfung",
                  "lemma": "Prüfung",
                  "pos": "noun",
                  "meaning": "test"
                }
              ],
              "grammarNote": "Verb 'unterliegen' governs the dative 'eurer Prüfung'."
            },
            {
              "id": "a1_s5_c1_l3",
              "original": "Schützet meinen Arm, stählt meinen Muth, und Taminos Herz wird ewigen Dank euch entgegen schlagen.",
              "literal": "Protect my arm, steel my courage, and Tamino's heart will beat with eternal gratitude toward you.",
              "tokens": [
                {
                  "word": "Schützet",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect (imperative pl.)"
                },
                {
                  "word": "meinen",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Arm",
                  "lemma": "Arm",
                  "pos": "noun",
                  "meaning": "arm"
                },
                {
                  "word": "stählt",
                  "lemma": "stählen",
                  "pos": "verb",
                  "meaning": "steels"
                },
                {
                  "word": "Muth",
                  "lemma": "Mut",
                  "pos": "noun",
                  "meaning": "courage",
                  "notes": "Historical spelling 'Muth'."
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Taminos",
                  "lemma": "Tamino",
                  "pos": "noun",
                  "meaning": "Tamino's"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "ewigen",
                  "lemma": "ewig",
                  "pos": "adjective",
                  "meaning": "eternal"
                },
                {
                  "word": "Dank",
                  "lemma": "Dank",
                  "pos": "noun",
                  "meaning": "gratitude"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "entgegen schlagen",
                  "lemma": "entgegenschlagen",
                  "pos": "idiom",
                  "meaning": "beat toward (with gratitude)"
                }
              ],
              "grammarNote": "'Dank entgegen schlagen' is an idiom meaning to beat with gratitude toward someone."
            }
          ]
        },
        {
          "id": "a1_s5_c2",
          "speaker": "Tamino",
          "pieceTitle": "Dialog",
          "stageDirection": "Er will gehen, Papageno tritt ihm in den Weg",
          "stageDirectionTranslation": "He is about to leave; Papageno steps in his way",
          "lines": []
        },
        {
          "id": "a1_s5_c3",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "deutet traurig auf sein Schloß am Mund",
          "stageDirectionTranslation": "points sadly to the padlock on his mouth",
          "lines": [
            {
              "id": "a1_s5_c3_l1",
              "original": "Hm! hm! hm! hm!",
              "literal": "Hm! hm! hm! hm!",
              "tokens": [
                {
                  "word": "Hm",
                  "lemma": "hm",
                  "pos": "interjection",
                  "meaning": "hmm"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c4",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c4_l1",
              "original": "Der Arme kann von Strafe sagen,",
              "literal": "The poor fellow can tell you about punishment,",
              "tokens": [
                {
                  "word": "Der Arme",
                  "lemma": "arm",
                  "pos": "noun",
                  "meaning": "the poor fellow (adjective used as a noun)"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "von Strafe sagen",
                  "lemma": "Strafe",
                  "pos": "idiom",
                  "meaning": "tell about punishment"
                }
              ]
            },
            {
              "id": "a1_s5_c4_l2",
              "original": "denn seine Sprache ist dahin!",
              "literal": "since his speech is gone!",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "since"
                },
                {
                  "word": "seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "Sprache",
                  "lemma": "Sprache",
                  "pos": "noun",
                  "meaning": "speech"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "dahin",
                  "lemma": "dahin",
                  "pos": "adverb",
                  "meaning": "gone"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c5",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c5_l1",
              "original": "Hm! hm! hm! hm!",
              "literal": "Hm! hm! hm! hm!",
              "tokens": [
                {
                  "word": "Hm",
                  "lemma": "hm",
                  "pos": "interjection",
                  "meaning": "hmm"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c6",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c6_l1",
              "original": "Ich kann nichts tun, als dich beklagen,",
              "literal": "I can do nothing except feel sorry for you,",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "nichts",
                  "lemma": "nichts",
                  "pos": "pronoun",
                  "meaning": "nothing"
                },
                {
                  "word": "tun",
                  "lemma": "tun",
                  "pos": "verb",
                  "meaning": "do"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "except"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "beklagen",
                  "lemma": "beklagen",
                  "pos": "verb",
                  "meaning": "to feel sorry for"
                }
              ]
            },
            {
              "id": "a1_s5_c6_l2",
              "original": "weil ich zu schwach zu helfen bin!",
              "literal": "because I'm too weak to help!",
              "tokens": [
                {
                  "word": "weil",
                  "lemma": "weil",
                  "pos": "conjunction",
                  "meaning": "because (subordinating conjunction)"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "schwach",
                  "lemma": "schwach",
                  "pos": "adjective",
                  "meaning": "weak"
                },
                {
                  "word": "zu helfen",
                  "lemma": "helfen",
                  "pos": "verb",
                  "meaning": "to help"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                }
              ],
              "grammarNote": "Subordinate clause word order: finite verb 'bin' placed at the end after 'zu helfen'."
            }
          ]
        },
        {
          "id": "a1_s5_c7",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c7_l1",
              "original": "Die Königin begnadigt dich,",
              "literal": "The Queen pardons you,",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Königin",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "begnadigt",
                  "lemma": "begnadigen",
                  "pos": "verb",
                  "meaning": "pardons"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            },
            {
              "id": "a1_s5_c7_l2",
              "original": "entläßt die Strafe dir durch mich. –",
              "literal": "and lifts your punishment through me.",
              "tokens": [
                {
                  "word": "entläßt",
                  "lemma": "entlassen",
                  "pos": "verb",
                  "meaning": "lifts (remits)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Strafe",
                  "lemma": "Strafe",
                  "pos": "noun",
                  "meaning": "punishment"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "durch mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "through me"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c8",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "nimmt ihm das Schloß vom Mund weg",
          "stageDirectionTranslation": "takes the padlock off his mouth",
          "lines": []
        },
        {
          "id": "a1_s5_c9",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c9_l1",
              "original": "Nun plaudert Papageno wieder!",
              "literal": "Now Papageno can chatter again!",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "plaudert",
                  "lemma": "plaudern",
                  "pos": "verb",
                  "meaning": "chatters"
                },
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                },
                {
                  "word": "wieder",
                  "lemma": "wieder",
                  "pos": "adverb",
                  "meaning": "again"
                }
              ],
              "grammarNote": "Starting with 'Nun' (Now) pulls the verb ahead of the subject."
            }
          ]
        },
        {
          "id": "a1_s5_c10",
          "speaker": "Second Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c10_l1",
              "original": "Ja, plaud're – lüge nur nicht wieder!",
              "literal": "Yes, chatter—just don't lie again!",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "plaud're",
                  "lemma": "plaudern",
                  "pos": "verb",
                  "meaning": "chat"
                },
                {
                  "word": "lüge",
                  "lemma": "lügen",
                  "pos": "verb",
                  "meaning": "lie"
                },
                {
                  "word": "nur nicht",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just not"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just (don't...)"
                },
                {
                  "word": "wieder",
                  "lemma": "wieder",
                  "pos": "adverb",
                  "meaning": "again"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c11",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c11_l1",
              "original": "Ich lüge nimmermehr, nein, nein!",
              "literal": "I'll never lie again, no, never!",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "lüge",
                  "lemma": "lügen",
                  "pos": "verb",
                  "meaning": "lie"
                },
                {
                  "word": "nimmermehr",
                  "lemma": "nimmermehr",
                  "pos": "adverb",
                  "meaning": "never again"
                },
                {
                  "word": "nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c12",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c12_l1",
              "original": "Dies Schloß soll deine Warnung sein!",
              "literal": "Let this padlock be your warning!",
              "tokens": [
                {
                  "word": "Dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Schloß",
                  "lemma": "Schloss",
                  "pos": "noun",
                  "meaning": "padlock"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "shall"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Warnung",
                  "lemma": "Warnung",
                  "pos": "noun",
                  "meaning": "Warning"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c13",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c13_l1",
              "original": "Dies Schloß soll meine Warnung sein!",
              "literal": "Let this padlock be my warning!",
              "tokens": [
                {
                  "word": "Dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Schloß",
                  "lemma": "Schloss",
                  "pos": "noun",
                  "meaning": "padlock"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "shall"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "pronoun",
                  "meaning": "my"
                },
                {
                  "word": "Warnung",
                  "lemma": "Warnung",
                  "pos": "noun",
                  "meaning": "warning"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c14",
          "speaker": "All",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c14_l1",
              "original": "Bekämen doch die Lügner alle",
              "literal": "If only all liars got",
              "tokens": [
                {
                  "word": "Bekämen",
                  "lemma": "bekommen",
                  "pos": "verb",
                  "meaning": "would receive (hypothetical wish)"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "if only (wish modal)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Lügner",
                  "lemma": "Lügner",
                  "pos": "noun",
                  "meaning": "Liar"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                }
              ],
              "grammarNote": "Starting with the verb and adding 'doch' expresses a heartfelt wish: 'If only all liars received such a padlock on their mouths!'."
            },
            {
              "id": "a1_s5_c14_l2",
              "original": "ein solches Schloß vor ihren Mund:",
              "literal": "a padlock like this over their mouths:",
              "tokens": [
                {
                  "word": "ein solches",
                  "lemma": "solcher",
                  "pos": "pronoun",
                  "meaning": "such a"
                },
                {
                  "word": "Schloß",
                  "lemma": "Schloss",
                  "pos": "noun",
                  "meaning": "padlock"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "ihren",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "their"
                },
                {
                  "word": "Mund",
                  "lemma": "Mund",
                  "pos": "noun",
                  "meaning": "mouth"
                }
              ]
            },
            {
              "id": "a1_s5_c14_l3",
              "original": "Statt Haß, Verleumdung, schwarzer Galle",
              "literal": "instead of hatred, slander, and bitter spite,",
              "tokens": [
                {
                  "word": "Statt",
                  "lemma": "statt",
                  "pos": "preposition",
                  "meaning": "Instead"
                },
                {
                  "word": "Haß",
                  "lemma": "Hass",
                  "pos": "noun",
                  "meaning": "hatred"
                },
                {
                  "word": "Verleumdung",
                  "lemma": "Verleumdung",
                  "pos": "noun",
                  "meaning": "slander"
                },
                {
                  "word": "schwarzer Galle",
                  "lemma": "Galle",
                  "pos": "noun",
                  "meaning": "bitter spite (lit. black bile)"
                }
              ]
            },
            {
              "id": "a1_s5_c14_l4",
              "original": "bestünde Lieb' und Bruderbund!",
              "literal": "love and fellowship would prevail!",
              "tokens": [
                {
                  "word": "bestünde",
                  "lemma": "bestehen",
                  "pos": "verb",
                  "meaning": "would prevail"
                },
                {
                  "word": "Lieb'",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Bruderbund",
                  "lemma": "Bruderbund",
                  "pos": "noun",
                  "meaning": "fellowship"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c15",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c15_l1",
              "original": "O Prinz, nimm dies Geschenk von mir,",
              "literal": "Oh Prince, take this gift from me,",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "Prince"
                },
                {
                  "word": "nimm",
                  "lemma": "nehmen",
                  "pos": "verb",
                  "meaning": "take"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Geschenk",
                  "lemma": "Geschenk",
                  "pos": "noun",
                  "meaning": "Gift"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                }
              ]
            },
            {
              "id": "a1_s5_c15_l2",
              "original": "dies sendet uns're Fürstin dir.",
              "literal": "our princess sends this to you.",
              "tokens": [
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "sendet",
                  "lemma": "senden",
                  "pos": "verb",
                  "meaning": "sends"
                },
                {
                  "word": "uns're",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Fürstin",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ],
              "grammarNote": "Putting 'dies' (this) first highlights the magical gift: 'This our princess sends you'."
            }
          ]
        },
        {
          "id": "a1_s5_c16",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "gibt ihm eine goldene Flöte",
          "stageDirectionTranslation": "gives him a golden flute",
          "lines": [
            {
              "id": "a1_s5_c16_l1",
              "original": "Die Zauberflöte wird dich schützen,",
              "literal": "The magic flute will protect you,",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Zauberflöte",
                  "lemma": "Zauberflöte",
                  "pos": "noun",
                  "meaning": "magic flute (Zauber + Flöte)"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schützen",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "to protect"
                }
              ]
            },
            {
              "id": "a1_s5_c16_l2",
              "original": "im größten Unglück unterstützen.",
              "literal": "and support you in the greatest misfortune.",
              "tokens": [
                {
                  "word": "im größten Unglück",
                  "lemma": "Unglück",
                  "pos": "noun",
                  "meaning": "in the greatest misfortune"
                },
                {
                  "word": "unterstützen",
                  "lemma": "unterstützen",
                  "pos": "verb",
                  "meaning": "to support"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c17",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c17_l1",
              "original": "Hiermit kannst du allmächtig handeln,",
              "literal": "With this you can act with supreme power,",
              "tokens": [
                {
                  "word": "Hiermit",
                  "lemma": "hiermit",
                  "pos": "adverb",
                  "meaning": "with this"
                },
                {
                  "word": "kannst",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "allmächtig",
                  "lemma": "allmächtig",
                  "pos": "adjective",
                  "meaning": "all-powerfully"
                },
                {
                  "word": "handeln",
                  "lemma": "handeln",
                  "pos": "verb",
                  "meaning": "to act"
                }
              ]
            },
            {
              "id": "a1_s5_c17_l2",
              "original": "der Menschen Leidenschaft verwandeln,",
              "literal": "transforming human passions:",
              "tokens": [
                {
                  "word": "der Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "of people"
                },
                {
                  "word": "Leidenschaft",
                  "lemma": "Leidenschaft",
                  "pos": "noun",
                  "meaning": "passion"
                },
                {
                  "word": "verwandeln",
                  "lemma": "verwandeln",
                  "pos": "verb",
                  "meaning": "to transform"
                }
              ]
            },
            {
              "id": "a1_s5_c17_l3",
              "original": "der Traurige wird freudig sein,",
              "literal": "the sad will turn joyful,",
              "tokens": [
                {
                  "word": "der Traurige",
                  "lemma": "traurig",
                  "pos": "noun",
                  "meaning": "the sad one"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "freudig",
                  "lemma": "freudig",
                  "pos": "adjective",
                  "meaning": "joyful"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            },
            {
              "id": "a1_s5_c17_l4",
              "original": "den Hagestolz nimmt Liebe ein.",
              "literal": "and the confirmed bachelor will be won over by love.",
              "tokens": [
                {
                  "word": "den Hagestolz",
                  "lemma": "Hagestolz",
                  "pos": "noun",
                  "meaning": "the confirmed bachelor"
                },
                {
                  "word": "nimmt",
                  "lemma": "einnehmen",
                  "pos": "verb",
                  "meaning": "wins over (with 'ein')"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "Love"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                }
              ],
              "grammarNote": "OSV word order: direct object 'den Hagestolz' is fronted, subject 'Liebe' follows the verb."
            }
          ]
        },
        {
          "id": "a1_s5_c18",
          "speaker": "All",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c18_l1",
              "original": "O! so eine Flöte ist mehr",
              "literal": "Oh! A flute like this is worth more",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "so eine",
                  "lemma": "solch",
                  "pos": "pronoun",
                  "meaning": "such a"
                },
                {
                  "word": "Flöte",
                  "lemma": "Flöte",
                  "pos": "noun",
                  "meaning": "flute"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                }
              ]
            },
            {
              "id": "a1_s5_c18_l2",
              "original": "als Gold und Kronen wert,",
              "literal": "than gold and crowns,",
              "tokens": [
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "Gold",
                  "lemma": "Gold",
                  "pos": "noun",
                  "meaning": "gold"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Kronen",
                  "lemma": "Krone",
                  "pos": "noun",
                  "meaning": "crowns"
                },
                {
                  "word": "wert",
                  "lemma": "wert",
                  "pos": "adjective",
                  "meaning": "worth"
                }
              ]
            },
            {
              "id": "a1_s5_c18_l3",
              "original": "denn durch sie wird Menschenglück",
              "literal": "for through it human happiness",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "for"
                },
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Menschenglück",
                  "lemma": "Menschenglück",
                  "pos": "noun",
                  "meaning": "human happiness"
                }
              ]
            },
            {
              "id": "a1_s5_c18_l4",
              "original": "und Zufriedenheit vermehrt.",
              "literal": "and contentment are multiplied.",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Zufriedenheit",
                  "lemma": "Zufriedenheit",
                  "pos": "noun",
                  "meaning": "contentment"
                },
                {
                  "word": "vermehrt",
                  "lemma": "vermehren",
                  "pos": "verb",
                  "meaning": "increased"
                }
              ],
              "grammarNote": "Passive voice: 'wird ... vermehrt' = is increased."
            }
          ]
        },
        {
          "id": "a1_s5_c19",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c19_l1",
              "original": "Nun ihr schönen Frauenzimmer,",
              "literal": "Well now, lovely ladies,",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schönen",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "lovely"
                },
                {
                  "word": "Frauenzimmer",
                  "lemma": "Frauenzimmer",
                  "pos": "noun",
                  "meaning": "ladies (historical polite)"
                }
              ]
            },
            {
              "id": "a1_s5_c19_l2",
              "original": "darf ich? So empfehl' ich mich.",
              "literal": "may I? Then I'll be on my way.",
              "tokens": [
                {
                  "word": "darf",
                  "lemma": "dürfen",
                  "pos": "verb",
                  "meaning": "may"
                },
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "empfehl' ich mich",
                  "lemma": "sich empfehlen",
                  "pos": "idiom",
                  "meaning": "I take my leave"
                }
              ],
              "grammarNote": "'Sich empfehlen' is a polite classical German idiom meaning 'to take one's leave' or 'to bid farewell' (literally: 'to commend oneself')."
            }
          ]
        },
        {
          "id": "a1_s5_c20",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c20_l1",
              "original": "Dich empfehlen kannst du immer,",
              "literal": "You can say your goodbyes whenever you like,",
              "tokens": [
                {
                  "word": "Dich empfehlen",
                  "lemma": "sich empfehlen",
                  "pos": "verb",
                  "meaning": "take your leave"
                },
                {
                  "word": "kannst",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "immer",
                  "lemma": "immer",
                  "pos": "adverb",
                  "meaning": "always"
                }
              ],
              "grammarNote": "Putting the action first emphasizes what Tamino can do, followed immediately by the helping verb: 'With this you can act almighty'."
            },
            {
              "id": "a1_s5_c20_l2",
              "original": "doch bestimmt die Fürstin dich,",
              "literal": "but the princess has assigned you",
              "tokens": [
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "bestimmt",
                  "lemma": "bestimmen",
                  "pos": "verb",
                  "meaning": "assigned"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Fürstin",
                  "lemma": "Fürstin",
                  "pos": "noun",
                  "meaning": "princess"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            },
            {
              "id": "a1_s5_c20_l3",
              "original": "mit dem Prinzen ohn' Verweilen",
              "literal": "to hurry with the prince without delay",
              "tokens": [
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Prinzen",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "ohn' Verweilen",
                  "lemma": "Verweilen",
                  "pos": "idiom",
                  "meaning": "without delay"
                }
              ]
            },
            {
              "id": "a1_s5_c20_l4",
              "original": "nach Sarastros Burg zu eilen.",
              "literal": "to Sarastro's castle.",
              "tokens": [
                {
                  "word": "nach",
                  "lemma": "nach",
                  "pos": "preposition",
                  "meaning": "after"
                },
                {
                  "word": "Sarastros",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro's"
                },
                {
                  "word": "Burg",
                  "lemma": "Burg",
                  "pos": "noun",
                  "meaning": "castle"
                },
                {
                  "word": "zu eilen",
                  "lemma": "eilen",
                  "pos": "verb",
                  "meaning": "to hurry"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c21",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c21_l1",
              "original": "Nein dafür bedank' ich mich.",
              "literal": "No thank you, I'll pass on that.",
              "tokens": [
                {
                  "word": "Nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                },
                {
                  "word": "dafür bedank' ich mich",
                  "lemma": "sich bedanken",
                  "pos": "idiom",
                  "meaning": "I politely decline (ironic: no thank you!)"
                }
              ]
            },
            {
              "id": "a1_s5_c21_l2",
              "original": "Von euch selbster hörte ich,",
              "literal": "I heard from you yourselves",
              "tokens": [
                {
                  "word": "Von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "selbster",
                  "lemma": "selbst",
                  "pos": "pronoun",
                  "meaning": "yourselves (archaic emphatic suffix '-er')"
                },
                {
                  "word": "hörte",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "heard"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                }
              ]
            },
            {
              "id": "a1_s5_c21_l3",
              "original": "daß er wie ein Tigertier.",
              "literal": "that he's like a fierce tiger.",
              "tokens": [
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Tigertier",
                  "lemma": "Tigertier",
                  "pos": "noun",
                  "meaning": "tiger-beast (ferocious beast)"
                }
              ],
              "grammarNote": "The verb 'ist' (is) is omitted for poetic punch: 'O so eine Flöte [ist] mehr als Gold und Kronen wert' = 'Such a flute is worth more than gold and crowns'."
            },
            {
              "id": "a1_s5_c21_l4",
              "original": "Sicher ließ' ohn' alle Gnaden",
              "literal": "Without any mercy at all,",
              "tokens": [
                {
                  "word": "Sicher",
                  "lemma": "sicher",
                  "pos": "adverb",
                  "meaning": "surely"
                },
                {
                  "word": "ließ'",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let'"
                },
                {
                  "word": "ohn' alle Gnaden",
                  "lemma": "Gnade",
                  "pos": "idiom",
                  "meaning": "without any mercy"
                }
              ]
            },
            {
              "id": "a1_s5_c21_l5",
              "original": "mich Sarastro rupfen, braten,",
              "literal": "Sarastro would surely have me plucked, roasted,",
              "tokens": [
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "rupfen",
                  "lemma": "rupfen",
                  "pos": "verb",
                  "meaning": "to pluck (feathers)"
                },
                {
                  "word": "braten",
                  "lemma": "braten",
                  "pos": "verb",
                  "meaning": "to roast"
                }
              ],
              "grammarNote": "Causative 'lassen' + active infinitives with passive sense ('have me plucked and roasted')."
            },
            {
              "id": "a1_s5_c21_l6",
              "original": "setzte mich den Hunden für.",
              "literal": "and thrown to the dogs.",
              "tokens": [
                {
                  "word": "setzte",
                  "lemma": "fürsetzen",
                  "pos": "verb",
                  "meaning": "threw (with 'für')"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "den Hunden",
                  "lemma": "Hund",
                  "pos": "noun",
                  "meaning": "the dogs"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c22",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c22_l1",
              "original": "Dich schützt der Prinz, trau ihm allein,",
              "literal": "The prince will protect you, trust him alone;",
              "tokens": [
                {
                  "word": "Dich schützt der Prinz",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "the prince protects you (OSV)"
                },
                {
                  "word": "trau ihm",
                  "lemma": "trauen",
                  "pos": "verb",
                  "meaning": "trust him"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ],
              "grammarNote": "'Trauen' governs the dative object ('ihm')."
            },
            {
              "id": "a1_s5_c22_l2",
              "original": "dafür sollst du sein Diener sein.",
              "literal": "in return you shall be his servant.",
              "tokens": [
                {
                  "word": "dafür",
                  "lemma": "dafür",
                  "pos": "adverb",
                  "meaning": "in return"
                },
                {
                  "word": "sollst",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "shall"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "Diener",
                  "lemma": "Diener",
                  "pos": "noun",
                  "meaning": "servant"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c23",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "für sich",
          "stageDirectionTranslation": "aside",
          "lines": [
            {
              "id": "a1_s5_c23_l1",
              "original": "Daß doch der Prinz beim Teufel wäre.",
              "literal": "I wish the prince could go to the devil.",
              "tokens": [
                {
                  "word": "Daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "if only (wish modal)"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "beim Teufel",
                  "lemma": "Teufel",
                  "pos": "idiom",
                  "meaning": "to the devil"
                },
                {
                  "word": "wäre",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                }
              ],
              "grammarNote": "Papageno expresses an exasperated wish: 'If only the prince were with the devil!'"
            },
            {
              "id": "a1_s5_c23_l2",
              "original": "Mein Leben ist mir lieb.",
              "literal": "My life is dear to me.",
              "tokens": [
                {
                  "word": "Mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Leben",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "life"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "lieb",
                  "lemma": "lieb",
                  "pos": "adjective",
                  "meaning": "dear"
                }
              ],
              "grammarNote": "Dative construction: 'jemandem lieb sein' = to be precious to someone."
            },
            {
              "id": "a1_s5_c23_l3",
              "original": "Am Ende schleicht, bei meiner Ehre,",
              "literal": "On my honor, in the end",
              "tokens": [
                {
                  "word": "Am Ende",
                  "lemma": "Ende",
                  "pos": "idiom",
                  "meaning": "in the end"
                },
                {
                  "word": "schleicht",
                  "lemma": "schleichen",
                  "pos": "verb",
                  "meaning": "sneaks"
                },
                {
                  "word": "bei",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "meiner",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Ehre",
                  "lemma": "Ehre",
                  "pos": "noun",
                  "meaning": "honor"
                }
              ]
            },
            {
              "id": "a1_s5_c23_l4",
              "original": "er von mir wie ein Dieb. –",
              "literal": "he'll sneak off and leave me like a thief.",
              "tokens": [
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Dieb",
                  "lemma": "Dieb",
                  "pos": "noun",
                  "meaning": "thief"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c24",
          "speaker": "First Lady",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "gibt ihm ein stahlnes Gelächter",
          "stageDirectionTranslation": "gives him a set of steel chimes",
          "lines": [
            {
              "id": "a1_s5_c24_l1",
              "original": "Hier, nimm dies Kleinod, es ist dein.",
              "literal": "Here, take this treasure, it's yours.",
              "tokens": [
                {
                  "word": "Hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "nimm",
                  "lemma": "nehmen",
                  "pos": "verb",
                  "meaning": "take"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "Kleinod",
                  "lemma": "Kleinod",
                  "pos": "noun",
                  "meaning": "Gem"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c25",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c25_l1",
              "original": "Ei! ei! was mag darinnen sein? –",
              "literal": "Well, well! What could be inside it?",
              "tokens": [
                {
                  "word": "Ei",
                  "lemma": "ei",
                  "pos": "interjection",
                  "meaning": "well"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "mag",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "could"
                },
                {
                  "word": "darinnen",
                  "lemma": "darin",
                  "pos": "adverb",
                  "meaning": "inside"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c26",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c26_l1",
              "original": "Darinnen hörst du Glöckchen tönen!",
              "literal": "Inside it you'll hear little bells ringing!",
              "tokens": [
                {
                  "word": "Darinnen",
                  "lemma": "darinnen",
                  "pos": "adverb",
                  "meaning": "inside"
                },
                {
                  "word": "hörst",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "hear"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Glöckchen",
                  "lemma": "Glocke",
                  "pos": "noun",
                  "meaning": "little bells"
                },
                {
                  "word": "tönen",
                  "lemma": "tönen",
                  "pos": "verb",
                  "meaning": "ringing"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c27",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c27_l1",
              "original": "Werd' ich sie auch wohl spielen können?",
              "literal": "Will I actually be able to play them?",
              "tokens": [
                {
                  "word": "Werd'",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "them"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "actually (modal)"
                },
                {
                  "word": "spielen können",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can play"
                }
              ],
              "grammarNote": "Future interrogative with modal verb: 'Werde ich ... spielen können?'"
            }
          ]
        },
        {
          "id": "a1_s5_c28",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c28_l1",
              "original": "O ganz gewiß! ja ja gewiß!",
              "literal": "Oh, most certainly! Yes, yes, of course!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "most"
                },
                {
                  "word": "gewiß",
                  "lemma": "gewiss",
                  "pos": "adverb",
                  "meaning": "certainly"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "yes"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c29",
          "speaker": "All",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c29_l1",
              "original": "Silberglöckchen, Zauberflöten",
              "literal": "Silver bells and magic flutes",
              "tokens": [
                {
                  "word": "Silberglöckchen",
                  "lemma": "Silberglöckchen",
                  "pos": "noun",
                  "meaning": "silver bells"
                },
                {
                  "word": "Zauberflöten",
                  "lemma": "Zauberflöte",
                  "pos": "noun",
                  "meaning": "magic flutes"
                }
              ]
            },
            {
              "id": "a1_s5_c29_l2",
              "original": "sind zu eurem/unserm Schutz vonnöten!",
              "literal": "are essential for your and our protection!",
              "tokens": [
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "eurem",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "unserm",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Schutz",
                  "lemma": "Schutz",
                  "pos": "noun",
                  "meaning": "protection"
                },
                {
                  "word": "vonnöten",
                  "lemma": "vonnöten",
                  "pos": "adverb",
                  "meaning": "necessary"
                }
              ],
              "grammarNote": "Predicate idiom: 'vonnöten sein' = to be necessary."
            },
            {
              "id": "a1_s5_c29_l3",
              "original": "Lebet wohl! wir wollen gehn!",
              "literal": "Goodbye! We must go!",
              "tokens": [
                {
                  "word": "Lebet wohl",
                  "lemma": "leben",
                  "pos": "idiom",
                  "meaning": "Farewell"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebet wohl')"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "wollen",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want to"
                },
                {
                  "word": "gehn",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                }
              ]
            },
            {
              "id": "a1_s5_c29_l4",
              "original": "Lebet wohl – auf Wiedersehn!",
              "literal": "Goodbye—until we meet again!",
              "tokens": [
                {
                  "word": "Lebet",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live (farewell)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebet wohl')"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "until"
                },
                {
                  "word": "Wiedersehn",
                  "lemma": "Wiedersehen",
                  "pos": "noun",
                  "meaning": "we meet again (reunion)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c30",
          "speaker": "All",
          "pieceTitle": "Nr. 5: Quintett",
          "stageDirection": "Alle wollen gehen.",
          "stageDirectionTranslation": "All get ready to leave.",
          "lines": []
        },
        {
          "id": "a1_s5_c31",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c31_l1",
              "original": "Doch schöne Damen saget an ...",
              "literal": "But lovely ladies, tell us...",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "schöne",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "lovely"
                },
                {
                  "word": "Damen",
                  "lemma": "Dame",
                  "pos": "noun",
                  "meaning": "ladies"
                },
                {
                  "word": "saget an",
                  "lemma": "ansagen",
                  "pos": "verb",
                  "meaning": "tell us"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c32",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c32_l1",
              "original": "... wo man die Burg wohl finden kann? –",
              "literal": "...where can we actually find the castle?",
              "tokens": [
                {
                  "word": "wo man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "where one (impersonal pronoun)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Burg",
                  "lemma": "Burg",
                  "pos": "noun",
                  "meaning": "castle"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "actually (modal)"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                }
              ],
              "grammarNote": "Indirect question word order: verb 'kann' at the end."
            }
          ]
        },
        {
          "id": "a1_s5_c33",
          "speaker": "Tamino & Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c33_l1",
              "original": "... wo man die Burg wohl finden kann?",
              "literal": "...where can we actually find the castle?",
              "tokens": [
                {
                  "word": "wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "die",
                  "lemma": "die",
                  "pos": "pronoun",
                  "meaning": "the"
                },
                {
                  "word": "Burg",
                  "lemma": "Burg",
                  "pos": "noun",
                  "meaning": "castle"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "actually (modal)"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "to find"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c34",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c34_l1",
              "original": "Drei Knäbchen, jung, schön, hold und weise",
              "literal": "Three boys, young, handsome, sweet, and wise,",
              "tokens": [
                {
                  "word": "Drei",
                  "lemma": "drei",
                  "pos": "adjective",
                  "meaning": "three"
                },
                {
                  "word": "Knäbchen",
                  "lemma": "Knäbchen",
                  "pos": "noun",
                  "meaning": "little boys (diminutive)"
                },
                {
                  "word": "jung",
                  "lemma": "jung",
                  "pos": "adjective",
                  "meaning": "young"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "hold",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "weise",
                  "lemma": "Weise",
                  "pos": "adjective",
                  "meaning": "wise"
                }
              ]
            },
            {
              "id": "a1_s5_c34_l2",
              "original": "umschweben euch auf eurer Reise.",
              "literal": "will hover over you on your journey.",
              "tokens": [
                {
                  "word": "umschweben",
                  "lemma": "umschweben",
                  "pos": "verb",
                  "meaning": "hover over"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "on"
                },
                {
                  "word": "eurer",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Reise",
                  "lemma": "Reise",
                  "pos": "noun",
                  "meaning": "journey"
                }
              ]
            },
            {
              "id": "a1_s5_c34_l3",
              "original": "Sie werden eure Führer sein,",
              "literal": "They will be your guides;",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "werden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "eure",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Führer",
                  "lemma": "Führer",
                  "pos": "noun",
                  "meaning": "guides"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            },
            {
              "id": "a1_s5_c34_l4",
              "original": "folgt ihrem Rate ganz allein.",
              "literal": "follow their advice alone.",
              "tokens": [
                {
                  "word": "folgt",
                  "lemma": "folgen",
                  "pos": "verb",
                  "meaning": "follow"
                },
                {
                  "word": "ihrem Rate",
                  "lemma": "Rat",
                  "pos": "noun",
                  "meaning": "their advice"
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "solely"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ],
              "grammarNote": "'Folgen' governs the dative object ('ihrem Rate')."
            }
          ]
        },
        {
          "id": "a1_s5_c35",
          "speaker": "Tamino & Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c35_l1",
              "original": "Drei Knäbchen, jung, schön, hold und weise",
              "literal": "Three boys, young, handsome, sweet, and wise,",
              "tokens": [
                {
                  "word": "Drei",
                  "lemma": "drei",
                  "pos": "adjective",
                  "meaning": "three"
                },
                {
                  "word": "Knäbchen",
                  "lemma": "Knäbchen",
                  "pos": "noun",
                  "meaning": "little boys (diminutive)"
                },
                {
                  "word": "jung",
                  "lemma": "jung",
                  "pos": "adjective",
                  "meaning": "young"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "handsome"
                },
                {
                  "word": "hold",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "weise",
                  "lemma": "Weise",
                  "pos": "adjective",
                  "meaning": "wise"
                }
              ]
            },
            {
              "id": "a1_s5_c35_l2",
              "original": "umschweben uns auf uns'rer Reise? –",
              "literal": "will hover over us on our journey?",
              "tokens": [
                {
                  "word": "umschweben",
                  "lemma": "umschweben",
                  "pos": "verb",
                  "meaning": "hover over"
                },
                {
                  "word": "uns",
                  "lemma": "uns",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "on"
                },
                {
                  "word": "uns'rer",
                  "lemma": "unser",
                  "pos": "pronoun",
                  "meaning": "our"
                },
                {
                  "word": "Reise",
                  "lemma": "Reise",
                  "pos": "noun",
                  "meaning": "journey"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c36",
          "speaker": "Three Ladies",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c36_l1",
              "original": "Sie werden eure Führer sein,",
              "literal": "They will be your guides;",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "werden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "eure",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Führer",
                  "lemma": "Führer",
                  "pos": "noun",
                  "meaning": "guides"
                },
                {
                  "word": "sein",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ]
            },
            {
              "id": "a1_s5_c36_l2",
              "original": "folgt ihrem Rate ganz allein.",
              "literal": "follow their advice alone.",
              "tokens": [
                {
                  "word": "folgt",
                  "lemma": "folgen",
                  "pos": "verb",
                  "meaning": "follow"
                },
                {
                  "word": "ihrem Rate",
                  "lemma": "Rat",
                  "pos": "noun",
                  "meaning": "their advice"
                },
                {
                  "word": "ganz",
                  "lemma": "ganz",
                  "pos": "adverb",
                  "meaning": "solely"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ],
              "grammarNote": "'Folgen' governs the dative object ('ihrem Rate')."
            }
          ]
        },
        {
          "id": "a1_s5_c37",
          "speaker": "Tamino & Papageno",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c37_l1",
              "original": "So lebet wohl! wir wollen gehn;",
              "literal": "Then goodbye! We'll be on our way;",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "lebet",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live (farewell)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebet wohl')"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "wollen",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "gehn",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                }
              ]
            },
            {
              "id": "a1_s5_c37_l2",
              "original": "lebt wohl, lebt wohl, auf Wiedersehn!",
              "literal": "goodbye, goodbye, until we meet again!",
              "tokens": [
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live (farewell)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebt wohl')"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "until"
                },
                {
                  "word": "Wiedersehn",
                  "lemma": "Wiedersehen",
                  "pos": "noun",
                  "meaning": "we meet again (reunion)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s5_c38",
          "speaker": "All",
          "pieceTitle": "Nr. 5: Quintett",
          "lines": [
            {
              "id": "a1_s5_c38_l1",
              "original": "So lebet wohl! wir wollen gehn!",
              "literal": "Then goodbye! We'll be on our way!",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "lebet",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live (farewell)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebet wohl')"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "wollen",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "gehn",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                }
              ]
            },
            {
              "id": "a1_s5_c38_l2",
              "original": "lebt wohl, lebt wohl, auf Wiedersehn!",
              "literal": "Goodbye, goodbye, until we meet again!",
              "tokens": [
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live (farewell)"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "well (in 'lebt wohl')"
                },
                {
                  "word": "auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "until"
                },
                {
                  "word": "Wiedersehn",
                  "lemma": "Wiedersehen",
                  "pos": "noun",
                  "meaning": "we meet again (reunion)"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 6,
      "title": "Du feines Täubchen, nur herein (Terzett)",
      "titleTranslation": "You delicate little-dove, just inside (Trio)",
      "originalDescription": "Ein prächtiges Zimmer im Palast Sarastros. Monostatos und Sklaven führen Pamina herein.",
      "description": "A magnificent room in Sarastro's palace. Monostatos and slaves lead Pamina inside.",
      "cues": [
        {
          "id": "a1_s6_c1",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c1_l1",
              "original": "Ha, ha, ha!",
              "literal": "Ha, ha, ha!",
              "tokens": [
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "ha (laughter)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c2",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c2_l1",
              "original": "Pst, Pst!",
              "literal": "Psst, psst!",
              "tokens": [
                {
                  "word": "Pst",
                  "lemma": "pst",
                  "pos": "interjection",
                  "meaning": "psst"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c3",
          "speaker": "Second Slave",
          "lines": [
            {
              "id": "a1_s6_c3_l1",
              "original": "Was soll denn das Lachen? –",
              "literal": "What's all the laughing about?",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "is supposed to (mean)"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in questions)"
                },
                {
                  "word": "das Lachen",
                  "lemma": "Lachen",
                  "pos": "noun",
                  "meaning": "the laughing"
                }
              ],
              "grammarNote": "Substantivized neuter infinitive 'das Lachen'. 'Sollen' is used elliptically without an overt infinitive ('bedeuten')."
            }
          ]
        },
        {
          "id": "a1_s6_c4",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c4_l1",
              "original": "Unser Peiniger, der alles belauschende Mohr, wird morgen sicherlich gehangen oder gespießt.",
              "literal": "Our tormentor, the eavesdropping Moor, will surely be hanged or impaled tomorrow.",
              "tokens": [
                {
                  "word": "Unser",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Peiniger",
                  "lemma": "Peiniger",
                  "pos": "noun",
                  "meaning": "tormentor"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "alles belauschende",
                  "lemma": "belauschen",
                  "pos": "verb",
                  "meaning": "eavesdropping",
                  "notes": "Past participle describing the completed action."
                },
                {
                  "word": "Mohr",
                  "lemma": "Mohr",
                  "pos": "noun",
                  "meaning": "Moor (Monostatos)",
                  "notes": "Historical 18th-century term referring to Monostatos, Sarastro's overseer."
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will be"
                },
                {
                  "word": "morgen",
                  "lemma": "morgen",
                  "pos": "adverb",
                  "meaning": "tomorrow"
                },
                {
                  "word": "sicherlich",
                  "lemma": "sicherlich",
                  "pos": "adverb",
                  "meaning": "surely"
                },
                {
                  "word": "gehangen",
                  "lemma": "hängen",
                  "pos": "verb",
                  "meaning": "hung"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "gespießt",
                  "lemma": "spießen",
                  "pos": "verb",
                  "meaning": "impaled"
                }
              ],
              "grammarNote": "Future passive construction with omitted auxiliary: 'wird morgen sicherlich gehangen oder gespießt [werden]'. 'Peiniger' and 'der alles belauschende Mohr' refer to Monostatos."
            },
            {
              "id": "a1_s6_c4_l2",
              "original": "Pamina! – Ha, ha, ha!",
              "literal": "Pamina! Ha, ha, ha!",
              "tokens": [
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "ha (laughter)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c5",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c5_l1",
              "original": "Nun?",
              "literal": "Well?",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "interjection",
                  "meaning": "well?"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c6",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c6_l1",
              "original": "Das reitzende Mädchen! – Ha, ha, ha!",
              "literal": "The charming girl! Ha, ha, ha!",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "reitzende",
                  "lemma": "reizend",
                  "pos": "adjective",
                  "meaning": "charming",
                  "notes": "Archaic Austrian spelling with 'tz' for modern 'reizende'."
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girl"
                },
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "ha"
                }
              ],
              "grammarNote": "Authentic Schikaneder spelling 'reitzende' (modern: 'reizende'). The antecedent is Pamina."
            }
          ]
        },
        {
          "id": "a1_s6_c7",
          "speaker": "Second Slave",
          "lines": [
            {
              "id": "a1_s6_c7_l1",
              "original": "Nun?",
              "literal": "Well?",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "interjection",
                  "meaning": "well?"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c8",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c8_l1",
              "original": "Ist entsprungen.",
              "literal": "Has escaped.",
              "tokens": [
                {
                  "word": "Ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "entsprungen",
                  "lemma": "entspringen",
                  "pos": "verb",
                  "meaning": "escaped"
                }
              ],
              "grammarNote": "Elliptical clause omitting subject pronoun '[Sie] ist entsprungen'. 'Entspringen' takes 'sein' in the perfect tense."
            }
          ]
        },
        {
          "id": "a1_s6_c9",
          "speaker": "First & Second Slave",
          "lines": [
            {
              "id": "a1_s6_c9_l1",
              "original": "Entsprungen? – –",
              "literal": "Escaped?",
              "tokens": [
                {
                  "word": "Entsprungen",
                  "lemma": "entspringen",
                  "pos": "verb",
                  "meaning": "escaped"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c10",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c10_l1",
              "original": "Und sie entkam?",
              "literal": "And she got away?",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [Pamina]"
                },
                {
                  "word": "entkam",
                  "lemma": "entkommen",
                  "pos": "verb",
                  "meaning": "got away"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c11",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c11_l1",
              "original": "Unfehlbar! – Wenigstens ist's mein wahrer Wunsch.",
              "literal": "Without a doubt! At least that's my sincere wish.",
              "tokens": [
                {
                  "word": "Unfehlbar",
                  "lemma": "unfehlbar",
                  "pos": "adverb",
                  "meaning": "without a doubt"
                },
                {
                  "word": "Wenigstens",
                  "lemma": "wenigstens",
                  "pos": "adverb",
                  "meaning": "at least"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "wahrer",
                  "lemma": "wahr",
                  "pos": "adjective",
                  "meaning": "sincere"
                },
                {
                  "word": "Wunsch",
                  "lemma": "Wunsch",
                  "pos": "noun",
                  "meaning": "wish"
                }
              ],
              "grammarNote": "Starting with 'Wenigstens' (At least) pulls the verb ahead of the subject."
            }
          ]
        },
        {
          "id": "a1_s6_c12",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c12_l1",
              "original": "O Dank euch ihr guten Götter! ihr habt meine Bitte erhört.",
              "literal": "Oh, thank you, good gods! You've answered my prayer.",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Dank euch",
                  "lemma": "danken",
                  "pos": "idiom",
                  "meaning": "thanks to you"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "guten",
                  "lemma": "gut",
                  "pos": "adjective",
                  "meaning": "good"
                },
                {
                  "word": "Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "Gods"
                },
                {
                  "word": "habt",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Bitte",
                  "lemma": "Bitte",
                  "pos": "noun",
                  "meaning": "prayer"
                },
                {
                  "word": "erhört",
                  "lemma": "erhören",
                  "pos": "verb",
                  "meaning": "heard"
                }
              ],
              "grammarNote": "Prefixed verb 'erhören' specifically denotes hearing and answering a prayer favourably."
            }
          ]
        },
        {
          "id": "a1_s6_c13",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c13_l1",
              "original": "Sagt' ich euch nicht immer, es wird doch ein Tag für uns scheinen,",
              "literal": "Didn't I always tell you a day would dawn for us",
              "tokens": [
                {
                  "word": "Sagt'",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "immer",
                  "lemma": "immer",
                  "pos": "adverb",
                  "meaning": "always"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Tag",
                  "lemma": "Tag",
                  "pos": "noun",
                  "meaning": "day"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "scheinen",
                  "lemma": "scheinen",
                  "pos": "verb",
                  "meaning": "dawn"
                }
              ],
              "grammarNote": "The Ladies ask: 'Can human wisdom tell us that?' Dropping the final 'e' in 'Sagte' keeps the musical meter."
            },
            {
              "id": "a1_s6_c13_l2",
              "original": "wo wir gerochen, und der schwarze Monostatos bestraft werden wird.",
              "literal": "when we'll be avenged and black Monostatos will be punished?",
              "tokens": [
                {
                  "word": "wo",
                  "lemma": "wo",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "gerochen",
                  "lemma": "rächen",
                  "pos": "verb",
                  "meaning": "avenged (archaic for gerächt)",
                  "notes": "Historical strong participle 'gerochen' from rächen (modern standard: gerächt)."
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "schwarze",
                  "lemma": "schwarz",
                  "pos": "adjective",
                  "meaning": "black"
                },
                {
                  "word": "Monostatos",
                  "lemma": "Monostatos",
                  "pos": "noun",
                  "meaning": "Monostatos"
                },
                {
                  "word": "bestraft werden wird",
                  "lemma": "bestrafen",
                  "pos": "verb",
                  "meaning": "will be punished (future passive)"
                }
              ],
              "grammarNote": "Historical strong past participle 'gerochen' (modern: 'gerächt'). The passive auxiliary 'werden' is elliptically omitted in the first coordinate clause ('wo wir gerochen [werden]')."
            }
          ]
        },
        {
          "id": "a1_s6_c14",
          "speaker": "Second Slave",
          "lines": [
            {
              "id": "a1_s6_c14_l1",
              "original": "Was spricht nun der Mohr zu der Geschichte?",
              "literal": "What does the Moor say about all this now?",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "spricht",
                  "lemma": "sprechen",
                  "pos": "verb",
                  "meaning": "says"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "der Mohr",
                  "lemma": "Mohr",
                  "pos": "noun",
                  "meaning": "the Moor [Monostatos]"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "about"
                },
                {
                  "word": "Geschichte",
                  "lemma": "Geschichte",
                  "pos": "noun",
                  "meaning": "affair"
                }
              ],
              "grammarNote": "'Zu der Geschichte' idiomatically means 'about this turn of events'. 'Der Mohr' refers to Monostatos."
            }
          ]
        },
        {
          "id": "a1_s6_c15",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c15_l1",
              "original": "Er weiß doch davon?",
              "literal": "He does know about it, right?",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he [Monostatos]"
                },
                {
                  "word": "weiß",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "knows"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "surely (modal)"
                },
                {
                  "word": "davon",
                  "lemma": "davon",
                  "pos": "adverb",
                  "meaning": "about it"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c16",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c16_l1",
              "original": "Natürlich! Sie entlief vor seinen Augen.",
              "literal": "Of course! She ran off right before his eyes.",
              "tokens": [
                {
                  "word": "Natürlich",
                  "lemma": "natürlich",
                  "pos": "adverb",
                  "meaning": "of course"
                },
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "entlief",
                  "lemma": "entlaufen",
                  "pos": "verb",
                  "meaning": "ran off"
                },
                {
                  "word": "vor seinen Augen",
                  "lemma": "Auge",
                  "pos": "idiom",
                  "meaning": "before his very eyes"
                }
              ],
              "grammarNote": "Antecedents resolved: 'Sie' = Pamina; 'seinen Augen' = Monostatos's eyes."
            },
            {
              "id": "a1_s6_c16_l2",
              "original": "Wie mir einige Brüder erzählten, die im Garten arbeiteten, und von weitem sahen und hörten, so ist der Mohr nicht mehr zu retten;",
              "literal": "From what a few brothers told me who were working in the garden and saw and heard from afar, the Moor is beyond saving,",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "einige",
                  "lemma": "einige",
                  "pos": "adjective",
                  "meaning": "a few"
                },
                {
                  "word": "Brüder",
                  "lemma": "Bruder",
                  "pos": "noun",
                  "meaning": "brothers [fellow slaves]"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "erzählten",
                  "lemma": "erzählen",
                  "pos": "verb",
                  "meaning": "told"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "im",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in the"
                },
                {
                  "word": "Garten",
                  "lemma": "Garten",
                  "pos": "noun",
                  "meaning": "garden"
                },
                {
                  "word": "arbeiteten",
                  "lemma": "arbeiten",
                  "pos": "verb",
                  "meaning": "worked"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "von weitem",
                  "lemma": "weit",
                  "pos": "adverb",
                  "meaning": "from afar"
                },
                {
                  "word": "sahen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw"
                },
                {
                  "word": "hörten",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "heard"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Mohr",
                  "lemma": "Mohr",
                  "pos": "noun",
                  "meaning": "Moor"
                },
                {
                  "word": "nicht mehr zu retten",
                  "lemma": "retten",
                  "pos": "idiom",
                  "meaning": "can no longer be saved"
                }
              ],
              "grammarNote": "Modal passive construction 'ist ... zu retten' = 'can be saved'. 'Brüder' refers to fellow enslaved servants."
            },
            {
              "id": "a1_s6_c16_l3",
              "original": "auch wenn Pamina von Sarastros Gefolge wieder eingebracht würde.",
              "literal": "even if Pamina were brought back by Sarastro's men.",
              "tokens": [
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "Sarastros",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro's"
                },
                {
                  "word": "Gefolge",
                  "lemma": "Gefolge",
                  "pos": "noun",
                  "meaning": "retinue"
                },
                {
                  "word": "wieder",
                  "lemma": "wieder",
                  "pos": "adverb",
                  "meaning": "back"
                },
                {
                  "word": "eingebracht würde",
                  "lemma": "einbringen",
                  "pos": "verb",
                  "meaning": "were brought back"
                }
              ],
              "grammarNote": "Concessive conditional clause ('auch wenn...') with passive subjunctive II 'eingebracht würde'."
            }
          ]
        },
        {
          "id": "a1_s6_c17",
          "speaker": "First & Second Slave",
          "lines": [
            {
              "id": "a1_s6_c17_l1",
              "original": "Wie so?",
              "literal": "How so?",
              "tokens": [
                {
                  "word": "Wie so",
                  "lemma": "wieso",
                  "pos": "adverb",
                  "meaning": "how so"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c18",
          "speaker": "Third Slave",
          "lines": [
            {
              "id": "a1_s6_c18_l1",
              "original": "Du kennst ja den üppigen Wanst und seine Weise; das Mädchen aber war klüger als ich dachte.",
              "literal": "You know that bloated brute and his ways; but the girl was smarter than I thought.",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "kennst",
                  "lemma": "kennen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "üppigen",
                  "lemma": "üppig",
                  "pos": "adjective",
                  "meaning": "bloated (lecherous)"
                },
                {
                  "word": "Wanst",
                  "lemma": "Wanst",
                  "pos": "noun",
                  "meaning": "paunch (brute)"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "Weise",
                  "lemma": "Weise",
                  "pos": "noun",
                  "meaning": "ways"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girl"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "klüger",
                  "lemma": "klug",
                  "pos": "adjective",
                  "meaning": "cleverer (comparative)"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dachte",
                  "lemma": "denken",
                  "pos": "verb",
                  "meaning": "thought"
                }
              ],
              "grammarNote": "'Wanst' (belly/paunch) is a derogatory epithet applied by the slaves to Monostatos, highlighting his physical indulgence and lechery ('üppig')."
            },
            {
              "id": "a1_s6_c18_l2",
              "original": "In dem Augenblicke, da er zu siegen glaubte, rief sie Sarastros Namen: das erschütterte den Mohren; er blieb stumm und unbeweglich stehen –",
              "literal": "At the very moment he thought he'd won, she called out Sarastro's name: that shook the Moor; he stood there speechless and frozen—",
              "tokens": [
                {
                  "word": "In dem Augenblicke",
                  "lemma": "Augenblick",
                  "pos": "noun",
                  "meaning": "in the moment"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "zu siegen",
                  "lemma": "siegen",
                  "pos": "verb",
                  "meaning": "to win"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "glaubte",
                  "lemma": "glauben",
                  "pos": "verb",
                  "meaning": "thought"
                },
                {
                  "word": "rief",
                  "lemma": "rufen",
                  "pos": "verb",
                  "meaning": "called"
                },
                {
                  "word": "Sarastros",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro's"
                },
                {
                  "word": "Namen",
                  "lemma": "Name",
                  "pos": "noun",
                  "meaning": "name"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "erschütterte",
                  "lemma": "erschüttern",
                  "pos": "verb",
                  "meaning": "shook"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Mohren",
                  "lemma": "Mohr",
                  "pos": "noun",
                  "meaning": "Moor"
                },
                {
                  "word": "blieb",
                  "lemma": "stehenbleiben",
                  "pos": "verb",
                  "meaning": "stood (with 'stehen')"
                },
                {
                  "word": "stumm",
                  "lemma": "stumm",
                  "pos": "adjective",
                  "meaning": "speechless"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "unbeweglich",
                  "lemma": "unbeweglich",
                  "pos": "adjective",
                  "meaning": "motionless"
                },
                {
                  "word": "stehen",
                  "lemma": "stehen",
                  "pos": "verb",
                  "meaning": "standing"
                }
              ],
              "grammarNote": "Temporal relative clause with 'da' ('da er zu siegen glaubte'). Antecedents resolved: 'er' = Monostatos, 'sie' = Pamina."
            },
            {
              "id": "a1_s6_c18_l3",
              "original": "indeß lief Pamina nach dem Kanal, und schiffte von selbst in einer Gondel dem Palmwäldchen zu.",
              "literal": "meanwhile Pamina ran to the canal and set off by herself in a gondola toward the palm grove.",
              "tokens": [
                {
                  "word": "indeß",
                  "lemma": "indes",
                  "pos": "adverb",
                  "meaning": "meanwhile (archaic)"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "lief",
                  "lemma": "laufen",
                  "pos": "verb",
                  "meaning": "ran"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "nach",
                  "lemma": "nach",
                  "pos": "preposition",
                  "meaning": "after"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Kanal",
                  "lemma": "Kanal",
                  "pos": "noun",
                  "meaning": "canal"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "schiffte",
                  "lemma": "zuschiffen",
                  "pos": "verb",
                  "meaning": "set off (with 'zu')"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "selbst",
                  "lemma": "selbst",
                  "pos": "adverb",
                  "meaning": "herself"
                },
                {
                  "word": "einer",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Gondel",
                  "lemma": "Gondel",
                  "pos": "noun",
                  "meaning": "gondola"
                },
                {
                  "word": "Palmwäldchen",
                  "lemma": "Palmwäldchen",
                  "pos": "noun",
                  "meaning": "little palm grove (diminutive)"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "toward"
                }
              ],
              "grammarNote": "Separable motion verb 'zuschiffen' with directional dative 'dem Palmwäldchen zu'. Archaic spelling 'indeß'."
            }
          ]
        },
        {
          "id": "a1_s6_c19",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c19_l1",
              "original": "O wie wird das schüchterne Reh mit Todesangst dem Pallaste ihrer zärtlichen Mutter zueilen.",
              "literal": "Oh, how the frightened fawn must be racing in mortal terror toward her tender mother's palace.",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "schüchterne",
                  "lemma": "schüchtern",
                  "pos": "adjective",
                  "meaning": "frightened"
                },
                {
                  "word": "Reh",
                  "lemma": "Reh",
                  "pos": "noun",
                  "meaning": "fawn (metaphor)"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "Todesangst",
                  "lemma": "Todesangst",
                  "pos": "noun",
                  "meaning": "mortal terror"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Pallaste",
                  "lemma": "Palast",
                  "pos": "noun",
                  "meaning": "palace"
                },
                {
                  "word": "ihrer",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "zärtlichen",
                  "lemma": "zärtlich",
                  "pos": "adjective",
                  "meaning": "tender"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "zueilen",
                  "lemma": "zueilen",
                  "pos": "verb",
                  "meaning": "race toward"
                }
              ],
              "grammarNote": "Poetic metaphor 'das schüchterne Reh' represents Pamina. 'Zueilen' takes dative 'dem Pallaste'. Archaic spelling 'Pallaste' (modern: 'Palaste')."
            }
          ]
        },
        {
          "id": "a1_s6_c20",
          "speaker": "Monostatos",
          "stageDirection": "von innen",
          "stageDirectionTranslation": "from offstage",
          "lines": [
            {
              "id": "a1_s6_c20_l1",
              "original": "He Sclaven!",
              "literal": "Hey, slaves!",
              "tokens": [
                {
                  "word": "He",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey"
                },
                {
                  "word": "Sclaven",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slaves (archaic spelling with Sc-)"
                }
              ],
              "grammarNote": "Historical 18th-century spelling 'Sclaven' for modern 'Sklaven'."
            }
          ]
        },
        {
          "id": "a1_s6_c21",
          "speaker": "First Slave",
          "lines": [
            {
              "id": "a1_s6_c21_l1",
              "original": "Monostatos Stimme!",
              "literal": "Monostatos's voice!",
              "tokens": [
                {
                  "word": "Monostatos",
                  "lemma": "Monostatos",
                  "pos": "noun",
                  "meaning": "Monostatos"
                },
                {
                  "word": "Stimme",
                  "lemma": "Stimme",
                  "pos": "noun",
                  "meaning": "voice"
                }
              ],
              "grammarNote": "Classical zero-inflected preposed genitive on proper name: 'Monostatos Stimme' = 'Monostatos' voice'."
            }
          ]
        },
        {
          "id": "a1_s6_c22",
          "speaker": "Monostatos",
          "stageDirection": "von innen",
          "stageDirectionTranslation": "from offstage",
          "lines": [
            {
              "id": "a1_s6_c22_l1",
              "original": "He Sclaven! Schaft Fesseln herbey. –",
              "literal": "Hey, slaves! Bring chains here.",
              "tokens": [
                {
                  "word": "He",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey"
                },
                {
                  "word": "Sclaven",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slaves"
                },
                {
                  "word": "Schaft",
                  "lemma": "herbeischaffen",
                  "pos": "verb",
                  "meaning": "bring (with 'herbey')",
                  "notes": "Archaic spelling with single 'f' and 'ey' (modern: schafft herbei)."
                },
                {
                  "word": "Fesseln",
                  "lemma": "Fessel",
                  "pos": "noun",
                  "meaning": "chains"
                },
                {
                  "word": "herbey",
                  "lemma": "herbei",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ],
              "grammarNote": "Imperative plural command: 'Schaft ... herbey' (modern 'Schafft herbei')."
            }
          ]
        },
        {
          "id": "a1_s6_c23",
          "speaker": "Three Slaves",
          "lines": [
            {
              "id": "a1_s6_c23_l1",
              "original": "Fesseln?",
              "literal": "Chains?",
              "tokens": [
                {
                  "word": "Fesseln",
                  "lemma": "Fessel",
                  "pos": "noun",
                  "meaning": "chains"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c24",
          "speaker": "First Slave",
          "stageDirection": "läuft zur Seitenthüre",
          "stageDirectionTranslation": "runs to the side door",
          "lines": [
            {
              "id": "a1_s6_c24_l1",
              "original": "Doch nicht für Pamina? O ihr Götter! da seht Brüder, das Mädchen ist gefangen.",
              "literal": "Surely not for Pamina? Oh gods! Look here, brothers, the girl is captured.",
              "tokens": [
                {
                  "word": "Doch nicht",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "surely not (modal particle cluster of apprehensive disbelief)"
                },
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "surely (incredulous modal)"
                },
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "ihr Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "you gods"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "seht",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                },
                {
                  "word": "Brüder",
                  "lemma": "Bruder",
                  "pos": "noun",
                  "meaning": "brothers"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girl"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "gefangen",
                  "lemma": "fangen",
                  "pos": "verb",
                  "meaning": "captured"
                }
              ],
              "grammarNote": "'Doch nicht' expresses anxious dread: 'Surely not for Pamina?'"
            }
          ]
        },
        {
          "id": "a1_s6_c25",
          "speaker": "Second & Third Slave",
          "lines": [
            {
              "id": "a1_s6_c25_l1",
              "original": "Pamina? – Schrecklicher Anblick!",
              "literal": "Pamina? Terrible sight!",
              "tokens": [
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "Schrecklicher",
                  "lemma": "schrecklich",
                  "pos": "adjective",
                  "meaning": "terrible"
                },
                {
                  "word": "Anblick",
                  "lemma": "Anblick",
                  "pos": "noun",
                  "meaning": "sight"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c26",
          "speaker": "First Slave",
          "stageDirection": "Geht auf die andere Seite ab.",
          "stageDirectionTranslation": "Exits to the other side.",
          "lines": [
            {
              "id": "a1_s6_c26_l1",
              "original": "Seht, wie der unbarmherzige Teufel sie bey ihren zarten Händchen faßt. –",
              "literal": "Look how that merciless devil grabs her by her delicate little hands.",
              "tokens": [
                {
                  "word": "Seht",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "look"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "unbarmherzige",
                  "lemma": "unbarmherzig",
                  "pos": "adjective",
                  "meaning": "merciless"
                },
                {
                  "word": "Teufel",
                  "lemma": "Teufel",
                  "pos": "noun",
                  "meaning": "devil [Monostatos]"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "ihren",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "zarten",
                  "lemma": "zart",
                  "pos": "adjective",
                  "meaning": "delicate"
                },
                {
                  "word": "Händchen",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "little hands (diminutive)"
                },
                {
                  "word": "faßt",
                  "lemma": "fassen",
                  "pos": "verb",
                  "meaning": "grabs"
                }
              ],
              "grammarNote": "Epithet 'der unbarmherzige Teufel' refers to Monostatos. Diminutive 'Händchen' evokes Pamina's helplessness."
            },
            {
              "id": "a1_s6_c26_l2",
              "original": "Das halt' ich nicht aus.",
              "literal": "I can't bear to watch this.",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "halt'",
                  "lemma": "aushalten",
                  "pos": "verb",
                  "meaning": "bear (with 'aus')"
                },
                {
                  "word": "halt",
                  "lemma": "aushalten",
                  "pos": "verb",
                  "meaning": "bear (with 'aus')"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "aus",
                  "lemma": "aus",
                  "pos": "preposition",
                  "meaning": "out of"
                }
              ],
              "grammarNote": "Fronted demonstrative pronoun 'Das' with separable verb 'aushalten' ('Ich halte das nicht aus')."
            }
          ]
        },
        {
          "id": "a1_s6_c27",
          "speaker": "Second Slave",
          "stageDirection": "Auch dort ab.",
          "stageDirectionTranslation": "Also exits there.",
          "lines": [
            {
              "id": "a1_s6_c27_l1",
              "original": "Ich noch weniger.",
              "literal": "I can bear it even less.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "noch weniger",
                  "lemma": "wenig",
                  "pos": "adverb",
                  "meaning": "even less"
                }
              ],
              "grammarNote": "Elliptical rejoinder: '[Das halte] ich noch weniger [aus]'."
            }
          ]
        },
        {
          "id": "a1_s6_c28",
          "speaker": "Third Slave",
          "stageDirection": "Ab.",
          "stageDirectionTranslation": "Exit.",
          "lines": [
            {
              "id": "a1_s6_c28_l1",
              "original": "So was sehen zu müssen, ist Höllenmarter.",
              "literal": "Having to watch something like this is pure hell.",
              "tokens": [
                {
                  "word": "So was",
                  "lemma": "sowas",
                  "pos": "pronoun",
                  "meaning": "such a thing"
                },
                {
                  "word": "sehen zu müssen",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "to have to see"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Höllenmarter",
                  "lemma": "Höllenmarter",
                  "pos": "noun",
                  "meaning": "hellish agony"
                }
              ],
              "grammarNote": "Infinitive clause 'So was sehen zu müssen' functioning as the grammatical subject."
            }
          ]
        },
        {
          "id": "a1_s6_c29",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c29_l1",
              "original": "Du feines Täubchen, nur herein.",
              "literal": "Come inside, you dainty little dove.",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "feines Täubchen",
                  "lemma": "Taube",
                  "pos": "noun",
                  "meaning": "delicate little dove (diminutive)"
                },
                {
                  "word": "nur herein",
                  "lemma": "herein",
                  "pos": "adverb",
                  "meaning": "just come in (directional adverb as command)"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just (encouraging)"
                }
              ],
              "grammarNote": "Directional adverb 'herein' used elliptically as an imperative motion verb."
            }
          ]
        },
        {
          "id": "a1_s6_c30",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c30_l1",
              "original": "O welche Marter, welche Pein!",
              "literal": "Oh, what torture, what agony!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "welche",
                  "lemma": "welcher",
                  "pos": "adjective",
                  "meaning": "what"
                },
                {
                  "word": "Marter",
                  "lemma": "Marter",
                  "pos": "noun",
                  "meaning": "torture"
                },
                {
                  "word": "Pein",
                  "lemma": "Pein",
                  "pos": "noun",
                  "meaning": "Pain"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c31",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c31_l1",
              "original": "Verloren ist dein Leben.",
              "literal": "Your life is lost.",
              "tokens": [
                {
                  "word": "Verloren",
                  "lemma": "verlieren",
                  "pos": "verb",
                  "meaning": "lost",
                  "notes": "Past participle describing the completed action."
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Leben",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "life"
                }
              ],
              "grammarNote": "Putting 'Verloren' (Lost) first gives Monostatos's threat instant dramatic power: 'Lost is your life!'"
            }
          ]
        },
        {
          "id": "a1_s6_c32",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c32_l1",
              "original": "Der Tod macht mich nicht beben;",
              "literal": "Death doesn't make me tremble;",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Tod",
                  "lemma": "Tod",
                  "pos": "noun",
                  "meaning": "death"
                },
                {
                  "word": "macht",
                  "lemma": "machen",
                  "pos": "verb",
                  "meaning": "makes"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "beben",
                  "lemma": "beben",
                  "pos": "verb",
                  "meaning": "to tremble"
                }
              ],
              "grammarNote": "Causative 'machen' + bare infinitive: 'macht mich nicht beben'."
            },
            {
              "id": "a1_s6_c32_l2",
              "original": "nur meine Mutter dauert mich,",
              "literal": "I only feel sorry for my mother;",
              "tokens": [
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "dauert mich",
                  "lemma": "dauern",
                  "pos": "verb",
                  "meaning": "makes me feel sorry",
                  "notes": "Archaic/idiomatic: 'jemanden dauern' = to move someone to pity/sorrow."
                }
              ],
              "grammarNote": "Idiomatic construction: 'jemanden dauern' = to make someone feel sorrow."
            },
            {
              "id": "a1_s6_c32_l3",
              "original": "sie stirbt vor Gram ganz sicherlich.",
              "literal": "she'll surely die of grief.",
              "tokens": [
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "stirbt",
                  "lemma": "sterben",
                  "pos": "verb",
                  "meaning": "dies"
                },
                {
                  "word": "vor Gram",
                  "lemma": "Gram",
                  "pos": "noun",
                  "meaning": "with grief"
                },
                {
                  "word": "ganz sicherlich",
                  "lemma": "sicherlich",
                  "pos": "adverb",
                  "meaning": "most surely"
                }
              ],
              "grammarNote": "Preposition 'vor' expressing involuntary cause or emotion (vor Gram, vor Freude)."
            }
          ]
        },
        {
          "id": "a1_s6_c33",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c33_l1",
              "original": "He, Sklaven, legt ihr Fesseln an;",
              "literal": "Hey, slaves, put chains on her;",
              "tokens": [
                {
                  "word": "He",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey"
                },
                {
                  "word": "Sklaven",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slaves"
                },
                {
                  "word": "legt",
                  "lemma": "anlegen",
                  "pos": "verb",
                  "meaning": "put on (with 'an')"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "Fesseln",
                  "lemma": "Fessel",
                  "pos": "noun",
                  "meaning": "chains"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "on"
                }
              ]
            },
            {
              "id": "a1_s6_c33_l2",
              "original": "mein Haß soll dich verderben!",
              "literal": "my hatred will destroy you!",
              "tokens": [
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Haß",
                  "lemma": "Hass",
                  "pos": "noun",
                  "meaning": "hatred"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "shall"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "verderben",
                  "lemma": "verderben",
                  "pos": "verb",
                  "meaning": "to destroy"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c34",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "stageDirection": "Sie legen ihr Fesseln an.",
          "stageDirectionTranslation": "They put chains on her.",
          "lines": []
        },
        {
          "id": "a1_s6_c35",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c35_l1",
              "original": "O laß mich lieber sterben,",
              "literal": "Oh, let me die instead,",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "laß",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "lieber",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "rather (instead)"
                },
                {
                  "word": "sterben",
                  "lemma": "sterben",
                  "pos": "verb",
                  "meaning": "die"
                }
              ]
            },
            {
              "id": "a1_s6_c35_l2",
              "original": "weil nichts, Barbar! dich rühren kann.",
              "literal": "since nothing, you barbarian, can move you.",
              "tokens": [
                {
                  "word": "weil",
                  "lemma": "weil",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "nichts",
                  "lemma": "nichts",
                  "pos": "pronoun",
                  "meaning": "nothing"
                },
                {
                  "word": "Barbar",
                  "lemma": "Barbar",
                  "pos": "noun",
                  "meaning": "Barbarian"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "rühren",
                  "lemma": "rühren",
                  "pos": "verb",
                  "meaning": "to move (emotionally)"
                },
                {
                  "word": "kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can"
                }
              ],
              "grammarNote": "Verb-final in causal clause with 'weil': 'dich rühren kann'."
            }
          ]
        },
        {
          "id": "a1_s6_c36",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 6: Terzett",
          "stageDirection": "sinkt in Ohnmacht auf ein Sofa",
          "stageDirectionTranslation": "collapses unconscious onto a sofa",
          "lines": []
        },
        {
          "id": "a1_s6_c37",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c37_l1",
              "original": "Nun fort! Nun fort!",
              "literal": "Out now! Out now!",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "fort",
                  "lemma": "fort",
                  "pos": "particle",
                  "meaning": "out! (away)"
                }
              ]
            },
            {
              "id": "a1_s6_c37_l2",
              "original": "Laßt mich bei ihr allein.",
              "literal": "Leave me alone with her.",
              "tokens": [
                {
                  "word": "Laßt",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "Let"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "bei",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c38",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "stageDirection": "Die Sklaven gehen ab. Papageno am Fenster von außen, ohne gleich gesehen zu werden.",
          "stageDirectionTranslation": "The slaves exit. Papageno is outside at the window, not seen right away.",
          "lines": []
        },
        {
          "id": "a1_s6_c39",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c39_l1",
              "original": "Wo bin ich wohl?! wo mag ich sein?",
              "literal": "Where could I be? Where am I now?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "I wonder (modal)"
                },
                {
                  "word": "mag ich sein",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "might I be"
                }
              ]
            },
            {
              "id": "a1_s6_c39_l2",
              "original": "Aha, da find' ich Leute, gewagt; ich geh' hinein.",
              "literal": "Aha, I see people here—let's risk it, I'm going in.",
              "tokens": [
                {
                  "word": "Aha",
                  "lemma": "aha",
                  "pos": "interjection",
                  "meaning": "aha"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "find'",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Leute",
                  "lemma": "Leute",
                  "pos": "noun",
                  "meaning": "people"
                },
                {
                  "word": "gewagt",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "here goes nothing (lit. risked)"
                },
                {
                  "word": "geh'",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                },
                {
                  "word": "hinein",
                  "lemma": "hinein",
                  "pos": "adverb",
                  "meaning": "inside"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c40",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 6: Terzett",
          "stageDirection": "geht hinein",
          "stageDirectionTranslation": "goes inside",
          "lines": [
            {
              "id": "a1_s6_c40_l1",
              "original": "Schön Mädchen jung und rein,",
              "literal": "Pretty girl, young and pure,",
              "tokens": [
                {
                  "word": "Schön Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "fair young woman"
                },
                {
                  "word": "jung",
                  "lemma": "jung",
                  "pos": "adjective",
                  "meaning": "young"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "rein",
                  "lemma": "rein",
                  "pos": "adjective",
                  "meaning": "pure"
                }
              ]
            },
            {
              "id": "a1_s6_c40_l2",
              "original": "viel weißer noch als Kreide...",
              "literal": "even whiter than chalk...",
              "tokens": [
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "adverb",
                  "meaning": "much"
                },
                {
                  "word": "weißer",
                  "lemma": "weiß",
                  "pos": "adjective",
                  "meaning": "whiter (comparative)"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "even"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "Kreide",
                  "lemma": "Kreide",
                  "pos": "noun",
                  "meaning": "Chalk"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s6_c41",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 6: Terzett",
          "stageDirection": "Monostatos und Papageno sehen sich, – erschrickt einer über den andern.",
          "stageDirectionTranslation": "Monostatos and Papageno see each other—each terrified of the other.",
          "lines": []
        },
        {
          "id": "a1_s6_c42",
          "speaker": "Papageno & Monostatos",
          "pieceTitle": "Nr. 6: Terzett",
          "lines": [
            {
              "id": "a1_s6_c42_l1",
              "original": "Hu – – das ist – der Teufel sicherlich.",
              "literal": "Ooh—that's the devil for sure!",
              "tokens": [
                {
                  "word": "Hu",
                  "lemma": "hu",
                  "pos": "interjection",
                  "meaning": "ooh"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Teufel",
                  "lemma": "Teufel",
                  "pos": "noun",
                  "meaning": "devil"
                },
                {
                  "word": "sicherlich",
                  "lemma": "sicherlich",
                  "pos": "adverb",
                  "meaning": "surely"
                }
              ]
            },
            {
              "id": "a1_s6_c42_l2",
              "original": "Hab Mitleid – verschone mich – Hu – Hu –",
              "literal": "Have mercy—spare me—ooh—ooh—",
              "tokens": [
                {
                  "word": "Hab",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "Mitleid",
                  "lemma": "Mitleid",
                  "pos": "noun",
                  "meaning": "mercy"
                },
                {
                  "word": "verschone",
                  "lemma": "verschonen",
                  "pos": "verb",
                  "meaning": "spare"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "Hu",
                  "lemma": "hu",
                  "pos": "interjection",
                  "meaning": "ooh"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 7,
      "title": "Bei Männern, welche Liebe fühlen (Duett)",
      "titleTranslation": "In men, who love feel (Duet)",
      "originalDescription": "Pamina und Papageno besingen die erhabene Kraft der Liebe zwischen Mann und Frau.",
      "description": "Pamina and Papageno sing about the noble power of love between a man and a woman.",
      "cues": [
        {
          "id": "a1_s7_c1",
          "speaker": "Papageno",
          "stageDirection": "von außen am Fenster, ohne gleich gesehen zu werden",
          "stageDirectionTranslation": "outside at the window, not seen right away",
          "lines": [
            {
              "id": "a1_s7_c1_l1",
              "original": "Wo bin ich wohl? wo mag ich seyn?",
              "literal": "Where could I be? Where am I now?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "I wonder (modal)"
                },
                {
                  "word": "mag",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "might"
                },
                {
                  "word": "seyn",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "to be (archaic spelling)"
                }
              ],
              "grammarNote": "Modal verb 'mögen' expressing wondering conjecture ('wo mag ich sein?'). Archaic spelling 'seyn'."
            },
            {
              "id": "a1_s7_c1_l2",
              "original": "Aha! da find' ich Leute; gewagt! ich geh' herein.",
              "literal": "Aha! I see people here; let's risk it! I'm going in.",
              "tokens": [
                {
                  "word": "Aha",
                  "lemma": "aha",
                  "pos": "interjection",
                  "meaning": "aha!"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "find'",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find (raw text has early printing variant 'sind')"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Leute",
                  "lemma": "Leute",
                  "pos": "noun",
                  "meaning": "people"
                },
                {
                  "word": "gewagt",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "risked (let's risk it!)"
                },
                {
                  "word": "geh'",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "go"
                },
                {
                  "word": "herein",
                  "lemma": "herein",
                  "pos": "adverb",
                  "meaning": "inside"
                }
              ],
              "grammarNote": "'Gewagt!' functions as an elliptical exclamatory participle ('Ventured! / Risked!')."
            }
          ]
        },
        {
          "id": "a1_s7_c2",
          "speaker": "Papageno",
          "stageDirection": "Geht herein.",
          "stageDirectionTranslation": "Goes inside.",
          "lines": [
            {
              "id": "a1_s7_c2_l1",
              "original": "Schön Mädchen, jung und fein, viel weißer noch als Kreide.",
              "literal": "Pretty girl, young and fine, even whiter than chalk.",
              "tokens": [
                {
                  "word": "Schön Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "fair young woman",
                  "notes": "Poetic uninflected adjective 'Schön' preceding noun."
                },
                {
                  "word": "jung",
                  "lemma": "jung",
                  "pos": "adjective",
                  "meaning": "young"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "fein",
                  "lemma": "fein",
                  "pos": "adjective",
                  "meaning": "fine"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "adverb",
                  "meaning": "much"
                },
                {
                  "word": "weißer",
                  "lemma": "weiß",
                  "pos": "adjective",
                  "meaning": "whiter (comparative)"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "even"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "Kreide",
                  "lemma": "Kreide",
                  "pos": "noun",
                  "meaning": "chalk"
                }
              ],
              "grammarNote": "Comparative phrase with 'als': 'viel weißer noch als Kreide'."
            }
          ]
        },
        {
          "id": "a1_s7_c3",
          "speaker": "Papageno & Monostatos",
          "stageDirection": "Monostatos und Papageno sehen sich, – erschrecken einer über den andern.",
          "stageDirectionTranslation": "Monostatos and Papageno catch sight of each other—each terrified of the other.",
          "lines": [
            {
              "id": "a1_s7_c3_l1",
              "original": "Hu! Das – ist – der – Teuf – el – sich – er – lich!",
              "literal": "Ooh! That—is—the—dev—il—for—sure!",
              "tokens": [
                {
                  "word": "Hu",
                  "lemma": "hu",
                  "pos": "interjection",
                  "meaning": "hu! (cry of terror)"
                },
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Teuf – el",
                  "lemma": "Teufel",
                  "pos": "noun",
                  "meaning": "devil"
                },
                {
                  "word": "sich – er – lich",
                  "lemma": "sicherlich",
                  "pos": "adverb",
                  "meaning": "for sure"
                }
              ],
              "grammarNote": "Comedic syllabified shouting as Papageno and Monostatos take each other for the devil."
            },
            {
              "id": "a1_s7_c3_l2",
              "original": "Hab' Mitleid, und verschone mich! Hu! Hu! Hu!",
              "literal": "Have mercy, and spare me! Ooh! Ooh! Ooh!",
              "tokens": [
                {
                  "word": "Hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have (imperative)"
                },
                {
                  "word": "Mitleid",
                  "lemma": "Mitleid",
                  "pos": "noun",
                  "meaning": "mercy"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "verschone",
                  "lemma": "verschonen",
                  "pos": "verb",
                  "meaning": "spare"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "Hu",
                  "lemma": "hu",
                  "pos": "interjection",
                  "meaning": "ooh"
                }
              ],
              "grammarNote": "Parallel comical plea for mercy in the imperative singular."
            }
          ]
        },
        {
          "id": "a1_s7_c4",
          "speaker": "Pamina",
          "stageDirection": "Laufen beyde ab. Pamina allein, spricht wie im Traum.",
          "stageDirectionTranslation": "Both run off. Pamina alone, speaking as if in a dream.",
          "lines": [
            {
              "id": "a1_s7_c4_l1",
              "original": "Mutter – Mutter – Mutter! –",
              "literal": "Mother—Mother—Mother!",
              "tokens": [
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "Mother [Queen of the Night]"
                }
              ]
            },
            {
              "id": "a1_s7_c4_l2",
              "original": "Wie? – Noch schlägt dieses Herz? – Noch nicht vernichtet?",
              "literal": "What? This heart is still beating? Still not crushed?",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "Noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "schlägt",
                  "lemma": "schlagen",
                  "pos": "verb",
                  "meaning": "beats"
                },
                {
                  "word": "dieses",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "vernichtet",
                  "lemma": "vernichten",
                  "pos": "verb",
                  "meaning": "destroyed"
                }
              ],
              "grammarNote": "Pamina wonders in astonishment: 'Does this heart still beat? Am I not yet destroyed?'"
            },
            {
              "id": "a1_s7_c4_l3",
              "original": "Zu neuen Qualen erwacht? – O das ist hart, sehr hart! – Mir bitterer, als der Tod.",
              "literal": "Awakened to new torment? Oh, that is hard, very hard! More bitter to me than death.",
              "tokens": [
                {
                  "word": "Zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "neuen",
                  "lemma": "neu",
                  "pos": "adjective",
                  "meaning": "new"
                },
                {
                  "word": "Qualen",
                  "lemma": "Qual",
                  "pos": "noun",
                  "meaning": "torment"
                },
                {
                  "word": "erwacht",
                  "lemma": "erwachen",
                  "pos": "verb",
                  "meaning": "awakens"
                },
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "hart",
                  "lemma": "hart",
                  "pos": "adjective",
                  "meaning": "hard"
                },
                {
                  "word": "sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                },
                {
                  "word": "Mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "bitterer",
                  "lemma": "bitter",
                  "pos": "adjective",
                  "meaning": "more bitter (comparative)"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Tod",
                  "lemma": "Tod",
                  "pos": "noun",
                  "meaning": "death"
                }
              ],
              "grammarNote": "Dative of interest 'Mir bitterer' (more bitter to me). Pamina awakens on the sofa believing she is doomed to endless captivity."
            }
          ]
        },
        {
          "id": "a1_s7_c5",
          "speaker": "Papageno",
          "stageDirection": "tritt wieder herein",
          "stageDirectionTranslation": "steps back inside",
          "lines": [
            {
              "id": "a1_s7_c5_l1",
              "original": "Bin ich nicht ein Narr, daß ich mich schrecken ließ?",
              "literal": "Am I not a fool to let myself get scared like that?",
              "tokens": [
                {
                  "word": "Bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Narr",
                  "lemma": "Narr",
                  "pos": "noun",
                  "meaning": "fool"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "schrecken",
                  "lemma": "schrecken",
                  "pos": "verb",
                  "meaning": "scare"
                },
                {
                  "word": "ließ",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let"
                }
              ],
              "grammarNote": "Reflexive causative construction 'mich schrecken ließ' = 'allowed myself to be frightened'."
            },
            {
              "id": "a1_s7_c5_l2",
              "original": "Es giebt ja schwarze Vögel in der Welt, warum denn nicht auch schwarze Menschen?",
              "literal": "After all, there are black birds in the world, so why not black people too?",
              "tokens": [
                {
                  "word": "Es giebt",
                  "lemma": "geben",
                  "pos": "verb",
                  "meaning": "there are (archaic spelling of es gibt)"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "schwarze",
                  "lemma": "schwarz",
                  "pos": "adjective",
                  "meaning": "black"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Welt",
                  "lemma": "Welt",
                  "pos": "noun",
                  "meaning": "world"
                },
                {
                  "word": "warum",
                  "lemma": "warum",
                  "pos": "adverb",
                  "meaning": "why"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in questions)"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "people"
                }
              ],
              "grammarNote": "Papageno's bird-catcher logic rationalizing Monostatos's dark skin by analogy to black-feathered birds. Archaic spelling 'giebt'."
            },
            {
              "id": "a1_s7_c5_l3",
              "original": "Ah, sieh da! hier ist das schöne Fräulenbild noch. – Du Tochter der nächtlichen Königinn!",
              "literal": "Ah, look there! Here's the pretty young lady still. You daughter of the Queen of the Night!",
              "tokens": [
                {
                  "word": "Ah",
                  "lemma": "ah",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "sieh da",
                  "lemma": "sehen",
                  "pos": "idiom",
                  "meaning": "look there!"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "schöne",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "pretty"
                },
                {
                  "word": "Fräulenbild",
                  "lemma": "Fräuleinbild",
                  "pos": "noun",
                  "meaning": "young lady (archaic Austrian)",
                  "notes": "Archaic Austrian term for young lady/maiden."
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "daughter"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "nächtlichen",
                  "lemma": "nächtlich",
                  "pos": "adjective",
                  "meaning": "of the night"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen [Queen of the Night]",
                  "notes": "Archaic spelling with double 'n'."
                }
              ],
              "grammarNote": "Vocative address to Pamina. Archaic spellings 'Fräulenbild' and 'Königinn'."
            }
          ]
        },
        {
          "id": "a1_s7_c6",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c6_l1",
              "original": "Nächtliche Königinn? – Wer bist du?",
              "literal": "Queen of the Night? Who are you?",
              "tokens": [
                {
                  "word": "Nächtliche",
                  "lemma": "nächtlich",
                  "pos": "adjective",
                  "meaning": "nocturnal"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c7",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c7_l1",
              "original": "Ein Abgesandter der sternflammenden Königinn.",
              "literal": "An envoy of the star-blazing Queen.",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Abgesandter",
                  "lemma": "Abgesandter",
                  "pos": "noun",
                  "meaning": "envoy"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "sternflammenden",
                  "lemma": "sternflammend",
                  "pos": "adjective",
                  "meaning": "star-blazing"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                }
              ],
              "grammarNote": "Compound adjective 'sternflammend' is the traditional poetic title of the Queen of the Night."
            }
          ]
        },
        {
          "id": "a1_s7_c8",
          "speaker": "Pamina",
          "stageDirection": "freudig",
          "stageDirectionTranslation": "joyfully",
          "lines": [
            {
              "id": "a1_s7_c8_l1",
              "original": "Meiner Mutter? – O Wonne! – Dein Name!",
              "literal": "My mother's? Oh, what joy! Your name?",
              "tokens": [
                {
                  "word": "Meiner Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "My mother"
                },
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Wonne",
                  "lemma": "Wonne",
                  "pos": "noun",
                  "meaning": "joy"
                },
                {
                  "word": "Dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Name",
                  "lemma": "Name",
                  "pos": "noun",
                  "meaning": "name"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c9",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c9_l1",
              "original": "Papageno!",
              "literal": "Papageno!",
              "tokens": [
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c10",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c10_l1",
              "original": "Papageno? – Papageno – Ich erinnere mich den Nahmen oft gehört zu haben, dich selbst aber sah ich nie. –",
              "literal": "Papageno? Papageno—I remember hearing that name often, though I've never seen you yourself.",
              "tokens": [
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                },
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "erinnere mich",
                  "lemma": "erinnern",
                  "pos": "verb",
                  "meaning": "remember (reflexive)"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Nahmen",
                  "lemma": "Name",
                  "pos": "noun",
                  "meaning": "name (archaic spelling with -h-)"
                },
                {
                  "word": "oft",
                  "lemma": "oft",
                  "pos": "adverb",
                  "meaning": "often"
                },
                {
                  "word": "gehört zu haben",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "to have heard"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "selbst",
                  "lemma": "selbst",
                  "pos": "adverb",
                  "meaning": "yourself"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "sah",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw (simple past)"
                },
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                }
              ],
              "grammarNote": "Papageno emphasizes the contrast: 'Your name I know well, but you yourself I have never seen'."
            }
          ]
        },
        {
          "id": "a1_s7_c11",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c11_l1",
              "original": "Ich dich eben so wenig.",
              "literal": "I've never seen you either.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "eben so wenig",
                  "lemma": "ebensowenig",
                  "pos": "adverb",
                  "meaning": "just as little"
                },
                {
                  "word": "eben",
                  "lemma": "eben",
                  "pos": "adverb",
                  "meaning": "just (as)"
                }
              ],
              "grammarNote": "Elliptical reply: '[sah] ich dich eben so wenig'."
            }
          ]
        },
        {
          "id": "a1_s7_c12",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c12_l1",
              "original": "Du kennst also meine gute, zärtliche Mutter?",
              "literal": "So you know my good, loving mother?",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "kennst",
                  "lemma": "kennen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "particle",
                  "meaning": "so"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "gute",
                  "lemma": "gut",
                  "pos": "adjective",
                  "meaning": "good"
                },
                {
                  "word": "zärtliche",
                  "lemma": "zärtlich",
                  "pos": "adjective",
                  "meaning": "loving"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c13",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c13_l1",
              "original": "Wenn du die Tochter der nächtlichen Königinn bist – ja!",
              "literal": "If you're the daughter of the Queen of the Night—yes!",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Tochter",
                  "lemma": "Tochter",
                  "pos": "noun",
                  "meaning": "daughter"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "nächtlichen",
                  "lemma": "nächtlich",
                  "pos": "adjective",
                  "meaning": "nocturnal"
                },
                {
                  "word": "Königinn",
                  "lemma": "Königin",
                  "pos": "noun",
                  "meaning": "Queen"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "yes"
                }
              ],
              "grammarNote": "Subordinate conditional clause ('Wenn du ... bist')."
            }
          ]
        },
        {
          "id": "a1_s7_c14",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c14_l1",
              "original": "O ich bin es.",
              "literal": "Oh, I am.",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it (predicate)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c15",
          "speaker": "Papageno",
          "stageDirection": "Er sieht das Portrait an, welches der Prinz zuvor empfangen, und Papageno nun an einem Bande am Halse trägt.",
          "stageDirectionTranslation": "He looks at the portrait that the Prince previously received, and Papageno now wears on a ribbon around his neck.",
          "lines": [
            {
              "id": "a1_s7_c15_l1",
              "original": "Das will ich gleich erkennen.",
              "literal": "I'll check that right away.",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "will",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "gleich",
                  "lemma": "gleich",
                  "pos": "adverb",
                  "meaning": "right away"
                },
                {
                  "word": "erkennen",
                  "lemma": "erkennen",
                  "pos": "verb",
                  "meaning": "verify"
                }
              ]
            },
            {
              "id": "a1_s7_c15_l2",
              "original": "Die Augen schwarz – richtig, schwarz. – Die Lippen roth – richtig, roth – Blonde Haare – Blonde Haare.",
              "literal": "The eyes black—right, black. The lips red—right, red. Blonde hair—blonde hair.",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Augen",
                  "lemma": "Auge",
                  "pos": "noun",
                  "meaning": "eyes"
                },
                {
                  "word": "schwarz",
                  "lemma": "schwarz",
                  "pos": "adjective",
                  "meaning": "black"
                },
                {
                  "word": "richtig",
                  "lemma": "richtig",
                  "pos": "adverb",
                  "meaning": "right"
                },
                {
                  "word": "Lippen",
                  "lemma": "Lippe",
                  "pos": "noun",
                  "meaning": "lips"
                },
                {
                  "word": "roth",
                  "lemma": "rot",
                  "pos": "adjective",
                  "meaning": "red (archaic spelling with -th)"
                },
                {
                  "word": "Blonde",
                  "lemma": "blond",
                  "pos": "adjective",
                  "meaning": "blonde"
                },
                {
                  "word": "Haare",
                  "lemma": "Haar",
                  "pos": "noun",
                  "meaning": "hair"
                }
              ],
              "grammarNote": "Papageno humorously verifies Pamina's identity feature by feature against Tamino's miniature portrait. Archaic spelling 'roth'."
            },
            {
              "id": "a1_s7_c15_l3",
              "original": "Alles trifft ein, bis auf Händ' und Füße. Nach dem Gemählde zu schließen, sollst du weder Hände noch Füße haben; denn hier sind auch keine angezeigt.",
              "literal": "Everything matches, except for hands and feet. Judging from the painting, you shouldn't have hands or feet, because none are shown here.",
              "tokens": [
                {
                  "word": "Alles",
                  "lemma": "all",
                  "pos": "pronoun",
                  "meaning": "everything"
                },
                {
                  "word": "trifft ein",
                  "lemma": "eintreffen",
                  "pos": "verb",
                  "meaning": "matches"
                },
                {
                  "word": "bis auf",
                  "lemma": "bis auf",
                  "pos": "preposition",
                  "meaning": "except for"
                },
                {
                  "word": "Händ'",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "hands"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Füße",
                  "lemma": "Fuß",
                  "pos": "noun",
                  "meaning": "feet"
                },
                {
                  "word": "Nach",
                  "lemma": "nach",
                  "pos": "preposition",
                  "meaning": "after"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Gemählde",
                  "lemma": "Gemälde",
                  "pos": "noun",
                  "meaning": "painting"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "schließen",
                  "lemma": "schließen",
                  "pos": "verb",
                  "meaning": "to judge"
                },
                {
                  "word": "sollst",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "weder",
                  "lemma": "weder ... noch",
                  "pos": "conjunction",
                  "meaning": "neither (paired with noch: nor)"
                },
                {
                  "word": "Hände",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "hands"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "conjunction",
                  "meaning": "nor"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "keine",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "angezeigt",
                  "lemma": "anzeigen",
                  "pos": "verb",
                  "meaning": "displayed"
                }
              ],
              "grammarNote": "Comic literalism: because the miniature is a bust portrait without limbs, Papageno remarks that she should have neither hands nor feet. Archaic spellings 'Gemählde', 'schlüßen'."
            }
          ]
        },
        {
          "id": "a1_s7_c16",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c16_l1",
              "original": "Erlaube mir – Ja ich bin's – Wie kam es in deine Hände?",
              "literal": "Allow me—yes, it's me. How did it get into your hands?",
              "tokens": [
                {
                  "word": "Erlaube",
                  "lemma": "erlauben",
                  "pos": "verb",
                  "meaning": "Allow"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bin's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am it (bin es)"
                },
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "kam es",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "came it [the portrait]"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Hände",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "hands"
                }
              ],
              "grammarNote": "Antecedent resolved: 'es' refers to 'das Portrait / Gemählde'."
            }
          ]
        },
        {
          "id": "a1_s7_c17",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c17_l1",
              "original": "Dir das zu erzählen, wäre zu weitläufig; es kam von Hand zu Hand.",
              "literal": "Telling you that would take too long; it passed from hand to hand.",
              "tokens": [
                {
                  "word": "Dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "erzählen",
                  "lemma": "erzählen",
                  "pos": "verb",
                  "meaning": "to tell"
                },
                {
                  "word": "wäre",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "would be"
                },
                {
                  "word": "weitläufig",
                  "lemma": "weitläufig",
                  "pos": "adjective",
                  "meaning": "long-winded"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "kam",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "passed"
                },
                {
                  "word": "von Hand zu Hand",
                  "lemma": "Hand",
                  "pos": "idiom",
                  "meaning": "from hand to hand"
                }
              ],
              "grammarNote": "Fronted infinitive clause 'Dir das zu erzählen'. Hypothetical subjunctive II 'wäre'."
            }
          ]
        },
        {
          "id": "a1_s7_c18",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c18_l1",
              "original": "Wie kam es in die deinige?",
              "literal": "How did it get into yours?",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "kam",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "came"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "in die deinige",
                  "lemma": "deinige",
                  "pos": "pronoun",
                  "meaning": "into yours [your hand]"
                }
              ],
              "grammarNote": "Substantivized possessive pronoun 'die deinige' referring to 'Hand'."
            }
          ]
        },
        {
          "id": "a1_s7_c19",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c19_l1",
              "original": "Auf eine wunderbare Art. – Ich habe es gefangen.",
              "literal": "In a marvelous way. I caught it.",
              "tokens": [
                {
                  "word": "Auf",
                  "lemma": "auf",
                  "pos": "preposition",
                  "meaning": "on"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "wunderbare",
                  "lemma": "wunderbar",
                  "pos": "adjective",
                  "meaning": "marvelous"
                },
                {
                  "word": "Art",
                  "lemma": "Art",
                  "pos": "noun",
                  "meaning": "way"
                },
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "habe",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "gefangen",
                  "lemma": "fangen",
                  "pos": "verb",
                  "meaning": "caught"
                }
              ],
              "grammarNote": "Papageno humorously applies bird-trapping terminology ('gefangen') to obtaining the portrait."
            }
          ]
        },
        {
          "id": "a1_s7_c20",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c20_l1",
              "original": "Gefangen?",
              "literal": "Caught it?",
              "tokens": [
                {
                  "word": "Gefangen",
                  "lemma": "fangen",
                  "pos": "verb",
                  "meaning": "Caught"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c21",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c21_l1",
              "original": "Ich muß dir das umständlicher erzählen. –",
              "literal": "I'll have to tell you the whole story.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "muß",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "umständlicher",
                  "lemma": "umständlich",
                  "pos": "adverb",
                  "meaning": "in greater detail"
                },
                {
                  "word": "erzählen",
                  "lemma": "erzählen",
                  "pos": "verb",
                  "meaning": "to tell"
                }
              ],
              "grammarNote": "Modal verb bracket 'muß ... erzählen'."
            },
            {
              "id": "a1_s7_c21_l2",
              "original": "Ich kam heute früh wie gewöhnlich zu deiner Mutter Pallast mit meiner Lieferung. –",
              "literal": "I came to your mother's palace early this morning as usual with my delivery.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "kam",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "came"
                },
                {
                  "word": "heute früh",
                  "lemma": "heute",
                  "pos": "adverb",
                  "meaning": "early this morning"
                },
                {
                  "word": "wie gewöhnlich",
                  "lemma": "gewöhnlich",
                  "pos": "adverb",
                  "meaning": "as usual"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "deiner",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "Pallast",
                  "lemma": "Palast",
                  "pos": "noun",
                  "meaning": "palace (archaic spelling)"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "meiner",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Lieferung",
                  "lemma": "Lieferung",
                  "pos": "noun",
                  "meaning": "delivery"
                }
              ],
              "grammarNote": "Archaic spelling 'Pallast' (modern: 'Palast'). Preposed genitive 'deiner Mutter Pallast'."
            }
          ]
        },
        {
          "id": "a1_s7_c22",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c22_l1",
              "original": "Lieferung?",
              "literal": "Delivery?",
              "tokens": [
                {
                  "word": "Lieferung",
                  "lemma": "Lieferung",
                  "pos": "noun",
                  "meaning": "delivery"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c23",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c23_l1",
              "original": "Ja, ich liefere deiner Mutter, und ihren Jungfrauen schon seit vielen Jahren alle die schönen Vögel in den Pallast.",
              "literal": "Yes, for many years I've delivered all the pretty birds to your mother and her young ladies at the palace.",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "liefere",
                  "lemma": "liefern",
                  "pos": "verb",
                  "meaning": "deliver"
                },
                {
                  "word": "deiner",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ihren",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "her"
                },
                {
                  "word": "Jungfrauen",
                  "lemma": "Jungfrau",
                  "pos": "noun",
                  "meaning": "maidens [Three Ladies]"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "seit vielen Jahren",
                  "lemma": "Jahr",
                  "pos": "noun",
                  "meaning": "for many years"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "schönen",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "pretty"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Pallast",
                  "lemma": "Palast",
                  "pos": "noun",
                  "meaning": "palace"
                }
              ],
              "grammarNote": "Present tense with 'schon seit' indicating duration from the past into the present. Antecedent resolved: 'Jungfrauen' = Three Ladies."
            },
            {
              "id": "a1_s7_c23_l2",
              "original": "Eben als ich im Begriff war, meine Vögel abzugeben, sah ich einen Menschen vor mir, der sich Prinz nennen läßt.",
              "literal": "Just as I was about to hand over my birds, I saw a fellow in front of me who has himself called a prince.",
              "tokens": [
                {
                  "word": "Eben",
                  "lemma": "eben",
                  "pos": "adverb",
                  "meaning": "just (as)"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "im Begriff war",
                  "lemma": "Begriff",
                  "pos": "idiom",
                  "meaning": "was about to"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Vögel",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "birds"
                },
                {
                  "word": "abzugeben",
                  "lemma": "abgeben",
                  "pos": "verb",
                  "meaning": "to hand over"
                },
                {
                  "word": "sah",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw"
                },
                {
                  "word": "einen",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Menschen",
                  "lemma": "Mensch",
                  "pos": "noun",
                  "meaning": "man"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "nennen läßt",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "has himself called"
                }
              ],
              "grammarNote": "'im Begriff sein' is an idiom meaning 'to be on the point of / about to do something'."
            },
            {
              "id": "a1_s7_c23_l3",
              "original": "Dieser Prinz hat deine Mutter so eingenommen, daß sie ihm dein Bildniß schenkte, und ihm befahl, dich zu befreyen. – Sein Entschluß war so schnell, als seine Liebe zu dir.",
              "literal": "This prince won your mother over so completely that she gave him your portrait and ordered him to rescue you. His decision was as quick as his love for you.",
              "tokens": [
                {
                  "word": "Dieser",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "eingenommen",
                  "lemma": "einnehmen",
                  "pos": "verb",
                  "meaning": "won over"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "ihm",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "to him"
                },
                {
                  "word": "Bildniß",
                  "lemma": "Bildnis",
                  "pos": "noun",
                  "meaning": "portrait"
                },
                {
                  "word": "schenkte",
                  "lemma": "schenken",
                  "pos": "verb",
                  "meaning": "gave"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "befahl",
                  "lemma": "befehlen",
                  "pos": "verb",
                  "meaning": "ordered"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "befreyen",
                  "lemma": "befreien",
                  "pos": "verb",
                  "meaning": "to rescue"
                },
                {
                  "word": "Sein",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "Entschluß",
                  "lemma": "Entschluss",
                  "pos": "noun",
                  "meaning": "decision"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "schnell",
                  "lemma": "schnell",
                  "pos": "adjective",
                  "meaning": "quick"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                }
              ],
              "grammarNote": "Consecutive result clause: 'so eingenommen, daß...'. Antecedents resolved: 'ihm' = Tamino, 'deine Mutter' = Queen of the Night, 'dich/dir' = Pamina."
            }
          ]
        },
        {
          "id": "a1_s7_c24",
          "speaker": "Pamina",
          "stageDirection": "freudig",
          "stageDirectionTranslation": "joyfully",
          "lines": [
            {
              "id": "a1_s7_c24_l1",
              "original": "Liebe? Er liebt mich also?",
              "literal": "Love? So he loves me?",
              "tokens": [
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "liebt",
                  "lemma": "lieben",
                  "pos": "verb",
                  "meaning": "loves"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "particle",
                  "meaning": "so"
                }
              ]
            },
            {
              "id": "a1_s7_c24_l2",
              "original": "O sage mir das noch ein Mahl, ich höre das Wort Liebe gar zu gerne.",
              "literal": "Oh, tell me that again; I just love hearing the word 'love.'",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "sage",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "noch ein Mahl",
                  "lemma": "einmal",
                  "pos": "adverb",
                  "meaning": "once more (archaic spelling of noch einmal)"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "höre",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "hear"
                },
                {
                  "word": "Wort",
                  "lemma": "Wort",
                  "pos": "noun",
                  "meaning": "word"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "gar zu gerne",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "all too gladly"
                }
              ],
              "grammarNote": "Archaic spelling 'ein Mahl'. Intensive adverbial combination 'gar zu gerne'."
            }
          ]
        },
        {
          "id": "a1_s7_c25",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c25_l1",
              "original": "Das glaube ich dir ohne zu schwören; bist ja ein Fräulenbild. – Wo blieb ich denn?",
              "literal": "I believe you without needing you to swear it; you're a young lady, after all. Where was I?",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "glaube",
                  "lemma": "glauben",
                  "pos": "verb",
                  "meaning": "believe"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "ohne zu schwören",
                  "lemma": "schwören",
                  "pos": "idiom",
                  "meaning": "without an oath"
                },
                {
                  "word": "bist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Fräulenbild",
                  "lemma": "Fräuleinbild",
                  "pos": "noun",
                  "meaning": "young lady"
                },
                {
                  "word": "Wo blieb ich denn",
                  "lemma": "bleiben",
                  "pos": "idiom",
                  "meaning": "where was I?"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in questions)"
                }
              ],
              "grammarNote": "'Wo blieb ich denn?' is a casual idiom meaning 'Where was I?' or 'Where did I leave off?' (literally: 'Where did I remain then?')."
            }
          ]
        },
        {
          "id": "a1_s7_c26",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c26_l1",
              "original": "Bey der Liebe.",
              "literal": "At love.",
              "tokens": [
                {
                  "word": "Bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "at"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                }
              ],
              "grammarNote": "'Bey der Liebe' denotes the point in conversation: 'At the subject of love'."
            }
          ]
        },
        {
          "id": "a1_s7_c27",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c27_l1",
              "original": "Richtig, bey der Liebe! – Das nenn' ich Gedächtniß haben –",
              "literal": "Right, at love! Now that's what I call a good memory—",
              "tokens": [
                {
                  "word": "Richtig",
                  "lemma": "richtig",
                  "pos": "adverb",
                  "meaning": "right"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bey",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "at"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "nenn'",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "call"
                },
                {
                  "word": "Gedächtniß",
                  "lemma": "Gedächtnis",
                  "pos": "noun",
                  "meaning": "memory (archaic spelling with -ß)"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                }
              ],
              "grammarNote": "Colloquial exclamation: 'Das nenn' ich Gedächtnis haben' = 'Now that's what I call a good memory!'"
            },
            {
              "id": "a1_s7_c27_l2",
              "original": "Kurz also, diese große Liebe zu dir war der Peitschenstreich, um unsre Füße in schnellen Gang zu bringen;",
              "literal": "In short, then, this great love for you was the spur that got our feet moving fast;",
              "tokens": [
                {
                  "word": "Kurz also",
                  "lemma": "kurz",
                  "pos": "adverb",
                  "meaning": "in short"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "große",
                  "lemma": "groß",
                  "pos": "adjective",
                  "meaning": "great"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Peitschenstreich",
                  "lemma": "Peitschenstreich",
                  "pos": "noun",
                  "meaning": "driving spur"
                },
                {
                  "word": "um",
                  "lemma": "um",
                  "pos": "conjunction",
                  "meaning": "in order"
                },
                {
                  "word": "unsre",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Füße",
                  "lemma": "Fuß",
                  "pos": "noun",
                  "meaning": "feet"
                },
                {
                  "word": "in schnellen Gang",
                  "lemma": "Gang",
                  "pos": "idiom",
                  "meaning": "moving fast"
                },
                {
                  "word": "bringen",
                  "lemma": "bringen",
                  "pos": "verb",
                  "meaning": "get moving"
                }
              ],
              "grammarNote": "'der Peitschenstreich' is used idiomatically here as the catalyst or spur that set them running."
            },
            {
              "id": "a1_s7_c27_l3",
              "original": "nun sind wir hier, dir tausend schöne und angenehme Sachen zu sagen; dich in unsre Arme zu nehmen, und wenn es möglich ist, eben so schnell, wo nicht schneller als hierher, in den Pallast deiner Mutter zu eilen.",
              "literal": "now we're here to say a thousand sweet, pleasant things to you, to take you in our arms, and, if possible, rush back to your mother's palace just as fast as we came, if not faster.",
              "tokens": [
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "tausend",
                  "lemma": "tausend",
                  "pos": "adjective",
                  "meaning": "a thousand"
                },
                {
                  "word": "schöne",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "sweet"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "angenehme",
                  "lemma": "angenehm",
                  "pos": "adjective",
                  "meaning": "pleasant"
                },
                {
                  "word": "Sachen",
                  "lemma": "Sache",
                  "pos": "noun",
                  "meaning": "things"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "sagen",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "say"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "unsre",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Arme",
                  "lemma": "Arm",
                  "pos": "noun",
                  "meaning": "arms"
                },
                {
                  "word": "nehmen",
                  "lemma": "nehmen",
                  "pos": "verb",
                  "meaning": "take"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "möglich",
                  "lemma": "möglich",
                  "pos": "adjective",
                  "meaning": "possible"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "eben",
                  "lemma": "eben",
                  "pos": "adverb",
                  "meaning": "just (as)"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "as"
                },
                {
                  "word": "schnell",
                  "lemma": "schnell",
                  "pos": "adverb",
                  "meaning": "fast"
                },
                {
                  "word": "wo nicht",
                  "lemma": "wo nicht",
                  "pos": "conjunction",
                  "meaning": "if not (archaic for 'wenn nicht')"
                },
                {
                  "word": "schneller",
                  "lemma": "schnell",
                  "pos": "adverb",
                  "meaning": "faster"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "as"
                },
                {
                  "word": "hierher",
                  "lemma": "hierher",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Pallast",
                  "lemma": "Palast",
                  "pos": "noun",
                  "meaning": "palace"
                },
                {
                  "word": "deiner",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                },
                {
                  "word": "eilen",
                  "lemma": "eilen",
                  "pos": "verb",
                  "meaning": "to rush"
                }
              ],
              "grammarNote": "Series of coordinated purpose infinitives ('zu sagen', 'zu nehmen', 'zu eilen'). Archaic spelling 'Pallast'."
            }
          ]
        },
        {
          "id": "a1_s7_c28",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c28_l1",
              "original": "Das ist alles sehr schön gesagt; aber lieber Freund!",
              "literal": "That's all very nicely said; but dear friend,",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "alles",
                  "lemma": "all",
                  "pos": "pronoun",
                  "meaning": "everything"
                },
                {
                  "word": "sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                },
                {
                  "word": "schön gesagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "beautifully said"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "lieber Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "dear friend"
                }
              ]
            },
            {
              "id": "a1_s7_c28_l2",
              "original": "wenn der unbekannte Jüngling oder Prinz, wie er sich nennt, Liebe für mich fühlt, warum säumt er so lange, mich von meinen Fesseln zu befreyen? –",
              "literal": "if this unknown young man, or prince as he calls himself, feels love for me, why is he taking so long to free me from my chains?",
              "tokens": [
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "unbekannte",
                  "lemma": "unbekannt",
                  "pos": "adjective",
                  "meaning": "unknown"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "nennt",
                  "lemma": "nennen",
                  "pos": "verb",
                  "meaning": "calls"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "fühlt",
                  "lemma": "fühlen",
                  "pos": "verb",
                  "meaning": "feels"
                },
                {
                  "word": "warum",
                  "lemma": "warum",
                  "pos": "adverb",
                  "meaning": "why"
                },
                {
                  "word": "säumt",
                  "lemma": "säumen",
                  "pos": "verb",
                  "meaning": "delays"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "lange",
                  "lemma": "lange",
                  "pos": "adverb",
                  "meaning": "long"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "meinen",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Fesseln",
                  "lemma": "Fessel",
                  "pos": "noun",
                  "meaning": "chains"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "befreyen",
                  "lemma": "befreien",
                  "pos": "verb",
                  "meaning": "to free"
                }
              ],
              "grammarNote": "Pamina asks: 'If he feels love for me, why does he delay in saving me?'"
            }
          ]
        },
        {
          "id": "a1_s7_c29",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c29_l1",
              "original": "Da steckt eben der Hacken. –",
              "literal": "That's just the catch.",
              "tokens": [
                {
                  "word": "Da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "steckt",
                  "lemma": "stecken",
                  "pos": "verb",
                  "meaning": "is (the catch)"
                },
                {
                  "word": "eben",
                  "lemma": "eben",
                  "pos": "particle",
                  "meaning": "just (modal)"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Hacken",
                  "lemma": "Haken",
                  "pos": "noun",
                  "meaning": "catch (archaic spelling)"
                }
              ],
              "grammarNote": "'Da steckt der Haken' is an idiom meaning 'That's the catch!' or 'There's the rub!' (literally: 'There sticks the hook')."
            },
            {
              "id": "a1_s7_c29_l2",
              "original": "Wie wir von den Jungfrauen Abschied nahmen, so sagten sie uns, drey holde Knaben würden unsre Wegweiser seyn, sie würden uns belehren, wie und auf was Art wir handeln sollen.",
              "literal": "When we said goodbye to the young ladies, they told us three sweet boys would be our guides and instruct us on how and in what way we should act.",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Jungfrauen",
                  "lemma": "Jungfrau",
                  "pos": "noun",
                  "meaning": "young ladies"
                },
                {
                  "word": "Abschied nahmen",
                  "lemma": "Abschied",
                  "pos": "idiom",
                  "meaning": "said goodbye"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "sagten",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "told"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "drey",
                  "lemma": "drei",
                  "pos": "adjective",
                  "meaning": "three"
                },
                {
                  "word": "holde Knaben",
                  "lemma": "Knabe",
                  "pos": "noun",
                  "meaning": "lovely boys [Three Boys]"
                },
                {
                  "word": "würden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "unsre",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Wegweiser",
                  "lemma": "Wegweiser",
                  "pos": "noun",
                  "meaning": "guides"
                },
                {
                  "word": "seyn",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "belehren",
                  "lemma": "belehren",
                  "pos": "verb",
                  "meaning": "to instruct"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "auf was Art",
                  "lemma": "Art",
                  "pos": "idiom",
                  "meaning": "in what way"
                },
                {
                  "word": "handeln",
                  "lemma": "handeln",
                  "pos": "verb",
                  "meaning": "act"
                },
                {
                  "word": "sollen",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                }
              ],
              "grammarNote": "Reported indirect speech using subjunctive II 'würden ... seyn' and 'würden ... belehren'. Antecedents resolved: 'Jungfrauen' = Three Ladies, 'Knaben' = Three Boys."
            }
          ]
        },
        {
          "id": "a1_s7_c30",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c30_l1",
              "original": "Sie lehrten euch?",
              "literal": "They instructed you?",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "lehrten",
                  "lemma": "lehren",
                  "pos": "verb",
                  "meaning": "instructed"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c31",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c31_l1",
              "original": "Nichts lehrten sie uns, denn wir haben keinen gesehen.",
              "literal": "They didn't teach us a thing, because we haven't seen a single one.",
              "tokens": [
                {
                  "word": "Nichts",
                  "lemma": "nichts",
                  "pos": "pronoun",
                  "meaning": "nothing"
                },
                {
                  "word": "lehrten",
                  "lemma": "lehren",
                  "pos": "verb",
                  "meaning": "taught"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "keinen",
                  "lemma": "keiner",
                  "pos": "pronoun",
                  "meaning": "none"
                },
                {
                  "word": "gesehen",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "seen"
                }
              ],
              "grammarNote": "Papageno explains: 'Nothing did they teach us except to drink and eat'. The word 'denn' (for / because) connects clauses without changing normal word order."
            },
            {
              "id": "a1_s7_c31_l2",
              "original": "Zur Sicherheit also war der Prinz so fein, mich voraus zu schicken, um dir unsre Ankunft anzukündigen. –",
              "literal": "So to be safe, the prince was clever enough to send me ahead to announce our arrival to you.",
              "tokens": [
                {
                  "word": "Zur Sicherheit",
                  "lemma": "Sicherheit",
                  "pos": "idiom",
                  "meaning": "to be safe"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "war",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "was"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Prinz",
                  "lemma": "Prinz",
                  "pos": "noun",
                  "meaning": "prince"
                },
                {
                  "word": "so fein",
                  "lemma": "fein",
                  "pos": "adjective",
                  "meaning": "so clever"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "voraus zu schicken",
                  "lemma": "vorausschicken",
                  "pos": "verb",
                  "meaning": "to send ahead (separable verb)"
                },
                {
                  "word": "um",
                  "lemma": "um",
                  "pos": "conjunction",
                  "meaning": "in order"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "unsre",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Ankunft",
                  "lemma": "Ankunft",
                  "pos": "noun",
                  "meaning": "arrival"
                },
                {
                  "word": "anzukündigen",
                  "lemma": "ankündigen",
                  "pos": "verb",
                  "meaning": "to announce"
                }
              ],
              "grammarNote": "'so fein sein' is an idiom meaning 'to be considerate / tactful enough' to do something."
            }
          ]
        },
        {
          "id": "a1_s7_c32",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c32_l1",
              "original": "Freund, du hast viel gewagt! – Wenn Sarastro dich hier erblicken sollte. – –",
              "literal": "Friend, you've risked a lot! If Sarastro should spot you here—",
              "tokens": [
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "pronoun",
                  "meaning": "a lot"
                },
                {
                  "word": "gewagt",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "risked"
                },
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "erblicken",
                  "lemma": "erblicken",
                  "pos": "verb",
                  "meaning": "spot"
                },
                {
                  "word": "sollte",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                }
              ],
              "grammarNote": "Aposiopesis: Pamina breaks off the conditional sentence in terror ('Wenn Sarastro dich hier erblicken sollte...')."
            }
          ]
        },
        {
          "id": "a1_s7_c33",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c33_l1",
              "original": "So wird mir meine Rückreise erspart – Das kann ich mir denken.",
              "literal": "Then I'll be spared the trip back—I can imagine.",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will be"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Rückreise",
                  "lemma": "Rückreise",
                  "pos": "noun",
                  "meaning": "return journey"
                },
                {
                  "word": "erspart",
                  "lemma": "ersparen",
                  "pos": "verb",
                  "meaning": "spared"
                },
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "kann ich mir denken",
                  "lemma": "denken",
                  "pos": "idiom",
                  "meaning": "I can imagine"
                }
              ],
              "grammarNote": "'Das kann ich mir denken' is an idiom meaning 'I can well imagine that!'."
            }
          ]
        },
        {
          "id": "a1_s7_c34",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c34_l1",
              "original": "Dein martervoller Tod würde ohne Grenzen seyn.",
              "literal": "Your agonizing death would know no bounds.",
              "tokens": [
                {
                  "word": "Dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "martervoller",
                  "lemma": "martervoll",
                  "pos": "adjective",
                  "meaning": "agonizing"
                },
                {
                  "word": "Tod",
                  "lemma": "Tod",
                  "pos": "noun",
                  "meaning": "death"
                },
                {
                  "word": "würde",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "ohne Grenzen",
                  "lemma": "Grenze",
                  "pos": "idiom",
                  "meaning": "without bounds"
                },
                {
                  "word": "seyn",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "to be (archaic spelling)"
                }
              ],
              "grammarNote": "Subjunctive II conditional predicate 'würde ohne Grenzen seyn'."
            }
          ]
        },
        {
          "id": "a1_s7_c35",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c35_l1",
              "original": "Um diesem auszuweichen, so gehen wir lieber bey Zeiten.",
              "literal": "To avoid that, we'd better leave while we still can.",
              "tokens": [
                {
                  "word": "Um",
                  "lemma": "um",
                  "pos": "conjunction",
                  "meaning": "in order"
                },
                {
                  "word": "diesem",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "auszuweichen",
                  "lemma": "ausweichen",
                  "pos": "verb",
                  "meaning": "to avoid"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "gehen",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "leave"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "lieber",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "rather"
                },
                {
                  "word": "bey Zeiten",
                  "lemma": "Zeiten",
                  "pos": "idiom",
                  "meaning": "in good time"
                }
              ],
              "grammarNote": "'bei Zeiten' is an idiom meaning 'in good time' or 'before it is too late'."
            }
          ]
        },
        {
          "id": "a1_s7_c36",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c36_l1",
              "original": "Wie hoch mag wohl die Sonne seyn?",
              "literal": "How high in the sky do you think the sun is?",
              "tokens": [
                {
                  "word": "Wie hoch",
                  "lemma": "hoch",
                  "pos": "adverb",
                  "meaning": "how high"
                },
                {
                  "word": "mag",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "may"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "do you think (modal)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Sonne",
                  "lemma": "Sonne",
                  "pos": "noun",
                  "meaning": "sun"
                },
                {
                  "word": "seyn",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                }
              ],
              "grammarNote": "Modal phrase 'mag wohl' expressing conjecture about the time of day."
            }
          ]
        },
        {
          "id": "a1_s7_c37",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c37_l1",
              "original": "Bald gegen Mittag.",
              "literal": "Almost noon.",
              "tokens": [
                {
                  "word": "Bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "almost"
                },
                {
                  "word": "gegen Mittag",
                  "lemma": "Mittag",
                  "pos": "noun",
                  "meaning": "around noon"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c38",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c38_l1",
              "original": "So haben wir keine Minute zu versäumen. –",
              "literal": "Then we don't have a minute to lose.",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "keine",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "Minute",
                  "lemma": "Minute",
                  "pos": "noun",
                  "meaning": "minute (moment of time)"
                },
                {
                  "word": "zu versäumen",
                  "lemma": "versäumen",
                  "pos": "verb",
                  "meaning": "to lose"
                }
              ],
              "grammarNote": "Modal infinitive construction 'haben ... zu versäumen' expressing obligation/urgency."
            },
            {
              "id": "a1_s7_c38_l2",
              "original": "Um diese Zeit kommt Sarastro gewöhnlich von der Jagd zurück.",
              "literal": "Around this time Sarastro usually comes back from hunting.",
              "tokens": [
                {
                  "word": "Um",
                  "lemma": "um",
                  "pos": "preposition",
                  "meaning": "around"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Zeit",
                  "lemma": "Zeit",
                  "pos": "noun",
                  "meaning": "time"
                },
                {
                  "word": "kommt",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "comes"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "gewöhnlich",
                  "lemma": "gewöhnlich",
                  "pos": "adverb",
                  "meaning": "usually"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Jagd",
                  "lemma": "Jagd",
                  "pos": "noun",
                  "meaning": "hunt"
                },
                {
                  "word": "zurück",
                  "lemma": "zurückkommen",
                  "pos": "verb",
                  "meaning": "back (separable prefix)"
                }
              ],
              "grammarNote": "Separable verb 'zurückkommen' with prefix 'zurück' at the end of the clause."
            }
          ]
        },
        {
          "id": "a1_s7_c39",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c39_l1",
              "original": "Sarastro ist also nicht zu Hause? – Pah! da haben wir gewonnenes Spiel! –",
              "literal": "So Sarastro isn't home? Ha! Then we have it made!",
              "tokens": [
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "zu Hause",
                  "lemma": "Haus",
                  "pos": "idiom",
                  "meaning": "at home"
                },
                {
                  "word": "Pah",
                  "lemma": "pah",
                  "pos": "interjection",
                  "meaning": "bah!"
                },
                {
                  "word": "da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "gewonnenes Spiel",
                  "lemma": "Spiel",
                  "pos": "idiom",
                  "meaning": "won the day (easy victory)"
                }
              ],
              "grammarNote": "'gewonnenes Spiel haben' is an idiom meaning 'to have won the day' or 'to have an easy victory' (literally: 'to have a won game')."
            },
            {
              "id": "a1_s7_c39_l2",
              "original": "Komm, schönes Fräulenbild! du wirst Augen machen, wenn du den schönen Jüngling erblickst.",
              "literal": "Come along, pretty young lady! Your eyes will pop when you see this handsome young man.",
              "tokens": [
                {
                  "word": "Komm",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "Come on"
                },
                {
                  "word": "schönes",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "pretty"
                },
                {
                  "word": "Fräulenbild",
                  "lemma": "Fräuleinbild",
                  "pos": "noun",
                  "meaning": "young lady"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wirst",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "Augen machen",
                  "lemma": "Auge",
                  "pos": "idiom",
                  "meaning": "be astonished (lit. make eyes)"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "schönen Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "handsome youth [Tamino]"
                },
                {
                  "word": "erblickst",
                  "lemma": "erblicken",
                  "pos": "verb",
                  "meaning": "see"
                }
              ],
              "grammarNote": "'Augen machen' is a colorful German idiom meaning 'to open your eyes wide in wonder / to be amazed' (literally: 'to make eyes')."
            }
          ]
        },
        {
          "id": "a1_s7_c40",
          "speaker": "Pamina",
          "stageDirection": "Sie gehen, Pamina kehrt um.",
          "stageDirectionTranslation": "They start to leave; Pamina turns back.",
          "lines": [
            {
              "id": "a1_s7_c40_l1",
              "original": "Wohl denn! es sey gewagt!",
              "literal": "All right then! Let's risk it!",
              "tokens": [
                {
                  "word": "Wohl denn",
                  "lemma": "wohl denn",
                  "pos": "interjection",
                  "meaning": "well then"
                },
                {
                  "word": "Wohl",
                  "lemma": "wohl",
                  "pos": "adverb",
                  "meaning": "well (in 'wohl denn': well then)"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in 'wohl denn')"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "sey gewagt",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "let's risk it"
                }
              ],
              "grammarNote": "Papageno takes courage: 'Let it be risked!' (Here goes nothing!)."
            },
            {
              "id": "a1_s7_c40_l2",
              "original": "Aber wenn dieß ein Fallstrick wäre – wenn dieser nun ein böser Geist von Sarastros Gefolge wäre?",
              "literal": "Wait—what if this is a trap—what if he's really an evil spirit from Sarastro's retinue?",
              "tokens": [
                {
                  "word": "Aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "dieß",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Fallstrick",
                  "lemma": "Fallstrick",
                  "pos": "noun",
                  "meaning": "trap"
                },
                {
                  "word": "wäre",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "dieser",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "böser Geist",
                  "lemma": "Geist",
                  "pos": "noun",
                  "meaning": "evil spirit"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "Sarastros",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro's"
                },
                {
                  "word": "Gefolge",
                  "lemma": "Gefolge",
                  "pos": "noun",
                  "meaning": "retinue"
                }
              ],
              "grammarNote": "Hypothetical condition in subjunctive II 'wäre'. Archaic spelling 'dieß'. Antecedent resolved: 'dieser' = Papageno."
            }
          ]
        },
        {
          "id": "a1_s7_c41",
          "speaker": "Papageno",
          "stageDirection": "Sieht ihn bedenklich an. Papageno erwidert.",
          "stageDirectionTranslation": "Looks at him suspiciously. Papageno replies.",
          "lines": [
            {
              "id": "a1_s7_c41_l1",
              "original": "Ich ein böser Geist? – Wo denkt ihr hin, Fräulenbild? – Ich bin der beste Geist von der Welt.",
              "literal": "Me, an evil spirit? What are you thinking, young lady? I'm the best spirit in the world.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "böser",
                  "lemma": "böse",
                  "pos": "adjective",
                  "meaning": "evil"
                },
                {
                  "word": "Geist",
                  "lemma": "Geist",
                  "pos": "noun",
                  "meaning": "spirit"
                },
                {
                  "word": "Wo denkt ihr hin",
                  "lemma": "denken",
                  "pos": "idiom",
                  "meaning": "Where are you thinking?"
                },
                {
                  "word": "Fräulenbild",
                  "lemma": "Fräuleinbild",
                  "pos": "noun",
                  "meaning": "young lady"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "beste",
                  "lemma": "gut",
                  "pos": "adjective",
                  "meaning": "best (superlative)"
                },
                {
                  "word": "von der Welt",
                  "lemma": "Welt",
                  "pos": "idiom",
                  "meaning": "in the world"
                }
              ],
              "grammarNote": "'Wo denkt ihr hin?' is an idiom expressing humorous shock or indignation: 'What on earth are you thinking?' or 'Whatever gave you that idea?' (literally: 'Where do you think to?')."
            }
          ]
        },
        {
          "id": "a1_s7_c42",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c42_l1",
              "original": "Doch nein; das Bild hier überzeugt mich, daß ich nicht getäuscht bin;",
              "literal": "Still, no; this portrait convinces me I'm not being tricked;",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "still"
                },
                {
                  "word": "nein",
                  "lemma": "nein",
                  "pos": "particle",
                  "meaning": "no"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Bild",
                  "lemma": "Bild",
                  "pos": "noun",
                  "meaning": "portrait"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "überzeugt",
                  "lemma": "überzeugen",
                  "pos": "verb",
                  "meaning": "convinces"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "getäuscht",
                  "lemma": "täuschen",
                  "pos": "verb",
                  "meaning": "deceived"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                }
              ],
              "grammarNote": "Stative passive with 'sein': 'nicht getäuscht bin'."
            },
            {
              "id": "a1_s7_c42_l2",
              "original": "Es kommt von den Händen meiner zärtlichsten Mutter.",
              "literal": "it comes from the hands of my most loving mother.",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "kommt",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "comes"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Händen",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "hands"
                },
                {
                  "word": "meiner",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "zärtlichsten",
                  "lemma": "zärtlich",
                  "pos": "adjective",
                  "meaning": "most loving"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                }
              ],
              "grammarNote": "Superlative genitive 'meiner zärtlichsten Mutter' (referring to the Queen of the Night). Antecedent resolved: 'Es' = das Bild."
            }
          ]
        },
        {
          "id": "a1_s7_c43",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c43_l1",
              "original": "Schön's Fräulenbild, wenn dir wieder ein so böser Verdacht aufsteigen sollte, daß ich dich betrügen wollte,",
              "literal": "Pretty young lady, if an ugly suspicion ever creeps into your mind again that I wanted to deceive you,",
              "tokens": [
                {
                  "word": "Schön's",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "pretty (schönes)"
                },
                {
                  "word": "Fräulenbild",
                  "lemma": "Fräuleinbild",
                  "pos": "noun",
                  "meaning": "young lady"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "wieder",
                  "lemma": "wieder",
                  "pos": "adverb",
                  "meaning": "again"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "böser",
                  "lemma": "böse",
                  "pos": "adjective",
                  "meaning": "ugly"
                },
                {
                  "word": "Verdacht",
                  "lemma": "Verdacht",
                  "pos": "noun",
                  "meaning": "suspicion"
                },
                {
                  "word": "aufsteigen",
                  "lemma": "aufsteigen",
                  "pos": "verb",
                  "meaning": "arise"
                },
                {
                  "word": "sollte",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "betrügen",
                  "lemma": "betrügen",
                  "pos": "verb",
                  "meaning": "to deceive"
                },
                {
                  "word": "wollte",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "wanted"
                }
              ],
              "grammarNote": "Contraction 'Schön's' for 'Schönes Fräulenbild'. Subjunctive II conditional clause."
            },
            {
              "id": "a1_s7_c43_l2",
              "original": "so denke nur fleißig an die Liebe, und jeder böse Argwohn wird schwinden.",
              "literal": "just think hard about love, and every dark suspicion will vanish.",
              "tokens": [
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "denke",
                  "lemma": "denken",
                  "pos": "verb",
                  "meaning": "think"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just"
                },
                {
                  "word": "fleißig",
                  "lemma": "fleißig",
                  "pos": "adverb",
                  "meaning": "hard (earnestly)"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "about"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "jeder",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "böse",
                  "lemma": "böse",
                  "pos": "adjective",
                  "meaning": "dark"
                },
                {
                  "word": "Argwohn",
                  "lemma": "Argwohn",
                  "pos": "noun",
                  "meaning": "suspicion"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "schwinden",
                  "lemma": "schwinden",
                  "pos": "verb",
                  "meaning": "to vanish"
                }
              ],
              "grammarNote": "Imperative apodosis 'so denke nur fleißig an die Liebe' followed by future coordinate clause 'wird schwinden'."
            }
          ]
        },
        {
          "id": "a1_s7_c44",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c44_l1",
              "original": "Freund, vergieb! vergieb! wenn ich dich beleidigte.",
              "literal": "Friend, forgive me! Forgive me if I offended you.",
              "tokens": [
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "vergieb",
                  "lemma": "vergeben",
                  "pos": "verb",
                  "meaning": "forgive"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "beleidigte",
                  "lemma": "beleidigen",
                  "pos": "verb",
                  "meaning": "offended"
                }
              ],
              "grammarNote": "Archaic spelling 'vergieb' for modern 'vergib'."
            },
            {
              "id": "a1_s7_c44_l2",
              "original": "Du hast ein gefühlvolles Herz, das sehe ich in jedem deiner Züge.",
              "literal": "You have a tender heart; I can see it in every line of your face.",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "gefühlvolles",
                  "lemma": "gefühlvoll",
                  "pos": "adjective",
                  "meaning": "tender"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "sehe",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "jedem",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "deiner",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Züge",
                  "lemma": "Zug",
                  "pos": "noun",
                  "meaning": "features"
                }
              ],
              "grammarNote": "Pamina warmly observes: 'That I can see in your kind heart'."
            }
          ]
        },
        {
          "id": "a1_s7_c45",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c45_l1",
              "original": "Ach freylich hab' ich ein gefühlvolles Herz – aber was nützt mich das alles? –",
              "literal": "Ah, of course I have a tender heart—but what good does all that do me?",
              "tokens": [
                {
                  "word": "Ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "freylich",
                  "lemma": "freilich",
                  "pos": "adverb",
                  "meaning": "of course"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "gefühlvolles",
                  "lemma": "gefühlvoll",
                  "pos": "adjective",
                  "meaning": "tender"
                },
                {
                  "word": "Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "aber",
                  "lemma": "aber",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "nützt",
                  "lemma": "nützen",
                  "pos": "verb",
                  "meaning": "does good (helps)"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "alles",
                  "lemma": "all",
                  "pos": "pronoun",
                  "meaning": "everything"
                }
              ],
              "grammarNote": "Archaic spelling 'freylich'. Older Austrian/southern syntax construed 'nützen' with the accusative 'mich' rather than dative 'mir'."
            },
            {
              "id": "a1_s7_c45_l2",
              "original": "Ich möchte mir oft alle meine Federn ausrupfen, wenn ich bedenke, daß Papageno noch keine Papagena hat.",
              "literal": "Often I'd like to pluck out all my feathers when I think about how Papageno still doesn't have a Papagena.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "möchte",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "would like"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "oft",
                  "lemma": "oft",
                  "pos": "adverb",
                  "meaning": "often"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Federn",
                  "lemma": "Feder",
                  "pos": "noun",
                  "meaning": "feathers"
                },
                {
                  "word": "ausrupfen",
                  "lemma": "ausrupfen",
                  "pos": "verb",
                  "meaning": "to pluck out"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "bedenke",
                  "lemma": "bedenken",
                  "pos": "verb",
                  "meaning": "think about"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "Papageno",
                  "lemma": "Papageno",
                  "pos": "noun",
                  "meaning": "Papageno"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                },
                {
                  "word": "keine",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "Papagena",
                  "lemma": "Papagena",
                  "pos": "noun",
                  "meaning": "Papagena"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                }
              ],
              "grammarNote": "Subjunctive II of wish 'möchte ... ausrupfen' with dative reflexive 'mir'. Papageno yearns for a feathered female mate ('Papagena')."
            }
          ]
        },
        {
          "id": "a1_s7_c46",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c46_l1",
              "original": "Armer Mann! du hast also noch kein Weib?",
              "literal": "Poor man! So you don't have a wife yet?",
              "tokens": [
                {
                  "word": "Armer",
                  "lemma": "arm",
                  "pos": "adjective",
                  "meaning": "poor"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "hast",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "yet"
                },
                {
                  "word": "kein",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "wife (historical standard German for spouse)"
                }
              ],
              "grammarNote": "Historical German usage: 'Weib' in 1791 was the neutral and respectful word for 'wife / woman'."
            }
          ]
        },
        {
          "id": "a1_s7_c47",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c47_l1",
              "original": "Nicht einmahl ein Mädchen, viel weniger ein Weib! – Ja das ist betrübt! –",
              "literal": "Not even a girlfriend, much less a wife! Yes, it's depressing!",
              "tokens": [
                {
                  "word": "Nicht einmahl",
                  "lemma": "nicht einmal",
                  "pos": "adverb",
                  "meaning": "not even (archaic spelling)"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Mädchen",
                  "lemma": "Mädchen",
                  "pos": "noun",
                  "meaning": "girl"
                },
                {
                  "word": "viel weniger",
                  "lemma": "wenig",
                  "pos": "adverb",
                  "meaning": "much less"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "wife"
                },
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "betrübt",
                  "lemma": "betrüben",
                  "pos": "verb",
                  "meaning": "depressing",
                  "notes": "Past participle describing the completed action."
                }
              ],
              "grammarNote": "Archaic spelling 'einmahl' for modern 'einmal'."
            },
            {
              "id": "a1_s7_c47_l2",
              "original": "Und unser einer hat doch auch bisweilen seine lustigen Stunden, wo man gern gesellschaftliche Unterhaltung haben möcht'. –",
              "literal": "And someone like me has his cheerful moments too, when you'd really like some pleasant company.",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "unser einer",
                  "lemma": "unsereiner",
                  "pos": "pronoun",
                  "meaning": "someone like me"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "bisweilen",
                  "lemma": "bisweilen",
                  "pos": "adverb",
                  "meaning": "at times"
                },
                {
                  "word": "seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "his"
                },
                {
                  "word": "lustigen",
                  "lemma": "lustig",
                  "pos": "adjective",
                  "meaning": "cheerful"
                },
                {
                  "word": "Stunden",
                  "lemma": "Stunde",
                  "pos": "noun",
                  "meaning": "moments"
                },
                {
                  "word": "wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "gern",
                  "lemma": "gern",
                  "pos": "adverb",
                  "meaning": "gladly"
                },
                {
                  "word": "gesellschaftliche",
                  "lemma": "gesellschaftlich",
                  "pos": "adjective",
                  "meaning": "social"
                },
                {
                  "word": "Unterhaltung",
                  "lemma": "Unterhaltung",
                  "pos": "noun",
                  "meaning": "company"
                },
                {
                  "word": "haben",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "möcht'",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "would like"
                }
              ],
              "grammarNote": "'Unser einer' is a friendly idiom meaning 'a fellow like me' or 'folks like us'. 'Möcht'' is a spoken contraction of 'möchte' (would like)."
            }
          ]
        },
        {
          "id": "a1_s7_c48",
          "speaker": "Pamina",
          "lines": [
            {
              "id": "a1_s7_c48_l1",
              "original": "Geduld Freund! der Himmel wird auch für dich sorgen;",
              "literal": "Be patient, friend! Heaven will look out for you too;",
              "tokens": [
                {
                  "word": "Geduld",
                  "lemma": "Geduld",
                  "pos": "noun",
                  "meaning": "patience"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Himmel",
                  "lemma": "Himmel",
                  "pos": "noun",
                  "meaning": "Heaven"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "sorgen",
                  "lemma": "sorgen",
                  "pos": "verb",
                  "meaning": "to look out (with 'für')"
                }
              ],
              "grammarNote": "'Der Himmel' (Heaven/Providence) functions as a personified divine agent: 'Heaven will provide'."
            },
            {
              "id": "a1_s7_c48_l2",
              "original": "er wird dir eine Freundinn schicken, ehe du dir's vermuthest. –",
              "literal": "it will send you a sweetheart before you know it.",
              "tokens": [
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Freundinn",
                  "lemma": "Freundin",
                  "pos": "noun",
                  "meaning": "sweetheart"
                },
                {
                  "word": "schicken",
                  "lemma": "schicken",
                  "pos": "verb",
                  "meaning": "send"
                },
                {
                  "word": "ehe",
                  "lemma": "ehe",
                  "pos": "conjunction",
                  "meaning": "before"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "vermuthest",
                  "lemma": "vermuten",
                  "pos": "verb",
                  "meaning": "expect (know)"
                }
              ],
              "grammarNote": "Archaic spelling 'Freundinn' (feminine suffix '-inn') and 2nd-person singular verbal inflection 'vermuthest' (modern: 'vermutest'). Dative reflexive 'sich etwas vermuten'. Antecedents resolved: 'er' = der Himmel, 'Freundinn' = future mate [Papagena]."
            }
          ]
        },
        {
          "id": "a1_s7_c49",
          "speaker": "Papageno",
          "lines": [
            {
              "id": "a1_s7_c49_l1",
              "original": "Wenn er's nur bald schickte.",
              "literal": "If only it would send her soon!",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "er's",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "it her (es + sie)"
                },
                {
                  "word": "bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "schickte",
                  "lemma": "schicken",
                  "pos": "verb",
                  "meaning": "sent"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only (wish modal)"
                }
              ],
              "grammarNote": "Papageno makes a heartfelt wish: 'If only Heaven would soon send me a sweetheart!'"
            }
          ]
        },
        {
          "id": "a1_s7_c50",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c50_l1",
              "original": "Bei Männern, welche Liebe fühlen,",
              "literal": "In men who feel love,",
              "tokens": [
                {
                  "word": "Bei Männern",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "In men"
                },
                {
                  "word": "welche",
                  "lemma": "welcher",
                  "pos": "pronoun",
                  "meaning": "who (rel. pron.)"
                },
                {
                  "word": "Liebe fühlen",
                  "lemma": "fühlen",
                  "pos": "verb",
                  "meaning": "feel love"
                }
              ],
              "grammarNote": "Relative clause: verb 'fühlen' at end."
            },
            {
              "id": "a1_s7_c50_l2",
              "original": "fehlt auch ein gutes Herze nicht.",
              "literal": "a good heart is never lacking.",
              "tokens": [
                {
                  "word": "fehlt",
                  "lemma": "fehlen",
                  "pos": "verb",
                  "meaning": "is lacking (with nicht: is not lacking)"
                },
                {
                  "word": "auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "gutes",
                  "lemma": "gut",
                  "pos": "adjective",
                  "meaning": "good"
                },
                {
                  "word": "Herze",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ],
              "grammarNote": "Archaic noun form 'Herze' for standard modern 'Herz'."
            }
          ]
        },
        {
          "id": "a1_s7_c51",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c51_l1",
              "original": "Die süßen Triebe mitzufühlen,",
              "literal": "To share in those sweet urges",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "süßen Triebe",
                  "lemma": "Trieb",
                  "pos": "noun",
                  "meaning": "sweet urges"
                },
                {
                  "word": "mitzufühlen",
                  "lemma": "mitfühlen",
                  "pos": "verb",
                  "meaning": "to empathize"
                }
              ]
            },
            {
              "id": "a1_s7_c51_l2",
              "original": "ist dann der Weiber erste Pflicht.",
              "literal": "is then a woman's first duty.",
              "tokens": [
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "der Weiber",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "the women"
                },
                {
                  "word": "erste Pflicht",
                  "lemma": "Pflicht",
                  "pos": "noun",
                  "meaning": "first duty"
                }
              ],
              "grammarNote": "Pre-nominal genitive 'der Weiber erste Pflicht'."
            }
          ]
        },
        {
          "id": "a1_s7_c52",
          "speaker": "Both",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c52_l1",
              "original": "Wir wollen uns der Liebe freu'n,",
              "literal": "We want to delight in love;",
              "tokens": [
                {
                  "word": "Wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "wollen",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want to"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "der Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "of love"
                },
                {
                  "word": "freu'n",
                  "lemma": "sich freuen",
                  "pos": "verb",
                  "meaning": "delight in (reflexive)"
                }
              ],
              "grammarNote": "Genitive object with reflexive verb: 'sich einer Sache (Gen.) freuen'."
            },
            {
              "id": "a1_s7_c52_l2",
              "original": "wir leben durch die Lieb' allein.",
              "literal": "we live through love alone.",
              "tokens": [
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "leben",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "live"
                },
                {
                  "word": "durch die Lieb'",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "through love"
                },
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "adverb",
                  "meaning": "alone"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c53",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c53_l1",
              "original": "Die Lieb' versüßet jede Plage,",
              "literal": "Love sweetens every hardship;",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Lieb'",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "versüßet",
                  "lemma": "versüßen",
                  "pos": "verb",
                  "meaning": "sweetens (archaic -et ending)"
                },
                {
                  "word": "jede",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "Plage",
                  "lemma": "Plage",
                  "pos": "noun",
                  "meaning": "hardship"
                }
              ]
            },
            {
              "id": "a1_s7_c53_l2",
              "original": "ihr opfert jede Kreatur.",
              "literal": "every creature pays tribute to it.",
              "tokens": [
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it (love)"
                },
                {
                  "word": "opfert",
                  "lemma": "opfern",
                  "pos": "verb",
                  "meaning": "sacrifices"
                },
                {
                  "word": "jede Kreatur",
                  "lemma": "Kreatur",
                  "pos": "noun",
                  "meaning": "every creature"
                }
              ],
              "grammarNote": "Putting 'ihr' (to love) first emphasizes the tribute: 'to love we dedicate our existence'."
            }
          ]
        },
        {
          "id": "a1_s7_c54",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c54_l1",
              "original": "Sie würzet uns're Lebenstage,",
              "literal": "It seasons the days of our lives;",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "würzet",
                  "lemma": "würzen",
                  "pos": "verb",
                  "meaning": "seasons"
                },
                {
                  "word": "uns're",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Lebenstage",
                  "lemma": "Lebenstag",
                  "pos": "noun",
                  "meaning": "days of one's life"
                }
              ]
            },
            {
              "id": "a1_s7_c54_l2",
              "original": "sie wirkt im Kreise der Natur.",
              "literal": "it works throughout the cycle of nature.",
              "tokens": [
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "wirkt",
                  "lemma": "wirken",
                  "pos": "verb",
                  "meaning": "works"
                },
                {
                  "word": "im Kreise",
                  "lemma": "Kreis",
                  "pos": "noun",
                  "meaning": "in the cycle"
                },
                {
                  "word": "der Natur",
                  "lemma": "Natur",
                  "pos": "noun",
                  "meaning": "of nature"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s7_c55",
          "speaker": "Both",
          "pieceTitle": "Nr. 7: Duett",
          "lines": [
            {
              "id": "a1_s7_c55_l1",
              "original": "Ihr hoher Zweck zeigt deutlich an:",
              "literal": "Its high purpose shows clearly:",
              "tokens": [
                {
                  "word": "Ihr",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "its"
                },
                {
                  "word": "hoher",
                  "lemma": "hoch",
                  "pos": "adjective",
                  "meaning": "high"
                },
                {
                  "word": "Zweck",
                  "lemma": "Zweck",
                  "pos": "noun",
                  "meaning": "Purpose"
                },
                {
                  "word": "zeigt",
                  "lemma": "anzeigen",
                  "pos": "verb",
                  "meaning": "shows (with 'an')"
                },
                {
                  "word": "deutlich",
                  "lemma": "deutlich",
                  "pos": "adverb",
                  "meaning": "clearly"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "clearly shows"
                }
              ]
            },
            {
              "id": "a1_s7_c55_l2",
              "original": "nichts Edler's sei, als Weib und Mann.",
              "literal": "nothing is nobler than wife and husband.",
              "tokens": [
                {
                  "word": "nichts",
                  "lemma": "nichts",
                  "pos": "pronoun",
                  "meaning": "nothing"
                },
                {
                  "word": "Edler's",
                  "lemma": "edel",
                  "pos": "adjective",
                  "meaning": "nobler (neuter comparative)"
                },
                {
                  "word": "sei",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "als",
                  "lemma": "als",
                  "pos": "conjunction",
                  "meaning": "than"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "wife"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "husband"
                }
              ],
              "grammarNote": "Subjunctive I 'sei' used in reported evaluation ('that nothing is nobler...')."
            },
            {
              "id": "a1_s7_c55_l3",
              "original": "Mann und Weib, und Weib und Mann,",
              "literal": "Husband and wife, and wife and husband,",
              "tokens": [
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "husband"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "wife"
                }
              ]
            },
            {
              "id": "a1_s7_c55_l4",
              "original": "reichen an die Gottheit an.",
              "literal": "reach all the way to the divine.",
              "tokens": [
                {
                  "word": "reichen",
                  "lemma": "anreichen",
                  "pos": "verb",
                  "meaning": "reach up to (with an)"
                },
                {
                  "word": "an die Gottheit",
                  "lemma": "Gottheit",
                  "pos": "noun",
                  "meaning": "to the divine"
                }
              ],
              "grammarNote": "Separable verb 'anreichen an' = to touch / reach up to divinity."
            }
          ]
        }
      ]
    },
    {
      "sceneNumber": 8,
      "title": "Zum Ziele führt dich diese Bahn (Finale I)",
      "titleTranslation": "To the goal leads you this path (Finale I)",
      "originalDescription": "Ein heiliger Hain vor drei Pforten: der Weisheit, der Vernunft und der Natur. Sarastros Tempelbezirk.",
      "description": "A sacred grove in front of three doors: Wisdom, Reason, and Nature. Sarastro's temple grounds.",
      "cues": [
        {
          "id": "a1_s8_c1",
          "speaker": "Three Boys",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c1_l1",
              "original": "Zum Ziele führt dich diese Bahn,",
              "literal": "This path leads you to your goal,",
              "tokens": [
                {
                  "word": "Zum Ziele",
                  "lemma": "Ziel",
                  "pos": "noun",
                  "meaning": "to your goal"
                },
                {
                  "word": "führt",
                  "lemma": "führen",
                  "pos": "verb",
                  "meaning": "leads"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Bahn",
                  "lemma": "Bahn",
                  "pos": "noun",
                  "meaning": "path"
                }
              ],
              "grammarNote": "The Three Spirits declare: 'To your goal leads this path' (This path leads you straight to your goal)."
            },
            {
              "id": "a1_s8_c1_l2",
              "original": "doch mußt du Jüngling männlich siegen,",
              "literal": "but, young man, you must triumph like a man,",
              "tokens": [
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "mußt",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "männlich",
                  "lemma": "männlich",
                  "pos": "adverb",
                  "meaning": "like a man"
                },
                {
                  "word": "siegen",
                  "lemma": "siegen",
                  "pos": "verb",
                  "meaning": "to triumph"
                }
              ]
            },
            {
              "id": "a1_s8_c1_l3",
              "original": "drum höre uns're Lehre an:",
              "literal": "so listen closely to our teaching:",
              "tokens": [
                {
                  "word": "drum",
                  "lemma": "darum",
                  "pos": "adverb",
                  "meaning": "so (therefore)"
                },
                {
                  "word": "höre",
                  "lemma": "anhören",
                  "pos": "verb",
                  "meaning": "listen closely to (with an)"
                },
                {
                  "word": "uns're",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Lehre",
                  "lemma": "Lehre",
                  "pos": "noun",
                  "meaning": "teaching"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "closely"
                }
              ]
            },
            {
              "id": "a1_s8_c1_l4",
              "original": "Sei standhaft, duldsam, und verschwiegen! –",
              "literal": "be steadfast, patient, and discreet!",
              "tokens": [
                {
                  "word": "Sei",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "Be"
                },
                {
                  "word": "standhaft",
                  "lemma": "standhaft",
                  "pos": "adjective",
                  "meaning": "steadfast"
                },
                {
                  "word": "duldsam",
                  "lemma": "duldsam",
                  "pos": "adjective",
                  "meaning": "patient"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "verschwiegen",
                  "lemma": "verschwiegen",
                  "pos": "adjective",
                  "meaning": "discreet"
                }
              ],
              "grammarNote": "The three Masonic virtues demanded of initiates: steadfastness, patience, discretion."
            }
          ]
        },
        {
          "id": "a1_s8_c2",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c2_l1",
              "original": "Ihr holden Knaben sagt mir an,",
              "literal": "You gentle boys, tell me,",
              "tokens": [
                {
                  "word": "Ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "holden",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "gentle"
                },
                {
                  "word": "Knaben",
                  "lemma": "Knabe",
                  "pos": "noun",
                  "meaning": "boys"
                },
                {
                  "word": "sagt",
                  "lemma": "ansagen",
                  "pos": "verb",
                  "meaning": "tell (with 'an')"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "out"
                }
              ]
            },
            {
              "id": "a1_s8_c2_l2",
              "original": "ob ich Pamina retten kann? –",
              "literal": "will I be able to rescue Pamina?",
              "tokens": [
                {
                  "word": "ob",
                  "lemma": "ob",
                  "pos": "conjunction",
                  "meaning": "whether"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "retten kann",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "can rescue"
                }
              ],
              "grammarNote": "Subordinate clause word order: modal verb 'kann' placed at the very end."
            }
          ]
        },
        {
          "id": "a1_s8_c3",
          "speaker": "Three Boys",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c3_l1",
              "original": "Dies kund zu tun steht uns nicht an;",
              "literal": "It is not our place to reveal that;",
              "tokens": [
                {
                  "word": "Dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "kund zu tun",
                  "lemma": "kundtun",
                  "pos": "verb",
                  "meaning": "to make known"
                },
                {
                  "word": "steht",
                  "lemma": "anstehen",
                  "pos": "verb",
                  "meaning": "is fitting (with 'an')"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "fitting"
                }
              ],
              "grammarNote": "'jemandem anstehen' is an idiom meaning 'to be fitting / proper for someone' (literally: 'to stand to someone')."
            },
            {
              "id": "a1_s8_c3_l2",
              "original": "sei standhaft, duldsam und verschwiegen!",
              "literal": "be steadfast, patient, and discreet!",
              "tokens": [
                {
                  "word": "sei",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "standhaft",
                  "lemma": "standhaft",
                  "pos": "adjective",
                  "meaning": "steadfast"
                },
                {
                  "word": "duldsam",
                  "lemma": "duldsam",
                  "pos": "adjective",
                  "meaning": "patient"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "verschwiegen",
                  "lemma": "verschwiegen",
                  "pos": "adjective",
                  "meaning": "discreet"
                }
              ]
            },
            {
              "id": "a1_s8_c3_l3",
              "original": "Bedenke dies, kurz: sei ein Mann. –",
              "literal": "Remember this—in short, be a man.",
              "tokens": [
                {
                  "word": "Bedenke",
                  "lemma": "bedenken",
                  "pos": "verb",
                  "meaning": "Consider"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "kurz",
                  "lemma": "kurz",
                  "pos": "adverb",
                  "meaning": "in short"
                },
                {
                  "word": "sei",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                }
              ]
            },
            {
              "id": "a1_s8_c3_l4",
              "original": "Dann Jüngling wirst du männlich siegen.",
              "literal": "Then, young man, you will triumph like a man.",
              "tokens": [
                {
                  "word": "Dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "wirst du",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "you will (with siegen: triumph)"
                },
                {
                  "word": "männlich",
                  "lemma": "männlich",
                  "pos": "adverb",
                  "meaning": "manfully"
                },
                {
                  "word": "siegen",
                  "lemma": "siegen",
                  "pos": "verb",
                  "meaning": "triumph"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c4",
          "speaker": "Three Boys",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "gehen ab",
          "stageDirectionTranslation": "exit",
          "lines": []
        },
        {
          "id": "a1_s8_c5",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c5_l1",
              "original": "Die Weisheitslehre dieser Knaben",
              "literal": "May the wise teaching of these boys",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Weisheitslehre",
                  "lemma": "Weisheitslehre",
                  "pos": "noun",
                  "meaning": "teaching of wisdom (Weisheit + Lehre)"
                },
                {
                  "word": "dieser Knaben",
                  "lemma": "Knabe",
                  "pos": "noun",
                  "meaning": "these boys (gen. pl.)"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l2",
              "original": "sei ewig mir ins Herz gegraben.",
              "literal": "be engraved in my heart forever.",
              "tokens": [
                {
                  "word": "sei",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "be"
                },
                {
                  "word": "ewig",
                  "lemma": "ewig",
                  "pos": "adverb",
                  "meaning": "forever"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "ins Herz",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "into the heart (in + das Herz)"
                },
                {
                  "word": "gegraben",
                  "lemma": "graben",
                  "pos": "verb",
                  "meaning": "engraved (with sei: be engraved)"
                }
              ],
              "grammarNote": "Tamino vows: 'May these words be engraved in my heart forever'."
            },
            {
              "id": "a1_s8_c5_l3",
              "original": "Wo bin ich nun? – Was wird mit mir?",
              "literal": "Where am I now? What will become of me?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "Was wird mit mir",
                  "lemma": "werden",
                  "pos": "idiom",
                  "meaning": "what will become of me"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l4",
              "original": "Ist dies der Sitz der Götter hier? –",
              "literal": "Is this the dwelling of the gods?",
              "tokens": [
                {
                  "word": "Ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Sitz",
                  "lemma": "Sitz",
                  "pos": "noun",
                  "meaning": "Seat"
                },
                {
                  "word": "der Götter",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "of the gods"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l5",
              "original": "Es zeigen die Pforten – es zeigen die Säulen,",
              "literal": "The doors show—the pillars show—",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "zeigen",
                  "lemma": "zeigen",
                  "pos": "verb",
                  "meaning": "show"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Pforten",
                  "lemma": "Pforte",
                  "pos": "noun",
                  "meaning": "doors"
                },
                {
                  "word": "Säulen",
                  "lemma": "Säule",
                  "pos": "noun",
                  "meaning": "pillars"
                }
              ],
              "grammarNote": "Expletive 'es' anticipatory subject: 'Es zeigen die Pforten' = The portals show."
            },
            {
              "id": "a1_s8_c5_l6",
              "original": "daß Klugheit, und Arbeit, und Künste hier weilen.",
              "literal": "that wisdom, labor, and the arts live here.",
              "tokens": [
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "Klugheit",
                  "lemma": "Klugheit",
                  "pos": "noun",
                  "meaning": "Prudence"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Arbeit",
                  "lemma": "Arbeit",
                  "pos": "noun",
                  "meaning": "labor"
                },
                {
                  "word": "Künste",
                  "lemma": "Kunst",
                  "pos": "noun",
                  "meaning": "Arts"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "weilen",
                  "lemma": "weilen",
                  "pos": "verb",
                  "meaning": "live (dwell)"
                }
              ],
              "grammarNote": "Enlightenment triad: Prudence, Industry, and the Arts."
            },
            {
              "id": "a1_s8_c5_l7",
              "original": "Wo Tätigkeit thronet und Müßiggang weicht,",
              "literal": "Where industry rules and idleness gives way,",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "Tätigkeit",
                  "lemma": "Tätigkeit",
                  "pos": "noun",
                  "meaning": "industry"
                },
                {
                  "word": "thronet",
                  "lemma": "thronen",
                  "pos": "verb",
                  "meaning": "rules (is enthroned)"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Müßiggang",
                  "lemma": "Müßiggang",
                  "pos": "noun",
                  "meaning": "idleness"
                },
                {
                  "word": "weicht",
                  "lemma": "weichen",
                  "pos": "verb",
                  "meaning": "gives way"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l8",
              "original": "erhält seine Herrschaft das Laster nicht leicht.",
              "literal": "vice does not easily keep its hold.",
              "tokens": [
                {
                  "word": "erhält",
                  "lemma": "erhalten",
                  "pos": "verb",
                  "meaning": "keeps"
                },
                {
                  "word": "seine",
                  "lemma": "sein",
                  "pos": "adjective",
                  "meaning": "its"
                },
                {
                  "word": "Herrschaft",
                  "lemma": "Herrschaft",
                  "pos": "noun",
                  "meaning": "hold (rule)"
                },
                {
                  "word": "das Laster",
                  "lemma": "Laster",
                  "pos": "noun",
                  "meaning": "the vice"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "leicht",
                  "lemma": "leicht",
                  "pos": "adverb",
                  "meaning": "easily"
                }
              ],
              "grammarNote": "The Priest states: 'When vice rules here, love and virtue cannot enter'."
            },
            {
              "id": "a1_s8_c5_l9",
              "original": "Ich wage mich mutig zur Pforte hinein.",
              "literal": "I'll bravely step inside this door.",
              "tokens": [
                {
                  "word": "Ich wage mich",
                  "lemma": "sich wagen",
                  "pos": "verb",
                  "meaning": "I venture (reflexive)"
                },
                {
                  "word": "mutig",
                  "lemma": "mutig",
                  "pos": "adverb",
                  "meaning": "bravely"
                },
                {
                  "word": "zur",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to the"
                },
                {
                  "word": "Pforte",
                  "lemma": "Pforte",
                  "pos": "noun",
                  "meaning": "gate"
                },
                {
                  "word": "hinein",
                  "lemma": "hinein",
                  "pos": "adverb",
                  "meaning": "inside (directional away from speaker)"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l10",
              "original": "Die Absicht ist edel, und lauter, und rein.",
              "literal": "My intention is noble, honest, and pure.",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Absicht",
                  "lemma": "Absicht",
                  "pos": "noun",
                  "meaning": "Intention"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "edel",
                  "lemma": "edel",
                  "pos": "adjective",
                  "meaning": "noble"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "lauter",
                  "lemma": "lauter",
                  "pos": "adjective",
                  "meaning": "honest"
                },
                {
                  "word": "rein",
                  "lemma": "rein",
                  "pos": "adjective",
                  "meaning": "pure"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l11",
              "original": "Erzitt're feiger Bösewicht!",
              "literal": "Tremble, cowardly villain!",
              "tokens": [
                {
                  "word": "Erzitt're",
                  "lemma": "erzittern",
                  "pos": "verb",
                  "meaning": "Tremble"
                },
                {
                  "word": "feiger",
                  "lemma": "feig",
                  "pos": "adjective",
                  "meaning": "cowardly"
                },
                {
                  "word": "Bösewicht",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villain"
                }
              ]
            },
            {
              "id": "a1_s8_c5_l12",
              "original": "Paminen retten ist mir Pflicht!",
              "literal": "Rescuing Pamina is my duty!",
              "tokens": [
                {
                  "word": "Paminen",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina (acc.)"
                },
                {
                  "word": "retten",
                  "lemma": "retten",
                  "pos": "verb",
                  "meaning": "save"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "mir Pflicht",
                  "lemma": "Pflicht",
                  "pos": "idiom",
                  "meaning": "my duty"
                }
              ],
              "grammarNote": "Classical -en accusative suffix for feminine proper names (Paminen)."
            }
          ]
        },
        {
          "id": "a1_s8_c6",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "geht an die Pforte rechts, macht sie auf, und als er hinein will, hört man von fern eine Stimme",
          "stageDirectionTranslation": "goes to the door on the right, opens it, and as he tries to go in, a voice is heard from far away",
          "lines": []
        },
        {
          "id": "a1_s8_c7",
          "speaker": "First Voice",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c7_l1",
              "original": "Zurück!",
              "literal": "Go back!",
              "tokens": [
                {
                  "word": "Zurück",
                  "lemma": "zurückkommen",
                  "pos": "verb",
                  "meaning": "back (separable prefix)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c8",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c8_l1",
              "original": "Zurück? zurück? – so wag ich hier mein Glück!",
              "literal": "Go back? Go back? Then I'll try my luck over here!",
              "tokens": [
                {
                  "word": "Zurück",
                  "lemma": "zurück",
                  "pos": "adverb",
                  "meaning": "go back"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "wag ich",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "I'll try"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "mein Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "my luck"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c9",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "geht an die Pforte links",
          "stageDirectionTranslation": "goes to the door on the left",
          "lines": []
        },
        {
          "id": "a1_s8_c10",
          "speaker": "Second Voice",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "von innen",
          "stageDirectionTranslation": "from offstage",
          "lines": [
            {
              "id": "a1_s8_c10_l1",
              "original": "Zurück!",
              "literal": "Go back!",
              "tokens": [
                {
                  "word": "Zurück",
                  "lemma": "zurückkommen",
                  "pos": "verb",
                  "meaning": "back (separable prefix)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c11",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c11_l1",
              "original": "Auch hier ruft man „zurück\"?",
              "literal": "Even here someone calls out 'Go back'?",
              "tokens": [
                {
                  "word": "Auch",
                  "lemma": "auch",
                  "pos": "adverb",
                  "meaning": "also"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "ruft man",
                  "lemma": "rufen",
                  "pos": "verb",
                  "meaning": "someone calls"
                },
                {
                  "word": "zurück",
                  "lemma": "zurück",
                  "pos": "adverb",
                  "meaning": "go back"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c12",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "sieht sich um",
          "stageDirectionTranslation": "looks around",
          "lines": [
            {
              "id": "a1_s8_c12_l1",
              "original": "Da seh' ich noch eine Tür.",
              "literal": "There I see one more door.",
              "tokens": [
                {
                  "word": "Da",
                  "lemma": "da",
                  "pos": "adverb",
                  "meaning": "there"
                },
                {
                  "word": "seh'",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "noch eine",
                  "lemma": "noch",
                  "pos": "idiom",
                  "meaning": "one more"
                },
                {
                  "word": "Tür",
                  "lemma": "Tür",
                  "pos": "noun",
                  "meaning": "door"
                }
              ]
            },
            {
              "id": "a1_s8_c12_l2",
              "original": "Vielleicht find' ich den Eingang hier!",
              "literal": "Maybe I'll find the entrance here!",
              "tokens": [
                {
                  "word": "Vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "maybe"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "find'",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Eingang",
                  "lemma": "Eingang",
                  "pos": "noun",
                  "meaning": "Entrance"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c13",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Er klopft, ein alter Priester erscheint.",
          "stageDirectionTranslation": "He knocks, an old priest appears.",
          "lines": []
        },
        {
          "id": "a1_s8_c14",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c14_l1",
              "original": "Wo willst du kühner Fremdling hin?",
              "literal": "Where are you going, bold stranger?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "willst",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want to go"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "kühner Fremdling",
                  "lemma": "Fremdling",
                  "pos": "noun",
                  "meaning": "bold stranger"
                },
                {
                  "word": "hin",
                  "lemma": "hin",
                  "pos": "adverb",
                  "meaning": "to (with 'wo')"
                }
              ],
              "grammarNote": "Modal 'wollen' + directional adverb 'hin' implying a verb of motion."
            },
            {
              "id": "a1_s8_c14_l2",
              "original": "Was suchst du hier im Heiligtum? –",
              "literal": "What are you looking for here in the sanctuary?",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "suchst du",
                  "lemma": "suchen",
                  "pos": "verb",
                  "meaning": "are you looking for"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "im",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in the"
                },
                {
                  "word": "Heiligtum",
                  "lemma": "Heiligtum",
                  "pos": "noun",
                  "meaning": "Sanctuary"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c15",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c15_l1",
              "original": "Der Lieb' und Tugend Eigentum.",
              "literal": "What belongs to love and virtue.",
              "tokens": [
                {
                  "word": "Der Lieb' und Tugend",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "Of love and virtue"
                },
                {
                  "word": "Eigentum",
                  "lemma": "Eigentum",
                  "pos": "noun",
                  "meaning": "property"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c16",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c16_l1",
              "original": "Die Worte sind von hohem Sinn –",
              "literal": "Those words carry a lofty meaning—",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Worte",
                  "lemma": "Wort",
                  "pos": "noun",
                  "meaning": "words"
                },
                {
                  "word": "sind",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "are"
                },
                {
                  "word": "von hohem Sinn",
                  "lemma": "Sinn",
                  "pos": "noun",
                  "meaning": "of high meaning"
                }
              ]
            },
            {
              "id": "a1_s8_c16_l2",
              "original": "allein, wie willst du diese finden?",
              "literal": "but how do you expect to find them?",
              "tokens": [
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "willst",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "expect to"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "pronoun",
                  "meaning": "these"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                }
              ]
            },
            {
              "id": "a1_s8_c16_l3",
              "original": "Dich leitet Lieb' und Tugend nicht,",
              "literal": "Love and virtue aren't guiding you,",
              "tokens": [
                {
                  "word": "Dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "leitet",
                  "lemma": "leiten",
                  "pos": "verb",
                  "meaning": "guides"
                },
                {
                  "word": "Lieb'",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Tugend",
                  "lemma": "Tugend",
                  "pos": "noun",
                  "meaning": "virtue"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ],
              "grammarNote": "OSV word order: direct object 'Dich' is placed first for emphasis."
            },
            {
              "id": "a1_s8_c16_l4",
              "original": "weil Tod und Rache dich entzünden.",
              "literal": "since death and vengeance fire you up.",
              "tokens": [
                {
                  "word": "weil",
                  "lemma": "weil",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "Tod",
                  "lemma": "Tod",
                  "pos": "noun",
                  "meaning": "death"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Rache",
                  "lemma": "Rache",
                  "pos": "noun",
                  "meaning": "Revenge"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "entzünden",
                  "lemma": "entzünden",
                  "pos": "verb",
                  "meaning": "fire up"
                }
              ],
              "grammarNote": "Subordinate clause word order: verb 'entzünden' at the end."
            }
          ]
        },
        {
          "id": "a1_s8_c17",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c17_l1",
              "original": "Nur Rache für den Bösewicht.",
              "literal": "Only vengeance against the villain.",
              "tokens": [
                {
                  "word": "Nur Rache",
                  "lemma": "Rache",
                  "pos": "noun",
                  "meaning": "only vengeance"
                },
                {
                  "word": "Nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "für",
                  "lemma": "für",
                  "pos": "preposition",
                  "meaning": "for"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Bösewicht",
                  "lemma": "Bösewicht",
                  "pos": "noun",
                  "meaning": "villain"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c18",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c18_l1",
              "original": "Den wirst du wohl bei uns nicht finden.",
              "literal": "You surely won't find him among us.",
              "tokens": [
                {
                  "word": "Den",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "him (acc.)"
                },
                {
                  "word": "wirst",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "surely (modal)"
                },
                {
                  "word": "bei",
                  "lemma": "bei",
                  "pos": "preposition",
                  "meaning": "by"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c19",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c19_l1",
              "original": "Sarastro herrscht in diesen Gründen?",
              "literal": "Doesn't Sarastro rule in these grounds?",
              "tokens": [
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "herrscht",
                  "lemma": "herrschen",
                  "pos": "verb",
                  "meaning": "rules"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "diesen",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Gründen",
                  "lemma": "Grund",
                  "pos": "noun",
                  "meaning": "grounds"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c20",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c20_l1",
              "original": "Ja, ja, Sarastro herrschet hier.",
              "literal": "Yes, yes, Sarastro rules here.",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "herrschet",
                  "lemma": "herrschen",
                  "pos": "verb",
                  "meaning": "rules (archaic -et suffix)"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c21",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c21_l1",
              "original": "Doch in der Weisheit Tempel nicht? –",
              "literal": "Not in the Temple of Wisdom, surely?",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "surely (incredulous modal)"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "der Weisheit Tempel",
                  "lemma": "Tempel",
                  "pos": "noun",
                  "meaning": "the temple of wisdom"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c22",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c22_l1",
              "original": "Er herrscht im Weisheitstempel hier! –",
              "literal": "He rules right here in the Temple of Wisdom!",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "herrscht",
                  "lemma": "herrschen",
                  "pos": "verb",
                  "meaning": "rules"
                },
                {
                  "word": "im",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in the"
                },
                {
                  "word": "Weisheitstempel",
                  "lemma": "Weisheitstempel",
                  "pos": "noun",
                  "meaning": "temple of wisdom"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c23",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c23_l1",
              "original": "So ist denn alles Heuchelei! –",
              "literal": "Then everything here is hypocrisy!",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (modal)"
                },
                {
                  "word": "alles",
                  "lemma": "all",
                  "pos": "pronoun",
                  "meaning": "everything"
                },
                {
                  "word": "Heuchelei",
                  "lemma": "Heuchelei",
                  "pos": "noun",
                  "meaning": "Hypocrisy"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c24",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c24_l1",
              "original": "Willst du schon wieder geh'n?",
              "literal": "Are you leaving already?",
              "tokens": [
                {
                  "word": "Willst",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "want to"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schon wieder",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already again"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "geh'n",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "leave"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c25",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c25_l1",
              "original": "Ja ich will gehen, froh, und frei –",
              "literal": "Yes, I'm leaving, gladly and freely—",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "will",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "gehen",
                  "lemma": "gehen",
                  "pos": "verb",
                  "meaning": "leave"
                },
                {
                  "word": "froh, und frei",
                  "lemma": "frei",
                  "pos": "adjective",
                  "meaning": "glad and free"
                }
              ]
            },
            {
              "id": "a1_s8_c25_l2",
              "original": "nie euren Tempel sehn! –",
              "literal": "never to see your temple again!",
              "tokens": [
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                },
                {
                  "word": "euren",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Tempel",
                  "lemma": "Tempel",
                  "pos": "noun",
                  "meaning": "temple"
                },
                {
                  "word": "sehn",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "see"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c26",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c26_l1",
              "original": "Erklär dich näher mir,",
              "literal": "Explain yourself more clearly to me;",
              "tokens": [
                {
                  "word": "Erklär dich",
                  "lemma": "sich erklären",
                  "pos": "verb",
                  "meaning": "Explain yourself"
                },
                {
                  "word": "näher",
                  "lemma": "nah",
                  "pos": "adverb",
                  "meaning": "more closely"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                }
              ]
            },
            {
              "id": "a1_s8_c26_l2",
              "original": "dich täuschet ein Betrug! –",
              "literal": "a deception is fooling you!",
              "tokens": [
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "täuschet",
                  "lemma": "täuschen",
                  "pos": "verb",
                  "meaning": "is fooling"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Betrug",
                  "lemma": "Betrug",
                  "pos": "noun",
                  "meaning": "Fraud"
                }
              ],
              "grammarNote": "OVS word order: accusative pronoun 'dich' precedes verb and subject 'ein Betrug'."
            }
          ]
        },
        {
          "id": "a1_s8_c27",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c27_l1",
              "original": "Sarastro wohnet hier,",
              "literal": "Sarastro lives here—",
              "tokens": [
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "wohnet",
                  "lemma": "wohnen",
                  "pos": "verb",
                  "meaning": "lives"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            },
            {
              "id": "a1_s8_c27_l2",
              "original": "das ist mir schon genug! –",
              "literal": "that's quite enough for me!",
              "tokens": [
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "genug",
                  "lemma": "genug",
                  "pos": "adverb",
                  "meaning": "enough"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c28",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c28_l1",
              "original": "Wenn du dein Leben liebst, so rede, bleibe da! –",
              "literal": "If you value your life, speak up and stay here!",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Leben",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "life"
                },
                {
                  "word": "liebst",
                  "lemma": "lieben",
                  "pos": "verb",
                  "meaning": "love"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "rede",
                  "lemma": "reden",
                  "pos": "verb",
                  "meaning": "speak"
                },
                {
                  "word": "bleibe da",
                  "lemma": "dableiben",
                  "pos": "verb",
                  "meaning": "stay here"
                }
              ]
            },
            {
              "id": "a1_s8_c28_l2",
              "original": "Sarastro hassest du?",
              "literal": "Do you hate Sarastro?",
              "tokens": [
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "hassest",
                  "lemma": "hassen",
                  "pos": "verb",
                  "meaning": "hate"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ],
              "grammarNote": "Fronted object 'Sarastro' in a question: 'Do you hate Sarastro?'"
            }
          ]
        },
        {
          "id": "a1_s8_c29",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c29_l1",
              "original": "Ich haß' ihn ewig, ja! –",
              "literal": "I'll hate him forever, yes!",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "haß'",
                  "lemma": "hassen",
                  "pos": "verb",
                  "meaning": "hate"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "ewig",
                  "lemma": "ewig",
                  "pos": "adverb",
                  "meaning": "forever"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "yes"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c30",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c30_l1",
              "original": "So gib mir deine Gründe an! –",
              "literal": "Then tell me your reasons!",
              "tokens": [
                {
                  "word": "So",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "gib",
                  "lemma": "angeben",
                  "pos": "verb",
                  "meaning": "tell (with 'an')"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "deine",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Gründe",
                  "lemma": "Grund",
                  "pos": "noun",
                  "meaning": "Reasons"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "out"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c31",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c31_l1",
              "original": "Er ist ein Unmensch, ein Tyrann! –",
              "literal": "He is a monster, a tyrant!",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Unmensch",
                  "lemma": "Unmensch",
                  "pos": "noun",
                  "meaning": "monster"
                },
                {
                  "word": "Tyrann",
                  "lemma": "Tyrann",
                  "pos": "noun",
                  "meaning": "tyrant"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c32",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c32_l1",
              "original": "Ist das, was du gesagt, erwiesen?",
              "literal": "Is what you've said actually proven?",
              "tokens": [
                {
                  "word": "Ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "gesagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "said"
                },
                {
                  "word": "erwiesen",
                  "lemma": "erweisen",
                  "pos": "verb",
                  "meaning": "proven"
                }
              ],
              "grammarNote": "In classical verse, the helping verb 'hast' (have) is omitted: 'everything you have said'."
            }
          ]
        },
        {
          "id": "a1_s8_c33",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c33_l1",
              "original": "Durch ein unglücklich Weib bewiesen,",
              "literal": "Proven by an unhappy woman,",
              "tokens": [
                {
                  "word": "Durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "unglücklich Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "unfortunate woman (uninflected poetic adjective)"
                },
                {
                  "word": "bewiesen",
                  "lemma": "beweisen",
                  "pos": "verb",
                  "meaning": "proven"
                }
              ]
            },
            {
              "id": "a1_s8_c33_l2",
              "original": "das Gram und Jammer niederdrückt!",
              "literal": "weighed down by grief and misery!",
              "tokens": [
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "whom (rel. pron.)"
                },
                {
                  "word": "Gram",
                  "lemma": "Gram",
                  "pos": "noun",
                  "meaning": "grief"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Jammer",
                  "lemma": "Jammer",
                  "pos": "noun",
                  "meaning": "Misery"
                },
                {
                  "word": "niederdrückt",
                  "lemma": "niederdrücken",
                  "pos": "verb",
                  "meaning": "weighs down"
                }
              ],
              "grammarNote": "Relative pronoun 'das' takes neuter gender from grammatical antecedent 'Weib'."
            }
          ]
        },
        {
          "id": "a1_s8_c34",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c34_l1",
              "original": "Ein Weib hat also dich berückt? –",
              "literal": "So a woman bewitched you?",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "woman"
                },
                {
                  "word": "hat",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "has"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "berückt",
                  "lemma": "berücken",
                  "pos": "verb",
                  "meaning": "bewitched"
                }
              ]
            },
            {
              "id": "a1_s8_c34_l2",
              "original": "Ein Weib tut wenig, plaudert viel,",
              "literal": "A woman does little and talks a lot;",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "woman"
                },
                {
                  "word": "tut",
                  "lemma": "tun",
                  "pos": "verb",
                  "meaning": "does"
                },
                {
                  "word": "wenig",
                  "lemma": "wenig",
                  "pos": "pronoun",
                  "meaning": "little"
                },
                {
                  "word": "plaudert viel",
                  "lemma": "plaudern",
                  "pos": "verb",
                  "meaning": "talks a lot"
                }
              ]
            },
            {
              "id": "a1_s8_c34_l3",
              "original": "du Jüngling glaubst dem Zungenspiel? –",
              "literal": "young man, you believe idle chatter?",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "glaubst",
                  "lemma": "glauben",
                  "pos": "verb",
                  "meaning": "believe"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Zungenspiel",
                  "lemma": "Zungenspiel",
                  "pos": "noun",
                  "meaning": "idle chatter (lit. tongue play)"
                }
              ],
              "grammarNote": "'Glauben' governs the dative of the thing believed ('dem Zungenspiel')."
            },
            {
              "id": "a1_s8_c34_l4",
              "original": "O legte doch Sarastro dir",
              "literal": "Oh, if only Sarastro could lay out for you",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "legte",
                  "lemma": "vorlegen",
                  "pos": "verb",
                  "meaning": "would lay out (with 'für')"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "if only (wish modal)"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you"
                }
              ],
              "grammarNote": "Tamino wishes: 'If only Sarastro would explain his motives to you!'"
            },
            {
              "id": "a1_s8_c34_l5",
              "original": "die Absicht seiner Handlung für. –",
              "literal": "the true purpose behind his actions.",
              "tokens": [
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Absicht",
                  "lemma": "Absicht",
                  "pos": "noun",
                  "meaning": "purpose"
                },
                {
                  "word": "seiner Handlung",
                  "lemma": "Handlung",
                  "pos": "noun",
                  "meaning": "his action"
                },
                {
                  "word": "für",
                  "lemma": "fürlegen",
                  "pos": "verb",
                  "meaning": "out (archaic sep. prefix for 'vor')"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c35",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c35_l1",
              "original": "Die Absicht ist nur allzu klar!",
              "literal": "His purpose is all too clear!",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Absicht",
                  "lemma": "Absicht",
                  "pos": "noun",
                  "meaning": "purpose"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "allzu klar",
                  "lemma": "klar",
                  "pos": "adverb",
                  "meaning": "all too clear"
                }
              ]
            },
            {
              "id": "a1_s8_c35_l2",
              "original": "Riß nicht der Räuber ohn' Erbarmen",
              "literal": "Didn't that robber without mercy",
              "tokens": [
                {
                  "word": "Riß",
                  "lemma": "reißen",
                  "pos": "verb",
                  "meaning": "did tear"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Räuber",
                  "lemma": "Räuber",
                  "pos": "noun",
                  "meaning": "robber"
                },
                {
                  "word": "ohn' Erbarmen",
                  "lemma": "Erbarmen",
                  "pos": "idiom",
                  "meaning": "without mercy"
                }
              ]
            },
            {
              "id": "a1_s8_c35_l3",
              "original": "Pamina aus der Mutter Armen? –",
              "literal": "tear Pamina from her mother's arms?",
              "tokens": [
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "aus",
                  "lemma": "aus",
                  "pos": "preposition",
                  "meaning": "out of"
                },
                {
                  "word": "der Mutter Armen",
                  "lemma": "Arm",
                  "pos": "noun",
                  "meaning": "her mother's arms"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c36",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c36_l1",
              "original": "Ja Jüngling, was du sagst, ist wahr! –",
              "literal": "Yes, young man, what you say is true!",
              "tokens": [
                {
                  "word": "Ja",
                  "lemma": "ja",
                  "pos": "interjection",
                  "meaning": "yes"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "sagst",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "say"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "wahr",
                  "lemma": "wahr",
                  "pos": "adjective",
                  "meaning": "true"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c37",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c37_l1",
              "original": "Wo ist sie, die er uns geraubt?",
              "literal": "Where is she, the one he stole from us?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "whom"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "geraubt",
                  "lemma": "rauben",
                  "pos": "verb",
                  "meaning": "stolen"
                }
              ],
              "grammarNote": "The dative 'uns' shows from whom Pamina was stolen: 'stolen from us'."
            },
            {
              "id": "a1_s8_c37_l2",
              "original": "Man opferte vielleicht sie schon? –",
              "literal": "Perhaps she's already been sacrificed?",
              "tokens": [
                {
                  "word": "Man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "opferte",
                  "lemma": "opfern",
                  "pos": "verb",
                  "meaning": "sacrificed"
                },
                {
                  "word": "vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "perhaps"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c38",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c38_l1",
              "original": "Dir dies zu sagen, teurer Sohn,",
              "literal": "To tell you that, dear son,",
              "tokens": [
                {
                  "word": "Dir",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "to you (dative)"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "particle",
                  "meaning": "to"
                },
                {
                  "word": "sagen",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "teurer",
                  "lemma": "teuer",
                  "pos": "adjective",
                  "meaning": "dear"
                },
                {
                  "word": "Sohn",
                  "lemma": "Sohn",
                  "pos": "noun",
                  "meaning": "son"
                }
              ]
            },
            {
              "id": "a1_s8_c38_l2",
              "original": "ist jetzt und mir noch nicht erlaubt. –",
              "literal": "is not yet permitted—not now, and not for me.",
              "tokens": [
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "jetzt",
                  "lemma": "jetzt",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "yet"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "erlaubt",
                  "lemma": "erlauben",
                  "pos": "verb",
                  "meaning": "allowed"
                }
              ],
              "grammarNote": "Impersonal passive with dative: 'mir ist nicht erlaubt' = I am not permitted."
            }
          ]
        },
        {
          "id": "a1_s8_c39",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c39_l1",
              "original": "Erklär dies Rätsel, täusch mich nicht!",
              "literal": "Explain this riddle, don't deceive me!",
              "tokens": [
                {
                  "word": "Erklär",
                  "lemma": "erklären",
                  "pos": "verb",
                  "meaning": "explain"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "Rätsel",
                  "lemma": "Rätsel",
                  "pos": "noun",
                  "meaning": "riddle"
                },
                {
                  "word": "täusch",
                  "lemma": "täuschen",
                  "pos": "verb",
                  "meaning": "deceive"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c40",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c40_l1",
              "original": "Die Zunge bindet Eid und Pflicht!",
              "literal": "Oath and duty bind my tongue!",
              "tokens": [
                {
                  "word": "Die Zunge",
                  "lemma": "Zunge",
                  "pos": "noun",
                  "meaning": "The tongue"
                },
                {
                  "word": "bindet",
                  "lemma": "binden",
                  "pos": "verb",
                  "meaning": "binds"
                },
                {
                  "word": "Eid",
                  "lemma": "Eid",
                  "pos": "noun",
                  "meaning": "Oath"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Pflicht",
                  "lemma": "Pflicht",
                  "pos": "noun",
                  "meaning": "duty"
                }
              ],
              "grammarNote": "OVS word order: 'Die Zunge' is accusative, subject 'Eid und Pflicht' follows."
            }
          ]
        },
        {
          "id": "a1_s8_c41",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c41_l1",
              "original": "Wann also wird die Decke schwinden? –",
              "literal": "When, then, will the veil fall away?",
              "tokens": [
                {
                  "word": "Wann",
                  "lemma": "wann",
                  "pos": "adverb",
                  "meaning": "when"
                },
                {
                  "word": "also",
                  "lemma": "also",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Decke",
                  "lemma": "Decke",
                  "pos": "noun",
                  "meaning": "veil"
                },
                {
                  "word": "schwinden",
                  "lemma": "schwinden",
                  "pos": "verb",
                  "meaning": "vanish"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c42",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c42_l1",
              "original": "Sobald dich führt der Freundschaft Hand",
              "literal": "As soon as the hand of friendship leads you",
              "tokens": [
                {
                  "word": "Sobald",
                  "lemma": "sobald",
                  "pos": "conjunction",
                  "meaning": "as soon as"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "führt",
                  "lemma": "führen",
                  "pos": "verb",
                  "meaning": "leads"
                },
                {
                  "word": "der Freundschaft Hand",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "the hand of friendship"
                }
              ],
              "grammarNote": "Tamino sings: 'until friendship's hand leads you into the sanctuary'."
            },
            {
              "id": "a1_s8_c42_l2",
              "original": "ins Heiligtum zum ew'gen Band.",
              "literal": "into the sanctuary to join the eternal bond.",
              "tokens": [
                {
                  "word": "ins",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "into the"
                },
                {
                  "word": "Heiligtum",
                  "lemma": "Heiligtum",
                  "pos": "noun",
                  "meaning": "sanctuary"
                },
                {
                  "word": "zum",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to the"
                },
                {
                  "word": "ew'gen Band",
                  "lemma": "Band",
                  "pos": "noun",
                  "meaning": "eternal bond"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c43",
          "speaker": "Speaker",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "geht ab",
          "stageDirectionTranslation": "exits",
          "lines": []
        },
        {
          "id": "a1_s8_c44",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c44_l1",
              "original": "O ew'ge Nacht! Wann wirst du schwinden?",
              "literal": "Oh, endless night! When will you fade?",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "ew'ge Nacht",
                  "lemma": "Nacht",
                  "pos": "noun",
                  "meaning": "eternal night"
                },
                {
                  "word": "Wann",
                  "lemma": "wann",
                  "pos": "adverb",
                  "meaning": "when"
                },
                {
                  "word": "wirst",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schwinden",
                  "lemma": "schwinden",
                  "pos": "verb",
                  "meaning": "fade"
                }
              ]
            },
            {
              "id": "a1_s8_c44_l2",
              "original": "Wann wird das Licht mein Auge finden? –",
              "literal": "When will my eyes find the light?",
              "tokens": [
                {
                  "word": "Wann",
                  "lemma": "wann",
                  "pos": "adverb",
                  "meaning": "when"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "das",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Licht",
                  "lemma": "Licht",
                  "pos": "noun",
                  "meaning": "Light"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Auge",
                  "lemma": "Auge",
                  "pos": "noun",
                  "meaning": "eye"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c45",
          "speaker": "Priests",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "von innen",
          "stageDirectionTranslation": "from offstage",
          "lines": [
            {
              "id": "a1_s8_c45_l1",
              "original": "Bald, Jüngling, oder nie!",
              "literal": "Soon, young man, or never!",
              "tokens": [
                {
                  "word": "Bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c46",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c46_l1",
              "original": "Bald, sagt ihr, oder nie? –",
              "literal": "Soon, you say, or never?",
              "tokens": [
                {
                  "word": "Bald",
                  "lemma": "bald",
                  "pos": "adverb",
                  "meaning": "soon"
                },
                {
                  "word": "sagt",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "say"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "oder",
                  "lemma": "oder",
                  "pos": "conjunction",
                  "meaning": "or"
                },
                {
                  "word": "nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                }
              ]
            },
            {
              "id": "a1_s8_c46_l2",
              "original": "Ihr Unsichtbaren saget mir:",
              "literal": "Tell me, you unseen voices:",
              "tokens": [
                {
                  "word": "Ihr Unsichtbaren",
                  "lemma": "unsichtbar",
                  "pos": "noun",
                  "meaning": "You invisible ones"
                },
                {
                  "word": "saget",
                  "lemma": "sagen",
                  "pos": "verb",
                  "meaning": "tell"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                }
              ]
            },
            {
              "id": "a1_s8_c46_l3",
              "original": "lebt denn Pamina noch? –",
              "literal": "is Pamina still alive?",
              "tokens": [
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "is alive (with 'noch')"
                },
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "particle",
                  "meaning": "then (in questions)"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                }
              ],
              "grammarNote": "Verb-first question syntax."
            }
          ]
        },
        {
          "id": "a1_s8_c47",
          "speaker": "Priests",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c47_l1",
              "original": "Pamina lebet noch!",
              "literal": "Pamina is still alive!",
              "tokens": [
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "lebet",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "lives (archaic -et)"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c48",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c48_l1",
              "original": "Sie lebt, sie lebt!",
              "literal": "She's alive, she's alive!",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [Pamina]"
                },
                {
                  "word": "lebt",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "lives"
                }
              ]
            },
            {
              "id": "a1_s8_c48_l2",
              "original": "Ich danke euch dafür.",
              "literal": "I thank you for telling me.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "danke",
                  "lemma": "danken",
                  "pos": "verb",
                  "meaning": "thank"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "dafür",
                  "lemma": "dafür",
                  "pos": "pronoun",
                  "meaning": "for that"
                }
              ],
              "grammarNote": "'Danken' governs the dative person ('euch')."
            }
          ]
        },
        {
          "id": "a1_s8_c49",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "nimmt seine Flöte heraus",
          "stageDirectionTranslation": "takes out his flute",
          "lines": [
            {
              "id": "a1_s8_c49_l1",
              "original": "O wenn ich doch im Stande wäre,",
              "literal": "Oh, if only I were able,",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "if only (wish modal)"
                },
                {
                  "word": "im Stande wäre",
                  "lemma": "imstande",
                  "pos": "idiom",
                  "meaning": "would be able"
                }
              ],
              "grammarNote": "Idiom: 'imstande sein' = to be able/capable."
            },
            {
              "id": "a1_s8_c49_l2",
              "original": "Allmächtige, zu eurer Ehre,",
              "literal": "almighty ones, in your honor,",
              "tokens": [
                {
                  "word": "Allmächtige",
                  "lemma": "Allmächtige",
                  "pos": "noun",
                  "meaning": "Almighty"
                },
                {
                  "word": "zu eurer Ehre",
                  "lemma": "Ehre",
                  "pos": "idiom",
                  "meaning": "in your honor"
                }
              ]
            },
            {
              "id": "a1_s8_c49_l3",
              "original": "mit jedem Tone meinen Dank",
              "literal": "to express my gratitude with every note",
              "tokens": [
                {
                  "word": "mit jedem Tone",
                  "lemma": "Ton",
                  "pos": "noun",
                  "meaning": "with every note"
                },
                {
                  "word": "meinen Dank",
                  "lemma": "Dank",
                  "pos": "noun",
                  "meaning": "my thanks"
                }
              ]
            },
            {
              "id": "a1_s8_c49_l4",
              "original": "zu schildern, wie er hier,",
              "literal": "just as it sprang up here,",
              "tokens": [
                {
                  "word": "zu schildern",
                  "lemma": "schildern",
                  "pos": "verb",
                  "meaning": "to express (describe)"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c50",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "aufs Herz deutend",
          "stageDirectionTranslation": "pointing to the heart",
          "lines": [
            {
              "id": "a1_s8_c50_l1",
              "original": "hier entsprang.",
              "literal": "right here in my heart.",
              "tokens": [
                {
                  "word": "hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "entsprang",
                  "lemma": "entspringen",
                  "pos": "verb",
                  "meaning": "arose"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c51",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Er spielt. Es kommen wilde Tiere von allen Arten hervor, ihm zuzuhören. Er hört auf, und sie fliehen. Die Vögel pfeifen dazu.",
          "stageDirectionTranslation": "He plays. Wild animals of all kinds come out to listen to him. When he stops, they run off. The birds whistle along.",
          "lines": [
            {
              "id": "a1_s8_c51_l1",
              "original": "Wie stark ist nicht dein Zauberton,",
              "literal": "How strong your magic sound is,",
              "tokens": [
                {
                  "word": "Wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "stark",
                  "lemma": "stark",
                  "pos": "adjective",
                  "meaning": "strong"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Zauberton",
                  "lemma": "Zauberton",
                  "pos": "noun",
                  "meaning": "magic sound"
                }
              ],
              "grammarNote": "Exclamatory question with pleonastic 'nicht' (French: ne explétif): 'How powerful is your magical sound!'"
            },
            {
              "id": "a1_s8_c51_l2",
              "original": "weil holde Flöte durch dein Spielen",
              "literal": "since, sweet flute, through your playing",
              "tokens": [
                {
                  "word": "weil",
                  "lemma": "weil",
                  "pos": "conjunction",
                  "meaning": "because"
                },
                {
                  "word": "holde Flöte",
                  "lemma": "Flöte",
                  "pos": "noun",
                  "meaning": "lovely flute"
                },
                {
                  "word": "durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Spielen",
                  "lemma": "spielen",
                  "pos": "noun",
                  "meaning": "Play"
                }
              ]
            },
            {
              "id": "a1_s8_c51_l3",
              "original": "selbst wilde Tiere Freude fühlen.",
              "literal": "even wild animals feel joy.",
              "tokens": [
                {
                  "word": "selbst",
                  "lemma": "selbst",
                  "pos": "particle",
                  "meaning": "even"
                },
                {
                  "word": "wilde Tiere",
                  "lemma": "Tier",
                  "pos": "noun",
                  "meaning": "wild animals"
                },
                {
                  "word": "Freude fühlen",
                  "lemma": "fühlen",
                  "pos": "verb",
                  "meaning": "feel joy"
                }
              ],
              "grammarNote": "Subordinate clause verb-final placement: 'Freude fühlen'."
            },
            {
              "id": "a1_s8_c51_l4",
              "original": "Doch nur Pamina bleibt davon.",
              "literal": "Yet only Pamina stays away.",
              "tokens": [
                {
                  "word": "Doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "yet"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "bleibt davon",
                  "lemma": "bleiben",
                  "pos": "verb",
                  "meaning": "stays away"
                }
              ]
            },
            {
              "id": "a1_s8_c51_l5",
              "original": "Pamina! Pamina! höre, höre mich! –",
              "literal": "Pamina! Pamina! Hear me, hear me!",
              "tokens": [
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "höre",
                  "lemma": "anhören",
                  "pos": "verb",
                  "meaning": "hear"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                }
              ]
            },
            {
              "id": "a1_s8_c51_l6",
              "original": "Umsonst, umsonst! –",
              "literal": "In vain, in vain!",
              "tokens": [
                {
                  "word": "Umsonst",
                  "lemma": "umsonst",
                  "pos": "adverb",
                  "meaning": "in vain"
                }
              ]
            },
            {
              "id": "a1_s8_c51_l7",
              "original": "Wo? wo? wo? ach wo, wo find' ich dich? –",
              "literal": "Where? Where? Where? Oh, where will I find you?",
              "tokens": [
                {
                  "word": "Wo",
                  "lemma": "wo",
                  "pos": "adverb",
                  "meaning": "where"
                },
                {
                  "word": "ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "find",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "I find"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c52",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Papageno antwortet mit seinem Flötchen.",
          "stageDirectionTranslation": "Papageno answers with his little panpipe.",
          "lines": [
            {
              "id": "a1_s8_c52_l1",
              "original": "Ha, das ist Papagenos Ton! –",
              "literal": "Aha, that's Papageno's tune!",
              "tokens": [
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "ha"
                },
                {
                  "word": "das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Papagenos Ton",
                  "lemma": "Ton",
                  "pos": "noun",
                  "meaning": "Papageno's panpipe call"
                }
              ]
            },
            {
              "id": "a1_s8_c52_l2",
              "original": "Vielleicht sah er Paminen schon! –",
              "literal": "Maybe he's already seen Pamina!",
              "tokens": [
                {
                  "word": "Vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "maybe"
                },
                {
                  "word": "sah er",
                  "lemma": "sehen",
                  "pos": "verb",
                  "meaning": "saw he (inversion after vielleicht)"
                },
                {
                  "word": "Paminen",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                }
              ]
            },
            {
              "id": "a1_s8_c52_l3",
              "original": "Vielleicht eilt sie mit ihm zu mir! –",
              "literal": "Maybe she's hurrying to me with him!",
              "tokens": [
                {
                  "word": "Vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "maybe"
                },
                {
                  "word": "eilt sie",
                  "lemma": "eilen",
                  "pos": "verb",
                  "meaning": "hurries she"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "ihm",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "to him"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                }
              ]
            },
            {
              "id": "a1_s8_c52_l4",
              "original": "Vielleicht führt mich der Ton zu ihr!",
              "literal": "Maybe that sound will lead me to her!",
              "tokens": [
                {
                  "word": "Vielleicht",
                  "lemma": "vielleicht",
                  "pos": "adverb",
                  "meaning": "maybe"
                },
                {
                  "word": "führt mich der Ton",
                  "lemma": "führen",
                  "pos": "verb",
                  "meaning": "leads me the tone (V2 inversion: verb - object - subject)"
                },
                {
                  "word": "zu",
                  "lemma": "zu",
                  "pos": "preposition",
                  "meaning": "to"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c53",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "eilt ab",
          "stageDirectionTranslation": "hurries off",
          "lines": []
        },
        {
          "id": "a1_s8_c54",
          "speaker": "Pamina & Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c54_l1",
              "original": "Schnelle Füße, rascher Mut,",
              "literal": "Swift feet and quick courage",
              "tokens": [
                {
                  "word": "Schnelle Füße",
                  "lemma": "Fuß",
                  "pos": "noun",
                  "meaning": "Fast feet"
                },
                {
                  "word": "rascher Mut",
                  "lemma": "Mut",
                  "pos": "noun",
                  "meaning": "quick courage"
                }
              ]
            },
            {
              "id": "a1_s8_c54_l2",
              "original": "schützt vor Feindes List und Wut.",
              "literal": "protect us from the enemy's cunning and rage.",
              "tokens": [
                {
                  "word": "schützt",
                  "lemma": "schützen",
                  "pos": "verb",
                  "meaning": "protect"
                },
                {
                  "word": "vor",
                  "lemma": "vor",
                  "pos": "preposition",
                  "meaning": "before"
                },
                {
                  "word": "Feindes",
                  "lemma": "Feind",
                  "pos": "noun",
                  "meaning": "enemy"
                },
                {
                  "word": "List",
                  "lemma": "List",
                  "pos": "noun",
                  "meaning": "Cunning"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Wut",
                  "lemma": "Wut",
                  "pos": "noun",
                  "meaning": "rage"
                }
              ]
            },
            {
              "id": "a1_s8_c54_l3",
              "original": "Fänden wir Tamino doch,",
              "literal": "If only we could find Tamino,",
              "tokens": [
                {
                  "word": "Fänden wir",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "if only we could find"
                },
                {
                  "word": "Tamino",
                  "lemma": "Tamino",
                  "pos": "noun",
                  "meaning": "Tamino"
                },
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "particle",
                  "meaning": "if only (wish modal)"
                }
              ],
              "grammarNote": "Pamina and Papageno pray: 'If only we could find Tamino!'"
            },
            {
              "id": "a1_s8_c54_l4",
              "original": "sonst erwischen sie uns noch!",
              "literal": "before they catch us after all!",
              "tokens": [
                {
                  "word": "sonst",
                  "lemma": "sonst",
                  "pos": "conjunction",
                  "meaning": "otherwise"
                },
                {
                  "word": "erwischen",
                  "lemma": "erwischen",
                  "pos": "verb",
                  "meaning": "to catch"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "adverb",
                  "meaning": "still"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c55",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c55_l1",
              "original": "Holder Jüngling! –",
              "literal": "Dear young man!",
              "tokens": [
                {
                  "word": "Holder",
                  "lemma": "hold",
                  "pos": "adjective",
                  "meaning": "dear"
                },
                {
                  "word": "Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "young man"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c56",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c56_l1",
              "original": "Stille, stille, ich kann's besser! –",
              "literal": "Quiet, quiet, I can do it better!",
              "tokens": [
                {
                  "word": "Stille",
                  "lemma": "still",
                  "pos": "adverb",
                  "meaning": "quiet"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "kann's besser",
                  "lemma": "können",
                  "pos": "idiom",
                  "meaning": "can do it better"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c57",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Papageno pfeift. Tamino antwortet von innen auf seiner Flöte.",
          "stageDirectionTranslation": "Papageno whistles. Tamino replies from offstage on his flute.",
          "lines": []
        },
        {
          "id": "a1_s8_c58",
          "speaker": "Pamina & Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c58_l1",
              "original": "Welche Freude ist wohl größer,",
              "literal": "What joy could be greater?",
              "tokens": [
                {
                  "word": "Welche",
                  "lemma": "welcher",
                  "pos": "adjective",
                  "meaning": "what"
                },
                {
                  "word": "Freude",
                  "lemma": "Freude",
                  "pos": "noun",
                  "meaning": "joy"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "wohl",
                  "lemma": "wohl",
                  "pos": "particle",
                  "meaning": "could (modal)"
                },
                {
                  "word": "größer",
                  "lemma": "groß",
                  "pos": "adjective",
                  "meaning": "greater (comparative)"
                }
              ]
            },
            {
              "id": "a1_s8_c58_l2",
              "original": "Freund Tamino hört uns schon,",
              "literal": "Friend Tamino hears us already;",
              "tokens": [
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "Tamino",
                  "lemma": "Tamino",
                  "pos": "noun",
                  "meaning": "Tamino"
                },
                {
                  "word": "hört",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "hears"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                }
              ]
            },
            {
              "id": "a1_s8_c58_l3",
              "original": "hieher kam der Flötenton.",
              "literal": "the flute's sound came from this way.",
              "tokens": [
                {
                  "word": "hieher",
                  "lemma": "hierher",
                  "pos": "adverb",
                  "meaning": "this way"
                },
                {
                  "word": "kam",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "came"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Flötenton",
                  "lemma": "Flötenton",
                  "pos": "noun",
                  "meaning": "flute sound"
                }
              ]
            },
            {
              "id": "a1_s8_c58_l4",
              "original": "Welch ein Glück, wenn ich ihn finde,",
              "literal": "What happiness if I find him—",
              "tokens": [
                {
                  "word": "Welch ein Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "what happiness"
                },
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "finde",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                }
              ]
            },
            {
              "id": "a1_s8_c58_l5",
              "original": "nur geschwinde, nur geschwinde!",
              "literal": "quickly now, quickly now!",
              "tokens": [
                {
                  "word": "geschwinde",
                  "lemma": "geschwind",
                  "pos": "adverb",
                  "meaning": "quickly"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "now (urging)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c59",
          "speaker": "Pamina & Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "wollen hineingehen",
          "stageDirectionTranslation": "try to go inside",
          "lines": []
        },
        {
          "id": "a1_s8_c60",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "ihrer spottend",
          "stageDirectionTranslation": "mocking them",
          "lines": [
            {
              "id": "a1_s8_c60_l1",
              "original": "Nur geschwinde, nur geschwinde...",
              "literal": "Quickly now, quickly now...",
              "tokens": [
                {
                  "word": "Nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "now (urging)"
                },
                {
                  "word": "geschwinde",
                  "lemma": "geschwind",
                  "pos": "adverb",
                  "meaning": "quickly"
                }
              ]
            },
            {
              "id": "a1_s8_c60_l2",
              "original": "Ha! – hab' ich euch noch erwischt!",
              "literal": "Ha! I caught you after all!",
              "tokens": [
                {
                  "word": "Ha",
                  "lemma": "ha",
                  "pos": "interjection",
                  "meaning": "ha"
                },
                {
                  "word": "hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "noch",
                  "lemma": "noch",
                  "pos": "particle",
                  "meaning": "after all"
                },
                {
                  "word": "erwischt",
                  "lemma": "erwischen",
                  "pos": "verb",
                  "meaning": "caught (with hab': have caught)"
                }
              ]
            },
            {
              "id": "a1_s8_c60_l3",
              "original": "Nur herbei mit Stahl und Eisen;",
              "literal": "Bring chains and irons over here;",
              "tokens": [
                {
                  "word": "Nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "right (urging)"
                },
                {
                  "word": "herbei",
                  "lemma": "herbei",
                  "pos": "adverb",
                  "meaning": "over here"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "Stahl und Eisen",
                  "lemma": "Stahl",
                  "pos": "noun",
                  "meaning": "steel and iron (shackles)"
                }
              ]
            },
            {
              "id": "a1_s8_c60_l4",
              "original": "wart, man wird euch Mores weisen!",
              "literal": "just wait, we'll teach you some manners!",
              "tokens": [
                {
                  "word": "wart",
                  "lemma": "warten",
                  "pos": "verb",
                  "meaning": "wait"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "wird",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "euch",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Mores weisen",
                  "lemma": "Mores",
                  "pos": "idiom",
                  "meaning": "to teach manners",
                  "notes": "Historical idiom from Latin 'mores' (customs/morals)."
                }
              ],
              "grammarNote": "Idiom: 'jemandem Mores lehren/weisen' = to teach someone manners / discipline someone."
            },
            {
              "id": "a1_s8_c60_l5",
              "original": "Den Monostatos berücken! –",
              "literal": "Trying to outsmart Monostatos!",
              "tokens": [
                {
                  "word": "Den Monostatos",
                  "lemma": "Monostatos",
                  "pos": "noun",
                  "meaning": "The Monostatos"
                },
                {
                  "word": "berücken",
                  "lemma": "berücken",
                  "pos": "verb",
                  "meaning": "to outsmart"
                }
              ]
            },
            {
              "id": "a1_s8_c60_l6",
              "original": "Nun herbei mit Band und Stricken,",
              "literal": "Bring cords and ropes here now—",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "herbei",
                  "lemma": "herbei",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "Band",
                  "lemma": "Band",
                  "pos": "noun",
                  "meaning": "cords"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Stricken",
                  "lemma": "Strick",
                  "pos": "noun",
                  "meaning": "ropes"
                }
              ]
            },
            {
              "id": "a1_s8_c60_l7",
              "original": "he, ihr Sklaven kommt herbei! –",
              "literal": "hey, you slaves, come here!",
              "tokens": [
                {
                  "word": "he",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey"
                },
                {
                  "word": "ihr",
                  "lemma": "ihr",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Sklaven",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slaves"
                },
                {
                  "word": "kommt herbei",
                  "lemma": "herbeikommen",
                  "pos": "verb",
                  "meaning": "come here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c61",
          "speaker": "Pamina & Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c61_l1",
              "original": "Ach! nun ist's mit uns vorbei!",
              "literal": "Oh no! Now it's all over for us!",
              "tokens": [
                {
                  "word": "Ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "vorbei",
                  "lemma": "vorbei",
                  "pos": "adverb",
                  "meaning": "all over"
                }
              ],
              "grammarNote": "Idiom: 'es ist mit jemandem vorbei' = it's all over for someone."
            }
          ]
        },
        {
          "id": "a1_s8_c62",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c62_l1",
              "original": "He! ihr Sklaven kommt herbei!",
              "literal": "Hey! You slaves, come here!",
              "tokens": [
                {
                  "word": "He",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey!"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "Sklaven",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slaves"
                },
                {
                  "word": "kommt",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "come"
                },
                {
                  "word": "herbei",
                  "lemma": "herbei",
                  "pos": "adverb",
                  "meaning": "here"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c63",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Die Sklaven kommen mit Fesseln.",
          "stageDirectionTranslation": "The slaves arrive with chains.",
          "lines": []
        },
        {
          "id": "a1_s8_c64",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c64_l1",
              "original": "Wer viel wagt, gewinnt oft viel!",
              "literal": "Nothing ventured, nothing gained!",
              "tokens": [
                {
                  "word": "Wer",
                  "lemma": "wer",
                  "pos": "pronoun",
                  "meaning": "who"
                },
                {
                  "word": "viel",
                  "lemma": "viel",
                  "pos": "pronoun",
                  "meaning": "much"
                },
                {
                  "word": "wagt",
                  "lemma": "wagen",
                  "pos": "verb",
                  "meaning": "ventures"
                },
                {
                  "word": "gewinnt",
                  "lemma": "gewinnen",
                  "pos": "verb",
                  "meaning": "gains"
                },
                {
                  "word": "oft",
                  "lemma": "oft",
                  "pos": "adverb",
                  "meaning": "often"
                }
              ],
              "grammarNote": "Proverbial relative clause: 'Wer viel wagt, gewinnt oft viel' (Nothing ventured, nothing gained)."
            },
            {
              "id": "a1_s8_c64_l2",
              "original": "Komm, du schönes Glockenspiel,",
              "literal": "Come, you lovely glockenspiel,",
              "tokens": [
                {
                  "word": "Komm",
                  "lemma": "kommen",
                  "pos": "verb",
                  "meaning": "come"
                },
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "schönes",
                  "lemma": "schön",
                  "pos": "adjective",
                  "meaning": "lovely"
                },
                {
                  "word": "Glockenspiel",
                  "lemma": "Glockenspiel",
                  "pos": "noun",
                  "meaning": "chimes"
                }
              ]
            },
            {
              "id": "a1_s8_c64_l3",
              "original": "laß die Glöckchen klingen, klingen,",
              "literal": "let your little bells ring, ring,",
              "tokens": [
                {
                  "word": "laß",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "let"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Glöckchen",
                  "lemma": "Glöckchen",
                  "pos": "noun",
                  "meaning": "little bells"
                },
                {
                  "word": "klingen",
                  "lemma": "klingen",
                  "pos": "verb",
                  "meaning": "to ring"
                }
              ]
            },
            {
              "id": "a1_s8_c64_l4",
              "original": "daß die Ohren ihnen singen.",
              "literal": "so that their ears start ringing!",
              "tokens": [
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "so that (consecutive clause)"
                },
                {
                  "word": "die Ohren ihnen singen",
                  "lemma": "singen",
                  "pos": "idiom",
                  "meaning": "their ears ring"
                }
              ],
              "grammarNote": "German idiom: 'jemandem singen/klingen die Ohren' = someone's ears are ringing."
            }
          ]
        },
        {
          "id": "a1_s8_c65",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "schlägt auf seinem Instrument",
          "stageDirectionTranslation": "plays his instrument",
          "lines": []
        },
        {
          "id": "a1_s8_c66",
          "speaker": "Monostatos & Slaves",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c66_l1",
              "original": "Das klinget so herrlich, das klinget so schön!",
              "literal": "That sounds so wonderful, that sounds so sweet!",
              "tokens": [
                {
                  "word": "Das",
                  "lemma": "das",
                  "pos": "pronoun",
                  "meaning": "that"
                },
                {
                  "word": "klinget",
                  "lemma": "klingen",
                  "pos": "verb",
                  "meaning": "sounds"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "so"
                },
                {
                  "word": "herrlich",
                  "lemma": "herrlich",
                  "pos": "adjective",
                  "meaning": "wonderful"
                },
                {
                  "word": "schön",
                  "lemma": "schön",
                  "pos": "adverb",
                  "meaning": "sweetly"
                }
              ]
            },
            {
              "id": "a1_s8_c66_l2",
              "original": "La ra la la la la ra la la la la ra la.",
              "literal": "La ra la la la la ra la la la la ra la.",
              "tokens": [
                {
                  "word": "La",
                  "lemma": "la",
                  "pos": "interjection",
                  "meaning": "la"
                },
                {
                  "word": "ra",
                  "lemma": "ra",
                  "pos": "interjection",
                  "meaning": "ra"
                }
              ]
            },
            {
              "id": "a1_s8_c66_l3",
              "original": "Nie hab' ich so etwas gehört und geseh'n!",
              "literal": "I've never heard or seen anything like it!",
              "tokens": [
                {
                  "word": "Nie",
                  "lemma": "nie",
                  "pos": "adverb",
                  "meaning": "never"
                },
                {
                  "word": "hab'",
                  "lemma": "haben",
                  "pos": "verb",
                  "meaning": "have"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "so etwas",
                  "lemma": "etwas",
                  "pos": "pronoun",
                  "meaning": "such a thing"
                },
                {
                  "word": "gehört und geseh'n",
                  "lemma": "hören",
                  "pos": "verb",
                  "meaning": "heard and seen (perfect participles)"
                }
              ],
              "grammarNote": "Starting with 'Never' (Nie) pulls the verb ahead of the subject: 'Never have I heard such a tone!'"
            },
            {
              "id": "a1_s8_c66_l4",
              "original": "La ra la la la la ra la la la la ra la.",
              "literal": "La ra la la la la ra la la la la ra la.",
              "tokens": [
                {
                  "word": "La",
                  "lemma": "la",
                  "pos": "interjection",
                  "meaning": "la"
                },
                {
                  "word": "ra",
                  "lemma": "ra",
                  "pos": "interjection",
                  "meaning": "ra"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c67",
          "speaker": "Monostatos & Slaves",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "gehen marschmäßig ab",
          "stageDirectionTranslation": "march offstage",
          "lines": []
        },
        {
          "id": "a1_s8_c68",
          "speaker": "Pamina & Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "lachen",
          "stageDirectionTranslation": "laughing",
          "lines": [
            {
              "id": "a1_s8_c68_l1",
              "original": "Könnte jeder brave Mann",
              "literal": "If every good man could",
              "tokens": [
                {
                  "word": "Könnte",
                  "lemma": "können",
                  "pos": "verb",
                  "meaning": "could (hypothetical wish)"
                },
                {
                  "word": "jeder",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "brave Mann",
                  "lemma": "brav",
                  "pos": "noun",
                  "meaning": "good man"
                }
              ],
              "grammarNote": "Hypothetical condition with verb-first syntax ('Könnte jeder...')."
            },
            {
              "id": "a1_s8_c68_l2",
              "original": "solche Glöckchen finden,",
              "literal": "find little bells like these,",
              "tokens": [
                {
                  "word": "solche",
                  "lemma": "solcher",
                  "pos": "pronoun",
                  "meaning": "such"
                },
                {
                  "word": "Glöckchen",
                  "lemma": "Glöckchen",
                  "pos": "noun",
                  "meaning": "little bells"
                },
                {
                  "word": "finden",
                  "lemma": "finden",
                  "pos": "verb",
                  "meaning": "find"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l3",
              "original": "seine Feinde würden dann",
              "literal": "his enemies would then",
              "tokens": [
                {
                  "word": "seine Feinde",
                  "lemma": "Feind",
                  "pos": "noun",
                  "meaning": "his enemies"
                },
                {
                  "word": "würden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l4",
              "original": "ohne Mühe schwinden.",
              "literal": "vanish without any trouble.",
              "tokens": [
                {
                  "word": "ohne Mühe",
                  "lemma": "Mühe",
                  "pos": "noun",
                  "meaning": "without trouble"
                },
                {
                  "word": "schwinden",
                  "lemma": "schwinden",
                  "pos": "verb",
                  "meaning": "vanish"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l5",
              "original": "Und er lebte ohne sie",
              "literal": "And he would live without them",
              "tokens": [
                {
                  "word": "Und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "lebte",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "would live"
                },
                {
                  "word": "ohne sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "without them"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l6",
              "original": "in der besten Harmonie!",
              "literal": "in the finest harmony!",
              "tokens": [
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "besten Harmonie",
                  "lemma": "Harmonie",
                  "pos": "noun",
                  "meaning": "best harmony"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l7",
              "original": "Nur der Freundschaft Harmonie",
              "literal": "Only the harmony of friendship",
              "tokens": [
                {
                  "word": "Nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "only"
                },
                {
                  "word": "der Freundschaft",
                  "lemma": "Freundschaft",
                  "pos": "noun",
                  "meaning": "of friendship"
                },
                {
                  "word": "Harmonie",
                  "lemma": "Harmonie",
                  "pos": "noun",
                  "meaning": "harmony"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l8",
              "original": "mildert die Beschwerden,",
              "literal": "eases life's hardships;",
              "tokens": [
                {
                  "word": "mildert",
                  "lemma": "mildern",
                  "pos": "verb",
                  "meaning": "eases"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Beschwerden",
                  "lemma": "Beschwerde",
                  "pos": "noun",
                  "meaning": "hardships"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l9",
              "original": "ohne diese Sympathie",
              "literal": "without this sympathy",
              "tokens": [
                {
                  "word": "ohne",
                  "lemma": "ohne",
                  "pos": "preposition",
                  "meaning": "without"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "Sympathie",
                  "lemma": "Sympathie",
                  "pos": "noun",
                  "meaning": "mutual affinity"
                }
              ]
            },
            {
              "id": "a1_s8_c68_l10",
              "original": "ist kein Glück auf Erden.",
              "literal": "there is no happiness on earth.",
              "tokens": [
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "kein",
                  "lemma": "kein",
                  "pos": "adjective",
                  "meaning": "no"
                },
                {
                  "word": "Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "happiness"
                },
                {
                  "word": "auf Erden",
                  "lemma": "Erde",
                  "pos": "noun",
                  "meaning": "on earth"
                }
              ],
              "grammarNote": "Archaic weak dative ending: 'auf Erden' for modern 'auf der Erde'."
            }
          ]
        },
        {
          "id": "a1_s8_c69",
          "speaker": "Entourage",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "von innen",
          "stageDirectionTranslation": "from offstage",
          "lines": [
            {
              "id": "a1_s8_c69_l1",
              "original": "Es lebe Sarastro! Sarastro lebe! –",
              "literal": "Long live Sarastro! Long live Sarastro!",
              "tokens": [
                {
                  "word": "Es lebe",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "Long live"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                }
              ],
              "grammarNote": "The chorus cheers: 'Long live Sarastro! Sarastro shall live forever!'"
            }
          ]
        },
        {
          "id": "a1_s8_c70",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c70_l1",
              "original": "Was soll dies bedeuten? Ich zitt're, ich bebe! –",
              "literal": "What does this mean? I'm trembling, I'm shaking!",
              "tokens": [
                {
                  "word": "Was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "soll",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "should"
                },
                {
                  "word": "dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "bedeuten",
                  "lemma": "bedeuten",
                  "pos": "verb",
                  "meaning": "to mean"
                },
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "zitt're",
                  "lemma": "zittern",
                  "pos": "verb",
                  "meaning": "tremble"
                },
                {
                  "word": "bebe",
                  "lemma": "beben",
                  "pos": "verb",
                  "meaning": "shake"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c71",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c71_l1",
              "original": "O Freund! nun ist's um uns getan!",
              "literal": "Oh friend! Now we're done for!",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Freund",
                  "lemma": "Freund",
                  "pos": "noun",
                  "meaning": "friend"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                },
                {
                  "word": "um uns getan",
                  "lemma": "tun",
                  "pos": "idiom",
                  "meaning": "done for"
                }
              ],
              "grammarNote": "German idiom: 'es ist um jemanden getan' = someone is finished / doomed."
            },
            {
              "id": "a1_s8_c71_l2",
              "original": "Dies kündigt den Sarastro an!",
              "literal": "This announces Sarastro!",
              "tokens": [
                {
                  "word": "Dies",
                  "lemma": "dies",
                  "pos": "pronoun",
                  "meaning": "this"
                },
                {
                  "word": "kündigt",
                  "lemma": "ankündigen",
                  "pos": "verb",
                  "meaning": "announces (with 'an')"
                },
                {
                  "word": "den Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "the Sarastro"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "particle",
                  "meaning": "announces"
                }
              ],
              "grammarNote": "Use of definite article with proper name ('den Sarastro') common in southern German/Austrian speech."
            }
          ]
        },
        {
          "id": "a1_s8_c72",
          "speaker": "Papageno",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c72_l1",
              "original": "O wär' ich eine Maus,",
              "literal": "Oh, if I were a mouse,",
              "tokens": [
                {
                  "word": "O",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "wär' ich",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were I"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Maus",
                  "lemma": "Maus",
                  "pos": "noun",
                  "meaning": "Mouse"
                }
              ]
            },
            {
              "id": "a1_s8_c72_l2",
              "original": "wie wollt' ich mich verstecken,",
              "literal": "how I'd hide myself;",
              "tokens": [
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "wollt' ich",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "would I (hypothetical wish)"
                },
                {
                  "word": "mich verstecken",
                  "lemma": "sich verstecken",
                  "pos": "verb",
                  "meaning": "hide myself (reflexive)"
                }
              ]
            },
            {
              "id": "a1_s8_c72_l3",
              "original": "wär' ich so klein wie Schnecken,",
              "literal": "if I were as small as a snail,",
              "tokens": [
                {
                  "word": "wär'",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "as"
                },
                {
                  "word": "klein",
                  "lemma": "klein",
                  "pos": "adjective",
                  "meaning": "small"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "Schnecken",
                  "lemma": "Schnecke",
                  "pos": "noun",
                  "meaning": "snails"
                }
              ]
            },
            {
              "id": "a1_s8_c72_l4",
              "original": "so kröch' ich in mein Haus! –",
              "literal": "I'd crawl right into my shell!",
              "tokens": [
                {
                  "word": "so",
                  "lemma": "so",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "kröch'",
                  "lemma": "kriechen",
                  "pos": "verb",
                  "meaning": "crawl"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Haus",
                  "lemma": "Haus",
                  "pos": "noun",
                  "meaning": "shell"
                }
              ]
            },
            {
              "id": "a1_s8_c72_l5",
              "original": "Mein Kind, was werden wir nun sprechen? –",
              "literal": "My child, what are we going to say now?",
              "tokens": [
                {
                  "word": "Mein",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Kind",
                  "lemma": "Kind",
                  "pos": "noun",
                  "meaning": "child"
                },
                {
                  "word": "was",
                  "lemma": "was",
                  "pos": "pronoun",
                  "meaning": "what"
                },
                {
                  "word": "werden",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "sprechen",
                  "lemma": "sprechen",
                  "pos": "verb",
                  "meaning": "to say"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c73",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c73_l1",
              "original": "Die Wahrheit – die Wahrheit, sei sie auch Verbrechen! –",
              "literal": "The truth—the truth, even if it's a crime!",
              "tokens": [
                {
                  "word": "Die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Wahrheit",
                  "lemma": "Wahrheit",
                  "pos": "noun",
                  "meaning": "Truth"
                },
                {
                  "word": "sei sie auch",
                  "lemma": "sein",
                  "pos": "idiom",
                  "meaning": "even if it be"
                },
                {
                  "word": "Verbrechen",
                  "lemma": "Verbrechen",
                  "pos": "noun",
                  "meaning": "Crime"
                }
              ],
              "grammarNote": "Papageno resolves to tell the truth: 'The truth! Even if it were a crime!'"
            }
          ]
        },
        {
          "id": "a1_s8_c74",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Ein Zug von Gefolge; zuletzt fährt Sarastro auf einem Triumphwagen heraus, der von sechs Löwen gezogen wird.",
          "stageDirectionTranslation": "A procession of attendants enters; finally Sarastro rides in on a triumphal chariot pulled by six lions.",
          "lines": []
        },
        {
          "id": "a1_s8_c75",
          "speaker": "Entourage",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c75_l1",
              "original": "Es lebe Sarastro, Sarastro soll leben!",
              "literal": "Long live Sarastro, may Sarastro live long!",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "lebe",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "may live"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "soll leben",
                  "lemma": "sollen",
                  "pos": "verb",
                  "meaning": "may he live"
                }
              ]
            },
            {
              "id": "a1_s8_c75_l2",
              "original": "Er ist es, dem wir uns mit Freuden ergeben!",
              "literal": "He is the one to whom we gladly devote ourselves!",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "to whom (dative relative)"
                },
                {
                  "word": "wir",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "we"
                },
                {
                  "word": "uns",
                  "lemma": "wir",
                  "pos": "pronoun",
                  "meaning": "us"
                },
                {
                  "word": "mit Freuden",
                  "lemma": "Freude",
                  "pos": "noun",
                  "meaning": "with joy"
                },
                {
                  "word": "ergeben",
                  "lemma": "sich ergeben",
                  "pos": "verb",
                  "meaning": "we devote ourselves (with uns)"
                }
              ]
            },
            {
              "id": "a1_s8_c75_l3",
              "original": "Stets mög' er des Lebens als Weiser sich freu'n. –",
              "literal": "May he always enjoy life as a wise man.",
              "tokens": [
                {
                  "word": "Stets",
                  "lemma": "stets",
                  "pos": "adverb",
                  "meaning": "always"
                },
                {
                  "word": "mög' er",
                  "lemma": "mögen",
                  "pos": "verb",
                  "meaning": "may he"
                },
                {
                  "word": "des Lebens",
                  "lemma": "Leben",
                  "pos": "noun",
                  "meaning": "of life"
                },
                {
                  "word": "als Weiser",
                  "lemma": "Weise",
                  "pos": "noun",
                  "meaning": "as a wise man"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "freu'n",
                  "lemma": "freuen",
                  "pos": "verb",
                  "meaning": "enjoy"
                }
              ]
            },
            {
              "id": "a1_s8_c75_l4",
              "original": "Er ist unser Abgott, dem alle sich weih'n.",
              "literal": "He is our idol, to whom all dedicate themselves.",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "unser",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Abgott",
                  "lemma": "Abgott",
                  "pos": "noun",
                  "meaning": "idol"
                },
                {
                  "word": "dem",
                  "lemma": "der",
                  "pos": "pronoun",
                  "meaning": "to whom (dative relative)"
                },
                {
                  "word": "alle",
                  "lemma": "all",
                  "pos": "adjective",
                  "meaning": "all"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "weih'n",
                  "lemma": "weihen",
                  "pos": "verb",
                  "meaning": "dedicate"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c76",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "kniet",
          "stageDirectionTranslation": "kneels",
          "lines": [
            {
              "id": "a1_s8_c76_l1",
              "original": "Herr, ich bin zwar Verbrecherin! –",
              "literal": "My lord, I admit I am guilty!",
              "tokens": [
                {
                  "word": "Herr",
                  "lemma": "Herr",
                  "pos": "noun",
                  "meaning": "lord"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "bin",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "am"
                },
                {
                  "word": "zwar",
                  "lemma": "zwar",
                  "pos": "adverb",
                  "meaning": "indeed"
                },
                {
                  "word": "Verbrecherin",
                  "lemma": "Verbrecherin",
                  "pos": "noun",
                  "meaning": "criminal"
                }
              ]
            },
            {
              "id": "a1_s8_c76_l2",
              "original": "Ich wollte deiner Macht entfliehn. –",
              "literal": "I wanted to escape your power.",
              "tokens": [
                {
                  "word": "Ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wollte",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "wanted"
                },
                {
                  "word": "deiner Macht",
                  "lemma": "Macht",
                  "pos": "noun",
                  "meaning": "your power"
                },
                {
                  "word": "entfliehn",
                  "lemma": "entfliehen",
                  "pos": "verb",
                  "meaning": "to escape"
                }
              ],
              "grammarNote": "'Entfliehen' governs the dative of separation ('deiner Macht')."
            },
            {
              "id": "a1_s8_c76_l3",
              "original": "Allein die Schuld ist nicht an mir!",
              "literal": "Yet the fault isn't mine!",
              "tokens": [
                {
                  "word": "Allein",
                  "lemma": "allein",
                  "pos": "conjunction",
                  "meaning": "yet"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Schuld",
                  "lemma": "Schuld",
                  "pos": "noun",
                  "meaning": "fault"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "an",
                  "lemma": "an",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                }
              ]
            },
            {
              "id": "a1_s8_c76_l4",
              "original": "Der böse Mohr verlangte Liebe,",
              "literal": "The wicked Moor demanded love,",
              "tokens": [
                {
                  "word": "Der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "böse Mohr",
                  "lemma": "Mohr",
                  "pos": "noun",
                  "meaning": "wicked Moor (historical 18th-century term for Monostatos)"
                },
                {
                  "word": "verlangte",
                  "lemma": "verlangen",
                  "pos": "verb",
                  "meaning": "demanded"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "love"
                }
              ]
            },
            {
              "id": "a1_s8_c76_l5",
              "original": "darum, o Herr, entfloh ich dir! –",
              "literal": "and that, my lord, is why I fled from you!",
              "tokens": [
                {
                  "word": "darum",
                  "lemma": "darum",
                  "pos": "adverb",
                  "meaning": "therefore"
                },
                {
                  "word": "o",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Herr",
                  "lemma": "Herr",
                  "pos": "noun",
                  "meaning": "lord"
                },
                {
                  "word": "entfloh ich dir",
                  "lemma": "entfliehen",
                  "pos": "verb",
                  "meaning": "fled I from you"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c77",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c77_l1",
              "original": "Steh auf, erheit're dich, o Liebe,",
              "literal": "Stand up and cheer up, dear child,",
              "tokens": [
                {
                  "word": "Steh auf",
                  "lemma": "aufstehen",
                  "pos": "verb",
                  "meaning": "Get up"
                },
                {
                  "word": "erheit're dich",
                  "lemma": "sich erheitern",
                  "pos": "verb",
                  "meaning": "cheer up"
                },
                {
                  "word": "o",
                  "lemma": "o",
                  "pos": "interjection",
                  "meaning": "oh"
                },
                {
                  "word": "Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "dear one"
                }
              ]
            },
            {
              "id": "a1_s8_c77_l2",
              "original": "denn ohne erst in dich zu dringen,",
              "literal": "for without needing to press you first,",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "for"
                },
                {
                  "word": "ohne",
                  "lemma": "ohne",
                  "pos": "preposition",
                  "meaning": "without"
                },
                {
                  "word": "erst",
                  "lemma": "erst",
                  "pos": "adverb",
                  "meaning": "first"
                },
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "zu dringen",
                  "lemma": "dringen",
                  "pos": "verb",
                  "meaning": "to press"
                }
              ],
              "grammarNote": "Prepositional infinitive clause: 'ohne ... zu + Infinitiv'."
            },
            {
              "id": "a1_s8_c77_l3",
              "original": "weiß ich von deinem Herzen mehr,",
              "literal": "I know even more about your heart—",
              "tokens": [
                {
                  "word": "weiß ich",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "know I"
                },
                {
                  "word": "von",
                  "lemma": "von",
                  "pos": "preposition",
                  "meaning": "from"
                },
                {
                  "word": "deinem",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Herzen",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "heart"
                },
                {
                  "word": "mehr",
                  "lemma": "mehr",
                  "pos": "adverb",
                  "meaning": "more"
                }
              ]
            },
            {
              "id": "a1_s8_c77_l4",
              "original": "du liebest einen ander'n sehr.",
              "literal": "you love another man very deeply.",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "liebest",
                  "lemma": "lieben",
                  "pos": "verb",
                  "meaning": "love"
                },
                {
                  "word": "einen ander'n",
                  "lemma": "anderer",
                  "pos": "pronoun",
                  "meaning": "another one"
                },
                {
                  "word": "sehr",
                  "lemma": "sehr",
                  "pos": "adverb",
                  "meaning": "very"
                }
              ]
            },
            {
              "id": "a1_s8_c77_l5",
              "original": "Zur Liebe will ich dich nicht zwingen,",
              "literal": "I won't force you to love,",
              "tokens": [
                {
                  "word": "Zur Liebe",
                  "lemma": "Liebe",
                  "pos": "noun",
                  "meaning": "To love"
                },
                {
                  "word": "will",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "will"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                },
                {
                  "word": "zwingen",
                  "lemma": "zwingen",
                  "pos": "verb",
                  "meaning": "to force"
                }
              ],
              "grammarNote": "Sarastro tells Pamina: 'I will guide you to a worthy man'."
            },
            {
              "id": "a1_s8_c77_l6",
              "original": "doch geb' ich dir die Freiheit nicht.",
              "literal": "yet I cannot give you your freedom.",
              "tokens": [
                {
                  "word": "doch",
                  "lemma": "doch",
                  "pos": "conjunction",
                  "meaning": "yet"
                },
                {
                  "word": "geb' ich dir",
                  "lemma": "geben",
                  "pos": "verb",
                  "meaning": "I give it to you"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Freiheit",
                  "lemma": "Freiheit",
                  "pos": "noun",
                  "meaning": "Freedom"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c78",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c78_l1",
              "original": "Mich rufet ja die Kindespflicht,",
              "literal": "A daughter's duty calls me,",
              "tokens": [
                {
                  "word": "Mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "Me"
                },
                {
                  "word": "rufet",
                  "lemma": "rufen",
                  "pos": "verb",
                  "meaning": "calls (archaic -et)"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Kindespflicht",
                  "lemma": "Kindespflicht",
                  "pos": "noun",
                  "meaning": "a daughter's duty"
                }
              ]
            },
            {
              "id": "a1_s8_c78_l2",
              "original": "denn meine Mutter –",
              "literal": "for my mother—",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "for"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "pronoun",
                  "meaning": "my"
                },
                {
                  "word": "Mutter",
                  "lemma": "Mutter",
                  "pos": "noun",
                  "meaning": "mother"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c79",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c79_l1",
              "original": "steht in meiner Macht,",
              "literal": "—is under my control;",
              "tokens": [
                {
                  "word": "steht",
                  "lemma": "stehen",
                  "pos": "verb",
                  "meaning": "stands"
                },
                {
                  "word": "in meiner Macht",
                  "lemma": "Macht",
                  "pos": "idiom",
                  "meaning": "under my control"
                }
              ]
            },
            {
              "id": "a1_s8_c79_l2",
              "original": "du würdest um dein Glück gebracht,",
              "literal": "you would be robbed of your happiness",
              "tokens": [
                {
                  "word": "du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "würdest",
                  "lemma": "werden",
                  "pos": "verb",
                  "meaning": "would be"
                },
                {
                  "word": "um",
                  "lemma": "um",
                  "pos": "preposition",
                  "meaning": "of"
                },
                {
                  "word": "dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Glück",
                  "lemma": "Glück",
                  "pos": "noun",
                  "meaning": "happiness"
                },
                {
                  "word": "gebracht",
                  "lemma": "bringen",
                  "pos": "verb",
                  "meaning": "robbed of (um ... bringen)",
                  "notes": "Passive subjunctive II: 'würdest um dein Glück gebracht' = would be cheated of your happiness."
                }
              ],
              "grammarNote": "Idiom: 'jemanden um etwas bringen' = to rob / deprive someone of something."
            },
            {
              "id": "a1_s8_c79_l3",
              "original": "wenn ich dich ihren Händen ließe. –",
              "literal": "if I left you in her hands.",
              "tokens": [
                {
                  "word": "wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "if"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "dich",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "ihren Händen",
                  "lemma": "Hand",
                  "pos": "noun",
                  "meaning": "her hands"
                },
                {
                  "word": "ließe",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "left"
                }
              ],
              "grammarNote": "Conditional clause with 'wenn': verb 'ließe' at clause end."
            }
          ]
        },
        {
          "id": "a1_s8_c80",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c80_l1",
              "original": "Mir klingt der Mutter Namen süße.",
              "literal": "My mother's name sounds sweet to me.",
              "tokens": [
                {
                  "word": "Mir",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "to me"
                },
                {
                  "word": "klingt",
                  "lemma": "klingen",
                  "pos": "verb",
                  "meaning": "sounds"
                },
                {
                  "word": "der Mutter Namen",
                  "lemma": "Name",
                  "pos": "noun",
                  "meaning": "the mother's name"
                },
                {
                  "word": "süße",
                  "lemma": "süß",
                  "pos": "adverb",
                  "meaning": "sweetly (archaic adverbial ending -e)"
                }
              ]
            },
            {
              "id": "a1_s8_c80_l2",
              "original": "Sie ist es – sie ist es –",
              "literal": "She is—she is—",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [her mother]"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "she (predicate)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c81",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c81_l1",
              "original": "und ein stolzes Weib. –",
              "literal": "—a proud woman too.",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "stolzes Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "proud woman"
                }
              ]
            },
            {
              "id": "a1_s8_c81_l2",
              "original": "Ein Mann muß eure Herzen leiten,",
              "literal": "A man must guide your hearts,",
              "tokens": [
                {
                  "word": "Ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Mann",
                  "lemma": "Mann",
                  "pos": "noun",
                  "meaning": "man"
                },
                {
                  "word": "muß",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "eure",
                  "lemma": "euer",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Herzen",
                  "lemma": "Herz",
                  "pos": "noun",
                  "meaning": "hearts"
                },
                {
                  "word": "leiten",
                  "lemma": "leiten",
                  "pos": "verb",
                  "meaning": "to guide"
                }
              ]
            },
            {
              "id": "a1_s8_c81_l3",
              "original": "denn ohne ihn pflegt jedes Weib",
              "literal": "for without him every woman tends",
              "tokens": [
                {
                  "word": "denn",
                  "lemma": "denn",
                  "pos": "conjunction",
                  "meaning": "for"
                },
                {
                  "word": "ohne",
                  "lemma": "ohne",
                  "pos": "preposition",
                  "meaning": "without"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "pflegt",
                  "lemma": "pflegen",
                  "pos": "verb",
                  "meaning": "tends to"
                },
                {
                  "word": "jedes",
                  "lemma": "jeder",
                  "pos": "adjective",
                  "meaning": "every"
                },
                {
                  "word": "Weib",
                  "lemma": "Weib",
                  "pos": "noun",
                  "meaning": "woman"
                }
              ],
              "grammarNote": "Construction: 'pflegen zu + Infinitiv' = to tend to / be in the habit of doing."
            },
            {
              "id": "a1_s8_c81_l4",
              "original": "aus ihrem Wirkungskreis zu schreiten.",
              "literal": "to step beyond her proper sphere.",
              "tokens": [
                {
                  "word": "aus ihrem Wirkungskreis",
                  "lemma": "Wirkungskreis",
                  "pos": "noun",
                  "meaning": "beyond her proper sphere"
                },
                {
                  "word": "zu schreiten",
                  "lemma": "schreiten",
                  "pos": "verb",
                  "meaning": "to step"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c82",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c82_l1",
              "original": "Nun, stolzer Jüngling; nur hierher!",
              "literal": "Now, proud young man, right this way!",
              "tokens": [
                {
                  "word": "Nun",
                  "lemma": "nun",
                  "pos": "adverb",
                  "meaning": "now"
                },
                {
                  "word": "stolzer Jüngling",
                  "lemma": "Jüngling",
                  "pos": "noun",
                  "meaning": "proud youth"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "right (encouraging)"
                },
                {
                  "word": "hierher",
                  "lemma": "hierher",
                  "pos": "adverb",
                  "meaning": "this way"
                }
              ]
            },
            {
              "id": "a1_s8_c82_l2",
              "original": "Hier ist Sarastro, unser Herr! –",
              "literal": "Here is Sarastro, our lord!",
              "tokens": [
                {
                  "word": "Hier",
                  "lemma": "hier",
                  "pos": "adverb",
                  "meaning": "here"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "unser Herr",
                  "lemma": "Herr",
                  "pos": "noun",
                  "meaning": "our lord"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c83",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c83_l1",
              "original": "Er ist's,",
              "literal": "It's him,",
              "tokens": [
                {
                  "word": "Er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he [Tamino]"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c84",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c84_l1",
              "original": "Sie ist's,",
              "literal": "It's her,",
              "tokens": [
                {
                  "word": "Sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [Pamina]"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c85",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c85_l1",
              "original": "ich glaub' es kaum,",
              "literal": "I can hardly believe it,",
              "tokens": [
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "glaub'",
                  "lemma": "glauben",
                  "pos": "verb",
                  "meaning": "believe"
                },
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "kaum",
                  "lemma": "kaum",
                  "pos": "adverb",
                  "meaning": "hardly"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c86",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c86_l1",
              "original": "sie ist's,",
              "literal": "it's her,",
              "tokens": [
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "she [Pamina]"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c87",
          "speaker": "Pamina",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c87_l1",
              "original": "er ist's.",
              "literal": "it's him.",
              "tokens": [
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he [Tamino]"
                },
                {
                  "word": "ist's",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "it is"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c88",
          "speaker": "Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c88_l1",
              "original": "es ist kein Traum.",
              "literal": "It's no dream.",
              "tokens": [
                {
                  "word": "es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "kein",
                  "lemma": "kein",
                  "pos": "verb",
                  "meaning": "no"
                },
                {
                  "word": "Traum",
                  "lemma": "Traum",
                  "pos": "noun",
                  "meaning": "dream"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c89",
          "speaker": "Pamina & Tamino",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c89_l1",
              "original": "Es schling' mein Arm sich um ihn/sie her,",
              "literal": "Let my arms wrap around him/her,",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "schling'",
                  "lemma": "herschlingen",
                  "pos": "verb",
                  "meaning": "wrap around (with 'her')"
                },
                {
                  "word": "mein Arm",
                  "lemma": "Arm",
                  "pos": "noun",
                  "meaning": "my arm"
                },
                {
                  "word": "sich",
                  "lemma": "sich",
                  "pos": "pronoun",
                  "meaning": "oneself"
                },
                {
                  "word": "um",
                  "lemma": "um",
                  "pos": "preposition",
                  "meaning": "around"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "her"
                },
                {
                  "word": "her",
                  "lemma": "her",
                  "pos": "particle",
                  "meaning": "around"
                }
              ],
              "grammarNote": "Tamino and Pamina embrace: 'May my arm entwine around him / her forever!'"
            },
            {
              "id": "a1_s8_c89_l2",
              "original": "und wenn es auch mein Ende wär'!",
              "literal": "even if it should be my end!",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "wenn es auch",
                  "lemma": "wenn ... auch",
                  "pos": "conjunction",
                  "meaning": "even if it"
                },
                {
                  "word": "mein Ende wär'",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "were my end"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c90",
          "speaker": "Entourage",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c90_l1",
              "original": "Was soll das heißen?",
              "literal": "What is the meaning of this?",
              "tokens": [
                {
                  "word": "Was soll das heißen",
                  "lemma": "heißen",
                  "pos": "idiom",
                  "meaning": "what is the meaning of this"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c91",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c91_l1",
              "original": "Welch eine Dreistigkeit!",
              "literal": "What nerve!",
              "tokens": [
                {
                  "word": "Welch",
                  "lemma": "welch",
                  "pos": "adjective",
                  "meaning": "what"
                },
                {
                  "word": "eine",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Dreistigkeit",
                  "lemma": "Dreistigkeit",
                  "pos": "noun",
                  "meaning": "Audacity"
                }
              ]
            },
            {
              "id": "a1_s8_c91_l2",
              "original": "Gleich auseinander, das geht zu weit!",
              "literal": "Apart at once—this goes too far!",
              "tokens": [
                {
                  "word": "Gleich",
                  "lemma": "gleich",
                  "pos": "adverb",
                  "meaning": "at once"
                },
                {
                  "word": "auseinander",
                  "lemma": "auseinander",
                  "pos": "adverb",
                  "meaning": "apart"
                },
                {
                  "word": "das geht zu weit",
                  "lemma": "gehen",
                  "pos": "idiom",
                  "meaning": "that goes too far"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c92",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "trennt sie, kniet",
          "stageDirectionTranslation": "separates them, kneels",
          "lines": [
            {
              "id": "a1_s8_c92_l1",
              "original": "Dein Sklave liegt zu deinen Füßen,",
              "literal": "Your slave lies at your feet;",
              "tokens": [
                {
                  "word": "Dein",
                  "lemma": "dein",
                  "pos": "adjective",
                  "meaning": "your"
                },
                {
                  "word": "Sklave",
                  "lemma": "Sklave",
                  "pos": "noun",
                  "meaning": "slave"
                },
                {
                  "word": "liegt",
                  "lemma": "liegen",
                  "pos": "verb",
                  "meaning": "lies"
                },
                {
                  "word": "zu deinen Füßen",
                  "lemma": "Fuß",
                  "pos": "noun",
                  "meaning": "at your feet"
                }
              ]
            },
            {
              "id": "a1_s8_c92_l2",
              "original": "laß den verweg'nen Frevler büßen.",
              "literal": "make this reckless offender pay.",
              "tokens": [
                {
                  "word": "laß",
                  "lemma": "lassen",
                  "pos": "verb",
                  "meaning": "make"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "verweg'nen",
                  "lemma": "verwegen",
                  "pos": "adjective",
                  "meaning": "reckless"
                },
                {
                  "word": "Frevler",
                  "lemma": "Frevler",
                  "pos": "noun",
                  "meaning": "offender"
                },
                {
                  "word": "büßen",
                  "lemma": "büßen",
                  "pos": "verb",
                  "meaning": "pay the penalty"
                }
              ]
            },
            {
              "id": "a1_s8_c92_l3",
              "original": "Bedenk, wie frech der Knabe ist!",
              "literal": "Consider how insolent this boy is!",
              "tokens": [
                {
                  "word": "Bedenk",
                  "lemma": "bedenken",
                  "pos": "verb",
                  "meaning": "consider"
                },
                {
                  "word": "wie",
                  "lemma": "wie",
                  "pos": "adverb",
                  "meaning": "how"
                },
                {
                  "word": "frech",
                  "lemma": "frech",
                  "pos": "adjective",
                  "meaning": "insolent"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Knabe",
                  "lemma": "Knabe",
                  "pos": "noun",
                  "meaning": "boy"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                }
              ],
              "grammarNote": "Indirect exclamation: verb 'ist' at the end."
            },
            {
              "id": "a1_s8_c92_l4",
              "original": "Durch dieses selt'nen Vogels List",
              "literal": "Through this strange bird's trickery",
              "tokens": [
                {
                  "word": "Durch",
                  "lemma": "durch",
                  "pos": "preposition",
                  "meaning": "through"
                },
                {
                  "word": "dieses selt'nen Vogels",
                  "lemma": "Vogel",
                  "pos": "noun",
                  "meaning": "of this rare bird"
                },
                {
                  "word": "List",
                  "lemma": "List",
                  "pos": "noun",
                  "meaning": "trickery"
                }
              ]
            },
            {
              "id": "a1_s8_c92_l5",
              "original": "wollt' er Pamina dir entführen,",
              "literal": "he tried to kidnap Pamina from you,",
              "tokens": [
                {
                  "word": "wollt'",
                  "lemma": "wollen",
                  "pos": "verb",
                  "meaning": "tried to"
                },
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "Pamina",
                  "lemma": "Pamina",
                  "pos": "noun",
                  "meaning": "Pamina"
                },
                {
                  "word": "dir entführen",
                  "lemma": "entführen",
                  "pos": "verb",
                  "meaning": "kidnap from you"
                }
              ],
              "grammarNote": "Monostatos boasts: 'He wanted to kidnap her away from you!'"
            },
            {
              "id": "a1_s8_c92_l6",
              "original": "allein, ich wußt' ihn aufzuspüren.",
              "literal": "but I managed to track him down.",
              "tokens": [
                {
                  "word": "allein",
                  "lemma": "allein",
                  "pos": "conjunction",
                  "meaning": "but"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "wußt'",
                  "lemma": "wissen",
                  "pos": "verb",
                  "meaning": "knew'"
                },
                {
                  "word": "ihn",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "him"
                },
                {
                  "word": "aufzuspüren",
                  "lemma": "aufspüren",
                  "pos": "verb",
                  "meaning": "to track down"
                }
              ]
            },
            {
              "id": "a1_s8_c92_l7",
              "original": "Du kennst mich! – meine Wachsamkeit –",
              "literal": "You know me! My vigilance—",
              "tokens": [
                {
                  "word": "Du",
                  "lemma": "du",
                  "pos": "pronoun",
                  "meaning": "you"
                },
                {
                  "word": "kennst",
                  "lemma": "kennen",
                  "pos": "verb",
                  "meaning": "know"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Wachsamkeit",
                  "lemma": "Wachsamkeit",
                  "pos": "noun",
                  "meaning": "Vigilance"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c93",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c93_l1",
              "original": "verdient, daß man ihr Lorbeer streut!",
              "literal": "—deserves to be crowned with laurel!",
              "tokens": [
                {
                  "word": "verdient",
                  "lemma": "verdienen",
                  "pos": "verb",
                  "meaning": "deserves"
                },
                {
                  "word": "daß",
                  "lemma": "dass",
                  "pos": "conjunction",
                  "meaning": "that"
                },
                {
                  "word": "man",
                  "lemma": "man",
                  "pos": "pronoun",
                  "meaning": "one"
                },
                {
                  "word": "ihr",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "for it"
                },
                {
                  "word": "Lorbeer",
                  "lemma": "Lorbeer",
                  "pos": "noun",
                  "meaning": "Laurel"
                },
                {
                  "word": "streut",
                  "lemma": "streuen",
                  "pos": "verb",
                  "meaning": "strews"
                }
              ]
            },
            {
              "id": "a1_s8_c93_l2",
              "original": "He! gebt dem Ehrenmann sogleich –",
              "literal": "Hey! Give this honorable man at once—",
              "tokens": [
                {
                  "word": "He",
                  "lemma": "he",
                  "pos": "interjection",
                  "meaning": "hey"
                },
                {
                  "word": "gebt",
                  "lemma": "geben",
                  "pos": "verb",
                  "meaning": "give"
                },
                {
                  "word": "dem Ehrenmann",
                  "lemma": "Ehrenmann",
                  "pos": "noun",
                  "meaning": "the man of honor"
                },
                {
                  "word": "sogleich",
                  "lemma": "sogleich",
                  "pos": "adverb",
                  "meaning": "at once"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c94",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c94_l1",
              "original": "Schon deine Gnade macht mich reich! –",
              "literal": "Your favor alone already makes me rich!",
              "tokens": [
                {
                  "word": "Schon",
                  "lemma": "schon",
                  "pos": "adverb",
                  "meaning": "already"
                },
                {
                  "word": "deine Gnade",
                  "lemma": "Gnade",
                  "pos": "noun",
                  "meaning": "your favor"
                },
                {
                  "word": "macht",
                  "lemma": "machen",
                  "pos": "verb",
                  "meaning": "makes"
                },
                {
                  "word": "mich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "me"
                },
                {
                  "word": "reich",
                  "lemma": "reich",
                  "pos": "adjective",
                  "meaning": "rich"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c95",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c95_l1",
              "original": "nur sieben und siebenzig Sohlenstreich'.",
              "literal": "—just seventy-seven lashes on the soles of his feet.",
              "tokens": [
                {
                  "word": "sieben und siebenzig",
                  "lemma": "siebenundsiebzig",
                  "pos": "noun",
                  "meaning": "seventy-seven"
                },
                {
                  "word": "Sohlenstreich'",
                  "lemma": "Sohlenstreich",
                  "pos": "noun",
                  "meaning": "strokes on the soles of the feet (bastinado punishment)"
                },
                {
                  "word": "nur",
                  "lemma": "nur",
                  "pos": "particle",
                  "meaning": "just"
                }
              ],
              "grammarNote": "Historical corporal punishment: bastinado (blows with a rod across the bare soles of the feet)."
            }
          ]
        },
        {
          "id": "a1_s8_c96",
          "speaker": "Monostatos",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c96_l1",
              "original": "Ach Herr, den Lohn verhofft' ich nicht.",
              "literal": "Oh sir, that wasn't the reward I was hoping for.",
              "tokens": [
                {
                  "word": "Ach",
                  "lemma": "ach",
                  "pos": "interjection",
                  "meaning": "ah"
                },
                {
                  "word": "Herr",
                  "lemma": "Herr",
                  "pos": "noun",
                  "meaning": "sir"
                },
                {
                  "word": "den",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Lohn",
                  "lemma": "Lohn",
                  "pos": "noun",
                  "meaning": "reward"
                },
                {
                  "word": "verhofft'",
                  "lemma": "verhoffen",
                  "pos": "verb",
                  "meaning": "was hoping for"
                },
                {
                  "word": "ich",
                  "lemma": "ich",
                  "pos": "pronoun",
                  "meaning": "I"
                },
                {
                  "word": "nicht",
                  "lemma": "nicht",
                  "pos": "adverb",
                  "meaning": "not"
                }
              ],
              "grammarNote": "Monostatos groans: 'That reward I did not hope for!' (Putting 'den Lohn' first highlights the irony of his punishment)."
            }
          ]
        },
        {
          "id": "a1_s8_c97",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c97_l1",
              "original": "Nicht Dank! Es ist ja meine Pflicht!",
              "literal": "Don't thank me! It's only my duty!",
              "tokens": [
                {
                  "word": "Nicht Dank",
                  "lemma": "Dank",
                  "pos": "noun",
                  "meaning": "no thanks [are needed]"
                },
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "ja",
                  "lemma": "ja",
                  "pos": "particle",
                  "meaning": "after all (modal)"
                },
                {
                  "word": "meine",
                  "lemma": "mein",
                  "pos": "adjective",
                  "meaning": "my"
                },
                {
                  "word": "Pflicht",
                  "lemma": "Pflicht",
                  "pos": "noun",
                  "meaning": "duty"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c98",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Monostatos wird fortgeführt.",
          "stageDirectionTranslation": "Monostatos is led away.",
          "lines": []
        },
        {
          "id": "a1_s8_c99",
          "speaker": "Entourage",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c99_l1",
              "original": "Es lebe Sarastro, der göttliche Weise,",
              "literal": "Long live Sarastro, the divine sage;",
              "tokens": [
                {
                  "word": "Es",
                  "lemma": "es",
                  "pos": "pronoun",
                  "meaning": "it"
                },
                {
                  "word": "lebe",
                  "lemma": "leben",
                  "pos": "verb",
                  "meaning": "may live"
                },
                {
                  "word": "Sarastro",
                  "lemma": "Sarastro",
                  "pos": "noun",
                  "meaning": "Sarastro"
                },
                {
                  "word": "der",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "göttliche Weise",
                  "lemma": "Weise",
                  "pos": "noun",
                  "meaning": "divine wise man"
                }
              ]
            },
            {
              "id": "a1_s8_c99_l2",
              "original": "er lohnet, und strafet in ähnlichem Kreise.",
              "literal": "he rewards and punishes in equal measure.",
              "tokens": [
                {
                  "word": "er",
                  "lemma": "er",
                  "pos": "pronoun",
                  "meaning": "he"
                },
                {
                  "word": "lohnet",
                  "lemma": "lohnen",
                  "pos": "verb",
                  "meaning": "rewards"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "strafet",
                  "lemma": "strafen",
                  "pos": "verb",
                  "meaning": "punishes"
                },
                {
                  "word": "in ähnlichem Kreise",
                  "lemma": "Kreis",
                  "pos": "idiom",
                  "meaning": "in equal measure"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c100",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c100_l1",
              "original": "Führt diese beiden Fremdlinge",
              "literal": "Lead these two strangers",
              "tokens": [
                {
                  "word": "Führt",
                  "lemma": "führen",
                  "pos": "verb",
                  "meaning": "lead (imperative pl.)"
                },
                {
                  "word": "diese",
                  "lemma": "dieser",
                  "pos": "adjective",
                  "meaning": "this"
                },
                {
                  "word": "beiden",
                  "lemma": "beide",
                  "pos": "adjective",
                  "meaning": "two"
                },
                {
                  "word": "Fremdlinge",
                  "lemma": "Fremdling",
                  "pos": "noun",
                  "meaning": "strangers"
                }
              ]
            },
            {
              "id": "a1_s8_c100_l2",
              "original": "in unser'n Prüfungstempel ein,",
              "literal": "into our temple of trials,",
              "tokens": [
                {
                  "word": "in",
                  "lemma": "in",
                  "pos": "preposition",
                  "meaning": "in"
                },
                {
                  "word": "unser'n",
                  "lemma": "unser",
                  "pos": "adjective",
                  "meaning": "our"
                },
                {
                  "word": "Prüfungstempel",
                  "lemma": "Prüfungstempel",
                  "pos": "noun",
                  "meaning": "temple of trials"
                },
                {
                  "word": "ein",
                  "lemma": "einführen",
                  "pos": "particle",
                  "meaning": "into (sep. prefix of 'einführen')"
                }
              ]
            },
            {
              "id": "a1_s8_c100_l3",
              "original": "bedecket ihre Häupter dann –",
              "literal": "then cover their heads—",
              "tokens": [
                {
                  "word": "bedecket",
                  "lemma": "bedecken",
                  "pos": "verb",
                  "meaning": "cover (imperative pl.)"
                },
                {
                  "word": "ihre",
                  "lemma": "ihr",
                  "pos": "adjective",
                  "meaning": "their"
                },
                {
                  "word": "Häupter",
                  "lemma": "Haupt",
                  "pos": "noun",
                  "meaning": "heads"
                },
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                }
              ],
              "grammarNote": "Masonic ritual: initiates have their heads veiled prior to the trials."
            },
            {
              "id": "a1_s8_c100_l4",
              "original": "sie müssen erst gereinigt sein.",
              "literal": "they must first be purified.",
              "tokens": [
                {
                  "word": "sie",
                  "lemma": "sie",
                  "pos": "pronoun",
                  "meaning": "they"
                },
                {
                  "word": "müssen",
                  "lemma": "müssen",
                  "pos": "verb",
                  "meaning": "must"
                },
                {
                  "word": "erst",
                  "lemma": "erst",
                  "pos": "adverb",
                  "meaning": "first"
                },
                {
                  "word": "gereinigt sein",
                  "lemma": "reinigen",
                  "pos": "verb",
                  "meaning": "be purified (stative passive)"
                }
              ]
            }
          ]
        },
        {
          "id": "a1_s8_c101",
          "speaker": "Sarastro",
          "pieceTitle": "Nr. 8: Finale",
          "stageDirection": "Zwei bringen eine Art Sack und bedecken die Häupter der beiden Fremden.",
          "stageDirectionTranslation": "Two attendants bring a kind of sack and cover the heads of the two strangers.",
          "lines": []
        },
        {
          "id": "a1_s8_c102",
          "speaker": "Entourage",
          "pieceTitle": "Nr. 8: Finale",
          "lines": [
            {
              "id": "a1_s8_c102_l1",
              "original": "Wenn Tugend und Gerechtigkeit",
              "literal": "When virtue and justice",
              "tokens": [
                {
                  "word": "Wenn",
                  "lemma": "wenn",
                  "pos": "conjunction",
                  "meaning": "when"
                },
                {
                  "word": "Tugend",
                  "lemma": "Tugend",
                  "pos": "noun",
                  "meaning": "Virtue"
                },
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Gerechtigkeit",
                  "lemma": "Gerechtigkeit",
                  "pos": "noun",
                  "meaning": "Justice"
                }
              ]
            },
            {
              "id": "a1_s8_c102_l2",
              "original": "den Großen Pfad mit Ruhm bestreu'n,",
              "literal": "strew the great path with glory,",
              "tokens": [
                {
                  "word": "den Großen Pfad",
                  "lemma": "Pfad",
                  "pos": "noun",
                  "meaning": "the Great Path"
                },
                {
                  "word": "mit",
                  "lemma": "mit",
                  "pos": "preposition",
                  "meaning": "with"
                },
                {
                  "word": "Ruhm",
                  "lemma": "Ruhm",
                  "pos": "noun",
                  "meaning": "Fame"
                },
                {
                  "word": "bestreu'n",
                  "lemma": "bestreuen",
                  "pos": "verb",
                  "meaning": "strew"
                }
              ],
              "grammarNote": "Subordinate clause with 'wenn': verb 'bestreu'n' at the end."
            },
            {
              "id": "a1_s8_c102_l3",
              "original": "dann ist die Erd' ein Himmelreich,",
              "literal": "then the earth becomes a heaven,",
              "tokens": [
                {
                  "word": "dann",
                  "lemma": "dann",
                  "pos": "adverb",
                  "meaning": "then"
                },
                {
                  "word": "ist",
                  "lemma": "sein",
                  "pos": "verb",
                  "meaning": "is"
                },
                {
                  "word": "die",
                  "lemma": "der",
                  "pos": "particle",
                  "meaning": "the"
                },
                {
                  "word": "Erd'",
                  "lemma": "Erde",
                  "pos": "noun",
                  "meaning": "earth'"
                },
                {
                  "word": "ein",
                  "lemma": "ein",
                  "pos": "particle",
                  "meaning": "a"
                },
                {
                  "word": "Himmelreich",
                  "lemma": "Himmelreich",
                  "pos": "noun",
                  "meaning": "kingdom of heaven (Himmel + Reich)"
                }
              ],
              "grammarNote": "The chorus concludes Act 1: 'When virtue and justice reign, then the earth is a heavenly realm'."
            },
            {
              "id": "a1_s8_c102_l4",
              "original": "und Sterbliche den Göttern gleich.",
              "literal": "and mortals are like the gods.",
              "tokens": [
                {
                  "word": "und",
                  "lemma": "und",
                  "pos": "conjunction",
                  "meaning": "and"
                },
                {
                  "word": "Sterbliche",
                  "lemma": "sterblich",
                  "pos": "noun",
                  "meaning": "Mortals"
                },
                {
                  "word": "den Göttern",
                  "lemma": "Gott",
                  "pos": "noun",
                  "meaning": "the gods"
                },
                {
                  "word": "gleich",
                  "lemma": "gleich",
                  "pos": "adjective",
                  "meaning": "equal to (like)"
                }
              ],
              "grammarNote": "'Gleich' governs the dative ('den Göttern gleich' = equal to the gods)."
            }
          ]
        }
      ]
    }
  ]
};
