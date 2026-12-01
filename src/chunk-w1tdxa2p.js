// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-gbyrvd0p.js";
import { v8n } from "/$bunfs/root/chunk-sq5dx3nb.js";
import { gh, Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var f = 8,
  m = v8n();
function p(r, n) {
  if (!k(r) || n.size === 0) return r;
  let { type: i, props: t, children: o } = r,
    { source: u, ir: a, ...c } = k(t) ? t : {};
  if (i === "Svg" && typeof u === "string") {
    let e = Qe(u);
    return n.delete(e) ? { ...r, props: { sourceHash: e, ...c } } : r;
  }
  let s = i === "Shader" && k(a) ? m(a) : void 0;
  return {
    ...r,
    ...(s !== void 0 && n.delete(s) && { props: { irHash: s, ...c } }),
    ...(Array.isArray(o) && { children: o.map((e) => p(e, n)) }),
  };
}
function A(r, n) {
  return Array.isArray(n) && n.length <= f && n.every((t) => typeof t === "string" && gh.test(t))
    ? p(r, new Set(n))
    : r;
}
export { A as withHeldParts };
