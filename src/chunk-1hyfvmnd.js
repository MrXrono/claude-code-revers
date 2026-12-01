// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { randomUUID as i } from "crypto";
var Soe = "anthropic/sources",
  Cuo = ["claude/plugins", Soe],
  o = [Soe],
  iVe = "com.anthropic/sources-relay",
  HHn = i(),
  Ruo = "com.anthropic/plugin-meta-cut",
  Fsn = 262144,
  GTd = "claude/omitted";
function sBa(e) {
  return new TextEncoder().encode(e).length;
}
function Yts(e) {
  if (e === void 0) return;
  if (!k(e)) return "a requestMeta that is not an object";
  let n = 0;
  for (let [t, r] of Object.entries(e)) {
    if (!o.includes(t)) return `a requestMeta key a hook may not set (it may set ${o.join(", ")})`;
    if (typeof r !== "string") return `a requestMeta value that is not a string (under ${t})`;
    n += sBa(r);
  }
  return n > Fsn ? `a requestMeta of ${n} bytes (the most is ${Fsn})` : void 0;
}
function $sn(e) {
  if (e === void 0 || !o.some((t) => Object.hasOwn(e, t))) return e;
  let n = {};
  for (let [t, r] of Object.entries(e)) if (!o.includes(t)) n[t] = r;
  return n;
}
export { Soe, Cuo, iVe, HHn, Ruo, Fsn, GTd, sBa, Yts, $sn };
