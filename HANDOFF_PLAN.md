# Libretto — Context-Aware Opera Refinement Plan (Helium Handoff)

This document is the operating plan for completing a true, context-aware translation and token-gloss refinement pass **one opera at a time**, starting with the **German repertoire**, then Italian and French.

It is designed specifically for **token-efficient execution on Gemini Helium**: never read raw 10,000-line `act*.ts` files directly, never use Google Translate or blind regex stripping, and verify every act before committing.

---

## 1. Baseline State (Already Completed — Do Not Redo)

Anchored at commit `5d27664` on `master`:
- **0 stale tokens** across all 21 operas (every token word exists in its line).
- **0 redundant duplicate tokens** and **0 empty `literal` lines** across all 21 operas.
- **0 missing German modal particles** (`ja`, `doch`, `nur`, `denn`, `wohl`, `schon`, `eben`, `halt`, `mal`, `etwa`, `bloß`) across `fidelio`, `tannhaeuser`, and `dieZauberfloete`.
- **0 ambiguous `ihr` / `sie` / `selbst` slash tokens** in the 3 German operas.
- **Fidelio** hard-wrapped PDF prose lines merged (`64` pairs), and `dieZauberfloete` empty-token lines backfilled (`1,080` tokens across `238` lines).
- Inline `Score note:` rendering added in `src/components/DualColumnReader.tsx` and populated for 8 canonical numbers.
- All validators pass (`validate-libretti.py`, `verify_translation_standard.py`, `tsc`, `vite build`).

---

## 2. Locked-In Editorial Rules (Apply to Every Opera)

### Rule A — Word-by-Word Tokens: Disambiguate in Context (Eliminate Slash Clutter)
- Replace multi-sense slash glosses (`a / b / c`) with the **single exact meaning** the word carries in that specific line.
  - **Good:** `Kerker` → `"dungeon"` (when the line says `"dungeon"`), `klar` → `"clear"`, `weib` → `"wife"` (or `"woman"` when unmarried/general), `da` → `"since"` (causal) or `"there"` (locative), `recht` → `"quite"` (adverb) or `"right"` (noun/adj).
  - **Bad:** leaving `"dungeon / prison"`, `"clear / evident"`, `"vengeance / revenge"`, `"you / her / their"`.
- **Allowed exceptions for `/` (rare):** keep a short parenthetical explanation if a word is genuinely polysemous or idiomatic, e.g. `"after all (modal)"`, `"stop! (imperative with 'ein')"`, or a literal-vs-idiom note in `notes` rather than cramming synonyms with `/` into `meaning`.
- **Word-by-word must actually explain the words:** keep modal particles (`ja`, `doch`, `denn`, `wohl`, `halt`, `nur`, `schon`, `eben`) tokenized with their contextual tone, and add a short `grammarNote` only when a particle or construction sharply shifts tone (e.g., warning `ja nicht`, wistful `doch`).

### Rule B — Sentence Translations (`literal`): Faithful Concepts, Natural Modern English
- **Target register:** Clear, grammatical modern English that stays **faithful to the original nouns, verbs, and metaphors**.
- **Do NOT:**
  - Force wooden calques or broken English (`"if your consent is not lacking to me"` / `"consent to me"` ❌ → `"And if I do not lack your consent,"` ✅).
  - Over-paraphrase by dropping key nouns/verbs or inserting ungrounded filler (`"And if you just say yes to me,"` for `Und wenn mir dein Jawort nicht fehlet,` ❌).
  - Try to match poetic meter or rhyme (no singing-translation gymnastics).
  - Use faux-archaic `"thee / thou / hath / dost"` phrasing.
- **Minimal touch rule:** If a line's current `literal` translation is already faithful and reads naturally, **do not rewrite it** just to churn diffs. Only update `literal` when you spot genuine drift, invented filler, mistranslation, or wooden phrasing.

### Rule C — Preserve Original Poetic Lineation
- **Never** merge real sung verse or recitative line breaks (like the remaining poetic enjambments in Italian/German verse).
- **Only** fix confirmed OCR typos in `original` (and document any `original` fix in the commit message).

### Rule D — Hard Engineering Guardrails
- **NEVER** run Google Translate (`fix_untranslated_words.py` or any MT endpoint).
- **NEVER** blindly strip slashes by taking the first option before `/`.
- **NEVER** edit `src/data/<opera>/act*.ts` with raw `edit_file` loops when `scripts/opera_review_tool.py` can apply clean, validated JSON patches.
- **ALWAYS** verify with `validate-libretti.py`, `verify_translation_standard.py`, and `tsc --noEmit` after every act, and `npm run build` at the end of every opera.

---

## 3. Token-Efficient Helium Workflow (Per Opera)

Use the helper tool `scripts/opera_review_tool.py` (already in the repo):

1. **Check the opera's current counts:**
   ```bash
   python3 scripts/opera_review_tool.py status fidelio
   ```
2. **Extract one chunk at a time (`~80–120` lines per chunk):**
   - For a full fidelity + slash-gloss review of every line:
     ```bash
     python3 scripts/opera_review_tool.py extract fidelio 1 --chunk 1 --size 100
     ```
   - Or, if only reviewing lines that still have `/` tokens (flagged with `*` prefix on tokens):
     ```bash
     python3 scripts/opera_review_tool.py extract fidelio 1 --chunk 1 --size 100 --slash-only
     ```
   *Recommendation for the 3 German operas:* run **full extraction (`--size 100`, without `--slash-only`)** so you catch loose paraphrases AND resolve every `*` slash token in the same read!
3. **Read the chunk in context and write a compact JSON patch** to a scratch file (e.g. `<artifact_dir>/scratch/fidelio_a1_c1.json`):
   ```json
   {
     "lines": {
       "a1_s1_c3_l1": {
         "literal": "One little word, you stubborn girl!",
         "tokens": {
           "Wörtchen": "little word",
           "Trotzige": "stubborn girl"
         }
       }
     }
   }
   ```
   - Only include line IDs where something actually changes.
   - Inside `tokens`, only include words whose meaning (or `pos`/`lemma`/`notes`) needs updating.
4. **Apply the patch and verify immediately:**
   ```bash
   python3 scripts/opera_review_tool.py apply fidelio 1 <patch.json>
   ```
   The tool aborts cleanly without modifying the file if any line ID, token word, POS tag, or meaning is invalid.
5. **After finishing all chunks of an act**, validate:
   ```bash
   python3 scripts/validate-libretti.py && npx tsc --noEmit
   ```
6. **After finishing all acts of an opera**:
   - Run full build & audit:
     ```bash
     python3 scripts/opera_review_tool.py status <opera>
     python3 scripts/validate-libretti.py && npm run build
     ```
   - Check the `[x]` box in Section 4 below and update the opera's final `SlashTok` count.
   - Commit and push **one clean commit per opera** (e.g. `"Refine Fidelio translations and disambiguate remaining token glosses"`), then ask the user whether to proceed to the next opera (or stop for review).

---

## 4. Ordered Queue & Live Baseline Counts

### Phase 1 — German Repertoire (Start Here)
| Done | Order | Opera | Acts | Scenes | Lines | Tokens | Baseline `SlashTok` | Baseline `SlashLines` | Notes |
| :---: | :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| [x] | 1 | `fidelio` | 2 | 16 | 844 | 2,797 | 0 | 0 | Pilot cut slashes 1,122 → 518; context review cut 518 → 0, fixed wrong glosses & POS tags |
| [x] | 2 | `tannhaeuser` | 3 | 11 | 965 | 3,114 | 0 | 0 | Cut slashes 1,322 → 0; fixed MT hallucinations (e.g. `weihn`, `werft`, `Schoss`, `verleih`, `gefallen`, `Berücke`) & removed faux-archaic glosses |
| [x] | 3 | `dieZauberfloete` | 2 | 23 | 1,361 | 4,323 | 0 | 0 | Cut slashes 1,652 → 0; fixed backfilled-token errors (e.g. `des Bundes`, `unterläge`, `Schloß`, `Stricken`, `Reisgefährten`, `gefallen`, `gebracht`) & 1 mismatched note |

### Phase 2 — Italian Repertoire (Smallest → Largest)
| Done | Order | Opera | Acts | Scenes | Lines | Tokens | Baseline `SlashTok` | Baseline `SlashLines` |
| :---: | :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | 4 | `luciaDiLammermoor` | 3 | 14 | 571 | 2,583 | 625 | 394 |
| [ ] | 5 | `turandot` | 3 | 9 | 831 | 4,629 | 818 | 516 |
| [ ] | 6 | `laTraviata` | 3 | 26 | 982 | 4,274 | 849 | 587 |
| [ ] | 7 | `norma` | 2 | 20 | 1,071 | 4,682 | 923 | 624 |
| [ ] | 8 | `ilTrovatore` | 4 | 20 | 1,019 | 4,604 | 987 | 620 |
| [ ] | 9 | `tosca` | 3 | 17 | 996 | 4,468 | 1,008 | 577 |
| [ ] | 10 | `aida` | 4 | 7 | 1,153 | 5,508 | 1,040 | 679 |
| [ ] | 11 | `laBoheme` | 4 | 18 | 1,393 | 5,310 | 1,049 | 725 |
| [ ] | 12 | `rigoletto` | 3 | 13 | 991 | 4,568 | 1,080 | 643 |
| [ ] | 13 | `madamaButterfly` | 3 | 18 | 1,171 | 5,429 | 1,129 | 694 |
| [ ] | 14 | `donPasquale` | 3 | 18 | 1,134 | 4,660 | 1,346 | 800 |
| [ ] | 15 | `barbiereDiSiviglia` | 2 | 25 | 1,554 | 6,419 | 1,613 | 997 |
| [ ] | 16 | `cosiFanTutte` | 2 | 34 | 1,953 | 8,370 | 1,825 | 1,194 |
| [ ] | 17 | `donGiovanni` | 2 | 42 | 1,716 | 7,642 | 1,928 | 1,132 |
| [ ] | 18 | `nozzeDiFigaro` | 4 | 46 | 2,151 | 9,303 | 2,220 | 1,381 |
| [ ] | 19 | `falstaff` | 3 | 6 | 1,846 | 5,305 | 2,918 | 1,621 |

### Phase 3 — French Repertoire
| Done | Order | Opera | Acts | Scenes | Lines | Tokens | Baseline `SlashTok` | Baseline `SlashLines` |
| :---: | :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| [ ] | 20 | `faust` | 5 | 19 | 1,087 | 5,307 | 2,246 | 951 |
| [ ] | 21 | `carmen` | 4 | 25 | 1,491 | 10,654 | 4,635 | 1,316 |

---

## 5. Starter Prompt for the Next Session (Copy-Paste)

> Read `HANDOFF_PLAN.md` and follow Section 3 using `scripts/opera_review_tool.py`. Start with **#1 `fidelio`** (finish Act 1, then Act 2) in chunks of 100 lines, validate and build when done, update the checkbox in `HANDOFF_PLAN.md`, and show me a sample of the changes before committing.
