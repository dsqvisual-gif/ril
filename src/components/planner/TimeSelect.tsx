"use client";

import styles from "./TimeSelect.module.css";

const HOURS = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0"));
const MINUTES = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

/** The next full hour, "15:00" — what a new time starts from. */
export function nextFullHour(now = new Date()): string {
  return `${String((now.getHours() + 1) % 24).padStart(2, "0")}:00`;
}

/**
 * Hours and minutes as two lists. Minutes go 00, 05 … 55, so phones open them on :00
 * instead of the current minute (a plain time field started at "14:11").
 */
export function TimeSelect({ value, onChange, id }: { value: string; onChange: (time: string) => void; id?: string }) {
  const [h, m] = (value || nextFullHour()).split(":");
  // A time saved earlier with an odd minute stays selectable.
  const minutes = MINUTES.includes(m) ? MINUTES : [...MINUTES, m].sort();
  return (
    <div className={styles.row}>
      <select id={id} className={styles.select} value={h} onChange={(e) => onChange(`${e.target.value}:${m}`)} aria-label="Часы">
        {HOURS.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
      <span className={styles.colon}>:</span>
      <select className={styles.select} value={m} onChange={(e) => onChange(`${h}:${e.target.value}`)} aria-label="Минуты">
        {minutes.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
      <div className={styles.quick}>
        {["09:00", "12:00", "15:00", "19:00"].map((t) => (
          <button key={t} type="button" className={value === t ? styles.on : undefined} onClick={() => onChange(t)}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
