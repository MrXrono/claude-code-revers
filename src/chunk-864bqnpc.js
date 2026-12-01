// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { ive } from "/$bunfs/root/chunk-gagzmw05.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function i(r) {
  return r;
}
function _jr(r) {
  return i(new Set(r));
}
function R3l(r) {
  let t = new Set(),
    n = (e) => {
      if (Array.isArray(e)) e.forEach(n);
      else if (De(e)) {
        let { properties: o } = e;
        if (typeof o === "object" && o !== null) for (let a of Object.keys(o)) t.add(a);
        Object.values(e).forEach(n);
      }
    };
  try {
    n(ive(r, { unrepresentable: "any" }));
  } catch {}
  return i(t);
}
function oAn(r, t) {
  let n;
  return ur(
    (r ?? [])
      .map((e) =>
        typeof e === "number" || (typeof e === "string" && (n ??= t()).has(e)) ? String(e) : "*",
      )
      .join("."),
  );
}
var l = new Set(["type", "subtype", "hook_event_name"]);
function qaa(r) {
  if (r?.code !== "invalid_union") return r?.path ?? [];
  let t = [];
  for (let n of r.errors) {
    let e = n.some(({ path: o }) => o.length === 1 && o.every((a) => l.has(a))) ? [] : qaa(n[0]);
    if (e.length > t.length) t = e;
  }
  return [...r.path, ...t];
}
export { _jr, R3l, oAn, qaa };
