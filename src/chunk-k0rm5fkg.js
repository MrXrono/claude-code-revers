// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, ce, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Cg } from "/$bunfs/root/chunk-yjb511s0.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { iui } from "/$bunfs/root/chunk-dbp7h2th.js";
import { TPe } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Nee } from "/$bunfs/root/chunk-vxf6q3nm.js";
import { il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { KWl, VWl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Qre } from "/$bunfs/root/chunk-36xtpedf.js";
import { G1e, z1e, OTl } from "/$bunfs/root/chunk-2c0p2v65.js";
import { u4 } from "/$bunfs/root/chunk-rrep6nmg.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { randomUUID as I } from "crypto";
function K4t(e) {
  let r = Y(e);
  return u4() && r.shouldAvoidPermissionPrompts !== !0 && r.mode !== "dontAsk";
}
async function H1e(e) {
  let { toolUseContext: r, source: l } = e;
  if (!K4t(r)) return { kind: "unanswered", reason: "no_one_to_ask" };
  let n;
  try {
    n = await R(e);
  } catch (h) {
    if (r.abortController.signal.aborted)
      t(`confirmWithUser(${l}): ask aborted with the turn: ${d(h)}`), (n = { kind: "aborted" });
    else i(h), (n = { kind: "unanswered", reason: "error" });
  }
  let s = { source_hash: po(l) };
  switch (n.kind) {
    case "chose":
    case "declined":
    case "aborted":
      c("permission_confirm_with_user", { ...s, answer: p(n.kind) });
      break;
    case "unanswered":
      if (n.reason === "error") m("permission_confirm_with_user", "error", s);
      else a("permission_confirm_with_user", n.reason, s);
      break;
  }
  return n;
}
async function R({
  canUseTool: e,
  toolUseContext: r,
  source: l,
  header: n,
  question: s,
  choices: h,
  personOnly: w,
  defaultToNo: O,
}) {
  let C = Nee.inputSchema.safeParse(yxo({ source: l, header: n, question: s, choices: h }));
  if (!C.success)
    throw new A(
      `confirmWithUser(${l}): the question does not satisfy the AskUserQuestion schema: ${C.error.message}`,
      "confirmWithUser: the question does not satisfy the AskUserQuestion schema",
    );
  let _ = await Nee.checkPermissions(C.data, r);
  if (_.behavior !== "ask")
    throw new A(
      `confirmWithUser(${l}): AskUserQuestion.checkPermissions answered ${_.behavior}, not ask`,
      "confirmWithUser: AskUserQuestion.checkPermissions did not answer ask",
    );
  let P = {
      ..._,
      forcedByCaller: !0,
      ...(w === !0 && { personOnly: !0 }),
      ...(O === !0 && { defaultToNo: !0 }),
    },
    k = `${Qre}${I()}`,
    y = Cg.of(r.session).active;
  y?.watchConfirmAnswerEvent(k);
  let W, g;
  KWl(s);
  let T = await e(Nee, C.data, r, il({ content: [] }), k, P).finally(() => {
      VWl(s),
        TPe(r.session, k),
        (W = y?.takeConfirmAnswerEventId(k)),
        (g = y?.takeConfirmAnswerOrigin(k));
    }),
    U = E(T, P, r.abortController.signal, s, h);
  if (U.kind === "declined") return { ...U, ...(g !== void 0 && { origin: g }) };
  return U.kind === "chose"
    ? { ...U, ...(W !== void 0 && { answerEventId: W }), ...(g !== void 0 && { origin: g }) }
    : U;
}
function yxo({ source: e, header: r, question: l, choices: n, appData: s }) {
  return {
    questions: [
      {
        question: l,
        header: r,
        options: n.map(({ label: h, description: w }) => ({ label: h, description: w ?? "" })),
        multiSelect: !1,
      },
    ],
    metadata: { ...s, source: e },
  };
}
function E(e, r, l, n, s) {
  if (G1e(e, r)) return { kind: "unanswered", reason: "no_one_to_ask" };
  if (l.aborted) return { kind: "aborted" };
  switch (e.behavior) {
    case "allow":
      return _xo(e.updatedInput, n, s);
    case "deny":
      if (
        e.decisionReason.type === "other" &&
        (OTl(e.decisionReason.reason) || e.decisionReason.reason === iui)
      )
        return { kind: "unanswered", reason: "host_closed" };
      if (
        e.decisionReason.type === "asyncAgent" ||
        (e.decisionReason.type === "other" && z1e(e.decisionReason.reason))
      )
        return { kind: "unanswered", reason: "no_one_to_ask" };
      return { kind: "declined" };
    case "ask":
      return { kind: "declined" };
  }
}
function _xo(e, r, l) {
  let n = V().safeParse(e);
  if (!n.success) return { kind: "unanswered", reason: "no_selection" };
  if (n.data.followUp === !0) return { kind: "declined" };
  let s = S(n.data.answers?.[r]);
  if (s === "") return { kind: "unanswered", reason: "no_selection" };
  let h = l.find((w) => b(w.label) === s);
  return h !== void 0 ? { kind: "chose", value: h.value } : { kind: "declined", typedAnswer: s };
}
var V = f(() => u({ answers: Te(o(), ce()).optional(), followUp: M().optional() }));
function S(e) {
  if (typeof e === "string") return b(e);
  if (Array.isArray(e)) return b(e.filter((r) => typeof r === "string").join(", "));
  return "";
}
function b(e) {
  return e.replace(/\s+/g, " ").trim();
}
export { K4t, H1e, yxo, _xo };
