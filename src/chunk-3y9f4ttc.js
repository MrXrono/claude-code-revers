// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { KS, gl, gs, UE, YMe } from "/$bunfs/root/chunk-mn7esqyv.js";
import { co, g, n, NM, mpt, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { XH } from "/$bunfs/root/chunk-97awp16b.js";
import { lpe } from "/$bunfs/root/chunk-fzmtn0qn.js";
import { bA } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { RT } from "/$bunfs/root/chunk-ztay578x.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, be, Se, St, oe, Ky, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Ut(We) {
  return [We.props.id ?? We.props.title, We.props.title];
}
function Xt(a) {
  let [, yo] = a;
  return yo;
}
function Zt(So) {
  return So + 1;
}
function _t(I) {
  return I + 1;
}
function $t(b) {
  return b - 1;
}
var k = fn({
  selectedTab: void 0,
  headerFocused: !1,
  focusHeader: () => {},
  blurHeader: () => {},
  registerOptIn: () => () => {},
  registerNavigationOwner: () => () => {},
});
function DX(a) {
  let d = v(48),
    {
      title: s,
      color: t,
      defaultTab: i,
      children: l,
      hidden: o,
      selectedTab: u,
      onTabChange: I,
      banner: b,
      disableNavigation: se,
      initialHeaderFocused: z,
      contentHeight: f,
      stableHeight: de,
      navFromContent: J,
    } = a,
    Ne = z === void 0 ? !0 : z,
    m = de === void 0 ? !1 : de,
    Q = J === void 0 ? !1 : J,
    p = l.map(Ut),
    ce = i ? p.findIndex((De) => i === De[0]) : 0,
    H = u !== void 0,
    [Oe, eo] = _(ce !== -1 ? ce : 0),
    Fn = H ? p.findIndex((no) => no[0] === u) : -1,
    N = H ? (Fn !== -1 ? Fn : 0) : Oe,
    ue = Se(KS),
    C = UE(),
    y = YMe(),
    Be = O(null),
    [he, to] = _(0),
    U = O(null),
    [fe, oo] = _(1),
    In;
  if (d[0] !== he || d[1] !== fe)
    (In = () => {
      let Rn = Be.current ? co(Be.current).height : 0;
      if (Rn !== he) to(Rn);
      let Nn = U.current ? Math.max(1, co(U.current).height) : 1;
      if (Nn !== fe) oo(Nn);
    }),
      (d[0] = he),
      (d[1] = fe),
      (d[2] = In);
  else In = d[2];
  St(In);
  let X = (o ? 0 : fe + 1) + he,
    Dn,
    On;
  if (d[3] !== y || d[4] !== X)
    (Dn = () => {
      if (!y) {
        return;
      }
      return (y(X), () => y(null));
    }),
      (On = [y, X]),
      (d[3] = y),
      (d[4] = X),
      (d[5] = Dn),
      (d[6] = On);
  else (Dn = d[5]), (On = d[6]);
  St(Dn, On);
  let Bn;
  if (d[7] === R) (Bn = { rows: 0, columns: 0 }), (d[7] = Bn);
  else Bn = d[7];
  let { rows: ro } = gs(Bn),
    io = bA(),
    Z = O(null),
    Mn;
  if (d[8] === R) (Mn = () => (Z.current === null ? 0 : co(Z.current).width)), (d[8] = Mn);
  else Mn = d[8];
  let lo = Ko(Mn),
    En = wn(s, p.map(Xt), lo || io),
    S = y !== null && C !== null,
    Me = C?.attach,
    me = S ? ro - X : void 0,
    Pn;
  if (d[9] !== ue || d[10] !== S)
    (Pn = ue && S ? { ...ue, claimScrollBox: null } : null), (d[9] = ue), (d[10] = S), (d[11] = Pn);
  else Pn = d[11];
  let Ee = Pn,
    { focus: D, focusDirection: Ae, blur: Le } = mpt(),
    [w, ee] = _(Ne),
    An;
  if (d[12] !== D)
    (An = () => {
      if (U.current) D(U.current);
      ee(!0);
    }),
      (d[12] = D),
      (d[13] = An);
  else An = d[13];
  let Ln = An,
    Vn;
  if (d[14] !== Le || d[15] !== D)
    (Vn = (Kn) => {
      if (Kn) D(Kn);
      else Le();
      ee(!1);
    }),
      (d[14] = Le),
      (d[15] = D),
      (d[16] = Vn);
  else Vn = d[16];
  let ao = Vn,
    [x, so] = q(),
    [uo, ho] = q(),
    B = se || uo,
    jn = w || !x,
    bo = lpe(Z),
    fo = x ? w : !bo,
    [Gn, mo] = Ky(Zt, 0),
    Wn = O(null),
    zn = (Ve, Yn) => {
      let po = Yn === void 0 ? !1 : Yn;
      (Wn.current = { epoch: Gn, index: Ve }), mo();
      let qn = p[Ve]?.[0];
      if (H && I && qn) I(qn);
      else eo(Ve);
      if (po) {
        return;
      }
      Ln();
    },
    Qn = (go) => {
      let Jn = Wn.current;
      let vo = Jn?.epoch === Gn ? Jn.index : N;
      zn((vo + p.length + go) % p.length, !jn);
    },
    M = !o && !B && (jn || Q),
    Un;
  if (d[17] !== M) (Un = { context: "Tabs", isActive: M }), (d[17] = M), (d[18] = Un);
  else Un = d[18];
  ni({ "tabs:next": () => Qn(1), "tabs:previous": () => Qn(-1) }, Un);
  let Xn;
  if (d[19] !== w || d[20] !== x || d[21] !== M)
    (Xn = !M
      ? null
      : [
          { on: "down", hint: w && x ? "navigate" : "" },
          { action: "tabs:previous", scope: "Tabs" },
          { action: "tabs:next", scope: "Tabs" },
        ]),
      (d[19] = w),
      (d[20] = x),
      (d[21] = M),
      (d[22] = Xn);
  else Xn = d[22];
  Ql(Xn);
  let Zn;
  if (d[23] !== B || d[24] !== Ae || d[25] !== w || d[26] !== o || d[27] !== x)
    (Zn = (h) => {
      if (o || B) {
        return;
      }
      if (!w) {
        if (
          h.key === "left" ||
          h.key === "right" ||
          h.key === "tab" ||
          (x && (h.key === "up" || h.key === "down"))
        )
          h.preventDefault();
        return;
      }
      if (h.key === "left" || h.key === "right" || h.key === "tab") h.preventDefault();
      else if (h.key === "down" && x) h.preventDefault(), Ae("down"), ee(!1);
    }),
      (d[23] = B),
      (d[24] = Ae),
      (d[25] = w),
      (d[26] = o),
      (d[27] = x),
      (d[28] = Zn);
  else Zn = d[28];
  let wo = Zn;
  const xo = {
      selectedTab: L(p, N)[0],
      headerFocused: w,
      focusHeader: Ln,
      blurHeader: ao,
      registerOptIn: so,
      registerNavigationOwner: ho,
    },
    Ke = g,
    To = "column",
    je = C ? 0 : void 0,
    Ge =
      !o &&
      r(g, {
        ref: U,
        tabIndex: 0,
        autoFocus: Ne,
        onFocus: () => ee(!0),
        onBlur: () => ee(!1),
        onKeyDown: wo,
        flexDirection: "row",
        flexWrap: "wrap",
        columnGap: 1,
        paddingLeft: En,
        flexShrink: C ? 0 : void 0,
        alignSelf: "flex-start",
        children: [
          s !== null &&
            e(g, {
              flexShrink: 0,
              marginLeft: -En,
              children: e(n, { bold: !0, color: t, children: s }),
            }),
          p.map((ko, _n) => {
            let [Ho, Co] = ko;
            return e(
              Re,
              {
                title: Co,
                isCurrent: N === _n,
                headerFocused: fo && !B,
                color: t ?? "suggestion",
                onClick: B ? void 0 : () => zn(_n),
              },
              Ho,
            );
          }),
        ],
      });
  let pe;
  if (d[29] !== b)
    (pe = b != null && e(g, { ref: Be, flexDirection: "column", flexShrink: 0, children: b })),
      (d[29] = b),
      (d[30] = pe);
  else pe = d[30];
  let ge;
  if (
    d[31] !== Me ||
    d[32] !== Ee ||
    d[33] !== l ||
    d[34] !== f ||
    d[35] !== o ||
    d[36] !== C ||
    d[37] !== S ||
    d[38] !== me ||
    d[39] !== N ||
    d[40] !== m
  )
    (ge = S
      ? e(g, {
          ref: Z,
          marginTop: o ? 0 : 1,
          flexShrink: 0,
          children: e(
            XH,
            {
              ref: Me,
              flexDirection: "column",
              flexShrink: 0,
              height: m ? me : void 0,
              maxHeight: m ? void 0 : me,
              stickyScroll: !1,
              children: e(KS, { value: Ee, children: l }),
            },
            N,
          ),
        })
      : e(g, {
          ref: Z,
          marginTop: o ? 0 : 1,
          height: m ? void 0 : f,
          minHeight: m ? f : void 0,
          overflowY: f !== void 0 && !m ? "hidden" : void 0,
          flexShrink: C ? 0 : void 0,
          children: l,
        })),
      (d[31] = Me),
      (d[32] = Ee),
      (d[33] = l),
      (d[34] = f),
      (d[35] = o),
      (d[36] = C),
      (d[37] = S),
      (d[38] = me),
      (d[39] = N),
      (d[40] = m),
      (d[41] = ge);
  else ge = d[41];
  let $n;
  if (d[42] !== Ke || d[43] !== je || d[44] !== Ge || d[45] !== pe || d[46] !== ge)
    ($n = r(Ke, { flexDirection: To, flexShrink: je, children: [Ge, pe, ge] })),
      (d[42] = Ke),
      (d[43] = je),
      (d[44] = Ge),
      (d[45] = pe),
      (d[46] = ge),
      (d[47] = $n);
  else $n = d[47];
  return e(k.Provider, { value: xo, children: $n });
}
function vn(a, s) {
  let t = 0,
    i = 0;
  for (let l of a) {
    if (l > i) t++, (i = s);
    i -= l + 1;
  }
  return t;
}
function wn(a, s, t) {
  if (a === null) return 0;
  let i = ie(a) + 1,
    l = s.map((o) => ie(o) + 2);
  return Math.max(...l) <= t - i && vn(l, t - i) <= vn([i - 1, ...l], t) ? i : 0;
}
function Re(a) {
  let f = v(18),
    { title: s, isCurrent: t, headerFocused: i, color: l, onClick: o } = a,
    [u, I] = _(!1),
    b = Hk(),
    se = o !== void 0;
  const z = t && i;
  let de;
  if (f[0] !== z) (de = { line: 0, column: 1, active: z }), (f[0] = z), (f[1] = de);
  else de = f[1];
  let J = NM(de),
    Ne = Pe.level === 0,
    m = l && t && i && !Ne,
    Q;
  if (f[2] !== o || f[3] !== b)
    (Q =
      o === void 0
        ? void 0
        : (p) => {
            if (b(p)) {
              return;
            }
            o();
          }),
      (f[2] = o),
      (f[3] = b),
      (f[4] = Q);
  else Q = f[4];
  let De, ce;
  if (f[5] === R) (De = () => I(!0)), (ce = () => I(!1)), (f[5] = De), (f[6] = ce);
  else (De = f[5]), (ce = f[6]);
  let H;
  if (f[7] !== se || f[8] !== l || f[9] !== m || f[10] !== u || f[11] !== t || f[12] !== s)
    (H = m
      ? e(RT, { color: l, bold: !0, padded: !0, children: s })
      : r(n, { inverse: t, bold: t, underline: u && se, children: [" ", s, " "] })),
      (f[7] = se),
      (f[8] = l),
      (f[9] = m),
      (f[10] = u),
      (f[11] = t),
      (f[12] = s),
      (f[13] = H);
  else H = f[13];
  let Oe;
  if (f[14] !== J || f[15] !== Q || f[16] !== H)
    (Oe = e(g, {
      ref: J,
      flexShrink: 0,
      onClick: Q,
      onMouseEnter: De,
      onMouseLeave: ce,
      children: H,
    })),
      (f[14] = J),
      (f[15] = Q),
      (f[16] = H),
      (f[17] = Oe);
  else Oe = f[17];
  return Oe;
}
function df(a) {
  let I = v(3),
    { title: s, id: t, children: i } = a,
    { selectedTab: l } = Se(k),
    o = gl();
  if (l !== (t ?? s)) {
    return null;
  }
  const u = o ? 0 : void 0;
  let b;
  if (I[0] !== i || I[1] !== u)
    (b = e(g, { width: "100%", flexShrink: u, children: i })), (I[0] = i), (I[1] = u), (I[2] = b);
  else b = I[2];
  return b;
}
function dx() {
  let l = v(6),
    { headerFocused: a, focusHeader: s, blurHeader: t, registerOptIn: i } = Se(k),
    o;
  if (l[0] !== i) (o = [i]), (l[0] = i), (l[1] = o);
  else o = l[1];
  St(i, o);
  let u;
  if (l[2] !== t || l[3] !== s || l[4] !== a)
    (u = { headerFocused: a, focusHeader: s, blurHeader: t }),
      (l[2] = t),
      (l[3] = s),
      (l[4] = a),
      (l[5] = u);
  else u = l[5];
  return u;
}
function q() {
  let t = v(3),
    [a, s] = _(0),
    i;
  if (t[0] === R) (i = () => (s(_t), () => s($t))), (t[0] = i);
  else i = t[0];
  let l = i;
  const o = a > 0;
  let u;
  if (t[1] !== o) (u = [o, l]), (t[1] = o), (t[2] = u);
  else u = t[2];
  return u;
}
function Vft() {
  let s = v(2),
    { registerNavigationOwner: a } = Se(k),
    t;
  if (s[0] !== a) (t = [a]), (s[0] = a), (s[1] = t);
  else t = s[1];
  St(a, t);
}
export { DX, df, dx, Vft };
