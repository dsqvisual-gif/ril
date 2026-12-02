import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SettingsGroup, SettingsScreen } from "@/components/settings/SettingsUI";
import { useStore } from "@/db/store-types";
import { useRpc } from "@/account/use-rpc";
import { useSettings } from "@/theme/settings-context";
import { joinPref, splitPref, type ThemeMode, type ThemePref } from "@/theme/pref";
import { PALETTES, themeId, type PaletteId } from "@/theme/themes";
import { radius, resolveTheme, usePalette } from "@/theme/theme";
import { Icon } from "@/components/ui";

const MODES: [ThemeMode, string][] = [
  ["auto", "Авто"],
  ["light", "Светлая"],
  ["dark", "Тёмная"],
];

/** Ten palettes and light/dark, as on the website; the choice goes to the account too. */
export default function AppearanceSettings() {
  const c = usePalette();
  const system = useColorScheme();
  const store = useStore();
  const call = useRpc();
  const { settings, update } = useSettings();
  const { palette, mode } = splitPref(settings.theme);
  const isDark = resolveTheme(settings.theme, system).dark;

  async function choose(next: ThemePref) {
    await update("theme", next);
    // The account keeps a palette with light or dark: «Авто» sends what the phone shows now.
    const r = resolveTheme(next, system);
    const id = themeId(r.palette, r.dark);
    await store.setSetting("account_theme_seen", id);
    // Saved to the account so the website and other phones get it; offline it stays here.
    call("account.setTheme", id).catch(() => {});
  }

  return (
    <SettingsScreen title="Оформление" lead="Палитра и светлая или тёмная тема — как на сайте, сохраняются в аккаунте. «Авто» — как в телефоне.">
      <SettingsGroup title="Тема">
        <View style={[styles.seg, { backgroundColor: c.surfaceMuted }]}>
          {MODES.map(([m, label]) => {
            const on = m === mode;
            return (
              <Pressable
                key={m}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                onPress={() => void choose(joinPref(palette, m))}
                style={[styles.segItem, on && { backgroundColor: c.surface }]}
              >
                <Text style={{ color: on ? c.ink : c.inkSecondary, fontWeight: "600", fontSize: 14 }}>{label}</Text>
              </Pressable>
            );
          })}
        </View>
      </SettingsGroup>
      <SettingsGroup title="Палитра">
        <View style={styles.grid}>
          {PALETTES.map((p) => {
            const on = p.id === palette;
            const accent = isDark ? p.dark.accent : p.light.accent;
            return (
              <Pressable
                key={p.id}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                onPress={() => void choose(joinPref(p.id as PaletteId, mode))}
                style={[styles.tile, { borderColor: on ? c.accent : c.border, backgroundColor: c.surface }]}
              >
                <View style={[styles.preview, { backgroundColor: isDark ? p.dark.bg : "#f7f7f7" }]}>
                  <View style={[styles.dot, { backgroundColor: accent }]} />
                  <View style={[styles.card, { backgroundColor: isDark ? p.dark.surface : "#ffffff" }]}>
                    <View style={[styles.line, styles.short, { backgroundColor: accent }]} />
                    <View style={[styles.line, { backgroundColor: "rgba(128,128,128,0.28)" }]} />
                  </View>
                </View>
                <View style={styles.nameRow}>
                  {on ? <Icon name="checkmark-circle" color={c.accent} size={15} /> : null}
                  <Text style={[styles.name, { color: on ? c.accent : c.ink }]} numberOfLines={1}>
                    {p.name}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </SettingsGroup>
    </SettingsScreen>
  );
}

const styles = StyleSheet.create({
  seg: { flexDirection: "row", gap: 2, padding: 3, margin: 10, borderRadius: 13 },
  segItem: { flex: 1, minHeight: 38, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10, padding: 10 },
  tile: { width: "30%", flexGrow: 1, borderWidth: 2, borderRadius: radius.md, padding: 6, gap: 6 },
  preview: { height: 60, borderRadius: radius.sm, padding: 7, justifyContent: "flex-end" },
  dot: { position: "absolute", top: 7, left: 7, width: 13, height: 13, borderRadius: 4 },
  card: { borderRadius: 7, padding: 6, gap: 5 },
  line: { height: 5, borderRadius: 3 },
  short: { width: "55%" },
  nameRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4 },
  name: { fontSize: 13, fontWeight: "600", textAlign: "center" },
});
