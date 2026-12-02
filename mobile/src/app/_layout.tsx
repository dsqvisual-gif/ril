import { Suspense, useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StoreProvider } from "@/db/store";
import { useIsDark, usePalette } from "@/theme/theme";
import { SettingsProvider } from "@/theme/settings-context";
import { AccountProvider, useAccount } from "@/account/account-context";
import { installErrorReporting, reportAppError } from "@/account/report";
import { Launch } from "@/components/Launch";
import { useFonts } from "expo-font";
import { Onest_400Regular, Onest_500Medium, Onest_600SemiBold, Onest_700Bold } from "@expo-google-fonts/onest";
import { Unbounded_600SemiBold, Unbounded_700Bold } from "@expo-google-fonts/unbounded";

let reporting = false;

/** Instead of a blank screen: what happened, a retry button, and a report to the website. */
export function ErrorBoundary({ error, retry }: { error: Error; retry: () => Promise<void> }) {
  useEffect(() => {
    reportAppError(error, "error boundary");
  }, [error]);
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12, backgroundColor: "#f7f7f7" }}>
      <Text style={{ fontSize: 22, fontWeight: "800", color: "#131313" }}>Что-то пошло не так</Text>
      <Text style={{ fontSize: 15, color: "#6e6e73", textAlign: "center" }}>
        Мы уже получили отчёт об ошибке и починим её. Попробуйте ещё раз.
      </Text>
      <Text style={{ fontSize: 12, color: "#86868b", textAlign: "center" }}>{error.message}</Text>
      <Pressable onPress={() => void retry()} style={{ backgroundColor: "#6f37ff", paddingHorizontal: 22, paddingVertical: 13, borderRadius: 14 }}>
        <Text style={{ color: "#fff", fontWeight: "800" }}>Попробовать снова</Text>
      </Pressable>
    </View>
  );
}

export default function RootLayout() {
  const c = usePalette();
  // The budget app's faces: Onest for text, Unbounded for big titles. Until loaded, the system font.
  useFonts({ Onest_400Regular, Onest_500Medium, Onest_600SemiBold, Onest_700Bold, Unbounded_600SemiBold, Unbounded_700Bold });
  useEffect(() => {
    if (reporting) return;
    reporting = true;
    installErrorReporting();
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: c.bg }}>
      <SafeAreaProvider>
        <Suspense fallback={<Launch bg={c.bg} ink={c.ink} accent={c.accent} />}>
          {/* The phone keeps a copy of the planner, so it also works without internet. */}
          <StoreProvider>
            <SettingsProvider>
              <AccountProvider>
                <ThemedStack />
              </AccountProvider>
            </SettingsProvider>
          </StoreProvider>
        </Suspense>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/**
 * Screens and the status bar, in the theme chosen in settings. Signed out, only the
 * sign-in screens exist; signed in, only the app. Expo Router moves between them
 * by itself when the account changes, so no screen is left blank.
 */
function ThemedStack() {
  const c = usePalette();
  const dark = useIsDark();
  const { user, ready } = useAccount();

  if (!ready) return <Launch bg={c.bg} ink={c.ink} accent={c.accent} />;

  const signedIn = Boolean(user);
  return (
    <>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="settings/appearance" />
          <Stack.Screen name="settings/about" />
          <Stack.Screen name="settings/account" />
          <Stack.Screen name="settings/profile" />
          <Stack.Screen name="settings/notifications" />
          <Stack.Screen name="settings/qr" />
          <Stack.Screen name="settings/modes" />
          <Stack.Screen name="settings/health" />
          <Stack.Screen name="settings/achievements" />
        </Stack.Protected>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="welcome" />
          <Stack.Screen name="account/login" />
          <Stack.Screen name="account/register" />
          <Stack.Screen name="account/code" />
          <Stack.Screen name="account/forgot" />
          <Stack.Screen name="account/verify" />
          {/* Back from the website after Google or a web sign-in; welcome stays the first screen. */}
          <Stack.Screen name="auth" />
        </Stack.Protected>
      </Stack>
      <StatusBar style={dark ? "light" : "dark"} />
    </>
  );
}
