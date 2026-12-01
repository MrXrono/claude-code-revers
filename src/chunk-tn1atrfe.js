// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { GIe, Zg, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
function Dd(n) {
  let t = ge("policySettings")?.strictPluginOnlyCustomization;
  if (t === !0) return !0;
  if (Array.isArray(t)) return t.includes(n);
  return !1;
}
var e = new Set(["plugin", "policySettings", "built-in", "builtin", "bundled"]);
function xB(n) {
  return n !== void 0 && e.has(n);
}
function jce(n, { source: t, plugin: i }) {
  if (t === "plugin") return Rr(i ?? "") === Zg && GIe.some(Dd);
  return !(xB(t) || t === "flagSettings" || t === "mcp") && Dd(n);
}
export { Dd, xB, jce };
