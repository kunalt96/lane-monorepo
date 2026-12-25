export type ThemeName = "cobalt" | "ink" | "sand";

/** Keys of the 4px spacing scale: key N = N × 4px. */
export type SpaceKey = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;

export const SPACE_KEYS: readonly SpaceKey[] = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];

export interface ColorTokens {
  /** App background. */
  canvas: string;
  /** Cards, modals, navbar, inputs. */
  surface: string;
  surfaceSubtle: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;

  onSurface: string;
  onSurfaceSecondary: string;
  onSurfaceMuted: string;

  /** Primary action color (buttons). */
  primary: string;
  primaryHover: string;
  onPrimary: string;
  primaryTint: string;
  onPrimaryTint: string;

  /** Text links. Equals `primary` in themes where primary is a hue. */
  link: string;
  linkHover: string;
  linkTint: string;

  /** Selected nav item / selected control background and text. */
  selected: string;
  onSelected: string;

  focusRing: string;

  /** Reserved for AI-generated content only. */
  ai: string;
  onAi: string;
  aiTint: string;
  onAiTint: string;

  success: string;
  onSuccess: string;
  successTint: string;
  onSuccessTint: string;
  warning: string;
  onWarning: string;
  warningTint: string;
  onWarningTint: string;
  error: string;
  onError: string;
  errorTint: string;
  onErrorTint: string;

  /** Scrim behind modals and drawers. */
  overlay: string;
}

export type TextStyleName =
  | "displayLg"
  | "displayLgMobile"
  | "headlineLg"
  | "headlineMd"
  | "titleSm"
  | "bodyMd"
  | "bodySm"
  | "labelLg"
  | "labelMd"
  | "labelSm"
  | "monoSm";

/** All sizes are unitless pixel numbers so they work on web and React Native. */
export interface TextStyle {
  fontFamily: "sans" | "mono";
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
}

export interface Theme {
  name: string;
  colors: ColorTokens;
  typography: {
    fontFamily: { sans: string; mono: string };
    styles: Record<TextStyleName, TextStyle>;
  };
  space: Record<SpaceKey, number>;
  radius: { control: number; card: number; modal: number };
  shadow: { floating: string };
  motion: {
    stateDuration: number;
    enterDuration: number;
    exitDuration: number;
    stateEasing: string;
    enterEasing: string;
    exitEasing: string;
  };
  zIndex: { sticky: number; overlay: number; modal: number; toast: number };
  breakpoints: { sm: number; md: number; lg: number; xl: number };
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
