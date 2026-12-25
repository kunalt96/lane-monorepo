import type { CSSProperties } from "react";

export type Breakpoint = "base" | "sm" | "md" | "lg" | "xl";

/** A plain value, or one value per breakpoint (mobile-first, like `{ base: 1, md: 3 }`). */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

const KEYS: Breakpoint[] = ["base", "sm", "md", "lg", "xl"];

function isResponsiveObject<T>(value: Responsive<T>): value is Partial<Record<Breakpoint, T>> {
  return typeof value === "object" && value !== null && KEYS.some((k) => k in (value as object));
}

/**
 * Turns a responsive prop into CSS custom properties (`--name`, `--name-sm`, ...).
 * Unset breakpoints are reset to `initial` so nested components never inherit a
 * parent's value; the stylesheet then falls back to the previous breakpoint.
 */
export function responsiveVars<T>(
  name: string,
  value: Responsive<T> | undefined,
  format: (v: T) => string = (v) => String(v),
): CSSProperties {
  const out: Record<string, string> = {};
  const byBreakpoint: Partial<Record<Breakpoint, T>> =
    value === undefined ? {} : isResponsiveObject(value) ? value : { base: value };
  for (const key of KEYS) {
    const v = byBreakpoint[key];
    out[key === "base" ? `--${name}` : `--${name}-${key}`] = v === undefined ? "initial" : format(v);
  }
  return out as CSSProperties;
}
