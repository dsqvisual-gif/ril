import type { Store } from "./store-types";
import { DEFAULT_PREF, parsePref, type ThemePref } from "@/theme/pref";

export type { ThemePref };

export type Settings = {
  name: string;
  theme: ThemePref;
  /** The welcome screens were shown. */
  onboarded: boolean;
  /** Mom mode of the account: the baby tracker and warmer colours. */
  mom: boolean;
};

export const DEFAULT_SETTINGS: Settings = { name: "", theme: DEFAULT_PREF, onboarded: false, mom: false };

export async function loadSettings(store: Store): Promise<Settings> {
  const map = new Map(Object.entries(await store.allSettings()));
  const theme = map.get("theme");
  return {
    name: map.get("name") ?? DEFAULT_SETTINGS.name,
    theme: parsePref(theme),
    onboarded: map.get("onboarded") === "true",
    mom: map.get("mom") === "true",
  };
}

export async function saveSetting(store: Store, key: keyof Settings | "account_user", value: string): Promise<void> {
  await store.setSetting(key, value);
}
