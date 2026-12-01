// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F9n, f_, got, sa, __t, PR, oB, oj } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { pJo, bEe, j$e, Dg, G7, lO, Kue, $Jo, AY } from "/$bunfs/root/chunk-551rmmxf.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Sm, xw, Act } from "/$bunfs/root/chunk-dp4gr656.js";
import { bd, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { kni, SMa, Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { ZT, p6, Oii } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { Rqs, cNt } from "/$bunfs/root/chunk-csmvejbq.js";
import { XP } from "/$bunfs/root/chunk-51v8sggp.js";
import { fHe } from "/$bunfs/root/chunk-7s1xw8vh.js";
import { yd, gHr } from "/$bunfs/root/chunk-hwb674d8.js";
import { Q5e } from "/$bunfs/root/chunk-6yqcjgc6.js";
import { OWe, EG, OHr } from "/$bunfs/root/chunk-z9eszr5k.js";
import { Htd, Ntd, ubt } from "/$bunfs/root/chunk-2rwddpb1.js";
import { RS, sK } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { q$e } from "/$bunfs/root/chunk-4kn6frdf.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var zbn = {};
yo(zbn, {
  KEPT_CHARS_MAX: () => BLr,
  KEPT_VALUES_MAX: () => ULr,
  MAX_READING_INSTANCES: () => ne,
  REDRAW_INTERVAL_MS: () => ee,
  REFERENCE_SHAPE: () => j,
  STATE_SET_KEYS: () => pe,
  UNSERVED_FACTS: () => kni,
  addressProblem: () => T8n,
  bumpInstances: () => A,
  clearStateSession: () => EUs,
  commitReads: () => C$l,
  createStateSession: () => SMa,
  default: () => zbn,
  dropUnheldVersion: () => T$l,
  entryKeyOf: () => QF,
  flushStale: () => jbn,
  flushTrailing: () => Q,
  forgetInstance: () => re,
  holdInstance: () => R$l,
  keptChars: () => Gbn,
  keptDataProblem: () => A8n,
  keptProblem: () => ie,
  landValue: () => Wbn,
  noteDrawnRead: () => CUs,
  noteStale: () => I,
  noteWrite: () => MHo,
  onStale: () => A$l,
  previousStamped: () => TUs,
  redrawInstances: () => B,
  redrawSite: () => $Lr,
  stateGet: () => jLr,
  stateGetProblem: () => AUs,
  stateSession: () => iS,
  stateSet: () => LHo,
  stateSetProblem: () => DHo,
  unfollow: () => _,
  valuesFor: () => ae,
});
var B7i = got.bind;
var NLr = () => got.current()?.composer;
function mHd() {
  return new je(
    "not available in a headless (-p / SDK) session yet: compaction here runs inside a turn (a /compact prompt); catch it and carry on",
  );
}
var j7i = got.release;
var PHo = got.whenBound;
var Gnt = pl();
function kde(e) {
  return e === "AbovePrompt" || e === "BesidePrompt" || e === "Underlay" ? [e, `${e}List`] : e;
}
var Dh = "ui.render";
function znt(e, o) {
  let r = new Set(e);
  for (let { args: p } of r)
    for (let n of p.scan.renders ?? [])
      o.filter((a) =>
        a.standingFor(Dh).some(({ matcher: f }) => k(f) && $Jo(f) && bEe(f, n)),
      ).forEach((a) => r.add(a));
  return [...r];
}
function lRe(e) {
  let o = oB(Dh, { component: kde(e) }),
    r = Z().loadedModules.filter($l);
  return znt(
    r.filter((p) => o.includes(p.name)),
    r,
  ).map((p) => p.name);
}
function E8n(e) {
  return sK("session.append", e, OWe("session.append"));
}
function ge(e) {
  return sK("prompt.attachment", e, OWe("prompt.attachment"));
}
function Fbn(e, o, r, p) {
  let n = Gnt.get(),
    a = (m) =>
      m.type === "attachment" && ge({ type: m.attachment?.type }) && fHe(m.uuid) === void 0;
  if (n === null || !ge() || !e.some(a)) return;
  let f = { signal: new AbortController().signal, origin: r };
  return async () => {
    try {
      let { rowsAnswered: m } = await n();
      return (await m(e, f, o, p?.() ?? [])).answers;
    } catch (m) {
      if (!$e(m)) i(Error("prompt.attachment: an ask before the store threw"));
      return;
    }
  };
}
async function F7i(e, o) {
  (
    await Gnt.get()?.().catch(() => {
      return;
    })
  )?.silenceRepeats(e, o);
}
var $7i = "state:kept",
  Jre = (e) => XP(e) && e.pluginRow?.name === $7i,
  JS = se(ko(), (e) => e.set(void 0));
function B5(e, o) {
  return Array.isArray(e) && e.some((r) => k(r) && r.type === o);
}
function kUs(e, o, r, p) {
  let n = [],
    a = e;
  while (a !== void 0) {
    if (p.has(a.uuid) || !no(a, o)) return [];
    n.push(a);
    let f = (r.get(a.uuid) ?? []).filter((m) => !p.has(m.uuid));
    if (f.length > 1) return [];
    a = f[0];
  }
  return n;
}
function no(e, o) {
  return e.isSidechain === o.isSidechain && (CYt(e) || CHo(e));
}
function CHo(e) {
  return (
    (e.type === "assistant" || e.type === "user") &&
    e.isVirtual === !0 &&
    B5(e.message?.content, e.type === "assistant" ? "tool_use" : "tool_result")
  );
}
function CYt(e) {
  if (e.type === "attachment") return !0;
  if (e.type === "system") return e.subtype !== "compact_boundary";
  return e.type === "user" && e.isMeta === !0 && !B5(e.message?.content, "tool_result");
}
function xyt(e, o) {
  return e?.get(o.uuid) ?? Number.MAX_SAFE_INTEGER;
}
function RHo(e) {
  let o = new Map(),
    r = 0;
  for (let p of e.keys()) o.set(p, r++);
  return o;
}
function vUs(e) {
  let o = new Map();
  for (let r of e.values()) {
    if (!r.parentUuid) continue;
    let p = o.get(r.parentUuid);
    if (p) p.push(r);
    else o.set(r.parentUuid, [r]);
  }
  return o;
}
function RYt(e) {
  return e.type === "system" && e.subtype === "file_snapshot";
}
var so = 5000;
function v$l(e, o, r, p) {
  let n = new Date(r.timestamp).getTime();
  if (Number.isNaN(n)) return;
  let a = e.timedSides.get(r.isSidechain);
  if (!a) {
    e.entriesBySide ??= Map.groupBy(o.values(), (x) => x.isSidechain);
    let l = [];
    for (let x of e.entriesBySide.get(r.isSidechain) ?? []) {
      if (p.has(x.uuid)) continue;
      if (RYt(x)) continue;
      let S = new Date(x.timestamp).getTime();
      if (!Number.isNaN(S)) l.push({ time: S, entry: x });
    }
    l.reverse().sort((x, S) => x.time - S.time),
      (a = { timedEntries: l, previousCandidate: Int32Array.from(l.keys()) }),
      e.timedSides.set(r.isSidechain, a);
  }
  let f = a.timedEntries.length,
    m = 0;
  while (m < f) {
    let l = (m + f) >>> 1;
    if (L(a.timedEntries, l).time <= n) m = l + 1;
    else f = l;
  }
  let d = f - 1;
  while (d >= 0) {
    let l = a.previousCandidate[d];
    if (l !== d) d = l;
    else if (p.has(L(a.timedEntries, d).entry.uuid)) (a.previousCandidate[d] = d - 1), (d -= 1);
    else break;
  }
  let u = f - 1;
  while (u > d) {
    let l = a.previousCandidate[u];
    (a.previousCandidate[u] = d), (u = l);
  }
  let c = a.timedEntries[d];
  return c && n - c.time <= so ? c.entry : void 0;
}
function E$l({ messages: e, terminalMessages: o, hasUserAssistantChild: r, leafUuids: p }) {
  let n = new Map(),
    a = !1;
  for (let f of o) {
    let m = [],
      d = "root",
      u = f;
    while (u) {
      if (u.type === "user" || u.type === "assistant") {
        d = u;
        break;
      }
      let c = n.get(u.uuid);
      if (c !== void 0) {
        d = c;
        break;
      }
      n.set(u.uuid, "cycle"), m.push(u.uuid), (u = u.parentUuid ? e.get(u.parentUuid) : void 0);
    }
    for (let c of m) n.set(c, d);
    if (d === "cycle") a = !0;
    else if (d !== "root" && !r.has(d.uuid)) p.add(d.uuid);
  }
  return a;
}
var pHd = (e, { surface: o, component: r, requestId: p }, n, a) => ({
  instanceKey: e,
  instance: { surface: o, component: r, requestId: p },
  pluginsOf: n,
  drawInside: a,
  isInFlight: !0,
  versionsRead: new Map(),
});
function xHo(e) {
  if (e?.scope && e.scope.owner === e) (e.scope.isEnded = !0), (e.scope.values = void 0);
}
import { AsyncLocalStorage as ao } from "async_hooks";
var $bn = new ao();
function HLr() {
  let e = $bn.getStore();
  return e?.isEnded ? void 0 : e;
}
var U7i = (e = {}) => ({ ...e, isEnded: !1 });
function Se(e) {
  if (!e) return;
  if (!e.scope || e.scope.isEnded) e.scope = U7i({ owner: e });
  return e.scope;
}
var lLt = (e, o) => (e ? $bn.run(e, o) : o());
var JF = () => Z().renderVersions;
function P(e) {
  JF().setState((o) => {
    let r = new Map(o);
    return (r.set(e, (o.get(e) ?? 0) + 1), r);
  });
}
function he({ bump: e, plugin: o, now: r }) {
  e(o, r());
}
var N = " live";
var Eo = (e) => e.endsWith(N);
var Ro = (e) => e + N;
var C = (e, o) => (o === "live" ? Ro(e) : e);
function OHo(e, o = "steady") {
  P(e === void 0 ? Dh : C(e, o));
}
function q({ pace: e, now: o, intervalMs: r, onBump: p }) {
  let n = new Map();
  function a(f, m) {
    let d = n.get(f)?.pending;
    if (d !== void 0) clearTimeout(d);
    n.set(f, { lastAt: m, pending: void 0 }), OHo(f, e), p?.(f, m);
  }
  return {
    bump: a,
    call: (f) => {
      let m = n.get(f) ?? { lastAt: Number.NEGATIVE_INFINITY, pending: void 0 };
      if (m.pending) return !1;
      let d = o(),
        u = r - Math.max(0, d - m.lastAt);
      if (u <= 0) return (a(f, d), !0);
      let c = setTimeout(he, u, { bump: a, plugin: f, now: o });
      return (c.unref(), n.set(f, { lastAt: m.lastAt, pending: c }), !1);
    },
    flush: (f) => {
      if (n.get(f)?.pending !== void 0) a(f, o());
    },
    drop: () => {
      for (let { pending: f } of n.values()) clearTimeout(f);
      n.clear();
    },
  };
}
var xYt = se(Br(!1), (e) => e.setState(() => !1));
var D = () => !xYt.getState();
var IHo = (e, o) =>
  Array.isArray(e)
    ? e.some((r) => IHo(r, o))
    : j$e(e, "component", o.component) &&
      j$e(e, "surface", o.surface) &&
      j$e(e, "requestId", o.requestId);
function dLt(e) {
  let o = kde(e.component);
  return f_(Dh, void 0, { call: e }).filter((r) =>
    Array.isArray(o)
      ? o.some((p) => IHo(r.matcherFor(Dh), { ...e, component: p }))
      : IHo(r.matcherFor(Dh), e),
  );
}
var dRe = (e) => znt(dLt(e), Z().loadedModules.filter($l)).map((o) => o.name);
function Do(e) {
  let { shownId: o, dialog: r } = yd().getState(),
    p = D() && lRe("AbovePrompt").includes(e),
    n = [o, r?.id ?? null].some(
      (f) =>
        f !== null && dRe({ surface: "terminal", component: "Pane", requestId: f }).includes(e),
    ),
    a = lRe("PromptHint").includes(e);
  return p || n || a;
}
var F = se(new Map(), (e) => e.clear());
var Te = 1000;
function U(e, o = Date.now()) {
  for (let r of e) F.set(r, o + Te);
}
function ve(e, o) {
  let r = F.get(e);
  return r !== void 0 && o < r;
}
var b = 34;
function hHd(e, o, r = Date.now()) {
  if (o > b) U(e, r);
}
var ke = 16;
function gHd(e, o, r = Date.now()) {
  if (o > ke) U(e, r);
}
function W7i(e) {
  let o = e.surface === "terminal",
    r = e.component === "AbovePrompt" && D(),
    p = e.component === "PromptHint",
    { shownId: n, dialog: a } = yd().getState(),
    f = e.component === "Pane" && (n === e.requestId || a?.id === e.requestId);
  return o && (r || p || f) ? "live" : "steady";
}
var Knt = 100;
function yHd(e = Date.now, o = Do) {
  let r = q({ pace: "live", now: e, intervalMs: b }),
    p = q({ pace: "steady", now: e, intervalMs: Knt, onBump: r.bump });
  return {
    invalidate: (n) => {
      if (!p.call(n) && !ve(n, e()) && o(n)) r.call(n);
    },
    flush: p.flush,
    drop: () => {
      p.drop(), r.drop();
    },
  };
}
var V = "\x00state";
var z = (e) => e + V;
var we = (e) => e.endsWith(V);
function zo() {
  let e = JF(),
    o = [...e.getState().keys()].filter(we);
  if (o.length === 0) return;
  e.setState((r) => {
    let p = new Map(r);
    for (let n of o) p.delete(n);
    return p;
  });
}
function J(e) {
  let o = JF(),
    r = e.map(z).filter((p) => o.getState().has(p));
  if (r.length === 0) return;
  o.setState((p) => {
    let n = new Map(p);
    for (let a of r) n.delete(a);
    return n;
  });
}
var Ubn = () => OHo();
var FLr = `${Dh} viewport`;
var _Hd = () => P(FLr);
function Bbn(e, o, r = "steady") {
  if (o === void 0) {
    let n = "";
    for (let [a, f] of e) if (a !== FLr && !Eo(a) && !we(a)) n += `${a}\x00${f}\x00`;
    return n;
  }
  let p = String(e.get(Dh) ?? 0);
  for (let n of o) {
    let a = e.get(C(n, r)) ?? 0;
    p += `\x00${n}\x00${a}`;
  }
  return p;
}
function SHd(e) {
  let o = JF(),
    r = o.getState(),
    p = Bbn(r);
  return o.subscribe(() => {
    let n = r;
    r = o.getState();
    let a = Bbn(r);
    if (a !== p) {
      p = a;
      let [f, ...m] = [...r.keys()].filter((d) => r.get(d) !== n.get(d));
      e(f === Dh || m.length > 0 ? void 0 : f);
    }
  });
}
function G7i(e, o, r) {
  let p = o.get(z(r));
  return p === void 0 ? e : `${e}\x00\x00${p}`;
}
function A(e, o) {
  if (e.length === 0) return;
  o.bumps += 1;
  let r = o.bumps;
  JF().setState((p) => {
    let n = new Map(p);
    for (let a of e) n.set(z(a), r);
    return n;
  });
}
var j5 = (e) => `${e.surface}\x00${e.component}\x00${e.requestId}`;
var iS = () => Z().pluginState;
function T$l(e) {
  let { mounted: o, readers: r } = iS(),
    p = j5(e);
  if (!(o.has(p) || r.has(p))) J([p]);
}
function B(e, o) {
  if (e.size === 0) return;
  A([...e.keys()], o);
  let r = [...e.values()].map((p) => p.instance);
  for (let p of o.staleListeners) p(r);
}
function jbn(e, o) {
  let r = iS(),
    p = r.folds[e];
  if (p.pending !== void 0) clearTimeout(p.pending);
  (p.pending = void 0), (p.lastAt = o);
  let n = new Map(
    [...p.stale].flatMap((a) => {
      let f = r.readers.get(a);
      return f === void 0 ? [] : [[a, f]];
    }),
  );
  p.stale.clear(), B(n, r);
}
function Q(e, o) {
  jbn(e, o());
}
var ee = { steady: Knt, live: b };
function I(e, o = Date.now) {
  let r = iS(),
    p = new Set();
  for (let n of e) {
    let a = r.readers.get(n);
    if (a !== void 0) {
      let f = o(),
        d = a.plugins.some((u) => ve(u, f)) ? "steady" : W7i(a.instance);
      r.folds[d].stale.add(n),
        p.add(d),
        Q5e.getStore()?.redrew([a.instance], () => {
          if (r.folds[d].stale.has(n)) jbn(d, o());
        });
    }
  }
  for (let n of p) {
    let a = r.folds[n];
    if (a.pending !== void 0) continue;
    let f = o(),
      m = ee[n] - Math.max(0, f - a.lastAt);
    if (m <= 0) jbn(n, f);
    else (a.pending = setTimeout(Q, m, n, o)), a.pending.unref();
  }
}
function MHo(e) {
  let o = iS().readersOf.get(e);
  if (o !== void 0 && o.size > 0) I([...o]);
}
function A$l(e) {
  let { staleListeners: o } = iS();
  return (
    o.add(e),
    () => {
      o.delete(e);
    }
  );
}
function $Lr(...e) {
  let o = iS();
  A(e.map(j5), o);
  for (let r of o.staleListeners) r(e);
}
function EUs() {
  let e = iS();
  for (let r of [e.folds.steady, e.folds.live]) {
    if (r.pending !== void 0) clearTimeout(r.pending);
    (r.pending = void 0), r.stale.clear(), (r.lastAt = Number.NEGATIVE_INFINITY);
  }
  let o = new Map(e.readers);
  for (let r of e.values.getState().values()) e.versionFloor = Math.max(e.versionFloor, r.version);
  e.kept.clear(),
    e.faultRuns.clear(),
    e.readers.clear(),
    e.readersOf.clear(),
    e.values.setState((r) => (r.size === 0 ? r : new Map())),
    e.facts.follow(),
    zo(),
    B(o, e);
}
var QF = ({ plugin: e, key: o, id: r }) => (r === void 0 ? `${e}\x00${o}` : `${e}\x00${o}\x00${r}`);
function Wbn(e, o) {
  let r = y(o);
  if (!(typeof r === "string" && r.length <= p6))
    throw new je(`a value of state is JSON data of at most ${p6} characters`);
  let { values: n, versionFloor: a } = iS(),
    f = Math.max(n.getState().get(e)?.version ?? 0, a) + 1;
  return (
    $bn.exit(() => {
      n.setState((m) => {
        let d = new Map(m);
        return (d.set(e, { value: q$e(te(r)), version: f }), d);
      }),
        MHo(e);
    }),
    f
  );
}
function _(e) {
  let o = iS(),
    r = o.readers.get(e);
  if (r === void 0) return;
  for (let p of r.reads) {
    let n = o.readersOf.get(p);
    if ((n?.delete(e), n?.size === 0)) o.readersOf.delete(p);
  }
  o.readers.delete(e);
}
function re(e) {
  let { folds: o } = iS();
  _(e), o.steady.stale.delete(e), o.live.stale.delete(e), J([e]);
}
var ne = 4000;
function C$l(e) {
  let { instanceKey: o, instance: r, versionsRead: p } = e,
    n = iS();
  if ((_(o), p.size === 0)) {
    n.facts.follow();
    return;
  }
  n.readers.set(o, { instance: r, plugins: e.pluginsOf(), reads: new Set(p.keys()) });
  let a = n.values.getState(),
    f = !1;
  for (let [m, d] of p) {
    let u = n.readersOf.get(m) ?? new Set();
    u.add(o), n.readersOf.set(m, u), (f ||= (a.get(m)?.version ?? 0) !== d);
  }
  for (let m of n.readers.keys()) {
    if (n.readers.size <= ne) break;
    if (!n.mounted.has(m)) re(m);
  }
  if (f) I([o]);
  n.facts.follow();
}
function R$l(e) {
  let { mounted: o, readers: r } = iS();
  return (
    o.set(e, (o.get(e) ?? 0) + 1),
    () => {
      let p = (o.get(e) ?? 1) - 1;
      if (p > 0) {
        o.set(e, p);
        return;
      }
      if ((o.delete(e), !r.has(e))) J([e]);
    }
  );
}
var TUs = (e) => ({ ...e, previous: iS().values.getState().get(QF(e))?.value });
var j = "takes a reference { plugin, key } (id for a family member)";
function T8n(e) {
  if (!k(e)) return j;
  let { plugin: o, key: r, id: p } = e;
  if (
    !(
      typeof o === "string" &&
      o !== "" &&
      typeof r === "string" &&
      r !== "" &&
      (p === void 0 || typeof p === "string")
    )
  )
    return j;
  return [o, r, p ?? ""].some((f) => f.includes("\x00"))
    ? "a plugin, key or id holding the NUL character"
    : void 0;
}
var ULr = 256,
  BLr = 400000,
  Gbn = ({ key: e, id: o, value: r }) => y({ key: e, id: o, value: r }).length,
  A8n = ({ key: e, id: o, value: r }) =>
    lO({ key: e, id: o ?? "", value: r, isCarried: !0, isBase: !0 });
function ie(e) {
  let { plugin: o, key: r, id: p, lasts: n } = e;
  if (n !== "transcript") return n === void 0 ? void 0 : 'lasts is "transcript" or left out';
  let a = A8n(e);
  if (a !== void 0) return `a kept value is plain data within bounds (${a})`;
  let f = [...iS().kept.values()].flatMap(({ address: d, chars: u }) =>
      d.plugin === o && !(d.key === r && d.id === p) ? (u ?? []) : [],
    ),
    m = f.reduce((d, u) => d + u, Gbn(e));
  return f.length >= ULr || m > BLr
    ? `a plugin keeps at most ${ULr} values and ${BLr} characters in the transcript`
    : void 0;
}
function AUs(e) {
  let o = T8n(e);
  if (o !== void 0 || !k(e)) return o;
  let r = Object.keys(e).find((p) => p !== "plugin" && p !== "key" && p !== "id");
  if (r === void 0) return;
  return `takes { plugin, key, id? } and nothing else (got ${r})`;
}
var pe = new Set(["plugin", "key", "id", "value", "previous", "ifVersion", "lasts"]);
function DHo(e, o) {
  let r = T8n(e);
  if (r !== void 0 || !k(e)) return r;
  let p = Object.keys(e).find((c) => !pe.has(c));
  if (p !== void 0)
    return `takes { plugin, key, id?, value, ifVersion?, lasts? } and nothing else (got ${p})`;
  if (e.value === void 0) return "takes a value (JSON data, never undefined)";
  let n = gHr(e.value);
  if (n !== void 0) return n;
  let { ifVersion: a } = e;
  if (a !== void 0 && !(Number.isSafeInteger(a) && Number(a) >= 0))
    return "ifVersion is a version $.state.get answered (a whole number)";
  if (o.scopeHolder?.scope?.drawing?.isInFlight === !0)
    return "denied: it was made while ui.render is being dispatched, and drawing is pure (a render hook reads state and returns a tree; write from a handler such as onPress, or from another event)";
  let m = String(e.plugin),
    d = m === o.plugin,
    u = Rqs(e);
  if (u !== void 0) return `denied: ${u}`;
  return d
    ? ie(e)
    : `denied: ${m} owns that value and only its owner writes it (to change what is written, hook ${m}'s state.set and rewrite e.value)`;
}
function ae(e) {
  let o = iS().values.getState();
  if (e === void 0) return o;
  return ((e.values ??= o), e.values);
}
function jLr(e, o) {
  let r = QF(e),
    p = Se(o.scopeHolder),
    n = ae(p),
    { facts: a } = iS(),
    f = () => {
      let d = a.read(e, p) ?? n.get(r),
        u = d?.version ?? 0;
      if (e.plugin !== Dg) CUs(e, o, u);
      return { value: d?.value, version: u };
    },
    m = () => (iS().facts === a ? f() : jLr(e, o));
  return a.ready?.(e)?.then(m) ?? Promise.resolve(f());
}
function CUs(e, o, r) {
  let p = QF(e),
    n = Se(o.scopeHolder)?.drawing;
  if (n?.isInFlight === !0 && !n.versionsRead.has(p)) n.versionsRead.set(p, r);
}
function LHo(e, o) {
  let r = QF(e),
    { values: p, kept: n } = iS(),
    a = p.getState().get(r)?.version ?? 0,
    f = e.ifVersion !== void 0 && e.ifVersion !== a,
    m = f ? a : Wbn(r, e.value),
    d = o.scopeHolder?.scope,
    { plugin: u, key: c, id: l, lasts: x } = e;
  if (!f && (x !== void 0 || n.has(r)))
    n.set(r, {
      address: { plugin: u, key: c, ...(l !== void 0 && { id: l }) },
      ...(x && { chars: Gbn(e) }),
    }),
      JS.get()?.owed();
  if (d?.values !== void 0) d.values = p.getState();
  return Promise.resolve({ isSet: !f, version: m });
}
function Re() {
  let e = new Map(),
    o = new Set();
  return {
    bind: (r, p, n, a = !1) => {
      if ((e.set(r, { turnId: p, started: n }), a)) o.add(r), n.finally(() => o.delete(r));
    },
    release: (r, p) => {
      if (e.get(r)?.turnId === p) e.delete(r);
    },
    current: (r) => e.get(r),
    isAtFirstStart: (r) => o.has(r),
    clear: () => {
      e.clear(), o.clear();
    },
  };
}
var T = se(Re(), (e) => {
  e.clear();
});
var x$l = T.bind;
function be() {
  let e;
  return {
    bind: (o) => {
      let r = !1;
      e = {
        turnId: o.turnId,
        started: o.started ?? Promise.resolve(),
        isPersonStarted: o.startedBy === "person",
        openedAs: o.openedAs,
        isOpenedOnLocalStdin: o.openedOnLocalStdin === !0,
        cancelled: () => r,
        cancel: () => {
          if (r) return;
          (r = !0), o.abort();
        },
      };
    },
    release: (o) => {
      if (e?.turnId === o) e = void 0;
    },
    current: () => e,
  };
}
var w = se(be(), (e) => {
  let o = e.current();
  if (o !== void 0) e.release(o.turnId);
});
var FHo = se(ze(), (e) => {
  e.clear();
});
function bHd(e) {
  w.bind(e), FHo.emit();
}
var kHd = T.release;
var vHd = !0;
var PUs = se(ze(), (e) => {
  e.clear();
});
function X7i(e, o) {
  let r = w.current()?.turnId === e;
  if ((w.release(e), r)) PUs.emit(o);
}
var EHd = T.isAtFirstStart;
var GLr = T.current;
var Rq = w.current;
var bWe = se(ko(), (e) => e.set(void 0));
function qbn(e, o) {
  if (o !== void 0) throw new je(`${e}: ${o} (host check)`);
}
var OUs = new Set([
  "ui.open",
  "ui.toast",
  "ui.notify",
  "ui.cancelNotify",
  "ui.status",
  "ui.log",
  "ui.notice",
  "ui.ask",
  "tool.register",
  "command.register",
  "agent.register",
  "prompt.fill",
  "prompt.suggest",
]);
var Me = (e) => e.personFrame?.stands() === !0;
var Ae = (e, o) => ({
  raise: e.raise,
  among: e.among,
  drawn: o,
  ...(e.event === "session.messages" && sa()?.savedSession && { call: e.args }),
  ...(cNt(e.event) && { pinned: { keys: ["plugin", "key"], e: e.args } }),
});
var Ie = (e, o) => e === "store.get" && k(o) && o.isVersioned === !0;
function _e(e) {
  let { value: o, version: r } = Object(e);
  return { value: o, version: r };
}
var Wt = (e) => e.raisedBy ?? oj(e.origin, void 0, Me(e));
async function DO({
  event: e,
  args: o,
  caller: r,
  encoded: p,
  bottom: n,
  raise: a,
  among: f,
  isNativeHooksOnly: m = !1,
}) {
  let u = o;
  if (n !== void 0 && EG(e, r.origin, f)) return lLt(r.scopeHolder?.scope, () => n.run(u, r));
  let c = new Map(),
    l = PR(
      e,
      r.origin,
      Ae({ event: e, args: u, raise: a, among: f }, (g, h) => {
        c.set(g, h);
      }),
    ),
    x =
      m || OHr(e, n)
        ? l.filter((g) => {
            let h = c.get(g);
            return h !== void 0 && bd(h);
          })
        : l,
    S = r.scopeHolder?.scope;
  if (x.length === 0 && n)
    return (qbn(e, n.check?.(u, r)), lLt(S, () => n.run(u, r, { sent: u, hooked: () => [] })));
  let v = p === void 0 ? u : p(),
    me = __t({ event: e, e: v, origin: r.origin }, r.signal);
  if (me !== void 0)
    return (
      await me, DO({ event: e, args: v, caller: r, bottom: n, raise: a, isNativeHooksOnly: m })
    );
  let de = void 0,
    ue = de || G7(e),
    De = ue && !k(v),
    Le = OUs.has(e);
  if (De)
    throw new je(
      `${r.plugin}: $.${e}: its input is no object, which the hooks on it (${x.map((g) => g.name).join(", ")}) take as e; pass one`,
    );
  let ce = {
      sent: v,
      hooked: () =>
        x.map((g) => {
          let h = c.get(g);
          if (h === void 0)
            t(
              `${r.plugin}: $.${e}: no module is on record for the hook of ${g.name}; what it passed down is judged a person's`,
              { level: "warn" },
            );
          return h;
        }),
    },
    le = n?.ahead && (await n.ahead(v, r, ce));
  if (le !== void 0) return le;
  let { loop: K } = r,
    xe = Wt(r);
  if (K !== void 0) F9n().set(r.origin, { event: e, loop: K });
  let Fe = AY(e, a),
    O = await lLt(S, () =>
      ZT({
        e: v,
        handlers: x,
        site: Fe,
        ...!1,
        ...void 0,
        signal: r.signal,
        origin: ue ? Object.freeze({ ...xe, ...K }) : xe,
        bottom:
          n &&
          (async (g, h) => {
            let E = Le ? Kue(g) : g;
            qbn(e, n.check?.(E, r));
            let W = void 0,
              Ue =
                (e === "ui.open" && Object(E).wait === !0) ||
                !1 ||
                de ||
                (W && Oii(E, W)?.value !== void 0)
                  ? { ...r, signal: h }
                  : r,
              ye = await n.run(E, Ue, ce);
            return Ie(e, E) ? _e(ye) : { value: ye };
          }),
      }),
    );
  if (O.deny !== void 0) {
    let g = n && /^fs\.(stat|exists)$/.test(e);
    throw new je(`${r.plugin}: $.${e}: ${O.deny}${g ? " failed: DENIED" : ""}`);
  }
  return Ie(e, v) ? _e(O) : O.value;
}
function Oyt() {
  return Mi("session.append", { door: "tool-result" }) || RS();
}
var z7i = "_boundary";
var HHo = new Set(["queued_command", "poll_events", "teammate_mailbox"]);
var K7i = [Sm, xw, ...Act].map((e) => `<${e}>`);
function V7i(e) {
  let { content: o } = e.message;
  if (typeof o === "string") return o;
  let r = o.findLast((p) => p.type === "text");
  return r?.type === "text" ? r.text : void 0;
}
function q7i(e) {
  let { content: o } = e.message;
  if (Array.isArray(o) && o.some((f) => f.type === "tool_result")) return "tool-result";
  if (e.isCompactSummary === !0) return "compaction";
  if (e.sourceToolUseID !== void 0) return "tool-message";
  let p = V7i(e);
  if (
    e.dispatchEcho === !0 ||
    e.stackedExpansion === !0 ||
    (p !== void 0 && K7i.some((f) => p.startsWith(f)))
  )
    return "command";
  return e.promptId !== void 0 || e.promptSource !== void 0 || e.origin !== void 0
    ? "prompt"
    : "note";
}
function $5e(e) {
  if (e.type !== "attachment") return;
  let { attachment: o, uuid: r } = e;
  if (!(o.type === "poll_events" && Htd(o.kinds) && Array.isArray(o.envelopes))) return;
  let n = o.envelopes.flatMap((a) => Ntd(a) ?? []);
  return n.length === o.envelopes.length
    ? n.map((a, f) => ({
        type: "tool_result",
        tool_use_id: `script_${r}_${f}`,
        content: ubt(a, [o.media?.[f] ?? []]),
      }))
    : void 0;
}
var Y7i = Symbol("localCommandOutput"),
  WLr = Symbol("localCommandRun"),
  Kbn = Symbol("ownLaunchMarker"),
  RUs = Symbol("compactOutput"),
  Vbn = Symbol("typedCommandLine");
function Pyt(e) {
  return e[Y7i];
}
function xUs(e) {
  switch (e.type) {
    case "user":
      return RUs in e ? "compaction" : q7i(e);
    case "assistant":
      return "response";
    case "attachment": {
      let o = e.attachment.type;
      if ($5e(e) !== void 0) return "tool-result";
      if (HHo.has(o)) return "delivery";
      return o.startsWith("hook_") || o === "async_hook_response" ? "hook-context" : "attachment";
    }
    case "system":
      if (e.subtype.endsWith(z7i) || ("commandRun" in e && e.commandRun?.command === "compact"))
        return "compaction";
      return e.subtype === "local_command" ? "command" : "notice";
  }
}
var NHo = (e) => e.type !== "progress" && (e.type !== "user" || e.ephemeral !== !0);
function cLt() {
  let { appendsInFlight: e, answersInFlight: o } = Z();
  return e.size > 0 || o.size > 0;
}
function or({ agentId: e }, o, r) {
  try {
    return (
      cLt() ||
      s.CLAUDE_CODE_DISABLE_LONE_SEC_DEFAULT_SHORTCUT ||
      o.filter(NHo).some((p) => {
        let n = xUs(p),
          a = r.door ?? n,
          f = a === "tool-result" || n === "tool-result",
          m = new pJo({ type: p.type });
        return E8n(f ? { door: a } : { door: a, agentId: e, message: m });
      })
    );
  } catch {
    return !0;
  }
}
function pL(e, o, r = {}) {
  let p = Gnt.get(),
    n = p === null || !e.isHookable || !E8n() || !or(e, o, r),
    a = e.isHookable ? Fbn(o, e.agentId, r.answerOrigin) : void 0,
    f = e.cuts(),
    m = r.keep ?? e.keep;
  if (n) {
    let d = () => {
        if (r.fills !== !0 && e.cuts() === f) m(o);
      },
      u =
        a === void 0
          ? e.behindAppends(d)
          : e.inOrder(async () => {
              await a(), await F7i(o, e.rows), d();
            }, !1);
    return u === void 0 ? o : u.then(() => o);
  }
  return e.inOrder(async () => {
    await a?.();
    let { rowsAppendedTo: d, silenceRepeats: u } = await p(),
      c = await d(e, o, {
        ...r,
        keep: (l) => {
          if (e.cuts() === f) u(l, e.rows), m(l);
        },
      });
    if (r.fills === !0) u(c, e.rows);
    return c;
  });
}
function Oe() {
  let e = new WeakMap();
  return {
    noted: (o) => {
      if (o.list !== void 0) e.set(o.list, o);
      return o;
    },
    of: (o) => e.get(o),
  };
}
var fe = Oe();
function He() {
  let e = [],
    o = 0,
    r = new Set(),
    p = new Set();
  return {
    add: (n) => {
      let a = [];
      for (let f of n) if (!r.has(f.rowUuid)) r.add(f.rowUuid), a.push(f);
      e = [...e, ...a];
    },
    waiting: () => e,
    took: (n) => {
      let a = e.filter((m) => m.rowUuid !== n),
        f = a.length < e.length;
      return ((e = a), p.delete(n), f);
    },
    takenToHold: () => {
      let n = e.filter((a) => a.isRestored !== !0 && !p.has(a.rowUuid));
      for (let a of n) p.add(a.rowUuid);
      return n;
    },
    served: () => (
      (o += 1),
      {
        [Symbol.dispose]: () => {
          o -= 1;
        },
      }
    ),
    isServed: () => o > 0,
    clear: () => {
      (e = []), r.clear(), p.clear();
    },
  };
}
function Pe(e) {
  let o = Promise.resolve(),
    r = 0,
    p = 0,
    n = new Set(),
    a = He();
  function f(m, d = !0) {
    r += 1;
    let u = o.then(m),
      { appendsInFlight: c, answersInFlight: l } = Z(),
      x = d ? c : l,
      S = () => {
        (r -= 1), x.delete(u);
      };
    return (x.add(u), (o = u.then(S, S)), u);
  }
  return {
    ...e,
    inOrder: f,
    cut: () => {
      (p += 1), a.clear();
    },
    cuts: () => p,
    behindAppends: (m) => {
      if (r === 0) {
        m();
        return;
      }
      return f(() => (m(), Promise.resolve()), Z().appendsInFlight.size > 0);
    },
    settled: () => o,
    notes: a,
    attachLoop: () => {
      let m = { rows: [] };
      return (
        n.add(m),
        {
          taken: () => {
            let d = m.rows;
            return ((m.rows = []), d);
          },
          [Symbol.dispose]: () => {
            n.delete(m);
          },
        }
      );
    },
    arrived: (m) => {
      for (let d of n) d.rows = [...d.rows, ...m];
    },
  };
}
var kJ = (e) => fe.noted(Pe(e));
var wHd = (e, o) => fe.of(e) ?? kJ({ keep: o, rows: () => e, isHookable: !1 });
function Ce() {
  let e = new Map();
  return {
    running: (o, r) => (
      e.set(o, r),
      {
        [Symbol.dispose]: () => {
          if (e.get(o) === r) e.delete(o);
        },
      }
    ),
    of: (o) => e.get(o),
    clear: () => {
      e.clear();
    },
  };
}
var PYt = se(Ce(), (e) => e.clear());
export {
  Gnt,
  E8n,
  Fbn,
  F7i,
  $7i,
  Jre,
  JS,
  B5,
  kUs,
  CHo,
  CYt,
  xyt,
  RHo,
  vUs,
  RYt,
  v$l,
  E$l,
  pHd,
  xHo,
  $bn,
  HLr,
  U7i,
  lLt,
  B7i,
  NLr,
  mHd,
  j7i,
  PHo,
  JF,
  Dh,
  OHo,
  xYt,
  kde,
  znt,
  lRe,
  IHo,
  dLt,
  dRe,
  hHd,
  gHd,
  W7i,
  Knt,
  yHd,
  Ubn,
  FLr,
  _Hd,
  Bbn,
  SHd,
  G7i,
  j5,
  iS,
  T$l,
  jbn,
  MHo,
  A$l,
  $Lr,
  EUs,
  QF,
  Wbn,
  C$l,
  R$l,
  TUs,
  T8n,
  ULr,
  BLr,
  Gbn,
  A8n,
  AUs,
  DHo,
  jLr,
  CUs,
  LHo,
  zbn,
  z7i,
  HHo,
  K7i,
  V7i,
  q7i,
  $5e,
  Y7i,
  WLr,
  Kbn,
  RUs,
  Vbn,
  Pyt,
  xUs,
  NHo,
  cLt,
  pL,
  kJ,
  wHd,
  Oyt,
  PYt,
  x$l,
  FHo,
  bHd,
  kHd,
  vHd,
  PUs,
  X7i,
  EHd,
  GLr,
  Rq,
  bWe,
  qbn,
  OUs,
  DO,
};
