import { createContext, useContext } from "react";
import type { Theme, ThemeName } from "@kuntiwar/lane-react";

export interface DocsContextValue {
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
  /** A theme made in the theme creator and applied to the whole site, or null. */
  customTheme: Theme | null;
  setCustomTheme: (theme: Theme | null) => void;
}

export const DocsContext = createContext<DocsContextValue | null>(null);

export function useDocs(): DocsContextValue {
  const ctx = useContext(DocsContext);
  if (!ctx) throw new Error("useDocs must be used inside <App>");
  return ctx;
}
