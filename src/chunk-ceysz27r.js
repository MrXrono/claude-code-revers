// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { et, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki, id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Dk, Lk, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
V();
function bP(n) {
  let a = Ci(),
    t = Dk(),
    { refusedWithin: u, noteRefused: c, epoch: l } = va(),
    { remountKey: o, settled: d } = Lk(l, n),
    f = et(),
    s = O(!1);
  function m() {
    if (id(a, t(), n) || u(n)) return (c(), !0);
    return f && !d;
  }
  function i(y) {
    if (s.current || m()) return;
    if (((s.current = !0), y() === !1)) s.current = !1;
  }
  return { refuseInput: m, give: i, openedAt: t, remountKey: f ? void 0 : o };
}
function Z(d) {
  return d.label;
}
function Q(n, _) {
  let { label: ee } = n;
  return { label: ee, value: _ };
}
function MM(n) {
  let a = v(9),
    t;
  if (a[0] !== n.answers || a[1] !== n.no)
    (t = [n.no, ...n.answers].map(Z)), (a[0] = n.answers), (a[1] = n.no), (a[2] = t);
  else t = a[2];
  let u = t,
    c;
  if (a[3] !== u || a[4] !== n.title)
    (c = [n.title, ...u]), (a[3] = u), (a[4] = n.title), (a[5] = c);
  else c = a[5];
  const l = c.join(`
`);
  let o;
  if (a[6] !== n || a[7] !== l) (o = e(P, { ...n }, l)), (a[6] = n), (a[7] = l), (a[8] = o);
  else o = a[8];
  return o;
}
function P(n) {
  let a = v(36),
    t,
    u,
    c,
    l,
    o,
    d,
    f;
  if (a[0] !== n)
    ({ children: u, no: o, answers: t, noFirst: f, onEscape: d, declineTakesClick: c, ...l } = n),
      (a[0] = n),
      (a[1] = t),
      (a[2] = u),
      (a[3] = c),
      (a[4] = l),
      (a[5] = o),
      (a[6] = d),
      (a[7] = f);
  else (t = a[1]), (u = a[2]), (c = a[3]), (l = a[4]), (o = a[5]), (d = a[6]), (f = a[7]);
  let s = f === void 0 ? !1 : f,
    { refuseInput: m, give: i, openedAt: y, remountKey: C } = bP(Ki),
    D;
  if (a[8] !== c || a[9] !== s || a[10] !== m)
    (D = {
      hideIndexes: !0,
      disablePrintableKeybindings: !0,
      declineTakesClick: c,
      holdsFirstRow: s,
      refuseInput: m,
    }),
      (a[8] = c),
      (a[9] = s),
      (a[10] = m),
      (a[11] = D);
  else D = a[11];
  let R = D,
    T;
  if (a[12] !== i || a[13] !== o || a[14] !== d)
    (T = () => i(d ?? o.run)), (a[12] = i), (a[13] = o), (a[14] = d), (a[15] = T);
  else T = a[15];
  let w = T,
    E;
  if (a[16] !== t || a[17] !== o || a[18] !== s)
    (E = s ? [o, ...t] : [...t, o]), (a[16] = t), (a[17] = o), (a[18] = s), (a[19] = E);
  else E = a[19];
  let b = E,
    I;
  if (
    a[20] !== t[0] ||
    a[21] !== t.length ||
    a[22] !== w ||
    a[23] !== i ||
    a[24] !== R ||
    a[25] !== o ||
    a[26] !== s ||
    a[27] !== y ||
    a[28] !== C ||
    a[29] !== b
  )
    (I =
      t.length === 1
        ? e(
            qr,
            {
              ...R,
              openedAt: y,
              windowMs: Ki,
              focus: "cancel",
              cancelFirst: s,
              confirmLabel: t[0].label,
              cancelLabel: o.label,
              onConfirm: () => i(t[0].run),
              onCancel: () => i(o.run),
            },
            C,
          )
        : e(
            yt,
            {
              ...R,
              options: b.map(Q),
              refuseStrayText: !0,
              selectedValue: Jr,
              defaultFocusValue: b.indexOf(o),
              declineValue: b.indexOf(o),
              onChange: (M) => i(L(b, M).run),
              onCancel: w,
            },
            C,
          )),
      (a[20] = t[0]),
      (a[21] = t.length),
      (a[22] = w),
      (a[23] = i),
      (a[24] = R),
      (a[25] = o),
      (a[26] = s),
      (a[27] = y),
      (a[28] = C),
      (a[29] = b),
      (a[30] = I);
  else I = a[30];
  let W;
  if (a[31] !== u || a[32] !== w || a[33] !== l || a[34] !== I)
    (W = r(Je, { ...l, onCancel: w, enterAction: "confirm", children: [u, I] })),
      (a[31] = u),
      (a[32] = w),
      (a[33] = l),
      (a[34] = I),
      (a[35] = W);
  else W = a[35];
  return W;
}
export { bP, MM };
