// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { R0, vAe, g, n, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { kA } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { gV } from "/$bunfs/root/chunk-km97xqf9.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, D, Or, Nq, St, O, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var _ee = fn(null);
function Nps() {
  let s = Se(_ee),
    o = Se(kA);
  return () => {
    if (s === null || !o) return;
    try {
      o.getState()
        .open.find((t) => t.id === s)
        ?.onClaimed?.();
    } catch (t) {
      i(t);
    }
  };
}
function OSo() {
  let s = Se(_ee),
    o = Se(kA),
    t = s === null || !o ? void 0 : o.getState().open.find((a) => a.id === s)?.countedAsk,
    d = t === void 0 ? void 0 : o?.askTally;
  return Pt(d?.subscribe ?? X, () => (t === void 0 || !d ? null : d.positionLabel(t)));
}
function Xoe(s, o, { perReveal: t = !1 } = {}) {
  let d = Se(_ee),
    a = Se(kA),
    f = Or(o),
    [m] = _(() =>
      t && d !== null && a ? (a.getState().open.find((M) => M.id === d)?.revealSeq ?? 0) : 0,
    );
  D(() => {
    if (d !== null && a) {
      if (!a.firstReveal(d, t ? `${s}@${m}` : s)) return;
    }
    f();
  }, [d, a, s, t, m]);
}
function X() {
  return () => {};
}
V();
function t5() {
  let s = v(1),
    o;
  if (s[0] === R) (o = e(n, { color: "warning", children: "Not answered yet" })), (s[0] = o);
  else o = s[0];
  return o;
}
var rKt = fn(!1);
function upe(s) {
  let p = v(19),
    { isMenu: o, shows: t, owner: d, onDropped: a } = s,
    f = d === void 0 ? null : d,
    m = Se(_ee) !== null,
    M = Se(rKt),
    u = o ?? (m ? void 0 : M),
    w = O(null),
    [c, de] = _(null),
    [S, le] = _(!1),
    L,
    P;
  if (p[0] !== u)
    (L = () => (u === void 0 ? void 0 : F(w.current))),
      (P = [u]),
      (p[0] = u),
      (p[1] = L),
      (p[2] = P);
  else (L = p[1]), (P = p[2]);
  St(L, P);
  let j;
  if (p[3] !== u || p[4] !== c || p[5] !== a || p[6] !== f)
    (j = () => {
      if (u === void 0) {
        return;
      }
      H(w.current, {
        isMenu: u,
        owner: f,
        onChange(z, G) {
          let k = z === void 0 ? null : z === null ? "choose" : "again";
          if ((de(k), k === null)) {
            return;
          }
          if ((le(W(w.current)), a?.(G === "click" ? void 0 : G), c !== k))
            l("tengu_dialog_key_dropped", { is_menu: u, several_keys: k === "choose" });
        },
      });
    }),
      (p[3] = u),
      (p[4] = c),
      (p[5] = a),
      (p[6] = f),
      (p[7] = j);
  else j = p[7];
  St(j);
  let J;
  if (p[8] === R) (J = () => B(w.current)), (p[8] = J);
  else J = p[8];
  let Q;
  if (p[9] !== t) (Q = [t]), (p[9] = t), (p[10] = Q);
  else Q = p[10];
  Nq(J, Q);
  const C = c === null ? "none" : "flex";
  let E;
  if (p[11] !== S) (E = S ? { top: 0 } : { bottom: 0 }), (p[11] = S), (p[12] = E);
  else E = p[12];
  let N;
  if (p[13] !== c)
    (N =
      c !== null &&
      e(n, {
        dimColor: !0,
        wrap: "truncate",
        children: r(ft, {
          children: [
            e(t5, {}),
            c === "choose" ? `${gV} after a second` : "wait a second, then press again",
          ],
        }),
      })),
      (p[13] = c),
      (p[14] = N);
  else N = p[14];
  let U;
  if (p[15] !== C || p[16] !== E || p[17] !== N)
    (U = e(g, {
      ref: w,
      display: C,
      position: "absolute",
      ...E,
      width: "100%",
      height: 1,
      paddingLeft: 1,
      opaque: !0,
      children: N,
    })),
      (p[15] = C),
      (p[16] = E),
      (p[17] = N),
      (p[18] = U);
  else U = p[18];
  return U;
}
function I1(s) {
  let a = v(5),
    o = s === void 0 ? !0 : s,
    { wantEveryKey: t } = Ci(),
    d = Se(_ee),
    f,
    m;
  if (a[0] !== o || a[1] !== d || a[2] !== t)
    (f = () => (o ? t?.(d) : void 0)),
      (m = [o, t, d]),
      (a[0] = o),
      (a[1] = d),
      (a[2] = t),
      (a[3] = f),
      (a[4] = m);
  else (f = a[3]), (m = a[4]);
  St(f, m);
}
function F(s) {
  let o = s.parentNode;
  return (
    (o.firstFrame = s.firstFrame ?? o.firstFrame),
    () => {
      o.wait = void 0;
    }
  );
}
function H(s, o) {
  let t = s.parentNode;
  t.wait = { ...t.wait, ...o };
}
function B(s) {
  let o = s?.parentNode;
  while (o && !o.wait) o = o.parentNode;
  if (o) vAe(o);
}
function W(s) {
  let o = s.parentNode,
    t = R0(o).activeElement ?? o,
    d = t.yogaNode?.getComputedHeight() ?? 0;
  for (let a = t; a !== o; a = a.parentNode ?? o) d += a.yogaNode?.getComputedTop() ?? 0;
  return d >= (o.yogaNode?.getComputedHeight() ?? 0);
}
export { _ee, Nps, OSo, Xoe, t5, rKt, upe, I1 };
