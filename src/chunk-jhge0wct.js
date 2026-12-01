// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { kyd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { dRn } from "/$bunfs/root/chunk-2gz3wrwr.js";
var r = 4096;
function u1i(...n) {
  for (let [e, o] of n.flatMap(Object.entries)) {
    let t = f1i(e, o);
    if (t !== void 0) for (let i of c(e, o).values().filter(s)) lt().heldConnectorLimits.set(i, t);
  }
}
function f1i(n, e) {
  {
    let o = new Set([
      dRn(Reflect.get(e, "orgMaxPermission")),
      ...c(n, e).map((t) => (s(t) ? lt().heldConnectorLimits.get(t) : "blocked")),
    ]);
    return o.has("blocked") ? "blocked" : o.has("ask") ? "ask" : void 0;
  }
  return;
}
function s(n) {
  let e = lt().heldConnectorLimits;
  return e.has(n) || (e.size < r && n.length <= r);
}
function c(n, e) {
  let o = Reflect.get(e, "url"),
    t = typeof o === "string" ? URL.parse(o, "http://ccr")?.href : void 0,
    i = kyd(t ?? "");
  return [n.toLowerCase(), ...(t !== void 0 && i.length === 0 ? [t] : i)];
}
export { u1i, f1i };
