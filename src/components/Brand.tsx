import Link from "next/link";
import { LOGO_VIEWBOX, MARK_PATH, MARK_VIEWBOX, WORD_PATH } from "./brand-paths";
import styles from "./Brand.module.css";

type Props = {
  href: string;
  className?: string;
  /** The calendar mark only, without the lettering: used in the app header. */
  mark?: boolean;
};

/** The mark in the theme's accent, the lettering in the text colour — works on every theme. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} role="img" aria-label="Uspeyka">
      <path fill="var(--accent)" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export function Brand({ href, className, mark = false }: Props) {
  return (
    <Link href={href} className={`${styles.link} ${className ?? ""}`} aria-label="Uspeyka — на главную">
      {mark ? (
        <LogoMark className={styles.mark} />
      ) : (
        <svg viewBox={LOGO_VIEWBOX} className={styles.logo} role="img" aria-label="Uspeyka">
          <path fill="var(--accent)" fillRule="evenodd" d={MARK_PATH} />
          <path fill="var(--ink)" fillRule="evenodd" d={WORD_PATH} />
        </svg>
      )}
    </Link>
  );
}
