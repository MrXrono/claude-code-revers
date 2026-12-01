// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Nk } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, MZa, hpe, R0, bu, co, g, n, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { Mun, Dun } from "/$bunfs/root/chunk-0afnj1ja.js";
import { CY } from "/$bunfs/root/chunk-thm4dr08.js";
import { rh } from "/$bunfs/root/chunk-66b6a81r.js";
import { _le } from "/$bunfs/root/chunk-n6tm4rf4.js";
import { bA } from "/$bunfs/root/chunk-jt3m1t4f.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, be, Se, D, XLt, St, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { iB, dbe, z$r } from "/$bunfs/root/chunk-axthnxg7.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
V();
function Ea({
  scope: s,
  bindings: m,
  active: u = !0,
  preemptive: b = !1,
  swallowAll: S = !1,
  claimFocus: h = !1,
  ref: C,
  flexGrow: P = 0,
  flexDirection: F,
  flexShrink: I,
  children: W,
}) {
  "use no memo";
  let x = O(null),
    K = oc(),
    E = O([]);
  E.current = u ? m : [];
  let N = be((d) => Ee(d, E.current), []),
    j = be((d) => {
      if (
        d.defaultPrevented ||
        d.ctrl ||
        d.meta ||
        x.current === null ||
        R0(x.current).activeElement?.attributes.textEntry === !0
      )
        return;
      for (let w of E.current)
        if ([w.on].flat().includes(d.key) && w.run() !== !1) {
          d.preventDefault();
          return;
        }
    }, []),
    T = we(s, u, b, S, E.current),
    R = u && b && Boolean(s),
    k = R && S;
  St(() => {
    if (!K) return;
    let d = x.current;
    if (!d) return;
    let { decls: w, scopesChanged: o, preemptiveScopes: l, swallowAll: p } = K.keyHandlerRegistry,
      A = { scope: s, active: u, preemptive: b, swallowAll: S, entriesRef: E };
    if ((w.set(d, A), R && s)) {
      if ((ae(l, s), k)) ae(p, s);
    }
    return (
      o.emit(),
      () => {
        if ((w.delete(d), R && s)) {
          if ((de(l, s), k)) de(p, s);
        }
        o.emit();
      }
    );
  }, [K, s, R, k, T]);
  let M = Se(Mun),
    X = [...Se(Dun), {}],
    Y = XLt(),
    [q] = _(() => new Map()),
    [G] = _(() => ({ byId: new Map(), changed: ze() })),
    z = oe(
      () => ({
        chain: [...(M?.chain ?? []), { scope: s, entriesRef: E, node: x }],
        below: [...(M?.below ?? []), q],
        declared: M?.declared ?? G,
      }),
      [M, s, q, G],
    );
  for (let d of M?.below ?? []) d.set(Y, { chain: z.chain, claimFocus: h });
  D(() => {
    let d = M?.below ?? [];
    for (let w of d) w.set(Y, { chain: z.chain, claimFocus: h });
    return () => {
      for (let w of d) w.delete(Y);
    };
  }, [M, Y, z, h]),
    St(() => {
      if (!h) return;
      let d = x.current;
      if (!d) return;
      let w = R0(d),
        o = !1,
        l = () => {
          if (o) return;
          let p = x.current;
          if (!p) return;
          let A = w.activeElement;
          if (A && hpe(A, p)) return;
          o = !0;
          try {
            w.focus(p);
          } finally {
            o = !1;
          }
        };
      return (w.pushAutoFocusFallback(d), l(), w.subscribe(l));
    }, [h]);
  let J = O(!1);
  St(() => {
    return;
  }, [s, h, K]);
  let Z = be(
    (d) => {
      if (((x.current = d), typeof C === "function")) C(d);
      else if (C) C.current = d;
    },
    [C],
  );
  return e(Nk, {
    ref: Z,
    keybindingScope: s,
    onAction: N,
    onKeyDown: j,
    tabIndex: h ? -1 : void 0,
    flexGrow: P,
    flexDirection: F,
    flexShrink: I,
    children: e(Mun, { value: z, children: e(Dun, { value: X, children: W }) }),
  });
}
function Ee(s, m) {
  for (let u of m) {
    if (u.action !== s.action) continue;
    if (u.chordOnly && !s.isChordCompletion) continue;
    if (u.run() === !1) continue;
    s.consume();
    return;
  }
}
function ae(s, m) {
  s.set(m, (s.get(m) ?? 0) + 1);
}
function de(s, m) {
  let u = (s.get(m) ?? 0) - 1;
  if (u <= 0) s.delete(m);
  else s.set(m, u);
}
function we(s, m, u, b, S) {
  return y([s ?? "", m, u, b, S.map((h) => [h.action, h.on, h.hint, Boolean(h.chordOnly)])]);
}
V();
V();
var Ke = {
  "confirm:yes": { description: "confirm" },
  "confirm:no": { description: "cancel" },
  "confirm:previous": { description: "navigate" },
  "confirm:next": { description: "navigate" },
  "confirm:nextField": { description: "next field" },
  "confirm:previousField": { description: "previous field" },
  "confirm:toggle": { description: "toggle" },
  "confirm:cycleMode": { description: "cycle mode" },
  ...{},
  "select:next": { description: "navigate" },
  "select:previous": { description: "navigate" },
  "select:pageUp": { description: "page up" },
  "select:pageDown": { description: "page down" },
  "select:first": { description: "first" },
  "select:last": { description: "last" },
  "select:accept": { description: "select" },
  "select:cancel": { description: "cancel" },
  "abovePrompt:toggle": { description: "hide/show plugin panel" },
  "abovePrompt:focus": { description: "focus plugin buttons, inputs and selects" },
  "abovePrompt:next": { description: "navigate" },
  "abovePrompt:previous": { description: "navigate" },
  "abovePrompt:press": { description: "press / submit / pick" },
  "abovePrompt:leave": { description: "back to prompt" },
  "abovePrompt:highlightNext": { description: "next option" },
  "abovePrompt:highlightPrevious": { description: "previous option" },
  "pane:scrollUp": { description: "scroll" },
  "pane:scrollDown": { description: "scroll" },
  "pane:pageUp": { description: "page up" },
  "pane:pageDown": { description: "page down" },
  "pane:top": { description: "top" },
  "pane:bottom": { description: "bottom" },
  "pane:grow": { description: "widen / heighten plugin panel" },
  "pane:shrink": { description: "narrow / shorten plugin panel" },
  "pane:close": { description: "close plugin panel" },
  "pane:next": { description: "show next plugin panel" },
  "pane:previous": { description: "show previous plugin panel" },
  "tabs:next": { description: "switch" },
  "tabs:previous": { description: "switch" },
  "app:toggleReplTab": { description: "switch tab" },
  "app:toggleDiffNoiseFilter": { description: "show/hide tests in diff panel" },
  "app:diffFileListUp": { description: "scroll diff panel file list" },
  "app:diffFileListDown": { description: "scroll diff panel file list" },
  "app:toggleDiffPreSession": { description: "show/hide pre-session changes in diff panel" },
  "app:cycleDiffBase": { description: "switch diff panel base" },
  ...{},
  ...{},
};
function pe(s) {
  if (s.startsWith("command:")) return { description: s.slice(8) };
  return Ke[s];
}
var ue = ["move", "switch", "toggle", "letter", "enter", "other", "escape"],
  Ce = [
    ["move", "navigate"],
    ["switch", "switch"],
    ["enter", "select"],
  ],
  fe = {
    up: "move",
    down: "move",
    "select:previous": "move",
    "select:next": "move",
    "select:pageUp": "move",
    "select:pageDown": "move",
    "select:first": "move",
    "select:last": "move",
    "confirm:previous": "move",
    "confirm:next": "move",
    left: "switch",
    right: "switch",
    tab: "switch",
    "tabs:previous": "switch",
    "tabs:next": "switch",
    space: "toggle",
    "confirm:toggle": "toggle",
    enter: "enter",
    "select:accept": "enter",
    "confirm:yes": "enter",
    escape: "escape",
    "select:cancel": "escape",
    "confirm:no": "escape",
    "help:dismiss": "escape",
  },
  De = [
    ["select:previous", "select:next"],
    ["confirm:previous", "confirm:next"],
    ["tabs:previous", "tabs:next"],
  ];
function te({
  enterAction: s,
  undeclaredEnterAction: m,
  escapeAction: u,
  width: b,
  terse: S = !1,
  format: h,
}) {
  "use no memo";
  let C = oc(),
    { focusManager: P, rootNode: F } = Se(bu),
    I = Se(Mun),
    [W, x] = _(0),
    [K] = _(() => ke(() => x((k) => k + 1))),
    E = I?.declared;
  St(() => {
    let k = [
      P?.subscribe(K),
      C?.keyHandlerRegistry.scopesChanged.subscribe(K),
      E?.changed.subscribe(K),
    ];
    return (K(), () => k.forEach((M) => M?.()));
  }, [C, P, E, K]);
  let N = Se(Dun).at(-1),
    j = O(void 0);
  St(() => {
    if (((j.current = N), [...(E?.byId.values() ?? [])].some((k) => !k.isMounted))) K();
  }, [N, E, K]);
  let T = oe(
      () =>
        He({
          ctx: C,
          activeElement: P?.activeElement ?? null,
          boundaryNode: I ? (I.chain.at(-1)?.node.current ?? null) : (F ?? null),
          enclosing: I,
          newRender: N === j.current ? void 0 : N,
          enterAction: s,
          undeclaredEnterAction: m,
          escapeAction: u,
          width: b,
          terse: S,
          format: h,
        }),
      [C, P, F, I, N, s, m, u, b, S, h, W],
    ),
    R = T.hadEntryWithoutDescription ? "no_description" : T.hasHandlerInside ? "ok" : null;
  return (
    D(() => {
      if (R === "ok") c("keybinding_auto_hints");
      else if (R !== null) a("keybinding_auto_hints", R);
    }, [R]),
    e(n, { dimColor: !0, italic: !0, children: T.text })
  );
}
var Re = 10;
function ke(s) {
  let m = 0;
  return function u() {
    try {
      s();
    } catch (b) {
      if (++m > Re) throw b;
      i(Ze(H(b), "Hint line update refused")),
        queueMicrotask(() => {
          (m = 0), u();
        });
    }
  };
}
var me = f(() => dbe(CY));
function He({
  ctx: s,
  activeElement: m,
  boundaryNode: u,
  enclosing: b,
  newRender: S,
  enterAction: h,
  undeclaredEnterAction: C,
  escapeAction: P,
  width: F = 1 / 0,
  terse: I,
  format: W,
}) {
  let x = [],
    K = !1,
    E = u === null || !s ? void 0 : (m ?? void 0);
  while (E && !K) {
    let o = s?.keyHandlerRegistry.decls.get(E);
    if (o) x.push(o);
    (K = E === u), (E = E.parentNode);
  }
  let N = b?.chain.at(-1);
  if (!K) {
    let o = (b?.chain.length ?? 0) - 1,
      l = b?.chain ?? [];
    for (let p of b?.below[o]?.values() ?? [])
      if (p.claimFocus && p.chain.length > l.length) l = p.chain;
    x = l.slice(Math.max(0, o)).reverse();
  }
  let j = [...(b?.declared.byId.values() ?? [])]
      .map((o) => ({ ...o, isInside: o.chain.some((l) => l.entriesRef === N?.entriesRef) }))
      .filter(({ isMounted: o, isInside: l, renders: p }) => (S ? !l || p.includes(S) : o)),
    T = j.filter(({ isEmptyList: o }) => !o),
    R = j.some(({ isEmptyList: o, isInside: l }) => o && l),
    k = T.toSorted((o, l) => Number(l.isTyping) - Number(o.isTyping)).map(
      ({ hints: o, isInside: l }) =>
        o.map((p) => ({ entry: p, isInside: l, isComponentWording: !0 })),
    ),
    M = U(T, (o) => o.isTyping),
    X = [
      ...k.slice(0, M).flat(),
      ...x.flatMap(({ scope: o, entriesRef: l }) =>
        l.current.map((p) => ({
          entry: { ...p, scope: o },
          isInside: l !== N?.entriesRef,
          isComponentWording: !1,
        })),
      ),
      ...k.slice(M).flat(),
    ].toSorted((o, l) => Number(l.isInside) - Number(o.isInside)),
    Y = !T.some((o) => o.isInside) && !X.some(({ isInside: o }) => o);
  for (let o of [
    Y ? { on: "enter", hint: C } : {},
    { action: "confirm:no", scope: "Confirmation", hint: P },
  ])
    if (o.hint) X.push({ entry: o, isInside: !1, isComponentWording: !1 });
  let q = !1,
    G = [];
  for (let { entry: o, isComponentWording: l } of X) {
    let { action: p, scope: A, on: ee } = o,
      Q = p && A ? z$r(p, A, s?.bindings ?? me(), me()) : void 0,
      L = Q ? [iB(Q)] : [ee ?? []].flat(),
      [B] = L,
      se = /^[!-~]$/.test(B ?? "");
    if (B === void 0 || (M > 0 && se) || (o.needsRows && R)) continue;
    let ce = fe[p ?? B] ?? fe[B] ?? (se ? "letter" : "other"),
      ne =
        (ce === "enter" && l && o.hint !== "" ? h : void 0) ?? o.hint ?? pe(p ?? "")?.description;
    if (!ne) {
      q ||= ne === void 0;
      continue;
    }
    G.push({ entry: o, kind: ce, verb: ne, chords: L });
  }
  let J = G.find((o) => o.kind === "enter")?.verb === "confirm",
    Z = new Set(),
    d = [];
  for (let { entry: o, kind: l, verb: p, chords: A } of G) {
    let ee = l === "enter" || l === "escape" ? l : `to ${p}`;
    if (Z.has(ee) || o.onlyIn === (J ? "list" : "question")) continue;
    Z.add(ee);
    let Q = De.find((L) => L.some((B) => B === o.action))?.flatMap(
      (L) => G.find((B) => B.entry.action === L && B.verb === p) ?? [],
    );
    d.push({
      kind: l,
      verb: p,
      text: rh({
        chord: Q?.length === 2 ? Q.flatMap((L) => L.chords) : A,
        action: p,
        terse: I,
        format: W,
      }),
    });
  }
  d.sort((o, l) => ue.indexOf(o.kind) - ue.indexOf(l.kind));
  let w = d.map((o) => o.text).join(" \xB7 ");
  for (let [o, l] of Ce) {
    let p = d.findIndex((A) => A.kind === o && A.verb === l);
    if (p >= 0 && ie(w) > F) d.splice(p, 1), (w = d.map((A) => A.text).join(" \xB7 "));
  }
  return {
    hasHandlerInside: X.some((o) => o.isInside && !o.isComponentWording),
    text: w,
    hadEntryWithoutDescription: q,
  };
}
var ge = {},
  Ae = ge;
function ob(s) {
  return s ? Ae : ge;
}
function Fe() {
  return !1;
}
var vdr = fn(null);
function wh(s) {
  let I = v(17),
    { children: m, enterAction: u, escapeAction: b, marginTop: S } = s,
    h = S === void 0 ? 1 : S,
    C = _le(),
    [P] = _(Fe),
    F = Se(vdr),
    W;
  if (I[0] !== m || I[1] !== F)
    (W = F?.pending
      ? r(n, { dimColor: !0, italic: !0, children: ["Press ", F.keyName, " again to close"] })
      : m),
      (I[0] = m),
      (I[1] = F),
      (I[2] = W);
  else W = I[2];
  let x = W,
    K = et(),
    E = O(null),
    N = bA(),
    j;
  if (I[3] !== N || I[4] !== x)
    (j = () => (x == null && E.current && co(E.current).width) || N),
      (I[3] = N),
      (I[4] = x),
      (I[5] = j);
  else j = I[5];
  let T = Ko(j),
    R;
  if (
    I[6] !== u ||
    I[7] !== b ||
    I[8] !== C ||
    I[9] !== P ||
    I[10] !== K ||
    I[11] !== T ||
    I[12] !== x
  )
    (R =
      x ??
      e(te, {
        enterAction: u,
        undeclaredEnterAction: u ?? (b ? void 0 : "confirm"),
        escapeAction: b ?? "cancel",
        width: K ? void 0 : T,
        ...ob(C || P),
      })),
      (I[6] = u),
      (I[7] = b),
      (I[8] = C),
      (I[9] = P),
      (I[10] = K),
      (I[11] = T),
      (I[12] = x),
      (I[13] = R);
  else R = I[13];
  let k;
  if (I[14] !== h || I[15] !== R)
    (k = e(g, { ref: E, marginTop: h, flexShrink: 0, children: R })),
      (I[14] = h),
      (I[15] = R),
      (I[16] = k);
  else k = I[16];
  return k;
}
export { Ea, ob, vdr, wh };
