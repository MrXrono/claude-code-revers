// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, I, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { createHash as u } from "crypto";
var Wzt = "anthropic/returnToolOutput",
  Rcs = [2],
  n_i = 8388608;
function o_i() {
  return !0;
}
function hir(e) {
  return Oe(e) && e.tool_host_interface !== void 0;
}
var d = 64;
var l = 1024,
  a = 1024,
  p = 65536,
  i = f(() => I(T().int()).max(d)),
  c = f(() =>
    I(o().min(1).max(a))
      .max(l)
      .refine((e) => e.reduce((n, t) => n + t.length, 0) <= p),
  ),
  _ = f(() => Ne({ versions: i(), deny_rules_digest: o().regex(/^[0-9a-f]{64}$/) }));
function F7a(e) {
  let n = s(e)?.[Wzt];
  if (n === void 0) return { kind: "absent" };
  let t = i().safeParse(s(n)?.versions);
  if (!t.success) return { kind: "malformed" };
  if (m(t.data).length === 0) return { kind: "no_shared_version", versions: t.data };
  let r = _().safeParse(n);
  return r.success
    ? { kind: "requested", denyRulesDigest: r.data.deny_rules_digest }
    : { kind: "malformed" };
}
function m(e) {
  return Rcs.filter((n) => e.includes(n));
}
var xcs = { [Ee]: [xe, st], [st]: [xe], [Bt]: [st, xe], [si]: [st, xe], [vo]: [xe], [sr]: [xe] },
  O = C([Ee, ...Object.values(xcs).flat()]);
function r_i(e) {
  return C(
    e
      .map(dr)
      .filter(({ toolName: n, ruleContent: t }) => t !== void 0 && O.includes(n))
      .map(An),
  ).toSorted();
}
function s_i(e) {
  return c().safeParse(e).success;
}
function $7a(e) {
  return u("sha256").update(y(e)).digest("hex");
}
function U7a({ tools: e, denyRules: n }) {
  return { versions: [...Rcs], tools: [...e], deny_rules: r_i(n) };
}
function s(e) {
  return Oe(e) ? e : void 0;
}
export { Wzt, Rcs, n_i, o_i, hir, F7a, xcs, r_i, s_i, $7a, U7a };
