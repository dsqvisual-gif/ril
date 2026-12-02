import type { Metadata } from "next";
import { SettingsPage } from "@/components/settings/SettingsNav";
import { ThemePicker } from "@/components/theme/ThemePicker";
import { DEFAULT_THEME, normalizeTheme } from "@/lib/themes";
import { settingsUser } from "@/lib/settings-user";
import styles from "@/components/settings/Settings.module.css";

export const metadata: Metadata = { title: "Оформление — Uspeyka" };

export default async function AppearanceSettings() {
  const user = await settingsUser();
  return (
    <SettingsPage title="Оформление" lead="Цвет акцентов и светлая или тёмная тема. Сохраняется для всех ваших устройств.">
      <div className={styles.card}>
        <ThemePicker initial={normalizeTheme(user.theme) ?? DEFAULT_THEME} />
      </div>
    </SettingsPage>
  );
}
