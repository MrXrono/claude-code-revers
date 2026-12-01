// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mr, cA } from "/$bunfs/root/chunk-09sg9z2y.js";
import { d, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { V2 } from "/$bunfs/root/chunk-cqfv5tqt.js";
function yol(e, n, r) {
  return e !== void 0 &&
    e.prompt !== null &&
    r.stdin &&
    r.stdout &&
    (n.outputFormat === void 0 || n.outputFormat === "text") &&
    n.sdkUrl === void 0 &&
    n.jsonSchema === void 0 &&
    !n.includePartialMessages &&
    !n.replayUserMessages &&
    n.maxTurns === void 0 &&
    n.maxBudgetUsd === void 0 &&
    n.resumeSessionAt === void 0 &&
    n.resumeDropsTurn === void 0 &&
    n.rewindFiles === void 0
    ? { open: e.open, prompt: e.prompt }
    : void 0;
}
var Sbo = "Can't open \u2014 this session is running in another terminal",
  l = 60,
  m = /["\u02BA\u02EE\u05F4\u201C-\u201F\u2033\u2036\u301D-\u301F\uFF02]/g;
function CWn(e) {
  let n = cA(mr(e)).replace(m, "'");
  return `"${Ot(n, l)}"`;
}
function OAe({ title: e, holder: n, canFork: r, handoff: a }) {
  let { jobId: s } = n,
    o = e ? CWn(e) : "That session",
    u = s
      ? `Run \`claude attach ${s}\` to open it, or \`claude stop ${s}\` first to resume it here.`
      : "Run `claude agents` to find it and open it, or stop it there first to resume it here.",
    c = r ? " Add --fork-session to branch off a copy instead." : "";
  return `${o} is running in the background${s ? ` (${s})` : ""}.${Qhs(a)} ${u}${c}`;
}
async function vle(e, n) {
  let r = (await BKt(e)).find((s) => s.kind !== "interactive");
  if (!r) return null;
  let a = r.jobId !== void 0 && V2.test(r.jobId) && (await p(r.jobId, e, n)) ? r.jobId : void 0;
  return { kind: r.kind, jobId: a };
}
async function p(e, n, r) {
  try {
    let { getJobDir: a, readJobState: s } = await import("/$bunfs/root/chunk-y49ctmgt.js"),
      o = await s(a(e), r),
      u = n.toLowerCase();
    return (
      o !== null && (o.sessionId.toLowerCase() === u || o.resumeSessionId?.toLowerCase() === u)
    );
  } catch (a) {
    if (_n(a)) t(`[resume] job state unreadable: ${d(a)}`, { level: "warn" });
    else i(a);
    return !1;
  }
}
async function BKt(e, n) {
  let r = n?.rejectUnreadable
      ? await (await import("/$bunfs/root/chunk-y9e42xht.js")).listAllLiveSessions(void 0, {
          rejectUnreadable: !0,
        })
      : await import("/$bunfs/root/chunk-y9e42xht.js")
          .then((o) => o.listAllLiveSessions())
          .catch(() => []),
    a = e.toLowerCase(),
    s = [];
  for (let o of r) {
    if (o.sessionId?.toLowerCase() !== a || o.pid === process.pid || !o.kind) continue;
    if (o.kind === "interactive" && o.parkedJobId !== void 0) continue;
    s.push({ kind: o.kind, jobId: o.jobId });
  }
  return s;
}
function Qhs(e) {
  switch (e?.reason) {
    case void 0:
    case "not_openable":
      return "";
    case "prompt_undelivered":
      return {
        queued: " Your prompt was saved and will be sent to it when you next restart it.",
        unconfirmed: ` Your prompt may not have reached it: ${e.detail}.`,
        failed: ` Your prompt was not sent to it: ${e.detail}.`,
      }[e.delivery];
    case "open_failed":
      return e.promptSent
        ? ` Your prompt was sent to it, but it could not be opened here: ${e.detail}.`
        : ` It could not be opened here: ${e.detail}.`;
  }
}
export { yol, Sbo, CWn, OAe, vle, BKt, Qhs };
