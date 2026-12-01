// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Y8, Vyt, gRe, nHr, V5 } from "/$bunfs/root/chunk-b5wnjpke.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { hL, KM } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { eo, g, n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { KS, UE, YMe } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { gw, wAe, cjn } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, Se, D, St, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var Pe = 2000,
  Ve = 2000;
function ape(y) {
  return /^c+$/.test(y);
}
function Y(y) {
  let o = eo(),
    [f, t] = _(null),
    i = O(null),
    u = O(null),
    s = O(null),
    C = O(0),
    E = O(!0),
    L = be(() => {
      (C.current += 1),
        s.current?.(),
        (s.current = null),
        (u.current = null),
        i.current?.(),
        (i.current = null),
        t(null);
    }, []);
  D(() => {
    if ((L(), y !== null)) nHr();
  }, [y, L]),
    D(
      () => (
        (E.current = !0),
        () => {
          (E.current = !1),
            s.current?.(),
            (s.current = null),
            (u.current = null),
            i.current?.(),
            (i.current = null);
        }
      ),
      [],
    );
  let a = be(
    (c) => {
      if (u.current === c) return;
      (u.current = c),
        s.current?.(),
        (s.current = o.setTimeout(() => {
          (s.current = null), (u.current = null);
        }, Pe));
      let d = gRe(),
        T = C.current;
      V5(c).then((l) => {
        if (!E.current || T !== C.current) return;
        if (l) process.stdout.write(l);
        i.current?.(), (i.current = null);
        let x = d;
        if (d === "osc52" && Y8()) x = gRe() === "native" ? "native" : "none";
        if ((t(x), x === "native"))
          i.current = o.setTimeout(() => {
            (i.current = null), t(null);
          }, Ve);
      });
    },
    [o],
  );
  return { copiedVia: f, copy: a, reset: L };
}
V();
function F(y) {
  let f = v(2),
    { via: o } = y;
  if (o === "native") {
    let t;
    if (f[0] === R) (t = e(n, { color: "success", children: "(Copied!)" })), (f[0] = t);
    else t = f[0];
    return t;
  }
  if (o === null) {
    let t;
    if (f[1] === R)
      (t = e(n, { dimColor: !0, children: e(Ae, { chord: "c", action: "copy", parens: !0 }) })),
        (f[1] = t);
    else t = f[1];
    return t;
  }
  return null;
}
function U(y) {
  let i = v(6),
    { via: o, noun: f } = y,
    t = f === void 0 ? "URL" : f;
  if (o === "tmux-buffer") {
    let u;
    if (i[0] !== t)
      (u = r(n, {
        dimColor: !0,
        children: ["(Copied to tmux buffer \xB7 select the ", t, " manually if paste fails)"],
      })),
        (i[0] = t),
        (i[1] = u);
    else u = i[1];
    return u;
  }
  if (o === "none") {
    let u;
    if (i[2] !== t)
      (u = r(n, {
        dimColor: !0,
        children: ["(Couldn't copy \xB7 select the ", t, " and copy it with your terminal)"],
      })),
        (i[2] = t),
        (i[3] = u);
    else u = i[3];
    return u;
  }
  if (o === "osc52") {
    let u;
    if (i[4] !== t)
      (u = r(n, {
        dimColor: !0,
        children: ["(Sent via OSC 52 \xB7 select the ", t, " manually if paste fails)"],
      })),
        (i[4] = t),
        (i[5] = u);
    else u = i[5];
    return u;
  }
  return null;
}
function De() {
  return KM() && hL() !== "off";
}
function C0(y) {
  let l = v(55),
    { url: o, lead: f, outdent: t, paste: i, onCopy: u, refuseCopy: s, holdCopy: C } = y,
    E = t === void 0 ? 0 : t,
    a = (YMe() !== null ? wAe : 0) + (Se(cjn) ? gw : 0) + E,
    { copiedVia: c, copy: d } = Y(o),
    [T] = _(De),
    x;
  if (l[0] !== d || l[1] !== C || l[2] !== u || l[3] !== s || l[4] !== o)
    (x = (Le, ee) => {
      if (ee.ctrl || ee.meta || ee.super || !ape(Le) || s?.()) {
        return !1;
      }
      let ce = () => {
        d(o), u?.();
      };
      if (C) C(ce);
      else ce();
      return !0;
    }),
      (l[0] = d),
      (l[1] = C),
      (l[2] = u),
      (l[3] = s),
      (l[4] = o),
      (l[5] = x);
  else x = l[5];
  const oe = i === void 0;
  let de;
  if (l[6] !== oe) (de = { isActive: oe }), (l[6] = oe), (l[7] = de);
  else de = l[7];
  Za(x, de);
  let m = i?.value,
    M = i?.onChange,
    fe,
    me;
  if (l[8] !== d || l[9] !== M || l[10] !== m || l[11] !== o)
    (fe = () => {
      if (m !== void 0 && ape(m)) M?.(""), d(o);
    }),
      (me = [m, M, d, o]),
      (l[8] = d),
      (l[9] = M),
      (l[10] = m),
      (l[11] = o),
      (l[12] = fe),
      (l[13] = me);
  else (fe = l[12]), (me = l[13]);
  D(fe, me);
  let ye;
  if (l[14] !== m) (ye = !!m && !ape(m)), (l[14] = m), (l[15] = ye);
  else ye = l[15];
  let S = ye,
    p = S ? void 0 : i?.error,
    X = Se(KS)?.revealEnd,
    Ce,
    ve;
  if (l[16] !== p || l[17] !== S || l[18] !== X)
    (Ce = () => {
      if (!S && !p) {
        return;
      }
      let ge = X?.();
      if (p) {
        return ge;
      }
      ge?.();
    }),
      (ve = [S, p, X]),
      (l[16] = p),
      (l[17] = S),
      (l[18] = X),
      (l[19] = Ce),
      (l[20] = ve);
  else (Ce = l[19]), (ve = l[20]);
  St(Ce, ve);
  let k = UE(),
    he;
  if (l[21] !== k?.handle)
    (he = () => () => k?.handle?.scrollTo(0)), (l[21] = k?.handle), (l[22] = he);
  else he = l[22];
  let xe;
  if (l[23] !== k) (xe = [k]), (l[23] = k), (l[24] = xe);
  else xe = l[24];
  St(he, xe);
  const re = a ? -a : void 0;
  let A;
  if (l[25] !== c) (A = e(F, { via: c })), (l[25] = c), (l[26] = A);
  else A = l[26];
  let H;
  if (l[27] !== f || l[28] !== A)
    (H = r(n, { children: [f, " ", A] })), (l[27] = f), (l[28] = A), (l[29] = H);
  else H = l[29];
  let B;
  if (l[30] !== c) (B = e(U, { via: c })), (l[30] = c), (l[31] = B);
  else B = l[31];
  let W;
  if (l[32] !== a || l[33] !== H || l[34] !== B)
    (W = r(g, { flexDirection: "column", paddingX: a, children: [H, B] })),
      (l[32] = a),
      (l[33] = H),
      (l[34] = B),
      (l[35] = W);
  else W = l[35];
  let q;
  if (l[36] !== o) (q = e(n, { dimColor: !0, children: o })), (l[36] = o), (l[37] = q);
  else q = l[37];
  let G;
  if (l[38] !== q || l[39] !== o)
    (G = e(Rn, { url: o, assumeSupport: !0, children: q })), (l[38] = q), (l[39] = o), (l[40] = G);
  else G = l[40];
  let I;
  if (l[41] !== p || l[42] !== a || l[43] !== T)
    (I =
      T &&
      !p &&
      e(g, {
        paddingX: a,
        children: r(n, {
          dimColor: !0,
          children: ["Hold ", Vyt(), " while selecting to use your terminal's native copy"],
        }),
      })),
      (l[41] = p),
      (l[42] = a),
      (l[43] = T),
      (l[44] = I);
  else I = l[44];
  let K;
  if (l[45] !== p || l[46] !== a || l[47] !== i)
    (K = i && e(g, { paddingX: a, children: e(zm, { ...i, error: p }) })),
      (l[45] = p),
      (l[46] = a),
      (l[47] = i),
      (l[48] = K);
  else K = l[48];
  let ke;
  if (l[49] !== re || l[50] !== W || l[51] !== G || l[52] !== I || l[53] !== K)
    (ke = r(g, { flexDirection: "column", gap: 1, marginX: re, children: [W, G, I, K] })),
      (l[49] = re),
      (l[50] = W),
      (l[51] = G),
      (l[52] = I),
      (l[53] = K),
      (l[54] = ke);
  else ke = l[54];
  return ke;
}
export { ape, C0 };
