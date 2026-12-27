import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { OPERA_CATALOG, loadOperaById, getOperaSummaryById, getCachedOpera } from './data/operas';
import { Opera, Line, Token, Cue, ThemeMode } from './types/libretto';
import { Navbar } from './components/Navbar';
import { DualColumnReader, LayoutMode } from './components/DualColumnReader';
import { LinguisticInspector } from './components/LinguisticInspector';
import { TableOfContentsModal } from './components/TableOfContentsModal';
import { AboutModal } from './components/AboutModal';
import { VoiceSettingsModal } from './components/VoiceSettingsModal';
import { CatalogView } from './components/CatalogView';
import { getBestVoiceForLanguage } from './utils/speech';
import { ChevronLeft, ChevronRight, ChevronDown, X } from 'lucide-react';

export const App: React.FC = () => {
  const mainScrollRef = useRef<HTMLElement | null>(null);

  // View state: 'catalog' gallery view vs 'reader' dual-column view
  const [currentView, setCurrentView] = useState<'catalog' | 'reader'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('opera') || params.get('id')) return 'reader';
      if (window.location.hash && window.location.hash.length > 1 && window.location.hash !== '#catalog') {
        return 'reader';
      }
    }
    return 'catalog';
  });

  // Persistence state
  const [currentOperaId, setCurrentOperaId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const operaParam = params.get('opera') || params.get('id');
      if (operaParam) return operaParam;
      if (window.location.hash && window.location.hash.length > 1 && window.location.hash !== '#catalog') {
        return window.location.hash.slice(1);
      }
      const saved = localStorage.getItem('libretto_opera');
      if (saved) return saved;
    }
    return 'die-zauberfloete';
  });

  // Reading layout mode (Interlinear Stacked vs Side-by-Side Dual Columns)
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(() => {
    const saved = localStorage.getItem('libretto_reading_mode') as LayoutMode | null;
    if (saved === 'stacked' || saved === 'columns') return saved;
    return typeof window !== 'undefined' && window.innerWidth < 768 ? 'stacked' : 'columns';
  });

  const handleToggleLayoutMode = (mode: LayoutMode) => {
    setLayoutMode(mode);
    localStorage.setItem('libretto_reading_mode', mode);
  };

  // Helper to determine system preference
  const getSystemTheme = (): ThemeMode => {
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'night';
    }
    return 'day';
  };

  // Theme state: uses explicit user manual override if set, otherwise follows system preference
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('libretto_theme_manual') as ThemeMode | null;
    if (saved && (saved === 'day' || saved === 'night' || saved === 'astro-red')) {
      return saved;
    }
    return getSystemTheme();
  });

  // Listen for OS system theme changes if user has not set a manual override
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const manual = localStorage.getItem('libretto_theme_manual');
      if (!manual) {
        setTheme(e.matches ? 'night' : 'day');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const handleSelectTheme = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    localStorage.setItem('libretto_theme_manual', newTheme);
  };

  const [fontSizeMultiplier, setFontSizeMultiplier] = useState<number>(() => {
    const saved = localStorage.getItem('libretto_font_size');
    return saved ? parseFloat(saved) : 1.0;
  });

  const [currentOpera, setCurrentOpera] = useState<Opera | null>(() => {
    return getCachedOpera(currentOperaId) || null;
  });
  const [isLoadingOpera, setIsLoadingOpera] = useState<boolean>(!currentOpera);

  useEffect(() => {
    let isCancelled = false;
    const cached = getCachedOpera(currentOperaId);
    if (cached) {
      setCurrentOpera(cached);
      setIsLoadingOpera(false);
      return;
    }

    setIsLoadingOpera(true);
    loadOperaById(currentOperaId)
      .then((opera) => {
        if (!isCancelled) {
          setCurrentOpera(opera);
          setIsLoadingOpera(false);
        }
      })
      .catch((err) => {
        console.error('Failed to load opera', err);
        if (!isCancelled) {
          setIsLoadingOpera(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [currentOperaId]);

  const currentSummary = useMemo(() => getOperaSummaryById(currentOperaId), [currentOperaId]);

  const [currentActIndex, setCurrentActIndex] = useState<number>(0);
  const [currentSceneIndex, setCurrentSceneIndex] = useState<number>(0);
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const [activeLine, setActiveLine] = useState<Line | null>(null);
  const [activeCue, setActiveCue] = useState<Cue | null>(null);
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [isVoiceSettingsOpen, setIsVoiceSettingsOpen] = useState<boolean>(false);
  const [isScenePickerOpen, setIsScenePickerOpen] = useState<boolean>(false);
  const [voiceVersion, setVoiceVersion] = useState<number>(0);

  // Mobile bottom-sheet swipe-to-dismiss state
  const [drawerDragY, setDrawerDragY] = useState<number>(0);
  const [isDraggingDrawer, setIsDraggingDrawer] = useState<boolean>(false);
  const dragStartYRef = useRef<number | null>(null);
  const dragStartTimeRef = useRef<number>(0);
  const hasDraggedDrawerRef = useRef<boolean>(false);
  const pendingScrollLineIdRef = useRef<string | null>(null);
  const pendingPieceJumpRef = useRef<{ operaId: string; actIndex: number; sceneIndex: number; lineId: string } | null>(null);

  const closeInspector = useCallback(() => {
    setDrawerDragY(0);
    setIsDraggingDrawer(false);
    dragStartYRef.current = null;
    hasDraggedDrawerRef.current = false;
    setActiveLine(null);
    setActiveLineId(null);
    setSelectedToken(null);
  }, []);

  const handleDrawerTouchStart = useCallback((e: React.TouchEvent) => {
    // Only enable swipe-to-dismiss on bottom-sheet layout (< lg / 1024px)
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) return;
    if ((e.target as HTMLElement)?.closest('button, a, input, select, textarea')) return;
    if (e.touches.length !== 1) return;
    dragStartYRef.current = e.touches[0].clientY;
    dragStartTimeRef.current = Date.now();
    setIsDraggingDrawer(true);
  }, []);

  const handleDrawerTouchMove = useCallback((e: React.TouchEvent) => {
    if (dragStartYRef.current === null || e.touches.length !== 1) return;
    hasDraggedDrawerRef.current = true;
    const delta = e.touches[0].clientY - dragStartYRef.current;
    setDrawerDragY(delta > 0 ? delta : 0);
  }, []);

  const handleDrawerTouchEnd = useCallback(() => {
    if (dragStartYRef.current === null) return;
    const elapsed = Math.max(1, Date.now() - dragStartTimeRef.current);
    const velocity = drawerDragY / elapsed;
    const shouldClose = drawerDragY >= 80 || (drawerDragY >= 25 && velocity > 0.5);
    dragStartYRef.current = null;
    setIsDraggingDrawer(false);
    if (shouldClose) {
      closeInspector();
    } else {
      setDrawerDragY(0);
    }
  }, [drawerDragY, closeInspector]);

  const currentAct = currentOpera ? (currentOpera.acts[currentActIndex] || currentOpera.acts[0]) : null;
  const currentScene = currentAct ? (currentAct.scenes[currentSceneIndex] || currentAct.scenes[0]) : null;

  // Scroll reader pane to top when opera, act, or scene changes (unless navigating to a specific line)
  useEffect(() => {
    if (pendingScrollLineIdRef.current) return;
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [currentOperaId, currentActIndex, currentSceneIndex]);

  // Deterministically scroll to the exact line once its scene is rendered
  useEffect(() => {
    const targetId = pendingScrollLineIdRef.current;
    if (!targetId || currentView !== 'reader') return;

    const rafId = requestAnimationFrame(() => {
      const el = document.getElementById(`line-${targetId}`);
      if (el) {
        pendingScrollLineIdRef.current = null;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [currentView, currentActIndex, currentSceneIndex, activeLineId, currentScene]);

  const activeVoiceName = useMemo(() => {
    const lang = currentOpera ? currentOpera.language : currentSummary.language;
    const v = getBestVoiceForLanguage(lang);
    return v ? v.name : '';
  }, [currentOpera, currentSummary.language, voiceVersion]);

  // Apply theme class to document root & body and update browser tab/status bar color
  useEffect(() => {
    document.documentElement.className = `theme-${theme}`;
    document.body.className = `theme-${theme}`;

    // Update browser theme color to match the Navbar's --bg-secondary
    const metaThemeColor = document.getElementById('meta-theme-color');
    if (metaThemeColor) {
      if (theme === 'day') metaThemeColor.setAttribute('content', '#f4f1ea');
      else if (theme === 'night') metaThemeColor.setAttribute('content', '#14161a');
      else if (theme === 'astro-red') metaThemeColor.setAttribute('content', '#0a0202');
    }

    const metaAppleStatusBar = document.getElementById('meta-apple-status-bar');
    if (metaAppleStatusBar) {
      metaAppleStatusBar.setAttribute('content', theme === 'day' ? 'default' : 'black-translucent');
    }
  }, [theme]);

  // Persist font size
  useEffect(() => {
    localStorage.setItem('libretto_font_size', fontSizeMultiplier.toString());
  }, [fontSizeMultiplier]);

  // Persist current opera
  useEffect(() => {
    localStorage.setItem('libretto_opera', currentOperaId);
  }, [currentOperaId]);


  // Flattened list of lines in current scene for keyboard navigation
  const flatLines = useMemo(() => {
    if (!currentScene) return [];
    const list: { line: Line; cue: Cue }[] = [];
    currentScene.cues.forEach(cue => {
      cue.lines.forEach(line => {
        list.push({ line, cue });
      });
    });
    return list;
  }, [currentScene]);

  // Line selection handler
  const handleSelectLine = useCallback((line: Line, cue: Cue, token?: Token) => {
    setActiveLineId(line.id);
    setActiveLine(line);
    setActiveCue(cue);
    setSelectedToken(token || line.tokens?.[0] || null);
  }, []);

  const activeLineIndex = useMemo(
    () => flatLines.findIndex(item => item.line.id === activeLineId),
    [flatLines, activeLineId]
  );

  const hasPrevLine = activeLineIndex > 0;
  const hasNextLine = activeLineIndex >= 0 && activeLineIndex < flatLines.length - 1;

  const handlePrevLine = useCallback(() => {
    if (activeLineIndex > 0) {
      const prev = flatLines[activeLineIndex - 1];
      handleSelectLine(prev.line, prev.cue);
    }
  }, [activeLineIndex, flatLines, handleSelectLine]);

  const handleNextLine = useCallback(() => {
    if (activeLineIndex >= 0 && activeLineIndex < flatLines.length - 1) {
      const next = flatLines[activeLineIndex + 1];
      handleSelectLine(next.line, next.cue);
    }
  }, [activeLineIndex, flatLines, handleSelectLine]);

  // Keyboard navigation (Space, ArrowDown, ArrowUp)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const tag = activeEl?.tagName;
      const isTypingOrInteractive =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        Boolean(activeEl?.isContentEditable);

      if (e.key === 'Escape') {
        setIsTocOpen(false);
        setIsAboutOpen(false);
        setIsVoiceSettingsOpen(false);
        setIsScenePickerOpen(false);
        setActiveLine(null);
        setActiveLineId(null);
        setSelectedToken(null);
        return;
      }

      // Only intercept line-stepping shortcuts while actively reading with no modal open
      const anyModalOpen = isTocOpen || isAboutOpen || isVoiceSettingsOpen || isScenePickerOpen;
      if (currentView !== 'reader' || anyModalOpen || isTypingOrInteractive) return;

      if (e.key === 'ArrowDown' || e.code === 'Space') {
        e.preventDefault();
        const currentIndex = flatLines.findIndex(item => item.line.id === activeLineId);
        if (currentIndex === -1 || !activeLineId) {
          if (flatLines.length > 0) {
            handleSelectLine(flatLines[0].line, flatLines[0].cue);
          }
        } else if (currentIndex < flatLines.length - 1) {
          const next = flatLines[currentIndex + 1];
          handleSelectLine(next.line, next.cue);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const currentIndex = flatLines.findIndex(item => item.line.id === activeLineId);
        if (currentIndex > 0) {
          const prev = flatLines[currentIndex - 1];
          handleSelectLine(prev.line, prev.cue);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [flatLines, activeLineId, handleSelectLine, currentView, isTocOpen, isAboutOpen, isVoiceSettingsOpen, isScenePickerOpen]);

  // Browser Back/Forward history navigation listener
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window === 'undefined') return;
      const params = new URLSearchParams(window.location.search);
      const operaParam = params.get('opera') || params.get('id');
      if (operaParam) {
        setCurrentOperaId(operaParam);
        setCurrentView('reader');
      } else if (window.location.hash && window.location.hash.length > 1 && window.location.hash !== '#catalog') {
        setCurrentOperaId(window.location.hash.slice(1));
        setCurrentView('reader');
      } else {
        setCurrentView('catalog');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateToCatalog = useCallback(() => {
    setCurrentView('catalog');
    try {
      window.history.pushState({}, '', window.location.pathname);
    } catch (_) {}
  }, []);

  // Opera switch
  const handleSelectOpera = (id: string) => {
    if (id === currentOperaId && currentView === 'reader') return;
    setCurrentOperaId(id);
    setCurrentActIndex(0);
    setCurrentSceneIndex(0);
    setActiveLineId(null);
    setActiveLine(null);
    setActiveCue(null);
    setSelectedToken(null);
    setSearchQuery('');
    setCurrentView('reader');
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('opera', id);
      window.history.pushState({ opera: id }, '', url.toString());
    } catch (_) {}
  };

  // Scene switch
  const handleSelectActScene = (actIdx: number, sceneIdx: number) => {
    setCurrentActIndex(actIdx);
    setCurrentSceneIndex(sceneIdx);
    setActiveLineId(null);
    setActiveLine(null);
    setActiveCue(null);
    setSelectedToken(null);
  };

  const hasPrevScene = currentOpera ? (currentActIndex > 0 || currentSceneIndex > 0) : false;
  const hasNextScene = currentOpera ? (
    currentActIndex < currentOpera.acts.length - 1 || 
    (Boolean(currentAct) && currentSceneIndex < (currentAct?.scenes.length ?? 0) - 1)
  ) : false;

  const handlePrevScene = () => {
    if (!currentOpera) return;
    if (currentSceneIndex > 0) {
      handleSelectActScene(currentActIndex, currentSceneIndex - 1);
    } else if (currentActIndex > 0) {
      const prevAct = currentOpera.acts[currentActIndex - 1];
      handleSelectActScene(currentActIndex - 1, prevAct.scenes.length - 1);
    }
  };

  const handleNextScene = () => {
    if (!currentOpera) return;
    if (currentAct && currentSceneIndex < currentAct.scenes.length - 1) {
      handleSelectActScene(currentActIndex, currentSceneIndex + 1);
    } else if (currentActIndex < currentOpera.acts.length - 1) {
      handleSelectActScene(currentActIndex + 1, 0);
    }
  };

  // Adjust font size
  const handleAdjustFontSize = (delta: number) => {
    setFontSizeMultiplier(prev => Math.min(1.5, Math.max(0.8, parseFloat((prev + delta).toFixed(2)))));
  };

  // Navigate directly to line from global search
  const handleNavigateToLine = useCallback((actIndex: number, sceneIndex: number, lineId: string) => {
    if (!currentOpera) return;
    if (currentView !== 'reader') {
      setCurrentView('reader');
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('opera', currentOpera.id);
        window.history.pushState({ opera: currentOpera.id }, '', url.toString());
      } catch (_) {}
    }
    pendingScrollLineIdRef.current = lineId;
    setCurrentActIndex(actIndex);
    setCurrentSceneIndex(sceneIndex);
    setActiveLineId(lineId);

    const act = currentOpera.acts[actIndex];
    const scene = act?.scenes[sceneIndex];
    if (scene) {
      for (const cue of scene.cues) {
        const found = cue.lines.find(l => l.id === lineId);
        if (found) {
          setActiveCue(cue);
          setActiveLine(found);
          if (found.tokens && found.tokens.length > 0) {
            setSelectedToken(found.tokens[0]);
          }
          break;
        }
      }
    }
  }, [currentOpera, currentView]);

  // Navigate directly to a piece (aria/duet/chorus) across any opera, loading it first if needed
  const handleNavigateToPiece = useCallback((operaId: string, actIndex: number, sceneIndex: number, lineId: string) => {
    if (currentOpera && currentOpera.id === operaId) {
      handleNavigateToLine(actIndex, sceneIndex, lineId);
      return;
    }
    pendingPieceJumpRef.current = { operaId, actIndex, sceneIndex, lineId };
    pendingScrollLineIdRef.current = lineId;
    handleSelectOpera(operaId);
  }, [currentOpera, handleNavigateToLine]);

  // Complete a deferred cross-opera jump once the target opera finishes loading
  useEffect(() => {
    const target = pendingPieceJumpRef.current;
    if (!target || !currentOpera || currentOpera.id !== target.operaId) return;
    pendingPieceJumpRef.current = null;
    handleNavigateToLine(target.actIndex, target.sceneIndex, target.lineId);
  }, [currentOpera, handleNavigateToLine]);

  // Active scene displayed in reader
  const displayedScene = currentScene;

  return (
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden transition-colors selection:bg-amber-500/20">
      
      {/* Top Navigation Bar */}
      <Navbar
        catalog={OPERA_CATALOG}
        currentOpera={currentOpera}
        currentOperaId={currentOperaId}
        currentView={currentView}
        onNavigateToCatalog={handleNavigateToCatalog}
        onSelectOpera={handleSelectOpera}
        theme={theme}
        onSelectTheme={handleSelectTheme}
        fontSizeMultiplier={fontSizeMultiplier}
        onAdjustFontSize={handleAdjustFontSize}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigateToLine={handleNavigateToLine}
        onNavigateToPiece={handleNavigateToPiece}
        onOpenToc={() => setIsTocOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenVoiceSettings={() => setIsVoiceSettingsOpen(true)}
        activeVoiceName={activeVoiceName}
      />

      {currentView === 'catalog' ? (
        <CatalogView
          catalog={OPERA_CATALOG}
          onSelectOpera={handleSelectOpera}
          onOpenAbout={() => setIsAboutOpen(true)}
        />
      ) : (
        <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Main Reader Column */}
        <section className="@container flex-1 flex flex-col overflow-hidden min-w-0 min-h-0">
          {/* Pinned Top Scene Navigation Bar - cleanly positioned above the scroll container */}
          {displayedScene && currentOpera && (
            <div 
              className="py-2 sm:py-2.5 [@media(max-height:500px)]:py-1 border-b shadow-xs flex items-center justify-between gap-1.5 @[540px]:gap-3 shrink-0 transition-colors"
              style={{ 
                backgroundColor: 'var(--bg-secondary)', 
                borderColor: 'var(--border-color)',
                paddingLeft: 'max(0.625rem, env(safe-area-inset-left, 0px))',
                paddingRight: 'max(0.625rem, env(safe-area-inset-right, 0px))'
              }}
            >
              <button
                onClick={handlePrevScene}
                disabled={!hasPrevScene}
                className="flex items-center gap-1 @[540px]:gap-1.5 px-2 @[540px]:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80 active:scale-95 shrink-0 cursor-pointer"
                style={{ 
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                title="Go to previous scene"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span className="hidden @[540px]:inline">Previous Scene</span>
                <span className="@[540px]:hidden">Prev</span>
              </button>

              {/* Center Scene/Act Interactive Dropdown Button */}
              <div className="relative flex-1 min-w-0 flex justify-center">
                <button
                  onClick={() => setIsScenePickerOpen(!isScenePickerOpen)}
                  className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all hover:opacity-90 active:scale-98 max-w-full @[680px]:max-w-xl truncate cursor-pointer shadow-2xs"
                  style={{ 
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: isScenePickerOpen ? 'var(--border-active)' : 'var(--border-color)',
                    color: 'var(--text-primary)'
                  }}
                  title="Click to jump directly to any Act or Scene"
                >
                  <span style={{ color: 'var(--accent)' }} className="shrink-0">{currentAct?.title}</span>
                  <span className="opacity-40 shrink-0">•</span>
                  <span className="truncate">Scene {displayedScene.sceneNumber}: {displayedScene.title}</span>
                  {displayedScene.titleTranslation && (
                    <span className="hidden @[680px]:inline opacity-70 italic truncate">
                      — "{displayedScene.titleTranslation}"
                    </span>
                  )}
                  <ChevronDown className={`w-3.5 h-3.5 shrink-0 opacity-60 transition-transform duration-200 ${isScenePickerOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Instant Scene Jump Dialog */}
                {isScenePickerOpen && (
                  <div 
                    className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fadeIn overflow-y-auto"
                    onClick={() => setIsScenePickerOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Jump to Act and Scene"
                  >
                    <div 
                      className="w-full max-w-lg max-h-[min(85dvh,calc(100dvh-2rem))] rounded-2xl border shadow-2xl flex flex-col overflow-hidden my-auto"
                      onClick={(e) => e.stopPropagation()}
                      style={{ 
                        backgroundColor: 'var(--bg-secondary)', 
                        borderColor: 'var(--border-color)',
                        color: 'var(--text-primary)' 
                      }}
                    >
                      {/* Dialog Header */}
                      <div 
                        className="px-4 sm:px-6 py-3.5 sm:py-4 border-b flex items-center justify-between gap-3 shrink-0"
                        style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-tertiary)' }}
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display font-bold text-base sm:text-lg truncate" style={{ color: 'var(--accent)' }}>
                            Jump to Act & Scene
                          </h3>
                          <p className="text-xs opacity-75 truncate">
                            {currentOpera.title}
                          </p>
                        </div>
                        <button
                          onClick={() => setIsScenePickerOpen(false)}
                          className="p-2 sm:p-1.5 rounded-lg border hover:opacity-75 active:scale-95 transition-all shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
                          style={{ borderColor: 'var(--border-color)' }}
                          aria-label="Close scene selector"
                          title="Close scene selector"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Acts & Scenes List */}
                      <div className="p-3 sm:p-5 space-y-4 overflow-y-auto flex-1 min-h-0 overscroll-contain">
                        {currentOpera.acts.map((act, aIdx) => (
                          <div key={act.actNumber} className="space-y-1.5">
                            <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider opacity-75">
                              {act.title}
                            </div>
                            <div className="space-y-1">
                              {act.scenes.map((sc, sIdx) => {
                                const isCurrent = aIdx === currentActIndex && sIdx === currentSceneIndex;
                                return (
                                  <button
                                    key={sc.sceneNumber}
                                    onClick={() => {
                                      handleSelectActScene(aIdx, sIdx);
                                      setIsScenePickerOpen(false);
                                    }}
                                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm border transition-all flex items-start justify-between gap-2.5 cursor-pointer ${
                                      isCurrent ? 'ring-1 font-semibold shadow-xs' : 'hover:opacity-85'
                                    }`}
                                    style={{ 
                                      backgroundColor: isCurrent ? 'var(--bg-active)' : 'var(--bg-primary)',
                                      borderColor: isCurrent ? 'var(--border-active)' : 'var(--border-color)',
                                      color: 'var(--text-primary)'
                                    }}
                                  >
                                    <div className="min-w-0 flex-1">
                                      <div className="font-medium">
                                        Scene {sc.sceneNumber}: {sc.title}
                                      </div>
                                      {sc.titleTranslation && (
                                        <div className="text-xs font-sans italic opacity-85 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                                          "{sc.titleTranslation}"
                                        </div>
                                      )}
                                    </div>
                                    {isCurrent && (
                                      <span className="text-[11px] uppercase font-bold px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--accent)' }}>
                                        Current
                                      </span>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Dialog Footer */}
                      <div 
                        className="px-4 sm:px-6 py-3 border-t flex items-center justify-end shrink-0"
                        style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-tertiary)' }}
                      >
                        <button
                          onClick={() => setIsScenePickerOpen(false)}
                          className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border hover:opacity-85 active:scale-98 transition-all cursor-pointer"
                          style={{ 
                            backgroundColor: 'var(--bg-primary)',
                            borderColor: 'var(--border-color)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleNextScene}
                disabled={!hasNextScene}
                className="flex items-center gap-1 @[540px]:gap-1.5 px-2 @[540px]:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80 active:scale-95 shrink-0 cursor-pointer"
                style={{ 
                  backgroundColor: 'var(--bg-primary)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
                title="Go to next scene"
              >
                <span className="hidden @[540px]:inline">Next Scene</span>
                <span className="@[540px]:hidden">Next</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}


          {/* Scrollable Libretto Reader Pane */}
          <main 
            ref={mainScrollRef}
            className="flex-1 overflow-y-auto relative flex flex-col"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            <div className="flex-1">
              {isLoadingOpera || !currentOpera ? (
                <div className="flex flex-col items-center justify-center py-32 px-4 gap-4 opacity-80">
                  <div className="w-9 h-9 border-3 border-current border-t-transparent rounded-full animate-spin" style={{ color: 'var(--accent)' }} />
                  <div className="text-center space-y-1">
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Loading {currentSummary.title}...
                    </h3>
                    <p className="text-xs opacity-60">Preparing libretto, linguistic tokens, and lexicon...</p>
                  </div>
                </div>
              ) : displayedScene ? (
                <DualColumnReader
                  key={`reader-${voiceVersion}`}
                  scene={displayedScene}
                  actTitle={currentAct?.title || ''}
                  actSetting={currentAct?.setting || ''}
                  actOriginalSetting={currentAct?.originalSetting}
                  language={currentOpera.language}
                  activeLineId={activeLineId}
                  onSelectLine={handleSelectLine}
                  fontSizeMultiplier={fontSizeMultiplier}
                  characters={currentOpera.characters}
                  layoutMode={layoutMode}
                  onToggleLayoutMode={handleToggleLayoutMode}
                />
              ) : (
                <div className="text-center py-20 opacity-60">
                  No scene available
                </div>
              )}
            </div>
          </main>
        </section>

        {/* Linguistic Deep Dive Inspector: Bottom Sheet on Mobile & Tablet Portrait (< lg), Side Panel on Tablet Landscape & Desktop (>= lg) */}
        {activeLine && currentOpera && (
          <>
            {/* Bottom Sheet Backdrop Overlay (< lg) */}
            <div 
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
              style={
                drawerDragY > 0
                  ? { opacity: Math.max(0, 1 - drawerDragY / 300), transition: isDraggingDrawer ? 'none' : 'opacity 0.2s ease' }
                  : undefined
              }
              onClick={closeInspector}
            />

            {/* Inspector Container */}
            <aside 
              className={`fixed inset-x-0 bottom-0 max-h-[92dvh] [@media(max-height:500px)]:max-h-[95dvh] z-50 rounded-t-2xl shadow-2xl flex flex-col border-t lg:animate-none lg:relative lg:inset-auto lg:max-h-none lg:rounded-none lg:border-t-0 lg:border-l lg:w-[24rem] xl:w-[28rem] 2xl:w-[32rem] lg:shrink-0 lg:z-20 overflow-hidden pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] pl-[max(0rem,env(safe-area-inset-left,0px))] pr-[max(0rem,env(safe-area-inset-right,0px))] ${drawerDragY === 0 && !isDraggingDrawer && !hasDraggedDrawerRef.current ? 'animate-slideUp' : ''}`}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderColor: 'var(--border-color)',
                transform: drawerDragY > 0 ? `translateY(${drawerDragY}px)` : undefined,
                transition: isDraggingDrawer ? 'none' : 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Bottom-Sheet Pull Bar Handle */}
              <div 
                className="lg:hidden flex justify-center pt-3 pb-2 cursor-grab active:cursor-grabbing shrink-0 touch-none select-none"
                onClick={closeInspector}
                onTouchStart={handleDrawerTouchStart}
                onTouchMove={handleDrawerTouchMove}
                onTouchEnd={handleDrawerTouchEnd}
                onTouchCancel={handleDrawerTouchEnd}
                aria-label="Swipe down or tap to close inspector"
              >
                <div 
                  className="w-12 h-1.5 rounded-full opacity-40 hover:opacity-70 transition-opacity"
                  style={{ backgroundColor: 'var(--text-muted)' }}
                />
              </div>

              <LinguisticInspector
                key={`inspector-${voiceVersion}`}
                line={activeLine}
                speaker={activeCue?.speaker || ''}
                pieceTitle={activeCue?.pieceTitle}
                language={currentOpera.language}
                onClose={closeInspector}
                onPrevLine={handlePrevLine}
                onNextLine={handleNextLine}
                hasPrevLine={hasPrevLine}
                hasNextLine={hasNextLine}
                selectedToken={selectedToken}
                onSelectToken={setSelectedToken}
                characters={currentOpera.characters}
                dragHandlers={{
                  onTouchStart: handleDrawerTouchStart,
                  onTouchMove: handleDrawerTouchMove,
                  onTouchEnd: handleDrawerTouchEnd,
                  onTouchCancel: handleDrawerTouchEnd,
                }}
              />
            </aside>
          </>
        )}
      </div>
      )}

      {/* Synopsis & Cast Modal */}
      {currentOpera && (
        <TableOfContentsModal
          isOpen={isTocOpen}
          onClose={() => setIsTocOpen(false)}
          opera={currentOpera}
        />
      )}

      {/* About & Shortcuts Modal */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      {/* Audio & Voice Settings Modal */}
      <VoiceSettingsModal
        isOpen={isVoiceSettingsOpen}
        onClose={() => setIsVoiceSettingsOpen(false)}
        language={currentOpera?.language || currentSummary.language}
        languageLabel={currentOpera?.languageLabel || currentSummary.languageLabel}
        onVoiceChanged={() => setVoiceVersion(v => v + 1)}
      />

    </div>
  );
};

export default App;
