// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ol, Tu } from "/$bunfs/root/chunk-amve48s7.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { x, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { zg, um, n7 } from "/$bunfs/root/chunk-xzkd689e.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { xPe } from "/$bunfs/root/chunk-razd1qav.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Lp, sr, vo, $o, IOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { GY, cfe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { $He } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { Qb, pa, uv, lDs, z1, Fk, zgt, Q5n, y$s, il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { vj } from "/$bunfs/root/chunk-xej8keg9.js";
import { oYe, Hhe } from "/$bunfs/root/chunk-aamye81m.js";
import { r$ } from "/$bunfs/root/chunk-hdrc16ke.js";
import { err } from "/$bunfs/root/chunk-sgjs33bw.js";
import { Wzt, Rcs, n_i, o_i, hir, F7a, s_i, $7a, U7a } from "/$bunfs/root/chunk-keckssv2.js";
import { Mho, Yls, qhi } from "/$bunfs/root/chunk-w5tbjahj.js";
import { Vls, vUn } from "/$bunfs/root/chunk-4vakmejv.js";
import { qfe, lft, rQe, dft, ydn } from "/$bunfs/root/chunk-314gh4b3.js";
import { JUe } from "/$bunfs/root/chunk-4dtcgfvr.js";
import { EKt } from "/$bunfs/root/chunk-fb9jpkpk.js";
import { BJ, dB } from "/$bunfs/root/chunk-c4ns743c.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { _ns, Sns } from "/$bunfs/root/chunk-hftd0jk1.js";
import { randomUUID as M } from "crypto";
var S = 4194304;
var C = "anthropic/longOriginalFile",
  K = { [C]: { v: 1 } },
  D = f(() => u({ [C]: Ne({ v: x(1) }) }));
function $Ya(e) {
  return D().safeParse(e).success;
}
var R = new Set([Ee, xe, st, Bt, si, vo, sr]);
function e1d(e, t) {
  let n = Wls(e, t);
  return n && { experimental: { [Wzt]: n } };
}
function Wls(e, t) {
  if (!$He() || t === void 0) return;
  let n = j(e(), t);
  if (!s_i(n.deny_rules)) {
    m("mcp_serve_tool_output", "deny_rules_over_bounds");
    return;
  }
  let o = o_i() ? err() : void 0;
  return { ...n, ...(o !== void 0 && { tools: [...n.tools, ...lft, is], tool_host_interface: o }) };
}
function bUn(e) {
  if (!B()) return !1;
  return hir(Oe(e) ? e[Wzt] : void 0);
}
function B() {
  return $He() && o_i();
}
function j(e, t) {
  return U7a({ tools: v(e), denyRules: t.alwaysDenyRules.cliArg ?? [] });
}
async function t1d({
  name: e,
  args: t,
  meta: n,
  tools: o,
  launchPermissionContext: r,
  newCall: l,
  startHeartbeat: _,
}) {
  let d = F7a(n);
  if (d.kind === "absent") return;
  let s =
    Yls(n).kind === "absent"
      ? G(d, e, o, r)
      : O(
          "invalid_request",
          `${e} was not run: a call that carries _meta["${Mho}"] is answered only as a plain call. Call it without asking for its output object.`,
          "carries_asks_key",
        );
  if ("refusal" in s)
    return (a("mcp_serve_tool_output", s.reason, { tool: Iho(e) }), kUn(s.refusal));
  let { toolUseContext: g, release: T } = l();
  try {
    let h = await V(s.tool, t, P(g, JUe(s.launchPermissionContext)), _);
    if (!g.abortController.signal.aborted) {
      let w = Iho(s.tool.name);
      if ("unsent" in h) m("mcp_serve_tool_output", h.unsent, { tool: w });
      else if (h.objection === "crashed_check")
        m("mcp_serve_tool_output", h.objection, { tool: w });
      else if (h.objection !== void 0) a("mcp_serve_tool_output", h.objection, { tool: w });
      else
        c("mcp_serve_tool_output", {
          tool: w,
          answer: p(h.answer),
          safety_ask_skipped: h.wasSafetyAskSkipped === !0,
          ...(h.wasOutputCut && { output_cut: !0 }),
          ...(h.diffLeftOut && { diff_left_out: p(h.diffLeftOut) }),
        });
    }
    return h.result;
  } finally {
    T();
  }
}
function G(e, t, n, o) {
  if (!$He())
    return O(
      "unsupported_protocol",
      `${t} was not run: this server is not set up to return output objects (CLAUDE_CODE_MCP_SERVE_TOOL_OUTPUT is not on). Call it without asking for its output object.`,
    );
  if (o === void 0)
    return O(
      "unsupported_protocol",
      `${t} was not run: this server holds no permission rules (CLAUDE_CODE_MCP_SERVE_SETTINGS was unset or empty when it started), and it returns output objects only for calls it can judge. Call it without asking for its output object.`,
      "no_launch_rules",
    );
  let { deny_rules: r } = j(n, o);
  if (!s_i(r))
    return O(
      "unsupported_protocol",
      `${t} was not run: this server was launched with more or longer deny rules than it can advertise, so it returns no output objects. Call it without asking for its output object.`,
      "deny_rules_over_bounds",
    );
  if (e.kind === "malformed")
    return O(
      "invalid_request",
      `${t} was not run: _meta["${Wzt}"] must be exactly { versions, deny_rules_digest }. versions: up to 64 whole numbers. deny_rules_digest: the SHA-256 of JSON.stringify(deny_rules), for the deny_rules this server advertises, as 64 lower-case hex characters.`,
    );
  if (e.kind === "no_shared_version")
    return O(
      "unsupported_protocol",
      `${t} was not run: this server returns output objects only in version ${Rcs.join(", ")}, and the request lists ${e.versions.join(", ") || "none"}.`,
    );
  if (e.denyRulesDigest !== $7a(r))
    return O(
      "unsupported_protocol",
      `${t} was not run: the request's deny_rules_digest is not that of the deny_rules this server advertises. Reconnect and read them again.`,
      "deny_rules_digest_mismatch",
    );
  let l = tn(n, t);
  if (l === void 0)
    return O("not_served", `${t} was not run: this server has no tool by that name.`);
  return R.has(t)
    ? { tool: l, launchPermissionContext: o }
    : O(
        "not_served",
        `${t} was not run: the tools this server answers with an output object are ${v(n).join(", ") || "none"}. Call it without asking for its output object.`,
      );
}
function Ihi(e) {
  return R.has(e);
}
function v(e) {
  return e.map((t) => t.name).filter((t) => R.has(t));
}
function Iho(e) {
  return R.has(e) || lft.has(e) ? $o(e) : IOe(e);
}
function kUn(e) {
  return n7({
    envelope: { v: zg, outcome: "refused", target: vUn(), ...e },
    content: um(e.message),
  });
}
function Mhi(e) {
  return n7({
    envelope: { v: zg, outcome: "acknowledged", target: vUn(), ask_id: e },
    content: "Nothing was run: the permission question was answered with a no, or taken back.",
  });
}
function O(e, t, n = e) {
  return { refusal: { code: e, message: t }, reason: n };
}
async function V(e, t, n, o) {
  let r = { ...t },
    l = rQe.filter((g) => g in r),
    _ = l.length > 0 ? [ydn(l)] : [],
    d = await W(e, r, n);
  if ("rejection" in d)
    return {
      result: gdn(d.rejection, F(d.objection), _),
      answer: "not_run",
      objection: d.objection,
    };
  let s = await Gls(e, d.input, n, o);
  return {
    ...("failure" in s
      ? { result: gdn(s.failure, "ran", _), answer: "tool_failed" }
      : zls(e, s.data, _)),
    wasSafetyAskSkipped: d.wasSafetyAskSkipped,
  };
}
async function W(e, t, n) {
  try {
    if (!e.isEnabled()) return { rejection: `Tool ${e.name} is not enabled` };
    let o = dft(e, t);
    if (!o.success) return { rejection: `InputValidationError: ${dB(e.name, o.error)}` };
    let r = await e.validateInput?.(o.data, n);
    if (r !== void 0 && !r.result)
      return {
        rejection: r.message,
        ...(r.deniedByPermissionRule === !0 && { objection: "deny_rule" }),
      };
    let l = await I(e, o.data, n);
    return "rejection" in l ? l : { input: o.data, ...l };
  } catch (o) {
    return (hzt(e, o), { rejection: BJ(o) });
  }
}
function P(e, t) {
  let n = { ...qfe(), toolPermissionContext: { ...t, sandboxAutoAllowSuspended: !0 } };
  return { ...e, inputFromAnotherMachine: !0, toolUseId: `toolu_${M()}`, getAppState: () => n };
}
async function I(e, t, n) {
  let o = await Fk(e, t, n, { crashIsObjection: !0 }).catch((_) => {
    if (n.abortController.signal.aborted) throw _;
    return (hzt(e, _), "crashed");
  });
  if (o === null) return { wasSafetyAskSkipped: !1 };
  if (o === "crashed" || (o.decisionReason?.type === "other" && o.decisionReason.reason === z1))
    return {
      rejection: `${e.name} was not run: the permission rules could not be evaluated for this call (internal error).`,
      objection: "crashed_check",
    };
  if (o.behavior === "deny") return { rejection: o.message, objection: "deny_rule" };
  if (Qb(o))
    return {
      rejection: `${e.name} was not run: a permission rule says to ask a person before a call like this one, and a call that runs in this environment cannot ask. Retrying won't help while that rule is in effect.`,
      objection: "ask_rule",
    };
  let r = pa(o.decisionReason, cfe);
  if (r !== void 0) return { rejection: y$s(lDs(o, r)), objection: "circuit_breaker" };
  let l = pa(o.decisionReason, GY) !== void 0;
  return !l && pa(o.decisionReason) !== void 0
    ? { wasSafetyAskSkipped: !0, ask: o }
    : {
        rejection: `${e.name} was not run: ${o.message} A call that runs in this environment cannot put that to a person. Retrying won't help.`,
        objection: l ? "circuit_breaker" : "other_ask",
      };
}
async function n1d(e, t, n, o, r, l = !1, _ = !1) {
  if (o === void 0) return { toolUseContext: n };
  let d = { ...P(n, o), inputFromAnotherMachine: n.inputFromAnotherMachine },
    { toolUseId: s } = d,
    g = s === void 0 ? void 0 : { toolUseId: s, opened: oYe(d, s, e.name) },
    T = await I(e, t, { ...d, permissionPhase: void 0, permissionRound: g?.opened }).catch((k) => {
      if (g) Hhe(d, g.toolUseId, g.opened);
      throw k;
    }),
    h = (g && Hhe(d, g.toolUseId, g.opened)) ?? {},
    w = "rejection" in T;
  if (_ && (!w || F(T.objection) === "ask_refused_no_surface")) {
    if (!l)
      c("mcp_serve_plain_call", {
        safety_ask_skipped: w || T.wasSafetyAskSkipped,
        mod_own_call: !0,
      });
    return { toolUseContext: { ...d, permissionPhase: h } };
  }
  if (!("rejection" in T)) {
    let k = await qhi(r, e, t, d.session, T.ask);
    if (k !== "run" && k !== "as_without_the_key") return k;
    if (!l)
      c(
        "mcp_serve_plain_call",
        k === "run"
          ? { safety_ask_skipped: !1, caller_attested: !0 }
          : { safety_ask_skipped: T.wasSafetyAskSkipped },
      );
    return { toolUseContext: { ...d, permissionPhase: h } };
  }
  if (T.objection === "crashed_check") m("mcp_serve_plain_call", T.objection);
  else a("mcp_serve_plain_call", T.objection);
  return { rejection: T.rejection };
}
function F(e) {
  switch (e) {
    case void 0:
      return "validation_failed";
    case "ask_rule":
    case "circuit_breaker":
    case "other_ask":
      return "ask_refused_no_surface";
    case "deny_rule":
    case "crashed_check":
      return "denied_by_rule";
  }
}
async function Gls(e, t, n, o, r = uv, l = !1, _ = !1) {
  using d = o();
  try {
    return await e.call(t, n, r, il({ content: [] }), void 0, {
      gitDiffRead: !0,
      ...(l && { callerLogsSharedEvents: l }),
      ...(_ && { smallResultAsked: _ }),
    });
  } catch (s) {
    return (hzt(e, s), { failure: BJ(s) });
  }
}
function hzt(e, t) {
  if (zgt(t) || Q5n(t).isSad) return;
  let n = H(t);
  i("telemetryMessage" in n ? n : Ze(n, `mcp server tool '${e.name}' threw`));
}
function zls(e, t, n, o) {
  try {
    let r = q(e, t, o);
    for (let [l, { output: _, ...d }] of r.entries())
      try {
        let s = Vls(`${e.name} ran. Its output is in this answer's structured content.`, _, !1, n);
        if (Buffer.byteLength(y(s), "utf8") <= _ns)
          return { ...d, result: s, answer: "output", ...(U(e, t) && { wasOutputCut: !0 }) };
      } catch (s) {
        if (l === r.length - 1) throw s;
        E(e, s, " in one form, so a smaller one is tried");
      }
    return L(e, "result_too_large", n);
  } catch (r) {
    return (E(e, r, ""), L(e, "result_unbuildable", n));
  }
}
function E(e, t, n) {
  i(Ze(H(t), `mcp server tool '${e.name}' output could not be encoded${n}`));
}
function q(e, t, n) {
  if (e.name === Bt && Oe(t)) return b(t, [{ output: A(e, t) }]);
  if (e.name !== st || !Oe(t)) return [{ output: A(e, t) }];
  let o = { ...t, originalFile: null };
  if (typeof t.originalFile !== "string" || n === void 0) return b(t, [{ output: o }]);
  if (n.isSubagent) return b(t, [{ output: o, originalFileLeftOutReason: "for_subagent" }]);
  if (n.sessionVersion < xPe.editOriginalFile)
    return b(t, [{ output: o, originalFileLeftOutReason: "older_session" }]);
  let r = Buffer.byteLength(t.originalFile, "utf8");
  return b(
    t,
    r > n_i || (r > S && !n.asksForLongOriginalFile)
      ? [{ output: o, originalFileLeftOutReason: r > n_i ? "over_limit" : "not_asked" }]
      : [{ output: t }, { output: o, originalFileLeftOutReason: "answer_too_large" }],
  );
}
function b(e, t) {
  let n =
    e.gitDiff === void 0
      ? []
      : t.map((o) => ({ ...o, output: N(o.output, { gitDiff: void 0 }), diffLeftOut: "git_diff" }));
  return [
    ...t,
    ...n,
    {
      ...t.at(-1),
      output: { ...e, gitDiff: void 0, structuredPatch: [], originalFile: null },
      diffLeftOut: "all",
    },
  ];
}
function A(e, t) {
  if (U(e, t)) {
    let n = t.persistedOutputSize,
      o = typeof n === "number" ? `the command printed ${wn(n)}; ` : "",
      r =
        typeof n === "number" && n >= vj
          ? `The first ${wn(vj)} of the command's output are`
          : "The command's whole output is",
      l = `(output truncated: ${o}only the start was returned, and a saved copy of this result holds only that start. ${r} in the file ${t.persistedOutputPath}. If the file is gone, run the command again with ${EKt(e.name)}, if that is safe.)
`,
      _ = ol(t.stdout),
      d = Math.max(r$(), Sns) - l.length - Tu(_, "").length,
      s = ne(t.stdout, d);
    return { ...t, stdout: `${l}${Tu(_, s)}${s}` };
  }
  switch (e.name) {
    case Bt:
      return e.stripForStorage?.(t) ?? t;
    case si:
      return N(t, { original_file: "", updated_file: "" });
    default:
      return t;
  }
}
function U(e, t) {
  return (
    e.name === Ee &&
    Oe(t) &&
    typeof t.stdout === "string" &&
    typeof t.persistedOutputPath === "string" &&
    t.persistedOutputPath !== "" &&
    t.isImage !== !0
  );
}
function N(e, t) {
  return Oe(e) ? { ...e, ...t } : e;
}
function L(e, t, n) {
  return {
    result: Kls(
      `${e.name} ran, but its result could not be sent back. Check what it changed before running it again.`,
      n,
    ),
    unsent: t,
  };
}
function Kls(e, t) {
  return n7({
    envelope: {
      v: zg,
      outcome: "failed",
      target: vUn(),
      code: "internal_error",
      message: e,
      ...(t.length > 0 && { notes: t }),
    },
    content: e,
  });
}
function gdn(e, t, n) {
  let o = Lp(e);
  return n7({
    envelope: {
      v: zg,
      outcome: "completed",
      target: vUn(),
      is_error: !0,
      content: o,
      disposition: t,
      ...(n.length > 0 && { notes: n }),
    },
    content: o,
  });
}
export { $Ya, e1d, Wls, bUn, t1d, Ihi, Iho, kUn, Mhi, n1d, Gls, hzt, zls, Kls, gdn };
