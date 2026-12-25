import { themes, type ThemeName } from "@kuntiwar/lane-react";
import { Button, Stack } from "@kuntiwar/lane-react";
import { ThemePreview } from "../components/ThemePreview";
import { Callout, Code, CodeBlock, H2, P, PageHeader, SimpleTable } from "../components/ui";
import { useDocs } from "../context";
import { Link } from "../router";

const DESCRIPTIONS: Record<ThemeName, { title: string; text: string }> = {
  cobalt: { title: "Cobalt (default)", text: "Cool slate neutrals with cobalt buttons, links and selection. Teal marks AI." },
  ink: { title: "Ink", text: "Near-black primary buttons for a calmer, more editorial feel. Cobalt is kept for links, selection and focus." },
  sand: { title: "Sand", text: "Warmer sand neutrals with cobalt actions. Softens data-heavy screens." },
};

export default function Themes() {
  const { themeName, setThemeName, setCustomTheme, customTheme } = useDocs();
  return (
    <>
      <PageHeader title="Themes" lead="Three themes ship with Lane. They share all geometry, type and motion; only color differs." />

      <div style={{ display: "grid", gap: 24, marginBottom: 32 }}>
        {(Object.keys(themes) as ThemeName[]).map((name) => (
          <section key={name} style={{ display: "grid", gap: 12 }}>
            <Stack direction="row" gap={3} align="center" justify="between" wrap>
              <div>
                <h3 className="docs-h3" style={{ margin: 0 }}>{DESCRIPTIONS[name].title}</h3>
                <p className="docs-p" style={{ margin: "4px 0 0" }}>{DESCRIPTIONS[name].text}</p>
              </div>
              <Button
                size="sm"
                variant={!customTheme && themeName === name ? "primary" : "secondary"}
                onClick={() => {
                  setCustomTheme(null);
                  setThemeName(name);
                }}
              >
                {!customTheme && themeName === name ? "Active on this site" : "Use on this site"}
              </Button>
            </Stack>
            <ThemePreview theme={name} />
          </section>
        ))}
      </div>

      <H2>Use a theme</H2>
      <CodeBlock
        code={`<ThemeProvider theme="ink">
  <App />
</ThemeProvider>`}
      />
      <P>
        Pass a built-in name (<Code>"cobalt"</Code>, <Code>"ink"</Code>, <Code>"sand"</Code>) or a theme object made with the theme creator.
      </P>

      <H2>Switch at runtime</H2>
      <CodeBlock
        code={`import { useState } from "react";
import { ThemeProvider, Button, themes, type ThemeName } from "@kuntiwar/lane-react";

export function App() {
  const [name, setName] = useState<ThemeName>("cobalt");
  return (
    <ThemeProvider theme={name}>
      {(Object.keys(themes) as ThemeName[]).map((n) => (
        <Button key={n} variant="secondary" onClick={() => setName(n)}>{n}</Button>
      ))}
    </ThemeProvider>
  );
}`}
      />

      <H2>Different themes on one page</H2>
      <P>Providers can be nested. The inner one only affects its own subtree, which is how the previews above work. Only the outermost provider injects the stylesheet.</P>
      <CodeBlock
        code={`<ThemeProvider theme="cobalt">
  <MainApp />
  <ThemeProvider theme="sand">
    <Sidebar />
  </ThemeProvider>
</ThemeProvider>`}
      />

      <H2>What differs between themes</H2>
      <SimpleTable
        head={["Token", "Cobalt", "Ink", "Sand"]}
        rows={(
          [
            ["canvas", "#F6F7F9", "#F6F7F9", "#F7F5F0"],
            ["border", "#E1E4EA", "#E1E4EA", "#E4DFD5"],
            ["onSurface", "#101828", "#101828", "#1C1917"],
            ["primary", "#2F4FD8", "#101828", "#2F4FD8"],
            ["link", "#2F4FD8", "#2F4FD8", "#2F4FD8"],
            ["onSelected", "#1E359E", "#2F4FD8", "#1E359E"],
          ] as const
        ).map(([token, ...values]) => [<Code key={token}>{token}</Code>, ...values.map((v) => <code key={v} className="docs-inline-code">{v}</code>)])}
      />

      <Callout title="Want your own?">
        Build one in the <Link to="/theme-creator">theme creator</Link> in under a minute: pick a brand color and Lane derives an accessible theme.
      </Callout>
    </>
  );
}
