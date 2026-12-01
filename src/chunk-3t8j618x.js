// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
var g = /^[A-Za-z0-9][A-Za-z0-9-]*$/,
  a = new Set(["restricted"]),
  jtl = ["system-prompt-file", "append-system-prompt-file", "append-subagent-system-prompt-file"];
function tN(t, e) {
  return `${t}=${e}`;
}
function Yms(t, e) {
  let n = String(e);
  if (n.length > 1 && n.startsWith("-")) return [tN(t, n)];
  return [t, n];
}
function Hwo(t, e, n) {
  t.push(...Yms(`--${e}`, n));
}
function Mcr(t, e, n, o) {
  let i = 0;
  for (let [r, s] of Object.entries(e)) {
    if (!g.test(r)) {
      o("malformed", JSON.stringify(r));
      continue;
    }
    if (n.has(r)) {
      o("blocked", r);
      continue;
    }
    if (a.has(r)) {
      if (!ui(String(s))) t.push(`--${r}`), i++;
      continue;
    }
    if (s !== "") Hwo(t, r, s), i++;
  }
  return i;
}
export { jtl, tN, Yms, Hwo, Mcr };
