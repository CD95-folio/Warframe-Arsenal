import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Filter,
  Sparkles,
  Zap,
  Coins,
  Play,
  ArrowRight,
  Award,
  Layers,
  X,
  Printer,
  Info,
} from 'lucide-react';
import { AppView } from './Navbar';
import {
  ARCHIVE_BUILDS,
  BuildCategory,
  BuildSummary,
  filterBuilds,
  getCategoryLabel,
  getLocalizedBuild,
  parseBuildIdFromHash,
} from '../utils/buildCatalog';
import { BuildPrintDossier } from './BuildPrintDossier';
import { CDN_ITEM_ICONS } from '../data/warframeData';
import { useLanguage } from '../i18n/LanguageContext';
import { useItemInspector } from '../i18n/ItemInspectorContext';
import { VideoReferenceCard, YouTubeLogoIcon } from './VideoReferenceCard';

export type { BuildSummary };
export { ARCHIVE_BUILDS };

interface BuildCatalogHomeProps {
  onSelectBuild: (buildId: string) => void;
  onNavigate: (view: AppView) => void;
  isLightTheme?: boolean;
}

export const BuildCatalogHome: React.FC<BuildCatalogHomeProps> = ({
  onSelectBuild,
  onNavigate,
  isLightTheme = false,
}) => {
  const { lang, t, tr } = useLanguage();
  const { openItemInspector } = useItemInspector();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tutte');
  const [selectedForma, setSelectedForma] = useState<string>('Tutti');
  const [previewBuildId, setPreviewBuildId] = useState<string | null>(null);
  const [printingBuildId, setPrintingBuildId] = useState<string | null>(null);

  const categories: (BuildCategory | 'Tutte')[] = [
    'Tutte',
    'Spionaggi Speedrun',
    'Farm Platini & Risorse',
    'Nuke & ESO',
    'Fessure Void & Capture',
    'Boss & Eidolon',
    'Steel Path',
  ];

  const formaFilters = [
    { label: tr('home.budgetAll'), value: 'Tutti' },
    { label: tr('home.budget0'), value: '0' },
    { label: tr('home.budget1'), value: '1' },
    { label: tr('home.budget2Plus'), value: '2+' },
  ];

  // Deep-link support for PDF back-links (e.g. #/home?build=khora-loot)
  useEffect(() => {
    const syncFromHash = () => {
      const targetId = parseBuildIdFromHash(window.location.hash);
      if (targetId) {
        const matched = ARCHIVE_BUILDS.find((b) => b.id === targetId);
        if (matched) {
          if (matched.id === 'titania-spy') {
            onSelectBuild('titania-spy');
            onNavigate('build');
          } else {
            setPreviewBuildId(matched.id);
          }
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [onNavigate, onSelectBuild]);

  const localizedBuilds = useMemo(
    () => ARCHIVE_BUILDS.map((b) => getLocalizedBuild(b, lang)),
    [lang]
  );

  const filteredBuilds = useMemo(() => {
    return filterBuilds(localizedBuilds, {
      searchQuery,
      category: selectedCategory,
      forma: selectedForma,
    });
  }, [localizedBuilds, searchQuery, selectedCategory, selectedForma]);

  const previewBuild = useMemo(
    () => (previewBuildId ? localizedBuilds.find((b) => b.id === previewBuildId) ?? null : null),
    [localizedBuilds, previewBuildId]
  );

  const activePrintTarget = useMemo(() => {
    if (printingBuildId) {
      const found = localizedBuilds.find((b) => b.id === printingBuildId);
      if (found) return found;
    }
    return previewBuild || filteredBuilds[0] || localizedBuilds[0];
  }, [printingBuildId, localizedBuilds, previewBuild, filteredBuilds]);

  const handleOpenBuild = (build: BuildSummary) => {
    if (build.id === 'titania-spy') {
      onSelectBuild('titania-spy');
      onNavigate('build');
    } else {
      setPreviewBuildId(build.id);
    }
  };

  const handleExportBuildPdf = (build: BuildSummary) => {
    if (build.id === 'titania-spy') {
      onSelectBuild('titania-spy');
      onNavigate('build');
      setTimeout(() => {
        window.print();
      }, 300);
      return;
    }
    setPrintingBuildId(build.id);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // High-contrast color tokens for Light (Orokin) vs Dark (Void) themes
  const cyanAccent = isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]';
  const goldAccent = isLightTheme ? 'text-amber-800' : 'text-[#c5a059]';
  const goldBright = isLightTheme ? 'text-amber-800' : 'text-[#ffd54f]';
  const emeraldAccent = isLightTheme ? 'text-emerald-800' : 'text-emerald-400';
  const emeraldStrong = isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]';
  const mutedText = isLightTheme ? 'text-slate-600' : 'text-slate-400';

  return (
    <>
      {/* Dedicated Per-Build Printable Sheet (Rendered only in @media print) */}
      <BuildPrintDossier build={activePrintTarget} isLightTheme={isLightTheme} />

      <div className="space-y-8 animate-fadeIn pb-12 no-print">
        {/* Hero Catalog Header */}
        <section
          className={`relative overflow-hidden rounded-2xl p-6 md:p-8 border shadow-2xl transition-colors ${
            isLightTheme
              ? 'bg-gradient-to-r from-white via-slate-50 to-amber-50/50 border-[#c5a059]/60 shadow-slate-300/50'
              : 'bg-gradient-to-r from-[#0d1522] via-[#090e17] to-[#121c2c] border-[#1e293b] shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="max-w-3xl space-y-2">
              <div className={`flex flex-wrap items-center gap-2 text-xs font-chakra font-bold uppercase tracking-widest ${goldAccent}`}>
                <span className="flex items-center">
                  <Sparkles className={`w-3.5 h-3.5 mr-1 ${goldBright}`} />{' '}
                  {tr('home.archiveBadge')}
                </span>
                <span>•</span>
                <span className={cyanAccent}>WARFRAME SPEEDRUN &amp; PLATINUM FARM</span>
              </div>
              <h1
                className={`font-chakra text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider ${
                  isLightTheme ? 'text-slate-900' : 'text-white'
                }`}
              >
                {tr('home.title')}
              </h1>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isLightTheme ? 'text-slate-700' : 'text-[#94a3b8]'
                }`}
              >
                {tr('home.subtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
              <button
                onClick={() => onNavigate('import-prototype')}
                className={`px-4 py-2.5 rounded-xl font-chakra font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg cursor-pointer border ${
                  isLightTheme
                    ? 'bg-sky-800 hover:bg-sky-900 border-sky-950 text-white'
                    : 'bg-[#00e5ff]/15 hover:bg-[#00e5ff]/25 border-[#00e5ff]/60 text-[#00e5ff]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>{tr('home.importYourBuild')}</span>
              </button>
              <button
                onClick={() => {
                  onSelectBuild('titania-spy');
                  onNavigate('build');
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#99732e] hover:from-[#d8b066] hover:to-[#aa8033] text-black font-chakra font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(197,160,89,0.4)] cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>{tr('home.openFeaturedTitania')}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Search Bar & Filter Controls */}
        <section
          className={`p-4 md:p-5 rounded-xl border transition-colors shadow-lg ${
            isLightTheme
              ? 'bg-white border-slate-300 shadow-slate-200'
              : 'bg-[#0a0f18] border-[#1e293b]'
          }`}
        >
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search
                aria-hidden="true"
                className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${
                  isLightTheme ? 'text-slate-500' : 'text-slate-400'
                }`}
              />
              <input
                type="text"
                aria-label={tr('home.searchAria')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tr('home.searchPlaceholder')}
                className={`w-full pl-10 pr-10 py-2.5 rounded-lg text-sm font-sans border transition-all outline-none ${
                  isLightTheme
                    ? 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-500 focus:border-[#b48324] focus:ring-2 focus:ring-[#b48324]/20'
                    : 'bg-black/60 border-white/10 text-white focus:border-[#c5a059] focus:ring-2 focus:ring-[#c5a059]/20'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label={tr('home.clearSearchAria')}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer ${
                    isLightTheme ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Tabs */}
            <div>
              <div className={`flex items-center space-x-2 mb-2 text-xs font-chakra font-bold uppercase tracking-wider ${goldAccent}`}>
                <Filter className="w-3.5 h-3.5" />
                <span>{tr('home.filterByCategory')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#c5a059] to-[#8d6928] text-black shadow-md'
                          : isLightTheme
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
                          : 'bg-[#070b12] hover:bg-white/5 text-slate-300 border border-white/5'
                      }`}
                    >
                      {getCategoryLabel(cat, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Forma Budget Pills */}
            <div className={`flex flex-wrap items-center justify-between gap-3 pt-3 border-t ${isLightTheme ? 'border-slate-200' : 'border-white/10'}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-chakra font-bold uppercase tracking-wider flex items-center mr-1 ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
                  <Zap className={`w-3.5 h-3.5 mr-1 ${goldBright}`} /> {tr('home.formaBudget')}
                </span>
                {formaFilters.map((f) => {
                  const isActive = selectedForma === f.value;
                  return (
                    <button
                      key={f.value}
                      onClick={() => setSelectedForma(f.value)}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all cursor-pointer ${
                        isActive
                          ? isLightTheme
                            ? 'bg-sky-800 text-white border border-sky-900 font-bold shadow-sm'
                            : 'bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/50 font-bold'
                          : isLightTheme
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                          : 'bg-black/40 text-slate-400 border border-white/5 hover:text-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>

              <div className={`text-xs font-mono ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
                {lang === 'en' ? (
                  <>
                    Showing <span className={`font-bold ${goldBright}`}>{filteredBuilds.length}</span> of{' '}
                    {ARCHIVE_BUILDS.length} registered builds
                  </>
                ) : (
                  <>
                    Visualizzando <span className={`font-bold ${goldBright}`}>{filteredBuilds.length}</span> di{' '}
                    {ARCHIVE_BUILDS.length} build registrate
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Build Cards Grid (Authentic Warframe Arsenal Card Style) */}
        <section className="space-y-4">
          {filteredBuilds.length === 0 ? (
            <div
              className={`p-12 text-center rounded-2xl border ${
                isLightTheme ? 'bg-white border-slate-300 text-slate-700' : 'bg-[#0a0f18] border-white/10 text-slate-400'
              }`}
            >
              <Layers className={`w-12 h-12 mx-auto mb-3 opacity-60 ${goldAccent}`} />
              <p className="font-chakra text-lg font-bold">
                {tr('home.emptyTitle')}
              </p>
              <p className={`text-xs mt-1 ${mutedText}`}>
                {tr('home.emptyDesc')}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tutte');
                  setSelectedForma('Tutti');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#c5a059] text-black font-chakra font-bold text-xs uppercase cursor-pointer"
              >
                {tr('home.resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBuilds.map((build) => {
                const isTitania = build.id === 'titania-spy';
                return (
                  <div
                    key={build.id}
                    className={`group relative rounded-xl border-2 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden shadow-xl ${
                      isTitania
                        ? isLightTheme
                          ? 'bg-white border-[#b48324] shadow-[0_0_20px_rgba(180,131,36,0.22)]'
                          : 'bg-[#070b12] border-[#c5a059] shadow-[0_0_22px_rgba(197,160,89,0.3)]'
                        : isLightTheme
                        ? 'bg-white border-slate-300 hover:border-[#b48324] shadow-md'
                        : 'bg-[#070b12] border-[#1e293b] hover:border-[#c5a059]/70'
                    }`}
                  >
                    {/* Top Bar: Forma Count & Featured Badge */}
                    <div
                      className={`p-4 pb-2 border-b flex items-center justify-between ${
                        isLightTheme ? 'border-slate-200' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <div
                          className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded bg-black/90 border border-[#c5a059]/80 text-[#ffd54f] text-xs font-mono font-bold shadow-sm"
                          title={`${build.formaCount} Forma`}
                        >
                          <img
                            src={CDN_ITEM_ICONS.forma}
                            alt="Forma"
                            className="w-3.5 h-3.5 object-contain shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[10px] text-slate-100 uppercase">
                            {build.formaCount === 0 ? '0 FORMA' : `${build.formaCount} FORMA`}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-mono font-semibold flex items-center gap-1 ${mutedText}`}
                          title={t('Capacità con Reattore Orokin installato', 'Mod capacity with Orokin Reactor installed')}
                        >
                          <img
                            src={CDN_ITEM_ICONS.orokinReactor}
                            alt="Orokin Reactor"
                            className="w-3.5 h-3.5 object-contain shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          {build.capacityUsed}/{build.capacityMax}
                        </span>
                      </div>

                      {isTitania ? (
                        <span
                          className={`px-2 py-0.5 rounded border text-[10px] font-chakra font-bold tracking-wider uppercase ${
                            isLightTheme
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                              : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          }`}
                        >
                          ★ {tr('home.fullGuideBadge')}
                        </span>
                      ) : (
                        <span className={`text-[10px] font-chakra font-bold uppercase tracking-wider ${goldAccent}`}>
                          {getCategoryLabel(build.category, lang)}
                        </span>
                      )}
                    </div>

                    {/* Main Card Content */}
                    <div className="p-4 space-y-4 flex-1 flex flex-col justify-between">
                      {/* Warframe Avatar & Title */}
                      <div className="flex items-start space-x-3.5">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#1a2333] to-[#090d16] border-2 border-[#c5a059] flex items-center justify-center overflow-hidden p-1 shadow-lg shrink-0 group-hover:scale-105 transition-transform">
                          <img
                            src={build.imageUrl}
                            alt={build.name}
                            className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(0,229,255,0.4)]"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`font-chakra text-lg font-bold uppercase tracking-wider truncate ${
                              isLightTheme ? 'text-slate-900' : 'text-white'
                            }`}
                          >
                            {build.name}
                          </h3>
                          <p className={`text-xs font-semibold line-clamp-1 ${goldAccent}`}>
                            {build.subTitle}
                          </p>
                          <div className={`flex items-center space-x-1.5 text-[11px] font-mono font-bold mt-1 ${emeraldAccent}`}>
                            <Coins className="w-3 h-3 shrink-0" />
                            <span className="truncate">{build.platYieldPerHour}</span>
                          </div>
                        </div>
                      </div>

                      {/* Helminth Highlight Banner (High Visibility) */}
                      <div className="p-2 rounded-lg bg-gradient-to-r from-purple-950 via-fuchsia-950/95 to-purple-900 border border-fuchsia-400 text-fuchsia-100 shadow-[0_0_12px_rgba(217,70,239,0.3)]">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[9px] font-chakra font-black tracking-widest text-[#f5d0fe] uppercase">
                            ⚡ {tr('home.helminthInfused')}
                          </span>
                          <span className="text-[8px] px-1 rounded bg-fuchsia-900 text-fuchsia-100 border border-fuchsia-400/50 font-mono font-bold uppercase">
                            {tr('home.subsumedBadge')}
                          </span>
                        </div>
                        <p className="text-xs font-mono font-bold text-white truncate">
                          {build.helminthSkill}
                        </p>
                      </div>

                      {/* Quick Stats Grid */}
                      <div
                        className={`grid grid-cols-4 gap-1 p-2 rounded-lg text-center font-mono text-[11px] border ${
                          isLightTheme
                            ? 'bg-slate-100 border-slate-200 text-slate-800'
                            : 'bg-black/50 border-white/5 text-slate-300'
                        }`}
                      >
                        <div>
                          <span className={`text-[9px] block ${mutedText}`}>DUR</span>
                          <span className={`font-bold ${emeraldStrong}`}>{build.stats.duration}%</span>
                        </div>
                        <div>
                          <span className={`text-[9px] block ${mutedText}`}>EFF</span>
                          <span className={`font-bold ${emeraldStrong}`}>{build.stats.efficiency}%</span>
                        </div>
                        <div>
                          <span className={`text-[9px] block ${mutedText}`}>RNG</span>
                          <span
                            className={`font-bold ${
                              build.stats.range < 100
                                ? isLightTheme
                                  ? 'text-rose-700'
                                  : 'text-rose-400'
                                : cyanAccent
                            }`}
                          >
                            {build.stats.range}%
                          </span>
                        </div>
                        <div>
                          <span className={`text-[9px] block ${mutedText}`}>STR</span>
                          <span className={`font-bold ${goldBright}`}>{build.stats.strength}%</span>
                        </div>
                      </div>

                      {/* Key Mods Tag Cloud (Clickable to inspect effect & drop source) */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] uppercase font-bold tracking-wider ${mutedText}`}>
                            {tr('home.keyModsLabel')}
                          </span>
                          <span className={`text-[9px] font-mono ${mutedText}`}>
                            {tr('grid.clickForDetails')}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {build.keyMods.slice(0, 5).map((mod, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => openItemInspector({ kind: 'mod-name', modName: mod })}
                              title={tr('grid.clickForDetails')}
                              className={`group/mod inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono border cursor-pointer transition-colors ${
                                isLightTheme
                                  ? 'bg-slate-100 hover:bg-amber-50 text-slate-800 hover:text-amber-950 border-slate-300 hover:border-[#b48324]'
                                  : 'bg-white/5 hover:bg-cyan-500/15 text-slate-300 hover:text-[#00e5ff] border-white/10 hover:border-cyan-400/50'
                              }`}
                            >
                              <span>{mod}</span>
                              <Info className="w-2.5 h-2.5 opacity-55 group-hover/mod:opacity-100 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Description excerpt */}
                      <p
                        className={`text-xs line-clamp-2 leading-relaxed ${
                          isLightTheme ? 'text-slate-700' : 'text-slate-400'
                        }`}
                      >
                        {build.description}
                      </p>
                    </div>

                    {/* Card Action Footer: Export PDF per build + Open Sheet */}
                    <div
                      className={`p-3.5 border-t transition-colors flex flex-wrap items-center justify-between gap-2 ${
                        isLightTheme ? 'bg-slate-50 border-slate-200' : 'bg-[#04070d] border-white/10'
                      }`}
                    >
                      <div className={`text-[10px] font-mono truncate max-w-[140px] ${mutedText}`}>
                        {build.videoUrl ? (
                          <a
                            href={build.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={tr('video.sourceLinkAria')}
                            className={`inline-flex items-center gap-1.5 font-semibold hover:underline ${goldBright}`}
                          >
                            <YouTubeLogoIcon className="w-4 h-3" />
                            <span className="truncate">{build.videoAuthor || tr('home.verifiedLabel')}</span>
                            <Play className="w-2.5 h-2.5 shrink-0 text-red-500 fill-red-500" />
                          </a>
                        ) : build.isOfficialVideoBuild ? (
                          <span className={`font-semibold flex items-center ${goldBright}`}>
                            <Play className="w-2.5 h-2.5 mr-1 shrink-0" />{' '}
                            <span className="truncate">{build.videoAuthor || tr('home.verifiedLabel')}</span>
                          </span>
                        ) : (
                          tr('home.communityBuild')
                        )}
                      </div>

                      <div className="flex items-center space-x-1.5">
                        {/* Per-Build PDF Export Button */}
                        <button
                          onClick={() => handleExportBuildPdf(build)}
                          className={`px-2.5 py-1.5 rounded-lg font-chakra font-bold text-[11px] uppercase tracking-wider transition-all flex items-center space-x-1 cursor-pointer border ${
                            isLightTheme
                              ? 'bg-white hover:bg-amber-50 text-slate-800 border-slate-300 hover:border-[#b48324]'
                              : 'bg-white/5 hover:bg-white/15 text-slate-200 border-white/15'
                          }`}
                          title={t(
                            `Esporta ${build.name} in PDF (mantiene tema corrente)`,
                            `Export ${build.name} as PDF (keeps active theme)`
                          )}
                          aria-label={t(`Esporta ${build.name} in PDF`, `Export ${build.name} to PDF`)}
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>PDF</span>
                        </button>

                        <button
                          onClick={() => handleOpenBuild(build)}
                          className={`px-3 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
                            isTitania
                              ? 'bg-gradient-to-r from-[#c5a059] to-[#8d6928] text-black shadow-md'
                              : isLightTheme
                              ? 'bg-sky-800 hover:bg-sky-900 text-white shadow-sm'
                              : 'bg-white/10 hover:bg-[#00e5ff]/20 text-[#00e5ff] border border-[#00e5ff]/40'
                          }`}
                        >
                          <span>{isTitania ? tr('home.openGuideBtn') : tr('home.sheetBtn')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Preview Modal for non-Titania builds */}
        {previewBuild && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setPreviewBuildId(null)}
          >
            <div
              className={`w-full max-w-xl rounded-2xl border-2 border-[#c5a059] p-6 shadow-2xl relative space-y-5 max-h-[90vh] overflow-y-auto ${
                isLightTheme ? 'bg-white text-slate-900' : 'bg-[#070b12] text-white'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`flex items-start justify-between border-b pb-4 ${
                  isLightTheme ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1a2333] to-[#090d16] border border-[#c5a059] flex items-center justify-center p-1">
                    <img
                      src={previewBuild.imageUrl}
                      alt={previewBuild.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-chakra text-xl font-bold uppercase">{previewBuild.name}</h3>
                    <p className={`text-xs font-semibold ${goldAccent}`}>{previewBuild.subTitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => setPreviewBuildId(null)}
                  aria-label={tr('home.closePreviewAria')}
                  className={`p-1 rounded cursor-pointer ${
                    isLightTheme ? 'text-slate-600 hover:text-slate-900' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Summary */}
              <div className="space-y-3 text-xs">
                <div className="p-2.5 rounded-lg bg-gradient-to-r from-purple-950 via-fuchsia-950/90 to-purple-900 border border-fuchsia-400 text-fuchsia-100">
                  <span className="text-[10px] font-chakra font-black uppercase text-[#f5d0fe] block">
                    {tr('home.previewHelminth')}
                  </span>
                  <span className="text-sm font-mono font-bold text-white">{previewBuild.helminthSkill}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div
                    className={`p-2.5 rounded border ${
                      isLightTheme ? 'bg-slate-100 border-slate-300' : 'bg-black/40 border-white/10'
                    }`}
                  >
                    <span className={`text-[10px] block ${mutedText}`}>{tr('home.previewFarmYield')}</span>
                    <span className={`font-mono font-bold ${emeraldStrong}`}>{previewBuild.platYieldPerHour}</span>
                  </div>
                  <div
                    className={`p-2.5 rounded border ${
                      isLightTheme ? 'bg-slate-100 border-slate-300' : 'bg-black/40 border-white/10'
                    }`}
                  >
                    <span className={`text-[10px] block ${mutedText}`}>
                      {tr('home.previewBudget')}
                    </span>
                    <span className={`font-mono font-bold flex items-center gap-1.5 mt-0.5 ${goldBright}`}>
                      <img
                        src={CDN_ITEM_ICONS.forma}
                        alt="Forma"
                        className="w-4 h-4 object-contain shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <span>{previewBuild.formaCount} Forma</span>
                      <span className="opacity-50">•</span>
                      <img
                        src={CDN_ITEM_ICONS.orokinReactor}
                        alt="Orokin Reactor"
                        className="w-4 h-4 object-contain shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <span>{previewBuild.capacityUsed}/{previewBuild.capacityMax}</span>
                    </span>
                  </div>
                </div>

                {previewBuild.videoUrl && (
                  <VideoReferenceCard
                    variant="banner"
                    videoUrl={previewBuild.videoUrl}
                    title={previewBuild.subTitle}
                    author={previewBuild.videoAuthor}
                    isLightTheme={isLightTheme}
                  />
                )}

                <div
                  className={`p-3 rounded-lg border space-y-2 ${
                    isLightTheme ? 'bg-slate-50 border-slate-300 text-slate-800' : 'bg-black/50 border-white/10 text-slate-300'
                  }`}
                >
                  <div>
                    <span className={`font-bold block mb-0.5 ${goldAccent}`}>{tr('home.previewWhyWorks')}</span>
                    <p className="leading-relaxed font-sans">{previewBuild.whyItWorks}</p>
                  </div>
                  <div>
                    <span className={`font-bold block mb-0.5 ${cyanAccent}`}>{tr('home.previewHowWorks')}</span>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {previewBuild.howItWorks.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                  <p className={`pt-1 font-mono text-[11px] ${mutedText}`}>
                    <strong>{tr('home.previewExtraNotes')}</strong> {previewBuild.extraNotes}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`font-bold ${mutedText}`}>{tr('home.previewEssentialMods')}</span>
                    <span className={`text-[10px] font-mono ${mutedText}`}>{tr('grid.clickForDetails')}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {previewBuild.keyMods.map((m, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => openItemInspector({ kind: 'mod-name', modName: m })}
                        title={tr('grid.clickForDetails')}
                        className={`group/mod inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[11px] border cursor-pointer transition-colors ${
                          isLightTheme
                            ? 'bg-slate-100 hover:bg-amber-50 text-slate-900 hover:text-amber-950 border-slate-300 hover:border-[#b48324]'
                            : 'bg-white/10 hover:bg-cyan-500/20 text-slate-200 hover:text-[#00e5ff] border-white/15 hover:border-cyan-400/50'
                        }`}
                      >
                        <span>{m}</span>
                        <Info className="w-3 h-3 opacity-60 group-hover/mod:opacity-100 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 ${
                  isLightTheme ? 'border-slate-200' : 'border-white/10'
                }`}
              >
                <button
                  onClick={() => handleExportBuildPdf(previewBuild)}
                  className={`px-3.5 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 cursor-pointer shadow ${
                    isLightTheme
                      ? 'bg-gradient-to-r from-[#b48324] to-[#8d6928] text-white'
                      : 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black'
                  }`}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{tr('app.exportBuildPdf')}</span>
                </button>

                <button
                  onClick={() => {
                    setPreviewBuildId(null);
                    onNavigate('import-prototype');
                  }}
                  className={`px-3.5 py-1.5 rounded-lg font-chakra font-bold text-xs uppercase cursor-pointer border ${
                    isLightTheme
                      ? 'bg-sky-800 hover:bg-sky-900 border-sky-950 text-white'
                      : 'bg-[#00e5ff]/20 hover:bg-[#00e5ff]/30 border-[#00e5ff]/60 text-[#00e5ff]'
                  }`}
                >
                  {tr('home.previewOpenAiSim')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
