// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import { Ac } from "/$bunfs/root/chunk-09sg9z2y.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { to } from "/$bunfs/root/chunk-wk2fs3n6.js";
var c = [" ", "\u258F", "\u258E", "\u258D", "\u258C", "\u258B", "\u258A", "\u2589", "\u2588"],
  R = { fill: "\u25B0", empty: "\u25B1" },
  Y = { fill: "\u2588", empty: "\u2591" },
  k = { fill: "\u2593", empty: "\u2591" },
  _ = () => (_x.hasGeometricShapesInkBleedBug() ? Y : R),
  g = (m) => Math.min(1, Math.max(0, m)),
  S = (m, a) => {
    let o = Math.floor(m * a),
      i = [Ac(sl(c), o)];
    if (o < a) {
      let l = m * a - o,
        h = Math.floor(l * (c.length - 1));
      i.push(c[h]);
      let t = a - o - 1;
      if (t > 0) i.push(c[0].repeat(t));
    }
    return i.join("");
  };
function T0(m) {
  let G = v(17),
    { ratio: a, width: o, fillColor: i, emptyColor: l, variant: h } = m,
    t = h === void 0 ? "block" : h,
    u,
    y,
    L,
    C,
    P,
    M;
  if (G[0] !== l || G[1] !== i || G[2] !== a || G[3] !== t || G[4] !== o) {
    M = to;
    Q: {
      let p = g(a);
      if (t !== "block") {
        let { fill: V, empty: X } = t === "shade" ? k : _();
        let I = Math.round(p * o);
        let E = t === "shade" && p > 0 && p < 1 ? Math.min(Math.max(o - 1, 0), Math.max(1, I)) : I;
        M = r(n, {
          "aria-label": t === "shade" ? `${Math.round(p * 100)}%` : void 0,
          children: [
            e(n, { color: i, children: Ac(V, E) }),
            e(n, { color: l, dimColor: l === void 0, children: Ac(X, o - E) }),
          ],
        });
        break Q;
      }
      u = n;
      y = i;
      L = l;
      C = `${Math.round(p * 100)}%`;
      P = S(p, o);
    }
    (G[0] = l),
      (G[1] = i),
      (G[2] = a),
      (G[3] = t),
      (G[4] = o),
      (G[5] = u),
      (G[6] = y),
      (G[7] = L),
      (G[8] = C),
      (G[9] = P),
      (G[10] = M);
  } else (u = G[5]), (y = G[6]), (L = G[7]), (C = G[8]), (P = G[9]), (M = G[10]);
  if (M !== to) return M;
  let H;
  if (G[11] !== u || G[12] !== y || G[13] !== L || G[14] !== C || G[15] !== P)
    (H = e(u, { color: y, backgroundColor: L, "aria-label": C, children: P })),
      (G[11] = u),
      (G[12] = y),
      (G[13] = L),
      (G[14] = C),
      (G[15] = P),
      (G[16] = H);
  else H = G[16];
  return H;
}
export { T0 };
