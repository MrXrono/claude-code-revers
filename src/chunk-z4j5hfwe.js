// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, oe, O, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var o = fn(null),
  p = 20;
function sps(n) {
  let i = v(8),
    { children: t } = n,
    s;
  if (i[0] === R) (s = []), (i[0] = s);
  else s = i[0];
  let a = O(s),
    d;
  if (i[1] === R) (d = ze()), (i[1] = d);
  else d = i[1];
  let c = d,
    g,
    M,
    A;
  if (i[2] === R)
    (g = () => a.current),
      (M = (L) => {
        (a.current = [L, ...a.current.slice(0, p - 1)]), c.emit();
      }),
      (A = (w) => {
        (a.current = a.current.filter(
          (T) => T.toolName !== w.toolName || T.inputKey !== w.inputKey,
        )),
          c.emit();
      }),
      (i[2] = g),
      (i[3] = M),
      (i[4] = A);
  else (g = i[2]), (M = i[3]), (A = i[4]);
  let h;
  if (i[5] === R)
    (h = {
      getDenials: g,
      recordDenial: M,
      removeDenial: A,
      subscribe: c.subscribe,
      rowTexts: new WeakMap(),
    }),
      (i[5] = h);
  else h = i[5];
  let k = h,
    I;
  if (i[6] !== t) (I = e(o.Provider, { value: k, children: t })), (i[6] = t), (i[7] = I);
  else I = i[7];
  return I;
}
function m() {
  return () => {};
}
function W1n(n) {
  let i = v(3),
    t = Se(o),
    s;
  if (i[0] !== n || i[1] !== t)
    (s = () => t?.getDenials().some((a) => n.includes(a.toolUseId)) ?? !1),
      (i[0] = n),
      (i[1] = t),
      (i[2] = s);
  else s = i[2];
  let d = s;
  return Pt(t?.subscribe ?? m, d, d);
}
function l() {
  let n = Se(o);
  if (!n) {
    throw ReferenceError(
      "useAutoModeDenials and useDenialRowTexts cannot be called outside of an <AutoModeDenialsProvider /> (mounted by <AppStateProvider />)",
    );
  }
  return n;
}
function wxt() {
  return l();
}
function cSo() {
  return l().rowTexts;
}
export { sps, W1n, wxt, cSo };
