// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function ee(p) {
  let { key: ie, ...ce } = p;
  return e(Fo.Item, { ...ce }, ie);
}
function AU(p) {
  let s = v(22),
    {
      title: l,
      subtitle: f,
      children: y,
      note: u,
      items: t,
      row: x,
      empty: c,
      startOn: A,
      enterAction: S,
      onSelect: I,
      detail: m,
      onClose: T,
      escapeAction: E,
    } = p,
    te = S === void 0 ? "select" : S,
    g = E === void 0 ? "close" : E,
    [a, F] = _(),
    P;
  if (s[0] !== t || s[1] !== A)
    (P = () => t.findIndex((ne) => ne === A)), (s[0] = t), (s[1] = A), (s[2] = P);
  else P = s[2];
  let [N, oe] = _(P);
  if (m && a) {
    let o;
    if (s[3] === R) (o = () => F(void 0)), (s[3] = o);
    else o = s[3];
    let n;
    if (s[4] !== m || s[5] !== a.item) (n = m(a.item, o)), (s[4] = m), (s[5] = a.item), (s[6] = n);
    else n = s[6];
    return n;
  }
  const o = t.length > 0 ? te : void 0;
  let n;
  if (s[7] !== c || s[8] !== N || s[9] !== t || s[10] !== I || s[11] !== x)
    (n =
      t.length === 0 && c
        ? e(wo, { hint: c.detail, children: c.message })
        : e(Fo, {
            defaultFocusIndex: N,
            onSelect: (w) => {
              let L = t[w];
              I?.(L), oe(w), F({ item: L });
            },
            children: t.map(x).map(ee),
          })),
      (s[7] = c),
      (s[8] = N),
      (s[9] = t),
      (s[10] = I),
      (s[11] = x),
      (s[12] = n);
  else n = s[12];
  let D;
  if (
    s[13] !== y ||
    s[14] !== g ||
    s[15] !== u ||
    s[16] !== T ||
    s[17] !== f ||
    s[18] !== o ||
    s[19] !== n ||
    s[20] !== l
  )
    (D = r(Je, {
      title: l,
      subtitle: f,
      onCancel: T,
      enterAction: o,
      escapeAction: g,
      children: [y, n, u],
    })),
      (s[13] = y),
      (s[14] = g),
      (s[15] = u),
      (s[16] = T),
      (s[17] = f),
      (s[18] = o),
      (s[19] = n),
      (s[20] = l),
      (s[21] = D);
  else D = s[21];
  return D;
}
export { AU };
