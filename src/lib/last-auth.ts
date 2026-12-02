/** Which way the person signed in last time on this device: shown as «Последний вход» on the start page. */
export type LastAuth = "google" | "email" | "apple";

const KEY = "uspeyka.lastAuth";

export function rememberAuth(way: LastAuth) {
  try {
    localStorage.setItem(KEY, way);
  } catch {
    // Private mode: nothing to remember.
  }
}

export function readLastAuth(): LastAuth | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "google" || v === "email" || v === "apple" ? v : null;
  } catch {
    return null;
  }
}
