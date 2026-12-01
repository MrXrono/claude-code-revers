// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pA } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { Xa, qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as V } from "crypto";
var sFn = 200,
  FVe = 128;
function G(e) {
  if (e.length <= sFn) return !1;
  let n = 0;
  for (let r of e) if ((n++, n > sFn)) return !0;
  return !1;
}
var tJe = "tool_name_missing";
function BZo(e) {
  if (typeof e !== "string") return tJe;
  return G(e) ? Xa(e, sFn) : void 0;
}
function bRd(e) {
  if (!Array.isArray(e)) return e;
  let n;
  return (
    e.forEach((r, t) => {
      if (!H(r) || r.type !== "tool_use") return;
      let o = BZo(r.name);
      if (o === void 0) return;
      (n ??= e.slice()), (n[t] = { ...r, name: o });
    }),
    n === void 0 ? e : n
  );
}
function H(e) {
  return typeof e === "object" && e !== null;
}
var jZo = /^mem_[A-Za-z0-9_-]{1,120}$/;
function P(e) {
  let n = BigInt(58),
    r = Array(22).fill("1"),
    t = 21,
    o = e;
  while (o > 0n) {
    let a = Number(o % n);
    (r[t] = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"[a]), (o = o / n), t--;
  }
  return r.join("");
}
function D(e) {
  let n = e.replaceAll("-", "");
  if (n.length !== 32) throw Error(`Invalid UUID hex length: ${n.length}`);
  return BigInt("0x" + n);
}
function drs(e, n) {
  try {
    let r = D(n);
    return `${e}_01${P(r)}`;
  } catch {
    return;
  }
}
function U(e) {
  if (e.length !== 22) return;
  let n = BigInt(58),
    r = 0n;
  for (let t of e) {
    let o = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz".indexOf(t);
    if (o < 0) return;
    r = r * n + BigInt(o);
  }
  return r;
}
function Ek(e) {
  let n = e.lastIndexOf("_");
  if (n < 0) return;
  let r = e.slice(n + 1);
  if (!r.startsWith("01")) return;
  let t = U(r.slice(2));
  if (t === void 0) return;
  let o = t.toString(16).padStart(32, "0");
  if (o.length !== 32) return;
  return `${o.slice(0, 8)}-${o.slice(8, 12)}-${o.slice(12, 16)}-${o.slice(16, 20)}-${o.slice(20, 32)}`;
}
var z = 8,
  X = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
function v(e) {
  return pA(`mcp://claude.ai/client-integration/${e}`, X);
}
function w(e, n) {
  return `${e}-a${Qe(n).slice(0, z)}`;
}
function M(e) {
  let n = new Map();
  for (let { id: o, key: a, pinned: s = !1 } of e) {
    let i = n.get(o);
    if (a !== void 0 && (i === void 0 || (s && !i.pinned) || (s === i.pinned && a < i.key)))
      n.set(o, { key: a, pinned: s });
  }
  let r = new Map(),
    t = new Map();
  for (let [o, { key: a, pinned: s }] of n) {
    if (s) {
      r.set(o, a);
      continue;
    }
    t.set(a, (t.get(a) ?? new Set()).add(o));
  }
  for (let [o, a] of t) for (let s of a) r.set(s, a.size > 1 ? w(o, s) : o);
  return r;
}
var f = "mcp__",
  j = [],
  I = "mcp__retired-",
  Y = /-a[0-9a-f]{8}(?:__|$)/,
  Q = /^(.*[^_])-a[0-9a-f]{8}$/;
function _() {
  return {
    active: !1,
    enforcesGrants: !1,
    readLegacyKeyOwner: () => {
      return;
    },
    claimLegacyKeyOwner: async () => {
      return;
    },
    legacyKeyOwners: new Map(),
    unsavedLegacyKeys: new Set(),
    refusedLegacyKeys: new Map(),
    claimedMayNotOwn: new Set(),
    notedMayNotOwn: new Set(),
    needsRebuild: !1,
    servers: new Map(),
    tools: new Map(),
    wireByInternal: new Map(),
    internalByWire: new Map(),
    wireKeyByInternalKey: new Map(),
    internalKeyByWireKey: new Map(),
    keptLegacyNames: 0,
    serverKeyMoved: !1,
    sessionKeyById: new Map(),
    formerKeys: new Map(),
    formerSessionKeys: new Map(),
    spelledKeys: new Map(),
    otherDenyOrAskNames: new Map(),
    retiredWireNames: new Map(),
    wireHolders: new Map(),
    sentWires: new Map(),
  };
}
var Z = new Ue(_),
  R = new W(() => ({ used: !1 })),
  J = _();
function c() {
  return nr(R).used ? Z.of(F()) : J;
}
function kRd(e) {
  nr(R).used = !0;
  let n = c();
  (n.active = !0),
    (n.enforcesGrants = e.enforcesGrants),
    (n.readLegacyKeyOwner = e.read),
    (n.claimLegacyKeyOwner = e.claim);
}
function pF() {
  return c().active;
}
function vRd() {
  return c().serverKeyMoved;
}
function crs() {
  let { tools: e, wireByInternal: n, sessionKeyById: r } = c();
  return [...e].filter(([t, { serverId: o }]) => !n.has(t) && r.has(o)).map(([t]) => t);
}
function ERd(e) {
  let { wireByInternal: n, sentWires: r } = c();
  return n.has(e) && !r.has(e);
}
function TRd() {
  let e = [...c().servers.values()].flatMap(({ standardKey: n }) => (n === void 0 ? [] : [n.key]));
  return new Set(e).size < e.length;
}
function RAt() {
  return c().enforcesGrants;
}
function ARd() {
  return c().keptLegacyNames;
}
function u(e) {
  return e.serverType === "claudeai-proxy" && e.serverId
    ? (Ek(e.serverId) ?? e.serverId)
    : v(e.serverName);
}
function q(e, n, r, t) {
  let o = e.tools.get(n),
    a = o && e.servers.get(o.serverId)?.standardKey;
  if (o === void 0 || a === void 0 || a.pinned) return;
  let s = new Set(t.values());
  for (let i = 0; i <= e.tools.size; i++) {
    let d = i === 0 ? o.serverId : `${o.serverId}#${i}`,
      y = `${f}${w(a.key, d)}__${o.toolPart}`;
    if (y.length > FVe) return;
    if (!r.has(y) && !s.has(y)) return y;
  }
  return;
}
function O(e, n, r, t) {
  let o = e.servers.get(t);
  return (
    r !== t &&
    o?.standardKey?.key !== o?.legacyKey &&
    !(n.has(r) && e.servers.get(r)?.mayRecordOwner === !1 && o?.mayRecordOwner !== !1)
  );
}
function N(e, n) {
  let r = e.servers.get(n);
  return C([
    e.sessionKeyById.get(n),
    r?.standardKey?.key,
    r?.denyKey,
    ...(e.formerKeys.get(n) ?? []),
    ...(e.formerSessionKeys.get(n) ?? []),
  ]).filter((t) => t !== void 0);
}
function ee(e) {
  let n = [...e.servers.values()],
    r = M([
      ...n.map(({ id: s, standardKey: i }) => ({ id: s, key: i?.key, pinned: i?.pinned })),
      ...[...e.formerKeys].flatMap(([s, i]) =>
        [...i]
          .filter((d) => d !== e.servers.get(s)?.standardKey?.key)
          .map((d) => ({ id: `former:${d}:${s}`, key: d })),
      ),
    ]);
  for (let { id: s, legacyKey: i } of n) {
    let d = qe(`${i}__`, "__");
    e.spelledKeys.set(d, (e.spelledKeys.get(d) ?? new Set()).add(s));
  }
  for (let [s, i] of r) {
    let d = e.servers.get(s)?.standardKey;
    if ([...(e.spelledKeys.get(i) ?? [])].some((l) => O(e, r, l, s)) && d?.key === i && !d.pinned)
      r.set(s, w(i, s));
  }
  let t = new Map();
  for (let { legacyKey: s } of n) t.set(s, (t.get(s) ?? 0) + 1);
  let o = e.internalByWire;
  (e.sessionKeyById = r),
    (e.wireByInternal = new Map()),
    (e.internalByWire = new Map()),
    (e.wireKeyByInternalKey = new Map()),
    (e.internalKeyByWireKey = new Map()),
    (e.keptLegacyNames = 0);
  for (let { id: s, legacyKey: i } of n) {
    let d = r.get(s);
    if (d !== void 0) {
      if (d !== i) e.internalKeyByWireKey.set(d, i);
      if (t.get(i) === 1) e.wireKeyByInternalKey.set(i, d);
    }
  }
  let a = new Map();
  for (let [s, { serverId: i, toolPart: d }] of e.tools) {
    let y = r.get(i),
      l = `${f}${y}__${d}`;
    if (y !== void 0 && l.length <= FVe) a.set(s, l);
  }
  for (let [s, i] of e.sentWires) {
    let d = e.tools.get(s),
      y = d && e.servers.get(d.serverId),
      l = y?.standardKey;
    if (d !== void 0 && y !== void 0 && l !== void 0 && a.has(s)) {
      let g = [l.key, w(l.key, d.serverId)].find((K) => i === `${f}${K}__${d.toolPart}`),
        p = [...(e.spelledKeys.get(l.key) ?? [])].some((K) => O(e, r, K, d.serverId)),
        T =
          y.mayRecordOwner === !1 &&
          [...e.servers.values()].some(
            (K) => K.id !== y.id && K.mayRecordOwner !== !1 && x(e, K, l.key),
          );
      if (g !== void 0 && !(g === l.key && (p || T))) {
        if (
          (a.set(s, i),
          e.internalKeyByWireKey.set(g, y.legacyKey),
          e.wireKeyByInternalKey.has(y.legacyKey))
        )
          e.wireKeyByInternalKey.set(y.legacyKey, g);
      }
    }
  }
  for (let s = !0; s; ) {
    s = !1;
    let i = new Set([...e.tools.keys()].filter((y) => !a.has(y))),
      d = new Set();
    for (let [y, l] of a) {
      let g = d.has(l) || (i.has(l) && l !== y);
      if ((d.add(l), g)) {
        let p = q(e, y, i, a);
        if (p === void 0) a.delete(y);
        else a.set(y, p);
        s = !0;
      }
    }
  }
  e.keptLegacyNames = e.tools.size - a.size;
  for (let [s, i] of a) {
    e.wireByInternal.set(s, i), e.internalByWire.set(i, s);
    let d = e.wireHolders.get(i);
    e.wireHolders.set(i, d === void 0 || d === s ? s : null);
  }
  for (let [s, { serverId: i, toolPart: d }] of e.tools)
    for (let y of e.formerKeys.get(i) ?? []) {
      let l = `${f}${y}__${d}`;
      if (e.wireHolders.get(l) === s && !e.internalByWire.has(l) && (l === s || !e.tools.has(l)))
        e.internalByWire.set(l, s);
    }
  for (let [s, i] of o) {
    let d = s === i && e.tools.has(s) && !e.wireByInternal.has(s);
    if (!e.internalByWire.has(s) && !e.retiredWireNames.has(s) && !d)
      e.retiredWireNames.set(s, `${I}${V().replaceAll("-", "")}`);
  }
  e.otherDenyOrAskNames = new Map();
  for (let [s, { serverId: i, toolPart: d }] of e.tools) {
    let y = a.get(s),
      l = C([...N(e, i).map((g) => `${f}${g}__${d}`), ...(y === void 0 ? [] : [y])]).filter(
        (g) => g !== s,
      );
    if (l.length > 0) e.otherDenyOrAskNames.set(s, l);
  }
}
async function CRd(e, n = !1, r = !0) {
  let t = c();
  if (!t.active) return !1;
  let o = Nn(e.serverName),
    a = u(e);
  if (r) t.claimedMayNotOwn.delete(a);
  else t.claimedMayNotOwn.add(a);
  let s = n || ((await ne(t, o, a, r)) && (t.enforcesGrants || (!r && m(t, o, !1, !0)))),
    i = t.refusedLegacyKeys.get(o) ?? new Set();
  if ((t.refusedLegacyKeys.set(o, i), s)) i.add(a);
  else i.delete(a);
  return s;
}
function b(e) {
  let n = `${e}__`,
    r = [e];
  for (let t = n.indexOf("__"); t >= 0; t = n.indexOf("__", t + 1)) r.push(n.slice(0, t));
  return r;
}
function x(e, n, r) {
  return (
    n.standardKey?.key === r ||
    e.sessionKeyById.get(n.id) === r ||
    e.formerKeys.get(n.id)?.has(r) === !0 ||
    e.formerSessionKeys.get(n.id)?.has(r) === !0
  );
}
function m(e, n, r, t = !1) {
  let o = b(n);
  return [...e.servers.values()].some((a) => {
    let s = !r && a.mayRecordOwner !== !1;
    return (
      a.legacyKey !== n &&
      !((r || t) && a.mayRecordOwner === !1) &&
      (s ? o : [n]).some((i) => (s && a.legacyKey === i) || x(e, a, i))
    );
  });
}
function h(e, n) {
  let r = e.servers.get(n)?.mayRecordOwner;
  return r === void 0 ? e.claimedMayNotOwn.has(n) || e.notedMayNotOwn.has(n) : !r;
}
function DWt(e) {
  let n = c();
  if (!n.active) return !1;
  return L(n, u(e), Nn(e.serverName));
}
function L(e, n, r) {
  return e.enforcesGrants ? m(e, r, !h(e, n)) : h(e, n) && m(e, r, !1, !0);
}
async function ne(e, n, r, t) {
  if (m(e, n, t)) return !0;
  let o = e.unsavedLegacyKeys.has(n) ? void 0 : e.readLegacyKeyOwner(n),
    a = e.legacyKeyOwners.get(n);
  if (o !== void 0 || a !== void 0) return (o ?? r) !== r || (a ?? r) !== r;
  if (!t) return e.unsavedLegacyKeys.has(n);
  e.unsavedLegacyKeys.add(n);
  let s = await e.claimLegacyKeyOwner(n, r);
  if (s === void 0) return !0;
  e.unsavedLegacyKeys.delete(n);
  let i = e.legacyKeyOwners.get(n) ?? s;
  return (e.legacyKeyOwners.set(n, i), i !== r);
}
async function RRd(e) {
  let n = c();
  if (!n.active) return !1;
  let r = Nn(e.serverName);
  if (m(n, r, !0)) return !1;
  let t = u(e),
    o = S(n, r);
  if (o !== void 0) n.legacyKeyOwners.set(r, o);
  if ((n.unsavedLegacyKeys.add(r), (await n.claimLegacyKeyOwner(r, t, !0)) !== t)) return !1;
  return (
    n.legacyKeyOwners.set(r, t),
    n.unsavedLegacyKeys.delete(r),
    n.refusedLegacyKeys.get(r)?.delete(t),
    !0
  );
}
function xRd(e) {
  let n = c(),
    r = Nn(e.serverName),
    t = n.legacyKeyOwners.get(r) ?? n.readLegacyKeyOwner(r);
  return (
    n.active &&
    (!n.unsavedLegacyKeys.has(r) || n.legacyKeyOwners.has(r)) &&
    !m(n, r, !0) &&
    t !== void 0 &&
    t !== u(e)
  );
}
function urs(e) {
  return c().refusedLegacyKeys.get(Nn(e.serverName))?.has(u(e)) === !0;
}
function LWt(e) {
  let n = c(),
    r = Nn(e.serverName),
    t = u(e);
  return S(n, r) === t && (n.legacyKeyOwners.get(r) ?? t) === t;
}
function iFn(e) {
  return k(c(), Nn(e.serverName), u(e));
}
function k(e, n, r) {
  let t = S(e, n);
  return e.active && e.enforcesGrants && (t === void 0 ? e.unsavedLegacyKeys.has(n) : t !== r);
}
function S(e, n) {
  return (
    (e.unsavedLegacyKeys.has(n) ? void 0 : e.readLegacyKeyOwner(n)) ?? e.legacyKeyOwners.get(n)
  );
}
function B(e, { server: n, standardKey: r, denyKey: t, mayRecordOwner: o }) {
  let a = u(n),
    s = Nn(n.serverName),
    i = e.servers.get(a),
    d = i?.standardKey,
    y = r ?? d,
    l = t ?? i?.denyKey,
    g = o ?? i?.mayRecordOwner;
  if (
    i === void 0 ||
    i.legacyKey !== s ||
    d?.key !== y?.key ||
    d?.pinned !== y?.pinned ||
    i.denyKey !== l ||
    i.mayRecordOwner !== g
  ) {
    if (d !== void 0 && d.key !== y?.key) e.serverKeyMoved = !0;
    if (d !== void 0 && !d.pinned && d.key !== y?.key) {
      e.formerKeys.set(a, (e.formerKeys.get(a) ?? new Set()).add(d.key));
      let p = e.sessionKeyById.get(a);
      if (p !== void 0)
        e.formerSessionKeys.set(a, (e.formerSessionKeys.get(a) ?? new Set()).add(p));
    }
    (e.needsRebuild = !0),
      e.servers.set(a, { id: a, legacyKey: s, standardKey: y, denyKey: l, mayRecordOwner: g });
  }
  return a;
}
function A(e) {
  if (e.needsRebuild) {
    let n = { ...e };
    try {
      ee(e), (e.needsRebuild = !1);
    } catch (r) {
      throw (Object.assign(e, n), r);
    }
  }
}
function PRd(e) {
  let n = c();
  if (!n.active) return;
  for (let r of e) B(n, r);
  A(n);
}
function ORd(e) {
  let n = c();
  if (!n.active) return;
  for (let r of e) {
    let t = B(n, r),
      o = Nn(r.server.serverName);
    if (n.tools.get(r.name)?.serverId !== t)
      (n.needsRebuild = !0),
        n.tools.set(r.name, { serverId: t, toolPart: r.name.slice(`${f}${o}__`.length) });
  }
  A(n);
}
function aFn(e) {
  let { active: n, wireByInternal: r, sentWires: t } = c();
  if (n)
    for (let o of e) {
      let a = r.get(o);
      if (a !== void 0) t.set(o, a);
    }
}
function Tk(e) {
  return c().wireByInternal.get(e) ?? e;
}
function lFn(e) {
  return (
    (e.startsWith(I) ? [...c().retiredWireNames].find(([, r]) => r === e) : void 0)?.[0] ?? Tk(e)
  );
}
function frs(e) {
  let n = lFn(e);
  return n === e && e.startsWith(f) && !c().tools.has(e) ? [e, prs(e)] : [n];
}
function S_e(e) {
  let { internalByWire: n, retiredWireNames: r } = c();
  return n.get(e) ?? r.get(e) ?? e;
}
function HWt(e) {
  return c().internalKeyByWireKey.get(e) ?? e;
}
function E(e, n) {
  if (!e.startsWith(f)) return e;
  let r = e.slice(f.length),
    t = r.indexOf("__"),
    o = t === -1 ? r : r.slice(0, t);
  return `${f}${n(o)}${t === -1 ? "" : r.slice(t)}`;
}
function qct(e) {
  if (!e.startsWith(f) || c().internalKeyByWireKey.size === 0) return e;
  return E(e, HWt);
}
function prs(e, n) {
  let { refusedLegacyKeys: r, wireKeyByInternalKey: t } = c();
  if (t.size === 0) return e;
  let o = re(e);
  return o === void 0 || (n === "allow" && (r.get(o.legacy)?.size ?? 0) > 0)
    ? e
    : `${f}${o.wire}${e.slice(f.length + o.legacy.length)}`;
}
function IRd() {
  let e = c(),
    n = [...e.servers.values()]
      .filter(
        (r) =>
          (e.refusedLegacyKeys.get(r.legacyKey)?.size ?? 0) > 0 ||
          k(e, r.legacyKey, r.id) ||
          L(e, r.id, r.legacyKey),
      )
      .flatMap((r) => b(r.legacyKey))
      .map((r) => `${f}${r}`);
  return (r) => n.some((t) => r === t || r.startsWith(`${t}__`) || r.startsWith(`${t}(`));
}
function re(e) {
  let n;
  for (let [r, t] of c().wireKeyByInternalKey) {
    let o = `${f}${r}`;
    if (
      (e === o || e.startsWith(`${o}__`) || e.startsWith(`${o}(`)) &&
      r.length > (n?.legacy.length ?? -1)
    )
      n = { legacy: r, wire: t };
  }
  return n;
}
function WZo(e) {
  return c().otherDenyOrAskNames.get(e) ?? j;
}
function MRd(e) {
  return N(c(), u(e));
}
function Jfo(e) {
  if (!Y.test(e) || !c().active) return;
  let n = E(e, (r) => Q.exec(r)?.[1] ?? r);
  return n === e ? void 0 : n;
}
function NWt(e, n) {
  let r = Jfo(e);
  if (r === void 0) return;
  let { tools: t, servers: o, sessionKeyById: a } = c(),
    s = t.get(n),
    i = s === void 0 ? void 0 : o.get(s.serverId)?.standardKey?.key;
  return s === void 0 || i === void 0 || a.get(s.serverId) !== i
    ? void 0
    : { rule: r, row: `${f}${i}__${s.toolPart}` };
}
export {
  sFn,
  FVe,
  tJe,
  BZo,
  bRd,
  jZo,
  drs,
  Ek,
  kRd,
  pF,
  vRd,
  crs,
  ERd,
  TRd,
  RAt,
  ARd,
  CRd,
  DWt,
  RRd,
  xRd,
  urs,
  LWt,
  iFn,
  PRd,
  ORd,
  aFn,
  Tk,
  lFn,
  frs,
  S_e,
  HWt,
  qct,
  prs,
  IRd,
  WZo,
  MRd,
  Jfo,
  NWt,
};
