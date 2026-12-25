import { getContrastRatio } from "./color";
import type { Theme } from "./types";

export interface AuditResult {
  /** e.g. "onPrimary on primary" */
  pair: string;
  foreground: string;
  background: string;
  ratio: number;
  required: number;
  pass: boolean;
}

const PAIRS: Array<[fg: string, bg: string]> = [
  ["onSurface", "canvas"],
  ["onSurface", "surface"],
  ["onSurfaceSecondary", "surface"],
  ["onSurfaceMuted", "surface"],
  ["onPrimary", "primary"],
  ["onPrimaryTint", "primaryTint"],
  ["link", "surface"],
  ["onSelected", "selected"],
  ["onAi", "ai"],
  ["onAiTint", "aiTint"],
  ["onSuccess", "success"],
  ["onSuccessTint", "successTint"],
  ["onWarning", "warning"],
  ["onWarningTint", "warningTint"],
  ["onError", "error"],
  ["onErrorTint", "errorTint"],
];

/**
 * Checks the text/background pairs of a theme against WCAG AA (4.5:1 for text).
 * Only hex colors can be checked; other color formats are skipped.
 */
export function auditTheme(theme: Theme, required = 4.5): AuditResult[] {
  const colors = theme.colors as unknown as Record<string, string>;
  const results: AuditResult[] = [];
  for (const [fg, bg] of PAIRS) {
    const foreground = colors[fg];
    const background = colors[bg];
    if (!foreground || !background) continue;
    const ratio = getContrastRatio(foreground, background);
    if (Number.isNaN(ratio)) continue;
    results.push({
      pair: `${fg} on ${bg}`,
      foreground,
      background,
      ratio: Math.round(ratio * 100) / 100,
      required,
      pass: ratio >= required,
    });
  }
  return results;
}
