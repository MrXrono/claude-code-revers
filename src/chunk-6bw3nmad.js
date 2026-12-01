// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t, vb, ts, di, OV } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { GB } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Nte, vxe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { sje, MIt, EDo, VE } from "/$bunfs/root/chunk-80fdvzwc.js";
import { h4 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import {
  Kys,
  Vys,
  wko,
  qys,
  Upt,
  Yys,
  Xys,
  apn,
  Aal,
  Cal,
  Ral,
  Jys,
  i4e,
  uRi,
  Qys,
  Wpr,
  g8,
  pGn,
  Gpr,
} from "/$bunfs/root/chunk-s334373v.js";
import {
  pZe,
  Dbo,
  Lbo,
  UWn,
  Ppt,
  t4e,
  CAi,
  fDe,
  BWn,
  mZe,
  Pfr,
  DAe,
  jgs,
  jWn,
} from "/$bunfs/root/chunk-t2bn4b7v.js";
import { HAe, wZe } from "/$bunfs/root/chunk-qxe85wdn.js";
import { WPn } from "/$bunfs/root/chunk-n9axns93.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
var H = 65536;
function J(e) {
  return Buffer.byteLength(ts(ts(e)).slice(1, -1));
}
function q(e) {
  let a = ts(e).slice(1, -1);
  return Buffer.byteLength(ts(a).slice(1, -1));
}
function K(e, a, d) {
  let { start: o, keptBytes: r, oversized: g } = jgs(a, d),
    b = e.slice(o);
  return { transcript: g.size === 0 ? b : b.filter((T, _) => !g.has(o + _)), keptBytes: r };
}
function Srl(e) {
  using a = vb`fitTranscriptAloneToBudget(${e.length})`;
  let { transcript: d } = K(
    e,
    e.map((o) => J(o) + 1),
    mZe - H,
  );
  return d.length === 0 || d.length === e.length ? null : d;
}
function N(e) {
  let a = Pfr(e);
  if (a <= mZe) return { payload: e, trim: null };
  using d = vb`fitFeedbackPayloadToBudget(${a})`;
  let o = a - (mZe - H),
    r = e.transcript.map((h) => J(h) + 1),
    g = r.reduce((h, R) => h + R, 0),
    b = e.rawTranscriptJsonl === void 0 ? 0 : q(e.rawTranscriptJsonl),
    T = o <= g ? g - o : Math.max(0, g - Math.max(0, o - b)),
    { transcript: _, keptBytes: M } = K(e.transcript, r, T),
    y = o - (g - M),
    n = e.rawTranscriptJsonl,
    k = n === void 0 ? "absent" : "untouched";
  if (y > 0 && n !== void 0) {
    let h = b - y;
    if (h <= 0) (n = void 0), (k = "omitted");
    else {
      let R = n.split(`
`),
        x = R.map((C) =>
          q(
            C +
              `
`,
          ),
        ),
        { start: I, oversized: E } = jgs(x, h),
        f = R.slice(I),
        D = (E.size === 0 ? f : f.filter((C, u) => !E.has(I + u))).join(`
`);
      if (D === "") (n = void 0), (k = "omitted");
      else (n = D), (k = "reduced");
    }
  }
  let S = {
      keptMessageCount: _.length,
      totalMessageCount: e.transcript.length,
      rawTail: k,
      rawTailKeptBytes: n === void 0 ? 0 : Buffer.byteLength(n),
    },
    v = Mfn(S);
  if (v === null) return { payload: e, trim: null };
  let { rawTranscriptJsonl: F, ...O } = e,
    i = {
      ...O,
      message_count: _.length,
      description: `${e.description}
${v}`,
      transcript: _,
      ...(n !== void 0 && { rawTranscriptJsonl: n }),
    },
    A = Pfr(i);
  if (A > mZe)
    t(`fitFeedbackPayloadToBudget: still ${A} bytes after trim (budget ${mZe})`, {
      level: "error",
    });
  return { payload: i, trim: S };
}
function Mfn(e) {
  let a = [];
  if (e.keptMessageCount < e.totalMessageCount)
    a.push(
      `kept ${e.keptMessageCount} of ${e.totalMessageCount} transcript messages (newest kept first)`,
    );
  if (e.rawTail === "reduced")
    a.push(
      `kept ${Math.max(1, Math.round(e.rawTailKeptBytes / 1024))} KiB of the raw session log (newest kept first)`,
    );
  else if (e.rawTail === "omitted") a.push("omitted the raw session log");
  if (e.subagentTranscriptsOmitted) a.push("omitted the sub-agent transcripts");
  if (a.length === 0) return null;
  return `transcript_truncated: ${a.join("; ")} (trimmed client-side to fit the upload size limit)`;
}
function Y(e, a = "panel") {
  let d = apn(e.request_ids),
    o = Xys(e.area),
    r = Aal(e.failure_mode),
    g = Cal(e.task_category),
    b = Jys(e.effort),
    T = Ral(e.thinking_type),
    _ = i4e(e.thinking_budget),
    M = i4e(e.message_count),
    y = i4e(e.assistant_turn_count),
    n = i4e(e.subagent_count);
  return [
    `[${e.type}] ${wko(e.title)}`,
    "",
    qys(e.details),
    "",
    "---",
    `${e.trigger === "model_judgment" ? "Drafted by Claude via the SendFeedback tool" : "Drafted by a Claude Code mod"}; ${a === "card_send_as_is" ? "approved by the user from the above-prompt card without full review." : "reviewed and approved by the user before sending."}`,
    `trigger: ${e.trigger}`,
    ...(o !== void 0 ? [`area: ${o}`] : []),
    ...(r !== void 0 ? [`failure_mode: ${r}`] : []),
    ...(g !== void 0 ? [`task_category: ${g}`] : []),
    `draft_id: ${e.draft_id}`,
    `drafted_at: ${e.created_at}`,
    `source_session_id: ${e.source_session_id}`,
    `model: ${Yys(e.model)}`,
    `cli_version: ${Upt(e.cli_version, Kys)}`,
    `os: ${Upt(e.os, Vys)}`,
    ...(b !== void 0 ? [`effort: ${b}`] : []),
    ...(T !== void 0 ? [`thinking: ${T}${_ !== void 0 ? ` (budget ${_})` : ""}`] : []),
    ...(y !== void 0
      ? [
          `turns: ${y} assistant${M !== void 0 ? ` / ${M} messages` : ""}${n !== void 0 && n > 0 ? `, ${n} ${P(n, "subagent")}` : ""}`,
        ]
      : []),
    ...(d.length > 0 ? [`request_ids: ${d.join(", ")}`] : []),
  ].join(`
`);
}
function V(e) {
  let a = [];
  using d = vb`parseDraftTranscriptMessages(${e.length})`;
  for (let o of e.split(`
`)) {
    if (!o) continue;
    let r;
    try {
      r = di(o);
    } catch {
      continue;
    }
    if (typeof r !== "object" || r === null) continue;
    if (r.type !== "user" && r.type !== "assistant") continue;
    if (
      typeof r.uuid !== "string" ||
      typeof r.timestamp !== "string" ||
      r.isSidechain === !0 ||
      !r.message
    )
      continue;
    a.push(
      r.type === "user"
        ? {
            type: "user",
            uuid: r.uuid,
            timestamp: r.timestamp,
            message: r.message,
            ...(r.isMeta === !0 && { isMeta: !0 }),
            ...(r.toolUseResult !== void 0 && { toolUseResult: r.toolUseResult }),
            ...(r.isCompactSummary === !0 && { isCompactSummary: !0 }),
            ...(r.repeatsCompactSummary === !0 && { repeatsCompactSummary: !0 }),
          }
        : {
            type: "assistant",
            uuid: r.uuid,
            timestamp: r.timestamp,
            message: r.message,
            requestId: r.requestId,
          },
    );
  }
  return a;
}
var G = "Feedback payload too large. Try again without the transcript, or shorten the details.";
async function Dfn({
  draft: e,
  includeTranscript: a,
  currentSessionMessages: d,
  surface: o = "cli",
  via: r = "panel",
  signal: g,
  storageV5: b,
  credentials: T,
  host: _,
}) {
  let M = fDe();
  if (M.kind === "bundle" && M.cause === "hybrid_organization") return { success: !1, error: CAi };
  let y = e.source_session_id === B(),
    n = [],
    k;
  if (a && e.transcript_ref) {
    let f = await uRi(e);
    if (y) {
      if (((n = VE(HAe(d, { host: _ }))), f !== null))
        try {
          let { content: z, bytesRead: D, bytesTotal: C } = await OV(f, BWn),
            u = z;
          if (D < C)
            u = u.slice(
              u.indexOf(`
`) + 1,
            );
          if (sje(u))
            t(
              "rawTranscriptJsonl withheld from feedback draft submit: contains_3p_transcript_markers",
            );
          else {
            let L = await Ppt(d, f, Yp());
            k = wZe(t4e(u, L), { host: _ }).jsonl;
          }
        } catch {}
    } else if (f !== null)
      try {
        let { content: z, bytesRead: D, bytesTotal: C } = await OV(f, BWn),
          u = z;
        if (D < C)
          u = u.slice(
            u.indexOf(`
`) + 1,
          );
        if (!Qys(u, e))
          t("draft transcript withheld from feedback submit: identity_not_corroborated");
        else if (D < C)
          t("draft transcript withheld from feedback submit: too_large_to_check_account");
        else if (
          !EDo(
            u.split(`
`),
          )
        )
          t("draft transcript withheld from feedback submit: not_recorded_by_current_account");
        else {
          let L = V(u),
            j = !h4("own_account", WPn(u));
          if (MIt(L) || j)
            t("draft transcript withheld from feedback submit: contains_3p_transcript_markers");
          else n = HAe(L, { host: void 0 });
          if (sje(u) || j)
            t(
              "rawTranscriptJsonl withheld from feedback draft submit: contains_3p_transcript_markers",
            );
          else {
            let W = await Ppt([], f);
            k = wZe(t4e(u, W), { host: void 0 }).jsonl;
          }
        }
      } catch {}
  }
  let S = apn(e.request_ids).at(-1) ?? null,
    v = {
      latestAssistantMessageId: S,
      latestAssistantAPIMessageId: null,
      lastInterruptedAssistantAPIMessageId: null,
      message_count: n.length,
      datetime: new Date().toISOString(),
      description: Y(e, r),
      surface: o,
      platform: s.platform,
      gitRepo: !1,
      commitSha: null,
      version: e.cli_version,
      transcript: n,
      ...(k && { rawTranscriptJsonl: k }),
    },
    { payload: F, trim: O } = N(v);
  await g8();
  let i = await jWn(F, g, void 0, T);
  if (i.success) {
    try {
      await Wpr(e.draft_id, b);
    } catch (f) {
      t(
        `feedbackDrafts: post-submit draft delete failed: ${f instanceof Error ? f.name : "unknown"}`,
        { level: "error" },
      ),
        l("tengu_feedback_draft_delete_failed", { phase: w("post_submit") });
    }
    if (y) Gpr();
    if (r !== "card_send_as_is") pGn(e.draft_id);
    return (
      l("tengu_feedback_draft_submitted", {
        type: p(e.type),
        trigger: p(e.trigger),
        failure_mode: me(e.failure_mode),
        task_category: me(e.task_category),
        transcript_included:
          F.transcript.length > 0 || F.rawTranscriptJsonl ? w("true") : w("false"),
        transcript_trimmed: O !== null ? w("true") : w("false"),
        transcript_requested: a ? w("true") : w("false"),
        transcript_available: e.transcriptAvailable ? w("true") : w("false"),
        from_this_session: y ? w("true") : w("false"),
        feedback_id: Ce(i.feedbackId),
        last_request_id: Ce(S),
      }),
      c("feedback_draft_submit"),
      { success: !0, feedbackId: i.feedbackId }
    );
  }
  let A = Ce(i.requestId);
  m("feedback_draft_submit", i.failureReason ?? "network_error", {
    from_this_session: y ? w("true") : w("false"),
    ...(i.statusCode !== void 0 && { http_status: i.statusCode }),
    ...(A !== void 0 && { requestId: A }),
  });
  let h = Dbo(i);
  if (h !== void 0) return { success: !1, error: h, orgRefusalReason: pZe(i) };
  if (i.failureReason === "auth_error")
    return {
      success: !1,
      error:
        (!GB().error && DAe()) || "Couldn't send feedback: not signed in. Run /login, then retry.",
    };
  if (i.payloadTooLarge) return { success: !1, error: G };
  if (i.failureReason === "policy_blocked")
    return {
      success: !1,
      error: Nte() ?? DAe() ?? "Feedback is disabled by your organization's policy.",
      ...(vxe() && { orgRefusalReason: pZe({ refusal: { kind: "org", serverMessage: void 0 } }) }),
    };
  let R = Lbo(i);
  if (R !== void 0) return { success: !1, error: `${R} The draft is still queued.` };
  let x =
      UWn(i) ??
      (i.failureReason === "timeout" ? " (request timed out)" : " (couldn't reach the service)"),
    I = F.transcript.length > 0 || Boolean(F.rawTranscriptJsonl),
    E =
      i.refusal?.kind === "other"
        ? ""
        : i.failureReason === "timeout" && I
          ? " Try again later, or send it without the transcript."
          : " Try again later.";
  return { success: !1, error: `Couldn't send feedback${x}. The draft is still queued.${E}` };
}
async function Rbo(e, a, d) {
  let o = await Wpr(e.draft_id, d);
  if ((pGn(e.draft_id), !o)) return;
  if (e.source_session_id === B()) Gpr();
  l("tengu_feedback_draft_discarded", {
    type: p(e.type),
    trigger: p(e.trigger),
    discarded_via: p(a),
  });
}
export { Srl, Mfn, Dfn, Rbo };
