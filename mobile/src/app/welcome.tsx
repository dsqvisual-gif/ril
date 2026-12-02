import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Svg, { Defs, Ellipse, RadialGradient, Stop } from "react-native-svg";
import { useAccount } from "@/account/account-context";
import { needsWebsite, viaWebsite } from "@/account/finish";
import { readLastAuth, rememberAuth, type LastAuth } from "@/account/last-auth";
import { ErrorText, useStep } from "@/components/account/AuthUI";
import { GoogleLogo } from "@/components/GoogleLogo";
import { Logo } from "@/components/Logo";
import { Icon } from "@/components/ui";
import { useStore } from "@/db/store-types";
import { FONT } from "@/theme/fonts";
import { usePalette } from "@/theme/theme";

const SITE = process.env.EXPO_PUBLIC_API_URL ?? "https://www.uspeyka.com";
const NIGHT = "#121212";

/** A soft light in the palette's colour behind the headline — calmer than the budget app's. */
function Glow({ w, h, color }: { w: number; h: number; color: string }) {
  return (
    <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="g1" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity="0.14" />
          <Stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="g2" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor={color} stopOpacity="0.55" />
          <Stop offset="0.6" stopColor={color} stopOpacity="0.25" />
          <Stop offset="1" stopColor={color} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Ellipse cx={w * 0.25} cy={h * 0.3} rx={w * 0.55} ry={h * 0.2} fill="url(#g1)" />
      <Ellipse cx={w * 0.72} cy={h * 0.38} rx={w * 0.8} ry={h * 0.26} fill="url(#g2)" />
    </Svg>
  );
}

/** Signed out: one dark screen — the headline and the ways in; the way used last time is marked. */
export default function Welcome() {
  const c = usePalette();
  const store = useStore();
  const { signIn } = useAccount();
  const google = useStep();
  const { width, height } = useWindowDimensions();
  const ins = useSafeAreaInsets();
  const [last, setLast] = useState<LastAuth | null>(null);

  useEffect(() => {
    let alive = true;
    void readLastAuth(store).then((v) => alive && setLast(v));
    return () => {
      alive = false;
    };
  }, [store]);

  // The longest line must fit: Unbounded is wide.
  const size = Math.min(44, Math.floor((width - 40) / 8.6));
  const badge = (
    <View style={[styles.badge, { backgroundColor: c.accent }]} pointerEvents="none">
      <Text style={[styles.badgeText, { color: c.onAccent }]}>Последний вход</Text>
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: NIGHT }]}>
      <StatusBar style="light" />
      <Glow w={width} h={height} color={c.accent} />
      <View style={[styles.top, { top: ins.top + 14 }]}>
        <Logo height={22} mark={c.accent} ink="#f7f7f7" />
        <Text style={styles.topText}>{new Date().getFullYear()}</Text>
      </View>
      <View style={[styles.headline, { top: height * 0.24 }]}>
        {["Планируй,", "успевай,", "живи в своём", "темпе"].map((l) => (
          <Text key={l} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} style={[styles.big, { fontSize: size, lineHeight: size * 1.1 }]}>
            {l}
          </Text>
        ))}
      </View>

      <View style={[styles.bottom, { paddingBottom: ins.bottom + 18 }]}>
        <View>
          <Pressable
            onPress={() => {
              rememberAuth(store, "google");
              void google.run(() => viaWebsite("google", signIn));
            }}
            disabled={google.busy}
            style={({ pressed }) => [styles.btn, styles.light, (pressed || google.busy) && { opacity: 0.85 }]}
          >
            <GoogleLogo size={20} />
            <Text style={[styles.btnText, { color: "#131313" }]}>{google.busy ? "Открываем Google…" : "Продолжить с Google"}</Text>
          </Pressable>
          {last === "google" ? badge : null}
        </View>
        <View>
          <Pressable onPress={() => router.push("/account/login")} style={({ pressed }) => [styles.btn, styles.dark, pressed && { opacity: 0.85 }]}>
            <Icon name="mail-outline" color="#f7f7f7" size={20} />
            <Text style={[styles.btnText, { color: "#f7f7f7" }]}>Продолжить с почтой</Text>
          </Pressable>
          {last === "email" ? badge : null}
        </View>
        <Pressable
          onPress={() => (needsWebsite() ? void viaWebsite("register", signIn) : router.push("/account/register"))}
          style={styles.link}
        >
          <Text style={[styles.btnText, { color: "#f7f7f7", opacity: 0.85 }]}>Создать аккаунт</Text>
        </Pressable>
        <ErrorText text={google.error} />
        <Text style={styles.legal}>
          Продолжая, вы принимаете{" "}
          <Text style={styles.legalLink} onPress={() => void Linking.openURL(`${SITE}/terms`)}>
            Правила использования
          </Text>{" "}
          и{" "}
          <Text style={styles.legalLink} onPress={() => void Linking.openURL(`${SITE}/privacy`)}>
            Политику конфиденциальности
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: "hidden" },
  top: { position: "absolute", left: 20, right: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between", zIndex: 2 },
  topText: { fontSize: 13, color: "#ffffffa0" },
  headline: { position: "absolute", left: 20, right: 20 },
  big: { fontFamily: FONT.headSemi, color: "#ffffffe6", letterSpacing: -1.2 },
  bottom: { flex: 1, justifyContent: "flex-end", paddingHorizontal: 20, gap: 12 },
  btn: { minHeight: 56, borderRadius: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 },
  light: { backgroundColor: "#f7f7f7" },
  dark: { backgroundColor: "#1e1e1e", borderWidth: 1, borderColor: "#2e2e2e" },
  btnText: { fontSize: 16, fontWeight: "600" },
  link: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  badge: { position: "absolute", right: 12, top: -11, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 9 },
  badgeText: { fontSize: 11, fontWeight: "700" },
  legal: { textAlign: "center", fontSize: 12.5, lineHeight: 18, color: "#7a7a7a" },
  legalLink: { color: "#b5b5b5", textDecorationLine: "underline" },
});
