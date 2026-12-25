import { Button, Card, CardHeader, Stack, ThemeProvider, type Theme, type ThemeName } from "@kuntiwar/lane-react";

/** A small product-like screen rendered with a specific theme (scoped, does not affect the page). */
export function ThemePreview({ theme }: { theme: Theme | ThemeName }) {
  return (
    <ThemeProvider theme={theme} style={{ padding: 16, borderRadius: 8, border: "1px solid var(--lane-color-border)" }}>
      <Stack gap={4}>
        <Stack direction="row" gap={2} align="center" justify="between">
          <strong style={{ fontSize: 15, letterSpacing: -0.1 }}>Operations</strong>
          <span className="docs-ai-label">AI-generated</span>
        </Stack>
        <Card padding="sm">
          <CardHeader title="Median latency" description="Last 24 hours" />
          <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.56, fontVariantNumeric: "tabular-nums" }}>412 ms</span>
        </Card>
        <Stack direction="row" gap={2} wrap>
          <Button size="sm">Create workflow</Button>
          <Button size="sm" variant="secondary">
            Export CSV
          </Button>
          <Button size="sm" variant="ghost">
            View logs
          </Button>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
