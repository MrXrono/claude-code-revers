// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Em, X_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, at } from "/$bunfs/root/chunk-j1694q4f.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { h0 } from "/$bunfs/root/chunk-0y35wvft.js";
import { mut } from "/$bunfs/root/chunk-16659z4r.js";
import { ew } from "/$bunfs/root/chunk-1vq6jg09.js";
import { Mf } from "/$bunfs/root/chunk-dkyakv15.js";
import { cR } from "/$bunfs/root/chunk-km97xqf9.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { tF, qIa, YIa, Q_d, Z_d, _on, gb, A7, X2e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { $Ge, gzr, Mfa, Dfa } from "/$bunfs/root/chunk-jkjjspyn.js";
import { Us, AOa, POe, oXr, Znn, OBt, $$ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Fte } from "/$bunfs/root/chunk-phh1c2sn.js";
import { Md, rRn, $zr } from "/$bunfs/root/chunk-9tghngef.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { d8 } from "/$bunfs/root/chunk-8pj5kvyv.js";
import { basename as j } from "path";
var U = new RegExp(`${cR}|\\(Branch( \\d+)?\\)`);
function U1s(e, n) {
  let s = Boolean(e.name) && e.name !== e.jobId;
  if (
    !(
      [e.name, n].some((d) => U.test(d ?? "")) ||
      (e.kind === "bg" &&
        (n !== void 0 || (s && (e.nameSource === void 0 || e.nameSource === "collision"))))
    )
  )
    return;
  return e.sessionId !== void 0 && X_e(e.sessionId) ? e.sessionId : null;
}
function lNr(e) {
  return (
    e.kind === "local-session"
      ? [e]
      : e.kind === "ambiguous"
        ? e.candidates
        : e.kind === "not-found"
          ? [...e.closest, e.renamedTo]
          : []
  )
    .map((s) => s?.readByName)
    .filter((s) => s !== void 0);
}
function B1s(e) {
  let n = typeof e === "string" ? e.trim() : "",
    s = wRe(n);
  return !n || !s || (s === "untitled session" && n.toLowerCase() !== "untitled session");
}
function w_t(e) {
  return e.environmentKind !== void 0 && e.environmentKind !== "bridge";
}
function j1s(e) {
  return !w_t(e) && e.connected === !1;
}
function BQi(e) {
  return Em(Us(e)) !== null;
}
function YLt(e) {
  return typeof e !== "string" || J2(e);
}
function hvn(e, n) {
  return e.name === Md && n !== void 0 && e.agentId === n;
}
function d0e(e) {
  let n = e.teamContext;
  if (n?.leadAgentId && n.isLeader !== !1) return n.leadAgentId;
  let s = Mf(n);
  return s ? Fte(Md, s) : void 0;
}
function P8t(e, n) {
  return e.members.filter((s) => hvn(s, n) || !YLt(s.name));
}
function J2(e) {
  let n = Us(e);
  return (
    n === ew ||
    n === Md ||
    n === rRn ||
    n === $zr ||
    Em(n) !== null ||
    YIa(n) ||
    (mut() !== void 0 && Q_d(n)) ||
    E(n)
  );
}
var p = 6,
  jQi = 12,
  b_t = `[0-9a-f]{${p},${jQi}}`,
  H = new RegExp(`^(.*\\S)\\s*\\[(${b_t})\\]$`);
function e9(e) {
  let n = H.exec(e.trim());
  return n ? { name: n[1], ref: n[2] } : null;
}
function Rde(e, n) {
  let s = [];
  s.push({
    name: ew,
    id: at(),
    kind: "main",
    where: "in-process",
    lastActive: void 0,
    sock: void 0,
  });
  let o = new Set();
  for (let [t, i] of Object.entries(e.teamContext?.teammates ?? {}))
    o.add(t),
      s.push({
        name: i.name,
        id: t,
        kind: "teammate",
        where: "in-process",
        lastActive: void 0,
        sock: void 0,
      });
  for (let [t, i] of e.agentNameRegistry) {
    let u = e.tasks[i],
      c = u?.type === "local_agent" ? u : void 0;
    s.push({
      name: t,
      id: i,
      kind: "subagent",
      where: "in-process",
      lastActive: c?.startTime,
      sock: void 0,
    });
  }
  for (let t of n.teamFile?.members ?? []) {
    if (o.has(t.agentId)) continue;
    o.add(t.agentId),
      s.push({
        name: t.name,
        id: t.agentId,
        kind: "teammate",
        where: "this-machine",
        lastActive: void 0,
        sock: void 0,
      });
  }
  let d = POe(),
    r = n.sessions.filter(OBt),
    a = d ? _(r) : void 0,
    l = a ? v(B(), r, a) : void 0;
  for (let t of r) {
    let i = a?.get(t)?.claims,
      u = U1s(t);
    s.push({
      name: t.name || j(t.cwd),
      id: t.sock,
      kind: "session",
      where: "this-machine",
      lastActive: t.statusUpdatedAt,
      sock: t.sock,
      ...(i !== void 0 && i.size > 0 && { claimedSessionIds: [...i].sort() }),
      ...(l !== void 0 &&
        t.sessionId !== void 0 &&
        !l.has(t.sessionId) && { stableId: Znn(t.sessionId) }),
      ...(d && t.nameSource === "derived" && { derivedName: !0 }),
      ...(t.hostSessionId !== void 0 && { hostSessionId: t.hostSessionId }),
      ...(u !== void 0 && { readByName: u }),
    });
  }
  let m = new Map();
  for (let t of n.sessions)
    if (t.bridgeSessionId !== void 0) {
      let i = Bn(t.bridgeSessionId);
      m.set(i, [...(m.get(i) ?? []), t.sock]);
    }
  let h = [];
  for (let t of n.cloud ?? []) {
    if (M8t(n.sessions, t.id)) {
      h.push({ rawName: t.title || "untitled", socks: m.get(Bn(t.id)) ?? [] });
      continue;
    }
    s.push({
      name: t.title || "untitled",
      id: t.id,
      kind: "cloud-session",
      ...(B1s(t.title) && { derivedName: !0 }),
      ...(t.acceptsPeerMessages === !0 && { reportsInbound: !0 }),
      where: t.remoteControl ? "remote" : "cloud",
      lastActive: t.lastActive,
      sock: void 0,
      ...(t.offline && { offline: !0 }),
    });
  }
  let O = new Set((n.cloud ?? []).map((t) => Bn(t.id))),
    T = n7n(n.sessions);
  for (let t of n.bridge ?? []) {
    let i = Bn(t.id);
    if (O.has(i)) continue;
    if (T.has(i)) {
      h.push({ rawName: t.title || "untitled", socks: m.get(i) ?? [] });
      continue;
    }
    let u = Date.parse(t.updated_at);
    s.push({
      name: t.title || "untitled",
      id: t.id,
      kind: "bridge-session",
      ...(B1s(t.title) && { derivedName: !0 }),
      ...(t.acceptsPeerMessages === !0 && { reportsInbound: !0 }),
      ...(t.inboundReportUnavailable && { inboundReportUnavailable: !0 }),
      where: w_t(t) ? "cloud" : "remote",
      lastActive: Number.isNaN(u) ? void 0 : u,
      sock: void 0,
      ...(j1s(t) && { offline: !0 }),
    });
  }
  let D = d0e(e),
    k = s.flatMap((t) => {
      let i = wRe(t.name);
      if (i === null || !f(i) || (t.where !== "in-process" && DWe(i) === null)) return [];
      let u =
          t.kind === "main" || (t.kind === "teammate" && hvn({ name: t.name, agentId: t.id }, D)),
        c =
          (t.kind === "session" || t.kind === "cloud-session" || t.kind === "bridge-session") &&
          Us(i) === ew;
      return u || c || !YLt(i) ? [{ ...t, name: i }] : [];
    }),
    y = new Set(),
    F = new Set(k.map((t) => t.id)),
    b = s
      .filter(
        (t) =>
          !F.has(t.id) &&
          (t.kind === "cloud-session" ||
            t.kind === "bridge-session" ||
            (t.kind === "session" && t7n(t.name) !== null)),
      )
      .map((t) => {
        let i = wRe(wRe(t.name)?.replaceAll("@", "(at)"));
        return {
          ...t,
          name: i && t7n(t.name) === null && f(i) && DWe(i) !== null && !YLt(i) ? i : "untitled",
        };
      }),
    R = W([
      ...b,
      ...k.filter((t) => {
        if (t.kind !== "session") return !0;
        let i = `${Us(t.name)}\x00${$$(t.id) ?? t.id}`;
        if (y.has(i)) return !1;
        return (y.add(i), !0);
      }),
    ]),
    x = R.slice(b.length),
    S = new Map();
  for (let t of x) {
    let i = Us(t.name),
      u = S.get(i);
    if (u) u.push(t);
    else S.set(i, [t]);
  }
  let I = new Map();
  for (let { rawName: t, socks: i } of h) {
    let u = wRe(t);
    if (u === null || !f(u)) continue;
    let c = Us(u),
      w = I.get(c) ?? new Set();
    for (let G of i) w.add(G);
    I.set(c, w);
  }
  return {
    candidates: x,
    byName: S,
    byTokenOnly: R.slice(0, b.length),
    remoteNamesClaimedLocally: I,
  };
}
function gvn(e, n, s) {
  let o = e.get(n);
  if (!o || o.length === 0) return;
  let d = s === void 0 ? [] : o.filter((l) => l.name === s),
    r = d.length > 0 ? d : o,
    a = L(r, 0);
  if (a.where === "in-process") return { kind: "one", candidate: a };
  return { kind: "ambiguous" };
}
function bot(e) {
  return `${e.name} [${e.ref}]`;
}
function W1s(e) {
  return e === "remote" ? `${G1s(e)} (Remote Control)` : G1s(e);
}
function G1s(e) {
  switch (e) {
    case "in-process":
      return "in this session";
    case "cloud":
      return "in the cloud";
    case "remote":
      return "on another machine";
    case "this-machine":
      return "on this machine";
  }
}
function O8t(e, n) {
  let s =
      e.kind === "main"
        ? "main conversation"
        : e.kind === "session" || e.kind === "cloud-session" || e.kind === "bridge-session"
          ? "Claude session"
          : e.kind,
    o = W1s(e.where),
    d =
      e.lastActive === void 0
        ? ""
        : `, ${e.kind === "subagent" ? "started" : "active"} ${Mn(Math.max(0, n - e.lastActive), { mostSignificantOnly: !0 })} ago`;
  return `${bot(e)} \u2014 ${s}, ${o}${d}`;
}
var K = tF;
function wRe(e) {
  if (typeof e !== "string") return null;
  return (
    [
      ...AOa(e)
        .replace(/[\p{Cc}\p{Cf}\p{Cs}]/gu, (s) => (/\s/.test(s) ? s : ""))
        .replace(/\s+/g, " ")
        .trim(),
    ]
      .slice(0, K)
      .join("")
      .trim() || "untitled session"
  );
}
function dNr(e, n) {
  return e.find((s) => s.name === n) ?? e.find((s) => wRe(s.name) === n);
}
function vFo(e) {
  let n = wRe(e);
  return n !== null && !TFo(n) && A7(n) ? n : null;
}
function DWe(e) {
  let n = vFo(e);
  return n !== null && !Z_d(Us(n)) && !N.test(Us(n)) ? n : null;
}
function EFo(e) {
  let n = wRe(e);
  return n !== null && f(n) && DWe(n) !== null && !J2(n) ? n : null;
}
function f(e) {
  return !TFo(e) && A7(e) && !e.includes("@") && e !== "*";
}
var N = /^local_[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/;
function E(e) {
  return N.exec(e)?.[0] === e;
}
function TFo(e, n = e) {
  return P(e) || (Dfa(n) && oXr());
}
function t7n(e) {
  let n = wRe(e);
  return n !== null && TFo(n) && !P(n) ? DWe(gzr($Ge(n))) : null;
}
function P(e) {
  let n = Us(e);
  return (
    gb(e).scheme !== "other" ||
    gb(n).scheme !== "other" ||
    YIa(n) ||
    qIa(e) ||
    qIa(n) ||
    E(n) ||
    Mfa(e) ||
    Mfa(n) ||
    _on(e) !== e
  );
}
function W(e) {
  let n = e.map((r) => g(r.kind, AFo(r))),
    s = X().map((r) => g("session", r)),
    o = C([...n, ...s]).sort(),
    d = new Map();
  for (let [r, a] of o.entries()) {
    let l = Math.max(r > 0 ? A(a, o[r - 1]) : 0, r + 1 < o.length ? A(a, o[r + 1]) : 0);
    d.set(a, Math.min(a.length, Math.max(p, l + 1)));
  }
  return e.map((r, a) => {
    let l = L(n, a);
    return { ...r, ref: l.slice(0, d.get(l)) };
  });
}
function A(e, n) {
  let s = 0;
  while (s < e.length && s < n.length && e[s] === n[s]) s++;
  return s;
}
function g(e, n) {
  return String(
    po(e === "cloud-session" || e === "bridge-session" ? `bridge-session:${d8(n)}` : `${e}:${n}`),
  );
}
function AFo(e) {
  return e.stableId ?? e.id;
}
function X() {
  let e = h0.CLAUDE_CODE_MESSAGING_SOCKET;
  return e === void 0 ? [] : M(e);
}
function WQi(e) {
  return POe() ? Znn(B()) : e;
}
function M(e) {
  let n = WQi(e);
  return n === e ? [e] : [n, e];
}
function GQi(e, n) {
  return M(n).some((s) => q(e, "session", s));
}
function _(e) {
  let n = [];
  for (let o of e) {
    let d = n.filter((a) => a.records.some((l) => X2e(l.sock, o.sock))),
      r = { records: [], claims: new Set() };
    for (let a of d) {
      r.records.push(...a.records);
      for (let l of a.claims) r.claims.add(l);
    }
    if ((r.records.push(o), o.sessionId !== void 0)) r.claims.add(o.sessionId);
    (n = n.filter((a) => !d.includes(a))), n.push(r);
  }
  let s = new Map();
  for (let o of n) for (let d of o.records) s.set(d, o);
  return s;
}
function v(e, n, s) {
  let o = new Set([e]),
    d = new Set();
  for (let r of n) {
    if (r.sessionId === void 0) continue;
    if (o.has(r.sessionId)) d.add(r.sessionId);
    o.add(r.sessionId);
  }
  for (let r of new Set(s.values())) if (r.records.length > 1) for (let a of r.claims) d.add(a);
  return d;
}
function E1l(e, n, s) {
  if (s) return !0;
  let o = B(),
    d = e.filter(OBt);
  if (n !== void 0) d.push({ sock: n, sessionId: o });
  let r = _(d);
  return v("", d, r).has(o);
}
function I8t(e, n) {
  return g(e, n).slice(0, p);
}
function q(e, n, s) {
  return e.length >= p && g(n, s).startsWith(e);
}
function n7n(e) {
  return new Set(e.flatMap((n) => (n.bridgeSessionId ? [Bn(n.bridgeSessionId)] : [])));
}
function M8t(e, n) {
  let s = Bn(n);
  return e.some((o) => o.bridgeSessionId !== void 0 && Bn(o.bridgeSessionId) === s);
}
export {
  U1s,
  lNr,
  B1s,
  w_t,
  j1s,
  BQi,
  YLt,
  hvn,
  d0e,
  P8t,
  J2,
  jQi,
  b_t,
  e9,
  Rde,
  gvn,
  bot,
  W1s,
  G1s,
  O8t,
  wRe,
  dNr,
  vFo,
  DWe,
  EFo,
  TFo,
  t7n,
  AFo,
  WQi,
  GQi,
  E1l,
  I8t,
  n7n,
  M8t,
};
