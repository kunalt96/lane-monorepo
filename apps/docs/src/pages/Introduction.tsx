import { Button, Card, CardBody, CardHeader, Grid, GridItem, Stack } from "@kuntiwar/lane-react";
import { Callout, CodeBlock, Demo, H2, List, P, PageHeader, SimpleTable, Code } from "../components/ui";
import { Link } from "../router";

export default function Introduction() {
  return (
    <>
      <PageHeader
        title="Lane"
        lead="Lane is the Growlane design system as a themeable React library: calm, cool-toned and accessible, with three built-in themes, a theme creator and a one-command project starter."
      />

      <CodeBlock lang="bash" code={`npm create @kuntiwar/lane@latest`} title="Start a project" />

      <Demo
        code={`<Grid columns={{ base: 1, md: 3 }}>
  <GridItem>
    <Card>
      <CardHeader title="Evaluation accuracy" description="14,280 verified runs" />
      <Button size="sm">View report</Button>
    </Card>
  </GridItem>
  …
</Grid>`}
      >
        <Grid columns={{ base: 1, md: 3 }}>
          {["Evaluation accuracy", "Median latency", "Webhook delivery"].map((title) => (
            <GridItem key={title}>
              <Card>
                <CardHeader title={title} description="Last 24 hours" />
                <CardBody>
                  <Stack direction="row" gap={2}>
                    <Button size="sm">View report</Button>
                    <Button size="sm" variant="ghost">
                      Details
                    </Button>
                  </Stack>
                </CardBody>
              </Card>
            </GridItem>
          ))}
        </Grid>
      </Demo>

      <H2>What you get</H2>
      <List>
        <li>
          <strong>Seven building blocks:</strong> <Link to="/components/button">Button</Link>, <Link to="/components/card">Card</Link>,{" "}
          <Link to="/components/modal">Modal</Link>, <Link to="/components/navbar">Navbar</Link>, and the layout trio{" "}
          <Link to="/components/container">Container</Link>, <Link to="/components/stack">Stack</Link> and <Link to="/components/grid">Grid</Link>.
        </li>
        <li>
          <strong>Three themes:</strong> cobalt (default), ink and sand. Try them with the switcher in the top bar.
        </li>
        <li>
          <strong>A theme creator:</strong> <Code>createTheme</Code> to override tokens, <Code>createThemeFromBrand</Code> to derive a full accessible theme from one color,{" "}
          <Code>auditTheme</Code> to check contrast. See the <Link to="/theme-creator">live theme creator</Link>.
        </li>
        <li>
          <strong>Design tokens as CSS variables:</strong> every value is available as <Code>--lane-*</Code> in your own CSS. See <Link to="/tokens">design tokens</Link>.
        </li>
        <li>
          <strong>Accessible by default:</strong> WCAG AA contrast, visible focus, keyboard support, reduced-motion support.
        </li>
        <li>
          <strong>Server rendering friendly:</strong> works in Next.js App Router and any SSR setup.
        </li>
      </List>

      <H2>Packages</H2>
      <SimpleTable
        head={["Package", "What it is"]}
        rows={[
          [<Code key="r">@kuntiwar/lane-react</Code>, "The components and ThemeProvider. Also re-exports the tokens and theme creator, so one install is enough."],
          [<Code key="t">@kuntiwar/lane-tokens</Code>, "Tokens, the three themes and the theme creator. No dependencies."],
          [<Code key="n">@kuntiwar/lane-native</Code>, "React Native placeholder: tokens and themes today, components later."],
          [<Code key="c">@kuntiwar/create-lane</Code>, <>The <Code>npm create @kuntiwar/lane</Code> project starter.</>],
        ]}
      />

      <H2>Status and roadmap</H2>
      <Callout title="Early release (0.x)">
        The API can still change between minor versions. Changes are listed in each release's changelog.
      </Callout>
      <List>
        <li>Available now: React (web) components, themes, theme creator, project starter.</li>
        <li>Next: React Native components, then inputs, tabs, badge, toast and the AI components (AI label, streaming message, source chips).</li>
        <li>Later: Angular support in the project starter.</li>
      </List>
      <P>
        New here? Go to <Link to="/getting-started">Getting started</Link>.
      </P>
    </>
  );
}
