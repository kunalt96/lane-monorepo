import { Callout, Code, CodeBlock, H2, H3, List, P, PageHeader, SimpleTable } from "../components/ui";
import { Link } from "../router";

export default function GettingStarted() {
  return (
    <>
      <PageHeader title="Getting started" lead="Scaffold a new project in one command, or add Lane to an app you already have." />

      <H2>Option 1: start a new project</H2>
      <CodeBlock lang="bash" code={`npm create @kuntiwar/lane@latest`} />
      <P>The starter asks which package you want (React or React Native) and a default theme, then creates a ready-to-run project. Skip the questions with flags:</P>
      <CodeBlock
        lang="bash"
        code={`npm create @kuntiwar/lane@latest my-app -- --template react-web --theme ink
pnpm create @kuntiwar/lane my-app --template react-web
npx @kuntiwar/create-lane my-app -t react-native --theme sand -y`}
      />
      <SimpleTable
        head={["Option", "Values", "Description"]}
        rows={[
          [<Code key="1">--template, -t</Code>, <><Code>react-web</Code>, <Code>react-native</Code></>, "Which project to create. Aliases: react, web, native, rn, expo."],
          [<Code key="2">--theme</Code>, <><Code>cobalt</Code>, <Code>ink</Code>, <Code>sand</Code></>, "The theme the project starts with. Default: cobalt."],
          [<Code key="3">--yes, -y</Code>, "—", "Use defaults and skip every question."],
          [<Code key="4">--overwrite</Code>, "—", "Empty the target folder if it is not empty."],
        ]}
      />
      <CodeBlock
        lang="bash"
        code={`cd my-app
npm install
npm run dev`}
      />
      <Callout title="React Native">
        The React Native template is a preview: it ships Lane's tokens and themes, not components yet. Native components are on the roadmap.
      </Callout>

      <H2>Option 2: add to an existing React app</H2>
      <H3>1. Install</H3>
      <CodeBlock lang="bash" code={`npm install @kuntiwar/lane-react`} />
      <P>Lane needs React 18 or newer.</P>

      <H3>2. Wrap your app in ThemeProvider</H3>
      <P>
        <Code>ThemeProvider</Code> applies the theme and injects the component stylesheet. There is no CSS file to import.
      </P>
      <CodeBlock
        code={`import { ThemeProvider } from "@kuntiwar/lane-react";

export default function Root({ children }) {
  return <ThemeProvider theme="cobalt">{children}</ThemeProvider>;
}`}
      />

      <H3>3. Use components</H3>
      <CodeBlock
        code={`import { Button, Card, CardHeader, Container, Stack } from "@kuntiwar/lane-react";

export function Example() {
  return (
    <Container size="md">
      <Stack gap={4}>
        <Card>
          <CardHeader title="Hello Lane" description="Your first card" />
          <Button>Get started</Button>
        </Card>
      </Stack>
    </Container>
  );
}`}
      />

      <H3>4. Add the font (optional but recommended)</H3>
      <P>
        Apple devices render San Francisco automatically. On other devices Lane falls back to Inter when it is loaded, and to Segoe UI or Roboto otherwise. For the intended look everywhere:
      </P>
      <CodeBlock
        lang="bash"
        code={`npm install @fontsource/inter`}
      />
      <CodeBlock
        code={`import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";`}
      />

      <H2>Framework notes</H2>
      <H3>Vite, Create React App, Remix, Astro (React)</H3>
      <P>Nothing special: wrap your root in <Code>ThemeProvider</Code>.</P>

      <H3>Next.js (App Router)</H3>
      <P>
        The package is marked as a client module, so you can use it from server components and wrap your layout directly:
      </P>
      <CodeBlock
        code={`// app/layout.tsx
import { ThemeProvider } from "@kuntiwar/lane-react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <ThemeProvider theme="cobalt">{children}</ThemeProvider>
      </body>
    </html>
  );
}`}
      />
      <P>
        Use Next.js links in the navbar with <Code>linkComponent</Code>. See <Link to="/components/navbar">Navbar</Link>.
      </P>

      <H2>Using the theme in your own CSS</H2>
      <P>Every token is a CSS variable available inside <Code>ThemeProvider</Code>:</P>
      <CodeBlock
        lang="css"
        code={`.my-panel {
  padding: var(--lane-space-4);
  background: var(--lane-color-surface);
  border: 1px solid var(--lane-color-border);
  border-radius: var(--lane-radius-card);
  color: var(--lane-color-on-surface);
}`}
      />
      <P>
        The full list is on the <Link to="/tokens">design tokens</Link> page.
      </P>

      <H2>TypeScript</H2>
      <P>Types ship with the package. Useful ones:</P>
      <CodeBlock
        code={`import type { Theme, ThemeName, ColorTokens, Responsive, ButtonProps, ModalProps } from "@kuntiwar/lane-react";`}
      />

      <H2>Next steps</H2>
      <List>
        <li>
          Pick or build a look: <Link to="/themes">Themes</Link> and the <Link to="/theme-creator">theme creator</Link>.
        </li>
        <li>
          Learn the rules behind the system: <Link to="/guidelines">Guidelines</Link>.
        </li>
        <li>
          Browse the components in the sidebar.
        </li>
      </List>
    </>
  );
}
