// i18n setup. Strings are split into one namespace per feature
// (src/i18n/locales/<lang>/<namespace>.json) so features can evolve independently.
import { getLocales } from 'expo-localization';
import i18n, { changeLanguage, use as addPlugin } from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';

import Storage from '@/db/kv';

import { directionStep } from './direction';
import { resources, type Namespace } from './resources';

/** In the order the language pickers show them. */
export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr', 'de', 'tr', 'ru', 'ar', 'ur', 'hi', 'ja', 'ko', 'zh'] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];

/** Each language in its own name, for the pickers (never translated). */
export const LANGUAGE_NAMES: Record<AppLanguage, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  tr: 'Türkçe',
  ru: 'Русский',
  ar: 'العربية',
  ur: 'اردو',
  hi: 'हिन्दी',
  ja: '日本語',
  ko: '한국어',
  zh: '简体中文',
};

/** Scripts the theme picks fonts and text rules for (theme/tokens.ts). */
export type Script = 'latin' | 'cyrillic' | 'arabic' | 'urdu' | 'devanagari' | 'japanese' | 'korean' | 'chinese';
const SCRIPTS: Partial<Record<AppLanguage, Script>> = { ru: 'cyrillic', ar: 'arabic', ur: 'urdu', hi: 'devanagari', ja: 'japanese', ko: 'korean', zh: 'chinese' };
export const scriptOf = (lang: string): Script => SCRIPTS[lang as AppLanguage] ?? 'latin';
export const isRTL = (lang: string) => lang === 'ar' || lang === 'ur';

/** Spain's other official languages: whoever has their phone in one of them reads Spanish. */
const READS_SPANISH = new Set(['ca', 'gl', 'eu', 'oc', 'ast']);
const isSupported = (l: unknown): l is AppLanguage => (SUPPORTED_LANGUAGES as readonly unknown[]).includes(l);

/**
 * The app language from the device's preferred languages, in order: the first the app has, a Spanish co-official
 * one counting as Spanish (Catalan first, then English: Spanish), else English. Chinese is Simplified only: a phone in
 * Traditional Chinese (same `zh` code) gets it too.
 */
export function deviceLanguage(): AppLanguage {
  for (const { languageCode } of getLocales()) {
    if (!languageCode) continue;
    if (isSupported(languageCode)) return languageCode;
    if (READS_SPANISH.has(languageCode)) return 'es';
  }
  return 'en';
}

/** The language saved by the settings store (stores/settings.ts persists `{ state: { language } }`), read before it exists. */
function savedLanguage(): AppLanguage | null {
  try {
    const language = JSON.parse(Storage.getItemSync('settings') ?? 'null')?.state?.language;
    return isSupported(language) ? language : null;
  } catch {
    return null;
  }
}

/**
 * The language this launch started in. Fonts (theme/tokens.ts) and the layout direction are fixed to it: a change
 * to a language with another script or direction reloads the app (setLanguage).
 */
export const bootLanguage: AppLanguage = savedLanguage() ?? deviceLanguage();

// React Native reads the direction when the app starts; forcing it applies from the next start. Arabic and Urdu lay
// out right to left whatever the phone's language, the rest left to right.
const rtl = isRTL(bootLanguage);
I18nManager.allowRTL(rtl);
I18nManager.forceRTL(rtl);

/**
 * This launch came up in the wrong direction: the root layout draws nothing and reloads (app/_layout.tsx). The marker
 * is the language an earlier launch already reloaded for.
 */
const step = directionStep(rtl, I18nManager.isRTL, Storage.getItemSync('rtlReload'), bootLanguage);
if (step === 'reload') Storage.setItemSync('rtlReload', bootLanguage);
if (step === 'settled') Storage.removeItemSync('rtlReload');
export const directionReload = step === 'reload';

const namespaces = Object.keys(resources.en) as Namespace[];

addPlugin(initReactI18next).init({
  resources,
  lng: bootLanguage,
  fallbackLng: 'en',
  ns: namespaces,
  defaultNS: 'common',
  interpolation: { escapeValue: false },
  returnNull: false,
});

/**
 * Switches the language now, or returns true when it takes a reload (another script or direction). The texts then
 * change with the reload: redrawing the whole app right before one can close it (i18n/reload.ts).
 */
export function setLanguage(lang: AppLanguage): boolean {
  const reload = scriptOf(lang) !== scriptOf(bootLanguage) || isRTL(lang) !== rtl;
  if (!reload) changeLanguage(lang);
  I18nManager.allowRTL(isRTL(lang));
  I18nManager.forceRTL(isRTL(lang));
  return reload;
}

export default i18n;
