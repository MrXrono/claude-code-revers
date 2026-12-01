// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Zf, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { i2 } from "/$bunfs/root/chunk-d00s86y0.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ww, Bf, F_, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
function fe(Y) {
  return Y.width === "fill";
}
function ue(Y) {
  return ww.toArray(Y.props.children);
}
function he(we) {
  return we.header !== void 0;
}
function pe(be) {
  return be.header;
}
var B = { start: "flex-start", center: "center", end: "flex-end" },
  T = 2,
  BMe = 12,
  j = 20;
function D(s) {
  if (typeof s === "string" || typeof s === "number") return !0;
  if (F_(s) && s.type === Bf) return !0;
  return !1;
}
function E(s, t, c) {
  if (!D(s)) return s;
  return e(n, { dimColor: t.dim && !c, bold: t.bold || c, children: s });
}
function M(s) {
  return ie(i2(s));
}
function F(s, t, c, p) {
  let b = s.length,
    i = s.map((o, a) => {
      let l = c ? M(o.header) : 0;
      for (let u of t) l = Math.max(l, M(u[a]));
      return l;
    }),
    f = Array(b),
    m = [];
  for (let o = 0; o < b; o++) {
    let a = L(s, o).width;
    if (a === "fill") f[o] = 0;
    else if (typeof a === "number") f[o] = a;
    else if (a && "ratio" in a && a.ratio !== void 0) m.push(o), (f[o] = 0);
    else if (a) f[o] = Zf(i[o], a.min ?? 0, a.max ?? 1 / 0);
    else f[o] = i[o];
  }
  if (m.length > 0) {
    let o = f.reduce((u, d) => u + d, 0),
      a = Math.max(0, p - T * (b - 1) - o),
      l = m.reduce((u, d) => u + (L(s, d).width.ratio ?? 0), 0);
    for (let u of m) {
      let d = L(s, u).width,
        R = l > 0 ? Math.floor((a * (d.ratio ?? 0)) / l) : 0;
      f[u] = Zf(R, d.min ?? 1, d.max ?? 1 / 0);
    }
  }
  return f;
}
function A(s) {
  let m = v(23),
    { cells: t, columns: c, widths: p, isHeader: b } = s,
    i = c.length - 1,
    f = c[i]?.width,
    o;
  if (m[0] !== t || m[1] !== i) (o = Zf(M(t[i]), BMe, j)), (m[0] = t), (m[1] = i), (m[2] = o);
  else o = m[2];
  let a = o,
    l = f === "fill" ? a : f === void 0 ? Math.min(a, p[i] ?? 0) : 0,
    u;
  if (m[3] !== c) (u = c.findIndex(fe)), (m[3] = c), (m[4] = u);
  else u = m[4];
  let d = u === i;
  const R = l > 0 ? "wrap" : "nowrap";
  let W;
  if (
    m[5] !== t ||
    m[6] !== c ||
    m[7] !== l ||
    m[8] !== b ||
    m[9] !== d ||
    m[10] !== i ||
    m[11] !== p
  ) {
    let k;
    if (m[13] !== t || m[14] !== l || m[15] !== b || m[16] !== d || m[17] !== i || m[18] !== p)
      (k = (y, h) =>
        y.width === "fill"
          ? e(
              g,
              {
                flexGrow: 1,
                flexShrink: 1,
                flexBasis: d ? l : 0,
                minWidth: h === i ? BMe : 1,
                justifyContent: B[y.align ?? "start"],
                children: E(t[h], y, b),
              },
              h,
            )
          : e(
              g,
              {
                width: p[h] || void 0,
                flexShrink: h === i && y.width === void 0 ? 1 : 0,
                flexBasis: h === i && l > 0 ? l : void 0,
                flexGrow: h === i && l > 0 ? 1 : 0,
                maxWidth: h === i && l > 0 ? p[h] : void 0,
                justifyContent: B[y.align ?? "start"],
                children: E(t[h], y, b),
              },
              h,
            )),
        (m[13] = t),
        (m[14] = l),
        (m[15] = b),
        (m[16] = d),
        (m[17] = i),
        (m[18] = p),
        (m[19] = k);
    else k = m[19];
    W = c.map(k);
    (m[5] = t),
      (m[6] = c),
      (m[7] = l),
      (m[8] = b),
      (m[9] = d),
      (m[10] = i),
      (m[11] = p),
      (m[12] = W);
  } else W = m[12];
  let k;
  if (m[20] !== R || m[21] !== W)
    (k = e(g, { flexDirection: "row", columnGap: T, flexWrap: R, children: W })),
      (m[20] = R),
      (m[21] = W),
      (m[22] = k);
  else k = m[22];
  return k;
}
function J(s) {
  let c = v(2),
    { children: t } = s,
    p;
  if (c[0] !== t) (p = e(de, { children: t })), (c[0] = t), (c[1] = p);
  else p = c[1];
  return p;
}
function U(s) {
  let f = v(12),
    { columns: t, children: c, forceWidth: p } = s,
    { columns: b } = Ke(),
    i = p ?? b,
    m,
    o,
    a,
    l;
  if (f[0] !== c || f[1] !== t || f[2] !== i) {
    let u = ww.toArray(c).filter(F_);
    let d = u.map(ue);
    let R = t.some(he);
    let W = F(t, d, R, i);
    m = g;
    o = "column";
    a = R && e(A, { cells: t.map(pe), columns: t, widths: W, isHeader: !0 });
    l = d.map((k, y) => e(A, { cells: k, columns: t, widths: W, isHeader: !1 }, L(u, y).key ?? y));
    (f[0] = c), (f[1] = t), (f[2] = i), (f[3] = m), (f[4] = o), (f[5] = a), (f[6] = l);
  } else (m = f[3]), (o = f[4]), (a = f[5]), (l = f[6]);
  let h;
  if (f[7] !== m || f[8] !== o || f[9] !== a || f[10] !== l)
    (h = r(m, { flexDirection: o, children: [a, l] })),
      (f[7] = m),
      (f[8] = o),
      (f[9] = a),
      (f[10] = l),
      (f[11] = h);
  else h = f[11];
  return h;
}
var SA = Object.assign(U, { Row: J });
export { BMe, SA };
