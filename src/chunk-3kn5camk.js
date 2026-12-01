// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, B } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { aO } from "/$bunfs/root/chunk-q25ar9dv.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { jOn, _at } from "/$bunfs/root/chunk-nctk1ycw.js";
import { v6, CH, Vn, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { _b } from "/$bunfs/root/chunk-2qvzymv8.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var l = 100,
  m = 2000000,
  x = 1000,
  _ = 3000,
  P = m / 10;
function q0e(e, n = () => !1, t = () => !1) {
  let o = 0,
    s = 0,
    r = _,
    d = !1,
    f = !1;
  e.on("data", (h) => {
    if (n()) {
      e.pause(), ei().then(() => e.resume());
      return;
    }
    let p = performance.now();
    if (p >= o) {
      if (s < P) (r += l), (d = !1);
      else if (d && s <= m) r -= l;
      if (p - o >= l) r += p - o;
      (r = Math.max(0, Math.min(r, _))), (d &&= r > 0), (o = p + l), (s = 0);
    }
    s += h.length + x;
    let S = s > m;
    if (!S && !d) return;
    if ((e.pause(), f)) return;
    f = !0;
    let u = 0;
    if (S) {
      if (((u = o - p), t())) (u = Math.max(0, u - r)), (r = Math.max(0, r - l));
      (o = p + u), (d = u === 0);
    }
    (u > 0 ? G(u) : ei()).then(() => {
      (o = Math.max(o, performance.now())), e.read(), (f = !1), e.resume();
    });
  });
}
var g = new W(() => ({ clears: 0, isReported: !1 })),
  v = /^([0-9a-f-]{36})\.(0|[1-9][0-9]{0,8})$/,
  I = "";
function H4l(e, n) {
  if (n === void 0) return;
  let t = g.of(e),
    [, o, s] = (typeof n === "string" && v.exec(n)) || [];
  if (o === void 0 || ct(o) === null) {
    if ((Psa(e), n !== I)) a("mcp_serve_child_session_id", "malformed");
    return;
  }
  let r = Number(s);
  if (r < t.clears) {
    a("mcp_serve_child_session_id", "stale");
    return;
  }
  if (((t.id = o), (t.clears = r), !t.isReported))
    (t.isReported = !0), c("mcp_serve_child_session_id");
}
function Psa(e) {
  g.of(e).id = void 0;
}
function Ete() {
  return g.of(F().host).id ?? B();
}
function grt(e) {
  if (e.scope !== void 0 && v6(e.scope)) return !0;
  return e.pluginSource !== void 0 && (_at(e.pluginSource) || ZXn(e));
}
function UJ(e, n) {
  if (!grt(e)) return n();
  let { pluginSource: t } = e;
  return aO(
    n,
    t === void 0
      ? {}
      : { keepsWrite: (o) => Ft(o) === Ft(t), withoutConnectionValues: !_at(t) && ZXn(e) },
  );
}
function ZXn(e) {
  if (e.pluginSource === void 0) return e.scope !== void 0 && v6(e.scope);
  let n = Ft(e.pluginSource);
  return hzs().some((t) => Ft(t) === n);
}
function eJn(e) {
  let n = `${_b(e)}_`;
  return (
    n.startsWith("plugin_") &&
    hzs().some((t) => {
      let { name: o } = Vn(t);
      return [o, CH(o, t)].some((s) => n.startsWith(`${_b(`plugin:${s}`)}_`));
    })
  );
}
function hzs() {
  return [...(jOn() ?? []), ...Z().namedByOrganization.listedPluginIds];
}
function Y0e(e, n) {
  i(Ze(H(e), n));
}
export { H4l, Psa, Ete, q0e, grt, UJ, ZXn, eJn, hzs, Y0e };
