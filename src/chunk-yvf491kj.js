// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { c0, LRd, Yf } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Wm, To } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Coe, $Z, Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var a = "tengu_harp_voatavo";
function Zwo(n) {
  let o = Yf([...n]),
    t = o.find(LRd);
  if (t !== void 0) return { kind: "unclosed", rule: t };
  return S(a, !0) === !1
    ? { kind: "rules", rules: o, blocksNothing: [] }
    : { kind: "rules", rules: C([...o, ...o.flatMap(r)]), blocksNothing: C(o.filter(i)) };
}
function aur(n) {
  let o = n
    .slice(0, 8)
    .map((t) => `"${nt(t, 64)}"`)
    .join(", ");
  return n.length > 8 ? `${o} and ${n.length - 8} more` : o;
}
function Nnl(n) {
  if (n.length === 0) return [];
  return [
    {
      kind: "lost",
      name: "--disallowed-tools",
      why: `any other rules apply, but not ${aur(n)}: a * in a claude.ai connector's name blocks no connector in a cloud session; start a new session with one rule for each connector, such as mcp__claude_ai_Slack or mcp__claude_ai_Slack__<tool>`,
    },
  ];
}
function l(n) {
  let o = c0(n);
  if (o.kind === "malformed") return null;
  let t = o.kind === "call" ? o.toolName : n,
    e = To(t);
  return e === null ? null : { ...e, name: t };
}
function c(n) {
  return Nn(Coe + n) === $Z + n;
}
function r(n) {
  let o = l(n);
  if (!o?.serverName.startsWith($Z)) return [];
  let t = o.serverName.slice($Z.length);
  return c(t) ? [`${Wm}${t}__${o.toolName ?? "*"}${n.slice(o.name.length)}`] : [];
}
function i(n) {
  let o = l(n)?.serverName ?? "";
  return o.includes("*") && (o.startsWith($Z) || o.startsWith(`${$Z.slice(0, -1)}*`));
}
function MKt(n = []) {
  let o = new Set(n),
    t = new Set(n.flatMap(r));
  return {
    disallowed_tools_connector_both_names_count: U(n, (e) => r(e).some((s) => o.has(s))),
    disallowed_tools_connector_local_name_only_count: U(
      n,
      (e) => !t.has(e) && r(e).some((s) => !o.has(s)),
    ),
    disallowed_tools_connector_wildcard_count: U(n, i),
  };
}
export { Zwo, aur, Nnl, MKt };
