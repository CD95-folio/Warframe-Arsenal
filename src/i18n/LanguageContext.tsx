import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AppLang,
  LANG_STORAGE_KEY,
  detectInitialLanguage,
  parseLangFromHash,
} from './langUtils';
import {
  TRANSLATIONS,
  TRANSLATIONS_IT,
  TranslationKey,
  translate,
} from './translations';

export type { AppLang, TranslationKey };

interface LanguageContextValue {
  lang: AppLang;
  setLang: (lang: AppLang) => void;
  toggleLang: () => void;
  t: (it: string, en: string) => string;
  tr: (key: TranslationKey) => string;
  dict: Record<TranslationKey, string>;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'it',
  setLang: () => {},
  toggleLang: () => {},
  t: (it) => it,
  tr: (key) => TRANSLATIONS_IT[key],
  dict: TRANSLATIONS_IT,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<AppLang>(() => {
    if (typeof window === 'undefined') return 'it';
    return detectInitialLanguage({
      hash: window.location.hash,
      savedLang: localStorage.getItem(LANG_STORAGE_KEY),
      navigatorLang:
        navigator.languages?.[0] || navigator.language || 'en-US',
    });
  });

  const setLang = (next: AppLang) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    }
  };

  const toggleLang = () => {
    setLang(lang === 'it' ? 'en' : 'it');
  };

  // Sync ?lang= on hashchange if user opens a shared/PDF link with explicit lang
  useEffect(() => {
    const onHashChange = () => {
      const explicit = parseLangFromHash(window.location.hash);
      if (explicit && explicit !== lang) {
        setLang(explicit);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [lang]);

  // Sync <html lang> and <title> so browsers don't prompt Google Translate
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.title =
        lang === 'en'
          ? 'Warframe Arsenal — Builds, Spy Speedrun & Platinum Farm Guide'
          : 'Warframe Arsenal — Catalogo Build, Spy Speedrun & Farm Platini';
    }
  }, [lang]);

  const t = (it: string, en: string) => (lang === 'en' ? en : it);
  const dict = TRANSLATIONS[lang];
  const tr = (key: TranslationKey) => translate(key, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, tr, dict }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
