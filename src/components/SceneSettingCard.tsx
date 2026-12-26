import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Square, BookOpen, Layers, AlignLeft } from 'lucide-react';
import { SupportedLanguage, SettingSegment } from '../types/libretto';
import { speakText, stopSpeech, getSpeechRate } from '../utils/speech';

interface SceneSettingCardProps {
  originalDescription?: string;
  description?: string;
  settingSegments?: SettingSegment[];
  language: SupportedLanguage;
  actOriginalSetting?: string;
  actSetting?: string;
  isOpeningScene?: boolean;
}

interface AlignedSegment {
  id: string;
  original: string;
  translation: string;
}

interface SectionData {
  title?: string;
  originalParagraph: string;
  translationParagraph: string;
  segments: AlignedSegment[];
}

/**
 * Splits text into sentences by sentence-ending punctuation, preserving
 * common abbreviations, honorifics, and quotations.
 */
function splitIntoSentences(text: string): string[] {
  if (!text) return [];

  // Protect common honorifics & abbreviations across English, German, Italian, French
  const abbrList = [
    'Dr.', 'Mr.', 'Mrs.', 'Ms.', 'Prof.', 'Sr.', 'Jr.', 'St.',
    'M.', 'Mme.', 'Mlle.', 'Sig.', 'Sig.ra', 'Dott.',
    'z. B.', 'd. h.', 'u. a.', 'ca.', 'etc.', 'vs.'
  ];

  let clean = text.trim();
  const placeholders: { placeholder: string; original: string }[] = [];

  abbrList.forEach((abbr, idx) => {
    if (clean.includes(abbr)) {
      const ph = `__ABBR_${idx}__`;
      placeholders.push({ placeholder: ph, original: abbr });
      clean = clean.split(abbr).join(ph);
    }
  });

  // Protect quoted exclamations or repeated punctuation
  clean = clean.replace(/([!?]+(?:\.{2,})?)\s+(?=[a-zà-öø-ÿ])/gi, '$1 ');

  // Split on sentence-ending punctuation (. ! ?) followed by whitespace and a capitalized word or quote opening
  const raw = clean.split(/(?<=[.!?]["'»”]?)\s+(?=[A-ZÄÖÜÀ-ÖØ-ß"“'«(—])/g);

  return raw
    .map(s => {
      let restored = s.trim();
      placeholders.forEach(({ placeholder, original }) => {
        restored = restored.split(placeholder).join(original);
      });
      return restored;
    })
    .filter(Boolean);
}

/**
 * Proportionally pairs original sentences with translation sentences
 */
function alignSentences(origSentences: string[], transSentences: string[], sectionPrefix: string): AlignedSegment[] {
  if (origSentences.length === 0 && transSentences.length === 0) return [];
  
  if (origSentences.length === 0) {
    return transSentences.map((t, idx) => ({
      id: `${sectionPrefix}_t${idx}`,
      original: '',
      translation: t
    }));
  }

  if (transSentences.length === 0) {
    return origSentences.map((o, idx) => ({
      id: `${sectionPrefix}_o${idx}`,
      original: o,
      translation: ''
    }));
  }

  // Exact 1-to-1 match
  if (origSentences.length === transSentences.length) {
    return origSentences.map((orig, idx) => ({
      id: `${sectionPrefix}_s${idx}`,
      original: orig,
      translation: transSentences[idx]
    }));
  }

  // If counts differ, cluster proportionally so every sentence has a corresponding translation
  const segments: AlignedSegment[] = [];
  const oLen = origSentences.length;
  const tLen = transSentences.length;

  if (oLen > tLen) {
    // Group original sentences to match translation sentences
    let oIdx = 0;
    for (let tIdx = 0; tIdx < tLen; tIdx++) {
      const nextOIdx = Math.round(((tIdx + 1) / tLen) * oLen);
      const oGroup = origSentences.slice(oIdx, nextOIdx).join(' ');
      segments.push({
        id: `${sectionPrefix}_map_${tIdx}`,
        original: oGroup,
        translation: transSentences[tIdx]
      });
      oIdx = nextOIdx;
    }
  } else {
    // Group translation sentences to match original sentences
    let tIdx = 0;
    for (let curO = 0; curO < oLen; curO++) {
      const nextTIdx = Math.round(((curO + 1) / oLen) * tLen);
      const tGroup = transSentences.slice(tIdx, nextTIdx).join(' ');
      segments.push({
        id: `${sectionPrefix}_map_${curO}`,
        original: origSentences[curO],
        translation: tGroup
      });
      tIdx = nextTIdx;
    }
  }

  return segments;
}

/**
 * Builds aligned sections from multi-paragraph or single-paragraph descriptions,
 * or utilizes explicit pre-aligned segments if available.
 */
function buildSections(originalText?: string, translationText?: string, preAligned?: SettingSegment[]): SectionData[] {
  if (preAligned && preAligned.length > 0) {
    return [{
      originalParagraph: originalText || preAligned.map(s => s.original).join(' '),
      translationParagraph: translationText || preAligned.map(s => s.translation).join(' '),
      segments: preAligned.map((s, idx) => ({
        id: `seg_${idx}`,
        original: s.original,
        translation: s.translation
      }))
    }];
  }

  if (!originalText && !translationText) return [];

  const origParas = (originalText || '').split(/\n\n+/).map(p => p.trim()).filter(Boolean);
  const transParas = (translationText || '').split(/\n\n+/).map(p => p.trim()).filter(Boolean);

  const numSections = Math.max(origParas.length, transParas.length);
  const sections: SectionData[] = [];

  // Known movement titles for extensive multi-paragraph descriptions (e.g. Tannhäuser Bacchanal)
  const movementTitles = [
    'Stage Setting & Scenic Layout',
    'Choreography & Bacchanale',
    'Intervention of the Graces & Cupids',
    'Europa Vision & Descending Mist',
  ];

  for (let i = 0; i < numSections; i++) {
    const origP = origParas[i] || '';
    const transP = transParas[i] || '';
    const oSens = splitIntoSentences(origP);
    const tSens = splitIntoSentences(transP);

    sections.push({
      title: numSections > 1 ? (movementTitles[i] || `Section ${i + 1}`) : undefined,
      originalParagraph: origP,
      translationParagraph: transP,
      segments: alignSentences(oSens, tSens, `sec${i}`)
    });
  }

  return sections;
}

export const SceneSettingCard: React.FC<SceneSettingCardProps> = ({
  originalDescription,
  description,
  settingSegments,
  language,
  actOriginalSetting,
  actSetting,
  isOpeningScene
}) => {
  const [viewMode, setViewMode] = useState<'aligned' | 'paragraph'>('aligned');
  const [hoveredSegmentId, setHoveredSegmentId] = useState<string | null>(null);
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const activeAudioIdRef = useRef<string | null>(null);
  activeAudioIdRef.current = activeAudioId;

  useEffect(() => {
    return () => {
      if (activeAudioIdRef.current !== null) {
        stopSpeech();
      }
    };
  }, []);

  const sections = buildSections(originalDescription, description, settingSegments);
  const hasDescription = sections.length > 0;
  const hasActSetting = isOpeningScene && (Boolean(actOriginalSetting) || Boolean(actSetting));

  if (!hasDescription && !hasActSetting) return null;

  const handleSpeak = (text: string, id: string) => {
    if (activeAudioId === id) {
      stopSpeech();
      setActiveAudioId(null);
      return;
    }
    setActiveAudioId(id);
    const started = speakText(text, language, getSpeechRate(), undefined, undefined, undefined, () => {
      setActiveAudioId(current => (current === id ? null : current));
    });
    if (!started) {
      setActiveAudioId(null);
    }
  };

  return (
    <div className="space-y-4 my-6">
      
      {/* Overarching Act Setting (Only on Opening Scene) */}
      {hasActSetting && (
        <div 
          className="rounded-xl p-4 sm:p-5 border transition-all text-left shadow-sm"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.04)'
          }}
        >
          <div className="flex items-center justify-between pb-2 mb-2 border-b" style={{ borderColor: 'var(--border-color)' }}>
            <span className="font-display font-bold uppercase tracking-wider text-xs flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
              <BookOpen className="w-3.5 h-3.5" />
              General Act Setting
            </span>
            {actOriginalSetting && (
              <button
                type="button"
                onClick={() => handleSpeak(actOriginalSetting, 'act_setting')}
                className={`px-2 py-1 rounded-md border transition-all flex items-center gap-1.5 text-xs cursor-pointer ${
                  activeAudioId === 'act_setting' ? 'opacity-100 font-semibold' : 'opacity-75 hover:opacity-100 border-transparent'
                }`}
                style={{
                  color: 'var(--accent)',
                  borderColor: activeAudioId === 'act_setting' ? 'var(--accent)' : 'transparent',
                  backgroundColor: activeAudioId === 'act_setting' ? 'var(--bg-active)' : 'transparent'
                }}
                title={activeAudioId === 'act_setting' ? 'Stop reading' : 'Listen to Act Setting'}
                aria-label={activeAudioId === 'act_setting' ? 'Stop reading Act Setting' : 'Listen to Act Setting'}
              >
                {activeAudioId === 'act_setting' ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>Stop</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Listen</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 @[540px]:grid-cols-2 gap-4 @[540px]:gap-6 text-sm sm:text-base leading-relaxed">
            {actOriginalSetting && (
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider block mb-1 opacity-70">
                  Original Setting
                </span>
                <p className="font-libretto italic text-base sm:text-lg opacity-95 break-words">
                  {actOriginalSetting}
                </p>
              </div>
            )}
            {actSetting && (
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-wider block mb-1 opacity-70" style={{ color: 'var(--accent)' }}>
                  Setting Translation
                </span>
                <p className="opacity-90 font-sans leading-relaxed break-words">
                  {actSetting}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Scene Setting & Action Card */}
      {hasDescription && (
        <div 
          className="rounded-xl border transition-all text-left shadow-sm overflow-hidden"
          style={{
            borderColor: 'var(--border-color)',
            backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.03)'
          }}
        >
          {/* Card Header & View Switcher */}
          <div 
            className="px-3.5 @[520px]:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2.5"
            style={{ 
              borderColor: 'var(--border-color)',
              backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.05)'
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span 
                className="font-display font-bold uppercase tracking-wider text-xs @[520px]:text-sm flex items-center gap-1.5"
                style={{ color: 'var(--accent)' }}
              >
                <Layers className="w-4 h-4 shrink-0" />
                <span>Scene Action & Stage Directions</span>
              </span>
              <span className="text-xs opacity-65 hidden @[560px]:inline shrink-0">
                ({sections.reduce((acc, s) => acc + s.segments.length, 0)} aligned sentences)
              </span>
            </div>

            {/* View Mode Controls */}
            <div 
              className="inline-flex items-center rounded-lg p-0.5 border text-xs font-medium shrink-0 max-w-full"
              style={{ borderColor: 'var(--border-color)' }}
            >
              <button
                onClick={() => setViewMode('aligned')}
                className={`flex items-center gap-1 px-2 @[460px]:px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'aligned' 
                    ? 'shadow-xs font-semibold' 
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: viewMode === 'aligned' ? 'var(--bg-active)' : 'transparent',
                  color: viewMode === 'aligned' ? 'var(--accent)' : 'inherit'
                }}
                title="View sentence-by-sentence translation pairs"
              >
                <Layers className="w-3 h-3 shrink-0" />
                <span className="hidden @[460px]:inline">Aligned Sentences</span>
                <span className="@[460px]:hidden">Aligned</span>
              </button>

              <button
                onClick={() => setViewMode('paragraph')}
                className={`flex items-center gap-1 px-2 @[460px]:px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'paragraph' 
                    ? 'shadow-xs font-semibold' 
                    : 'opacity-70 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: viewMode === 'paragraph' ? 'var(--bg-active)' : 'transparent',
                  color: viewMode === 'paragraph' ? 'var(--accent)' : 'inherit'
                }}
                title="View as continuous paragraphs with interactive tap/hover sync"
              >
                <AlignLeft className="w-3 h-3 shrink-0" />
                <span className="hidden @[460px]:inline">Paragraph Flow</span>
                <span className="@[460px]:hidden">Paragraph</span>
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-3.5 @[520px]:p-5 space-y-6">
            {sections.map((section, secIdx) => (
              <div key={secIdx} className="space-y-3">
                {/* Movement / Paragraph Heading (if multi-paragraph) */}
                {section.title && (
                  <div className="flex items-center gap-2 pt-1 pb-1 border-b" style={{ borderColor: 'var(--border-color)' }}>
                    <span 
                      className="text-xs uppercase font-bold tracking-widest px-2 py-0.5 rounded"
                      style={{ 
                        backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.12)', 
                        color: 'var(--accent)' 
                      }}
                    >
                      {section.title}
                    </span>
                  </div>
                )}

                {/* View 1: Sentence-by-Sentence Aligned Pairs */}
                {viewMode === 'aligned' ? (
                  <div className="space-y-2">
                    {section.segments.map((seg, sIdx) => {
                      const isHovered = hoveredSegmentId === seg.id;
                      const isSelected = selectedSegmentId === seg.id;
                      const isPlaying = activeAudioId === seg.id;
                      const isHighlighted = isHovered || isSelected || isPlaying;

                      return (
                        <div
                          key={seg.id}
                          onMouseEnter={() => setHoveredSegmentId(seg.id)}
                          onMouseLeave={() => setHoveredSegmentId(null)}
                          onClick={() => setSelectedSegmentId(curr => (curr === seg.id ? null : seg.id))}
                          className={`grid grid-cols-1 @[540px]:grid-cols-2 gap-3 @[540px]:gap-6 p-3 rounded-lg border transition-all duration-150 cursor-pointer ${
                            isHighlighted 
                              ? 'shadow-xs' 
                              : 'border-transparent'
                          }`}
                          style={{
                            borderColor: isHighlighted ? 'var(--accent)' : 'var(--border-color)',
                            backgroundColor: isHighlighted ? 'var(--bg-active)' : 'rgba(var(--accent-rgb, 180, 140, 60), 0.02)'
                          }}
                        >
                          {/* Original German/Italian Sentence */}
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span 
                              className="text-xs font-mono font-bold w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 opacity-75"
                              style={{ 
                                backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.15)',
                                color: 'var(--accent)'
                              }}
                            >
                              {sIdx + 1}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="font-libretto italic text-base sm:text-lg opacity-95 leading-relaxed break-words">
                                {seg.original}
                              </p>
                            </div>
                            {seg.original && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleSpeak(seg.original, seg.id);
                                }}
                                className={`p-1 rounded-md shrink-0 transition-opacity cursor-pointer ${
                                  isHighlighted ? 'opacity-100' : 'opacity-65 @[540px]:opacity-45'
                                }`}
                                style={{ color: 'var(--accent)' }}
                                title={isPlaying ? 'Stop reading' : 'Listen to this sentence'}
                                aria-label={isPlaying ? 'Stop reading' : 'Listen to this sentence'}
                              >
                                {isPlaying ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
                              </button>
                            )}
                          </div>

                          {/* Corresponding Aligned English Translation */}
                          <div className="min-w-0 pl-7 @[540px]:pl-0 border-t @[540px]:border-t-0 pt-2 @[540px]:pt-0" style={{ borderColor: 'var(--border-color)' }}>
                            <p className="font-sans text-sm sm:text-base opacity-90 leading-relaxed break-words">
                              {seg.translation}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* View 2: Continuous Paragraph Flow with Interactive Sentence Hover/Tap Sync */
                  <div className="grid grid-cols-1 @[540px]:grid-cols-2 gap-5 @[540px]:gap-8 leading-relaxed">
                    {/* Original Column */}
                    <div className="min-w-0">
                      <span className="font-semibold uppercase tracking-wider text-xs block mb-2 opacity-75" style={{ color: 'var(--accent)' }}>
                        Original Direction (Tap to listen & match)
                      </span>
                      <div className="font-libretto italic text-base sm:text-lg opacity-95 space-y-1 break-words">
                        {section.segments.map((seg) => {
                          const isHovered = hoveredSegmentId === seg.id;
                          const isSelected = selectedSegmentId === seg.id;
                          const isPlaying = activeAudioId === seg.id;
                          const isHighlighted = isHovered || isSelected || isPlaying;
                          return (
                            <span
                              key={seg.id}
                              onMouseEnter={() => setHoveredSegmentId(seg.id)}
                              onMouseLeave={() => setHoveredSegmentId(null)}
                              onClick={() => {
                                setSelectedSegmentId(seg.id);
                                if (seg.original) handleSpeak(seg.original, seg.id);
                              }}
                              className={`cursor-pointer rounded px-1 transition-colors duration-150 inline ${
                                isHighlighted ? 'underline decoration-2' : ''
                              }`}
                              style={{
                                backgroundColor: isHighlighted ? 'var(--bg-active)' : 'transparent',
                                textDecorationColor: isHighlighted ? 'var(--accent)' : 'transparent'
                              }}
                              title={isPlaying ? 'Tap to stop reading' : 'Tap to listen and highlight translation'}
                            >
                              {seg.original}{' '}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Translation Column */}
                    <div className="min-w-0">
                      <span className="font-semibold uppercase tracking-wider text-xs block mb-2 opacity-75" style={{ color: 'var(--accent)' }}>
                        Aligned Translation
                      </span>
                      <div className="font-sans text-sm sm:text-base opacity-90 space-y-1 break-words">
                        {section.segments.map((seg) => {
                          const isHighlighted = hoveredSegmentId === seg.id || selectedSegmentId === seg.id || activeAudioId === seg.id;
                          return (
                            <span
                              key={seg.id}
                              onMouseEnter={() => setHoveredSegmentId(seg.id)}
                              onMouseLeave={() => setHoveredSegmentId(null)}
                              onClick={() => setSelectedSegmentId(curr => (curr === seg.id ? null : seg.id))}
                              className={`cursor-pointer rounded px-1 transition-colors duration-150 inline ${
                                isHighlighted ? 'font-medium' : ''
                              }`}
                              style={{
                                backgroundColor: isHighlighted ? 'var(--bg-active)' : 'transparent',
                                color: isHighlighted ? 'var(--accent)' : 'inherit'
                              }}
                            >
                              {seg.translation}{' '}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer Guide Note */}
          <div 
            className="px-4 py-2 border-t text-xs opacity-70 flex items-center justify-between"
            style={{ borderColor: 'var(--border-color)', backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.02)' }}
          >
            <span>
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>Tip: </span>Hover or tap any sentence to highlight its exact bilingual counterpart; tap the speaker icon to hear authentic pronunciation.
            </span>
          </div>
        </div>
      )}

    </div>
  );
};
