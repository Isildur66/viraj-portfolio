import { Fragment } from "react";

/** Show [[TODO]] / [[CONFIRM]] placeholders in dev, or anywhere with NEXT_PUBLIC_SHOW_TODOS=1. */
export const SHOW_TODOS =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_TODOS === "1";

const TOKEN = /(\*\*[^*]+\*\*|\[\[TODO:?[^\]]*\]\]|\[\[CONFIRM\]\])/g;

/** Text with markers removed — what a production visitor sees. */
export function plain(s: string) {
  return s
    .replace(/\[\[TODO:?[^\]]*\]\]/g, "")
    .replace(/\[\[CONFIRM\]\]/g, "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** True when the visitor would see nothing (string is only placeholders). */
export function isEmpty(v: string | string[] | undefined): boolean {
  if (v === undefined) return true;
  const arr = Array.isArray(v) ? v : [v];
  if (SHOW_TODOS) return arr.every((s) => s.trim() === "");
  return arr.every((s) => plain(s) === "");
}

/** Filter a list down to the items a visitor should see. */
export function visible(items: string[]) {
  return items.filter((s) => !isEmpty(s));
}

export function Rich({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter((p) => p !== "");
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("[[TODO")) {
          if (!SHOW_TODOS) return null;
          const t = p.slice(2, -2).replace(/^TODO:?\s*/, "");
          return (
            <span key={i} className="todo" title="Placeholder — Viraj to supply">
              TODO: {t || "fill in"}
            </span>
          );
        }
        if (p === "[[CONFIRM]]") {
          if (!SHOW_TODOS) return null;
          return (
            <span key={i} className="todo" title="Draft copy — needs Viraj's confirmation">
              confirm
            </span>
          );
        }
        // trim the space that preceded a removed placeholder
        const next = parts[i + 1];
        const text = !SHOW_TODOS && next && next.startsWith("[[") ? p.replace(/\s+$/, "") : p;
        return <Fragment key={i}>{text}</Fragment>;
      })}
    </>
  );
}
