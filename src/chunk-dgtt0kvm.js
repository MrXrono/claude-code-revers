// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function K(q) {
  return q !== !1;
}
function S(f, z) {
  let { label: B } = f;
  return { label: B, value: z };
}
function QD(f) {
  let l = v(20),
    { title: u, subtitle: b, children: p, actions: i, note: R, onClose: t } = f,
    h;
  if (l[0] !== i) (h = i === void 0 ? [] : i), (l[0] = i), (l[1] = h);
  else h = l[1];
  let C = h,
    o,
    m;
  if (l[2] !== C || l[3] !== t) {
    o = C.filter(K);
    let n;
    if (l[6] !== t) (n = { label: "Cancel", run: t }), (l[6] = t), (l[7] = n);
    else n = l[7];
    m = [...o, n];
    (l[2] = C), (l[3] = t), (l[4] = o), (l[5] = m);
  } else (o = l[4]), (m = l[5]);
  let c = m;
  const n = o.length > 0 ? "select" : void 0;
  let s;
  if (l[8] !== o.length || l[9] !== t || l[10] !== c)
    (s =
      o.length > 0 &&
      e(yt, {
        hideIndexes: !0,
        disablePrintableKeybindings: !0,
        refuseStrayText: !0,
        selectedValue: Jr,
        options: c.map(S),
        declineValue: o.length,
        onChange: (T) => L(c, T).run(),
        onCancel: t,
      })),
      (l[8] = o.length),
      (l[9] = t),
      (l[10] = c),
      (l[11] = s);
  else s = l[11];
  let y;
  if (
    l[12] !== p ||
    l[13] !== R ||
    l[14] !== t ||
    l[15] !== b ||
    l[16] !== n ||
    l[17] !== s ||
    l[18] !== u
  )
    (y = r(Je, {
      title: u,
      subtitle: b,
      onCancel: t,
      enterAction: n,
      escapeAction: "go back",
      children: [p, s, R],
    })),
      (l[12] = p),
      (l[13] = R),
      (l[14] = t),
      (l[15] = b),
      (l[16] = n),
      (l[17] = s),
      (l[18] = u),
      (l[19] = y);
  else y = l[19];
  return y;
}
export { QD };
