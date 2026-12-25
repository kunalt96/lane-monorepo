import { Grid, GridItem } from "@kuntiwar/lane-react";
import { Box, Callout, Code, Demo, H2, ImportSnippet, P, PageHeader, PropsTable } from "../components/ui";

export default function GridPage() {
  return (
    <>
      <PageHeader title="Grid" lead="A 12-column responsive grid. Set how many columns each breakpoint has and how many columns each item spans." />
      <ImportSnippet names="Grid, GridItem" />

      <H2>Equal columns</H2>
      <P>
        Pass a number to <Code>columns</Code>. With one item per column, no spans are needed.
      </P>
      <Demo
        code={`<Grid columns={3} gap={4}>
  <GridItem><Box>1</Box></GridItem>
  <GridItem><Box>2</Box></GridItem>
  <GridItem><Box>3</Box></GridItem>
</Grid>`}
      >
        <Grid columns={3} gap={4}>
          {[1, 2, 3].map((n) => (
            <GridItem key={n}>
              <Box tall>{n}</Box>
            </GridItem>
          ))}
        </Grid>
      </Demo>

      <H2>Responsive columns</H2>
      <P>
        Give per-breakpoint values, mobile first. This grid has 1 column on phones, 2 from <Code>sm</Code> and 4 from <Code>lg</Code>.
      </P>
      <Demo
        code={`<Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
  {items.map((n) => (
    <GridItem key={n}><Box>{n}</Box></GridItem>
  ))}
</Grid>`}
      >
        <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <GridItem key={n}>
              <Box>{n}</Box>
            </GridItem>
          ))}
        </Grid>
      </Demo>

      <H2>12-column layouts with spans</H2>
      <P>
        The default is 12 columns. Use <Code>span</Code> on <Code>GridItem</Code> to build layouts like a content area with a sidebar.
      </P>
      <Demo
        code={`<Grid gap={4}>
  <GridItem span={{ base: 12, md: 8 }}><Box>Main · 8 columns</Box></GridItem>
  <GridItem span={{ base: 12, md: 4 }}><Box>Aside · 4 columns</Box></GridItem>
  <GridItem span={12}><Box>Full width</Box></GridItem>
</Grid>`}
      >
        <Grid gap={4}>
          <GridItem span={{ base: 12, md: 8 }}>
            <Box tall>Main · 8 columns</Box>
          </GridItem>
          <GridItem span={{ base: 12, md: 4 }}>
            <Box tall>Aside · 4 columns</Box>
          </GridItem>
          <GridItem span={12}>
            <Box>Full width</Box>
          </GridItem>
        </Grid>
      </Demo>
      <Callout title="Keep spans within the column count">
        If an item spans more columns than the grid has at that breakpoint, the browser adds extra columns. When you use a smaller <Code>columns</Code> value (like 1 on phones), give spans a matching <Code>base</Code> value, as above.
      </Callout>

      <H2>Grid props</H2>
      <PropsTable
        rows={[
          { name: "columns", type: "Responsive<number>", default: "12", description: "Number of equal columns. Accepts { base, sm, md, lg, xl }." },
          { name: "gap", type: "SpaceKey", default: "6", description: "Space between rows and columns (spacing scale key; 6 = 24px)." },
          { name: "as", type: "ElementType", default: '"div"', description: "Render another element, e.g. as=\"ul\"." },
          { name: "…rest", type: "HTMLAttributes", description: "Any native attribute. Supports ref." },
        ]}
      />
      <H2>GridItem props</H2>
      <PropsTable
        rows={[
          { name: "span", type: "Responsive<number>", default: "1", description: "How many columns the item spans. Accepts { base, sm, md, lg, xl }." },
          { name: "as", type: "ElementType", default: '"div"', description: "Render another element, e.g. as=\"li\"." },
          { name: "…rest", type: "HTMLAttributes", description: "Any native attribute. Supports ref." },
        ]}
      />
      <H2>Breakpoints</H2>
      <P>
        Responsive values use the theme's breakpoints: <Code>sm</Code> 640px, <Code>md</Code> 768px, <Code>lg</Code> 1024px, <Code>xl</Code> 1280px (min-width, mobile first). A breakpoint you do not set inherits the closest smaller one.
      </P>
    </>
  );
}
