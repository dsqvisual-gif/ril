import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Logo } from "@/components/Logo";

/** While the app starts: the logo fades in, calmly. */
export function Launch({ bg = "#f7f7f7", ink = "#131313", accent = "#6f37ff" }: { bg?: string; ink?: string; accent?: string }) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) });
  }, [v]);
  const show = useAnimatedStyle(() => ({ opacity: v.value, transform: [{ translateY: (1 - v.value) * 10 }] }));
  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <Animated.View style={[{ alignItems: "center", gap: 14 }, show]}>
        <Logo height={34} mark={accent} ink={ink} />
        <Text style={styles.sub}>Загружаем ваши дела…</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: "center", justifyContent: "center" },
  sub: { fontSize: 15, color: "#8a8a8f" },
});
