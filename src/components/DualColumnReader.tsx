import React, { useRef, useEffect } from 'react';
import { Scene, Line, Token, Cue, SupportedLanguage, Character } from '../types/libretto';
import { Columns, Rows } from 'lucide-react';

import { SceneSettingCard } from './SceneSettingCard';

export type LayoutMode = 'stacked' | 'columns';

interface DualColumnReaderProps {
  scene: Scene;
  actTitle: string;
  actSetting: string;
  actOriginalSetting?: string;
  language: SupportedLanguage;
  activeLineId: string | null;
  onSelectLine: (line: Line, cue: Cue, token?: Token) => void;
  fontSizeMultiplier: number;
  characters?: Character[];
  layoutMode?: LayoutMode;
  onToggleLayoutMode?: (mode: LayoutMode) => void;
}

export const DualColumnReader: React.FC<DualColumnReaderProps> = ({
  scene,
  actTitle,
  actSetting,
  actOriginalSetting,
  language,
  activeLineId,
  onSelectLine,
  fontSizeMultiplier,
  characters: _characters,
  layoutMode = 'columns',
  onToggleLayoutMode
}) => {
  const activeLineRef = useRef<HTMLDivElement | null>(null);
  const isInitialSceneMount = useRef(true);
  const currentSceneNumber = useRef(scene.sceneNumber);
  const isStacked = layoutMode === 'stacked';

  // Auto-scroll active line into view smoothly (only during active in-scene navigation)
  useEffect(() => {
    // If scene changed, reset initial mount flag so we do not auto-scroll down
    if (currentSceneNumber.current !== scene.sceneNumber) {
      currentSceneNumber.current = scene.sceneNumber;
      isInitialSceneMount.current = true;
      return;
    }

    if (isInitialSceneMount.current) {
      isInitialSceneMount.current = false;
      return;
    }

    if (activeLineId && activeLineRef.current) {
      const isBottomSheet = typeof window !== 'undefined' && window.innerWidth < 1024;
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: isBottomSheet ? 'center' : 'nearest'
      });
    }
  }, [activeLineId, scene.sceneNumber]);

  return (
    <div className="max-w-5xl mx-auto px-3 @[540px]:px-8 py-6 sm:py-8 pb-36 sm:pb-24">
      
      {/* Act & Scene Title (Poetic & Minimal) */}
      <header className="mb-8 text-center space-y-3">
        <span className="text-xs sm:text-sm tracking-widest uppercase font-semibold opacity-75 block">
          {actTitle}
        </span>
        <h2 className="text-2xl sm:text-4xl font-display font-bold tracking-wide" style={{ color: 'var(--accent)' }}>
          {scene.title}
        </h2>
        {scene.titleTranslation && (
          <p className="text-base sm:text-xl font-libretto italic opacity-95 max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            "{scene.titleTranslation}"
          </p>
        )}

        {/* Enhanced Interactive Scene Setting & Stage Direction Assistant */}
        <SceneSettingCard
          originalDescription={scene.originalDescription}
          description={scene.description}
          settingSegments={scene.settingSegments}
          language={language}
          actOriginalSetting={actOriginalSetting}
          actSetting={actSetting}
          isOpeningScene={scene.sceneNumber === 1}
        />
      </header>

      {/* Reader Layout Guide & View Switcher */}
      <div 
        className="flex items-center justify-between gap-2 sm:gap-3 pb-3 mb-6 border-b text-xs sm:text-sm transition-colors"
        style={{ borderColor: 'var(--border-color)' }}
      >
        {isStacked ? (
          <div className="flex items-center gap-2 opacity-85 min-w-0">
            <span className="font-bold uppercase tracking-widest text-xs truncate">Interlinear</span>
            <span className="text-xs font-normal lowercase opacity-70 hidden @[600px]:inline truncate">(Original verse with literal syntax below)</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 opacity-85 min-w-0">
            <span className="font-bold uppercase tracking-widest text-xs truncate">Dual Columns</span>
            <span className="text-xs font-normal lowercase opacity-70 hidden @[600px]:inline truncate">(Side-by-side original and literal syntax)</span>
          </div>
        )}

        {/* Layout Switcher (Columns vs Stacked) */}
        {onToggleLayoutMode && (
          <div 
            className="flex items-center rounded-lg border p-0.5 shrink-0"
            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}
          >
            <button
              onClick={() => onToggleLayoutMode('columns')}
              className={`flex items-center gap-1.5 px-2 @[400px]:px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                !isStacked ? 'shadow-xs font-bold' : 'opacity-65 hover:opacity-100'
              }`}
              style={!isStacked ? { backgroundColor: 'var(--bg-primary)', color: 'var(--accent)' } : {}}
              title="Side-by-side dual columns"
            >
              <Columns className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden @[340px]:inline">Columns</span>
            </button>
            <button
              onClick={() => onToggleLayoutMode('stacked')}
              className={`flex items-center gap-1.5 px-2 @[400px]:px-2.5 py-1 text-xs font-medium rounded-md transition-all cursor-pointer ${
                isStacked ? 'shadow-xs font-bold' : 'opacity-65 hover:opacity-100'
              }`}
              style={isStacked ? { backgroundColor: 'var(--bg-primary)', color: 'var(--accent)' } : {}}
              title="Stacked interlinear (optimal for mobile reading)"
            >
              <Rows className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden @[340px]:inline">Stacked</span>
            </button>
          </div>
        )}
      </div>

      {/* Cues Stream (Natural Poetic Flow) */}
      <div className="space-y-10">
        {scene.cues.map((cue, cueIdx) => {
          const prevCue = cueIdx > 0 ? scene.cues[cueIdx - 1] : null;
          const isSceneTitleRedundant = cue.pieceTitle && (
            cue.pieceTitle.trim().toLowerCase() === scene.title.trim().toLowerCase() ||
            scene.title.toLowerCase().includes(cue.pieceTitle.toLowerCase()) ||
            cue.pieceTitle.toLowerCase().includes(scene.title.toLowerCase())
          );
          const showPieceTitle = Boolean(
            cue.pieceTitle && 
            !isSceneTitleRedundant && 
            (!prevCue || prevCue.pieceTitle !== cue.pieceTitle)
          );

          return (
            <section key={cue.id} className="space-y-3">
              
              {/* Speaker & Direction for Cues with Sung/Spoken Lines */}
              {cue.lines && cue.lines.length > 0 ? (
                <div className="pt-2 space-y-1.5">
                  {/* Line 1: Speaker & Piece Title */}
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 
                      className="font-display font-bold text-sm sm:text-base tracking-wider uppercase"
                      style={{ color: 'var(--accent)' }}
                    >
                      {cue.speaker}
                    </h3>

                    {showPieceTitle && (
                      <span className="text-sm sm:text-base italic font-medium opacity-90">
                        — {cue.pieceTitle}
                      </span>
                    )}
                  </div>

                  {/* Line 2: Original Stage Direction (without brackets) */}
                  {cue.stageDirection && (
                    <div 
                      className="text-sm sm:text-base font-libretto italic leading-relaxed pl-3 border-l-2"
                      style={{ borderColor: 'var(--accent)', color: 'var(--text-secondary)' }}
                    >
                      {cue.stageDirection}
                    </div>
                  )}

                  {/* Line 3: English Translation */}
                  {cue.stageDirection && cue.stageDirectionTranslation && 
                   cue.stageDirectionTranslation.trim().toLowerCase() !== cue.stageDirection.trim().toLowerCase() && (
                    <div 
                      className="text-sm sm:text-base italic leading-relaxed pl-3 border-l-2"
                      style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}
                    >
                      <span className="opacity-75">↳ </span>{cue.stageDirectionTranslation}
                    </div>
                  )}
                </div>
            ) : (
              /* Standalone Stage Action or Transition */
              cue.stageDirection && (
                isStacked ? (
                  <div 
                    className="py-2.5 px-3.5 rounded-lg my-2 italic text-sm sm:text-base border-l-2 space-y-1" 
                    style={{ 
                      borderColor: 'var(--accent)',
                      backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.05)'
                    }}
                  >
                    <div>
                      <span className="font-semibold uppercase tracking-wider text-xs block mb-0.5 opacity-75" style={{ color: 'var(--accent)' }}>
                        {cue.speaker !== 'Narrator' ? cue.speaker : 'Stage Action'}
                      </span>
                      <p className="font-libretto leading-relaxed">{cue.stageDirection}</p>
                    </div>
                    {cue.stageDirectionTranslation && cue.stageDirectionTranslation.trim().toLowerCase() !== cue.stageDirection.trim().toLowerCase() && (
                      <div className="pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        <p className="leading-relaxed opacity-90 text-sm sm:text-base">
                          ↳ {cue.stageDirectionTranslation}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div 
                    className="grid grid-cols-2 gap-3 @[520px]:gap-8 py-2.5 px-3 @[520px]:px-4 rounded-lg my-2 italic text-sm sm:text-base border-l-2" 
                    style={{ 
                      borderColor: 'var(--accent)',
                      backgroundColor: 'rgba(var(--accent-rgb, 180, 140, 60), 0.05)'
                    }}
                  >
                    <div className="min-w-0">
                      <span className="font-semibold uppercase tracking-wider text-xs block mb-1 opacity-75" style={{ color: 'var(--accent)' }}>
                        {cue.speaker !== 'Narrator' ? cue.speaker : 'Stage Action'}
                      </span>
                      <p className="font-libretto leading-relaxed break-words">{cue.stageDirection}</p>
                    </div>
                    <div className="min-w-0" style={{ color: 'var(--text-secondary)' }}>
                      <span className="font-semibold uppercase tracking-wider text-xs block mb-1 opacity-0">
                        Translation
                      </span>
                      <p className="leading-relaxed break-words">{cue.stageDirectionTranslation || cue.stageDirection}</p>
                    </div>
                  </div>
                )
              )
            )}

            {/* Poetic Stanza Lines */}
            <div className="space-y-1.5 sm:space-y-1">
              {cue.lines.map((line) => {
                const isActive = line.id === activeLineId;

                if (isStacked) {
                  return (
                    <div
                      key={line.id}
                      id={`line-${line.id}`}
                      ref={isActive ? activeLineRef : null}
                      onClick={() => onSelectLine(line, cue)}
                      className={`group py-2.5 px-3 rounded-xl cursor-pointer transition-all duration-150 border ${
                        isActive 
                          ? 'shadow-sm' 
                          : 'border-transparent hover:bg-[var(--bg-tertiary)]'
                      }`}
                      style={{
                        backgroundColor: isActive ? 'var(--bg-active)' : 'transparent',
                        borderColor: isActive ? 'var(--border-active)' : 'transparent',
                      }}
                    >
                      {/* Top: Original Verse & Action Pills */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <p 
                            className="font-libretto font-normal leading-relaxed tracking-normal whitespace-pre-line"
                            style={{ 
                              fontSize: `${1.2 * fontSizeMultiplier}rem`,
                              lineHeight: 1.6
                            }}
                          >
                            {line.original}
                          </p>
                          
                          {line.transliteration && (
                            <p 
                              className="font-sans italic opacity-85 mt-1"
                              style={{ 
                                fontSize: `${0.95 * fontSizeMultiplier}rem`,
                                lineHeight: 1.4 
                              }}
                            >
                              {line.transliteration}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Bottom: Literal Machine Translation Stacked Below */}
                      <div className="pt-1">
                        <p 
                          className="font-serif italic font-normal leading-relaxed opacity-90 whitespace-pre-line"
                          style={{ 
                            fontSize: `${1.05 * fontSizeMultiplier}rem`,
                            lineHeight: 1.5,
                            color: 'var(--text-secondary)'
                          }}
                        >
                          ↳ {line.literal}
                        </p>
                        {line.poeticContext?.startsWith('Score note:') && (
                          <p
                            className="font-sans italic text-xs leading-relaxed mt-1 pl-3 border-l opacity-75"
                            style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                          >
                            {line.poeticContext}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                }

                // Columns Mode
                return (
                  <div
                    key={line.id}
                    id={`line-${line.id}`}
                    ref={isActive ? activeLineRef : null}
                    onClick={() => onSelectLine(line, cue)}
                    className={`group grid grid-cols-2 gap-3 @[520px]:gap-8 py-2 px-2.5 @[520px]:px-3 rounded-lg cursor-pointer transition-all duration-150 ${
                      isActive 
                        ? 'shadow-sm' 
                        : 'hover:bg-[var(--bg-tertiary)]'
                    }`}
                    style={{
                      backgroundColor: isActive ? 'var(--bg-active)' : 'transparent',
                    }}
                  >
                    {/* Left: Original Verse */}
                    <div className="relative pr-1 @[520px]:pr-2 flex items-start justify-between gap-2 min-w-0">
                      <div className="flex-1 min-w-0">
                        <p 
                          className="font-libretto font-normal leading-relaxed tracking-normal whitespace-pre-line break-words"
                          style={{ 
                            fontSize: `${1.2 * fontSizeMultiplier}rem`,
                            lineHeight: 1.6
                          }}
                        >
                          {line.original}
                        </p>
                        
                        {line.transliteration && (
                          <p 
                            className="font-sans italic opacity-85 mt-1 break-words"
                            style={{ 
                              fontSize: `${0.95 * fontSizeMultiplier}rem`,
                              lineHeight: 1.4 
                            }}
                          >
                            {line.transliteration}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right: Literal Translation */}
                    <div className="pl-1 @[520px]:pl-2 min-w-0">
                      <p 
                        className="font-serif italic font-normal leading-relaxed opacity-90 whitespace-pre-line break-words"
                        style={{ 
                          fontSize: `${1.1 * fontSizeMultiplier}rem`,
                          lineHeight: 1.6,
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {line.literal}
                      </p>
                      {line.poeticContext?.startsWith('Score note:') && (
                        <p
                          className="font-sans italic text-xs leading-relaxed mt-1 pl-3 border-l opacity-75"
                          style={{ borderColor: 'var(--border-color)', color: 'var(--text-muted)' }}
                        >
                          {line.poeticContext}
                        </p>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

          </section>
        );
      })}
      </div>

    </div>
  );
};

