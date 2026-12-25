import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@kuntiwar/lane-react";
import { highlight } from "../highlight";

/* ----------------------------- text primitives ---------------------------- */

export function PageHeader({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <header>
      <h1 className="docs-title">{title}</h1>
      {lead ? <p className="docs-lead">{lead}</p> : null}
    </header>
  );
}

export const H2 = ({ children }: { children: ReactNode }) => <h2 className="docs-h2">{children}</h2>;
export const H3 = ({ children }: { children: ReactNode }) => <h3 className="docs-h3">{children}</h3>;
export const P = ({ children }: { children: ReactNode }) => <p className="docs-p">{children}</p>;
export const Code = ({ children }: { children: ReactNode }) => <code className="docs-inline-code">{children}</code>;

export function List({ children }: { children: ReactNode }) {
  return <ul className="docs-list">{children}</ul>;
}

export function Callout({ title, children, tone = "info" }: { title?: string; children: ReactNode; tone?: "info" | "warning" }) {
  return (
    <div className="docs-callout" data-tone={tone} role="note">
      {title ? <strong>{title}</strong> : null}
      <div>{children}</div>
    </div>
  );
}

/* ------------------------------- code blocks ------------------------------ */

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => setCopied(true));
      }}
    >
      {copied ? "Copied" : label}
    </Button>
  );
}

export function CodeBlock({ code, lang = "tsx", title }: { code: string; lang?: "tsx" | "bash" | "css" | "text"; title?: string }) {
  const trimmed = code.replace(/^\n+|\n+$/g, "");
  return (
    <div className="docs-codeblock">
      <div className="docs-codeblock__bar">
        <span>{title ?? lang}</span>
        <CopyButton text={trimmed} />
      </div>
      <pre className="docs-code">
        <code>{highlight(trimmed, lang)}</code>
      </pre>
    </div>
  );
}

/* --------------------------------- demos ---------------------------------- */

/** A live example with a collapsible source view. */
export function Demo({ children, code, padded = true }: { children: ReactNode; code: string; padded?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="docs-demo">
      <div className="docs-demo__preview" data-padded={padded ? "true" : "false"}>
        {children}
      </div>
      <div className="docs-demo__bar">
        <Button size="sm" variant="ghost" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Hide code" : "Show code"}
        </Button>
        {open ? <CopyButton text={code.trim()} /> : null}
      </div>
      {open ? (
        <pre className="docs-code docs-code--flush">
          <code>{highlight(code.replace(/^\n+|\n+$/g, ""), "tsx")}</code>
        </pre>
      ) : null}
    </div>
  );
}

/* ------------------------------- props tables ----------------------------- */

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: ReactNode;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="docs-table-wrap">
      <table className="docs-table">
        <thead>
          <tr>
            <th>Prop</th>
            <th>Type</th>
            <th>Default</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code className="docs-inline-code">{row.name}</code>
              </td>
              <td>
                <code className="docs-type">{row.type}</code>
              </td>
              <td>{row.default ? <code className="docs-inline-code">{row.default}</code> : <span className="docs-muted">—</span>}</td>
              <td>{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="docs-table-wrap">
      <table className="docs-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------ page scaffolding -------------------------- */

export function ImportSnippet({ names }: { names: string }) {
  return <CodeBlock lang="tsx" code={`import { ${names} } from "@kuntiwar/lane-react";`} />;
}

export const Box = ({ children, tall }: { children?: ReactNode; tall?: boolean }) => (
  <div className="docs-box" data-tall={tall ? "true" : undefined}>
    {children}
  </div>
);

export function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
