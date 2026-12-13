import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Sparkles,
  GitBranch,
  History,
  Info,
  CheckCircle2,
  Layers,
  Shield,
  ArrowLeft,
  User,
  ExternalLink,
  Heart,
} from 'lucide-react';
import { AUTHOR_PORTFOLIO_URL } from '../data/about';

export const ProjectSectionPage: React.FC<{ onNavigateHome: () => void; isLightTheme?: boolean }> = ({
  onNavigateHome,
  isLightTheme = false,
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'progetto' | 'changelog' | 'scalabilita'>('progetto');

  const cyanText = isLightTheme ? 'text-sky-800' : 'text-[#00e5ff]';
  const cyanSubText = isLightTheme ? 'text-sky-900' : 'text-cyan-300';
  const goldText = isLightTheme ? 'text-amber-800' : 'text-[#ffd54f]';
  const emeraldText = isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]';
  const cardBg = isLightTheme ? 'bg-white border-slate-300 text-slate-800 shadow-lg' : 'bg-[#070b12] border-[#1e293b]';
  const subCardBg = isLightTheme ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-black/60 border-white/10';
  const bodyText = isLightTheme ? 'text-slate-700' : 'text-slate-300';

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Breadcrumb & Page Title */}
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3 ${
          isLightTheme ? 'border-slate-300' : 'border-white/10'
        }`}
      >
        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateHome}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border transition-all text-xs font-chakra font-bold cursor-pointer ${
              isLightTheme
                ? 'bg-white border-slate-300 text-slate-800 hover:border-sky-700 hover:text-sky-900 shadow-sm'
                : 'bg-black/60 border-white/15 text-slate-300 hover:text-white hover:border-[#00e5ff]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('Torna al Catalogo Build', 'Back to Build Catalog')}</span>
          </button>
          <span className={`hidden sm:inline ${isLightTheme ? 'text-slate-400' : 'text-slate-600'}`}>•</span>
          <div className={`flex items-center space-x-2 text-xs font-chakra ${goldText}`}>
            <Sparkles className={`w-4 h-4 ${cyanText}`} />
            <span className="font-bold uppercase tracking-wider">{t('Il Progetto, Autore & Visione', 'Project, Author & Vision')}</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div
          className={`flex flex-wrap items-center border rounded-xl p-1 gap-1 ${
            isLightTheme ? 'bg-slate-200/80 border-slate-300' : 'bg-[#0d131f] border-white/10'
          }`}
        >
          <button
            onClick={() => setActiveTab('progetto')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === 'progetto'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : isLightTheme
                ? 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t("L'Idea & Chi Sono", 'Concept & Author')}
          </button>
          <button
            onClick={() => setActiveTab('scalabilita')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === 'scalabilita'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : isLightTheme
                ? 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t('Scalabilità & Piattaforma 2.0', 'Scalability & Platform 2.0')}
          </button>
          <button
            onClick={() => setActiveTab('changelog')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-chakra font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === 'changelog'
                ? 'bg-gradient-to-r from-[#c5a059] to-[#99732e] text-black shadow-md'
                : isLightTheme
                ? 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {t('Changelog Sviluppo', 'Dev Changelog')}
          </button>
        </div>
      </div>

      {/* ============================================================= */}
      {/* TAB: SCALABILITÀ & PIATTAFORMA 2.0                            */}
      {/* ============================================================= */}
      {activeTab === 'scalabilita' && (
        <div className={`p-6 md:p-8 rounded-2xl border space-y-6 ${cardBg}`}>
          {/* Header */}
          <div
            className={`flex flex-col md:flex-row md:items-center justify-between pb-4 border-b gap-3 ${
              isLightTheme ? 'border-slate-200' : 'border-white/10'
            }`}
          >
            <div>
              <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${goldText}`}>
                <GitBranch className={`w-4 h-4 ${cyanText}`} />
                <span>{t('Roadmap di Evoluzione & Scalabilità della Piattaforma', 'Platform Evolution & Scalability Roadmap')}</span>
              </div>
              <h3
                className={`font-chakra text-xl md:text-2xl font-bold uppercase tracking-wider mt-1 ${
                  isLightTheme ? 'text-slate-900' : 'text-white'
                }`}
              >
                {t('Verso la Piattaforma 2.0: Hub Comunitario & AI Build Creator', 'Toward Platform 2.0: Community Hub & AI Build Creator')}
              </h3>
            </div>
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-chakra font-bold ${
                isLightTheme
                  ? 'bg-sky-100 border-sky-300 text-sky-900'
                  : 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300'
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${cyanText}`} />
              <span>{t('Visione Strategica & Obiettivo Finale', 'Strategic Vision & Endgame Goal')}</span>
            </div>
          </div>

          {/* MANIFESTO BANNER: VERSO COSA PUNTA TUTTO QUESTO */}
          <div
            className={`p-5 md:p-6 rounded-2xl border-2 space-y-4 ${
              isLightTheme
                ? 'bg-gradient-to-r from-amber-50 via-white to-emerald-50/60 border-[#b48324] shadow-md'
                : 'bg-gradient-to-r from-[#111927] via-[#1a140d] to-[#0d1c15] border-[#e6c175]/60 shadow-[0_0_30px_rgba(230,193,117,0.15)]'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#c5a059]/30 pb-3">
              <div className="flex items-center space-x-2.5">
                <div
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                    isLightTheme
                      ? 'bg-amber-100 border-amber-400 text-amber-800'
                      : 'bg-[#e6c175]/20 border-[#e6c175]/40 text-[#ffd54f]'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4
                  className={`font-chakra text-lg md:text-xl font-bold uppercase tracking-wider ${
                    isLightTheme ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {t('VERSO COSA PUNTA TUTTO QUESTO? IL TRAGUARDO FINALE', 'WHERE IS THIS ALL HEADED? THE ENDGAME VISION')}
                </h4>
              </div>
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full border font-bold ${
                  isLightTheme
                    ? 'text-emerald-900 bg-emerald-100 border-emerald-400'
                    : 'text-[#00ff88] bg-black/60 border-[#00ff88]/30'
                }`}
              >
                {t('OBIETTIVO: NUOVO STANDARD MONDIALE PER WARFRAME', 'GOAL: THE NEW GLOBAL STANDARD FOR WARFRAME')}
              </span>
            </div>

            <p className={`text-sm leading-relaxed font-sans ${isLightTheme ? 'text-slate-800' : 'text-slate-200'}`}>
              {t(
                'Tutto il lavoro di ingegnerizzazione, la fedeltà visiva 1:1 e l\'integrazione del motore AI puntano a un unico, chiaro traguardo: superare ed eliminare le piattaforme attuali (come Overframe, screenshot sgranati o fogli di calcolo disordinati), creando il primo Portale SaaS Comunitario di nuova generazione per il theorycrafting, le guide e l\'economia di Warframe.',
                'All our engineering, 1:1 in-game visual fidelity, and AI schema pipelines converge on one objective: replacing outdated builders, blurry screenshots, and messy spreadsheets with a next-generation Community Portal for Warframe theorycrafting, guides, and live Platinum economics.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-sky-300 shadow-sm' : 'bg-black/60 border-cyan-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${cyanText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-sky-700' : 'bg-[#00e5ff]'}`} />
                  <span>{t('1. Il Nuovo Overframe', '1. Beyond Overframe')}</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  {t(
                    'Sostituire le vecchie UI piatte con le vere Mod Card 3D animate di Warframe, calcolo esatto di drain, polarità e asset ufficiali da CDN.',
                    'Replace flat legacy tables with authentic chamfered Warframe Mod Cards, accurate drain/polarity math, and official CDN art.'
                  )}
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-amber-300 shadow-sm' : 'bg-black/60 border-amber-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${goldText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-amber-700' : 'bg-[#ffd54f]'}`} />
                  <span>{t('2. Democratizzazione AI', '2. AI Build Creation')}</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  {t(
                    'Permettere a qualsiasi giocatore o creator di generare una guida completa di livello editoriale in 30 secondi semplicemente parlando all\'AI.',
                    'Let any Tenno or creator generate an editorial-grade visual guide & A4 print carousel in 30 seconds from natural prompts or links.'
                  )}
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-emerald-300 shadow-sm' : 'bg-black/60 border-emerald-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${emeraldText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-emerald-700' : 'bg-[#00ff88]'}`} />
                  <span>3. Stop Endgame Inflation</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  {t(
                    'Risolvere il problema delle guide ingannevoli: indicizzare le build per costo reale di Platini e Forma (es. 1 Forma vs 5 Forma) con metriche oggettive di ROI.',
                    'Solve misleading endgame inflation: index builds by true Forma & Platinum investment (e.g., 1 Forma vs 5 Forma) with clear ROI.'
                  )}
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-purple-300 shadow-sm' : 'bg-black/60 border-purple-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${isLightTheme ? 'text-purple-800' : 'text-purple-300'}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-purple-700' : 'bg-purple-400'}`} />
                  <span>{t('4. Ecosistema Monetizzabile', '4. Creator Ecosystem')}</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  {t(
                    'Un prodotto scalabile con profili creator verificati, badge clan, pagine sponsorizzabili e partnership con content creator e community di gioco.',
                    'A scalable hub featuring verified creator profiles, clan badges, deep-linked build pages, and community partnerships.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. Come Funzionerebbe */}
            <div
              className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
                isLightTheme
                  ? 'bg-sky-50/50 border-sky-300'
                  : 'bg-gradient-to-br from-[#0a101d] to-[#04070c] border-cyan-500/30'
              }`}
            >
              <div className="space-y-3">
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                    isLightTheme
                      ? 'bg-sky-100 border-sky-300 text-sky-800'
                      : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'
                  }`}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className={`font-chakra text-base font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  {t('1. Come Funzionerebbe (Flusso Utente + AI)', '1. How It Works (User + AI Pipeline)')}
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={cyanSubText}>{t('Descrizione Naturale o Screenshot:', 'Natural Prompt or Screenshot:')}</strong>{' '}
                    {t(
                      'Il giocatore accede e descrive la propria build in linguaggio naturale (es. "Khora Steel Path farm con Pilfering Strangledome a 0 Forma") o carica lo screenshot del suo Arsenal / link YouTube.',
                      'Players describe their loadout in plain language (e.g., "0-Forma Khora Steel Path loot farm") or drop in an Arsenal screenshot or YouTube link.'
                    )}
                  </p>
                  <p>
                    <strong className={cyanSubText}>{t('Elaborazione AI con Rigido Schema:', 'Strict-Schema AI Parsing:')}</strong>{' '}
                    {t(
                      "L'AI analizza la sinergia, mappa le mod nei rispettivi alloggiamenti (Aura, Exilus, 8 slot) calcolando capacità residua, polarità e drop source.",
                      'Structured AI maps every Aura, Exilus, and 8 main mod slots while validating drain, polarity matches, and acquisition sources.'
                    )}
                  </p>
                  <p>
                    <strong className={cyanSubText}>{t('Generazione Pagina Ufficiale:', 'Instant Official Page:')}</strong>{' '}
                    {t(
                      "Viene creata all'istante la pagina web completa, con le Mod Card tridimensionali autentiche, note tattiche e prezzi di mercato in tempo reale.",
                      'Generates the full Warframe Arsenal card showcase, tactical notes, and live market pricing automatically.'
                    )}
                  </p>
                  <p>
                    <strong className={cyanSubText}>{t('Editor e Pubblicazione:', 'Edit & Export:')}</strong>{' '}
                    {t(
                      "L'autore può rifinire visivamente gli slot con catalogo mod a ricerca rapida e pubblicare la pagina con un link unico e PDF stampabile.",
                      'Creators can fine-tune slots visually and share a direct deep-link plus an A4 Carousel PDF export.'
                    )}
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-sky-200 text-sky-800' : 'border-white/5 text-[#00e5ff]'}`}>
                {t("Zero codice richiesto all'utente: l'AI adatta tutto al nostro Design System.", 'Zero code needed: structured parsing adapts everything to our Design System.')}
              </div>
            </div>

            {/* 2. Cosa Servirebbe */}
            <div
              className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
                isLightTheme
                  ? 'bg-amber-50/50 border-amber-300'
                  : 'bg-gradient-to-br from-[#17120a] to-[#080603] border-amber-500/30'
              }`}
            >
              <div className="space-y-3">
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                    isLightTheme
                      ? 'bg-amber-100 border-amber-300 text-amber-800'
                      : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'
                  }`}
                >
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className={`font-chakra text-base font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  {t('2. Cosa Servirebbe (Stack Tecnico & Database)', '2. Tech Stack & Infrastructure')}
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={goldText}>{t('Database Dedicato:', 'Dedicated Database:')}</strong>{' '}
                    {t(
                      'Un database relazionale (PostgreSQL / Cloud SQL) o NoSQL (Firebase Firestore) per memorizzare account utente, schede build, voti, commenti e cronologia revisioni.',
                      'PostgreSQL / Cloud SQL or Firestore to store published builds, revision history, votes, and creator profiles.'
                    )}
                  </p>
                  <p>
                    <strong className={goldText}>{t('Autenticazione & Profili:', 'Auth & Creator Profiles:')}</strong>{' '}
                    {t(
                      "Login sicuro con Discord, Google o account Warframe per attribuire paternità, crediti dell'autore e badge di affidabilità.",
                      'Secure Discord or Google sign-in for build ownership, creator attribution, and verified trust badges.'
                    )}
                  </p>
                  <p>
                    <strong className={goldText}>{t('Microservizio AI Server-Side:', 'Server-Side AI Endpoint:')}</strong>{' '}
                    {t(
                      "Endpoint protetto che usa Gemini con output JSON strutturato vincolato, così che l'AI popoli solo i dati grezzi senza alterare la grafica.",
                      'Protected JSON-schema backend service so AI populates validated build data cleanly inside the card layout.'
                    )}
                  </p>
                  <p>
                    <strong className={goldText}>{t('Live Sync con Warframe.market:', 'Warframe.market Sync:')}</strong>{' '}
                    {t(
                      'Worker asincrono che mantiene aggiornati automaticamente i prezzi mediani in Platini ogni 24 ore.',
                      'Automated background worker refreshing 30-day rolling Platinum median values every 24 hours.'
                    )}
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-amber-200 text-amber-800' : 'border-white/5 text-amber-400'}`}>
                {t('Tempi stimati MVP completo: 4-6 settimane (1 sviluppatore full-stack).', 'Estimated full MVP timeline: 4-6 weeks (1 full-stack engineer).')}
              </div>
            </div>

            {/* 3. A Chi è Rivolto */}
            <div
              className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
                isLightTheme
                  ? 'bg-emerald-50/50 border-emerald-300'
                  : 'bg-gradient-to-br from-[#0c1811] to-[#040906] border-emerald-500/30'
              }`}
            >
              <div className="space-y-3">
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                    isLightTheme
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                      : 'bg-emerald-500/20 border-emerald-400/40 text-[#00ff88]'
                  }`}
                >
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className={`font-chakra text-base font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  {t('3. A Chi è Rivolto (Target & Valore)', '3. Target Audience & Value')}
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={emeraldText}>{t('Content Creator & Streamer:', 'Content Creators & Streamers:')}</strong>{' '}
                    {t(
                      'Possono sostituire documenti spogli o fogli Excel con una landing page spettacolare con animazioni 3D da mostrare in diretta o linkare sotto i video.',
                      'Replace bare spreadsheets with crisp visual build pages to showcase live on stream or link in video descriptions.'
                    )}
                  </p>
                  <p>
                    <strong className={emeraldText}>{t('Clan & Community:', 'Clans & Communities:')}</strong>{' '}
                    {t(
                      'Possono creare la propria enciclopedia interna di strategie verificate (Tricap Eidolon, Level Cap, Steel Path) accessibile a tutti i membri.',
                      'Maintain a shared clan library of verified strategies (Eidolon, Level Cap, Steel Path, Spy) accessible to every member.'
                    )}
                  </p>
                  <p>
                    <strong className={emeraldText}>{t('Giocatori Free-to-Play & Nuovi Utenti:', 'Free-to-Play & New Tenno:')}</strong>{' '}
                    {t(
                      'Troveranno alternative economiche a basso investimento senza cadere nelle trappole delle build costose ed inefficienti.',
                      'Find zero-burnout budget setups right next to endgame builds without wasting Forma or Platinum.'
                    )}
                  </p>
                  <p>
                    <strong className={emeraldText}>{t('Sponsor & Investitori:', 'Sponsors & Partners:')}</strong>{' '}
                    {t(
                      'Una piattaforma di riferimento per il theorycrafting estetico e tecnico di Warframe, ad altissimo valore di permanenza utente.',
                      'A flagship Warframe theorycrafting portal built for speed, visual clarity, and high retention.'
                    )}
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-emerald-200 text-emerald-800' : 'border-white/5 text-[#00ff88]'}`}>
                {t('Alternativa moderna, rigorosa e visivamente fedele a Overframe.', 'A modern, rigorous, visually faithful alternative to legacy builders.')}
              </div>
            </div>
          </div>

          {/* Timeline Table */}
          <div className={`p-4 rounded-xl border space-y-3 ${subCardBg}`}>
            <h4 className={`font-chakra text-sm font-bold uppercase tracking-wider flex items-center space-x-2 ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              <History className={`w-4 h-4 ${goldText}`} />
              <span>{t('Cronoprogramma di Realizzazione & Risorse Necessarie', 'Execution Roadmap & Engineering Timeline')}</span>
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className={`border-b font-chakra uppercase text-[11px] ${isLightTheme ? 'border-slate-300 text-slate-700' : 'border-white/10 text-slate-400'}`}>
                    <th className="pb-2 font-bold">{t('Fase', 'Phase')}</th>
                    <th className="pb-2 font-bold">{t('Modulo Tecnico', 'Technical Module')}</th>
                    <th className="pb-2 font-bold">{t('Descrizione Operativa', 'Operational Scope')}</th>
                    <th className="pb-2 font-bold text-right">{t('Durata Stimata', 'Est. Duration')}</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isLightTheme ? 'divide-slate-200 text-slate-700' : 'divide-white/5 text-slate-300'}`}>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>{t('Fase 1', 'Phase 1')}</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>{t('Database & Auth Utente', 'Database & User Auth')}</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>
                      {t('Setup PostgreSQL/Firestore, autenticazione Discord/Google, ruoli creatore/utente, schema per build e mod.', 'PostgreSQL/Firestore setup, Discord/Google OAuth, creator roles, and build/mod data schema.')}
                    </td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>{t('1 - 2 Settimane', '1 - 2 Weeks')}</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>{t('Fase 2', 'Phase 2')}</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>AI Build Engine</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>
                      {t('Microservizio di elaborazione testuale e da screenshot con JSON Schema rigido per generare nodi Arsenal.', 'Text & screenshot parsing pipeline with strict JSON schema generating validated Arsenal build cards.')}
                    </td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>{t('1 Settimana', '1 Week')}</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>{t('Fase 3', 'Phase 3')}</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>Visual Arsenal Builder</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>
                      {t('Editor interattivo drag-and-drop con ricerca mod da CDN ufficiale, controllo polarità, drain e calcolo capacità.', 'Interactive slot editor with live CDN mod lookup, polarity matching, drain calculation, and capacity validation.')}
                    </td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>{t('1.5 - 2 Settimane', '1.5 - 2 Weeks')}</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>{t('Fase 4', 'Phase 4')}</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>Community Hub &amp; Market API</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>
                      {t('Feed pubblico di build con filtri (Warframe, attività, popolarità), votazioni, URL univoci e sync Warframe.market.', 'Filterable community feed, upvotes, shareable deep-links, A4 PDF carousels, and Warframe.market sync.')}
                    </td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>{t('1 Settimana', '1 Week')}</td>
                  </tr>
                  <tr className={`font-semibold ${isLightTheme ? 'bg-emerald-50 text-slate-900' : 'bg-white/5 text-white'}`}>
                    <td className={`py-2.5 font-chakra ${emeraldText}`} colSpan={3}>{t('TOTALE STIMATO MVP DI PRODUZIONE', 'ESTIMATED PRODUCTION MVP TOTAL')}</td>
                    <td className={`py-2.5 text-right font-mono text-sm ${emeraldText}`}>{t('4 - 6 Settimane', '4 - 6 Weeks')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB: L'IDEA, AUTORE & VISIONE                                 */}
      {/* ============================================================= */}
      {activeTab === 'progetto' && (
        <div className="space-y-6">
          {/* Welcome & Author Story Panel (matching established Orokin/Void style) */}
          <div className={`p-6 md:p-8 rounded-2xl border space-y-6 ${cardBg}`}>
            <div
              className={`flex flex-col md:flex-row md:items-center justify-between pb-4 border-b gap-3 ${
                isLightTheme ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              <div className="space-y-1.5">
                <div className={`flex items-center space-x-2 text-xs font-chakra font-bold uppercase tracking-wider ${goldText}`}>
                  <Heart className={`w-4 h-4 ${cyanText}`} />
                  <span>{t('Note dell’Autore • Dietro Warframe Arsenal', 'Author Note • Behind Warframe Arsenal')}</span>
                </div>
                <h2
                  className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider ${
                    isLightTheme ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  {t('Grazie di essere arrivato fin qui', 'Thank you for making it this far')}
                </h2>
                <p className={`text-sm font-sans leading-relaxed max-w-3xl ${bodyText}`}>
                  {t(
                    'Ciao! Spero che Warframe Arsenal ti sia piaciuto e ti sia stato utile. È un piccolo progetto fatto con cura, e mi fa piacere raccontartelo in poche righe.',
                    'Hi there! I hope you enjoyed Warframe Arsenal and found it genuinely useful. It is a small project crafted with care, and I am glad to share the story behind it in a few lines.'
                  )}
                </p>
              </div>

              <a
                href={AUTHOR_PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-chakra font-bold text-xs uppercase tracking-wider transition-all shrink-0 self-start md:self-center shadow-md ${
                  isLightTheme
                    ? 'bg-gradient-to-r from-[#b48324] to-[#8d6928] hover:from-[#c5a059] hover:to-[#99732e] text-white'
                    : 'bg-gradient-to-r from-[#c5a059] to-[#99732e] hover:from-[#e6c175] hover:to-[#b0883b] text-black shadow-[0_0_15px_rgba(197,160,89,0.3)]'
                }`}
              >
                <span>{t('Conoscimi meglio: Scopri di più', 'Get to know me: Discover more')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Perché esiste */}
              <div
                className={`p-5 rounded-xl border space-y-3 ${
                  isLightTheme
                    ? 'bg-sky-50/50 border-sky-300'
                    : 'bg-gradient-to-br from-[#0e1624] to-[#070b12] border-cyan-500/30'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                    isLightTheme
                      ? 'bg-sky-100 border-sky-300 text-sky-800'
                      : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'
                  }`}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                  {t('Perché esiste', 'Why it exists')}
                </h3>
                <p className={`text-xs md:text-sm leading-relaxed font-sans ${bodyText}`}>
                  {t(
                    'Warframe Arsenal nasce per sostituire fogli disordinati e build inutilmente costose con una scheda tecnica chiara, verificata e piacevole da consultare. Ogni schermata è stata curata nei dettagli — dalle grafiche fedeli delle Mod Card agli spazi ben bilanciati tra Void Scuro e Orokin Chiaro, fino alla precisione matematica dei drop e all’impaginazione compatta in PDF — con un desiderio preciso: offrire precisione tecnica senza rinunciare alla godibilità visiva.',
                    'Warframe Arsenal was built to replace cluttered spreadsheets and overpriced Endgame Inflation setups with clean, verified technical loadouts. Every detail — from authentic chamfered Mod Cards and balanced breathing room across Void Dark and Orokin Light themes to drop math and compact A4 PDF carousels — reflects a deliberate focus on graphic harmony, spacing, precision, and pure reading enjoyment.'
                  )}
                </p>
              </div>

              {/* Chi sono */}
              <div
                className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
                  isLightTheme
                    ? 'bg-amber-50/50 border-amber-300'
                    : 'bg-gradient-to-br from-[#1a140b] to-[#080603] border-amber-500/30'
                }`}
              >
                <div className="space-y-3">
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                      isLightTheme
                        ? 'bg-amber-100 border-amber-300 text-amber-800'
                        : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'
                    }`}
                  >
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                    {t('Chi sono', 'Who I am')}
                  </h3>
                  <p className={`text-xs md:text-sm leading-relaxed font-sans ${bodyText}`}>
                    {t(
                      'Sono un italiano creativo, con tante idee. Oggi, grazie agli strumenti moderni, riesco a esprimerle e a condividerle: Warframe Arsenal è una di queste. Dietro ci sono curiosità, passione e un po’ di metodo.',
                      'I am an Italian creative with plenty of ideas. Today, thanks to modern tools, I can bring them to life and share them: Warframe Arsenal is one of them. Behind it sit curiosity, passion, and a bit of method.'
                    )}
                  </p>
                </div>

                <div
                  className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
                    isLightTheme ? 'border-amber-200' : 'border-white/10'
                  }`}
                >
                  <span className={`font-chakra font-bold uppercase tracking-wider ${goldText}`}>
                    {t('Conoscimi meglio:', 'Get to know me better:')}
                  </span>
                  <a
                    href={AUTHOR_PORTFOLIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-1.5 font-chakra font-bold uppercase tracking-wider hover:underline ${cyanText}`}
                  >
                    <span>{t('Scopri di più', 'Discover more')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Existing 3 Core Philosophy Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-sky-300' : 'bg-gradient-to-br from-[#0e1624] to-[#070b12] border-cyan-500/30'}`}>
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-sky-100 border-sky-300 text-sky-800' : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'}`}>
                <Info className="w-5 h-5" />
              </div>
              <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                {t('1. Perché Nasce Questo Sito', '1. Why This Platform Exists')}
              </h3>
              <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
                {t(
                  'La maggior parte delle guide di Warframe online pecca di "Endgame Inflation": consigliano costose build da 5-6 Forma, mod Primed maxate al Rango 10 da centinaia di platini e set assurdi per fare ciò che in realtà richiede un investimento minimo. Questo sito nasce per ristabilire la verità operativa: mostrare come con 1 solo Forma e le mod corrette si ottengano performance da record.',
                  'Most online Warframe guides suffer from "Endgame Inflation"—pushing 5-6 Forma and 400p Primed setups where minimal investment excels. This hub highlights high-ROI efficiency: showing how 1 Forma and smart synergies hit record clear times.'
                )}
              </p>
            </div>

            <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-amber-300' : 'bg-gradient-to-br from-[#1a140b] to-[#080603] border-amber-500/30'}`}>
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'}`}>
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                {t('2. Protocollo Dati Verificati', '2. Verified Data Protocol')}
              </h3>
              <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
                {t(
                  'Zero supposizioni o statistiche inventate. Ogni drop rate rispetta le tabelle ufficiali Digital Extremes, ogni valore in Platini riflette la mediana mobile a 30 giorni calcolata su Warframe.market (Novembre 2026), e ogni equipaggiamento (Titania, Twin Basolk, MOA Oloro, Parazon) riflette fotogramma per fotogramma la guida speedrun di IllusionBoi.',
                  'Zero guesswork. Every drop probability follows official Digital Extremes drop tables, Platinum estimates use 30-day Warframe.market rolling medians (November 2026), and loadouts mirror verified speedrun benchmarks frame-for-frame.'
                )}
              </p>
            </div>

            <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-emerald-300' : 'bg-gradient-to-br from-[#131f17] to-[#060d09] border-emerald-500/30'}`}>
              <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : 'bg-emerald-500/20 border-emerald-400/40 text-[#00ff88]'}`}>
                <Layers className="w-5 h-5" />
              </div>
              <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
                {t('3. Design Ufficiale Tenno Arsenal', '3. Authentic Tenno Arsenal Design')}
              </h3>
              <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
                {t(
                  'Non ci limitiamo a fornire tabelle di testo: abbiamo ricostruito le Mod Card autentiche di Warframe, con artwork ad alta risoluzione a schermo pieno, angoli tagliati a 45° anti-sbordamento, cornici metalliche SVG, targhette di compatibilità e binari luminescenti con i pips di rango, ottimizzati sia per visualizzazione da desktop e smartphone sia per la stampa pulita in PDF.',
                  'Beyond plain text tables: we engineered authentic chamfered 45° Warframe Mod Cards with full-bleed CDN art, rank pips, polarity badges, and clean A4 Carousel PDF rendering across both Orokin Light and Void Dark themes.'
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB: CHANGELOG SVILUPPO                                       */}
      {/* ============================================================= */}
      {activeTab === 'changelog' && (
        <div className={`p-6 md:p-8 rounded-2xl border space-y-5 ${cardBg}`}>
          <div className={`flex items-center space-x-2 font-chakra font-bold text-lg uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
            <History className={`w-5 h-5 ${cyanText}`} />
            <span>{t('Registro delle Versioni & Iterazioni di Sviluppo', 'Release History & Development Changelog')}</span>
          </div>

          <div className={`space-y-4 border-l-2 pl-4 ml-2 text-xs ${isLightTheme ? 'border-slate-300' : 'border-white/10'}`}>
            {/* v1.9.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-emerald-700' : 'bg-[#00ff88] shadow-[0_0_8px_#00ff88]'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${emeraldText}`}>v1.9.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  • {t('Versione Corrente — Prontezza GitHub Pages, About, Privacy & Suite Documentale', 'Current Release — GitHub Pages Readiness, Author About, Privacy & Docs Suite')}
                </span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                {t(
                  'Integrazione completa delle sezioni Autore ("Conoscimi meglio") e Informativa Privacy GDPR per hosting su GitHub Pages, popolamento README pubblico e suite completa di 9 documenti tecnici e di governance in private-docs/.',
                  'Added complete Author About ("Discover more") and GDPR-ready Privacy Policy for GitHub Pages hosting, populated public README documentation, and delivered all 9 styled governance documents inside private-docs/.'
                )}
              </p>
            </div>

            {/* v1.8.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-sky-700' : 'bg-[#00e5ff]'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.8.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  • {t('Item Inspector Interattivo & Schede Video YouTube', 'Interactive Item Inspector & YouTube Video Cards')}
                </span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                {t(
                  'Ogni Mod, Arcane, oggetto Gear o Drop è ora cliccabile con scheda dettagliata "Cosa Fa & Dove Trovarlo"; introdotte le card video con logo YouTube e anteprima 16:9 nelle guide e nell’Importer AI.',
                  'Every Mod, Arcane, Gear tool, and Drop row opens a detailed "What It Does & Where To Get It" inspector modal; added prominent YouTube reference cards across guides and the AI Importer.'
                )}
              </p>
            </div>

            {/* v1.7.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-sky-600' : 'bg-cyan-400'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.7.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  • {t('Pieno Supporto Bilingue IT/EN', 'Full Bilingual IT/EN Support')}
                </span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                {t(
                  'Supporto bilingue nativo Italiano / Inglese con rilevamento automatico lingua browser, switch istantaneo IT/EN nell\'header, deep-link URL (?lang=en) e caroselli PDF A4 interamente localizzati.',
                  'Native Italian / English bilingual support with automatic browser language detection, instant IT/EN header toggle, persistent ?lang= deep-links, and fully localized A4 Carousel PDF exports.'
                )}
              </p>
            </div>

            {/* v1.6.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-amber-700' : 'bg-[#ffd54f]'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.6.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  • {t('Carosello PDF A4 & Catalogo Build', 'A4 Carousel PDF & Build Catalog')}
                </span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                {t(
                  'Nuovo Catalogo Build con ricerca e filtri, selettore Tema Chiaro/Scuro ad alto contrasto ed Esportazione PDF A4 a carosello informativo (2 pagine per build standard, 4 pagine per Titania Spy, zero pagine spezzate).',
                  'Searchable Build Catalog, high-contrast Light/Dark theme switch, and compact A4 Carousel PDF export (2 pages for catalog/AI builds, 4 pages for Titania Spy, zero page overflow).'
                )}
              </p>
            </div>

            {/* v1.5.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-slate-500' : 'bg-slate-400'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.5.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>
                  • {t('Architettura Modulare & AI Prototype', 'Modular Architecture & AI Prototype')}
                </span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                {t(
                  'Riorganizzazione architetturale: sezioni dedicate per il Progetto, la Privacy Policy e il nuovo Prototipo AI Build Importer con simulazione di parsing da link YouTube e Overframe nel layout Warframe Arsenal 1:1.',
                  'Modular page routing for Project Vision, Privacy Policy, and the AI Build Importer Prototype parsing YouTube and Overframe links into 1:1 Warframe Arsenal layouts.'
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
