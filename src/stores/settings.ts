// User preferences, persisted in SQLite's key-value store (sync reads at startup).
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { deviceLanguage, setLanguage, type AppLanguage } from '@/i18n';
import { reloadWhenIdle } from '@/i18n/reload';
import Storage from '@/db/kv';
import { kvStorage } from '@/lib/kv';
import type { UnitsPreference } from '@/lib/units';

/** Languages the content catalog has archives in (src/data/catalog.json); the other app languages read English. */
export type CatalogLanguage = 'es' | 'en';

/** 'auto' follows the phone's light or dark setting. (An old stored `theme` key, from before, is ignored.) */
export type Appearance = 'auto' | 'light' | 'dark';

type SettingsState = {
  language: AppLanguage;
  appearance: Appearance;
  /** Languages to show in the content catalog. */
  contentLanguages: CatalogLanguage[];
  wifiOnly: boolean;
  readerTextScale: number;
  /** The reader shows pages on warm paper (dark text on cream) instead of the app's dark mode. */
  readerPaper: boolean;
  onboarded: boolean;
  /** Selected local AI model id (catalog id), or 'system' for the OS model. */
  aiModelId: string | null;
  /** The user's country (regions.json id), chosen in onboarding: its map, emergency number. */
  country: string | null;
  /** Units for distances, speeds and water: 'auto' follows the country above (lib/units.ts). */
  units: UnitsPreference;
  /** Emergency points drawn on the map (the Puntos sheet), and the categories hidden from it. */
  mapPoints: boolean;
  hiddenPointCategories: string[];
  /** Navigation keeps the map north up (the arrow turns) instead of turning it the way the user goes. */
  navNorthUp: boolean;
  /** Navigation speaks its prompts (the speaker button in the navigation view). */
  navVoice: boolean;
  setLanguage: (l: AppLanguage) => void;
  setAppearance: (a: Appearance) => void;
  setContentLanguages: (l: CatalogLanguage[]) => void;
  setWifiOnly: (v: boolean) => void;
  setReaderTextScale: (v: number) => void;
  setReaderPaper: (v: boolean) => void;
  setOnboarded: (v: boolean) => void;
  setAiModelId: (id: string | null) => void;
  setCountry: (id: string | null) => void;
  setUnits: (units: UnitsPreference) => void;
  setMapPoints: (v: boolean) => void;
  setPointCategoryHidden: (category: string, hidden: boolean) => void;
  setNavNorthUp: (v: boolean) => void;
  setNavVoice: (v: boolean) => void;
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      language: deviceLanguage(),
      appearance: 'auto',
      contentLanguages: deviceLanguage() === 'es' ? ['es', 'en'] : ['en'],
      wifiOnly: true,
      readerTextScale: 1,
      readerPaper: false,
      onboarded: false,
      aiModelId: null,
      country: null,
      units: 'auto',
      mapPoints: true,
      hiddenPointCategories: [],
      navNorthUp: false,
      navVoice: true,
      setLanguage: (language) => {
        const reload = setLanguage(language);
        set({ language });
        // Another script or direction applies on a reload (i18n/index.ts). The write above is queued on the kv
        // connection: a read behind it resolves once it has landed, so the app comes back in the new language.
        if (reload) void Storage.getItem('settings').then(() => reloadWhenIdle('Language changed'));
      },
      setAppearance: (appearance) => set({ appearance }),
      setContentLanguages: (contentLanguages) => set({ contentLanguages }),
      setWifiOnly: (wifiOnly) => set({ wifiOnly }),
      setReaderTextScale: (readerTextScale) => set({ readerTextScale }),
      setReaderPaper: (readerPaper) => set({ readerPaper }),
      setOnboarded: (onboarded) => set({ onboarded }),
      setAiModelId: (aiModelId) => set({ aiModelId }),
      setCountry: (country) => set({ country }),
      setUnits: (units) => set({ units }),
      setMapPoints: (mapPoints) => set({ mapPoints }),
      setPointCategoryHidden: (category, hidden) =>
        set((st) => ({
          hiddenPointCategories: hidden
            ? [...new Set([...st.hiddenPointCategories, category])]
            : st.hiddenPointCategories.filter((c) => c !== category),
        })),
      setNavNorthUp: (navNorthUp) => set({ navNorthUp }),
      setNavVoice: (navVoice) => set({ navVoice }),
    }),
    {
      name: 'settings',
      storage: kvStorage(),
      partialize: ({
        language,
        appearance,
        contentLanguages,
        wifiOnly,
        readerTextScale,
        readerPaper,
        onboarded,
        aiModelId,
        country,
        units,
        mapPoints,
        hiddenPointCategories,
        navNorthUp,
        navVoice,
      }) => ({
        language,
        appearance,
        contentLanguages,
        wifiOnly,
        readerTextScale,
        readerPaper,
        onboarded,
        aiModelId,
        country,
        units,
        mapPoints,
        hiddenPointCategories,
        navNorthUp,
        navVoice,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        setLanguage(state.language);
      },
    },
  ),
);
