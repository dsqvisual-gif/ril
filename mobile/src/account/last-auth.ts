import type { Store } from "@/db/store-types";

/** How the person signed in last time on this phone: marked «Последний вход» on the first screen. */
export type LastAuth = "google" | "email";

const KEY = "last_auth";

export function rememberAuth(store: Store, way: LastAuth): void {
  void store.setSetting(KEY, way).catch(() => {});
}

export async function readLastAuth(store: Store): Promise<LastAuth | null> {
  const v = await store.getSetting(KEY).catch(() => null);
  return v === "google" || v === "email" ? v : null;
}
