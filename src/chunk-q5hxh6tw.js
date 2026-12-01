// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af, pP, qCt, tnr } from "/$bunfs/root/chunk-j1694q4f.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { dVo, le, e4r } from "/$bunfs/root/chunk-jzqawf6h.js";
import { BSe, OT, IT, bC } from "/$bunfs/root/chunk-sqdfr8gs.js";
import { uf } from "/$bunfs/root/chunk-rx607c1h.js";
function tet() {
  if (!Zt()) return !0;
  return Af() !== null && qCt();
}
function Fgl(e) {
  let t = pP(e),
    n = tnr(e);
  return () => {
    t(), n();
  };
}
function Xmn() {
  if (le().autoReact.enabledMemo !== !0) return new Set();
  return new Set(Array.from(u(), (e) => e.slug));
}
function cOt() {
  let { autoReact: e, durable: t, live: n, wakes: r } = le(),
    i = new Set();
  if (e.enabledMemo === !1 || e.userDisarmed) return i;
  for (let [o, s] of n.bootingWiredArms) {
    if (
      s.scanGeneration !== r.scanGeneration ||
      n.retiredInFlightArms.has(o) ||
      t.stopLatches.isStopped(o)
    )
      continue;
    if (!OT(o) || (s.freshPublish && bC(o) && s.stopGeneration === BSe(o))) i.add(o);
  }
  return i;
}
function* u() {
  for (let e of le().live.supervisors.values())
    if (!e.stopped && e.autoReactWiring !== void 0 && !IT(e.slug)) yield e;
}
function _vs(e) {
  let { live: t } = le();
  for (let n of u())
    if (e?.reconnecting !== !0 || n.timer !== void 0 || t.inFlightSubscribes.has(n.slug)) return !0;
  return !1;
}
function $gl() {
  return le().autoReact.enabledMemo === !0 && _vs({ reconnecting: !0 });
}
function SAo(e) {
  let t = le().live;
  for (let n of e) {
    let r = t.supervisors.get(n);
    if (r !== void 0) dVo(r), t.supervisors.delete(n);
    t.heardVersions.delete(n), e4r(n);
  }
  l(e);
}
function l(e) {
  let t = le().live;
  for (let n of e)
    if (t.inFlightSubscribes.has(n) && !t.supervisors.has(n))
      t.retiredInFlightArms.add(n), t.bootingWiredArms.delete(n), t.inFlightWiredIntent.delete(n);
}
var Jmn = 1e4;
function a() {
  return le().autoReact.unattendedReplies;
}
function hHi(e) {
  let t = a();
  t.set(e, Math.min((t.get(e) ?? 0) + 1, Jmn));
}
function gHi(e, t) {
  if (t > 0) {
    let n = a();
    n.set(e, Math.min((n.get(e) ?? 0) + t, Jmn));
  }
}
function Ugl(e) {
  let t = a(),
    n = t.get(e) ?? 0;
  return (t.delete(e), n);
}
function LSr() {
  let e = le().autoReact,
    t = e.unattendedReplies;
  e.unattendedReplies = new Map();
  let n = 0;
  for (let r of t.values()) n += r;
  return { total: n, bySlug: t };
}
function HSr(e, { where: t, stop: n }) {
  return uf(
    `Claude auto-replied to ${e} ${P(e, "comment")}${t} while you were away.${n}`,
    "notice",
  );
}
export { tet, Fgl, Xmn, cOt, _vs, $gl, SAo, Jmn, hHi, gHi, Ugl, LSr, HSr };
