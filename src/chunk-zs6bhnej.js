// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Oo, y2e, Yj, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  l7n,
  gN,
  lhe,
  ibe,
  p3e,
  Rot,
  sjl,
  _0e,
  d7n,
  Rvn,
  ajl,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { wp } from "/$bunfs/root/chunk-ggpha375.js";
var h = { announcement: void 0, advisorModel: void 0, advisorDeferred: !1, advisorActive: !1 };
function D_r(
  e,
  o,
  {
    querySource: l,
    resumeActive: u,
    baseModel: d,
    carrier: n,
    toolChangesRide: g,
    withdrawAdvisor: a,
  },
) {
  try {
    let y = Oo(l),
      f = o.getAdvisorSetting(),
      s = g(),
      p = wp(e, "advisor_tool").filter(
        (c) => c.type === "attachment" && c.attachment.type === "advisor_tool",
      ),
      v = d7n(p);
    if (u || y === "auxiliary") {
      let c = n?.advisorHeld ?? L_r(v) ?? H(f, d, s),
        A =
          c.model === void 0 && s && !c.refused ? { model: _0e(f, d.model), viaToolChange: !0 } : c,
        b = B(_(A, s), v, d);
      return a && b.advisorDeferred && (b.advisorActive || Rvn(p) === "add")
        ? {
            ...b,
            advisorActive: !1,
            announcement: {
              type: "advisor_tool",
              available: !1,
              model: b.advisorModel,
              toolChange: "remove",
            },
          }
        : b;
    }
    let r = n?.advisorHeld;
    if (r === void 0) {
      if (((r = L_r(v) ?? H(f, d, s)), n !== void 0)) n.advisorHeld = r;
    } else if (r.model === void 0 && s && !r.refused) {
      let c = _0e(f, d.model);
      if (c !== void 0) {
        if (((r = { model: c, viaToolChange: !0 }), n !== void 0)) n.advisorHeld = r;
      }
    }
    let T = _(r, s),
      k = r.viaToolChange && !s && r.inFallback !== !0,
      m = N(p, f, d, T, k),
      R = r.model === void 0 || v !== void 0 || C(r.model, d),
      F = s ? !1 : r.inFallback === !0 || R;
    if (n !== void 0 && r.viaToolChange && (r.inFallback === !0) !== F) {
      let { inFallback: c, ...A } = r;
      n.advisorHeld = F ? { ...A, inFallback: !0 } : A;
    }
    let q =
      m === void 0
        ? v
        : m.available
          ? { available: !0, model: m.model, toolChange: m.toolChange !== void 0, byBase: !1 }
          : {
              available: !1,
              model: m.model,
              toolChange: m.toolChange !== void 0,
              byBase: m.byBase === !0,
            };
    return { ...B(T, q, d), announcement: m };
  } catch (y) {
    return (i(y), h);
  }
}
function w(e, o, l) {
  return {
    announcement: void 0,
    advisorModel: e,
    advisorDeferred: e !== void 0 && o,
    advisorActive: e !== void 0 && l,
  };
}
function B(e, o, l) {
  if (e.model === void 0 || !C(e.model, l)) return h;
  if (e.viaToolChange) return w(e.model, !0, o?.available === !0);
  if (e.standby && o === void 0) return h;
  if (o !== void 0 && !o.available && o.toolChange && !o.byBase) return h;
  return w(e.model, !1, !0);
}
function _(e, o) {
  return e.viaToolChange && !o ? { ...e, viaToolChange: !1 } : e;
}
function L_r(e) {
  if (e === void 0) return;
  return { model: e.model, viaToolChange: e.toolChange };
}
function H(e, o, l) {
  let u = _0e(e, o.model);
  if (u !== void 0 || !l || e) return { model: u, viaToolChange: l };
  let d = O(o);
  return d === void 0
    ? { model: void 0, viaToolChange: !0 }
    : { model: d, viaToolChange: !0, standby: !0 };
}
function O(e) {
  if (!Ls() || !gN() || !lhe(e.model)) return;
  let o = ibe(),
    l = [...o.filter((u) => !S(u)), ...o.filter((u) => S(u))];
  for (let u of l) {
    let d = _0e(u, e.model);
    if (d === void 0 || !sjl(e.model, d)) continue;
    if (y2e(d)) return d;
    t(`[AdvisorTool] No standby advisor entry - this org is not known to serve ${d}`);
    return;
  }
  return;
}
function S(e) {
  return Yj(on(e));
}
function N(e, o, l, u, d = !1) {
  let n = d7n(e),
    g = u ?? L_r(n) ?? { model: _0e(o, l.model), viaToolChange: !1 },
    a = g.model,
    y = Rvn(e) === "add";
  if (a === void 0 || !C(a, l)) {
    let v = g.viaToolChange || d,
      r = gN() && Boolean(o);
    if (n?.available !== !0) {
      if (!v || a === void 0 || n === void 0) return;
      if (n.byBase && !r)
        return { type: "advisor_tool", available: !1, model: a, toolChange: "remove" };
      if (n.toolChange && !n.byBase && r)
        return { type: "advisor_tool", available: !1, model: a, toolChange: "remove", byBase: !0 };
      return;
    }
    if (a === void 0) return { type: "advisor_tool", available: !1 };
    if (!v) return { type: "advisor_tool", available: !1, model: a, byBase: !0 };
    return r
      ? { type: "advisor_tool", available: !1, model: a, toolChange: "remove", byBase: !0 }
      : { type: "advisor_tool", available: !1, model: a, toolChange: "remove" };
  }
  let f = ajl(e);
  if (g.viaToolChange) {
    if (_0e(o, l.model) === void 0)
      return y || n?.available === !0
        ? { type: "advisor_tool", available: !1, model: a, toolChange: "remove" }
        : void 0;
    if (y && n?.available !== !1)
      return f ? void 0 : { type: "advisor_tool", available: !0, model: a, toolChange: "add" };
    return f
      ? { type: "advisor_tool", available: !0, model: a, abbreviated: !0, toolChange: "add" }
      : { type: "advisor_tool", available: !0, model: a, toolChange: "add" };
  }
  let s = { type: "advisor_tool", available: !0, model: a },
    p = { ...s, abbreviated: !0 };
  if (d) {
    if (_0e(o, l.model) === void 0)
      return n?.available === !0 || (n !== void 0 && n.byBase) || (n === void 0 && g.standby !== !0)
        ? { type: "advisor_tool", available: !1, model: a, toolChange: "remove" }
        : void 0;
    if (n?.available === !0) return f ? void 0 : s;
    return f ? p : s;
  }
  if (n === void 0) return g.standby ? void 0 : s;
  if (n.available) return f ? void 0 : s;
  if (n.toolChange && !n.byBase) return;
  return f ? p : s;
}
function C(e, o) {
  return l7n() && p3e(e) && lhe(o.model) && Rot(o.model, e);
}
export { D_r, L_r };
