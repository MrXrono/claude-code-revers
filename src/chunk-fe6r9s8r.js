// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ac, P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Re, so, la, bf, Ic, sp, ms, qt, Bb } from "/$bunfs/root/chunk-262h6c8g.js";
import { Mrs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var R = [
  "manifest_invalid",
  "disabled_by_default",
  "identity_unverified",
  "archive_not_probed",
  "will_not_load",
];
function Dor(t) {
  let { approved: e, refused: r } = t;
  return [
    ...(r.length > 0
      ? [
          `A plugin's permission hook tried to allow ${r.length} ${P(r.length, "call")} that a deny rule blocks or that could not be checked against the deny rules, and the eval refused ${P(r.length, "it", "them")}: ${_(r)}`,
        ]
      : []),
    ...(e.length > 0
      ? [
          `A plugin's permission hook approved ${e.length} ${P(e.length, "call")} that would not otherwise have run: ${_(e)}`,
        ]
      : []),
  ];
}
function _(t) {
  let e = new Map();
  for (let r of t) e.set(r, (e.get(r) ?? 0) + 1);
  return Array.from(e, ([r, o]) => ho(o > 1 ? `${r} \xD7${o}` : r)).join(", ");
}
function g3a(t) {
  let e = 0,
    r = 0;
  for (let o of t) {
    if (o.with_only) continue;
    if (((r += o.weight), o.passed)) e += o.weight;
  }
  return r > 0 ? e / r : 0;
}
function Vmi(t) {
  if (t.length === 0) return { score: 0, passRate: 0 };
  let e = t.reduce((o, u) => o + u.score, 0) / t.length,
    r = U(t, (o) => o.score >= 1) / t.length;
  return { score: e, passRate: r };
}
function y3a(t) {
  let e = [],
    r = t.cases.map((n) => ({ ...n, name: ho(n.name) })),
    o = Math.max(4, ...r.map((n) => ie(n.name))),
    u = t.cases.some((n) => n.runs_without !== void 0);
  if (u)
    e.push(
      a("CASE", o) +
        "  " +
        a("WITH", 6) +
        a("W/OUT", 6) +
        a("\u0394", 7) +
        a("RUNS", 5) +
        a("COST", 8) +
        "NOTES",
    );
  else
    e.push(
      a("CASE", o) + "  " + a("SCORE", 6) + a("PASS%", 6) + a("RUNS", 5) + a("COST", 8) + "NOTES",
    );
  for (let n of r) {
    let c = n.runs.length + (n.runs_without?.length ?? 0),
      g =
        n.runs.reduce((l, i) => l + i.cost_usd, 0) +
        (n.runs_without?.reduce((l, i) => l + i.cost_usd, 0) ?? 0),
      p = x(n);
    if (u) {
      let { score_without: l, delta: i } = n;
      e.push(
        a(n.name, o) +
          "  " +
          a(n.score.toFixed(2), 6) +
          a(l !== void 0 ? l.toFixed(2) : "\u2014", 6) +
          a(i !== void 0 ? f(i) : "\u2014", 7) +
          a(String(c), 5) +
          a(`$${g.toFixed(2)}`, 8) +
          (p ?? ""),
      );
    } else
      e.push(
        a(n.name, o) +
          "  " +
          a(n.score.toFixed(2), 6) +
          a(`${Math.round(n.pass_rate * 100)}%`, 6) +
          a(String(n.runs.length), 5) +
          a(`$${g.toFixed(2)}`, 8) +
          (p ?? ""),
      );
  }
  e.push("");
  let d = t.partial ? ` \xB7 \u26A0 partial (${E[t.partial_reason ?? "interrupted"]})` : "";
  if (u) {
    let n = t.cases.filter((c) => c.delta !== void 0);
    if (n.length > 0) {
      let c = n.reduce((g, p) => g + (p.delta ?? 0), 0) / n.length;
      return (
        e.push(
          `${t.cases.length} case(s) \xB7 mean \u0394 ${f(c)} \xB7 ${t.duration_seconds}s \xB7 $${t.cost_usd.toFixed(2)}${d}`,
        ),
        e.join(`
`)
      );
    }
  }
  return (
    e.push(
      `${t.cases.length} case(s) \xB7 ${t.duration_seconds}s \xB7 $${t.cost_usd.toFixed(2)}${d}`,
    ),
    e.join(`
`)
  );
}
function f(t) {
  return `${t > 0 ? "+" : ""}${t.toFixed(2)}`;
}
function x(t) {
  let e = null;
  for (let r of t.runs) {
    for (let o of r.graders) if (!o.passed && (!e || o.weight > e.weight)) e = o;
    if (r.error) return ho(r.error);
  }
  if (e !== null) {
    let r = e.name,
      o = t.advisories?.find((d) => d.grader === r),
      u = t.runs.some((d) => d.graders.some((n) => n.name === r && n.passed));
    if (o !== void 0 && !u) return ho(o.text);
  }
  return e ? ho(`${e.name}: ${e.explanation}`) : null;
}
function a(t, e) {
  let r = ie(t);
  return r > e ? `${t} ` : t + Ac(" ", e - r);
}
function Sho(t, e, r, o, u, d) {
  let n = t.reduce(
    (c, { report: g }) =>
      c +
      g.runs.reduce((p, l) => p + l.cost_usd, 0) +
      (g.runs_without?.reduce((p, l) => p + l.cost_usd, 0) ?? 0),
    0,
  );
  return {
    schema_version: "1.0",
    claude_version: o,
    started_at: e.toISOString(),
    duration_seconds: Math.round((Date.now() - e.getTime()) / 1000),
    cost_usd: n,
    partial: r !== void 0,
    partial_reason: r,
    concurrency: d,
    plugins: u,
    cases: t.map((c) => c.report),
  };
}
var E = {
  interrupted: "interrupted",
  cost_ceiling: "cost ceiling hit",
  auth_failed: "stopped: authentication failed",
};
var w = 1;
function v() {
  return qt({
    score: so(),
    passed: la(),
    turns: so(),
    costUsd: so(),
    judgeCostUsd: so(),
    durationSeconds: so().optional(),
    startedAt: Re().optional(),
    error: Re().nullable(),
    tracePath: Re(),
    skippedPaidGraders: la(),
    aborted: qt({ server: Re(), tool: Re(), reason: Re() }).optional(),
    pluginHookApprovals: qt({ approved: ms(Re()), refused: ms(Re()) }).optional(),
    mocks: qt({
      servers: ms(
        qt({
          server: Re(),
          kind: bf(["shadow", "standalone"]),
          withheld: sp(!0).optional(),
          replayPinned: so().optional(),
          tools: ms(qt({ tool: Re(), responder: bf(["fixed", "agent"]) })),
        }),
      ),
      warnings: ms(Re()),
      calls: qt({
        total: so(),
        errors: so(),
        unmocked: ms(qt({ tool: Re(), count: so() })),
        costUsd: so().optional(),
        replay: qt({ hits: so(), misses: so() }).optional(),
      }),
    }).optional(),
    graders: ms(
      qt({
        name: Re(),
        passed: la(),
        weight: so(),
        explanation: Re(),
        withOnly: la(),
        scored: la().optional(),
        judgeVotes: ms(la()).optional(),
        evidence: Re().optional(),
      }),
    ),
  });
}
function k() {
  return qt({
    name: Re(),
    dir: Re(),
    source: Re(),
    promptMarkdown: Re(),
    model: Re().optional(),
    runsPerCase: so(),
    timeoutSeconds: so(),
    maxTurns: so(),
    graders: ms(
      qt({
        name: Re(),
        type: Re(),
        weight: so(),
        graderMarkdown: Re().optional(),
        config: Bb(Re(), Ic()),
      }),
    ),
    arms: qt({ with: ms(v()), without: ms(v()).optional() }),
    advisories: ms(Re()).optional(),
    aggregates: qt({
      score: so(),
      passRate: so(),
      scoreWithout: so().optional(),
      passRateWithout: so().optional(),
      delta: so().optional(),
    }),
  });
}
function _3a() {
  return A(bf(R).optional());
}
function A(t) {
  return qt({
    schemaVersion: sp(w),
    claudeVersion: Re(),
    startedAt: Re(),
    durationSeconds: so(),
    costUsd: so(),
    partial: la(),
    partialReason: bf(["cost_ceiling", "interrupted", "auth_failed"]).optional(),
    suite: qt({
      root: Re(),
      ablation: bf(["none", "with-without"]),
      modelOverride: Re().optional(),
      judgeModel: Re().optional(),
      caseFilter: Re().optional(),
      tagFilters: ms(Re()).optional(),
      threshold: so(),
      concurrency: so().int().positive().optional(),
      pluginId: Re().optional(),
      plugins: ms(qt({ name: Re(), version: Re().optional(), path: Re(), problem: t })),
    }),
    cases: ms(k()),
    aggregates: qt({
      casesTotal: so(),
      casesPassed: so(),
      overallScore: so(),
      overallPassRate: so(),
      meanDelta: so().optional(),
      pluginHookApprovalRuns: qt({ approved: so(), refused: so() }).optional(),
    }),
  });
}
var j = [
    "ablation",
    "aborted",
    "advisories",
    "aggregates",
    "approved",
    "arms",
    "calls",
    "caseFilter",
    "cases",
    "casesPassed",
    "casesTotal",
    "claudeVersion",
    "concurrency",
    "config",
    "costUsd",
    "count",
    "delta",
    "dir",
    "durationSeconds",
    "error",
    "errors",
    "evidence",
    "explanation",
    "graderMarkdown",
    "graders",
    "hits",
    "judgeCostUsd",
    "judgeModel",
    "judgeVotes",
    "kind",
    "maxTurns",
    "meanDelta",
    "misses",
    "mocks",
    "model",
    "modelOverride",
    "name",
    "overallPassRate",
    "overallScore",
    "partial",
    "partialReason",
    "passRate",
    "passRateWithout",
    "passed",
    "path",
    "pluginHookApprovalRuns",
    "pluginHookApprovals",
    "pluginId",
    "plugins",
    "problem",
    "promptMarkdown",
    "reason",
    "refused",
    "replay",
    "replayPinned",
    "responder",
    "root",
    "runsPerCase",
    "schemaVersion",
    "score",
    "scoreWithout",
    "scored",
    "server",
    "servers",
    "skippedPaidGraders",
    "source",
    "startedAt",
    "suite",
    "tagFilters",
    "threshold",
    "timeoutSeconds",
    "tool",
    "tools",
    "total",
    "tracePath",
    "turns",
    "type",
    "unmocked",
    "version",
    "warnings",
    "weight",
    "with",
    "withOnly",
    "withheld",
    "without",
  ],
  C = ["config"],
  K = Mrs(j),
  Y = new Set(C);
function y(t) {
  return {
    score: t.score,
    passed: t.score >= 1,
    turns: t.turns,
    costUsd: t.cost_usd,
    judgeCostUsd: t.judge_cost_usd,
    durationSeconds: t.duration_seconds,
    startedAt: t.started_at,
    error: t.error,
    tracePath: t.trace_path,
    skippedPaidGraders: t.skipped_paid_graders ?? !1,
    ...(t.aborted && { aborted: t.aborted }),
    ...(t.plugin_hook_approvals && { pluginHookApprovals: t.plugin_hook_approvals }),
    ...(t.mocks && { mocks: t.mocks }),
    graders: t.graders.map((e) => ({
      name: e.name,
      passed: e.passed,
      weight: e.weight,
      explanation: e.explanation,
      withOnly: e.with_only ?? !1,
      scored: e.scored ?? !(e.with_only ?? !1),
      judgeVotes: e.judge_votes,
      evidence: e.evidence,
    })),
  };
}
function T(t, e) {
  return {
    name: e.name,
    dir: e.dir,
    source: e.source,
    promptMarkdown: t.execution.prompt ?? "",
    model: t.execution.model,
    runsPerCase: t.runs,
    timeoutSeconds: t.execution.timeout_seconds,
    maxTurns: t.execution.max_turns,
    graders: t.graders.map((r) => {
      let { name: o, type: u, weight: d, ...n } = r;
      return {
        name: o,
        type: u,
        weight: d,
        graderMarkdown: r.type === "llm" || r.type === "baseline" ? r.criteria : void 0,
        config: n,
      };
    }),
    arms: { with: e.runs.map(y), without: e.runs_without?.map(y) },
    ...(e.advisories && { advisories: e.advisories.map((r) => r.text) }),
    aggregates: {
      score: e.score,
      passRate: e.pass_rate,
      scoreWithout: e.score_without,
      passRateWithout: e.pass_rate_without,
      delta: e.delta,
    },
  };
}
function S3a(t) {
  let {
      aggregate: e,
      resolvedCases: r,
      root: o,
      ablation: u,
      pluginId: d,
      modelOverride: n,
      judgeModel: c,
      caseFilter: g,
      tagFilters: p,
      threshold: l,
    } = t,
    i = r.map(({ case_: s, report: m }) => T(s, m)),
    b = i.map((s) => s.aggregates.delta).filter((s) => s !== void 0),
    h = i
      .flatMap((s) => s.arms.with.concat(s.arms.without ?? []))
      .flatMap((s) => s.pluginHookApprovals ?? []);
  return {
    schemaVersion: w,
    claudeVersion: e.claude_version,
    startedAt: e.started_at,
    durationSeconds: e.duration_seconds,
    costUsd: e.cost_usd,
    partial: e.partial,
    partialReason: e.partial_reason,
    suite: {
      root: o,
      ablation: u,
      pluginId: d,
      modelOverride: n,
      judgeModel: c,
      caseFilter: g,
      tagFilters: p,
      threshold: l,
      concurrency: e.concurrency,
      plugins: e.plugins.map(({ name: s, version: m, path: S, problem: z }) => ({
        name: s,
        ...(m !== void 0 && { version: m }),
        path: S,
        ...(z !== void 0 && { problem: z }),
      })),
    },
    cases: i,
    aggregates: {
      casesTotal: i.length,
      casesPassed: U(i, (s) => s.aggregates.score >= l),
      overallScore: lUn(i.map((s) => s.aggregates.score)),
      overallPassRate: lUn(i.map((s) => s.aggregates.passRate)),
      meanDelta: b.length > 0 ? lUn(b) : void 0,
      ...(h.length > 0 && {
        pluginHookApprovalRuns: {
          approved: U(h, (s) => s.approved.length > 0),
          refused: U(h, (s) => s.refused.length > 0),
        },
      }),
    },
  };
}
function lUn(t) {
  return t.length === 0 ? 0 : t.reduce((e, r) => e + r, 0) / t.length;
}
export { Dor, g3a, Vmi, y3a, Sho, _3a, S3a, lUn };
