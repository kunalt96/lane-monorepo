---
name: "Growlane Design System"
description: "A calm, confident light-theme design system for Growlane's suite of AI-native web and mobile applications, built on cool slate neutrals, cobalt actions, and lagoon teal AI accents."
---

## Overview

Growlane is a suite of AI-native web and mobile applications designed for clarity, precision, and quiet confidence. The interface pairs cool slate neutrals and generous whitespace with hairline borders, crisp 4px/8px geometry, and restrained color discipline. Cobalt blue anchors human-initiated primary actions and selection, while lagoon teal is reserved exclusively for AI-generated content, citations, and assistant controls.

The visual language follows a **Minimalist Corporate / Modern** direction: flat, border-defined surfaces, strict typographic hierarchy, and zero ornamental clutter.

### Do's and Don'ts

- **Do** use cool slate neutrals (`#F6F7F9` canvas, `#FFFFFF` surfaces, `#E1E4EA` hairline borders) to separate content through whitespace and 1px lines.
- **Do** reserve lagoon teal (`#0E7C86` and `#E3F2F3`) exclusively for AI-native elements (AI labels, streaming indicators, source chips, prompt focus, and feedback controls).
- **Do** pair every status color with both an icon and a text label.
- **Do** use `4px` radius for controls (buttons, inputs, badges, chips, avatars) and `8px` radius for containment (cards, modals, menus, toasts).
- **Don't** use gradients, glows, glassmorphism (`backdrop-blur`), or drop shadows on static cards.
- **Don't** use pill shapes (`rounded-full` / `9999px`) anywhere in the system—including badges, chips, switches, or avatars.
- **Don't** use purple hues or sparkle/magic icons for AI features.

## Colors

The palette is anchored in cool slate neutrals with high-contrast ink typography (`#101828`) and calm secondary copy (`#475467`).

- **Cobalt Primary (`#2F4FD8`):** Used for primary buttons, text links, active navigation indicators, focus rings, and selected control states. Hover deepens to `#2740B3`; subtle selection tint uses `#E8ECFB`.
- **Lagoon Teal AI (`#0E7C86`):** Reserved strictly for AI-generated labels, streaming cursors, source citation chips, prompt input accents, and AI feedback states. Subtle AI surface tint uses `#E3F2F3`.
- **Muted Status Colors:** Functional semantic tones for success, warning, and error states, always paired with a leading icon and concise text label.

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
  primary: "#2F4FD8"
  primary-hover: "#2740B3"
  on-primary: "#FFFFFF"
  primary-tint: "#E8ECFB"
  on-primary-tint: "#1E359E"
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

Growlane uses **Inter** (substituting for San Francisco / system UI sans on web rendering) across all interface headings, body copy, and controls, paired with **Geist Mono** for code snippets, model identifiers, and tabular technical metadata. Headings are tight and confident (`1.2` line height, negative tracking), while body copy maintains a calm `1.5` line height.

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

A strict **4px spacing scale** governs all internal component padding, stack gaps, and page gutters. Desktop web layouts use a persistent `240px` left sidebar and `56px` top navbar over a `#F6F7F9` canvas, with a 12-column fluid grid (`24px` gutters and `24px–32px` page padding). Mobile layouts collapse to a single-column `16px` padded stack with a `56px` top bar and `64px` bottom navigation bar.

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

Depth is communicated through **hairline 1px borders** (`#E1E4EA`) and subtle surface contrast (`#FFFFFF` cards sitting on the `#F6F7F9` canvas). Static cards, sidebars, and inputs never use drop shadows. Only floating overlays—modals, dropdown menus, and toasts—use a very soft, restrained shadow (`0 4px 16px rgba(16, 24, 40, 0.06), 0 1px 3px rgba(16, 24, 40, 0.04)`) paired with a `1px` `#E1E4EA` border. No glassmorphism or backdrop blur is permitted.

## Shapes

All corners are crisp and architectural. **Pill shapes are prohibited.** Interactive controls (buttons, inputs, selects, checkboxes, switches, badges, source chips, and avatars) use `4px` radius. Containment surfaces (cards, modals, dropdown menus, and toasts) use `8px` radius.

```yaml
rounded:
  control: 4px
  DEFAULT: 8px
  card: 8px
  modal: 8px
```

## Motion & Micro-interaction

Transitions are calm, linear-to-out fades lasting **150ms to 200ms**, with zero spring or bounce curves. Interactive hover and focus transitions complete in `150ms`. Floating surfaces (modals, menus, toasts) fade in over `200ms`. Respect `prefers-reduced-motion` by disabling non-essential transitions.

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

- **Tone of voice:** Calm, direct, and matter-of-fact. State outcomes plainly without hype or exclamation marks (e.g., "3 workflows completed" rather than "Awesome! Everything ran smoothly!").
- **Capitalisation:** Sentence case for all headings, navigation items, button labels, badges, and table headers.
- **Button and action labels:** Concise verb-noun phrases (`Create workflow`, `Export CSV`, `Retry sync`).
- **AI transparency:** Every AI-generated summary or response carries an explicit `AI-generated` label in lagoon teal, clickable source chips, and binary thumbs feedback.
- **Numbers and timestamps:** Use `tabular-nums` for all metrics, latency figures, token counts, and timestamps.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Ai Components** → `@components/ai-components.html` — `ai-components-default`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
