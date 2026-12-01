// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Sm } from "/$bunfs/root/chunk-dp4gr656.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { b2a } from "/$bunfs/root/chunk-16659z4r.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { hu } from "/$bunfs/root/chunk-km97xqf9.js";
import { wS } from "/$bunfs/root/chunk-dbp7h2th.js";
import { qA } from "/$bunfs/root/chunk-51v8sggp.js";
import { qO } from "/$bunfs/root/chunk-t7bdwc06.js";
import { tr } from "/$bunfs/root/chunk-w7t30t52.js";
import { gJ, $g } from "/$bunfs/root/chunk-80fdvzwc.js";
import { FF } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { Upe } from "/$bunfs/root/chunk-qd8edq90.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var k = "tengu_tranquil_fern";
function _() {
  return Vt(k, !0);
}
var T = f(() => u({ id: o().regex($r) }));
function kRi() {
  return { source: "none", trustedMode: void 0, recordedMode: "absent" };
}
function Yal(e) {
  if (e.source !== "none") return "restored";
  return (e.recordedMode === "plan" || e.transcriptOpen === !0) && e.trustedMode !== "plan"
    ? "declined"
    : "none";
}
function R(e) {
  if (e === void 0 || e === null) return "absent";
  return (typeof e === "string" && wS(e)) || "invalid";
}
function x(e) {
  return { ...FF(e.mode, "plan", e), mode: "plan" };
}
function y(e) {
  return { ...e, toolPermissionContext: x(e.toolPermissionContext) };
}
function E(e) {
  return _() && e.mode !== "plan" && !0 && Upe.isEnabled() && !tr(e, Upe);
}
function bMd(e, n, { forkSession: s, transcript: i } = {}) {
  if (((n.recordedMode = R(e?.worker_permission_mode)), n.recordedMode === "invalid"))
    t("[planModeResume] ignoring unrecognized internal_metadata.worker_permission_mode", {
      level: "warn",
    });
  if (n.recordedMode === "plan" && i && _()) n.recordTranscriptState = Zpr(i);
  return (r) => {
    if (((n.trustedMode ??= r.toolPermissionContext.mode), n.recordedMode !== "plan" || s))
      return r;
    let d = r;
    if (E(r.toolPermissionContext)) {
      if (
        ((n.source = "internal"),
        t(
          `[planModeResume] re-entering plan mode from the prior worker's record (was ${r.toolPermissionContext.mode})`,
        ),
        (d = y(r)),
        e?.plan_entered_by === "model" && r.toolPermissionContext.mode === "auto")
      )
        d = { ...d, toolPermissionContext: { ...d.toolPermissionContext, planEnteredBy: "model" } };
    }
    let m = T().safeParse(e?.plan_doc);
    return d.toolPermissionContext.mode === "plan" && m.success && _()
      ? {
          ...d,
          toolPermissionContext: {
            ...d.toolPermissionContext,
            planDoc: { id: m.data.id, title: void 0 },
          },
        }
      : d;
  };
}
function vRi(e, n, { planModeOnResume: s, restored: i, restartedWorker: r }) {
  if (r && !b(i)) return;
  e.enableWorkerPermissionModeRecord(), kMd(e, n, { planModeOnResume: s, restored: i });
}
function b(e) {
  return Boolean(e?.external || e?.internal);
}
function kMd(e, { mode: n, planEnteredBy: s }, { planModeOnResume: i, restored: r }) {
  if (i === void 0 || !b(r)) return;
  e.notifyInternalMetadataChanged({
    worker_permission_mode: hu(n),
    ...((n !== "plan" || r?.internal?.worker_permission_mode !== "plan") && { plan_doc: null }),
    plan_entered_by: n === "plan" && s === "model" ? "model" : null,
  });
}
function Xal(e, n, s, i) {
  let r =
    i &&
    n.source === "none" &&
    (n.recordedMode === "absent" || n.recordedMode === "invalid") &&
    _() &&
    Zpr(e) === "open";
  if (r) n.transcriptOpen = !0;
  s((d) => {
    if (
      ((n.trustedMode ??= d.toolPermissionContext.mode),
      !r || d.toolPermissionContext.mode === "plan" || tr(d.toolPermissionContext, Upe))
    )
      return d;
    return (
      (n.source = "transcript"),
      t(
        `[planModeResume] re-entering plan mode from the transcript's open plan segment (was ${d.toolPermissionContext.mode})`,
      ),
      y(d)
    );
  });
}
function ERi(e, n, s) {
  if (n.mode === "plan" || Zpr(e) !== "open") return !1;
  return !s || !_() || Boolean(tr(n, Upe));
}
function Zpr(e) {
  let n = `<${Sm}>/plan</${Sm}>`,
    s = new Set(),
    i = new Set(),
    r = O(e),
    d = !1,
    m = () => (d ? "none" : "open");
  for (let S = e.length - 1; S >= 0; S--) {
    let M = e[S];
    if (M.type === "attachment") {
      let P = M.attachment.type;
      if (P === "plan_mode" || P === "plan_mode_reentry") return m();
      if (P === "plan_mode_exit") return "exited";
    } else if (M.type === "assistant" && Array.isArray(M.message.content)) {
      let P = M.message.content;
      for (let g of P.toReversed()) {
        if (g.type !== "tool_use") continue;
        if (g.name === Nl && i.has(g.id) && !s.has(g.id) && !r.has(g.id)) return "exited";
        if (g.name === qO && i.has(g.id) && (!s.has(g.id) || r.has(g.id))) return m();
      }
    } else if (M.type === "user" && gJ(M)) {
      let P = M.message.content;
      if (Array.isArray(P)) {
        for (let g of P)
          if (g.type === "tool_result") (g.is_error || h(M, g.content) ? s : i).add(g.tool_use_id);
      }
    } else if (M.type === "user") {
      if ($g(M)?.trimStart().startsWith(n)) return m();
      if (M.permissionMode === "plan") return m();
      if (M.permissionMode !== void 0 && !M.isMeta && qA(M.origin)) d = !0;
    }
  }
  return "none";
}
function O(e) {
  let n = new Set(),
    s = new Set();
  for (let i of e) {
    if (i.type !== "assistant" || !Array.isArray(i.message.content)) continue;
    for (let r of i.message.content) {
      if (r.type !== "tool_use") continue;
      if (n.has(r.id)) s.add(r.id);
      else n.add(r.id);
    }
  }
  return s;
}
function h(e, n) {
  let s = e.toolUseResult;
  if (De(s) && s.awaitingLeaderApproval === !0) return !0;
  return typeof n === "string" && n.startsWith("Your plan has been submitted to the team lead");
}
function emr({ sdkUrl: e, permissionModeSuppliedOnInvocation: n, forkSession: s }) {
  if (!Upe.isEnabled() || s) return !1;
  return !!e || b2a() || n === !1;
}
function TRi(e, n, s) {
  let i = kRi();
  return (
    Xal(e, i, s, emr(n)),
    ARi(i, { lane: n.sdkUrl ? "sdk_url" : "print", hadExternal: !1, hadInternal: !1 }),
    Yal(i)
  );
}
function l_s(e, n, { lane: s, forkSession: i, transcript: r }) {
  let d = kRi();
  if ((n(bMd(e?.internal, d, { forkSession: i, transcript: r?.messages })), r))
    Xal(r.sourceRows, d, n, r.sourceAllowed);
  return (ARi(d, { lane: s, hadExternal: !!e?.external, hadInternal: !!e?.internal }), Yal(d));
}
function CWd(
  e,
  { storedPermissionMode: n, messages: s, forkSession: i, startupModePinned: r, lane: d },
) {
  let m = kRi();
  if (((m.trustedMode = e.mode), (m.recordedMode = R(n)), !r && !i && E(e))) {
    if (m.recordedMode === "plan") {
      if (((m.recordTranscriptState = Zpr(s)), m.recordTranscriptState !== "exited"))
        m.source = "stored";
    } else if ((m.recordedMode === "absent" || m.recordedMode === "invalid") && Zpr(s) === "open")
      (m.transcriptOpen = !0), (m.source = "transcript");
  }
  if ((ARi(m, { lane: d, hadExternal: !1, hadInternal: !1 }), m.source === "none")) return;
  return (
    t(`[planModeResume] re-entering plan mode on resume (source: ${m.source}, was ${e.mode})`), x(e)
  );
}
function ARi(e, { lane: n, hadExternal: s, hadInternal: i }) {
  let r = e.source === "none" ? e.trustedMode : "plan";
  if (
    (l("tengu_worker_permission_mode_restore", {
      source: p(e.source),
      lane: p(n),
      trusted_mode: me(e.trustedMode),
      recorded_mode: p(e.recordedMode),
      target_mode: me(r),
      had_external: s,
      had_internal: i,
      guard_enabled: _(),
      ...(e.recordTranscriptState && { record_transcript_state: p(e.recordTranscriptState) }),
      ...(e.transcriptOpen && { transcript_open: !0 }),
    }),
    n === "print" && b2a())
  ) {
    if (e.source === "transcript") c("resume_plan_on_host_record");
    else if (e.transcriptOpen && e.trustedMode !== "plan")
      a("resume_plan_on_host_record", "exit_plan_mode_denied");
  }
}
export { kRi, Yal, bMd, vRi, kMd, Xal, ERi, Zpr, emr, TRi, l_s, CWd, ARi };
