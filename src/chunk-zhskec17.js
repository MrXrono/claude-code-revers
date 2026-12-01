// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { EE, grs } from "/$bunfs/root/chunk-hh04f5zh.js";
import { pF, crs, WZo, NWt } from "/$bunfs/root/chunk-m9h4vw38.js";
import { klo } from "/$bunfs/root/chunk-zjnscmz0.js";
import { yM, Wm, To, go, ba, cTe, Nae } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Pp, C } from "/$bunfs/root/chunk-g9vxew3r.js";
var _ = "tengu_inherited_gosling";
function E7s() {
  return Ir(_, !0);
}
var v = "tengu_misty_oasis";
function P() {
  return Ir(v, !0);
}
function kdd(e, { listedServer: n, parsedServer: o }) {
  if (n !== void 0) return e === n;
  return o !== void 0 && sro(o, e);
}
var R = { always_allow: 0, always_ask: 1, always_deny: 2 };
function Pen(...e) {
  let n = new Map();
  for (let t of e)
    for (let [c, s] of Object.entries(t)) {
      let i = s.type === "sdk";
      if (!i && s.type !== "http" && s.type !== "sse") continue;
      let a = s.tools;
      if (!Array.isArray(a)) continue;
      for (let f of a) {
        let m = klo(f);
        if (m === void 0) continue;
        let p = m.policy.permission_policy;
        if (p === void 0 || (i ? p === "always_allow" : m.rewritten)) continue;
        let d = R[p],
          u = go(c, m.policy.name),
          g = n.get(u);
        if (g === void 0 || d > R[g]) n.set(u, p);
      }
    }
  let o = [],
    r = [],
    l = [];
  for (let [t, c] of n)
    if (c === "always_allow") o.push(t);
    else if (c === "always_deny") r.push(t);
    else l.push(t);
  return { allow: o, deny: r, ask: l };
}
function vdd(e, n) {
  let o = Object.fromEntries(
    Object.entries(n).filter(([, r]) => r.scope === "dynamic" && r.type !== "sdk"),
  );
  return rro(e, Pen(o), "merge");
}
function rro(e, n, o) {
  let r = (a, f) => {
      let m = a.mcpServerPolicy ?? [],
        p = o === "replace" ? f : C([...m, ...f]);
      if (p.length === m.length && p.every((d, u) => d === m[u])) return a;
      if (p.length === 0) {
        let { mcpServerPolicy: d, ...u } = a;
        return u;
      }
      return { ...a, mcpServerPolicy: p };
    },
    l = r(e.alwaysAllowRules, n.allow),
    t = r(e.alwaysDenyRules, C([...n.deny, ...(e.mcpDeniedTools ?? [])])),
    c = r(e.alwaysAskRules, n.ask),
    s = e.strippedDangerousRules,
    i =
      s && o === "replace"
        ? r(
            s,
            (s.mcpServerPolicy ?? []).filter((a) => n.allow.includes(a)),
          )
        : s;
  if (i === s && l === e.alwaysAllowRules && t === e.alwaysDenyRules && c === e.alwaysAskRules)
    return e;
  return {
    ...e,
    alwaysAllowRules: l,
    alwaysDenyRules: t,
    alwaysAskRules: c,
    ...(i && { strippedDangerousRules: i }),
  };
}
var S = 2048,
  w = 512;
function Edd(e) {
  if (!Array.isArray(e) || e.length > S) return;
  let n = [];
  for (let o of e) {
    if (typeof o !== "string" || o.length > w || !/^[A-Za-z0-9_-]+$/.test(o) || !To(o)?.toolName)
      return;
    n.push(o);
  }
  return n;
}
function Tdd(e, n) {
  return Pp(e.mcpDeniedTools ?? [], n)
    ? e
    : rro({ ...e, mcpDeniedTools: n }, { allow: [], deny: [], ask: [] }, "merge");
}
function Fze(e) {
  let n = e.mcpInfo?.nameKey !== void 0 && E7s() ? e.mcpInfo.nameKey : void 0,
    o = yM(e) ? [e.name] : [];
  if (!e.mcpInfo || (e.mcpInfo.denyKey === void 0 && n === void 0 && !pF())) return o;
  let r = ba(e),
    l = [...o, ...WZo(r)],
    t = `${Wm}${Nn(e.mcpInfo.serverName)}__`,
    c = r.slice(t.length),
    s = [e.mcpInfo.standardKey?.key, e.mcpInfo.denyKey, n].flatMap((i) =>
      i === void 0 ? [] : [`${Wm}${i}__${c}`],
    );
  return C([...l, ...s]).filter((i) => i !== r);
}
function Oen(e, n) {
  if (!n) return Xt(e, y);
  let o = cTe(e);
  return o ? `${Xt(o.serverName, y)} (from plugin ${Xt(o.pluginName, y)})` : Xt(e, y);
}
var y = 80;
function y4o(e, n) {
  if (e === n) return !0;
  if (P()) return !1;
  return sro(e, n);
}
function sro(e, n) {
  if (e === n) return !0;
  if (e.startsWith("plugin:") || n.startsWith("plugin:")) return !1;
  return Nn(e) === Nn(n);
}
function Y5r(e, n) {
  return iro(e)(To(n));
}
function Add(e) {
  let n = iro(e);
  return crs().filter((o) => [o, ...WZo(o)].some((r) => r === e || n(To(r))));
}
function iro(e) {
  let n = To(e);
  if (n === null) return () => !1;
  let o = n.toolName === void 0 || n.toolName === "*",
    r = n.toolName !== void 0 && EE(n.toolName) ? n.toolName : void 0,
    l;
  return (t) =>
    t !== null &&
    n.serverName === t.serverName &&
    (o || (t.toolName !== void 0 && r !== void 0 && (l ??= grs(r))(t.toolName)));
}
function SEa(e, n) {
  return (n.mcpInfo ? [`${Wm}${Nn(n.mcpInfo.serverName)}`] : Nae(n)).every(
    (o) => e === o || e.startsWith(`${o}__`),
  );
}
function Ien(e, n) {
  return Y5r(e, ba(n)) && SEa(e, n);
}
function Cdd(e, n) {
  if (!n.mcpInfo) return !1;
  if (!pF()) return Fze(n).some((r) => r === e || fat(e, { name: r }));
  let o = NWt(e, ba(n));
  return Fze(n).includes(e) || (o !== void 0 && o.rule === o.row) || fat(e, n);
}
function fat(e, n) {
  let o = n.mcpInfo ? NWt(e, ba(n)) : void 0;
  return (
    (o !== void 0 && fat(o.rule, { name: o.row })) ||
    Y5r(e, ba(n)) ||
    (e.startsWith(Wm) && Nae(n).includes(e)) ||
    Fze(n).some((r) => fat(e, { name: r }))
  );
}
export { E7s, kdd, Pen, vdd, rro, Edd, Tdd, Fze, Oen, y4o, sro, Y5r, Add, iro, SEa, Ien, Cdd, fat };
