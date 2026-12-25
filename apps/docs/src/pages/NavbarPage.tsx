import { useState } from "react";
import { Button, Navbar } from "@kuntiwar/lane-react";
import { Callout, Code, CodeBlock, Demo, H2, ImportSnippet, List, P, PageHeader, PropsTable } from "../components/ui";

function NavDemo() {
  const [active, setActive] = useState("Overview");
  const items = ["Overview", "Workflows", "Telemetry", "Settings"].map((label) => ({
    label,
    active: active === label,
    onClick: () => setActive(label),
  }));
  return (
    <div style={{ border: "1px solid var(--lane-color-border)", borderRadius: 8, overflow: "visible", background: "var(--lane-color-canvas)" }}>
      <Navbar
        brand={<strong>Growlane</strong>}
        breadcrumb={<span>/ Core workspace</span>}
        items={items}
        actions={
          <Button size="sm" variant="secondary">
            API keys
          </Button>
        }
      />
      <div style={{ padding: 24, fontSize: 13 }} className="docs-muted">
        Selected: {active}
      </div>
    </div>
  );
}

export default function NavbarPage() {
  return (
    <>
      <PageHeader title="Navbar" lead="The top bar of an app: brand, optional breadcrumb, navigation items and actions. It collapses to a menu on small screens." />
      <ImportSnippet names="Navbar" />

      <H2>Example</H2>
      <P>
        Resize the window below 768px to see the menu button. The selected item uses <Code>aria-current="page"</Code>.
      </P>
      <Demo
        padded={false}
        code={`const [active, setActive] = useState("Overview");
const items = ["Overview", "Workflows", "Telemetry", "Settings"].map((label) => ({
  label,
  active: active === label,
  onClick: () => setActive(label),
}));

<Navbar
  brand={<strong>Growlane</strong>}
  breadcrumb={<span>/ Core workspace</span>}
  items={items}
  actions={<Button size="sm" variant="secondary">API keys</Button>}
/>`}
      >
        <div style={{ padding: 24 }}>
          <NavDemo />
        </div>
      </Demo>

      <H2>Links and routers</H2>
      <P>
        Items with an <Code>href</Code> render as links; items without render as buttons. To use your router's link (Next.js, React Router), pass it as <Code>linkComponent</Code>. It receives <Code>href</Code>, <Code>className</Code>, <Code>aria-current</Code> and <Code>onClick</Code>.
      </P>
      <CodeBlock
        code={`import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppNavbar() {
  const pathname = usePathname();
  return (
    <Navbar
      sticky
      brand="Growlane"
      linkComponent={Link}
      items={[
        { label: "Overview", href: "/", active: pathname === "/" },
        { label: "Workflows", href: "/workflows", active: pathname.startsWith("/workflows") },
      ]}
    />
  );
}`}
      />

      <H2>Props</H2>
      <PropsTable
        rows={[
          { name: "brand", type: "ReactNode", description: "Logo and product name, shown first." },
          { name: "breadcrumb", type: "ReactNode", description: "Workspace or section context after the brand." },
          { name: "items", type: "NavbarItem[]", default: "[]", description: "Navigation items (see below)." },
          { name: "actions", type: "ReactNode", description: "Right-aligned area for buttons and the user menu." },
          { name: "sticky", type: "boolean", default: "false", description: "Keeps the bar at the top while scrolling." },
          { name: "linkComponent", type: "ElementType", default: '"a"', description: "Component used for items that have an href." },
          { name: "navLabel", type: "string", default: '"Main"', description: "Accessible name of the navigation landmark." },
        ]}
      />
      <H2>NavbarItem</H2>
      <PropsTable
        rows={[
          { name: "label", type: "ReactNode", description: "Required. Item text." },
          { name: "href", type: "string", description: "Renders a link. Omit to render a button." },
          { name: "onClick", type: "(event) => void", description: "Click handler. On small screens the menu closes after a click." },
          { name: "active", type: "boolean", description: "Marks the current page: sets aria-current and the selected style." },
          { name: "icon", type: "ReactNode", description: "Icon before the label." },
          { name: "disabled", type: "boolean", description: "Dims the item and ignores clicks." },
          { name: "id", type: "string", description: "Stable React key. Defaults to the index." },
        ]}
      />

      <H2>Accessibility</H2>
      <List>
        <li>Renders a <Code>&lt;header&gt;</Code> with a labeled <Code>&lt;nav&gt;</Code> landmark.</li>
        <li>The menu button reports <Code>aria-expanded</Code> and controls the item list.</li>
        <li>The current page is exposed with <Code>aria-current="page"</Code>, not just color.</li>
      </List>
      <Callout>
        A left sidebar is not part of the library yet. This site's sidebar is built with Lane's tokens and is a good starting point.
      </Callout>
    </>
  );
}
