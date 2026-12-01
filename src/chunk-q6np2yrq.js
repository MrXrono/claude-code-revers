// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xae } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Rja, nci, oci, xja } from "/$bunfs/root/chunk-km97xqf9.js";
var n = {
    marks: ["claude", "anthropic", "anthropics"],
    builtinLead: "cc-plugin",
    products: ["claude-code", "claude-mods"],
  },
  c = [...n.marks, n.builtinLead],
  E = [...n.marks, ...n.products],
  l = (e) => new Set(e.map((s) => oci(s).join(""))),
  p = l(c),
  u = l(E),
  m = Math.max(...[...p, ...u].map((e) => e.length)),
  a = (e) => new Intl.ListFormat("en", { type: "disjunction" }).format(e.map((s) => `"${s}"`)),
  d = "Name it for what it does.",
  Aul = "If this is one of Anthropic's own plugins, validate the marketplace that lists it.";
function GVt(e) {
  let s = nci.test(e),
    o = (s ? xae(e) : e).toLowerCase(),
    r = s ? `"${e}" (read as "${o}")` : `"${e}"`,
    i = oci(o);
  if (
    [...xja(o, m)].some(({ joined: t, isWhole: g }) => (g ? u : p).has(t)) ||
    Rja.test(o) ||
    Rja.test(i.join(""))
  )
    return {
      severity: "error",
      message:
        `Plugin name ${r} is reserved: it passes as one of Anthropic's own. A third party's plugin name cannot start with ${a(c.map((t) => `${t}-`))}, be ${a(E)}, or put "official" beside "claude" or "anthropic". ` +
        d,
    };
  return n.marks.some((t) => i.includes(t))
    ? { severity: "warning", message: `Plugin name ${r} reads as one of Anthropic's own. ` + d }
    : void 0;
}
export { Aul, GVt };
