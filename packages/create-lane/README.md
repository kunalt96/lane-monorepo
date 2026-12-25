# @kuntiwar/create-lane

Scaffold a new project with Lane, the Growlane design system.

```bash
npm create @kuntiwar/lane@latest
```

Pick **React** (Vite + TypeScript, with every component wired up) or **React Native** (Expo, tokens only for now), then a default theme: `cobalt`, `ink` or `sand`.

Non-interactive:

```bash
npm create @kuntiwar/lane@latest my-app -- --template react-web --theme sand
npx @kuntiwar/create-lane my-app -t react-native --theme ink -y
```

Works with pnpm, yarn and bun too (`pnpm create @kuntiwar/lane`).
