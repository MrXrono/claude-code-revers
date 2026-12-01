// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { N6, Jae } from "/$bunfs/root/chunk-09sg9z2y.js";
import { wC } from "/$bunfs/root/chunk-7tegzmrq.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, EAe, TP, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Xb, npt, UQe } from "/$bunfs/root/chunk-hxth9wmx.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { Hk, yjn } from "/$bunfs/root/chunk-hgysy571.js";
import { FQe, bBe, tpt, ejn, kSo, vSo, Rxt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { mc } from "/$bunfs/root/chunk-v8tvdgmb.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Jl } from "/$bunfs/root/chunk-gtqys1d1.js";
import { rdr, yle, wps } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, Se, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
V();
import { isDeepStrictEqual as Ot } from "util";
function Ae({
  isDisabled: i = !1,
  visibleOptionCount: ye = 5,
  moreRows: ne,
  takesHomeEnd: M,
  options: c,
  defaultValue: u = [],
  onChange: N,
  onCancel: K,
  onFocus: ie,
  submitButtonText: k,
  onSubmit: p,
  onDownFromLastItem: h,
  hideIndexes: se = !1,
  disablePrintableKeybindings: U = !1,
  isQuestion: j = !1,
  refuseSubmitFocus: G,
}) {
  let [A, z, H] = Jl(u),
    [X, T, s] = Jl(!1),
    [m, xe] = _(c);
  if (c !== m && !Ot(c, m)) z(u), xe(c);
  let [re, J] = _(() => {
      let t = new Map();
      return (
        c.forEach((l) => {
          if (l.type === "input" && l.initialValue) t.set(l.value, l.initialValue);
        }),
        t
      );
    }),
    f = be(
      (t) => {
        let l = typeof t === "function" ? t(H()) : t;
        if (N?.(l) === !1) return;
        z(l);
      },
      [H, z, N],
    ),
    ae = be(
      (t) => {
        if (c.find((l) => l.value === t)?.disabled === !0) return;
        f((l) => (l.includes(t) ? l.filter((o) => o !== t) : [...l, t]));
      },
      [c, f],
    ),
    d = rdr({ visibleOptionCount: ye, moreRows: ne, options: c, onFocus: ie });
  mc("multi-select");
  let E = be(
    (t, l) => {
      let o = c.find((I) => I.value === t);
      if (o?.type === "input" && o.onChange(l) === !1) return;
      J((I) => {
        let P = new Map(I);
        return (P.set(t, l), P);
      }),
        f((I) => {
          if (l) {
            if (!I.includes(t)) return [...I, t];
            return I;
          } else return I.filter((P) => P !== t);
        });
    },
    [c, f],
  );
  function S() {
    p?.(H());
  }
  function W(t) {
    if (!j && s()) {
      if (t > 0) return;
      T(!1), d.focusOption(c.at(-1)?.value);
    }
    if (t > 0) d.focusNextPage();
    else d.focusPreviousPage();
  }
  let Q = d.visibleToIndex - d.visibleFromIndex < c.length;
  ni(
    { "select:pageDown": () => W(1), "select:pageUp": () => W(-1) },
    {
      context: "Select",
      isActive: !i && !j && Q && (X || c.find((t) => t.value === d.focusedValue)?.type !== "input"),
    },
  );
  let le = yle();
  return {
    ...d,
    focusOption: (t) => {
      T(!1), d.focusOption(t);
    },
    scrollViewport: (t) => {
      let l = d.getFocusedValue(),
        o = d.scrollViewport(t);
      if (d.getFocusedValue() !== l) T(!1);
      return o;
    },
    selectedValues: A,
    getSelectedValues: H,
    inputValues: re,
    isSubmitFocused: X,
    updateInputValue: E,
    toggleValue: ae,
    onCancel: K,
    handleKeyDown: (t) => {
      if (i) return;
      let l = N6(le(t)),
        o = d.getFocusedValue(),
        P = c.find((C) => C.value === o)?.type === "input",
        y = s();
      if (P) {
        if (
          !(
            t.key === "up" ||
            t.key === "down" ||
            t.key === "escape" ||
            t.key === "tab" ||
            t.key === "return" ||
            (t.ctrl && (t.key === "n" || t.key === "p" || t.key === "return"))
          )
        )
          return;
      }
      if (U && Jae(t.key) !== " " && TP(t)) {
        if ((t.preventDefault(), !G?.())) f([]), T(Boolean(k && p) && H().length === 0);
        return;
      }
      if (EAe(t)) return;
      let R = c.at(-1)?.value,
        ue = !U && !t.ctrl && !t.shift;
      if (U && t.key === "tab") {
        t.preventDefault();
        return;
      }
      if (t.key === "tab" && !t.shift) {
        if ((t.preventDefault(), k && p && o === R && !y)) {
          if (G?.()) return;
          T(!0);
        } else if (!y) d.focusNextOption();
        return;
      }
      if (t.key === "tab" && t.shift) {
        if ((t.preventDefault(), k && p && y)) T(!1), d.focusOption(R);
        else d.focusPreviousOption();
        return;
      }
      if (t.key === "down" || (t.ctrl && t.key === "n") || (ue && t.key === "j")) {
        if ((t.preventDefault(), y && h)) h();
        else if (k && p && o === R && !y) {
          if (G?.()) return;
          T(!0);
        } else if (!k && h && o === R) h();
        else if (!y) d.focusNextOption();
        return;
      }
      if (t.key === "up" || (t.ctrl && t.key === "p") || (ue && t.key === "k")) {
        if ((t.preventDefault(), k && p && y)) T(!1), d.focusOption(R);
        else d.focusPreviousOption();
        return;
      }
      if (t.key === "pagedown" && (j || Q)) {
        t.preventDefault(), W(1);
        return;
      }
      if (t.key === "pageup" && (j || Q)) {
        t.preventDefault(), W(-1);
        return;
      }
      if (M && (t.name === "home" || t.name === "end")) {
        t.preventDefault(), T(!1), d.focusOption(t.name === "home" ? c[0]?.value : R);
        return;
      }
      if (t.key === "return" || Jae(l) === " ") {
        if ((t.preventDefault(), t.ctrl && t.key === "return" && P && p)) {
          S();
          return;
        }
        if (t.key === "return" && y && p) {
          S();
          return;
        }
        if (t.key === "return" && !k && p) {
          S();
          return;
        }
        if (!y && o !== void 0) ae(o);
        return;
      }
      if (!se && /^[0-9]$/.test(l)) {
        t.preventDefault();
        let C = parseInt(l) - 1;
        if (C >= 0 && C < c.length) ae(L(c, C).value);
        return;
      }
      if (t.key === "escape") K(), t.stopImmediatePropagation();
    },
  };
}
function oo(mo) {
  return mo.description;
}
function no(bo) {
  return bo.description;
}
function io() {}
function LX(i) {
  let ne = v(13);
  if (et()) {
    let M;
    if (
      ne[0] !== i.defaultValue ||
      ne[1] !== i.isDisabled ||
      ne[2] !== i.onCancel ||
      ne[3] !== i.onChange ||
      ne[4] !== i.onFocus ||
      ne[5] !== i.onOpenEditor ||
      ne[6] !== i.onSubmit ||
      ne[7] !== i.options ||
      ne[8] !== i.refuseInput ||
      ne[9] !== i.submitButtonText
    )
      (M = e(wps, {
        options: i.options,
        defaultValue: i.defaultValue,
        onChange: i.onChange,
        onSubmit: i.onSubmit,
        onFocus: i.onFocus,
        onCancel: i.onCancel,
        onOpenEditor: i.onOpenEditor,
        isDisabled: i.isDisabled,
        submitButtonText: i.submitButtonText,
        refuseInput: i.refuseInput,
      })),
        (ne[0] = i.defaultValue),
        (ne[1] = i.isDisabled),
        (ne[2] = i.onCancel),
        (ne[3] = i.onChange),
        (ne[4] = i.onFocus),
        (ne[5] = i.onOpenEditor),
        (ne[6] = i.onSubmit),
        (ne[7] = i.options),
        (ne[8] = i.refuseInput),
        (ne[9] = i.submitButtonText),
        (ne[10] = M);
    else M = ne[10];
    return M;
  }
  let M;
  if (ne[11] !== i) (M = e(Ne, { ...i })), (ne[11] = i), (ne[12] = M);
  else M = ne[12];
  return M;
}
function Ne(i) {
  let m = v(111),
    {
      isDisabled: ye,
      refuseInput: ne,
      visibleOptionCount: M,
      overflowHint: c,
      options: u,
      defaultValue: N,
      onCancel: K,
      onChange: ie,
      onFocus: k,
      submitButtonText: p,
      onSubmit: h,
      onDownFromLastItem: se,
      onOpenEditor: U,
      hideIndexes: j,
      disablePrintableKeybindings: G,
      canPasteImage: A,
      onImagePaste: z,
      pastedContents: H,
      onRemoveImage: X,
      refuseSubmitFocus: T,
    } = i,
    s = ye === void 0 ? !1 : ye,
    xe;
  if (m[0] !== N) (xe = N === void 0 ? [] : N), (m[0] = N), (m[1] = xe);
  else xe = m[1];
  let re = xe,
    J = j === void 0 ? !1 : j,
    f = G === void 0 ? !1 : G,
    ae = u.some(oo),
    d = O(null),
    E = !Se(FQe) || ne !== void 0 || f,
    [S, W] = _(!1);
  const Q = !E,
    le = Rxt(M ?? 5, ae ? "compact-vertical" : "compact"),
    De =
      c === "glyph" || (E && u.length <= (M ?? Infinity))
        ? "none"
        : u.every(no)
          ? "slotShared"
          : "slotEach",
    t = J || S;
  let l;
  if (
    m[2] !== re ||
    m[3] !== f ||
    m[4] !== s ||
    m[5] !== E ||
    m[6] !== K ||
    m[7] !== ie ||
    m[8] !== se ||
    m[9] !== k ||
    m[10] !== h ||
    m[11] !== u ||
    m[12] !== T ||
    m[13] !== p ||
    m[14] !== Q ||
    m[15] !== le ||
    m[16] !== De ||
    m[17] !== t
  )
    (l = {
      takesHomeEnd: Q,
      isDisabled: s,
      visibleOptionCount: le,
      moreRows: De,
      options: u,
      defaultValue: re,
      onChange: ie,
      onCancel: K,
      onFocus: k,
      submitButtonText: p,
      onSubmit: h,
      onDownFromLastItem: se,
      hideIndexes: t,
      disablePrintableKeybindings: f,
      isQuestion: E,
      refuseSubmitFocus: T,
    }),
      (m[2] = re),
      (m[3] = f),
      (m[4] = s),
      (m[5] = E),
      (m[6] = K),
      (m[7] = ie),
      (m[8] = se),
      (m[9] = k),
      (m[10] = h),
      (m[11] = u),
      (m[12] = T),
      (m[13] = p),
      (m[14] = Q),
      (m[15] = le),
      (m[16] = De),
      (m[17] = t),
      (m[18] = l);
  else l = m[18];
  let o = Ae(l);
  const I = o.isSubmitFocused ? void 0 : o.focusedValue;
  let P;
  if (m[19] !== A || m[20] !== u || m[21] !== o.focusOption || m[22] !== I)
    (P = { options: u, focusedValue: I, focusOption: o.focusOption, canPaste: A }),
      (m[19] = A),
      (m[20] = u),
      (m[21] = o.focusOption),
      (m[22] = I),
      (m[23] = P);
  else P = m[23];
  let y = kSo(P);
  wC(d, !s);
  let R = o.isSubmitFocused || !p,
    ue;
  if (
    m[24] !== R ||
    m[25] !== s ||
    m[26] !== h ||
    m[27] !== u.length ||
    m[28] !== o.isSubmitFocused ||
    m[29] !== p
  )
    (ue = s
      ? null
      : [
          { on: ["up", "down"], hint: u.length > 1 || p ? "navigate" : "" },
          { on: "space", hint: o.isSubmitFocused ? "" : "toggle" },
          { on: "enter", hint: R && h ? "confirm" : "" },
        ]),
      (m[24] = R),
      (m[25] = s),
      (m[26] = h),
      (m[27] = u.length),
      (m[28] = o.isSubmitFocused),
      (m[29] = p),
      (m[30] = ue);
  else ue = m[30];
  Ql(ue);
  let [C, ct] = _(!1),
    Te = npt(),
    Ie = !s && C && Te === "inverse",
    Y = Hk(),
    B = UQe(),
    Ue = yjn(),
    ft;
  if (
    m[31] !== s ||
    m[32] !== u.length ||
    m[33] !== Ue ||
    m[34] !== o.scrollViewport ||
    m[35] !== o.visibleFromIndex ||
    m[36] !== o.visibleToIndex
  )
    (ft = {
      isDisabled: s,
      visibleFromIndex: o.visibleFromIndex,
      visibleToIndex: o.visibleToIndex,
      optionCount: u.length,
      scrollViewport: o.scrollViewport,
      shouldDropWheel: Ue,
    }),
      (m[31] = s),
      (m[32] = u.length),
      (m[33] = Ue),
      (m[34] = o.scrollViewport),
      (m[35] = o.visibleFromIndex),
      (m[36] = o.visibleToIndex),
      (m[37] = ft);
  else ft = m[37];
  let je = vSo(ft),
    ze = yle(),
    mt;
  if (m[38] !== o)
    (mt = function Oe(so) {
      W(!0), o.focusOption(so);
    }),
      (m[38] = o),
      (m[39] = mt);
  else mt = m[39];
  let Oe = mt,
    bt;
  if (m[40] !== f || m[41] !== S || m[42] !== ze || m[43] !== o)
    (bt = function Z(de) {
      if (de.name === "up" || de.name === "down") W(!1);
      let ro = Jae(ze(de)) === " " || (!f && TP(de));
      if (!S || !ro) o.handleKeyDown(de);
    }),
      (m[40] = f),
      (m[41] = S),
      (m[42] = ze),
      (m[43] = o),
      (m[44] = bt);
  else bt = m[44];
  let Z = bt,
    vt;
  if (m[45] !== Oe || m[46] !== s || m[47] !== E || m[48] !== Y || m[49] !== o || m[50] !== B)
    (vt = (ee) =>
      s || ee.disabled === !0
        ? void 0
        : (ht) => {
            if (B.dropsClick(ht) || Y(ht, () => Oe(ee.value))) {
              return;
            }
            if ((W(!1), ee.type === "input")) o.focusOption(ee.value);
            else {
              if (!E) o.focusOption(ee.value);
              o.toggleValue(ee.value);
            }
          }),
      (m[45] = Oe),
      (m[46] = s),
      (m[47] = E),
      (m[48] = Y),
      (m[49] = o),
      (m[50] = B),
      (m[51] = vt);
  else vt = m[51];
  let we = vt,
    ke,
    Ve,
    Ce,
    Ee,
    pe,
    Pe,
    Re,
    Me,
    ce;
  if (
    m[52] !== A ||
    m[53] !== we ||
    m[54] !== f ||
    m[55] !== S ||
    m[56] !== Z ||
    m[57] !== y ||
    m[58] !== J ||
    m[59] !== s ||
    m[60] !== K ||
    m[61] !== z ||
    m[62] !== U ||
    m[63] !== X ||
    m[64] !== u.length ||
    m[65] !== H ||
    m[66] !== o ||
    m[67] !== B ||
    m[68] !== je
  ) {
    let gt = u.length.toString().length;
    Ve = g;
    Re = "column";
    Me = d;
    if (m[78] !== f || m[79] !== S || m[80] !== Z || m[81] !== y || m[82] !== s)
      (ce = s ? {} : { tabIndex: 0, textEntry: f || S || void 0, onKeyDown: Z, onPaste: y }),
        (m[78] = f),
        (m[79] = S),
        (m[80] = Z),
        (m[81] = y),
        (m[82] = s),
        (m[83] = ce);
    else ce = m[83];
    ke = ejn;
    Ce = o;
    Ee = je;
    if (m[84] !== s || m[85] !== u.length || m[86] !== o || m[87] !== B)
      (pe = s
        ? void 0
        : (ao, lo) => {
            o.scrollViewport(ao * u.length), B.pressed(lo);
          }),
        (m[84] = s),
        (m[85] = u.length),
        (m[86] = o),
        (m[87] = B),
        (m[88] = pe);
    else pe = m[88];
    Pe = o.visibleOptions.map((x, uo) => {
      let Qe = !s && o.focusedValue === x.value && !o.isSubmitFocused;
      let Ke = o.selectedValues.includes(x.value);
      let yt = x.index === o.visibleFromIndex;
      let xt = x.index === o.visibleToIndex - 1;
      let Dt = o.moreRows === "none" && o.visibleToIndex < u.length;
      let Tt = o.moreRows === "none" && o.visibleFromIndex > 0;
      let St = o.visibleFromIndex + uo + 1;
      if (x.type === "input") {
        let po = o.inputValues.get(x.value) || "";
        return e(
          g,
          {
            flexDirection: "column",
            children: e(tpt, {
              option: x,
              onClick: we(x),
              isFocused: Qe,
              isSelected: !1,
              shouldShowDownArrow: Dt && xt,
              shouldShowUpArrow: Tt && yt,
              maxIndexWidth: gt,
              index: St,
              inputValue: po,
              onInputChange: (co) => {
                o.updateInputValue(x.value, co);
              },
              onSubmit: io,
              onExit: () => {
                K();
              },
              layout: "compact",
              onOpenEditor: U,
              canPasteImage: A,
              onImagePaste: z,
              pastedContents: H,
              onRemoveImage: X,
              extraChromeWidth: 4,
              children: e(g, {
                flexShrink: 0,
                children: r(n, {
                  color: Ke ? "success" : void 0,
                  children: ["[", Ke ? Fe.tick : " ", "]", " "],
                }),
              }),
            }),
          },
          String(x.value),
        );
      }
      return e(
        g,
        {
          flexDirection: "column",
          children: r(bBe, {
            isFocused: Qe,
            isSelected: !1,
            shouldShowDownArrow: Dt && xt,
            shouldShowUpArrow: Tt && yt,
            onClick: we(x),
            children: [
              !J &&
                e(g, {
                  flexShrink: 0,
                  children: e(n, { dimColor: !0, children: `${St}.`.padEnd(gt) }),
                }),
              e(g, {
                flexShrink: 0,
                children: r(n, {
                  color: Ke ? "success" : void 0,
                  children: ["[", Ke ? Fe.tick : " ", "]"],
                }),
              }),
              r(g, {
                flexDirection: "column",
                children: [
                  e(n, { color: Qe ? "suggestion" : void 0, children: x.label }),
                  x.description && e(n, { color: "inactive", children: x.description }),
                ],
              }),
            ],
          }),
        },
        String(x.value),
      );
    });
    (m[52] = A),
      (m[53] = we),
      (m[54] = f),
      (m[55] = S),
      (m[56] = Z),
      (m[57] = y),
      (m[58] = J),
      (m[59] = s),
      (m[60] = K),
      (m[61] = z),
      (m[62] = U),
      (m[63] = X),
      (m[64] = u.length),
      (m[65] = H),
      (m[66] = o),
      (m[67] = B),
      (m[68] = je),
      (m[69] = ke),
      (m[70] = Ve),
      (m[71] = Ce),
      (m[72] = Ee),
      (m[73] = pe),
      (m[74] = Pe),
      (m[75] = Re),
      (m[76] = Me),
      (m[77] = ce);
  } else
    (ke = m[69]),
      (Ve = m[70]),
      (Ce = m[71]),
      (Ee = m[72]),
      (pe = m[73]),
      (Pe = m[74]),
      (Re = m[75]),
      (Me = m[76]),
      (ce = m[77]);
  let He;
  if (m[89] !== ke || m[90] !== Ce || m[91] !== Ee || m[92] !== pe || m[93] !== Pe)
    (He = e(ke, { state: Ce, wheel: Ee, onMorePress: pe, children: Pe })),
      (m[89] = ke),
      (m[90] = Ce),
      (m[91] = Ee),
      (m[92] = pe),
      (m[93] = Pe),
      (m[94] = He);
  else He = m[94];
  let We;
  if (
    m[95] !== s ||
    m[96] !== h ||
    m[97] !== Y ||
    m[98] !== o ||
    m[99] !== p ||
    m[100] !== Te ||
    m[101] !== C ||
    m[102] !== Ie
  )
    (We =
      p &&
      h &&
      r(g, {
        marginTop: 0,
        gap: 1,
        onClick: s
          ? void 0
          : (fo) => {
              if (Y(fo, () => W(!0))) {
                return;
              }
              h(o.getSelectedValues());
            },
        backgroundColor: !s && C && Te === "tint" ? Xb : void 0,
        onMouseEnter: () => ct(!0),
        onMouseLeave: () => ct(!1),
        children: [
          !s && o.isSubmitFocused
            ? e(n, { color: "suggestion", inverse: Ie, children: Fe.pointer })
            : e(n, { inverse: Ie, children: " " }),
          e(g, {
            marginLeft: 3,
            children: e(n, {
              color: !s && o.isSubmitFocused ? "suggestion" : void 0,
              bold: !0,
              children: p,
            }),
          }),
        ],
      })),
      (m[95] = s),
      (m[96] = h),
      (m[97] = Y),
      (m[98] = o),
      (m[99] = p),
      (m[100] = Te),
      (m[101] = C),
      (m[102] = Ie),
      (m[103] = We);
  else We = m[103];
  let It;
  if (
    m[104] !== Ve ||
    m[105] !== Re ||
    m[106] !== Me ||
    m[107] !== ce ||
    m[108] !== He ||
    m[109] !== We
  )
    (It = r(Ve, { flexDirection: Re, ref: Me, ...ce, children: [He, We] })),
      (m[104] = Ve),
      (m[105] = Re),
      (m[106] = Me),
      (m[107] = ce),
      (m[108] = He),
      (m[109] = We),
      (m[110] = It);
  else It = m[110];
  return It;
}
export { LX };
