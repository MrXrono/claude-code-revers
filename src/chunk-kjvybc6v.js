// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { SU } from "/$bunfs/root/chunk-09sg9z2y.js";
import { S, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ow } from "/$bunfs/root/chunk-x38cttzz.js";
import { Gbs } from "/$bunfs/root/chunk-kgetatjv.js";
import { px, cL, Be } from "/$bunfs/root/chunk-80fdvzwc.js";
function lmn() {
  let e = process.env.CLAUDE_CODE_ENABLE_AWAY_SUMMARY;
  if (ui(e)) return !1;
  if (Le(e)) return !0;
  if (ye()) return !1;
  if (xt()?.awaySummaryEnabled === !1) return !1;
  return !0;
}
function g() {
  let e = s.CLAUDE_CODE_ENABLE_REMOTE_RECAP;
  if (e !== void 0) return e;
  return S("tengu_harbor_moth", !1);
}
function zEo(e, n) {
  if (!n.onMetadataChanged) return;
  if (Zt() || !Gbs() || !g()) return;
  if (e.startedForTurnEnd) return;
  (e.startedForTurnEnd = !0), k(e, n);
}
function Opl(e) {
  e.startedForTurnEnd = !0;
}
function Ipl(e) {
  e.startedForTurnEnd = !1;
}
function tDi(e) {
  e.reset();
}
async function k(e, n) {
  e.inFlight?.abort();
  let r = new AbortController();
  e.inFlight = r;
  let o = await KEo(r.signal);
  if (r.signal.aborted) return;
  if (o.kind !== "ok") {
    if (o.kind !== "no-turn") m("ccr_recap_generate", o.kind);
    return;
  }
  if (n.getState() === "running") {
    t("[awaySummary] ccr recap dropped: new turn already running");
    return;
  }
  if ((n.notifyMetadataChanged({ recap: o.text }), o.capped)) a("ccr_recap_generate", "capped");
  else c("ccr_recap_generate");
}
var C =
    "The user stepped away and is coming back. Recap in under 40 words, 1-2 plain sentences, no markdown. Lead with the overall goal and current task, then the one next action. Skip root-cause narrative, fix internals, secondary to-dos, and em-dash tangents.",
  l = 400;
async function KEo(e, n) {
  let r = px();
  if (!r && n) {
    if (e.aborted) return { kind: "aborted" };
    try {
      r = await n();
    } catch (i) {
      return (t(`[awaySummary] fallback params rebuild failed: ${i}`), { kind: "failed" });
    }
    if (e.aborted) return { kind: "aborted" };
  }
  if (!r) return (t("[awaySummary] no CacheSafeParams saved, skipping"), { kind: "no-turn" });
  let o = new AbortController();
  e.addEventListener("abort", () => o.abort(), { once: !0 });
  try {
    let { messages: i } = await cL({
      promptMessages: [Be({ content: C })],
      cacheSafeParams: r,
      overrides: { abortController: o },
      canUseTool: async () => ({
        behavior: "deny",
        message: "Away summary cannot use tools",
        decisionReason: { type: "other", reason: "away_summary" },
      }),
      querySource: "away_summary",
      forkLabel: "away_summary",
      maxTurns: 1,
      skipCacheWrite: !0,
      skipTranscript: !0,
    });
    if (e.aborted) return { kind: "aborted" };
    let p = i.find((d) => d.type === "assistant" && d.isApiErrorMessage);
    if (p) return { kind: "api-error", text: y([p], !0) };
    let u = y(i, !1),
      f = u.length > l;
    if (f) {
      let d = SU(u, l);
      t(`[awaySummary] recap capped from ${u.length} to ${d.length} chars`), (u = d);
    }
    return u ? { kind: "ok", text: u, capped: f } : { kind: "failed" };
  } catch (i) {
    if (e.aborted) return { kind: "aborted" };
    return (t(`[awaySummary] generation failed: ${i}`), { kind: "failed" });
  }
}
function y(e, n) {
  return ow(
    e
      .flatMap((r) =>
        r.type === "assistant" && (n || !r.isApiErrorMessage) ? r.message.content : [],
      )
      .filter((r) => r.type === "text")
      .map((r) => ("text" in r ? r.text : ""))
      .join(""),
  ).trim();
}
export { lmn, zEo, Opl, Ipl, tDi, KEo };
