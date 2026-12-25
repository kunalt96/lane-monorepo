# @kuntiwar/lane-react

Lane for React (web): Button, Card, Modal, Navbar, Grid, Container and Stack, plus three themes and a theme creator.

```bash
npm install @kuntiwar/lane-react
```

Requires React 18 or newer. Wrap your app in `<ThemeProvider theme="cobalt" | "ink" | "sand" | yourTheme>`; the provider injects the stylesheet, so there is no CSS file to import. For the intended look on non-Apple devices, load Inter (for example `@fontsource/inter`); Apple devices use San Francisco.

| Component | Key props |
| --- | --- |
| `Button` | `variant` primary / secondary / ghost / danger · `size` sm / md / lg · `loading` · `leftIcon` · `rightIcon` · `iconOnly` · `fullWidth` |
| `Card`, `CardHeader`, `CardBody`, `CardFooter` | `variant` default / subtle · `padding` · `interactive` · `as` (`a`, `button`, …) · header: `title`, `description`, `action` |
| `Modal` | `open`, `onClose`, `title`, `description`, `footer` · `variant` standard / alert / drawer · `size` · focus trap, Escape, scroll lock |
| `Navbar` | `brand`, `breadcrumb`, `items`, `actions`, `sticky`, `linkComponent` (Next.js / React Router `Link`) · collapses to a menu on small screens |
| `Container` | `size` sm / md / lg / xl / full · `padded` |
| `Stack` | `direction` (responsive) · `gap` (spacing key) · `align` · `justify` · `wrap` |
| `Grid`, `GridItem` | `columns` (responsive, default 12) · `gap` · `span` (responsive) |

Responsive props take `{ base, sm, md, lg, xl }`, for example `columns={{ base: 1, md: 3 }}`.

Works with Next.js App Router (the bundle is marked `"use client"`) and server rendering (modals render only on the client).

The full design specification ships inside this package: `node_modules/@kuntiwar/lane-react/DESIGN.md`. See the repository README for the theme creator.
