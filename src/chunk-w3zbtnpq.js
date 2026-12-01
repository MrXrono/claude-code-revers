// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Un } from "/$bunfs/root/chunk-b6qnje9k.js";
function mSs(n) {
  if (!n.startsWith("https://")) return { ok: !1, cause: "non_https" };
  let e;
  try {
    e = new URL(n);
  } catch {
    return { ok: !1, cause: "unparseable" };
  }
  if (e.protocol !== "https:") return { ok: !1, cause: "non_https" };
  if (
    e.username !== "" ||
    e.password !== "" ||
    e.search !== "" ||
    e.hash !== "" ||
    (e.pathname !== "" && e.pathname !== "/")
  )
    return { ok: !1, cause: "origin_extras" };
  return { ok: !0, origin: e.origin };
}
var t = /^cse_[A-Za-z0-9_]+$/;
function i() {
  if (!s.CCR_SESSION_PROFILE) return { ok: !1, cause: null };
  let n = s.SESSION_INGRESS_URL;
  if (!n) return { ok: !1, cause: "missing_ingress_url" };
  let e = mSs(n);
  if (!e.ok) return { ok: !1, cause: `invalid_ingress_origin:${e.cause}` };
  let r = s.CLAUDE_CODE_REMOTE_SESSION_ID;
  if (!r) return { ok: !1, cause: "missing_session_id" };
  if (!r.startsWith("cse_")) return { ok: !1, cause: "non_cse_session_id" };
  if (!t.test(r)) return { ok: !1, cause: "malformed_session_id" };
  if (!Un()) return { ok: !1, cause: "non_first_party" };
  return { ok: !0, config: { ingressOrigin: e.origin, remoteSessionId: r } };
}
function wDe() {
  let n = i();
  return n.ok ? n.config : null;
}
function gPi() {
  let n = i();
  return n.ok ? null : n.cause;
}
function yPi() {
  return s.CCR_SESSION_PROFILE;
}
export { mSs, wDe, gPi, yPi };
