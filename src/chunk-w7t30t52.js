// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { nr, _y } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _r, jNe, WNe } from "/$bunfs/root/chunk-xzkd689e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { pF, Jfo, NWt } from "/$bunfs/root/chunk-m9h4vw38.js";
import { EE, gM, xAt, Yl, iTe, WY, grs, dr, An, uFn } from "/$bunfs/root/chunk-hh04f5zh.js";
import { xd } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Sc, E5r, qqo, xge, Yqo, hOn } from "/$bunfs/root/chunk-t7bdwc06.js";
import { VNn } from "/$bunfs/root/chunk-km97xqf9.js";
import { k_, In, Bie, sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Es } from "/$bunfs/root/chunk-0pz3wppe.js";
import { zd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { fQr } from "/$bunfs/root/chunk-pxm1nak9.js";
import { ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { nJr } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { OB, Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { Nj, u3r, Nh, MEa } from "/$bunfs/root/chunk-kbbmkpst.js";
import { $N } from "/$bunfs/root/chunk-asgxtdqc.js";
import { _qo } from "/$bunfs/root/chunk-hk9vg122.js";
import { zG } from "/$bunfs/root/chunk-wnj5abtq.js";
import { Fze, iro, SEa } from "/$bunfs/root/chunk-zhskec17.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { yM, Wm, To, Mo, ba, Nae } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Coe, $Z, Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var K = "bot_protected_tengu_atomic_magpie",
  z = new Set(["session", "cliArg"]),
  x = new W(() => ({ value: !1 }));
function gqo(e, n) {
  if (e === zd && !xd(n) && "url" in n && typeof n.url === "string" && fQr(n.url)) nr(x).value = !0;
}
function Eka() {
  return nr(x).value || s.CLAUDE_CODE_PROJECTS_SESSION || Bie(_y());
}
function Oze(e) {
  if ((e !== Kn && e !== Sc) || !Eka()) return !1;
  let n = In(K, !1);
  return !(n.value === !0 && n.source === "payload" && !k_());
}
function I(e) {
  let n = typeof e !== "string",
    o = !n && EE(e);
  return [Kn, Sc].some((r) => (n || o || Yl(e) === r) && Oze(r) && (!o || xAt(e, r)));
}
function b(e, n) {
  return !z.has(e) && Oze(n);
}
function L() {
  return Oze(Kn) || Oze(Sc);
}
function D(e) {
  if (typeof e !== "object" || e === null) return !0;
  if (e.type !== "addRules" && e.type !== "replaceRules" && e.type !== "removeRules") return !1;
  let n = "rules" in e ? e.rules : void 0;
  return (
    !Array.isArray(n) ||
    n.some(
      (o) =>
        typeof o !== "object" ||
        o === null ||
        !("toolName" in o) ||
        typeof o.toolName !== "string" ||
        ("ruleContent" in o && o.ruleContent !== void 0 && typeof o.ruleContent !== "string"),
    )
  );
}
function V(e, n, o) {
  if ((e.type !== "removeRules" && e.type !== "replaceRules") || e.behavior === "allow") return;
  if (e.type === "replaceRules") {
    if (o === void 0)
      return e.rules.length === 0
        ? []
        : [{ type: "addRules", rules: e.rules, behavior: e.behavior, destination: e.destination }];
    let l = (e.behavior === "deny" ? o.alwaysDenyRules : o.alwaysAskRules) ?? {},
      i = Object.hasOwn(l, e.destination) ? l[e.destination] : void 0,
      m = Array.isArray(i) ? i : [],
      a = (f) => An(dr(f)),
      u = new Set(e.rules.map((f) => a(An(f)))),
      c = m.map((f) => dr(f)).filter((f) => n(f.toolName) && !u.has(a(An(f))));
    return c.length === 0 ? void 0 : [{ ...e, rules: [...e.rules, ...c] }];
  }
  let r = e.rules.filter((l) => !n(l.toolName));
  if (r.length === e.rules.length) return;
  return r.length === 0 ? [] : [{ ...e, rules: r }];
}
function c6r(e, n) {
  if (!L()) return e;
  return u6r(e, I, n);
}
function u6r(e, n, o) {
  let r = !1,
    l = e.flatMap((i) => {
      if (D(i)) return ((r = !0), []);
      let m = V(i, n, o);
      if (m !== void 0) return ((r = !0), m);
      if ((i.type !== "addRules" && i.type !== "replaceRules") || i.behavior !== "allow")
        return [i];
      let a = i.rules.filter((u) => !n(u.toolName));
      if (a.length === i.rules.length) return [i];
      return ((r = !0), a.length === 0 ? [] : [{ ...i, rules: a }]);
    });
  return r ? l : e;
}
function yoo(e, n) {
  let o = ba(e);
  if (o === Sc) return { toolName: o };
  let r = typeof n === "object" && n !== null && "url" in n ? n.url : void 0;
  if (o !== Kn || typeof r !== "string") return;
  try {
    let l = new URL(r).hostname;
    return l.includes("*") ? void 0 : { toolName: o, ruleContent: `domain:${l}` };
  } catch {
    return;
  }
}
function vge(e, n, o) {
  if (!L()) return e;
  let r = !1,
    l = e.flatMap((i) => {
      if (D(i)) return ((r = !0), []);
      let m = V(i, I, o);
      if (m !== void 0) return ((r = !0), m);
      if ((i.type !== "addRules" && i.type !== "replaceRules") || i.behavior !== "allow")
        return [i];
      let a = i.rules.filter((f) => I(f.toolName));
      if (a.length === 0) return [i];
      r = !0;
      let u = i.rules.filter((f) => !I(f.toolName)),
        c =
          i.type === "addRules" && n !== void 0
            ? a.filter((f) => Yl(f.toolName) === n.toolName && f.ruleContent === n.ruleContent)
            : [];
      return [
        ...(u.length > 0 ? [{ ...i, rules: u }] : []),
        ...(c.length > 0 ? [{ ...i, destination: "session", rules: c }] : []),
      ];
    });
  return r ? l : e;
}
var F = se(new Set(), (e) => e.clear());
function f6r(e, n) {
  let o = e.toolName;
  if (F.has(o)) return;
  F.add(o),
    t(
      n.mcpInfo
        ? `Allow rule "${o}" does not allow the tools named "${Mo(n.mcpInfo.serverName)}<tool>": they belong to another MCP server than the rule names. To allow them, use "${Mo(n.mcpInfo.serverName)}*".`
        : `Allow rule "${o}" does not allow "${n.name}": the name reads as more than one MCP server's. To allow it, use the tool's full name.`,
      { level: "warn" },
    );
}
var U = new WeakMap();
function B(e, n, o) {
  let r = [...e],
    l = uFn(),
    i = U.get(e);
  if (
    i !== void 0 &&
    i.source === n &&
    i.ruleBehavior === o &&
    i.aliases === l &&
    i.ruleStrings.length === r.length
  ) {
    let d = 0;
    while (d < r.length && i.ruleStrings[d] === r[d]) d++;
    if (d === r.length && (!i.readsLoneStarFlag || i.loneStarFlag === u3r())) return i.parsed;
  }
  let m = [],
    a = new Map(),
    u = !1,
    c,
    f = !0;
  for (let d of r) {
    if (((f &&= typeof d === "string"), o === "allow" && MEa(d) !== void 0)) (u = !0), (c = u3r());
    let R = Object.freeze({
      ruleString: d,
      source: n,
      ruleBehavior: o,
      ruleValue: Object.freeze(Nh(d, o)),
    });
    if ((m.push(R), R.ruleValue.ruleContent !== void 0)) {
      let N = a.get(R.ruleValue.toolName);
      if (N === void 0) a.set(R.ruleValue.toolName, [R]);
      else N.push(R);
    }
  }
  let p = { rules: m, withContentByToolName: f ? a : void 0 };
  if (f && typeof e === "object")
    U.set(e, {
      parsed: p,
      ruleStrings: r,
      source: n,
      ruleBehavior: o,
      aliases: l,
      readsLoneStarFlag: u,
      loneStarFlag: c,
    });
  return p;
}
function g({ source: e, ruleBehavior: n, ruleValue: o }) {
  return { source: e, ruleBehavior: n, ruleValue: { ...o } };
}
var HNe = [
    ...Es,
    "cliArg",
    "command",
    "session",
    "mcpMount",
    "toolsNarrowing",
    "mcpServerPolicy",
    "hostCredential",
  ],
  Ege = ["toolsNarrowing", "command"],
  J = {
    userSettings: !0,
    projectSettings: !0,
    localSettings: !0,
    flagSettings: !0,
    policySettings: !0,
    cliArg: !0,
    session: !0,
    command: !1,
    toolsNarrowing: !1,
    mcpServerPolicy: !1,
    hostCredential: !1,
    mcpMount: !1,
  },
  X = new Set([import.meta.require("/$bunfs/root/chunk-gh24jcfy.js").END_CONVERSATION_TOOL_NAME]);
function Mj(e) {
  return !e.mcpInfo && (X.has(e.name) || H(e));
}
function H(e) {
  return "isHookVerdict" in e && e.isHookVerdict === !0;
}
function GG(e) {
  return k(e, A).map(g);
}
var A = Symbol("every rule");
function k(e, n, { countTimerRules: o = !1 } = {}) {
  if (ro(e.mode, e.servedCall === !0))
    return T(
      s.CLAUDE_CODE_EVAL_CONFINED ? { cliArg: e.alwaysAllowRules.cliArg } : e.alwaysAllowRules,
      "allow",
      n,
    ).filter(
      ({ source: r, ruleValue: { toolName: l, ruleContent: i } }) =>
        !qqo(r, l, i) && !xge(l, i) && !Yqo(l) && (o || !hOn(l)) && !b(r, l),
    );
  if (s.CLAUDE_CODE_EVAL_CONFINED) return T({ cliArg: e.alwaysAllowRules.cliArg }, "allow", n);
  return T(e.alwaysAllowRules, "allow", n).filter(
    ({ source: r, ruleValue: { toolName: l, ruleContent: i } }) =>
      !b(r, l) && !(e.mode === "dontAsk" && qqo(r, l, i)),
  );
}
function T(e, n, o) {
  let r = [];
  for (let l of HNe) {
    let i = e[l];
    if (i !== void 0 && i.length !== 0) r.push(Z(B(i, l, n), o));
  }
  return r.flat();
}
function Z({ rules: e, withContentByToolName: n }, o) {
  return o === A || n === void 0 ? e : (n.get(o) ?? []);
}
function qbt(e, n) {
  return T(e, n, A).map(g);
}
function vs(e) {
  return qbt(e.alwaysDenyRules, "deny");
}
function ia(e) {
  return qbt(e.alwaysAskRules, "ask");
}
function eat(e, n, o = {}) {
  if (n.ruleValue.ruleContent !== void 0) return !1;
  return O(e, n, o);
}
function Xsd(e) {
  let n = e
    .filter((o) => o.ruleValue.ruleContent === void 0)
    .map((o) => ({ rule: o, ruleName: v(o) }));
  return (o) => {
    let r = S(o, void 0, _);
    return n.filter(({ rule: l, ruleName: i }) => O(o, l, {}, i, r)).map(({ rule: l }) => l);
  };
}
function O(
  e,
  n,
  { proxyExpansion: o = !1, globMatching: r = !1, toolAliases: l } = {},
  i = v(n),
  m = S(e, l, _),
) {
  if (n.ruleBehavior !== "allow" && e.mcpInfo !== void 0) {
    let p = { proxyExpansion: o, globMatching: r, toolAliases: l };
    if (m.otherDenyOrAskReads().some((R) => O({ name: R.name }, n, p, i, R))) return !0;
    let d = m.facts.foldedRuleOnBareRow(n.ruleValue.toolName, m.name);
    if (d !== void 0 && O({ name: d.row }, M(d.rule, n), p)) return !0;
  }
  let a = m.name;
  if (n.ruleValue.toolName === a) return !0;
  if (n.ruleValue.toolName === e.name && yM(e) && e.enablesCodeExecution !== !0 && !E5r(a))
    return !0;
  let u = "familyParentToolName" in e ? e.familyParentToolName : void 0;
  if (u !== void 0 && e.mcpInfo === void 0 && n.ruleValue.toolName === u) return !0;
  if (o && iTe(n.ruleValue.toolName, l).includes(a)) return !0;
  let { matchesGlob: c } = i;
  if (r && c !== void 0 && (c(a) || (o && m.aliasSources().some(c)))) return !0;
  let f = i.coversMcpTool(m.mcpInfo());
  if (n.ruleBehavior === "allow") {
    if (!f) return !1;
    if (SEa(n.ruleValue.toolName, e)) return !0;
    return (f6r(n.ruleValue, e), !1);
  }
  return f || (Y(n) && m.mcpServerRuleNames().includes(n.ruleValue.toolName));
}
function Y({ source: e, ruleValue: n }) {
  return e !== "mcpServerPolicy" && n.toolName.startsWith(Wm);
}
function v({ ruleValue: { toolName: e } }) {
  let n,
    o,
    r = e.startsWith("mcp__plugin_*_");
  return {
    matchesGlob: EE(e)
      ? (l) => (n ??= grs(r ? e.toLowerCase() : e))(r ? l.toLowerCase() : l)
      : void 0,
    coversMcpTool: (l) => (o ??= iro(e))(l),
  };
}
var _ = {
  otherDenyOrAskNamesOf(e) {
    return Fze(e);
  },
  foldedRuleOnBareRow(e, n) {
    return NWt(e, n);
  },
  wideSkillRulesReachOtherPackaging(e) {
    return _qo(e);
  },
};
function S(e, n, o) {
  let r = ba(e),
    l,
    i,
    m,
    a;
  return {
    name: r,
    mcpInfo: () => (a === void 0 ? (a = To(r)) : a),
    aliasSources: () => (l ??= WY(r, n)),
    mcpServerRuleNames: () => (i ??= Nae(e)),
    otherDenyOrAskReads: () => (m ??= o.otherDenyOrAskNamesOf(e).map((u) => S({ name: u }, n, o))),
    facts: o,
  };
}
function EB(e, n) {
  let o = k(e, A).find((r) => eat(n, r));
  return o === void 0 ? null : g(o);
}
function Jsd(e, n) {
  if (n.mcpInfo !== void 0 || !hOn(n.name)) return null;
  let o = k(e, A, { countTimerRules: !0 }).find((r) => eat(n, r));
  return o === void 0 ? null : g(o);
}
function _oo(e) {
  return e.source !== "cliArg" && e.source !== "toolsNarrowing";
}
function Qsd(e, n) {
  return [...vs(e), ...ia(e)].some((o) => Rc(e, n, o));
}
function Rc(e, n, o, r = v(o), l = S(n, e.toolAliases, _), i = !1) {
  let m = { proxyExpansion: _oo(o), globMatching: !0, toolAliases: e.toolAliases };
  if (O(n, o, m, r, l)) return !0;
  if (
    ("aliasSkillToolNames" in n ? n.aliasSkillToolNames : void 0)?.some((c) =>
      O({ name: c }, o, m, r),
    )
  )
    return !0;
  let u = "packagingAliasSkillToolNames" in n ? n.packagingAliasSkillToolNames : void 0;
  if (u === void 0 || (EE(o.ruleValue.toolName) && !l.facts.wideSkillRulesReachOtherPackaging(i)))
    return !1;
  return u.some((c) => O({ name: c }, o, m, r));
}
function tr(e, n, o, r = !1) {
  if (Mj(n)) return null;
  let l,
    i = (o ?? T(e.alwaysDenyRules, "deny", A)).find((m) =>
      YZt(n, m, e, void 0, (l ??= S(n, e.toolAliases, _)), r),
    );
  return i === void 0 ? null : o ? i : g(i);
}
function Tka(e) {
  return /^[\s*]+$/.test(e);
}
function q(e) {
  return e.startsWith("//") && /^\/(?:\*\*\/)?\*+(?:\/\*\*)?$/.test(e.replace(/\/{2,}/g, "/"));
}
var G = [st, Bt, si],
  j = [xe, vo, sr],
  Q = new Map([
    [xe, { deny: [...j, st, Bt], ask: j }],
    [st, { deny: G, ask: G }],
  ]);
function yqo({ ruleBehavior: e, ruleValue: { toolName: n, ruleContent: o } }, r) {
  if (o === void 0 || e === "allow") return !1;
  return n === Ee ? r === Ee && Tka(o) : q(o) && (Q.get(n)?.[e] ?? []).includes(r);
}
function YZt(e, n, o, r, l = S(e, o.toolAliases, _), i = !1) {
  if (n.ruleValue.ruleContent === void 0) return Rc(o, e, n, r, l, i);
  let { name: m, aliasSources: a } = l,
    u = n.ruleValue.toolName === m,
    c = _oo(n);
  return a().some((f) => f !== m && ((c && yqo(n, f)) || (u && yqo(M(f, n), f))));
}
function M(e, n) {
  return { ...n, ruleValue: { ...n.ruleValue, toolName: e } };
}
function Aka(e) {
  if (EE(e)) return !0;
  let n = To(e);
  return n !== null && n.toolName === void 0;
}
function Soo(e, n) {
  let o = new Set(),
    r = new Set(),
    l = new Set(),
    i = [],
    m = [];
  for (let a of n) {
    let { toolName: u, ruleContent: c } = a.ruleValue;
    if (c !== void 0) {
      if (
        Object.entries(e.toolAliases ?? {}).some(
          ([p, d]) => yqo(a, p) || (d === u && yqo(M(p, a), p)),
        )
      )
        m.push(a);
      continue;
    }
    if (Aka(u) || Jfo(u)) {
      i.push({ rule: a, ruleName: v(a) });
      continue;
    }
    if (Y(a)) l.add(u);
    r.add(u);
    let f = _oo(a) ? iTe(u, e.toolAliases) : [u];
    for (let p of f) o.add(p);
  }
  return { names: o, parentNames: r, mcpServerNames: l, patterns: i, withContent: m };
}
function NNe(e) {
  let n = vs(e);
  return { rules: n, index: Soo(e, n) };
}
function tat(e, n, o) {
  if (Mj(o) || (n.names.size === 0 && n.patterns.length === 0 && n.withContent.length === 0))
    return !1;
  let r = S(o, e.toolAliases, _);
  if (n.names.has(r.name)) return !0;
  if (
    r
      .otherDenyOrAskReads()
      .some(
        (a) => n.names.has(a.name) || a.mcpServerRuleNames().some((u) => n.mcpServerNames.has(u)),
      )
  )
    return !0;
  let l = "familyParentToolName" in o ? o.familyParentToolName : void 0;
  if (l !== void 0 && o.mcpInfo === void 0 && n.parentNames.has(l)) return !0;
  let i = "aliasSkillToolNames" in o ? o.aliasSkillToolNames : void 0;
  if (i?.some((a) => n.names.has(a))) return !0;
  let m = "packagingAliasSkillToolNames" in o ? o.packagingAliasSkillToolNames : void 0;
  if (m?.some((a) => n.names.has(a))) return !0;
  if (
    n.mcpServerNames.size > 0 &&
    (r.mcpServerRuleNames().some((a) => n.mcpServerNames.has(a)) ||
      [...(i ?? []), ...(m ?? [])].some((a) =>
        Nae({ name: a }).some((u) => n.mcpServerNames.has(u)),
      ))
  )
    return !0;
  return (
    n.patterns.some(({ rule: a, ruleName: u }) => YZt(o, a, e, u, r)) ||
    (r.aliasSources().length > 0 && n.withContent.some((a) => YZt(o, a, e, void 0, r)))
  );
}
function Zsd(e, n) {
  if (!Mj(n)) return !1;
  if (GG(e).some((r) => r.ruleValue.toolName === n.name)) return !1;
  return vs(e).some((r) =>
    eat(n, r, { proxyExpansion: _oo(r), globMatching: !0, toolAliases: e.toolAliases }),
  );
}
function Xse(e, n, o) {
  let r = nJr(o);
  return (
    vs(e).find((l) => l.ruleValue.toolName === n && r.some((i) => l.ruleValue.ruleContent === i)) ||
    null
  );
}
function p6r(e, n, o) {
  let r = nJr(o);
  return (
    ia(e).find((l) => l.ruleValue.toolName === n && r.some((i) => l.ruleValue.ruleContent === i)) ||
    null
  );
}
function eid(e, n, o) {
  let r = new Set();
  for (let l of vs(n))
    if (l.ruleValue.toolName === o && l.ruleValue.ruleContent !== void 0)
      r.add(l.ruleValue.ruleContent);
  return e.filter((l) => !nJr(l.agentType).some((i) => r.has(i)));
}
function Gi(e, n, o) {
  if (Mj(n)) return null;
  let r,
    l = (o ?? T(e.alwaysAskRules, "ask", A)).find((i) =>
      YZt(n, i, e, void 0, (r ??= S(n, e.toolAliases, _))),
    );
  return l === void 0 ? null : o ? l : g(l);
}
function ee(e) {
  if (e === void 0 || e === null) return null;
  if (typeof e !== "object") return String(e);
  return null;
}
function bPe(e) {
  let n = e.indexOf(":");
  if (n <= 0) return null;
  let o = e.slice(0, n).trim(),
    r = e.slice(n + 1).trim();
  return o === "" || r === "" ? null : { key: o, expected: r };
}
function XZt(e, n) {
  return `Permission to use ${e} with ${n.ruleValue.ruleContent} has been denied.`;
}
function ne(e) {
  let n = e.replace(/[^a-zA-Z0-9_*-]/g, "_");
  return { pattern: n, collapsed: n.replace(/_+/g, "_").replace(/_$/, "").replace(/_?\*/g, "*") };
}
var oe = new Set([zG, OB, Wd, $N]);
function Eu(e, n, o, r) {
  if (H(n)) return null;
  let l = ba(n),
    i = [
      ...("aliasSkillToolNames" in n ? (n.aliasSkillToolNames ?? []) : []),
      ...("packagingAliasSkillToolNames" in n ? (n.packagingAliasSkillToolNames ?? []) : []),
    ],
    m = [
      [l, !1],
      ...Fze(n).map((u) => [u, !1]),
      ...(n.mcpInfo !== void 0 && pF()
        ? (r === "deny" ? vs(e) : ia(e))
            .map((u) => u.ruleValue.toolName)
            .filter((u) => {
              let c = NWt(u, l);
              return c !== void 0 && c.rule === c.row;
            })
            .map((u) => [u, !1])
        : []),
      ...i.map((u) => [u, !1]),
      ...WY(l, e.toolAliases).map((u) => [u, !0]),
    ];
  for (let [u, c] of m) {
    let f = k4(e, u, r).filter((p) => !c || _oo(p));
    for (let [p = "", d] of new Map(f.map((R) => [R.ruleValue.ruleContent, R]))) {
      let R = bPe(p);
      if (R === null) continue;
      let { key: N, expected: y } = R;
      if (N === n.ruleContentField) continue;
      let C = N === jNe && !Object.hasOwn(o, N) && Object.hasOwn(o, _r) ? _r : N;
      if (!Object.hasOwn(o, C)) continue;
      let P = ee(o[C]);
      if (P === null) continue;
      if (gM(y, P.trim())) return d;
      if (u === wt && C === "subagent_type" && nJr(P.trim()).some((E) => gM(y, E))) return d;
      if (C === "server" && oe.has(u)) {
        let { pattern: E, collapsed: w } = ne(y);
        if (
          [P.trim(), P]
            .map(Nn)
            .flatMap((h) => [h, Cp(h, "_").replace(/^_+/, "")])
            .some((h) =>
              y.startsWith(Coe)
                ? gM(w, h)
                : gM(E, h) ||
                  (y.includes("*") && !E.startsWith("_") && `${h}_`.startsWith($Z) && gM(w, h)),
            )
        )
          return d;
      }
      if (C === _r && (y.includes("*") ? gM(y.toLowerCase(), P.trim()) : WNe(y, P.trim())))
        return d;
      if (l === $n && C === "skill") {
        let E = P.trim(),
          w = VNn(E);
        if (w !== void 0) {
          if ((!y.includes("*") || Ru()) && gM(y, w)) return d;
        }
      }
    }
  }
  let a = "familyParentToolName" in n ? n.familyParentToolName : void 0;
  if (a !== void 0 && n.mcpInfo === void 0 && n.toFamilyParentInput !== void 0)
    return Eu(e, { name: a, ruleContentField: n.ruleContentField }, n.toFamilyParentInput(o), r);
  return null;
}
function SQ(e, n, o) {
  return fk(e, ba(n), o);
}
function fk(e, n, o) {
  let r = new Map();
  for (let l of k4(e, n, o))
    if (l.ruleValue.ruleContent !== void 0) r.set(l.ruleValue.ruleContent, l);
  return r;
}
function Cka(e, n, o) {
  return k4(e, ba(n), o).filter((r) => J[r.source]);
}
function k4(e, n, o) {
  let r = [];
  switch (o) {
    case "allow":
      r = k(e, n);
      break;
    case "deny":
      r = T(e.alwaysDenyRules, "deny", n);
      break;
    case "ask":
      r = T(e.alwaysAskRules, "ask", n);
      break;
  }
  return r
    .filter(
      ({ ruleValue: l }) =>
        l.toolName === n && l.ruleContent !== void 0 && !(o === "allow" && Nj(l)),
    )
    .map(g);
}
function tid(e, n) {
  let o = k(e, n).find(({ ruleValue: r }) => r.toolName === n && Nj(r));
  return o === void 0 ? null : g(o);
}
export {
  gqo,
  Eka,
  Oze,
  c6r,
  u6r,
  yoo,
  vge,
  f6r,
  HNe,
  Ege,
  Mj,
  GG,
  qbt,
  vs,
  ia,
  eat,
  Xsd,
  EB,
  Jsd,
  _oo,
  Qsd,
  Rc,
  tr,
  Tka,
  yqo,
  YZt,
  Aka,
  Soo,
  NNe,
  tat,
  Zsd,
  Xse,
  p6r,
  eid,
  Gi,
  bPe,
  XZt,
  Eu,
  SQ,
  fk,
  Cka,
  k4,
  tid,
};
