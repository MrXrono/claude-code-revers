// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, ce, x, j, I, u, Ne, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { RF } from "/$bunfs/root/chunk-cvwep0y9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { CPe, M9s, tie, W9s, a5r, Xk } from "/$bunfs/root/chunk-xzkd689e.js";
import { Uqo, Hoo, iOn, akt } from "/$bunfs/root/chunk-razd1qav.js";
import { EVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Fa } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { dFi, T8, uFi, Q_l, _5 } from "/$bunfs/root/chunk-rw8y43fb.js";
import { Wzt, hir } from "/$bunfs/root/chunk-keckssv2.js";
import { bql } from "/$bunfs/root/chunk-y58dfkdm.js";
import { gh } from "/$bunfs/root/chunk-n69ztfvn.js";
import { uc } from "/$bunfs/root/chunk-y7w6vvz5.js";
var h = "anthropic/readBaselineOfCall",
  k = 1073741824,
  d = f(() => u({ sha256: o().regex(gh), bytes: T().int().nonnegative().max(k) }));
function D7a(e) {
  return Oe(e) ? d().safeParse(e[h]).data : void 0;
}
var R = 128,
  g = 16,
  P = 256,
  S = 4096,
  H = [
    "background_operator",
    "unresolved_shell_write",
    "as_in_local_session",
    "shell_in_plan_mode",
    "mod_own_call",
  ];
function L7a(e) {
  switch (e.step) {
    case "check":
    case "decline":
      return !1;
    case "run":
      return e.approval !== void 0;
  }
}
function H7a(e) {
  switch (e.step) {
    case "check":
    case "decline":
      return !1;
    case "run":
      return e.agent_id === void 0;
  }
}
var a = {
    step: {
      check: { tool_container: "honoured", attached_computer: "refused" },
      run: { tool_container: "honoured", attached_computer: "honoured" },
      decline: { tool_container: "honoured", attached_computer: "honoured" },
    },
    member: {
      agent_id: { tool_container: "honoured", attached_computer: "honoured" },
      classifier_may_approve: { tool_container: "honoured", attached_computer: "refused" },
      agent_has_read_tool: { tool_container: "honoured", attached_computer: "refused" },
      agent_effort_level: { tool_container: "honoured", attached_computer: "refused" },
      conversation_id: { tool_container: "refused", attached_computer: "honoured" },
      compaction_id: { tool_container: "refused", attached_computer: "honoured" },
      server_verdict: { tool_container: "refused", attached_computer: "honoured" },
      approval: { tool_container: "honoured", attached_computer: "honoured" },
      read_baseline: { tool_container: "refused", attached_computer: "honoured" },
      detached_agent: { tool_container: "refused", attached_computer: "honoured" },
      follows_mcp_tasks: { tool_container: "refused", attached_computer: "honoured" },
      feedback: { tool_container: "refused", attached_computer: "honoured" },
      permission_mode: { tool_container: "refused", attached_computer: "honoured" },
      main_loop_model: { tool_container: "honoured", attached_computer: "honoured" },
    },
    approval_member: {
      attested: { tool_container: "refused", attached_computer: "honoured" },
      permission_updates: { tool_container: "refused", attached_computer: "honoured" },
      approver: { tool_container: "honoured", attached_computer: "never_believed" },
      permission_context: { tool_container: "honoured", attached_computer: "never_believed" },
    },
  },
  c = { check: !0, run: !0, decline: !1 },
  jzt = f(() =>
    o()
      .max(R)
      .regex(/^[\w.:@-]+$/)
      .regex(/[^.]/),
  ),
  e_i = f(() => o().refine(RF)),
  O = f(() =>
    I(o().max(R))
      .max(g)
      .transform((e) => H.filter((t) => e.includes(t))),
  ),
  p = f(() => o().regex(CPe)),
  l = f(() =>
    o()
      .max(P)
      .regex(/^\P{Cc}+$/u),
  ),
  Acs = f(() => o().regex(gh));
function _(e, t, n) {
  let r = {
      tool_host_interface: Hoo(),
      tool_use_id: t,
      conversation_id: p().optional(),
      compaction_id: p().optional(),
    },
    s = {
      ...r,
      agent_id: e_i().optional(),
      main_loop_model: l(),
      classifier_may_approve: O().optional(),
      agent_has_read_tool: x(!0).optional(),
      agent_effort_level: j(Fa).optional(),
      permission_context: e,
      server_verdict: ce()
        .refine((i) => !EVe(i) && Xk(i) <= S)
        .optional(),
    };
  return jo("step", [
    Ne({ ...s, step: x("check") }),
    Ne({
      ...s,
      step: x("run"),
      main_loop_model: n,
      read_baseline: d().strict().optional(),
      detached_agent: x(!0).optional(),
      follows_mcp_tasks: x(!0).optional(),
      approval: Ne({
        ask_digest: Acs(),
        approver: j(bql),
        permission_context: e,
        attested: M().optional(),
        permission_updates: I(ce())
          .max(W9s)
          .refine((i) => !EVe(i))
          .optional(),
      }).optional(),
    }),
    Ne({
      ...r,
      step: x("decline"),
      ask_digest: Acs(),
      feedback: o().max(tie).optional(),
      permission_mode: j(M9s).optional(),
    }),
  ]);
}
var E = {
  tool_container: f(() => _(T8(), jzt(), l())),
  attached_computer: f(() => _(uFi(), o().regex(a5r), l().optional())),
};
function N7a(e) {
  let t = Oe(e) ? e[Wzt] : void 0;
  return Oe(t) && t.step === "run" ? jzt().safeParse(t.tool_use_id).data : void 0;
}
function Ccs(e, t = Uqo) {
  let n = Oe(e) ? e[Wzt] : void 0;
  if (n === void 0) return { kind: "absent" };
  if (!hir(n)) return { kind: "other_request" };
  return t_i(n, t, "tool_container");
}
function t_i(e, t, n) {
  let r = iOn(e.tool_host_interface);
  if (r === void 0) return { kind: "malformed" };
  let s = t === "compared_elsewhere" ? void 0 : A(t, r);
  if (s !== void 0 && q(e.step)) return s;
  let i = v(e, n);
  return i.kind === "declined" ? i : (s ?? i);
}
function v(e, t) {
  let n = Oe(e.approval) ? e.approval : void 0;
  if (_5(e.permission_context) || _5(n?.permission_context)) return { kind: "too_large" };
  let [r] = b(e, n ?? {}, t);
  if (r !== void 0) return { kind: "not_honoured", part: r };
  let s = E[t]().safeParse(e);
  if (s.success) return z(s.data);
  return {
    kind:
      dFi(e.permission_context) || dFi(n?.permission_context)
        ? "unlisted_restriction_on"
        : "malformed",
  };
}
function A(e, t) {
  let { kind: n } = akt(e, t);
  switch (n) {
    case "peer_too_old":
      return { kind: "session_too_old", session: t };
    case "self_too_old":
      return { kind: "daemon_too_old", session: t };
    case "agreed":
      return;
    default:
      return n;
  }
}
function q(e) {
  let t = uc(c).find((n) => n === e);
  return t === void 0 || c[t];
}
function b(e, t, n) {
  return [
    ...uc(a.step).filter((r) => e.step === r && a.step[r][n] === "refused"),
    ...uc(a.member).filter((r) => Object.hasOwn(e, r) && a.member[r][n] === "refused"),
    ...uc(a.approval_member)
      .filter((r) => Object.hasOwn(t, r) && a.approval_member[r][n] === "refused")
      .map((r) => `approval.${r}`),
    ...(m(n, e.permission_context) ? [] : ["permission_context"]),
    ...(m(n, t.permission_context) ? [] : ["approval.permission_context"]),
  ];
}
function m(e, t) {
  switch (e) {
    case "tool_container":
      return !0;
    case "attached_computer":
      return t === void 0 || Q_l(t);
  }
}
function z(e) {
  switch (e.step) {
    case "check":
    case "run":
      return { kind: "requested", request: e };
    case "decline":
      return { kind: "declined", request: e };
  }
}
export { D7a, L7a, H7a, jzt, e_i, Acs, N7a, Ccs, t_i };
