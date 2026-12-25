# Lane

**Lane** is the Growlane design system as an npm library: calm, cool-toned, accessible, with three built-in themes and a theme creator.

React (web) today. React Native next. Angular later.

## Start a project

```bash
npm create @kuntiwar/lane@latest
```

It asks which package you want (React or React Native) and a default theme, then scaffolds a ready-to-run app. Or skip the prompts:

```bash
npm create @kuntiwar/lane@latest my-app -- --template react-web --theme ink
```

| Option | Values |
| --- | --- |
| `--template`, `-t` | `react-web`, `react-native` |
| `--theme` | `cobalt` (default), `ink`, `sand` |
| `--yes`, `-y` | use defaults, no prompts |
| `--overwrite` | empty a non-empty target folder |

## Add it to an existing React app

```bash
npm install @kuntiwar/lane-react
```

```tsx
import { ThemeProvider, Navbar, Container, Stack, Grid, GridItem, Card, CardHeader, Button, Modal } from "@kuntiwar/lane-react";

export default function App() {
  return (
    <ThemeProvider theme="cobalt">
      <Navbar brand="Growlane" />
      <Container>
        <Grid columns={{ base: 1, md: 3 }}>
          <GridItem>
            <Card>
              <CardHeader title="Operations" description="Pipeline health" />
              <Button>Create workflow</Button>
            </Card>
          </GridItem>
        </Grid>
      </Container>
    </ThemeProvider>
  );
}
```

## Themes and the theme creator

Built in: `cobalt` (default), `ink` (near-black buttons, cobalt links), `sand` (warm neutrals).

```tsx
import { ThemeProvider, createTheme, createThemeFromBrand, auditTheme } from "@kuntiwar/lane-react";

// 1. override only what you want
const acme = createTheme({ name: "acme", colors: { primary: "#B42318", primaryHover: "#912018" } });

// 2. or derive a full, accessible theme from one brand color
const maroon = createThemeFromBrand({ primary: "#7A3B3B", ai: "#0E7C86" });

// 3. check text/background pairs against WCAG AA
auditTheme(maroon).filter((r) => !r.pass); // []

<ThemeProvider theme={maroon}>…</ThemeProvider>
```

Every token is also a CSS variable (`--lane-color-primary`, `--lane-space-4`, `--lane-radius-card`, …), so your own CSS can use the theme too.

## What is in the box

| Package | What it is |
| --- | --- |
| `@kuntiwar/lane-react` | `ThemeProvider`, `Button`, `Card`, `Modal`, `Navbar`, `Grid`, `Container`, `Stack`. Re-exports the tokens and theme creator, so one install is enough. |
| `@kuntiwar/lane-tokens` | Tokens, the three themes, `createTheme`, `createThemeFromBrand`, `auditTheme`. No dependencies. |
| `@kuntiwar/lane-native` | Placeholder. Re-exports the tokens and themes for React Native; components are coming. |
| `@kuntiwar/create-lane` | The `npm create @kuntiwar/lane` scaffolder. |

**Documentation site** (`apps/docs`): live examples, props tables, theme creator, design tokens and getting-started guides, built with Lane itself. `DESIGN.md` is the separate specification for design tools and coding agents (Stitch, assistants); `design/` holds the three original Stitch exports and screenshots.

## Develop

```bash
pnpm install
pnpm build        # tsup, in dependency order via Turborepo
pnpm typecheck
pnpm docs:dev     # documentation site at http://localhost:5173
```

## Documentation site

`apps/docs` is a static site (Vite + React, hash routing, no server needed). Pages: introduction, getting started, guidelines, themes, a live theme creator, design tokens, and one page per component with live demos, code, props tables and accessibility notes.

**Deploy to GitHub Pages**

1. Push the repo to GitHub.
2. Settings -> Pages -> Source: **GitHub Actions**.
3. Push to `main`. The Docs workflow builds the site and publishes it at `https://<user>.github.io/<repo>/`.

For a custom domain, set `DOCS_BASE: /` in `.github/workflows/docs.yml`. Once the site is live, add its address as `"homepage"` in each package's `package.json` so npm links to it.

When a component changes, update its page in `apps/docs/src/pages/` (demos, code sample and props table).

## Publish

The scope `@kuntiwar` must be your npm username (or an organization you own). If it is not, find-and-replace `@kuntiwar` with your scope across the repo first.

**First release**

```bash
npm login
pnpm install
pnpm release        # builds, then publishes all four packages at 0.1.0
```

**Every change after that**

```bash
pnpm changeset      # pick the packages and the bump, write a one-line summary
git add -A && git commit -m "feat: …" && git push
```

On GitHub, add an `NPM_TOKEN` secret (an npm automation token). The Release workflow then opens a "Version packages" pull request; merging it publishes to npm. All four packages share one version number.

**Moving to a Growlane organization later:** register the scope, replace `@kuntiwar` with `@growlane`, and publish. The CLI becomes `npm create @growlane/lane`.

## Roadmap

- React Native components in `@kuntiwar/lane-native`
- More components (inputs, tabs, badge, toast, AI components): they are already specified in `DESIGN.md`
- Angular template for the CLI
