// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { joo, s7s } from "/$bunfs/root/chunk-t7bdwc06.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
var S = ["userSettings", "projectSettings", "localSettings", "flagSettings", "cliArg", "session"];
function i(r) {
  if (r === Ee) return Ee;
  if (r === kt) return kt;
  return null;
}
function m(r, e) {
  let o = i(r);
  if (o === null) return null;
  if (e === void 0 || e === "" || /^[\s*]+$/.test(e)) return "bare";
  return (o === Ee ? joo(o, e) : s7s(o, e)) ? "dangerous_prefix" : "scoped";
}
function y(r) {
  let e = {},
    o = 0;
  for (let t of S)
    for (let n of r[t] ?? []) {
      let { toolName: c, ruleContent: f } = dr(n),
        s = i(c);
      if (s === null) continue;
      let u = m(s, f);
      if (u === null) continue;
      let a = `${t}_${s}_${u}`;
      (e[a] = (e[a] ?? 0) + 1), o++;
    }
  return ((e.total_shell_allow_rules = o), e);
}
function Kcl(r) {
  l("tengu_shell_allow_rules_at_init", y(r));
}
function ASs(r) {
  for (let e of r) {
    if (e.type !== "addRules" || e.behavior !== "allow") continue;
    for (let o of e.rules) {
      let t = i(o.toolName);
      if (t === null) continue;
      let n = m(o.toolName, o.ruleContent);
      if (n === null) continue;
      l("tengu_shell_allow_rule_added", {
        toolName: p(t),
        category: p(n),
        destination: p(e.destination),
      });
    }
  }
}
export { Kcl, ASs };
