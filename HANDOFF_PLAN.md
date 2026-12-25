# ⚑ CURRENT STATE — Quality Sweep Handoff (read this first)

_Written 2026-12-24 at end of session. Supersedes the "Helium handoff" below for the active work; the older plan is still valid background (editorial rules A–D, Section 6 traps)._

## Governing rules (user-confirmed)
1. **Strict Hybrid Alignment:** every row's `original` and `literal` must translate the *exact same words*. No cross-line borrowing, no swapped lines. Default = 1 sung line per row. **Only when poetic inversion makes line-by-line English swap/confuse**, merge 2–4 contiguous lines into one row (originals joined with `\n`, one clean English translation). UI renders `\n` via `whitespace-pre-line` (already done in `DualColumnReader.tsx` / `LinguisticInspector.tsx`).
2. **Every word in the verse must be a clickable token** (≥99.5% coverage). No silently omitted "common" words.
3. No archaic English, no slashes, no hyphenated preps (`to-the`) in token meanings; concise glosses.
4. Do not push until the user asks. One commit per phase.

## Phase status
| Phase | Status | Commit |
| :--- | :--- | :--- |
| 1. UI `\n` support, 28 speaker-prefix leaks, 13 prose stage directions → cues, 21 `...`-merged tokens, 2,103 hyphenated preps, 113 archaic token glosses | DONE | `c59e216` |
| 2. Misaligned/swapped splits + drops, all 21 operas (≈332 clauses merged, 47 line rewrites, token/OCR fixes) | DONE | `e86427e` |
| 3. Token backfill in `dieZauberfloete`, `fidelio`, `tannhaeuser`, `falstaff` (≈7,000 tokens; coverage 60–75% → 99.7–100%) | DONE | `9d3b10a` |
| 4. Trim verbose glosses (>35c → 0), synonym dumps (214 → 0), out-of-context static idioms (102 stripped), duplicate & long grammar notes (>160c → 0) | DONE | `d611893` |
| 5. Validator regression gates in `scripts/validate-libretti.py` + 88 bracket/archaic token cleanups caught by new gates | DONE | see git log |

Verified at completion: `validate-libretti.py` OK (64 files, 0 errors with all new gates), `verify_translation_standard.py` 0 violations, `scripts/sweep_audit.py` (99.9% token coverage, 0 tokens >35c, 0 synonym dumps, 0 hyphenated preps, 0 grammar notes >160c, 0 real cross-line shifts), `tsc --noEmit` clean, `npm run build` OK.

## Phase 4 — remaining work (baseline from `python3 scripts/sweep_audit.py`)
- **`falstaff`: 395 token meanings >35 chars** (e.g. `"let us speak (1st plural hortatory subjunctive, shortened form of parliamo)"`) → reduce to `"let us speak (parliamo)"` style: plain English + short anchor only for contracted/poetic forms (see Section 6.5 below). Also `dieZauberfloete` 53, `tannhaeuser` 15, others ≤10. Total 536.
- **~310 static idiom parentheticals** `(phrase: meaning)` where the phrase is not in the line (`carmen` 101, `faust` 50, `donPasquale` 46, `dieZauberfloete` 38, `barbiereDiSiviglia` 26). Strip when absent/obvious.
- **~214 synonym dumps** (`"mild, lenient, clement"`) → pick the one sense that fits the line.
- **~957 "verbose phrase" hits** (many are legit `(shortened poetic form)` anchors — ~260 repeats; shorten to `(poetic)` or drop when obvious). Triage; don't blindly strip.
- **288 grammar notes >160 chars** (`falstaff` 229, `dieZauberfloete` 31). `falstaff` also has 118 exact-duplicate notes (same note pasted on consecutive lines, e.g. `aida` `a1_s1_c55..57_l1`) → keep once or shorten.
- Known stray encyclopedia glosses: `donGiovanni` `monsù` (87c), `nozzeDiFigaro` `miglio` (74c).
- Residual `Embitters`/`tarry` in `fidelio` token glosses (`a1_s1_c19_l1`, `a1_s5_c9_l2`) — validator only checks `literal`; fix.
- Backfilled German/Falstaff tokens were applied in bulk (unambiguous words via dictionary in Phase 3A, context-aware by subagents in 3B). **Spot-check a sample** of `der/die/das/sie/ihr/so/da/zu` glosses and Italian `la/lo/si/che/ci/ne` for context errors before declaring done.

## Phase 5 — validator gates to add to `scripts/validate-libretti.py`
Archaic words in token `meaning` (currently only `literal` is checked); token coverage per line (every word in `original` covered, allow fused elisions/separable verbs); leaked ALL-CAPS speaker prefixes in `original`; punctuation-merged tokens (`...`/`…` inside `word`, non-German); lines >140 chars that read as stage directions; optionally the cross-line-shift heuristic from `sweep_audit.py` as a warning.

## Tooling added (all in `scripts/`, outputs go to `/tmp/libretto_scratch/`)
- `sweep_audit.py` — catalog-wide diagnostics (shifts, token coverage, verbose glosses, neg drops, qmark mismatches). Run: `python3 scripts/sweep_audit.py`. Heuristic only — many flags (`neg_dropped`, `zero_grounding`) are false positives (idiomatic `mai`, `che mai`, pleonastic `non`).
- `extract_phase2_candidates.py` — writes per-opera flagged-cue review files.
- `apply_phase2_patch.py <opera> <act> <patch.json>` — JSON patch with `updates` (literal/tokens per line id) and `merges` (`ids` contiguous in one cue + new `literal`; originals joined with `\n`). Aborts without writing on any error.
- `apply_phase3_tokens.py <opera> <act> <patch.json>` — inserts tokens in verse order: `{"lines": {id: [{word, lemma, pos, meaning}]}}`.
- Existing: `opera_review_tool.py` (status/extract/apply).

## Lessons / gotchas
- Subagents (`self`) parallelised well: one per 2 operas, patch-JSON workflow, each runs `validate-libretti.py`. Keep briefs explicit about the hard invariant and "skip false positives".
- Heuristic flags need human judgement: Phase 2 found extra unflagged swaps by reading whole cues.
- Merging changes line ids only by removal (first id kept) and shifts line counts (25,886 lines now vs 26,280 before) — anything keyed on old line ids (bookmarks/localStorage `activeLineId`) may no longer resolve; harmless but note it.
- iOS: `viewport-fit=cover` removed earlier (commit `f54fe2b`) to kill status-bar blur in home-screen mode.
- Model quota hit once mid-run (a Zauberflöte worker errored after its patches had already applied; verified 100% coverage). If a worker errors, check patch files in scratch + recompute coverage before redoing.

## Starter prompt for next session
> Read the top section of `HANDOFF_PLAN.md`. Do Phase 4 (trim verbose glosses/notes, starting with `falstaff` and the static idiom parentheticals, plus a spot-check of Phase 3 backfilled tokens) then Phase 5 (validator gates). Verify with `validate-libretti.py`, `verify_translation_standard.py`, `scripts/sweep_audit.py`, `npx tsc --noEmit`, `npm run build`; one commit per phase; don't push until asked.

---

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
| [x] | 4 | `luciaDiLammermoor` | 3 | 14 | 571 | 2,583 | 0 | 0 |
| [x] | 5 | `turandot` | 3 | 9 | 831 | 4,629 | 0 | 0 |
| [x] | 6 | `laTraviata` | 3 | 26 | 982 | 4,274 | 0 | 0 |
| [x] | 7 | `norma` | 2 | 20 | 1,071 | 4,682 | 0 | 0 |
| [x] | 8 | `ilTrovatore` | 4 | 20 | 1,019 | 4,604 | 0 | 0 |
| [x] | 9 | `tosca` | 3 | 17 | 996 | 4,468 | 0 | 0 |
| [x] | 10 | `aida` | 4 | 7 | 1,153 | 5,508 | 0 | 0 |
| [x] | 11 | `laBoheme` | 4 | 18 | 1,393 | 5,310 | 0 | 0 |
| [x] | 12 | `rigoletto` | 3 | 13 | 991 | 4,568 | 0 | 0 |
| [x] | 13 | `madamaButterfly` | 3 | 18 | 1,171 | 5,429 | 0 | 0 |
| [x] | 14 | `donPasquale` | 3 | 18 | 1,134 | 4,660 | 0 | 0 |
| [x] | 15 | `barbiereDiSiviglia` | 2 | 25 | 1,554 | 6,419 | 0 | 0 |
| [x] | 16 | `cosiFanTutte` | 2 | 34 | 1,953 | 8,370 | 0 | 0 |
| [x] | 17 | `donGiovanni` | 2 | 42 | 1,716 | 7,642 | 0 | 0 |
| [x] | 18 | `nozzeDiFigaro` | 4 | 46 | 2,151 | 9,303 | 0 | 0 |
| [x] | 19 | `falstaff` | 3 | 6 | 1,846 | 5,305 | 0 | 0 |

### Phase 3 — French Repertoire
| Done | Order | Opera | Acts | Scenes | Lines | Tokens | Baseline `SlashTok` | Baseline `SlashLines` |
| :---: | :---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| [x] | 20 | `faust` | 5 | 19 | 1,087 | 5,307 | 0 | 0 |
| [x] | 21 | `carmen` | 4 | 25 | 1,491 | 10,654 | 0 | 0 |

---

## 5. Starter Prompt for the Next Session (Copy-Paste)

> Read `HANDOFF_PLAN.md` (including Section 6 learnings) and follow Section 3 using `scripts/opera_review_tool.py`. Continue with the next unchecked opera in Section 4 in chunks of 100 lines (full extraction, no `--slash-only`), validate and build when done, update the checkbox and Section 6 learnings in `HANDOFF_PLAN.md`, and commit one clean commit per opera.

---

## 6. Cumulative Learnings & Recurring Data Traps

Update this section whenever a new systematic failure mode is discovered in Phase 2 (Italian) or Phase 3 (French).

### 6.1 Root Cause of Token Errors (Why Blind Slash-Stripping Fails)
- The original `literal` translations are generally readable and usable, **except for occasional line-alignment shifts/swaps** (e.g. `turandot` `a1_s1_c44–45` swapped, `a1_s4_c1_l1–6` shifted).
- The original token-level `meaning` and `pos` fields were generated by **context-blind, unfiltered dictionary/Wiktionary scraping** matched by surface spelling—producing verbatim encyclopedia dumps, slang homographs, initialisms, and massive POS corruption.
- **Never** blindly take the first sense before `/`: it routinely locks in wrong words (`Sale` → `"salt"` instead of `"rises"`, `Pel` → `"hair"` instead of `"for the"`, `manca` → `"left hand"` instead of `"fails"`, `Cessi` → `"privies"` instead of `"cease"`).

### 6.2 Recurring Italian Traps (Seen Across `luciaDiLammermoor`, `turandot`, `laTraviata`, `norma`, `ilTrovatore`, `tosca`)
- **Vulgar / bizarre Wiktionary homographs:**
  - `sega` (`"saw / wank, hand job"`) → verb `"saws"`
  - `peni` (`"penises"`) / `pene` (`"penis"`) → `"you suffer"` (*penare*) / `"sorrows"` (*pena*)
  - `feci` (`"faeces/feces"`) → `"I made / I did"` (*fare*)
  - `pallenti` (`"balls"`) → `"pale"`
  - `mozza` (`"a kind of cheese"`) → `"severed"`
  - `tai` (`"initialism of tempo atomico internazionale"`) → poetic `"such"` (*tali*)
  - `medici` (`"Florentine family..."`) → `"doctors"`
  - `barbara` (`"female given name Barbara"`) → `"cruel woman"`
  - `tè` (`"tea"`) → poetic *te* `"you"`
  - `salva` (`"discharge of an unloaded gun..."`) → `"saved"`
  - `triboli` (`"tribbles"`) → `"thorns"`
  - `cocchi` (`"coconuts"`) → `"carriages"`
  - `ven` (`"Fri"`, from *venerdì*) → `"to you of it (ve ne)"`
  - `à` (`"The letter ⟨a⟩ in a stressed final syllable."`) → typo for `a'` (`"to the"`)
  - `tel` (`"telly , TV"`) → `"it to you (te lo)"`
  - `Sgombre` (`"Mackerel"`) → `"clear"`
  - `veggio` (`"hot water bottle"`) → poetic `"I see"` (*vedo*)
  - `Feriam` (`"Weekday"`) → `"let me strike"` (*ferire*)
  - `mora` / `moro` (`"mulberry"` / `"mulberry tree"`) → poetic `"let me die"` / `"I die"` (*muoia* / *muoio*)
  - `Solitaria` (`"a single-handed achievement"`) → `"alone"`
  - `stassi` (`"a surname"`) → poetic `"remains"` (*si sta*)
  - `nostr'onte` (**opposite meaning!** `"our honor"` → `"our shame"`)
  - Wiktionary meta-definitions: `"synonym of affidamento ”)"` (`affido`), `"synonym of abbattimento"` (`Abbattuta`), `"female equivalent of consigliere"` (`consigliera`), `"female equivalent of ministro"` (`ministra`), truncated encyclopedia entries (`Gallia`, `ara`)
  - `Libiam` / `Libiamo` (`"Libya"` / `"Let's free"`) → `"let us drink"`
  - `Parto` / `Partite` / `partita` (`"childbirth"` / `"Matches"` / `"match, game"`) → `"I leave"` / `"you leave"` / `"left"`
  - `perdono` (`"lose"`) → noun `"forgiveness"` (when not verb *perdonare*)
  - `giunto` (`"joint, link, connection"`) → `"arrived"` (*giungere*)
  - `cimento` (`"goldsmiths' concoction"`) → `"trial / ordeal"`
  - `Marchese` (`"marquis / menstruation..."`) → `"Marquis"`
  - `tazza` (`"cup, mug / toilet bowl"`) → `"cup"`
  - `svenerò` / `sveni` (`"I will faint"` / `"faint"`) → `"I will slaughter"` / `"kill myself"` (*svenare*, not *svenire*!)
  - `scolpati` (`"sculpted"`) → `"clear yourself"` (*scolparsi*)
  - `scempio` (`"single"`) → `"death / slaughter / vengeance"`
  - `scuri` (`"dark"`) → `"axes"`
  - `riede` (`"laughs again"`) → `"is returning"` (*riedere*, not *ridere*!)
  - `manifesti` (`"posters"`) → `"may show"` (*manifestare*)
  - `tradisti` (`"traitors"`) → `"you betrayed"` (*tradire*)
  - `dovea` (`"where"`) → poetic `"had to"` (*dovevo*)
  - `piombi` (`"leads"`) → `"falls (plunges)"` (*piombare*)
  - `covi` (`"dens"`) → `"smolders"` (*covare*)
  - `dritti` (`"straight"`) → `"rights"`
  - `fasci` (`"bundles"`) → `"high office (fasces)"`
  - `giura` (`"guild"`) → `"swear"` / `"swears"`
  - `tronco` (`"trunk / severed"`) → `"haft (handle)"`
  - `Conte` cross-opera character contamination: tagged `"Count (Count Almaviva)"` inside `ilTrovatore` instead of `"Count (di Luna)"`
  - `moto` (`"clipping of motocicletta; motorcycle"`) → `"impulse (motion)"`
  - `elsa` (`"a river in Tuscany"`) → `"hilt"`
  - `merli` (`"blackbirds"`) → `"battlements (merlons)"`
  - `Miserere` (`"a surname transferred from the nickname"`) → `"have mercy"`
  - `germano` (`"Germanic; related to the Germanic peoples"`) → `"brother"`
  - `romper` (`"to break / to screw with, to be a pain in the ass"`) → `"break"`
  - `ottenne` (`"eight-year-old"`) → `"won"`
  - `figgi` (`"fig"`) → `"fix"`
  - `sicura` (`"safety catch / safety lock"`) → `"safe (sure)"`
  - `fûr` / `furo` (`"fur"` / `"thief"`) → poetic `"were"` (*furono*)
  - `ava` (`"female equivalent of avo"`) → `"grandmother"`
  - `crine` (`"any hair from the mane or tail of a horse..."`) → `"hair (brow)"`
  - `Trovatore` (`"one who finds... ; finder"`) → `"Troubadour"`
  - `Fida` (`"a tax on cultivated land / synonym of affida"`) → `"faithful"`
  - `credenza` (`"sideboard, cupboard, hutch, abacus"`) → `"belief"`
  - `dêi` (`"gods"`) → poetic `"you must / do you owe"` (*devi*)
  - `pugnati` (`"stabbed"`) → `"fought"`
  - `ceppi` (`"strains"`) → `"chains (fetters)"`
  - `lustri` (`"lustrous"`) → `"five-year periods (lustra)"`
  - `Accesa` / `spegnetela` (`"Turned on"` / `"turn it off"`) → `"lit"` / `"put it out"`
  - `odesi` (`"ode (si: oneself)"`) → `"is heard"`
  - `manco` (`"missing"`) → `"am failing (fainting)"`
  - `priva` (`"private"`) → `"deprived (unconscious)"`
  - **Cross-opera character-glossary contamination** (systematic bug across catalog!): common nouns or names matched a glossary built for *different* operas:
    - `Conte` → `"Count (Count Almaviva)"` inside `ilTrovatore` and `tosca`
    - `Maddalena` → `"Maddalena (Sparafucile's sister)"` (from *Rigoletto*) inside `tosca`
    - `norma` → `"Norma (high priestess of the Druids)"` inside `tosca` (`A norma degli eventi` = `"depending on events"`)
  - `inter` (`"the Inter Milan football team"`) → poetic `"whole (entire)"`
  - `pesce` (`"fish / penis"`) → `"fish"`
  - `bramata` (`"cornflour coarsely ground"`) → `"craved (desired)"`
  - `Rullavano` (`"They taxied"`) → `"were rolling"`
  - `razzolo` (`"rocket"`) → `"I rummage"`
  - `Marengo` (`"napoleon"`) → `"Marengo (battle)"`
  - `appar` (`"app"`) → `"appears"`
  - `scoperto` (`"overdraft"`) → `"uncovered"`
  - `soletti` (`"insoles"`) → `"all alone"`
  - `chiese` (`"he asked"`) → `"churches"`
  - `gala` (`"bow / bow tie"`) → `"gala"`
  - `nascon` (`"hide"`) → `"are born"` (*nascono*, not *nascondere*)
  - `leggere` (`"to read"`) → adjective `"light (weightless)"`
  - `esulanti` (`"exultant"`) → `"in exile"`
  - `rimando` (`"cross-reference, reference"`) → `"I send away"`
  - `segnandosi` (`"signing up"`) → `"crossing herself"`
  - `sbaraglio` (`"defeat / backgammon"`) → `"ruin"`
  - `monta` (`"covering, leap / riding"`) → `"matters"`
  - `folgorare` (`"to strike / to electrocute"`) → `"blaze (flash)"`
  - `amplesso` (`"intercourse / embrace"`) → `"embrace"`
  - `drizza` (`"halyard / gear, tackle"`) → `"is raised (erected)"`
  - **New traps found in `aida`:**
    - `affida` (`"a tax on grazing land in the Papal States"`) → `"trust (confide)"`
    - `restami` (`"awn, ear (mi: me)"`) → `"remains to me"`
    - `marciano` (`"pertaining to San Marco / Venetian"`) → `"are marching"` (*marciare*)
    - `Odimi` (`"Hate me"`) → `"listen to me"` (*udire*, not *odiare*!)
    - `colli` (`"necks"`) → `"hills"` (*colle*, not *collo*!)
    - `or` in `templi d'or` / `vanni d'or` (`"now"`) → `"gold (poetic 'oro')"`
    - `Volano` (`"shuttlecock / badminton"`) → `"fly"` (*volare*)
    - `assal` (`"axle"`) → `"seizes (assails)"`
    - `Fissami` (`"obsession, fixation"`) → `"stare at me"`
    - `Contesti` (`"Contexts"`) → `"woven"` (*contessere*)
    - `rafferma` (`"reenlistment"`) → `"strengthens"`
    - `ridona` (`"laughs"`) → `"restores"` (*ridonare*, not *ridere*!)
    - `Struggi` (`"Struggle"`) → `"destroy"` (*struggersi* / *struggere*)
    - `arridon` / `arridano` (`"arrive"`) → `"smile"` (*arridere*)
    - `immite` (`"imitate"`) → `"ruthless"`
    - `queto` (`"that's it"`) → `"quiet"`
    - `gole` (`"throats"`) → `"gorges"`
    - `Flutti` (`"Float"`) → `"rivers (waves)"`
    - `scarne` (`"sparse"`) → `"skeletal"`
    - `vezzi` (`"quirks"`) → `"charms"`
    - `fecondator` (`"fertilizer"`) → `"life-giving"`
    - `Arbitri` (`"Referees"`) → `"judges"`
    - `festi` (`"celebrate"`) → `"you made"` (poetic *facesti*)
    - `schiuso` / `schiuda` (`"hatched"` / `"hatch"`) → `"opened"` / `"may open"`
    - `paghi` (`"you pay"`) → `"satisfied"` (adjective, *pago*)
    - `giudici` (`"Judges, Book of Judges"`) → `"judges"`
    - `nunzia` (`"female equivalent of nunzio"`) → `"messenger"`
    - `gaudio` (`"overjoy, ecstasy, especially of spiritual or religious nature"`) → `"joy"`
    - `ara` (`"the base upon which objects were sacrificed to the gods by fire"`) → `"altar"`
    - `Nume` (`"a god, particularly that of Greco-Roman mythology"`) → `"god"`
  - **New traps found in `laBoheme`:**
    - `becco` (`"cuckold / he-goat"`) → `"beak"` (parrot opening his beak!)
    - `portiere` / `portier` (`"goalkeeper"`) → `"porter"` (doorman)
    - `soletta` (`"insole"`) → `"all alone"`
    - `moscardino` (`"octopus"`) → `"dandy"` (musky octopus vs. dandy homograph)
    - `sgombrino` (`"mackerel"`) → `"be cleared"` (*sgombrare*, not *sgombro* the fish)
    - `sale` (`"salt / rises"`) → `"halls"` (*sala*, pl.)
    - `procace` (`"busty"`) → `"wanton"` (alluring)
    - `Re` (`"king"`) in `Falso questo Re!` → `"D (musical note)"`
    - `venti` (`"twenty"`) in `Rosa dei venti` → `"winds"`
    - `vezzo` (`"quirk"`) → `"necklace"` / `"ribbon"` / `"charms"`
    - `letto` (`"bed"`) → `"read"` (*leggere*)
    - `Sò` (`"Yes"`) → `"I know"` (non-standard *so*)
    - `alare` (`"wing"`) → `"andiron"`
    - `vampi` (`"vampires"`) → `"let blaze"`
    - `rivoli` (`"rivulets"`) → `"may fly back"`
    - `esca` (`"go out"`) → `"tinder"`
    - `Pasticcio` (`"Mess"`) → `"pastry"`
    - `seccar` (`"dry"`) → `"pester"`
    - `ricerca` (`"research"`) → `"searches out"`
    - `aggira` (`"bypass"`) → `"surrounds"` / `"swirls around"`
    - `sugge` (`"he suggests"`) → `"sucks"`
    - `sovvenir` (`"help"`) → `"memory"`
    - `fitta` (`"thick"`) → `"shooting pain"`
    - `levo` (`"I get up"`) → `"I take off"`
    - `pingere` (`"ping"`) → `"paint"`
    - `impasti` (`"doughs"`) → `"mixes"`
    - `allividite` (`"allivitis"`) → `"pale and frozen"`
    - `acqueta` (`"acquata"`) → `"appeased"`
    - `esil` (`"syl"`) → `"frail"`
    - `sgonnella` (`"swollen"`) → `"swishes her skirts"`
    - `frascheggia` (`"branches"`) → `"flirts"`
    - `doglie` (`"labor pains"`) → `"aches"` / `"sorrows"`
    - `damigella` (`"bridesmaid"`) → `"young lady"`
    - `détto` (`"said"`) → `"I call"` (*dettare*)
    - `Snudi` (`"snudi"`) → `"draw"` (*snudare*)
    - `color` (`"those / they"`) → `"color"`
    - `di` in `Io di...` / `Che m'ami di'...` → `"said"` / `"say (di')"` (*dire*)
    - `vo'` (`"I go"`) → `"I want (voglio)"` (except in `men vo` = `"I go"`)
    - OCR typo keys in source: `I'ardente`, `I'idea` (capital `I` for `l'`), `spettiam` (for `aspettiam`).
  - **New traps found in `rigoletto`:**
    - **Cross-opera contamination again:** `Conte` → `"Count (Count Almaviva)"` and `Contessa`/`contessa` → `"Countess (Countess Almaviva / Rosina)"` (from *Nozze di Figaro*) inside `rigoletto` (for Count/Countess Ceprano).
    - `Parmi` (`"Parmesan"`) → `"it seems to me (mi pare)"`
    - `Miratela` (`"a village in Venice, Veneto (tela: tela)"`) → `"look at her"`
    - `lice` (`"high school"`) → `"is it allowed"` (*lice*)
    - `Moria` (`"an elevated mortality, especially due to chemical or biological effects, or an epidemic"`) → `"she died"` (*moriva*)
    - `Soglio` (`"throne, seat / a sovereign's jurisdiction and power"`) → `"I usually"` (*solere*)
    - `Argo` (`"argon"`) → `"Argus"`
    - `serbi` (`"Serbs"`) → `"keep"` (*serbarsi*)
    - `Quai` (`"quay, wharf / platform"`) → `"what (quali)"`
    - `stoglie` (`"crockery"`) → `"turns away"` (*stogliere*)
    - `Torre` (`"tower / rook"`) → `"to abduct (togliere)"`
    - `partito` (`"party per pale; divided into two equal parts vertically"`) → `"left"`
    - `Riedo` (`"I laugh"`) → `"I return"` (*riedere*)
    - `ridate` / `Ridate` (`"laugh"`) → `"give back"` (*ridare*, not *ridere*)
    - `Schiuso` / `Schiudete` (`"Hatched"` / `"Hatch"`) → `"open"`
    - `ire` (`"wrath / anger"`) in `ire al carcere` → `"to go"` (Latin/poetic *ire*)
    - `consolator` / `consolar` (`"consular"`) → `"comforter"` / `"comfort"` / `"soothe"`
    - `Scorrendo` (`"Scrolling"`) → `"walking"`
    - `accorse` (`"he ran"`) → `"realized"` (*accorgersi*, not *accorrere*)
    - `baie` (`"bays"`) → `"nonsense"`
    - `costan` (`"constant"`) → `"cost"`
    - `zerbino` (`"doormat / popinjay"`) → `"dandy"`
    - `Schiavo` (`"enslaved / Slavonic"`) → `"slave"`
    - `ten` (`"lieutenant"`) in `ten va!` → `"yourself (te ne)"`
    - `piagò` (`"he cried"`) → `"wounded"` (*piagare*)
    - `desso` (`"now"`) → `"him"`
    - `giusta` (`"according to..."`) → `"righteous"`
    - `prodotto` (`"extensive, protracted"`) → `"profit"`
    - `Fitta` (`"Sting"`) → `"thick"`
    - `avvene` (`"hail (vene: vene)"`) → `"there is (ve ne ha)"`
    - `Alti` (`"High"`) → OCR typo for `Ahi!` (`"oh no!"`)
    - `Apollo` (`"Apollo butterfly"`), `Gualtier` (`"a male given name..."`), `Maldè` (`"Damn"`), `figliuola` (`"female equivalent of figliuolo"`).
  - **New traps found in `madamaButterfly`:**
    - **Cross-opera contamination (4th opera):** `norma` (`"Norma (high priestess of the Druids)"`) inside `madamaButterfly` Act 1 → `"just as (a norma che)"`.
    - `celia` (`"a female given name from Latin"`) → `"tease (jest)"`
    - `scordare` (`"to put out of tune"`) → `"forget"`
    - `cespo` (`"ellipsis of cespo di lattuga; head of lettuce"`) → `"bush"`
    - `shosi` (`"sho (si: oneself / him / her)"`) → `"shoji"` (split Japanese loanword!)
    - `vôte` (`"vote"`) → `"hollow (empty)"`
    - `rimorda` (`"remember"`) → `"stings with remorse"`
    - `tristamente` (`"wickedly, evilly"`) → `"sadly"`
    - `crolla` (`"collapses"`) → `"shakes"` (in `crolla il capo`)
    - `strette` (`"narrow"`) → `"having shaken"` (in `strette le mani`)
    - `Chiudi` (`"closest"`) → `"close"`
    - `collo` (`"neck"`) → `"with her (con lo)"` (in `collo sguardo`)
    - `ten` (`"lieutenant"`) → `"to you of it (te ne)"` (in `che ten resti una traccia`)
    - `or` in `astri d'or` (`"now"`) → `"gold (poetic 'oro')"`
    - `Si` (`"oneself..."`) in `un Si, un No` → `"yes (sì)"` (tagged `particle` to satisfy closed-class validator)
    - `grazietta` (`"thank you"`), `lacca` (`"hole, pit"`), `rovescia` (`"garment..."`), `diggià` (`"say it"`), `chermisì` (`"chermiyes"`), `scede` (`"goes down"`), `infitta` (`"thick"`), `tema` (`"theme"`), `marina` (`"coast"`), `arnese` (`"armour/armor"`), `cittadina` (`"small town / female equivalent..."`), `seccato` (`"dried"`), `Preferite` (`"Favorites"`), `studiato` (`"affected"`), `uò` (typo for `può`, `"wow"`), `diedi` (`"I said"`), `riveda` (`"review"`), `riguardare` (`"to concern..."`), `mo`+`to` split (`moto`).
    - Strip redundant character bios (`Butterfly`, `Pinkerton`, `Suzuki`, `Goro`, `Sharpless`, `Bonzo`, `Yamadori`, `Madama`) and `americana` (`"female equivalent of americano"`).
  - **New traps found in `donPasquale`:**
    - **Vulgar / bizarre Wiktionary homographs & stubs:**
      - `feci` (`Ben feci a lei` = `"I did"`) → `"faeces/feces"`!
      - `ita` (trailing legal syllable `...ita` in `riverita`/`obbedita`) → `"Used to mark online content or communities in Italian language"` (ISO language-code stub!)
      - `pongo` (`mi pongo` = `"I start/set"`) → `"any member of the Pongo taxonomic genus"` (orangutan!)
      - `pillolina` (`"little pill"`) → `"contraceptive pill"`
      - `bisogno` (`"need / excrement, faeces"`) → `"need"`
      - `cimento` (`"test / limit"`) → `"mixture or concoction used by goldsmiths to purify or assay precious metals"`
      - `Consultatelo` → `"conference, consultation / council (telo: telo)"` instead of `"consult him"`
      - `Pasqual` (`Don Pasquale`) → `"Easter; paschal"`
      - `Parto` (`Parto adunque`, `Parto piuttosto`) → `"childbirth, labour/labor, parturition"` instead of `"I leave"`
      - `grami` (`giorni grami`) → `"grams"` instead of `"wretched"`
      - `sole` (`si stava sempre sole`, fem. pl. of *solo*) → `"sun"` instead of `"alone"`
      - `scoperto` (`a sembiante scoperto`) → `"overdraft"` instead of `"uncovered"`
      - `agghiaccio` (`"I freeze"`) → `"helm"`
      - `Partite` (`"Leave!"`) → `"Matches"`
      - `Veglio` (`"Am I awake?"`) → `"old"`
      - `cuffiara` (`"milliner"`) → `"headset"`
      - `stufa` (`"fed up"`) → `"stove"`
      - `Civettella` (`"little flirt"`) → `"Owl"`
      - `bonino` (`"good / well-behaved"`) → `"a surname"`
      - `Tin tin` (`"ding-dong"`) → `"vat"`
      - `quatti` (`quatti quatti` = `"quietly / crouched low"`) → `"four"` (confused with *quattro*)
      - `giovino` (`"help"`, *giovare*) → `"young"`
      - `perdono` (`"pardon / forgiveness"`) → `"lose"`
      - `presta` (`la sposa è presta`) → `"lend"` instead of `"ready"`
      - `sorte` (`Non si sorte`) → `"fate / lot"` instead of `"go out (sortire)"`
      - `martoro`/`martor` (`"marten"` → `"torment"`), `volgeria` (`"vulgarity"` → `"would turn"`), `torvi` (`"grim"` → `"to strip you of"`), `casco` (`"helmet"` → `"I drop"`), `drudo` (`"vassal / defender"` → `"lover"`), `perdon` (`si perdon` → `"disappear"`), `conduciani` (`"drivers"` → `"let us take them"`), `dimentico` (`"forgetful"` → `"I forget"`), `di posta` (`"mail, post"` → `"top to bottom"`), `marea` (`"blizzard"` → `"crowd"`), `Novecento` (`"twentieth century"` → `"nine hundred"`), `sfregio` (`"scar"` → `"insult"`), `tuon` (`"thunder"` → `"tone"`), `pie` (`su due pie'` → `"feet"`), `mia/mio` & `sicuro/sicura` slash-joined dual-gender libretto tokens.
    - **Source typos fixed in glosses:** `aprii` (for `april`), `chiece` (for `cieche`, `"dark"`), `Cose` (for `Cos'è`), `replicha` (for `replica`), `attenti` (for `accenti`), `vuoi` (for `vuol`), `a notte` (for `la notte`), `dite di si` (tagged `particle`).
    - **Trailing legal syllables in the Notary quartet** (`...eto`, `...enti`, `...na`, `...uta`, `...ori`, `...ita`) need `particle` glosses so Wiktionary doesn't substitute `"golds"`, `"entities"`, or ISO language stubs.
    - **Stripped redundant bios / Wiktionary name stubs:** `Don`, `Pasquale`, `Malatesta`, `Norina`, `Ernesto`, `Carlotto`, `Riccardo`, `Corneto`, `sposina`, `ingenua`, `bricconcella`.
  - **New traps found in `barbiereDiSiviglia` (formatted `bad` → `fixed`):**
    - `bocchino` (`Pulisciti il bocchino`) `"a small and pleasantly shaped mouth / blowjob"` → `"little mouth"`
    - `ficca` (`a me non me la ficca`) `"pussy"` → `"puts over (tricks)"`
    - `pene` (`Costò sospiri e pene`) `"penis"` → `"sorrows (pangs)"`
    - `affida` (`A me t'affida`) `"a tax on grazing land in the Papal States"` → `"entrust (trust)"`
    - `fida` (`fida e costante`) `"a tax on cultivated land"` → `"faithful"`
    - `Ps` (`Ps... Ps...`) `"abbreviation of Pesaro: a city in the Marche region, Italy"` → `"psst"`
    - `Giannina` (`l'aria dicea Giannina`) `"Ioannina / Ioannina"` → `"Giannina"`
    - `barbara` (`barbara armonia`, `barbara giornata`) `"a female given name, equivalent to English Barbara"` → `"barbarous"`
    - `ottenne` `"eight-year-old"` → `"won (obtained)"`; `moro` `"mulberry tree"` → `"I am dying (muoio)"`; `lancette` `"hands"` → `"lancets"`; `scolar` `"to drain"` → `"pupil"`; `balla` `"large bundle / falsehood"` → `"dances"`; `Zi` (`Zi... Zitti...`) `"Uncles"` → `"shh (zitti)"`; `stranutiglia` `"weirdo"` → `"sneezing powder"`; `genialotta` `"brilliant genius"` → `"good-natured"`; `zerbinotti` `"doormats"` → `"dandies"`; `giura` `"guild"` → `"swears"`; `acquetare` `"water down"` → `"quiet (calm)"`; `restami` `"awn, ear (mi: me)"` → `"remains to me"`; `corridor` `"running / racing"` → `"corridor (hallway)"`; `gelosia` `"jealousy"` → `"shuttered balcony"`; `cera` `"wax"` → `"look (complexion)"`; `die` (`die'`) `"day"` → `"gave (diede)"`; `sanità` `"army medical corps"` → `"health"`; `fiasco` `"wine flask"` → `"failure (fiasco)"`; `innesto` `"clutch"` → `"union (graft)"`; `palle` `"balls"` → `"bullets"`; `smorzo` `"dull"` → `"I put out (extinguish)"`; `prospetto` `"summary table / prospectus"` → `"back (background)"`; `quai` `"quay, wharf / platform"` → `"what (quali)"`; `scala` `"scale"` → `"ladder"`; `salva` `"volley, salvo"` → `"save yourself"` / `"save"`.
    - **Source typos fixed in glosses:** `pero` (`"pear tree"` → `"however (però)"`), `Inuti` (`Inutil`), `Lindo` (`Lindoro`), `Ê` (`è`), `si` (`"yes (sì)"`, tagged `particle`).
    - **Stripped redundant bios / Wiktionary stubs:** `Figaro`, `Rosina`, `Conte`, `Almaviva`, `Don`, `Bartolo`, `Basilio`, `Alonso`, `Fiorello`, `Marcellina`, `Ambrogio`, `Notaro`, `Caffariello`, `Andronica`, `Bombé`, `Bernardone`, `nunzia`, `Poverina`.
  - **New traps found in `cosiFanTutte` (formatted `bad` → `fixed`):**
    - **Cross-opera contamination (5th opera):** `Madama` `"madam / lady (Madama Butterfly)"` → `"madam"`.
    - `pene` `"penis"` → `"sufferings"` / `"sorrows"`; `bisogno` `"need / excrement, faeces"` → `"need"`.
    - `Ex` (`Ex cathedra`) `"Ellipsis of ex-fidanzato, ex-fidanzata..."` → `"from (Latin: ex cathedra)"`.
    - `Tai` `"initialism of tempo atomico internazionale"` → `"such (tali)"`.
    - `Pi` `"The name of the Latin script letter P/p.; pee"` → `"P (letter)"`.
    - `cangia` `"a kind of sailing boat..."` → `"changes"`; `canteran` `"chest of drawers, commode / bureau"` → `"will sing (canteranno)"`.
    - `veggio` `"hot water bottle"` → `"I see (vedo)"`; `moro`/`mora` `"mulberry tree"`/`"mulberry"` → `"I am dying (muoio)"`/`"let us die (muoia)"`.
    - `fida` `"a tax on cultivated land"` → `"faithful"`; `tosco` `"Tuscan"` → `"poison (tossico)"`; `Palla` `"ball / ball"` → `"Pallas (Athena)"`.
    - `Odimi` `"Hate me"` → `"listen to me (udirmi)"`; `Dovea` `"Where"` → `"ought I (dovevo)"` / `"was owed (doveva)"`.
    - `tormi` `"tower / rook"` → `"to rob me (togliermi)"`; `cinquina` `"an open-handed slap"` → `"five-number jackpot"`.
    - `folle` `"bellows"` → `"foolish"`; `deste` `"wake up"` → `"you gave"`; `veglio` `"old"` → `"I am awake"`; `suole` `"soles"` → `"usually (is wont to)"`; `saggi` `"essays"` → `"wiser"`.
    - `partito` `"party per pale; divided into two equal parts vertically"` → `"course"`; `filosofia` `"small pica: 11-point type"` → `"philosophy"`; `brunetto` `"a male given name"` → `"dark-haired one"`; `Mo` `"a surname"` → `"now (ora)"`; `Clara` `"a female given name"` → `"clear (chiara)"`.
    - `Furo` `"thief"` → `"were (furono)"`; `Dèe`/`Dee` `"Goddesses"` → `"must (deve)"`; `Pel` `"hair / skin"` → `"for the / through the (per il)"`; `venti` `"twenty"` → `"winds"`; `merto` `"I'm sorry"` → `"worth"` / `"merit"`; `san` `"Saint / holy"` → `"know (sanno)"`; `faci` `"do it"` → `"torches"`; `gite` `"trips"` → `"go"`; `Voli` `"Flights"` → `"let him fly"`; `Tornaro` `"I'll be back"` → `"they have returned (tornarono)"`; `Manco` `"Missing"` → `"no matter (manco mal)"`.
    - `nostri/vostri` → `"our and your"`, `li/ci` → `"them and us"`, `mia/sua` → `"my and her"` (slash-joined dual-perspective libretto tokens).
    - **Stripped redundant bios / Wiktionary stubs:** `Dorabella`, `Fiordiligi`, `Guglielmo`, `Ferrando`, `Alfonso`, `Despina`, `Despinetta`, `Don`, `Signor`, `Signora`, `Sempronio`, `Tizio`, `Penelope`, `Artemisia`, `Beccavivi`.
  - **New traps found in `donGiovanni` (formatted `bad` → `fixed`):**
    - **Cross-opera contamination (6th opera):** `Madama` `"madam / lady (Madama Butterfly)"` → `"madam"`.
    - `pene` `"penis"` → `"suffering"` / `"pangs"` / `"pain"`; `bisogno` `"need / excrement, faeces"` → `"need"`.
    - `elle` `"The name of the Latin script letter L/l."` → `"they (fem.)"`.
    - `Sel` (`Sel trangugiò`) `"a river in Campania"` → `"him whole (se lo)"`.
    - `Sara` (typo for `Sarà`) `"Sarah"` → `"it is probably (sarà)"`.
    - `Nunzio` `"a male given name from the word meaning messenger of God"` → `"messenger"`.
    - `movi` `"a surname (vi: you)"` → `"you move (muovi)"`.
    - `passata` `"glance, look / tomato purée, pureed tomatoes"` → `"went on (passed)"`.
    - `soletta` `"insole"` → `"alone"`; `cava` `"quarry"` → `"takes off"`; `falle` `"fail"` → `"give her (fa' + le)"`; `Giuratelo` `"guild (telo: telo)"` → `"swear it"`.
    - `balla` `"large bundle, bale, reap / falsehood, lie, malarkey"` → `"dance"`; `giovan` `"young / youthful"` → `"do no good (giovano)"`; `brani` `"songs"` → `"pieces"`.
    - `concio` `"ashlar"` → `"beaten up (fixed)"`; `ambascie` `"embassies"` → `"anguish"`; `inquinità` `"pollution"` → `"wickedness (iniquità)"`; `iscrizion` `"enrolment, enrollment..."` → `"inscription"`.
    - `cangia` `"a kind of sailing boat..."` → `"change"`; `mora`/`moro` `"mulberry"`/`"mulberry tree"` → `"die (muoia)"`/`"I'm dying (muoio)"`; `veggio` `"hot water bottle"` → `"I see (vedo)"`.
    - `tel` `"telly , TV"` → `"it to you (te lo)"`; `cogli` `"seize"` → `"with the (con gli)"`; `desso` `"now"` → `"him"`; `quai` `"quay, wharf / platform"` → `"what (quali)"`; `fiato` `"wind instrument"` → `"breath"`.
    - `fa` (`temer mi fa`, `poco fa`) `"ago"` → `"makes"` / `"ago"`; `zi`/`Zì` `"uncles"` → `"psst"`; `faci` `"do it"` → `"torches"`; `folle` `"bellows"` → `"foolish"`; `scempio` `"single / single"` → `"slaughter"`; `vendette` `"he sold"` → `"vengeance"`; `casino` `"brothel / mess"` → `"cottage"`; `asconderò` `"I will listen"` → `"I will hide"`; `degg'io` `"I say"` → `"must I (devo io)"`.
    - `ahbastanza` `"ahenough"` → `"enough (abbastanza)"`; `pie` (`in pie'`) `"pie'"` → `"feet"`; `trassì` `"trass"` → `"I led (trassi)"`; `ritiro` `"withdrawal / collection"` → `"convent (retreat)"`.
    - **Stripped redundant bios / Wiktionary stubs:** `Don`, `Giovanni`, `Giovannino`, `Leporello`, `Commendatore`, `Ottavio`, `Elvira`, `Masetto`, `Zerlina`, `Poverina`, `bricconcella`, `Pluton`, `Venere`, `Signor`, `Signore`, `Signora`.
  - **New traps found in `nozzeDiFigaro` (formatted `bad` → `fixed`):**
    - **Cross-opera contamination (7th opera):** `Madama` / `madama` `"madam / lady (Madama Butterfly)"` → `"madam"` / `"my lady"`.
    - `pene` (`se in pianti e in pene`, `e le pene compensi il piacer`) `"penis"` → `"sorrows"` / `"pains"`.
    - `bisogno` `"need / excrement, faeces"` → `"need"`; `feci` `"faeces/feces"` → `"I did"`; `amplesso` `"intercourse / embrace"` → `"embrace"`.
    - `Parmi` `"Parmesan"` → `"it seems to me"`; `Restaci` `"awn, ear (ci: us)"` → `"stay here"`; `perdiam` `"damn"` → `"let us waste"`; `serbo` / `serba` `"Serbian"` → `"I keep"` / `"keeps"`.
    - `don` (`don, don` bell sounds) `"Father / A title of respect..."` → `"dong (bell sound)"`; `din` `"dyn"` → `"ding (bell sound)"`.
    - `Contino` `"Continue"` → `"young Count"`; `tappetto` `"small plug / shorty, tich, midget"` → `"cloth (tappeto)"`; `picchio` `"woodpecker"` → `"I knock"`.
    - `tai` `"initialism of tempo atomico internazionale"` → `"such (tali)"`; `ex` (`ex abrupto`) `"Ellipsis of ex-fidanzato..."` → `"from (Latin)"`.
    - `veggio` `"hot water bottle"` → `"I see (vedo)"`; `lice` `"high school"` → `"is it permitted"`; `moro` / `Mora` `"mulberry tree"` / `"mulberry"` → `"I am dying (muoio)"` / `"let him die (muoia)"`.
    - `saltato` `"browned, sautéed"` → `"jumped"`; `creta` `"Crete"` → `"clay"`; `fioretti` `"foils"` → `"little flowers"`; `fassi` `"phase, stage, period..."` → `"appears (si fa)"`.
    - `partito` `"party per pale; divided into two equal parts vertically"` → `"side"` / `"decision"` / `"left"`; `parto` `"childbirth, labour/labor, parturition"` → `"I leave"`.
    - `manca` `"left hand / left"` → `"is missing"` / `"fails"` / `"remains"` / `"left"`; `merto` `"I'm sorry"` → `"merit"` / `"I deserve"`; `involommi` `"I'm sorry"` → `"stole from me"`.
    - `balia` `"wet nurse / birds from the family Muscicapidae"` → `"wet nurse"`; `valloni` `"Walloons"` → `"valleys"`; `cangia` `"a kind of sailing boat..."` → `"changes"`.
    - `deste` / `desti` `"wake up"` → `"gave"`; `die` `"day"` → `"gave (diede)"`; `degg'io` `"I say"` → `"must I"`; `avvi` `"hail (vi: you)"` → `"is there"`; `prestanza` `"presence, good looks"` → `"loan"`.
    - `patente` `"obvious"` → `"commission"`; `gabinetto` `"cabinet / ministry, government"` (and typo `gabinettto` `"toilet"`) → `"dressing room"`.
    - `vendette` `"he sold"` → `"vengeance"`; `colti` `"cultured"` → `"picked"`; `ridotta` `"fort, redoubt"` → `"reduced"`; `Forbitevi` `"Sober yourselves"` → `"wipe"`.
    - `Fissiamgli` `"Let's stare at him"` → `"let us set for him"`; `ficcan` `"nosy"` → `"stick (ficcano)"`; `impari` `"uneven, unequal / odd"` → `"let him learn"`.
    - `mio/tuo`, `lor/miei`, `ci/li`, `ho/ha`, `mia/sua`, `Lascialo/Lasciami`, `conoscermi/conoscerla/conoscervi` (slash-joined editorial variant tokens).
    - **Stripped redundant bios / Wiktionary stubs:** `Figaro`, `Susanna`, `Conte`, `Contessa`, `Bartolo`, `Marcellina`, `Basilio`, `Cherubino`, `Barbarina`, `Curzio`, `Antonio`, `Rosina`, `Don`, `Signor`, `Signore`, `Signora`, `cugina`, `cugino`, `figliuola`, `poverina`, `forestiera`, `consigliera`, `Smorfiosa`.
  - **Note on `falstaff` (cleanest Italian source data):** Unlike the earlier Wiktionary-scraped Italian libretti, `falstaff` was originally generated with a context-aware pipeline—accurate POS tags, rich grammar notes, and no vulgar/homograph Wiktionary garbage. The pass consisted purely of disambiguating multi-sense slash glosses (`a / b / c`) to a single exact contextual meaning while preserving concise poetic/apocopic anchors (e.g. `(furore)`, `(per il)`, `(dobbiamo)`).
  - **Dialect lines** (e.g. Roman dialect in `tosca` Act 3 shepherd song: `rimanno`, `smoveno`, `foje`) and **stage directions** embedded inline as sung lines need the same token-gloss cleanup (plus Latin prayers in `tosca` Act 1/2).
- **Poetic contractions & apocopes (keep brief parenthetical anchors for learners!):**
  - `pel` → `"for the / through the (per il)"` (often dumped as `"hair / skin"`)
  - `pei` → `"along/for the (per i)"`
  - `cogli` → `"with the"` (often dumped as `"seize"`)
  - `vel` / `tel` / `nol` / `men` / `sallo` / `avvi` → `"it to you (ve lo)"`, `"it to you (te lo)"`, `"not it (non + lo)"`, `"me of it (me ne)"`, `"knows it (sa lo)"`, `"there is (ha + vi)"`
  - `or` / `vo'` / `vò` / `dee` / `degg'io` / `tai` / `quai` / `san` / `die'` / `fe'` → poetic `"now (ora)"`, `"I want (voglio)"`, `"must (deve)"`, `"must I (devo io)"`, `"such (tali)"`, `"what (quali)"`, `"know how (sanno)"`, `"gave (diede)"`, `"made (fece)"`
  - `di` vs `dì`: unaccented `di` occasionally stands for poetic `dì` (`"day"`); `validate-libretti.py` flags closed-class `di` if tagged `noun`, so fix both `original` and token to `dì` when it truly means `"day"`.
- **Pervasive POS errors in Italian:** common closed-class and inflected words (`e`, `ma`, `che`, `non`, `è`, `sono`, `ha`, `mio`, `tuo`, `suo`, `questo`, `quello`, `qui`, `là`, `già`, `più`, `mai`, `sì`, `no`, `o`, `ah`, `oh`) are routinely tagged `noun` in raw data.
- **False-friend verbs / adjectives:** `erravano` (`"were wandering"`, not `"wrong"`), `colti` (`"caught"`, not `"cultured"`), `ignorano`/`ignorate` (`"do not know"`, not `"ignore"`), `manca` (`"is missing/fails"`, not `"left hand"`), `tormenta` (`"torments"`, not `"snowstorm"`), `divisa` (`"torn"`, not `"uniform"`), `spenta` (`"dead/quenched"`, not `"turned off"`), `date` (`"give"`, not `"dates"`), `messa` (`"put"`, not `"mass"`), `grata` (`"grateful"`, not `"grating"`), `fiera` (`"proud"`, not `"fair"`), `miti`/`cori` (`"gentle"`/`"hearts"`, not `"myths"`/`"choirs"`), `asse` (`"ace"`, not `"axle"`), `cale` (`"matters"`, not `"hauls"`), `volga` (`"be addressed"`, not `"vulgar"`), `assidi` (`"sit down"`, not `"sieges"`), `Cessi` (`"cease"` / `"I yielded"`, not `"privies"`).
- **Faux-archaic dictionary leftovers:** `lookest`, `listenest`, `wantest`, `hearest`, `speakest`, `knowest`, `believest`, `openest`, `returnest`, `givest`, `hast`, `wilt`, `thee`, `thou`.

### 6.3 Recurring German Traps (Phase 1 — Completed 3/3)
- MT hallucinations fixed across `fidelio`, `tannhaeuser`, `dieZauberfloete`: `weihn`, `werft`, `Schoss`, `verleih`, `gefallen`, `Berücke`, `Kehrest`, `vergöss'`, `Unglücksel'gem`, `des Bundes`, `unterläge`, `Stricken`, `Reisgefährten`, `gebracht`.
- Keep modal particles clear and remove faux-archaic English (`thee`, `thou`, `wast`, `sayest`, `darest`).

### 6.4 Recurring French Traps (Phase 3 — Completed 2/2)
- Both French operas (`faust` and `carmen`) are heavily Wiktionary-scraped with systematic homograph, POS, and surface-form bugs:
  - **`La(int)=la (sung syllable)`** on virtually every feminine definite article `la` (and object pronoun `"her"`/`"it"`).
  - **`A(ver)=has (3rd sg. pres.)`** on unaccented preposition `À` (`"to"`/`"at"`).
  - **Pervasive POS errors:** `des`/`du`/`au`/`aux` tagged `par`/`pre`, `en` tagged `pro` when preposition, `ce`/`cet`/`cette`/`ces`/`mon`/`ma`/`mes`/`ton`/`ta`/`son`/`sa`/`ses`/`notre`/`nos`/`votre`/`vos`/`leur`/`leurs` tagged `pro` when adjective, `un`/`une` tagged `adj` when article, `as(nou)=ace (in cards)` for *tu as*.
  - **Notable Wiktionary homographs fixed in `faust`:** `plonge` `"the work of washing dishes"` → `"plunges"`, `glisse` `"skiing"` → `"slips"`, `attache` `"Fastener."` → `"binds"`, `tremble` `"aspen"` → `"trembles"`, `brise` `"to break"` → `"breeze"`, `Valsons` `"Waltons"` → `"let us waltz"`, `écus` `"ECU"` → `"crowns"`, `dès` `"Audio ):"` → `"from"`, `Ouf` `"Used to represent the cry of a pig."` → `"phew"`, `Verse` `"only used in sinus verse"` → `"pour"`, `ris` `"reef"` → `"laugh"`, `but` `"aim / goal"` → `"drank"`, `mûre` `"mulberry / blackberry"` → `"ripe"`, `glace` `"ice cream"` → `"mirror"`, `Jetée` `"Pier"` → `"thrown"`, `élats` `"states"` (typo for *éclats*), `a4_s4_c3_l1` literal `"Her brother!"` → `"Her sister!"`.
  - **Notable Wiktionary homographs fixed in `carmen`:** `donnée` `"data"` → `"given"`, `ailles` `"wings"` → `"go (subj.)"`, `allée` `"driveway"` → `"gone"`, `été` `"summer"` → `"been"`, `jetée` `"pier"` → `"thrown"`, `mise` `"putting"` → `"placed"`, `arrivée` `"arrival"` → `"arrived"`, `aie` `"ouch"` → `"have (subj.)"`, `as` `"ace (in cards)"` → `"have"`, `perdant` `"loser"` → `"losing"`, `adresse` `"address / send"` → `"skill"`, `Est-elle` `"east (est-elle)"` → `"is it"`, `Mets-toi` `"dish (mets-toi)"` → `"sit"`, `Écoute-moi` `"the act of listening"` → `"listen to me"`, `tiens-toi` `"used to show uncertainty; like, you know"` → `"keep yourself"`, `fait-il` `"fact (fait-il)"` → `"is he doing"`, `durent` `"had to / must have"` → `"last"`, `tarde` `"late (fem.)"` → `"delays"`, `épargnes` `"savings"` → `"spare"`, `voyant` `"indicator"` → `"seeing"`, `Étincelle` `"spark"` → `"sparkles"`, `épouvante` `"dread / terror / horror"` → `"frightens"`, `rive` `"bank / shore"` → `"rivets"`, `fier` `"proud (masc.)"` → `"trust"`, `part` `"departs"` → `"part"` / `"behalf"`, `lance` `"throws / casts / flings"` → `"lance"`, `arme` `"weapon / arm"` → `"cocks"`, `manche` `"sleeve / handle"` → `"game"`, `court` `"short / brief"` → `"runs"`, `entre` `"between / among"` → `"enter"`, `Drôle` `"strange / funny / odd"` → `"rogue"`, `partie` `"departed"` → `"part"`, `rêve` `"to dream"` → `"dream"`.

### 6.5 Learner Context & Gloss Style
- The user knows German well, but is still learning Italian and French.
- For Italian/French, prefer **plain modern English + a concise parenthetical anchor only when a form is contracted, apocopated, or poetic** (e.g. `"for the (per il)"`, `"it to you (ve lo)"`, `"must I (poetic 'devo io')"`, `"one (impersonal)"`).
- **Non-obvious notes only:** strip junk Wiktionary name stubs (`"a male given name..."`, `"a female given name..."`), verbose encyclopedia definitions, and redundant character bios (e.g., `Aida (Ethiopian princess)` → `"Aida"`, `Radamès (captain of the Egyptian guard)` → `"Radamès"`).

### 6.6 Tooling & Validator Gotchas
- `scripts/opera_review_tool.py extract` for 100-line chunks can exceed `run_command` inline truncation (~23KB): **always redirect `extract` to a scratch file** and read it with `read_file`.
- Patch JSON schema for `apply`:
  ```json
  {
    "lines": {
      "<line_id>": {
        "literal": "optional updated line",
        "tokens": {
          "<word>": {"pos": "verb", "meaning": "single contextual meaning"}
        }
      }
    }
  }
  ```
- Valid POS tags: `noun`, `verb`, `adjective`, `adverb`, `pronoun`, `preposition`, `conjunction`, `interjection`, `particle`, `idiom`.
- `validate-libretti.py` flags:
  - Archaic words in `literal` (e.g. `"Alas"` — replace with `"Ah"` / `"Oh"`).
  - Closed-class words tagged as `noun` (e.g. unaccented `di` used for poetic `dì`).
- **Automated validators do NOT catch semantic hallucinations or shifted `literal` blocks.** Every act must be read line by line in full context (no `--slash-only`).

---

## 7. Post-Completion Polish Backlog (Recorded for Future Sessions)

All 21 operas are complete (`0 | 0` slashes, Tier 1 boilerplate stripped, catalog-wide QC done). The items below are **deferred polish / editorial ideas** to revisit after real opera-watching use:

1. **Static French idiom parentheticals (`151` tokens in `carmen` & `faust`):**
   - Wiktionary/dictionary scraper left static `(phrase: meaning)` hints on common French words even when that phrase does not appear in the line (e.g. `fois → time (une fois: once)` inside `la première fois`; `parce → because (parce que: because)`; `peur → fear (avoir peur: to be afraid)`; `plaît → pleases (s'il vous plaît: please)`).
   - **Action:** Strip irrelevant static `(phrase: meaning)` hints where the phrase isn't present or is already obvious from the line.
2. **Complete-thought translation vs. arbitrary verse line breaks (larger architectural/editorial question):**
   - Libretto verse frequently splits a single clause across 2–4 short sung lines (enjambment), making line-by-line literal English feel choppy or fragmented when lines don't align cleanly.
   - **User preference:** Fewer mid-clause line breaks and translations that cover the entire thought cleanly rather than arbitrarily chopping at a comma or libretto line break.
   - **Action:** Evaluate after watching a full opera with the app — decide whether to merge/group clauses in display or add a phrase-grouped translation mode without breaking sung-line tracking.
3. **Unified "explain the wordplay" standard across all 21 operas (plus optional grammar-note toggle):**
   - Right now *Falstaff* and the 3 German operas have rich dramatic/wordplay notes (puns, double entendres, modal particle tone), while most Wiktionary-sourced Italian and French operas have clean literal + token glosses with far fewer dramatic/wordplay notes.
   - Also normalize `2,021` hyphenated Italian prepositions (`to-the`, `of-the`, `in-the`, `from-the`, `with-the`, `on-the` → `to the`, `of the`, etc.) so all 21 operas share one consistent gloss style.
   - Consider adding a UI toggle for grammar/case notes (`(dat.)`, `(acc.)`, `(gen.)`, `(partitive)`, etc.) so scholarship stays accessible without getting in the way of enjoying the opera.
