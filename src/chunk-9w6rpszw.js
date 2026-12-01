// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function EI(x) {
  let t = v(44),
    l,
    s,
    n,
    c,
    i,
    a,
    p,
    u,
    h,
    o,
    A,
    P,
    m;
  if (t[0] !== x)
    ({
      title: m,
      subtitle: u,
      inputGuide: c,
      children: l,
      onCancel: i,
      enterAction: h,
      escapeAction: s,
      keys: o,
      initial: A,
      optional: P,
      onChange: a,
      onSubmit: p,
      ...n
    } = x),
      (t[0] = x),
      (t[1] = l),
      (t[2] = s),
      (t[3] = n),
      (t[4] = c),
      (t[5] = i),
      (t[6] = a),
      (t[7] = p),
      (t[8] = u),
      (t[9] = h),
      (t[10] = o),
      (t[11] = A),
      (t[12] = P),
      (t[13] = m);
  else
    (l = t[1]),
      (s = t[2]),
      (n = t[3]),
      (c = t[4]),
      (i = t[5]),
      (a = t[6]),
      (p = t[7]),
      (u = t[8]),
      (h = t[9]),
      (o = t[10]),
      (A = t[11]),
      (P = t[12]),
      (m = t[13]);
  let k = h === void 0 ? "save" : h,
    z;
  if (t[14] !== o) (z = o === void 0 ? [] : o), (t[14] = o), (t[15] = z);
  else z = t[15];
  let G = z,
    lt = A === void 0 ? "" : A,
    S = P === void 0 ? !1 : P,
    [D, st] = _(lt),
    [E, B] = _(null),
    d;
  if (t[16] !== s || t[17] !== i)
    (d = { action: "confirm:no", hint: s, run: i }), (t[16] = s), (t[17] = i), (t[18] = d);
  else d = t[18];
  let f;
  if (t[19] !== G || t[20] !== d) (f = [d, ...G]), (t[19] = G), (t[20] = d), (t[21] = f);
  else f = t[21];
  let I;
  if (t[22] === R) (I = []), (t[22] = I);
  else I = t[22];
  let g;
  if (t[23] !== a)
    (g = (J) => {
      st(J), B(null), a?.(J);
    }),
      (t[23] = a),
      (t[24] = g);
  else g = t[24];
  let y;
  if (t[25] !== n || t[26] !== p || t[27] !== S)
    (y = (ct) => {
      let L = ct.trim();
      let T = L || S ? p(L) : `${n.label} is required`;
      return (B(typeof T === "string" ? T : null), T);
    }),
      (t[25] = n),
      (t[26] = p),
      (t[27] = S),
      (t[28] = y);
  else y = t[28];
  let C;
  if (t[29] !== E || t[30] !== n || t[31] !== y || t[32] !== g || t[33] !== D)
    (C = e(Ea, {
      scope: "Settings",
      bindings: I,
      flexDirection: "column",
      children: e(zm, { ...n, value: D, onChange: g, onSubmit: y, error: E }),
    })),
      (t[29] = E),
      (t[30] = n),
      (t[31] = y),
      (t[32] = g),
      (t[33] = D),
      (t[34] = C);
  else C = t[34];
  let M;
  if (
    t[35] !== l ||
    t[36] !== k ||
    t[37] !== c ||
    t[38] !== i ||
    t[39] !== u ||
    t[40] !== C ||
    t[41] !== f ||
    t[42] !== m
  )
    (M = r(Je, {
      title: m,
      subtitle: u,
      inputGuide: c,
      onCancel: i,
      isCancelActive: !1,
      keys: f,
      enterAction: k,
      children: [l, C],
    })),
      (t[35] = l),
      (t[36] = k),
      (t[37] = c),
      (t[38] = i),
      (t[39] = u),
      (t[40] = C),
      (t[41] = f),
      (t[42] = m),
      (t[43] = M);
  else M = t[43];
  return M;
}
export { EI };
