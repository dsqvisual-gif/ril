"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { googleSignInAction } from "@/lib/actions/google";
import { readLastAuth, rememberAuth, type LastAuth } from "@/lib/last-auth";
import { GoogleG } from "@/components/GoogleG";
import styles from "./AuthChoices.module.css";

/** Start page sign-in: Google, email, a new account — the way used last time is marked. */
export function AuthChoices({ google, tone = "page" }: { google: boolean; tone?: "page" | "night" }) {
  // Read from this device after hydration; the server knows nothing about it.
  const last = useSyncExternalStore<LastAuth | null>(noop, readLastAuth, () => null);
  const badge = <span className={styles.badge}>Последний вход</span>;

  return (
    <div className={`${styles.list} ${tone === "night" ? styles.night : ""}`}>
      {google ? (
        <form action={googleSignInAction} onSubmit={() => rememberAuth("google")}>
          <input type="hidden" name="from" value="/" />
          <GoogleSubmit />
          {last === "google" ? badge : null}
        </form>
      ) : null}
      <div className={styles.slot}>
        <Link href="/login" className={`${styles.btn} ${styles.dark}`}>
          <svg viewBox="0 0 24 24" aria-hidden className={styles.icon}>
            <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
            <path d="m4.5 7 7.5 6 7.5-6" />
          </svg>
          Продолжить с почтой
        </Link>
        {last === "email" ? badge : null}
      </div>
      <Link href="/register" className={styles.link}>
        Создать аккаунт
      </Link>
    </div>
  );
}

const noop = () => () => {};

function GoogleSubmit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={`${styles.btn} ${styles.light}`} disabled={pending}>
      <GoogleG size={20} />
      {pending ? "Переходим в Google…" : "Продолжить с Google"}
    </button>
  );
}
