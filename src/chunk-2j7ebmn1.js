// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  _Xe,
  RZ,
  tUa,
  dc,
  ict,
  Fes,
  uTd,
  wXe,
  wii,
  Ues,
  bXe,
  jes,
  EY,
  kXe,
  mIe,
  Ajt,
  zco,
} from "/$bunfs/root/chunk-ykvwkyyn.js";
import { A, Ze, H, d, b, q, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { w1 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import {
  yUd,
  TTd,
  wsn,
  bTt,
  TY,
  DD,
  yIe,
  cJo,
  kUa,
  vUa,
  zc,
  eVe,
  cct,
  bEe,
  Dg,
  ETt,
  Dz,
  ats,
  Fts,
  $Jo,
  aR,
  VJo,
  Euo,
  AY,
} from "/$bunfs/root/chunk-551rmmxf.js";
import { Vz, B, lr, ye, gR, Ok, gP, Wln, y4a, K, r_, wpi } from "/$bunfs/root/chunk-j1694q4f.js";
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { Ng, RJe, Ly } from "/$bunfs/root/chunk-43b9tehq.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { YZ, Pa, R_e } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { dC, uP, FH, cl, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { wb } from "/$bunfs/root/chunk-fec5znh0.js";
import { Mr, em, Rs, uU, Pw, Rr, of } from "/$bunfs/root/chunk-km97xqf9.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Y4o, zPe, H$t, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { ko, vae } from "/$bunfs/root/chunk-spp0288m.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { En, lc, pr, ld } from "/$bunfs/root/chunk-xs6bnakv.js";
import { xWo, cNt, kst } from "/$bunfs/root/chunk-csmvejbq.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { S, Dao, Tw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { SZ } from "/$bunfs/root/chunk-3az1ma9k.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Wce, Xke, kro } from "/$bunfs/root/chunk-gtkb116k.js";
import { qze, hg } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { tro } from "/$bunfs/root/chunk-f933qxrf.js";
import { mN, A8t } from "/$bunfs/root/chunk-t3atjfcq.js";
import { gIe } from "/$bunfs/root/chunk-dj981q8k.js";
import { LTt } from "/$bunfs/root/chunk-1dcsc54p.js";
import { Hq } from "/$bunfs/root/chunk-qyfssptd.js";
import { S_t } from "/$bunfs/root/chunk-214bhva8.js";
import { Ug, nJn } from "/$bunfs/root/chunk-va6jkwmn.js";
import { QSt, ZSt, ewt } from "/$bunfs/root/chunk-42d244n7.js";
import { _K, zbe } from "/$bunfs/root/chunk-1wawt6gw.js";
import { FT } from "/$bunfs/root/chunk-m71mxr1k.js";
import { bK } from "/$bunfs/root/chunk-5geg76xb.js";
import { eQ } from "/$bunfs/root/chunk-bd1pw15c.js";
import { wPe, Usd, uqo } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { wc, Gw, S9e } from "/$bunfs/root/chunk-txv8ydw0.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { eg } from "/$bunfs/root/chunk-4kn6frdf.js";
import { lVe, DTt } from "/$bunfs/root/chunk-h95cnm7g.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { k, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var F9n = Io(() => new WeakMap());
var f_t = Io(() => new WeakMap());
var nvn = (e) => typeof e !== "string" && "rewritten" in e;
function s3e(e) {
  return typeof e !== "string" && "spawner" in e;
}
function fQi(e) {
  let r = nvn(e),
    n = r ? e.of : e,
    a = s3e(n)
      ? ["spawner", n.spawner, n.depth]
      : typeof n === "string"
        ? [r, n]
        : [r, n.plugin, n.registration];
  return JSON.stringify(a);
}
function Se(e, r, n, a) {
  if (typeof e === "string") return e;
  if (s3e(e)) return a(e);
  return "plugin" in e ? r(e) : n;
}
var MHr = (e) =>
  Se(
    e,
    (r) => `${r.plugin}#${r.registration}`,
    "/rewritten beneath",
    (r) => `/spawned by ${r.spawner} at ${r.depth}`,
  );
var Zwe = (e) =>
  Se(
    e,
    (r) => r.plugin,
    void 0,
    (r) => r.spawner,
  );
function Ee(e, r) {
  let n = new Set();
  for (let a of e ?? []) {
    if (Zwe(a) !== r) continue;
    if (typeof a === "string") return "every";
    if ("registration" in a) n.add(a.registration);
  }
  return [...n].sort((a, p) => a - p);
}
function Ct(e, r) {
  let n = e ?? [],
    a = n.length - 1;
  return { caller: Ee(n.slice(a), r), above: Ee(n.slice(0, a), r) };
}
function DHr(e, r) {
  if (typeof e === "string" || typeof r === "string") return e === r;
  if ("spawner" in e && "spawner" in r) return e.spawner === r.spawner && e.depth === r.depth;
  let a = "plugin" in e && "plugin" in r,
    p = "rewritten" in e && "rewritten" in r;
  return a ? e.plugin === r.plugin && e.registration === r.registration : p && DHr(e.of, r.of);
}
var mot = Io(() => new WeakMap());
function oFo(e) {
  return (e ?? []).reduce((r, n) => (s3e(n) ? Math.max(r, n.depth) : r), 0);
}
var pQi = (e) => (e ?? []).map(fQi).join(" > ");
var LHr = (e) => (e ?? []).map(MHr).join(" > ");
var Xi = Io(() => new WeakMap());
var Ji = Io(() => new WeakMap());
var o1l = (e) => {
  return;
};
function r3e(e, r, n) {}
function Te(e, r) {
  return {};
}
function $9n(e, r) {
  if (e === void 0 || e.length === 0) return e;
  let n = Math.max(r, oFo(e) + 1),
    a = e.map((m) => {
      let l = Zwe(m);
      return l === void 0 ? m : { spawner: l, depth: n };
    }),
    p = a.filter((m, l) => !a.slice(l + 1).some((c) => DHr(m, c)));
  return (r3e(p, e, { isPast: !0 }), p);
}
var HHr = Io(() => new WeakMap());
var rFo = Io(() => new WeakMap());
var YHd = (e) => Object.freeze({ rewritten: !0, of: e });
var Xe = se(new Map(), (e) => e.clear());
var Je = se(new Set(), (e) => e.clear());
function U9n(e, r, n) {
  let a = `${e.name}#${e.environmentId} ${r}`,
    p = Xe.get(a) ?? 0;
  if (p >= vUa) return;
  Xe.set(a, p + 1);
  let m = cJo(e.matcherFor(r), n);
  if (m === void 0) return;
  let l = `${a} ${m.path}`;
  if (Je.has(l)) return;
  Je.add(l), zc().log(kUa(e.name, r, m), "warn");
}
function sFo(e, r, n) {
  let a = e.matcherFor(r),
    p = e.hopKey.kind === "worker" || e.hopKey.kind === "isolate";
  if (a === void 0) return !0;
  let m = gIe(r, n),
    l = p ? cct(a, n, m) : eVe(a, n, m);
  if (!l) U9n(e, r, n);
  return l;
}
function ee(e, r, n) {
  let a = e.findIndex((m) => sFo(m, r, n));
  return a === -1 ? [] : e.slice(a);
}
function J(e, r, n) {
  let a = eg(n)
    ? Object.fromEntries(
        (AY(r).pinnedKeys ?? []).filter((p) => Object.hasOwn(n, p)).map((p) => [p, n[p]]),
      )
    : {};
  return e.catches(r, void 0, (p) => bEe(p, a, gIe(r)));
}
function hot(e, r, n) {
  let a = e.matcherFor(r);
  if (a === void 0) return !0;
  try {
    if ((e.hopKey.kind === "isolate" ? cct : eVe)(a, n, gIe(r, n))) return !0;
  } catch (p) {
    return (
      t(`hooks module ${e.label}: on('${r}') matcher threw on the host (${d(p)}); the hop decides`),
      !0
    );
  }
  return (U9n(e, r, n), !1);
}
function xo(e, r, { keys: n, e: a }) {
  let p = e.matcherFor(r);
  if (p === void 0 || !eg(a)) return !1;
  try {
    let l = gIe(r),
      c = n.some((g) => Object.hasOwn(a, g) && !bEe(p, { [g]: a[g] }, l));
    if (c) U9n(e, r, a);
    return c;
  } catch (l) {
    return (
      t(`hooks module ${e.label}: on('${r}') matcher threw on the host (${d(l)}); the hop decides`),
      !1
    );
  }
}
function iFo(e, r) {
  return e !== void 0 && r < e.until && !0;
}
function b1s(e) {
  return;
}
function IWe(e) {
  let r = RZ(e.args);
  return [0, 1, 2].find((n) => n === r);
}
function ovn(e, r, n) {
  if (!n) return e;
  let a = mot().get(n) ?? [],
    p = Date.now(),
    m = (P) => a[P]?.isLent !== !0 || a[P].isHeld === !0,
    { rank: l = 0, run: c } = Z().raiserRanks.get(n) ?? {};
  if (l > 0 && !c?.isOver && IWe(e) === 0) {
    t(
      `hooks module ${e.label} ${r} skipped: the organization's plugin raised it (origin ${LHr(n)})`,
    );
    return;
  }
  let { caller: g, above: x } = Ct(
      n.filter((P, M) => m(M) || iFo(a[M], p)),
      e.name,
    ),
    T = (P, M) => P === "every" || P.includes(M),
    w = Ee(
      n.slice(0, -1).filter((P, M) => m(M)),
      e.name,
    ),
    y = e.registrationsFor(r).filter((P) => T(g, P) || T(w, P));
  if (y.length === 0) return e;
  let O = `origin ${LHr(n)}`;
  if (!e.hooks(r, y)) {
    let P = g === "every" || x === "every";
    t(
      `hooks module ${e.label} ${r} skipped: re-entry (` +
        (P ? `the plugin's own code raised it; ${O})` : `its own frame is being dispatched; ${O})`),
    );
    return;
  }
  return (
    t(`hooks module ${e.label} ${r}: hooks ${y.join(", ")} left out for re-entry (${O})`), B9n(e, y)
  );
}
function NHr(e, r) {
  return (
    Z().loadedModules.find(
      (a) => a.name === e && !ovn({ ...a, registrationsFor: () => [] }, "tool.call", r),
    ) && "an organization's mod can't call a tool or command a person's mod registered"
  );
}
function B9n(e, r) {
  return {
    ...e,
    leftOut: [...(e.leftOut ?? []), ...r],
    hooks: (n, a = []) => e.hooks(n, [...r, ...a]),
    catches: (n, a = [], p) => e.catches(n, [...r, ...a], p),
    matcherFor: (n, a = []) => e.matcherFor(n, [...r, ...a]),
    standingFor: (n, a = []) => e.standingFor(n, [...r, ...a]),
  };
}
function mQi(e, r, n) {
  if (!cNt(r)) return;
  let a = k(n) ? n.plugin : void 0,
    p = k(n) ? n.key : void 0;
  if (typeof a !== "string" || typeof p !== "string")
    return `it carries no reference a $.${r}({ plugin, key }) call passes`;
  let { kept: m = [] } = e.state ?? {};
  if (
    r !== "state.get" &&
    Object(n).lasts !== void 0 &&
    !m.some((h) => h.plugin === a && h.key === p)
  )
    return `its hooks module does not refer to ${kst({ plugin: a, key: p })} in a $.${r}({ plugin, key }) call that spells lasts: "transcript" (host rule; the scan lists kept of ${m.map(kst).join(", ") || "nothing"})`;
  let c = r === "state.get",
    g = (c ? e.state?.reads : e.state?.writes) ?? [],
    x = xWo({ plugin: a, key: p, id: Object(n).id }),
    T = g.some((h) => h.plugin === a && h.key === x),
    w = g.map(kst).join(", ") || "nothing";
  return T
    ? void 0
    : `its hooks module does not refer to ${kst({ plugin: a, key: x ?? p })} in a $.${r}({ plugin, key }) call (host rule; the scan lists ${c ? "reads" : "writes"} of ${w})`;
}
var ar = {
  "tool.call": "tool",
  "tool.check": "tool",
  "tool.judge": "tool",
  "tool.run": "tool",
  "classic.PreToolUse": "tool",
  "classic.PermissionRequest": "tool_name",
  "classic.PermissionDenied": "tool_name",
  "classic.PostToolUse": "tool_name",
  "classic.PostToolUseFailure": "tool_name",
};
function aFo(e, r, n) {
  if (r === "ui.render" && Dz(n)) return fe(e, r, $Jo);
  if (r === "tool.check" && TY(n) && n.op !== void 0 && !Ug(e))
    return fe(e, r, (l) => Object.hasOwn(l, "op"));
  let p = r === "session.messages" ? Object(n).id : void 0;
  if (p !== void 0 && p !== B())
    return (IWe(e) ?? 0) > 0 ? e : fe(e, r, (l) => Object.hasOwn(l, "id"));
  if (r === "state.set" && Object(n).plugin === Dg)
    return mQi(e.args.scan, "state.get", n) === void 0
      ? fe(
          e,
          r,
          (l, c) =>
            c === r && ["plugin", "key", "id"].every((g) => [l[g]].flat().includes(Object(n)[g])),
        )
      : void 0;
  let m = r === "ui.render" && TY(n) ? n.component : void 0;
  if (m === "Ask" || m === "CommandRow")
    return fe(e, r, (l) => {
      let c = [l.component].flat(1 / 0);
      return c.includes(m) && !c.includes("*");
    });
  {
    let l = ar[r];
    if (l === void 0 || !zs() || !TY(n)) return e;
    let c = n[l],
      g = n.tool_use_id;
    if (
      !(
        typeof c === "string" &&
        (c === Tr || hs(c)) &&
        !Dao(c) &&
        !(typeof g === "string" && Hq(g)) &&
        !Ug(e)
      )
    )
      return e;
    return fe(e, r, (T) => wo(T[l]).some((w) => (c === Tr ? w === c : hs(w))));
  }
  return e;
}
function fe(e, r, n) {
  let a = e.registrationsFor(r),
    p = a.filter(
      (m) =>
        !e
          .standingFor(
            r,
            a.filter((l) => l !== m),
          )
          .some(({ matcher: l, pattern: c }) => TY(l) && n(l, c)),
    );
  return e.hooks(r, p) ? B9n(e, p) : void 0;
}
function wo(e) {
  if (Array.isArray(e)) return e.flatMap(wo);
  return bTt(e) ? yIe(e).source.replace(/\\./g, " ").split(/\W+/) : [e];
}
function f_(e, r, { only: n, e: a, among: p, pinned: m, call: l } = {}) {
  let c = [],
    g = e === "ui.render" ? (a ?? m?.e ?? l) : void 0,
    x = Dz(g) ? g.plugin : void 0,
    w = p ?? Z().loadedModules;
  for (let y of w) {
    if (!(y.hooks(e) && y.name === (n ?? y.name) && $l(y))) continue;
    let P = ovn(y, e, r),
      M = P && aFo(P, e, g ?? l);
    if (!(M === void 0 || (m !== void 0 && xo(M, e, m)))) c.push(M);
  }
  if (x !== void 0) c.sort((y, O) => Number(y.name === x) - Number(O.name === x));
  if (a === void 0) return c;
  let h = c.findIndex((y) => hot(y, e, a));
  return h === -1 ? [] : c.slice(h);
}
var rvn = (e) => e.hooks("engine.create") || !1;
function Pe({ event: e, e: r, origin: n, only: a }) {
  let p = Z().loadedModules.filter(({ hopKey: m }) => m.askBack !== void 0 && m.died !== void 0);
  for (let m of p) if (m.hooks(e) || rvn(m)) m.hopKey.askBack?.();
  return p.length === 0
    ? []
    : ee(f_(e, n, { only: a }), e, r).flatMap((m) =>
        m.hopKey.died === void 0 ? [] : (m.hopKey.comesBack?.(J(m, e, r)) ?? []),
      );
}
function pe(e, r) {
  let n = [];
  for (let a of e) {
    if (!$l(a)) {
      t(
        `hooks module ${a.label}: judged under a policy text other than the one in force (during ${r}); passing on`,
      );
      continue;
    }
    let p = a.status();
    if (p.kind !== "live") {
      let m = p.kind === "retiring" || (p.kind === "unloaded" && p.retired),
        l = p.kind === "unloaded";
      t(
        `hooks module ${m ? `${a.label}: its environment was retired by a reload during ${r}` : l ? `${a.label}: its environment was unloaded (during ${r})` : `${a.label}: ${p.reason} (during ${r})`}; passing on`,
      );
      continue;
    }
    n.push(a);
  }
  return n;
}
function bo(e, r, n) {
  for (let a of e) {
    let { askBack: p } = a.hopKey;
    if (p !== void 0 && a.status().kind === "dead" && sFo(a, r, n))
      zc().hookFailed({
        plugin: a.name,
        environmentId: a.environmentId,
        event: r,
        reason: `${a.name}: it has not loaded again: ${p()}`,
        effect: tUa,
        hasOverrun: !1,
        skip: { kind: "threw", why: "it has not loaded again" },
      });
  }
}
function Fe(e, r, n) {
  return (bo(e, r, n), ee(pe(e, r), r, n));
}
var FHr = se(ko(), (e) => e.set(void 0));
var l0e = se(ko(), (e) => e.set(void 0));
var svn = se(ko(), (e) => e.set(void 0));
function hQi() {
  return s.CLAUDE_CODE_PLUGIN_DIR_WATCH ?? !ye();
}
function XHd() {
  return s.CLAUDE_CODE_PLUGIN_DIR_WATCH !== !1;
}
import { resolve as Ce } from "path";
function k1s(e) {
  let r = new Set((l0e.get() ?? []).map((a) => Ce(a))),
    n = new Set((svn.get() ?? []).map((a) => Ce(a)));
  return e.filter((a) => r.has(Ce(a)) || !n.has(Ce(a)));
}
import { resolve as Ho } from "path";
function v1s(e) {
  if (hQi()) return k1s(e);
  let r = new Set((l0e.get() ?? []).map((a) => Ho(a)));
  return s.CLAUDE_CODE_PLUGIN_DIR_WATCH === !1 ? [] : e.filter((a) => r.has(Ho(a)));
}
var E1s = () => [...Ok(), ...gP()];
var i3e = () => v1s(E1s()).length > 0;
var j9n = 1e4;
function jLt(e) {
  return e.length <= j9n ? e : `${ne(e, j9n)}\u2026`;
}
var Oo = 100;
function hte(e, r, n = "again", a) {
  let p = jLt(r),
    m = { plugin: e, text: p, ...(a !== void 0 && { agentNote: a }) },
    l = Z();
  if ((t(`[${e}] $.ui.log: ${p}`), l.uiLogSink)) {
    l.uiLogSink(m, n);
    return;
  }
  if (l.pendingUiLog.length < Oo) l.pendingUiLog = [...l.pendingUiLog, m];
}
function nse(e, r, n = "again") {
  if (i3e()) {
    hte(e, ne(r, aR), n);
    return;
  }
  t(`${e}: ${r}`, { level: "error" });
}
var De = se([], (e) => {
  e.length = 0;
});
function Re() {
  return gR() === "text" && s.CLAUDE_CODE_SESSION_KIND !== "bg";
}
function JHd() {
  let e = De.splice(0);
  if (!Re()) return;
  for (let r of e)
    zb(`${r}
`);
}
var Qe = se(new Set(), (e) => e.clear());
function WLt(e, r) {
  let n = Pw(e.source) === em;
  if (!ye() || !n) return;
  let a = As(`${e.name}: ${r}`).replaceAll(
    `
`,
    `
  `,
  );
  if (Qe.has(a)) return;
  if ((Qe.add(a), gR() === null)) {
    De.push(a);
    return;
  }
  if (Re())
    zb(`${a}
`);
}
var eo = (e, r) =>
  e.filter((n) => {
    let a = n.status();
    return a.kind === "dead" && a.reason === r;
  });
function lFo(e, r) {
  let a = e === "tool.call" || e === "tool.run" ? it(r, "tool") : void 0;
  if (typeof a !== "string") return;
  if (!Tw("tool").has(a)) return a;
  let p = it(r, "tool_use_id"),
    m = typeof p === "string" && Z().bareCalls.get(p);
  return m ? qze(m, a) : void 0;
}
function To() {
  let e,
    r,
    n = new Set();
  return {
    bind: (a) => {
      (e = a), (r = void 0);
      let p = [...n];
      if ((n.clear(), !a)) return;
      for (let m of p) m(a);
    },
    release: (a, p) => {
      if (e === a) (e = void 0), (r = p);
    },
    current: () => e,
    hostDenied: () => r,
    whenBound: (a) => (e ? a(e) : void n.add(a)),
  };
}
var got = se(To(), (e) => e.bind(void 0));
var sa = got.current;
function p_t(e, r) {
  let n = hg.serverKey(e);
  if (hg.hasRemoved(e, r)) return (sa()?.mcpTools?.() ?? []).filter((a) => mt(a, r)).every(W9n);
  return (
    n !== void 0 &&
    hg.list(e).some((a) => qze(n, a.name) === r || hg.nameOf(n, a.name) === r) &&
    (hg.bareHolder(r) !== n ||
      sa()
        ?.tools()
        .find((a) => a.name === r)?.mcpInfo?.serverName === n)
  );
}
function W9n({ mcpInfo: e }) {
  let r = e?.serverName ?? "";
  return hg.ownerOfKey(r, e?.scope) !== void 0;
}
function $e(e, r, n) {
  let a = lFo(r, n);
  return a !== void 0 && p_t(e, a);
}
var G9n = ({ name: e, method: r }) => `$.${e}.${r}`;
var gQi = (e) => Array.from(e).join(",") || "none";
var QHd = "the hooks worker was replaced; the plugin stays loaded for its .catch";
var v8t = (e) => e.map((r) => r.label).join(", ");
function dFo({ pluginName: e, pluginStorageId: r }) {
  return r.startsWith(`${e}@`) ? r : `${r}+${e}`;
}
var r1l = (e) => `next() result not cloneable: ${d(e)}`;
import { randomUUID as cn } from "crypto";
import { lstat as he, rmdir as hn } from "fs/promises";
import { basename as ke, dirname as xe } from "path";
import { createHash as Yr } from "crypto";
import {
  chmod as Xr,
  lstat as Jr,
  readdir as Zr,
  rm as no,
  utimes as Qr,
  writeFile as en,
} from "fs/promises";
import { dirname as Po, join as X, resolve as on } from "path";
async function zr(e) {
  let { McpbManifestSchema: r } = await import("/$bunfs/root/chunk-nhrrqgwn.js"),
    n = r.safeParse(e);
  if (!n.success) {
    let a = n.error.flatten(),
      p = [
        ...Object.entries(a.fieldErrors).map(([m, l]) => `${m}: ${l?.join(", ")}`),
        ...(a.formErrors || []),
      ]
        .filter(Boolean)
        .join("; ");
    throw new A(`Invalid manifest: ${p}`, "MCPB manifest schema validation failed");
  }
  return n.data;
}
async function Gr(e) {
  let r;
  try {
    r = te(e);
  } catch (n) {
    throw Error(`Invalid JSON in manifest.json: ${d(n)}`);
  }
  return zr(r);
}
async function oo(e) {
  let r = new TextDecoder().decode(e);
  return Gr(r);
}
import { homedir as qr } from "os";
import { join as de } from "path";
function Mo(e) {
  let r = e?.platform ?? E(),
    n = e?.homedir ?? qr(),
    a = e?.env ?? process.env,
    p = {
      HOME: n,
      DESKTOP: de(n, "Desktop"),
      DOCUMENTS: de(n, "Documents"),
      DOWNLOADS: de(n, "Downloads"),
    };
  switch (r) {
    case "windows": {
      let m = a.USERPROFILE || n;
      return {
        HOME: n,
        DESKTOP: de(m, "Desktop"),
        DOCUMENTS: de(m, "Documents"),
        DOWNLOADS: de(m, "Downloads"),
      };
    }
    case "linux":
    case "wsl":
      return {
        HOME: n,
        DESKTOP: a.XDG_DESKTOP_DIR || p.DESKTOP,
        DOCUMENTS: a.XDG_DOCUMENTS_DIR || p.DOCUMENTS,
        DOWNLOADS: a.XDG_DOWNLOAD_DIR || p.DOWNLOADS,
      };
    case "macos":
    default: {
      if (r === "unknown") t("Unknown platform detected, using default paths");
      return p;
    }
  }
}
var tn = f(() =>
  u({
    source: o(),
    contentHash: o().regex(/^[0-9a-f]{64}$/),
    extractedPath: o(),
    cachedAt: o(),
    lastChecked: o(),
    sourceIdentity: o().optional(),
    pluginIds: I(o()).optional(),
  }),
);
function o$(e) {
  return e.endsWith(".mcpb") || e.endsWith(".dxt");
}
function so(e) {
  return e.startsWith("http://") || e.startsWith("https://");
}
function cFo(e) {
  return o$(e) && !so(e);
}
function Fo(e) {
  return Yr("sha256").update(e).digest("hex");
}
function io(e, r) {
  return X(e, r.substring(0, 20));
}
async function rn() {
  return mN() ? X(await A8t(), "mcpb") : wPe();
}
async function Co(e, r, n) {
  let { birthtimeMs: a } = await re().stat(r),
    p = Fo([on(r), Math.floor(a), n].join("\x00")).substring(0, 16);
  return Do(X(e, `${p}.metadata.json`));
}
function Do(e) {
  return S_t(e, () => tn().nullable(), { defaultValue: null, indent: 2 });
}
async function Ro(e) {
  let { ino: r, size: n, mtimeMs: a, ctimeMs: p } = await re().stat(e);
  return [r, n, a, p].join(":");
}
var to = se(new Set(), (e) => e.clear());
async function Le(e) {
  let r = new Date();
  to.add(e);
  try {
    return (await Qr(e, r, r), !0);
  } catch (n) {
    if (dn(n)) return (to.delete(e), !1);
    return (t(`Could not mark ${e} as used: ${d(n)}`), !0);
  }
}
async function s1l() {
  await Promise.all([...to].map(Le));
}
function ao(e) {
  return Le(X(e, "manifest.json"));
}
function $o(e, r) {
  return `${e}/${r}`;
}
async function yot(e, r, n) {
  try {
    let a = Wce(e).mcpServers?.[r],
      p = (await Vo().readAsync(n))?.pluginSecrets?.[$o(e, r)];
    if (!a && !p) return null;
    return (t(`Loaded user config for ${e}/${r} (settings + secureStorage)`), { ...a, ...p });
  } catch (a) {
    return (t(`Failed to load user config for ${e}/${r}: ${a}`, { level: "error" }), null);
  }
}
async function ivn(e, r, n, a, p, m) {
  try {
    let l = {},
      c = {};
    for (let [M, v] of Object.entries(n))
      if (a[M]?.sensitive === !0) c[M] = String(v);
      else l[M] = v;
    let g = new Set(Object.keys(c)),
      x = new Set(Object.keys(l)),
      T = $o(e, r),
      w = 0,
      h = await Vo().mutate((M) => {
        let v = M.pluginSecrets?.[T],
          F = v ? DD(v, (D, R) => !x.has(R)) : void 0;
        if (
          ((w = F && v ? Object.keys(v).length - Object.keys(F).length : 0),
          Object.keys(c).length === 0 && w === 0)
        )
          return M;
        return { ...M, pluginSecrets: { ...M.pluginSecrets, [T]: { ...F, ...c } } };
      }, m);
    if (!h.success) throw Error(`Failed to save sensitive config to secure storage for ${T}`);
    if (h.warning) t(`Server secrets save warning: ${h.warning}`, { level: "warn" });
    if (w > 0)
      t(
        `saveMcpServerUserConfig: scrubbed ${w} stale non-sensitive key(s) from secureStorage for ${T}`,
      );
    let y = lc("userSettings")?.pluginConfigs,
      O = {},
      P = 0;
    for (let M of Xke(e)) {
      let v = Object.keys(y?.[M]?.mcpServers?.[r] ?? {}).filter((R) => g.has(R)),
        F = Object.fromEntries(v.map((R) => [R, void 0])),
        D = M === e ? l : {};
      if (Object.keys(D).length > 0 || v.length > 0)
        (O[M] = { mcpServers: { [r]: { ...D, ...F } } }), (P += v.length);
    }
    if (Object.keys(O).length > 0) {
      let M = await pr("userSettings", { pluginConfigs: O }, void 0, p);
      if (M.error) throw M.error;
      if (P > 0)
        t(
          `saveMcpServerUserConfig: scrubbed ${P} plaintext sensitive key(s) from settings.json for ${e}/${r}`,
        );
    }
    t(
      `Saved user config for ${e}/${r} (${Object.keys(l).length} non-sensitive, ${Object.keys(c).length} sensitive)`,
    );
  } catch (l) {
    let c = H(l);
    throw (
      t(`Failed to save user config for ${e}/${r}: ${c.message}`, { level: "error" }),
      Error(`Failed to save user configuration for ${e}/${r}: ${c.message}`)
    );
  }
}
function ose(e, r) {
  let n = [];
  for (let [a, p] of Object.entries(r)) {
    let m = Mr(e, a);
    if (p.required && (m === void 0 || m === "")) {
      n.push(`${p.title || a} is required but not provided`);
      continue;
    }
    if (m === void 0 || m === "") continue;
    if (p.type === "string") {
      if (Array.isArray(m)) {
        if (!p.multiple) n.push(`${p.title || a} must be a string, not an array`);
        else if (!m.every((l) => typeof l === "string"))
          n.push(`${p.title || a} must be an array of strings`);
      } else if (typeof m !== "string") n.push(`${p.title || a} must be a string`);
      else if (p.options !== void 0 && !p.options.includes(m))
        n.push(`${p.title || a} must be one of: ${p.options.join(", ")}`);
    } else if (p.type === "number" && typeof m !== "number")
      n.push(`${p.title || a} must be a number`);
    else if (p.type === "boolean" && typeof m !== "boolean")
      n.push(`${p.title || a} must be a boolean`);
    else if ((p.type === "file" || p.type === "directory") && typeof m !== "string")
      n.push(`${p.title || a} must be a path string`);
    if (p.type === "number" && typeof m === "number") {
      if (p.min !== void 0 && m < p.min) n.push(`${p.title || a} must be at least ${p.min}`);
      if (p.max !== void 0 && m > p.max) n.push(`${p.title || a} must be at most ${p.max}`);
    }
  }
  return { valid: n.length === 0, errors: n };
}
async function Ae(e, r, n = {}) {
  let { getMcpConfigForManifest: a } = await import("/$bunfs/root/chunk-nhrrqgwn.js"),
    p = await a({
      manifest: e,
      extensionPath: r,
      systemDirs: Mo(),
      userConfig: n,
      pathSeparator: "/",
    });
  if (!p) {
    let l = Ze(
      Error(`Failed to generate MCP server configuration from manifest "${e.name}"`),
      "MCPB manifest: failed to generate MCP server configuration",
    );
    throw (i(l), l);
  }
  let m = tro(e.server.mcp_config, p);
  return { ...p, ...(m && { configuredCommand: m }) };
}
function Ao(e, r) {
  let n = e.pluginIds ?? [];
  return n.includes(r) ? e : { ...e, pluginIds: [...n, r] };
}
async function nn(e, r, n, a) {
  try {
    let p = await Co(e, r, n),
      m = await p.read();
    if (!m) return null;
    let l = Ao(m, a);
    if (l !== m)
      await p.write(l).catch((c) => {
        t(`Failed to note ${a} in MCPB cache metadata: ${c}`);
      });
    return (await Le(p.path()), l);
  } catch (p) {
    return (t(`Failed to load MCPB cache metadata: ${p}`, { level: "error" }), null);
  }
}
async function sn(e, r, n, a) {
  await re().mkdir(e);
  let p = await Co(e, r, a.source),
    m = await p.read().catch(() => null);
  await p.write(Ao({ ...a, pluginIds: m?.pluginIds }, n)), await Le(p.path());
}
async function an(e, r) {
  let n = Ng(e);
  if ((t(`Downloading MCPB from ${n}`), r)) r(`Downloading ${n}...`);
  let a = performance.now(),
    p = !1;
  try {
    let l = await (SZ(e) ? eQ.get : ec.get)(e, {
        timeout: 120000,
        responseType: "arraybuffer",
        maxRedirects: 5,
        ...FT(e),
        onDownloadProgress: (g) => {
          if (g.total && r) {
            let x = Math.round((g.loaded / g.total) * 100);
            r(`Downloading... ${x}%`);
          }
        },
      }),
      c = new Uint8Array(l.data);
    if (
      (_K("mcpb", e, "success", performance.now() - a),
      (p = !0),
      t(`Downloaded ${c.length} bytes`),
      r)
    )
      r("Download complete");
    return c;
  } catch (m) {
    if (!p) _K("mcpb", e, "failure", performance.now() - a, zbe(m));
    let l = Ly(RJe(d(m), e, n)),
      c = Error(`Failed to download MCPB file from ${n}: ${l}`);
    throw (t(`Failed to download MCPB file from ${n}: ${l}`, { level: "error" }), c);
  }
}
async function ro(e, r, n, a) {
  if (a) a("Extracting files...");
  await re().mkdir(r);
  let p = 0,
    m = Object.entries(e)
      .filter(([c]) => !c.endsWith("/"))
      .sort(([c], [g]) => Number(c === "manifest.json") - Number(g === "manifest.json")),
    l = m.length;
  for (let [c, g] of m) {
    let x = X(r, c),
      T = Po(x),
      w =
        c.endsWith(".json") ||
        c.endsWith(".js") ||
        c.endsWith(".ts") ||
        c.endsWith(".txt") ||
        c.endsWith(".md") ||
        c.endsWith(".yml") ||
        c.endsWith(".yaml"),
      h = Buffer.from(w ? new TextDecoder().decode(g) : g),
      y = await Jr(x).catch(() => {
        return;
      });
    if (!y?.isFile() || y.size !== h.length) {
      if (
        (await no(x, { recursive: !0, force: !0 }),
        await re().mkdir(T),
        await en(x, h),
        p++,
        a && p % 10 === 0)
      )
        a(`Extracted ${p}/${l} files`);
    }
    let O = n[c];
    if (O && O & 73) await Xr(x, O & ZSt).catch(() => {});
  }
  if ((t(`Extracted ${p} files to ${r}`), a)) a(`Extraction complete (${p} files)`);
  return p;
}
async function vo(...e) {
  if ((await ro(...e)) > 0) await ro(...e);
}
async function fn(e, r, n, a) {
  if (await ao(r)) {
    await vo(e, r, n, a);
    return;
  }
  let p = X(Po(r), uqo());
  try {
    await ro(e, p, n, a), await R_e(p, r);
  } catch (m) {
    t(`Extracting MCPB in place: ${d(m)}`), await vo(e, r, n, a);
  } finally {
    await no(p, { recursive: !0, force: !0 }).catch(() => {});
  }
}
async function pn(e, r, n, a) {
  let p = await nn(a, r, e, n);
  if (!p) return null;
  let m = io(a, p.contentHash);
  if (!(await ao(m))) return null;
  let l = { ...p, extractedPath: m };
  if (so(e)) return l;
  return (await Ro(X(r, e)).catch(() => null)) === l.sourceIdentity ? l : null;
}
async function i1l(e) {
  try {
    if (mN() || Usd()) return;
    let r = wPe();
    if (!(await bK(r))) return;
    let n = (c) => c.filter((g) => g !== e),
      a = [],
      p = [],
      m = new Set(),
      l = new Set();
    for (let c of await Zr(r, { withFileTypes: !0 })) {
      if (!/^[0-9a-f]{16}\.metadata\.json$/.test(c.name)) continue;
      let g = Do(X(r, c.name));
      if (!(await uP(r, c)).isFile) {
        t(
          `Not removing the extracted MCPB files of ${e}, which stay until the age sweep: ${g.path()} is not a regular file`,
          { level: "error" },
        );
        return;
      }
      let x = await g.read();
      if (!x) continue;
      let T = io(r, x.contentHash),
        w = x.pluginIds ?? [],
        h = n(w);
      if (w.length > 0 && h.length === 0) {
        a.push(g.path()), m.add(T);
        continue;
      }
      if ((l.add(T), h.length < w.length)) p.push(g);
    }
    for (let c of p) {
      let g = await c.read();
      if (g) await c.write({ ...g, pluginIds: n(g.pluginIds ?? []) });
    }
    for (let c of m) {
      if (l.has(c)) continue;
      let g = X(r, uqo());
      try {
        await R_e(c, g), await cl(g);
      } catch (x) {
        if (!dn(x))
          t(`Failed to remove extracted MCPB ${c}, by way of ${g}: ${d(x)}`, { level: "error" });
      }
    }
    await Promise.all(a.map((c) => no(c, { force: !0 })));
  } catch (r) {
    if (!dn(r)) t(`Failed to remove the extracted MCPB files of ${e}: ${d(r)}`, { level: "error" });
  }
}
async function m_t(e, r, n, a, p, m, l, c) {
  let g = Ng(e),
    x = re(),
    T = await rn();
  await x.mkdir(T), t(`Loading MCPB from source: ${g}`);
  let w = await pn(e, r, n, T);
  if (w) {
    t(`Using cached MCPB from ${w.extractedPath} (hash: ${w.contentHash})`);
    let L = X(w.extractedPath, "manifest.json"),
      V;
    try {
      V = await x.readFile(L, { encoding: "utf-8" });
    } catch (N) {
      if (q(N)) {
        let j = Error(`Cached manifest not found: ${L}`);
        throw (i(j), j);
      }
      throw N;
    }
    let _ = new TextEncoder().encode(V),
      U = await oo(_);
    if (U.user_config && Object.keys(U.user_config).length > 0) {
      let N = U.name,
        j = await yot(n, N, c),
        W = p || j || {},
        z = ose(W, U.user_config);
      if (m || !z.valid)
        return {
          status: "needs-config",
          manifest: U,
          extractedPath: w.extractedPath,
          configSchema: U.user_config,
          existingConfig: j || {},
          validationErrors: z.valid ? [] : z.errors,
        };
      if (p) await ivn(n, N, p, U.user_config ?? {}, l, c);
      let G = await Ae(U, w.extractedPath, W);
      return { manifest: U, mcpConfig: G, extractedPath: w.extractedPath };
    }
    let Y = await Ae(U, w.extractedPath);
    return { manifest: U, mcpConfig: Y, extractedPath: w.extractedPath };
  }
  let h, y;
  if (so(e)) h = await an(e, a);
  else {
    let L = X(r, e);
    if (a) a(`Loading ${g}...`);
    try {
      (y = await Ro(L).catch(() => {
        return;
      })),
        (h = await x.readFileBytes(L));
    } catch (V) {
      let _ = X(r, g);
      if (q(V)) {
        let U = Error(`MCPB file not found: ${_}`);
        throw (t(`MCPB file not found: ${_}`, { level: "error" }), U);
      }
      throw L === _ ? V : new A(RJe(d(V), L, _), "MCPB local file read failed");
    }
  }
  let O = Fo(h);
  if ((t(`MCPB content hash: ${O}`), a)) a("Extracting MCPB archive...");
  let P = await QSt(Buffer.from(h)),
    M = ewt(h),
    v = P["manifest.json"];
  if (!v) {
    let L = Error("No manifest.json found in MCPB file");
    throw (t(`No manifest.json found in MCPB file: ${g}`, { level: "error" }), L);
  }
  let F = await oo(v);
  if ((t(`MCPB manifest: ${F.name} v${F.version} by ${F.author.name}`), !F.server)) {
    let L = Ze(
      Error(`MCPB manifest for "${F.name}" does not define a server configuration`),
      "MCPB manifest does not define a server configuration",
    );
    throw (i(L), L);
  }
  let D = io(T, O);
  if (
    (await fn(P, D, M, a),
    await ao(D),
    await sn(T, r, n, {
      source: e,
      contentHash: O,
      extractedPath: D,
      cachedAt: new Date().toISOString(),
      lastChecked: new Date().toISOString(),
      sourceIdentity: y,
    }).catch((L) => {
      t(`Failed to save MCPB cache metadata: ${L}`, { level: "error" });
    }),
    F.user_config && Object.keys(F.user_config).length > 0)
  ) {
    let L = F.name,
      V = await yot(n, L, c),
      _ = p || V || {},
      U = ose(_, F.user_config);
    if (m || !U.valid)
      return {
        status: "needs-config",
        manifest: F,
        extractedPath: D,
        configSchema: F.user_config,
        existingConfig: V || {},
        validationErrors: U.valid ? [] : U.errors,
      };
    if (p) await ivn(n, L, p, F.user_config ?? {}, l, c);
    if (a) a("Generating MCP server configuration...");
    let Y = await Ae(F, D, _);
    return { manifest: F, mcpConfig: Y, extractedPath: D };
  }
  if (a) a("Generating MCP server configuration...");
  let R = await Ae(F, D);
  return (
    t(`Successfully loaded MCPB: ${F.name} (extracted to ${D})`),
    { manifest: F, mcpConfig: R, extractedPath: D }
  );
}
import { randomBytes as mn } from "crypto";
import { lstat as un, mkdir as _o, readdir as Ne, rmdir as _e, writeFile as ln } from "fs/promises";
import { basename as Lo, join as Q } from "path";
var No = /^left-behind\.([a-zA-Z0-9_-]+)\.txt$/;
function T1s() {
  return Q(wc(), "data", ".set-aside");
}
function yQi(e) {
  let r = /^(\d{4}-\d{2}-\d{2})T(\d{2})-(\d{2})-(\d{2})Z\.[0-9a-f]{12}$/.exec(e);
  if (r === null) return;
  let n = Date.parse(`${r[1]}T${r[2]}:${r[3]}:${r[4]}Z`);
  return Number.isNaN(n) ? void 0 : n;
}
function _Qi() {
  return `${new Date()
    .toISOString()
    .replace(/\.\d{3}Z$/, "Z")
    .replace(/:/g, "-")}.${mn(6).toString("hex")}`;
}
var fo = ".set-aside/";
function mo(e, r) {
  return `${fo}${e}/${r}`;
}
function avn(e) {
  if (!e.startsWith(fo)) return;
  let r = e.indexOf("/", fo.length);
  return r === -1 ? void 0 : e.slice(r + 1);
}
async function po(e) {
  try {
    return (await un(e)).isDirectory() && !(await FH(e));
  } catch {
    return !1;
  }
}
async function jo(e, r) {
  let n;
  try {
    (n = await Ne(e)), await _o(r, { recursive: !0 });
  } catch (p) {
    return (
      t(`Plugin data folder ${e} could not be set aside entry by entry: ${d(p)}`, {
        level: "warn",
      }),
      !1
    );
  }
  let a = !0;
  for (let p of n) {
    let m = Q(e, p),
      l = Q(r, p);
    try {
      await Pa(m, l);
    } catch (c) {
      if (!q(c)) a = (await po(m)) && (await jo(m, l)) && a;
    }
  }
  if (!a)
    return (
      await _e(r).catch(() => {
        return;
      }),
      !1
    );
  try {
    return (await _e(e), !0);
  } catch {
    return !1;
  }
}
async function SQi(e) {
  if (await po(e))
    try {
      return (await _e(e), "absent");
    } catch (a) {
      if (q(a)) return "absent";
    }
  let r = Q(T1s(), _Qi()),
    n = Q(r, Lo(e));
  try {
    await _o(r, { recursive: !0 });
  } catch (a) {
    return (
      t(`Plugin data folder ${e} stays: ${r} could not be made: ${d(a)}`, { level: "warn" }),
      "failed"
    );
  }
  try {
    return (await R_e(e, n), "moved");
  } catch (a) {
    t(`Plugin data folder ${e} did not move to ${n} as a whole: ${d(a)}`, { level: "warn" });
  }
  if ((await wb(e)) === "gone")
    return (
      await _e(r).catch(() => {
        return;
      }),
      "absent"
    );
  if ((await po(e)) && (await jo(e, n))) return "moved";
  return (
    await ln(Q(r, `left-behind.${Lo(e)}.txt`), "").catch((a) => {
      t(`Could not note in ${r} that ${e} stayed: ${d(a)}`, { level: "warn" });
    }),
    "failed"
  );
}
async function a1l() {
  let e = T1s(),
    r = [],
    n = new Set(),
    a;
  try {
    a = await Ne(e);
  } catch {
    return { holders: [], leftBehind: [] };
  }
  for (let p of a.sort()) {
    if (yQi(p) === void 0) continue;
    let m = Q(e, p),
      l = await Ne(m).catch(() => []);
    if (l.some((c) => !No.test(c))) r.push(m);
    for (let c of l) {
      let g = No.exec(c)?.[1];
      if (g !== void 0) {
        let x = Q(wc(), "data", g);
        if ((await Ne(x).catch(() => [])).length > 0) n.add(x);
      }
    }
  }
  return { holders: r, leftBehind: [...n] };
}
function ff(e) {
  return e.source;
}
function lvn(e, r) {
  return e.find((n) => n.repository === r || n.source === r);
}
function nj(e, r) {
  if (vae()) return Promise.resolve({});
  let { optionValues: n } = Z(),
    a = n.get(e);
  if (a !== void 0) return a;
  let p = wQi(e, r);
  return (
    n.set(e, p),
    p.catch(() => {
      if (n.get(e) === p) n.delete(e);
    }),
    p
  );
}
async function wQi(e, r, n) {
  let a = { ...Wce(e).options, ...n },
    p = (await Vo().readAsync(r))?.pluginSecrets,
    m = [...uU(e).toReversed(), e].reduce((l, c) => ({ ...l, ...p?.[c] }), {});
  return { ...a, ...m };
}
function ebe() {
  Z().optionValues.clear();
}
async function _ot(e, r, n, a, p) {
  let m = {},
    l = {};
  for (let [h, y] of Object.entries(r))
    if (n[h]?.sensitive === !0) l[h] = String(y);
    else m[h] = y;
  let c = new Set(Object.keys(l)),
    g = new Set(Object.keys(m)),
    x = await Vo().mutate((h) => {
      let y = kro(h.pluginSecrets, e),
        O =
          y.replaced.length === 0
            ? h.pluginSecrets?.[y.written]
            : [...y.replaced.toReversed(), y.written].reduce(
                (v, F) => ({ ...v, ...h.pluginSecrets?.[F] }),
                {},
              ),
        P = O ? DD(O, (v, F) => !g.has(F)) : void 0,
        M = P && O && Object.keys(P).length !== Object.keys(O).length;
      if (Object.keys(l).length === 0 && !M && y.replaced.length === 0) return h;
      return {
        ...h,
        pluginSecrets: {
          ...DD(h.pluginSecrets ?? {}, (v, F) => !y.replaced.includes(F)),
          [y.written]: { ...P, ...l },
        },
      };
    }, p);
  if (!x.success) {
    let h = Error(`Failed to save sensitive plugin options for ${e} to secure storage`);
    throw (t(h.message, { level: "error" }), h);
  }
  if (x.warning) t(`Plugin secrets save warning: ${x.warning}`, { level: "warn" });
  let T = lc("userSettings")?.pluginConfigs,
    w = {};
  for (let h of Xke(e)) {
    let y = Object.keys(T?.[h]?.options ?? {}).filter((M) => c.has(M)),
      O = Object.fromEntries(y.map((M) => [M, void 0])),
      P = h === e ? m : {};
    if (Object.keys(P).length > 0 || y.length > 0) w[h] = { options: { ...P, ...O } };
  }
  if (Object.keys(w).length > 0) {
    let h = await pr("userSettings", { pluginConfigs: yn(T, e, w) }, void 0, a);
    if (h.error)
      throw (
        t(`Failed to save plugin options for ${e} to settings.json: ${d(h.error)}`, {
          level: "error",
        }),
        Error(`Failed to save plugin options for ${e}: ${h.error.message}`)
      );
  }
  ebe();
}
async function l1l(e) {
  let r = [],
    n = new Set();
  Bo();
  let a = lc("userSettings");
  if (a === null || a === void 0) {
    let p = En("userSettings");
    if (p !== void 0 && (await wb(p)) !== "gone") r.push("settings_unreadable");
  }
  for (let p of Object.keys(a?.pluginConfigs ?? {})) if (avn(p) === void 0) n.add(p);
  try {
    let p = Vo(),
      m = p.readAsyncStrict
        ? await p.readAsyncStrict(e, { inaccessibleAs: "failure" })
        : await p.readAsync(e);
    if (m === _i) r.push("secrets_unreadable");
    else
      for (let l of Object.keys(m?.pluginSecrets ?? {})) {
        if (avn(l) !== void 0) continue;
        let c = l.indexOf("/");
        n.add(c === -1 ? l : l.slice(0, c));
      }
  } catch {
    r.push("secrets_unreadable");
  }
  return { ids: [...n], unreadable: r };
}
async function Uo(e) {
  Bo();
  let r = lc("userSettings");
  if (r !== null && r !== void 0) return r;
  let n = En("userSettings");
  if (n === void 0 || (await wb(n)) === "gone") return;
  return (
    t(
      `deletePluginOptions: the user settings file (${n}) is there and could not be read, so options of ${e} may remain in it`,
      { level: "warn" },
    ),
    "unreadable"
  );
}
async function $Hr(e, r, n, a, p) {
  let m = !0,
    l = await Uo(e);
  if (l === "unreadable") (m = !1), a?.push("settings_unreadable");
  let c = l === "unreadable" ? void 0 : l,
    g = Xke(e).filter((w) => c?.pluginConfigs?.[w] !== void 0);
  if (g.length > 0) {
    let w = Object.fromEntries(g.map((O) => [O, void 0])),
      h = p,
      { error: y } =
        h === void 0
          ? await pr("userSettings", { pluginConfigs: w }, void 0, r)
          : await ld(
              "userSettings",
              (O) => ({
                pluginConfigs: {
                  ...w,
                  ...Object.fromEntries(
                    g.flatMap((P) => {
                      let M = O?.pluginConfigs?.[P];
                      return M === void 0 ? [] : [[mo(h, P), M]];
                    }),
                  ),
                },
              }),
              void 0,
              r,
            );
    if (y)
      t(`deletePluginOptions: failed to clear settings.pluginConfigs[${e}]: ${y.message}`, {
        level: "warn",
      }),
        (m = !1),
        a?.push("settings_write_failed");
    else {
      let O = await Uo(e);
      if (O === "unreadable") (m = !1), a?.push("settings_unreadable");
      let P = O === "unreadable" ? void 0 : O?.pluginConfigs;
      if (g.some((M) => P?.[M] !== void 0))
        t(
          `deletePluginOptions: settings.pluginConfigs[${e}] still reads back after a write that reported no error`,
          { level: "warn" },
        ),
          (m = !1),
          a?.push("settings_remain");
    }
  }
  let x = [e, ...uU(e)],
    T = (w) => x.some((h) => w === h || w.startsWith(`${h}/`));
  try {
    let w = Vo();
    if (
      !(
        await w.mutate((y) => {
          if (!y.pluginSecrets) return y;
          let O = Object.entries(y.pluginSecrets).filter(([v]) => !T(v));
          if (O.length === Object.keys(y.pluginSecrets).length) return y;
          let P =
              p === void 0
                ? []
                : Object.entries(y.pluginSecrets)
                    .filter(([v]) => T(v))
                    .map(([v, F]) => [mo(p, v), F]),
            M = [...O, ...P];
          return { ...y, pluginSecrets: M.length > 0 ? Object.fromEntries(M) : void 0 };
        }, n)
      ).success
    )
      t(`deletePluginOptions: failed to clear pluginSecrets for ${e} from keychain`, {
        level: "warn",
      }),
        (m = !1),
        a?.push("secrets_write_failed");
    else {
      let y = w.readAsyncStrict
        ? await w.readAsyncStrict(n, { inaccessibleAs: "failure" })
        : await w.readAsync(n);
      if (y === _i || Object.keys(y?.pluginSecrets ?? {}).some(T))
        t(
          `deletePluginOptions: after the delete, secure storage could not be read or still holds pluginSecrets for ${e}`,
          { level: "warn" },
        ),
          (m = !1),
          a?.push(y === _i ? "secrets_unreadable" : "secrets_remain");
    }
  } catch (w) {
    t(`deletePluginOptions: storage lock unavailable for ${e}: ${d(w)}`, { level: "warn" }),
      (m = !1),
      a?.push("secrets_write_failed");
  }
  return (ebe(), m);
}
async function bQi(e, r, n, a, p) {
  {
    let m = !0,
      l = !1,
      { error: c } = await ld(
        "userSettings",
        (M) => {
          let v = M?.pluginConfigs?.[e];
          if (v === void 0) return null;
          if (M?.pluginConfigs?.[r] !== void 0) return ((l = !0), null);
          return { pluginConfigs: { [r]: v } };
        },
        void 0,
        a,
      );
    if (c)
      (m = !1),
        t(`copyPluginOptions: failed to copy settings.pluginConfigs[${e}]: ${c.message}`, {
          level: "warn",
        });
    if (!m)
      return (
        t(`copyPluginOptions: the settings write failed, so the secrets of ${e} were not copied`, {
          level: "warn",
        }),
        ebe(),
        {
          optionsCarried: m,
          secretsCarried: !1,
          oldDataDirDisposable: !1,
          dataDirCopied: !1,
          targetHadOwn: l,
        }
      );
    let g = !0;
    try {
      if (
        !(
          await Vo().mutate((v) => {
            if (!v.pluginSecrets) return v;
            let F = {};
            for (let [D, R] of Object.entries(v.pluginSecrets)) {
              let L = Wo(D, e, r);
              if (L === void 0) continue;
              if (v.pluginSecrets[L] === void 0) F[L] = R;
              else l = !0;
            }
            return Object.keys(F).length === 0
              ? v
              : { ...v, pluginSecrets: { ...v.pluginSecrets, ...F } };
          }, p)
        ).success
      )
        (g = !1), t(`copyPluginOptions: failed to copy pluginSecrets for ${e}`, { level: "warn" });
    } catch {
      (g = !1), t(`copyPluginOptions: secure storage unavailable for ${e}`, { level: "warn" });
    }
    if (!m || !g)
      return (
        ebe(),
        {
          optionsCarried: m,
          secretsCarried: g,
          oldDataDirDisposable: !1,
          dataDirCopied: !1,
          targetHadOwn: l,
        }
      );
    let x = Gw(e),
      T = Gw(r),
      w = `${T}.switching-${process.pid}`,
      h = !1,
      y = !1,
      O,
      P;
    try {
      let M = await wb(x);
      if (M === "gone") h = !0;
      else if (M === "unreadable")
        (O = "copy-failed"),
          t(
            `copyPluginOptions: the data directory of ${e} could not be examined; it is kept and was not copied`,
            { level: "warn" },
          );
      else if (!(P = await he(x, { bigint: !0 })).isDirectory() || !(await YZ(xe(x), ke(x))))
        (O = "copy-failed"),
          t(
            `copyPluginOptions: the data directory of ${e} is not a real directory; it is kept and was not copied`,
            { level: "warn" },
          );
      else {
        let v = await hn(T).then(
          () => {
            return;
          },
          (F) => (q(F) ? void 0 : b(F)),
        );
        if (v === void 0) {
          await cl(w);
          let F = await YZ(xe(x), ke(x)),
            D = await he(x, { bigint: !0 });
          if (!F || !D.isDirectory() || D.dev !== P?.dev || D.ino !== P?.ino)
            throw Error("the old data directory is not the real directory first seen");
          await n(x, w, x, w, x, !0, new Set(), void 0, !1, !0);
          let R = await he(x, { bigint: !0 });
          if (!R.isDirectory() || !(await YZ(xe(x), ke(x))) || R.dev !== D.dev || R.ino !== D.ino)
            throw Error("the old data directory changed during the copy");
          if (!(await he(w)).isDirectory() || !(await YZ(xe(w), ke(w))))
            throw Error("the staging folder is not a real directory");
          if ((await Pa(w, T), !(await he(T)).isDirectory() || !(await YZ(xe(T), ke(T)))))
            throw (
              await dC(T).catch(() => {}),
              Error("what stands at the target after the move is not a real directory")
            );
          (h = !0), (y = !0);
        } else
          O =
            v === "ENOTEMPTY" || v === "EEXIST" || v === "ENOTDIR"
              ? "target-had-own"
              : "copy-failed";
      }
    } catch (M) {
      (O = "copy-failed"),
        t(`copyPluginOptions: failed to copy the data directory of ${e}: ${d(M)}`, {
          level: "warn",
        }),
        await cl(w).catch(() => {});
    }
    return (
      ebe(),
      {
        optionsCarried: m,
        secretsCarried: g,
        oldDataDirDisposable: h,
        dataDirCopied: y,
        dataDirKeptReason: O,
        targetHadOwn: l,
      }
    );
  }
  return {
    optionsCarried: !1,
    secretsCarried: !1,
    oldDataDirDisposable: !1,
    dataDirCopied: !1,
    targetHadOwn: !1,
  };
}
function Wo(e, r, n) {
  {
    let a = `${r}/`;
    return e === r ? n : e.startsWith(a) ? `${n}/${e.slice(a.length)}` : void 0;
  }
  return;
}
async function kQi(e, r) {
  {
    let n = lc("userSettings")?.pluginConfigs;
    if (n?.[e] !== void 0 && n[r] !== void 0) return !0;
    try {
      let a = (await Vo().readAsync())?.pluginSecrets ?? {};
      return Object.keys(a).some((p) => {
        let m = Wo(p, e, r);
        return m !== void 0 && a[m] !== void 0;
      });
    } catch {
      return (
        t(
          `wouldTargetKeepOwnPluginOptions: secure storage could not be read (switch from ${e}), so the answer is 'unknown'`,
          { level: "warn" },
        ),
        "unknown"
      );
    }
  }
  return !1;
}
async function h_t(e, r) {
  let n = e.manifest.userConfig;
  if (!n || Object.keys(n).length === 0) return {};
  let a = await nj(ff(e), r),
    p = {};
  for (let [m, l] of Object.entries(n)) {
    let c = Mr(a, m);
    if (c === void 0 || c === "" || (l.sensitive !== !0 && !ose({ [m]: c }, { [m]: l }).valid))
      p[m] = l;
  }
  return p;
}
function vQi(e, r) {
  let n = e?.options;
  return n !== void 0 && !(typeof r === "string" && n.includes(r));
}
function g_t(e, r) {
  let n = {};
  for (let [p, m] of Object.entries(r)) {
    if (m.required && m.default === void 0) continue;
    n[p] = m.default ?? "";
  }
  let a = DD(e, (p, m) => {
    let l = r[m]?.options;
    if (l === void 0 || !vQi(r[m], p)) return !0;
    return (
      t(`plugin option ${m} holds a value that is not one of ${l.join(", ")}; it reads as unset`, {
        level: "warn",
      }),
      !1
    );
  });
  return { ...n, ...a };
}
function Sot(e, r, n = (a) => a) {
  let a = (m) => n(m),
    p = e.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, () => a(r.path));
  if (r.projectDir !== null)
    p = p.replace(/\$\{CLAUDE_PROJECT_DIR\}/g, () => {
      let m = wpi();
      if (m === null) throw new Vz();
      return a(m);
    });
  if (r.source) {
    let { source: m, dataDir: l, ownDataDir: c = S9e } = r;
    p = p.replace(/\$\{CLAUDE_PLUGIN_DATA\}/g, () => {
      let g = zo({ source: m, dataDir: l }, c);
      if (g === null) throw new uo();
      return a(g);
    });
  }
  return p;
}
function A1s(e, r, n) {
  let a = new Map(),
    p = Sot(e, r, (l) => {
      let c = cn();
      return (a.set(c, l), c);
    }),
    m = n(p);
  for (let [l, c] of a) m = m.replace(l, () => c);
  return m;
}
class uo extends Error {
  name = "PluginDataDirUnknownError";
  constructor() {
    super(
      "CLAUDE_PLUGIN_DATA cannot be filled in: the plugin is on another machine, and its data folder there did not come with it",
    );
  }
}
function d1l(e, r) {
  if (r.dataDir !== null) return !1;
  try {
    return (Sot(e, { ...r, projectDir: null }), !1);
  } catch (n) {
    return n instanceof uo;
  }
}
function zo(e, r) {
  return e.dataDir === void 0 ? r(e.source) : e.dataDir;
}
var Ko = "${CLAUDE_";
function c1l(e, r, n = "") {
  let a = e.split(Ko).length - 1;
  if (a === 0) return 0;
  let p = wpi();
  return r.path.includes(Ko) || p?.includes("$") || r.dataDir?.includes("$")
    ? 1 / 0
    : a * 3 * Math.max(r.path.length, p?.length ?? 0, w1, (zo(r, Gw) ?? "").length, n.length);
}
function z9n(e, r, { missingKey: n = "throw" } = {}) {
  return e.replace(/\$\{user_config\.([^}]+)\}/g, (a, p) => {
    let m = Mr(r, p);
    if (m === void 0) {
      if (n === "literal") return a;
      throw Error(
        `Plugin option "${p}" isn't set. Open /plugin manage to configure it, or check that the plugin's userConfig schema declares "${p}".`,
      );
    }
    return String(m);
  });
}
function K9n(e, r) {
  try {
    return z9n(e, r) !== e;
  } catch {
    return !0;
  }
}
function C1s(e, r, n, a) {
  return e.replace(/\$\{user_config\.([^}]+)\}/g, (p, m) => {
    if (n[m]?.sensitive === !0) return `[sensitive option '${m}' not available in skill content]`;
    let l = Mr(r, m);
    if (l === void 0) return p;
    let c = String(l);
    return a ? a(c) : c;
  });
}
function yn(e, r, n) {
  let a = kro(e, r);
  if (a.replaced.length === 0) return n;
  let p = [...a.replaced.toReversed(), a.written],
    m = DD(n, (g, x) => !a.replaced.includes(x)),
    l = {
      ...DD(
        p.reduce(
          (g, x) => ({ ...g, ...e?.[x]?.options, ...(x === a.written ? void 0 : n[x]?.options) }),
          {},
        ),
        (g) => g !== void 0,
      ),
      ...m[a.written]?.options,
    },
    c = C(p.flatMap((g) => Object.keys(e?.[g]?.mcpServers ?? {})));
  return {
    ...m,
    ...Object.fromEntries(a.replaced.map((g) => [g, void 0])),
    [a.written]: {
      options: l,
      ...(c.length === 0
        ? {}
        : {
            mcpServers: Object.fromEntries(
              c.map((g) => [g, p.reduce((x, T) => ({ ...x, ...e?.[T]?.mcpServers?.[g] }), {})]),
            ),
          }),
    },
  };
}
var UHr = (e) => dFo({ pluginName: e.name, pluginStorageId: ff(e) });
var u1l = (e, r, n) => `${e}: ${r} did not answer within ${n}ms`;
var f1l = "the plugin is unloaded; /reload-plugins brings it back";
function ie(
  {
    members: e,
    event: r,
    e: n,
    hookOrigin: a,
    origin: p,
    raise: m,
    floors: l,
    seal: c,
    cutAt: g,
    gestureAt: x,
    settled: T,
    cwdTold: w,
    kind: h,
    raising: y,
  },
  O,
) {
  let [P] = e,
    M = void 0;
  if (a) t(`hooks module ${v8t(e)}: ${r}${h} nested in ${LHr(a)}`);
  let v = e.flatMap((D) => {
      let R = [...(D.leftOut ?? [])],
        { environmentId: L } = D;
      return R.length > 0 ? [{ environmentId: L, registrations: R }] : [];
    }),
    F = e.filter((D) => $e(D.name, r, n)).map((D) => D.environmentId);
  return {
    id: P ? P.hopKey.nextDispatchId() : 0,
    event: r,
    payload: n,
    environments: e.map((D) => D.environmentId),
    leftOut: v.length === 0 ? void 0 : v,
    origin: p,
    hookOrigin: a,
    raise: m,
    floors: l.length === 0 ? void 0 : l,
    cutAt: g,
    ...!1,
    ...(F.length > 0 && { toolBodies: F }),
    ...(x !== void 0 && { gestureAt: x }),
    ...(T !== void 0 && { settled: T }),
    ...(w !== void 0 && { cwdTold: w }),
    ...(y !== void 0 && { raising: y }),
  };
}
function me({ members: e, event: r, e: n, hookOrigin: a }) {
  return e.flatMap((p) => {
    let m = Z().loadedModules.find((T) => T.name === p.name);
    if (!(p.status().kind !== "live" && m !== void 0 && m.environmentId !== p.environmentId))
      return [p];
    let g =
        (r !== "state.set" ||
          Object(n).plugin !== Dg ||
          (m.args.pluginStorageId === p.args.pluginStorageId && m.args.tier === p.args.tier)) &&
        m.hooks(r) &&
        $l(m)
          ? ovn(m, r, a)
          : void 0,
      x = g && aFo(g, r, n);
    return x === void 0 ? [] : [x];
  });
}
async function Ie({ members: e, event: r, e: n, hookOrigin: a, signal: p }) {
  let m = e.find((l) => l.hopKey.died !== void 0)?.hopKey.replaced?.();
  if (m === void 0) return e;
  return (
    t(
      `hooks module ${e.map((l) => l.label).join(", ")}: ${r} waits for the hooks worker's replacement`,
    ),
    await new Promise((l) => {
      p.addEventListener("abort", () => l(), { once: !0 }), m.then(l, l);
    }),
    me({ members: e, event: r, e: n, hookOrigin: a })
  );
}
async function Go({ hop: e, dispatchId: r, members: n, error: a, called: p, beneath: m }) {
  let { event: l, e: c, signal: g } = e,
    x = (O) => O.filter((P) => J(P, l, c)),
    T = d(a),
    w = eo(x(n), T),
    h = w[0]?.hopKey,
    y = h?.kept;
  while (w.length > 0 && !g.aborted) {
    let O = x(pe(await Ie({ ...e, members: w }), l)),
      P = O[0]?.hopKey,
      M = O.find((v) => v.name === y?.plugin);
    if (P === void 0 || g.aborted) break;
    t(
      `hooks module ${v8t(O)}: .catch asked in the replacement after the hooks worker ended during ${l}`,
    );
    for (let v of O) v.enter();
    try {
      let v = await P.dispatch(
          {
            ...ie({ ...e, members: O, kind: "" }, e.members),
            ended: { reason: T, called: p(), ...(M !== void 0 && { kept: M.environmentId }) },
          },
          m,
          g,
        ),
        F = M !== void 0 && y !== void 0 && h?.isKeptVerdict?.(r, v.unmatched !== !0) === !0;
      for (let D of O)
        if (v.answered?.includes(D.environmentId) === !0) {
          let R = `the hooks worker was replaced during ${l}; ${D.name}'s .catch answered in place of its hook`;
          nse(D.name, R), WLt({ name: D.name, source: D.args.pluginStorageId }, R);
        }
      if (F) P.unloadCrashed?.(M.environmentId, y);
      return v;
    } catch (v) {
      (T = d(v)),
        (w = eo(O, T)),
        t(
          `hooks module ${v8t(O)}: .catch not heard after the hooks worker ended during ${l}: ${T}` +
            (w.length > 0 ? "; asked again of whoever stands" : ""),
          { level: "error" },
        );
    } finally {
      for (let v of O) v.leave();
    }
  }
  if (w.length > 0)
    t(
      `hooks module ${v8t(w)}: no .catch is asked after the hooks worker ended during ${l}: ` +
        (g.aborted ? "its caller is gone" : "no replacement that may be waited for holds its hook"),
      { level: "error" },
    );
  return;
}
function Ue(e, r, n) {
  if (zPe.get() === void 0) return;
  let a = new AbortController(),
    p = new Set(),
    m = [],
    l,
    c = dc(r, a),
    g = Y4o.subscribe(() => {
      if (!e.some(H$t)) return;
      x(),
        (l = new je(`${v8t(e)}: ended: a module of the hop is off in this session`)),
        t(`hooks module ${l.message}`);
      for (let T of p) T(l);
      for (let T of m.slice(0, -1)) T.abort(l);
      a.abort(l), Promise.resolve().then(n).catch(i);
    });
  function x() {
    g(), c();
  }
  return {
    signal: a.signal,
    cut: () => l,
    raced: (T) =>
      new Promise((w, h) => {
        if (l !== void 0) h(l);
        p.add(h), T.then(w, h).finally(() => p.delete(h));
      }),
    spared(T) {
      let w = new AbortController();
      return (
        m.push(w),
        dc(T, {
          abort(h) {
            if (l === void 0) w.abort(h);
          },
        }),
        w.signal
      );
    },
    stop: x,
  };
}
import { isAbsolute as vn, join as Pn, relative as Fn } from "path";
var y_t = "/claude-code-session-folder";
function GLt() {
  let e = BHr(),
    r = e && r_()?.shell;
  return r === null ? y_t : (r ?? e);
}
function BHr() {
  return K() ? (r_()?.directory?.path ?? y_t) : void 0;
}
function a3e(e, r, n) {
  return typeof e === "string" && vn(e) && Bs(r, e, !0) ? Pn(n, Fn(r, e)) : e;
}
function TG() {
  return ii() ?? y_t;
}
function dvn() {
  return lr() ?? y_t;
}
import { isDeepStrictEqual as Dn } from "util";
function qo(e, r) {
  try {
    return Dn(e, r);
  } catch (n) {
    if (!(n instanceof RangeError)) throw n;
    return !1;
  }
}
import { isDeepStrictEqual as Nn } from "util";
var lo = (e) => Reflect.ownKeys(e).filter((r) => Object.prototype.propertyIsEnumerable.call(e, r));
function co([e, r], n, a) {
  if (!(typeof e === "object" && e !== null && typeof r === "object" && r !== null))
    return ((n.isSame = Object.is(e, r)), n.isSame ? a : void 0);
  if (e === r || n.met.get(e) === r) return a;
  if (
    !(
      ((Array.isArray(e) && Array.isArray(r) && e.length === r.length) || (eg(e) && eg(r))) &&
      Object.getPrototypeOf(e) === Object.getPrototypeOf(r)
    )
  )
    return ((n.isSame = qo(e, r)), n.isSame ? a : void 0);
  let c = lo(e),
    g =
      c.length === lo(r).length && c.every((T) => Object.prototype.propertyIsEnumerable.call(r, T)),
    x = (a?.depth ?? 0) + 1;
  if (!g) {
    n.isSame = !1;
    return;
  }
  if (x > lVe) throw new je(DTt);
  return (n.met.set(e, r), { first: e, second: r, keys: c, at: 0, depth: x, below: a });
}
function Yo(e, r) {
  let n = { met: new Map(), isSame: !0 },
    a = co([e, r], n, void 0);
  while (a !== void 0) {
    let { keys: p, at: m } = a;
    if (m < p.length) {
      let l = p[m] ?? "";
      (a.at = m + 1), (a = co([Reflect.get(a.first, l), Reflect.get(a.second, l)], n, a));
    } else a = a.below;
  }
  return n.isSame;
}
function IC(e, r) {
  try {
    return Nn(e, r);
  } catch (n) {
    if (!(n instanceof RangeError)) throw n;
    return Yo(e, r);
  }
}
var In = { "session.start": "cwd", "session.cwd": "value", "session.root": "value" },
  Un = {
    "process.run": ["init", "cwd"],
    "vcs.diff": ["path"],
    "vcs.list": ["path"],
    "vcs.status": ["path"],
  };
function le(e, r, n) {
  if (!k(e)) return e;
  let a = r.flatMap((p) => {
    let m = p && n(e[p], p);
    return p === void 0 || m === e[p] ? [] : [[p, m]];
  });
  return a.length === 0 ? e : { ...e, ...Object.fromEntries(a) };
}
function Xo(e, r, n) {
  return a3e(a3e(e, r, n), y_t, n);
}
async function Bn(e, r) {
  let { event: n, e: a, call: p, raise: m } = e,
    l = n === "tool.check" && Object(a).op !== void 0,
    c = ETt(n) && n !== "classic.PreToolUse",
    [g, x] = l
      ? ["input", "file_path"]
      : c || n === "session.start"
        ? ["cwd"]
        : (Un[n] ?? [m?.field]),
    T = n === "fs.ancestors" ? [g, "below"] : [g, m?.also],
    w = In[n],
    h = n === "session.root" || n === "fs.ancestors",
    y = GLt(),
    O = (g ?? w) && (h ? BHr() : y);
  if (O === void 0) return r(e);
  let P = m?.at ?? (h ? dvn() : TG()),
    M = le(a, T, (F) => (x ? le(F, [x], (D) => a3e(D, P, O)) : c ? F && O : a3e(F, P, O))),
    v = await r({
      ...e,
      e: M,
      cwdTold: y,
      raise: m && { ...m, at: M === a ? y_t : O },
      call: (F, ...D) =>
        p(
          le(F, T, (R, L) =>
            x
              ? le(R, [x], (V) => (V === Object(M)[L]?.[x] ? Object(a)[L]?.[x] : V))
              : IC(R, Object(M)[L])
                ? Object(a)[L]
                : Xo(R, M === a ? y_t : O, P),
          ),
          ...D,
        ).then((R) => le(R, [w], (L) => a3e(L, P, O))),
    });
  return le(v, [w], (F) => Xo(F, O, P));
}
var jHr = new WeakMap();
function Be(e) {
  let r = new je(
    `${v8t(e)}: next refused: the floors handed back are not ones a next.to of these plugins leaves (host rule)`,
  );
  return (t(r.message, { level: "error" }), r);
}
import { isDeepStrictEqual as Jo } from "util";
function Zo(e, r, n, a, p, m) {
  return r.some((c) => Jo(c, n))
    ? r
    : e
        .slice(
          Math.max(
            e.findIndex((c) => c.name === r.at(-1)?.plugin),
            0,
          ),
        )
        .filter((c) => Fes(r, c.tier, c.name, VJo(a, p, c.name)) === void 0)
        .flatMap((c) =>
          (c.args.scan.nextTo ?? [])
            .filter(
              (g) =>
                g !== "user" ||
                (k(n) &&
                  n.isPastPeers === !0 &&
                  Ues({
                    clauses: c.standingFor(a),
                    scan: c.args.scan,
                    event: a,
                    raised: p,
                    test: m,
                  })),
            )
            .map((g) => uTd(r, { from: c.tier, to: g, plugin: c.name })),
        )
        .find((c) => Jo(c.at(-1), n));
}
function be(e, r, n = new Map()) {
  if (e === void 0) return r(void 0);
  let a = [],
    p = 0,
    m = r((l, c) => {
      let g = LTt.partsOf(l);
      if (g === void 0) return wii(l, c);
      let x = n.get(l)?.get(c);
      if (x === void 0 && c.length <= wsn && p <= TTd)
        a.push({ pattern: l, text: c }), (p += yUd({ ...g, text: c }));
      return x === !0;
    });
  if (p > TTd)
    return (
      t(`hooks host: matcher RegExp tests not asked: ${p} characters or more`, { level: "warn" }), m
    );
  if (a.length === 0) return m;
  return e(a.map(({ pattern: l, text: c }) => ({ ...yIe(l), text: c }))).then((l) => {
    for (let [c, { pattern: g, text: x }] of a.entries()) {
      let T = n.get(g) ?? new Map();
      n.set(g, T.set(x, l[c] === !0));
    }
    return be(e, r, n);
  });
}
function Ke(e, r, n, a, p, m) {
  if (!Array.isArray(n)) return;
  let l = e;
  for (let c of n) if (((l = Zo(r, l, c, a, p, m)), l === void 0)) return;
  return l;
}
function ae({ byDrawing: e, plugin: r, except: n, handle: a }) {
  for (let [p, m] of e)
    if (p !== n && p.startsWith(`${r}\x00`)) {
      let l = m.get(a);
      if (l !== void 0) return l;
    }
  return;
}
function Qo({ previous: e, handles: r, ...n }) {
  let a = new Set(r);
  return new Map([
    ...e,
    ...[...e].flatMap(([p, m], l) => {
      let c = r[l];
      return c !== void 0 &&
        !e.has(c) &&
        !a.has(p) &&
        ae({ ...n, handle: p }) === void 0 &&
        ae({ ...n, handle: c }) === void 0
        ? [[c, m]]
        : [];
    }),
  ]);
}
var We = (e, r) => `${e}\x00${r.component}\x00${r.requestId}\x00${r.surface}`;
var et = 1073741824;
var ot = () => Math.floor(Math.random() * et);
function tt() {
  let e = (h) => (y) => y > h && y <= c,
    r = new Map(),
    n = new Map(),
    a = new Map(),
    p = new Map(),
    m = new Map(),
    l = new Map(),
    c = ot(),
    g = (h, y) => l.values().some((O) => O.plugin === h && O.handle === y),
    x = (h, y) => ae({ byDrawing: n, plugin: h, except: "", handle: y }) !== void 0 || g(h, y),
    T = (h) => void p.set(h, (p.get(h) ?? 0) + 1);
  function w(h) {
    let y = (p.get(h) ?? 0) - 1;
    if (y > 0) return (p.set(h, y), []);
    let O = l.get(h);
    if ((p.delete(h), O === void 0)) return [];
    return (l.delete(h), x(O.plugin, O.handle) ? [] : [O]);
  }
  return {
    heldPress: (h, y, O) => {
      let P = r.get(y) ?? l.get(y);
      return P?.plugin === h && (O === void 0 || O === "" || P.element === O) ? P : void 0;
    },
    holdDrawing(h, { drawn: y, ...O }, P) {
      let M = We(h, O),
        v = n.get(M) ?? new Map(),
        F = new Map(),
        R =
          y !== void 0 && y === a.get(M) && P.length === v.size
            ? Qo({
                byDrawing: n,
                plugin: h,
                except: M,
                previous: v,
                handles: P.map((_) => _.handle),
              })
            : v;
      for (let _ of P) {
        let { tag: U, handle: Y, element: N, pressableLinks: j, options: W } = _,
          z = R.get(Y) ?? ae({ byDrawing: n, plugin: h, except: M, handle: Y }) ?? ++c,
          G = r.get(F.get(Y) ?? z),
          ce = _.isDismissal ?? G?.isDismissal;
        F.set(Y, z),
          r.set(z, {
            tag: U,
            plugin: h,
            handle: Y,
            element: N,
            ...(j !== void 0 && { pressableLinks: j }),
            ...(W !== void 0 && { options: W }),
            ...(ce && { isDismissal: ce }),
            ...O,
          });
      }
      let L = [],
        V = new Set(F.values());
      for (let [_, U] of v)
        if (!F.has(_) && ae({ byDrawing: n, plugin: h, except: M, handle: _ }) === void 0) {
          let N = !V.has(U),
            j = r.get(U);
          for (let [W, z] of m) if (N && M.endsWith(z)) W.push(U), T(U);
          if (N && p.has(U) && j !== void 0) l.set(U, j);
          if (N) r.delete(U);
          if (!g(h, _)) L.push(_);
        }
      return (
        F.size === 0 ? n.delete(M) : n.set(M, F),
        F.size === 0 ? a.delete(M) : a.set(M, y),
        { hosted: F, released: L }
      );
    },
    isHeld: x,
    pin(h) {
      if (!h.every((y) => r.has(y) || l.has(y))) return;
      return (h.forEach(T), () => h.flatMap(w));
    },
    pinReplaced(h) {
      let y = [];
      return (m.set(y, We("", h)), () => (m.delete(y), () => y.flatMap(w)));
    },
    holdersOf: (h) =>
      Array.from(n.keys())
        .filter((y) => y.endsWith(We("", h)))
        .map((y) => y.slice(0, y.indexOf("\x00"))),
    holdsAny: (h) => [...r.values()].some((y) => y.plugin === h),
    forgetPresses(h) {
      for (let [y, O] of r) if (O.plugin === h) r.delete(y);
      for (let [y, O] of l) if (O.plugin === h) l.delete(y);
      for (let y of n.keys()) if (y.startsWith(`${h}\x00`)) n.delete(y), a.delete(y);
    },
    heldByKeyOf({ tag: h, plugin: y, element: O, surface: P, component: M, requestId: v }) {
      let F = [...r].filter(
        ([, R]) =>
          R.tag === h &&
          R.plugin === y &&
          R.element === O &&
          R.surface === P &&
          R.component === M &&
          (v === void 0 || R.requestId === v),
      );
      return F.length === 1 ? F[0]?.[1] : void 0;
    },
    hostedButtonsOf: (h, y) =>
      [...r]
        .concat([...l])
        .filter(([, O]) => O.plugin === h && O.element === y)
        .map(([O, P]) => ({ hosted: O, button: P })),
    isGivenHere: e(c),
    heldPressCount: () => r.size,
  };
}
var X5 = tt();
function rt({ plugin: e, handle: r }) {
  return jes(e, r);
}
function nt(e, r) {
  return e.flatMap((n) => (n === r ? [] : bXe(n)));
}
function st(e, r) {
  let { below: n, answered: a, kept: p } = e,
    m = [...nt(n, p), ...nt(a, p).filter((g) => g.plugin === r.name)],
    l = new Set(m.length === 0 ? [] : bXe(p).map(rt)),
    c = m.filter((g) => !l.has(rt(g)) && !X5.isHeld(g.plugin, g.handle));
  for (let [g, x] of Map.groupBy(c, (T) => T.plugin))
    Z()
      .loadedModules.find((T) => T.name === g)
      ?.releasePresses(x.map((T) => T.handle));
}
async function WHr(e) {
  let { event: r, e: n, call: a, signal: p, floors: m } = e,
    l =
      e.wasServing === !0 &&
      ee(e.members, r, n).some((N) => N.hopKey.died !== void 0 && J(N, r, n)),
    c = l && !p.aborted ? await Ie(e) : e.members;
  if (l) p.throwIfAborted();
  let g = Fe(c, r, n),
    [x] = g,
    T = x?.hopKey;
  if (!x || !T) return a(n, void 0, m);
  let w,
    h = [],
    y = T.kind === "isolate" && r === "ui.render",
    O = [],
    P = [];
  function M(N, j, W) {
    if (W === void 0) return Promise.reject(Be(g));
    let z = R?.cut();
    if (z !== void 0) return Promise.reject(z);
    if (((w = a(N, y ? R?.spared(p) : (R?.spared(j) ?? j), W)), y))
      O.push(
        w.then(
          (G) => (h.push(G), G),
          () => {
            return;
          },
        ),
      );
    return T?.kind === "isolate" && r === "turn.complete"
      ? w.then((G) => {
          let { by: ce = [], ...yt } = Object(G),
            Ye = ce.filter((kt) => !e.members.some((xt) => xt.name === kt));
          return Ye.length === ce.length ? G : Object({ ...yt, ...(Ye.length > 0 && { by: Ye }) });
        })
      : w;
  }
  let v = (N, j, W) => {
      let z = be(T.testPatterns, (G) => Ke(m, g, W, r, n, G));
      return z instanceof Promise
        ? z.then((G) => (j.throwIfAborted(), T.died !== void 0 && w !== void 0 ? w : M(N, j, G)))
        : M(N, j, z);
    },
    F = ie({ ...e, members: g, kind: "" }, e.members),
    D = performance.now(),
    R = Ue(g, p),
    L = R?.raced ?? ((N) => N),
    V = (N, j, W) => L(w ?? v(N, j, W));
  for (let N of g) N.enter();
  let _;
  try {
    (_ = await L(
      T.dispatch(
        { ...F, caughtBy: g.filter((j) => J(j, r, n)).map((j) => j.environmentId) },
        (...j) => L(v(...j)),
        R?.signal ?? p,
      ),
    )),
      P.push(_.result);
    let N = y ? Fts(_.result, Object(n), h) : void 0;
    if (N !== void 0)
      (_ = await L(
        T.dispatch(
          {
            ...ie({ ...e, members: g, kind: "" }, e.members),
            ended: { reason: `returned ${N}`, called: w !== void 0 },
          },
          V,
          R?.signal ?? p,
        ),
      )),
        P.push(_.result);
  } catch (N) {
    let j = await L(
      Go({
        hop: { ...e, signal: R?.signal ?? p },
        dispatchId: F.id,
        members: g,
        error: N,
        called: () => w !== void 0,
        beneath: V,
      }),
    ).catch((W) => {
      if (R?.cut() === void 0) throw W;
    });
    if (R?.cut() !== void 0) {
      p.throwIfAborted();
      let W = w;
      return WHr({
        ...e,
        members: me(e),
        call(...z) {
          let G = W ?? a(...z);
          return ((W = void 0), G);
        },
      });
    }
    if (j === void 0) {
      if (T.kind === "isolate" && T.died !== void 0) p.throwIfAborted();
      throw N;
    }
    (_ = j), P.push(_.result);
  } finally {
    R?.stop();
    for (let N of g) N.leave();
    if (y && e.handedUp !== void 0)
      Promise.all([e.handedUp, ...O])
        .then(([N, ...j]) => st({ below: j, answered: P, kept: N }, x))
        .catch(i);
  }
  let Y =
    typeof n === "object" && "requestId" in n && typeof n.requestId === "string"
      ? ` key=${n.requestId}`
      : "";
  if (
    (t(
      `hooks module ${v8t(g)} ${r} settled in ${(performance.now() - D).toFixed(1)}ms (${T.kind} hop, next() included)${Y}`,
    ),
    _.withheld === !0)
  )
    e.withheld?.();
  if (_.handedDown !== void 0) ats.set(Object(_.result), _.handedDown);
  return (_.textBy === void 0 ? jHr.delete(Object(n)) : jHr.set(Object(n), _.textBy), at(_.result));
}
function Ve(e, r, n) {
  e.leave(),
    t(
      `hooks module ${e.label} ${r} settled in ${(performance.now() - n).toFixed(1)}ms (native link, next() included)`,
    );
}
function ze({ loaded: e, event: r, origin: n }, a) {
  let p = pe([e], r).length === 1 && sFo(e, r, a);
  if (p && n) t(`hooks module ${e.label} (native): ${r} nested in ` + LHr(n));
  return p;
}
function as(e) {
  let { loaded: r, event: n, origin: a } = e;
  if (r.link === void 0) throw new je(`${r.name}: ${n}: not a native module; it runs in a hop`);
  let p = r.link({
      event: n,
      leftOut: r.leftOut,
      hookOrigin: a,
      gestureAt: e.gestureAt,
      raising: e.raising,
    }),
    m = p.catch;
  async function l(x) {
    let T = performance.now();
    r.enter();
    try {
      return await x();
    } finally {
      Ve(r, n, T);
    }
  }
  async function c(x, T) {
    r.enter();
    try {
      return await m?.(x, T);
    } finally {
      r.leave();
    }
  }
  let g = (x, T, w) => (ze({ loaded: r, event: n, origin: a }, x) ? l(() => p.run(x, T, w)) : T(x));
  return fs({
    ...p,
    run: g,
    isToolBody: (x) => $e(r.name, n, x),
    ...(m !== void 0 && { catch: c }),
  });
}
function ft(e) {
  let r,
    n,
    a = !1,
    p;
  function m(l, c = () => {}) {
    return {
      async next() {
        let g = e.cut();
        if (g !== void 0) throw g;
        let x = l.next();
        return (c(x), await e.raced(x));
      },
      async return(g) {
        if (e.cut() === void 0) await l.return?.(g);
        return { done: !0, value: void 0 };
      },
    };
  }
  return {
    down(l) {
      return (
        (r = l),
        (n = void 0),
        mIe(
          m(l, (c) => {
            if (l === r) (n = c), (a = !1);
          }),
          (c) => {
            if (l === r) (a = !0), (p = Euo(c)?.[0]);
          },
        )
      );
    },
    up: (l) =>
      mIe(m(l), (c) => {
        let g = Euo(c)?.[0];
        if (a && (g === void 0 || g === p)) n = void 0;
      }),
    rest() {
      let l = r;
      return (
        l &&
        mIe({
          next() {
            let c = n ?? l.next();
            return ((n = void 0), c);
          },
          return: l.return?.bind(l),
        })
      );
    },
  };
}
function go(e) {
  let { event: r, e: n, open: a, signal: p, floors: m } = e,
    l = Fe(e.members, r, n),
    c = l[0]?.hopKey;
  if (!c) return a(n, void 0, m);
  function g(M, v, F) {
    if (F === void 0) throw Be(l);
    let D = y?.cut();
    if (D !== void 0) throw D;
    return (O?.down ?? mIe)(a(M, y?.spared(v) ?? v, F));
  }
  let x = (M, v, F) => {
      let D = be(c.testPatterns, (R) => Ke(m, l, F, r, n, R));
      return D instanceof Promise
        ? (async function* () {
            let R = await D;
            return (v.throwIfAborted(), yield* mIe(g(M, v, R)));
          })()
        : g(M, v, D);
    },
    T = performance.now();
  for (let M of l) M.enter();
  let w = l;
  function h() {
    y?.stop();
    let M = w;
    w = [];
    for (let v of M) v.leave();
  }
  let y = Ue(l, p, () => {
      h(), kXe(P);
    }),
    O = y && ft(y),
    P = c.dispatchStream(ie({ ...e, members: l, kind: " stream" }, e.members), x, y?.signal ?? p);
  return (async function* () {
    try {
      let M = yield* (O?.up ?? mIe)(P);
      return at(M);
    } catch (M) {
      if (y?.cut() === void 0) throw M;
      p.throwIfAborted();
      let v = O?.rest();
      return yield* go({
        ...e,
        members: me(e),
        open(...F) {
          let D = v ? EY(v) : a(...F);
          return ((v = void 0), D);
        },
      });
    } finally {
      h(),
        t(
          `hooks module ${v8t(l)} ${r} stream settled in ${(performance.now() - T).toFixed(1)}ms (${c.kind} hop, next() included)`,
        );
    }
  })();
}
function ls(e) {
  let { loaded: r, event: n, origin: a } = e;
  if (r.streamLinks === void 0)
    throw new je(`${r.name}: ${n}: not a native module; it runs in a hop`);
  function p(m) {
    let l = performance.now();
    return (
      r.enter(),
      (async function* () {
        try {
          return yield* m;
        } finally {
          Ve(r, n, l);
        }
      })()
    );
  }
  return r
    .streamLinks({ event: n, leftOut: r.leftOut, hookOrigin: a, raising: e.raising })
    .map((m) => {
      let l = m.catch;
      return {
        ...m,
        run: async (c, g, x) =>
          ze({ loaded: r, event: n, origin: a }, c) ? p(await m.run(c, g, x)) : g(c),
        ...(l !== void 0 && { catch: async (c, g, x) => p(await l(c, g, x)) }),
      };
    });
}
var Ge = (e, r, n) =>
  e.map((a) => {
    let p = r.get(a);
    if (p === void 0) throw new je(`${n}: a hop member is not one of these handlers`);
    return p;
  });
var ks = new Set(["prompt.context", "ui.render", "vcs.detect"]);
function pt({
  loaded: e,
  event: r,
  origin: n,
  raise: a,
  gestureAt: p,
  owners: m,
  withheld: l,
  ...c
}) {
  let g = e.hopKey.kind === "isolate",
    x = g ? (w) => Bn(w, WHr) : WHr,
    T = g && e.hopKey.died === void 0;
  return {
    name: e.name,
    tier: e.tier,
    ...!1,
    ...(zco(e.args.modulePath) && { answersForEngine: !0 }),
    ...(l && { withheld: l }),
    run: (w, h, { call: y, floors: O, cutAt: P, seal: M }) =>
      x({
        members: [e],
        event: r,
        e: w,
        call: y,
        signal: h.signal,
        hookOrigin: n,
        raise: a,
        gestureAt: p,
        withheld: l,
        origin: h.origin,
        floors: O,
        cutAt: P,
        seal: M,
        wasServing: T,
        ...c,
      }),
    hop: {
      key: g && ks.has(r) ? e : e.hopKey,
      ...(g && { isApart: g }),
      run: (w) =>
        x({
          members: Ge(w.members, m, r),
          event: r,
          e: w.e,
          call: w.call,
          signal: w.signal,
          hookOrigin: n,
          raise: a,
          gestureAt: p,
          withheld: l,
          origin: w.origin,
          floors: w.floors,
          cutAt: w.cutAt,
          settled: w.settled,
          handedUp: w.handedUp,
          seal: w.seal,
          wasServing: T,
          ...c,
        }),
    },
  };
}
function dt(e) {
  return e.loaded.link !== void 0 ? as(e) : pt(e);
}
function qe(e) {
  let { loadedModules: r, moduleSeats: n } = Z();
  return r.find((a) => a.name === e)?.tier ?? n.get(e) ?? "user";
}
var E8t = (e) => _Xe.some((r) => r === qe(e));
var GHr = (e) => e.link === void 0 && (e.hopKey.kind !== "isolate" || e.status().kind === "dead");
function ut({ event: e, e: r, origin: n, only: a }) {
  let p = ee(f_(e, n, { only: a, call: r }), e, r)
    .filter((l) => GHr(l) && l.hopKey.isDeclared?.(l.name) !== !1 && J(l, e, r))
    .map((l) => l.name);
  return p.length === 0
    ? void 0
    : new je(
        `${e} refused: the hooks worker is being replaced, and a hook on it with a .catch (${p.join(", ")}) cannot be asked until the reload is in`,
      );
}
import { AsyncLocalStorage as Ts } from "async_hooks";
var uFo = new Ts();
function R1s(e, r) {
  let n = { isOver: !1 },
    a = e.run(n, r),
    p = () => {
      n.isOver = !0;
    };
  return (a.then(p, p), a);
}
var ZHd = (e) => R1s(uFo, e);
var zHr = () => uFo.getStore()?.isOver === !1;
function V9n(e, r) {
  let n = Pe(e),
    a = [...Z().hooksRespawns, ...n],
    p = a.length > 0 && zHr(),
    m = p ? ut(e) : void 0;
  if (m !== void 0) return (t(m.message, { level: "error" }), Promise.reject(m));
  if (a.length === 0 || p) return;
  let l = Promise.all(a).then(() => {
    return;
  });
  return (r !== void 0 ? gn(l, r, () => Ajt(r)) : l).then(() => V9n(e, r));
}
function __t(e, r) {
  let n = Pe(e),
    a = Z();
  return a.hooksRespawns.size + n.length > 0 &&
    a.loadedModules.some((m) => GHr(m) && m.hooks(e.event))
    ? V9n(e, r)
    : void 0;
}
function EQi(e, r) {
  let a = e.event === "classic.SessionEnd" ? void 0 : __t(e, r);
  return a !== void 0 && r !== void 0 ? a.catch((m) => Promise.reject(r.aborted ? wXe(r) : m)) : a;
}
function PR(e, r, n = {}) {
  let a = [],
    p = new Map(),
    m = Te(r, e);
  for (let l of f_(e, r, n)) {
    let c = dt({
      loaded: l,
      event: e,
      origin: r,
      raise: n.raise,
      gestureAt: n.gestureAt,
      owners: p,
      withheld: n.withheld,
      ...m,
    });
    p.set(c, l), a.push(c), n.drawn?.(c, l);
  }
  return a;
}
function oB(e, r, n) {
  let a = gIe(e);
  return Z()
    .loadedModules.filter((p) => {
      let m = p.hooks(e) && $l(p) ? ovn(p, e, n) : void 0;
      if (m === void 0) return !1;
      return nJn(m, e, r, a);
    })
    .map((p) => p.name);
}
var at = (e) => e;
var fs = (e) => e;
var ct = (e) => [...e];
function she(e) {
  let r = e.lastIndexOf("@");
  if (r <= 0) return !1;
  let n = e.slice(r + 1);
  if (of(n)) return !0;
  if (n === Rs && of(y4a(e))) return !0;
  return !1;
}
function x1s(e) {
  if (!she(e)) return !1;
  let r = e.lastIndexOf("@"),
    n = e.slice(0, r),
    p = S("tengu_amber_lattice", {})?.plugins;
  return Array.isArray(p) && p.includes(n);
}
function gt({ pluginStorageId: e, pluginRoot: r, modulePath: n }) {
  let a = Wln(r);
  return (
    (Rr(e) !== Rs || (a !== void 0 && `${a.pluginName}@${Rs}` === e)) && she(e) && Bs(r, n, !1)
  );
}
function ho(e, r) {
  let n = Array.isArray(e);
  if (!n && !eg(e)) return e;
  let p = Array.isArray(r) || eg(r) ? r : {},
    m = Object.fromEntries(
      Object.entries(e)
        .filter(([l, c]) => c !== void 0 || Object.hasOwn(p, l))
        .map(([l, c]) => [l, ho(c, Reflect.get(p, l))]),
    );
  return n
    ? Object.defineProperties(
        Array.from(e, () => {
          return;
        }),
        Object.getOwnPropertyDescriptors(m),
      )
    : m;
}
import { isDeepStrictEqual as Us } from "util";
function yo(e, r, n = (a) => a) {
  try {
    return Us(r, n(e.input, r));
  } catch (a) {
    return (
      t(
        `a plugin's own call holds an input that cannot be compared value for value, so it reads as rewritten beneath: ${d(a)}`,
        { level: "error" },
      ),
      !1
    );
  }
}
var RJ = (e, r) => yo(e, r) || yo(e, r, ho);
function oj(e, r, n = !1) {
  let a = e?.map(Zwe).findLast((c) => c !== void 0);
  if (a === void 0) return ict;
  let p = e && HHr().get(e),
    m =
      p !== void 0 &&
      r !== void 0 &&
      r.agentId === void 0 &&
      p.tools.has(r.tool) &&
      RJ(p, r.input) &&
      (p.toolUseId ??= r.tool_use_id) === r.tool_use_id,
    l = e && (r === void 0 || m) ? f_t().get(e) : void 0;
  return Object.freeze({
    plugin: a,
    tier: qe(a),
    ...(l && { pluginId: l.pluginStorageId }),
    ...(l && gt(l) && { isOfficial: !0 }),
    ...(m && p.told),
    ...((n || (m && p.personFrame?.stands())) && { isByPerson: !0 }),
  });
}
function p1l(e) {
  let { promise: r, resolve: n } = Promise.withResolvers();
  return (
    e.add(r),
    {
      respawn: r,
      loaded: () => {
        e.delete(r), n();
      },
    }
  );
}
var ht = (e, r) => ({
  name: e.loaded.name,
  tier: e.loaded.tier,
  ...!1,
  run: (n, a, { open: p, floors: m, seal: l }) =>
    go({
      members: [e.loaded],
      event: e.event,
      e: n,
      open: p,
      signal: a.signal,
      hookOrigin: e.origin,
      raise: e.raise,
      origin: a.origin,
      floors: m,
      seal: l,
      raising: e.raising,
    }),
  hop: {
    key: e.loaded.hopKey,
    run: ({ members: n, e: a, open: p, signal: m, origin: l, floors: c, seal: g, settled: x }) =>
      go({
        members: Ge(n, r, e.event),
        event: e.event,
        e: a,
        open: p,
        signal: m,
        hookOrigin: e.origin,
        raise: e.raise,
        origin: l,
        floors: c,
        seal: g,
        settled: x,
        raising: e.raising,
      }),
  },
});
function m1l(e, r, n = {}) {
  let a = new Map(),
    p = Te(r, e);
  return f_(e, r, n).flatMap((m) => {
    if (m.streamLinks !== void 0) return ct(ls({ loaded: m, event: e, origin: r, ...p }));
    let l = ht({ loaded: m, event: e, origin: r, raise: n.raise, gestureAt: void 0, ...p }, a);
    return (a.set(l, m), [l]);
  });
}
var TQi = 3;
var h1l = (e) => `${e}: the op was aborted: the plugin's environment was unloaded`;
export {
  o1l,
  r3e,
  F9n,
  f_t,
  nvn,
  s3e,
  fQi,
  MHr,
  Zwe,
  DHr,
  mot,
  oFo,
  pQi,
  LHr,
  $9n,
  HHr,
  rFo,
  YHd,
  U9n,
  sFo,
  hot,
  iFo,
  b1s,
  IWe,
  ovn,
  NHr,
  B9n,
  mQi,
  aFo,
  f_,
  rvn,
  FHr,
  l0e,
  svn,
  hQi,
  XHd,
  k1s,
  v1s,
  E1s,
  i3e,
  j9n,
  jLt,
  hte,
  nse,
  JHd,
  WLt,
  lFo,
  got,
  sa,
  p_t,
  W9n,
  G9n,
  gQi,
  QHd,
  v8t,
  dFo,
  r1l,
  o$,
  cFo,
  s1l,
  yot,
  ivn,
  ose,
  i1l,
  m_t,
  T1s,
  yQi,
  _Qi,
  avn,
  SQi,
  a1l,
  ff,
  lvn,
  nj,
  wQi,
  ebe,
  _ot,
  l1l,
  $Hr,
  bQi,
  kQi,
  h_t,
  vQi,
  g_t,
  Sot,
  A1s,
  d1l,
  c1l,
  z9n,
  K9n,
  C1s,
  UHr,
  u1l,
  f1l,
  y_t,
  GLt,
  BHr,
  a3e,
  TG,
  dvn,
  IC,
  jHr,
  X5,
  WHr,
  E8t,
  GHr,
  uFo,
  R1s,
  ZHd,
  zHr,
  V9n,
  __t,
  EQi,
  PR,
  oB,
  she,
  x1s,
  RJ,
  oj,
  p1l,
  m1l,
  TQi,
  h1l,
};
