// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { em, Zr, lp } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { W8o, Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { $C } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { AIe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { nVe, sM, kH, lO, Ljt, Gai, nli, AXe, AY } from "/$bunfs/root/chunk-551rmmxf.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { MS, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { BPe } from "/$bunfs/root/chunk-nctk1ycw.js";
import { yd, gHr } from "/$bunfs/root/chunk-hwb674d8.js";
import { dc, ZT, _Hn, Aii } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { PR } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { WTn } from "/$bunfs/root/chunk-xwmvshwe.js";
import { xG } from "/$bunfs/root/chunk-3717t06w.js";
import { m8t } from "/$bunfs/root/chunk-65pdrrh1.js";
import { s0e, Vkn } from "/$bunfs/root/chunk-sh4akh5g.js";
import { q5 } from "/$bunfs/root/chunk-a8s94k5s.js";
import { LC } from "/$bunfs/root/chunk-cf3fe025.js";
import { Q9 } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { q$e } from "/$bunfs/root/chunk-4kn6frdf.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var pN = {};
yo(pN, {
  ASKED_MAX: () => G,
  ASKED_ROW_SCHEMA: () => X,
  EMPTY_PANES: () => W8o,
  PANE_ID_MAX: () => nli,
  askedLatch: () => U,
  askedPaneOf: () => FNo,
  channelsInRange: () => J,
  closePane: () => P9n,
  closePanesOf: () => MBl,
  closedPane: () => DBl,
  cycledPaneId: () => LBl,
  default: () => pN,
  everyPane: () => yRe,
  focusPane: () => rhe,
  forgetAsked: () => Y,
  forgetDismissed: () => j,
  hasAsked: () => b,
  isToastHoldShown: () => XJi,
  keepAsked: () => M,
  keptAsked: () => D,
  nextPaneId: () => JJi,
  offerPlacement: () => WNo,
  openFloor: () => N,
  openPane: () => HBl,
  paneCloseProblem: () => NBl,
  paneHeldProblem: () => QJi,
  paneIdProblem: () => AXe,
  paneManners: () => ee,
  paneOpenProblem: () => FBl,
  panesOf: () => nQi,
  panesStore: () => yd,
  placeWaiting: () => $Bl,
  placeWaitingRemote: () => o1s,
  placedPanes: () => E,
  placementAtOpen: () => oe,
  raiseClose: () => xWe,
  rememberAsked: () => UBl,
  remotePlacement: () => mHr,
  seedAsked: () => B,
  settleFocusRequest: () => r1s,
  showPane: () => s1s,
  shownPane: () => Kkn,
  withKeptAsked: () => Q,
  withoutPane: () => jNo,
});
function pe() {
  let e = new Map(),
    n = new Set(),
    r = () => [...e.values()],
    s = ze(),
    m = !1;
  return {
    attach: (i) => {
      let l = e.get(i.clientId);
      if ((n.delete(i.clientId), (m = !0), l === void 0)) return (e.set(i.clientId, i), !0);
      if (i.viewport !== void 0 || i.answers !== void 0 || i.draws !== void 0)
        e.set(i.clientId, {
          ...l,
          ...(i.viewport !== void 0 && { viewport: { ...l.viewport, ...i.viewport } }),
          ...(i.answers !== void 0 && { answers: i.answers }),
          ...(i.draws !== void 0 && { draws: i.draws }),
        });
      return !1;
    },
    detach: (i) => {
      let l = e.get(i);
      return (e.delete(i), n.delete(i), s.emit(i), l);
    },
    hasAttached: () => m,
    forgetAttached: () => {
      m = !1;
    },
    hasSurface: (i) => r().some((l) => l.surface === i),
    list: r,
    surfaces: () => C(r().map((i) => i.surface)),
    onDetach: (i) => s.subscribe(i),
    missed: (i) => {
      if (e.has(i)) n.add(i);
    },
    heard: (i) => void n.delete(i),
    isSilent: (i) => n.has(i),
  };
}
var LA = se(pe(), (e) => {
  for (let n of e.list()) e.detach(n.clientId);
  e.forgetAttached();
});
var ke = { Theme: !0, Input: !0, PartCell: !0, Progress: !0, Select: !0, Shader: !0, Audio: !0 };
function FHd(e) {
  return e === void 0 ? void 0 : C(e.filter((n) => Object.hasOwn(ke, n)));
}
var Se = { type: "Box", props: { flexDirection: "column" }, children: [] };
function xBl(e) {
  return e === "Input" || e === "Select";
}
function PBl(e) {
  return xBl(e) || e === "Progress";
}
function OBl(e, n, r) {
  if (n !== "mobile") return e;
  if (PBl(e.type)) {
    if (r?.includes(e.type) === !0) return e;
    return e.type === "Progress" ? Gai(e.props, n) : Se;
  }
  if (e.type !== "Box") return e;
  let { children: s } = e,
    m = s?.map((l) => (typeof l === "string" ? l : OBl(l, n, r)));
  return m !== void 0 && m.some((l, g) => l !== s?.[g]) ? { ...e, children: m } : e;
}
function IBl(e, n) {
  if (e.type !== "Box" || n?.includes("PartCell") === !0) return e;
  let r = Ljt(e.props),
    s = Ljt(e.hover),
    m = e.children?.map((l) => (typeof l === "string" ? l : IBl(l, n)));
  return r !== e.props || s !== e.hover || m?.some((l, g) => l !== e.children?.[g]) === !0
    ? {
        ...e,
        ...(r !== void 0 && { props: r }),
        ...(s !== void 0 && { hover: s }),
        ...(m !== void 0 && { children: m }),
      }
    : e;
}
var Gkn = () => LA.list().filter((e) => e.viewport?.isFullscreen !== void 0);
function fe() {
  return LA.list().filter((e) => e.viewport !== void 0);
}
function tj(e) {
  let { name: n, marketplace: r } = lp(e);
  return r === Zr && $C(n) !== void 0;
}
var JBs = {
  black: "#000000",
  red: "#e5484d",
  green: "#46a758",
  yellow: "#f5d90a",
  blue: "#3e63dd",
  magenta: "#d6409f",
  cyan: "#05a2c2",
  white: "#ffffff",
  gray: "#8b8d98",
  grey: "#8b8d98",
  blackBright: "#6e6e6e",
  redBright: "#ff6369",
  greenBright: "#5bd07f",
  yellowBright: "#ffe629",
  blueBright: "#5b8def",
  magentaBright: "#ee6ac2",
  cyanBright: "#3ec2e0",
  whiteBright: "#ffffff",
};
var pHr = (e) => (Object.hasOwn(JBs, e) ? JBs[e] : void 0);
var t_t = (e) => pHr(e) ?? e;
var U = se(ko(), (e) => e.set(void 0));
var G = 64;
var FNo = (e, n) => ({ plugin: e, id: n });
var X = f(() => u({ plugin: o(), id: o() }));
var J = (e) => !/^(?:rgb|ansi256)\(.*\b(?:[3-9]\d\d|2[6-9]\d|25[6-9])\b/.test(e);
var $No = se(ko(), (e) => e.set(void 0));
var UNo = se(ko(), (e) => e.set(void 0));
var BNo = se(ko(), (e) => e.set(void 0));
var cot = (e, n) => `${e}\x00${n}`;
function x9n(e, n) {
  return BNo.get()?.get(cot(e, n)) ?? 0;
}
function zkn(e, n) {
  let r = new Map(e);
  for (let s of n) r.delete(s);
  return r;
}
function YJi(e, n) {
  let r = cot(e, n),
    s = x9n(e, n) + 1;
  $No.set(zkn($No.get() ?? new Map(), [r])),
    UNo.set(zkn(UNo.get() ?? new Map(), [r])),
    BNo.set(new Map(BNo.get()).set(r, s));
}
function jNo(e, n) {
  let r = e.open.filter((x) => !n(x)),
    s = e.unplaced.filter((x) => !n(x)),
    m = e.dialog && !n(e.dialog) ? e.dialog : void 0,
    i = e.queued?.filter((x) => !n(x));
  if (
    i?.length === e.queued?.length &&
    r.length === e.open.length &&
    s.length === e.unplaced.length &&
    m === e.dialog
  )
    return e;
  let g = new Set([...r, ...s].map((x) => x.id)),
    P = (x) => (g.has(x ?? "") ? x : null);
  return {
    open: r,
    unplaced: s,
    ...(m && { dialog: m }),
    ...(i?.length && { queued: i }),
    asked: e.asked,
    shownId: P(e.shownId) ?? r.at(-1)?.id ?? null,
    focusedId: P(e.focusedId),
    enteredId: P(e.enteredId),
    focusRequest: P(e.focusRequest),
    placements: e.placements,
    closing: e.closing.filter((x) => g.has(x)),
  };
}
function P9n(e) {
  let n = Z().paneWaits.get(e) ?? [];
  return (
    Z().paneWaits.delete(e),
    yd().setState((r) => jNo(r, (s) => s.id === e)),
    YJi("Pane", e),
    (...r) => n.forEach((s) => s(...r))
  );
}
var yRe = (e) => [...e.open, ...(e.dialog ? [e.dialog] : []), ...(e.queued ?? []), ...e.unplaced];
function b(e, n) {
  return e.asked.some((r) => r.id === n.id && r.plugin === n.plugin);
}
import { dirname as ae, resolve as Ye } from "path";
function kG({ pluginStorageId: e, pluginRoot: n }) {
  let { name: r, marketplace: s } = lp(e),
    m = BPe(e),
    i = ae(Ye(n)),
    g = [i, ae(i)].includes(Q9()) ? "dev_mods" : "plugin_dir",
    x = m ? "managed" : s === em ? g : "installed",
    T = tj(e) ? "builtin" : x;
  return { provenance: p(T), ...WTn(r, s, m ? new Set([r]) : null) };
}
function D(e) {
  let n = e.pluginPanes?.asked;
  return Array.isArray(n)
    ? n.flatMap((r) => {
        let s = X().safeParse(r);
        return s.success ? [s.data] : [];
      })
    : [];
}
var Q = (e, n) => ({ ...e, pluginPanes: { ...e.pluginPanes, asked: n } });
function M(e, n) {
  let r = n === "asked",
    s = !1;
  MS((m) => {
    let i = D(m),
      l = i.filter((g) => g.plugin !== e.plugin || g.id !== e.id);
    return (
      (s = l.length < i.length !== r), s ? Q(m, r ? [...l, FNo(e.plugin, e.id)].slice(-G) : l) : m
    );
  }).then((m) => {
    if (s) {
      let i = LC(e.plugin),
        l = i && kG(i);
      m
        ? c("plugin_function_hooks_pane_ask", l)
        : a("plugin_function_hooks_pane_ask", "not_persisted", l);
    }
  });
}
function Y(e) {
  yd().setState((n) =>
    b(n, e) ? { ...n, asked: n.asked.filter((r) => r.plugin !== e.plugin || r.id !== e.id) } : n,
  ),
    M(e, "dismissed");
}
function j(e, n, r) {
  if (n.kind === "person" && r !== void 0) Y(FNo(r, e));
}
async function xWe(e, n) {
  let r = yd().getState(),
    s = r.closing.includes(e),
    m = n.kind === "unload",
    i = r.queued?.some((h) => h.id === e) === !0,
    l = m || i || r.dialog?.id === e,
    g = yRe(r).find((h) => h.id === e)?.plugin,
    P = !1,
    x = [],
    T = { id: e, origin: n };
  using A = { [Symbol.dispose]: () => x.forEach((h) => h(T)) };
  if (l) x.push(P9n(e)), j(e, n, g);
  if (s) return;
  let O = PR("ui.close").filter((h) => !m || h.name !== g);
  if (O.length === 0) {
    x.push(P9n(e)), j(e, n, g);
    return;
  }
  if (!l) yd().setState((h) => ({ ...h, closing: [...h.closing, e] }));
  try {
    let h = await ZT({
        e: { id: e, origin: n },
        handlers: O,
        site: AY("ui.close"),
        bottom: (I) => {
          let K = I.id !== e || yd().getState().closing.includes(e);
          if (((T = I), K)) x.push(P9n(I.id)), (P = I.id === e);
          return Promise.resolve({ value: void 0 });
        },
      }),
      S = yd().getState();
    if (S.closing.includes(e) && yRe(S).some((I) => I.id === e))
      t(
        `ui.close ${e} (${n.kind}): kept open by a hook` +
          (h.deny === void 0 ? "" : ` (${h.deny})`),
      );
  } catch (h) {
    t(`ui.close ${e} (${n.kind}): the chain failed: ` + d(h), { level: "error" });
  } finally {
    if (
      (yd().setState((h) =>
        h.closing.includes(e) ? { ...h, closing: h.closing.filter((S) => S !== e) } : h,
      ),
      P)
    )
      j(e, n, g);
  }
}
function MBl(e) {
  let n = yRe(yd().getState());
  for (let r of n) if (r.plugin === e) xWe(r.id, { kind: "unload" });
}
var e_t = (e) =>
  [
    e,
    ...Z()
      .loadedModules.filter((n) => n.name === e)
      .map((n) => n.environmentId),
  ].join("#");
var bG = se(new Set(), (e) => e.clear());
function Wkn(e, n, r) {
  let s = [e, e_t(n)].join(" ");
  if (!bG.has(s)) bG.add(s), r();
}
function DBl(e, { plugin: n, signal: r }, s, m) {
  Wkn("pane wait", n, () => {
    let A = LC(n);
    c("plugin_function_hooks_pane_wait", A && kG(A));
  });
  let { promise: i, resolve: l } = Promise.withResolvers(),
    { paneWaits: g } = Z(),
    P = g.get(e) ?? new Set();
  g.set(e, P);
  let x = ({ origin: A, value: O }, h) => {
    let S = { isPlaced: !0, origin: A, ...(O !== void 0 && { value: q$e(te(y(O))) }) };
    m(h, S.value), l(S);
  };
  P.add(x);
  let T = dc(r, {
    abort(A) {
      if (s && A instanceof AIe) P.delete(x), l({ isPlaced: !0 });
      else if (g.get(e) === P) xWe(e, { kind: "unload" });
    },
  });
  return i.finally(T);
}
function LBl(e, n) {
  let r = e.open.length,
    s = e.open.findIndex((i) => i.id === e.shownId);
  return r > 1 && s >= 0 ? (e.open[(s + n + r) % r]?.id ?? null) : null;
}
var rhe = (e) =>
  yd().setState((n) => {
    let r = e === null || n.open.some((P) => P.id === e),
      s = r ? e : n.focusedId,
      m = r && e !== null ? e : n.shownId,
      l = n.focusedId !== null && s !== null ? n.enteredId : s;
    return n.focusedId === s && n.shownId === m && n.focusRequest === null
      ? n
      : { ...n, focusedId: s, enteredId: l, shownId: m, focusRequest: null };
  });
var Kkn = (e) => e.open.find((n) => n.id === e.shownId);
var XJi = (e) => e.dialog?.holdToasts === !0 || (e.placements > 0 && Kkn(e)?.holdToasts === !0);
function JJi(e) {
  if (e.focusedId === null) return e.shownId;
  let n = e.open.findIndex((m) => m.id === e.focusedId),
    r = e.open[n + 1] ?? e.open[0],
    s = e.enteredId ?? e.open[0]?.id;
  return r === void 0 || r.id === s ? null : r.id;
}
function WNo() {
  return (
    yd().setState((e) => ({ ...e, placements: e.placements + 1 })),
    () => yd().setState((e) => ({ ...e, placements: e.placements - 1 }))
  );
}
var N = (e, n) => (b(e, n) ? s0e : Vkn);
function ee(e) {
  return {
    ...(e.closeOnEscape && { closeOnEscape: e.closeOnEscape }),
    ...(e.holdToasts && { holdToasts: e.holdToasts }),
    ...(e.backgroundColor !== void 0 && { backgroundColor: e.backgroundColor }),
    ...(e.rows !== void 0 && { rows: e.rows }),
    ...(e.columns !== void 0 && { columns: e.columns }),
    ...(e.placement === "widget" && { placement: e.placement }),
  };
}
function E(e, n, r) {
  let s = e.open.some((i) => i.id === n.id),
    m = e.open.map((i) => (i.id === n.id ? { ...n, plugin: i.plugin } : i));
  return {
    open: s ? m : [...e.open, n],
    unplaced: e.unplaced.filter((i) => i.id !== n.id),
    ...(e.dialog && { dialog: e.dialog }),
    ...(e.queued && { queued: e.queued }),
    asked: e.asked,
    shownId: s ? e.shownId : (e.focusedId ?? n.id),
    focusedId: e.focusedId,
    enteredId: e.enteredId,
    focusRequest: r,
    placements: e.placements,
    closing: e.closing,
  };
}
function mHr() {
  let e = fe();
  if (e.length === 0) return;
  if (Gkn().length > 0) return { isPlaced: !0 };
  return {
    isPlaced: !1,
    reason: `no attached surface places panes (${e.map((r) => r.clientId).join(", ")}): placed when a surface that does attaches; once they detach, as a fresh open is`,
  };
}
function oe(e, n, r) {
  let s = xG.get()?.columns,
    m = N(e, n);
  if (s === void 0) return mHr() ?? { isPlaced: !0 };
  if (r || s >= m) return { isPlaced: !0 };
  return {
    isPlaced: !1,
    reason: `unasked below ${m} columns (${s} now${m === s0e ? ", an id the person opened before" : ""}): placed when the person opens it, or when the terminal is widened to ${m} columns`,
  };
}
function B() {
  if (U.get()) return;
  U.set(!0);
  let e = D(_e());
  if (e.length === 0) return;
  yd().setState((n) => ({ ...n, asked: [...e.filter((r) => !b(n, r)), ...n.asked] }));
}
function HBl(e, n, r, s) {
  B();
  let m = e.title ?? e.id,
    i = e.focus === !0 ? e.id : void 0,
    l = ee(e),
    g = { id: e.id, plugin: n },
    { dialog: P, queued: x = [] } = yd().getState(),
    T = x.find((w) => w.id === e.id) ?? P,
    A = T?.id === e.id;
  if (A || s !== void 0) {
    let w = e.escapeAction ?? "close",
      H = { ...g, title: m, ...l, escapeAction: w };
    if (A) {
      let R = { ...H, command: T.command },
        F = T === P ? { dialog: R } : { queued: x.map((_) => (_ === T ? R : _)) };
      yd().setState((_) => ({ ..._, ...F }));
    }
    if (A || s?.seat(H) === !0)
      return (
        t(`ui.open ${n} ${e.id}: the dialog`),
        Wkn("pane as dialog", n, () => {
          let R = LC(n);
          c("plugin_function_hooks_pane_dialog", R && kG(R));
        }),
        { isPlaced: !0 }
      );
  }
  let O = (w) =>
      w?.title === m &&
      w.closeOnEscape === l.closeOnEscape &&
      w.holdToasts === l.holdToasts &&
      w.backgroundColor === l.backgroundColor &&
      w.rows === l.rows &&
      w.columns === l.columns &&
      w.placement === l.placement,
    h,
    S = !1;
  if (
    (yd().setState((w) => {
      let H = r && !b(w, g),
        R = w.open.find((v) => v.id === e.id),
        F = w.unplaced.find((v) => v.id === e.id),
        _ = R !== void 0,
        ue = F !== void 0,
        ne = { id: e.id, plugin: F?.plugin ?? n };
      (h = _ ? { isPlaced: !0 } : oe(w, ne, r)), (S = H);
      let re = h.isPlaced,
        ce = O(R) && i === void 0 && !H,
        V = { ...ne, title: m, ...l },
        ie = H ? { ...w, asked: [...w.asked, g] } : w,
        ge = {
          ...ie,
          unplaced: ue ? w.unplaced.map((v) => (v.id === e.id ? V : v)) : [...w.unplaced, V],
        },
        ye = _ ? ce : !re && O(F) && !H,
        xe = re ? E(ie, V, i ?? w.focusRequest) : ge;
      return ye ? w : xe;
    }),
    S)
  )
    M(g, "asked");
  if (l.placement !== void 0)
    Wkn("pane seat asked", n, () => {
      let w = LC(n);
      c("plugin_function_hooks_pane_seat", w && kG(w));
    });
  let L = h ?? { isPlaced: !0 },
    I = xG.get()?.columns ?? "unmeasured",
    K = r ? "asked" : "unasked",
    le = L.isPlaced ? "placed" : `waits unplaced (${L.reason})`;
  return (t(`ui.open ${n} ${e.id} (${K}, ${I} columns): ${le}`), L);
}
function NBl(e) {
  let n = Ps(e?.origin) === Ps({ kind: "plugin" }),
    r = lO(e?.value ?? null);
  return AXe(e?.id) ?? (n ? void 0 : "origin is the engine's to set") ?? (r && `value ${r}`);
}
function QJi(e, n, r) {
  let s = yRe(yd().getState()).find((g) => g.id === e)?.plugin,
    m = s !== void 0 && s !== n,
    l = r === "ui.open" ? `pick another id, or wait until ${s} closes it` : `only ${s} closes it`;
  return m ? `pane "${String(e)}" is held by ${s}: ${l}` : void 0;
}
var de = 8;
function $Hd(e) {
  let n = e?.aliases;
  if (n === void 0) return;
  if (!Array.isArray(n) || n.length > de) return `aliases is a list of up to ${de} names`;
  let r = new Set([String(e?.name).toLowerCase()]);
  for (let s of n) {
    if (typeof s !== "string" || !nVe.test(s))
      return "an alias is letters, digits, _ or - (up to 64)";
    if (r.has(s.toLowerCase())) return `the alias ${s} repeats the name or another alias`;
    r.add(s.toLowerCase());
  }
  return;
}
function W(e) {
  return Array.isArray(e) && e.length > 0 && e.every((r) => typeof r === "string") && e[0] !== ""
    ? void 0
    : "takes argv, a non-empty list of strings naming the command first";
}
function q(e, n) {
  return e === void 0 || (k(e) && Object.values(e).every((s) => typeof s === "string"))
    ? void 0
    : `${n} is an object of strings`;
}
function UHd(e) {
  let n = typeof e?.name !== "string" || e.name === "",
    r = e?.fallback === void 0,
    s = e?.isLive !== void 0 && typeof e.isLive !== "boolean";
  return n
    ? "takes the flag's name"
    : r
      ? "takes a fallback, the value where the flag table has no say"
      : s
        ? "takes isLive as true or false"
        : void 0;
}
var hHr = (e) => e !== void 0 && typeof e !== "string";
function QBs(e, n) {
  return typeof e === "number" && Number.isInteger(e) && e > 0 && e <= n;
}
function ZBs(e) {
  if (typeof e?.key !== "string") return "takes a key";
  if (e.isVersioned !== void 0 && e.isVersioned !== !0) return "isVersioned is true or left out";
  return e.ifVersion === void 0 || _Hn(e.ifVersion)
    ? void 0
    : "ifVersion is a version $.store answered (a whole number; 0 for unset)";
}
function BHd(e) {
  let n = e?.agentId,
    r = e?.as,
    s = n === void 0 || (typeof n === "string" && n !== ""),
    m = r === void 0 || r === "api";
  if (!s) return `takes agentId, a non-empty string (got ${String(n)})`;
  return m ? Aii(e ?? {}) : `takes as "api" or none (got ${String(r)})`;
}
import { isAbsolute as _o, win32 as Mo } from "path";
function e1s(e) {
  let n = e?.names;
  if (!Array.isArray(n)) return "takes names, a list of relative .md file names";
  for (let r of ["of", "below"]) {
    let s = e?.[r];
    if (s !== void 0 && (typeof s !== "string" || s === ""))
      return `takes ${r}, a path, when given`;
  }
  if (e?.isInNamedFolders !== void 0 && e.isInNamedFolders !== !0)
    return "takes isInNamedFolders, true, when given";
  for (let r of n) {
    if (typeof r !== "string" || !r.toLowerCase().endsWith(".md"))
      return `takes names, each a .md file name (${JSON.stringify(r)})`;
    if (_o(r) || Mo.isAbsolute(r) || r.split(/[\\/]/).includes(".."))
      return `takes names, each relative with no ".." (${r})`;
  }
  return;
}
function n_t(e) {
  let n = e?.path;
  return typeof n !== "string" || n === "" ? "takes a path" : void 0;
}
function ZJi(e) {
  let n = e?.offset,
    r = e?.length,
    s = e?.as === "text" || e?.as === "bytes",
    m = n === void 0 || (sM(n) && Number.isSafeInteger(n)),
    i = r === void 0 || (sM(r) && r <= q5);
  return (
    n_t(e) ??
    (!s
      ? 'as is "text" or "bytes"'
      : !m
        ? `takes offset, a whole number of bytes from 0 (got ${String(n)})`
        : i
          ? void 0
          : `takes length, a whole number of bytes from 0 to ${q5} (got ${String(r)})`)
  );
}
function jHd(e) {
  let n = typeof e?.resolve === "boolean";
  return n_t(e) ?? (n ? void 0 : "resolve is true or false");
}
var O9n = 600000;
function t1s(e) {
  return e === void 0 || QBs(e, O9n)
    ? void 0
    : `init.timeoutMs is a whole number of ms, 1 to ${O9n}`;
}
function n1s(e) {
  let n = W(e?.argv);
  if (n !== void 0) return n;
  let r = e?.init;
  if (r === void 0) return;
  if (!k(r)) return "takes init, { cwd?, env?, stdin?, timeoutMs? }";
  if (r.cwd !== void 0 && (typeof r.cwd !== "string" || r.cwd === ""))
    return "init.cwd is a non-empty path";
  let m = q(r.env, "init.env");
  if (m !== void 0) return m;
  if (r.stdin !== void 0 && typeof r.stdin !== "string") return "init.stdin is a string";
  let i = ["terminal", "sandbox"].find((l) => r[l] !== void 0 && typeof r[l] !== "boolean");
  if (i !== void 0) return `init.${i} is true or left out`;
  if (r.terminal && (r.stdin !== void 0 || r.sandbox))
    return "init.terminal goes with neither init.stdin nor init.sandbox";
  return t1s(r.timeoutMs);
}
function WHd(e) {
  if (!k(e)) return "takes { argv, cwd?, env?, input? }";
  let { argv: n, cwd: r, env: s, input: m, sandbox: i } = e,
    l = r !== void 0 && (typeof r !== "string" || r === ""),
    g = m !== void 0 && typeof m !== "string";
  return (
    W(n) ??
    (l ? "cwd is a non-empty path" : void 0) ??
    q(s, "env") ??
    (g ? "input is a string" : void 0) ??
    (i === void 0 || typeof i === "boolean" ? void 0 : "sandbox is true or left out")
  );
}
function eQi(e) {
  let n = e?.name,
    r = e?.description,
    s = typeof n !== "string" || !nVe.test(n),
    m = typeof r === "string" && !!r.trim();
  return (
    (s ? "name is letters, digits, _ or - (up to 64)" : void 0) ??
    (m ? void 0 : "needs a description")
  );
}
var GHd = (e) => ZBs(e) ?? gHr(e?.value);
function tQi(e) {
  if (!k(e)) return "inputSchema must be a JSON schema object";
  try {
    y(e);
    return;
  } catch (n) {
    return `inputSchema is not JSON data: ${d(n)}`;
  }
}
var $Lt = (e) => (typeof e === "string" ? void 0 : "takes a string text");
function zHd(e) {
  let n = e?.breakdown,
    r = e?.columns;
  if (!(n === void 0 || n === "summary" || n === "full"))
    return `takes breakdown "summary" or "full" (got ${String(n)})`;
  return r === void 0 || (typeof r === "number" && Number.isInteger(r) && r > 0)
    ? void 0
    : `takes columns, a positive whole number (got ${String(r)})`;
}
function FBl(e) {
  let n = e?.title,
    r = n !== void 0,
    s = typeof n === "string" && kH(n),
    m = ["focus", "closeOnEscape", "holdToasts", "wait"].find(
      (T) => e?.[T] !== void 0 && e[T] !== !0,
    ),
    i = e?.backgroundColor,
    l =
      i === void 0 ||
      i === "transparent" ||
      (typeof i === "string" && !/[^\S ]/.test(i) && m8t(t_t(i)) !== void 0 && J(i)),
    g = e?.escapeAction,
    P = g === void 0 || g === "close" || g === "cancel",
    x = ["rows", "columns"].find((T) => {
      let A = e?.[T];
      return A !== void 0 && !(typeof A === "number" && Number.isInteger(A) && A > 0);
    });
  return (
    AXe(e?.id) ??
    (r ? $Lt(n) : void 0) ??
    (s ? "title holds a control character" : void 0) ??
    (m === void 0 ? void 0 : `${m} is true or left out`) ??
    (x === void 0
      ? void 0
      : `${x} is a positive whole number or left out (got ${String(e?.[x])})`) ??
    (l ? void 0 : 'backgroundColor is a theme key, a raw color or "transparent"') ??
    (P ? void 0 : 'escapeAction is "close", "cancel" or left out')
  );
}
function nQi(e) {
  let n = yd().getState(),
    r = new Set(n.open);
  return Object.freeze(
    yRe(n)
      .filter((s) => s.plugin === e)
      .map((s) =>
        Object.freeze({
          id: s.id,
          title: s.title,
          isShown: n.shownId === s.id || s === n.dialog,
          isFocused: n.focusedId === s.id || s === n.dialog,
          isPlaced: r.has(s) || s === n.dialog,
        }),
      ),
  );
}
function $Bl(e) {
  let n = yd().getState().unplaced;
  yd().setState((s) =>
    s.unplaced.filter((m) => e >= N(s, m)).reduce((m, i) => E(m, i, m.focusRequest), s),
  );
  let r = new Set(yd().getState().open);
  for (let s of n.filter((m) => r.has(m)))
    t(`ui.open ${s.plugin} ${s.id} (waiting, ${e} columns): placed`);
}
function o1s(e) {
  let n = yd().getState().unplaced;
  if (n.length === 0) return;
  yd().setState((r) => r.unplaced.reduce((s, m) => E(s, m, s.focusRequest), r));
  for (let r of n) t(`ui.open ${r.plugin} ${r.id} (waiting, ${e}): placed`);
}
function UBl(e) {
  B();
  let n = !1;
  if ((yd().setState((r) => ((n = !b(r, e)), n ? { ...r, asked: [...r.asked, { ...e }] } : r)), n))
    M(e, "asked");
}
function r1s(e) {
  let { focusRequest: n, dialog: r } = yd().getState();
  if (n === null) return;
  e && r === void 0 ? rhe(n) : yd().setState((s) => ({ ...s, focusRequest: null }));
}
var s1s = (e) =>
  yd().setState((n) =>
    n.shownId === e || !n.open.some((s) => s.id === e)
      ? n
      : {
          ...n,
          shownId: e,
          focusedId: n.focusedId === null ? null : e,
          enteredId: n.focusedId === null ? null : e,
        },
  );
export {
  tj,
  e_t,
  bG,
  Wkn,
  LA,
  FHd,
  xBl,
  PBl,
  OBl,
  IBl,
  Gkn,
  JBs,
  pHr,
  t_t,
  kG,
  FNo,
  $No,
  UNo,
  BNo,
  cot,
  x9n,
  zkn,
  YJi,
  jNo,
  P9n,
  yRe,
  xWe,
  MBl,
  DBl,
  LBl,
  rhe,
  Kkn,
  XJi,
  JJi,
  WNo,
  mHr,
  HBl,
  NBl,
  QJi,
  $Hd,
  UHd,
  hHr,
  QBs,
  ZBs,
  BHd,
  e1s,
  n_t,
  ZJi,
  jHd,
  O9n,
  t1s,
  n1s,
  WHd,
  eQi,
  GHd,
  tQi,
  $Lt,
  zHd,
  FBl,
  nQi,
  $Bl,
  o1s,
  UBl,
  r1s,
  s1s,
  pN,
};
