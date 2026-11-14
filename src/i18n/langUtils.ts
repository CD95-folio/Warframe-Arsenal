export type AppLang = 'it' | 'en';

export const LANG_STORAGE_KEY = 'warframe_lang';

export function parseLangFromHash(hash: string): AppLang | null {
  if (!hash) return null;
  const qIndex = hash.indexOf('?');
  if (qIndex === -1) return null;
  const query = hash.slice(qIndex + 1);
  const params = new URLSearchParams(query);
  const val = params.get('lang')?.toLowerCase();
  if (val === 'it' || val === 'en') {
    return val;
  }
  return null;
}

export interface DetectLanguageInput {
  hash?: string;
  savedLang?: string | null;
  navigatorLang?: string;
}

/**
 * Rileva la lingua iniziale dell'applicazione in ordine di priorità:
 * 1. Parametro ?lang=it|en nell'URL hash (priorità massima per link condivisi/PDF)
 * 2. Preferenza salvata in localStorage
 * 3. Lingua del browser: italiano per browser IT, inglese automatico per tutto il resto del mondo.
 */
export function detectInitialLanguage(input: DetectLanguageInput): AppLang {
  const fromHash = input.hash ? parseLangFromHash(input.hash) : null;
  if (fromHash) return fromHash;

  if (input.savedLang === 'it' || input.savedLang === 'en') {
    return input.savedLang;
  }

  const nav = (input.navigatorLang || '').toLowerCase();
  if (nav.startsWith('it')) {
    return 'it';
  }
  return 'en';
}

export function appendLangToUrl(url: string, lang: AppLang): string {
  if (lang === 'it') return url;
  if (url.includes('lang=')) {
    return url.replace(/([?&]lang=)(it|en)/i, `$1${lang}`);
  }
  const hashIdx = url.indexOf('#');
  const hashPart = hashIdx >= 0 ? url.slice(hashIdx) : '';
  const sep = hashPart.includes('?') ? '&' : '?';
  return `${url}${sep}lang=${lang}`;
}
