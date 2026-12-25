import { getContrastRatio, mix, parseHex, toHex } from "./color";
import { createTheme } from "./createTheme";
import { cobalt } from "./themes/cobalt";
import { sand } from "./themes/sand";
import type { Theme } from "./types";

export interface BrandInput {
  /** Main action color, as a hex string (e.g. "#7A3B3B"). */
  primary: string;
  /** Optional color for AI elements. Defaults to the built-in lagoon teal. */
  ai?: string;
  /** Theme name. Defaults to "brand". */
  name?: string;
  /** Which neutrals to start from. Defaults to "slate" (cobalt's cool neutrals). */
  neutrals?: "slate" | "sand";
}

const INK = "#101828";
const WHITE = "#FFFFFF";
const BLACK = "#000000";

function normalize(hex: string, label: string): string {
  const rgb = parseHex(hex);
  if (!rgb) throw new Error(`[lane] ${label} must be a hex color like "#2F4FD8", got ${JSON.stringify(hex)}`);
  return toHex(rgb[0], rgb[1], rgb[2]);
}

function bestOn(bg: string): string {
  return getContrastRatio(WHITE, bg) >= getContrastRatio(INK, bg) ? WHITE : INK;
}

/** Darken `color` until it reaches `target` contrast against `bg`. */
function darkenUntil(color: string, bg: string, target: number): string {
  for (let w = 0; w <= 0.9; w += 0.05) {
    const candidate = mix(color, BLACK, w);
    if (getContrastRatio(candidate, bg) >= target) return candidate;
  }
  return mix(color, BLACK, 0.9);
}

function hover(color: string): string {
  const isDark = getContrastRatio(WHITE, color) > 12;
  return isDark ? mix(color, WHITE, 0.12) : mix(color, BLACK, 0.16);
}

/**
 * Quick theme generator: give it one brand color and it derives hover, tint,
 * text-on-color, link and selection colors that meet WCAG AA.
 */
export function createThemeFromBrand(input: BrandInput): Theme {
  const base = input.neutrals === "sand" ? sand : cobalt;
  const primary = normalize(input.primary, "primary");
  const primaryTint = mix(primary, WHITE, 0.9);
  const onPrimaryTint = darkenUntil(primary, primaryTint, 4.5);
  const link = darkenUntil(primary, base.colors.surface, 4.5);

  const colors: Partial<Theme["colors"]> = {
    primary,
    primaryHover: hover(primary),
    onPrimary: bestOn(primary),
    primaryTint,
    onPrimaryTint,
    link,
    linkHover: hover(link),
    linkTint: primaryTint,
    selected: primaryTint,
    onSelected: onPrimaryTint,
    focusRing: link,
  };

  if (input.ai) {
    const ai = normalize(input.ai, "ai");
    const aiTint = mix(ai, WHITE, 0.9);
    colors.ai = ai;
    colors.onAi = bestOn(ai);
    colors.aiTint = aiTint;
    colors.onAiTint = darkenUntil(ai, aiTint, 4.5);
  }

  return createTheme({ name: input.name ?? "brand", colors }, base);
}
