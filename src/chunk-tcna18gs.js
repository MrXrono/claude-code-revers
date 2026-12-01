// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Kz } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { dM } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { lX } from "/$bunfs/root/chunk-2an4mg8z.js";
import { bZ, iF } from "/$bunfs/root/chunk-xs6bnakv.js";
import { CL, S4r, w4r } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Wc } from "/$bunfs/root/chunk-abj28dzx.js";
import { X5r, T7s, J5r } from "/$bunfs/root/chunk-v2370tgk.js";
import { C5 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { LO } from "/$bunfs/root/chunk-a52n9wh5.js";
import { GX } from "/$bunfs/root/chunk-y60xka6n.js";
import { e2n, i_r, d_r, c_r, u_r } from "/$bunfs/root/chunk-bdzzvchq.js";
import { are } from "/$bunfs/root/chunk-svfrkjwb.js";
import { RR } from "/$bunfs/root/chunk-806ccjhe.js";
import { randomUUID as O } from "crypto";
var m = 1e5,
  C = 4000;
function L(t) {
  let e = t
    .replace(/[\r\n\v\f\x1c\x1d\x1e\u0085\u2028\u2029]+/g, " ")
    .replaceAll("remote-workflow:", "remote-workflow;");
  if (e.length > C) e = `${ne(e, C)}\u2026[truncated]`;
  return e;
}
function bTo(t, e) {
  return `remote-workflow: error[${t}]: ${L(e)}`;
}
function g(t) {
  let e = y(t)?.replace(/[\x7f-\x9f\u2028\u2029]/g, Kz);
  if (e === void 0 || e.length > m) return e;
  let a = GX(e),
    u = "",
    c = 0;
  for (let f of e) {
    let n = a.startsWith(f, c);
    (u += n ? f : Kz(f)), (c += n ? f.length : 4);
  }
  return c === a.length ? u : e;
}
function R() {
  let t = Wc();
  if (t === void 0) return T7s();
  return Object.keys(t).some(
    (e) => e.toUpperCase() === "CLAUDE_CODE_DISABLE_WORKFLOWS" && Le(t[e]),
  );
}
function x() {
  return bZ().some(
    (t) =>
      t.disableWorkflows === !0 ||
      Object.entries(t.env ?? {}).some(
        ([e, a]) => e.toUpperCase() === "CLAUDE_CODE_DISABLE_WORKFLOWS" && Le(a),
      ),
  );
}
var I =
    "Code review did not run: workflows are turned off in this machine's managed settings (`disableWorkflows`, or `CLAUDE_CODE_DISABLE_WORKFLOWS` in its `env` block). Ask this machine's administrator to allow it.",
  M =
    "Code review did not run: this machine's managed settings could not be read, so whether its administrator turned workflows off is not known. Ask this machine's administrator to fix them.";
function v() {
  if (x()) return I;
  return iF() ? M : null;
}
function kmn(t) {
  if (R())
    return "dynamic workflows are disabled for this session (the environment variable `CLAUDE_CODE_DISABLE_WORKFLOWS` was set when Claude Code started).";
  let e = t?.serverAuthoredCarrier === !0;
  if (e && t?.eventSessionOrigin === "review") return v();
  if (X5r())
    return T7s()
      ? "dynamic workflows are disabled for this session (the environment variable `CLAUDE_CODE_DISABLE_WORKFLOWS`, set after Claude Code started, for example by a settings `env` block)."
      : "dynamic workflows are disabled for this session (the `disableWorkflows` setting).";
  if (e && t?.eventSessionOrigin === void 0 && lX()) return v();
  if (!J5r())
    return "dynamic workflows are disabled for this session (org policy `allow_workflows`).";
  return null;
}
async function s_r({
  script: t,
  args: e,
  telemetrySource: a,
  serverAuthoredCarrier: u = !1,
  eventSessionOrigin: c,
  context: f,
}) {
  let n = (s, r) => ({ ok: !1, layer: s, line: bTo(s, r) }),
    S = kmn({ serverAuthoredCarrier: u, eventSessionOrigin: c });
  if (S) return n("policy-gate", S);
  let k = u ? S4r : CL;
  if (t.length > k) return n("script-too-large", `workflow script exceeds ${k} bytes.`);
  if (!dM(t)) return n("control-chars", "workflow script contains disallowed control characters.");
  let i = LO(t, { maxBytes: k });
  if ("error" in i) return n("meta-parse", `invalid workflow script: ${i.error}`);
  if (i_r(i.scriptBody))
    return n(
      "nondeterminism",
      "workflow scripts must be deterministic: Date.now()/Math.random()/new Date() are unavailable (breaks resume). Stamp results after the workflow returns, or pass timestamps via args.",
    );
  let h = e2n(i.scriptBody);
  if (!h.ok) return n("compile", `workflow script compile failed: ${h.error}`);
  let d = `wf_${O().slice(0, 12)}`,
    W = RR("local_workflow"),
    A = w4r(i.meta.name, d, t, f.storageV5),
    D = d_r(i.meta.name, void 0, !1),
    b = c_r(i.meta.description, void 0, !1);
  l("tengu_workflow_launched", {
    invocation_mode: p(a),
    workflow_source: p(a),
    phase_count: i.meta.phases?.length ?? 0,
    launched_from_subagent: !1,
    has_args: e != null,
    is_resume: !1,
    script_size_chars: t.length,
  });
  let o = await new Promise((s) => {
    u_r({
      taskId: W,
      workflowRunId: d,
      script: t,
      scriptPath: A,
      args: e,
      meta: i.meta,
      vmScript: h.vmScript,
      toolUseContext: f,
      canUseTool: f.canUseTool ?? C5,
      toolUseId: void 0,
      transcriptDir: are(d),
      telemetry: { source: a, name: D, description: b, scriptIsVerbatimBuiltIn: !1 },
      isResume: !1,
      onSettled: s,
      suppressCompletionNotification: !0,
      withholdScriptFromSdkEvents: u,
    });
  });
  switch (o.status) {
    case "completed": {
      let s = {
          status: "completed",
          workflowName: i.meta.name,
          runId: d,
          agentCount: o.agentCount,
          durationMs: o.durationMs,
          failures: o.failures,
          result: o.result,
        },
        r = g(s);
      if (r === void 0 || r.length > m) {
        let E = r === void 0 ? "not serializable" : `${r.length} chars exceeds ${m}`,
          w = o.failures
            .slice(0, 20)
            .map((_) => (_.length > 500 ? `${ne(_, 500)}\u2026[truncated]` : _));
        if (o.failures.length > w.length)
          w.push(`\u2026and ${o.failures.length - w.length} more failures omitted`);
        if (((r = g({ ...s, failures: w })), r === void 0 || r.length > m))
          r = g({
            ...s,
            failures: [
              `<${o.failures.length} failures omitted: diagnostics never outrank the result payload>`,
            ],
          });
        if (r === void 0 || r.length > m)
          r = g({ ...s, failures: w, result: `<result omitted: ${E}>` });
        if (r === void 0 || r.length > m)
          r =
            g({
              status: "completed",
              workflowName: ne(String(i.meta.name), 200),
              runId: d,
              agentCount: o.agentCount,
              durationMs: o.durationMs,
              failures: [`<${o.failures.length} failures omitted: fallback exceeded ${m}>`],
              result: `<result omitted: ${E}>`,
            }) ?? '{"status":"completed"}';
      }
      return { ok: !0, line: `remote-workflow: ${r}`, workflowName: i.meta.name };
    }
    case "failed":
      return n(
        "workflow-failed",
        `workflow failed after ${o.durationMs}ms (${o.agentCount} agents): ${o.error}`,
      );
    case "killed":
      return n("killed", "workflow was aborted before completion.");
    case "adopted":
    case "unknown":
      return n("unexpected-state", `workflow ended in unexpected state '${o.status}'.`);
  }
}
export { bTo, kmn, s_r };
