import { cobalt } from "./themes/cobalt";
import type { DeepPartial, Theme } from "./types";

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function deepMerge<T>(base: T, patch: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(patch)) {
    return (patch === undefined ? base : patch) as T;
  }
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(patch)) {
    const value = patch[key];
    if (value === undefined) continue;
    out[key] = key in base ? deepMerge(base[key], value) : value;
  }
  return out as T;
}

const COLOR_RE =
  /^(#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})|rgba?\(|hsla?\(|hwb\(|lab\(|lch\(|oklab\(|oklch\(|color\(|transparent$|currentColor$)/i;

function validateTheme(theme: Theme): void {
  for (const [key, value] of Object.entries(theme.colors)) {
    if (typeof value !== "string" || !COLOR_RE.test(value.trim())) {
      throw new Error(`[lane] Invalid color for "colors.${key}": ${JSON.stringify(value)}`);
    }
  }
  const numeric: Array<[string, Record<string, number>]> = [
    ["space", theme.space],
    ["radius", theme.radius],
    ["breakpoints", theme.breakpoints],
    ["zIndex", theme.zIndex],
  ];
  for (const [group, values] of numeric) {
    for (const [key, value] of Object.entries(values)) {
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        throw new Error(`[lane] "${group}.${key}" must be a non-negative number, got ${JSON.stringify(value)}`);
      }
    }
  }
}

/**
 * The theme creator. Pass only what you want to change; everything else is
 * inherited from `base` (the cobalt theme by default).
 *
 * @example
 * const brand = createTheme({ name: "acme", colors: { primary: "#B42318", primaryHover: "#912018" } });
 */
export function createTheme(overrides: DeepPartial<Theme> = {}, base: Theme = cobalt): Theme {
  const merged = deepMerge(base, overrides);
  const theme: Theme = { ...merged, name: overrides.name ?? `${base.name}-custom` };
  validateTheme(theme);
  return theme;
}
