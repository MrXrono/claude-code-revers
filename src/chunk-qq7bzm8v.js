// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { $Ct, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { $e, Go, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xn } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { jt, Ux, OIa, eEt, h8o } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { wS, rJe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { pUt } from "/$bunfs/root/chunk-3n1sb95q.js";
import { Wtn, One } from "/$bunfs/root/chunk-51v8sggp.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { yve } from "/$bunfs/root/chunk-e1ddqp4h.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Zk, yFe, Rfd } from "/$bunfs/root/chunk-jq8mffvc.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { WT } from "/$bunfs/root/chunk-z6fv0pba.js";
import { XC } from "/$bunfs/root/chunk-r9drsp56.js";
import { gg } from "/$bunfs/root/chunk-8t269xcn.js";
import { Ykt, zCa } from "/$bunfs/root/chunk-qtb4xazy.js";
import { hy, pIe, aHn, psn, CZ, j7 } from "/$bunfs/root/chunk-qv51pjxt.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
var TJs = 32;
function l2e(e) {
  if (!Array.isArray(e)) return [];
  return e.filter((r) => typeof r === "string" && r.length > 0 && r.length <= 64).slice(0, 32);
}
import { randomUUID as U } from "crypto";
var Z6o = 8000;
async function ye({ verdict: e, respond: r, inform: n }) {
  let s = e.then((A) => A ?? { ok: !0 }),
    i;
  try {
    i = await s;
  } catch (A) {
    return (
      t(`set_model verdict rejected: ${d(A)}`, { level: "error" }),
      r({ subtype: "error", error: "set_model failed", error_code: "internal_error" })
    );
  }
  let g = typeof i.model === "string" ? xn(i.model) : void 0;
  if (i.ok) {
    if (Array.isArray(i.notices)) n(i.notices.filter((A) => typeof A === "string").map(xn));
    return r(
      g === void 0 ? { subtype: "success" } : { subtype: "success", response: { model: g } },
    );
  }
  let v = i.code,
    D = OIa.find((A) => A === v);
  return r({
    subtype: "error",
    error: Le(i.error)
      .map(xn)
      .join(`
`),
    ...(D !== void 0 && { error_code: D }),
    ...(g !== void 0 && { model: g }),
  });
}
function Le(e) {
  return typeof e === "string"
    ? e.split(`
`)
    : [""];
}
var Y = "live_only",
  jkt = 57344,
  Ue = "The reply is too large to be sent without storing it";
function DIn(e, r) {
  return { ...CZ(e, r), [Y]: !0 };
}
function e5o(e) {
  return e.type === "control_response" && e[Y] === !0;
}
function afd(e) {
  if (!(Y in e)) return e;
  let { [Y]: r, ...n } = e;
  return n;
}
function lfd(e, r) {
  if (!e5o(e) || Buffer.byteLength(y(e)) <= r) return e;
  return {
    type: "control_response",
    [Y]: !0,
    ...(typeof e.uuid === "string" && { uuid: e.uuid }),
    response: { subtype: "error", request_id: it(e.response, "request_id"), error: Ue },
  };
}
function kJs(e) {
  if (e == null || e === "") return { valid: !0, toolUseId: void 0 };
  if (typeof e === "string") return { valid: !0, toolUseId: e };
  return { valid: !1 };
}
var LIn = "Background tasks are disabled in this session.",
  vJs = "background_tasks: tool_use_id must be a string";
function EJs(e) {
  return {
    mcpInstructions: void 0,
    agents: e.agents.map(({ path: r, pluginId: n, ...s }) => s),
    skills: e.skills && {
      ...e.skills,
      skillFrontmatter: e.skills.skillFrontmatter.map(({ path: r, pluginId: n, ...s }) => s),
    },
  };
}
function Fso(e) {
  return Fe().safeParse(e).success;
}
var Fe = f(() =>
    u({
      max_thinking_tokens: T()
        .refine((e) => Number.isInteger(e))
        .nullable()
        .optional(),
      thinking_display: j(eEt).nullable().optional(),
    }),
  ),
  AJs = `set_max_thinking_tokens: max_thinking_tokens must be an integer or null and thinking_display must be ${eEt.map((e) => `"${e}"`).join(", ")}, or null`;
var MCa = "display_only";
function CJs(e) {
  return (
    (e.type === "user" || e.type === "assistant" || e.type === "system") &&
    e.historical === !0 &&
    e.display_only === !0
  );
}
function RJs(e) {
  return e !== null && typeof e === "object" && "type" in e && typeof e.type === "string";
}
function Ke(e) {
  return (
    e !== null &&
    typeof e === "object" &&
    "type" in e &&
    e.type === "control_response" &&
    "response" in e &&
    e.response != null
  );
}
function Ve(e) {
  return (
    e !== null &&
    typeof e === "object" &&
    "type" in e &&
    e.type === "control_request" &&
    "request_id" in e &&
    "request" in e &&
    e.request != null
  );
}
function dfd(e) {
  Xr().bridgeStateFramesGate = e;
}
function Se(e) {
  return e.subtype === "informational" && e.agentNote !== void 0;
}
function hFe(e) {
  if (e.type === "user" && e.origin?.kind === "voice-call") return !1;
  if ((e.type === "user" || e.type === "assistant") && e.isVirtual && !$Ct(e)) {
    if (!(pe() && e.visibleToRemoteClients === !0)) return !1;
  }
  if (e.type === "attachment") {
    if (e.attachment.type === "hook_system_message") return !0;
    if (e.attachment.type === "tool_host_result_lines") return !0;
    return (
      e.attachment.type === "queued_command" &&
      e.attachment.commandMode === "prompt" &&
      !e.attachment.isMeta &&
      Wtn(e.attachment.origin)
    );
  }
  return (
    e.type === "user" ||
    (e.type === "assistant" && !Ux(e)) ||
    (e.type === "system" &&
      (e.subtype === "local_command" ||
        e.subtype === "model_consent_fallback" ||
        Se(e) ||
        (e.subtype === "compact_boundary" && (Xr().bridgeStateFramesGate?.() ?? !0))))
  );
}
function d8r(e) {
  if (pe() && e.type === "user" && e.isVirtual && !$Ct(e)) return !1;
  return e.type === "user" && !e.isCompactSummary && !yve(e);
}
function cfd(e) {
  if (pe() && (e.type === "user" || e.type === "assistant") && e.isVirtual === !0 && !$Ct(e))
    return !0;
  return (
    e.type === "attachment" ||
    (e.type === "system" && (e.subtype === "model_consent_fallback" || Se(e)))
  );
}
function c8r(e) {
  return (
    e.type === "conversation_reset" ||
    e.type === "stream_event" ||
    (e.type === "system" && e.subtype === "status") ||
    e.subtype === "task_started" ||
    e.subtype === "task_progress" ||
    e.subtype === "task_updated" ||
    e.subtype === "task_notification" ||
    e.subtype === "background_tasks_changed" ||
    e.subtype === "thinking_tokens" ||
    e.subtype === "code_change_published" ||
    e.subtype === "vcs_state_changed" ||
    e.subtype === "file_attachments_missing"
  );
}
function u8r(e) {
  if (!One(e)) return;
  let r = e.message.content,
    n;
  if (typeof r === "string") n = r;
  else
    for (let i of r)
      if (i.type === "text") {
        n = i.text;
        break;
      }
  if (!n) return;
  return pUt(n) || void 0;
}
function ufd(e, r, n, s, i, g, v, D, A = !1) {
  try {
    let S = Ykt(te(e));
    if (Ke(S)) {
      t("[bridge:repl] Ingress message type=control_response"), i?.(S);
      return;
    }
    if (Ve(S)) {
      t(`[bridge:repl] Inbound control_request subtype=${S.request.subtype}`), g?.(S);
      return;
    }
    if (
      RJs(S) &&
      S.type === "control_cancel_request" &&
      "request_id" in S &&
      typeof S.request_id === "string"
    ) {
      t(`[bridge:repl] Inbound control_cancel_request request_id=${S.request_id}`),
        v?.(S.request_id);
      return;
    }
    if (nt(S)) {
      let P = FCa(S.notification, S.uuid, A);
      if (P === void 0) {
        if (D)
          t("[bridge:repl] Ingress message type=queued_notification"),
            D({ type: "queued_notification", notification: S.notification });
        else t("[bridge:repl] Ignoring queued_notification: host has no notification buffer");
        return;
      }
      t(
        "[bridge:repl] Ingress queued_notification from another session: delivering as its user frame",
      ),
        (S = P);
    }
    if (!RJs(S)) return;
    let k = "uuid" in S && typeof S.uuid === "string" ? S.uuid : void 0;
    if (k && r.has(k)) {
      t(`[bridge:repl] Ignoring echo: type=${S.type} uuid=${k}`);
      return;
    }
    if (pe()) {
      let P = import.meta.require("/$bunfs/root/chunk-va83wmg5.js");
      if (
        (k !== void 0 && P.isScriptRowUUID(r, k)) ||
        (S.type === "user" && "is_virtual" in S && S.is_virtual === !0)
      ) {
        t(
          `[bridge:repl] Ignoring a script call's row at ingress: type=${S.type} uuid=${k ?? "none"}`,
        );
        return;
      }
    }
    if (k && n.has(k)) {
      t(`[bridge:repl] Ignoring re-delivered inbound: type=${S.type} uuid=${k}`);
      return;
    }
    if (
      (t(`[bridge:repl] Ingress message type=${S.type}${k ? ` uuid=${k}` : ""}`), S.type === "user")
    ) {
      if ("isReplay" in S && S.isReplay === !0) {
        t(`[bridge:repl] Ignoring replay echo: uuid=${k ?? "none"}`);
        return;
      }
      if ("parent_tool_use_id" in S && S.parent_tool_use_id != null) {
        t(
          `[bridge:repl] Ignoring parented user frame at ingress (echo/replay of a subagent frame): uuid=${k}`,
        );
        return;
      }
      if (CJs(S)) {
        t(`[bridge:repl] Ignoring fork display frame at ingress: uuid=${k ?? "none"}`);
        return;
      }
      if (k) n.add(k);
      l("tengu_bridge_message_received", { is_repl: !0 }), c("bridge_message_receive"), s?.(S);
    } else t(`[bridge:repl] Ignoring non-user inbound message: type=${S.type}`);
  } catch (S) {
    t(`[bridge:repl] Failed to parse ingress message: ${d(S)}`),
      m("bridge_message_receive", "bridge_message_receive_parse_failed");
  }
}
var Be = new Set(["effortLevel", "ultracode"]),
  je = 5,
  Ge = 40,
  We = "This session is outbound-only. Enable Remote Control locally to allow inbound control.",
  Ye = 8000,
  J = "get_workspace_diff timed out: the workspace diff is still being computed; retry shortly",
  DCa = 660000,
  $so = "side_question timed out: the host did not answer in time",
  ze = "(No answer available for this side question. Try again, or ask in the main conversation.)";
function LCa(e) {
  return e.response !== null && e.synthetic !== !1 ? { ...e, response: ze, synthetic: !0 } : e;
}
var He = f(() =>
    u({
      question: o(),
      history: I(u({ question: o(), response: o(), fallback_notice: o().optional() })).optional(),
    }),
  ),
  Qe = "This session is shutting down.",
  HCa = new Set([
    "initialize",
    "file_suggestions",
    "read_file",
    "get_workspace_diff",
    "get_context_usage",
    "get_usage",
    "mcp_status",
  ]);
function ke(e, r) {
  if (r instanceof Go) return xn(d(r));
  if ($e(r)) return xn(d(r));
  return (t(`${e} failed: ${d(r)}`, { level: "error" }), `${e} failed`);
}
function ffd(e) {
  if (e.type === "connected") return;
  if (e.type === "failed") {
    if (e.error) t(`mcp_reconnect failed: ${e.error}`, { level: "error" });
    throw new Go("Connection failed");
  }
  throw new Go(`Server status: ${e.type}`);
}
function L(e, r, n, s) {
  ee(
    e,
    r,
    n,
    s.then((i) => ({ subtype: "success", response: i ?? {} })),
  );
}
function Ee(e, r) {
  let n = e.request;
  if (n.subtype === "mcp_status" || n.subtype === "read_file" || n.subtype === "get_task_output")
    return n.liveReply === !0;
  return n.subtype === "mcp_authenticate" && n.liveReply === !0 && r?.callbackExpected === !0;
}
function ee(e, r, n, s) {
  s.catch((i) => ({
    subtype: "error",
    error: ke(e.request.subtype, i),
    ...(i instanceof XC && { error_code: i.errorCode }),
  })).then((i) => {
    let v = {
      ...(i.subtype === "error"
        ? j7(e.request_id, i.error, i.error_code)
        : Ee(e, i.response)
          ? DIn(e.request_id, i.response ?? {})
          : CZ(e.request_id, i.response ?? {})),
      session_id: n,
    };
    r(v),
      t(
        `[bridge:repl] Sent control_response for ${e.request.subtype} request_id=${e.request_id} result=${i.subtype}`,
      );
  });
}
function be(e, r) {
  if (r && r.ok === !1)
    return {
      type: "control_response",
      response: { subtype: "error", request_id: e, error: xn(r.error) },
    };
  return { type: "control_response", response: { subtype: "success", request_id: e } };
}
function O(e, r) {
  return j7(e.request_id, r, "unsupported_request");
}
function pfd(e, r) {
  let {
    transport: n,
    sessionId: s,
    outboundOnly: i,
    getInitializeState: g,
    claudeCodeVersion: v,
    getCommands: D,
    reportsInboundReadReceipts: A,
    getPendingPrompts: S,
    onInterrupt: k,
    onStopTask: P,
    onBackgroundTasks: Q,
    onCancelAsyncMessage: G,
    onDialogKindsDeclared: V,
    onClientInitialize: Z,
    onSetModel: M,
    onSetMaxThinkingTokens: K,
    onSetPermissionMode: C,
    onApplyFlagSettings: W,
    onRenameSession: Oe,
    onSetColor: xe,
    onFileSuggestions: se,
    onReadFile: ie,
    onGetWorkspaceDiff: ae,
    onGetContextUsage: de,
    onMcpAuthenticate: ue,
    onMcpOauthCallbackUrl: le,
    onMcpReconnect: qe,
    onMcpSetServers: _e,
    onForkConversation: ge,
    hasPendingPrompts: Ne,
    onSideQuestion: fe,
    cancellableRequests: X,
  } = r;
  if (!n) {
    t("[bridge:repl] Cannot respond to control_request: transport not configured");
    return;
  }
  let w =
      r.writeFrame ??
      ((p) => {
        n.write(p);
      }),
    b;
  if (jt() && !HCa.has(e.request.subtype)) {
    t(`[bridge] refusing ${e.request.subtype}: this process is exiting`),
      (b = {
        type: "control_response",
        response: { subtype: "error", request_id: e.request_id, error: Qe },
      });
    let p = { ...b, session_id: s };
    n.write(p);
    return;
  }
  if (i && e.request.subtype !== "initialize") {
    b = {
      type: "control_response",
      response: { subtype: "error", request_id: e.request_id, error: We },
    };
    let p = { ...b, session_id: s };
    n.write(p),
      t(`[bridge:repl] Rejected ${e.request.subtype} (outbound-only) request_id=${e.request_id}`);
    return;
  }
  let N = r.answerSharedControlRequest?.(e.request, e.request_id);
  if (N instanceof Promise) {
    ee(e, w, s, N);
    return;
  }
  if (N !== void 0) {
    let _ = {
      ...(N.subtype === "error"
        ? j7(e.request_id, N.error, N.error_code)
        : Ee(e, N.response)
          ? DIn(e.request_id, N.response)
          : {
              type: "control_response",
              response: {
                subtype: "success",
                request_id: e.request_id,
                ...(N.response !== void 0 && { response: N.response }),
              },
            }),
      session_id: s,
    };
    n.write(_),
      t(
        `[bridge:repl] Sent control_response for ${e.request.subtype} request_id=${e.request_id} result=${N.subtype}`,
      );
    return;
  }
  switch (e.request.subtype) {
    case "initialize": {
      try {
        let R = l2e(e.request.supportedDialogKinds);
        if (R.length > 0) V?.(R);
      } catch (R) {
        t(`[bridge:repl] dialog-kind capture failed; acking initialize anyway: ${d(R)}`);
      }
      let p = [];
      if (!i)
        try {
          p = D?.() ?? [];
        } catch (R) {
          m("bridge_initialize_commands", "get_commands_threw"),
            t(`[bridge:repl] getCommands failed; acking initialize with commands: []: ${d(R)}`);
        }
      let _ = S?.() ?? [],
        h = _.filter((R) => R.request.subtype === "can_use_tool"),
        E = _.filter((R) => R.request.subtype === "request_user_dialog");
      b = {
        type: "control_response",
        response: {
          subtype: "success",
          request_id: e.request_id,
          response: {
            commands: p,
            agents: [],
            output_style: "normal",
            available_output_styles: ["normal"],
            models: [],
            account: {},
            pid: process.pid,
            ...(v !== void 0 && { claude_code_version: v }),
            ...(!i && A?.() === !0 && { inbound_read_receipts: !0 }),
            ...g?.(),
          },
          pending_permission_requests: h,
          pending_user_dialog_requests: E,
        },
      };
      try {
        Z?.();
      } catch (R) {
        t(`[bridge:repl] onClientInitialize failed; acking initialize anyway: ${d(R)}`);
      }
      break;
    }
    case "set_model": {
      let p = e.request.model;
      if (p != null && typeof p !== "string") {
        m("model_switch", "invalid_model_type"),
          (b = {
            type: "control_response",
            response: {
              subtype: "error",
              request_id: e.request_id,
              error: "set_model: model must be a string",
            },
          });
        break;
      }
      let _ = e.request.only_if_model_is_current;
      if (_ !== void 0 && _ !== !1) {
        m("model_switch", "only_if_model_is_current_unserved"),
          (b = {
            type: "control_response",
            response: {
              subtype: "error",
              request_id: e.request_id,
              error:
                "set_model: Remote Control does not implement only_if_model_is_current. The request changed nothing.",
            },
          });
        break;
      }
      let h = M?.(e.request.model ?? void 0);
      if (h && "then" in h) {
        ye({
          verdict: h,
          respond: (E) => {
            let Me = {
              ...{ type: "control_response", response: { ...E, request_id: e.request_id } },
              session_id: s,
            };
            w(Me),
              t(
                `[bridge:repl] Sent control_response for set_model request_id=${e.request_id} result=${E.subtype}`,
              );
          },
          inform: (E) => {
            for (let R of E)
              w({
                type: "system",
                subtype: "informational",
                content: R,
                level: "notice",
                uuid: U(),
                session_id: s,
              });
          },
        });
        return;
      }
      if (h && !h.ok)
        b = {
          type: "control_response",
          response: { subtype: "error", request_id: e.request_id, error: xn(h.error) },
        };
      else
        b = {
          type: "control_response",
          response: { subtype: "success", request_id: e.request_id },
        };
      break;
    }
    case "set_max_thinking_tokens": {
      if (!Fso(e.request)) {
        b = {
          type: "control_response",
          response: { subtype: "error", request_id: e.request_id, error: AJs },
        };
        break;
      }
      let p = K?.(e.request.max_thinking_tokens, e.request.thinking_display);
      if (p && "then" in p) {
        let _ = e.request_id,
          h = e.request.subtype;
        p.then(
          (E) => be(_, E),
          (E) => ({
            type: "control_response",
            response: { subtype: "error", request_id: _, error: ke(h, E) },
          }),
        ).then((E) => {
          let R = { ...E, session_id: s };
          w(R),
            t(
              `[bridge:repl] Sent control_response for set_max_thinking_tokens request_id=${_} result=${E.response.subtype}`,
            );
        });
        return;
      }
      b = be(e.request_id, p);
      break;
    }
    case "set_permission_mode": {
      let p = wS(e.request.mode),
        _ =
          p === void 0
            ? { ok: !1, error: rJe, code: "invalid_mode" }
            : (C?.(p) ?? {
                ok: !1,
                error:
                  "set_permission_mode is not supported in this context (onSetPermissionMode callback not registered)",
                code: "unsupported_request",
              });
      if (_.ok)
        b = {
          type: "control_response",
          response: { subtype: "success", request_id: e.request_id },
        };
      else
        b = {
          type: "control_response",
          response: {
            subtype: "error",
            request_id: e.request_id,
            error: xn(_.error),
            ...(_.code !== void 0 && { error_code: _.code }),
          },
        };
      break;
    }
    case "rename_session": {
      if (typeof e.request.title !== "string") {
        b = {
          type: "control_response",
          response: {
            subtype: "error",
            request_id: e.request_id,
            error: "rename_session: title must be a string",
          },
        };
        break;
      }
      let _ = Oe?.(e.request.title);
      if (!_)
        b = O(
          e,
          "rename_session is not supported in this context (onRenameSession callback not registered)",
        );
      else if (_.ok)
        b = {
          type: "control_response",
          response: { subtype: "success", request_id: e.request_id },
        };
      else
        b = {
          type: "control_response",
          response: { subtype: "error", request_id: e.request_id, error: xn(_.error) },
        };
      break;
    }
    case "set_color": {
      let p = xe?.(e.request.color);
      if (!p)
        b = O(e, "set_color is not supported in this context (onSetColor callback not registered)");
      else if (p.ok)
        b = {
          type: "control_response",
          response: { subtype: "success", request_id: e.request_id },
        };
      else
        b = {
          type: "control_response",
          response: { subtype: "error", request_id: e.request_id, error: xn(p.error) },
        };
      break;
    }
    case "file_suggestions": {
      if (!se) {
        b = O(
          e,
          "file_suggestions is not supported in this context (onFileSuggestions callback not registered)",
        );
        break;
      }
      L(
        e,
        w,
        s,
        se(e.request.query).then((p) => ({ suggestions: p })),
      );
      return;
    }
    case "read_file": {
      if (!ie) {
        b = O(e, "read_file is not supported in this context (onReadFile callback not registered)");
        break;
      }
      L(
        e,
        w,
        s,
        ie(
          e.request.path,
          e.request.max_bytes,
          e.request.encoding,
          e.request.anchor,
          e.request.offset,
          e.request.upload_if_larger,
        ).then(((p) => (_) => ({ ..._, absPath: p }))(e.request.path)),
      );
      return;
    }
    case "get_workspace_diff": {
      if (!ae) {
        b = O(
          e,
          "get_workspace_diff is not supported in this context (onGetWorkspaceDiff callback not registered)",
        );
        break;
      }
      let p = new AbortController();
      ee(
        e,
        w,
        s,
        rn(ae(p.signal), Ye, J).then(
          (_) => ({ subtype: "success", response: _ }),
          (_) => {
            if ((p.abort(), d(_) === J))
              return { subtype: "error", error: J, error_code: "workspace_diff_pending" };
            throw _;
          },
        ),
      );
      return;
    }
    case "get_context_usage": {
      if (!de) {
        b = O(
          e,
          "get_context_usage is not supported in this context (onGetContextUsage callback not registered)",
        );
        break;
      }
      L(
        e,
        w,
        s,
        de({ detail: e.request.detail }).then((p) => ({ ...p, memoryFiles: [], ...EJs(p) })),
      );
      return;
    }
    case "get_usage":
      b = O(e, "get_usage is not supported in this context");
      break;
    case "mcp_status":
      b = {
        type: "control_response",
        response: { subtype: "success", request_id: e.request_id, response: { mcpServers: [] } },
      };
      break;
    case "mcp_authenticate":
    case "mcp_oauth_callback_url":
    case "mcp_reconnect": {
      let p = e.request,
        { subtype: _, serverName: h } = p,
        E =
          p.subtype === "mcp_authenticate"
            ? ue && ((R) => ue(R, p.redirectUri, p.redirectUriOnly))
            : p.subtype === "mcp_oauth_callback_url"
              ? le && ((R) => le(R, p.callbackUrl))
              : qe;
      if (!E) {
        b = O(e, `${_} is not supported in this context (callback not registered)`);
        break;
      }
      L(e, w, s, E(h));
      return;
    }
    case "interrupt":
      k?.({
        sparesBackgroundTasks: e.request.spare_background_tasks === !0,
        ...((pIe(e.request) || psn(e.request_id, e.request) || aHn(e.request_id)) && {
          isNoStop: !0,
        }),
      }),
        (b = {
          type: "control_response",
          response: { subtype: "success", request_id: e.request_id },
        });
      break;
    case "apply_flag_settings": {
      let p = Je(e.request.settings),
        _;
      if (!p.ok) _ = p;
      else if (!W) {
        m("bridge_flag_settings", "not_registered"),
          (b = O(
            e,
            "apply_flag_settings is not supported in this context (onApplyFlagSettings callback not registered)",
          ));
        break;
      } else _ = W(p.settings, e.request_id);
      if (_.ok)
        c("bridge_flag_settings"),
          (b = {
            type: "control_response",
            response: { subtype: "success", request_id: e.request_id },
          });
      else
        b = {
          type: "control_response",
          response: { subtype: "error", request_id: e.request_id, error: _.error },
        };
      break;
    }
    case "mcp_set_servers": {
      let p = e.request.servers,
        _ = "hint" in e.request ? e.request.hint : void 0,
        h;
      if (p === void 0 && typeof _ === "string")
        t(
          "[bridge:repl] mcp_set_servers carried an advisory hint and no servers; acknowledged, nothing to apply",
        ),
          (h = { ok: !0, added: [], removed: [], errors: {}, unknownServerCount: 0 });
      else if (!he(p)) h = { ok: !1, error: "mcp_set_servers: servers must be an object" };
      else if (!_e) {
        b = O(
          e,
          "mcp_set_servers is not supported in this context (onMcpSetServers callback not registered)",
        );
        break;
      } else
        try {
          h = _e(p);
        } catch (E) {
          t(`[bridge:repl] mcp_set_servers handler threw: ${d(E)}`, { level: "error" }),
            (h = { ok: !1, error: "mcp_set_servers failed to apply" });
        }
      b = h.ok
        ? {
            type: "control_response",
            response: {
              subtype: "success",
              request_id: e.request_id,
              response: {
                added: h.added,
                removed: h.removed,
                errors: Ze(h.errors, h.unknownServerCount),
              },
            },
          }
        : {
            type: "control_response",
            response: { subtype: "error", request_id: e.request_id, error: xn(h.error) },
          };
      break;
    }
    case "stop_task": {
      let p = e.request.task_id;
      if (typeof p !== "string") {
        m("task_stop_user", "invalid_task_id"),
          (b = {
            type: "control_response",
            response: {
              subtype: "error",
              request_id: e.request_id,
              error: "stop_task: task_id must be a string",
            },
          });
        break;
      }
      let _ = p;
      if (!P) {
        m("task_stop_user", "not_supported"),
          (b = O(e, "stop_task is not supported in this context (callback not registered)"));
        break;
      }
      L(e, w, s, P(_));
      return;
    }
    case "background_tasks": {
      let p = kJs(e.request.tool_use_id);
      if (!p.valid) {
        m("task_local_shell_background_all", "invalid_tool_use_id"),
          (b = {
            type: "control_response",
            response: { subtype: "error", request_id: e.request_id, error: vJs },
          });
        break;
      }
      let { toolUseId: _ } = p;
      if (!Q) {
        m("task_local_shell_background_all", "not_supported"),
          (b = O(e, "background_tasks is not supported in this context (callback not registered)"));
        break;
      }
      if (gg()) {
        m("task_local_shell_background_all", "disabled"),
          (b = {
            type: "control_response",
            response: { subtype: "error", request_id: e.request_id, error: LIn },
          });
        break;
      }
      L(
        e,
        w,
        s,
        Promise.resolve()
          .then(() => Q(_))
          .then((h) => (_ === void 0 ? {} : { backgrounded: h })),
      );
      return;
    }
    case "cancel_async_message": {
      let p = e.request.message_uuid;
      if (typeof p !== "string") {
        m("bridge_cancel_queued_message", "invalid_message_uuid"),
          (b = {
            type: "control_response",
            response: {
              subtype: "error",
              request_id: e.request_id,
              error: "cancel_async_message: message_uuid must be a string",
            },
          });
        break;
      }
      if (!G) {
        m("bridge_cancel_queued_message", "not_supported"),
          (b = O(
            e,
            "cancel_async_message is not supported in this context (callback not registered)",
          ));
        break;
      }
      L(
        e,
        w,
        s,
        Promise.resolve()
          .then(() => G(p))
          .then(
            (_) => {
              if (_) c("bridge_cancel_queued_message");
              else a("bridge_cancel_queued_message", "not_queued");
              return _ === !0 ? { cancelled: _, message_uuid: p } : { cancelled: _ === "read" };
            },
            (_) => {
              throw (m("bridge_cancel_queued_message", "failed"), _);
            },
          ),
      );
      return;
    }
    case "side_question": {
      let p = He().safeParse(e.request);
      if (!p.success) {
        m("bridge_side_question", "invalid_request"),
          (b = {
            type: "control_response",
            response: {
              subtype: "error",
              request_id: e.request_id,
              error:
                "side_question: question must be a string and history an array of {question, response} strings",
            },
          });
        break;
      }
      if (!fe) {
        m("bridge_side_question", "not_registered"),
          (b = O(
            e,
            "side_question is not supported in this context (onSideQuestion callback not registered)",
          ));
        break;
      }
      if (X?.has(e.request_id)) {
        t(
          `[bridge:repl] side_question request_id=${e.request_id} already in flight \u2014 ignoring duplicate delivery`,
        );
        return;
      }
      let _ = new AbortController();
      X?.set(e.request_id, _);
      let h = Promise.resolve().then(() =>
        fe(p.data, {
          signal: _.signal,
          onProgress: (E) => {
            w({
              type: "system",
              subtype: "control_request_progress",
              request_id: e.request_id,
              ...E,
              uuid: U(),
              session_id: s,
            });
          },
        }),
      );
      L(
        e,
        w,
        s,
        rn(h, r.sideQuestionDeadlineMs ?? DCa, $so)
          .then(
            (E) => {
              if (E.response === null) a("bridge_side_question", "no_response");
              else if (E.synthetic !== !1) a("bridge_side_question", "synthetic");
              else c("bridge_side_question");
              return LCa(E);
            },
            (E) => {
              if (d(E) === $so)
                throw (_.abort(), m("bridge_side_question", "deadline"), new Go($so));
              if ($e(E)) a("bridge_side_question", "cancelled");
              else m("bridge_side_question", "failed");
              throw E;
            },
          )
          .finally(() => {
            if (X?.get(e.request_id) === _) X.delete(e.request_id);
          }),
      );
      return;
    }
    case "fork_conversation": {
      if (ge) {
        L(e, w, s, ge(e.request, { promptPending: Ne?.() ?? !1, requestId: e.request_id }));
        return;
      }
      let p = { forked: !1, error: "unsupported", reason: "requires_remote_control_server" };
      b = {
        type: "control_response",
        response: { subtype: "success", request_id: e.request_id, response: p },
      };
      break;
    }
    default:
      b = O(
        e,
        `REPL bridge does not handle control_request subtype: ${xn(String(e.request.subtype))}`,
      );
  }
  let Pe = { ...b, session_id: s };
  n.write(Pe),
    t(
      `[bridge:repl] Sent control_response for ${e.request.subtype} request_id=${e.request_id} result=${b.response.subtype}`,
    );
}
function he(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
var Xe = "(servers not adopted)";
function Ze(e, r) {
  if (r <= 0) return e;
  return {
    ...e,
    [Xe]: `${r} server(s) not adopted: a Remote Control bridge only honors the injected Project servers`,
  };
}
function Je(e) {
  if (!he(e))
    return (
      m("bridge_flag_settings", "invalid_shape"),
      { ok: !1, error: "apply_flag_settings: settings must be an object" }
    );
  let r = Object.keys(e).filter((s) => !Be.has(s));
  if (r.length > 0) {
    m("bridge_flag_settings", "unsupported_key");
    let s = r.slice(0, je).map((g) => Xt(g, Ge)),
      i = r.length > s.length ? ` (+${r.length - s.length} more)` : "";
    return {
      ok: !1,
      error: `apply_flag_settings: ${s.join(", ")}${i} cannot be changed over Remote Control (only effortLevel and ultracode can)`,
    };
  }
  let n = {};
  if ("effortLevel" in e) {
    let s = e.effortLevel;
    if (s !== null && typeof s !== "string")
      return (
        m("bridge_flag_settings", "invalid_type"),
        { ok: !1, error: "apply_flag_settings: effortLevel must be a string or null" }
      );
    n.effortLevel = s;
  }
  if ("ultracode" in e) {
    let s = e.ultracode;
    if (typeof s !== "boolean")
      return (
        m("bridge_flag_settings", "invalid_type"),
        { ok: !1, error: "apply_flag_settings: ultracode must be a boolean" }
      );
    n.ultracode = s;
  }
  if (!("effortLevel" in n) && !("ultracode" in n))
    return (
      m("bridge_flag_settings", "nothing_to_apply"),
      {
        ok: !1,
        error:
          "apply_flag_settings: nothing to apply \u2014 only effortLevel and ultracode can be changed over Remote Control",
      }
    );
  return { ok: !0, settings: n };
}
function et(e) {
  return !WT(e.terminal_reason);
}
function t5o({ userMessageUuid: e, outcome: r, aborted: n, tellsDropped: s = !1 }) {
  let i = r?.terminal_reason,
    g = WT(i) ? i : n?.guess,
    v =
      g === void 0
        ? void 0
        : {
            userMessageUuid: e,
            terminalReason: g,
            ...(r?.stopped_by_permission_check && { stoppedByPermissionCheck: !0 }),
            ...(s && r?.errors?.[0] === h8o && r.resume_reason === void 0 && { droppedPrompt: !0 }),
          };
  if (n === void 0) return r === void 0 || et(r) ? { userMessageUuid: e, outcome: r } : v;
  if (n.sendRunsAgain) return;
  switch (n.by) {
    case "stop":
      return v;
    case "send-now":
      return { userMessageUuid: e, sendNowCut: !0 };
    case "other":
      return;
  }
}
function f8r(e, r, n) {
  let s = r?.outcome,
    i = {
      type: "result",
      ...(r?.userMessageUuid && { user_message_uuid: r.userMessageUuid }),
      ...(n !== void 0 && { queued_turn_count: n }),
      duration_ms: 0,
      duration_api_ms: 0,
      total_cost_usd: 0,
      usage: { ...hy },
      modelUsage: {},
      permission_denials: [],
      session_id: e,
      uuid: U(),
    };
  if (s === void 0)
    return {
      ...i,
      subtype: "success",
      is_error: !1,
      num_turns: 0,
      result: "",
      stop_reason: null,
      ...(r?.terminalReason !== void 0 && { terminal_reason: r.terminalReason }),
      ...(r?.stoppedByPermissionCheck && { stopped_by_permission_check: !0 }),
      ...(r?.droppedPrompt && { errors: [h8o] }),
    };
  let g = {
    is_error: s.is_error,
    num_turns: s.num_turns,
    stop_reason: s.stop_reason,
    ...(s.terminal_reason !== void 0 && { terminal_reason: s.terminal_reason }),
  };
  if (s.subtype === "success")
    return {
      ...i,
      ...g,
      subtype: "success",
      result: s.is_error && s.structured_output === void 0 ? (s.result ?? "") : "",
      ...(s.api_error_status != null && { api_error_status: s.api_error_status }),
      ...(s.api_error_code !== void 0 && { api_error_code: s.api_error_code }),
      ...(s.api_error_type !== void 0 && { api_error_type: s.api_error_type }),
      ...(s.api_error_origin !== void 0 && { api_error_origin: s.api_error_origin }),
      ...(s.api_error !== void 0 && { api_error: s.api_error }),
    };
  return { ...i, ...g, subtype: s.subtype, errors: [] };
}
function NCa(e, r) {
  return { type: "system", subtype: "worker_shutting_down", reason: r, session_id: e, uuid: U() };
}
var tt = "PushNotification";
function mfd(e, r) {
  return {
    type: "assistant",
    message: {
      diagnostics: null,
      id: U(),
      container: null,
      model: Ss,
      role: "assistant",
      stop_details: null,
      stop_reason: "tool_use",
      stop_sequence: null,
      type: "message",
      usage: { ...hy },
      content: [
        { type: "tool_use", id: U(), name: tt, input: { message: e, status: "proactive" } },
      ],
      context_management: null,
    },
    parent_tool_use_id: null,
    is_meta: !0,
    session_id: r,
    uuid: U(),
  };
}
function xJs(e, r) {
  return {
    type: "assistant",
    message: {
      diagnostics: null,
      id: U(),
      container: null,
      model: Ss,
      role: "assistant",
      stop_details: null,
      stop_reason: "stop_sequence",
      stop_sequence: "",
      type: "message",
      usage: { ...hy },
      content: [{ type: "text", text: e, citations: null }],
      context_management: null,
    },
    parent_tool_use_id: null,
    session_id: r,
    uuid: U(),
    timestamp: new Date().toISOString(),
  };
}
class bie {
  capacity;
  ring;
  set = new Set();
  writeIdx = 0;
  constructor(e) {
    (this.capacity = e), (this.ring = Array(e));
  }
  add(e) {
    if (this.set.has(e)) return;
    let r = this.ring[this.writeIdx];
    if (r !== void 0) this.set.delete(r);
    (this.ring[this.writeIdx] = e),
      this.set.add(e),
      (this.writeIdx = (this.writeIdx + 1) % this.capacity);
  }
  has(e) {
    return this.set.has(e);
  }
  clear() {
    this.set.clear(), this.ring.fill(void 0), (this.writeIdx = 0);
  }
}
var rt = f(() =>
  u({ notification_id: o().min(1), origin: x(Zk), content: o(), priority: ce().optional() }),
);
function FCa(e, r, n = !1) {
  let s = rt().safeParse(e);
  if (!s.success) return;
  return {
    type: "user",
    uuid: yFe(e) && typeof r === "string" ? r : s.data.notification_id,
    message: { role: "user", content: s.data.content },
    parent_tool_use_id: null,
    isSynthetic: !0,
    inbound_origin: Zk,
    ...Rfd(e),
    ...(n && s.data.priority === "later" && !yFe(e) && { priority: "later" }),
  };
}
function nt(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "queued_notification";
}
var ot = [
    "UNSPECIFIED",
    "ABSENT",
    "VERIFIED",
    "VERIFIED_BY_GATE",
    "INVALID",
    "UNCHECKED",
    "VERIFIED_KEYLESS_DEVICE",
    "SERVICE_VOUCHED",
    "SERVER_AUTHORED",
    "SERVER_REPLAYED",
    "TRANSITIVELY_VOUCHED",
    "HOST_ADMITTED_UNSIGNED",
  ],
  ve = "DEVICE_ATTESTATION_STATUS_",
  st = ["UNSPECIFIED", "ABSENT", "VERIFIED", "VERIFIED_BY_GATE", "INVALID", "UNCHECKED"];
function Vge(e) {
  if (e === void 0 || e === null) return "UNSPECIFIED";
  if (typeof e === "number") return st[e] ?? "UNSPECIFIED";
  if (typeof e !== "string") return "UNSPECIFIED";
  if (e === "server_authored") return "SERVER_AUTHORED";
  if (e === "server_replayed") return "SERVER_REPLAYED";
  if (e === "transitively_vouched") return "TRANSITIVELY_VOUCHED";
  if (e === "host_admitted_unsigned") return "HOST_ADMITTED_UNSIGNED";
  let r = e.startsWith(ve) ? e.slice(ve.length) : e;
  return ot.find((n) => n === r) ?? "UNSPECIFIED";
}
var z = ["VERIFIED", "VERIFIED_KEYLESS_DEVICE", "VERIFIED_BY_GATE"];
function hfd(e, r) {
  return z.indexOf(e) <= z.indexOf(r) ? e : r;
}
function PJs(e, r) {
  if (e === "SERVICE_VOUCHED") return !0;
  let n = z.findIndex((s) => s === e);
  return n !== -1 && n <= z.indexOf(r);
}
var OJs = { enforce: !1, acceptLevel: "VERIFIED", acceptStatuses: new Set() },
  at = ["UNSPECIFIED", "ABSENT", "INVALID", "UNCHECKED"],
  dt = f(() =>
    u({ accept_level: j(z).default("VERIFIED"), accept_statuses: I(j(at)).default([]) }),
  );
function IJs(e) {
  let r = Xr().attestation,
    n = dt().safeParse(e);
  if (!n.success && !r.malformedConfigReported) {
    r.malformedConfigReported = !0;
    try {
      t(
        `[bridge:attestation] malformed enforce config \u2014 failing closed to accept_level=VERIFIED with no accept_statuses: ${n.error.message}`,
        { level: "error" },
      ),
        a("bridge_event_attestation", "malformed_config");
    } catch (s) {
      t(`[bridge:attestation] malformed-config report threw: ${d(s)}`, { level: "error" });
    }
  }
  return {
    enforce: !0,
    acceptLevel: n.success ? n.data.accept_level : "VERIFIED",
    acceptStatuses: new Set(n.success ? n.data.accept_statuses : []),
  };
}
function gfd(e) {
  try {
    let r = Xr().attestation.reportedCloudWorkerCodes;
    if (r.has(e)) return;
    r.add(e),
      t(`${q(!0)} the attestation policy header could not be read whole (${e})`, {
        level: "error",
      }),
      a("ccr_worker_attestation_policy", e);
  } catch (r) {
    t(`${q(!0)} policy-fault report threw: ${d(r)}`, { level: "error" });
  }
}
function HIn(e) {
  Xr().attestation.filterPolicy = e;
}
function n5o(e) {
  Xr().attestation.dropNotifier = e;
}
function yfd(e) {
  let r = Xr().attestation;
  if (r.dropNotifier === e) r.dropNotifier = void 0;
}
function p8r(e) {
  Xr().attestation.senderDropWriter = e;
}
function m8r(e) {
  let r = Xr().attestation;
  if (r.senderDropWriter === e) r.senderDropWriter = void 0;
}
var uUt = "[remote-io] warning: ";
function MJs({ status: e, payloadType: r, subtype: n, isCloud: s }) {
  let i = s
    ? "The app that sent it doesn't sign its activity. Use an app that does."
    : "The app that sent it doesn't sign its activity. Use the terminal or an app that does.";
  return {
    what:
      r === "control_response"
        ? "permission response"
        : r === "control_request"
          ? `remote command (${n})`
          : "message",
    hint:
      s && e === "ABSENT"
        ? "It may be an earlier one, delivered again. If you sent it and Claude has not already acted on it, try again."
        : s && e === "VERIFIED_BY_GATE"
          ? "If you sent it, send it again from another device that is already verified. If the app asks you to sign in again to verify your device, do that and then send it again."
          : e === "ABSENT" || e === "INVALID"
            ? "Re-pair the sending device in Trusted Devices."
            : e === "VERIFIED_BY_GATE" || e === "VERIFIED_KEYLESS_DEVICE"
              ? i
              : e === "TRANSITIVELY_VOUCHED"
                ? "It came from an automated cloud session, not from a person."
                : void 0,
  };
}
function Uso(e) {
  let r = e.isCloud ? "This session" : "Remote Control";
  if (e.windowCapped)
    return `${r} is rejecting a burst of unsigned remote activity; further warnings for this burst are suppressed.`;
  let { what: n, hint: s } = MJs(e);
  return `${r} ignored a ${n} that arrived without a valid device signature (attestation: ${e.status}).${s ? ` ${s}` : ""}`;
}
function Ntn(e) {
  let { what: r, hint: n } = MJs(e);
  return `This ${r} arrived without a valid device signature (attestation: ${e.status}) and was ignored.${n ? ` ${n}` : ""}`;
}
function ut(e) {
  if (e.payloadType === "control_request") return;
  return xJs(e.windowCapped ? Uso(e) : Ntn(e), B());
}
var pt = new Set([
  "set_model",
  "set_permission_mode",
  "interrupt",
  "stop_task",
  "background_tasks",
  "cancel_async_message",
  "update_queued_message",
  "set_max_thinking_tokens",
  "rename_session",
  "set_color",
  "mcp_authenticate",
  "mcp_oauth_callback_url",
  "mcp_reconnect",
  "apply_flag_settings",
  "side_question",
  "reload_plugins",
]);
function Wkt(e) {
  let r = zCa(e);
  return typeof r === "string" ? r : void 0;
}
function Ce(e) {
  let r = oe(e);
  if (r === void 0 || !pt.has(r)) return;
  return { subtype: r, requestId: e.payload ? Wkt(e.payload) : void 0 };
}
function oe(e) {
  let r = e.payload?.request,
    n = De(r) && "subtype" in r ? r.subtype : void 0;
  return typeof n === "string" ? n : void 0;
}
var lt = new Set(["interrupt", "end_session"]),
  ct = /^b[0-9a-z]{8}$/;
function _t(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    Object.keys(e).sort().join() === "subtype,task_id" &&
    "subtype" in e &&
    e.subtype === "stop_task" &&
    "task_id" in e &&
    typeof e.task_id === "string" &&
    ct.test(e.task_id)
  );
}
var gt = 128;
function $Ca(e) {
  let r = oe(e),
    n = e.payload ? Wkt(e.payload) : void 0;
  return Vge(e.device_attestation_status) === "SERVICE_VOUCHED" &&
    e.payload?.type === "control_request" &&
    (r === "set_model" || r === "apply_flag_settings") &&
    typeof n === "string" &&
    n.length <= gt
    ? n
    : void 0;
}
function ft(e, r) {
  if (typeof e !== "object" || e === null) return !1;
  let n = "subtype" in e ? e.subtype : void 0,
    s = Object.keys(e).sort().join();
  if (n === "set_model") {
    let v = "model" in e ? e.model : void 0;
    return s === "model,subtype" && typeof v === "string" && r(v);
  }
  let i = "settings" in e ? e.settings : void 0;
  if (
    n !== "apply_flag_settings" ||
    s !== "settings,subtype" ||
    typeof i !== "object" ||
    i === null
  )
    return !1;
  let g = Object.entries(i);
  return (
    g.every(
      ([v, D]) =>
        (v === "effortLevel" && Fa.some((A) => A === D)) || (v === "ultracode" && D === !1),
    ) && g.some(([v]) => v === "effortLevel")
  );
}
var yt = 2000,
  H = 200,
  Te = 128,
  mt = 256;
function F(e, r, n) {
  if ((e.delete(n), e.add(n), e.size > r))
    for (let s of e) {
      e.delete(s);
      break;
    }
}
function Bso(e) {
  let r = Xr().attestation;
  return (
    e.length > Te ||
    r.knownInboundRequestIds.has(e) ||
    r.knownOutboundRequestIds.has(e) ||
    r.elicitationOutboundRequestIds.has(e) ||
    r.hostAskOutboundRequestIds.has(e) ||
    r.filePartOutboundRequestIds.has(e)
  );
}
function _fd(e) {
  let r = Xr().attestation;
  return r.knownOutboundRequestIds.has(e) || r.elicitationOutboundRequestIds.has(e);
}
function h8r(e, { automated: r }) {
  let n = Xr().attestation;
  if ((F(n.knownOutboundRequestIds, H, e), r)) F(n.automatedOutboundRequestIds, H, e);
}
var bt = 512;
function UCa(e) {
  F(Xr().attestation.deviceOutboundRequestIds, bt, e);
}
function g8r(e) {
  F(Xr().attestation.elicitationOutboundRequestIds, H, e);
}
function Sfd(e) {
  F(Xr().attestation.hostAskOutboundRequestIds, H, e);
}
function wfd(e) {
  F(Xr().attestation.filePartOutboundRequestIds, H, e);
}
function St(e) {
  let r = e.payload?.response;
  if (typeof r !== "object" || r === null) return !1;
  let n = Wkt(r),
    s = Xr().attestation;
  return (
    n !== void 0 &&
    (s.automatedOutboundRequestIds.has(n) ||
      s.deviceOutboundRequestIds.has(n) ||
      s.hostAskOutboundRequestIds.has(n) ||
      s.filePartOutboundRequestIds.has(n))
  );
}
function kt(e) {
  return e.payload?.inbound_origin === "tool_host_ended_reminder";
}
var Et = 200;
function y8r(e) {
  F(Xr().attestation.resolvedPromptRequestIds, Et, e);
}
function ht(e) {
  let r = e.payload?.response;
  if (typeof r !== "object" || r === null) return !1;
  let n = Wkt(r);
  return n !== void 0 && Xr().attestation.resolvedPromptRequestIds.has(n);
}
var vt = 60000,
  Re = 10;
function Ie(e, r) {
  let n = Xr().attestation;
  if (n.dropNotifier === void 0 && n.senderDropWriter === void 0) return;
  if (n.recentDropEventIds.has(r)) return;
  F(n.recentDropEventIds, mt, r);
  let s =
      e.payloadType === "control_request" ? n.commandDropNoticeWindow : n.messageDropNoticeWindow,
    i = Date.now();
  if (i - s.start >= vt) (s.start = i), (s.count = 0);
  if ((s.count++, s.count <= Re)) Ae(e);
  else if (s.count === Re + 1)
    Ae({
      status: e.status,
      payloadType: e.payloadType,
      ...(e.subtype !== void 0 && { subtype: e.subtype }),
      windowCapped: !0,
      ...(e.isCloud && { isCloud: !0 }),
    });
}
function Ae(e) {
  let r = Xr().attestation;
  if (r.dropNotifier !== void 0)
    try {
      r.dropNotifier(e);
    } catch (n) {
      t(`${q(e.isCloud === !0)} drop notifier threw: ${d(n)}`, { level: "error" });
    }
  if (r.senderDropWriter !== void 0)
    try {
      let n = ut(e);
      if (n) r.senderDropWriter(n);
    } catch (n) {
      t(`${q(e.isCloud === !0)} drop sender writer threw: ${d(n)}`, { level: "error" });
    }
}
function DJs(e) {
  let n =
    (typeof e.payload?.type === "string" ? e.payload.type : e.event_type) === "control_request" &&
    e.payload
      ? Wkt(e.payload)
      : void 0;
  if (n !== void 0 && n.length <= Te) F(Xr().attestation.knownInboundRequestIds, yt, n);
}
function ne(e, r, n) {
  if (r !== "control_request") return;
  if ((DJs(e), Ce(e) !== void 0))
    c(n ? "ccr_worker_control_request_attestation" : "bridge_control_request_attestation");
}
var Rt = new Set(["bash_command", "update_environment_variables", "assistant", "system"]);
function It(e, r, n, s) {
  try {
    let i = Xr().attestation,
      g = s ? i.reportedCloudWorkerCodes : i.reportedStrayDropCodes,
      v = n === "control_request" ? "control_request_other" : Rt.has(n) ? n : "other_payload_type",
      D = `${r.toLowerCase()}_${v}`;
    if (g.has(D)) return;
    g.add(D),
      t(
        `${q(s)} DROPPING unverified ${n} event_id=${e.event_id} status=${r} (stray payload class ${D}; counted once per process)`,
        { level: "warn" },
      ),
      m(s ? "ccr_worker_stray_event_attestation" : "bridge_stray_event_attestation", D);
  } catch (i) {
    t(`${q(s)} stray-drop report threw: ${d(i)}`, { level: "error" });
  }
}
function q(e) {
  return e ? "[ccr-worker:attestation]" : "[bridge:attestation]";
}
function Ftn(e, r, { isCloudWorker: n, vouchWithheld: s = !1 }) {
  let i = !n && (e === "SERVER_AUTHORED" || e === "SERVER_REPLAYED") ? "UNSPECIFIED" : e,
    g = i === "TRANSITIVELY_VOUCHED" && PJs("VERIFIED_KEYLESS_DEVICE", r.acceptLevel) && !s;
  return {
    status: i,
    meetsLevel: g || PJs(i, r.acceptLevel),
    configException:
      r.acceptStatuses.has(i) ||
      (i === "TRANSITIVELY_VOUCHED" && r.acceptStatuses.has("UNSPECIFIED")),
  };
}
function we(e, r, n, s, i) {
  let g = typeof e.payload?.type === "string" ? e.payload.type : e.event_type,
    v = g === "user" || g === "control_response",
    D = Vge(e.device_attestation_status),
    A =
      D === "TRANSITIVELY_VOUCHED" &&
      g === "user" &&
      !(typeof e.payload.inbound_origin === "string" && e.payload.inbound_origin !== ""),
    S =
      n &&
      D === "TRANSITIVELY_VOUCHED" &&
      ((g !== "user" && g !== "queued_notification") || e.payload?.priority === "now" || !s),
    {
      status: k,
      meetsLevel: P,
      configException: Q,
    } = Ftn(D, r, { isCloudWorker: n, vouchWithheld: A || S }),
    G = `${k.toLowerCase()}_${g}${A ? "_unstamped" : ""}`,
    V = e.payload?.request,
    Z =
      n &&
      k === "SERVICE_VOUCHED" &&
      g === "control_request" &&
      ((!lt.has(oe(e) ?? "") && !_t(V) && (i === void 0 || $Ca(e) === void 0 || !ft(V, i))) ||
        (typeof V === "object" && V !== null && pIe(V)));
  if (P && !Z) {
    if (v) c(n ? "ccr_worker_event_attestation" : "bridge_event_attestation");
    return (ne(e, g, n), !1);
  }
  if (!r.enforce) {
    if ((ne(e, g, n), k === "UNSPECIFIED")) return !1;
    if (v)
      t(`${q(n)} accepting unverified ${g} event_id=${e.event_id} status=${k}`, { level: "info" }),
        a(n ? "ccr_worker_event_attestation" : "bridge_event_attestation", G);
    return !1;
  }
  let M = Q,
    K = !1;
  if (v) {
    let C = G;
    if (
      (t(
        `${q(n)} ${M ? "accepting (config exception)" : "DROPPING"} unverified ${g} event_id=${e.event_id} status=${k}`,
        { level: M ? "info" : "warn" },
      ),
      M)
    )
      a(n ? "ccr_worker_event_attestation" : "bridge_event_attestation", C);
    else if (g === "control_response" && St(e))
      (K = !0),
        t(
          `${q(n)} dropped ${g} event_id=${e.event_id} status=${k} answers an automated outbound request; notice suppressed`,
          { level: "info" },
        ),
        m(n ? "ccr_worker_event_attestation" : "bridge_event_attestation", `${C}_automated_reply`);
    else if (g === "control_response" && ht(e))
      (K = !0),
        t(
          `${q(n)} dropped ${g} event_id=${e.event_id} status=${k} is a duplicate answer to an already-resolved prompt; notice suppressed`,
          { level: "info" },
        ),
        m(
          n ? "ccr_worker_event_attestation" : "bridge_event_attestation",
          `${C}_resolved_duplicate`,
        );
    else if (n && g === "user" && kt(e))
      (K = !0),
        t(
          `${q(n)} dropped ${g} event_id=${e.event_id} status=${k} is the service's own linked-computer line; notice suppressed`,
          { level: "info" },
        ),
        m("ccr_worker_event_attestation", `${C}_service_line`);
    else
      (K = !0),
        m(n ? "ccr_worker_event_attestation" : "bridge_event_attestation", C),
        Ie({ status: k, payloadType: g, ...(n && { isCloud: !0 }) }, e.event_id);
  } else if (g === "control_request" && !M) {
    let C = Ce(e);
    if (C) {
      K = !0;
      let W = C.requestId !== void 0 && Bso(C.requestId) ? void 0 : C.requestId;
      t(
        `${q(n)} DROPPING unverified control_request subtype=${C.subtype} event_id=${e.event_id} status=${k}${W === void 0 && C.requestId !== void 0 ? " (forged-id refusal suppressed, or the id is too long)" : ""}`,
        { level: "warn" },
      ),
        m(
          n ? "ccr_worker_control_request_attestation" : "bridge_control_request_attestation",
          `${k.toLowerCase()}_${C.subtype}`,
        ),
        Ie(
          {
            status: k,
            payloadType: g,
            subtype: C.subtype,
            requestId: W,
            ...(n && { isCloud: !0 }),
          },
          e.event_id,
        );
    }
  }
  if (!M && !K) It(e, k, g, n);
  if (M) ne(e, g, n);
  return !M;
}
function _8r(e) {
  return we(e, Xr().attestation.filterPolicy?.() ?? OJs, !1, !0);
}
function bfd(e, r, n = !1, s) {
  if (e.source !== "client") {
    try {
      let i = Xr().attestation.reportedCloudWorkerCodes;
      if (!i.has("source_not_client"))
        i.add("source_not_client"),
          t(
            `${q(!0)} ${r.enforce ? "DROPPING" : "would drop"} event_id=${e.event_id}: not marked client-written (counted once per process)`,
            { level: "warn" },
          ),
          m("ccr_worker_stray_event_attestation", "source_not_client");
    } catch (i) {
      t(`${q(!0)} source-drop report threw: ${d(i)}`, { level: "error" });
    }
    if (!r.enforce) DJs(e);
    return r.enforce;
  }
  return we(e, r, !0, n, s);
}
export {
  Z6o,
  jkt,
  DIn,
  e5o,
  afd,
  lfd,
  kJs,
  LIn,
  vJs,
  EJs,
  TJs,
  l2e,
  Fso,
  AJs,
  MCa,
  CJs,
  RJs,
  dfd,
  hFe,
  d8r,
  cfd,
  c8r,
  u8r,
  ufd,
  DCa,
  $so,
  LCa,
  HCa,
  ffd,
  pfd,
  t5o,
  f8r,
  NCa,
  mfd,
  xJs,
  bie,
  FCa,
  Vge,
  hfd,
  PJs,
  OJs,
  IJs,
  gfd,
  HIn,
  n5o,
  yfd,
  p8r,
  m8r,
  uUt,
  MJs,
  Uso,
  Ntn,
  Wkt,
  $Ca,
  Bso,
  _fd,
  h8r,
  UCa,
  g8r,
  Sfd,
  wfd,
  y8r,
  DJs,
  Ftn,
  _8r,
  bfd,
};
