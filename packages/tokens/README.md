# @kuntiwar/lane-tokens

Design tokens, the three built-in themes (`cobalt`, `ink`, `sand`) and the theme creator for **Lane**, the Growlane design system.

You normally do not install this directly — `@kuntiwar/lane-react` re-exports everything here.

```ts
import { themes, createTheme, createThemeFromBrand, auditTheme } from "@kuntiwar/lane-tokens";

// override only what you want to change
const acme = createTheme({ name: "acme", colors: { primary: "#B42318", primaryHover: "#912018" } });

// or derive a whole accessible theme from one brand color
const brand = createThemeFromBrand({ primary: "#7A3B3B", ai: "#0E7C86" });

// check text/background pairs against WCAG AA
auditTheme(brand).filter((r) => !r.pass);
```
