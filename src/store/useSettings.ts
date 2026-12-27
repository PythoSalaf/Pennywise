import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark" | "system";

type SettingsState = {
  themeMode: ThemeMode;
  haptics: boolean;
  seenOnboarding: boolean;
  setThemeMode: (m: ThemeMode) => void;
  setHaptics: (on: boolean) => void;
  finishOnboarding: () => void;
  resetOnboarding: () => void;
};

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      themeMode: "system",
      haptics: true,
      seenOnboarding: false,
      setThemeMode: (themeMode) => set({ themeMode }),
      setHaptics: (haptics) => set({ haptics }),
      finishOnboarding: () => set({ seenOnboarding: true }),
      resetOnboarding: () => set({ seenOnboarding: false }),
    }),
    { name: "settings", storage: createJSONStorage(() => AsyncStorage) },
  ),
);
