// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ai, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { b_, Jce, DL, T9r, _hd, n3o, bMn, gOe, rw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { q8t, vjs, GFo, zFo, X8t, o9, v0e } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Kt } from "/$bunfs/root/chunk-h56r03bj.js";
function Dzi(e) {
  let r = bMn("sonnet", e),
    n = bMn("opus", e),
    l = bMn("haiku", e);
  return r === void 0 || n === void 0 || l === void 0 ? void 0 : q8t(n, r, l);
}
function MAl(e) {
  let r = !1;
  _hd(() => {
    try {
      let n = ve();
      return T9r(n) ? I(n, e()) : [];
    } catch (n) {
      if (!r)
        (r = !0),
          t(
            `[model-access] could not build the lists of older models, so a refused model will not step down: ${n instanceof Error ? n.name : "unknown error"}`,
            { level: "error" },
          );
      return [];
    }
  });
}
function I(e, r) {
  let n = Dzi(e);
  if (n === void 0) return [];
  let l = xt().modelOverrides,
    c = Jce(),
    g = r?.trim(),
    y = zFo(g !== void 0, GFo(g), gOe(), g),
    v = y === void 0 ? void 0 : vjs(y.trim()),
    M = [];
  for (let o of X8t(n, l)) {
    if (o.tier === v || n3o(e, o.tier)) continue;
    let { documentTarget: a } = n[o.tier],
      f = a?.modelId ?? p(o.defaultKey, e, c);
    if (f === null) continue;
    let m = v0e(o.defaultKey, o.tier, a !== void 0),
      h = m.findIndex((d) => {
        let i = p(d, e, c);
        return i !== null && DL(i);
      }),
      s = h < 0 ? m : m.slice(0, h),
      P = new Set(s.filter((d) => Boolean(l?.[ai[d].firstParty]))),
      u = s.find((d) => P.has(d) && !o9(String(b_()[d]))),
      S = [
        ...(o9(f) ? [] : [a === void 0 ? L(o.defaultKey, f) : { id: f, name: a.name }]),
        ...(u === void 0 ? s : s.slice(0, s.indexOf(u))).flatMap((d) => {
          let i = p(d, e, c);
          return i === null || P.has(d) || o9(i) ? [] : [L(d, i)];
        }),
        ...(u === void 0 ? [] : [L(u, Kt(String(b_()[u])))]),
      ];
    if (S.length > 0) M.push({ provider: e, tier: o.tier, envVar: o.envVar, rungs: S });
  }
  return M;
}
function p(e, r, n) {
  return ai[e][r] === null ? null : n[e];
}
function L(e, r) {
  let n = ai[e].firstParty;
  return { id: r, name: rw(n) ?? n };
}
export { Dzi, MAl };
