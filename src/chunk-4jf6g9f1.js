// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ap } from "/$bunfs/root/chunk-dp4gr656.js";
import { rO } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { yie, Oat, q$t, Y$t } from "/$bunfs/root/chunk-yhn4vepf.js";
import { Btn } from "/$bunfs/root/chunk-51v8sggp.js";
import { LFo } from "/$bunfs/root/chunk-nmxv13n0.js";
import { h2o } from "/$bunfs/root/chunk-t43v600v.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
var Re = "tengu_encapsulated_dusk";
function nVt() {
  return S(Re, !1) ? "drop" : "redact";
}
var he = "[account memory withheld from Remote Control; shown in the terminal session]",
  Te = "[tool result withheld from Remote Control; shown in the terminal session]",
  Me = "[message content withheld from Remote Control; shown in the terminal session]",
  ge =
    "[command output withheld from Remote Control: it may repeat the conversation summary, which can include account memory; shown in the terminal session]",
  Ee =
    "This session is being continued from a previous conversation that ran out of context. The summary of that conversation is not included here: it was withheld from Remote Control because it may include account memory, and can be read only in the terminal session where it was written. If you need details from the earlier conversation, ask the user.",
  Ae = { memory: he, unpairedResult: Te, stubContent: Me, summaryRepeat: ge, compactSummary: Ee },
  O = 32768,
  Se = new Set(["assistant", "user", "stream_event", "attachment", "system", "control_request"]),
  te = new Set(["cowork_memory_context", "account_memory_recall"]),
  Ce = "anthropic/memory.",
  ne = "account_memory_saved",
  Oe = "account_memory",
  F = [
    "type",
    "subtype",
    "uuid",
    "parentUuid",
    "logicalParentUuid",
    "timestamp",
    "sessionId",
    "cwd",
    "version",
    "gitBranch",
    "isSidechain",
    "agentId",
    "userType",
    "entrypoint",
    "teamName",
    "agentName",
    "promptId",
    "requestId",
    "isMeta",
    "isVirtual",
    "isCompactSummary",
    "repeatsCompactSummary",
    "isVisibleInTranscriptOnly",
    "sourceToolAssistantUUID",
  ],
  oe = ["role", "id", "type", "model", "stop_reason", "usage"],
  ve = {
    string: [
      "type",
      "toolUseID",
      "processId",
      "hookName",
      "hookEvent",
      "toolName",
      "permissionMode",
      "host",
      "decision",
      "disposition",
      "traceparent",
    ],
    number: ["exitCode", "durationMs", "timeoutMs"],
    boolean: ["timedOut", "unverified", "heldForServedCall", "accountMemoryBatch"],
  },
  ke = ["content", "message", "stdout", "stderr", "lines"],
  re = ["wireToolInputs", "wire_tool_inputs", "wireIngestContext", "wire_ingest_context"],
  b = new Set(["tool_use", "server_tool_use", "mcp_tool_use"]),
  Y = new Set(["tool_result", "mcp_tool_result"]),
  Ie = new Set(["PostToolBatch", "Elicitation", "ElicitationResult"]),
  De = new Set([
    "PreToolUse",
    "PostToolUse",
    "PostToolUseFailure",
    "PostToolBatch",
    "PermissionRequest",
    "PermissionDenied",
    "Elicitation",
    "ElicitationResult",
  ]),
  Le = "PostCompact",
  Pe = new Set(["text", "thinking", "redacted_thinking"]);
function c(o) {
  return typeof o === "object" && o !== null;
}
class tVt {
  max;
  ids = new Set();
  constructor(o) {
    this.max = o;
  }
  has(o) {
    return this.ids.has(o);
  }
  add(o) {
    if (this.ids.has(o)) return;
    if ((this.ids.add(o), this.ids.size > this.max)) {
      let l = this.ids.values().next().value;
      if (l !== void 0) this.ids.delete(l);
    }
  }
  delete(o) {
    return this.ids.delete(o);
  }
}
function V(o) {
  for (let l of Oat) {
    let a = o[l];
    if (!c(a)) continue;
    let _ = c(a._meta) ? a._meta : a;
    if (Object.keys(_).some((k) => k.startsWith(Ce))) return !0;
  }
  return !1;
}
function be(o) {
  if (typeof o.name !== "string") return;
  if (o.type !== "mcp_tool_use") return o.name;
  return typeof o.server_name === "string" ? go(o.server_name, o.name) : void 0;
}
function OAi(o, l) {
  if (o.subtype === "can_use_tool")
    return typeof o.tool_name !== "string" || yie(o.tool_name, l, "live");
  if (o.subtype === "request_user_dialog")
    return typeof o.dialog_kind !== "string" || o.dialog_kind.includes(Oe);
  if (o.subtype === "elicitation")
    return typeof o.mcp_server_name !== "string" || go(o.mcp_server_name, "") === go(rO, "");
  return !1;
}
function X(o) {
  return o.isCompactSummary === !0 || o.is_compact_summary === !0;
}
function ie(o) {
  return (
    o.repeatsCompactSummary === !0 || (o.type === "user" && c(o.message) && h2o(o.message.content))
  );
}
function j(o) {
  let l = o.content;
  return Array.isArray(l) ? l.filter(c) : void 0;
}
function Ne(o) {
  return c(o.message) ? j(o.message) : void 0;
}
function Ue(o, l) {
  return l.some((a) => o[a] !== void 0);
}
function v(o, l) {
  let a = {};
  for (let _ of l) if (o[_] !== void 0) a[_] = o[_];
  return a;
}
function Bfn(o) {
  let l = o.placeAccountMemoryTool,
    a = { ...Ae, ...o.notices },
    _ = new tVt(O),
    k = new tVt(O),
    g = new tVt(O),
    N = new tVt(O),
    q = new tVt(O),
    f = !1,
    E = new Map(),
    U = Symbol("drop");
  function x(e, n) {
    let t = be(e),
      i = t === void 0 || yie(t, l, "live"),
      r = !i && t !== void 0 && yie(t, l, "history");
    if (typeof e.id === "string") {
      if (i) _.add(e.id);
      else if (r) k.add(e.id);
    }
    return i || (n === "history" && r);
  }
  function T(e, n) {
    return _.has(e) || (n === "history" && k.has(e));
  }
  function G(e, n) {
    if (!c(e)) return;
    if (e.type === "progress") {
      if (c(e.data)) G(e.data.message, n);
      return;
    }
    z(e), se(e);
    for (let t of Ne(e) ?? []) {
      if (!b.has(t.type) || typeof t.id !== "string") continue;
      if ((g.add(t.id), x(t, n))) f = !0;
    }
  }
  function se(e) {
    if (
      (e.type === "attachment" &&
        c(e.attachment) &&
        te.has(e.attachment.type) &&
        e.attachment.content !== null) ||
      V(e)
    )
      f = !0;
  }
  function z(e) {
    if (typeof e.uuid !== "string") return;
    if (X(e)) N.add(e.uuid);
    else if (ie(e)) q.add(e.uuid);
  }
  function I(e, n) {
    let t;
    try {
      t = n.type;
    } catch {
      t = void 0;
    }
    try {
      o.onDropped?.(e, typeof t === "string" && Se.has(t) ? t : "other");
    } catch {}
  }
  function p(e, n) {
    return (I(e, n), U);
  }
  function D() {
    try {
      return o.mode() === "drop" ? "drop" : "redact";
    } catch {
      return "redact";
    }
  }
  function L(e) {
    return typeof e === "string" ? e : a.memory;
  }
  function B(e, n) {
    return {
      type: e.type,
      id: L(e.id),
      name: L(e.name),
      ...(e.server_name !== void 0 && { server_name: L(e.server_name) }),
      input: n ? {} : LFo(e.input, 0, a.memory, !0),
    };
  }
  function w(e, n) {
    return {
      type: e.type,
      tool_use_id: L(e.tool_use_id),
      content: n,
      ...(e.is_error === !0 && { is_error: !0 }),
    };
  }
  function H(e, n, t) {
    let i = V(e),
      r = c(e.message) ? e.message : void 0,
      s = r === void 0 ? void 0 : j(r);
    if (r === void 0 || s === void 0) {
      if (i) return ((f = !0), n === "transcript" ? M(e, []) : p("memory_row", e));
      let u = [...re, ...Oat];
      if (!Ue(e, u)) return e;
      let y = { ...e };
      for (let R of u) delete y[R];
      return y;
    }
    let d = !1,
      m = !1,
      A = !1,
      C = !1,
      ee = new Set(),
      ye = s.map((u) => {
        if (b.has(u.type)) {
          if (typeof u.id === "string") g.add(u.id);
          if (!x(u, t)) {
            if (typeof u.id === "string") ee.add(u.id);
            return u;
          }
          return ((f = !0), (d = !0), B(u, !1));
        }
        if (Y.has(u.type)) {
          let y = u.tool_use_id,
            R = a.memory;
          if (typeof y === "string" && T(y, t));
          else if (typeof y === "string" && g.has(y)) return ((A = !0), u);
          else if (typeof y === "string" && i);
          else R = a.unpairedResult;
          if (R === a.memory) f = !0;
          return ((m = !0), w(u, R));
        }
        return u;
      });
    if (i && !m) {
      if (!A) return ((f = !0), n === "transcript" ? M(e, s) : p("memory_row", e));
      C = !0;
    }
    if (!d && !m && !C) return e;
    if (D() === "drop") return n === "transcript" ? M(e, s) : p("kill_switch", e);
    let h = { ...e, message: { ...r, content: ye } };
    for (let u of q$t) delete h[u];
    if (m || C) for (let u of Oat) delete h[u];
    if (d) {
      delete h.hostContent;
      for (let u of re) {
        let y = h[u];
        if (!c(y)) continue;
        let R = io(y, (xe, _e) => ee.has(_e));
        if (Object.keys(R).length > 0) h[u] = R;
        else delete h[u];
      }
    }
    return h;
  }
  function ae(e, n, t) {
    let i = X(e) || (typeof e.uuid === "string" && N.has(e.uuid));
    if ((z(e), !K())) return H(e, n, t);
    let r = c(e.message) ? e.message : void 0;
    if (D() === "drop")
      return n === "transcript" ? M(e, r === void 0 ? [] : (j(r) ?? [])) : p("kill_switch", e);
    if (o.sendsCompactSummaries === !0) return H(e, n, t);
    let s = i ? a.compactSummary : `<${ap}>${a.summaryRepeat}</${ap}>`,
      d = {
        ...e,
        message: {
          ...(r === void 0 ? { role: "user" } : v(r, oe)),
          content: r !== void 0 && typeof r.content === "string" ? s : [{ type: "text", text: s }],
        },
      };
    delete d.modelOnlyText;
    for (let m of [...Oat, ...q$t]) if (m !== "summarizeMetadata") delete d[m];
    return d;
  }
  function K() {
    if (f) return !0;
    try {
      return o.accountMemoryInPlay?.() !== !1;
    } catch {
      return !0;
    }
  }
  function M(e, n) {
    let t = v(e, F);
    if (e.type === "system") return t;
    if (c(e.attachment))
      return ((t.attachment = { type: e.attachment.type, version: null, content: null }), t);
    let i = n.map((r) =>
      b.has(r.type)
        ? B(r, !0)
        : Y.has(r.type)
          ? w(
              r,
              typeof r.tool_use_id === "string" && T(r.tool_use_id, "history")
                ? a.memory
                : a.unpairedResult,
            )
          : { type: "text", text: a.stubContent },
    );
    return (
      (t.message = {
        role: e.type === "assistant" ? "assistant" : "user",
        ...v(c(e.message) ? e.message : {}, oe),
        content: i.length > 0 ? i : [{ type: "text", text: a.stubContent }],
      }),
      t
    );
  }
  function W(e, n) {
    if (e.type === "attachment_answer" && c(e.row)) return W(e.row, n);
    if (e.type === "async_hook_response") {
      if (typeof e.toolName === "string") return yie(e.toolName, l, n);
      if (typeof e.hookEvent !== "string") return !0;
      return e.hookEvent === Le ? K() : De.has(e.hookEvent);
    }
    return (
      (Ie.has(e.hookEvent) && e.accountMemoryBatch !== !1) ||
      (typeof e.toolUseID === "string" && T(e.toolUseID, n))
    );
  }
  function J(e, n) {
    return (
      (typeof e.toolName === "string" && yie(e.toolName, l, n)) ||
      (typeof e.toolUseID === "string" && T(e.toolUseID, n))
    );
  }
  function ue(e, n) {
    let t = v(e, F),
      i = {};
    for (let [r, s] of Object.entries(ve)) for (let d of s) if (typeof n[d] === r) i[d] = n[d];
    for (let r of ke) if (n[r] !== void 0) i[r] = Array.isArray(n[r]) ? [] : "";
    if (n.type === "hook_system_message") i.content = a.stubContent;
    if (n.blockingError !== void 0) i.blockingError = { blockingError: "", command: "" };
    if (n.response !== void 0) i.response = {};
    if (n.toolInput !== void 0) i.toolInput = {};
    return ((t.attachment = i), t);
  }
  function P(e) {
    let n = E.get(e);
    if (n === void 0) (n = new Map()), E.set(e, n);
    return n;
  }
  function ce(e, n, t, i, r, s) {
    let d = t.tool_use_id,
      m = a.memory;
    if (typeof d === "string" && T(d, s));
    else if (V(e));
    else if (typeof d === "string" && g.has(d)) {
      if (r !== void 0) P(i).delete(r);
      return e;
    } else m = a.unpairedResult;
    if (r !== void 0) P(i).set(r, !0);
    if (m === a.memory) f = !0;
    if (D() === "drop") return p("kill_switch", e);
    let A = { ...e, event: { ...n, content_block: w(t, m) } };
    for (let C of [...Oat, ...q$t]) delete A[C];
    return A;
  }
  function de(e, n) {
    let t = e.event;
    if (!c(t)) return e;
    let i = typeof e.parent_tool_use_id === "string" ? e.parent_tool_use_id : "";
    if (t.type === "message_start" || t.type === "message_stop") return (E.delete(i), e);
    let r = typeof t.index === "number" ? t.index : void 0;
    if (t.type === "content_block_start") {
      let s = c(t.content_block) ? t.content_block : {};
      if (Y.has(s.type)) return ce(e, t, s, i, r, n);
      let d = b.has(s.type),
        m = d && x(s, n);
      if (d && typeof s.id === "string") g.add(s.id);
      if (m) f = !0;
      if (r !== void 0)
        if (d || Pe.has(s.type)) P(i).set(r, m);
        else P(i).delete(r);
      if (!m) return e;
      if (D() === "drop") return p("kill_switch", e);
      return { ...e, event: { ...t, content_block: B(s, !1) } };
    }
    if (t.type === "content_block_stop" && r !== void 0) return (E.get(i)?.delete(r), e);
    if (t.type === "content_block_delta") {
      let s = r === void 0 ? void 0 : E.get(i)?.get(r);
      if (s === !0) return p("memory_row", e);
      if (s === void 0) return p("untracked_delta", e);
    }
    return e;
  }
  function le(e, n, t) {
    if (!c(e)) return;
    switch (e.type) {
      case "stream_event":
        return de(e, t);
      case "attachment":
        if (!c(e.attachment)) return e;
        if (te.has(e.attachment.type)) {
          if (e.attachment.content === null) {
            if ("withdrawnPaths" in e.attachment) {
              let { withdrawnPaths: i, withdrawnAt: r, ...s } = e.attachment,
                { rendered: d, ...m } = e;
              return { ...m, attachment: s };
            }
            return e;
          }
          return ((f = !0), n === "transcript" ? M(e, []) : p("memory_row", e));
        }
        if (W(e.attachment, t)) {
          if (J(e.attachment, t)) f = !0;
          return n === "transcript" ? ue(e, e.attachment) : p("memory_row", e);
        }
        return e;
      case "system":
        if (
          e.subtype !== ne &&
          e.persist !== !1 &&
          ![e.tool_use_id, e.toolUseID].some((i) => typeof i === "string" && T(i, t))
        )
          return e;
        if (e.subtype === ne || e.persist !== !1) f = !0;
        return n === "transcript" ? M(e, []) : p("memory_row", e);
      case "control_request":
        if (c(e.request) && OAi(e.request, l)) {
          if (
            typeof e.request.tool_name === "string" ||
            typeof e.request.dialog_kind === "string" ||
            typeof e.request.mcp_server_name === "string"
          )
            f = !0;
          return p("memory_row", e);
        }
        return e;
      default:
        return X(e) || ie(e) || (typeof e.uuid === "string" && (N.has(e.uuid) || q.has(e.uuid)))
          ? ae(e, n, t)
          : H(e, n, t);
    }
  }
  function me(e, n) {
    if (n === "transcript")
      try {
        let t = v(e, F);
        return (
          (t.message = {
            role: t.type === "assistant" ? "assistant" : "user",
            content: [{ type: "text", text: a.stubContent }],
          }),
          I("unreadable", e),
          t
        );
      } catch {}
    return p("unreadable", e);
  }
  let fe = Y$t();
  function pe(e, n, t) {
    try {
      let i = fe(le(e, n, t) ?? e);
      return c(i) && "pluginRow" in i && K() ? Btn(i) : i;
    } catch {
      return c(e) ? me(e, n) : U;
    }
  }
  function Q(e, n = "events", t = "history") {
    return e.flatMap((i) => {
      let r = pe(i, n, t);
      return r === U ? [] : [r];
    });
  }
  function Z(e, n = "history") {
    for (let t of e)
      try {
        G(t, n);
      } catch {}
  }
  return {
    note: Z,
    redact: Q,
    withoutMemoryCallAttachments(e, n = "history") {
      return (
        Z(e, n),
        e.filter((t) => {
          if (!c(t)) return !0;
          try {
            if (t.type !== "attachment" || !c(t.attachment) || !W(t.attachment, n)) return !0;
            if (J(t.attachment, n)) f = !0;
            return (I("memory_row", t), !1);
          } catch {
            return (I("unreadable", t), !1);
          }
        })
      );
    },
    wrapInternalEventWriter(e, n = "history") {
      return (t, i, r) => {
        let [s] = Q([i], "transcript", n);
        return s === void 0 ? Promise.resolve() : e(t, s, r);
      };
    },
  };
}
export { tVt, OAi, Bfn, nVt };
