// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { pm, mIn, jge } from "/$bunfs/root/chunk-abj28dzx.js";
function i() {
  return c(
    jge(mIn(), "globalConfig"),
    Yt("userSettings") ? jge(ge("userSettings")?.env, "userSettings") : {},
    jge(ge("flagSettings")?.env, "flagSettings"),
    jge(ge("policySettings")?.env, "policySettings"),
  );
}
function fst() {
  return g(pm(), i());
}
function g(s, n) {
  let r = new Set(Object.keys(n).map((e) => e.toUpperCase())),
    t = { ...s };
  for (let e of Object.keys(t)) if (!(e in n) && r.has(e.toUpperCase())) delete t[e];
  return Object.assign(t, n);
}
function c(...s) {
  let n = new Map();
  for (let t of s)
    for (let [e, o] of Object.entries(t)) n.set(e.toUpperCase(), { key: e, value: o });
  let r = {};
  for (let { key: t, value: e } of n.values()) r[t] = e;
  return r;
}
export { fst };
