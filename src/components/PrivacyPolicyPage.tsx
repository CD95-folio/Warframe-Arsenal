import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Shield,
  ArrowLeft,
  Lock,
  Database,
  Award,
  Globe,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { EXTERNAL_PRIVACY_LINKS, PRIVACY_CONTACT } from '../data/about';

export const PrivacyPolicyPage: React.FC<{ onNavigateHome: () => void; isLightTheme?: boolean }> = ({
  onNavigateHome,
  isLightTheme = false,
}) => {
  const { t } = useLanguage();
  const cardSurface = isLightTheme
    ? 'bg-slate-50 border-slate-200'
    : 'bg-black/60 border-white/10';
  const headingText = isLightTheme ? 'text-slate-900' : 'text-white';
  const bodyText = isLightTheme ? 'text-slate-700' : 'text-slate-300';
  const linkColor = isLightTheme ? 'text-sky-800 hover:text-sky-950' : 'text-[#00e5ff] hover:text-cyan-200';

  return (
    <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
      {/* Top Breadcrumb */}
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
          <div
            className={`flex items-center space-x-2 text-xs font-chakra ${
              isLightTheme ? 'text-emerald-800' : 'text-[#00ff88]'
            }`}
          >
            <Shield className={`w-4 h-4 ${isLightTheme ? 'text-emerald-700' : 'text-[#00ff88]'}`} />
            <span className="font-bold uppercase tracking-wider">
              {t('Informativa sulla Privacy & Note Legali', 'Privacy Policy & Legal Notice')}
            </span>
          </div>
        </div>

        <span
          className={`font-mono text-[11px] px-2.5 py-1 rounded-full border font-bold self-start sm:self-auto ${
            isLightTheme
              ? 'text-emerald-900 bg-emerald-100 border-emerald-400'
              : 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30'
          }`}
        >
          ZERO TRACKING • GDPR COMPLIANT
        </span>
      </div>

      {/* Main Privacy Card */}
      <div
        className={`p-6 md:p-8 rounded-2xl border space-y-6 ${
          isLightTheme
            ? 'bg-white border-slate-300 text-slate-800 shadow-lg'
            : 'bg-[#070b12] border-[#1e293b]'
        }`}
      >
        <div className={`space-y-2 border-b pb-4 ${isLightTheme ? 'border-slate-200' : 'border-white/10'}`}>
          <h2
            className={`font-chakra text-2xl md:text-3xl font-bold uppercase tracking-wider flex items-center space-x-3 ${headingText}`}
          >
            <Lock className={`w-6 h-6 shrink-0 ${isLightTheme ? 'text-emerald-700' : 'text-[#00ff88]'}`} />
            <span>{t('Informativa sulla Privacy & Tracciamento Zero', 'Privacy Policy & Zero Tracking')}</span>
          </h2>
          <p className={`text-xs md:text-sm font-sans leading-relaxed ${isLightTheme ? 'text-slate-700' : 'text-slate-400'}`}>
            {t(
              'Questa applicazione è progettata senza pubblicità, profilazione né strumenti di analisi. Qui trovi in modo chiaro e trasparente come vengono gestiti i dati tecnici di hosting, l’archiviazione locale e i servizi esterni.',
              'This application operates without advertising, profiling, or analytics tools. Below is a clear breakdown of hosting technical logs, browser-only local storage, and third-party external links.'
            )}
          </p>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-sans leading-relaxed ${bodyText}`}>
          {/* 1. GitHub Pages Hosting & Provider Policies */}
          <div className={`p-5 rounded-xl border space-y-3 ${cardSurface}`}>
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-sky-100 border-sky-300 text-sky-800'
                  : 'bg-cyan-500/20 border-cyan-400/40 text-[#00e5ff]'
              }`}
            >
              <Globe className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${headingText}`}>
              {t('1. Hosting GitHub Pages & Servizi Coinvolti', '1. GitHub Pages Hosting & Service Providers')}
            </strong>
            <p>
              {t(
                'Questa applicazione è ospitata su GitHub Pages. Durante la normale navigazione GitHub registra automaticamente dati tecnici, compreso l’indirizzo IP, per garantire il funzionamento e la sicurezza del servizio e prevenire abusi.',
                'This application is hosted on GitHub Pages. During normal browsing, GitHub automatically logs technical request data, including your IP address, to operate the service securely and prevent abuse.'
              )}
            </p>
            <div className="space-y-1.5 pt-1">
              <div className={`font-semibold ${headingText}`}>
                {t('Per sapere come i servizi coinvolti trattano questi dati:', 'How the involved providers process this data:')}
              </div>
              <ul className="space-y-1 pl-1">
                <li>
                  <a
                    href={EXTERNAL_PRIVACY_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-1 font-semibold underline ${linkColor}`}
                  >
                    <span>{t('Informativa privacy di GitHub (hosting del sito e CDN)', 'GitHub Privacy Statement (site hosting & CDN)')}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </li>
                <li>
                  <a
                    href={EXTERNAL_PRIVACY_LINKS.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center space-x-1 font-semibold underline ${linkColor}`}
                  >
                    <span>{t('Informativa privacy di Google (anteprime/video YouTube e font)', 'Google Privacy Policy (YouTube previews/videos & fonts)')}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* 2. LocalStorage Preferences */}
          <div className={`p-5 rounded-xl border space-y-3 ${cardSurface}`}>
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                  : 'bg-emerald-500/20 border-emerald-400/40 text-[#00ff88]'
              }`}
            >
              <Database className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${headingText}`}>
              {t('2. Archiviazione Locale Esclusiva (Zero Invii)', '2. Browser-Only Local Storage (Never Transmitted)')}
            </strong>
            <p>
              {t(
                'Le tue preferenze di consultazione — come la lingua selezionata (IT/EN) e il tema visivo Orokin Chiaro o Void Scuro — restano esclusivamente nel tuo browser, nell’archiviazione locale del dispositivo (',
                'Your viewing preferences — such as selected language (IT/EN) and Orokin Light / Void Dark theme — remain exclusively in your browser’s local storage on your device ('
              )}
              <code className={`px-1 py-0.5 rounded font-mono ${isLightTheme ? 'bg-sky-100 text-sky-900' : 'text-cyan-300'}`}>
                localStorage
              </code>
              {t('): non vengono inviate a nessuno.', '): they are never transmitted to any server.')}
            </p>
            <p>
              {t(
                'Questa applicazione non usa pubblicità, profilazione comportamentale né strumenti di analisi o telemetria di terze parti.',
                'This application does not use advertising, behavioral profiling, or third-party analytics/telemetry trackers.'
              )}
            </p>
          </div>

          {/* 3. YouTube Previews & External Sites */}
          <div className={`p-5 rounded-xl border space-y-3 ${cardSurface}`}>
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-rose-100 border-rose-300 text-rose-800'
                  : 'bg-rose-500/20 border-rose-400/40 text-rose-300'
              }`}
            >
              <ExternalLink className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${headingText}`}>
              {t('3. Anteprime YouTube & Link Esterni', '3. YouTube Previews & External Links')}
            </strong>
            <p>
              {t(
                'Nelle guide e nel catalogo build le anteprime video arrivano dai server di YouTube e i pulsanti video aprono le fonti ufficiali su YouTube. Quando visualizzi un’anteprima o apri un collegamento video, il tuo browser contatta YouTube (Google), che può ricevere il tuo indirizzo IP.',
                'Across the build catalog and guides, video thumbnails load from YouTube servers and video buttons open official YouTube guides. When displaying thumbnails or opening a video link, your browser contacts YouTube (Google), which may receive your IP address.'
              )}
            </p>
            <p>
              {t(
                'Alcune icone e collegamenti esterni puntano inoltre a risorse di gioco e comunità (GitHub WFCD CDN, Warframe.market, Overframe): da lì in poi valgono le rispettive informative e regole di quei siti.',
                'Artwork icons and outbound references also point to third-party community sites (WFCD GitHub CDN, Warframe.market, Overframe): once visited or requested, those providers’ privacy rules apply.'
              )}
            </p>
          </div>

          {/* 4. Intellectual Property & GDPR Rights */}
          <div className={`p-5 rounded-xl border space-y-3 ${cardSurface}`}>
            <div
              className={`w-8 h-8 rounded-lg border flex items-center justify-center ${
                isLightTheme
                  ? 'bg-amber-100 border-amber-300 text-amber-800'
                  : 'bg-amber-500/20 border-amber-400/40 text-[#ffd54f]'
              }`}
            >
              <Award className="w-4 h-4" />
            </div>
            <strong className={`font-chakra uppercase block text-sm ${headingText}`}>
              {t('4. Proprietà Intellettuale, Fair Use & Diritti GDPR', '4. Intellectual Property, Fair Use & Your Rights')}
            </strong>
            <p>
              {t(
                'Warframe, i marchi e gli elementi visivi (artwork delle mod, polarità e nomi oggetti) appartengono a ',
                'Warframe, game trademarks, mod artwork, polarity symbols, and item names belong to '
              )}
              <strong className={headingText}>Digital Extremes Ltd.</strong>{' '}
              {t(
                'I valori in Platino riflettono mediane mobili a 30 giorni da Warframe.market a scopo didattico e divulgativo (Fair Use).',
                'Platinum figures reflect 30-day rolling medians from Warframe.market for educational reference under Fair Use.'
              )}
            </p>
            <p>
              {t(
                'Per domande o per esercitare i tuoi diritti (accesso, rettifica, cancellazione, reclamo al Garante per la protezione dei dati personali) scrivi a ',
                'For questions or to exercise your data protection rights (access, rectification, erasure, or complaint to your supervisory authority) write to '
              )}
              <a
                href={`mailto:${PRIVACY_CONTACT}`}
                className={`font-mono font-bold underline break-all ${linkColor}`}
              >
                {PRIVACY_CONTACT}
              </a>
              .
            </p>
          </div>
        </div>

        {/* Contact & Integrity Banner */}
        <div
          className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
            isLightTheme
              ? 'bg-slate-100 border-slate-300 text-slate-700'
              : 'bg-white/5 border-white/10 text-slate-400'
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              {t('Ultimo aggiornamento della policy:', 'Policy last updated:')}{' '}
              <strong className={headingText}>{t('Dicembre 2026', 'December 2026')}</strong>
            </span>
            <a
              href={`mailto:${PRIVACY_CONTACT}`}
              className={`inline-flex items-center space-x-1.5 font-mono font-semibold hover:underline ${linkColor}`}
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span>{PRIVACY_CONTACT}</span>
            </a>
          </div>
          <button
            onClick={onNavigateHome}
            className={`hover:underline font-chakra font-bold uppercase cursor-pointer self-start sm:self-auto ${linkColor}`}
          >
            {t('← Torna al Catalogo Build', '← Back to Build Catalog')}
          </button>
        </div>
      </div>
    </div>
  );
};
