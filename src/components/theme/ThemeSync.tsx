"use client";

import { useEffect } from "react";
import { syncThemeCookie } from "@/lib/actions/theme";
import { DEFAULT_THEME, normalizeTheme } from "@/lib/themes";

/** Applies the account's theme on a device that has not seen it yet. */
export function ThemeSync({ theme }: { theme: string | null }) {
  useEffect(() => {
    const id = normalizeTheme(theme);
    if (!id) return;
    const current = document.documentElement.dataset.theme ?? DEFAULT_THEME;
    if (current === id) return;
    document.documentElement.dataset.theme = id;
    void syncThemeCookie(id);
  }, [theme]);
  return null;
}
