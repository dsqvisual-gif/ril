import { useColorScheme } from "react-native";
import { useSettings } from "./settings-context";
import { PALETTES, type PaletteId } from "./themes";
import { splitPref, type ThemePref } from "./pref";

export { PALETTES, isThemeId, type ThemeId } from "./themes";

/** Theme colours as plain values for React Native (same as the website's CSS variables). */
export type Palette = {
  bg: string;
  surface: string;
  surfaceMuted: string;
  track: string;
  fill: string;
  ink: string;
  inkSecondary: string;
  inkTertiary: string;
  accent: string;
  accentSoft: string;
  onAccent: string;
  success: string;
  danger: string;
  tintWarn: string;
  tintDanger: string;
  warnInk: string;
  border: string;
  navy: string;
};

const light: Palette = {
  bg: "#f7f7f7",
  surface: "#ffffff",
  surfaceMuted: "#f1f1f2",
  track: "#ececee",
  fill: "rgba(19,19,19,0.05)",
  ink: "#131313",
  inkSecondary: "#66666b",
  inkTertiary: "#8a8a8f",
  accent: "#6f37ff",
  accentSoft: "rgba(111,55,255,0.12)",
  onAccent: "#ffffff",
  success: "#12b76a",
  danger: "#e5484d",
  tintWarn: "#fff6e0",
  tintDanger: "#ffe9e8",
  warnInk: "#8a5a12",
  border: "#e6e6e8",
  navy: "#131313",
};

const dark: Palette = {
  bg: "#121212",
  surface: "#1c1c1c",
  surfaceMuted: "#262626",
  track: "#2e2e2e",
  fill: "rgba(255,255,255,0.07)",
  ink: "#f7f7f7",
  inkSecondary: "#a3a3a8",
  inkTertiary: "#7c7c82",
  accent: "#8f63ff",
  accentSoft: "rgba(143,99,255,0.16)",
  onAccent: "#ffffff",
  success: "#32d583",
  danger: "#ff6b5e",
  tintWarn: "#3a2f17",
  tintDanger: "#3d1f1d",
  warnInk: "#ffc96b",
  border: "#2c2c2e",
  navy: "#f7f7f7",
};

export const radius = { lg: 20, md: 14, sm: 10, pill: 999 };

/** "#6f37ff" + 0.12 → "rgba(111,55,255,0.12)". */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const cache = new Map<string, Palette>();

/** Colours of one palette, light or dark. */
export function paletteColors(id: PaletteId, isDark: boolean): Palette {
  const key = `${id}-${isDark}`;
  let p = cache.get(key);
  if (!p) {
    const def = PALETTES.find((x) => x.id === id) ?? PALETTES[0];
    p = isDark
      ? {
          ...dark,
          bg: def.dark.bg,
          surface: def.dark.surface,
          surfaceMuted: def.dark.muted,
          track: def.dark.track,
          accent: def.dark.accent,
          accentSoft: alpha(def.dark.accent, 0.16),
          onAccent: def.dark.onAccent,
        }
      : { ...light, accent: def.light.accent, accentSoft: alpha(def.light.accent, 0.12), onAccent: def.light.onAccent };
    cache.set(key, p);
  }
  return p;
}

/** The chosen palette and whether it is dark now ("auto" follows the phone). */
export function resolveTheme(pref: ThemePref, system: string | null | undefined): { palette: PaletteId; dark: boolean } {
  const { palette, mode } = splitPref(pref);
  return { palette, dark: mode === "auto" ? system === "dark" : mode === "dark" };
}

/** Colours for the chosen theme. */
export function usePalette(): Palette {
  const system = useColorScheme();
  const { settings } = useSettings();
  const { palette, dark: isDark } = resolveTheme(settings.theme, system);
  const base = paletteColors(palette, isDark);
  if (!settings.mom) return base;
  return isDark ? momDark(base) : MOM;
}

/** Mom mode, as on the website: warm and soft over any light theme. */
const MOM: Palette = {
  ...light,
  bg: "#fff8f3",
  surfaceMuted: "#fff3ee",
  track: "#f6e6e0",
  accent: "#e8637a",
  accentSoft: "rgba(232,99,122,0.13)",
  tintWarn: "#fff3e3",
  border: "rgba(120,60,40,0.09)",
};

const momDarkCache = new Map<Palette, Palette>();
function momDark(base: Palette): Palette {
  let p = momDarkCache.get(base);
  if (!p) {
    p = { ...base, accent: "#ff8fa3", accentSoft: "rgba(255,143,163,0.16)", onAccent: "#2a1016" };
    momDarkCache.set(base, p);
  }
  return p;
}

export function useIsDark(): boolean {
  const system = useColorScheme();
  const { settings } = useSettings();
  return resolveTheme(settings.theme, system).dark;
}
