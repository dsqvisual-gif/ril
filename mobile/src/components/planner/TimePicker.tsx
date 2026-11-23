import { useEffect, useRef } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { radius, usePalette } from "@/theme/theme";

const HOURS = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0"));
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));
const CELL = 46;

/** The next full hour, "15:00" — a new time starts here, minutes at :00. */
export function nextFullHour(now = new Date()): string {
  return `${String((now.getHours() + 1) % 24).padStart(2, "0")}:00`;
}

/** Hours in one row, minutes 00–55 in steps of 5 in another — tap to choose. */
export function TimePicker({ value, onChange }: { value: string; onChange: (t: string) => void }) {
  const c = usePalette();
  const [h, m] = (value || nextFullHour()).split(":");
  const hours = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // Show the chosen hour in the middle of the row.
  useEffect(() => {
    const i = HOURS.indexOf(h);
    if (i >= 0) setTimeout(() => hours.current?.scrollTo({ x: Math.max(0, i * (CELL + 6) - 110), animated: false }), 0);
    // Only when the picker opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View style={[styles.box, { backgroundColor: c.surfaceMuted, borderColor: c.border }]}>
      <View style={styles.head}>
        <Text style={[styles.big, { color: c.ink }]}>
          {h}:{m}
        </Text>
        <View style={styles.quick}>
          {["09:00", "12:00", "15:00", "19:00"].map((t) => (
            <Pressable key={t} onPress={() => onChange(t)} style={[styles.chip, { backgroundColor: value === t ? c.accent : c.surface }]}>
              <Text style={{ color: value === t ? c.onAccent : c.ink, fontWeight: "700", fontSize: 13 }}>{t}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      <Text style={[styles.label, { color: c.inkSecondary }]}>Часы</Text>
      <ScrollView ref={hours} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row} keyboardShouldPersistTaps="handled">
        {HOURS.map((x) => {
          const on = x === h;
          return (
            <Pressable key={x} onPress={() => onChange(`${x}:${m}`)} style={[styles.cell, { backgroundColor: on ? c.accent : c.surface, borderColor: on ? c.accent : c.border }]}>
              <Text style={{ color: on ? c.onAccent : c.ink, fontWeight: on ? "800" : "600", fontSize: 15 }}>{x}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <Text style={[styles.label, { color: c.inkSecondary }]}>Минуты</Text>
      <View style={styles.grid}>
        {MINUTES.map((x) => {
          const on = x === m;
          return (
            <Pressable key={x} onPress={() => onChange(`${h}:${x}`)} style={[styles.minute, { backgroundColor: on ? c.accent : c.surface, borderColor: on ? c.accent : c.border }]}>
              <Text style={{ color: on ? c.onAccent : c.ink, fontWeight: on ? "800" : "600", fontSize: 15 }}>{x}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: radius.md, padding: 12, gap: 8 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
  big: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5, fontVariant: ["tabular-nums"] },
  quick: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill },
  label: { fontSize: 12, fontWeight: "700" },
  row: { gap: 6, paddingRight: 8 },
  cell: { width: CELL, height: 40, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  minute: { width: "14.6%", flexGrow: 1, height: 40, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
});
