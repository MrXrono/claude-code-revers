// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, ce, x, I, Te, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bi, zY } from "/$bunfs/root/chunk-dbp7h2th.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _0, Eb } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Oe, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { createHash as P } from "crypto";
import { realpath as A, stat as C } from "fs/promises";
var Mho = "anthropic/permissionAsks";
function s1d() {
  return { experimental: { [Mho]: { v: 1 } } };
}
var Z = f(() => u({ experimental: u({ [Mho]: u({ v: x(1) }) }) })),
  i1d = "CheckPlainCall",
  a1d = f(() => Ne({ tool: o(), input: Te(o(), ce()) })),
  l1d = "not_refused",
  d1d = "anthropic/refusedAsInvalid",
  b = "anthropic/checksPlainCalls";
function c1d() {
  return { experimental: { [b]: { v: 1 } } };
}
var ee = f(() => u({ experimental: u({ [b]: u({ v: x(1) }) }) })),
  u1d = "anthropic/modOwnCall",
  E = "anthropic/permissionQuestion",
  k = 32,
  R = 2000,
  z = 1024,
  O = new RegExp(`[${Eb}]+`, "gu");
function gzt(n) {
  return _0(n.replace(O, "\uFFFD"));
}
var v = f(() => o().regex(/^[0-9a-f]{64}$/)),
  T = f(() => Ne({ v: x(1), approved: Ne({ ask_digest: v(), attested: M() }).optional() })),
  ne = f(() =>
    Ne({
      v: x(1),
      outcome: x("needs_approval"),
      ask_digest: v(),
      reasons: I(
        Ne({
          reason: o().min(1).max(R),
          classifier_approvable: M(),
          circuit_breaker: o().max(64).optional(),
          also: I(o().max(64)).max(k).optional(),
        }),
      )
        .min(1)
        .max(k),
    }),
  );
function Yls(n) {
  let e = Oe(n) ? n[Mho] : void 0;
  if (e === void 0) return { kind: "absent" };
  if (typeof e !== "string" || e.length > z) return { kind: "unreadable" };
  let t = T().safeParse(tt(e, !1)).data;
  if (t === void 0) return { kind: "unreadable" };
  return t.approved === void 0
    ? { kind: "can_ask" }
    : { kind: "approved", askDigest: t.approved.ask_digest, attested: t.approved.attested };
}
function Xls(n, e, t = !0) {
  return {
    reason: gzt(n.reason),
    classifier_approvable: e && !(t && zY(n)),
    ...(n.circuitBreaker !== void 0 && { circuit_breaker: n.circuitBreaker }),
    ...(n.also !== void 0 && { also: [...n.also] }),
  };
}
function EUn(n) {
  if (n?.type === "safetyCheck") return [n];
  return n?.type === "subcommandResults"
    ? [...n.reasons.values()].flatMap((e) => EUn(e.decisionReason))
    : [];
}
function S({ matchedAskRule: n, decisionReason: e }) {
  return [
    ...(n?.ruleBehavior === "ask" ? [g(n)] : []),
    ...(e?.type === "rule" && e.rule.ruleBehavior === "ask" ? [g(e.rule)] : []),
    ...(e?.type === "other" ? [w(e.reason)] : []),
    ...(e?.type === "subcommandResults"
      ? [...e.reasons.values()].flatMap((t) => (t.behavior === "ask" ? S(t) : []))
      : []),
  ];
}
function g(n) {
  return w(
    `A permission rule says to ask a person before a call like this one: '${An(n.ruleValue)}'`,
  );
}
function w(n) {
  return { type: "safetyCheck", reason: n, classifierApprovable: !1 };
}
function j(n, e, { path: t, identity: p }, r) {
  return P("sha256")
    .update(y([n, e, t, p ?? null, r]))
    .digest("hex");
}
function L(n, e, t, p) {
  let r = (i) => Xls(i, i.classifierApprovable),
    s = EUn(t.decisionReason).map(r),
    d = S(t).map(r),
    m =
      d.length === 0
        ? s
        : [
            ...s.toSorted(
              (i, _) => Number(i.classifier_approvable) - Number(_.classifier_approvable),
            ),
            ...d,
          ].map((i) => ({ ...i, classifier_approvable: !1 })),
    l = Bi(m, y);
  if (l.length === 0 || l.length > k) return;
  if (l.some((i) => i.reason.length > R)) return;
  return { v: 1, outcome: "needs_approval", ask_digest: j(n.name, e, p, l), reasons: l };
}
async function qhi(n, e, t, p, r) {
  let s = Yls(n);
  if (s.kind === "absent") return "as_without_the_key";
  if (r === void 0)
    return s.kind === "approved" ? c(e, "question_changed", h) : "as_without_the_key";
  if (s.kind === "unreadable")
    return c(
      e,
      "asks_key_unreadable",
      `${r.message} That needs a person's approval, and this server could not read its caller's offer to ask for one, so nobody was asked. Retrying won't help.`,
    );
  let d = ci(p).cwd,
    m = {
      path: d,
      identity: await Promise.all([A(d), C(d, { bigint: !0 })]).then(
        ([i, _]) => (i === d ? `${_.dev}:${_.ino}` : void 0),
        () => {
          return;
        },
      ),
    };
  if (m.identity === void 0)
    return s.kind === "approved"
      ? c(e, "question_changed", h)
      : c(
          e,
          "start_folder_unconfirmed",
          `${r.message} That needs a person's approval, and nobody was asked, because the working directory was moved, is gone or cannot be read. Change directory first, then send the call again.`,
        );
  let l = L(e, t, r, m);
  if (l === void 0)
    return c(
      e,
      "question_too_large",
      `${r.message} The permission check's objections are too many, or one is too long, for this server to put to a person, so nobody was asked. Send smaller calls, or use shorter paths.`,
    );
  switch (s.kind) {
    case "can_ask":
      return (
        a("mcp_serve_plain_call", "asked"),
        {
          rejection: `${e.name} was not run: ${r.message} A person has to approve this call, and none did. Tell the user what you wanted to run and why.`,
          meta: { [E]: l },
        }
      );
    case "approved":
      if (!s.attested)
        return c(
          e,
          "approval_not_from_person",
          "the approval sent with this call did not come from a person, and only a person's counts. Tell the user what you wanted to run and why.",
        );
      return l.ask_digest === s.askDigest ? "run" : c(e, "question_changed", h);
  }
}
var h =
  "what a person approved is no longer what this call would do: the working directory, or what the permission check found, has changed since, or the working directory was moved, is gone or cannot be read. If it was moved, is gone or cannot be read, change directory first. Then send the call again to have it checked afresh.";
function c(n, e, t) {
  return (a("mcp_serve_plain_call", e), { rejection: `${n.name} was not run: ${t}` });
}
export { Mho, s1d, i1d, a1d, l1d, d1d, c1d, u1d, gzt, Yls, Xls, EUn, qhi };
