// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { VS } from "/$bunfs/root/chunk-8ve7antc.js";
import { LAe, GBe, Ipt } from "/$bunfs/root/chunk-049y7yw1.js";
import { fn, D, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
V();
function sh(r = !0) {
  return p(r, LAe);
}
function Gqe(r = !0) {
  return p(r, GBe);
}
function p(r, n) {
  "use no memo";
  return Pt(r ? Ipt : C, r ? () => n() : n);
}
function C() {
  return () => {};
}
function w() {
  return d(VS);
}
var D1 = (r, n) => {
    let o = setTimeout(r, n);
    return () => clearTimeout(o);
  },
  wpe = () => () => {},
  iwo = () => null;
function d(r) {
  let n = new Map(),
    o = null,
    l = r,
    c = performance.now(),
    i = 0;
  function s() {
    i = performance.now() - c;
    for (let t of n.keys()) t();
  }
  function u() {
    if ([...n.values()].some(Boolean)) {
      if (o !== null) clearInterval(o);
      else i = performance.now() - c;
      o = setInterval(s, l);
    } else if (o !== null) clearInterval(o), (o = null);
  }
  function f(t, a) {
    return (
      n.set(t, a),
      u(),
      () => {
        n.delete(t), u();
      }
    );
  }
  return {
    subscribeKeepAlive(t) {
      return f(t, !0);
    },
    subscribeFollower(t) {
      return f(t, !1);
    },
    now() {
      if (o !== null) return i;
      return performance.now() - c;
    },
    setTickInterval(t) {
      if (t === l) return;
      (l = t), u();
    },
    setTimeout(t, a) {
      let k = setTimeout(t, a);
      return () => clearTimeout(k);
    },
  };
}
var FM = fn(null),
  Jdr = fn(null),
  b = VS * 2;
function Qki(r) {
  let c = v(7),
    { children: n } = r,
    [o] = _(w),
    l = sh(),
    i,
    s;
  if (c[0] !== o || c[1] !== l)
    (i = () => {
      o.setTickInterval(l ? VS : b);
    }),
      (s = [o, l]),
      (c[0] = o),
      (c[1] = l),
      (c[2] = i),
      (c[3] = s);
  else (i = c[2]), (s = c[3]);
  D(i, s);
  let u;
  if (c[4] !== n || c[5] !== o)
    (u = e(FM.Provider, { value: o, children: n })), (c[4] = n), (c[5] = o), (c[6] = u);
  else u = c[6];
  return u;
}
export { sh, Gqe, D1, wpe, iwo, FM, Jdr, Qki };
