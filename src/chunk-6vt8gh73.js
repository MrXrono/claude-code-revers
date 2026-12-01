// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { Mo } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
function cHe({ serverName: e, uri: n, resources: i }) {
  let r = i
      .map((t) => ({ file: t, bytes: Buffer.from(t.uri, "utf8") }))
      .sort((t, u) => Buffer.compare(t.bytes, u.bytes))
      .flatMap(({ file: t }) => [t.uri, t.digest]),
    l = [e, n, ...r];
  return `sha256:${Qe(l.map((t) => `${Buffer.byteLength(t, "utf8")}:${t}`).join(""))}`;
}
function tYe(e, n) {
  return `${e}@${n}`;
}
function Laa(e) {
  return `${Mo(e)}*`;
}
var o = /@sha256:[0-9a-f]{64}$/;
function Haa(e) {
  return o.test(e);
}
var p = /^\/?mcp__.*__\*$/s;
function Xde(e) {
  return Haa(e) || p.test(e);
}
function hjr(e) {
  return e?.mcpSkill !== void 0
    ? { server: e.mcpSkill.server.name, version: e.mcpSkill.version }
    : void 0;
}
function w1o(e) {
  return `${e.slice(0, 15)}\u2026`;
}
var y3l = "A saved approval names another version of this skill.",
  Lrt = "Skill changed.";
function q7t(e) {
  let [n, ...i] = e.suggestions ?? [],
    r =
      i.length === 0 && n?.type === "addRules" && n.behavior === "allow" && n.rules.length === 1
        ? n.rules[0]
        : void 0;
  return r?.toolName === $n && r.ruleContent !== void 0 && o.test(r.ruleContent)
    ? r.ruleContent
    : void 0;
}
var XTn = "userSettings";
function Mhe(e) {
  if (e.metadata?.mcpSkill === void 0) return;
  let n = q7t(e);
  return { rule: n === void 0 ? void 0 : { toolName: $n, ruleContent: n } };
}
export { cHe, tYe, Laa, Haa, Xde, hjr, w1o, y3l, Lrt, q7t, XTn, Mhe };
