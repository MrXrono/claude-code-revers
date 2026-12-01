// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { gl, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { p8 } from "/$bunfs/root/chunk-ajj1z57p.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Wu } from "/$bunfs/root/chunk-4m23xpy1.js";
import { Xe, hi, nDe, Wdr, KQe } from "/$bunfs/root/chunk-e02svrb3.js";
import { Ykn } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { G5, QLe } from "/$bunfs/root/chunk-c0nahwyw.js";
import { mD } from "/$bunfs/root/chunk-br9k2f97.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Q, gr } from "/$bunfs/root/chunk-v0gafg2n.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { YV, TBe } from "/$bunfs/root/chunk-qvjv3b6y.js";
import { Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { Hun, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { gw, M1, wAe } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { RSo, fki } from "/$bunfs/root/chunk-gdwfsb36.js";
import { _Ae } from "/$bunfs/root/chunk-q0dsbzz5.js";
import { lf } from "/$bunfs/root/chunk-br4100fq.js";
import { fi } from "/$bunfs/root/chunk-f9b7rdza.js";
import { ob } from "/$bunfs/root/chunk-3jjndvwz.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Wt(so) {
  return so.settings.syntaxHighlightingDisabled;
}
function Yt(le) {
  return {
    label: le.name,
    origin: le.source === "user" ? "custom" : `from ${le.source.plugin}`,
    value: QLe(le.slug),
  };
}
var He = "__new_custom_theme__",
  Ie = "Choose the text style that looks best with your terminal";
function mxt(jt) {
  let t = v(92),
    {
      onThemeSelect: ue,
      showIntroText: Ye,
      helpText: je,
      hideEscToCancel: qe,
      isTitledByHost: Je,
      onCancel: U,
      onCustomTheme: i,
    } = jt,
    F = Ye === void 0 ? !1 : Ye,
    k = je === void 0 ? "" : je,
    ge = qe === void 0 ? !1 : qe,
    a = Je === void 0 ? !1 : Je,
    { storageV5: pe } = Xe(),
    [fe] = hi(),
    f = nDe(),
    { columns: qt } = Ke(),
    Jt = gl() ? wAe + M1 : gw,
    Qe;
  if (t[0] === R) (Qe = RSo()), (t[0] = Qe);
  else Qe = t[0];
  let Te = Qe,
    Ze;
  if (t[1] !== fe) (Ze = Te === null ? fki(fe) : null), (t[1] = fe), (t[2] = Ze);
  else Ze = t[2];
  let G = Ze,
    { setPreviewTheme: ve, cancelPreview: o } = Wdr(),
    c = O(void 0),
    et;
  if (t[3] !== o)
    (et = (Qt) => {
      let tt = Symbol("commit");
      c.current = tt;
      let ot = () => {
        if (c.current === tt) (c.current = void 0), o();
      };
      Promise.resolve(Qt).then(ot, ot);
    }),
      (t[3] = o),
      (t[4] = et);
  else et = t[4];
  let T = et,
    nt,
    it;
  if (t[5] !== o)
    (nt = () => () => {
      if (c.current === void 0) o();
    }),
      (it = [o]),
      (t[5] = o),
      (t[6] = nt),
      (t[7] = it);
  else (nt = t[6]), (it = t[7]);
  D(nt, it);
  let X = Q(Wt) ?? !1,
    xe = gr();
  p8("ThemePicker");
  let Ce = Wu("theme:toggleSyntaxHighlighting", "ThemePicker", "ctrl+t"),
    st;
  if (t[8] !== xe || t[9] !== pe || t[10] !== X)
    (st = () => {
      if (Te === null) {
        let lt = !X;
        pr("userSettings", { syntaxHighlightingDisabled: lt }, void 0, pe).then(mD),
          xe((mt) => ({ ...mt, settings: { ...mt.settings, syntaxHighlightingDisabled: lt } }));
      }
    }),
      (t[8] = xe),
      (t[9] = pe),
      (t[10] = X),
      (t[11] = st);
  else st = t[11];
  let rt;
  if (t[12] === R) (rt = { context: "ThemePicker" }), (t[12] = rt);
  else rt = t[12];
  Gn("theme:toggleSyntaxHighlighting", st, rt);
  let at;
  if (t[13] !== o || t[14] !== U)
    (at = () => {
      (c.current = void 0), o(), U?.();
    }),
      (t[13] = o),
      (t[14] = U),
      (t[15] = at);
  else at = t[15];
  let ct = at,
    dt;
  if (t[16] === R) (dt = { context: "Select" }), (t[16] = dt);
  else dt = t[16];
  Gn("select:cancel", ct, dt);
  let z = $d(ct, void 0, U !== void 0),
    { customThemes: x } = KQe(),
    ht,
    ut,
    gt,
    pt,
    Tt,
    vt,
    xt;
  if (t[17] === R)
    (ht = { label: "Auto (match terminal)", value: "auto" }),
      (ut = { label: "Dark mode", value: "dark" }),
      (gt = { label: "Light mode", value: "light" }),
      (pt = { label: "Dark mode (colorblind-friendly)", value: "dark-daltonized" }),
      (Tt = { label: "Light mode (colorblind-friendly)", value: "light-daltonized" }),
      (vt = { label: "Dark mode (ANSI colors only)", value: "dark-ansi" }),
      (xt = { label: "Light mode (ANSI colors only)", value: "light-ansi" }),
      (t[17] = ht),
      (t[18] = ut),
      (t[19] = gt),
      (t[20] = pt),
      (t[21] = Tt),
      (t[22] = vt),
      (t[23] = xt);
  else
    (ht = t[17]),
      (ut = t[18]),
      (gt = t[19]),
      (pt = t[20]),
      (Tt = t[21]),
      (vt = t[22]),
      (xt = t[23]);
  let Ct;
  if (t[24] !== x || t[25] !== i) {
    const W = x.map(Yt);
    let H;
    if (t[27] !== i)
      (H = i ? [{ label: "New custom theme\u2026", value: He }] : []), (t[27] = i), (t[28] = H);
    else H = t[28];
    Ct = [ht, ut, gt, pt, Tt, vt, xt, ...W, ...H];
    (t[24] = x), (t[25] = i), (t[26] = Ct);
  } else Ct = t[26];
  let l = Ct,
    Y = l.findIndex((Zt) => Zt.value === f),
    [C, St] = _(l[Math.max(0, Y)]?.value ?? f),
    [Kt, eo] = _(!1),
    [yt, to] = _(Y !== -1);
  if (!yt && !Kt && Y !== -1) to(!0), St(f);
  let W;
  if (t[29] !== C) (W = G5(C)), (t[29] = C), (t[30] = W);
  else W = t[30];
  let j = W,
    H;
  if (t[31] !== x || t[32] !== j)
    (H = j ? x.find((oo) => oo.slug === j) : void 0), (t[31] = x), (t[32] = j), (t[33] = H);
  else H = t[33];
  let d = H,
    Se = Wu("theme:editCustom", "ThemePicker", "ctrl+e"),
    bt;
  if (t[34] !== d || t[35] !== T || t[36] !== i)
    (bt = () => {
      if (d && i && c.current === void 0) T(i(d));
    }),
      (t[34] = d),
      (t[35] = T),
      (t[36] = i),
      (t[37] = bt);
  else bt = t[37];
  let wt;
  if (t[38] === R) (wt = { context: "ThemePicker" }), (t[38] = wt);
  else wt = t[38];
  Gn("theme:editCustom", bt, wt);
  let q;
  if (t[39] !== k || t[40] !== a || t[41] !== F)
    (q = a
      ? k && e(n, { dimColor: !0, children: k })
      : r(de, {
          children: [
            !F && e(n, { bold: !0, color: "permission", children: "Theme" }),
            e(fi, { subtitle: k, children: Ie }),
          ],
        })),
      (t[39] = k),
      (t[40] = a),
      (t[41] = F),
      (t[42] = q);
  else q = t[42];
  const ye = yt ? "on-saved-theme" : "on-first-theme",
    be = Math.max(0, Y);
  let J;
  if (t[43] !== o || t[44] !== C || t[45] !== ve || t[46] !== l)
    (J = (no) => {
      let I = l[no]?.value;
      if (I === void 0 || I === C || c.current !== void 0) {
        return;
      }
      if ((St(I), eo(!0), Ykn(I))) ve(I);
      else o();
    }),
      (t[43] = o),
      (t[44] = C),
      (t[45] = ve),
      (t[46] = l),
      (t[47] = J);
  else J = t[47];
  let Z;
  if (t[48] !== o || t[49] !== T || t[50] !== i || t[51] !== ue || t[52] !== l)
    (Z = (io) => {
      let we = l[io]?.value;
      if (we === void 0 || c.current !== void 0) {
        return;
      }
      if (!Ykn(we)) {
        o(), i?.(void 0);
        return;
      }
      T(ue(we));
    }),
      (t[48] = o),
      (t[49] = T),
      (t[50] = i),
      (t[51] = ue),
      (t[52] = l),
      (t[53] = Z);
  else Z = t[53];
  let K;
  if (t[54] !== l || t[55] !== f)
    (K = l.map((L) =>
      e(
        Fo.Item,
        {
          label: L.label,
          icon:
            L.value === f
              ? e(Sn, { status: "success", "aria-label": "current:" })
              : e(n, { "aria-hidden": !0, children: " ".repeat(Hun()) }),
          meta: L.origin === void 0 ? void 0 : [L.origin],
        },
        L.value,
      ),
    )),
      (t[54] = l),
      (t[55] = f),
      (t[56] = K);
  else K = t[56];
  let te;
  if (t[57] !== ye || t[58] !== be || t[59] !== J || t[60] !== Z || t[61] !== K)
    (te = e(Fo, { defaultFocusIndex: be, wrap: !1, onFocus: J, onSelect: Z, children: K }, ye)),
      (t[57] = ye),
      (t[58] = be),
      (t[59] = J),
      (t[60] = Z),
      (t[61] = K),
      (t[62] = te);
  else te = t[62];
  let oe;
  if (t[63] !== q || t[64] !== te)
    (oe = r(g, { flexDirection: "column", gap: 1, children: [q, te] })),
      (t[63] = q),
      (t[64] = te),
      (t[65] = oe);
  else oe = t[65];
  let Pt;
  if (t[66] === R)
    (Pt = {
      oldStart: 1,
      newStart: 1,
      oldLines: 3,
      newLines: 3,
      lines: [
        " function greet() {",
        '-  console.log("Hello, World!");',
        '+  console.log("Hello, Claude!");',
        " }",
      ],
    }),
      (t[66] = Pt);
  else Pt = t[66];
  const Pe = qt - 2 * Jt;
  let ne;
  if (t[67] !== Pe)
    (ne = e(lf, {
      paddingX: 0,
      children: e(_Ae, { patch: Pt, dim: !1, filePath: "demo.js", firstLine: null, width: Pe }),
    })),
      (t[67] = Pe),
      (t[68] = ne);
  else ne = t[68];
  const ke =
    Te === "env"
      ? `Syntax highlighting disabled (via CLAUDE_CODE_SYNTAX_HIGHLIGHT=${s.CLAUDE_CODE_SYNTAX_HIGHLIGHT})`
      : X
        ? `Syntax highlighting disabled (${Ce} to enable)`
        : G
          ? `Syntax theme: ${G.theme}${G.source ? ` (from ${G.source})` : ""} (${Ce} to disable)`
          : `Syntax highlighting enabled (${Ce} to disable)`;
  let ie;
  if (t[69] !== ke) (ie = r(n, { dimColor: !0, children: [" ", ke] })), (t[69] = ke), (t[70] = ie);
  else ie = t[70];
  let se;
  if (t[71] !== ne || t[72] !== ie)
    (se = r(g, { flexDirection: "column", width: "100%", children: [ne, ie] })),
      (t[71] = ne),
      (t[72] = ie),
      (t[73] = se);
  else se = t[73];
  let kt;
  if (t[74] !== oe || t[75] !== se)
    (kt = r(g, { flexDirection: "column", gap: 1, children: [oe, se] })),
      (t[74] = oe),
      (t[75] = se),
      (t[76] = kt);
  else kt = t[76];
  let S = kt;
  if (F) {
    let h;
    if (t[77] === R) (h = e(n, { children: "Let's get started." })), (t[77] = h);
    else h = t[77];
    let u;
    if (t[78] !== S)
      (u = r(ee, { children: [h, e(TBe, { reserve: YV, children: S })] })),
        (t[78] = S),
        (t[79] = u);
    else u = t[79];
    return u;
  }
  let h;
  if (t[80] !== Se || t[81] !== z || t[82] !== d || t[83] !== ge || t[84] !== a || t[85] !== i)
    (h =
      !ge &&
      e(g, {
        children: e(n, {
          dimColor: !0,
          italic: !0,
          children: z.pending
            ? r(de, { children: ["Press ", z.keyName, " again to cancel"] })
            : r(ft, {
                children: [
                  e(Ae, { chord: "enter", action: "select", ...ob(a) }),
                  d && i && e(Ae, { chord: Se, action: "edit", ...ob(a) }),
                  e(Ae, { chord: "escape", action: "cancel", ...ob(a) }),
                ],
              }),
        }),
      })),
      (t[80] = Se),
      (t[81] = z),
      (t[82] = d),
      (t[83] = ge),
      (t[84] = a),
      (t[85] = i),
      (t[86] = h);
  else h = t[86];
  let u;
  if (t[87] !== h) (u = e(g, { marginTop: 1, children: h })), (t[87] = h), (t[88] = u);
  else u = t[88];
  let Ht;
  if (t[89] !== S || t[90] !== u)
    (Ht = r(g, { flexDirection: "column", children: [S, u] })),
      (t[89] = S),
      (t[90] = u),
      (t[91] = Ht);
  else Ht = t[91];
  return Ht;
}
export { mxt };
