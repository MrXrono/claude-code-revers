// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { E1 } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var sgn = E1(() => a().rowStaged);
function v() {
  return a().attestationEnforcement;
}
function ybl() {
  return v() === "not_enforced";
}
var m = /^[A-Za-z_$][\w$.]{0,63}$/;
function UOt(e) {
  try {
    let t = e instanceof Error ? e.name : typeof e;
    return typeof t === "string" && m.test(t) ? t : "unnamed";
  } catch {
    return "unnamed";
  }
}
function b(e, t) {
  if (e === void 0) return "deliver";
  if (t === e) return "repeat";
  return e === "served" && t === "refused" ? "deliver" : "out_of_order";
}
function g(e) {
  return typeof e === "object" && e !== null && "then" in e && typeof e.then === "function";
}
function y(e, t) {
  if (!g(e)) return;
  Promise.resolve(e).catch((s) => {
    try {
      t?.(UOt(s));
    } catch {}
  });
}
function V() {
  let e,
    t = [],
    s = !1,
    c = [],
    f = (r) => () => {
      t = t.filter((n) => n !== r);
    },
    h = (r, n, o) => {
      try {
        return (y(r.listener(n, f(r)), o), null);
      } catch (i) {
        return UOt(i);
      }
    },
    l = ({ verdict: r, onRejected: n }) => {
      e = r;
      let o = t,
        i = 0,
        d = [];
      for (let u of o) {
        if (!t.includes(u)) continue;
        i++;
        let S = h(u, r, n);
        if (S !== null) d.push(S);
      }
      if (r !== "served") t = [];
      return { listeners: i, threw: d };
    },
    p = () => {
      let r = [];
      while (c.length > 0) r.push(...l(c.shift()).threw);
      return r;
    };
  return {
    current: () => e,
    subscribe: (r) => {
      let n = { listener: r },
        o = f(n);
      if (e === void 0) return ((t = [...t, n]), o);
      let i = e;
      if (i === "served") t = [...t, n];
      let d = s;
      s = !0;
      try {
        let u = r(i, o);
        if (g(u)) Promise.resolve(u).catch(() => {});
      } catch (u) {
        throw (o(), u);
      } finally {
        if (!d) p(), (s = !1);
      }
      return o;
    },
    publish: (r, n) => {
      let o = c.at(-1)?.verdict ?? e,
        i = b(o, r);
      if (i === "repeat") return { kind: "repeat" };
      if (i === "out_of_order") return { kind: "out_of_order", basis: o };
      if ((c.push({ verdict: r, onRejected: n }), s)) return { kind: "queued" };
      s = !0;
      try {
        let d = l(c.shift());
        return { kind: "delivered", listeners: d.listeners, threw: [...d.threw, ...p()] };
      } finally {
        (c.length = 0), (s = !1);
      }
    },
    reset: () => {
      (e = void 0), (t = []), (s = !1), (c.length = 0);
    },
  };
}
var w = new W(() => ({
  rowStaged: ze(),
  streamReconnected: ze(),
  statusVouched: ze(),
  attestationEnforcement: "unknown",
  verdict: V(),
}));
function a() {
  return w.of(F().host);
}
var _bl = Object.freeze({
    current: () => a().verdict.current(),
    subscribe: (e) => a().verdict.subscribe(e),
  }),
  Sbl = (e, t) => a().verdict.publish(e, t);
export { sgn, ybl, UOt, _bl, Sbl };
