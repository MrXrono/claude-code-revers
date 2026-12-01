// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bfi } from "/$bunfs/root/chunk-j1694q4f.js";
import { ZH, RBe, Dki, GQe } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Nk } from "/$bunfs/root/chunk-e02svrb3.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { u0e, St, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function we(Ce) {
  return Ce + 1;
}
function K(A) {
  let o = v(31),
    k,
    x,
    U,
    c,
    f;
  if (o[0] !== A)
    ({ children: k, ref: U, stickyScroll: c, followGrowth: x, ...f } = A),
      (o[0] = A),
      (o[1] = k),
      (o[2] = x),
      (o[3] = U),
      (o[4] = c),
      (o[5] = f);
  else (k = o[1]), (x = o[2]), (U = o[3]), (c = o[4]), (f = o[5]);
  let r = O(null),
    [H, ke] = _(0),
    Z;
  if (o[6] === R) (Z = new Set()), (o[6] = Z);
  else Z = o[6];
  let P = O(Z),
    Q = O(!1),
    ee;
  if (o[7] === R)
    (ee = () => {
      for (const He of P.current) He();
    }),
      (o[7] = ee);
  else ee = o[7];
  let le = ee,
    re;
  if (o[8] === R)
    (re = function b(W) {
      if ((Bfi(), ZH(W), Dki(W), le(), Q.current)) {
        return;
      }
      (Q.current = !0),
        queueMicrotask(() => {
          (Q.current = !1), RBe(W);
        });
    }),
      (o[8] = re);
  else re = o[8];
  let b = re,
    oe,
    te;
  if (o[9] !== H)
    (oe = () => {
      if (H > 0 && r.current) RBe(r.current);
    }),
      (te = [H]),
      (o[9] = H),
      (o[10] = oe),
      (o[11] = te);
  else (oe = o[10]), (te = o[11]);
  St(oe, te);
  let ne, ce;
  if (o[12] !== c)
    (ne = () => ({
      scrollTo(ve, Me) {
        let u = r.current;
        if (!u) {
          return;
        }
        if (((u.stickyScroll = !1), !Me?.preserveHwm)) u.scrollHeightHwm = void 0;
        (u.pendingScrollDelta = void 0),
          (u.scrollAnchor = void 0),
          (u.scrollTop = Math.max(0, Math.floor(ve))),
          b(u);
      },
      scrollToElement(Te, p, De) {
        let Be = p === void 0 ? 0 : p;
        let h = r.current;
        if (!h) {
          return;
        }
        (h.stickyScroll = !1),
          (h.scrollHeightHwm = void 0),
          (h.pendingScrollDelta = void 0),
          (h.scrollAnchor = { el: Te, offset: Be, block: De?.block ?? "start" }),
          b(h);
      },
      scrollBy(Ee) {
        let s = r.current;
        if (!s) {
          return;
        }
        (s.stickyScroll = !1),
          (s.scrollHeightHwm = void 0),
          (s.scrollTop = GQe(s)),
          (s.scrollAnchor = void 0),
          (s.pendingScrollDelta = (s.pendingScrollDelta ?? 0) + Math.floor(Ee)),
          b(s);
      },
      scrollToBottom() {
        let i = r.current;
        if (!i) {
          return;
        }
        if (((i.pendingScrollDelta = void 0), c === !1)) {
          (i.scrollAnchor = void 0),
            (i.scrollTop = Math.max(0, (i.scrollHeight ?? 0) - (i.scrollViewportHeight ?? 0))),
            b(i);
          return;
        }
        (i.stickyScroll = !0), ZH(i), le(), ke(we);
      },
      getScrollTop() {
        return r.current?.scrollTop ?? 0;
      },
      getPendingDelta() {
        return r.current?.pendingScrollDelta ?? 0;
      },
      getScrollHeight() {
        return r.current?.scrollHeight ?? 0;
      },
      getFreshScrollHeight() {
        return (
          r.current?.childNodes[0]?.yogaNode?.getComputedHeight() ?? r.current?.scrollHeight ?? 0
        );
      },
      getViewportHeight() {
        return r.current?.scrollViewportHeight ?? 0;
      },
      getViewportTop() {
        return r.current?.scrollViewportTop ?? 0;
      },
      isSticky() {
        let N = r.current;
        if (!N) {
          return !1;
        }
        return N.stickyScroll ?? Boolean(N.attributes.stickyScroll);
      },
      subscribe(se) {
        return (P.current.add(se), () => P.current.delete(se));
      },
      setClampBounds(ie, de) {
        let y = r.current;
        if (!y) {
          return;
        }
        if (y.scrollClampMin === ie && y.scrollClampMax === de) {
          return;
        }
        (y.scrollClampMin = ie), (y.scrollClampMax = de), ZH(y);
      },
      getDomElement() {
        return r.current;
      },
    })),
      (ce = [c]),
      (o[12] = c),
      (o[13] = ne),
      (o[14] = ce);
  else (ne = o[13]), (ce = o[14]);
  u0e(U, ne, ce);
  const p = f.flexDirection ?? "row",
    F = f.flexGrow ?? 0,
    X = f.flexShrink ?? 1;
  let M;
  if (o[15] !== f || o[16] !== X || o[17] !== p || o[18] !== F)
    (M = {
      flexWrap: "nowrap",
      flexDirection: p,
      flexGrow: F,
      flexShrink: X,
      selectionScope: !0,
      ...f,
      overflowX: "scroll",
      overflowY: "scroll",
    }),
      (o[15] = f),
      (o[16] = X),
      (o[17] = p),
      (o[18] = F),
      (o[19] = M);
  else M = o[19];
  let T;
  if (o[20] !== c) (T = c !== void 0 && { stickyScroll: c }), (o[20] = c), (o[21] = T);
  else T = o[21];
  let D;
  if (o[22] !== x) (D = x !== void 0 && { followGrowth: x }), (o[22] = x), (o[23] = D);
  else D = o[23];
  let B;
  if (o[24] !== k)
    (B = e(Nk, {
      flexDirection: "column",
      flexGrow: 1,
      flexShrink: 0,
      width: "100%",
      children: k,
    })),
      (o[24] = k),
      (o[25] = B);
  else B = o[25];
  let fe;
  if (o[26] !== M || o[27] !== T || o[28] !== D || o[29] !== B)
    (fe = e("ink-box", { ref: r, style: M, ...T, ...D, children: B })),
      (o[26] = M),
      (o[27] = T),
      (o[28] = D),
      (o[29] = B),
      (o[30] = fe);
  else fe = o[30];
  return fe;
}
var XH = K;
export { XH };
