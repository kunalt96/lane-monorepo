import { useState } from "react";
import { Button, Card, CardBody, CardFooter, CardHeader, Grid, GridItem } from "@kuntiwar/lane-react";
import { Code, Demo, H2, ImportSnippet, List, P, PageHeader, PropsTable } from "../components/ui";

function InteractiveDemo() {
  const [count, setCount] = useState(0);
  return (
    <Card interactive as="button" onClick={() => setCount((c) => c + 1)} style={{ maxWidth: 320 }}>
      <CardHeader title="Interactive card" description="Click or press Enter." />
      <CardBody>Clicked {count} times</CardBody>
    </Card>
  );
}

export default function CardPage() {
  return (
    <>
      <PageHeader title="Card" lead="A bordered surface that groups related content. Flat by design: it has a hairline border and no shadow." />
      <ImportSnippet names="Card, CardHeader, CardBody, CardFooter" />

      <H2>Basic</H2>
      <P>
        Compose a card from <Code>CardHeader</Code>, <Code>CardBody</Code> and <Code>CardFooter</Code>. Every part is optional.
      </P>
      <Demo
        code={`<Card>
  <CardHeader
    title="Endpoint configuration"
    description="Manage routing and retry behavior."
    action={<Button size="sm" variant="ghost">Reset</Button>}
  />
  <CardBody>Retries are enabled with exponential backoff.</CardBody>
  <CardFooter>
    <Button variant="secondary">Cancel</Button>
    <Button>Save</Button>
  </CardFooter>
</Card>`}
      >
        <Card style={{ maxWidth: 440 }}>
          <CardHeader
            title="Endpoint configuration"
            description="Manage routing and retry behavior."
            action={
              <Button size="sm" variant="ghost">
                Reset
              </Button>
            }
          />
          <CardBody>Retries are enabled with exponential backoff.</CardBody>
          <CardFooter>
            <Button variant="secondary">Cancel</Button>
            <Button>Save</Button>
          </CardFooter>
        </Card>
      </Demo>

      <H2>Variants and padding</H2>
      <Demo
        code={`<Grid columns={{ base: 1, md: 3 }} gap={4}>
  <GridItem><Card padding="sm"><CardHeader title="Small padding" /></Card></GridItem>
  <GridItem><Card variant="subtle"><CardHeader title="Subtle variant" /></Card></GridItem>
  <GridItem><Card padding="lg"><CardHeader title="Large padding" /></Card></GridItem>
</Grid>`}
      >
        <Grid columns={{ base: 1, md: 3 }} gap={4}>
          <GridItem>
            <Card padding="sm">
              <CardHeader title="Small padding" description="16px" />
            </Card>
          </GridItem>
          <GridItem>
            <Card variant="subtle">
              <CardHeader title="Subtle variant" description="Quieter fill" />
            </Card>
          </GridItem>
          <GridItem>
            <Card padding="lg">
              <CardHeader title="Large padding" description="24px" />
            </Card>
          </GridItem>
        </Grid>
      </Demo>

      <H2>Interactive</H2>
      <P>
        <Code>interactive</Code> adds hover and focus styles. Render it as a link (<Code>as="a"</Code> with <Code>href</Code>) or a button (<Code>as="button"</Code>) so it is natively focusable.
      </P>
      <Demo
        code={`function InteractiveDemo() {
  const [count, setCount] = useState(0);
  return (
    <Card interactive as="button" onClick={() => setCount((c) => c + 1)}>
      <CardHeader title="Interactive card" description="Click or press Enter." />
      <CardBody>Clicked {count} times</CardBody>
    </Card>
  );
}`}
      >
        <InteractiveDemo />
      </Demo>

      <H2>Card props</H2>
      <PropsTable
        rows={[
          { name: "as", type: '"div" | "section" | "article" | "a" | "button"', default: '"div"', description: "Element to render." },
          { name: "variant", type: '"default" | "subtle"', default: '"default"', description: "Surface fill." },
          { name: "padding", type: '"none" | "sm" | "md" | "lg"', default: '"md"', description: "Inner padding: 0, 16, 20 or 24px." },
          { name: "interactive", type: "boolean", default: "false", description: "Hover and focus styles. A div with onClick also gets role=button and keyboard handling." },
          { name: "href", type: "string", description: 'With as="a".' },
          { name: "…rest", type: "HTMLAttributes", description: "Any native attribute. Supports ref." },
        ]}
      />
      <H2>CardHeader props</H2>
      <PropsTable
        rows={[
          { name: "title", type: "ReactNode", description: "Required. Rendered as a heading." },
          { name: "description", type: "ReactNode", description: "Supporting text under the title." },
          { name: "action", type: "ReactNode", description: "Right-aligned slot for a button, badge or menu." },
          { name: "titleAs", type: '"h2" | "h3" | "h4" | "h5"', default: '"h3"', description: "Heading level, so the page outline stays correct." },
        ]}
      />
      <P>
        <Code>CardBody</Code> and <Code>CardFooter</Code> accept any div attributes. The footer has a top hairline and lays out its children in a row.
      </P>

      <H2>Accessibility</H2>
      <List>
        <li>Choose the heading level with <Code>titleAs</Code> to match your page outline.</li>
        <li>Prefer <Code>as="a"</Code> or <Code>as="button"</Code> for clickable cards. Plain divs with onClick work but are a fallback.</li>
        <li>Do not nest buttons or links inside an interactive card.</li>
      </List>
    </>
  );
}
