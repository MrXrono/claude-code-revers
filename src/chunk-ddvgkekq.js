// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { Nk, bh, Fxt, r5 } from "/$bunfs/root/chunk-e02svrb3.js";
import { rSo } from "/$bunfs/root/chunk-117xjwp9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, Nq, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function nAe(u) {
  let f = v(16),
    { children: m, mouseTracking: p, surface: c } = u,
    i = p === void 0 ? "full" : p,
    w = Se(bh),
    r = Se(r5),
    t = Se(Fxt),
    M,
    F;
  if (f[0] !== t || f[1] !== c || f[2] !== r)
    (M = () => {
      if (!r || !c) {
        return;
      }
      let A = Ja().get(process.stdout);
      let N = t.set("surface", c);
      if (!A?.keepForNextFrame(N)) r(N);
      return () => {
        let P = t.reset("surface");
        if (!A?.keepForNextFrame(P)) r(P);
      };
    }),
      (F = [r, t, c]),
      (f[0] = t),
      (f[1] = c),
      (f[2] = r),
      (f[3] = M),
      (f[4] = F);
  else (M = f[3]), (F = f[4]);
  Nq(M, F);
  let C, L;
  if (f[5] !== t || f[6] !== i || f[7] !== r)
    (C = () => {
      let a = Ja().get(process.stdout);
      if (!r) {
        return;
      }
      let b =
        (a?.claimHeldAltScreen() ? t.reset("mouse") : "") +
        t.set("altScreen") +
        t.set("mouse", i) +
        (a?.nativeCursorSeq ?? "");
      if (!a?.keepForNextFrame(b)) r(b);
      return (
        a?.setAltScreenActive(!0, i),
        () => {
          if (!a?.holdAltScreenLeave(() => d(a, t, r))) d(a, t, r);
        }
      );
    }),
      (L = [r, t, i]),
      (f[5] = t),
      (f[6] = i),
      (f[7] = r),
      (f[8] = C),
      (f[9] = L);
  else (C = f[8]), (L = f[9]);
  Nq(C, L);
  const R = w?.rows ?? 24,
    T = i === "full";
  let k;
  if (f[10] !== m || f[11] !== T)
    (k = e(rSo, { value: T, children: m })), (f[10] = m), (f[11] = T), (f[12] = k);
  else k = f[12];
  let j;
  if (f[13] !== R || f[14] !== k)
    (j = e(Nk, { flexDirection: "column", height: R, width: "100%", flexShrink: 0, children: k })),
      (f[13] = R),
      (f[14] = k),
      (f[15] = j);
  else j = f[15];
  return j;
}
function d(u, m, p) {
  let c = u?.setAltScreenActive(!1) ?? "";
  u?.clearTextSelection();
  let i = m.reset("mouse"),
    w = m.reset("altScreen"),
    r = w !== "" && !u?.hasUnmounted,
    t = r ? m.reassert("extendedKeys") : "",
    f = r ? (u?.nativeCursorSeq ?? "") : "";
  p(c + i + w + t + f);
}
export { nAe };
