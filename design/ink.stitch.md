---
name: "Growlane Design System (Ink Buttons)"
description: "Alternative Growlane direction using near-black ink (#101828) for primary buttons and controls, reserving cobalt (#2F4FD8) exclusively for links and focus rings."
---

## Overview

This variation of the Growlane design system shifts primary interactive emphasis from cobalt blue to **near-black ink (`#101828`)**, creating a calmer, more editorial monochrome control layer. **Cobalt (`#2F4FD8`)** is reserved strictly for text links, active navigation indicators, and keyboard focus rings, while **lagoon teal (`#0E7C86`)** remains dedicated to AI-native elements.

### Do's and Don'ts

- **Do** use near-black ink (`#101828`) for primary buttons, active toggles, and primary CTAs.
- **Do** reserve cobalt (`#2F4FD8`) exclusively for text links, active tab/sidebar text, and focus rings.
- **Do** reserve lagoon teal (`#0E7C86` and `#E3F2F3`) exclusively for AI-generated labels, streaming indicators, source chips, and prompt controls.
- **Don't** use gradients, glows, glassmorphism (`backdrop-blur`), pill shapes (`rounded-full`), purple hues, or sparkle icons.

## Colors

Cool slate neutrals (`#F6F7F9` canvas, `#FFFFFF` surfaces, `#E1E4EA` hairline borders) are paired with near-black ink primary buttons and cobalt links.

```yaml
colors:
  canvas: "#F6F7F9"
  surface: "#FFFFFF"
  surface-subtle: "#F9FAFB"
  surface-muted: "#F2F4F7"
  border: "#E1E4EA"
  border-strong: "#CBD1DC"
  on-surface: "#101828"
  on-surface-secondary: "#475467"
  on-surface-muted: "#667085"
  primary: "#101828"
  primary-hover: "#1D2939"
  on-primary: "#FFFFFF"
  primary-tint: "#F2F4F7"
  on-primary-tint: "#101828"
  link: "#2F4FD8"
  link-hover: "#2740B3"
  link-tint: "#E8ECFB"
  ai: "#0E7C86"
  on-ai: "#FFFFFF"
  ai-tint: "#E3F2F3"
  on-ai-tint: "#08565D"
  success: "#166534"
  on-success: "#FFFFFF"
  success-tint: "#ECFDF3"
  on-success-tint: "#166534"
  warning: "#9A3412"
  on-warning: "#FFFFFF"
  warning-tint: "#FFF7ED"
  on-warning-tint: "#9A3412"
  error: "#B42318"
  on-error: "#FFFFFF"
  error-tint: "#FEF3F2"
  on-error-tint: "#B42318"
```

## Typography

**Inter** (substituting for San Francisco / system UI sans) is used across all UI headings, body copy, and controls, paired with **Geist Mono** for code and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.72px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.56px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.48px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.24px
  title-sm:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19.5px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Strict 4px spacing scale across web (240px sidebar, 56px top bar) and mobile (16px gutters, 64px bottom nav).

```yaml
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
```

## Elevation & Depth

Hairline 1px borders (`#E1E4EA`) define static cards and navigation. Only floating overlays (modals, menus, toasts) carry a soft shadow.

## Shapes

4px radius for controls (`control`), 8px radius for cards, modals, and menus (`card`, `modal`). No pill shapes.

```yaml
rounded:
  control: 4px
  DEFAULT: 8px
  card: 8px
  modal: 8px
```

## Motion & Micro-interaction

Calm 150ms–200ms ease-out fades with zero bounce.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-in
```

## Voice & Content Strategy

Calm, matter-of-fact sentence case copy with `tabular-nums` for all metrics and timestamps.

## Components

- `components/button.html`
- `components/input-field.html`
- `components/card.html`
- `components/tabs.html`
- `components/modal.html`
- `components/ai-components.html`
