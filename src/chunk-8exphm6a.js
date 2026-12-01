// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { yy, WCt, ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ts } from "/$bunfs/root/chunk-16659z4r.js";
import { VOs, Vxl, Pwn, Pwe, cL, H_, KDr, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Lm, S, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Pd } from "/$bunfs/root/chunk-02075ryk.js";
import { pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { kxe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { $i } from "/$bunfs/root/chunk-nabj303b.js";
import { Fi } from "/$bunfs/root/chunk-s6zqq01x.js";
import { ki, Uw, yp, Rf, c_, mi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { wKn, WSl, STs } from "/$bunfs/root/chunk-htkvqx12.js";
import { GBe, Qfr } from "/$bunfs/root/chunk-049y7yw1.js";
import { dko } from "/$bunfs/root/chunk-jnhnqqfn.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
function ays(e) {
  return (e ?? $i().overageInUse === !0) && kxe();
}
var L = /\p{Script=Han}/u,
  R =
    /[\p{Script=Hiragana}\p{Script=Katakana}\u30fc\uff70\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u,
  x = /\p{Script=Hangul}/u,
  v = /[\p{L}\p{N}]/u;
function C(e) {
  let { han: n, phonetic: t, hangul: o } = P(e);
  return n + t + o;
}
function T(e) {
  let n = e.trim();
  if (n === "") return 0;
  let t = 0;
  for (let o of n.split(/\s+/)) {
    let { han: r, phonetic: a, hangul: u, other: d } = P(o);
    t += r === 0 && a === 0 ? 1 : (d + u > 0 ? 1 : 0) + r / 2 + a / 4;
  }
  return Math.ceil(t);
}
function P(e) {
  let n = 0,
    t = 0,
    o = 0,
    r = 0;
  for (let a of e)
    if (L.test(a)) n++;
    else if (R.test(a)) t++;
    else if (x.test(a)) o++;
    else if (v.test(a)) r++;
  return { han: n, phonetic: t, hangul: o, other: r };
}
function iPt(e) {
  return e.status === "shown" || e.status === "accepted";
}
function Xfr(e) {
  return e.status === "empty" ? null : e.text;
}
function rCi(e, n) {
  e.promptSuggestion.reset();
  let t = Date.now();
  return {
    status: "accepted",
    text: n,
    generationRequestId: null,
    shownAt: t,
    acceptedAt: t + 1,
    laidByProduct: !0,
  };
}
function A() {
  return S("tengu_chomp_inflection", !1);
}
function Jfr() {
  let e = s.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION;
  if (e === !1) return (l("tengu_prompt_suggestion_init", { enabled: !1, source: w("env") }), !1);
  if (e === !0) return (l("tengu_prompt_suggestion_init", { enabled: !0, source: w("env") }), !0);
  if (!A())
    return (l("tengu_prompt_suggestion_init", { enabled: !1, source: w("growthbook") }), !1);
  if (ye())
    return (l("tengu_prompt_suggestion_init", { enabled: !1, source: w("non_interactive") }), !1);
  if (Fi() && pu())
    return (l("tengu_prompt_suggestion_init", { enabled: !1, source: w("swarm_teammate") }), !1);
  let n = xt()?.promptSuggestionEnabled !== !1;
  return (l("tengu_prompt_suggestion_init", { enabled: n, source: w("setting") }), n);
}
function Yfn() {
  let e = s.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION;
  if (e !== void 0) return e;
  if (Ts() && !A()) return !1;
  return xt()?.promptSuggestionEnabled !== !1;
}
function O(e, n) {
  if (!e.promptSuggestionEnabled) return "disabled";
  if (e.pendingWorkerRequest || e.pendingSandboxRequest) return "pending_permission";
  if (
    e.mcp.clients.some(
      (t) => t.type === "connected" && (t.transportErrorState?.pendingElicitations ?? 0) > 0,
    )
  )
    return "elicitation_active";
  if (e.toolPermissionContext.mode === "plan") return "plan_mode";
  {
    let { status: t } = $i(),
      o = t === "allowed_warning" && s.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION === !0;
    if (t !== "allowed" && !o) return "rate_limit";
    if (ays(n)) return "usage_credits";
  }
  return null;
}
var M = 8;
function I(e, n) {
  if (s.CLAUDE_CODE_ENABLE_PROMPT_SUGGESTION === !0 || KDr(n)) return !1;
  let t = Math.max(yy(), WCt(), Qfr());
  if (t !== e.personSeenAt) (e.personSeenAt = t), (e.unattendedTurns = 0);
  let o = ++e.unattendedTurns,
    r = (o & (o - 1)) === 0;
  return o > M && !r;
}
async function sCi(e, n, t, o, r, a) {
  if (e.signal.aborted) return (aG("aborted", r), null);
  if (U(n, (b) => b.type === "assistant") < 2) return (aG("early_conversation", r), null);
  let d = H_(n);
  if (d?.isApiErrorMessage) return (aG("last_response_error", r), null);
  let f = t(),
    _ = O(f, o.toolUseContext.queryTracking?.billedToUsageCredits);
  if (_) return (aG(_, r), null);
  let h = W(d);
  if (h) return (aG("cache_cold", r, { cacheColdBy: h }), null);
  if (a && I(a, n)) return (aG("not_user_started", r), null);
  if (a && STs()) {
    let b = a.eligibleTurns % WSl === 0;
    if ((a.eligibleTurns++, !b)) return (aG("unused_streak", r), null);
  }
  let { suggestion: g, generationRequestId: y, calledTool: E } = await G(e, o);
  if (e.signal.aborted) return (aG("aborted", r), null);
  if (E) return (aG("tool_call", r), null);
  if (!g) return (aG("empty", r), null);
  if (F(g, r)) return null;
  return { suggestion: g, generationRequestId: y };
}
async function qsl(e, n) {
  if (!e.querySource?.startsWith("repl_main_thread")) return;
  let t = GBe(),
    o = Zt(),
    r = o && n?.tempo === "blocked" && !n.block;
  if (o ? t !== "focused" && !r : t === "blurred") {
    aG(o ? "bg_unattached" : "unfocused", "cli");
    return;
  }
  let a = e.toolUseContext.session.promptSuggestion,
    u = new AbortController();
  a.abortController = u;
  let d = Pwe(e);
  try {
    let f = await sCi(u, e.messages, e.toolUseContext.getAppState, d, "cli", r ? void 0 : a);
    if (!f) return;
    if (wKn() && Lm(e.toolUseContext.agentContext)) {
      aG("plugin_owns", "cli");
      return;
    }
    let _ = !1,
      { isShown: h } = await Vxl({
        text: f.suggestion,
        origin: { kind: "suggestion" },
        signal: u.signal,
        place: (g) => {
          if (u.signal.aborted) return { isShown: !1 };
          if (((_ = !0), r)) N(g, n?.needs, e.toolUseContext.storageV5).catch(Rf);
          return VOs(g, f.generationRequestId);
        },
      });
    if (u.signal.aborted) {
      aG("aborted", "cli");
      return;
    }
    if (!h && _) aG("timing", "cli");
  } catch (f) {
    if (f instanceof Error && (f.name === "AbortError" || f.name === "APIUserAbortError")) {
      aG("aborted", "cli");
      return;
    }
    m("prompt_suggestion_generate", "api_error"), i(H(f));
  } finally {
    if (a.abortController === u) a.abortController = null;
  }
}
async function N(e, n, t) {
  if (Ys(e) !== e) return;
  if (!dko(e)) return;
  let o = ki(Uw());
  c_(o);
  let r = await mi(o, t);
  if (r?.tempo !== "blocked" || r.needs !== n || r.suggestedReply === e) return;
  await yp(o, { ...r, suggestedReply: e }, t);
}
var k = 1e4;
function W(e) {
  if (!e) return null;
  let n = e.message.usage,
    t = (n.input_tokens ?? 0) + (n.output_tokens ?? 0);
  if (t > k) return "uncached";
  let o = n.cache_creation_input_tokens ?? 0;
  if (t + o <= k) return null;
  return S("tengu_chomp_thaw", !1) ? null : "cache_write";
}
var D = `[SUGGESTION MODE: Suggest what the user might naturally type next into Claude Code.]

FIRST: Look at the user's recent messages and original request.

Your job is to predict what THEY would type - not what you think they should do.

THE TEST: Would they think "I was just about to type that"?

EXAMPLES:
User asked "fix the bug and run tests", bug is fixed \u2192 "run the tests"
After code written \u2192 "try it out"
Claude offers options \u2192 suggest the one the user would likely pick, based on conversation
Claude asks to continue \u2192 "yes" or "go ahead"
Task complete, obvious follow-up \u2192 "commit this" or "push it"
After error or misunderstanding \u2192 silence (let them assess/correct)

Be specific: "run the tests" beats "continue".

NEVER SUGGEST:
- Evaluative ("looks good", "thanks")
- Questions ("what about...?")
- Claude-voice ("Let me...", "I'll...", "Here's...")
- New ideas they didn't ask about
- Multiple sentences

Stay silent if the next step isn't obvious from what the user said.

Stay silent if a suggestion could be unsafe or inappropriate \u2014 including any sensitive topic (security incidents, credentials, harm, private data). Even when the user is doing legitimate security or cybersecurity work, do not predict potentially unsafe actions.

Format: 2-12 words, match the user's style. Or nothing.

Reply with ONLY the suggestion, no quotes or explanation.`;
async function q(e, n, t) {
  let o = async () => ({
      behavior: "deny",
      message: "No tools needed for suggestion",
      decisionReason: { type: "other", reason: "suggestion only" },
    }),
    r = Pd(n),
    a = !1,
    u = cL({
      promptMessages: [Be({ content: e })],
      cacheSafeParams: t,
      canUseTool: o,
      querySource: "prompt_suggestion",
      forkLabel: "prompt_suggestion",
      overrides: { abortController: r },
      maxTurns: 1,
      skipTranscript: !0,
      skipCacheWrite: !0,
      onMessage: (g) => {
        if (g.type === "assistant" && g.message.content.some((y) => Pwn.has(y.type)))
          (a = !0), r.abort();
      },
      onStreamDelta: (g) => {
        if (
          g.type === "stream_event" &&
          g.event?.type === "content_block_start" &&
          Pwn.has(g.event.content_block.type)
        )
          (a = !0), r.abort();
      },
    }),
    d;
  try {
    d = (await u).messages;
  } catch (g) {
    if (a) return { candidates: [], generationRequestId: null, calledTool: a };
    throw g;
  }
  if (a) return { candidates: [], generationRequestId: null, calledTool: a };
  let f = d.find((g) => g.type === "assistant"),
    _ = f?.type === "assistant" ? (f.requestId ?? null) : null,
    h = [];
  for (let g of d) {
    if (g.type !== "assistant" || g.isApiErrorMessage) continue;
    let y = g.message.content.find((E) => E.type === "text");
    if (y?.type === "text") h.push(y.text);
  }
  return { candidates: h, generationRequestId: _, calledTool: a };
}
function B(e) {
  return e
    .trim()
    .replace(/^<(suggestion|response|output|answer|result)>([\s\S]*)<\/\1>$/i, (n, t, o) =>
      o.includes(`</${t.toLowerCase()}>`) || o.includes(`</${t.toUpperCase()}>`) ? n : o,
    )
    .replace(
      /^\s*(suggested\s+(response|reply|input|prompt)|suggestion|response|reply|answer|output|result|\u63D0\u6848|\u56DE\u7B54|\u8FD4\u4FE1|\u5FDC\u7B54|\u51FA\u529B|\u7D50\u679C|\u5EFA\u8BAE|\u56DE\u590D|\u7B54\u6848|\u8F93\u51FA|\u7ED3\u679C|\uC81C\uC548|\uB2F5\uBCC0|\uC751\uB2F5|\uCD9C\uB825|\uACB0\uACFC)\s*[:\uFF1A]\s*/i,
      "",
    )
    .trim();
}
async function G(e, n) {
  let { candidates: t, generationRequestId: o, calledTool: r } = await q(D, e, n);
  for (let a of t) {
    let u = B(a);
    if (u)
      return (
        c("prompt_suggestion_generate"), { suggestion: u, generationRequestId: o, calledTool: r }
      );
  }
  return (
    c("prompt_suggestion_generate"), { suggestion: null, generationRequestId: o, calledTool: r }
  );
}
function F(e, n) {
  if (!e) return (aG("empty", n), !0);
  let t = e.toLowerCase(),
    o = t
      .replace(
        /<[^<>]*>|[^\p{L}\p{N}\s()[\]\uFF08\uFF09\uFF3B\uFF3D\u3010\u3011\u3014\u3015]/gu,
        " ",
      )
      .trim(),
    r = T(e),
    a = [
      [
        "done",
        () =>
          t === "done" ||
          /^\P{L}*(\u5B8C\u4E86(\u3057\u307E\u3057\u305F)?|\u5B8C\u6210\u4E86?|\uC644\uB8CC\uB428?)\P{L}*$/u.test(
            e,
          ),
      ],
      [
        "meta_text",
        () =>
          o === "nothing found" ||
          o.startsWith("nothing to suggest") ||
          o.startsWith("no suggestion") ||
          /\bsilence is\b|\bstay(s|ing)? silent\b/.test(o) ||
          /^\W*silence\W*$/.test(o) ||
          /^\P{L}*(\u6C88\u9ED9|\u6C89\u9ED8|\u9759\u9ED8|\uCE68\uBB35|\u63D0\u6848(\u306A\u3057|\u306F\u3042\u308A\u307E\u305B\u3093)|\u7279\u306B(\u306A\u3057|\u3042\u308A\u307E\u305B\u3093)|[\u65E0\u6CA1\u6C92]\u6709?\u5EFA[\u8BAE\u8B70]|(\uC81C\uC548|\uD574\uB2F9)\s*\uC5C6\uC74C)\P{L}*$/u.test(
            o,
          ),
      ],
      [
        "meta_wrapped",
        () =>
          o === "" ||
          /^(\(.*\)|\[.*\]|\uFF08.*\uFF09|\uFF3B.*\uFF3D|\u3010.*\u3011|\u3014.*\u3015)$/.test(o),
      ],
      [
        "error_message",
        () =>
          t.startsWith("api error:") ||
          t.startsWith("prompt is too long") ||
          t.startsWith("request timed out") ||
          t.startsWith("invalid api key") ||
          t.startsWith("image was too large"),
      ],
      ["prefixed_label", () => /^\w+:\s/.test(e)],
      [
        "too_few_words",
        () => {
          if (r >= 2) return !1;
          if (e.startsWith("/")) return !1;
          let u = C(e);
          if (u > 0) return u < 2;
          return !new Set([
            "yes",
            "yeah",
            "yep",
            "yea",
            "yup",
            "sure",
            "ok",
            "okay",
            "push",
            "commit",
            "deploy",
            "stop",
            "continue",
            "check",
            "exit",
            "quit",
            "no",
          ]).has(t);
        },
      ],
      ["too_many_words", () => r > 12],
      ["too_long", () => e.length >= 100],
      ["multiple_sentences", () => /[.!?]\s+[A-Z]|[\u3002\uFF01\uFF1F]\s*[\p{L}\p{N}]/u.test(e)],
      ["has_formatting", () => /[\n*]|\*\*/.test(e)],
      [
        "evaluative",
        () =>
          /thanks|thank you|looks good|sounds good|that works|that worked|that's all|nice|great|perfect|makes sense|awesome|excellent/.test(
            t,
          ) ||
          /^\P{L}*(\u3042\u308A\u304C\u3068\u3046(\u3054\u3056\u3044\u307E\u3059|\u3054\u3056\u3044\u307E\u3057\u305F)?|\u52A9\u304B\u308A\u307E\u3057\u305F|[\u8C22\u8B1D][\u8C22\u8B1D][\u4F60\u60A8]?|\u611F\u8C22[\u4F60\u60A8]?|\u611F\u8B1D\u3057\u307E\u3059|\uAC10\uC0AC\uD569\uB2C8\uB2E4|\uACE0\uB9C8\uC6CC\uC694?)(\P{L}|\u7684|$)/u.test(
            e,
          ) ||
          /(\u826F\u3055\u305D\u3046|\u3088\u3055\u305D\u3046|\u3044\u3044\u3067\u3059\u306D|\u770B\u8D77\u6765\u4E0D\u9519|\u592A\u597D\u4E86|\u5B8C\u74A7|\u5B8C\u7F8E|\uC88B\uB124\uC694)(\u3067\u3059|\u3067\u3059\u306D|\u3060\u306D)?\P{L}*$/u.test(
            e,
          ),
      ],
      [
        "claude_voice",
        () =>
          /^(let me|i'll|i've|i'm|i can|i would|i think|i notice|here's|here is|here are|that's|this is|this will|you can|you should|you could|sure,|of course|certainly|\u8BA9\u6211(?!\u4EEC)|\u6211\u6765|\u6211\u4F1A|\u6211\u5C06)/i.test(
            e,
          ),
      ],
    ];
  for (let [u, d] of a) if (d()) return (aG(u, n), !0);
  return !1;
}
function Ysl(e, n, t, o) {
  let r = Math.round((n.length / (e.length || 1)) * 100) / 100,
    a = n.toLowerCase() === e.toLowerCase(),
    u = Math.max(0, Date.now() - t);
  l("tengu_prompt_suggestion", {
    source: w("sdk"),
    outcome: w(a ? "accepted" : "ignored"),
    prompt_id: w("user_intent"),
    ...(o && { generationRequestId: Ce(o) }),
    ...(a && { timeToAcceptMs: u }),
    ...(!a && { timeToIgnoreMs: u }),
    similarity: r,
  });
}
function aG(e, n, t) {
  l("tengu_prompt_suggestion", {
    ...(n && { source: p(n) }),
    outcome: w("suppressed"),
    reason: p(e),
    ...(t?.cacheColdBy && { cacheColdBy: p(t.cacheColdBy) }),
    prompt_id: w("user_intent"),
  });
}
export { ays, iPt, Xfr, rCi, Jfr, Yfn, sCi, qsl, Ysl, aG };
