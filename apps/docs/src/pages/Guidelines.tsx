import { Callout, Code, H2, List, P, PageHeader, SimpleTable } from "../components/ui";
import { Link } from "../router";

export default function Guidelines() {
  return (
    <>
      <PageHeader
        title="Guidelines"
        lead="The rules that keep every Growlane product looking and behaving the same. Follow these when you build with Lane or design new screens."
      />

      <H2>Principles</H2>
      <List>
        <li>
          <strong>Quiet confidence.</strong> Flat, border-defined surfaces. Whitespace and hairlines do the work; there is no ornament.
        </li>
        <li>
          <strong>Color has a job.</strong> The primary color means a person acts. Teal means the AI speaks. Status colors mean system state. Nothing else is colored.
        </li>
        <li>
          <strong>AI is transparent.</strong> Every AI output is labeled "AI-generated", shows its sources, and offers feedback.
        </li>
        <li>
          <strong>Accessible by default.</strong> WCAG AA text contrast, visible focus, full keyboard support, reduced motion respected.
        </li>
        <li>
          <strong>One system, many products.</strong> Products differ by name, logo and content, not by restyling components.
        </li>
      </List>

      <H2>Color</H2>
      <SimpleTable
        head={["Use", "Token", "Rule"]}
        rows={[
          ["Page background", <Code key="1">canvas</Code>, "Every container sits on it as a surface with a 1px border."],
          ["Primary actions", <Code key="2">primary</Code>, "One primary button per view."],
          ["Links, focus, selection", <><Code key="3">link</Code>, <Code key="4">focusRing</Code>, <Code key="5">selected</Code></>, "Keep them consistent across the product."],
          ["AI content", <Code key="6">ai</Code>, "Only for AI labels, streaming, citations and prompt actions. Never for ordinary buttons or decoration."],
          ["Status", <><Code key="7">success</Code>, <Code key="8">warning</Code>, <Code key="9">error</Code></>, "Always pair color with an icon and a text label."],
        ]}
      />

      <H2>Shape, depth and motion</H2>
      <List>
        <li>
          Controls (buttons, inputs, badges, switches, avatars) use a <strong>4px</strong> radius. Containers (cards, modals, menus, toasts) use <strong>8px</strong>.
        </li>
        <li>
          <strong>No pill shapes</strong>, no gradients, no glows, no glassmorphism.
        </li>
        <li>
          Static surfaces use a 1px border, not a shadow. Only floating layers (modals, menus, toasts) get the soft floating shadow.
        </li>
        <li>
          Motion is calm: 150ms for state changes, 200ms for surfaces entering, ease-out, no bounce. Reduced-motion users get none.
        </li>
      </List>

      <H2>AI patterns</H2>
      <List>
        <li>Label AI output with an "AI-generated" chip in the AI color.</li>
        <li>Show the sources behind factual claims as clickable chips.</li>
        <li>Offer thumbs up / down feedback on summaries and answers.</li>
        <li>Never use sparkle or magic-wand icons, and never use purple, for AI.</li>
      </List>
      <Callout title="Components coming">
        The AI label, streaming message, source chip and prompt input are specified in the design guidelines and will land in the library after the current seven components.
      </Callout>

      <H2>Content</H2>
      <List>
        <li>Calm, direct and matter-of-fact. Say "3 workflows completed", not "Awesome! Everything ran smoothly!".</li>
        <li>Sentence case for headings, navigation, buttons and badges.</li>
        <li>
          Buttons are short verb-noun phrases: <Code>Create workflow</Code>, <Code>Export CSV</Code>, <Code>Retry sync</Code>.
        </li>
        <li>Errors say what happened and what to do next.</li>
        <li>Use tabular numbers for metrics, latency and timestamps.</li>
      </List>

      <H2>Accessibility checklist</H2>
      <List>
        <li>Text contrast of at least 4.5:1. Run <Code>auditTheme()</Code> on any custom theme (see the <Link to="/theme-creator">theme creator</Link>).</li>
        <li>Interactive targets at least 32px high; 44px on touch devices.</li>
        <li>Never remove focus outlines.</li>
        <li>Never rely on color alone to communicate state.</li>
        <li>Give icon-only buttons an <Code>aria-label</Code>.</li>
      </List>
      <P>
        The complete specification ships with the package as <Code>DESIGN.md</Code>, written so design tools and coding assistants can follow it.
      </P>
    </>
  );
}
