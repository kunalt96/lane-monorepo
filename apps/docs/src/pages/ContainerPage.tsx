import { Container } from "@kuntiwar/lane-react";
import { Box, Code, Demo, H2, ImportSnippet, List, P, PageHeader, PropsTable, SimpleTable } from "../components/ui";

export default function ContainerPage() {
  return (
    <>
      <PageHeader title="Container" lead="Centers page content, limits its width and adds responsive side padding." />
      <ImportSnippet names="Container" />

      <H2>Sizes</H2>
      <P>
        The width limit follows the theme breakpoints. Inside each demo the dashed box is the container's content area; the outer area is the page.
      </P>
      <Demo
        code={`<Container size="sm"><Box>sm · 640px</Box></Container>
<Container size="md"><Box>md · 768px</Box></Container>
<Container size="lg"><Box>lg · 1024px</Box></Container>`}
      >
        <div style={{ display: "grid", gap: 12 }}>
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} style={{ background: "var(--lane-color-surface-muted)", borderRadius: 4 }}>
              <Container size={size} padded={false}>
                <Box>
                  {size} · {{ sm: 640, md: 768, lg: 1024 }[size]}px max
                </Box>
              </Container>
            </div>
          ))}
        </div>
      </Demo>

      <SimpleTable
        head={["Size", "Max width"]}
        rows={[
          [<Code key="sm">sm</Code>, "640px"],
          [<Code key="md">md</Code>, "768px"],
          [<Code key="lg">lg</Code>, "1024px"],
          [<><Code key="xl">xl</Code> (default)</>, "1280px"],
          [<Code key="full">full</Code>, "No limit"],
        ]}
      />

      <H2>Page padding</H2>
      <P>
        With <Code>padded</Code> (the default) the container adds 16px of side padding on phones, 24px from the <Code>md</Code> breakpoint and 32px from <Code>lg</Code>. Use <Code>padded={"{false}"}</Code> when the content provides its own edges.
      </P>

      <H2>Props</H2>
      <PropsTable
        rows={[
          { name: "size", type: '"sm" | "md" | "lg" | "xl" | "full"', default: '"xl"', description: "Maximum width." },
          { name: "padded", type: "boolean", default: "true", description: "Responsive horizontal padding." },
          { name: "as", type: "ElementType", default: '"div"', description: 'Render another element, e.g. as="main" or "section".' },
          { name: "…rest", type: "HTMLAttributes", description: "Any native attribute. Supports ref." },
        ]}
      />
      <List>
        <li>Use <Code>as="main"</Code> for the primary content so the page has a main landmark.</li>
      </List>
    </>
  );
}
