// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mC } from "/$bunfs/root/chunk-8e8ebty4.js";
import { e8, utr } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Pke, gPe, Jno } from "/$bunfs/root/chunk-y5yhn7bn.js";
function Q8(n, e, t, r) {
  return u(n, e, t) ?? c(e8(e), t, r);
}
async function CHr(n, e, t) {
  return u(n, e, t) ?? c(await utr(e), t);
}
function u(n, e, t) {
  let r = n.trim(),
    s = r === e ? [e] : [r, e];
  for (let i of s) {
    let o = a(i, t);
    if (o !== void 0) return o;
  }
  return;
}
function c({ paths: n, vetted: e, linkTextClimbs: t }, r, s) {
  if (!e) return { ok: !1, reason: "unvettable_chain" };
  for (let i of n) {
    let o = a(i, r);
    if (o !== void 0) return o;
  }
  if (t && !s?.allowLinkTextClimbs) return { ok: !1, reason: "link_text_climbs" };
  return { ok: !0, pathsToCheck: n };
}
function n$(n, e) {
  return a(n, e)?.reason;
}
function a(n, e) {
  if (mC(n)) return { ok: !1, reason: "nt_namespace" };
  if (Pke(n, e)) return { ok: !1, reason: "untrusted_unc" };
  if (gPe(n, e)) return { ok: !1, reason: "untrusted_automount" };
  let t = Jno(n, e);
  if (t !== void 0) return { ok: !1, reason: "suspicious_windows_spelling", spelling: t };
  return;
}
export { Q8, CHr, n$ };
