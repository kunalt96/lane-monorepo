import { useRef, useState } from "react";
import { Button, Modal } from "@kuntiwar/lane-react";
import { Callout, Code, Demo, H2, ImportSnippet, List, P, PageHeader, PropsTable } from "../components/ui";

function StandardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Create workflow</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create workflow"
        description="Give your workflow a name. You can change it later."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Create workflow</Button>
          </>
        }
      >
        <P>Modals trap focus, close on Escape and lock page scroll.</P>
      </Modal>
    </>
  );
}

function AlertDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Delete workspace
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        variant="alert"
        size="sm"
        title="Delete this workspace?"
        description="All workflows and run history will be removed. This cannot be undone."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Keep workspace
            </Button>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Delete workspace
            </Button>
          </>
        }
      />
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open drawer
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        variant="drawer"
        title="Run details"
        description="Incident #418"
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <P>Drawers slide in from the right and are good for details and settings that keep the page in context.</P>
      </Modal>
    </>
  );
}

function FocusDemo() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Rename workflow
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Rename workflow"
        initialFocusRef={inputRef}
        footer={<Button onClick={() => setOpen(false)}>Save</Button>}
      >
        <input ref={inputRef} className="docs-input" style={{ width: "100%" }} defaultValue="Nightly sync" aria-label="Workflow name" />
      </Modal>
    </>
  );
}

export default function ModalPage() {
  return (
    <>
      <PageHeader title="Modal" lead="A dialog that asks for attention: a standard dialog, a destructive alert, or a side drawer." />
      <ImportSnippet names="Modal" />

      <H2>Standard</H2>
      <Demo
        code={`function StandardDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Create workflow</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Create workflow"
        description="Give your workflow a name. You can change it later."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Create workflow</Button>
          </>
        }
      >
        Modals trap focus, close on Escape and lock page scroll.
      </Modal>
    </>
  );
}`}
      >
        <StandardDemo />
      </Demo>

      <H2>Alert</H2>
      <P>
        Use <Code>variant="alert"</Code> to confirm destructive actions. It is announced as an <Code>alertdialog</Code>, shows a warning icon, and does <strong>not</strong> close when the backdrop is clicked, so it has to be dismissed on purpose.
      </P>
      <Demo
        code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  variant="alert"
  size="sm"
  title="Delete this workspace?"
  description="All workflows and run history will be removed. This cannot be undone."
  footer={
    <>
      <Button variant="secondary" onClick={() => setOpen(false)}>Keep workspace</Button>
      <Button variant="danger" onClick={() => setOpen(false)}>Delete workspace</Button>
    </>
  }
/>`}
      >
        <AlertDemo />
      </Demo>

      <H2>Drawer</H2>
      <Demo
        code={`<Modal
  open={open}
  onClose={() => setOpen(false)}
  variant="drawer"
  title="Run details"
  description="Incident #418"
  footer={<Button onClick={() => setOpen(false)}>Done</Button>}
>
  …
</Modal>`}
      >
        <DrawerDemo />
      </Demo>

      <H2>Choosing what gets focus</H2>
      <P>
        Focus moves into the modal when it opens. By default it goes to the first focusable element; pass <Code>initialFocusRef</Code> to choose another.
      </P>
      <Demo
        code={`const inputRef = useRef<HTMLInputElement>(null);

<Modal open={open} onClose={close} title="Rename workflow" initialFocusRef={inputRef}>
  <input ref={inputRef} defaultValue="Nightly sync" aria-label="Workflow name" />
</Modal>`}
      >
        <FocusDemo />
      </Demo>

      <H2>Props</H2>
      <PropsTable
        rows={[
          { name: "open", type: "boolean", description: "Required. Whether the modal is shown." },
          { name: "onClose", type: "() => void", description: "Required. Called on Escape, close button and (when allowed) backdrop click. You decide how to close." },
          { name: "title", type: "ReactNode", description: "Heading. Also becomes the accessible name." },
          { name: "description", type: "ReactNode", description: "Text under the title, linked with aria-describedby." },
          { name: "children", type: "ReactNode", description: "Body. Scrolls if it is taller than the screen." },
          { name: "footer", type: "ReactNode", description: "Usually buttons. Right-aligned; stacked on small screens." },
          { name: "variant", type: '"standard" | "alert" | "drawer"', default: '"standard"', description: "Dialog, destructive confirmation, or right-hand drawer." },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Dialog: 400 / 520 / 720px wide. Drawer: 360 / 420 / 560px." },
          { name: "closeOnOverlayClick", type: "boolean", default: "true (false for alert)", description: "Close when the backdrop is clicked." },
          { name: "closeOnEscape", type: "boolean", default: "true", description: "Close on the Escape key." },
          { name: "hideCloseButton", type: "boolean", default: "false", description: "Hides the X button." },
          { name: "initialFocusRef", type: "RefObject<HTMLElement>", description: "Element to focus on open." },
          { name: "aria-label", type: "string", description: "Accessible name when there is no title." },
          { name: "className", type: "string", description: "Class for the panel." },
        ]}
      />

      <H2>Behavior and accessibility</H2>
      <List>
        <li>Focus is trapped inside while open and restored to the trigger on close.</li>
        <li>Page scroll is locked (without layout shift) and the modal is rendered in a portal on <Code>document.body</Code>.</li>
        <li>Roles: <Code>dialog</Code>, or <Code>alertdialog</Code> for alerts, with <Code>aria-modal</Code>, <Code>aria-labelledby</Code> and <Code>aria-describedby</Code>.</li>
        <li>The portal re-applies the active theme, so a modal inside a nested <Code>ThemeProvider</Code> uses that theme.</li>
        <li>Enter and exit are animated; reduced-motion users get no animation.</li>
      </List>
      <Callout title="Server rendering">
        Modals render nothing on the server and mount on the client, so they are safe in Next.js and other SSR setups.
      </Callout>
    </>
  );
}
