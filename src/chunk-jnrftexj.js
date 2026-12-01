// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, x, I, Te, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xDr, PYn, yNl } from "/$bunfs/root/chunk-80fdvzwc.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ate } from "/$bunfs/root/chunk-hsn2pzgc.js";
import { vSt, use } from "/$bunfs/root/chunk-jgkena3t.js";
import { H6 } from "/$bunfs/root/chunk-x83fnzv5.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { randomUUID as h } from "crypto";
var _ = f(() => {
  let e = Te(o(), ce()),
    s = Fn({ type: x("text"), text: o() }),
    n = new Map(),
    r = {
      text: s,
      tool_use: Fn({ type: x("tool_use"), id: o(), name: o(), input: e }),
      thinking: Fn({ type: x("thinking"), thinking: o(), signature: o().optional() }),
      redacted_thinking: Fn({ type: x("redacted_thinking"), data: o() }),
      server_tool_use: Fn({ type: x("server_tool_use"), id: o(), name: o(), input: e }),
      mcp_tool_use: Fn({ type: x("mcp_tool_use"), id: o(), name: o(), server_name: o(), input: e }),
    };
  for (let [l, c] of Object.entries(r)) n.set(l, c);
  let i = T().finite();
  return {
    text: s,
    assistantByType: n,
    usage: Fn({
      input_tokens: i,
      output_tokens: i,
      cache_creation_input_tokens: i.nullish(),
      cache_read_input_tokens: i.nullish(),
      iterations: I(Fn({})).nullish(),
    }),
    generic: Fn({ type: o() }),
    toolResultLike: Fn({ type: o(), tool_use_id: o() }),
    toolResult: Fn({ type: x("tool_result"), tool_use_id: o(), is_error: M().optional() }),
  };
});
function u(e) {
  return typeof e === "object" && e !== null && !Array.isArray(e);
}
var g = 256,
  w = "[truncated: too deep]";
function k(e) {
  let s = [];
  if (typeof e === "object" && e !== null) s.push({ value: e, depth: 1 });
  while (s.length > 0) {
    let { value: n, depth: r } = H6(s);
    if (r > g) return !0;
    for (let i of Object.values(n))
      if (typeof i === "object" && i !== null) s.push({ value: i, depth: r + 1 });
  }
  return !1;
}
function v(e) {
  let s = 0,
    n = [{ value: e, depth: 1 }];
  while (n.length > 0) {
    let { value: r, depth: i } = H6(n),
      l = Array.isArray(r) ? r : u(r) ? r : null;
    if (l === null) continue;
    for (let c of Object.keys(l)) {
      let p = Reflect.get(l, c);
      if (typeof p !== "object" || p === null) continue;
      if (i + 1 > g) Reflect.set(l, c, w), s++;
      else n.push({ value: p, depth: i + 1 });
    }
  }
  return s;
}
function m(e) {
  return u(e) && typeof e.type === "string" ? e.type : null;
}
function z(e) {
  let s = m(e);
  if (s !== null) return s;
  return e === null ? "null" : Array.isArray(e) ? "array" : typeof e;
}
function j(e) {
  let s = m(e);
  if (s === null) return !1;
  let n = _();
  return (
    n.assistantByType.get(s) ?? (s.endsWith("_tool_result") ? n.toolResultLike : n.generic)
  ).safeParse(e).success;
}
function O(e) {
  let s = e.content;
  if (s === void 0 || typeof s === "string") return !0;
  if (Array.isArray(s)) {
    let n = s.filter((r) => {
      let i = m(r);
      if (i === null) return !1;
      return i === "text" ? _().text.safeParse(r).success : _().generic.safeParse(r).success;
    });
    if (n.length !== s.length) e.content = n;
    return !0;
  }
  if (!u(s)) return ((e.content = String(s)), !0);
  try {
    return ((e.content = y(s)), !0);
  } catch {
    return !1;
  }
}
function A(e) {
  let s = m(e);
  if (s === null || !u(e)) return !1;
  let n = _();
  if (s === "text") return n.text.safeParse(e).success;
  if (s === "tool_result") {
    if (!n.toolResult.safeParse(e).success) return !1;
    return O(e);
  }
  return n.generic.safeParse(e).success;
}
function a(e, s, n) {
  t(`[wireFrameShape] ${e} frame ${typeof s === "string" ? s : "(no uuid)"}: ${n}`, {
    level: "error",
  });
}
function b(e, s, n, r) {
  let i = [],
    l = e.filter((c) => {
      try {
        if (s(c)) return !0;
      } catch (p) {
        return (i.push(`unreadable block (${d(p)})`), !1);
      }
      return (i.push(z(c)), !1);
    });
  if (i.length === 0) return e;
  return (a(n, r, `dropped ${i.length} malformed content block(s): ${i.join(", ")}`), l);
}
function R(e) {
  let s;
  if (typeof e.uuid === "string" && e.uuid !== "") s = e.uuid;
  else
    a("assistant", e.uuid, "minted a uuid \u2014 original was not a non-empty string"),
      (s = h()),
      (e.uuid = s);
  let n = e.message;
  if (!u(n)) return (a("assistant", e.uuid, "dropped \u2014 message is not an object"), !1);
  if (n.id !== void 0 && typeof n.id !== "string")
    (n.id = typeof n.id === "number" && Number.isFinite(n.id) ? String(n.id) : e.uuid),
      a("assistant", e.uuid, "coerced a non-string message.id");
  if (typeof n.content === "string") n.content = [{ type: "text", text: n.content }];
  let r = n.content;
  if (!Array.isArray(r))
    return (a("assistant", e.uuid, "dropped \u2014 message.content is not an array"), !1);
  let i = b(r, j, "assistant", e.uuid);
  if (i.length === 0 && r.length > 0)
    return (a("assistant", e.uuid, "dropped \u2014 no valid content blocks remain"), !1);
  if (i !== r) n.content = i;
  return (S(n, s), !0);
}
function S(e, s) {
  let n = [];
  if (e.model !== void 0 && typeof e.model !== "string") delete e.model, n.push("model");
  if (e.stop_reason !== void 0 && e.stop_reason !== null && typeof e.stop_reason !== "string")
    (e.stop_reason = null), n.push("stop_reason");
  if (e.usage !== void 0 && !_().usage.safeParse(e.usage).success) delete e.usage, n.push("usage");
  if (n.length > 0) a("assistant", s, `removed malformed envelope field(s): ${n.join(", ")}`);
}
function P(e) {
  if (e.uuid !== void 0 && (typeof e.uuid !== "string" || e.uuid === ""))
    a("user", e.uuid, "minted a uuid \u2014 original was not a non-empty string"), (e.uuid = h());
  let s = e.message;
  if (!u(s)) return (a("user", e.uuid, "dropped \u2014 message is not an object"), !1);
  let n = s.content;
  if (typeof n === "string") return !0;
  if (!Array.isArray(n))
    return (a("user", e.uuid, "dropped \u2014 message.content is neither string nor array"), !1);
  let r = b(n, A, "user", e.uuid);
  if (r.length === 0 && n.length > 0)
    return (a("user", e.uuid, "dropped \u2014 no valid content blocks remain"), !1);
  if (r !== n) s.content = r;
  return !0;
}
function c_i(e) {
  if (!u(e)) return !1;
  switch (e.type) {
    case "message_start":
      return u(e.message) && typeof e.message.id === "string";
    case "content_block_start": {
      let s = e.content_block;
      if (!u(s) || typeof s.type !== "string") return !1;
      switch (s.type) {
        case "tool_use":
        case "server_tool_use":
          return typeof s.id === "string" && typeof s.name === "string";
        case "text":
          return typeof s.text === "string";
        case "thinking":
          return typeof s.thinking === "string";
        default:
          return !0;
      }
    }
    case "content_block_delta": {
      let s = e.delta;
      if (!u(s)) return !1;
      switch (s.type) {
        case "text_delta":
          return typeof s.text === "string";
        case "input_json_delta":
          return typeof s.partial_json === "string";
        case "signature_delta":
          return typeof s.signature === "string";
        case "thinking_delta":
          return typeof s.thinking === "string";
        default:
          return !0;
      }
    }
    default:
      return !0;
  }
}
function HRt(e) {
  if (!u(e)) return !0;
  try {
    let s = !0;
    try {
      let r = v(e);
      if (r > 0)
        a(
          typeof e.type === "string" ? e.type : "unknown",
          e.uuid,
          `replaced ${r} subtree(s) nested deeper than ${g} levels with a marker`,
        );
    } catch {
      s = !1;
    }
    let n;
    switch (e.type) {
      case "assistant":
        n = R(e);
        break;
      case "user":
        n = P(e);
        break;
      case "stream_event":
        if (((n = c_i(e.event)), !n))
          a("stream_event", e.uuid, "dropped \u2014 inner event is malformed");
        break;
      default:
        n = !0;
        break;
    }
    if (n && !s && k(e))
      return (
        a(
          typeof e.type === "string" ? e.type : "unknown",
          e.uuid,
          `dropped \u2014 nested deeper than ${g} levels`,
        ),
        !1
      );
    return n;
  } catch (s) {
    return (
      a(
        typeof e.type === "string" ? e.type : "unknown",
        e.uuid,
        `dropped \u2014 conformance threw: ${d(s)}`,
      ),
      !1
    );
  }
}
var E = [
    "blocked_path",
    "decision_reason",
    "decision_reason_type",
    "decision_reason_code",
    "decision_reason_rule_source",
    "hook_ask_reason",
    "title",
    "display_name",
    "description",
    "agent_id",
    "tool_kind",
    "server_prompt",
    "provenance_prompt_line",
  ],
  U = [
    ["decision_reason_hook_event", yNl],
    ["decision_reason_hook_source", xDr],
    ["decision_reason_hook_plugin_id", PYn],
  ],
  N = [
    "classifier_approvable",
    "suppress_always_allow_rule",
    "rule_usually_offered",
    "held_by_session_service",
    "default_to_no",
    "requires_user_interaction",
    "server_policy_ask_only",
    "hook_asked",
  ];
function cle(e) {
  return (
    typeof e.agent_id === "string" &&
    e.agent_id !== "" &&
    typeof e.tool_name === "string" &&
    !vSt(e.tool_name) &&
    !use(e.tool_name)
  );
}
function wir(e) {
  if (!u(e)) return !1;
  try {
    if (typeof e.tool_name !== "string" || typeof e.tool_use_id !== "string" || !u(e.input) || k(e))
      return (
        t(
          "[wireFrameShape] can_use_tool request dropped \u2014 tool_name/tool_use_id not strings, input not an object, or nested too deep",
          { level: "error" },
        ),
        !1
      );
    let s = [];
    for (let n of E) if (e[n] !== void 0 && typeof e[n] !== "string") delete e[n], s.push(n);
    for (let [n, r] of U) if (e[n] !== void 0 && r(e[n]) === void 0) delete e[n], s.push(n);
    for (let n of ["plan_floor_ask_only", "ask_only_false_cause"])
      if (e[n] !== void 0) delete e[n], s.push(n);
    for (let n of N) if (e[n] !== void 0 && typeof e[n] !== "boolean") delete e[n], s.push(n);
    if (e.permission_suggestions !== void 0) {
      let n = e.permission_suggestions,
        r = Array.isArray(n) ? n.filter((i) => Ate().safeParse(i).success) : [];
      if (!Array.isArray(n) || r.length !== n.length)
        if (
          (s.push(
            `permission_suggestions (${Array.isArray(n) ? `${n.length - r.length} of ${n.length} entries` : "not an array"})`,
          ),
          r.length > 0)
        )
          e.permission_suggestions = r;
        else delete e.permission_suggestions;
    }
    if (e.matched_ask_rule !== void 0) {
      let n = e.matched_ask_rule;
      if (
        !u(n) ||
        typeof n.source !== "string" ||
        typeof n.tool_name !== "string" ||
        (n.rule_content !== void 0 && typeof n.rule_content !== "string")
      )
        delete e.matched_ask_rule, s.push("matched_ask_rule");
    }
    if (e.mcp_server !== void 0) {
      let n = e.mcp_server;
      if (!u(n) || typeof n.name !== "string" || typeof n.source !== "string")
        delete e.mcp_server, s.push("mcp_server");
    }
    if (e.mcp_skill !== void 0) {
      let n = e.mcp_skill;
      if (
        !u(n) ||
        typeof n.name !== "string" ||
        typeof n.version !== "string" ||
        (n.server_description !== void 0 && typeof n.server_description !== "string")
      )
        delete e.mcp_skill,
          (e.tool_kind = "mcp_skill"),
          s.push("mcp_skill (tool_kind set to 'mcp_skill')");
    }
    if (e.computer_folder !== void 0) {
      let n = e.computer_folder;
      if (!u(n) || typeof n.path !== "string" || typeof n.computer_name !== "string")
        delete e.computer_folder, s.push("computer_folder");
    }
    if (s.length > 0)
      t(
        `[wireFrameShape] can_use_tool request ${e.tool_use_id}: removed malformed field(s): ${s.join(", ")}`,
        { level: "error" },
      );
    return !0;
  } catch (s) {
    return (
      t(`[wireFrameShape] can_use_tool request dropped \u2014 conformance threw: ${d(s)}`, {
        level: "error",
      }),
      !1
    );
  }
}
function pBn(e) {
  let s = "tool_use_id" in e ? e.tool_use_id : void 0;
  return {
    behavior: "deny",
    message: "Malformed permission request from worker",
    ...(typeof s === "string" && { toolUseID: s }),
  };
}
function bir(e) {
  let s = it(e, "worker_epoch");
  return typeof s === "number" && Number.isSafeInteger(s) && s > 0 ? s : void 0;
}
function Zdn(e) {
  let s = e;
  return (
    s.type === "system" &&
    ((s.subtype === "status" && s.status === "requesting") ||
      (s.subtype === "init" && s.request_at_init === !0))
  );
}
export { c_i, HRt, cle, wir, pBn, bir, Zdn };
