// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $In } from "/$bunfs/root/chunk-jq8mffvc.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, M, ce, x, u, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { RXr, Uti } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ar, da, Ais, vln, Cis } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { BN } from "/$bunfs/root/chunk-xzkd689e.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { RUt, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { $Xt } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { uw } from "/$bunfs/root/chunk-bsm28qf6.js";
import { Yn, bo } from "/$bunfs/root/chunk-146dcaqz.js";
import { kOo, wme, $Ce, Qee, zt, il, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $i, N_, Zme, aLt } from "/$bunfs/root/chunk-nabj303b.js";
import { EJ } from "/$bunfs/root/chunk-fasvk0an.js";
import { iEs, vyl, dNi, cNi, aEs, phn, Ryl, xyl, Pyl } from "/$bunfs/root/chunk-zh1836pe.js";
import { HRt, bir, Zdn } from "/$bunfs/root/chunk-jnrftexj.js";
import { Ryi } from "/$bunfs/root/chunk-vtw1fmpx.js";
import { Ogo, Gdn, Vsr } from "/$bunfs/root/chunk-n0npqc0j.js";
import { UU } from "/$bunfs/root/chunk-y81psww5.js";
import { UAo, kwr, ret, vwr } from "/$bunfs/root/chunk-3pdb3we2.js";
import { ikn, ZF } from "/$bunfs/root/chunk-hewyrh8x.js";
import { Ies } from "/$bunfs/root/chunk-wh1zmpmx.js";
import { eA, $u } from "/$bunfs/root/chunk-ya42mwdb.js";
import { io, Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k, De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as j } from "crypto";
var H = null;
function Z8a(e) {
  return (
    e.type !== "control_request" &&
    e.type !== "control_response" &&
    e.type !== "keep_alive" &&
    e.type !== "control_cancel_request" &&
    e.type !== "transcript_mirror" &&
    !(e.type === "system" && (e.subtype === "task_summary" || e.subtype === "session_metadata"))
  );
}
function X(e) {
  let n = UAo(e),
    s = H?.cloudMemoryToolUseIds(e.tool_use_meta) ?? [];
  return {
    type: "assistant",
    message:
      e.error === "verification_required"
        ? cNi(e.message)
        : n
          ? { ...e.message, content: vwr(e.message.content) }
          : e.message,
    uuid: e.uuid,
    requestId: void 0,
    timestamp: e.timestamp ?? new Date().toISOString(),
    remoteSourced: !0,
    error: e.error,
    ...(kwr(e) && { isApiErrorMessage: !0 }),
    ...(n && { sessionFailureNotice: !0 }),
    ...(dNi(e.api_error_status) && { apiErrorStatus: e.api_error_status }),
    ...(e.api_error !== void 0 && { apiError: e.api_error }),
    ...(e.api_error_params !== void 0 && { apiErrorParams: RUt(e.api_error_params) }),
    ...(e.api_error_code !== void 0 && { apiErrorCode: e.api_error_code }),
    ...(e.api_error_type !== void 0 && { apiErrorType: e.api_error_type }),
    ...!1,
    ...(s.length > 0 && { cloudMemoryToolUseIds: s }),
  };
}
function Y(e) {
  return {
    type: "stream_event",
    event: e.event,
    ...(e.ttft_ms !== void 0 && { ttftMs: e.ttft_ms }),
  };
}
function I(e) {
  let n = e;
  if (typeof n === "string" && n !== "" && e !== void 0) return e;
  return (
    t("[sdkMessageAdapter] frame uuid missing or not a string \u2014 minting one", {
      level: "error",
    }),
    j()
  );
}
function C(e) {
  if (typeof e.content === "string") return !0;
  return (
    t(`[sdkMessageAdapter] Dropping ${e.subtype} frame whose content is not a string`, {
      level: "error",
    }),
    !1
  );
}
function Xgi(e) {
  if (!Array.isArray(e)) return [];
  return e.filter(
    (n) =>
      typeof n === "string" &&
      !n.startsWith("[ede_diagnostic]") &&
      !n.startsWith("[session_crash]"),
  );
}
function Q(e) {
  if (e.subtype === "success")
    return {
      type: "system",
      subtype: "informational",
      content: "Session completed successfully",
      level: "info",
      uuid: I(e.uuid),
      timestamp: new Date().toISOString(),
    };
  let n = e.errors;
  if (!Array.isArray(n))
    return (
      t(`[sdkMessageAdapter] ${e.subtype} result without an errors[] array \u2014 nothing to show`),
      null
    );
  let s = Xgi(n);
  if (s.length === 0) return null;
  return {
    type: "system",
    subtype: "informational",
    content: ret(s.join(", ")),
    level: "warning",
    fromRemoteErrorResult: !0,
    uuid: I(e.uuid),
    timestamp: new Date().toISOString(),
  };
}
function J(e) {
  let n = e.status;
  if (typeof n !== "string" || n === "") return null;
  return {
    type: "system",
    subtype: "informational",
    content: n === "compacting" ? "Compacting conversation\u2026" : `Status: ${ar(n)}`,
    level: "info",
    uuid: I(e.uuid),
    timestamp: new Date().toISOString(),
  };
}
function Z(e) {
  let n = e.compact_metadata;
  if (typeof n !== "object" || n === null)
    return (
      t("[sdkMessageAdapter] Dropping compact_boundary frame without compact_metadata", {
        level: "error",
      }),
      null
    );
  return {
    type: "system",
    subtype: "compact_boundary",
    content: "Conversation compacted",
    level: "info",
    uuid: I(e.uuid),
    timestamp: new Date().toISOString(),
    compactMetadata: aEs(e.compact_metadata),
    ...(typeof e.logical_parent_uuid === "string" && { logicalParentUuid: e.logical_parent_uuid }),
    remoteSourced: !0,
  };
}
function rgo(e) {
  let n = typeof e.model === "string" ? e.model : void 0;
  if (e.model !== void 0 && n === void 0)
    t(
      `[sdkMessageAdapter] init frame model is ${e.model === null ? "null" : typeof e.model}, not a string \u2014 keeping the current model`,
      { level: "error" },
    );
  let s = typeof e.cwd === "string" ? e.cwd : void 0;
  if (e.cwd !== void 0 && s === void 0)
    t("[sdkMessageAdapter] init frame cwd is not a string \u2014 not adopting", { level: "error" });
  let r;
  if (Array.isArray(e.slash_commands)) r = e.slash_commands.filter((_) => typeof _ === "string");
  else if (e.slash_commands !== void 0)
    t(
      "[sdkMessageAdapter] init frame slash_commands is not an array \u2014 keeping the local command list",
      { level: "error" },
    );
  let c;
  if (Array.isArray(e.mcp_servers))
    c = e.mcp_servers.flatMap((_) =>
      typeof _ === "object" &&
      _ !== null &&
      typeof _.name === "string" &&
      (_.status === void 0 || typeof _.status === "string")
        ? [_.status === void 0 ? { name: _.name } : { name: _.name, status: _.status }]
        : [],
    );
  else if (e.mcp_servers !== void 0)
    t("[sdkMessageAdapter] init frame mcp_servers is not an array \u2014 ignoring", {
      level: "error",
    });
  let y;
  if (Array.isArray(e.skills)) y = e.skills.filter((_) => typeof _ === "string");
  else if (e.skills !== void 0)
    t("[sdkMessageAdapter] init frame skills is not an array \u2014 ignoring", { level: "error" });
  let g;
  if (Array.isArray(e.plugins))
    g = e.plugins.flatMap((_) =>
      typeof _ === "object" && _ !== null && typeof _.name === "string" ? [_.name] : [],
    );
  else if (e.plugins !== void 0)
    t("[sdkMessageAdapter] init frame plugins is not an array \u2014 ignoring", { level: "error" });
  let m;
  if (Array.isArray(e.tools)) m = e.tools.filter((_) => typeof _ === "string");
  else if (e.tools !== void 0)
    t("[sdkMessageAdapter] init frame tools is not an array \u2014 ignoring", { level: "error" });
  let A = Ies(e.claude_code_version);
  if (e.claude_code_version !== void 0 && A === void 0)
    t(
      "[sdkMessageAdapter] init frame claude_code_version is not a version \u2014 leaving it out of /status",
      { level: "error" },
    );
  return {
    model: n,
    cwd: s,
    slashCommands: r,
    skills: y,
    plugins: g,
    mcpServers: c,
    tools: m,
    workerEpoch: bir(e),
    claudeCodeVersion: A,
  };
}
function FUn(e) {
  if (!e) return;
  if (
    typeof e.condition !== "string" ||
    !Number.isSafeInteger(e.iterations) ||
    e.iterations < 0 ||
    !Number.isSafeInteger(e.set_at) ||
    e.set_at < 0 ||
    !Number.isSafeInteger(e.tokens_at_start) ||
    e.tokens_at_start < 0 ||
    (e.last_reason !== void 0 && typeof e.last_reason !== "string")
  )
    return;
  return {
    condition: da(e.condition, { maxCodeUnits: 4000 }),
    iterations: e.iterations,
    setAt: e.set_at,
    tokensAtStart: e.tokens_at_start,
    ...(e.last_reason !== void 0 && { lastReason: da(e.last_reason, { maxCodeUnits: 512 }) }),
  };
}
var ee = {
    env: !0,
    settings: !0,
    clientdata: !0,
    experiment: !0,
    "model-default": !0,
    "unknown-model": !0,
    auto: !0,
  },
  te = new Set(Object.keys(ee));
function Jgi(e) {
  if (
    typeof e !== "object" ||
    e === null ||
    typeof e.enabled !== "boolean" ||
    typeof e.enforced !== "boolean" ||
    !Number.isSafeInteger(e.effective_window) ||
    e.effective_window <= 0 ||
    !Number.isSafeInteger(e.threshold) ||
    e.threshold <= 0 ||
    !te.has(e.source)
  ) {
    if (ll().claim("remote_autocompact_frame_drop"))
      t("[sdkMessageAdapter] Dropping malformed autocompact_state frame"),
        a("remote_autocompact_sync", "invalid_frame");
    return;
  }
  return {
    enabled: e.enabled,
    effectiveWindow: e.effective_window,
    threshold: e.threshold,
    enforced: e.enforced,
    source: e.source,
  };
}
function Grr(e, n, s) {
  let r = Jgi(n);
  if (r === void 0) {
    e((y) => (y.remoteAutocompactState === void 0 ? y : { ...y, remoteAutocompactState: void 0 }));
    return;
  }
  let c = !1;
  if (
    (e((y) => {
      if (y.remoteAutocompactState !== void 0 && Ryi(y.remoteAutocompactState, r)) return y;
      return ((c = !0), { ...y, remoteAutocompactState: r });
    }),
    !c)
  )
    return;
  l("tengu_remote_autocompact_state_adopted", {
    via: s,
    enabled: r.enabled,
    enforced: r.enforced,
    source: p(r.source),
  });
}
var re = (e, n) =>
  Lt(
    Hs(e, (s) => s === void 0),
    Hs(n, (s) => s === void 0),
  );
function Mds(e, n) {
  let s = [],
    r = N_(),
    c = !1,
    y = !1,
    g = (h) => {
      if (!e()) return;
      l("tengu_remote_rate_limits_dropped", {
        via: p(n),
        reason: w("account_switched"),
        frames: h,
      });
    },
    m = (h, v) => {
      if (!e()) return;
      let R = Pyl(h);
      if (R === void 0) return;
      if (
        (v === "seed" || v === "history") &&
        (xyl(R.info) || (R.info.resetsAt === void 0 && R.info.overageResetsAt === void 0))
      )
        return;
      let b = $i(),
        D = {
          ...Ryl(R.info, {
            unifiedRateLimitFallbackAvailable: b.unifiedRateLimitFallbackAvailable,
            upgradePaths: b.upgradePaths,
          }),
          ...(b.lowPriorityOffer !== void 0 && { lowPriorityOffer: b.lowPriorityOffer }),
          ...(b.lowPriorityRetryAfterSeconds !== void 0 && {
            lowPriorityRetryAfterSeconds: b.lowPriorityRetryAfterSeconds,
          }),
          ...(b.lowPriorityMaxWaitSeconds !== void 0 && {
            lowPriorityMaxWaitSeconds: b.lowPriorityMaxWaitSeconds,
          }),
        };
      if (Zme() && re(D, b)) return;
      aLt(D),
        l("tengu_remote_rate_limits_adopted", {
          via: p(v),
          status: p(R.info.status),
          degradation: p(R.degradation),
          frames: h.length,
        });
    },
    A = (h, v) => {
      if (y) return;
      try {
        m(h, v);
      } catch (R) {
        i(R);
      }
    },
    _ = (h = n) => {
      c = !1;
      let v = s;
      if (((s = []), v.length === 0)) return;
      if (r !== N_()) {
        g(v.length);
        return;
      }
      A(v, h);
    },
    E = (h) => {
      let v = N_();
      if (s.length > 0 && v !== r) g(s.length), (s = []);
      (r = v), s.push(h);
    };
  return {
    adopt(h, v) {
      _(), A(h, v);
    },
    push(h) {
      if (y) return;
      if ((E(h), !c))
        (c = !0),
          queueMicrotask(() => {
            if (c) _();
          });
    },
    hold(h) {
      if (y) return;
      E(h);
    },
    settle(h) {
      if (!c) _(h);
    },
    hasHeld: () => s.length > 0 && !c,
    flush: () => _(),
    dispose() {
      (y = !0), (s = []);
    },
  };
}
function ARt(e, n) {
  if (!HRt(e)) return { type: "ignored" };
  let s = Gdn(e);
  if (s === null && it(e, "type") === Ogo) return { type: "ignored" };
  if (s !== null)
    return {
      type: "message",
      message: {
        type: "system",
        subtype: "informational",
        content: Vsr(s, n?.sessionUrl, n?.orgUuid),
        level: "warning",
        uuid: ct(it(e, "uuid")) ?? j(),
        timestamp: new Date().toISOString(),
      },
    };
  switch (e.type) {
    case "control_request":
    case "control_response":
    case "control_cancel_request":
      return { type: "ignored" };
    case "assistant":
      return { type: "message", message: X(e) };
    case "user": {
      let r = e.message?.content;
      if (Array.isArray(r) && r.some((m) => m.type === "tool_result")) {
        let m = iEs(e.tool_result_meta, r);
        return {
          type: "message",
          message: {
            ...Be({
              content: r,
              toolUseResult: kOo(e.tool_use_result, e.message),
              uuid: e.uuid,
              timestamp: e.timestamp,
            }),
            remoteSourced: !0,
            ...!1,
            ...void 0,
            ...(m !== void 0 && { remoteToolDenialKind: m }),
            ...vyl(e.tool_result_meta),
          },
        };
      }
      if (e.parent_tool_use_id) return { type: "ignored" };
      let y = e.inbound_origin === $In && RXr(e, r);
      if (e.isSynthetic && !y && (e.origin?.kind === "voice-call" || !EJ(e.origin)))
        return { type: "ignored" };
      if (y)
        return n?.convertUserTextMessages && (typeof r === "string" || Array.isArray(r))
          ? {
              type: "message",
              message: Be({
                content: r,
                uuid: e.uuid,
                timestamp: e.timestamp,
                origin: { kind: "voice-call" },
                isMeta: !0,
              }),
            }
          : { type: "ignored" };
      let g =
        r === eA ||
        (Array.isArray(r) &&
          r.length > 0 &&
          r.every((m) => m.type === "text" && (m.text === eA || m.text === $u)));
      if (n?.convertUserTextMessages || g) {
        if (typeof r === "string" || Array.isArray(r)) {
          let m = typeof r === "string" && "isReplay" in e && e.isReplay === !0 && Qee(r) !== null;
          return {
            type: "message",
            message: {
              ...Be({
                content: m ? uw(r) : r,
                toolUseResult: e.tool_use_result,
                uuid: e.uuid,
                timestamp: e.timestamp,
              }),
              ...(g && { remoteSourced: !0 }),
            },
          };
        }
      }
      return { type: "ignored" };
    }
    case "stream_event":
      return { type: "stream_event", event: Y(e) };
    case "result": {
      if (e.subtype === "success") return { type: "ignored" };
      let r = Q(e);
      return r ? { type: "message", message: r } : { type: "ignored" };
    }
    case "system":
      if (Zdn(e)) return { type: "stream_event", event: { type: "stream_request_start" } };
      if (e.subtype === "init") return { type: "ignored" };
      if (e.subtype === "status") {
        let r = J(e);
        return r ? { type: "message", message: r } : { type: "ignored" };
      }
      if (e.subtype === "compact_boundary") {
        let r = Z(e);
        return r ? { type: "message", message: r } : { type: "ignored" };
      }
      if (e.subtype === "model_refusal_fallback")
        return {
          type: "message",
          message: {
            type: "system",
            subtype: "model_refusal_fallback",
            content:
              e.direction === "retry" &&
              e.scope !== "local" &&
              typeof e.original_model === "string" &&
              typeof e.fallback_model === "string"
                ? $Xt(e.original_model, e.fallback_model, e.api_refusal_category ?? null)
                : da(typeof e.content === "string" ? e.content : "", {
                    drop: Cis,
                    maxCodeUnits: vln,
                  }),
            level: "warning",
            trigger: e.trigger,
            direction: e.direction,
            ...(e.scope !== void 0 && { scope: e.scope }),
            originalModel: e.original_model,
            fallbackModel: e.fallback_model,
            requestId: e.request_id,
            apiRefusalCategory: e.api_refusal_category ?? null,
            apiRefusalExplanation: e.api_refusal_explanation ?? null,
            ...(e.retracted_message_uuids !== void 0 && {
              retractedMessageUuids: e.retracted_message_uuids,
            }),
            ...(e.refused_user_message_uuid !== void 0 && {
              refusedUserMessageUuid: e.refused_user_message_uuid,
            }),
            isMeta: !1,
            uuid: I(e.uuid),
            timestamp: new Date().toISOString(),
          },
        };
      if (e.subtype === "model_fallback") {
        if (!C(e)) return { type: "ignored" };
        return {
          type: "message",
          message: {
            type: "system",
            subtype: "model_fallback",
            content: ar(e.content),
            level: "warning",
            trigger: e.trigger,
            originalModel: e.original_model,
            fallbackModel: e.fallback_model,
            isMeta: !1,
            uuid: I(e.uuid),
            timestamp: new Date().toISOString(),
          },
        };
      }
      if (e.subtype === "model_consent_fallback") {
        if (!C(e)) return { type: "ignored" };
        return { type: "message", message: phn({ ...e, content: ar(e.content), uuid: I(e.uuid) }) };
      }
      if (e.subtype === "informational") {
        if (!C(e)) return { type: "ignored" };
        return {
          type: "message",
          message: {
            type: "system",
            subtype: "informational",
            content: ar(e.content),
            level: e.level,
            isMeta: !1,
            uuid: I(e.uuid),
            timestamp: new Date().toISOString(),
            ...{},
            ...(e.tool_use_id && { toolUseID: e.tool_use_id }),
            ...(e.prevent_continuation && { preventContinuation: e.prevent_continuation }),
          },
        };
      }
      if (e.subtype === "tool_host_result") {
        let r = Array.isArray(e.lines)
            ? e.lines
                .filter((m) => typeof m === "string")
                .slice(0, 32)
                .map((m) => da(m, { maxCodeUnits: 2100 }))
                .filter((m) => m.trim() !== "")
            : [],
          c = typeof e.label === "string" ? da(e.label, { maxCodeUnits: 320 }) : void 0,
          y = e.unverified === !0 && c !== void 0 && c.trim() !== "";
        if (typeof e.tool_use_id !== "string" || (r.length === 0 && !y)) return { type: "ignored" };
        let g = I(e.uuid);
        return {
          type: "message",
          message: zt(
            {
              type: "tool_host_result_lines",
              toolUseID: e.tool_use_id,
              host: BN(typeof e.host?.name === "string" ? e.host.name : ""),
              lines: r,
              ...(c !== void 0 && { label: c }),
              ...(y && { unverified: !0 }),
            },
            { now: () => new Date().toISOString(), uuid: () => g },
          ),
        };
      }
      if (e.subtype === "permission_denied") return { type: "ignored" };
      if (e.subtype === "local_command_output") {
        if (!C(e)) return { type: "ignored" };
        let r = I(e.uuid);
        return { type: "message", message: il({ content: ar(e.content), uuid: () => r }) };
      }
      return (
        t(`[sdkMessageAdapter] Ignoring system message subtype: ${e.subtype}`), { type: "ignored" }
      );
    case "tool_progress":
      return (t("[sdkMessageAdapter] Ignoring tool_progress frame"), { type: "ignored" });
    case "auth_status":
      return (t("[sdkMessageAdapter] Ignoring auth_status message"), { type: "ignored" });
    case "tool_use_summary":
      return (t("[sdkMessageAdapter] Ignoring tool_use_summary message"), { type: "ignored" });
    case "rate_limit_event":
      return (t("[sdkMessageAdapter] Ignoring rate_limit_event message"), { type: "ignored" });
    case "active_goal":
      return { type: "ignored" };
    case "autocompact_state":
      return { type: "ignored" };
    case "env_manager_log": {
      let r = typeof e.data?.content === "string" ? e.data.content : null;
      if (r === null)
        return (
          t(
            "[sdkMessageAdapter] env_manager_log without data.content \u2014 orchestrator wire change?",
            { level: "warn" },
          ),
          { type: "env_log", message: "" }
        );
      return { type: "env_log", message: Ais(r, 1)[0] ?? "" };
    }
    case "conversation_reset": {
      let r = e.new_conversation_id;
      if (typeof r !== "string" || r === "")
        return (
          t(
            "[sdkMessageAdapter] Dropping conversation_reset frame without a string new_conversation_id",
            { level: "error" },
          ),
          { type: "ignored" }
        );
      return { type: "conversation_reset", newConversationId: r };
    }
    default:
      return (t(`[sdkMessageAdapter] Unknown message type: ${e.type}`), { type: "ignored" });
  }
}
function Dds(e) {
  return e.type === "result";
}
function zrr(e) {
  let n = e.total_cost_usd;
  if (
    e.type !== "result" ||
    typeof n !== "number" ||
    !Number.isFinite(n) ||
    n < 0 ||
    (n === 0 && e.is_error === !0)
  )
    return;
  return n;
}
function Qgi(e, n) {
  e((s) => (s.remoteSessionCostUsd === n ? s : { ...s, remoteSessionCostUsd: n }));
}
var oe = 64,
  se = 128;
function P(e) {
  return typeof e === "string" && e.length > 0 && e.length <= se;
}
function CRt(e) {
  let n = "user_message_uuids" in e ? e.user_message_uuids : null,
    s = Array.isArray(n) ? n.filter(P).slice(0, oe) : [];
  if (s.length > 0) return s;
  let r = "user_message_uuid" in e ? e.user_message_uuid : void 0;
  return P(r) ? [r] : void 0;
}
function e9a(e, n, s) {
  let r = CRt(e);
  return s.taskWake || (r === void 0 ? s.sent : r.some((c) => n.has(c)));
}
function $Un(e) {
  let n = Uti(),
    s = new Map(Object.entries(n.shape)),
    r =
      typeof e === "object" && e !== null && !Array.isArray(e)
        ? io(e, (y, g) => g === "status" || (s.get(g)?.safeParse(y).success ?? !1))
        : e,
    c = n.safeParse(r);
  if (c.success) return c.data;
  if (ll().claim("remote_rate_limit_frame_drop"))
    l("tengu_remote_rate_limits_dropped", { reason: w("invalid_frame"), frames: 1 });
  return;
}
function Lds() {
  return {
    retracted: new Set(),
    inProgressToolUses: new Map(),
    evictedToolUses: new Set(),
    nestedUuidAliases: new Map(),
  };
}
function Hds(e, n, s) {
  let r = s.filter((c) => c !== n);
  if (r.length > 0) e.nestedUuidAliases.set(n, r);
}
function Tzt(e) {
  if (!De(e)) return null;
  let n = typeof e.uuid === "string" ? e.uuid : null;
  if (e.type === "system" && e.subtype === "model_refusal_fallback") {
    let s = F(e.retracted_message_uuids, n);
    return s ? { uuids: s, source: "retraction_banner" } : null;
  }
  if (e.type === "assistant") {
    let s = F(e.supersedes, n);
    return s ? { uuids: s, source: "supersedes" } : null;
  }
  return null;
}
function F(e, n) {
  if (!Array.isArray(e)) return null;
  let s = e.filter((r) => typeof r === "string" && r !== n);
  return s.length > 0 ? s : null;
}
function ie(e, n) {
  if (n.size === 0) return e;
  let s = e.filter((r) => !n.has(r.uuid));
  return s.length === e.length ? e : s;
}
function Nds(e, n, s) {
  for (let r of s) e.inProgressToolUses.set(r, n);
}
function Krr(e, n) {
  for (let s of n) e.inProgressToolUses.delete(s);
}
function Vrr(e) {
  let { index: n, signal: s, surface: r, setMessages: c, setInProgressToolUseIDs: y } = e,
    g = U(s.uuids, (A) => !n.retracted.has(A));
  for (let A of s.uuids) {
    n.retracted.add(A);
    for (let _ of n.nestedUuidAliases.get(A) ?? []) n.retracted.add(_);
  }
  let m = [...n.inProgressToolUses].filter(([, A]) => n.retracted.has(A)).map(([A]) => A);
  Krr(n, m);
  for (let A of m) n.evictedToolUses.add(A);
  if (m.length > 0 && y) y({ action: "remove", ids: m });
  c((A) => ie(A, n.retracted)),
    l("tengu_refusal_retraction_evicted", {
      surface: p(r),
      source: p(s.source),
      uuid_count: s.uuids.length,
      newly_retracted_count: g,
      tool_use_cleared_count: m.length,
    });
}
function Fds(e, n, s, r) {
  if (r !== null && e.retracted.has(r)) return 0;
  let c = U(n, (y) => e.evictedToolUses.has(y));
  if (c > 0) l("tengu_refusal_retraction_orphan_tool_result", { surface: p(s), count: c });
  return c;
}
function t9a(e) {
  let { index: n, events: s, surface: r, setMessages: c, setInProgressToolUseIDs: y } = e,
    g = 0,
    m = 0,
    A = 0;
  for (let _ of s) {
    if (_.source !== "worker") {
      if (Tzt(_.payload))
        if (_.source === void 0) A++;
        else m++;
      continue;
    }
    let E = Tzt(_.payload);
    if (E)
      g++, Vrr({ index: n, signal: E, surface: r, setMessages: c, setInProgressToolUseIDs: y });
  }
  if (m > 0)
    l("tengu_refusal_retraction_unauthenticated_signal", {
      surface: p(r),
      reason: w("source_mismatch"),
      count: m,
    });
  if (A > 0)
    l("tengu_refusal_retraction_unauthenticated_signal", {
      surface: p(r),
      reason: w("source_missing"),
      count: A,
    });
  return g;
}
function sgo(e, n, s) {
  if (!e.retracted.has(n)) return !1;
  return (l("tengu_refusal_retraction_late_drop", { surface: p(s) }), !0);
}
function UUn(e, n) {
  if (n.subtype !== "success" || n.stop_reason !== "end_turn") return e;
  for (let s = e.length - 1; s >= 0; s--) {
    let r = e[s];
    if (r.type === "user") return e;
    if (r.type !== "assistant") continue;
    if (r.endedRemoteTurn === !0 || r.message.content.some((c) => c.type === "tool_use")) return e;
    return e.with(s, {
      ...r,
      endedRemoteTurn: !0,
      message: { ...r.message, stop_reason: "end_turn" },
    });
  }
  return e;
}
var ae = 100,
  ue = 256;
function qrr(e) {
  if (e.type !== "system" || e.subtype !== "session_metadata") return;
  let { metadata: n } = e;
  if (typeof n !== "object" || n === null) return;
  let s = "artifacts" in n ? n.artifacts : void 0;
  return s === null || Array.isArray(s) ? s : void 0;
}
function Zgi(e, n) {
  let s = le(n ?? []),
    r = Object.entries(e.frameUrls).filter(([, _]) => _.fromCloudSession !== !0);
  if (s.length === 0 && r.length === Object.keys(e.frameUrls).length) return e;
  let c = new Set(r.map(([_]) => _)),
    y = Object.fromEntries([...r, ...s.filter(([_]) => !c.has(_))]),
    g = Object.entries(e.frameUrls),
    m = Object.entries(y);
  return g.length === m.length &&
    g.every(([_, E], h) => {
      let [v, R] = L(m, h),
        b = Object.entries(E),
        D = Object.entries(R);
      return (
        _ === v &&
        b.length === D.length &&
        b.every(([B, W]) => D.some(([z, G]) => z === B && G === W))
      );
    })
    ? e
    : { ...e, frameUrls: y };
}
var de = f(() =>
  u({
    url: o(),
    title: o()
      .optional()
      .catch(void 0),
    updated_at: o()
      .optional()
      .catch(void 0),
  }),
);
function le(e) {
  let n = new Map();
  for (let s of e) {
    let r = de().safeParse(s);
    if (!r.success) continue;
    let { url: c, title: y, updated_at: g } = r.data,
      m = Yn(c);
    if (m === null) continue;
    let A = g !== void 0 ? Date.parse(g) : NaN,
      _ = {
        url: bo(m),
        updatedAt: Number.isFinite(A) ? A : 0,
        ...(y !== void 0 && y !== "" && { title: ne(y, ue) }),
        fromCloudSession: !0,
      },
      E = n.get(m.slug);
    if (E === void 0 || _.updatedAt >= E.updatedAt) n.set(m.slug, _);
  }
  return [...n]
    .sort(([, s], [, r]) => s.updatedAt - r.updatedAt)
    .slice(-ae)
    .map(([s, r]) => [`${wme}${s}`, r]);
}
function Azt() {
  return S("tengu_stateless_treasure", !1);
}
var pe = f(() =>
  u({
    cancelled: M(),
    message_uuid: o()
      .optional()
      .catch(void 0),
  }),
);
async function n9a(e, n) {
  let { posted: s, response: r } = e({ subtype: "cancel_async_message", message_uuid: n });
  try {
    let c = UU("cancel_async_message", pe(), await r);
    if (c === null) return "no_answer";
    return c.cancelled && (c.message_uuid ?? n) === n ? "taken_back" : "kept";
  } catch (c) {
    if (
      (t(`[thin-client] take-back request failed: ${d(c)}`, { level: "error" }), c instanceof ikn)
    )
      return "refused";
    let y = ZF(c);
    if (y !== "not_delivered") return y === "not_connected" ? "not_delivered" : "no_answer";
    let g = await s;
    return "status" in g && (g.status === 400 || g.status === 403) ? "refused" : "not_delivered";
  }
}
var T = 1024,
  q = 16384,
  V = 128,
  O = f(() => o().max(V)),
  fe = f(() =>
    jo("type", [
      u({
        type: x("control_request"),
        request_id: O(),
        request: u({ subtype: x("cancel_async_message"), message_uuid: O() }),
      }),
      u({
        type: x("control_response"),
        response: u({
          subtype: ce().optional(),
          request_id: O(),
          response: u({
            cancelled: ce().optional(),
            message_uuid: O()
              .optional()
              .catch(void 0),
          })
            .optional()
            .catch(void 0),
        }),
      }),
    ]),
  );
function Yrr(e) {
  return {
    onAskEnded: e,
    withdrawn: new Map(),
    rows: new Map(),
    read: new Map(),
    asked: new Map(),
    ownAsks: new Map(),
    workerAsks: new Map(),
  };
}
function igo(e, { payload: n, source: s, sequenceNum: r }) {
  if (!k(n)) return;
  if (s === "worker") {
    let c = CRt(n);
    if (c !== void 0 && Azt()) c.forEach((y) => $Ce(e.read, y, !0, T));
  } else if (n.type === "user" && typeof n.uuid === "string" && r !== void 0 && Azt())
    $Ce(e.rows, n.uuid, Math.max(e.rows.get(n.uuid) ?? r, r), T);
}
function o9a(e, n) {
  $Ce(e.ownAsks, n, !0, T);
}
function Xrr(e, { payload: n, source: s, sequenceNum: r }) {
  if (
    k(n) &&
    n.type === "control_request" &&
    s === "worker" &&
    typeof n.request_id === "string" &&
    n.request_id.length <= V
  )
    $Ce(e.workerAsks, n.request_id, !0, q);
  let c =
    k(n) && (n.type === "control_request" || n.type === "control_response")
      ? fe().safeParse(n).data
      : void 0;
  if (c?.type === "control_request") {
    if (typeof s === "string" && s.startsWith("client") && Azt())
      $Ce(e.asked, c.request_id, c.request.message_uuid, T);
    return;
  }
  if (c === void 0 || s !== "worker") return;
  let y = e.asked.get(c.response.request_id);
  e.asked.delete(c.response.request_id);
  let g = c.response.response,
    m = g?.message_uuid;
  if (y !== void 0 && y !== m) e.onAskEnded?.(y);
  if (
    m === void 0 ||
    (y !== m && !e.ownAsks.has(m)) ||
    g?.cancelled !== !0 ||
    c.response.subtype !== "success" ||
    r === void 0 ||
    e.workerAsks.has(c.response.request_id) ||
    e.read.has(m) ||
    (e.rows.get(m) ?? r) > r ||
    r <= (e.withdrawn.get(m) ?? -1) ||
    !Azt()
  )
    return;
  return ($Ce(e.withdrawn, m, r, T), m);
}
function r9a(e, n) {
  n.rows.forEach((s, r) => $Ce(e.rows, r, Math.max(e.rows.get(r) ?? s, s), T)),
    n.read.forEach((s, r) => $Ce(e.read, r, !0, T)),
    n.workerAsks.forEach((s, r) => $Ce(e.workerAsks, r, !0, q)),
    n.asked.forEach((s, r) => $Ce(e.asked, r, s, T));
}
function s9a(e, n) {
  return [...e.asked.values()].includes(n);
}
function Jrr(e, n, { source: s, sequenceNum: r }) {
  let c = e.withdrawn.get(n);
  return c !== void 0 && !e.read.has(n) && s?.startsWith("client") === !0 && r !== void 0 && r <= c;
}
function Qrr(e, n) {
  if (n.skills === void 0 && n.plugins === void 0)
    return e === void 0 || e.claudeCodeVersion === n.claudeCodeVersion
      ? e
      : { ...e, claudeCodeVersion: n.claudeCodeVersion };
  let s = n.tools ?? e?.tools,
    r = n.slashCommands ?? e?.commands;
  return {
    skills: n.skills ?? [],
    plugins: n.plugins ?? [],
    ...(s !== void 0 && { tools: s }),
    ...(r !== void 0 && { commands: r }),
    ...(n.claudeCodeVersion !== void 0 && { claudeCodeVersion: n.claudeCodeVersion }),
  };
}
export {
  Z8a,
  Xgi,
  rgo,
  FUn,
  Jgi,
  Grr,
  Mds,
  ARt,
  Dds,
  zrr,
  Qgi,
  CRt,
  e9a,
  $Un,
  Lds,
  Hds,
  Tzt,
  Nds,
  Krr,
  Vrr,
  Fds,
  t9a,
  sgo,
  UUn,
  qrr,
  Zgi,
  Azt,
  n9a,
  Yrr,
  igo,
  o9a,
  Xrr,
  r9a,
  s9a,
  Jrr,
  Qrr,
};
