// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, St, oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { I9t, qot } from "/$bunfs/root/chunk-axthnxg7.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
function IZa(n) {
  let t = Z[n.name],
    o = {
      upArrow: t === "upArrow",
      downArrow: t === "downArrow",
      leftArrow: t === "leftArrow",
      rightArrow: t === "rightArrow",
      pageDown: t === "pageDown",
      pageUp: t === "pageUp",
      wheelUp: !1,
      wheelDown: !1,
      home: t === "home",
      end: t === "end",
      return: t === "return",
      escape: t === "escape",
      tab: t === "tab",
      backspace: t === "backspace",
      delete: t === "delete",
      ctrl: n.ctrl,
      shift: n.shift,
      super: n.superKey,
      meta: n.meta,
    },
    r = n.shortcutKey;
  return {
    input:
      n.name === "enter"
        ? `
`
        : [...r].length === 1
          ? r
          : "",
    key: o,
  };
}
var Z = {
    up: "upArrow",
    down: "downArrow",
    left: "leftArrow",
    right: "rightArrow",
    pagedown: "pageDown",
    pageup: "pageUp",
    home: "home",
    end: "end",
    return: "return",
    escape: "escape",
    tab: "tab",
    backspace: "backspace",
    delete: "delete",
  },
  ee = [
    ["escape", "escape"],
    ["return", "return"],
    ["tab", "tab"],
    ["backspace", "backspace"],
    ["delete", "delete"],
    ["upArrow", "up"],
    ["downArrow", "down"],
    ["leftArrow", "left"],
    ["rightArrow", "right"],
    ["pageUp", "pageup"],
    ["pageDown", "pagedown"],
    ["wheelUp", "wheelup"],
    ["wheelDown", "wheeldown"],
    ["home", "home"],
    ["end", "end"],
  ];
function S(n, t) {
  return {
    name:
      ee.find(([r]) => t[r])?.[1] ??
      (n ===
      `
`
        ? "enter"
        : ""),
    key: n,
    ctrl: t.ctrl,
    shift: t.shift,
    meta: t.meta,
    superKey: t.super,
  };
}
V();
function ye() {}
function ue(Ce) {
  return Ce.handler() !== !1;
}
function USo() {
  return {
    decls: new WeakMap(),
    scopesChanged: ze(),
    handlersChanged: ze(),
    preemptiveScopes: new Map(),
    swallowAll: new Map(),
    keyDispatchTrace: ze(),
  };
}
var C = fn(null);
function _jn(n) {
  let a = v(32),
    {
      bindings: t,
      pendingChordRef: o,
      pendingChord: r,
      activeContexts: u,
      registerActiveContext: h,
      unregisterActiveContext: f,
      handlerRegistryRef: g,
      preDispatchRef: w,
      singleKeyEventRef: L,
      keyHandlerRegistry: d,
      children: U,
    } = n,
    A;
  if (a[0] !== t || a[1] !== o)
    (A = (he, fe, xe) => qot(S(he, fe), xe, t, o.current)), (a[0] = t), (a[1] = o), (a[2] = A);
  else A = a[2];
  let k;
  if (a[3] !== t) (k = (me, be) => I9t(me, be, t)), (a[3] = t), (a[4] = k);
  else k = a[4];
  let D;
  if (a[5] !== g || a[6] !== d)
    (D = (c) => {
      let p = g.current;
      if (!p) {
        return ye;
      }
      if (!p.has(c.action)) p.set(c.action, new Set());
      return (
        na(p, c.action).add(c),
        d.handlersChanged.emit(),
        () => {
          let O = p.get(c.action);
          if (O) {
            if ((O.delete(c), O.size === 0)) p.delete(c.action);
            d.handlersChanged.emit();
          }
        }
      );
    }),
      (a[5] = g),
      (a[6] = d),
      (a[7] = D);
  else D = a[7];
  let P, E;
  if (a[8] !== g)
    (P = (Ke) => K(g.current, Ke).length > 0),
      (E = (Re) => {
        try {
          return K(g.current, Re).some(ue);
        } catch (y) {
          let ve = y;
          return (i(Ze(H(ve), "Key action handler threw")), !1);
        }
      }),
      (a[8] = g),
      (a[9] = P),
      (a[10] = E);
  else (P = a[9]), (E = a[10]);
  let y;
  if (a[11] !== w)
    (y = (J) => (w.current.add(J), () => w.current.delete(J))), (a[11] = w), (a[12] = y);
  else y = a[12];
  let N;
  if (a[13] !== L) (N = () => L.current), (a[13] = L), (a[14] = N);
  else N = a[14];
  let Q;
  if (
    a[15] !== u ||
    a[16] !== t ||
    a[17] !== d ||
    a[18] !== r ||
    a[19] !== h ||
    a[20] !== A ||
    a[21] !== k ||
    a[22] !== D ||
    a[23] !== P ||
    a[24] !== E ||
    a[25] !== y ||
    a[26] !== N ||
    a[27] !== f
  )
    (Q = {
      resolve: A,
      getDisplayText: k,
      bindings: t,
      pendingChord: r,
      activeContexts: u,
      registerActiveContext: h,
      unregisterActiveContext: f,
      registerHandler: D,
      hasHandler: P,
      runAction: E,
      registerPreDispatch: y,
      singleKeyEvent: N,
      keyHandlerRegistry: d,
    }),
      (a[15] = u),
      (a[16] = t),
      (a[17] = d),
      (a[18] = r),
      (a[19] = h),
      (a[20] = A),
      (a[21] = k),
      (a[22] = D),
      (a[23] = P),
      (a[24] = E),
      (a[25] = y),
      (a[26] = N),
      (a[27] = f),
      (a[28] = Q);
  else Q = a[28];
  let F = Q,
    X;
  if (a[29] !== U || a[30] !== F)
    (X = e(C.Provider, { value: F, children: U })), (a[29] = U), (a[30] = F), (a[31] = X);
  else X = a[31];
  return X;
}
function K(n, t) {
  return [...(n.get(t) ?? [])].filter((o) => !o.fallback);
}
function oc() {
  return Se(C);
}
function p8(n, t) {
  let u = v(5),
    o = t === void 0 ? !0 : t,
    r = oc(),
    h,
    f;
  if (u[0] !== n || u[1] !== o || u[2] !== r)
    (h = () => {
      if (!r || !o) {
        return;
      }
      return (
        r.registerActiveContext(n),
        () => {
          r.unregisterActiveContext(n);
        }
      );
    }),
      (f = [n, r, o]),
      (u[0] = n),
      (u[1] = o),
      (u[2] = r),
      (u[3] = h),
      (u[4] = f);
  else (h = u[3]), (f = u[4]);
  St(h, f);
}
export { IZa, USo, _jn, oc, p8 };
