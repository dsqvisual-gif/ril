import { ACHIEVEMENT_ICONS } from "./achievement-icons";

/** An achievement's outline icon (Ionicons, as in the app), drawn in the current text colour. */
export function AchievementIcon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const inner = ACHIEVEMENT_ICONS[name] ?? ACHIEVEMENT_ICONS["trophy-outline"];
  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      width={size}
      height={size}
      className={className}
      aria-hidden
      // Static markup from the bundled Ionicons set, never user content.
      dangerouslySetInnerHTML={{ __html: inner }}
    />
  );
}
