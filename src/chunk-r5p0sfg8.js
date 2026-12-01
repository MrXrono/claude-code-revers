// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, x, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { EN } from "/$bunfs/root/chunk-vkzw1vp9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Tfe, Jan } from "/$bunfs/root/chunk-16659z4r.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { T7, M7e, FXr, D7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  Zk,
  _Fe,
  eOe,
  s5o,
  i5o,
  FIn,
  SFe,
  w8r,
  b8r,
  k8r,
  UIn,
} from "/$bunfs/root/chunk-jq8mffvc.js";
import { a3 } from "/$bunfs/root/chunk-2bmszkt7.js";
import { TXt } from "/$bunfs/root/chunk-y7e82nq1.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
var j = f(() => I(pt([o(), I(pt([u({ type: x("text"), text: o() }), u({ type: o() })]))]))),
  C = 1000;
function Nzs(e) {
  if (e == null) return { texts: [] };
  if (Array.isArray(e)) {
    let s = e.length;
    for (let d = 0; d < e.length && s <= C; d++) {
      let g = e[d];
      if (Array.isArray(g)) s += g.length;
    }
    if (s > C) return { texts: [], problem: "too_many_items" };
  }
  let n = j().safeParse(e);
  if (!n.success) return { texts: [], problem: "malformed" };
  let r = !1,
    i = n.data
      .map((s) => {
        if (typeof s === "string") return s;
        let d = [];
        for (let g of s)
          if (g.type === "text" && "text" in g && typeof g.text === "string") d.push(g.text);
          else r = !0;
        return d.join(`
`);
      })
      .filter((s) => s.trim() !== "");
  return r ? { texts: i, problem: "non_text_ignored" } : { texts: i };
}
var K = 100;
function S6l(e) {
  if (e == null) return { texts: [] };
  if (!Array.isArray(e)) return { texts: [], problem: "malformed_inline_pastes" };
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    if (typeof i !== "string") return { texts: [], problem: "malformed_inline_pastes" };
    if (i.trim() === "") continue;
    if (n.length === K) return { texts: n, problem: "inline_pastes_cut" };
    n.push(i);
  }
  return { texts: n };
}
var b = new Set(["ios", "android", "web_claude_ai", "desktop_app"]);
function T(e) {
  return b.has(e) || !1;
}
function Wq(e) {
  return e !== void 0 && b.has(e);
}
function b7t(e) {
  return e === "claude_code_cli" || e === "claude_code_vscode";
}
function B(e, n) {
  return !1;
}
function tia(e, n) {
  if (n) return;
  return b7t(e) ? { kind: "human" } : void 0;
}
var M = new Set([
    "scheduled_trigger",
    "force_run_trigger",
    "github_webhook_trigger",
    "fire_routine",
    "pr_steward",
  ]),
  W = new Set(["trigger_fire"]);
function $Bo(e) {
  return e !== void 0 && W.has(e);
}
var yTn = "session_inbox",
  h = new Set(["github_webhook", "pr_steward", "signal_subscription"]);
function KBr(e) {
  return e !== void 0 && (h.has(e) || e === yTn);
}
var w = Object.freeze({ kind: "task-notification", subkind: "external-event" }),
  z = "projects-relay";
function nia({ relayMessageIds: e, isSynthetic: n, coordinatorNote: r }) {
  return e !== void 0 || n !== !0 || r;
}
var Y = "triggerFireReason";
function w6l(e, n) {
  if (e?.kind !== "task-notification" || e.subkind !== "scheduled-trigger") return e;
  let r = uJn(n);
  return r === void 0 ? e : { ...e, fireReason: r };
}
function E(e) {
  if ($Bo(e)) return { kind: "task-notification", subkind: "scheduled-trigger" };
  if (e === yTn) return { kind: "task-notification", subkind: "session-inbox" };
  if (e === Zk) a3();
  return { kind: "task-notification" };
}
var Q = new Set(["scheduled_trigger", "force_run_trigger", "fire_routine"]);
function uJn(e) {
  return y(e, Y);
}
function UBo(e, n, r, i) {
  if (e === "now") return e;
  let s = r !== void 0 && q.has(r) && (r !== "trigger_fire" || i !== void 0);
  return (n && Q.has(n)) || s ? "later" : e;
}
var U = new Set(["claude-in-slack", "claude_in_slack"]),
  D = new Set([_Fe]),
  G = "claude-in-teams",
  fJn = "email_human",
  V = "email_turn_text",
  X = ["sender_only", "sender_reply"];
function BBo(e) {
  if (e.inbound_origin !== fJn) return;
  let n = y(e, V);
  return X.find((r) => r === n);
}
function VBr(e) {
  return e === SFe;
}
function jBo(e) {
  return e === SFe || e === eOe;
}
function oia(e) {
  return e === eOe || e === Zk;
}
function ria(e) {
  if (e === SFe || e === eOe) return !0;
  return e !== void 0 && e.startsWith("hearth");
}
var q = new Set(["trigger_fire", "plugin_fire"]),
  J = "receiver_grouping_id";
function sia(e) {
  return y(e, J);
}
function y(e, n) {
  let r = it(e, n);
  return typeof r === "string" ? r : void 0;
}
var Z = "activity_observation";
function iia(e) {
  return y(e, Z);
}
function v() {
  return Tfe();
}
function ee() {
  return Jan();
}
function ne(e, n) {
  return e !== void 0 && U.has(e) && n === s5o && v();
}
function re(e, n) {
  return e === G && n === i5o && ee();
}
function G3e(e, n) {
  return ne(e, n) || re(e, n);
}
function A(e, n) {
  return (n === void 0 && e !== void 0 && T(e)) || G3e(e, n);
}
function qBr(e, n, r) {
  return e ? e.kind === "human" : A(n, r);
}
function b6l(e, n, r, i) {
  if (e) return e.kind === "human";
  if (!n) return !0;
  return A(r, i) || tia(r, i) !== void 0;
}
function pJn(e, n, r = !1) {
  let i;
  try {
    i = A7t(e);
  } catch {
    return !1;
  }
  if (!i || mJn(i.content)) return !1;
  let { clientPlatform: s, inboundOrigin: d } = i;
  if (d !== void 0) return n === "bridge" ? G3e(s, d) : k7t(d, r);
  return A(s, void 0) || (n === "remote-worker" && (b7t(s) || B(s, T7(e))));
}
function k7t(e, n = !1, r = !1) {
  return e === s5o || e === i5o || e === FIn || (n && e === SFe) || (r && e === fJn);
}
var te = new Set([w8r, b8r, k8r, UIn]);
function k6l(e) {
  return k7t(e, !0, !0) || te.has(e);
}
function YBr({
  isRelayHuman: e,
  isSynthetic: n,
  ccrTurnId: r,
  isProjectsUser: i = !1,
  emailSenderTurn: s,
  turnEffortCap: d,
}) {
  if (!e) return {};
  let g = Fa.find((_) => _ === d);
  if (d !== void 0 && g === void 0)
    t("[relay] turn_effort_cap is not an effort level, so it was ignored");
  return {
    ...(!n && { verifiedSlackHumanTurn: !0 }),
    ...(!n && i && { projectsUserTurn: !0 }),
    ...(!n && s !== void 0 && { emailSenderTurn: s }),
    ...(r !== void 0 && { ccrTurnId: r }),
    ...(g !== void 0 && { turnEffortCap: g }),
  };
}
function v7t(e, n, r, i, s, d, g) {
  let _ = mJn(e);
  if (_)
    return {
      kind: "peer",
      from: _,
      inbound_origin: r,
      ...(g !== void 0 && { plugin: g }),
      ...D7e(e),
    };
  if (r === yTn) return E(r);
  if (r && h.has(r)) return w;
  let m = ria(r);
  if (!m && r === void 0 && n && T(n)) return { kind: "human" };
  if (!m && G3e(n, r)) return { kind: "human" };
  if (!m && n && M.has(n)) return E(r);
  if (r === Zk && i) return { kind: "task-notification", subkind: "peer-send-message" };
  t(
    `[bridge] demoting unwrapped inbound message to peer origin: client_platform=${n || "(absent)"}`,
    { level: "warn" },
  );
  let k = !n
    ? "absent"
    : n.startsWith("claude_code")
      ? "claude_code"
      : U.has(n)
        ? r === _Fe && v()
          ? "slack_bot_observation"
          : "slack_relay"
        : n === G
          ? "teams_relay"
          : "other";
  return (
    l("tengu_bridge_ingress_demoted", { platform_class: p(k) }),
    {
      kind: "peer",
      from: "unknown",
      inbound_origin: r,
      ...D7e(e),
      ...(d !== void 0 && r !== void 0 && D.has(r) && { activityObservation: d }),
    }
  );
}
function E7t(e, n, r) {
  if (e && e.kind !== "peer" && e.kind !== "slack-ping") return e;
  if (n && M.has(n)) return E(r);
  if (n && T(n)) return { kind: "human" };
  return;
}
function aia(e, n, r, i, s, d = !1, g = !1, _, m = !1, k) {
  let N = mJn(e);
  if (N)
    return {
      kind: "peer",
      from: N,
      inbound_origin: r,
      ...D7e(e),
      ...(_ !== void 0 && { plugin: _ }),
    };
  if (r && !D.has(r)) {
    if (r === SFe)
      if (d) c("bridge_projects_human_origin");
      else a("bridge_projects_human_origin", "disabled_by_flag");
    if (k7t(r, d, m)) return { kind: "human" };
    if (r === eOe && g) return { kind: "task-notification", subkind: z };
    if (r === Zk && i) return { kind: "task-notification", subkind: "peer-send-message" };
    if (h.has(r)) return w;
    return E(r);
  }
  if (b7t(n)) return { kind: "human" };
  if (r === void 0 && B(n, k)) return { kind: "human" };
  if (n?.startsWith("claude_code")) return;
  return v7t(e, n, r, i, void 0, s, _);
}
function T7t(e) {
  return e.verifiedSlackHumanTurn === !0 && e.priority !== "now";
}
function v6l(e, n) {
  if (e === "now") return e;
  return n ? "later" : e;
}
function Ude(e) {
  let i = e.trimStart(),
    s = !1;
  while (i.startsWith("<system-reminder>")) {
    let g = i.indexOf("</system-reminder>");
    if (g < 0) break;
    (i = i.slice(g + 18).trimStart()), (s = !0);
  }
  let d = (s ? i : e).trimEnd();
  while (d.endsWith("</system-reminder>")) {
    let g = d.lastIndexOf(`
`);
    if (!(g < 0 ? d : d.slice(g + 1)).startsWith("<system-reminder>")) break;
    (d = (g < 0 ? "" : d.slice(0, g)).trimEnd()), (s = !0);
  }
  if (!s) return e;
  return d === "" ? e : d;
}
function lia(e) {
  let n;
  for (let r = 0; r < e.length; r++) {
    let i = L(e, r);
    if (i.type !== "text") continue;
    let s = Ude(i.text);
    if (s === i.text) continue;
    (n ??= [...e]), (n[r] = { ...i, text: s });
  }
  return n ?? e;
}
function A7t(e) {
  if (e.type !== "user") return;
  let n = "pasted_content" in e ? e.pasted_content : void 0,
    r = "inline_pastes" in e ? e.inline_pastes : void 0,
    i = EN(e).length > 0 || Nzs(n).texts.length > 0,
    s = e.message?.content;
  if (!s && !i) return;
  if (Array.isArray(s) && s.length === 0 && !i) return;
  let d = "uuid" in e && typeof e.uuid === "string" ? e.uuid : void 0,
    g = y(e, "client_platform"),
    _ = y(e, "inbound_origin"),
    m = "wake_envelope" in e ? e.wake_envelope : void 0,
    k = sia(e),
    N = iia(e),
    H = M7e("from_plugin" in e ? e.from_plugin : void 0),
    F,
    S = Array.isArray(s) ? dia(lia(ie(s))) : Ude(s ?? "");
  if (Array.isArray(S) && S.length === 0 && !i) return;
  return {
    content: S,
    uuid: d,
    clientPlatform: g,
    inboundOrigin: _,
    wakeEnvelope: m,
    receiverGroupingId: k,
    slackOrigin: F,
    activityObservation: N,
    pastedContent: n,
    inlinePastes: r,
    fromPlugin: H,
  };
}
function mJn(e) {
  if (typeof e !== "string") return;
  return e.match(FXr)?.[1];
}
function Q0e(e) {
  if (typeof e === "string") return mJn(e) !== void 0;
  if (!Array.isArray(e)) return !1;
  return e.some(
    (n) =>
      typeof n === "object" &&
      n !== null &&
      "type" in n &&
      n.type === "text" &&
      "text" in n &&
      typeof n.text === "string" &&
      mJn(n.text) !== void 0,
  );
}
function dia(e) {
  if (!e.some(O)) return e;
  return e.filter((n) => !O(n));
}
function O(e) {
  if (e.type !== "text") return !1;
  return typeof e.text !== "string" || e.text.trim() === "";
}
function ie(e) {
  if (!e.some(P)) return e;
  return e.map((n) => {
    if (!P(n)) return n;
    let r = n.source,
      i = typeof r.mediaType === "string" && r.mediaType ? r.mediaType : TXt(n.source.data);
    return { ...n, source: { type: "base64", media_type: i, data: n.source.data } };
  });
}
function P(e) {
  if (e.type !== "image" || e.source?.type !== "base64") return !1;
  return !it(e.source, "media_type");
}
export {
  Nzs,
  S6l,
  Wq,
  b7t,
  tia,
  $Bo,
  yTn,
  KBr,
  nia,
  w6l,
  uJn,
  UBo,
  fJn,
  BBo,
  VBr,
  jBo,
  oia,
  ria,
  sia,
  iia,
  G3e,
  qBr,
  b6l,
  pJn,
  k7t,
  k6l,
  YBr,
  v7t,
  E7t,
  aia,
  T7t,
  v6l,
  Ude,
  lia,
  A7t,
  mJn,
  Q0e,
  dia,
};
