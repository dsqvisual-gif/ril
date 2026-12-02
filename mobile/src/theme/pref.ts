import { isDarkTheme, normalizeTheme, paletteOf, PALETTE_IDS, type PaletteId, type ThemeId } from "./themes";

export type ThemeMode = "auto" | "light" | "dark";

/**
 * The theme kept on the phone: a palette and a mode. "violet-auto" follows the phone's
 * light/dark; "violet" / "violet-dark" are the same ids the website uses.
 */
export type ThemePref = ThemeId | `${PaletteId}-auto`;

export const DEFAULT_PREF: ThemePref = "violet-auto";

export function splitPref(pref: ThemePref): { palette: PaletteId; mode: ThemeMode } {
  if (pref.endsWith("-auto")) return { palette: pref.slice(0, -5) as PaletteId, mode: "auto" };
  const id = pref as ThemeId;
  return { palette: paletteOf(id).id, mode: isDarkTheme(id) ? "dark" : "light" };
}

export function joinPref(palette: PaletteId, mode: ThemeMode): ThemePref {
  return mode === "auto" ? `${palette}-auto` : mode === "dark" ? `${palette}-dark` : palette;
}

/** A stored value (new, old or "system") as a theme preference. */
export function parsePref(value: unknown): ThemePref {
  if (value === "system" || value == null) return DEFAULT_PREF;
  if (typeof value === "string" && value.endsWith("-auto")) {
    const base = value.slice(0, -5);
    if ((PALETTE_IDS as readonly string[]).includes(base)) return value as ThemePref;
  }
  return normalizeTheme(value) ?? DEFAULT_PREF;
}
