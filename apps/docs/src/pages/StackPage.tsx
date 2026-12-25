import { Stack } from "@kuntiwar/lane-react";
import { Box, Code, Demo, H2, ImportSnippet, P, PageHeader, PropsTable } from "../components/ui";

export default function StackPage() {
  return (
    <>
      <PageHeader title="Stack" lead="Lays children out in a row or column with consistent spacing. Replaces ad-hoc flexbox and margin hacks." />
      <ImportSnippet names="Stack" />

      <H2>Vertical (default)</H2>
      <Demo
        code={`<Stack gap={3}>
  <Box>One</Box>
  <Box>Two</Box>
  <Box>Three</Box>
</Stack>`}
      >
        <Stack gap={3}>
          <Box>One</Box>
          <Box>Two</Box>
          <Box>Three</Box>
        </Stack>
      </Demo>

      <H2>Horizontal</H2>
      <Demo
        code={`<Stack direction="row" gap={3}>
  <Box>One</Box>
  <Box>Two</Box>
  <Box>Three</Box>
</Stack>`}
      >
        <Stack direction="row" gap={3}>
          <Box>One</Box>
          <Box>Two</Box>
          <Box>Three</Box>
        </Stack>
      </Demo>

      <H2>Responsive direction</H2>
      <P>Stack on phones, side by side from the <Code>md</Code> breakpoint. Resize the window to see it.</P>
      <Demo
        code={`<Stack direction={{ base: "column", md: "row" }} gap={4}>
  <Box>Sidebar</Box>
  <Box>Content</Box>
</Stack>`}
      >
        <Stack direction={{ base: "column", md: "row" }} gap={4}>
          <Box tall>Sidebar</Box>
          <Box tall>Content</Box>
        </Stack>
      </Demo>

      <H2>Alignment and wrapping</H2>
      <Demo
        code={`<Stack direction="row" gap={3} align="center" justify="between" wrap>
  <strong>Operations dashboard</strong>
  <Stack direction="row" gap={2}>
    <Button variant="ghost">View logs</Button>
    <Button>Create workflow</Button>
  </Stack>
</Stack>`}
      >
        <Stack direction="row" gap={3} align="center" justify="between" wrap>
          <strong>Operations dashboard</strong>
          <Stack direction="row" gap={2}>
            <Box>View logs</Box>
            <Box>Create workflow</Box>
          </Stack>
        </Stack>
      </Demo>

      <H2>Gap values</H2>
      <P>
        <Code>gap</Code> takes a key of the spacing scale, where key N is N × 4px: <Code>1</Code> (4px), <Code>2</Code> (8px), <Code>3</Code> (12px), <Code>4</Code> (16px), <Code>5</Code> (20px), <Code>6</Code> (24px), <Code>8</Code> (32px), <Code>10</Code> (40px), <Code>12</Code> (48px), <Code>16</Code> (64px).
      </P>

      <H2>Props</H2>
      <PropsTable
        rows={[
          { name: "direction", type: 'Responsive<"row" | "column">', default: '"column"', description: 'A value or per-breakpoint values: { base: "column", md: "row" }.' },
          { name: "gap", type: "SpaceKey", default: "4", description: "Space between children (spacing scale key)." },
          { name: "align", type: '"start" | "center" | "end" | "stretch" | "baseline"', description: "Cross-axis alignment." },
          { name: "justify", type: '"start" | "center" | "end" | "between" | "around"', description: "Main-axis distribution." },
          { name: "wrap", type: "boolean", default: "false", description: "Allow children to wrap onto new lines." },
          { name: "as", type: "ElementType", default: '"div"', description: 'Render another element, e.g. as="ul".' },
          { name: "…rest", type: "HTMLAttributes", description: "Any native attribute. Supports ref." },
        ]}
      />
    </>
  );
}
