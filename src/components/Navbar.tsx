import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ShieldCheck,
  Maximize2,
  Menu,
  X,
  Sparkles,
  Swords,
  Bot,
  KeyRound,
  Eye,
  Coins,
  FileText,
  Info,
  Shield,
  Sun,
  Moon,
  Home,
  Languages,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type AppView = 'home' | 'build' | 'import-prototype' | 'project' | 'privacy';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Close menu on ESC key or hash navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    const handleHashChange = () => setIsMenuOpen(false);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Close drawer whenever the active view changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [currentView]);

  const closeMenu = () => setIsMenuOpen(false);

  const navigateTo = (view: AppView) => {
    onNavigate(view);
    closeMenu();
  };

  const isLight = theme === 'light';

  return (
    <header
      className={`sticky top-0 z-50 py-2.5 px-4 md:px-8 no-print shadow-xl transition-colors duration-200 ${
        isLight
          ? 'bg-white/95 text-slate-800 border-b border-slate-200 backdrop-blur-md'
          : 'bg-[#080c12]/95 text-[#d6e2ed] border-b border-[#1e293b] backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Branding with User's Uploaded Logo */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2.5 group cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#c5a059] to-[#8d6928] p-0.5 shadow-[0_0_12px_rgba(197,160,89,0.5)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="./favicon.ico"
                alt="Warframe Platform Logo"
                className="w-full h-full object-cover rounded"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span
                  className={`font-chakra font-bold text-sm sm:text-base tracking-wider uppercase leading-none ${
                    isLight ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  Warframe Arsenal
                </span>
                <span
                  className={`hidden sm:inline-flex items-center text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                    isLight
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                      : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  <ShieldCheck className="w-2.5 h-2.5 mr-1" /> Nov 2026
                </span>
              </div>
              <p
                className={`text-[10px] hidden sm:block leading-tight ${
                  isLight ? 'text-slate-600' : 'text-slate-400'
                }`}
              >
                {t('Catalogo Build & Farm Speedrun', 'Builds & Speedrun Farm Hub')}
              </p>
            </div>
          </button>
        </div>

        {/* Center: Navigation based on current view */}
        <nav className="hidden md:flex items-center space-x-1 text-xs font-chakra font-semibold uppercase tracking-wider">
          {/* Home / Catalogo Build */}
          <button
            onClick={() => navigateTo('home')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentView === 'home'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#8d6928] text-black font-extrabold shadow-md'
                : isLight
                ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>{t('Catalogo Build', 'Build Catalog')}</span>
          </button>

          {/* Titania Spy Guide Tab */}
          <button
            onClick={() => navigateTo('build')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentView === 'build'
                ? isLight
                  ? 'bg-amber-100 text-amber-900 font-bold border border-amber-400 shadow-sm'
                  : 'bg-white/15 text-white font-bold border border-white/20'
                : isLight
                ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-[#e6c175]'}`} />
            <span>{t('Guida Titania Spy', 'Titania Spy Guide')}</span>
          </button>

          {/* Prototype Import Build Tab Button (High Contrast in both Dark & Light) */}
          <button
            onClick={() => navigateTo('import-prototype')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              currentView === 'import-prototype'
                ? isLight
                  ? 'bg-sky-800 text-white font-bold shadow-md'
                  : 'bg-gradient-to-r from-[#00e5ff] to-[#0099cc] text-black font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                : isLight
                ? 'text-sky-900 bg-sky-50 hover:bg-sky-100 border border-sky-400 font-bold'
                : 'text-[#00e5ff] hover:bg-cyan-500/10 border border-cyan-500/30'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('Importa Build', 'Import Build')}</span>
            <span
              className={`text-[9px] px-1 py-0.2 rounded border ml-0.5 font-mono ${
                isLight
                  ? 'bg-sky-900 text-white border-sky-950'
                  : 'bg-black/60 text-[#00e5ff] border-cyan-400/40'
              }`}
            >
              AI
            </span>
          </button>
        </nav>

        {/* Right: Language Switcher (IT/EN), Theme Toggle, Actions & Hamburger Button */}
        <div className="flex items-center space-x-2">
          {/* Language Switcher: IT / EN */}
          <div
            role="group"
            aria-label={t('Selettore lingua IT/EN', 'Language selector IT/EN')}
            className={`flex items-center rounded-lg border p-0.5 font-chakra font-bold text-[11px] uppercase ${
              isLight
                ? 'bg-slate-100 border-slate-300 shadow-sm'
                : 'bg-white/5 border-white/15'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('it')}
              data-testid="lang-btn-it"
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                lang === 'it'
                  ? 'bg-[#c5a059] text-black shadow-sm font-extrabold'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Italiano"
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              data-testid="lang-btn-en"
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#c5a059] text-black shadow-sm font-extrabold'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="English"
            >
              EN
            </button>
          </div>

          {/* Theme Selector: Light (Orokin High Court) / Dark (Void Arsenal) */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer border ${
              isLight
                ? 'bg-amber-100 hover:bg-amber-200 text-amber-950 border-amber-400 shadow-sm'
                : 'bg-white/5 hover:bg-white/10 text-[#ffd54f] border-white/10 hover:border-[#ffd54f]/50'
            }`}
            title={
              isLight
                ? t('Passa al Tema Scuro (Void Arsenal)', 'Switch to Dark Theme (Void Arsenal)')
                : t('Passa al Tema Chiaro (Orokin Celestial)', 'Switch to Light Theme (Orokin Celestial)')
            }
            aria-label={t('Cambia tema chiaro/scuro', 'Toggle light/dark theme')}
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-slate-800" />
            ) : (
              <Sun className="w-4 h-4 text-[#ffd54f]" />
            )}
            <span className="hidden lg:inline text-xs font-chakra font-bold">
              {isLight ? t('Tema Chiaro', 'Light Theme') : t('Tema Scuro', 'Dark Theme')}
            </span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={handleFullscreen}
            className={`hidden sm:flex p-2 rounded-lg transition-all border cursor-pointer ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
                : 'bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border-white/10'
            }`}
            title={t('Schermo intero', 'Fullscreen')}
            aria-label={t('Schermo intero', 'Fullscreen')}
          >
            <Maximize2 className="w-4 h-4" />
          </button>

          {/* Hamburger Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-2 rounded-lg transition-all border flex items-center justify-center cursor-pointer ${
              isMenuOpen
                ? 'bg-[#c5a059] text-black border-[#ffd54f] shadow-[0_0_12px_rgba(197,160,89,0.5)]'
                : isLight
                ? 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                : 'bg-white/5 text-white border-white/15 hover:bg-white/10'
            }`}
            title={t('Menu di Navigazione Rapido', 'Quick Navigation Menu')}
            aria-label={t('Menu di Navigazione', 'Navigation Menu')}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Hamburger Navigation Drawer / Backdrop rendered via createPortal on document.body */}
      {isMenuOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="hamburger-drawer-backdrop"
            className="no-print fixed inset-0 z-[9999] bg-black/85 backdrop-blur-md flex justify-end animate-fadeIn"
            style={{ width: '100vw', height: '100dvh', top: 0, left: 0, right: 0, bottom: 0 }}
            onClick={closeMenu}
          >
            <div
              id="hamburger-drawer-panel"
              className={`w-full sm:w-[380px] max-w-[90vw] h-[100dvh] border-l p-5 shadow-2xl flex flex-col justify-between overflow-y-auto ${
                isLight
                  ? 'bg-white text-slate-900 border-slate-300'
                  : 'bg-[#0a0f18] text-white border-[#1e293b]'
              }`}
              style={{ height: '100dvh', maxHeight: '100dvh', minHeight: '100dvh' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-5">
                {/* Drawer Header with Uploaded Logo */}
                <div className={`flex items-center justify-between pb-3 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                  <div className="flex items-center space-x-2.5">
                    <div className="w-7 h-7 rounded bg-gradient-to-br from-[#c5a059] to-[#8d6928] p-0.5 shadow flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src="./favicon.ico"
                        alt="Warframe Platform Logo"
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <span
                      className={`font-chakra font-bold text-sm uppercase tracking-wider ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {t('Navigazione Piattaforma', 'Platform Navigation')}
                    </span>
                  </div>
                  <button
                    onClick={closeMenu}
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      isLight ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                    }`}
                    aria-label={t('Chiudi menu', 'Close menu')}
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Quick Controls inside Drawer: Language & Theme */}
                <div className="space-y-2">
                  <div
                    className={`p-3 rounded-xl border flex items-center justify-between ${
                      isLight ? 'bg-slate-100 border-slate-300' : 'bg-black/40 border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Languages className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-[#ffd54f]'}`} />
                      <span className="font-chakra text-xs font-bold uppercase">
                        {t('Lingua:', 'Language:')} {lang === 'it' ? 'Italiano' : 'English'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button
                        type="button"
                        onClick={() => setLang('it')}
                        className={`px-2.5 py-1 rounded font-chakra font-bold text-xs uppercase cursor-pointer ${
                          lang === 'it'
                            ? 'bg-[#c5a059] text-black'
                            : isLight
                            ? 'bg-white text-slate-700 border border-slate-300'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        IT
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-2.5 py-1 rounded font-chakra font-bold text-xs uppercase cursor-pointer ${
                          lang === 'en'
                            ? 'bg-[#c5a059] text-black'
                            : isLight
                            ? 'bg-white text-slate-700 border border-slate-300'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  <div
                    className={`p-3 rounded-xl border flex items-center justify-between ${
                      isLight ? 'bg-slate-100 border-slate-300' : 'bg-black/40 border-white/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {isLight ? <Sun className="w-4 h-4 text-amber-700" /> : <Moon className="w-4 h-4 text-cyan-400" />}
                      <span className="font-chakra text-xs font-bold uppercase">
                        {t('Tema:', 'Theme:')} {isLight ? t('Orokin Chiaro', 'Orokin Light') : t('Void Scuro', 'Void Dark')}
                      </span>
                    </div>
                    <button
                      onClick={onToggleTheme}
                      className="px-2.5 py-1 rounded bg-[#c5a059] text-black font-chakra font-bold text-xs uppercase cursor-pointer"
                    >
                      {t('Cambia', 'Switch')}
                    </button>
                  </div>
                </div>

                {/* SECTION: PAGINE & SEZIONI RISERVATE */}
                <div className="space-y-1 font-chakra text-xs">
                  <span className={`text-[10px] uppercase font-bold tracking-widest block px-2 py-1 ${isLight ? 'text-amber-800' : 'text-[#e6c175]'}`}>
                    {t('Pagine Principali', 'Main Pages')}
                  </span>

                  <button
                    onClick={() => navigateTo('home')}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-all text-left cursor-pointer ${
                      currentView === 'home'
                        ? isLight
                          ? 'bg-amber-100 text-amber-950 font-bold border-l-2 border-amber-700'
                          : 'bg-amber-500/20 text-[#ffd54f] font-bold border-l-2 border-[#ffd54f]'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Home className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-[#ffd54f]'}`} />
                    <span>{t('Home / Catalogo Build & Filtri', 'Home / Build Catalog & Filters')}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('build')}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-all text-left cursor-pointer ${
                      currentView === 'build'
                        ? isLight
                          ? 'bg-amber-100 text-amber-950 font-bold border-l-2 border-amber-700'
                          : 'bg-white/10 text-white font-bold border-l-2 border-[#e6c175]'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <ShieldCheck className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-[#e6c175]'}`} />
                    <span>{t('Guida Tecnica Titania Spy (Speedrun)', 'Titania Spy Technical Guide (Speedrun)')}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('import-prototype')}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all text-left cursor-pointer ${
                      currentView === 'import-prototype'
                        ? isLight
                          ? 'bg-sky-100 text-sky-950 font-bold border-l-2 border-sky-700'
                          : 'bg-cyan-500/20 text-[#00e5ff] font-bold border-l-2 border-[#00e5ff]'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-slate-200 hover:text-[#00e5ff] hover:bg-cyan-500/10'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Sparkles className={`w-4 h-4 ${isLight ? 'text-sky-700' : 'text-[#00e5ff]'}`} />
                      <span>{t('Prototipo Importa Build (AI)', 'AI Build Importer Prototype')}</span>
                    </div>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded border font-mono ${
                        isLight
                          ? 'bg-sky-800 text-white border-sky-900'
                          : 'bg-[#00e5ff]/20 text-[#00e5ff] border-[#00e5ff]/40'
                      }`}
                    >
                      {t('PROTOTIPO', 'PROTOTYPE')}
                    </span>
                  </button>

                  <button
                    onClick={() => navigateTo('project')}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-all text-left cursor-pointer ${
                      currentView === 'project'
                        ? isLight
                          ? 'bg-amber-100 text-amber-950 font-bold border-l-2 border-amber-700'
                          : 'bg-white/10 text-white font-bold border-l-2 border-[#ffd54f]'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Info className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-[#ffd54f]'}`} />
                    <span>{t('Il Progetto, Visione & Scalabilità 2.0', 'Project, Vision & Scalability 2.0')}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('privacy')}
                    className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-all text-left cursor-pointer ${
                      currentView === 'privacy'
                        ? isLight
                          ? 'bg-emerald-100 text-emerald-950 font-bold border-l-2 border-emerald-700'
                          : 'bg-white/10 text-white font-bold border-l-2 border-[#00ff88]'
                        : isLight
                        ? 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Shield className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-[#00ff88]'}`} />
                    <span>{t('Informativa Privacy & Tracciamento Zero', 'Privacy Notice & Zero Tracking')}</span>
                  </button>
                </div>

                {/* ANCORE DELLA GUIDA SPIONAGGI */}
                <div className={`pt-2 border-t space-y-1 font-chakra text-xs ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                  <span className={`text-[10px] uppercase font-bold tracking-widest block px-2 py-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {t('Sezioni della Guida Spionaggi', 'Spy Guide Sections')}
                  </span>

                  <a
                    href="#scheda-warframe"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Sparkles className={`w-4 h-4 ${isLight ? 'text-sky-700' : 'text-[#00e5ff]'}`} />
                    <span>1. Titania Prime (1-Forma Budget)</span>
                  </a>

                  <a
                    href="#scheda-arma"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Swords className={`w-4 h-4 ${isLight ? 'text-orange-700' : 'text-[#f97316]'}`} />
                    <span>2. Twin Basolk (Rift Strike)</span>
                  </a>

                  <a
                    href="#scheda-compagno"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Bot className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-[#10b981]'}`} />
                    <span>3. MOA Oloro (Security Override)</span>
                  </a>

                  <a
                    href="#scheda-parazon"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <KeyRound className={`w-4 h-4 ${isLight ? 'text-indigo-700' : 'text-[#818cf8]'}`} />
                    <span>{t('4. Parazon & Strumenti di Supporto', '4. Parazon & Support Gear')}</span>
                  </a>

                  <a
                    href="#come-funziona"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Eye className={`w-4 h-4 ${isLight ? 'text-sky-700' : 'text-[#38bdf8]'}`} />
                    <span>{t('5. Meccanica del Vetro & Raycast', '5. Glass Mechanics & Raycast')}</span>
                  </a>

                  <a
                    href="#drop-rotazioni"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Coins className={`w-4 h-4 ${isLight ? 'text-amber-700' : 'text-[#ffd54f]'}`} />
                    <span>{t('6. Migliori Nodi & Drop Rotazioni A, B, C', '6. Best Nodes & Rotations A, B, C Drops')}</span>
                  </a>

                  <a
                    href="#note-tecniche"
                    onClick={() => {
                      if (currentView !== 'build') onNavigate('build');
                      closeMenu();
                    }}
                    className={`flex items-center space-x-2.5 px-3 py-2 rounded-lg transition-all ${
                      isLight ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <FileText className={`w-4 h-4 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`} />
                    <span>{t('7. Note Tecniche & Sintesi 2 Righe', '7. Technical Notes & 2-Line Summary')}</span>
                  </a>
                </div>
              </div>

              {/* Drawer Footer Status */}
              <div className={`pt-3 border-t text-center ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
                <span className={`text-[10px] font-mono ${isLight ? 'text-slate-600' : 'text-slate-500'}`}>
                  {t('Warframe Arsenal • Piattaforma Build 2026', 'Warframe Arsenal • 2026 Build Platform')}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
