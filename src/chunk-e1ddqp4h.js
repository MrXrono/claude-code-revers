// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sm, xw, S6, Lz, fM, ap, FS, Que, Lf } from "/$bunfs/root/chunk-dp4gr656.js";
function kie(t) {
  return (
    t.startsWith(`<${ap}>`) ||
    t.startsWith(`<${FS}>`) ||
    r(t) ||
    t.startsWith(`<${S6}>`) ||
    t.startsWith(`<${Lz}>`) ||
    t.startsWith(`<${fM}>`) ||
    t.startsWith(`<${Lf}>`)
  );
}
function r(t) {
  return t.startsWith(`<${xw}>`) || t.startsWith(`<${Sm}>`);
}
var o = [
  [`<${Sm}>`, "record"],
  [`<${ap}>`, "output"],
  [`<${FS}>`, "output"],
  [`<${Que}>`, "caveat"],
];
function zkt(t) {
  let n = t.message?.content,
    e = Array.isArray(n)
      ? n.findLast((s) => s?.type === "text")?.text
      : typeof n === "string"
        ? n
        : void 0;
  if (typeof e !== "string") return;
  return o.find(([s]) => e.startsWith(s))?.[1];
}
function yve(t) {
  return zkt(t) !== void 0;
}
function NIn(t) {
  return r5o(t) !== void 0;
}
function r5o(t) {
  let n = t.message?.content,
    e = Array.isArray(n)
      ? n.findLast((s) => s?.type === "text")?.text
      : typeof n === "string"
        ? n
        : void 0;
  if (typeof e !== "string") return;
  if (e.startsWith(`<${S6}>`)) return "input";
  return e.startsWith(`<${Lz}>`) || e.startsWith(`<${fM}>`) ? "output" : void 0;
}
export { kie, zkt, yve, NIn, r5o };
