// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
function cPt(t, r) {
  switch (r) {
    case "bash":
      return `!${t}`;
    default:
      return t;
  }
}
function WE(t) {
  if (t.startsWith("!")) return "bash";
  return "prompt";
}
function NU(t) {
  if (WE(t) === "prompt") return t;
  return t.slice(1);
}
function nGn(t) {
  return t === "!";
}
function Vil({ nextValue: t, value: r, cursorOffset: n, mode: o }) {
  let e = WE(t);
  if (n !== 0 || e === "prompt" || e === o) return !1;
  return t.length === r.length + 1 || r.length === 0;
}
export { cPt, WE, NU, nGn, Vil };
