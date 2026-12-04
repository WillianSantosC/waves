#!/usr/bin/env node
// Checks a PR body against templates/pull-request.md (or --template). Runs on node or bun, no dependencies.
// Usage: node validate-pr.mjs --file body.md --title "feat(scope): subject" [--mode review|template] [--template path]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const COMMENT = /<!--[\s\S]*?-->/g;
const CHECKED = /^[-*+]\s*\[[xX]\]/;
const BULLET = /^[-*+]\s*(.+)$/;
const ISSUE = /^(?:[-*+]\s*)?(Closes|Fixes|Resolves|Relates to)\s+(#\d+|[A-Z][A-Z0-9]*-\d+)$/i;
const STEP = /^\d+\.\s+\S/;
const TITLE = /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([a-z0-9][a-z0-9/-]*\))?!?: .+$/;
// A template line the author must replace: `<...>`, a bare `-` or `1.`, or a trailing `#`.
const PLACEHOLDER = /<[^>]+>|^([-*+]|\d+\.)$|#$/;

const lines = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean);
const isNa = (text) => text.trim() === "N/A";

function parse(raw) {
  const text = raw.replace(/\r\n/g, "\n");
  if (!/^##\s+\S/m.test(text)) return [];
  return text.split(/^##\s+/m).filter(Boolean).map((part) => {
    const nl = part.indexOf("\n");
    return { title: (nl === -1 ? part : part.slice(0, nl)).trim(), body: nl === -1 ? "" : part.slice(nl + 1) };
  });
}

function loadTemplate(path) {
  return parse(readFileSync(path, "utf8")).map(({ title, body }) => ({
    title,
    placeholders: lines(body.replace(COMMENT, "")).filter((l) => PLACEHOLDER.test(l)),
  }));
}

function checkStructure(sections, template) {
  const want = template.map((s) => s.title);
  const got = sections.map((s) => s.title);
  if (got.length === 0) return ["The body has none of the template's sections."];
  const extra = got.filter((t) => !want.includes(t));
  if (extra.length) return [`Unexpected section(s): ${extra.join(", ")}.`];
  const missing = want.filter((t) => !got.includes(t));
  if (missing.length) return [`Missing section(s): ${missing.join(", ")}.`];
  const i = want.findIndex((t, n) => got[n] !== t);
  return i === -1 ? [] : [`Sections out of order: expected "${want[i]}" at position ${i + 1}, found "${got[i] ?? "nothing"}".`];
}

function checkPlaceholders(raw, find, template) {
  const errors = /<!--[\s\S]*?-->/.test(raw) ? ["Remove every <!-- ... --> template comment."] : [];
  for (const { title, placeholders } of template) {
    const body = find(title);
    if (body === undefined) continue;
    for (const p of placeholders) if (lines(body).includes(p)) errors.push(`"${title}" still holds the placeholder "${p}".`);
  }
  return errors;
}

const notEmpty = (title) => (body) => (body.trim() ? [] : [`"${title}" needs content or N/A.`]);

const checks = [
  { id: "PR010", name: "Title", modes: ["template", "review"], run: ({ title }) =>
      title === undefined || TITLE.test(title) ? [] : ["Title must follow Conventional Commits: `type(scope): subject`, lowercase scope."] },
  { id: "PR001", name: "Structure", modes: ["template", "review"], run: ({ sections, template }) => checkStructure(sections, template) },
  { id: "PR002", name: "Placeholders", modes: ["template", "review"], run: ({ raw, find, template }) => checkPlaceholders(raw, find, template) },
  { id: "PR003", name: "Type of Change", modes: ["template", "review"], section: "Type of Change", run: (_, body) => {
      const n = lines(body).filter((l) => CHECKED.test(l)).length;
      return n === 1 ? [] : [n === 0 ? "Check exactly one type." : `Check exactly one type; ${n} are checked.`];
    } },
  { id: "PR004", name: "Reviewer Notes", modes: ["template", "review"], section: "Reviewer Notes", run: (_, body) => notEmpty("Reviewer Notes")(body) },
  { id: "PR005", name: "Additional Context", modes: ["template", "review"], section: "Additional Context", run: (_, body) => notEmpty("Additional Context")(body) },
  { id: "PR006", name: "Summary", modes: ["review"], section: "Summary", run: ({ template }, body) => {
      const placeholders = template.find((s) => s.title === "Summary")?.placeholders ?? [];
      const unchecked = (l) => l.replace(/^[-*+]\s*\[[xX]\]\s*/, "- [ ] ");
      const done = lines(body).filter((l) => CHECKED.test(l) && !placeholders.includes(unchecked(l)));
      return done.length ? [] : ["Summary needs at least one item checked `- [x]`."];
    } },
  { id: "PR007", name: "Related Issues", modes: ["review"], section: "Related Issues", run: (_, body) => {
      if (isNa(body)) return [];
      const ls = lines(body);
      if (!ls.length) return ["Related Issues needs an issue reference or N/A."];
      if (ls.some(isNa)) return ["Related Issues cannot mix N/A with references."];
      const bad = ls.find((l) => !ISSUE.test(l));
      return bad ? [`Invalid reference "${bad}"; use Closes|Fixes|Resolves|Relates to #123 or KEY-123, or N/A alone.`] : [];
    } },
  { id: "PR008", name: "Success Criteria", modes: ["review"], section: "Success Criteria", run: (_, body) => {
      const ok = lines(body).some((l) => { const c = l.match(BULLET)?.[1]?.trim(); return c && c.length >= 3 && !isNa(c); });
      return ok ? [] : ["Success Criteria needs at least one bullet with an observable outcome; N/A is not allowed."];
    } },
  { id: "PR009", name: "How to Validate", modes: ["review"], section: "How to Validate", run: (_, body) =>
      lines(body).some((l) => STEP.test(l)) ? [] : ["How to Validate needs at least one numbered step `1. ...`; N/A is not allowed."] },
];

function arg(args, name) {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const v = args[i + 1];
  if (!v || v.startsWith("--")) { console.error(`${name} needs a value`); process.exit(2); }
  return v;
}

const args = process.argv.slice(2);
const mode = arg(args, "--mode") ?? "review";
if (!["review", "template"].includes(mode)) { console.error('--mode is "review" or "template"'); process.exit(2); }
const file = arg(args, "--file");
const raw = (file ? readFileSync(file, "utf8") : process.env.PR_BODY ?? "").replace(/\r\n/g, "\n");
if (!raw.trim()) { console.error("No PR body: pass --file or set PR_BODY."); process.exit(2); }
const title = arg(args, "--title") ?? process.env.PR_TITLE;
const template = loadTemplate(arg(args, "--template") ?? join(dirname(fileURLToPath(import.meta.url)), "../templates/pull-request.md"));
const sections = parse(raw);
const find = (t) => sections.find((s) => s.title === t)?.body;
const ctx = { raw, title, sections, template, find };

let failed = 0;
for (const c of checks.filter((c) => c.modes.includes(mode))) {
  const body = c.section ? find(c.section) : undefined;
  const errors = c.section && body === undefined ? [] : c.run(ctx, body);
  console.log(`${errors.length ? "✗" : "✓"} ${c.name} (${c.id})`);
  for (const e of errors) console.log(`    ${e}`);
  failed += errors.length ? 1 : 0;
}
console.log(failed ? `FAIL: ${failed} check(s)` : "PASS: PR body matches the template");
process.exit(failed ? 1 : 0);
