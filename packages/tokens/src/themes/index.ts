import type { Theme, ThemeName } from "../types";
import { cobalt } from "./cobalt";
import { ink } from "./ink";
import { sand } from "./sand";

export { cobalt, ink, sand };

export const themes: Record<ThemeName, Theme> = { cobalt, ink, sand };

export const defaultTheme: Theme = cobalt;
