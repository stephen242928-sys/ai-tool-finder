'use client';

import { LANGS } from '@/lib/localize';
import { useI18n } from '@/lib/i18n';

/** Segmented UZ / EN / RU control. The choice is saved in localStorage. */
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      className="flex items-center rounded-lg border border-fg/10 bg-fg/5 p-0.5"
      role="group"
      aria-label={t('lang.label')}
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          title={l.name}
          className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
            lang === l.code ? 'bg-gradient-to-r from-a1 to-a2 text-white' : 'text-fg/60 hover:text-fg'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
