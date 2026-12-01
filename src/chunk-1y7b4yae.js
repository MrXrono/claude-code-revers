// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vV } from "/$bunfs/root/chunk-dbp7h2th.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { jNn, PVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { ive } from "/$bunfs/root/chunk-gagzmw05.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function oud(t) {
  let i = t ? jNn(t) : PVe(),
    r = ive(i, { unrepresentable: "any" });
  return (hIn(r, !1), y(r, null, 2));
}
function rud(t) {
  if (!k(t)) return;
  let i = ["properties", "permissions", "properties", "defaultMode"].reduce((e, n) => {
    if (!k(e)) return;
    return e[n];
  }, t);
  if (!k(i)) return;
  let r = i.enum;
  if (Array.isArray(r) && r.includes("default") && !r.includes(vV)) r.push(vV);
}
var c = /^@internal(?:\b|$)/;
function f(t) {
  return typeof t === "string" && c.test(t);
}
function hIn(t, i) {
  if (Array.isArray(t)) {
    for (let e of t) hIn(e, i);
    return;
  }
  if (!k(t)) return;
  if (i && f(t.description)) {
    let e = t.description.replace(/^@internal\s*/, "").trim();
    if (e) t.description = e;
    else delete t.description;
  }
  let r = t.properties;
  if (!i && k(r))
    for (let e of Object.keys(r)) {
      let n = r[e],
        s = k(n) ? n.description : void 0;
      if (f(s)) {
        if ((delete r[e], Array.isArray(t.required)))
          t.required = t.required.filter((o) => o !== e);
      }
    }
  if (!i)
    for (let e of ["anyOf", "oneOf"]) {
      let n = t[e];
      if (Array.isArray(n)) {
        let s = n.filter((o) => !k(o) || !f(o.description));
        if (s.length === 0) delete t[e];
        else t[e] = s;
      }
    }
  for (let e of Object.values(t)) hIn(e, i);
}
export { oud, rud, hIn };
