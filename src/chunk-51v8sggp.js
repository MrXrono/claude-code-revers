// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sm } from "/$bunfs/root/chunk-dp4gr656.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ph, n_, tS, vS } from "/$bunfs/root/chunk-16659z4r.js";
import { SUt } from "/$bunfs/root/chunk-xdmk0evh.js";
import { qg } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { tz } from "/$bunfs/root/chunk-4jbphyan.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { Eae, RY } from "/$bunfs/root/chunk-y9vcmgh7.js";
import { ql, hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { xp, Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { No } from "/$bunfs/root/chunk-g9vxew3r.js";
var x = ["compact_progress", "sdk_status", "stream_mode"];
var q = new Set(x);
function Ifd(e) {
  return q.has(e.type);
}
var c2e = Symbol("apiErrorOrigin"),
  l5o = Symbol("apiErrorCause"),
  _D = Symbol("seenHere"),
  Yce = Symbol("restoredTaskMark"),
  E8r = Symbol("hostHasOriginal"),
  PK = Symbol("storedForm"),
  $Js = Symbol("builtInToolRun"),
  jIn = Symbol("ownModelReply"),
  ue = Symbol(),
  Gso = Symbol("publishOutputReplaced"),
  Xkt = Symbol("toolsOwnOutput"),
  Jkt = Symbol("mcpOwnOutput"),
  zso = Symbol("replacedTurnStart"),
  T8r = Symbol("replacedUnansweredPrompts"),
  $tn = Symbol("inputAsWritten"),
  gUt = Symbol("cdRestored"),
  K = ["stream_event", "stream_request_start", "response_length", ...x];
var V = new Set(K);
function WIn(e) {
  return V.has(e.type);
}
function Mfd(e) {
  if (WIn(e)) return !0;
  switch (e.type) {
    case "tombstone":
    case "tool_use_summary":
    case "notification":
    case "set_expanded_view":
    case "post_turn_summary":
    case "active_goal":
    case "set_in_progress_tool_use_ids":
    case "conversation_reset":
    case "hint_clears":
    case "api_metrics":
    case "os_notification":
    case "open_message_selector":
    case "apply_flag_settings":
    case "command_lifecycle":
    case "refusal_continuation":
    case "query_model_change":
      return !0;
    case "user":
    case "assistant":
    case "attachment":
    case "progress":
    case "system":
      return !1;
    default: {
      let t = e;
      return !1;
    }
  }
}
function UQ(e) {
  if (e?.kind !== "task-notification") return e;
  let t = tz(e.runId);
  return {
    kind: "task-notification",
    ...(e.subkind !== void 0 && { subkind: e.subkind }),
    ...(e.fireReason !== void 0 && { fireReason: e.fireReason }),
    ...(e.producer !== void 0 && { producer: e.producer }),
    ...(t !== void 0 && { runId: t }),
    ...(e.taskKind === "mcp-task" && { taskKind: e.taskKind }),
  };
}
function aH(e, t, n) {
  let r = UQ(e) ?? (t === "task-notification" ? { kind: "task-notification" } : void 0),
    s = tz(n);
  return s !== void 0 && r?.kind === "task-notification" && r.runId === void 0
    ? { ...r, runId: s }
    : r;
}
function Gj(e) {
  return e?.kind === "task-notification" && e.producer === "session-task";
}
function Utn(e) {
  return e === void 0 || e === "external-event";
}
function tOe(e) {
  if (e?.kind !== "task-notification" || e.subkind !== "external-event") return e;
  let { subkind: t, ...n } = e;
  return n;
}
function V3(e) {
  return (
    e?.kind === "task-notification" &&
    Object.keys(e).every(
      (t) =>
        t === "kind" ||
        t === "producer" ||
        t === "runId" ||
        t === "taskKind" ||
        (t === "subkind" && Utn(e.subkind)),
    )
  );
}
function u2e(e, t) {
  return V3(e) && (Gj(e) || t === !0);
}
import { randomUUID as z } from "crypto";
function m7({ type: e, pluginRow: t }) {
  return (e === "system" || e === "attachment") &&
    typeof t?.plugin === "string" &&
    typeof t.name === "string"
    ? ql(t, "plugin", "name", "data")
    : void 0;
}
function XP(e) {
  return e.type === "system" && e.content === "" && m7(e) !== void 0;
}
function W9e(e) {
  let t = m7(e);
  if (t === void 0 || RY(t.name) !== t.plugin) return;
  let { plugin: n, name: r } = t,
    s = r.slice(n.length + 1),
    a = k(e.attachment) ? e.attachment : void 0,
    m = ct(a?.rowUuid ?? e.uuid),
    c =
      e.type === "system"
        ? e.subtype === "informational" && e.level === "info" && [e.content]
        : a?.type === "plugin_note" && a.plugin === n && a.content,
    d = As(
      No(c).join(`
`),
    );
  return d.trim() !== "" && m !== null && n !== "*" && !(n in Object.prototype) && Eae(s)
    ? { surface: "terminal", plugin: n, component: s, requestId: `row:${m}`, props: { text: d } }
    : void 0;
}
function KCa(e, t) {
  let n = new Set();
  return e.flatMap((r) => {
    let s = m7(r),
      a = k(r.attachment) ? r.attachment : void 0,
      m = typeof a?.rowUuid === "string" ? a.rowUuid : r.uuid;
    if (s?.name !== t || n.has(m)) return [];
    n.add(m);
    let c = a ? [...No(a.content), ...No(a.heldContent)] : No([r.content]);
    return [
      {
        uuid: m,
        text: c.join(`
`),
        pluginRow: s,
      },
    ];
  });
}
function Btn(e) {
  let { pluginRow: t } = Object(e);
  return k(t) && "data" in t ? { ...e, pluginRow: hn(t, "data") } : e;
}
function M(e) {
  return e?.type === "attachment" && e.attachment?.type === "plugin_note";
}
function jtn(e) {
  if (!M(e)) return e;
  let { content: t, plugin: n } = e.attachment,
    r = No(t);
  return r.length === 0
    ? e
    : {
        type: "attachment",
        attachment: {
          type: "queued_command",
          prompt: r.join(`
`),
          commandMode: "prompt",
          isMeta: !0,
          origin: { kind: "plugin", name: typeof n === "string" ? n : "" },
        },
        uuid: e.uuid,
        timestamp: e.timestamp,
      };
}
function nOe(e) {
  return M(e) && No(e.attachment.content).length === 0;
}
function VCa(e) {
  let t = e.findLastIndex((s) => (s.type === "user" && s.isCompactSummary === !0) || SUt(s)),
    n = e
      .slice(t + 1)
      .filter(M)
      .filter(
        ({ attachment: { rowUuid: s, heldContent: a } }) =>
          typeof s === "string" && No(a).length > 0,
      );
  if (n.length === 0) return n;
  let r = new Set(
    e
      .filter(M)
      .filter((s) => !nOe(s))
      .map((s) => s.attachment.rowUuid),
  );
  return n.filter((s) => !r.has(s.attachment.rowUuid));
}
function qCa(e) {
  return VCa(e).map((t) => {
    let { rowUuid: n, plugin: r, heldContent: s } = t.attachment,
      a = m7(t);
    return {
      rowUuid: n,
      ...(typeof r === "string" && { plugin: r }),
      content: No(s),
      ...(a && { pluginRow: a }),
      isRestored: !0,
    };
  });
}
function Dfd(e, t) {
  let n = new Set(t.map((r) => r.rowUuid));
  return [...qCa(e).filter((r) => !n.has(r.rowUuid)), ...t].map(
    ({ rowUuid: r, plugin: s, content: a, pluginRow: m }) => ({
      type: "attachment",
      attachment: {
        type: "plugin_note",
        ...(s !== void 0 && { plugin: s }),
        rowUuid: r,
        content: [...a],
      },
      uuid: z(),
      timestamp: new Date().toISOString(),
      ...(m && { pluginRow: m }),
    }),
  );
}
function Na(e) {
  return e?.kind === "human";
}
function BQ(e) {
  return (e.ownWord === !0 && !We()) || (Na(e.origin) && e.verifiedSlackHumanTurn !== !0);
}
function xy(e) {
  try {
    if (e.type === "user")
      return (
        Na(e.origin) &&
        e.toolUseResult === void 0 &&
        e.isCompactSummary !== !0 &&
        e.verifiedSlackHumanTurn !== !0
      );
    return (
      e.type === "attachment" &&
      e.attachment.type === "queued_command" &&
      Na(e.attachment.origin) &&
      e.attachment.verifiedSlackHumanTurn !== !0
    );
  } catch {
    return !1;
  }
}
function qI(e) {
  return (
    e.isMeta === !0 ||
    e.textNotTyped === !0 ||
    e.handedOff === !0 ||
    e.queueSkipAttachments === !0 ||
    e.queueTranscriptOnly === !0
  );
}
function UJs(e) {
  return e.isApiErrorMessage !== !0 && e.isVirtual !== !0 && e.message?.model !== Ss;
}
function BJs(e) {
  let t = !1;
  for (let n = e.length - 1; n >= 0; n--) {
    let r = e[n];
    if (r?.type === "assistant") t ||= UJs(r);
    else if ((r?.type === "user" || r?.type === "attachment") && r.outsideTextTurn === !0)
      return !0;
    else if (r?.type === "user" && r.toolUseResult === void 0) {
      if (xy(r) && !qI(r)) {
        if (t) return !1;
      } else if (r.isMeta !== !0 || (r.origin && !Na(r.origin))) t = !1;
    }
  }
  return !1;
}
function jJs(e, { turnRuns: t }) {
  try {
    let n = t;
    for (let r = e.length - 1; r >= 0; r--) {
      let s = e[r];
      if (s?.type === "assistant") {
        if (!n && UJs(s)) return !1;
        n ||= s.isApiErrorMessage === !0 || qg(s);
      } else if (s?.type === "user" && s.isCompactSummary === !0)
        return s.outsideTextUnanswered === !0;
      else if ((s?.type === "user" || s?.type === "attachment") && s.outsideTextTurn === !0)
        return !0;
      else if (s?.type === "user" && s.turnOrigin !== void 0) n = !1;
    }
    return !1;
  } catch (n) {
    return (i(n), !0);
  }
}
function Av(e) {
  return G9e(e) !== void 0 || Fb(e).replacedTurnStart?.bySessionUsersOwnWords === !0;
}
function G9e(e) {
  let t = Fb(e).decider;
  if (t == null || !t.strictHuman) return;
  let n = e[t.index];
  return n !== void 0 && xy(n) ? n : void 0;
}
function d5o(e) {
  let t = G9e(e);
  if (t === void 0) return Fb(e).replacedTurnStart?.sessionUsersOpeners ?? [];
  return t.type === "attachment" ? [...d5o(e.slice(0, e.lastIndexOf(t))), t] : [t];
}
function yUt(e) {
  return e?.kind === "human" || e?.kind === "auto-continuation";
}
function z9e(e) {
  let { decider: t, replacedTurnStart: n } = Fb(e);
  return t === null ? n?.byHuman === !0 : t.userDriven;
}
function Y(e) {
  return e.origin?.kind === "plugin" && e.consent?.isHonoured === !0 && !n_() && !We();
}
function q3(e) {
  let { decider: t, replacedTurnStart: n } = Fb(e);
  if (t === null) return n?.byHumanHere === !0;
  if (!t.userDriven) return !1;
  let r = e[t.index];
  if (r === void 0) return !1;
  if (r.type === "user") return r.verifiedSlackHumanTurn !== !0;
  return (
    r.type === "attachment" &&
    r.attachment.type === "queued_command" &&
    r.attachment.verifiedSlackHumanTurn !== !0
  );
}
var C = { decider: null, referentTail: void 0, scheduledTrigger: !1 };
function Fb(e) {
  try {
    return G(e);
  } catch {
    return (v(), { ...C, scheduledTrigger: f(e, O), ...S(f(e, L)), ...h(f(e, N)) });
  }
}
function v() {
  try {
    l("tengu_turn_tail_analysis_degraded", {});
  } catch {}
}
function T(e) {
  let t = e[zso];
  return t?.summaryUuid === e.uuid ? t?.turnStart : void 0;
}
function O(e) {
  return _Ut(e.origin) || T(e)?.byScheduledTrigger === !0;
}
function N(e, t) {
  return U(e) || (!t && (E(e.origin) || T(e)?.byOutsider === !0));
}
function U(e) {
  return e.verifiedSlackHumanTurn === !0 && Na(e.origin);
}
function L(e, t) {
  return (t && e.origin?.kind === "plugin") || T(e)?.joinedByPlugin !== void 0;
}
function S(e, t = !1) {
  return e ? { joinedByPlugin: { wasUserDriven: t } } : {};
}
function h(e) {
  return e ? { outsideOpened: !0 } : {};
}
function f(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    try {
      let r = e[n];
      if (r == null) continue;
      if (r.type === "attachment" && r.attachment.type === "queued_command") {
        if (t(r.attachment, !0)) return !0;
        if (I(r.attachment)) return !1;
        continue;
      }
      if (r.type === "user") {
        if (A(r)) {
          if (t(r, !1)) return !0;
          continue;
        }
        return t(r, !1);
      }
    } catch {
      continue;
    }
  return !1;
}
function G(e) {
  let t = null,
    n = -1,
    r = !1,
    s = !1,
    a,
    m = () => ({ ...C, scheduledTrigger: r || f(e, O), ...S(s || f(e, L)), ...h(f(e, N)) });
  for (let u = e.length - 1; u >= 0; u--) {
    let o = e[u];
    if (o == null) return m();
    try {
      if (o.type === "attachment" && o.attachment.type === "queued_command") {
        if (_Ut(o.attachment.origin)) r = !0;
        if (I(o.attachment)) {
          let R = o.attachment.origin;
          (t = {
            index: u,
            origin: R,
            text: P(X(o.attachment.prompt)),
            userDriven: !0,
            strictHuman: Na(R),
            scheduledTrigger: _Ut(R),
            textNotTyped: o.attachment.textNotTyped === !0 && !Jge(o.attachment),
          }),
            (n = u);
          break;
        }
        s ||= Kso(o.attachment);
        continue;
      }
      if (o.type !== "user" || A(o) || H(e, u)) {
        if (o.type === "user" && _Ut(o.origin)) r = !0;
        if (o.type === "user" && o.isCompactSummary === !0) a ??= o;
        continue;
      }
      let y = o.origin,
        b = o.isMeta === !0 && Na(y);
      (t = {
        index: u,
        origin: y,
        text: P(Z(o)),
        userDriven: b || (o.isMeta !== !0 && yUt(y)) || Y(o),
        strictHuman: b || (o.isMeta !== !0 && Na(y)),
        scheduledTrigger: _Ut(y),
        textNotTyped: o.textNotTyped === !0 && !Jge(o),
      }),
        (n = u);
      break;
    } catch {
      return (v(), m());
    }
  }
  if (t === null) {
    let u = a === void 0 ? void 0 : T(a);
    return {
      ...C,
      scheduledTrigger: r || u?.byScheduledTrigger === !0,
      replacedTurnStart:
        u && s
          ? {
              ...u,
              byHuman: !1,
              byHumanHere: !1,
              bySessionUsersOwnWords: !1,
              sessionUsersOpeners: [],
            }
          : u,
      ...h(u?.byOutsider === !0),
      ...S(s || u?.joinedByPlugin !== void 0, u?.joinedByPlugin?.wasUserDriven ?? u?.byHuman),
      ...((u?.ownWordsJoinedByPlugin === !0 || (s && u?.bySessionUsersOwnWords === !0)) && {
        ownWordsJoinedByPlugin: !0,
      }),
    };
  }
  let c = r || t.scheduledTrigger,
    d = e[n],
    g = s && t.strictHuman && d !== void 0 && xy(d),
    _;
  try {
    for (let u = n - 1; u >= 0; u--) {
      let o = e[u];
      if (o == null) break;
      if (nOe(o)) continue;
      if (o.type !== "assistant") break;
      if (o.isApiErrorMessage === !0 || o.isVirtual === !0 || o.message?.model === Ss) continue;
      let b = J(o);
      if (b !== null) {
        _ = b;
        break;
      }
    }
  } catch {
    v(), (_ = void 0);
  }
  return {
    decider: s
      ? { ...t, userDriven: !1, strictHuman: !1, joinedByPlugin: { wasUserDriven: t.userDriven } }
      : t,
    referentTail: _,
    scheduledTrigger: c,
    ...(g && { ownWordsJoinedByPlugin: g }),
    ...S(s, t.userDriven),
    ...h(
      E(t.origin) ||
        (d?.type === "user"
          ? U(d)
          : d?.type === "attachment" && d.attachment.type === "queued_command" && U(d.attachment)),
    ),
  };
}
function Pne(e, t) {
  try {
    for (let n = 0; n < e.length; n++) {
      let r = e[n];
      if (r == null) return !1;
      let s = jtn(r);
      if (s.type === "system") {
        if (s.subtype === "compact_boundary" || s.subtype === "microcompact_boundary") return !1;
        continue;
      }
      if (s.type === "attachment") {
        if (
          s.attachment.type === "poll_events" ||
          s.attachment.type === "teammate_mailbox" ||
          (s.attachment.type === "queued_command" && !t(s.attachment.origin, s))
        )
          return !1;
        continue;
      }
      if (s.type !== "user") continue;
      if (s.isCompactSummary === !0 || s.replacesSpan === !0) return !1;
      if (Xge(s) || H(e, n)) continue;
      if (!t(s.origin, s)) return !1;
    }
    return !0;
  } catch {
    return !1;
  }
}
function E(e) {
  return (
    e?.kind === "channel" || (e?.kind === "peer" && e.senderTaskId === void 0 && e.selfSent !== !0)
  );
}
function _Ut(e) {
  return e?.kind === "task-notification" && e.subkind === "scheduled-trigger";
}
function P(e) {
  let t = e?.trim();
  return t && t !== xp ? e : null;
}
function J(e) {
  let t = e.message?.content;
  if (!Array.isArray(t)) return null;
  let n = [];
  for (let s of t)
    if (typeof s === "object" && s !== null && s.type === "text" && typeof s.text === "string")
      n.push(s.text);
  let r = n.join(`
`);
  return r.trim() !== "" ? r : null;
}
function Z(e) {
  let t = e.message?.content;
  if (typeof t === "string") return t;
  if (!Array.isArray(t)) return null;
  let n = [];
  for (let r of t)
    if (typeof r === "object" && r !== null && r.type === "text" && typeof r.text === "string")
      n.push(r.text);
  return n.length > 0
    ? n.join(`
`)
    : null;
}
function X(e) {
  if (typeof e === "string") return e;
  if (!Array.isArray(e)) return null;
  let t = [];
  for (let n of e)
    if (typeof n === "object" && n !== null && n.type === "text" && typeof n.text === "string")
      t.push(n.text);
  return t.length > 0
    ? t.join(`
`)
    : null;
}
function Qkt(e) {
  if (e.type === "attachment" && e.attachment.type === "queued_command")
    return I(e.attachment) || Kso(e.attachment);
  return e.type === "user" && !A(e);
}
function Wtn(e) {
  return qA(e) || e?.kind === "plugin";
}
function Kso(e) {
  return e?.type === "queued_command" && k(e.origin) && e.origin.kind === "plugin";
}
function I(e) {
  return Na(e.origin) || (e.isMeta !== !0 && yUt(e.origin));
}
function A(e) {
  return Xge(e) || e.isCompactSummary === !0;
}
function Xge(e) {
  return (
    e.toolUseResult !== void 0 ||
    e.sourceToolAssistantUUID !== void 0 ||
    e.sourceToolUseID !== void 0 ||
    e.turnCompanion === !0
  );
}
function H(e, t) {
  let n = e[t];
  if (n?.type !== "user" || !(n.origin === void 0 || Na(n.origin))) return !1;
  let r = w(n);
  if (r === null) return !1;
  let s = new Set(r),
    a;
  for (let m = t - 1; m >= 0 && s.size > 0; m--) {
    let c = e[m];
    if (c?.type === "assistant") {
      if (a !== void 0 && !ee(c, a)) break;
      a = c;
      let d = c.message?.content;
      for (let g of Array.isArray(d) ? d : [])
        if (typeof g === "object" && g !== null && g.type === "tool_use") s.delete(g.id);
    } else if (c?.type === "user") {
      if (c.replacesSpan === !0) break;
      let d = Xge(c) ? te(c) : w(c);
      if (d === null) break;
      if (d.some((g) => s.has(g))) return !1;
    }
  }
  return s.size === 0;
}
function ee(e, t) {
  return e === t || (e.message?.id !== void 0 && e.message.id === t.message?.id);
}
function te(e) {
  let t = e.message?.content;
  return Array.isArray(t)
    ? t.flatMap((n) =>
        typeof n === "object" && n !== null && n.type === "tool_result" ? [n.tool_use_id] : [],
      )
    : [];
}
function w(e) {
  let t = e.message?.content;
  if (!Array.isArray(t) || t.length === 0) return null;
  let n = [];
  for (let r of t) {
    if (typeof r !== "object" || r === null || r.type !== "tool_result") return null;
    n.push(r.tool_use_id);
  }
  return n;
}
function Du(e) {
  return e === void 0 || e.kind === "human";
}
function Jge(e) {
  return e.verifiedSlackHumanTurn === !0 && e.isMeta !== !0 && Du(e.origin);
}
function Vso(e) {
  return e == null || e.kind === "unclassified";
}
function VA(e) {
  return e?.kind === "task-notification" && e.subkind === "projects-relay";
}
function D(e) {
  let { origin: t } = e;
  if (e.fromAnotherSession === !0) return !0;
  switch (t?.kind) {
    case void 0:
    case "human":
      return e.verifiedSlackHumanTurn === !0 && e.projectsUserTurn !== !0;
    case "auto-continuation":
    case "observer":
      return !1;
    case "peer":
      return E(t) || t.plugin !== void 0 || !1;
    case "task-notification":
      return t.subkind === void 0
        ? t.producer !== "session-task" &&
            e.rowSource !== "recorded" &&
            e.commandMode !== "task-notification"
        : t.subkind !== "session-inbox";
    default:
      return !0;
  }
}
function Lfd(e) {
  let t = e.length;
  for (;;) {
    let n = e.slice(0, t),
      { decider: r, scheduledTrigger: s, joinedByPlugin: a, replacedTurnStart: m } = Fb(n);
    if (
      s ||
      a !== void 0 ||
      n
        .slice(r?.index ?? 0)
        .some(
          (d) =>
            d?.type === "attachment" && d.attachment?.type === "queued_command" && D(d.attachment),
        )
    )
      return !0;
    if (r === null) return m?.heldOthersWords === !0 || m?.byScheduledTrigger === !0;
    let c = n[r.index];
    if (c?.type !== "attachment") return c?.type === "user" && D(c);
    t = r.index;
  }
}
function YCa(e) {
  return e.type === "attachment"
    ? e.attachment.type === "queued_command" && e.attachment.projectsUserTurn === !0
    : e.type === "user" && e.projectsUserTurn === !0;
}
function qso(e) {
  return e.hearthRelayMessageIds !== void 0 || e.hearthRelayThreadTs !== void 0;
}
function K9e(e) {
  return (
    VA(e.origin) &&
    e.hearthRelayThreadTs !== void 0 &&
    e.hearthRelayMessageIds === void 0 &&
    e.hearthRelayRows === void 0
  );
}
function zN(e) {
  return (e?.kind === "peer" && e.senderTaskId !== void 0) || e?.kind === "observer";
}
function GIn(e) {
  return Gj(e) || zN(e);
}
function WJs(e) {
  return e?.kind === "peer" && (e.handback === !0 || e.flagged === !0);
}
function A8r(e) {
  return (e.kind === "peer" && e.name) || e.from;
}
function _ve(e) {
  return e?.kind === "peer" || e?.kind === "slack-ping";
}
function C8r(e) {
  switch (e?.kind) {
    case "auto-continuation":
      return !0;
    case "human":
    case "channel":
    case "peer":
    case "task-notification":
    case "coordinator":
    case "unclassified":
    case "observer":
    case "observer-activity":
    case "plugin":
    case "slack-ping":
    case "voice-call":
    case void 0:
      return !1;
    default: {
      let t = e;
      return !1;
    }
  }
}
function qA(e) {
  return e === void 0 || e.kind === "human" || e.kind === "auto-continuation";
}
function B(e, t) {
  if (t) return;
  return typeof e === "object" && e !== null && "kind" in e && e.kind === "human"
    ? { kind: "human" }
    : void 0;
}
function ne(e, t) {
  if (
    t ||
    typeof e !== "object" ||
    e === null ||
    !("kind" in e) ||
    e.kind !== "task-notification" ||
    !("subkind" in e) ||
    e.subkind !== "scheduled-trigger"
  )
    return;
  let n = "fireReason" in e ? e.fireReason : void 0;
  return {
    kind: "task-notification",
    subkind: "scheduled-trigger",
    ...(typeof n === "string" && /^[a-z_]{1,32}$/.test(n) && { fireReason: n }),
  };
}
var re = new W(() => ({ honored: !1 }));
function j() {
  return re.of(F().host);
}
function Yso() {
  return j().honored;
}
function Hfd(e, t) {
  let n = B(e, t);
  if (n !== void 0) return n;
  if (!vS() || Ph() || tS()) return;
  let r = ne(e, t);
  if (r !== void 0) j().honored = !0;
  return r;
}
function f2e(e, t) {
  return (t === !0 || (e !== void 0 && e !== null)) && B(e, t) === void 0;
}
function NB(e) {
  return e.type === "user" && !e.isMeta && e.toolUseResult === void 0;
}
function Nfd(e, t) {
  return (
    NB(e) ||
    (e.type === "system" && e.subtype === "local_command" && oe(e.content, t)) ||
    (e.type === "attachment" &&
      e.attachment.type === "queued_command" &&
      e.attachment.origin?.kind === "human")
  );
}
function One(e) {
  return (
    e.type === "user" &&
    !e.isMeta &&
    e.toolUseResult === void 0 &&
    !e.isCompactSummary &&
    Du(e.origin)
  );
}
function Ffd(e, t) {
  if (t === 0) return;
  l("tengu_human_origin_presumed", {
    consumer: p(e),
    count_bucket: p(t === 1 ? "1" : t <= 5 ? "2-5" : "6+"),
  });
}
var se = new RegExp(`<${Sm}>([^<]*)</${Sm}>`);
function oe(e, t) {
  let n = se.exec(e)?.[1];
  if (n === void 0 || n === "") return !1;
  return n === t.trimStart().split(/\s/, 1)[0];
}
export {
  Ifd,
  c2e,
  l5o,
  _D,
  Yce,
  E8r,
  PK,
  $Js,
  jIn,
  Gso,
  Xkt,
  Jkt,
  zso,
  T8r,
  $tn,
  gUt,
  WIn,
  Mfd,
  UQ,
  aH,
  Gj,
  Utn,
  tOe,
  V3,
  u2e,
  m7,
  XP,
  W9e,
  KCa,
  Btn,
  jtn,
  nOe,
  VCa,
  qCa,
  Dfd,
  Na,
  BQ,
  xy,
  qI,
  UJs,
  BJs,
  jJs,
  Av,
  G9e,
  d5o,
  yUt,
  z9e,
  q3,
  Fb,
  Pne,
  _Ut,
  Qkt,
  Wtn,
  Kso,
  Xge,
  Du,
  Jge,
  Vso,
  VA,
  Lfd,
  YCa,
  qso,
  K9e,
  zN,
  GIn,
  WJs,
  A8r,
  _ve,
  C8r,
  qA,
  Yso,
  Hfd,
  f2e,
  NB,
  Nfd,
  One,
  Ffd,
};
