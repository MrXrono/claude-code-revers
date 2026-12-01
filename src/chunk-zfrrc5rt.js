// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ja, Qm, bnn, QO, Rt, j4, kn, In, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import { Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { M7 } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
var a = "tengu_delegated_quail",
  i = { mode: "off" },
  f = "force_off";
function eCn({ skipEssentialTrafficGate: e = !1 } = {}) {
  if (ui(s.CLAUDE_CODE_MODEL_CATALOG)) return "env_off";
  if (Zn()) return "bare";
  if (!e && gt()) return "essential_traffic";
  if (s.ANTHROPIC_UNIX_SOCKET) return "unix_socket";
  if (!Ls()) return "not_first_party";
  let o = p();
  if (o.scope === null) return o.reason;
  if (!Pn("allow_model_catalog")) return "policy";
  return null;
}
function Lbe() {
  if (eCn() !== null) return "off";
  return NWr("served");
}
function HWr() {
  if (eCn() !== null) return !1;
  let { value: e, source: o } = In(a, i);
  if (o === "disabled") return !1;
  if (l(e, "served") === f || (o === "override" && u(e, "served") === "off")) return !1;
  return S("tengu_lovely_orbit", !0) !== !1;
}
function NWr(e) {
  let { value: o, source: t } = In(a, i);
  return _(o, t, e);
}
function _(e, o, t) {
  return u(e, t);
}
function u(e, o) {
  switch (l(e, o)) {
    case "shadow":
      return "shadow";
    case "primary":
      return "primary";
    case "primary_fetch":
    case "primary_keep_picker":
      return o === "published" ? "primary" : "off";
    default:
      return "off";
  }
}
function l(e, o) {
  if (e === null || typeof e !== "object") return;
  let t;
  if (o === "served") t = "served" in e ? e.served : void 0;
  else t = "published" in e ? e.published : void 0;
  if (typeof t === "string") return t;
  return "mode" in e ? e.mode : void 0;
}
function c() {
  let e = s.CLAUDE_CODE_ORGANIZATION_UUID ?? kn()?.organizationUuid;
  return ct(e)?.toLowerCase() ?? null;
}
var r = 12;
function p() {
  if (!Rt()) return d();
  let e = QO(),
    o = e === "store" ? ct(kn()?.accountUuid) : ct(s.CLAUDE_CODE_ACCOUNT_UUID),
    t = c();
  if (o !== null && t !== null)
    return {
      scope: { kind: "account", orgUuid: t, accountScope: Qe(o.toLowerCase()).slice(0, r) },
    };
  switch (e) {
    case "env":
    case "fd": {
      let n = j4();
      if (n === null) return { scope: null, reason: "no_account" };
      return { scope: { kind: "token", tokenScope: n.slice(0, r) } };
    }
    case "store":
    case "none":
      return { scope: null, reason: t === null ? "no_org" : "no_account" };
  }
}
function d() {
  if (!1)
    switch (e) {
      case "none":
      case "ANTHROPIC_API_KEY":
      case "/login managed key":
    }
  return { scope: null, reason: "not_claude_ai_auth" };
}
function PXt() {
  if (!Ls()) return "third_party";
  if (Rt())
    switch (QO()) {
      case "env":
      case "fd":
        return "host_token";
      case "store":
      case "none":
        return "claudeai_login";
    }
  if (Qm()) return "auth_token_env";
  switch (bnn().source) {
    case "ANTHROPIC_API_KEY":
      return "api_key_env";
    case "/login managed key":
      return "api_key_login";
    case "apiKeyHelper":
      return "api_key_helper";
    case "none":
      return g() ?? "none";
  }
}
function g() {
  if (!ja()) return null;
  return M7() === "user_oauth" ? "profile_user_oauth" : "profile_federation";
}
function yK() {
  return p().scope;
}
function FWr(e) {
  if (e?.kind !== "account" || s.CLAUDE_CODE_ACCOUNT_UUID !== void 0) return !1;
  let o = ct(kn()?.accountUuid);
  return o === null || c() !== e.orgUuid || !Qe(o.toLowerCase()).startsWith(e.accountScope);
}
function CN() {
  if (s.CLAUDE_CODE_REMOTE) return "ccr";
  if (rl()) return "ccd";
  return "cc";
}
export { eCn, Lbe, HWr, NWr, PXt, yK, FWr, CN };
