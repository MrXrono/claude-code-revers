// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Q3o, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { mut } from "/$bunfs/root/chunk-16659z4r.js";
import { ve, oV } from "/$bunfs/root/chunk-b6qnje9k.js";
import { bY } from "/$bunfs/root/chunk-xs6bnakv.js";
import { gb } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { dZ } from "/$bunfs/root/chunk-4c2bzs43.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
import { Jhe, Kst, Qhe, Vst, Ywt } from "/$bunfs/root/chunk-ca4rnjea.js";
import { VC } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function FP(e) {
  return e.some((o) => mt(o, vn));
}
function Q1() {
  return (
    mut() !== void 0 &&
    (Eo().sendsViaSessionService ??=
      yl() &&
      !bY() &&
      !Q3o() &&
      ve() === "firstParty" &&
      (oV() || VC()) &&
      S("tengu_resilient_waffle", !0) !== !1)
  );
}
function Z0r() {
  return Q1() && mut() === "2";
}
function Mkn(e) {
  return e === Jhe && Q1();
}
function eHr(e) {
  return e?.mcpInfo?.sessionServiceServer === !0 && e.mcpInfo.toolName === dZ;
}
function pBl(e, o) {
  return (
    Mkn(e.name) && eHr(e) && o.some((s) => s.name === vn && s.mcpInfo === void 0) && yl() && !bY()
  );
}
function BJi(e) {
  if (!Q1()) return;
  if (Vst(e.to) === void 0 && gb(e.to).scheme !== "bridge") {
    if (!k(e.options)) return;
    if (e.options.session_name !== void 0)
      return `Not sent: \`session_name\` works only with a session id, "${Kst}" or "${Qhe}" as \`to\`. To find a session by its title, set \`to\` to "${Qhe}". To message an agent here, send it again without \`options\`.`;
    return e.options.priority === void 0
      ? void 0
      : `Not sent: a priority works only with a session id or "${Kst}". Send it again without \`options\`.`;
  }
  if (Z0r())
    return Ywt({ name: vn, input: e }) === void 0
      ? `Not sent. Give a full session id or "${Kst}" as \`to\`, or "${Qhe}" with a title as \`options.session_name\`, and plain text as \`message\`. Leave out \`notify_when_idle\` and every other field except a short \`summary\`, \`options.priority\` and an \`options.session_name\` that is not empty.`
      : "Not sent: this call could not be handed to the session service. Send it once more, with no fields but `to`, `message`, `summary` and `options`, and write a title in its own characters, not as \\u codes. If it is refused again, tell your user.";
  return Ywt({ name: vn, input: e }) === void 0
    ? `Not sent. To message another session, give its full session id or "${Kst}" as \`to\` and plain text as \`message\`. Leave out \`notify_when_idle\` and every other field except a short \`summary\` and \`options\` with only \`priority\`.`
    : "Not sent: this call could not be handed to the session service. Send it once more, with no fields but `to`, `message`, `summary` and `options.priority`. If it is refused again, tell your user.";
}
var Dkn = new Ue(() => new Map());
export { FP, Q1, Z0r, Mkn, eHr, pBl, BJi, Dkn };
