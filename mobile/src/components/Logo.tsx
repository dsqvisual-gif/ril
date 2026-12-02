import Svg, { Path } from "react-native-svg";
import { LOGO_VIEWBOX, MARK_PATH, MARK_VIEWBOX, WORD_PATH } from "./brand-paths";

const [, , LW, LH] = LOGO_VIEWBOX.split(" ").map(Number);

/** The calendar mark, in the given colour (the theme's accent by default at the call site). */
export function LogoMark({ size = 40, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox={MARK_VIEWBOX} accessibilityLabel="Uspeyka">
      <Path d={MARK_PATH} fill={color} fillRule="evenodd" />
    </Svg>
  );
}

/** Mark and USPEYKA lettering: the mark in the accent, the letters in the text colour. */
export function Logo({ height = 26, mark, ink }: { height?: number; mark: string; ink: string }) {
  return (
    <Svg width={(height * LW) / LH} height={height} viewBox={LOGO_VIEWBOX} accessibilityLabel="Uspeyka">
      <Path d={MARK_PATH} fill={mark} fillRule="evenodd" />
      <Path d={WORD_PATH} fill={ink} fillRule="evenodd" />
    </Svg>
  );
}
