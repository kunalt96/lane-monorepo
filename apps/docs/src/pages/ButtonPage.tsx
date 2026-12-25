import { useState } from "react";
import { Button, Stack } from "@kuntiwar/lane-react";
import { ArrowIcon, Callout, Code, Demo, H2, ImportSnippet, List, P, PageHeader, PlusIcon, PropsTable } from "../components/ui";

function SavingDemo() {
  const [saving, setSaving] = useState(false);
  return (
    <Button
      loading={saving}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1800);
      }}
    >
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}

export default function ButtonPage() {
  return (
    <>
      <PageHeader title="Button" lead="Triggers an action. Four variants, three sizes, loading state and icon support." />
      <ImportSnippet names="Button" />

      <H2>Variants</H2>
      <P>
        Use one <Code>primary</Code> button per view for the main action. <Code>secondary</Code> and <Code>ghost</Code> are for supporting actions; <Code>danger</Code> is for destructive ones.
      </P>
      <Demo
        code={`<Stack direction="row" gap={3} wrap>
  <Button>Create workflow</Button>
  <Button variant="secondary">Export CSV</Button>
  <Button variant="ghost">View logs</Button>
  <Button variant="danger">Delete</Button>
</Stack>`}
      >
        <Stack direction="row" gap={3} wrap>
          <Button>Create workflow</Button>
          <Button variant="secondary">Export CSV</Button>
          <Button variant="ghost">View logs</Button>
          <Button variant="danger">Delete</Button>
        </Stack>
      </Demo>

      <H2>Sizes</H2>
      <Demo
        code={`<Stack direction="row" gap={3} align="center" wrap>
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
</Stack>`}
      >
        <Stack direction="row" gap={3} align="center" wrap>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Stack>
      </Demo>
      <P>Heights are 32px, 40px and 48px.</P>

      <H2>With icons</H2>
      <P>
        Pass any element to <Code>leftIcon</Code> or <Code>rightIcon</Code>. Icons inherit the button's text color.
      </P>
      <Demo
        code={`<Stack direction="row" gap={3} wrap>
  <Button leftIcon={<PlusIcon />}>Create workflow</Button>
  <Button variant="secondary" rightIcon={<ArrowIcon />}>Continue</Button>
  <Button variant="secondary" iconOnly aria-label="Add item"><PlusIcon /></Button>
</Stack>`}
      >
        <Stack direction="row" gap={3} wrap>
          <Button leftIcon={<PlusIcon />}>Create workflow</Button>
          <Button variant="secondary" rightIcon={<ArrowIcon />}>
            Continue
          </Button>
          <Button variant="secondary" iconOnly aria-label="Add item">
            <PlusIcon />
          </Button>
        </Stack>
      </Demo>
      <Callout tone="warning" title="Icon-only buttons need a name">
        Always pass <Code>aria-label</Code> with <Code>iconOnly</Code> so screen readers can announce the button.
      </Callout>

      <H2>Loading</H2>
      <P>
        <Code>loading</Code> shows a spinner, disables the button and sets <Code>aria-busy</Code>. The label stays so the button does not change width much.
      </P>
      <Demo
        code={`function SavingDemo() {
  const [saving, setSaving] = useState(false);
  return (
    <Button
      loading={saving}
      onClick={() => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1800);
      }}
    >
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}`}
      >
        <SavingDemo />
      </Demo>

      <H2>Disabled and full width</H2>
      <Demo
        code={`<Stack gap={3}>
  <Button disabled>Deploy</Button>
  <Button variant="secondary" disabled>Export CSV</Button>
  <Button fullWidth>Continue</Button>
</Stack>`}
      >
        <Stack gap={3} style={{ maxWidth: 320 }}>
          <Button disabled>Deploy</Button>
          <Button variant="secondary" disabled>
            Export CSV
          </Button>
          <Button fullWidth>Continue</Button>
        </Stack>
      </Demo>

      <H2>Props</H2>
      <PropsTable
        rows={[
          { name: "variant", type: '"primary" | "secondary" | "ghost" | "danger"', default: '"primary"', description: "Visual style. Primary follows the theme's action color." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "32px, 40px or 48px tall." },
          { name: "loading", type: "boolean", default: "false", description: "Shows a spinner, disables the button, sets aria-busy." },
          { name: "fullWidth", type: "boolean", default: "false", description: "Stretches to the width of its container." },
          { name: "leftIcon", type: "ReactNode", description: "Element shown before the label." },
          { name: "rightIcon", type: "ReactNode", description: "Element shown after the label." },
          { name: "iconOnly", type: "boolean", default: "false", description: "Square button for a single icon. Requires aria-label." },
          { name: "disabled", type: "boolean", default: "false", description: "Disables the button." },
          { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Native button type. Defaults to button so it never submits a form by accident." },
          { name: "…rest", type: "ButtonHTMLAttributes", description: "Any other native button attribute (onClick, aria-*, data-*, className, style). Supports ref." },
        ]}
      />

      <H2>Accessibility</H2>
      <List>
        <li>Renders a native <Code>&lt;button&gt;</Code>, so Enter and Space work.</li>
        <li>A 2px focus ring appears for keyboard users only.</li>
        <li>Loading buttons are disabled and announce <Code>aria-busy</Code>.</li>
        <li>Primary label color on the primary background meets 4.5:1 in all built-in themes.</li>
      </List>
    </>
  );
}
