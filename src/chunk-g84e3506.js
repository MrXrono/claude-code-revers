// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
function h_r() {
  return { uses: new Set(), settled: void 0, withCalls: new Set(), helperCalls: new Set() };
}
function g_r(e, t, r) {
  if (r) {
    if (
      pe() &&
      import.meta.require("/$bunfs/root/chunk-j4scfa6e.js").isScriptHelperCallName(t.name)
    ) {
      if (typeof t.id === "string") e.helperCalls.add(t.id);
      return !1;
    }
    if (e.settled === void 0 || e.withCalls.has(e.settled)) return !1;
    return (e.withCalls.add(e.settled), !0);
  }
  if (hs(t.name) && typeof t.id === "string") e.uses.add(t.id);
  return !1;
}
function y_r(e, t, r, o) {
  if (!r && e.uses.has(t)) e.settled = o ? void 0 : t;
}
function ETo(e, t) {
  if (!De(e)) return "";
  if (pe() && hs(t))
    return typeof e.description === "string"
      ? Ei(Ys(e.description.replace(/\s+/g, " ").trim()), 60)
      : "";
  if (
    typeof e.code === "string" &&
    typeof e.description === "string" &&
    e.description.trim() !== ""
  )
    return Ei(e.description.replace(/\s+/g, " ").trim(), 60);
  for (let r of ["command", "file_path", "path", "pattern", "query", "prompt"]) {
    let o = e[r];
    if (typeof o === "string") return Ei(o.replace(/\s+/g, " ").trim(), 60);
  }
  for (let r of Object.values(e))
    if (typeof r === "string") return Ei(r.replace(/\s+/g, " ").trim(), 60);
  return "";
}
export { h_r, g_r, y_r, ETo };
