---
name: "Lane — the Growlane Design System"
description: "A calm, cool-toned, accessible light-theme design system for Growlane's AI-native web and mobile apps: slate neutrals, cobalt actions, lagoon-teal AI accents, 4px/8px geometry, no pills, no gradients. Ships as the npm library @kuntiwar/lane-react with three themes (cobalt, ink, sand)."
---

# Lane — design specification

This file is the source of truth for how Growlane products look and behave. Use it to design new screens (Google Stitch, Figma, a coding agent) so they match the shipped library `@kuntiwar/lane-react`. Token names below are the exact names used in code.

## 1. Overview

Growlane builds AI-native products (clinic, relationship, kitchen, vault, repo, error-tracking, browser, reply tools). The interface should feel **simple, sophisticated and calm**: whitespace and hairlines do the work, color is rare and purposeful, and AI is always visibly labeled.

**Principles**

1. **Quiet confidence.** Flat, border-defined surfaces. No ornament.
2. **Color has a job.** Cobalt = a human acts. Teal = the AI speaks. Status colors = system state. Nothing else is colored.
3. **AI is transparent.** Every AI output carries an `AI-generated` label, its sources, and a way to give feedback.
4. **Accessible by default.** WCAG AA (4.5:1 text), visible focus, full keyboard support, reduced-motion respected.
5. **One system, many products.** Products differ by name, logo and content, not by restyling components.

**Do**

- Separate content with whitespace and 1px lines (`border`), not shadows.
- Pair every status color with an icon **and** a text label.
- Use `4px` radius for controls and `8px` for containers.
- Use `tabular-nums` for metrics, token counts, latency and timestamps.

**Don't**

- No gradients, glows, glassmorphism or backdrop blur.
- No pill shapes anywhere (buttons, badges, chips, tabs, switches, avatars are all rectangles with 4px corners).
- No purple, no sparkle/magic icons for AI.
- No shadows on static cards, inputs or sidebars.

## 2. Themes

One structure, three palettes. Only color values (and the floating shadow tint in `sand`) change between themes; geometry, type and motion are identical. Cobalt is the default.

| Theme | Character | Primary button | Links, selection, focus |
| --- | --- | --- | --- |
| `cobalt` (default) | Cool slate neutrals, blue actions | Cobalt `#2F4FD8` | Cobalt |
| `ink` | Monochrome, editorial | Ink `#101828` | Cobalt `#2F4FD8` |
| `sand` | Warmer, softer ground | Cobalt `#2F4FD8` | Cobalt |

Reference exports from Stitch and screenshots live in `design/`.

## 3. Colors

Token → value. `Cobalt` is the base; `Ink` and `Sand` list only what differs.

```yaml
colors:            # token                  cobalt (default)
  canvas:               "#F6F7F9"   # app background          (sand: #F7F5F0)
  surface:              "#FFFFFF"   # cards, modals, navbar, inputs
  surface-subtle:       "#F9FAFB"   # (sand: #FAF8F4)
  surface-muted:        "#F2F4F7"   # hover fills, disabled   (sand: #EFECE4)
  border:               "#E1E4EA"   # hairlines               (sand: #E4DFD5)
  border-strong:        "#CBD1DC"   # input borders           (sand: #CFC8BA)
  on-surface:           "#101828"   # headings, body          (sand: #1C1917)
  on-surface-secondary: "#475467"   # supporting text         (sand: #57534E)
  on-surface-muted:     "#667085"   # placeholders, captions  (sand: #716A65)

  primary:              "#2F4FD8"   # primary buttons         (ink: #101828)
  primary-hover:        "#2740B3"   #                         (ink: #1D2939)
  on-primary:           "#FFFFFF"
  primary-tint:         "#E8ECFB"   #                         (ink: #F2F4F7)
  on-primary-tint:      "#1E359E"   #                         (ink: #101828)

  link:                 "#2F4FD8"   # text links
  link-hover:           "#2740B3"
  link-tint:            "#E8ECFB"
  selected:             "#E8ECFB"   # active nav item / selected row
  on-selected:          "#1E359E"   #                         (ink: #2F4FD8)
  focus-ring:           "#2F4FD8"   # 2px outline, 2px offset

  ai:                   "#0E7C86"   # AI ONLY: labels, streaming, citations, prompt actions
  on-ai:                "#FFFFFF"
  ai-tint:              "#E3F2F3"
  on-ai-tint:           "#08565D"

  success:              "#166534"   # tint #ECFDF3, text on tint #166534
  warning:              "#9A3412"   # tint #FFF7ED, text on tint #9A3412
  error:                "#B42318"   # tint #FEF3F2, text on tint #B42318
  on-success: "#FFFFFF"
  on-warning: "#FFFFFF"
  on-error:   "#FFFFFF"
  overlay:              "rgba(16, 24, 40, 0.40)"   # sand: rgba(28, 25, 23, 0.40)
```

All text/background pairs above pass WCAG AA. `auditTheme(theme)` re-checks any custom theme.

**Usage rules**

- Page background `canvas`; every container sits on it as `surface` with a 1px `border`.
- One primary button per view. Secondary = `surface` + `border-strong`. Ghost for tertiary.
- Selected nav/tab text uses `on-selected` on `selected`.
- Teal is **never** used for ordinary actions or decoration.

## 4. Typography

Font stack: **San Francisco / system UI** on Apple devices, **Inter** elsewhere (load `@fontsource/inter` 400/500/600), then Segoe UI, Roboto. Code, model names and technical metadata use **Geist Mono** (falls back to SF Mono, Menlo, Consolas). Claude's own typefaces are not available; Inter is the closest free match to the intended feel.

Headings are tight (negative tracking); body is calm (1.5 line height). Weights: 400 body, 500 labels, 600 headings.

```yaml
typography:   # size / line-height / weight / letter-spacing (px)
  display-lg:        { size: 36, line: 42,   weight: 600, tracking: -0.72 }
  display-lg-mobile: { size: 28, line: 34,   weight: 600, tracking: -0.56 }
  headline-lg:       { size: 24, line: 30,   weight: 600, tracking: -0.48 }
  headline-md:       { size: 18, line: 24,   weight: 600, tracking: -0.24 }
  title-sm:          { size: 15, line: 20,   weight: 600, tracking: -0.1 }
  body-md:           { size: 14, line: 21,   weight: 400, tracking: 0 }
  body-sm:           { size: 13, line: 19.5, weight: 400, tracking: 0 }
  label-lg:          { size: 14, line: 20,   weight: 500, tracking: 0 }
  label-md:          { size: 13, line: 18,   weight: 500, tracking: 0 }
  label-sm:          { size: 12, line: 16,   weight: 500, tracking: 0.1 }
  mono-sm:           { size: 12, line: 18,   weight: 400, tracking: 0, family: mono }
```

Sentence case everywhere: headings, nav, buttons, badges, table headers.

## 5. Spacing, layout, shape, depth, motion

**Spacing** is a 4px scale; key N = N × 4px: `1:4 · 2:8 · 3:12 · 4:16 · 5:20 · 6:24 · 8:32 · 10:40 · 12:48 · 16:64`. CSS: `var(--lane-space-4)`.

**Layout.** Desktop: persistent `240px` left sidebar + `56px` top navbar on the `canvas`; content in a `Container` with 24–32px page padding; 12-column grid with 24px gutters. Mobile: single column with 16px padding, 56px top bar and a 64px bottom navigation bar.

**Breakpoints** (min-width): `sm 640 · md 768 · lg 1024 · xl 1280`. Container max widths follow them.

**Shape.** Controls (buttons, inputs, selects, checkboxes, switches, badges, chips, avatars) `4px`. Containers (cards, modals, menus, toasts) `8px`. Drawers are square.

**Depth.** Static surfaces use a 1px `border` and the surface-vs-canvas contrast only. Floating layers (modal, menu, toast) get one soft shadow plus the border: `0 4px 16px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.04)` (`--lane-shadow-floating`).

**Motion.** Calm and linear-to-out. State changes (hover, focus, press) `150ms ease-out`; surfaces enter in `200ms cubic-bezier(0.16, 1, 0.3, 1)` and leave in `150ms ease-in`. No spring or bounce. Honor `prefers-reduced-motion`.

## 6. Components in the library

Shipped in `@kuntiwar/lane-react`. Import everything from the one package.

**Button** — `variant`: primary (theme action color) · secondary (surface, strong border) · ghost · danger. `size`: sm 32px · md 40px · lg 48px. Props: `loading` (spinner + label, disabled), `leftIcon`, `rightIcon`, `iconOnly` (square, needs `aria-label`), `fullWidth`. Disabled = muted fill with muted text. Focus = 2px focus-ring outline, 2px offset.

**Card** (`Card`, `CardHeader`, `CardBody`, `CardFooter`) — surface + 1px border + 8px radius, no shadow. `variant`: default · subtle. `padding`: none · sm 16 · md 20 · lg 24. `interactive` adds hover (stronger border, subtle fill) and a focus ring; render with `as="a"` or `as="button"`. Header: `title` (title-sm), `description` (body-sm, secondary), `action` slot (badge/button). Footer has a top hairline.

**Modal** — `variant`: standard · alert (destructive confirmation: alertdialog, error-tint icon, does not close on scrim click) · drawer (right side, 420px, square). `size`: sm 400 · md 520 · lg 720. Title (headline-md), description, body, footer bar (right-aligned buttons on `surface-subtle`, stacked on mobile). Scrim = `overlay`. Traps focus, closes on Escape, locks page scroll, restores focus.

**Navbar** — 56px, `surface`, bottom hairline. Brand (logo tile + name), optional breadcrumb ("/ Core workspace"), items (selected = `selected`/`on-selected`, `aria-current="page"`), right-aligned actions. Collapses to a menu button below `md`. `sticky` option; `linkComponent` for router links.

**Container** — centered, `size` sm 640 · md 768 · lg 1024 · xl 1280 · full; page padding 16 / 24 / 32px.

**Stack** — flex layout: `direction` (responsive), `gap` (spacing key), `align`, `justify`, `wrap`.

**Grid / GridItem** — 12-column CSS grid; `columns` and `span` accept `{ base, sm, md, lg, xl }`; default gap 24px.

## 7. Patterns to design with (specified here, not yet in the library)

Use these when composing screens so new components match when they are added.

- **Input / textarea / select:** 40px high, `surface`, 1px `border-strong`, 4px radius, body-md text, placeholder `on-surface-muted`. Label above (label-md). Focus: `focus-ring`. Error: border `error`, fill `error-tint`, helper text below with a leading icon in `error`.
- **Checkbox:** 16px square, 4px radius, checked fill `primary`. **Switch:** rectangular 36×20 track, square 14px thumb, on = `primary`. Never round.
- **Tabs:** text tabs on a bottom hairline; active tab has `on-surface` text and a 2px `link` underline.
- **Badge / status chip:** 4px radius, label-sm, tint background with `on-*-tint` text and a leading 12px icon (Healthy, Elevated, 1 endpoint). Square avatars with initials on `link-tint`.
- **Metric card:** label (label-md, secondary) + status badge on top, value in display-lg with `tabular-nums`, one line of context beneath.
- **Toast:** floating (8px radius, shadow), status icon, title 14/600, message body-sm secondary, close icon. Bottom-right on desktop.
- **Table row:** 48px, hairline separators, hover `surface-subtle`, mono for IDs and timestamps.

## 8. AI-native components

AI is the one place a second color is allowed. All of these use the `ai` tokens.

- **AI-generated label:** small chip, `ai-tint` background, `on-ai-tint` text, leading analytics-style icon. Mandatory on any AI output.
- **Streaming message:** card on `surface-subtle` with a 1px border; header "Streaming summary" in `ai` text and a `mono-sm` rate ("42 tok/s") on the right; body in body-md; a solid 8×16 `ai` block cursor at the end of the text.
- **Source chips:** `surface` background, 1px border, 4px radius, a document icon and a mono name (`Incident #418`, `pg_pool_metrics.log`). Clickable. Required whenever the AI makes factual claims.
- **Feedback:** "Was this summary accurate?" with two 32px square ghost icon buttons (thumbs up / down).
- **Prompt input:** bordered box with a textarea, a footer row holding a mono model chip (`ai-tint`, e.g. `growlane-reasoner-v2`) on the left and an `ai`-colored "Run query" button on the right.
- **Citation toggle:** a checkbox "Require citation verification" and a switch "Stream AI responses" in settings forms.

## 9. Voice and content

Calm, direct, matter-of-fact. State outcomes plainly, no hype, no exclamation marks: "3 workflows completed", not "Awesome! Everything ran!". Buttons are concise verb-noun phrases: `Create workflow`, `Export CSV`, `Retry sync`. Errors say what happened and what to do: "HTTPS is required for production webhooks."

## 10. Accessibility

- Text contrast ≥ 4.5:1; check custom themes with `auditTheme`.
- Interactive elements ≥ 32px high (40px preferred; 44px touch targets on mobile).
- Visible 2px focus ring on every focusable element; never remove outlines.
- Status is never color-only. Modals label themselves (`aria-labelledby`), trap focus and restore it.
- Respect `prefers-reduced-motion`.

## 11. Building with the library (for developers and coding agents)

```bash
npm create @kuntiwar/lane@latest my-app      # scaffold (React web or React Native)
npm install @kuntiwar/lane-react             # or add to an existing app
```

```tsx
import { ThemeProvider, Navbar, Container, Stack, Grid, GridItem, Card, CardHeader, Button, Modal } from "@kuntiwar/lane-react";

<ThemeProvider theme="cobalt"> {/* "cobalt" | "ink" | "sand" | createTheme(...) */}
  <Navbar sticky brand="Growlane" items={[{ label: "Overview", href: "/", active: true }]} />
  <Container size="lg">
    <Grid columns={{ base: 1, md: 3 }}>
      <GridItem><Card><CardHeader title="Median latency" /></Card></GridItem>
    </Grid>
  </Container>
</ThemeProvider>
```

Rules for generated code:

1. Always wrap in `ThemeProvider`; never hardcode colors, spacing, radii or fonts. Use components, or CSS variables for custom pieces: `var(--lane-color-primary)`, `var(--lane-color-border)`, `var(--lane-space-4)`, `var(--lane-radius-card)`, `var(--lane-font-mono)`.
2. Layout with `Container`, `Stack`, `Grid`; avoid ad-hoc flex/grid and magic pixel values.
3. Never use a pill radius or the AI teal for non-AI UI.
4. Custom themes: `createTheme({ colors: {...} })` or `createThemeFromBrand({ primary: "#…" })`, then `auditTheme`.

CSS variable names: `--lane-color-<token>` (kebab-case, e.g. `--lane-color-on-surface-secondary`), `--lane-space-<key>`, `--lane-radius-control|card|modal`, `--lane-shadow-floating`, `--lane-font-sans|mono`, `--lane-duration-state|enter|exit`, `--lane-ease-state|enter|exit`, `--lane-z-sticky|overlay|modal|toast`.

## 12. Platform notes

**React Native** (`@kuntiwar/lane-native`, tokens only for now): the same tokens as plain numbers. Mirror this spec: 4px/8px radii, hairline borders instead of elevation, `56px` top bar and `64px` bottom navigation, 44px touch targets. Native components are planned.
