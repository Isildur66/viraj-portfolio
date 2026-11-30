/**
 * Content types. Strings support two inline markers (see components/ui/Rich.tsx):
 *   **bold**                — rendered as <strong>
 *   [[TODO: something]]     — a visible amber placeholder in dev, removed in production
 *   [[CONFIRM]]             — "needs Viraj's sign-off" marker in dev, removed in production
 * A string that is ONLY a TODO is treated as "no content yet": the block is hidden in production.
 */

export type Stat = {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  kicker: string; // the theme that links the four stats, e.g. "Scale"
  label: string; // a plain-language sentence that finishes the number
  source: string; // where it comes from
};

export type Section = {
  id: string;
  label: string; // chess-move label, e.g. "01 · e4 — ABOUT"
  headline: string; // use " / " to force a line break
  intro?: string;
};

export type InfoCard = { title: string; heading: string; body: string; emphasised?: boolean };

export type Job = {
  company: string;
  role: string;
  domain?: string;
  location: string;
  dates: string;
  summary: string;
  bullets: string[];
  metrics: string[];
};

export type Belief = { n: number; line: string };

export type DiagramId = "hitl" | "reverse-factoring" | "playbook" | "poc" | "ar";

export type CaseStudy = {
  id: string;
  title: string;
  category: string;
  status: string;
  company: string;
  hook: string;
  tags: string[];
  metrics: string[];
  featured?: boolean;
  thumb: DiagramId;
  diagram?: "hitl" | "reverse-factoring";
  belief?: Belief;
  blocks: {
    problem: string;
    role: string;
    constraints: string | string[];
    options: string | string[];
    decision: string;
    shipped: string | string[];
    measured: string;
    outcome: string | string[];
    differently?: string;
  };
};

export type Principle = { title: string; body: string; source: string };

export type ToolGroup = { title: string; items: string[] };

export type ContactRow = {
  kind: "email" | "linkedin" | "resume";
  label: string;
  value: string;
  href: string;
};
