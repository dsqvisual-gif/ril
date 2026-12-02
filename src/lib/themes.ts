/**
 * Colour themes: ten palettes, each light or dark. Stored as one string: "violet" or "violet-dark".
 * Keep in step with mobile/src/theme/themes.ts.
 */
export const PALETTE_IDS = ["violet", "blue", "green", "yellow", "orange", "red", "rose", "cyan", "sand", "mono"] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];
export type ThemeId = PaletteId | `${PaletteId}-dark`;

export type PaletteDef = {
  id: PaletteId;
  name: string;
  /** The palette colour itself, for the swatch. */
  brand: string;
  light: { accent: string; onAccent: string };
  dark: { accent: string; onAccent: string; bg: string; surface: string; muted: string; track: string };
};

export const PALETTES: PaletteDef[] = [
  {
    id: "violet",
    name: "Фиолетовая",
    brand: "#6F37FF",
    light: { accent: "#6F37FF", onAccent: "#FFFFFF" },
    dark: { accent: "#8F63FF", onAccent: "#FFFFFF", bg: "#15131B", surface: "#1C1B21", muted: "#242328", track: "#2B2B2E" },
  },
  {
    id: "blue",
    name: "Синяя",
    brand: "#0067F4",
    light: { accent: "#0067F4", onAccent: "#FFFFFF" },
    dark: { accent: "#3888F6", onAccent: "#FFFFFF", bg: "#0D1421", surface: "#161C26", muted: "#1F242C", track: "#272B32" },
  },
  {
    id: "green",
    name: "Зелёная",
    brand: "#0AC67C",
    light: { accent: "#08A868", onAccent: "#FFFFFF" },
    dark: { accent: "#0AC67C", onAccent: "#131313", bg: "#0E2121", surface: "#172525", muted: "#202C2C", track: "#283232" },
  },
  {
    id: "yellow",
    name: "Жёлтая",
    brand: "#FCCC06",
    light: { accent: "#B98900", onAccent: "#FFFFFF" },
    dark: { accent: "#FCCC06", onAccent: "#131313", bg: "#121212", surface: "#1C1C1C", muted: "#262626", track: "#2E2E2E" },
  },
  {
    id: "orange",
    name: "Оранжевая",
    brand: "#F65F2A",
    light: { accent: "#F65F2A", onAccent: "#FFFFFF" },
    dark: { accent: "#F65F2A", onAccent: "#FFFFFF", bg: "#1C161A", surface: "#221D20", muted: "#292528", track: "#2F2C2E" },
  },
  {
    id: "red",
    name: "Красная",
    brand: "#FF2D2C",
    light: { accent: "#FF2D2C", onAccent: "#FFFFFF" },
    dark: { accent: "#FF2D2C", onAccent: "#FFFFFF", bg: "#121212", surface: "#1C1C1C", muted: "#262626", track: "#2E2E2E" },
  },
  {
    id: "rose",
    name: "Малиновая",
    brand: "#FF2C5F",
    light: { accent: "#FF2C5F", onAccent: "#FFFFFF" },
    dark: { accent: "#FF2C5F", onAccent: "#FFFFFF", bg: "#121212", surface: "#1C1C1C", muted: "#262626", track: "#2E2E2E" },
  },
  {
    id: "cyan",
    name: "Голубая",
    brand: "#00D2F7",
    light: { accent: "#0098C2", onAccent: "#FFFFFF" },
    dark: { accent: "#00D2F7", onAccent: "#131313", bg: "#0F1D23", surface: "#172327", muted: "#202A2E", track: "#283033" },
  },
  {
    id: "sand",
    name: "Песочная",
    brand: "#EBCEAC",
    light: { accent: "#A8845C", onAccent: "#FFFFFF" },
    dark: { accent: "#EBCEAC", onAccent: "#131313", bg: "#121212", surface: "#1C1C1C", muted: "#262626", track: "#2E2E2E" },
  },
  {
    id: "mono",
    name: "Графит",
    brand: "#131313",
    light: { accent: "#131313", onAccent: "#FFFFFF" },
    dark: { accent: "#F2F2F2", onAccent: "#131313", bg: "#121212", surface: "#1C1C1C", muted: "#262626", track: "#2E2E2E" },
  },
];

export const DEFAULT_THEME: ThemeId = "violet";

/** Themes from before the redesign, mapped to the nearest new one. */
const LEGACY: Record<string, ThemeId> = {
  light: "violet",
  dark: "violet-dark",
  pink: "rose",
  lavender: "violet",
  mint: "green",
  peach: "orange",
  ocean: "blue",
  midnight: "blue-dark",
};

export function isThemeId(value: unknown): value is ThemeId {
  if (typeof value !== "string") return false;
  const base = value.endsWith("-dark") ? value.slice(0, -5) : value;
  return (PALETTE_IDS as readonly string[]).includes(base);
}

/** A stored theme (new or old name) as a current theme id, or null if unknown. */
export function normalizeTheme(value: unknown): ThemeId | null {
  if (isThemeId(value)) return value;
  if (typeof value === "string" && value in LEGACY) return LEGACY[value];
  return null;
}

export function isDarkTheme(id: ThemeId): boolean {
  return id.endsWith("-dark");
}

export function paletteOf(id: ThemeId): PaletteDef {
  const base = (isDarkTheme(id) ? id.slice(0, -5) : id) as PaletteId;
  return PALETTES.find((p) => p.id === base) ?? PALETTES[0];
}

export function themeId(palette: PaletteId, dark: boolean): ThemeId {
  return dark ? `${palette}-dark` : palette;
}

/** Human name: "Фиолетовая" or "Фиолетовая, тёмная". */
export function themeName(id: ThemeId): string {
  return paletteOf(id).name + (isDarkTheme(id) ? ", тёмная" : "");
}

/** Cookie the inline script in the root layout reads to paint the theme before first render. */
export const THEME_COOKIE = "uspeyka-theme";

/** Old theme names, for the inline script in the root layout. */
export const LEGACY_THEMES = LEGACY;
