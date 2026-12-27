import React, { useState, useEffect } from 'react';
import { Line, Token, SupportedLanguage, Character } from '../types/libretto';
import { BookOpen, AlertCircle, X, Volume2, Square, ChevronLeft, ChevronRight } from 'lucide-react';
import { speakText, stopSpeech, getGenderForSpeaker, getSpeechRate } from '../utils/speech';

interface LinguisticInspectorProps {
  line: Line | null;
  speaker: string;
  pieceTitle?: string;
  language: SupportedLanguage;
  onClose: () => void;
  onPrevLine?: () => void;
  onNextLine?: () => void;
  hasPrevLine?: boolean;
  hasNextLine?: boolean;
  selectedToken: Token | null;
  onSelectToken: (token: Token) => void;
  characters?: Character[];
  dragHandlers?: Pick<React.HTMLAttributes<HTMLDivElement>, 'onTouchStart' | 'onTouchMove' | 'onTouchEnd' | 'onTouchCancel'>;
}

export const LinguisticInspector: React.FC<LinguisticInspectorProps> = ({
  line,
  speaker,
  pieceTitle,
  language,
  onClose,
  onPrevLine,
  onNextLine,
  hasPrevLine = false,
  hasNextLine = false,
  selectedToken,
  onSelectToken,
  characters,
  dragHandlers
}) => {
  const [playingTarget, setPlayingTarget] = useState<'line' | 'token' | null>(null);

  useEffect(() => {
    setPlayingTarget(null);
  }, [line?.id, selectedToken?.word]);

  if (!line) return null;

  const handleToggleSpeak = (text: string, target: 'line' | 'token') => {
    if (playingTarget === target) {
      stopSpeech();
      setPlayingTarget(null);
      return;
    }
    stopSpeech();
    const gender = getGenderForSpeaker(speaker, characters);
    const rate = getSpeechRate();
    const started = speakText(
      text,
      language,
      rate,
      undefined,
      target === 'line' ? line.transliteration : undefined,
      gender,
      () => setPlayingTarget((curr) => (curr === target ? null : curr))
    );
    setPlayingTarget(started ? target : null);
  };

  return (
    <div
      className="flex flex-col flex-1 min-h-0 h-full w-full"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        color: 'var(--text-primary)'
      }}
    >
      {/* Drawer Header */}
      <div 
        className="px-4 py-3 sm:py-3.5 border-b flex items-center justify-between gap-3 shrink-0 touch-none lg:touch-auto"
        style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}
        {...dragHandlers}
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-bold text-sm sm:text-base truncate" style={{ color: 'var(--accent)' }}>
                [{speaker}]
              </span>
              {pieceTitle && (
                <span className="text-xs sm:text-sm opacity-80 italic font-normal truncate">
                  — {pieceTitle}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onClose}
            className="p-2 sm:p-1.5 rounded-lg border hover:opacity-75 active:scale-95 transition-all shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
            style={{ borderColor: 'var(--border-color)' }}
            aria-label="Close Inspector"
            title="Close Inspector"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Drawer Scrollable Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 overscroll-contain">
        
        {/* Full Verse Comparison (Stacked for optimal reading width, matching font scale) */}
        <div 
          className="p-4 rounded-xl border space-y-3"
          style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}
        >
          {/* Original Verse */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs uppercase font-bold tracking-wider opacity-75">
                Original Verse ({language.toUpperCase()})
              </span>
              <button
                onClick={() => handleToggleSpeak(line.original, 'line')}
                className={`p-1 rounded transition-opacity hover:bg-black/5 dark:hover:bg-white/10 ${playingTarget === 'line' ? 'opacity-100' : 'opacity-75 hover:opacity-100'}`}
                style={playingTarget === 'line' ? { color: 'var(--accent)' } : undefined}
                title={playingTarget === 'line' ? 'Stop audio' : 'Pronounce original verse'}
                aria-label={playingTarget === 'line' ? 'Stop audio' : 'Pronounce original verse'}
              >
                {playingTarget === 'line' ? (
                  <Square className="w-3 h-3 fill-current" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <p className="font-libretto text-base sm:text-lg font-normal leading-relaxed whitespace-pre-line">
              {line.original}
            </p>
            {line.transliteration && (
              <p className="text-sm italic opacity-85 mt-1 font-sans">
                Transliteration: {line.transliteration}
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="border-t" style={{ borderColor: 'var(--border-color)' }} />

          {/* Literal Translation */}
          <div>
            <span className="text-xs uppercase font-bold tracking-wider opacity-85 block mb-1.5" style={{ color: 'var(--accent)' }}>
              Literal Translation & Syntax
            </span>
            <p className="font-sans text-base sm:text-lg leading-relaxed opacity-95 whitespace-pre-line">
              {line.literal}
            </p>
          </div>
        </div>

        {/* Interactive Word Tokens Breakdown */}
        {line.tokens && line.tokens.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                Vocabulary & Word Breakdown
              </span>
              <span className="text-xs opacity-75 hidden sm:inline">Tap word to inspect</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {line.tokens.map((tok, idx) => {
                const isSelected = selectedToken === tok;

                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectToken(tok);
                    }}
                    className={`text-sm px-3 py-1.5 rounded-lg border text-left transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected 
                        ? 'ring-2 ring-[var(--border-active)] font-semibold' 
                        : 'hover:opacity-85'
                    }`}
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-active)' : 'var(--token-bg)',
                      borderColor: isSelected ? 'var(--border-active)' : 'var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <span className="font-semibold">{tok.word}</span>
                    {tok.meaning ? (
                      <span className="opacity-75">→ {tok.meaning}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Selected Token Detail Card */}
            {selectedToken && (() => {
              const isVerb = selectedToken.pos.toLowerCase() === 'verb';
              const cleanWord = selectedToken.word.toLowerCase().replace(/\.\.\./g, '').replace(/…/g, '').trim();
              const cleanLemma = selectedToken.lemma.toLowerCase().trim();
              const hasDistinctBase = cleanLemma !== cleanWord;

              return (
                <div 
                  className="mt-3 p-4 rounded-xl border space-y-2.5 animate-fadeIn"
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    borderColor: 'var(--border-color)'
                  }}
                >
                  {/* Header row: Word & Audio Pronunciation */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold font-libretto" style={{ color: 'var(--accent)' }}>
                        {selectedToken.word}
                      </span>
                      <button
                        onClick={() => handleToggleSpeak(selectedToken.word, 'token')}
                        className="p-1 rounded hover:opacity-80 transition-opacity"
                        style={{ color: 'var(--accent)' }}
                        title={playingTarget === 'token' ? 'Stop audio' : 'Pronounce word'}
                        aria-label={playingTarget === 'token' ? 'Stop audio' : 'Pronounce word'}
                      >
                        {playingTarget === 'token' ? (
                          <Square className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <span className="text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold opacity-90"
                      style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}
                    >
                      {selectedToken.pos}
                    </span>
                  </div>

                  {/* Base / Infinitive Form (only if different from the word in the verse) */}
                  {hasDistinctBase && (
                    <div className="text-xs opacity-90 flex items-baseline gap-1.5 pt-0.5">
                      <span className="opacity-75 uppercase tracking-wide font-medium">
                        {isVerb ? 'Infinitive:' : 'Base Form:'}
                      </span>
                      <strong className="text-sm font-semibold opacity-100 italic" style={{ color: 'var(--accent)' }}>
                        {selectedToken.lemma}
                      </strong>
                    </div>
                  )}

                  {/* Meaning */}
                  <div className="text-sm sm:text-base leading-snug">
                    <span className="font-semibold opacity-85">Meaning: </span>
                    <span className="opacity-95">
                      {selectedToken.meaning || selectedToken.lemma || 'See verse translation'}
                    </span>
                  </div>

                  {/* Notes if available */}
                  {selectedToken.notes && (
                    <p className="text-xs sm:text-sm opacity-90 italic border-l-2 pl-2.5 py-0.5" style={{ borderColor: 'var(--accent)' }}>
                      <span className="font-semibold not-italic" style={{ color: 'var(--accent)' }}>Note: </span>{selectedToken.notes}
                    </p>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* Grammar and Dramatic Notes (Full width so text is never cramped) */}
        {(line.grammarNote || line.poeticContext) && (
          <div className="space-y-3">
            {line.grammarNote && (
              <div 
                className="p-3.5 rounded-xl border flex gap-3 items-start"
                style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                <div className="flex-1">
                  <strong className="block text-xs uppercase tracking-wider opacity-80 mb-1.5">
                    Grammar & Linguistic Note
                  </strong>
                  <p className="opacity-95 leading-relaxed text-sm sm:text-base">{line.grammarNote}</p>
                </div>
              </div>
            )}

            {line.poeticContext && (
              <div 
                className="p-3.5 rounded-xl border flex gap-3 items-start"
                style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
              >
                <BookOpen className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                <div className="flex-1">
                  <strong className="block text-xs uppercase tracking-wider opacity-80 mb-1.5">
                    Dramatic & Poetic Context
                  </strong>
                  <p className="opacity-95 leading-relaxed text-sm sm:text-base">{line.poeticContext}</p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Bottom Prev / Next Line Navigation */}
      {(onPrevLine || onNextLine) && (
        <div
          className="px-4 py-2.5 border-t flex items-center gap-3 shrink-0"
          style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}
        >
          <button
            onClick={onPrevLine}
            disabled={!hasPrevLine}
            className="flex-1 min-h-[44px] px-4 rounded-xl border font-medium text-sm flex items-center justify-center gap-1.5 hover:opacity-80 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100"
            style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}
            aria-label="Previous line"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <button
            onClick={onNextLine}
            disabled={!hasNextLine}
            className="flex-1 min-h-[44px] px-4 rounded-xl border font-medium text-sm flex items-center justify-center gap-1.5 hover:opacity-80 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100"
            style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}
            aria-label="Next line"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
