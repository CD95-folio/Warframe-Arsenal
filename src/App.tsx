import React, { useState, useEffect } from 'react';
import { Navbar, AppView } from './components/Navbar';
import { BuildCatalogHome } from './components/BuildCatalogHome';
import { WarframeModGrid } from './components/WarframeModGrid';
import { WeaponModGrid } from './components/WeaponModGrid';
import { CompanionModGrid } from './components/CompanionModGrid';
import { ParazonAndGear } from './components/ParazonAndGear';
import { GlassMechanics } from './components/GlassMechanics';
import { SpyDropTable } from './components/SpyDropTable';
import { TechnicalNotes } from './components/TechnicalNotes';
import { BuildImportPrototype } from './components/BuildImportPrototype';
import { ProjectSectionPage } from './components/ProjectSectionPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { Sparkles, ArrowLeft, Printer } from 'lucide-react';
import { TitaniaPrintCarousel } from './components/TitaniaPrintCarousel';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('warframe_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof window !== 'undefined') {
        localStorage.setItem('warframe_theme', next);
      }
      return next;
    });
  };

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
    } else {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
    }
  }, [theme]);

  // Synchronize view with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const baseHash = hash.split('?')[0];
      if (
        baseHash === '#/home' ||
        baseHash === '#home' ||
        baseHash === '#/catalogo' ||
        baseHash === '' ||
        baseHash === '#/'
      ) {
        setCurrentView('home');
      } else if (
        baseHash === '#/build' ||
        baseHash === '#/titania' ||
        baseHash.startsWith('#scheda-') ||
        baseHash.startsWith('#drop-') ||
        baseHash.startsWith('#come-') ||
        baseHash.startsWith('#note-')
      ) {
        setCurrentView('build');
      } else if (
        baseHash === '#/import-prototype' ||
        baseHash === '#/import-build' ||
        baseHash === '#import-prototype'
      ) {
        setCurrentView('import-prototype');
      } else if (
        baseHash === '#/progetto' ||
        baseHash === '#/project' ||
        baseHash === '#progetto-visione'
      ) {
        setCurrentView('project');
      } else if (baseHash === '#/privacy' || baseHash === '#privacy-policy') {
        setCurrentView('privacy');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    if (view === 'home') {
      window.location.hash = '#/home';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'build') {
      window.location.hash = '#/build';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'import-prototype') {
      window.location.hash = '#/import-prototype';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'project') {
      window.location.hash = '#/progetto';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'privacy') {
      window.location.hash = '#/privacy';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isLight = theme === 'light';

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-[#00e5ff] selection:text-black transition-colors duration-200 ${
        isLight
          ? 'bg-[#f1f3f7] text-[#1e293b]'
          : 'bg-[#080c12] text-[#d6e2ed]'
      }`}
    >
      {/* Top Navbar with Theme Switcher, Language Switcher & Print to PDF */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-10">
        {/* ============================================================== */}
        {/* VIEW 0: HOME - ARCHIVIO & SELEZIONE BUILD CON CERCA E FILTRA   */}
        {/* ============================================================== */}
        {currentView === 'home' && (
          <BuildCatalogHome
            onSelectBuild={(buildId) => {
              if (buildId === 'titania-spy') {
                handleNavigate('build');
              }
            }}
            onNavigate={handleNavigate}
            isLightTheme={isLight}
          />
        )}

        {/* ============================================================== */}
        {/* VIEW 1: ONLY THE PURE BUILD GUIDE (TITANIA SPY SPEEDRUN)        */}
        {/* ============================================================== */}
        {currentView === 'build' && (
          <>
            {/* DEDICATED 4-PAGE A4 CAROUSEL DOSSIER (Active ONLY in Print / Export PDF) */}
            <TitaniaPrintCarousel isLightTheme={isLight} />

            {/* INTERACTIVE WEB GUIDE (Excluded from PDF to prevent broken pages) */}
            <div className="space-y-10 no-print">
              {/* Top Action Bar: Back to Catalog & Export Build in PDF Button */}
              <div className="flex items-center justify-between no-print gap-3">
                <button
                  onClick={() => handleNavigate('home')}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg border text-xs font-chakra font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isLight
                      ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm'
                      : 'bg-[#0a0f18] hover:bg-white/5 text-slate-300 hover:text-white border-white/10'
                  }`}
                >
                  <ArrowLeft className={`w-3.5 h-3.5 ${isLight ? 'text-amber-700' : 'text-[#c5a059]'}`} />
                  <span>{t('Torna al Catalogo Build', 'Back to Build Catalog')}</span>
                </button>

                <div className="flex items-center space-x-3">
                  <div className={`hidden sm:flex items-center space-x-1.5 text-xs font-mono ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
                    <span>{t('Scheda Tecnica:', 'Technical Sheet:')}</span>
                    <span className={`font-bold ${isLight ? 'text-amber-800' : 'text-[#ffd54f]'}`}>
                      Titania Prime 1-Forma
                    </span>
                  </div>

                  {/* DEDICATED BUILD PDF EXPORT BUTTON (Maintains current active theme) */}
                  <button
                    onClick={() => window.print()}
                    className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md ${
                      isLight
                        ? 'bg-gradient-to-r from-[#b48324] to-[#8d6928] hover:from-[#c5a059] hover:to-[#99732e] text-white shadow-amber-900/15'
                        : 'bg-gradient-to-r from-[#c5a059] to-[#99732e] hover:from-[#e6c175] hover:to-[#b0883b] text-black shadow-[0_0_12px_rgba(197,160,89,0.35)]'
                    }`}
                    title={t(
                      'Esporta questa build in PDF con layout compatto A4 (mantiene il tema attuale)',
                      'Export this build as a compact A4 PDF carousel (keeps active theme)'
                    )}
                  >
                    <Printer className="w-4 h-4" />
                    <span>{t('Esporta Build in PDF', 'Export Build PDF')}</span>
                  </button>
                </div>
              </div>

              {/* Document Header & Brief */}
              <section
                className={`relative overflow-hidden rounded-2xl border p-6 shadow-2xl transition-colors ${
                  isLight
                    ? 'bg-gradient-to-r from-white via-slate-50 to-amber-50/40 border-slate-300 shadow-slate-200'
                    : 'bg-gradient-to-r from-[#0d1522] via-[#090e17] to-[#121c2c] border-[#1e293b]'
                }`}
              >
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
                  <div>
                    <div className={`flex flex-wrap items-center gap-2 text-xs font-chakra font-bold uppercase tracking-widest mb-1 ${isLight ? 'text-amber-800' : 'text-[#c5a059]'}`}>
                      <span>
                        {t(
                          'Protocollo Dati Verificati • Aggiornato a Novembre 2026',
                          'Verified Data Protocol • Updated November 2026'
                        )}
                      </span>
                      <span>•</span>
                      <span className={isLight ? 'text-sky-800 font-extrabold' : 'text-[#00e5ff]'}>
                        Speedrun &amp; Platinum Vault Farm
                      </span>
                    </div>
                    <h1
                      className={`font-chakra text-3xl md:text-4xl font-extrabold uppercase tracking-wider ${
                        isLight ? 'text-slate-900' : 'text-white'
                      }`}
                    >
                      {t(
                        'Warframe: Guida Tecnica Spionaggi Vietati',
                        'Warframe: Forbidden Spy Technical Guide'
                      )}
                    </h1>
                    <p
                      className={`text-sm mt-1.5 max-w-3xl leading-relaxed ${
                        isLight ? 'text-slate-700' : 'text-[#94a3b8]'
                      }`}
                    >
                      {t(
                        "Scheda tecnica completa basata sulla strategia di teletrasporto con attacco pesante (Rift Strike + Set Amar) e decifrazione automatica con compagno MOA Oloro. Documento strutturato ad alta fedeltà con visualizzazione grafica originale Arsenal di Warframe, ottimizzato per consultazione a schermo intero e stampa PDF A4.",
                        'Complete technical dossier built around Heavy Attack glass-blink teleportation (Rift Strike + Amar Set) and 100% auto-hacking via your Oloro MOA companion. Engineered with authentic Warframe Arsenal cards for widescreen reading and 4-page A4 PDF export.'
                      )}
                    </p>
                  </div>

                  <div
                    className={`flex flex-col items-end text-xs font-mono border p-3 rounded-xl min-w-[200px] ${
                      isLight ? 'bg-slate-50 border-slate-300 shadow-sm' : 'bg-black/60 border-white/10'
                    }`}
                  >
                    <span className={`text-[10px] uppercase font-bold ${isLight ? 'text-slate-600' : 'text-[#64748b]'}`}>
                      {t('Riferimento Video Ufficiale:', 'Official Video Reference:')}
                    </span>
                    <a
                      href="https://www.youtube.com/watch?v=cB1pb-rg-Iw"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-bold text-xs mt-0.5 truncate max-w-[220px] hover:underline ${
                        isLight ? 'text-sky-800 hover:text-sky-950' : 'text-[#00e5ff]'
                      }`}
                    >
                      youtube.com/watch?v=cB1pb-rg-Iw
                    </a>
                    <span className={`text-[10px] mt-1 font-bold ${isLight ? 'text-emerald-800' : 'text-[#00ff88]'}`}>
                      IllusionBoi: The Forbidden Spy Farm
                    </span>
                  </div>
                </div>
              </section>

              {/* Quick Action Pill to Prototype Importer - EXCLUDED FROM PRINT */}
              <div
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border text-xs no-print transition-colors ${
                  isLight
                    ? 'bg-white border-slate-300 text-slate-800 shadow-sm'
                    : 'bg-gradient-to-r from-cyan-950/40 via-black/60 to-purple-950/40 border-cyan-500/30'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Sparkles className={`w-4 h-4 shrink-0 ${isLight ? 'text-sky-700' : 'text-[#00e5ff]'}`} />
                  <span className={isLight ? 'text-slate-800 font-medium' : 'text-slate-300'}>
                    {t(
                      "Vuoi testare l'importazione automatica di un link o video con l'AI nel formato Warframe Arsenal?",
                      'Want to test importing any guide URL or video with AI into the Warframe Arsenal layout?'
                    )}
                  </span>
                </div>
                <button
                  onClick={() => handleNavigate('import-prototype')}
                  className={`px-3.5 py-2 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow shrink-0 ${
                    isLight
                      ? 'bg-sky-800 hover:bg-sky-900 text-white'
                      : 'bg-gradient-to-r from-[#00e5ff] to-[#0099cc] text-black hover:opacity-90'
                  }`}
                >
                  {t('Apri Prototipo Importer →', 'Open AI Importer →')}
                </button>
              </div>

              {/* SECTION 1: SCHEDA TECNICA WARFRAME */}
              <section id="scheda-warframe" className="space-y-3">
                <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${
                  isLight ? 'text-cyan-900 font-extrabold' : 'text-[#00e5ff]'
                }`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-cyan-700' : 'bg-[#00e5ff]'}`} />
                  <span>{t('Sezione 1 • Scheda Tecnica Warframe', 'Section 1 • Warframe Technical Sheet')}</span>
                </div>
                <WarframeModGrid />
              </section>

              {/* SECTION 2: SCHEDA TECNICA ARMA DA MISCHIA */}
              <section id="scheda-arma" className="space-y-3">
                <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${
                  isLight ? 'text-amber-900 font-extrabold' : 'text-[#f97316]'
                }`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-amber-700' : 'bg-[#f97316]'}`} />
                  <span>{t('Sezione 2 • Scheda Tecnica Arma da Mischia (Teletrasporto)', 'Section 2 • Melee Weapon Technical Sheet (Teleport)')}</span>
                </div>
                <WeaponModGrid />
              </section>

              {/* SECTION 3: SCHEDA TECNICA COMPAGNO */}
              <section id="scheda-compagno" className="space-y-3">
                <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${
                  isLight ? 'text-emerald-900 font-extrabold' : 'text-[#10b981]'
                }`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-emerald-700' : 'bg-[#10b981]'}`} />
                  <span>{t('Sezione 3 • Scheda Tecnica Compagno (Auto-Hacker 100%)', 'Section 3 • Companion Technical Sheet (100% Auto-Hack)')}</span>
                </div>
                <CompanionModGrid />
              </section>

              {/* SECTION 4: SCHEDA PARAZON & STRUMENTI UTILI */}
              <section id="scheda-parazon" className="space-y-3">
                <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${
                  isLight ? 'text-indigo-900 font-extrabold' : 'text-[#818cf8]'
                }`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-indigo-700' : 'bg-[#818cf8]'}`} />
                  <span>{t('Sezione 4 • Scheda Parazon & Strumenti di Supporto', 'Section 4 • Parazon Loadout & Support Gear')}</span>
                </div>
                <ParazonAndGear />
              </section>

              {/* SECTION 5: COME FUNZIONA (LA MECCANICA DEL VETRO) */}
              <GlassMechanics isLightTheme={isLight} />

              {/* SECTION 6: MIGLIORI SPY QUEST PER VALORE DROP & ROTAZIONE */}
              <SpyDropTable isLightTheme={isLight} />

              {/* SECTION 7: NOTE TECNICHE & SPIEGAZIONI IN DUE RIGHE */}
              <TechnicalNotes isLightTheme={isLight} onNavigate={handleNavigate} />
            </div>
          </>
        )}

        {/* ============================================================== */}
        {/* VIEW 2: DEDICATED PROTOTYPE BUILD IMPORTER (AI & DB MOCK)      */}
        {/* ============================================================== */}
        {currentView === 'import-prototype' && (
          <BuildImportPrototype onNavigateHome={() => handleNavigate('home')} isLightTheme={isLight} />
        )}

        {/* ============================================================== */}
        {/* VIEW 3: DEDICATED PRIVATE PAGE - IL PROGETTO & ROADMAP 2.0     */}
        {/* ============================================================== */}
        {currentView === 'project' && (
          <ProjectSectionPage onNavigateHome={() => handleNavigate('home')} isLightTheme={isLight} />
        )}

        {/* ============================================================== */}
        {/* VIEW 4: DEDICATED PRIVATE PAGE - PRIVACY POLICY & NOTE LEGALI  */}
        {/* ============================================================== */}
        {currentView === 'privacy' && (
          <PrivacyPolicyPage onNavigateHome={() => handleNavigate('home')} isLightTheme={isLight} />
        )}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
