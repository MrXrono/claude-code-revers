// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tkd, kz, zd, okd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { I1t } from "/$bunfs/root/chunk-pxm1nak9.js";
import { oA } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { wf, JA, Y4, Qa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { Jt, ph } from "/$bunfs/root/chunk-146dcaqz.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { Xqo, gOn, a7s, Wva, Gva } from "/$bunfs/root/chunk-t7bdwc06.js";
import { T$o } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
var O = [wt, vn, is, Uc, Qa, wf, JA, Y4],
  f = "bot_protected_tengu_sunny_wand",
  S = new Set([...tkd, Xqo]),
  d = I1t.get(kz) ?? [],
  N = new Set(okd);
function R(r) {
  return async (o, n, t, s, i, _) => {
    let e = o.mcpInfo,
      a = e === void 0,
      m =
        e !== void 0 &&
        ((S.has(e.toolName) &&
          (e.serverIdStamp === kz ||
            (e.serverId !== void 0 && Ek(e.serverId) === kz) ||
            d.includes(e.serverName) ||
            (e.toolName === Xqo && gOn.includes(e.serverName)))) ||
          (e.serverName === zd && N.has(e.toolName)) ||
          (e.artifactsServer === !0 && e.toolName === "watch")),
      T = a && mt(o, T$o) && n.action !== "unsubscribe",
      c =
        a &&
        ((mt(o, Jt) && (n.action === "watch" || n.action === "resume_replies")) ||
          (mt(o, ph) &&
            n.action === "watch" &&
            (oA(n.replies) === !0 || (oA(n.on) !== !1 && n.url !== void 0)))),
      E = (mt(o, Ee) || mt(o, kt)) && oA(n.run_in_background) === !0;
    if ((a && (E || O.some((u) => mt(o, u)))) || ((m || T || c) && X(f, { safe: !0 })))
      return {
        behavior: "deny",
        message:
          "As a background comment agent you cannot start subagents, other sessions, monitors, subscriptions, background commands or scheduled work, change a Project's settings, or message other agents. This comment thread is your only job: do what it needs in this run, reply on the thread, report and stop. Anything else belongs to the main session.",
        decisionReason: { type: "other", reason: "artifact comment agent scope" },
      };
    return r(o, n, t, s, i, _);
  };
}
var dyl = {
  outside_text: { runLimitKind: "outside_text", narrowCanUseTool: R, runScope: Gva },
  no_turn_grants: { runLimitKind: "no_turn_grants", runScope: Wva },
};
function Hvs(r) {
  return Object.hasOwn(dyl, r);
}
function GHi(r, o) {
  if (o === void 0 || !Hvs(o)) return;
  let n = dyl[o],
    { runScopes: t, canUseToolNarrowings: s, runLimitKinds: i } = yn();
  if ((i.set(r, o), !t.has(r))) t.set(r, n.runScope);
  if (n.narrowCanUseTool !== void 0 && !s.has(r)) s.set(r, n.narrowCanUseTool);
}
function AAo(r, o) {
  if (r === void 0 || !a7s()) return !1;
  let { runScopes: n, canUseToolNarrowings: t, runLimitKinds: s } = yn(),
    i = s.get(r);
  if (i !== void 0) s.set(o, i);
  let _ = n.get(r);
  if (_) n.set(o, _);
  let e = t.get(r);
  if (e) t.set(o, e);
  return e !== void 0;
}
export { dyl, Hvs, GHi, AAo };
