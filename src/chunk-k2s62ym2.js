// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { NQt, z9, Tj } from "/$bunfs/root/chunk-r3xes2v1.js";
import { dPn, kke } from "/$bunfs/root/chunk-xqza341a.js";
import { OS } from "/$bunfs/root/chunk-mdyb8egw.js";
async function _ht(t, i, a, s) {
  let e = await Tj(t, i, a, { gatePublicRead: !1, credentials: s });
  if (e.err !== null) {
    if (e.errorCode === "boot_404")
      return { ok: !1, reason: NQt(e) ? "never_published" : "not_found" };
    if (z9(e)) return { ok: !1, reason: "other_org", err: e.err };
    return { ok: !1, reason: "failed", err: e.err, errorCode: e.errorCode };
  }
  if (e.assetToken === void 0) return { ok: !1, reason: "public_outside_org" };
  let r = typeof e.data.title === "string" ? e.data.title : void 0,
    o = r !== void 0 ? (OS(r) ?? void 0) : void 0,
    n = kke({ role: dPn(e.data.perm?.role) });
  return { ok: !0, ...(o !== void 0 && { title: o }), ...(n !== void 0 && { owned: n }) };
}
var Cgn = 15000;
function Wvr(t) {
  switch (t.reason) {
    case "public_outside_org":
      return "Couldn't open that artifact. It's public and from outside your organization.";
    case "other_org":
      return "Couldn't open that artifact. It's in another organization. Run /login if it's one of yours.";
    case "never_published":
      return "Couldn't open that artifact. Nothing has been published to it yet.";
    case "not_found":
      return "Couldn't open that artifact. It may have been deleted, or it isn't shared with you.";
    case "failed":
      return t.errorCode === void 0 || t.errorCode === "boot_request_error"
        ? "Couldn't check that artifact, so it wasn't opened. Try again."
        : "Couldn't check that artifact, so it wasn't opened.";
  }
}
export { _ht, Cgn, Wvr };
