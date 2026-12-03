"use client";

import { useEffect } from "react";
import { AchievementIcon } from "./AchievementIcon";
import styles from "./AchievementToast.module.css";

type Props = {
  title: string;
  onClose: () => void;
  /** "error" shows a failure message instead of an unlocked achievement. */
  kind?: "achievement" | "error";
  /** Icon name of the unlocked achievement (Ionicons). */
  icon?: string;
};

export function AchievementToast({ title, onClose, kind = "achievement", icon }: Props) {
  const error = kind === "error";
  useEffect(() => {
    const t = setTimeout(onClose, 4200);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`${styles.toast} ${error ? styles.error : ""}`} role={error ? "alert" : "status"}>
      <span className={styles.badge}>{error ? "!" : <AchievementIcon name={icon ?? "trophy-outline"} size={22} />}</span>
      <div>
        <p className={styles.label}>{error ? "Не получилось" : "Новое достижение"}</p>
        <p className={styles.title}>{title}</p>
      </div>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">
        ×
      </button>
    </div>
  );
}
