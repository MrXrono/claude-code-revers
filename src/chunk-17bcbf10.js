// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We, _y, pc } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { eqe } from "/$bunfs/root/chunk-mf6byc4a.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { HH, ls, Ph, PTe } from "/$bunfs/root/chunk-16659z4r.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Rt, Dp, Q3o, FZs, kn, S, Bie } from "/$bunfs/root/chunk-jcvt2azr.js";
import { R7e, Tye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { nUt, Pn, Ev } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { QSa } from "/$bunfs/root/chunk-y5kmd4v5.js";
import { oPn } from "/$bunfs/root/chunk-8g4z3891.js";
import { pge } from "/$bunfs/root/chunk-kbvkwzxe.js";
function pYs() {
  if (!n()) return !1;
  if (!Rt() || !u() || r()) return !1;
  return (
    Pn("allow_claude_code_web") &&
    (Boolean(s.CLAUDE_CODE_HARBOR_KITE_CLOUD) || (t() && S("tengu_tidy_starfish", !1)))
  );
}
function JSa() {
  return (
    Pn("allow_remote_control") && oPn() === void 0 && t() && S("tengu_nifty_fog", !1) && !QSa()
  );
}
var l = new Set(["cli", "claude-desktop", "claude-vscode"]);
function t() {
  return (
    !pc() &&
    l.has(ls()) &&
    !Ph() &&
    !s.CLAUDE_CODE_REMOTE &&
    nUt() === void 0 &&
    !Ev() &&
    (R7e() !== null || (!Tye() && FZs(eqe)))
  );
}
function n() {
  return yl() && ve() === "firstParty" && !gt() && Pn("allow_remote_sessions");
}
function r() {
  return pge() !== void 0 && !Q3o() && S("tengu_rosy_rocket", !0);
}
function mYs() {
  return r() && PTe() && HH() && !We() && !Bie(_y()) && n();
}
function kqd(e, i) {
  if (!mYs()) return "";
  let o = i?.();
  return `
Your user's sessions outside this machine are not searched by name here. If '${e}' is one of them, nothing was sent to it.${o === void 0 ? "" : ` ${o} can message one by its session id.`}`;
}
function u() {
  return Boolean(s.CLAUDE_CODE_ORGANIZATION_UUID) || Boolean(kn()?.organizationUuid) || Dp();
}
export { pYs, JSa, mYs, kqd };
