// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, wee } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { X2t } from "/$bunfs/root/chunk-qcb4dhb8.js";
import { YSe, nVn, q4e } from "/$bunfs/root/chunk-hykb0071.js";
import { Dr } from "/$bunfs/root/chunk-cfbf51xx.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { Zft } from "/$bunfs/root/chunk-rdazaacp.js";
import { Irr } from "/$bunfs/root/chunk-sq44wxpj.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var Y = [
  { value: "yes-session", label: "Yes, for this session" },
  { value: "yes-remember", label: "Yes, and remember this directory" },
  { value: "no", label: "No" },
];
function k() {
  let K = v(1),
    s;
  if (K[0] === R)
    (s = e(n, {
      dimColor: !0,
      children:
        "Claude Code will be able to read files in this directory and make edits when auto-accept edits is on.",
    })),
      (K[0] = s);
  else s = K[0];
  return s;
}
function L(K) {
  let d = v(5),
    { path: s } = K,
    t;
  if (d[0] !== s) (t = e(n, { color: "permission", children: s })), (d[0] = s), (d[1] = t);
  else t = d[1];
  let p;
  if (d[2] === R) (p = e(k, {})), (d[2] = p);
  else p = d[2];
  let o;
  if (d[3] !== t) (o = r(ee, { children: [t, p] })), (d[3] = t), (d[4] = o);
  else o = d[4];
  return o;
}
function O(K) {
  let l = v(13),
    { value: s, onChange: d, onSubmit: t, error: p, suggestions: o, selectedSuggestion: S } = K,
    T;
  if (l[0] !== o.length)
    (T =
      o.length > 0
        ? [
            { on: ["up", "down"], hint: "navigate" },
            { on: "tab", hint: "complete" },
          ]
        : null),
      (l[0] = o.length),
      (l[1] = T);
  else T = l[1];
  Ql(T);
  let m;
  if (l[2] !== p || l[3] !== d || l[4] !== t || l[5] !== s)
    (m = e(zm, {
      label: "Directory path",
      placeholder: "../other-project",
      value: s,
      onChange: d,
      onSubmit: t,
      error: p,
      disableCursorMovementForUpDownKeys: !0,
    })),
      (l[2] = p),
      (l[3] = d),
      (l[4] = t),
      (l[5] = s),
      (l[6] = m);
  else m = l[6];
  let y;
  if (l[7] !== S || l[8] !== o)
    (y = o.length > 0 && e(Zft, { suggestions: o, selectedSuggestion: S, noPad: !0 })),
      (l[7] = S),
      (l[8] = o),
      (l[9] = y);
  else y = l[9];
  let i;
  if (l[10] !== m || l[11] !== y)
    (i = r(ee, { compact: !0, children: [m, y] })), (l[10] = m), (l[11] = y), (l[12] = i);
  else i = l[12];
  return i;
}
function Sun(K) {
  let i = v(45),
    {
      onAddDirectory: s,
      onAlreadyAccessible: d,
      onCancel: t,
      permissionContext: p,
      directoryPath: o,
    } = K,
    S = Dr(),
    [l, T] = _(""),
    [m, y] = _(null),
    pe;
  if (i[0] === R) (pe = []), (i[0] = pe);
  else pe = i[0];
  let [c, me] = _(pe),
    [w, E] = _(0),
    [h, ye] = _(),
    he;
  if (i[1] !== S)
    (he = async (fe) => {
      if (!fe) {
        me([]), E(0);
        return;
      }
      let Ze = await Irr(S, fe);
      me(Ze), E(0);
    }),
      (i[1] = S),
      (i[2] = he);
  else he = i[2];
  let N = wee(he, 100),
    be,
    Se;
  if (i[3] !== N || i[4] !== l)
    (be = () => {
      N(l);
    }),
      (Se = [l, N]),
      (i[3] = N),
      (i[4] = l),
      (i[5] = be),
      (i[6] = Se);
  else (be = i[5]), (Se = i[6]);
  D(be, Se);
  let ve;
  if (i[7] === R)
    (ve = ($e) => {
      let _e = $e.id + "/";
      T(_e), y(null);
    }),
      (i[7] = ve);
  else ve = i[7];
  let et = ve,
    I,
    U;
  if (i[8] !== s || i[9] !== d || i[10] !== p)
    (U = async (tt) => {
      let Q = await YSe(tt, p, { refuseDroppedNameEnd: !0 });
      let we = nVn(Q);
      if (we === void 0) I(Q);
      else ye({ folder: we, result: Q });
    }),
      (I = (C) => {
        if (C.resultType === "success") {
          s(C.absolutePath, !1);
          return;
        }
        if (C.resultType === "alreadyInWorkingDirectory" && !C.isExactMatch && d?.(C)) {
          return;
        }
        y(q4e(C));
      }),
      (i[8] = s),
      (i[9] = d),
      (i[10] = p),
      (i[11] = I),
      (i[12] = U);
  else (I = i[11]), (U = i[12]);
  let Ce;
  if (i[13] !== w || i[14] !== c)
    (Ce = (a) => {
      if (c.length > 0) {
        if (a.name === "tab") {
          a.preventDefault();
          let De = c[w];
          if (De) et(De);
          return;
        }
        if (a.name === "up" || (a.ctrl && a.name === "p")) {
          a.preventDefault(), E((Ae) => (Ae <= 0 ? c.length - 1 : Ae - 1));
          return;
        }
        if (a.name === "down" || (a.ctrl && a.name === "n")) {
          a.preventDefault(), E((Pe) => (Pe >= c.length - 1 ? 0 : Pe + 1));
          return;
        }
      }
    }),
      (i[13] = w),
      (i[14] = c),
      (i[15] = Ce);
  else Ce = i[15];
  let X = Ce,
    ke;
  if (i[16] !== o || i[17] !== s || i[18] !== t)
    (ke = (ot) => {
      if (!o) {
        return;
      }
      At: switch (ot) {
        case "yes-session": {
          s(o, !1);
          break At;
        }
        case "yes-remember": {
          s(o, !0);
          break At;
        }
        case "no": {
          t();
        }
      }
    }),
      (i[16] = o),
      (i[17] = s),
      (i[18] = t),
      (i[19] = ke);
  else ke = i[19];
  let j = ke;
  if (h !== void 0) {
    let g;
    if (i[20] !== I || i[21] !== t || i[22] !== h.result)
      (g = (nt) => {
        if ((ye(void 0), nt)) I(h.result);
        else t();
      }),
        (i[20] = I),
        (i[21] = t),
        (i[22] = h.result),
        (i[23] = g);
    else g = i[23];
    let A;
    if (i[24] !== g || i[25] !== h.folder)
      (A = e(X2t, { folder: h.folder, onAnswer: g })), (i[24] = g), (i[25] = h.folder), (i[26] = A);
    else A = i[26];
    return A;
  }
  let g;
  if (i[27] !== t) (g = [{ action: "confirm:no", run: t }]), (i[27] = t), (i[28] = g);
  else g = i[28];
  const A = o ? void 0 : "add";
  let W;
  if (
    i[29] !== l ||
    i[30] !== o ||
    i[31] !== m ||
    i[32] !== j ||
    i[33] !== U ||
    i[34] !== w ||
    i[35] !== c
  )
    (W = o
      ? r(ee, {
          children: [
            e(L, { path: o }),
            e(yt, { declineValue: "no", options: Y, onChange: j, onCancel: () => j("no") }),
          ],
        })
      : r(ee, {
          children: [
            e(k, {}),
            e(O, {
              value: l,
              onChange: (rt) => {
                y(null), T(rt);
              },
              onSubmit: U,
              error: m,
              suggestions: c,
              selectedSuggestion: w,
            }),
          ],
        })),
      (i[29] = l),
      (i[30] = o),
      (i[31] = m),
      (i[32] = j),
      (i[33] = U),
      (i[34] = w),
      (i[35] = c),
      (i[36] = W);
  else W = i[36];
  let M;
  if (i[37] !== t || i[38] !== W || i[39] !== g || i[40] !== A)
    (M = e(Je, {
      title: "Add directory to workspace",
      onCancel: t,
      isCancelActive: !1,
      keys: g,
      enterAction: A,
      children: W,
    })),
      (i[37] = t),
      (i[38] = W),
      (i[39] = g),
      (i[40] = A),
      (i[41] = M);
  else M = i[41];
  let Re;
  if (i[42] !== X || i[43] !== M)
    (Re = e(ud, { onKeyDown: X, children: M })), (i[42] = X), (i[43] = M), (i[44] = Re);
  else Re = i[44];
  return Re;
}
export { Sun };
