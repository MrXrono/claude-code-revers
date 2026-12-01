// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PUe } from "/$bunfs/root/chunk-j1694q4f.js";
import { jdi, vVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Wvt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Pkn } from "/$bunfs/root/chunk-2e0txnsr.js";
function QCi(e) {
  if (!e?.length) return;
  let o = Object.create(null);
  for (let r of e) {
    if (!r?.org_max_permission || r.org_max_permission === "allow") continue;
    let s = vVe().safeParse(r.org_max_permission);
    o[r.name] = s.success ? s.data : "blocked";
  }
  return Object.keys(o).length > 0 ? o : void 0;
}
function opn(e, o) {
  let r = PUe({ readFrom: o ?? e.readFrom }),
    s = r === void 0 ? { scope: "dynamic" } : { scope: "project", readFrom: r },
    n;
  if (e.type === "http" || e.type === "sse") {
    let { tools: t, ...c } = e,
      a = jdi(c),
      i = QCi(t);
    n = { ...a, ...(i && { toolPermissions: i }), ...s };
  } else n = { ...e, ...s };
  if (p(e)) delete n.displayName;
  return Pkn(e, Wvt(e, n));
}
function aal(e, o) {
  let r = opn(e, o);
  if (!p(e)) return r;
  let { scope: s, displayName: n } = e,
    t = r;
  if (((t.scope = s), typeof n === "string")) t.displayName = n;
  return t;
}
function p(e) {
  let o = "scope" in e ? e.scope : void 0;
  return o !== void 0 && o !== "dynamic" && o !== "claudeai";
}
export { QCi, opn, aal };
