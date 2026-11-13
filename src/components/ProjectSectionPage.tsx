import React, { useState } from 'react';
import {
  Sparkles,
  GitBranch,
  History,
  Info,
  CheckCircle2,
  Layers,
  Shield,
  ArrowLeft
} from 'lucide-react';

export const ProjectSectionPage: React.FC<{ onNavigateHome: () => void; isLightTheme?: boolean }> = ({
  onNavigateHome,
  isLightTheme = false,
}) => {
  const [activeTab, setActiveTab] = useState<'progetto' | 'changelog' | 'scalabilita'>('scalabilita');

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
            <span>Torna al Catalogo Build</span>
          </button>
          <span className={`hidden sm:inline ${isLightTheme ? 'text-slate-400' : 'text-slate-600'}`}>•</span>
          <div className={`flex items-center space-x-2 text-xs font-chakra ${goldText}`}>
            <Sparkles className={`w-4 h-4 ${cyanText}`} />
            <span className="font-bold uppercase tracking-wider">Sezione Riservata • Il Progetto &amp; Visione</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div
          className={`flex flex-wrap items-center border rounded-xl p-1 gap-1 ${
            isLightTheme ? 'bg-slate-200/80 border-slate-300' : 'bg-[#0d131f] border-white/10'
          }`}
        >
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
            Scalabilità &amp; Piattaforma 2.0
          </button>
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
            L&apos;Idea &amp; Visione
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
            Changelog Sviluppo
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
                <span>Roadmap di Evoluzione &amp; Scalabilità della Piattaforma</span>
              </div>
              <h3
                className={`font-chakra text-xl md:text-2xl font-bold uppercase tracking-wider mt-1 ${
                  isLightTheme ? 'text-slate-900' : 'text-white'
                }`}
              >
                Verso la Piattaforma 2.0: Hub Comunitario &amp; AI Build Creator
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
              <span>Visione Strategica &amp; Obiettivo Finale</span>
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
                  VERSO COSA PUNTA TUTTO QUESTO? IL TRAGUARDO FINALE
                </h4>
              </div>
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full border font-bold ${
                  isLightTheme
                    ? 'text-emerald-900 bg-emerald-100 border-emerald-400'
                    : 'text-[#00ff88] bg-black/60 border-[#00ff88]/30'
                }`}
              >
                OBIETTIVO: NUOVO STANDARD MONDIALE PER WARFRAME
              </span>
            </div>

            <p className={`text-sm leading-relaxed font-sans ${isLightTheme ? 'text-slate-800' : 'text-slate-200'}`}>
              Tutto il lavoro di ingegnerizzazione, la fedeltà visiva 1:1 e l&apos;integrazione del motore AI puntano a un unico, chiaro traguardo:
              <strong> superare ed eliminare le piattaforme attuali (come Overframe, screenshot sgranati o fogli di calcolo disordinati)</strong>,
              creando il <strong>primo Portale SaaS Comunitario di nuova generazione</strong> per il theorycrafting, le guide e l&apos;economia di Warframe.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-sky-300 shadow-sm' : 'bg-black/60 border-cyan-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${cyanText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-sky-700' : 'bg-[#00e5ff]'}`} />
                  <span>1. Il Nuovo Overframe</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  Sostituire le vecchie UI piatte con le <strong>vere Mod Card 3D animate di Warframe</strong>, calcolo esatto di drain, polarità e asset ufficiali da CDN.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-amber-300 shadow-sm' : 'bg-black/60 border-amber-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${goldText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-amber-700' : 'bg-[#ffd54f]'}`} />
                  <span>2. Democratizzazione AI</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  Permettere a <strong>qualsiasi giocatore o creator</strong> di generare una guida completa di livello editoriale in 30 secondi semplicemente parlando all&apos;AI.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-emerald-300 shadow-sm' : 'bg-black/60 border-emerald-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${emeraldText}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-emerald-700' : 'bg-[#00ff88]'}`} />
                  <span>3. Stop Endgame Inflation</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  Risolvere il problema delle guide ingannevoli: indicizzare le build per <strong>costo reale di Platini e Forma</strong> (es. 1 Forma vs 5 Forma) con metriche oggettive di ROI.
                </p>
              </div>

              <div className={`p-3.5 rounded-xl border space-y-1.5 ${isLightTheme ? 'bg-white border-purple-300 shadow-sm' : 'bg-black/60 border-purple-500/30'}`}>
                <div className={`text-xs font-chakra font-bold uppercase flex items-center space-x-1.5 ${isLightTheme ? 'text-purple-800' : 'text-purple-300'}`}>
                  <span className={`w-2 h-2 rounded-full ${isLightTheme ? 'bg-purple-700' : 'bg-purple-400'}`} />
                  <span>4. Ecosistema Monetizzabile</span>
                </div>
                <p className={`text-[11px] leading-normal ${bodyText}`}>
                  Un prodotto scalabile con profili creator verificati, badge clan, pagine sponsorizzabili e partnership con content creator e community di gioco.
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
                  1. Come Funzionerebbe (Flusso Utente + AI)
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={cyanSubText}>Descrizione Naturale o Screenshot:</strong> Il giocatore accede e descrive
                    la propria build in linguaggio naturale (es. <em>&quot;Khora Steel Path farm con Pilfering Strangledome a 0 Forma&quot;</em>)
                    o carica lo screenshot del suo Arsenal / link YouTube.
                  </p>
                  <p>
                    <strong className={cyanSubText}>Elaborazione AI con Rigido Schema:</strong> L&apos;AI analizza la sinergia,
                    mappa le mod nei rispettivi alloggiamenti (Aura, Exilus, 8 slot) calcolando capacità residua, polarità e drop source.
                  </p>
                  <p>
                    <strong className={cyanSubText}>Generazione Pagina Ufficiale:</strong> Viene creata all&apos;istante la pagina web
                    completa, con le Mod Card tridimensionali autentiche, note tattiche e prezzi di mercato in tempo reale.
                  </p>
                  <p>
                    <strong className={cyanSubText}>Editor e Pubblicazione:</strong> L&apos;autore può rifinire visivamente gli slot con
                    catalogo mod a ricerca rapida e pubblicare la pagina con un link unico e PDF stampabile.
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-sky-200 text-sky-800' : 'border-white/5 text-[#00e5ff]'}`}>
                Zero codice richiesto all&apos;utente: l&apos;AI adatta tutto al nostro Design System.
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
                  2. Cosa Servirebbe (Stack Tecnico &amp; Database)
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={goldText}>Database Dedicato:</strong> Un database relazionale (PostgreSQL / Cloud SQL)
                    o NoSQL (Firebase Firestore) per memorizzare account utente, schede build, voti, commenti e cronologia revisioni.
                  </p>
                  <p>
                    <strong className={goldText}>Autenticazione &amp; Profili:</strong> Login sicuro con Discord, Google o account
                    Warframe per attribuire paternità, crediti dell&apos;autore e badge di affidabilità.
                  </p>
                  <p>
                    <strong className={goldText}>Microservizio AI Server-Side:</strong> Endpoint protetto che usa Gemini con
                    output JSON strutturato vincolato, così che l&apos;AI popoli solo i dati grezzi senza alterare la grafica.
                  </p>
                  <p>
                    <strong className={goldText}>Live Sync con Warframe.market:</strong> Worker asincrono che mantiene aggiornati
                    automaticamente i prezzi mediani in Platini ogni 24 ore.
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-amber-200 text-amber-800' : 'border-white/5 text-amber-400'}`}>
                Tempi stimati MVP completo: 4-6 settimane (1 sviluppatore full-stack).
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
                  3. A Chi è Rivolto (Target &amp; Valore)
                </h4>
                <div className={`text-xs space-y-2 font-sans leading-relaxed ${bodyText}`}>
                  <p>
                    <strong className={emeraldText}>Content Creator &amp; Streamer:</strong> Possono sostituire documenti spogli o
                    fogli Excel con una landing page spettacolare con animazioni 3D da mostrare in diretta o linkare sotto i video.
                  </p>
                  <p>
                    <strong className={emeraldText}>Clan &amp; Community:</strong> Possono creare la propria enciclopedia interna di
                    strategie verificate (Tricap Eidolon, Level Cap, Steel Path) accessibile a tutti i membri.
                  </p>
                  <p>
                    <strong className={emeraldText}>Giocatori Free-to-Play &amp; Nuovi Utenti:</strong> Trovano alternative economiche
                    a basso investimento senza cadere nelle trappole delle build costose ed inefficienti.
                  </p>
                  <p>
                    <strong className={emeraldText}>Sponsor &amp; Investitori:</strong> Una piattaforma di riferimento per il theorycrafting
                    estetico e tecnico di Warframe, ad altissimo valore di permanenza utente.
                  </p>
                </div>
              </div>
              <div className={`pt-2 border-t text-[11px] font-mono font-semibold ${isLightTheme ? 'border-emerald-200 text-emerald-800' : 'border-white/5 text-[#00ff88]'}`}>
                Alternativa moderna, rigorosa e visivamente fedele a Overframe.
              </div>
            </div>
          </div>

          {/* Timeline Table */}
          <div className={`p-4 rounded-xl border space-y-3 ${subCardBg}`}>
            <h4 className={`font-chakra text-sm font-bold uppercase tracking-wider flex items-center space-x-2 ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              <History className={`w-4 h-4 ${goldText}`} />
              <span>Cronoprogramma di Realizzazione &amp; Risorse Necessarie</span>
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className={`border-b font-chakra uppercase text-[11px] ${isLightTheme ? 'border-slate-300 text-slate-700' : 'border-white/10 text-slate-400'}`}>
                    <th className="pb-2 font-bold">Fase</th>
                    <th className="pb-2 font-bold">Modulo Tecnico</th>
                    <th className="pb-2 font-bold">Descrizione Operativa</th>
                    <th className="pb-2 font-bold text-right">Durata Stimata</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isLightTheme ? 'divide-slate-200 text-slate-700' : 'divide-white/5 text-slate-300'}`}>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>Fase 1</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>Database &amp; Auth Utente</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>Setup PostgreSQL/Firestore, autenticazione Discord/Google, ruoli creatore/utente, schema per build e mod.</td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>1 - 2 Settimane</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>Fase 2</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>AI Build Engine (Gemini)</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>Microservizio di elaborazione testuale e da screenshot con JSON Schema rigido per generare nodi Arsenal.</td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>1 Settimana</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>Fase 3</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>Visual Arsenal Builder</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>Editor interattivo drag-and-drop con ricerca mod da CDN ufficiale, controllo polarità, drain e calcolo capacità.</td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>1.5 - 2 Settimane</td>
                  </tr>
                  <tr>
                    <td className={`py-2 font-mono font-bold ${cyanSubText}`}>Fase 4</td>
                    <td className={`py-2 font-semibold ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>Community Hub &amp; Market API</td>
                    <td className={isLightTheme ? 'py-2 text-slate-600' : 'py-2 text-slate-400'}>Feed pubblico di build con filtri (Warframe, attività, popolarità), votazioni, URL univoci e sync Warframe.market.</td>
                    <td className={`py-2 text-right font-mono font-bold ${goldText}`}>1 Settimana</td>
                  </tr>
                  <tr className={`font-semibold ${isLightTheme ? 'bg-emerald-50 text-slate-900' : 'bg-white/5 text-white'}`}>
                    <td className={`py-2.5 font-chakra ${emeraldText}`} colSpan={3}>TOTALE STIMATO MVP DI PRODUZIONE</td>
                    <td className={`py-2.5 text-right font-mono text-sm ${emeraldText}`}>4 - 6 Settimane</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================= */}
      {/* TAB: L'IDEA & VISIONE                                         */}
      {/* ============================================================= */}
      {activeTab === 'progetto' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-sky-300' : 'bg-gradient-to-br from-[#0e1624] to-[#070b12] border-cyan-500/30'}`}>
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-sky-100 border-sky-300 text-sky-800' : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'}`}>
              <Info className="w-5 h-5" />
            </div>
            <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              1. Perché Nasce Questo Sito
            </h3>
            <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
              La maggior parte delle guide di Warframe online pecca di <strong>&quot;Endgame Inflation&quot;</strong>: consigliano
              costose build da 5-6 Forma, mod Primed maxate al Rango 10 da centinaia di platini e set assurdi per fare ciò
              che in realtà richiede un investimento minimo. Questo sito nasce per ristabilire la verità operativa: mostrare
              come con <strong>1 solo Forma</strong> e le mod corrette si ottengano performance da record.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-amber-300' : 'bg-gradient-to-br from-[#1a140b] to-[#080603] border-amber-500/30'}`}>
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              2. Protocollo Dati Verificati
            </h3>
            <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
              Zero supposizioni o statistiche inventate. Ogni drop rate rispetta le tabelle ufficiali Digital Extremes,
              ogni valore in Platini riflette la <strong>mediana mobile a 30 giorni calcolata su Warframe.market (Novembre 2026)</strong>,
              e ogni equipaggiamento (Titania, Twin Basolk, MOA Oloro, Parazon) riflette fotogramma per fotogramma la guida
              speedrun di IllusionBoi.
            </p>
          </div>

          <div className={`p-6 rounded-2xl border shadow-xl space-y-3 ${isLightTheme ? 'bg-white border-emerald-300' : 'bg-gradient-to-br from-[#131f17] to-[#060d09] border-emerald-500/30'}`}>
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${isLightTheme ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : 'bg-emerald-500/20 border-emerald-400/40 text-[#00ff88]'}`}>
              <Layers className="w-5 h-5" />
            </div>
            <h3 className={`font-chakra text-lg font-bold uppercase tracking-wider ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>
              3. Design Ufficiale Tenno Arsenal
            </h3>
            <p className={`text-xs leading-relaxed font-sans ${bodyText}`}>
              Non ci limitiamo a fornire tabelle di testo: abbiamo ricostruito le <strong>Mod Card autentiche di Warframe</strong>,
              con artwork ad alta risoluzione a schermo pieno, angoli tagliati a 45° anti-sbordamento, cornici metalliche SVG,
              targhette di compatibilità e binari luminescenti con i pips di rango, ottimizzati sia per visualizzazione da desktop
              e smartphone sia per la stampa pulita in PDF.
            </p>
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
            <span>Registro delle Versioni &amp; Iterazioni di Sviluppo</span>
          </div>

          <div className={`space-y-4 border-l-2 pl-4 ml-2 text-xs ${isLightTheme ? 'border-slate-300' : 'border-white/10'}`}>
            {/* v1.6.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-emerald-700' : 'bg-[#00ff88] shadow-[0_0_8px_#00ff88]'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${emeraldText}`}>v1.6.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>• Versione Corrente (Novembre 2026)</span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                Nuovo Catalogo Build con ricerca e filtri, selettore Tema Chiaro/Scuro ad alto contrasto ed Esportazione PDF dedicata per ogni singola build (fedele al tema attivo, layout A4 compatto senza spazi vuoti, logo Warframe Arsenal e link diretto alla fonte).
              </p>
            </div>

            {/* v1.5.0 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-sky-700' : 'bg-[#00e5ff]'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.5.0</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>• Architettura Modulare &amp; AI Prototype</span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                Riorganizzazione architetturale: sezioni e pagine riservate per il Progetto, la Privacy Policy e il nuovo <strong>Prototipo AI Build Importer</strong> con simulazione di parsing da link YouTube e Overframe nel layout Warframe Arsenal 1:1.
              </p>
            </div>

            {/* v1.4.2 */}
            <div className="relative space-y-1">
              <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ${isLightTheme ? 'bg-amber-700' : 'bg-cyan-400'}`} />
              <div className="flex items-center space-x-2">
                <span className={`font-chakra font-bold text-sm ${isLightTheme ? 'text-slate-900' : 'text-white'}`}>v1.4.2</span>
                <span className={`font-mono text-[11px] ${isLightTheme ? 'text-slate-600' : 'text-slate-400'}`}>• Risoluzione Mobile Corner Bleed</span>
              </div>
              <p className={`leading-relaxed ${bodyText}`}>
                Risolto l&apos;overflow degli angoli delle card su mobile con{' '}
                <code className={`px-1 py-0.5 rounded font-mono ${isLightTheme ? 'bg-slate-200 text-sky-900' : 'bg-black/60 text-cyan-300'}`}>
                  clipPath
                </code>{' '}
                a 45 gradi. Navigazione a cassetto rapido.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
