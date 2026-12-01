// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _C } from "/$bunfs/root/chunk-hvd81yys.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { OOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { BSo, bu } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { s4e } from "/$bunfs/root/chunk-reqqz82z.js";
import { Il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { upe } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { SQa } from "/$bunfs/root/chunk-r5t5568g.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Li, bs, be, Se, D, oe, O, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var z = new WeakMap();
function re(i) {
  let t = z.get(i);
  if (!t)
    (t = { root: i, screen: null, rendered: !1, run: 0, keys: 0, jobWrites: Promise.resolve() }),
      z.set(i, t);
  return t;
}
function eun(i, t, a = {}) {
  let n = re(i),
    c = ++n.run,
    f = a.marksJobBlocked === !0 && !!s.CLAUDE_JOB_DIR;
  return new Promise((d, m) => {
    let u = !1;
    function S(o) {
      if (u || n.run !== c) return;
      (u = !0), m(o);
    }
    function x(o) {
      if (SQa()) {
        n.run++, o();
        return;
      }
      if (OOe()) {
        Promise.all([
          import("/$bunfs/root/chunk-5396qebq.js"),
          import("/$bunfs/root/chunk-0snwvqxm.js"),
        ]).then(([{ detachFromBackgroundHost: p }, { tabsHostDetachMessage: k }]) =>
          p({ message: k({ kind: "quit" }) }),
        );
        return;
      }
      n.run++, b(n, null), o(), Il(1);
    }
    function y(o) {
      let p = n.jobWrites.then(o).catch(() => {
        return;
      });
      return ((n.jobWrites = p), p);
    }
    function h(o) {
      for (let p = o; p < t.length; p++) {
        let k = !1,
          N = !0,
          A = !1,
          j,
          U = !1,
          E = () => {
            if (f && !j && !k && !U)
              j = y(() =>
                import("/$bunfs/root/chunk-hra1pxth.js").then((l) => l.markStartupDialogBlocked()),
              );
          },
          W = () => {
            let l = j;
            if (((j = void 0), (U = !0), l))
              y(async () => {
                let Q = await l;
                if (Q) {
                  let Y = await import("/$bunfs/root/chunk-hra1pxth.js");
                  await Y.clearStartupDialogBlocked(Q);
                }
              });
          },
          H = (l) => {
            if (k || u || n.run !== c) return;
            if (((k = !0), (A = l === "stop"), W(), !N)) g(A ? "done" : h(p + 1));
          },
          w;
        try {
          w = t[p](H);
        } catch (l) {
          return (S(l), "failed");
        } finally {
          N = !1;
        }
        if (k) {
          if (A) return "done";
          continue;
        }
        if (w instanceof Promise)
          (w = w.catch((l) => (S(l), new Promise(() => {})))),
            w.then((l) => {
              if (l !== null && l !== void 0) E();
            });
        else if (w === null || w === void 0) {
          k = !0;
          continue;
        } else E();
        return {
          key: ++n.keys,
          dialog: w,
          pass: () => H(),
          tornDown: W,
          replaced: W,
          exit: x,
          options: a,
        };
      }
      return "done";
    }
    function g(o) {
      if (o === "failed" || n.run !== c) return;
      if (o === "done") {
        b(n, null), d();
        return;
      }
      if (!n.rendered && o.dialog instanceof Promise) {
        (n.screen = o),
          o.dialog.then((p) => {
            if (n.screen !== o || n.run !== c) return;
            if (p === null || p === void 0) o.pass();
            else g({ ...o, dialog: p });
          });
        return;
      }
      if (jt()) return;
      b(n, o);
    }
    g(h(0));
  });
}
function xU(i, t, a = {}, n) {
  let c = re(i);
  c.run++;
  let f = () => {},
    d = new Promise((u) => {
      f = u;
    }),
    m = {
      key: ++c.keys,
      dialog: t,
      pass: () => {},
      tornDown: () => {},
      replaced: () => {
        n?.(), f();
      },
      options: a,
    };
  return (
    b(c, m),
    {
      update: (u) => {
        if (c.screen?.key === m.key) b(c, { ...m, dialog: u });
      },
      replaced: d,
    }
  );
}
function nbi(i) {
  let t = z.get(i);
  if (!t?.screen) return !1;
  return (b(t, t.screen), !0);
}
function b(i, t) {
  if (i.screen && i.screen.key !== t?.key) i.screen.replaced();
  if (((i.screen = t), !i.rendered && t === null)) return;
  (i.rendered = !0), i.root.render(e(ie, { tree: i, screen: t }));
}
function ie(i) {
  let n = v(8),
    { tree: t, screen: a } = i,
    c,
    f;
  if (n[0] !== t)
    (c = () => () => {
      (t.rendered = !1), t.screen?.tornDown();
    }),
      (f = [t]),
      (n[0] = t),
      (n[1] = c),
      (n[2] = f);
  else (c = n[1]), (f = n[2]);
  if ((D(c, f), a === null)) {
    return null;
  }
  let d;
  if (n[3] !== a) (d = e(G, { screen: a })), (n[3] = a), (n[4] = d);
  else d = n[4];
  let m;
  if (n[5] !== a.key || n[6] !== d)
    (m = e(Li, { fallback: null, children: d }, a.key)), (n[5] = a.key), (n[6] = d), (n[7] = m);
  else m = n[7];
  return m;
}
function G(i) {
  let c = v(19),
    { screen: t } = i,
    a = t.dialog instanceof Promise ? bs(t.dialog) : t.dialog,
    n = a !== null && a !== void 0,
    f,
    d;
  if (c[0] !== t || c[1] !== n)
    (f = () => {
      if (!n) t.pass();
    }),
      (d = [t, n]),
      (c[0] = t),
      (c[1] = n),
      (c[2] = f),
      (c[3] = d);
  else (f = c[2]), (d = c[3]);
  if ((D(f, d), !n)) {
    return null;
  }
  let m;
  if (c[4] !== a || c[5] !== t.exit)
    (m = t.exit ? e(L, { exit: t.exit, children: a }) : a), (c[4] = a), (c[5] = t.exit), (c[6] = m);
  else m = c[6];
  let u = m,
    { session: S, initialState: x, onChangeAppState: y, storageV5: h, presentation: g } = t.options;
  if (!S) {
    return u;
  }
  let o;
  if (c[7] !== y || c[8] !== S) (o = y && ((p) => y(p, S))), (c[7] = y), (c[8] = S), (c[9] = o);
  else o = c[9];
  let k;
  if (c[10] !== u || c[11] !== x || c[12] !== S || c[13] !== h || c[14] !== o)
    (k = e(_C, { session: S, storageV5: h, initialState: x, onChangeAppState: o, children: u })),
      (c[10] = u),
      (c[11] = x),
      (c[12] = S),
      (c[13] = h),
      (c[14] = o),
      (c[15] = k);
  else k = c[15];
  let N = k,
    A;
  if (c[16] !== N || c[17] !== g)
    (A = g ? e(BSo, { value: g, children: N }) : N), (c[16] = N), (c[17] = g), (c[18] = A);
  else A = c[18];
  return A;
}
var T = 1000;
function L(i) {
  let d = v(11),
    { exit: t, children: a } = i,
    n = Se(bu),
    c = n.exit,
    f = O(Number.NEGATIVE_INFINITY),
    m;
  if (d[0] === R)
    (m = () =>
      Number.isFinite(f.current) && (performance.now() - f.current < T || Date.now() - s4e() < T)),
      (d[0] = m);
  else m = d[0];
  Za(m);
  let u;
  if (d[1] !== t || d[2] !== c)
    (u = (S) => {
      (f.current = performance.now()), t(() => c(S));
    }),
      (d[1] = t),
      (d[2] = c),
      (d[3] = u);
  else u = d[3];
  let x = u,
    y;
  if (d[4] !== n || d[5] !== x) (y = { ...n, exit: x }), (d[4] = n), (d[5] = x), (d[6] = y);
  else y = d[6];
  let h = y,
    g;
  if (d[7] === R) (g = e(upe, { isMenu: !0 })), (d[7] = g);
  else g = d[7];
  let o;
  if (d[8] !== a || d[9] !== h)
    (o = r(bu.Provider, { value: h, children: [a, g] })), (d[8] = a), (d[9] = h), (d[10] = o);
  else o = d[10];
  return o;
}
export { eun, xU, nbi };
