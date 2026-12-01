// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { eo, g, n, NM } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { NY, gV } from "/$bunfs/root/chunk-km97xqf9.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, fn, F_, Se, D, Or, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function to(S) {
  return F_(S) ? S.key : "";
}
var Xb = "userMessageBackground";
function npt(c = "tint") {
  return Pe.level === 0 ? "inverse" : c;
}
var A = fn("");
function yAe(c) {
  let t = v(14),
    i,
    s;
  if (t[0] !== c) ({ windowStart: s, ...i } = c), (t[0] = c), (t[1] = i), (t[2] = s);
  else (i = t[1]), (s = t[2]);
  let a = s === void 0 ? 0 : s,
    f,
    b,
    l;
  if (t[3] !== i.children || t[4] !== a) {
    let u = ww.toArray(i.children).map(to);
    f = A.Provider;
    b = a;
    l = u.join();
    (t[3] = i.children), (t[4] = a), (t[5] = f), (t[6] = b), (t[7] = l);
  } else (f = t[5]), (b = t[6]), (l = t[7]);
  const o = `${b} ${l}`;
  let w;
  if (t[8] !== i) (w = e(g, { flexDirection: "column", ...i })), (t[8] = i), (t[9] = w);
  else w = t[9];
  let C;
  if (t[10] !== f || t[11] !== o || t[12] !== w)
    (C = e(f, { value: o, children: w })), (t[10] = f), (t[11] = o), (t[12] = w), (t[13] = C);
  else C = t[13];
  return C;
}
function xxt(c) {
  let f = v(5),
    t = Se(A),
    [i, s] = _(null),
    a = c && i === t;
  if (i !== null && !a) s(null);
  let b;
  if (f[0] !== t) (b = (l) => s(l ? t : null)), (f[0] = t), (f[1] = b);
  else b = f[1];
  let u;
  if (f[2] !== a || f[3] !== b) (u = [a, b]), (f[2] = a), (f[3] = b), (f[4] = u);
  else u = f[4];
  return u;
}
function Km(c) {
  let x = v(47),
    {
      isFocused: t,
      isSelected: i,
      children: s,
      description: a,
      showScrollDown: f,
      showScrollUp: b,
      styled: l,
      disabled: u,
      idle: o,
      declareCursor: w,
      onClick: C,
      hoverStyle: S,
      onHoverChange: E,
    } = c,
    k = i === void 0 ? !1 : i,
    m = l === void 0 ? !0 : l,
    p = u === void 0 ? !1 : u,
    H = o === void 0 ? !1 : o,
    ee = S === void 0 ? "tint" : S,
    U = !p && C !== void 0,
    y = !p && (C !== void 0 || E !== void 0),
    [oe, P] = xxt(y),
    d = oe && U,
    h = npt(ee),
    Ne;
  if (x[0] !== E || x[1] !== P)
    (Ne = (_e) => {
      P(_e), E?.(_e);
    }),
      (x[0] = E),
      (x[1] = P),
      (x[2] = Ne);
  else Ne = x[2];
  let M = Ne,
    De;
  if (x[3] !== p || x[4] !== H || x[5] !== t || x[6] !== k || x[7] !== m)
    (De = function Ae() {
      if (p) {
        return "inactive";
      }
      if (!m) {
        return;
      }
      if (k) {
        return "success";
      }
      if (t && !H) {
        return "suggestion";
      }
    }),
      (x[3] = p),
      (x[4] = H),
      (x[5] = t),
      (x[6] = k),
      (x[7] = m),
      (x[8] = De);
  else De = x[8];
  let Ae = De,
    re = Ae();
  const ne = t && !p && w !== !1;
  let Be;
  if (x[9] !== ne) (Be = { line: 0, column: 0, active: ne }), (x[9] = ne), (x[10] = Be);
  else Be = x[10];
  let te = NM(Be);
  const le = d && h === "tint" ? Xb : void 0,
    ie = U ? C : void 0;
  let B;
  if (x[11] !== y || x[12] !== M)
    (B = y ? () => M(!0) : void 0), (x[11] = y), (x[12] = M), (x[13] = B);
  else B = x[13];
  let F;
  if (x[14] !== y || x[15] !== M)
    (F = y ? () => M(!1) : void 0), (x[14] = y), (x[15] = M), (x[16] = F);
  else F = x[16];
  const se = d && h === "pointer",
    ce = d && h === "inverse";
  let L;
  if (
    x[17] !== p ||
    x[18] !== H ||
    x[19] !== t ||
    x[20] !== f ||
    x[21] !== b ||
    x[22] !== se ||
    x[23] !== ce
  )
    (L = e(g, {
      flexShrink: 0,
      children: e(Q, {
        disabled: p,
        isFocused: t,
        idle: H,
        showScrollUp: b,
        showScrollDown: f,
        hovered: se,
        inverse: ce,
      }),
    })),
      (x[17] = p),
      (x[18] = H),
      (x[19] = t),
      (x[20] = f),
      (x[21] = b),
      (x[22] = se),
      (x[23] = ce),
      (x[24] = L);
  else L = x[24];
  let I;
  if (x[25] !== s || x[26] !== p || x[27] !== m || x[28] !== re)
    (I = m ? e(n, { color: re, dimColor: p, wrap: "truncate-end", children: s }) : s),
      (x[25] = s),
      (x[26] = p),
      (x[27] = m),
      (x[28] = re),
      (x[29] = I);
  else I = x[29];
  let G;
  if (x[30] !== p || x[31] !== k)
    (G =
      k &&
      !p &&
      e(g, {
        flexShrink: 0,
        children: e(n, { "aria-label": "(selected)", color: "success", children: Fe.tick }),
      })),
      (x[30] = p),
      (x[31] = k),
      (x[32] = G);
  else G = x[32];
  let j;
  if (x[33] !== L || x[34] !== I || x[35] !== G)
    (j = r(g, { flexDirection: "row", gap: 1, children: [L, I, G] })),
      (x[33] = L),
      (x[34] = I),
      (x[35] = G),
      (x[36] = j);
  else j = x[36];
  let K;
  if (x[37] !== a)
    (K =
      a &&
      e(g, {
        paddingLeft: 2,
        children: e(n, { dimColor: !0, wrap: "truncate-end", children: a }),
      })),
      (x[37] = a),
      (x[38] = K);
  else K = x[38];
  let Oe;
  if (
    x[39] !== te ||
    x[40] !== le ||
    x[41] !== ie ||
    x[42] !== B ||
    x[43] !== F ||
    x[44] !== j ||
    x[45] !== K
  )
    (Oe = r(g, {
      ref: te,
      flexDirection: "column",
      backgroundColor: le,
      onClick: ie,
      onMouseEnter: B,
      onMouseLeave: F,
      children: [j, K],
    })),
      (x[39] = te),
      (x[40] = le),
      (x[41] = ie),
      (x[42] = B),
      (x[43] = F),
      (x[44] = j),
      (x[45] = K),
      (x[46] = Oe);
  else Oe = x[46];
  return Oe;
}
function Q(c) {
  let u = v(12),
    {
      disabled: t,
      isFocused: i,
      idle: s,
      showScrollUp: a,
      showScrollDown: f,
      hovered: b,
      inverse: l,
    } = c;
  if (t) {
    let o;
    if (u[0] === R) (o = e(n, { "aria-hidden": !0, children: " " })), (u[0] = o);
    else o = u[0];
    return o;
  }
  if (i) {
    const o = s ? void 0 : "suggestion";
    let w;
    if (u[1] !== s || u[2] !== l || u[3] !== o)
      (w = e(n, { "aria-hidden": !0, color: o, dimColor: s, inverse: l, children: Fe.pointer })),
        (u[1] = s),
        (u[2] = l),
        (u[3] = o),
        (u[4] = w);
    else w = u[4];
    return w;
  }
  if (f) {
    let o;
    if (u[5] !== l)
      (o = e(n, {
        "aria-label": "(more below)",
        dimColor: !0,
        inverse: l,
        children: Fe.arrowDown,
      })),
        (u[5] = l),
        (u[6] = o);
    else o = u[6];
    return o;
  }
  if (a) {
    let o;
    if (u[7] !== l)
      (o = e(n, { "aria-label": "(more above)", dimColor: !0, inverse: l, children: Fe.arrowUp })),
        (u[7] = l),
        (u[8] = o);
    else o = u[8];
    return o;
  }
  if (b) {
    let o;
    if (u[9] === R)
      (o = e(n, { "aria-hidden": !0, dimColor: !0, children: Fe.pointer })), (u[9] = o);
    else o = u[9];
    return o;
  }
  let o;
  if (u[10] !== l)
    (o = e(n, { "aria-hidden": !0, inverse: l, children: " " })), (u[10] = l), (u[11] = o);
  else o = u[11];
  return o;
}
V();
V();
var lo = 150,
  io = 400,
  so = 60,
  idr = 1;
function kps(c, t) {
  return Math.abs(t.col - c.col) <= idr && Math.abs(t.row - c.row) <= idr;
}
function $Qe({ children: c, paddingX: t = 0, onPress: i, repeat: s = !1 }) {
  let a = eo(),
    f = Hk(),
    b = npt(),
    [l, u] = _(!1),
    [o, w] = _(!1),
    C = O(null),
    [S, E] = _(null),
    k = O(null);
  D(() => () => k.current?.(), []);
  let m = i !== void 0;
  if (!m && (l || o || S !== null)) u(!1), w(!1), E(null);
  D(() => {
    if (!m) C.current = null;
  }, [m]);
  let p = Or((d) => {
    let h = C.current;
    if (h !== d) return;
    (h.hasActed = !0), i?.({ row: h.row });
  });
  D(() => {
    if (S === null) return;
    let d = a.setTimeout(function h() {
      p(S), (d = a.setTimeout(h, so));
    }, io);
    return () => d();
  }, [S, a]);
  function H(d) {
    if ((d.stopImmediatePropagation(), k.current !== null || f(d))) return;
    d.endClickChain(),
      w(!0),
      (k.current = a.setTimeout(() => {
        (k.current = null), w(!1), i?.(d);
      }, lo));
  }
  function ee(d) {
    if (d.type === "down" && d.button === 0) {
      let h = { col: d.col, row: d.row, hasActed: !1 };
      (C.current = h), w(!0), E(h);
    } else if (d.type === "up") {
      let h = C.current;
      if (
        ((C.current = null),
        w(!1),
        E(null),
        h !== null && !h.hasActed && !d.isUnreported && kps(h, d))
      )
        i?.({ row: h.row });
    }
  }
  let U = b === "inverse",
    y = U ? void 0 : o ? "text" : l ? Xb : void 0,
    [oe = "", ...P] = c;
  return r(g, {
    paddingLeft: t,
    flexShrink: 1,
    alignSelf: "flex-start",
    backgroundColor: y,
    onClick: m && !s ? H : void 0,
    onPointer: m && s ? ee : void 0,
    onMouseEnter: m ? () => u(!0) : void 0,
    onMouseLeave: m ? () => u(!1) : void 0,
    hoverFollowsPaint: m,
    noSelect: !0,
    children: [
      e(n, {
        color: o && !U ? "inverseText" : void 0,
        dimColor: !o,
        inverse: o && U,
        wrap: "truncate-end",
        children:
          l && !o && U ? r(de, { children: [e(n, { inverse: !0, children: oe }), P.join("")] }) : c,
      }),
      t > 0 && m && e(g, { width: t, flexShrink: 1000 }),
    ],
  });
}
var He = 1000;
function UQe() {
  let t = v(2),
    c = eo(),
    i;
  if (t[0] !== c)
    (i = () => {
      let s = { at: Number.NEGATIVE_INFINITY, row: -1 };
      return {
        pressed: (a) => {
          s = { at: c.now(), row: a.row };
        },
        dropsClick: (f) => {
          if (f.row !== s.row || c.now() - s.at >= He) {
            return !1;
          }
          return (f.dropAsStray(), !0);
        },
      };
    }),
      (t[0] = c),
      (t[1] = i);
  else i = t[1];
  let [b] = _(i);
  return b;
}
var opt = fn(() => !1);
function Zu(c) {
  let l = v(6),
    { direction: t, count: i, onPress: s } = c;
  if (i <= 0) {
    return null;
  }
  let a = t === "above" ? NY : gV;
  const f = `${i} more ${t}`,
    b = `${a} ${i} more`;
  let u;
  if (l[0] !== s || l[1] !== b)
    (u = e($Qe, { paddingX: 1, onPress: s, children: b })), (l[0] = s), (l[1] = b), (l[2] = u);
  else u = l[2];
  let o;
  if (l[3] !== f || l[4] !== u)
    (o = e(g, { paddingLeft: 1, "aria-label": f, children: u })),
      (l[3] = f),
      (l[4] = u),
      (l[5] = o);
  else o = l[5];
  return o;
}
export { Xb, npt, yAe, xxt, Km, idr, kps, $Qe, UQe, opt, Zu };
