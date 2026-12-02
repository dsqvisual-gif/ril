"use client";

import { useState } from "react";
import { saveTheme } from "@/lib/actions/theme";
import { isDarkTheme, paletteOf, PALETTES, themeId, type ThemeId } from "@/lib/themes";
import styles from "./ThemePicker.module.css";

/** Repaints the page in the chosen theme right away. */
function applyTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
}

/** Ten palettes and a light/dark switch. */
export function ThemePicker({ initial }: { initial: ThemeId }) {
  const [theme, setTheme] = useState<ThemeId>(initial);
  const dark = isDarkTheme(theme);
  const palette = paletteOf(theme).id;

  function pick(id: ThemeId) {
    setTheme(id);
    applyTheme(id);
    void saveTheme(id);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.seg} role="radiogroup" aria-label="Тема">
        {[
          [false, "Светлая"],
          [true, "Тёмная"],
        ].map(([d, label]) => (
          <button
            key={String(label)}
            type="button"
            role="radio"
            aria-checked={dark === d}
            className={dark === d ? styles.segOn : undefined}
            onClick={() => pick(themeId(palette, Boolean(d)))}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.grid} role="radiogroup" aria-label="Палитра">
        {PALETTES.map((p) => {
          const on = p.id === palette;
          const accent = dark ? p.dark.accent : p.light.accent;
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={on}
              className={`${styles.option} ${on ? styles.active : ""}`}
              onClick={() => pick(themeId(p.id, dark))}
            >
              <span className={styles.preview} style={{ background: dark ? p.dark.bg : "#f7f7f7" }} aria-hidden>
                <span className={styles.dot} style={{ background: accent }} />
                <span className={styles.lines} style={{ background: dark ? p.dark.surface : "#ffffff" }}>
                  <i style={{ background: accent }} />
                  <i />
                </span>
              </span>
              <span className={styles.name}>{p.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
