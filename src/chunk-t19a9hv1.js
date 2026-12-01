// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Yn } from "/$bunfs/root/chunk-146dcaqz.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { _8e, RYs, ZKo, PYs } from "/$bunfs/root/chunk-xqza341a.js";
import { obt } from "/$bunfs/root/chunk-eb9c54h2.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var nPo = "[Artifact comment sent to Claude]",
  oPo = "Artifact: ",
  h = "Comment thread: ",
  c = "Sent to Claude at: ",
  DTr = "[Artifact comments sent to Claude]",
  E = "Comment threads: ",
  xWi = "desktop_app",
  L = 5000,
  O = 100,
  w = 32,
  I = 256,
  A = 32,
  R = "tengu_madrone_spindle_corbel";
function LTr() {
  return S(R, !1) === !0;
}
var f = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/,
  k = /^[1-9][0-9]{0,5}$/;
function MRs(e) {
  return e != null && f.test(e);
}
function u(e, t, n) {
  return `${e.toLowerCase()}:${t.toLowerCase()}:${n}`;
}
function _(e, t) {
  return `${e.toLowerCase()}:*:${t}`;
}
function yqn(e) {
  let t = _qn(e);
  return t !== null && (t.startsWith(nPo) || t.startsWith(DTr));
}
function l6t(e) {
  if (!e.startsWith(nPo)) return null;
  let t = e.split(
    `
`,
    4,
  );
  if (t[1] === void 0 || t[2] === void 0 || t[3] === void 0 || t[0] !== nPo) return null;
  let n = t[1],
    o = t[2],
    s = t[3];
  if (!n.startsWith(oPo) || !o.startsWith(h) || !s.startsWith(c)) return null;
  let i = Yn(n.slice(oPo.length).trim())?.slug,
    l = o.slice(h.length).trim(),
    r = s.slice(c.length);
  if (i === void 0 || ct(l) === null || !f.test(r)) return null;
  return { slug: i, threadId: l, gestureAt: r };
}
function C(e) {
  if (!e.startsWith(DTr)) return null;
  let t = e.split(
    `
`,
    4,
  );
  if (t[1] === void 0 || t[2] === void 0 || t[3] === void 0 || t[0] !== DTr) return null;
  let n = t[1],
    o = t[2],
    s = t[3];
  if (!n.startsWith(oPo) || !o.startsWith(E) || !s.startsWith(c)) return null;
  let i = Yn(n.slice(oPo.length).trim())?.slug,
    l = o.slice(E.length),
    r = s.slice(c.length);
  if (i === void 0 || !k.test(l) || !f.test(r)) return null;
  return { slug: i, count: Number(l), gestureAt: r };
}
function x(e) {
  let t = l6t(e);
  if (t !== null) return u(t.slug, t.threadId, t.gestureAt);
  let n = C(e);
  return n === null ? null : _(n.slug, n.gestureAt);
}
var y = /\[Artifact comments? sent to Claude\][^\n]{0,200}\nArtifact:[ \t]*(\S+)/g,
  v =
    /(?:in artifact ([0-9a-f-]{36}) \u2014 [^\n[\]]{0,200}?; )?fenced as page-quote-|\[Sent to Claude from an artifact(?:'|&#39;)s page\](?:\nArtifact: ([^\s[]+))?/g,
  T =
    "resolve it yourself only if I ask you to in this session. If you have no tool that can reply in the thread, or it cannot post your reply, answer here in the session instead.";
function HTr(e) {
  let t = b(e).join(`
`);
  for (let [, n] of t.matchAll(y)) {
    let o = Yn(n ?? "")?.slug;
    if (o !== void 0) ZKo(o);
  }
  g(e, void 0);
}
function b(e) {
  return Array.isArray(e) ? e.map((t) => _qn([t]) ?? "") : [_qn(e) ?? ""];
}
function g(e, t) {
  let n = b(e);
  for (let [o, s] of n.entries()) {
    let i = o === n.length - 1 ? t : void 0;
    for (let [, r, d] of s.matchAll(v)) PYs(r ?? Yn(d ?? "")?.slug ?? i);
    let l = s.trimEnd().endsWith(T);
    for (let r of s.matchAll(y))
      if (r[0].startsWith(nPo) && !(l && r.index === 0)) PYs(Yn(r[1] ?? "")?.slug);
  }
}
function kTl(e) {
  if (e.seededSummon !== !0) return (HTr(e.value), null);
  let t = _qn(e.value),
    n = t === null ? null : x(t);
  if (t === null || n === null) return (HTr(e.value), null);
  let o = l6t(t);
  if (o !== null) RYs(o.slug, o.threadId, o.gestureAt);
  else {
    let s = C(t);
    if (s !== null) _8e(s.slug);
  }
  if ((g(e.value, o?.slug), e.shouldQuery === !1)) return null;
  if ((D([n]), o !== null)) N(n, o);
  return n;
}
function vTl(e) {
  if (e.seededSummon !== !0) return (HTr(e.value), null);
  if (e.shouldQuery === !1) return null;
  let t = _qn(e.value),
    n = t === null ? null : x(t);
  if (t === null || n === null) return null;
  let o = l6t(t);
  if (o !== null) RYs(o.slug, o.threadId, o.gestureAt);
  return (g(e.value, o?.slug), D([n]), n);
}
function N(e, t) {
  let { open: n } = le().summonSeeds;
  n.delete(e),
    n.set(e, {
      slug: t.slug.toLowerCase(),
      threadId: t.threadId.toLowerCase(),
      gestureAt: t.gestureAt,
    });
  while (n.size > A) {
    let o = n.keys().next().value;
    if (o === void 0) break;
    n.delete(o);
  }
}
function ETl(e, t, n) {
  let { open: o, settled: s } = le().summonSeeds,
    i = e.toLowerCase(),
    l = t.toLowerCase();
  for (let [d, a] of o) if (a.slug === i && a.threadId === l) o.delete(d);
  let r = n == null ? null : l6t(n);
  if (r !== null && r.slug.toLowerCase() === i && r.threadId.toLowerCase() === l) {
    let d = u(r.slug, r.threadId, r.gestureAt);
    s.delete(d), s.add(d);
    while (s.size > A) {
      let a = s.values().next().value;
      if (a === void 0) break;
      s.delete(a);
    }
  }
}
function TTl(e) {
  return le().summonSeeds.settled.has(u(e.slug, e.threadId, e.gestureAt));
}
function ATl(e) {
  return le().summonSeeds.open.get(u(e.slug, e.threadId, e.gestureAt));
}
function CTl(e) {
  return (
    e.declared === !0 &&
    !e.isRemoteIO &&
    e.isSynthetic !== !0 &&
    !e.peerDelivered &&
    e.inboundOrigin === void 0 &&
    (e.clientPlatform === void 0 || e.clientPlatform === xWi)
  );
}
function RTl(e, t) {
  let n = [];
  for (let o of t) for (let s of obt(o)) if (MRs(s.toClaudeAt)) n.push(u(e, o.id, s.toClaudeAt));
  return (M(le().summonSeeds.readClaims, n, I), n.length);
}
function M(e, t, n) {
  for (let o of t) e.delete(o), e.add(o);
  while (e.size > n) {
    let o = e.values().next().value;
    if (o === void 0) break;
    e.delete(o);
  }
}
function D(e) {
  M(le().summonSeeds.claims, e, w);
}
var p = { hostSeeded: !0 };
function NTr(e, t, n, o = p) {
  return le().summonSeeds.readClaims.has(u(e, t, n)) || (o.hostSeeded && DRs(e, t, n));
}
function DRs(e, t, n) {
  let { claims: o } = le().summonSeeds;
  return o.has(u(e, t, n)) || o.has(_(e, n));
}
function m(e, t, n, o = p) {
  return n.length > 0 && n.every((s) => NTr(e, t, s, o));
}
function PWi(e, t, n, o = p) {
  if (!m(e, t, n, o)) return !1;
  let { claims: s, readClaims: i } = le().summonSeeds;
  for (let l of n) if ((i.delete(u(e, t, l)), o.hostSeeded)) s.delete(u(e, t, l));
  return !0;
}
function xTl(e, t, n) {
  let { readClaims: o } = le().summonSeeds;
  for (let s of n) o.delete(u(e, t, s));
}
async function PTl(e, t, n, o) {
  let s = le().summonSeeds.graceMsOverride ?? L,
    i = Date.now() + s;
  while (Date.now() < i) {
    if (o.aborted) return !1;
    if (m(e, t, n)) return !0;
    await G(Math.min(O, Math.max(1, i - Date.now())), o);
  }
  return m(e, t, n);
}
function _qn(e) {
  if (typeof e === "string") return e;
  if (Array.isArray(e)) {
    let t = e.at(-1);
    if (De(t) && t.type === "text" && typeof t.text === "string") return t.text;
  }
  return null;
}
export {
  nPo,
  oPo,
  DTr,
  xWi,
  LTr,
  MRs,
  yqn,
  l6t,
  HTr,
  kTl,
  vTl,
  ETl,
  TTl,
  ATl,
  CTl,
  RTl,
  NTr,
  DRs,
  PWi,
  xTl,
  PTl,
  _qn,
};
