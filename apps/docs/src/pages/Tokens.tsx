import { Fragment } from "react";
import { getTextStyle, useTheme, type ColorTokens, type SpaceKey, type TextStyleName } from "@kuntiwar/lane-react";
import { Callout, Code, H2, H3, P, PageHeader, SimpleTable } from "../components/ui";

const COLOR_GROUPS: Array<[string, Array<keyof ColorTokens>]> = [
  ["Surfaces and borders", ["canvas", "surface", "surfaceSubtle", "surfaceMuted", "border", "borderStrong"]],
  ["Text", ["onSurface", "onSurfaceSecondary", "onSurfaceMuted"]],
  ["Primary", ["primary", "primaryHover", "onPrimary", "primaryTint", "onPrimaryTint"]],
  ["Links, selection and focus", ["link", "linkHover", "linkTint", "selected", "onSelected", "focusRing"]],
  ["AI", ["ai", "onAi", "aiTint", "onAiTint"]],
  ["Status", ["success", "onSuccess", "successTint", "onSuccessTint", "warning", "onWarning", "warningTint", "onWarningTint", "error", "onError", "errorTint", "onErrorTint"]],
  ["Overlay", ["overlay"]],
];

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

export default function Tokens() {
  const { theme } = useTheme();
  const textStyles = Object.keys(theme.typography.styles) as TextStyleName[];
  const spaceKeys = Object.keys(theme.space).map(Number) as SpaceKey[];

  return (
    <>
      <PageHeader
        title="Design tokens"
        lead={
          <>
            Every value in Lane is a token. This page shows the tokens of the active theme (<Code>{theme.name}</Code>); switch themes in the top bar to compare.
          </>
        }
      />

      <Callout title="Using tokens">
        In CSS use <Code>var(--lane-color-primary)</Code>. In JavaScript read <Code>useTheme().theme.colors.primary</Code> or import a theme object. Color token <Code>onSurfaceSecondary</Code> becomes <Code>--lane-color-on-surface-secondary</Code>.
      </Callout>

      <H2>Color</H2>
      {COLOR_GROUPS.map(([title, keys]) => (
        <Fragment key={title}>
          <H3>{title}</H3>
          <div className="docs-swatches">
            {keys.map((key) => (
              <div className="docs-swatch" key={key}>
                <span className="docs-swatch__chip" style={{ background: theme.colors[key] }} />
                <span className="docs-swatch__meta">
                  <span className="docs-swatch__name">{key}</span>
                  <span className="docs-swatch__value">{theme.colors[key]}</span>
                  <span className="docs-swatch__value">--lane-color-{kebab(key)}</span>
                </span>
              </div>
            ))}
          </div>
        </Fragment>
      ))}

      <H2>Typography</H2>
      <P>
        Sans: <Code>{theme.typography.fontFamily.sans}</Code>
      </P>
      <P>
        Mono: <Code>{theme.typography.fontFamily.mono}</Code>
      </P>
      <div>
        {textStyles.map((name) => {
          const s = theme.typography.styles[name];
          return (
            <div className="docs-type-sample" key={name}>
              <div className="docs-type-sample__meta">
                {name}
                <br />
                {s.fontSize}/{s.lineHeight} · {s.fontWeight}
              </div>
              <div style={getTextStyle(theme, name)}>The quick brown fox jumps over 14,280 verified runs</div>
            </div>
          );
        })}
      </div>
      <P>
        Read a style in code with <Code>{`getTextStyle(theme, "headlineMd")`}</Code>, which returns CSS-ready values.
      </P>

      <H2>Spacing</H2>
      <P>A 4px scale. Key N is N × 4px. Layout components take the key (<Code>{`<Stack gap={4} />`}</Code>); CSS uses <Code>var(--lane-space-4)</Code>.</P>
      <div style={{ display: "grid", gap: 8, marginBottom: 24 }}>
        {spaceKeys.map((key) => (
          <div key={key} style={{ display: "grid", gridTemplateColumns: "72px 64px 1fr", alignItems: "center", gap: 12, fontSize: 13 }}>
            <code className="docs-inline-code">space-{key}</code>
            <span className="docs-muted">{theme.space[key]}px</span>
            <span style={{ height: 12, width: theme.space[key], background: "var(--lane-color-primary)", borderRadius: 2 }} />
          </div>
        ))}
      </div>

      <H2>Shape</H2>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        {(["control", "card", "modal"] as const).map((key) => (
          <div key={key} style={{ display: "grid", gap: 8, justifyItems: "start", fontSize: 13 }}>
            <div style={{ width: 96, height: 64, border: "1px solid var(--lane-color-border-strong)", background: "var(--lane-color-surface)", borderRadius: theme.radius[key] }} />
            <span>
              <code className="docs-inline-code">radius.{key}</code> {theme.radius[key]}px
            </span>
          </div>
        ))}
      </div>
      <P>No pill shapes: controls are 4px, containers are 8px.</P>

      <H2>Elevation</H2>
      <P>Static surfaces use a hairline border. Only floating layers use the shadow:</P>
      <div style={{ padding: 32, background: "var(--lane-color-canvas)", border: "1px solid var(--lane-color-border)", borderRadius: 8, marginBottom: 8 }}>
        <div style={{ width: 200, padding: 16, background: "var(--lane-color-surface)", border: "1px solid var(--lane-color-border)", borderRadius: 8, boxShadow: "var(--lane-shadow-floating)", fontSize: 13 }}>
          Floating layer
        </div>
      </div>
      <P>
        <code className="docs-inline-code">{theme.shadow.floating}</code>
      </P>

      <H2>Motion</H2>
      <SimpleTable
        head={["Token", "Duration", "Easing", "CSS variables"]}
        rows={[
          ["State changes", `${theme.motion.stateDuration}ms`, theme.motion.stateEasing, <Code key="s">--lane-duration-state, --lane-ease-state</Code>],
          ["Surface enter", `${theme.motion.enterDuration}ms`, theme.motion.enterEasing, <Code key="e">--lane-duration-enter, --lane-ease-enter</Code>],
          ["Surface exit", `${theme.motion.exitDuration}ms`, theme.motion.exitEasing, <Code key="x">--lane-duration-exit, --lane-ease-exit</Code>],
        ]}
      />

      <H2>Breakpoints and layers</H2>
      <SimpleTable
        head={["Name", "Value"]}
        rows={[
          ...Object.entries(theme.breakpoints).map(([k, v]) => [<Code key={k}>{k}</Code>, `min-width: ${v}px`]),
          ...Object.entries(theme.zIndex).map(([k, v]) => [<Code key={`z${k}`}>z-index: {k}</Code>, String(v)]),
        ]}
      />
    </>
  );
}
