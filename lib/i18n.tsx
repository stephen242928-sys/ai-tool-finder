'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LANG, LANGS, Lang, Localized, localize } from '@/lib/localize';
import { dictionaries, TKey } from '@/lib/dictionaries';

interface I18n {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Translate a UI string by key; `params` fill placeholders such as {n}. */
  t: (key: TKey, params?: Record<string, string | number>) => string;
  /** Pick the current language from a piece of localized data. */
  tr: (text: Localized) => string;
}

const I18nContext = createContext<I18n | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // Restore the saved language after hydration
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (LANGS.some((l) => l.code === saved)) setLangState(saved as Lang);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('lang', next);
    } catch {}
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, params = {}) => {
        const entry = dictionaries[lang][key] ?? dictionaries.en[key];
        return typeof entry === 'function' ? entry(params) : entry;
      },
      tr: (text) => localize(text, lang),
    }),
    [lang, setLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
