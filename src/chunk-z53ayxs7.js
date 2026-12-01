// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { m1 } from "/$bunfs/root/chunk-km97xqf9.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { No } from "/$bunfs/root/chunk-g9vxew3r.js";
function _Yl(e) {
  return Qe(y(m1(e))).slice(0, 16);
}
function d(e) {
  if (!Array.isArray(e)) return [];
  return e.filter(
    (n) =>
      typeof n === "object" &&
      n !== null &&
      typeof n.name === "string" &&
      typeof n.listing === "string" &&
      ((typeof n.definition === "object" && n.definition !== null) || typeof n.sameAs === "string"),
  );
}
function sYe(e, n = new Set()) {
  let s = new Map();
  for (let i of e) {
    if (
      i.type !== "attachment" ||
      i.attachment?.type !== "deferred_tools_delta" ||
      typeof i.uuid !== "string" ||
      n.has(i.uuid)
    )
      continue;
    let r = new Map();
    for (let t of d(i.attachment.surfacedDefinitions)) {
      if ("definition" in t) {
        r.set(t.name, { definition: t.definition, listing: t.listing, definedIn: i.uuid });
        continue;
      }
      let o = s.get(t.sameAs)?.get(t.name);
      if (o !== void 0) r.set(t.name, o);
    }
    if (r.size > 0) s.set(i.uuid, r);
  }
  return s;
}
function J2s(e) {
  let n = new Set();
  for (let s of e.values()) for (let i of s.keys()) n.add(i);
  return n;
}
function _An(e, n) {
  let s = sYe(e, n),
    i = new Map(),
    r = new Set(),
    t = new Map();
  for (let o of e) {
    if (
      o.type !== "attachment" ||
      o.attachment?.type !== "deferred_tools_delta" ||
      (typeof o.uuid === "string" && n.has(o.uuid))
    )
      continue;
    for (let f of No(o.attachment.removedByBlock)) if (i.has(f)) r.add(f);
    if (typeof o.uuid !== "string") continue;
    for (let [f, a] of s.get(o.uuid) ?? []) i.set(f, a), r.delete(f), t.set(f, (t.get(f) ?? 0) + 1);
  }
  return { definedByValue: i, withdrawn: r, timesDefined: t };
}
function SAn(e, n) {
  return e !== void 0 && Object.hasOwn(e, n) ? e[n] : void 0;
}
export { _Yl, sYe, J2s, _An, SAn };
