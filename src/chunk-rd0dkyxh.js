// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye, Fy, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Upo, ls, Wpo, cP, TUe, QZ, oPd, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { c8o } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xD } from "/$bunfs/root/chunk-bbcnyp22.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { oPe } from "/$bunfs/root/chunk-f69knbxf.js";
import { $9 } from "/$bunfs/root/chunk-vh0gycq3.js";
import { fS, Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Na, xy, Fb } from "/$bunfs/root/chunk-51v8sggp.js";
class l {
  read = null;
  register(e) {
    this.read = e;
  }
  loaded() {
    if (this.read === null) oPe.loadWriters?.();
    return this.read;
  }
}
var f6s = new l();
function Ged(e) {
  f6s.register(e);
}
var hzo = { suppressAlwaysAllowRule: !0, personOnly: !0, defaultToNo: !0, localDisplayOnly: !0 };
function f() {
  return Upo.has(ls() ?? "") && QZ() && xD().status === "ok";
}
function c() {
  let e = Wc();
  return (
    !cP() &&
    oPd() &&
    Fy() === "stdio" &&
    !$9() &&
    !vS() &&
    !Le(s.CLAUDE_CODE_ACTION) &&
    !Le(e?.CLAUDE_CODE_ACTION) &&
    !s.CLAUDE_JOB_DIR &&
    !e?.CLAUDE_JOB_DIR?.trim() &&
    !Wpo() &&
    !TUe() &&
    !We()
  );
}
function m(e) {
  if (cP()) return "any";
  return f() || (c() && e === void 0 && !c8o()) ? "to_this_call" : void 0;
}
function p(e) {
  return {
    behavior: "deny",
    message: e,
    decisionReason: {
      type: "safetyCheck",
      reason: "Creating an artifact needs a person to approve it",
      classifierApprovable: !1,
    },
  };
}
function gzo(e, n) {
  let {
      decider: o,
      scheduledTrigger: t,
      replacedTurnStart: r,
      outsideOpened: i,
      joinedByPlugin: a,
    } = Fb(e.messages),
    d = o === null ? void 0 : e.messages[o.index],
    u = o === null ? r?.bySessionUsersOwnWords === !0 : d !== void 0 && Na(o.origin) && xy(d);
  if (
    fS(e) ||
    (n && Y(e).mode === "dontAsk") ||
    (t && !u) ||
    i === !0 ||
    (Na(o?.origin) && !u) ||
    (r?.byHuman === !0 && !r.byHumanHere) ||
    (n && c() && (c8o() || a !== void 0 || (o?.origin !== void 0 && !Na(o.origin))))
  )
    return p(
      "The user's organization requires a person to approve each new artifact, and nobody can be asked here: permission prompts are off or bypassed, or a schedule or a message from outside this session started this turn. Nothing was created or published. Tell the user they can ask for it themselves in a session that shows permission prompts, and don't retry in this turn.",
    );
  return n && ye() && !We() && ls() !== void 0 && m(e.agentId) === void 0
    ? p(
        "The user's organization requires a person to approve each new artifact, and nobody can be asked here: this kind of session can't show that an answer came from a person. Nothing was created or published. Don't retry. Tell the user they can ask for it themselves in desktop Cowork, a claude.ai chat or an interactive Claude Code session (version 2.1.309 or later).",
      )
    : void 0;
}
function V2r(e) {
  let { toolUseId: n, allowGivenBy: o } = e,
    t = n === void 0 ? void 0 : e.toolDecisions?.get(n)?.source;
  if (t !== void 0) return t === "user_temporary" || t === "user_permanent";
  let r = e.permissionPhase?.pipeline?.result;
  if (r?.behavior === "allow") return !1;
  let i = m(e.agentId);
  if (i !== "to_this_call") return i === "any";
  let a = o !== void 0 && o.toolUseId === n ? o.approver : void 0;
  return (
    a === "user" ||
    (a === void 0 &&
      n !== void 0 &&
      ((e.lateAnswerFor === n && xD().status === "ok") ||
        (r?.behavior === "ask" && r.personOnly === !0)))
  );
}
export { hzo, gzo, V2r, f6s, Ged };
