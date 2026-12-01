// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yAt, KXe, VXe, jv, AZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { _W } from "/$bunfs/root/chunk-xs6bnakv.js";
import { jBt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xTa, fYr, op } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Akt } from "/$bunfs/root/chunk-swy8w906.js";
import { fK, wL } from "/$bunfs/root/chunk-hjy5w72d.js";
import { ds, Ia } from "/$bunfs/root/chunk-qtqktx6d.js";
var b9 = (e) => e.type === "local" && e.loadedFrom === "plugin";
var Paa = `uses ${yAt.map((e) => `"${e}"`).join(" or ")}, the names reserved for the skills synced from your claude.ai account`,
  y = /^[ -~]*$/,
  g = /[\u001B\u0080-\u009F\n\u000B\f\r\u2028\u2029]/;
function jJn(e) {
  return f(e) ?? (y.test(e) ? void 0 : E(e));
}
var h;
function E(e) {
  if (e.length > fYr) return p(e);
  let n = (h ??= _W(new Nd({ max: 8192, maxSize: 4194304, sizeCalculation: (a, s) => s.length }))),
    o = n.get(e);
  if (o !== void 0) return o || void 0;
  let r = p(e);
  return (n.set(OE(e), r ?? ""), r);
}
function p(e) {
  let n = e.trimEnd();
  if (!g.test(n)) return f(jBt(n));
  let o = op(n);
  return yAt.find((r) => {
    let a = 0;
    for (let s of r) if (((a = o.indexOf(s, a) + 1), a === 0)) return !1;
    return !0;
  });
}
var u = yAt.map((e) => [e, Akt(`${e}:`)]),
  c = u.every(([e]) => /^[a-z]/.test(e))
    ? new Set(u.flatMap(([e]) => [e.charAt(0), e.charAt(0).toUpperCase()]))
    : void 0;
function f(e) {
  if (typeof e === "string" && xTa.test(e) && c !== void 0 && !c.has(e.charAt(0))) return;
  let n = op(e);
  for (let [o, r] of u) {
    if (n === o || n.startsWith(`${o}:`)) return o;
    let a = r.length;
    if (
      Akt(e.slice(0, a)).toLowerCase().startsWith(r) ||
      (n !== e && Akt(n.slice(0, a)).startsWith(r))
    )
      return o;
  }
  return;
}
function uK(e) {
  return jJn(e) !== void 0;
}
function V7t(...e) {
  for (let n of e) {
    let o = jJn(n);
    if (o !== void 0)
      return `uses "${o}", a name reserved for the skills synced from your claude.ai account`;
  }
  return Paa;
}
function C(e) {
  return e.repository === AZo && e.accountSkillsWrapper === !0;
}
function Oaa(e) {
  return (
    e.type === "prompt" &&
    e.source === "plugin" &&
    e.pluginInfo !== void 0 &&
    C(e.pluginInfo) &&
    e.pluginInfo.hostNamedSkillsFolder === !0
  );
}
function sxe(e) {
  return (
    e.loadedFrom === "syncedSkills" ||
    (e.type === "prompt" && e.source === "plugin" && e.pluginInfo !== void 0 && C(e.pluginInfo))
  );
}
function hGe(e) {
  if (sxe(e)) return !1;
  if (uK(e.name)) return !0;
  let n = ds(e);
  return n !== e.name && uK(n);
}
var N = "tengu_plaid_harbor";
function eYe() {
  return S(N, !0) !== !1;
}
function h3l(e, n) {
  let o = new Set(n.filter(sxe).map((r) => op(r.name)));
  return e.filter(
    (r) => sxe(r) || !(o.has(op(r.name)) || [r.name, ds(r)].some((a) => f(a) === void 0 && uK(a))),
  );
}
function WJn(e) {
  return !(e.type === "prompt" && e.source === "plugin") && hGe(e) && eYe();
}
function gGe(e, n) {
  if (n.length === 0 || !e.some((r) => r.loadedFrom === "syncedSkills")) return [...e];
  let o = new Set();
  return (YTn(o, n), pjr(e, o));
}
function qTn(e, n, o = !1) {
  if (typeof n !== "string") return;
  if (!o && uK(n)) return;
  e.add(op(n));
}
function ixe(e, n) {
  let o = sxe(n);
  qTn(e, n.name, o);
  let r = ds(n);
  if (r !== n.name) qTn(e, r, o);
  for (let a of n.aliases ?? []) qTn(e, a, o);
}
function Iaa(e, n) {
  e.add(op(n.name));
  for (let o of n.aliases ?? []) e.add(op(o));
}
function YTn(e, n) {
  for (let o of n) if (o.loadedFrom !== "syncedSkills") ixe(e, o);
}
function A(e, n) {
  return op(jv(e.name)) === "" || n.has(op(e.name)) || n.has(op(KXe(ds(e))));
}
var cjr = fYr;
function ujr(e, n) {
  let o = [];
  for (let r of e) {
    let a = ds(r);
    if (typeof r.name !== "string" || typeof a !== "string") {
      let s = [r.name, a].map((d) => (Array.isArray(d) ? "array" : typeof d)),
        l = [r.type, r.type === "prompt" ? r.source : void 0, r.loadedFrom, r.kind].map((d) =>
          typeof d === "string" && /^[\w-]{1,24}$/.test(d) ? d : typeof d,
        );
      i(
        Error(
          `Command not listed: its name or display name is not a string. Types of its name and display name: ${s.join(", ")}. Its command type, source, loadedFrom and kind: ${l.join(", ")}`,
        ),
      );
      continue;
    }
    if (r.isMcp === !0 && [r.name, a, ...(r.aliases ?? [])].some((s) => s.length > cjr)) {
      t(`MCP command not listed: its name, display name or an alias has over ${cjr} characters`);
      continue;
    }
    if (WJn(r)) {
      n(r);
      continue;
    }
    o.push(sxe(r) ? r : m(r, uK));
  }
  return o;
}
function m(e, n) {
  let o = e.aliases;
  if (!o) return e;
  let r = o.filter((a) => !n(a));
  if (r.length === o.length) return e;
  return { ...e, aliases: r.length ? r : void 0 };
}
function GJn(e, n) {
  if (!e.some((s) => b9(s) && s.aliases !== void 0)) return e;
  let r = jn(),
    a = new Set();
  return (
    YTn(
      a,
      n.filter(
        (s) =>
          !b9(s) &&
          !(s.holdsMovedName && e.some((l) => l.name === s.name)) &&
          (!r || s.type !== "prompt" || s.source === "builtin" || s.source === "bundled") &&
          Ia(s),
      ),
    ),
    e.map((s) => (b9(s) ? m(s, (l) => a.has(op(l))) : s))
  );
}
function D2s(e, n) {
  return e.includes(":") || e.startsWith("mcp__") || n.has(e);
}
function Maa(e) {
  return fjr(e, () => !0);
}
function Daa(e, n) {
  if (e.loadedFrom !== "syncedSkills") return e;
  if (A(e, n)) return null;
  return fjr(e, (o) => D2s(op(o), n));
}
function fjr(e, n) {
  let o = m(e, n);
  if (o.loadedFrom !== "syncedSkills") return o;
  let r = ds(o);
  if (KXe(r) === r || gHt(o) !== void 0) return o;
  let a = KXe(r);
  return { ...o, userFacingName: () => a };
}
function gHt(e) {
  return e.type === "prompt" &&
    e.loadedFrom === "syncedSkills" &&
    e.unqualifiedName != null &&
    (e.aliases?.includes(e.unqualifiedName) ?? !1)
    ? e.unqualifiedName
    : void 0;
}
function S1o(e) {
  let n = gHt(e);
  return n !== void 0 && VXe(n) ? n : void 0;
}
function pjr(e, n, o) {
  let r = [];
  for (let a of e) {
    let s = Daa(a, n);
    if (s === null) {
      o?.(a);
      continue;
    }
    if (s.loadedFrom === "syncedSkills") Iaa(n, s);
    r.push(s);
  }
  return r;
}
function g3l(e, n) {
  let o = new Set();
  for (let r of n) if (wL(r)) o.add(op(r.name));
  return e.filter((r) => !fK(r) || !o.has(op(r.name)));
}
function mjr(e) {
  return e.filter((n) => n.type === "prompt" && (n.loadedFrom === "mcp" || n.isMcp === !0));
}
export {
  Paa,
  jJn,
  uK,
  V7t,
  Oaa,
  sxe,
  hGe,
  eYe,
  h3l,
  WJn,
  b9,
  gGe,
  qTn,
  ixe,
  Iaa,
  YTn,
  cjr,
  ujr,
  GJn,
  D2s,
  Maa,
  Daa,
  fjr,
  gHt,
  S1o,
  pjr,
  g3l,
  mjr,
};
