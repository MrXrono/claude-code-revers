// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, om } from "/$bunfs/root/chunk-j1694q4f.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Qan } from "/$bunfs/root/chunk-16659z4r.js";
import { Mr, Fct, jv, KNn, Rs, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Yt, FIe } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ge, xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { QP, Rt, vOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { M7 } from "/$bunfs/root/chunk-tgngjq0q.js";
import { s4r } from "/$bunfs/root/chunk-wpzkgvee.js";
import { Dj } from "/$bunfs/root/chunk-hk9vg122.js";
import { Yy, ero } from "/$bunfs/root/chunk-b61y9gkf.js";
import { Mro } from "/$bunfs/root/chunk-ttd9rb2s.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
var S = new Ue(() => ({ read: !1, brought: {}, skillOverrides: {} })),
  h = new Ue(() => ({ saved: {}, standing: new Set() }));
function H6l(e) {
  return h.peek(F())?.standing.has(e) === !0;
}
function mia() {
  return S.peek(F())?.read === !1;
}
function c() {
  return S.peek(F())?.skillOverrides;
}
var d = { on: 0, "name-only": 1, "user-invocable-only": 2, off: 3 },
  f = ["policySettings", "flagSettings"];
function vN(e, r) {
  return e == null || r == null ? void 0 : Mr(e, r);
}
function Trt(e) {
  return e !== "__proto__";
}
function y(e) {
  for (let r of [xt().skillOverrides, c()])
    for (let n of e) {
      let o = vN(r, n);
      if (o !== void 0) return o;
    }
  return;
}
function C(e) {
  for (let r of e)
    for (let n of f) {
      let o = vN(ge(n)?.skillOverrides, r);
      if (o !== void 0) return o;
    }
  return;
}
function eHt(e) {
  let r = e.unqualifiedName;
  if (r == null) return;
  if (e.loadedFrom !== "syncedSkills") return r;
  return e.bareNameReserved ? void 0 : r;
}
function v(e) {
  let r = e.reservedLabels ?? [];
  return [
    ...(e.aliases ?? []),
    ...(e.unqualifiedName != null ? [e.unqualifiedName] : []),
    ...Mro(e).filter((n) => !r.includes(n)),
  ];
}
function m(e, r) {
  let n = tHt(e, r.reservedLabels ?? []);
  return n === void 0 || n === "on" ? void 0 : n;
}
function u(e, r) {
  return e === void 0 ? r : r !== void 0 && d[r] > d[e] ? r : e;
}
function tHt(e, r) {
  let n;
  for (let o of r) {
    let l = vN(e, o);
    if (l !== void 0 && (n === void 0 || d[l] > d[n])) n = l;
  }
  return n;
}
function zBo(e) {
  let r = eHt(e),
    n = e.reservedLabels ?? [];
  return [
    ...(r != null ? [r] : []),
    ...(e.loadedFrom === "mcp" ? Mro(e).filter((o) => !n.includes(o)) : []),
  ];
}
function x(e, r) {
  let n = [e.name, ...r],
    o,
    l;
  for (let a of f) {
    let s = ge(a)?.skillOverrides;
    (o = u(o, tHt(s, n))), (l = u(l, m(s, e)));
  }
  if (o !== void 0) return u(o, l);
  for (let a of FIe) {
    if (!Yt(a)) continue;
    let s = tHt(ge(a)?.skillOverrides, n);
    if (s !== void 0) return u(s, l);
  }
  return u(tHt(c(), n), l);
}
function KBo(e) {
  return g(e, "all");
}
function g(e, r) {
  let n = zBo(e);
  if (e.loadedFrom === "mcp") return x(e, n);
  let o = (r === "all" ? y : C)([e.name, ...n]),
    l = v(e);
  if (!l.length) return o;
  for (let a of f) {
    let s = ge(a)?.skillOverrides;
    if (vN(s, e.name) !== void 0) break;
    let p = tHt(s, l);
    if (p !== void 0 && (o === void 0 || d[p] > d[o])) o = p;
    if (n.some((O) => vN(s, O) !== void 0)) break;
  }
  return o;
}
function C7t(e) {
  if (e.source !== "plugin") return k(e, "all");
  let r;
  for (let n of b(e)) {
    let o = jv(n),
      l = {
        name: n,
        unqualifiedName: o,
        loadedFrom: "syncedSkills",
        bareNameReserved: !(e.aliases ?? []).includes(o),
      },
      a = k(l, "administrator");
    if (a !== void 0 && (r === void 0 || d[a.value] > d[r.value])) r = a;
  }
  return r;
}
function b(e) {
  let r = e.pluginInfo === void 0 ? void 0 : Rr(e.pluginInfo.repository);
  if (r !== void 0 && r !== Rs) return [];
  if (!Dj() && e.pluginInfo?.followsSyncedSkillState !== !0) return [];
  return KNn(e).filter(Fct);
}
function w(e) {
  let r = e.pluginInfo?.followsSyncedSkillState === !0,
    n;
  for (let o of b(e)) {
    let l = jv(o),
      a = y(r || (e.aliases ?? []).includes(l) ? [o, l] : [o]);
    if (r || a === "user-invocable-only") n = u(n, a);
  }
  return n;
}
function k(e, r) {
  let n = v(e),
    o;
  for (let l of f) {
    let a = ge(l)?.skillOverrides,
      s =
        e.loadedFrom === "mcp"
          ? u(tHt(a, [e.name, ...n]), m(a, e))
          : (vN(a, e.name) ?? tHt(a, n) ?? m(a, e));
    if (s === void 0) continue;
    if (e.loadedFrom !== "mcp") {
      o = { value: s, source: l };
      break;
    }
    if (o === void 0 || d[s] > d[o.value]) o = { value: s, source: l };
  }
  return o === void 0 ? void 0 : { value: g(e, r) ?? o.value, source: o.source };
}
var E = new Set(["auto-mode-setup"]);
function eHe(e) {
  if (e.type === "prompt" && e.hiddenBehindPlugin !== void 0) return "off";
  if ((e.type === "local-jsx" || e.type === "local") && E.has(e.name))
    return vN(xt().skillOverrides, e.name) === "off" ? "off" : "on";
  if (e.type !== "prompt") return "on";
  if (e.source === "plugin") return u(C7t(e)?.value, w(e)) ?? "on";
  let r = xt(),
    n = KBo(e) ?? "on";
  if (s4r(e, r)) return n === "off" ? "off" : "user-invocable-only";
  return n;
}
function mse(e) {
  let r = eHe(e);
  return r === "user-invocable-only" || r === "off";
}
function xS(e) {
  return eHe(e) === "off";
}
function R7t(e) {
  return e.type === "prompt"
    ? e.source === "builtin" || e.source === "bundled"
    : e.loadedFrom !== "mcp" && e.registeredBy === void 0;
}
function p9(e) {
  if (ao().commandsOffHere?.(e)) return !1;
  if (!e.availability) return !0;
  for (let r of e.availability)
    switch (r) {
      case "claude-ai":
        if (Rt()) return !0;
        break;
      case "console":
        if (!Rt() && !vOe() && Sa()) return !0;
        break;
      case "console-profile":
        if (M7() === "user_oauth" && QP()) return !0;
        break;
      default: {
        let n = r;
        break;
      }
    }
  return !1;
}
function nHt(e, r) {
  return `${e}:${r}`;
}
function _Tn(e, r) {
  return e.type === "prompt" && e.loadedFrom !== "syncedSkills" && e.unqualifiedName === r;
}
function pj(e) {
  return e.type === "prompt" && e.unqualifiedName != null ? e.unqualifiedName : e.name;
}
function x7t(e) {
  return e.type === "prompt" && e.unqualifiedName != null && e.loadedFrom !== "syncedSkills"
    ? e.unqualifiedName
    : e.name;
}
function YRe(e) {
  let r = new Set(),
    n = !1;
  for (let l of e) {
    if (
      l.type !== "prompt" ||
      (l.loadedFrom !== "plugin" && l.loadedFrom !== "bundled" && l.loadedFrom !== "mcp")
    )
      continue;
    if (l.disableModelInvocation || mse(l)) continue;
    if (l.loadedFrom === "mcp") n = !0;
    let a = l.name.lastIndexOf(":");
    if (a > 0) r.add(l.name.slice(a + 1));
  }
  if (r.size === 0) return e;
  let o = ao().fallbackShadowTelemetryLogged;
  return e.filter((l) => {
    if (!RSt(l)) return !0;
    if (!r.has(l.name)) return !0;
    return (
      t(
        `Dropping fallback skill '${l.name}' \u2014 a plugin/MCP skill with the same suffix is loaded`,
      ),
      !1
    );
  });
}
function e1r(e) {
  if (om()) return [];
  if (Yy())
    return e.filter(
      (r) =>
        r.type === "prompt" &&
        r.loadedFrom === "mcp" &&
        !ero(r.mcpInfo) &&
        !r.disableModelInvocation &&
        !mse(r),
    );
  return [];
}
function _be(e) {
  return (
    e.type === "prompt" &&
    !e.disableModelInvocation &&
    !mse(e) &&
    (e.source === "builtin" ||
      e.loadedFrom === "bundled" ||
      e.loadedFrom === "skills" ||
      e.loadedFrom === "syncedSkills" ||
      e.loadedFrom === "attachedFolder" ||
      e.loadedFrom === "userElsewhere" ||
      e.loadedFrom === "commands_DEPRECATED" ||
      e.hasUserSpecifiedDescription ||
      !!e.whenToUse)
  );
}
function VBo(e) {
  if (e.requires) return { workspace: e.requires.workspace ?? !1, ink: e.requires.ink ?? !1 };
  switch (e.type) {
    case "prompt":
      return { workspace: !1, ink: !1 };
    case "local":
      return { workspace: !0, ink: !1 };
    case "local-jsx":
      return { workspace: !0, ink: !0 };
  }
}
function hia(e) {
  return !VBo(e).workspace || e.thinClientDispatch !== void 0;
}
function P7t(e, r) {
  if (e.type === "prompt") return "post-text";
  switch (e.thinClientDispatch) {
    case "post-text":
      return "post-text";
    case "control-request":
    case "local-then-rpc":
      return e.type === "local" && !r ? "unavailable" : "local";
    case "twin":
      return "post-text";
    case void 0:
      return e.type === "local-jsx" || !VBo(e).workspace ? "local" : "post-text";
  }
}
function tHe(e) {
  if (om()) return [];
  return e.filter(oHt);
}
function oHt(e) {
  return (
    (e.type === "prompt" && !e.disableNonInteractive) ||
    (e.type === "local" && e.supportsNonInteractive)
  );
}
function _Jn(e) {
  if (e.userInvocable === !1 || e.rowFromHost || xS(e)) return !1;
  if (!Qan()) return !0;
  try {
    return e.isHidden !== !0;
  } catch (r) {
    return (i(r), !0);
  }
}
function rHt(e) {
  return rm(e, (r) => r.name).filter(_Jn);
}
function RSt(e) {
  return e.type === "prompt" && e.fallback === !0 && e.loadedFrom !== "syncedSkills";
}
export {
  H6l,
  mia,
  vN,
  Trt,
  eHt,
  tHt,
  zBo,
  KBo,
  C7t,
  eHe,
  mse,
  xS,
  R7t,
  p9,
  nHt,
  _Tn,
  pj,
  x7t,
  YRe,
  e1r,
  _be,
  VBo,
  hia,
  P7t,
  tHe,
  oHt,
  _Jn,
  rHt,
  RSt,
};
