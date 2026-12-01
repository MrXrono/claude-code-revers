// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Sue } from "/$bunfs/root/chunk-d8nsajt0.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { et, Vc, bu, co, g, n, Ro, tDe, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { zl } from "/$bunfs/root/chunk-hcewqach.js";
import { gC } from "/$bunfs/root/chunk-160tnk30.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Jl } from "/$bunfs/root/chunk-gtqys1d1.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { Xb, xxt, Km, opt } from "/$bunfs/root/chunk-hxth9wmx.js";
import { hle, rG, nu, fSe } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { BMe } from "/$bunfs/root/chunk-ewbkvr84.js";
import { kee } from "/$bunfs/root/chunk-p1f0399c.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, fn, F_, Se, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var on = 32,
  oe = 2,
  ee = 2,
  Pe = 2,
  we = "wrap-trim",
  Le = !0,
  xe = fn(void 0),
  re = fn(!1),
  he = fn(!1);
function rn({ children: o, ...t }) {
  let s = gs(Ke()),
    l = O(null),
    [p] = _(() => new Set()),
    d = Ko(() => {
      let [i] = p;
      return (i && co(i).width) || (l.current && co(l.current).width) || s.columns;
    }),
    m = Hk(),
    [a] = _(() => new WeakMap()),
    D = ww.toArray(o),
    b = D.filter(en),
    h = Math.min(
      Math.max(0, ...b.map((i) => ie(fSe(i.props.label)))),
      Math.max(on, d - ee - oe - Math.max(BMe, ...b.map((i) => Ze(i.props.children)))),
    ),
    C = d - ee - h - oe < BMe,
    P = b.filter((i) => !y(i.props.children, Z)),
    H = hle(t.isDisabled),
    c = C ? d - ee - Pe : d - ee - h - oe,
    [T, u, k] = Jl(void 0),
    [x, S] = _(void 0),
    I = O(null),
    { focusManager: Q } = Se(bu),
    K = gC({
      isActive: !0,
      columns: c,
      backspaceExitsOnEmpty: !1,
      onExit: () => M(!0, !0),
      onCancel: () => M(!1),
      onExitUp: () => M(!0, !0),
      onExitDown: () => M(!0, !0),
    });
  function M(i, w = !1) {
    let f = k();
    if (f === void 0) return !0;
    let L = b.find((z) => z.key === f.key)?.props.children,
      A = K.queryRef.current,
      E = i && A !== f.from && y(L, Y) ? (L.props.validate?.(A) ?? null) : null;
    if (E !== null && w) return (S({ draft: A, reason: E }), !1);
    if ((u(void 0), S(void 0), I.current && Q?.activeElement === I.current)) Q.blur();
    if (!i || E !== null || !y(L, Y) || L.props.disabled) return !0;
    if (A !== f.from) Te(a, L.props, A), L.props.onChange(A);
    return !0;
  }
  function j(i) {
    let w = i?.props.children;
    if (!y(w, Y) || w.props.disabled || typeof i?.key !== "string") return Hn(w, a);
    let f = { key: i.key, from: Fn(w.props, a) };
    return {
      accept: () => {
        M(!0), K.setQuery(f.from), u(f);
      },
    };
  }
  let U = D.map((i, w) => {
    if (!en(i))
      return F_(i) && i.type === nu.Heading ? i : e(nu.Heading, { children: i }, F_(i) ? i.key : w);
    let { children: f } = i.props,
      L = fSe(i.props.label),
      A = T?.key === i.key && x?.draft === K.query ? x.reason : void 0,
      E = A ?? fSe(i.props.description),
      z = E
        ? It(
            Vc(E, Math.max(1, d - ee), we),
            `
`,
          ) + 1
        : 0,
      N = !(!H || t.onDisabledRowClick !== void 0) || T?.key === i.key ? void 0 : j(i).accept,
      F = y(f, se) || y(f, ae) || y(f, le) ? Ze(f) : 0,
      q = e(nn, {
        label: L,
        description: E,
        ink: i.props.ink,
        refused: A !== void 0,
        onClick:
          N &&
          ((G) => {
            if (m(G) || (hle(t.isDisabled) && t.onDisabledRowClick === void 0)) return;
            N();
          }),
        labelColumn: h,
        stacked: C,
        targetWidth: Math.max(0, Math.min(F, c)),
        rowLines: y(f, Z) ? void 0 : p,
        children: e(xe, {
          value:
            T?.key === i.key && !H && y(f, Y) && !f.props.disabled
              ? { editor: K, room: c, input: I, end: M }
              : void 0,
          children: f,
        }),
      });
    return y(f, Z)
      ? e(nu.Heading, { children: q }, i.key)
      : e(nu.Item, { declareCursor: T?.key !== i.key, lines: (C ? 2 : 1) + z, children: q }, i.key);
  });
  if (P.length === 0)
    return r(g, {
      ref: l,
      flexDirection: "column",
      children: [
        U.length === 0 && t.emptyMessage && e(n, { dimColor: !0, children: t.emptyMessage }),
        U.map((i, w) => e(Km, { isFocused: !1, styled: !1, children: i }, F_(i) ? i.key : w)),
      ],
    });
  let X = e(nu, {
    ...t,
    rowClick: "move",
    onFocus: (i) => {
      if (P[i]?.key !== k()?.key) M(!0);
      t.onFocus?.(i);
    },
    onSelect: (i) => {
      if (k() !== void 0) {
        M(!0, !0);
        return;
      }
      j(P[i]).accept?.();
    },
    onRowKeyDown: (i, w) => {
      if (k() !== void 0) {
        K.handleKeyDown(i);
        return;
      }
      if (i.ctrl || i.meta) return;
      let f = j(P[w]),
        L =
          i.key === " "
            ? f.accept
            : i.key === "left"
              ? f.previous
              : i.key === "right"
                ? f.next
                : void 0;
      if (L === void 0) return;
      i.preventDefault(), L();
    },
    children: U,
  });
  return e(g, { ref: l, flexDirection: "column", children: e(re, { value: H, children: X }) });
}
function nn(o) {
  let u = v(54),
    {
      label: t,
      description: s,
      ink: l,
      refused: p,
      onClick: d,
      labelColumn: m,
      stacked: a,
      targetWidth: D,
      rowLines: b,
      children: h,
    } = o,
    C = rG(),
    P = et(),
    [H, c] = xxt(d !== void 0),
    T = Se(opt);
  if (P) {
    let k;
    if (u[0] !== t) (k = r(n, { children: [t, ","] })), (u[0] = t), (u[1] = k);
    else k = u[1];
    let x;
    if (u[2] !== h || u[3] !== k)
      (x = r(g, { children: [k, h] })), (u[2] = h), (u[3] = k), (u[4] = x);
    else x = u[4];
    let S;
    if (u[5] !== s) (S = s && e(n, { children: s })), (u[5] = s), (u[6] = S);
    else S = u[6];
    let I;
    if (u[7] !== x || u[8] !== S)
      (I = r(g, { flexDirection: "column", children: [x, S] })), (u[7] = x), (u[8] = S), (u[9] = I);
    else I = u[9];
    return I;
  }
  let k;
  if (u[10] !== b)
    (k = (Q) => {
      let K = Q?.parentNode;
      if (!b || !K) {
        return;
      }
      return (
        b.add(K),
        () => {
          b.delete(K);
        }
      );
    }),
      (u[10] = b),
      (u[11] = k);
  else k = u[11];
  const x = a ? "column" : "row",
    S = a ? void 0 : m,
    I = a ? 0 : oe,
    M = l === "locked",
    j = C && l !== "locked" ? "suggestion" : void 0;
  let U;
  if (u[12] !== t || u[13] !== M || u[14] !== j)
    (U = e(n, { dimColor: M, color: j, wrap: "truncate-end", children: t })),
      (u[12] = t),
      (u[13] = M),
      (u[14] = j),
      (u[15] = U);
  else U = u[15];
  let X;
  if (u[16] !== S || u[17] !== I || u[18] !== U)
    (X = e(g, { width: S, marginRight: I, flexShrink: 0, children: U })),
      (u[16] = S),
      (u[17] = I),
      (u[18] = U),
      (u[19] = X);
  else X = u[19];
  const i = a ? Pe : 0,
    w = H ? Xb : void 0;
  let f;
  if (u[20] !== T || u[21] !== d)
    (f =
      d &&
      ((L) => {
        if (!T(L)) d(L);
      })),
      (u[20] = T),
      (u[21] = d),
      (u[22] = f);
  else f = u[22];
  let A;
  if (u[23] !== d || u[24] !== c) (A = d && (() => c(!0))), (u[23] = d), (u[24] = c), (u[25] = A);
  else A = u[25];
  let E;
  if (u[26] !== d || u[27] !== c) (E = d && (() => c(!1))), (u[26] = d), (u[27] = c), (u[28] = E);
  else E = u[28];
  const z = l !== void 0;
  let W;
  if (u[29] !== h || u[30] !== z)
    (W = e(he, { value: z, children: h })), (u[29] = h), (u[30] = z), (u[31] = W);
  else W = u[31];
  let N;
  if (u[32] !== w || u[33] !== f || u[34] !== A || u[35] !== E || u[36] !== W || u[37] !== D)
    (N = e(g, {
      minWidth: D,
      backgroundColor: w,
      onClick: f,
      onMouseEnter: A,
      onMouseLeave: E,
      children: W,
    })),
      (u[32] = w),
      (u[33] = f),
      (u[34] = A),
      (u[35] = E),
      (u[36] = W),
      (u[37] = D),
      (u[38] = N);
  else N = u[38];
  let F;
  if (u[39] !== N || u[40] !== i)
    (F = e(g, { paddingLeft: i, children: N })), (u[39] = N), (u[40] = i), (u[41] = F);
  else F = u[41];
  let q;
  if (u[42] !== F || u[43] !== x || u[44] !== X)
    (q = r(g, { flexDirection: x, children: [X, F] })),
      (u[42] = F),
      (u[43] = x),
      (u[44] = X),
      (u[45] = q);
  else q = u[45];
  let G;
  if (u[46] !== s || u[47] !== p || u[48] !== b)
    (G =
      s &&
      e(n, {
        dimColor: !p,
        color: p ? "error" : void 0,
        wrap: b === void 0 ? "truncate-end" : we,
        children: s,
      })),
      (u[46] = s),
      (u[47] = p),
      (u[48] = b),
      (u[49] = G);
  else G = u[49];
  let De;
  if (u[50] !== k || u[51] !== q || u[52] !== G)
    (De = r(g, { ref: k, flexDirection: "column", children: [q, G] })),
      (u[50] = k),
      (u[51] = q),
      (u[52] = G),
      (u[53] = De);
  else De = u[53];
  return De;
}
function B(o) {
  let C = v(20),
    { spoken: t, disabled: s, before: l, after: p, keyHint: d, children: m } = o,
    a = s === void 0 ? !1 : s,
    D = rG(),
    b = Se(he),
    h = Se(re),
    P;
  if (C[0] !== a || C[1] !== D || C[2] !== h || C[3] !== d)
    (P = d && D && !a && !h ? [d] : null),
      (C[0] = a),
      (C[1] = D),
      (C[2] = h),
      (C[3] = d),
      (C[4] = P);
  else P = C[4];
  if ((Ql(P), et())) {
    const c = a && ", unavailable";
    let T;
    if (C[5] !== t || C[6] !== c)
      (T = r(n, { children: [t, c] })), (C[5] = t), (C[6] = c), (C[7] = T);
    else T = C[7];
    return T;
  }
  const c = a || b;
  let T;
  if (C[8] !== l) (T = l && e(n, { dimColor: !0, children: l })), (C[8] = l), (C[9] = T);
  else T = C[9];
  const u = D && !a && !b ? "suggestion" : void 0;
  let k;
  if (C[10] !== m || C[11] !== u)
    (k = e(n, { color: u, children: m })), (C[10] = m), (C[11] = u), (C[12] = k);
  else k = C[12];
  let x;
  if (C[13] !== p) (x = p && e(n, { dimColor: !0, children: p })), (C[13] = p), (C[14] = x);
  else x = C[14];
  let S;
  if (C[15] !== c || C[16] !== T || C[17] !== k || C[18] !== x)
    (S = r(n, { dimColor: c, wrap: "truncate-end", children: [T, k, x] })),
      (C[15] = c),
      (C[16] = T),
      (C[17] = k),
      (C[18] = x),
      (C[19] = S);
  else S = C[19];
  return S;
}
function Ee(o) {
  let s = v(2),
    { children: t } = o,
    l;
  if (s[0] !== t) (l = e(de, { children: t })), (s[0] = t), (s[1] = l);
  else l = s[1];
  return l;
}
function se(o) {
  let p = v(4),
    { value: t, disabled: s } = o,
    l = t ? "on" : "off",
    d;
  if (p[0] === R) (d = { on: "space", hint: "toggle" }), (p[0] = d);
  else d = p[0];
  let m;
  if (p[1] !== s || p[2] !== l)
    (m = e(B, { spoken: l, disabled: s, keyHint: d, children: l })),
      (p[1] = s),
      (p[2] = l),
      (p[3] = m);
  else m = p[3];
  return m;
}
function ae(o) {
  let m = v(9),
    { value: t, options: s, disabled: l } = o,
    p = Se(re),
    d = rG(),
    a;
  if (m[0] !== s || m[1] !== t)
    (a = s.find((D) => D.value === t)?.label ?? t), (m[0] = s), (m[1] = t), (m[2] = a);
  else a = m[2];
  let b = a,
    h = !l && !p && (d || !Le),
    C;
  if (m[3] === R) (C = { on: ["left", "right"], hint: "adjust" }), (m[3] = C);
  else C = m[3];
  const P = h ? "\u2039 " : void 0,
    H = h ? " \u203A" : void 0;
  let c;
  if (m[4] !== l || m[5] !== b || m[6] !== P || m[7] !== H)
    (c = e(B, { spoken: b, disabled: l, keyHint: C, before: P, after: H, children: b })),
      (m[4] = l),
      (m[5] = b),
      (m[6] = P),
      (m[7] = H),
      (m[8] = c);
  else c = m[8];
  return c;
}
function ke(o) {
  let p = v(6),
    { children: t, disabled: s } = o;
  const l = t ? `${t}, opens` : "opens";
  let d;
  if (p[0] === R) (d = { on: "enter", hint: "open" }), (p[0] = d);
  else d = p[0];
  const m = t ? " \u203A" : "\u203A";
  let a;
  if (p[1] !== t || p[2] !== s || p[3] !== l || p[4] !== m)
    (a = e(B, { spoken: l, disabled: s, keyHint: d, after: m, children: t })),
      (p[1] = t),
      (p[2] = s),
      (p[3] = l),
      (p[4] = m),
      (p[5] = a);
  else a = p[5];
  return a;
}
function le(o) {
  let p = v(5),
    { children: t, disabled: s } = o;
  const l = t ? `${t}, button` : "button";
  let d;
  if (p[0] === R) (d = { on: "enter", hint: "select" }), (p[0] = d);
  else d = p[0];
  let m;
  if (p[1] !== t || p[2] !== s || p[3] !== l)
    (m = e(B, { spoken: l, disabled: s, keyHint: d, children: t })),
      (p[1] = t),
      (p[2] = s),
      (p[3] = l),
      (p[4] = m);
  else m = p[4];
  return m;
}
function Z(o) {
  let p = v(6),
    { children: t, disabled: s } = o;
  const l = t || "empty";
  let d;
  if (p[0] !== t) (d = t || e(n, { dimColor: !0, children: "\u2014" })), (p[0] = t), (p[1] = d);
  else d = p[1];
  let m;
  if (p[2] !== s || p[3] !== l || p[4] !== d)
    (m = e(B, { spoken: l, disabled: s, children: d })),
      (p[2] = s),
      (p[3] = l),
      (p[4] = d),
      (p[5] = m);
  else m = p[5];
  return m;
}
function Y(o) {
  let a = v(81),
    { value: t, placeholder: s, disabled: l } = o,
    p = Se(xe),
    d = et(),
    m = sh(),
    D;
  if (a[0] !== p) (D = p ? [{ on: "enter", hint: "save" }] : null), (a[0] = p), (a[1] = D);
  else D = a[1];
  let b;
  if (a[2] === R) (b = { isTyping: !0 }), (a[2] = b);
  else b = a[2];
  if ((Ql(D, b), p === void 0)) {
    const h = `${t || "empty"}, edit text`;
    let C;
    if (a[3] === R) (C = { on: "enter", hint: "edit" }), (a[3] = C);
    else C = a[3];
    let P;
    if (a[4] !== s || a[5] !== t)
      (P = t || e(n, { dimColor: !0, children: s })), (a[4] = s), (a[5] = t), (a[6] = P);
    else P = a[6];
    let H;
    if (a[7] !== l || a[8] !== h || a[9] !== P)
      (H = e(B, { spoken: h, disabled: l, keyHint: C, children: P })),
        (a[7] = l),
        (a[8] = h),
        (a[9] = P),
        (a[10] = H);
    else H = a[10];
    return H;
  }
  let { editor: c, input: T, end: u } = p,
    k,
    x,
    S,
    I,
    Q,
    K,
    M,
    j,
    U,
    X,
    h,
    C,
    P,
    H,
    i,
    w,
    f;
  if (a[11] !== p.room || a[12] !== c || a[13] !== u || a[14] !== T || a[15] !== d || a[16] !== m) {
    let L = zl.fromText(c.query, p.room, c.cursorOffset);
    let A = m && !d && !kee() ? " " : "";
    let E;
    if (a[34] !== u) (E = () => (u(!0, !0) ? !1 : void 0)), (a[34] = u), (a[35] = E);
    else E = a[35];
    let z = E;
    Q = Ea;
    U = "Select";
    let W;
    if (a[36] !== u)
      (W = {
        action: "select:cancel",
        run: () => {
          u(!1);
        },
      }),
        (a[36] = u),
        (a[37] = W);
    else W = a[37];
    let N;
    if (a[38] !== c)
      (N = { action: "select:first", hint: "", run: () => c.setCursorOffset(0) }),
        (a[38] = c),
        (a[39] = N);
    else N = a[39];
    let F;
    if (a[40] !== c)
      (F = {
        action: "select:last",
        hint: "",
        run: () => c.setCursorOffset(c.queryRef.current.length),
      }),
        (a[40] = c),
        (a[41] = F);
    else F = a[41];
    let q, G;
    if (a[42] !== z)
      (q = { action: "select:previous", run: z }),
        (G = { action: "select:next", run: z }),
        (a[42] = z),
        (a[43] = q),
        (a[44] = G);
    else (q = a[43]), (G = a[44]);
    if (a[45] !== W || a[46] !== N || a[47] !== F || a[48] !== q || a[49] !== G)
      (X = [W, N, F, q, G]),
        (a[45] = W),
        (a[46] = N),
        (a[47] = F),
        (a[48] = q),
        (a[49] = G),
        (a[50] = X);
    else X = a[50];
    I = g;
    if (a[51] !== u) (j = (De) => u(De.relatedTarget !== null)), (a[51] = u), (a[52] = j);
    else j = a[52];
    S = tDe;
    i = T;
    w = !0;
    f = { line: 0, column: L.getPosition().column, visible: !0 };
    if (a[53] !== c)
      (K = (Me) => {
        if ((c.handleKeyDown(Me), Me.defaultPrevented)) Me.stopImmediatePropagation();
      }),
        (a[53] = c),
        (a[54] = K);
    else K = a[54];
    M = c.handlePaste;
    x = n;
    C = "truncate-end";
    P = !0;
    H = !0;
    k = Ro;
    h = L.render(A, "", Sue, void 0, 1, void 0, void 0, d);
    (a[11] = p.room),
      (a[12] = c),
      (a[13] = u),
      (a[14] = T),
      (a[15] = d),
      (a[16] = m),
      (a[17] = k),
      (a[18] = x),
      (a[19] = S),
      (a[20] = I),
      (a[21] = Q),
      (a[22] = K),
      (a[23] = M),
      (a[24] = j),
      (a[25] = U),
      (a[26] = X),
      (a[27] = h),
      (a[28] = C),
      (a[29] = P),
      (a[30] = H),
      (a[31] = i),
      (a[32] = w),
      (a[33] = f);
  } else
    (k = a[17]),
      (x = a[18]),
      (S = a[19]),
      (I = a[20]),
      (Q = a[21]),
      (K = a[22]),
      (M = a[23]),
      (j = a[24]),
      (U = a[25]),
      (X = a[26]),
      (h = a[27]),
      (C = a[28]),
      (P = a[29]),
      (H = a[30]),
      (i = a[31]),
      (w = a[32]),
      (f = a[33]);
  let E;
  if (a[55] !== k || a[56] !== h)
    (E = e(k, { children: h })), (a[55] = k), (a[56] = h), (a[57] = E);
  else E = a[57];
  let W;
  if (a[58] !== x || a[59] !== E || a[60] !== C || a[61] !== P || a[62] !== H)
    (W = e(x, {
      wrap: C,
      "aria-preserve-whitespace": P,
      dangerouslyAllowHiddenCharacters: H,
      children: E,
    })),
      (a[58] = x),
      (a[59] = E),
      (a[60] = C),
      (a[61] = P),
      (a[62] = H),
      (a[63] = W);
  else W = a[63];
  let N;
  if (
    a[64] !== S ||
    a[65] !== K ||
    a[66] !== M ||
    a[67] !== W ||
    a[68] !== i ||
    a[69] !== w ||
    a[70] !== f
  )
    (N = e(S, { ref: i, autoFocus: w, caret: f, onKeyDown: K, onPaste: M, children: W })),
      (a[64] = S),
      (a[65] = K),
      (a[66] = M),
      (a[67] = W),
      (a[68] = i),
      (a[69] = w),
      (a[70] = f),
      (a[71] = N);
  else N = a[71];
  let F;
  if (a[72] !== I || a[73] !== j || a[74] !== N)
    (F = e(I, { onBlur: j, children: N })), (a[72] = I), (a[73] = j), (a[74] = N), (a[75] = F);
  else F = a[75];
  let q;
  if (a[76] !== Q || a[77] !== U || a[78] !== X || a[79] !== F)
    (q = e(Q, { scope: U, bindings: X, children: F })),
      (a[76] = Q),
      (a[77] = U),
      (a[78] = X),
      (a[79] = F),
      (a[80] = q);
  else q = a[80];
  return q;
}
function Ze(o) {
  if (y(o, se)) return ie("off");
  if (y(o, ae))
    return (
      Math.max(0, ...o.props.options.map((t) => te(t.label))) +
      (o.props.disabled ? 0 : ie("\u2039  \u203A"))
    );
  if (y(o, ke)) {
    let { children: t } = o.props;
    return t ? te(t) + ie(" \u203A") : ie("\u203A");
  }
  if (y(o, le)) return te(o.props.children ?? "");
  if (y(o, Z)) return te(o.props.children || "\u2014");
  if (y(o, Y)) return te(o.props.value || (o.props.placeholder ?? "")) + 1;
  return 0;
}
function aZa(o) {
  let t = fSe(o);
  return 2 + (t ? It(t, " ") + 1 : 0);
}
function te(o) {
  return Math.max(
    0,
    ...o
      .split(`
`)
      .map((t) => ie(t)),
  );
}
function Hn(o, t) {
  if (y(o, se) && !o.props.disabled) {
    let s = An.bind(void 0, o.props, t);
    return { accept: s, previous: s, next: s };
  }
  if (y(o, ae) && !o.props.disabled) {
    let { props: s } = o,
      l = (p) => () => {
        let d = s.options.length,
          m = s.options.findIndex((b) => b.value === (t.get(s) ?? s.value)),
          a = Math.max(m, p === 1 ? -1 : 0),
          D = s.options[(a + p + d) % d];
        if (D === void 0) return;
        Te(t, s, D.value), s.onChange(D.value);
      };
    return { accept: l(1), next: l(1), previous: l(-1) };
  }
  if (y(o, ke) && !o.props.disabled) return { accept: o.props.onOpen, next: o.props.onOpen };
  if (y(o, le) && !o.props.disabled) return { accept: o.props.onPress };
  return {};
}
function An(o, t) {
  let s = !(t.get(o) ?? o.value);
  Te(t, o, s), o.onChange(s);
}
function Te(o, t, s) {
  o.set(t, s), queueMicrotask(() => o.delete(t));
}
function Fn(o, t) {
  let s = t.get(o);
  return typeof s === "string" ? s : o.value;
}
function en(o) {
  return F_(o) && o.type === Ee;
}
function y(o, t) {
  return F_(o) && o.type === t;
}
var _A = Object.assign(rn, {
  Field: Ee,
  Toggle: se,
  Select: ae,
  Text: Y,
  Link: ke,
  Button: le,
  Value: Z,
});
export { aZa, _A };
