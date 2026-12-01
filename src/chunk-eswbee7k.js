// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { dCt, qae } from "/$bunfs/root/chunk-16659z4r.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { pr, Z$ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { oRa, wve, GB, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Nte } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function zbr() {
  let e = GB();
  if (e.error) return oRa() ? "gateway" : "no_creds";
  let t = e.headers["x-api-key"];
  return t && wve(t) === null ? "gateway" : null;
}
function $Co() {
  return Z$("feedbackDrafts")[0] ?? "notify";
}
function ZFi() {
  if (Nte() !== null) return !1;
  if (dCt()) return !1;
  if (qae()) return !1;
  if (ve() !== "firstParty") return !1;
  let e = s.CLAUDE_CODE_SEND_FEEDBACK;
  if (e === !1) return !1;
  return ((e === !0 && !1) || S("tengu_juniper_relay", !1)) && zbr() !== "gateway";
}
function jpe() {
  return $Co() !== "off" && ZFi();
}
function Kbr(e, { storageV5: t, via: r }) {
  let n =
    ae() && t !== void 0
      ? pr("userSettings", { feedbackDrafts: e }, void 0, t)
      : pr("userSettings", { feedbackDrafts: e });
  return (l("tengu_feedback_drafts_setting_changed", { value: p(e), via: p(r) }), n);
}
export { zbr, $Co, ZFi, jpe, Kbr };
