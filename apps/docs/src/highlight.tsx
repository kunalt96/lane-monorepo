import type { ReactNode } from "react";

const TSX_TOKENS =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][A-Za-z0-9.]*)|\b(import|from|export|const|let|return|function|default|type|interface|as|if|else|true|false|null|undefined|new)\b|(\b\d+(?:\.\d+)?\b)/g;

const CLASS_BY_GROUP = ["", "tok-comment", "tok-string", "tok-tag", "tok-keyword", "tok-number"];

/** A small, dependency-free highlighter for the code samples in these docs. */
export function highlight(code: string, lang: "tsx" | "bash" | "css" | "text"): ReactNode[] {
  if (lang === "text") return [code];
  if (lang === "bash") {
    return code.split("\n").flatMap((line, i, all) => {
      const nl = i < all.length - 1 ? "\n" : "";
      const hash = line.indexOf(" #");
      if (line.trimStart().startsWith("#")) return [<span key={i} className="tok-comment">{line + nl}</span>];
      if (hash > -1) {
        return [line.slice(0, hash), <span key={i} className="tok-comment">{line.slice(hash) + nl}</span>];
      }
      return [line + nl];
    });
  }

  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of code.matchAll(TSX_TOKENS)) {
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    let group = 1;
    while (group < match.length && match[group] === undefined) group++;
    out.push(
      <span key={key++} className={CLASS_BY_GROUP[group]}>
        {match[0]}
      </span>,
    );
    last = index + match[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
