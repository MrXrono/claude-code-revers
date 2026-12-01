// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, B, ye, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { B$, non } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { fOe, Iio, Lm, M3o, S, wei, Vg, $o, ton, $2e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { td, zd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { Vf } from "/$bunfs/root/chunk-pxm1nak9.js";
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ve, oV, _l } from "/$bunfs/root/chunk-b6qnje9k.js";
import { r0n } from "/$bunfs/root/chunk-we8hdwty.js";
import { O$t } from "/$bunfs/root/chunk-nctk1ycw.js";
import { bd, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { Wii } from "/$bunfs/root/chunk-551rmmxf.js";
import { M9 } from "/$bunfs/root/chunk-p5ycq8v2.js";
import {
  Pat,
  K$t,
  b6o,
  VPe,
  X$t,
  J$t,
  e2e,
  Iat,
  Mat,
  MYr,
  P9e,
  _Aa,
  SAa,
  LXs,
  k6o,
  Gd,
} from "/$bunfs/root/chunk-yhn4vepf.js";
import { Do } from "/$bunfs/root/chunk-h56r03bj.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
var p = Et(B$(), 1);
function ot() {
  return {
    inputTokens: 0,
    cacheCreationTokens: 0,
    cacheReadTokens: 0,
    outputTokens: 0,
    requests: 0,
  };
}
var Ut = 32,
  Bt = new W(() => new Map());
function Y7l(n, e) {
  return e && (n.startsWith("repl_main_thread") || n === "sdk");
}
function Nt(n) {
  let e = Bt.of(n ?? F().host),
    r = B(),
    o = e.get(r);
  if (o === void 0) {
    o = { all: ot(), main: ot() };
    for (let a of e.keys()) {
      if (e.size < Ut) break;
      e.delete(a);
    }
  } else e.delete(r);
  return (e.set(r, o), o);
}
function aqs(n, e, r) {
  try {
    let o = Nt(r);
    if ((it(o.all, n), e)) it(o.main, n);
  } catch {}
}
function it(n, e) {
  (n.inputTokens += v(e.input_tokens)),
    (n.cacheCreationTokens += v(e.cache_creation_input_tokens)),
    (n.cacheReadTokens += v(e.cache_read_input_tokens)),
    (n.outputTokens += v(e.output_tokens)),
    (n.requests += 1);
}
function v(n) {
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}
function nWo() {
  try {
    return O$t();
  } catch (n) {
    return (i(H(n)), !0);
  }
}
function at() {
  try {
    return Z().loadedModules.some((n) => !bd(n) && n.hooks("command.run"));
  } catch (n) {
    return (i(H(n)), !0);
  }
}
function bCn(n) {
  try {
    return (
      M9() ||
      at() ||
      Z().loadedModules.some(
        (e) =>
          !bd(e) &&
          (e.hooks("prompt.submit") ||
            (e.hooks("session.append") &&
              !(
                n === "queue-record" &&
                $l(e) &&
                Wii(e.matcherFor("session.append"), "door", "queue")
              ))),
      )
    );
  } catch (e) {
    return (i(H(e)), !0);
  }
}
function BO(n) {
  return bCn(n) || nWo();
}
import { createHash as Dt } from "crypto";
var Ht = 61440;
function Sua() {
  return Math.min(
    s.CLAUDE_CODE_OTEL_CONTENT_MAX_LENGTH ?? Ht,
    s.OTEL_ATTRIBUTE_VALUE_LENGTH_LIMIT ?? 1 / 0,
    s.OTEL_LOGRECORD_ATTRIBUTE_VALUE_LENGTH_LIMIT ?? 1 / 0,
    s.OTEL_SPAN_ATTRIBUTE_VALUE_LENGTH_LIMIT ?? 1 / 0,
  );
}
function t4(n) {
  let e = Sua();
  if (n.length <= e) return { content: n, truncated: !1 };
  let o = `

[TRUNCATED - Content exceeds ${e >= 1024 ? `${Math.floor(e / 1024)}KB` : `${e} character`} limit]`,
    a = o.length >= e ? "" : o,
    u = n.slice(0, e - a.length);
  return { content: (n.length > 2 * e ? OE(u) : u) + a, truncated: !0 };
}
function q() {
  return s.OTEL_LOG_USER_PROMPTS;
}
class ct {
  seenHashes = new Set();
  lastTools;
  lastReportedMessage = new Map();
  emittedUserPromptForSessionId = void 0;
}
var pt = new Ue(() => new ct());
function X7l() {
  let n = pt.of(F());
  n.seenHashes.clear(), (n.lastTools = void 0), n.lastReportedMessage.clear();
}
function wj() {
  if (!(s.ENABLE_BETA_TRACING_DETAILED && Boolean(process.env.BETA_TRACING_ENDPOINT) && !K()))
    return !1;
  return ye() || S("tengu_trace_lantern", !1);
}
function Q(n) {
  return Dt("sha256").update(n).digest("hex").slice(0, 12);
}
function $t(n) {
  return `sp_${Q(n)}`;
}
function ut(n) {
  let e = y(n.message.content);
  return `msg_${Q(e)}`;
}
function X(n) {
  return (
    /^<system-reminder>\n?([\s\S]*?)\n?<\/system-reminder>$/.exec(n.trim())?.[1]?.trim() || null
  );
}
function J(n, e) {
  let r = [],
    o = [];
  for (let a of n) {
    if (a.type === "api_system") {
      o.push(a.message.content);
      continue;
    }
    let u = a.message.content;
    if (typeof u === "string") {
      let c = X(u);
      if (c) o.push(c);
      else if (e)
        r.push(`[USER]
${u}`);
    } else if (Array.isArray(u)) {
      for (let c of u)
        if (c.type === "text") {
          let g = X(c.text);
          if (g) o.push(g);
          else if (e)
            r.push(`[USER]
${c.text}`);
        } else if (c.type === "tool_result") {
          if (typeof c.content === "string") {
            let g = X(c.content);
            if (g) o.push(g);
            else if (e)
              r.push(`[TOOL RESULT: ${c.tool_use_id}]
${c.content}`);
          } else if (e)
            r.push(`[TOOL RESULT: ${c.tool_use_id}]
${y(c.content)}`);
        }
    }
  }
  return { contextParts: r, systemReminders: o };
}
function Ft(n, e) {
  let { systemReminders: r } = J(n, !1);
  return { contextParts: [e], systemReminders: r.map(() => e) };
}
function Wt(n, e, r) {
  let o = MYr(
    n.map((a) => a.message),
    r,
    e.map((a) => a.message),
  );
  return n.map((a, u) => (o[u] === a.message ? a : { ...a, message: o[u] }));
}
var zt = () => Iat(F().host);
function tt(n, e) {
  if (!wj() || !q()) return;
  let { content: r, truncated: o } = t4(`[USER PROMPT]
${e2e(() => Iat(F().host), void 0, e)}`);
  n.setAttributes({
    new_context: r,
    ...(o && { new_context_truncated: !0, new_context_original_length: e.length }),
  });
}
function dt(n, e, r, o, a) {
  if (!wj()) return;
  let u = pt.of(F()),
    c = (m) =>
      r !== void 0 && o === void 0
        ? { withheld: "account_memory_text_not_identified" }
        : J$t(o ?? zt, e?.querySource, m),
    g = (m) => {
      let f = c((_) => Mat(m, _));
      return "withheld" in f ? X$t(f.withheld) : f.value;
    };
  if (e?.systemPrompt) {
    let { systemPrompt: m } = e,
      f = $t(m),
      _,
      l = () => (_ ??= c((d) => Mat(m, d)));
    if ((n.setAttribute("system_prompt_hash", f), q())) {
      let d = l();
      n.setAttribute(
        "system_prompt_preview",
        "withheld" in d ? X$t(d.withheld) : d.value.slice(0, 500),
      );
    }
    n.setAttribute("system_prompt_length", e.systemPrompt.length);
    let h = q() ? l() : void 0;
    if (h !== void 0 && "value" in h && !u.seenHashes.has(f)) {
      u.seenHashes.add(f);
      let { content: d, truncated: T } = t4(h.value);
      Gd(
        "system_prompt",
        {
          system_prompt_hash: f,
          system_prompt: d,
          system_prompt_length: String(e.systemPrompt.length),
          ...(T && { system_prompt_truncated: "true" }),
        },
        a,
      );
    }
  }
  if (e?.userSystemPrompt && q()) {
    let m = B();
    if (u.emittedUserPromptForSessionId !== m) {
      u.emittedUserPromptForSessionId = m;
      let { content: f, truncated: _ } = t4(g(e.userSystemPrompt));
      n.setAttributes({
        user_system_prompt: f,
        ...(_ && {
          user_system_prompt_truncated: !0,
          user_system_prompt_original_length: e.userSystemPrompt.length,
        }),
      });
    }
  }
  if (e?.tools && e.tools === u.lastTools?.sent)
    n.setAttribute("tools", u.lastTools.summary), n.setAttribute("tools_count", u.lastTools.count);
  else if (e?.tools)
    try {
      let f = te(e.tools).map((l) => {
          let h = y(l),
            d = Q(h);
          return { name: typeof l.name === "string" ? l.name : "unknown", hash: d, json: h };
        }),
        _ = y(f.map(({ name: l, hash: h }) => ({ name: l, hash: h })));
      n.setAttribute("tools", _), n.setAttribute("tools_count", f.length);
      for (let { name: l, hash: h, json: d } of f)
        if (!u.seenHashes.has(`tool_${h}`)) {
          u.seenHashes.add(`tool_${h}`);
          let { content: T, truncated: E } = t4(d);
          Gd(
            "tool",
            { tool_name: $o(l), tool_hash: h, tool: T, ...(E && { tool_truncated: "true" }) },
            a,
          );
        }
      u.lastTools = { sent: e.tools, summary: _, count: f.length };
    } catch {
      n.setAttribute("tools_parse_error", !0);
    }
  if (r && r.length > 0 && e?.querySource) {
    let m = e.querySource,
      f = u.lastReportedMessage.get(m),
      _ = 0;
    if (f) {
      let T = r[f.index];
      if (T && ut(T) === f.hash) _ = f.index + 1;
    }
    let l = r.slice(_).filter((T) => T.type === "user" || T.type === "api_system");
    if (l.length > 0) {
      let T = q(),
        E = T ? c((P) => J(Wt(l, r, P), !0)) : { value: J(l, !1) },
        { contextParts: O, systemReminders: M } =
          "withheld" in E ? Ft(l, X$t(E.withheld)) : E.value;
      if ((n.setAttribute("new_context_message_count", l.length), M.length > 0))
        n.setAttribute("system_reminders_count", M.length);
      if (O.length > 0 && T) {
        let P = O.join(`

---

`),
          { content: Y, truncated: G } = t4(P);
        n.setAttributes({
          new_context: Y,
          ...(G && { new_context_truncated: !0, new_context_original_length: P.length }),
        });
      }
      if (M.length > 0 && T) {
        let P = M.join(`

---

`),
          { content: Y, truncated: G } = t4(P);
        n.setAttributes({
          system_reminders: Y,
          ...(G && { system_reminders_truncated: !0, system_reminders_original_length: P.length }),
        });
      }
    }
    let h = r.length - 1,
      d = r[h];
    if (d) u.lastReportedMessage.set(m, { index: h, hash: ut(d) });
  }
}
function ft(n, e) {
  if (!wj() || !q() || !e) return;
  let r = (o) => e2e(e.accountMemoryKeys, e.querySource, o);
  if (e.modelOutput !== void 0) {
    let { content: o, truncated: a } = t4(r(e.modelOutput));
    if (((n["response.model_output"] = o), a))
      (n["response.model_output_truncated"] = !0),
        (n["response.model_output_original_length"] = e.modelOutput.length);
  }
}
function lt(n, e, r, o = !1) {
  if (!wj() || !Vg()) return;
  let { content: a, truncated: u } = t4(`[TOOL INPUT: ${e}]
${o ? VPe(r) : r}`);
  n.setAttributes({
    tool_input: a,
    ...(u && { tool_input_truncated: !0, tool_input_original_length: r.length }),
  });
}
function gt(n, e, r, o = !1) {
  if (!wj() || !ton()) return;
  let { content: a, truncated: u } = t4(`[TOOL RESULT: ${e}]
${o ? VPe(r) : r}`);
  if (((n.new_context = a), u))
    (n.new_context_truncated = !0), (n.new_context_original_length = r.length);
}
class mt {
  recorder = null;
}
var Kt = new W(() => new mt());
function I() {
  return Kt.of(F().host).recorder;
}
function J7l() {
  let n = s.CLAUDE_CODE_PERFETTO_TRACE;
  t(`[Perfetto] initializePerfettoTracing called, env value: ${n}`);
}
function eNt() {
  return I() !== null;
}
function DGr(n, e, r) {
  let o = I();
  if (!o) return;
  o.registerAgent(n, e, r);
}
function tNt(n) {
  let e = I();
  if (!e) return;
  e.unregisterAgent(n);
}
function ht(n) {
  let e = I();
  if (!e) return "";
  return e.startLLMRequestSpan(n);
}
function _t(n, e) {
  let r = I();
  if (!r || !n) return;
  r.endLLMRequestSpan(n, e);
}
function Tt(n, e) {
  let r = I();
  if (!r) return "";
  return r.startToolSpan(n, e);
}
function St(n, e) {
  let r = I();
  if (!r || !n) return;
  r.endToolSpan(n, e);
}
function bt(n) {
  let e = I();
  if (!e) return "";
  return e.startUserInputSpan(n);
}
function yt(n, e) {
  let r = I();
  if (!r || !n) return;
  r.endUserInputSpan(n, e);
}
function At(n, e, r) {
  let o = I();
  if (!o) return;
  o.emitInstant(n, e, r);
}
function It(n) {
  let e = I();
  if (!e) return "";
  return e.startInteractionSpan(n);
}
function vt(n) {
  let e = I();
  if (!e || !n) return;
  e.endInteractionSpan(n);
}
var R = new WeakMap(),
  x = p.createContextKey("cc.interaction_state"),
  U = p.createContextKey("cc.tool_state"),
  D = p.createContextKey("cc.blocked_state"),
  et = p.createContextKey("cc.execution_state"),
  Rt = p.createContextKey("cc.subagent_state"),
  kt = p.createContextKey("cc.turn_trace_contexts");
class Ct {
  lastSequence = 0;
}
var jt = new W(() => new Ct());
function oWo() {
  let n =
    process.env.CLAUDE_CODE_ENHANCED_TELEMETRY_BETA ?? process.env.ENABLE_ENHANCED_TELEMETRY_BETA;
  if (Le(n)) return !0;
  if (ui(n)) return !1;
  return !1;
}
function O9() {
  return oWo() || wj();
}
function ywt() {
  return !1;
}
function LGr(n, e) {
  return;
}
function zQn(n, e) {
  n.setStatus(j(e));
}
function Mt(n, e) {
  if (!e) return;
  n.setAttribute("tool_use_id", e), n.setAttribute("gen_ai.tool.call.id", e);
}
function Vt(n) {
  switch (n) {
    case "bedrock":
    case "mantle":
      return "aws.bedrock";
    case "vertex":
      return "gcp.vertex_ai";
    case "firstParty":
    case "anthropicAws":
    case "anthropicGoogleCloud":
    case "foundry":
    case "gateway":
      return "anthropic";
  }
}
function n4() {
  return Pat() || r0n();
}
function Yt() {
  let n = {},
    e = B();
  if (N.test(e)) n["session.id"] = e;
  let r = s.CLAUDE_CODE_REMOTE_SESSION_ID;
  if (r !== void 0 && N.test(r)) n["ccr.session.id"] = r;
  return n;
}
function Pt() {
  return { ...(Pat() ? Yt() : K$t()), "gen_ai.provider.name": Vt(ve()) };
}
var Gt = new Set(["rpc.service", "mcp_tool"]),
  N = /^[A-Za-z0-9_.-]{1,64}$/,
  xt = {
    [zd]: /^[a-z][a-z0-9_]{0,39}$/,
    [td]: /^[A-Za-z][A-Za-z0-9_]{0,39}$/,
    playwright: /^browser_[a-z_]{1,40}$/,
  };
function Xt(n) {
  if (n.startsWith("mcp__")) {
    let [, e, ...r] = n.split("__"),
      o = e !== void 0 && Object.hasOwn(xt, e) ? xt[e] : void 0;
    return o !== void 0 && o.test(r.join("__")) && N.test(n) ? n : "mcp_other";
  }
  return !n.includes("__") && N.test(n) && !wei(n) ? n : "other";
}
function Zt(n) {
  let e = fOe(n)?.replaceAll(":", ".");
  return e !== void 0 && N.test(e) ? e : void 0;
}
var Jt = new RegExp(`^[${Iio}]{1,256}$`),
  Qt = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
function rt(n, e) {
  let r = e?.replace(/[^A-Za-z0-9_]/g, "_");
  return {
    ...(n !== void 0 && !n4() && { error: n }),
    ...(r !== void 0 && Qt.test(r) && { error_class: r }),
  };
}
function wua(n) {
  return `${n.name} (${n.message.length} chars; text not recorded)`;
}
function j(n) {
  return { code: p.SpanStatusCode.ERROR, ...(n && !n4() && { message: n }) };
}
function A() {
  return p.trace.getTracer("com.anthropic.claude_code.tracing", "1.0.0");
}
function b() {
  return LXs();
}
function w(n) {
  let e = b().getValue(n);
  return e && !e.ended ? e : void 0;
}
function k(n, e) {
  R.set(e.span, e);
  let r = p.trace.setSpan(e.priorContext, e.span).setValue(n, e);
  if ((P9e.enterWith(r), n === x)) _Aa(r);
}
function C(n, e) {
  if (((e.ended = !0), n === x && SAa()?.getValue(n) === e)) _Aa(void 0);
  if (b().getValue(n) === e) P9e.enterWith(e.priorContext);
}
function L(n, e = {}) {
  return { ...Pt(), "span.type": n, ...e };
}
function ee(n) {
  if (!n) return [];
  return n.linked.flatMap(({ traceparent: e }) => {
    let r = Ot(e);
    return r ? [{ context: r, attributes: { "link.type": "queued_send" } }] : [];
  });
}
function st() {
  return b().getValue(kt);
}
function Q7l() {
  return st()?.contexts;
}
function MHe() {
  let n = st();
  return We() && ve() === "firstParty" && oV() && !_l()
    ? (n?.contexts?.parent?.traceparent ?? n?.fallbackTraceparent)
    : void 0;
}
function lqs() {
  let n = st();
  if (n) n.contexts = void 0;
}
function wt(n, e) {
  if (Lm(e)) return;
  let r = e.agentId !== void 0 ? b6o(e.agentId) : void 0;
  if (r !== void 0) n.setAttribute("agent_id", r);
  let o = e.parentAgentId !== void 0 ? b6o(e.parentAgentId) : void 0;
  if (o !== void 0) n.setAttribute("parent_agent_id", o);
}
function nt() {
  let n = B();
  return !Pat() || N.test(n) ? { "gen_ai.conversation.id": n } : {};
}
function z(n) {
  switch (n.agentType) {
    case "main":
      return nt();
    case "subagent": {
      if (n.isMainSession) return nt();
      let e = b6o(n.agentId);
      return e !== void 0 ? { "gen_ai.conversation.id": e } : {};
    }
    case "teammate":
      return {};
  }
}
function ne(n, e) {
  let { text: r, origin: o } = typeof n === "string" ? { text: n, origin: void 0 } : n,
    a = eNt() ? It(r) : void 0,
    u = b();
  if (!O9()) {
    if (a) {
      let M = p.trace.getActiveSpan() || A().startSpan("dummy");
      return (
        k(x, {
          span: M,
          startTime: performance.now(),
          attributes: { "span.type": "interaction" },
          perfettoSpanId: a,
          priorContext: u,
        }),
        M
      );
    }
    return p.trace.getActiveSpan() || A().startSpan("dummy");
  }
  let c = A(),
    g = BO(),
    m = g ? "<REDACTED>" : Lt(r, o),
    f = ++jt.of(F().host).lastSequence,
    _ = L("interaction", {
      "gen_ai.operation.name": "invoke_agent",
      ...nt(),
      user_prompt: m,
      user_prompt_length: g ? 0 : r.length,
      "interaction.sequence": f,
    }),
    l = Pat() ? e : void 0,
    h = l?.parent ? V.extract(u, { traceparent: l.parent.traceparent }, p.defaultTextMapGetter) : u,
    d =
      h === u && ye() && s.TRACEPARENT
        ? p.propagation.extract(u, { traceparent: s.TRACEPARENT, tracestate: s.TRACESTATE })
        : u,
    T = h !== u ? h : d;
  _["parent.source"] = h !== u ? "event" : d !== u ? "env" : "none";
  let E = ee(l);
  _.queued_sends = E.length;
  let O = c.startSpan("claude_code.interaction", { attributes: _, links: E }, T);
  if (!n4() && !g) tt(O, r);
  return (
    k(x, {
      span: O,
      startTime: performance.now(),
      attributes: _,
      perfettoSpanId: a,
      priorContext: u,
      promptHandle: Symbol("interaction prompt"),
      isPromptHeld: g,
      promptOrigin: o,
    }),
    O
  );
}
function Lt(n, e) {
  return s.OTEL_LOG_USER_PROMPTS && !n4() ? k6o(n, e) : "<REDACTED>";
}
function rWo() {
  return w(x)?.promptHandle;
}
function bua(n, e, r) {
  let o = w(x);
  if (n === void 0 || o?.promptHandle !== n || (o.isPromptHeld !== !0 && r === e)) return;
  if (
    ((o.isPromptHeld = r === void 0),
    o.span.setAttributes({
      user_prompt: r === void 0 ? "<REDACTED>" : Lt(r, o.promptOrigin),
      user_prompt_length: r?.length ?? 0,
    }),
    !n4())
  )
    tt(o.span, r ?? "<REDACTED>");
}
function HGr(n, e, r) {
  let [o, a] = typeof e === "function" ? [void 0, e] : [e, r];
  return re(o, () => {
    let u = b();
    ne(n, o);
    let c = b();
    try {
      return P9e.with(c, a);
    } finally {
      if (b() === c) P9e.enterWith(u);
    }
  });
}
function re(n, e, r) {
  let o = { contexts: n, fallbackTraceparent: r };
  return P9e.with(b().setValue(kt, o), e);
}
function gst() {
  let n = w(x);
  if (!n) return;
  if (n.perfettoSpanId) vt(n.perfettoSpanId);
  if (!O9()) {
    C(x, n);
    return;
  }
  let e = Math.max(0, Math.round(performance.now() - n.startTime));
  n.span.setAttributes({ "interaction.duration_ms": e }), n.span.end(), C(x, n);
}
function dqs(n, e, r, o, a, u, c) {
  let g = eNt() ? ht({ model: n, querySource: u ?? r?.querySource, messageId: void 0 }) : void 0,
    m = b();
  if (!O9()) {
    if (g) {
      let E = p.trace.getActiveSpan() || A().startSpan("dummy");
      return (
        R.set(E, {
          span: E,
          startTime: performance.now(),
          attributes: { model: n },
          perfettoSpanId: g,
          priorContext: m,
        }),
        E
      );
    }
    return p.trace.getActiveSpan() || A().startSpan("dummy");
  }
  let f = A(),
    _ = b().getValue(U),
    l = Pat() ? Do(n) : n,
    h = L("llm_request", {
      model: l,
      "gen_ai.system": "anthropic",
      "gen_ai.request.model": l,
      "gen_ai.operation.name": "chat",
      "llm_request.context": _ ? "tool" : w(x) ? "interaction" : "standalone",
      speed: a ? "fast" : "normal",
      ...(e && z(e)),
    }),
    d = f.startSpan("claude_code.llm_request", { attributes: h }, m);
  if (r?.querySource && !n4()) d.setAttribute("query_source", r.querySource);
  let T = Zt(u ?? r?.querySource);
  if (T !== void 0) d.setAttribute("query_source_safe", T);
  if (e && !Lm(e)) {
    if ((wt(d, e), !n4())) d.setAttributes(M3o(e));
  }
  if (!n4()) dt(d, r, o, c, e);
  return (
    R.set(d, {
      span: d,
      startTime: performance.now(),
      attributes: h,
      perfettoSpanId: g,
      priorContext: m,
    }),
    d
  );
}
function cqs(n, { attempt: e, clientRequestId: r }) {
  let o = { attempt: e };
  if (r !== void 0) o.client_request_id = r;
  if (n && O9()) n.addEvent("gen_ai.request.attempt", o);
  At("LLM Attempt", "api,attempt", o);
}
var V = new non();
function Ot(n) {
  let e = V.extract(p.ROOT_CONTEXT, { traceparent: n }, p.defaultTextMapGetter);
  return p.trace.getSpanContext(e);
}
function sWo(n, e) {
  if (!n) return;
  let r = R.get(n);
  if (!r || r.ended) return;
  r.ended = !0;
  let o = Math.max(0, Math.round(performance.now() - r.startTime));
  if (e?.error !== void 0)
    e = { ...e, error: e2e(e.accountMemoryKeys ?? (() => Iat(F().host)), e.querySource, e.error) };
  if (r.perfettoSpanId)
    _t(r.perfettoSpanId, {
      ttftMs: e?.ttftMs,
      ttltMs: o,
      promptTokens: e?.inputTokens,
      outputTokens: e?.outputTokens,
      cacheReadTokens: e?.cacheReadTokens,
      cacheCreationTokens: e?.cacheCreationTokens,
      success: e?.success,
      error: e?.error,
      requestSetupMs: e?.requestSetupMs,
      attemptStartTimes: e?.attemptStartTimes,
      requestId: e?.requestId,
      clientRequestId: e?.clientRequestId,
    });
  if (!O9()) return;
  let a = { duration_ms: o };
  if (e) {
    if (e.inputTokens !== void 0) a.input_tokens = e.inputTokens;
    if (e.outputTokens !== void 0) a.output_tokens = e.outputTokens;
    if (e.cacheReadTokens !== void 0) a.cache_read_tokens = e.cacheReadTokens;
    if (e.cacheCreationTokens !== void 0) a.cache_creation_tokens = e.cacheCreationTokens;
    if (e.success !== void 0) a.success = e.success;
    if (e.statusCode !== void 0) a.status_code = e.statusCode;
    if ((Object.assign(a, rt(e.error, e.errorClass)), e.attempt !== void 0)) a.attempt = e.attempt;
    if (e.hasToolCall !== void 0) a["response.has_tool_call"] = e.hasToolCall;
    if (e.requestId !== void 0)
      (a.request_id = e.requestId), (a["gen_ai.response.id"] = e.requestId);
    if (e.clientRequestId !== void 0) a.client_request_id = e.clientRequestId;
    if (e.ttftMs !== void 0) a.ttft_ms = e.ttftMs;
    if (e.firstContentMs !== void 0) a.first_content_ms = e.firstContentMs;
    if (e.effort !== void 0) a.effort = e.effort;
    if (!n4()) ft(a, e);
  }
  if ((r.span.setAttributes(a), e?.stopReason !== void 0))
    r.span.setAttribute("stop_reason", e.stopReason),
      r.span.setAttribute("gen_ai.response.finish_reasons", [e.stopReason]);
  if (e) {
    let u = {},
      c = e.cacheWriteTokens ?? e.cacheCreationTokens;
    if (e.inputTokens !== void 0)
      u["gen_ai.usage.input_tokens"] = v(e.inputTokens) + v(e.cacheReadTokens) + v(c);
    if (e.outputTokens !== void 0) u["gen_ai.usage.output_tokens"] = v(e.outputTokens);
    if (e.cacheReadTokens !== void 0)
      u["gen_ai.usage.cache_read.input_tokens"] = v(e.cacheReadTokens);
    if (c !== void 0) u["gen_ai.usage.cache_write.input_tokens"] = v(c);
    if (!n4() && typeof e.responseModel === "string" && Jt.test(e.responseModel))
      u["gen_ai.response.model"] = e.responseModel;
    r.span.setAttributes(u);
  }
  if (e?.success === !1) r.span.setStatus(j(e.error));
  if (e?.traceresponse) {
    let u = Ot(e.traceresponse);
    if (u) r.span.addLink({ context: u, attributes: { "link.type": "parent_of" } });
  }
  r.span.end();
}
function Z7l(n, e, r, o, a, u = !1) {
  let c = eNt() ? Tt(n, r) : void 0,
    g = b();
  if (!O9()) {
    if (c) {
      let T = p.trace.getActiveSpan() || A().startSpan("dummy");
      return (
        k(U, {
          span: T,
          startTime: performance.now(),
          attributes: { "span.type": "tool", tool_name: n },
          perfettoSpanId: c,
          priorContext: g,
        }),
        T
      );
    }
    return p.trace.getActiveSpan() || A().startSpan("dummy");
  }
  let m = A(),
    f = Xt(n),
    _ = n4() ? f : n,
    l = $2e(_),
    h = L("tool", {
      tool_name: _,
      tool_name_safe: f,
      "gen_ai.operation.name": "execute_tool",
      "gen_ai.tool.name": l?.mcpToolName ?? _,
      ...(l && { "anthropic.mcp.server.name": l.serverName }),
      ...(e && z(e)),
      ...r,
    }),
    d = m.startSpan("claude_code.tool", { attributes: h }, g);
  if (e && !Lm(e)) {
    if ((wt(d, e), !n4())) d.setAttributes(M3o(e));
  }
  if ((Mt(d, a), o && !n4())) lt(d, n, o, u);
  return (
    k(U, {
      span: d,
      startTime: performance.now(),
      attributes: h,
      perfettoSpanId: c,
      priorContext: g,
    }),
    d
  );
}
function NGr(n) {
  let e = eNt() ? bt("tool_permission") : void 0,
    r = b();
  if (!O9()) {
    if (e) {
      let c = p.trace.getActiveSpan() || A().startSpan("dummy");
      return (
        k(D, {
          span: c,
          startTime: performance.now(),
          attributes: { "span.type": "tool.blocked_on_user" },
          perfettoSpanId: e,
          priorContext: r,
        }),
        c
      );
    }
    return p.trace.getActiveSpan() || A().startSpan("dummy");
  }
  let o = A(),
    a = L("tool.blocked_on_user", z(n)),
    u = o.startSpan("claude_code.tool.blocked_on_user", { attributes: a }, r);
  return (
    k(D, {
      span: u,
      startTime: performance.now(),
      attributes: a,
      perfettoSpanId: e,
      priorContext: r,
    }),
    u
  );
}
function iWo(n, e) {
  let r = w(D);
  if (!r) return;
  if (r.perfettoSpanId) yt(r.perfettoSpanId, { decision: n, source: e });
  if (!O9()) {
    C(D, r);
    return;
  }
  let a = { duration_ms: Math.max(0, Math.round(performance.now() - r.startTime)) };
  if (n) a.decision = n;
  if (e) a.source = e;
  r.span.setAttributes(a), r.span.end(), C(D, r);
}
function FGr(n, e) {
  let r = b();
  if (!O9()) return p.trace.getActiveSpan() || A().startSpan("dummy");
  let o = A(),
    a = L("tool.execution", z(n)),
    u = o.startSpan("claude_code.tool.execution", { attributes: a }, r);
  return (
    Mt(u, e), k(et, { span: u, startTime: performance.now(), attributes: a, priorContext: r }), u
  );
}
function VXt(n) {
  if (!O9()) return;
  let e = w(et);
  if (!e) return;
  let o = { duration_ms: Math.max(0, Math.round(performance.now() - e.startTime)) };
  if (n) {
    if (n.success !== void 0) o.success = n.success;
    if (n.success === !1 && !n.interrupted) o["error.type"] = "tool_error";
    Object.assign(o, rt(n.error, n.errorClass));
  }
  if ((e.span.setAttributes(o), n?.success === !1)) e.span.setStatus(j(n.error));
  e.span.end(), C(et, e);
}
function jbe(n, e, r, o = !1) {
  let a = n ? R.get(n) : w(U);
  if (!a || a.ended) return;
  if (a.perfettoSpanId) St(a.perfettoSpanId, { success: !0, resultTokens: r });
  if (!O9()) {
    C(U, a);
    return;
  }
  let c = { duration_ms: Math.max(0, Math.round(performance.now() - a.startTime)) };
  if (e && !0 && !n4()) {
    let g = a.attributes.tool_name || "unknown";
    gt(c, g, e, o);
  }
  if (r !== void 0) c.result_tokens = r;
  a.span.setAttributes(c), a.span.end(), C(U, a);
}
function uqs(n) {
  return O9() && ton() && !n4() && n.isRecording();
}
function eXl(n) {
  if (typeof n === "string") return n;
  if (!Array.isArray(n)) return "";
  return n
    .map((e) => (e?.type === "text" ? String(e.text) : `[${String(e?.type ?? "unknown")}]`))
    .join(`
`);
}
function kua(n, e, r) {
  if (!uqs(n)) return;
  let o = R.get(n);
  if (!o || o.ended) return;
  let a = {};
  for (let [u, c] of Object.entries(r))
    if (typeof c === "string") {
      let { content: g, truncated: m } = t4(c);
      if (((a[u] = g), m)) (a[`${u}_truncated`] = !0), (a[`${u}_original_length`] = c.length);
    } else a[u] = c;
  o.span.addEvent(e, a);
}
function vua(n) {
  if (!O9()) return;
  let e = n.spanContext();
  if (!e.traceId || e.traceId === "00000000000000000000000000000000") return;
  let r = p.trace.setSpan(p.context.active(), n),
    o = {};
  return (V.inject(r, o, p.defaultTextMapSetter), o.traceparent);
}
function qXt(n) {
  let e = O9() ? p.trace.getSpan(b()) : void 0;
  return (e && vua(e)) ?? (n !== void 0 && Vf(n) ? MHe() : void 0);
}
function tXl(n) {
  if (!n || !O9()) return;
  let e = b(),
    r = V.extract(e, { traceparent: n }, p.defaultTextMapGetter);
  return r === e ? void 0 : r;
}
function nNt(n, e) {
  return n === void 0 ? e() : P9e.with(n, e);
}
function fqs(n, e) {
  return P9e.with(n ?? b(), () => (e(), b()));
}
function $Gr(n, e) {
  if (!ywt()) return;
  return A().startSpan(
    n,
    {
      attributes: {
        ...Pt(),
        "span.type": e.spanType,
        ...(n4() ? Hs(e.attrs ?? {}, (r, o) => Gt.has(o)) : e.attrs),
        ...(!n4() && e.contentAttrs),
      },
    },
    b(),
  );
}
async function nXl(n, e, r) {
  let o = $Gr(n, e);
  if (!o) return r(void 0);
  let a = p.trace.setSpan(b(), o);
  return P9e.with(a, async () => {
    try {
      return await r(o);
    } catch (u) {
      if (!e.isExpectedError?.(u)) {
        let c = u instanceof Error && e.withholdErrorText?.(u) ? wua(u) : void 0;
        if (u instanceof Error && !n4())
          o.recordException(c === void 0 ? u : { name: u.name, message: c });
        zQn(o, c ?? (u instanceof Error ? u.message : String(u)));
      }
      throw u;
    } finally {
      o.end();
    }
  });
}
function oXl(n) {
  if (!ywt()) return;
  let e = b(),
    r = b6o(n.agentId),
    o = n.parentAgentId !== void 0 ? b6o(n.parentAgentId) : void 0,
    a = L("subagent.spawn", {
      ...(r !== void 0 && { agent_id: r }),
      agent_type: n4() && !n.isBuiltIn ? "custom" : n.agentType,
      ...(o !== void 0 && { parent_agent_id: o }),
    }),
    u = A().startSpan("claude_code.subagent.spawn", { attributes: a }, e);
  return (k(Rt, { span: u, startTime: performance.now(), attributes: a, priorContext: e }), u);
}
function rXl(n, e) {
  if (!n) return;
  let r = R.get(n);
  if (!r || r.ended) return;
  if (e?.success !== void 0) n.setAttribute("success", e.success);
  if (e?.error) n.setAttributes(rt(e.error, e.errorClass)), zQn(n, e.error);
  n.end(), C(Rt, r);
}
function qt() {
  return wj() || ywt();
}
function sXl(n, e, r, o, a) {
  if (!qt()) return p.trace.getActiveSpan() || A().startSpan("dummy");
  let u = A(),
    c = b(),
    { content: g } = t4(o),
    m = L("hook", {
      ...z(a),
      hook_event: n,
      hook_name: n4() ? n : e,
      num_hooks: r,
      ...(Vg() && !n4() && { hook_definitions: g }),
    }),
    f = u.startSpan("claude_code.hook", { attributes: m }, c);
  return (R.set(f, { span: f, startTime: performance.now(), attributes: m, priorContext: c }), f);
}
function iXl(n, e) {
  if (!qt()) return;
  let r = R.get(n);
  if (!r || r.ended) return;
  r.ended = !0;
  let a = { duration_ms: Math.max(0, Math.round(performance.now() - r.startTime)) };
  if (e) {
    if (e.numSuccess !== void 0) a.num_success = e.numSuccess;
    if (e.numBlocking !== void 0) a.num_blocking = e.numBlocking;
    if (e.numNonBlockingError !== void 0) a.num_non_blocking_error = e.numNonBlockingError;
    if (e.numCancelled !== void 0) a.num_cancelled = e.numCancelled;
  }
  if ((r.span.setAttributes(a), e && (e.numNonBlockingError ?? 0) > 0))
    r.span.setStatus(j(`${e.numNonBlockingError} hook(s) failed`));
  r.span.end();
}
export {
  Y7l,
  aqs,
  nWo,
  bCn,
  BO,
  Sua,
  t4,
  X7l,
  wj,
  J7l,
  eNt,
  DGr,
  tNt,
  oWo,
  O9,
  ywt,
  LGr,
  zQn,
  n4,
  wua,
  Q7l,
  MHe,
  lqs,
  rWo,
  bua,
  HGr,
  gst,
  dqs,
  cqs,
  sWo,
  Z7l,
  NGr,
  iWo,
  FGr,
  VXt,
  jbe,
  uqs,
  eXl,
  kua,
  vua,
  qXt,
  tXl,
  nNt,
  fqs,
  $Gr,
  nXl,
  oXl,
  rXl,
  sXl,
  iXl,
};
