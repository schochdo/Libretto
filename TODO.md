# Libretto: To-Do, In-Progress & Unfinished Features

This document tracks identified shortcomings, in-progress enhancements, and future architectural priorities for the **Libretto** project.

---

## 1. High Priority: Search & Discovery Overhaul

### [x] COMPLETED (v1.0.1): Opera-Wide Search with Jump Navigation
- Implemented real-time multi-act, multi-scene search across all lines, speaker names, and word tokens.
- Added interactive popover results dropdown in `Navbar.tsx` displaying act/scene tags, character badges, and snippets.
- Added smooth scroll and automatic cue focus when jumping directly to matching lines.

### [ ] Remaining Search Enhancements:
- Visual search term highlighting (yellow highlight on matching words in the reader).
- Character filter chips (e.g. "Only Papageno's cues").

---

## 2. High Priority: Opera Catalog & Composer Presentation

### [x] COMPLETED (v1.0.1): Composer & Title Attribution in Navbar
- Enhanced opera selector dropdown in `Navbar.tsx` to prominently show Composer, Original Title, English Title, and Language.

### [ ] Planned Catalog Enhancements:
- Dedicated Opera Library Gallery Modal with composer portraits, synopsis previews, and historical era filters.
- Grouping by composer or language with `<optgroup>` tags as repertoire grows beyond 10 operas.

---

## 3. Pedagogical & Rehearsal Features

### 3.1 "Performance Cut" / Audio Recording Mode
- **Background**: Commercial recordings and modern theatrical productions routinely cut large portions of spoken German dialogue (in *Die Zauberflöte* and *Fidelio*). When listening to an audio recording, users encounter hundreds of lines of text that are omitted on the album.
- **Proposed Feature**: A toggle switch (`All Dialogue` vs. `Arias & Musical Numbers Only`).
  - When in *Arias Only* mode, spoken dialogue scenes are collapsed or dimmed, allowing users to seamlessly follow along with audio recordings.

### 3.2 Public Domain Audio Synchronization
- **Background**: Currently, audio is synthesized on the fly via the browser's Web Speech API (TTS). While helpful for pronunciation, TTS lacks operatic singing and orchestral accompaniment.
- **Proposed Feature**:
  - Link public domain historic recordings (from the Internet Archive and Musopen).
  - Add line-by-line timestamp synchronization so the reader automatically scrolls in time with a live recording.

---

## 4. Pipeline & Developer Tooling
 
 ### [x] COMPLETED (v1.2.0): Interactive Scene Setting & Stage Direction Assistant
 - Replaced static "walls of text" in stage directions with `SceneSettingCard.tsx`.
 - Sentence-by-sentence proportional alignment with numbered bilingual cards.
 - Synchronized bilingual hover highlighting between original and English.
 - Line-level audio pronunciation (`Volume2`) for stage directions via Web Speech API.
 - Movement/thematic section segmentation for multi-paragraph scene descriptions (e.g. Tannhäuser Bacchanal).
 - Dual display modes: `[Aligned Sentences]` and `[Paragraph Flow]`.
 - Overarching general Act Setting card on opening scenes with audio.

 ### [x] COMPLETED (v1.2.0): Formatting, Line Breaks & Overhanging Hyphen Cleanups
 - Healed OCR-induced split-word hyphenation across lines in *Fidelio* (`verständiger`, `gleichgestimmter`, `dürfen`, `ungefähr`, `verlieren`, `hartherziger`, `entdecken`).
 - Eliminated all trailing hanging hyphens (`: -`, `, -`, `! -`, `? -`, `. -`, ` -`) across *Tannhäuser* verses.
 - Smoothed 400+ hyphenated grammatical calques across *Die Zauberflöte* and *Fidelio*.

 ### [x] COMPLETED (v1.2.0): Universal Source-Agnostic Importer Tool (`scripts/import_opera.py`)
 - Source-agnostic ingestion engine supporting local text, HTML, JSON, remote HTTP/HTTPS URLs, and bilingual parallel streams (`--format parallel`).
 - Linguistic tokenization powered by German (`german_master_lexicon.json`) and Italian (`falstaff_master_lexicon.json`, `large_italian_vocab.json`) lemma databases.
 - Accurate compound-verb & German *Perfekt* auxiliary participle handling (`is_german_participle`, auxiliary awareness).
 - Robust POS heuristic tagger with comprehensive closed-class word dictionaries (particles, pronouns, prepositions, conjunctions, adverbs) for German and Italian.
 - Automated translation smoothing and registration (`--register`) in `src/data/operas.ts`.

 ### [x] COMPLETED (v1.2.0): Corpus Standardization & Grammar Alignment
 - Uniform high standard applied across all master operas (*Die Zauberflöte*, *Fidelio*, *Tannhäuser*, *Falstaff*).
 - Reclassified German predicate past participles with auxiliary verbs from adjective to verb.
 - Replaced 100% of defective translations in *Fidelio* (reduced residual German words in literal translations from 218 to 0).
 - Normalized hyphenated pronoun calques and smoothed rigid word-order inversions in *Die Zauberflöte*.

 ### [x] COMPLETED (v1.1.0): Dynamic Code-Splitting & On-Demand Chunk Loading
 - Decoupled `OPERA_CATALOG` into lightweight `OperaSummary` metadata and async dynamic loaders (`OPERA_LOADERS`).
 - Opera libretti loaded on-demand with caching (`loadOperaById`) and loading spinner fallback.
 - Reduced initial core bundle size from **2,698 kB** (700 kB gzip) down to **298 kB** (89 kB gzip) — an **89% initial payload reduction**.
 - Configured Vite build output to split each opera into its own chunk (`opera-[name]-[hash].js`), eliminating all chunk size build warnings.

---

## 5. Upcoming Repertoire Priorities

- [ ] **Mozart / Da Ponte**:
  - *Don Giovanni* (Italian, 1787)
  - *Le Nozze di Figaro* (Italian, 1786)
  - *Così fan tutte* (Italian, 1790)
- [ ] **Verdi**:
  - *La Traviata* (Italian, 1853)
  - *Rigoletto* (Italian, 1851)
  - *Otello* (Italian / Boito, 1887)
- [ ] **French Repertoire**:
  - *Carmen* (Bizet, French, 1875 - complete dialogue version)
- [ ] **Wagner**:
  - *Tristan und Isolde* (German, 1865)
  - *Der fliegende Holländer* (German, 1843)
- [ ] **Puccini**:
  - *La Bohème* (Italian, 1896)
  - *Tosca* (Italian, 1900)

---

## Aria / Piece Tagging (prerequisite for top-level aria search)

**Goal:** top-level search finds opera names and arias and opens the exact start of the piece. Line-by-line search stays inside the open opera. See the search design discussion: top level = opera + aria index (small, build-time), in-opera = line search over the already-loaded opera (no extra load).

**Why this is blocked:** `pieceTitle` on cues is very uneven. Run `npm run tag-report` for current coverage. At last count 10 of 21 operas had no tags at all (aida, barbiereDiSiviglia, donPasquale, faust, ilTrovatore, luciaDiLammermoor, madamaButterfly, norma, tosca, turandot) and Rigoletto and La Traviata had 1 tagged cue each.

**Model:** tags subdivide acts like the track list on a recording. A piece starts at the first cue of an unbroken run of the same `pieceTitle`; only the start cue strictly needs the tag. Recitative and dialogue are NOT tagged; users find those lines with in-opera line search. Search "Nessun dorma" from anywhere (even before an opera is selected) and the app must load that opera and zoom to the piece's first line, so cross-opera navigation (select opera, wait for load, then scroll to line) is part of this work.

**Naming:** use the incipit (first printed line of the piece) or the libretto's own heading. Do not copy track names from scores or discographies, so every tag can be checked against the libretto.

**Tag rule (follows the libretto-fidelity rule):**
- Name each piece as the printed libretto names it (numbered-piece heading, or first line of the piece when the libretto has no title). Never invent or guess a title or a location; if unsure, leave untagged and note it.
- Set `"pieceTitle"` on every cue that belongs to the piece, so the first tagged cue marks the start.
- Piece types to tag: arias, cavatinas, duets, trios and larger ensembles, choruses, finales. Never tag recitative or dialogue.
- No score commentary, no duplicated lines for sung repeats.

**Work order:**
1. The four `celebratedPieces` per opera in `src/data/operas.ts` first (Casta diva, Nessun dorma, La donna è mobile, ...).
2. The 10 untagged operas, then thin ones (Rigoletto, La Traviata, Falstaff).
3. Remaining pieces per opera.

**After tagging coverage is decent:**
- [ ] Build-time script writes a small piece index (opera, act, scene, piece title, first line id) for top-level search.
- [ ] Top-level search groups results as Operas and Pieces, each labeled with its full path (e.g. "Rigoletto · Act 3 · Scene 1 · La donna è mobile") and opens at that line.
- [ ] Top-level search no longer returns line matches; in-opera search stays line by line.
- [ ] Cross-opera jump: selecting a piece result from the catalog or another opera loads that opera, then scrolls to the piece's first line.
- [ ] Optional second use of the tags: a per-act contents (track list) view for browsing.

**Not planned:** a full-text line index across all operas (would add 1-2 MB to search; the piece index covers how people actually look things up).
