import {
  createContext,
  useContext,
  useMemo,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { defaultTheme, themes, toCssVariables, type Theme, type ThemeName } from "@kuntiwar/lane-tokens";
import { buildCss } from "../styles";
import { cx } from "../utils/cx";

interface ThemeContextValue {
  theme: Theme;
  /** The theme as CSS custom properties; portals (Modal) re-apply these. */
  cssVars: CSSProperties;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** A built-in theme name ("cobalt" | "ink" | "sand") or a theme from `createTheme()`. Default: "cobalt". */
  theme?: Theme | ThemeName;
  /** Render the component stylesheet. Defaults to true for the outermost provider only. */
  injectStyles?: boolean;
  children?: ReactNode;
}

function resolveTheme(theme: ThemeProviderProps["theme"]): Theme {
  if (!theme) return defaultTheme;
  if (typeof theme === "string") {
    const found = themes[theme];
    if (!found) {
      console.warn(`[lane] Unknown theme "${theme}". Falling back to "${defaultTheme.name}".`);
      return defaultTheme;
    }
    return found;
  }
  return theme;
}

/** Wrap your app (or any subtree) in this. Nest providers to theme part of the page differently. */
export function ThemeProvider({ theme, injectStyles, className, style, children, ...rest }: ThemeProviderProps) {
  const parent = useContext(ThemeContext);
  const resolved = resolveTheme(theme);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: resolved, cssVars: toCssVariables(resolved) as CSSProperties }),
    [resolved],
  );
  const css = useMemo(() => buildCss(resolved), [resolved]);
  const shouldInject = injectStyles ?? parent === null;

  return (
    <ThemeContext.Provider value={value}>
      {shouldInject ? <style data-lane-styles="" dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div
        {...rest}
        className={cx("lane-root", className)}
        data-lane-theme={resolved.name}
        style={{ ...value.cssVars, ...style }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("[lane] Lane components must be rendered inside <ThemeProvider>.");
  }
  return ctx;
}
