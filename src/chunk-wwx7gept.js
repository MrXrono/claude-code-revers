// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xst, MYe, sce, UGe } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { randomBytes as l, scrypt as O, scryptSync as A, timingSafeEqual as T } from "crypto";
var _ = { N: 16384, r: 8, p: 1 },
  g = 16,
  c = new Map([
    ["env-key", ["ANTHROPIC_API_KEY"]],
    ["env-token", ["ANTHROPIC_AUTH_TOKEN"]],
    ["env-setup", ["CLAUDE_CODE_OAUTH_TOKEN"]],
    ["env-federation", ["ANTHROPIC_FEDERATION_RULE_ID", "ANTHROPIC_ORGANIZATION_ID"]],
  ]);
function dGo(e) {
  return c.get(MYe(e));
}
function upa(e) {
  return e.length === 1 ? (e[0] ?? "") : y(e);
}
function fpa(e, n) {
  return A(n, e, g, _).toString("hex");
}
function EJl(e, n) {
  let t = l(8).toString("hex");
  return `${e}:${t}:${fpa(t, n)}`;
}
var u = new Map([
  ["env-key", ["ANTHROPIC_AUTH_TOKEN"]],
  ["env-federation", ["ANTHROPIC_AUTH_TOKEN", "ANTHROPIC_API_KEY", "CLAUDE_CODE_OAUTH_TOKEN"]],
  [
    xst,
    [
      "ANTHROPIC_AUTH_TOKEN",
      "ANTHROPIC_API_KEY",
      "ANTHROPIC_FEDERATION_RULE_ID",
      "CLAUDE_CODE_OAUTH_TOKEN",
    ],
  ],
]);
function TJl(e) {
  return sce(e) || e === xst ? (u.get(MYe(e)) ?? []) : [];
}
function AJl(e) {
  let n;
  return async (t, a = []) => {
    let i = dGo(t);
    if (i === void 0 || !UGe(t) || !sce(t) || (n !== void 0 && n.pin !== t)) return;
    let s = i.filter((r) => !a.includes(r)),
      o = s.map((r) => e[r]?.trim());
    if (!o.every(Boolean)) return !1;
    if (s.length < i.length) return;
    if (n === void 0) {
      let r = N(t, upa(o)).finally(() => {
        n = void 0;
      });
      n = { pin: t, answer: r };
    }
    return n.answer;
  };
}
async function N(e, n) {
  let [, t = "", a = ""] = e.split(":"),
    i = await new Promise((o, r) => {
      O(n, t, g, _, (d, f) => (d ? r(d) : o(f)));
    }),
    s = Buffer.from(a, "hex");
  return i.length === s.length && T(i, s);
}
import { createHash as I } from "crypto";
function cGo(e, n) {
  return I("sha256")
    .update(y([e, n]))
    .digest("hex")
    .slice(0, 16);
}
export { dGo, upa, fpa, EJl, TJl, AJl, cGo };
