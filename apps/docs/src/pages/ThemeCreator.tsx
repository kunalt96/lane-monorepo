import { useMemo, useRef, useState } from "react";
import { Button, Grid, GridItem, Stack, auditTheme, createThemeFromBrand, type Theme } from "@kuntiwar/lane-react";
import { ThemePreview } from "../components/ThemePreview";
import { Callout, Code, CodeBlock, H2, P, PageHeader, SimpleTable } from "../components/ui";
import { useDocs } from "../context";

const HEX = /^#([0-9a-f]{6})$/i;

function ColorField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  const valid = HEX.test(value);
  return (
    <div className="docs-field">
      <label htmlFor={id}>{label}</label>
      <Stack direction="row" gap={2} align="center">
        <input
          type="color"
          className="docs-input"
          aria-label={`${label} color picker`}
          value={valid ? value : "#000000"}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
        />
        <input
          id={id}
          className="docs-input"
          style={{ width: 120, fontFamily: "var(--lane-font-mono)", borderColor: valid ? undefined : "var(--lane-color-error)" }}
          value={value}
          spellCheck={false}
          aria-invalid={!valid}
          onChange={(e) => onChange(e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}`)}
        />
      </Stack>
    </div>
  );
}

export default function ThemeCreator() {
  const { setCustomTheme, customTheme } = useDocs();
  const [primary, setPrimary] = useState("#7A3B3B");
  const [ai, setAi] = useState("#0E7C86");
  const [neutrals, setNeutrals] = useState<"slate" | "sand">("slate");
  const [name, setName] = useState("brand");

  const lastValid = useRef<Theme | null>(null);
  const result = useMemo(() => {
    if (!HEX.test(primary) || !HEX.test(ai)) return { theme: lastValid.current, error: "Enter colors as 6-digit hex, for example #2F4FD8." };
    try {
      const theme = createThemeFromBrand({ primary, ai, neutrals, name: name.trim() || "brand" });
      lastValid.current = theme;
      return { theme, error: null as string | null };
    } catch (error) {
      return { theme: lastValid.current, error: (error as Error).message };
    }
  }, [primary, ai, neutrals, name]);

  const theme = result.theme;
  const audit = useMemo(() => (theme ? auditTheme(theme) : []), [theme]);
  const failures = audit.filter((r) => !r.pass);

  const brandCode = `import { createThemeFromBrand, ThemeProvider } from "@kuntiwar/lane-react";

const ${name.trim().replace(/[^A-Za-z0-9_]/g, "") || "brand"}Theme = createThemeFromBrand({
  name: "${name.trim() || "brand"}",
  primary: "${primary}",
  ai: "${ai}",
  neutrals: "${neutrals}",
});

<ThemeProvider theme={${name.trim().replace(/[^A-Za-z0-9_]/g, "") || "brand"}Theme}>…</ThemeProvider>`;

  const colorsCode = theme
    ? `createTheme({\n  name: "${theme.name}",\n  colors: ${JSON.stringify(theme.colors, null, 4).replace(/\n/g, "\n  ")},\n});`
    : "";

  return (
    <>
      <PageHeader
        title="Theme creator"
        lead="Pick a brand color and Lane derives a complete theme: hover, tint, text-on-color, link and selection colors, all checked against WCAG AA."
      />

      <Grid columns={{ base: 1, md: 2 }} gap={8}>
        <GridItem>
          <Stack gap={5}>
            <div className="docs-field">
              <label htmlFor="theme-name">Theme name</label>
              <input id="theme-name" className="docs-input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <ColorField id="theme-primary" label="Primary (buttons, links, selection)" value={primary} onChange={setPrimary} />
            <ColorField id="theme-ai" label="AI accent (AI-generated content only)" value={ai} onChange={setAi} />
            <div className="docs-field">
              <label htmlFor="theme-neutrals">Neutrals</label>
              <select id="theme-neutrals" className="docs-select" value={neutrals} onChange={(e) => setNeutrals(e.target.value as "slate" | "sand")}>
                <option value="slate">Slate (cool)</option>
                <option value="sand">Sand (warm)</option>
              </select>
            </div>
            {result.error ? (
              <Callout tone="warning" title="Check your colors">
                {result.error}
              </Callout>
            ) : null}
            <Stack direction="row" gap={2} wrap>
              <Button disabled={!theme} onClick={() => theme && setCustomTheme(theme)}>
                Use on this site
              </Button>
              <Button variant="secondary" disabled={!customTheme} onClick={() => setCustomTheme(null)}>
                Reset site theme
              </Button>
            </Stack>
          </Stack>
        </GridItem>
        <GridItem>{theme ? <ThemePreview theme={theme} /> : null}</GridItem>
      </Grid>

      <H2>Accessibility check</H2>
      <P>
        {failures.length === 0 ? (
          <span className="docs-pass">All {audit.length} text and background pairs pass WCAG AA (4.5:1).</span>
        ) : (
          <span className="docs-fail">{failures.length} pair(s) are below 4.5:1. Adjust the color or override those tokens.</span>
        )}
      </P>
      <SimpleTable
        head={["Pair", "Ratio", "Result"]}
        rows={audit.map((r) => [
          <Code key={r.pair}>{r.pair}</Code>,
          r.ratio.toFixed(2),
          r.pass ? <span className="docs-pass">Pass</span> : <span className="docs-fail">Fail</span>,
        ])}
      />

      <H2>Use it in your app</H2>
      <CodeBlock code={brandCode} />

      <H2>Or copy every color</H2>
      <P>
        If you want full control, <Code>createTheme</Code> takes any subset of tokens and fills in the rest from the base theme. This is the complete result of the theme above:
      </P>
      <CodeBlock code={colorsCode} title="tsx" />

      <H2>API</H2>
      <SimpleTable
        head={["Function", "What it does"]}
        rows={[
          [<Code key="a">createTheme(overrides, base?)</Code>, "Deep-merges your overrides into a base theme (cobalt by default) and validates colors and numbers. Throws a clear error for invalid values."],
          [<Code key="b">createThemeFromBrand({"{ primary, ai?, neutrals?, name? }"})</Code>, "Derives a whole theme from one brand color (and optionally an AI color), choosing readable text colors automatically."],
          [<Code key="c">auditTheme(theme)</Code>, "Returns the contrast ratio of each key text/background pair so you can see which ones fail AA."],
          [<Code key="d">getContrastRatio(fg, bg)</Code>, "WCAG contrast ratio between two hex colors."],
        ]}
      />
      <Callout>
        The derived theme is a starting point. Brand colors that are very light (for example yellow) get dark text automatically, but always review the result and run the audit.
      </Callout>
    </>
  );
}
