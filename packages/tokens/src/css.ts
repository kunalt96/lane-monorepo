import type { SpaceKey, TextStyleName, Theme } from "./types";

export function kebab(input: string): string {
  return input.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

/**
 * Flattens a theme into CSS custom properties, all prefixed with `--lane-`.
 * e.g. colors.onSurface -> --lane-color-on-surface
 */
export function toCssVariables(theme: Theme): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(theme.colors)) {
    vars[`--lane-color-${kebab(key)}`] = value;
  }
  for (const [key, value] of Object.entries(theme.space)) {
    vars[`--lane-space-${key}`] = `${value}px`;
  }
  vars["--lane-radius-control"] = `${theme.radius.control}px`;
  vars["--lane-radius-card"] = `${theme.radius.card}px`;
  vars["--lane-radius-modal"] = `${theme.radius.modal}px`;
  vars["--lane-shadow-floating"] = theme.shadow.floating;
  vars["--lane-font-sans"] = theme.typography.fontFamily.sans;
  vars["--lane-font-mono"] = theme.typography.fontFamily.mono;
  vars["--lane-duration-state"] = `${theme.motion.stateDuration}ms`;
  vars["--lane-duration-enter"] = `${theme.motion.enterDuration}ms`;
  vars["--lane-duration-exit"] = `${theme.motion.exitDuration}ms`;
  vars["--lane-ease-state"] = theme.motion.stateEasing;
  vars["--lane-ease-enter"] = theme.motion.enterEasing;
  vars["--lane-ease-exit"] = theme.motion.exitEasing;
  for (const [key, value] of Object.entries(theme.zIndex)) {
    vars[`--lane-z-${kebab(key)}`] = String(value);
  }
  return vars;
}

/** The same variables as a ready-to-paste CSS rule, e.g. for a global stylesheet. */
export function toCssText(theme: Theme, selector = ":root"): string {
  const body = Object.entries(toCssVariables(theme))
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `${selector} {\n${body}\n}\n`;
}

/** A text style as CSS-ready values (px strings), handy for custom components. */
export function getTextStyle(theme: Theme, name: TextStyleName) {
  const s = theme.typography.styles[name];
  return {
    fontFamily: theme.typography.fontFamily[s.fontFamily],
    fontSize: `${s.fontSize}px`,
    fontWeight: s.fontWeight,
    lineHeight: `${s.lineHeight}px`,
    letterSpacing: `${s.letterSpacing}px`,
  };
}

export function space(theme: Theme, key: SpaceKey): number {
  return theme.space[key];
}
