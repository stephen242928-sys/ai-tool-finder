export type Lang = 'uz' | 'en' | 'ru';

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'uz', label: 'UZ', name: "O'zbekcha" },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
];

export const DEFAULT_LANG: Lang = 'uz';

/** A piece of text available in every supported language. */
export type Localized = Record<Lang, string>;

export function localize(text: Localized, lang: Lang): string {
  return text[lang] ?? text.en;
}

/** All translations joined together, used so search works in any language. */
export function allLanguages(text: Localized): string {
  return `${text.en} ${text.uz} ${text.ru}`;
}
