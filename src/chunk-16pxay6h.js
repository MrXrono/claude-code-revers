// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var WWt = String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}`;
function Irs(n) {
  return n.lastIndexOf("}") + 1;
}
function s(n, e) {
  let r = Irs(n);
  return n.slice(0, r).replace(new RegExp(WWt, "g"), e) + n.slice(r);
}
function pfe(n) {
  return new RegExp(WWt).test(n.slice(0, Irs(n)));
}
function GWt(n) {
  let e = [],
    r = 0;
  for (let t of n.slice(0, Irs(n)).matchAll(new RegExp(WWt, "g")))
    e.push(n.slice(r, t.index)), (r = t.index + t[0].length);
  return (e.push(n.slice(r)), e);
}
function ipo(n) {
  return s(n, (e) => "x".repeat(e.length));
}
function DAt(n) {
  return s(n, (e, r) => `\${${r}}`);
}
export { WWt, Irs, pfe, GWt, ipo, DAt };
