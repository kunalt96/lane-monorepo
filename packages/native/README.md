# @kuntiwar/lane-native

**Placeholder.** Lane's React Native components are not built yet.

What works today: the shared tokens, the three themes (`cobalt`, `ink`, `sand`) and the theme creator, re-exported from `@kuntiwar/lane-tokens`. All sizes are unitless numbers, so they can be used directly in `StyleSheet`.

```ts
import { themes, createTheme } from "@kuntiwar/lane-native";

const t = themes.cobalt;
// { backgroundColor: t.colors.canvas, borderRadius: t.radius.card, padding: t.space[4] }
```

Start a project with `npm create @kuntiwar/lane` and pick **React Native**.
