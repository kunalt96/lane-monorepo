import type { Theme } from "./types";

/** Everything that is shared by all built-in themes (everything except colors and name). */
export const baseTokens: Omit<Theme, "name" | "colors"> = {
  typography: {
    fontFamily: {
      sans: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: 'ui-monospace, "SF Mono", "Geist Mono", "JetBrains Mono", Menlo, Consolas, monospace',
    },
    styles: {
      displayLg: { fontFamily: "sans", fontSize: 36, fontWeight: 600, lineHeight: 42, letterSpacing: -0.72 },
      displayLgMobile: { fontFamily: "sans", fontSize: 28, fontWeight: 600, lineHeight: 34, letterSpacing: -0.56 },
      headlineLg: { fontFamily: "sans", fontSize: 24, fontWeight: 600, lineHeight: 30, letterSpacing: -0.48 },
      headlineMd: { fontFamily: "sans", fontSize: 18, fontWeight: 600, lineHeight: 24, letterSpacing: -0.24 },
      titleSm: { fontFamily: "sans", fontSize: 15, fontWeight: 600, lineHeight: 20, letterSpacing: -0.1 },
      bodyMd: { fontFamily: "sans", fontSize: 14, fontWeight: 400, lineHeight: 21, letterSpacing: 0 },
      bodySm: { fontFamily: "sans", fontSize: 13, fontWeight: 400, lineHeight: 19.5, letterSpacing: 0 },
      labelLg: { fontFamily: "sans", fontSize: 14, fontWeight: 500, lineHeight: 20, letterSpacing: 0 },
      labelMd: { fontFamily: "sans", fontSize: 13, fontWeight: 500, lineHeight: 18, letterSpacing: 0 },
      labelSm: { fontFamily: "sans", fontSize: 12, fontWeight: 500, lineHeight: 16, letterSpacing: 0.1 },
      monoSm: { fontFamily: "mono", fontSize: 12, fontWeight: 400, lineHeight: 18, letterSpacing: 0 },
    },
  },
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 },
  radius: { control: 4, card: 8, modal: 8 },
  shadow: {
    floating: "0 4px 16px rgba(16, 24, 40, 0.06), 0 1px 3px rgba(16, 24, 40, 0.04)",
  },
  motion: {
    stateDuration: 150,
    enterDuration: 200,
    exitDuration: 150,
    stateEasing: "ease-out",
    enterEasing: "cubic-bezier(0.16, 1, 0.3, 1)",
    exitEasing: "ease-in",
  },
  zIndex: { sticky: 100, overlay: 1000, modal: 1010, toast: 1100 },
  breakpoints: { sm: 640, md: 768, lg: 1024, xl: 1280 },
};
