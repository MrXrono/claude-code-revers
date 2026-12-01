// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { e2, Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { nr, B, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { zUe } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { A, b, q, G6, ole } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import {
  HOd,
  cn,
  Qo,
  Sy,
  Zut,
  mC,
  nc,
  Jz,
  CM,
  Kv,
  V_e,
  kX,
  B6,
  Td,
  Hc,
  wqe,
  wI,
  T1,
  _R,
  wu,
  Oa,
  Ab,
  BV,
  SR,
} from "/$bunfs/root/chunk-8e8ebty4.js";
import { ior } from "/$bunfs/root/chunk-q53r2f9y.js";
import { ot, La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ni, ozt } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { zb, vKa } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { Eb, GW, Kz } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { og, yKa } from "/$bunfs/root/chunk-4cbfq75c.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import {
  appendFile as Ne,
  lstat as hn,
  mkdir as St,
  rename as vt,
  stat as mn,
  symlink as yn,
  unlink as Ie,
} from "fs/promises";
import { basename as kn, dirname as ne, isAbsolute as wn, join as J, resolve as Rt } from "path";
function jS(e) {
  return { ok: !0, value: e };
}
function xm(e) {
  return { ok: !1, error: e };
}
class He extends Error {
  constructor(e) {
    super("Result was an error (see .error)");
    (this.name = "ResultError"), Object.defineProperty(this, "error", { value: e, enumerable: !1 });
  }
}
function bPd(e) {
  if (e.ok) return e.value;
  throw new He(e.error);
}
var kb = {
  home: (e) => ({ space: "home", path: e }),
  workspace: (e) => ({ space: "workspace", path: e }),
  system: (e) => ({ space: "system", path: e }),
  userNamed: (e) => ({ space: "userNamed", path: e }),
};
function K2a(e) {
  if (typeof e !== "object" || e === null) return !1;
  let n = Reflect.get(e, "code"),
    r = Reflect.get(e, "telemetryCode");
  return (
    n === "Failed" && typeof r === "string" && (ole(r) !== void 0 || /^ERR_[A-Z0-9_]+$/.test(r))
  );
}
function kPd(e) {
  if (K2a(e)) {
    if (e.cause instanceof Error) return e.cause;
    return Object.assign(new A(bn(e), "host file operation refused by the storage backend"), {
      code: e.telemetryCode,
      cause: e,
    });
  }
  return Object.assign(
    new A(bn(e), "host file operation could not be performed by the storage backend"),
    { cause: e },
  );
}
var ve = globalThis.process?.getBuiltinModule?.("async_hooks"),
  We = ve !== void 0,
  xe = ve
    ? new ve.AsyncLocalStorage()
    : {
        run: (e, n) => n(),
        getStore: () => {
          return;
        },
      };
function Ee({
  writeBatch: e,
  sizeOf: n,
  flushIntervalMs: r = 1000,
  maxBufferSize: i = 100,
  maxBufferBytes: s = 1 / 0,
  immediateMode: o = !1,
}) {
  let a = [],
    l = 0,
    u = null,
    f = null;
  function c() {
    if (u) clearTimeout(u), (u = null);
  }
  function h(E) {
    try {
      e(E);
    } catch {}
  }
  function m() {
    if (f) h(f), (f = null);
    if (a.length === 0) return;
    h(a), (a = []), (l = 0), c();
  }
  function k() {
    if (!u) u = setTimeout(m, r);
  }
  function L() {
    if (f) {
      f.push(...a), (a = []), (l = 0), c();
      return;
    }
    let E = a;
    (a = []),
      (l = 0),
      c(),
      (f = E),
      setImmediate(() => {
        let x = f;
        if (((f = null), x)) h(x);
      });
  }
  return {
    write(E) {
      if (o) {
        h([E]);
        return;
      }
      if ((a.push(E), (l += n(E)), k(), a.length >= i || l >= s)) L();
    },
    flush: m,
    dispose() {
      m();
    },
  };
}
function vPd({
  writeFn: e,
  flushIntervalMs: n,
  maxBufferSize: r,
  maxBufferBytes: i,
  immediateMode: s,
}) {
  return Ee({
    writeBatch: (o) => e(o.join("")),
    sizeOf: (o) => o.length,
    flushIntervalMs: n,
    maxBufferSize: r,
    maxBufferBytes: i,
    immediateMode: s,
  });
}
function It(e) {
  if (typeof e === "function") return e;
  if (Symbol.asyncDispose in e) return () => e[Symbol.asyncDispose]();
  return () => e[Symbol.dispose]();
}
class de {
  #e = new Set();
  #t = !1;
  get drainStarted() {
    return this.#t;
  }
  register(e) {
    let n = It(e);
    this.#e.add(n);
    let r = () => {
      this.#e.delete(n);
    };
    return Object.assign(r, { [Symbol.dispose]: r });
  }
  async drain() {
    this.#t = !0;
    let e = Array.from(this.#e);
    this.#e.clear();
    let r = (await Promise.allSettled(e.map(async (i) => i()))).find(
      (i) => i.status === "rejected",
    );
    if (r !== void 0) throw r.reason;
  }
  async [Symbol.asyncDispose]() {
    await this.drain();
  }
  get sizeForTesting() {
    return this.#e.size;
  }
}
class Me {
  cleanup = new de();
  preExitFlush = new de();
  preExitFlushWaits = new Map();
  sends = new de();
  sendsInFlight = Promise.resolve();
}
var _t = new W(() => new Me());
function j() {
  return nr(_t);
}
var _F = 2000;
function Ut(e) {
  return j().cleanup.register(e);
}
async function bCt(e) {
  let n = j(),
    r = n.cleanup.drain(),
    i = n.sends.drain().catch(() => {});
  if (e?.leavesSendsInFlight) return ((n.sendsInFlight = ue(i, _F)), r);
  return (await Promise.allSettled([r, i]), r);
}
function EPd(e) {
  return j().sends.register(e);
}
function TPd() {
  return j().sendsInFlight;
}
function nm() {
  return j().cleanup.drainStarted;
}
function RE(e, n) {
  let { preExitFlush: r, preExitFlushWaits: i } = j(),
    s = r.register(e);
  if (n !== void 0) i.set(e, { mayWaitMs: n, unregister: s });
  let o = () => {
    i.delete(e), s();
  };
  return Object.assign(o, { [Symbol.dispose]: o });
}
function V2a() {
  return Math.max(0, ...Array.from(j().preExitFlushWaits.values(), (e) => e.mayWaitMs));
}
async function APd() {
  let { preExitFlushWaits: e } = j(),
    n = new de();
  e.forEach(({ unregister: r }, i) => {
    r(), n.register(i);
  }),
    e.clear(),
    await n.drain();
}
async function yis() {
  let { preExitFlush: e, preExitFlushWaits: n } = j();
  n.clear(), await e.drain();
}
class Ue {
  parsed = new Map();
  lookup(e) {
    return this.parsed.get(e);
  }
  remember(e, n) {
    this.parsed.set(e, n);
  }
  reset() {
    this.parsed.clear();
  }
}
var je = new Ue();
function Ve(e) {
  let n = je.lookup(e);
  if (n !== void 0) return n;
  let r = Ct(e);
  return (je.remember(e, r), r);
}
function Ct(e) {
  if (!e || e.trim() === "") return null;
  let n = e
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  if (n.length === 0) return null;
  let r = n.some((o) => o.startsWith("!")),
    i = n.some((o) => !o.startsWith("!"));
  if (r && i) return null;
  let s = n.map((o) => o.replace(/^!/, "").toLowerCase());
  return { include: r ? [] : s, exclude: r ? s : [], isExclusive: r };
}
function Bt(e) {
  let n = [],
    r = e.match(/^MCP server ["']([^"']+)["']/);
  if (r && r[1]) n.push("mcp"), n.push(r[1].toLowerCase());
  else {
    let o = e.match(/^([^:[]+):/);
    if (o && o[1]) n.push(o[1].trim().toLowerCase());
  }
  let i = e.match(/^\[([^\]]+)]/);
  if (i && i[1]) n.push(i[1].trim().toLowerCase());
  if (e.toLowerCase().includes("1p event:")) n.push("1p");
  let s = e.match(/:\s*([^:]+?)(?:\s+(?:type|mode|status|event))?:/);
  if (s && s[1]) {
    let o = s[1].trim().toLowerCase();
    if (o.length < 30 && !o.includes(" ")) n.push(o);
  }
  return Array.from(new Set(n));
}
function Ht(e, n) {
  if (!n) return !0;
  if (e.length === 0) return !1;
  if (n.isExclusive) return !e.some((r) => n.exclude.includes(r));
  else return e.some((r) => n.include.includes(r));
}
function Ge(e, n) {
  if (!n) return !0;
  let r = Bt(e);
  return Ht(r, n);
}
import * as p from "fs";
import {
  appendFile as Jt,
  copyFile as Kt,
  link as zt,
  lstat as Oe,
  mkdir as Yt,
  open as G,
  readdir as qt,
  readFile as Je,
  readlink as Xt,
  realpath as Qt,
  rename as Zt,
  rmdir as en,
  rm as tn,
  stat as Ke,
  unlink as nn,
} from "fs/promises";
import { homedir as ze } from "os";
import * as d from "path";
import { realpath as Wt } from "fs";
var Mt = (e) =>
  new Promise((n, r) => {
    Wt(e, (i, s) => (i === null ? n(s) : r(i)));
  });
var Pe = [];
function o$n() {
  return Pe.pop() ?? Buffer.allocUnsafeSlow(65536);
}
function r$n(e, n) {
  if ((e.fill(0, 0, Math.min(n, e.length)), Pe.length < 2)) Pe.push(e);
}
import { writeFileSync as Vt } from "fs";
var sr = (() => {
  let e = process.env.CLAUDE_CODE_SLOW_OPERATION_THRESHOLD_MS;
  if (e !== void 0) {
    let n = Number(e);
    if (!Number.isNaN(n) && n >= 0) return n;
  }
  return 1 / 0;
})();
var Gt = { [Symbol.dispose]() {} };
function $t() {
  return Gt;
}
var vb = $t;
function y(e, n, r) {
  return JSON.stringify(e, n, r);
}
function QY(e) {
  return (
    JSON.stringify(e) +
    `
`
  );
}
function ts(e) {
  return JSON.stringify(e);
}
function Jpo(e) {
  using n = vb`jsonlJoin(${e.length})`;
  let r = "";
  for (let i = 0; i < e.length; i++)
    r +=
      JSON.stringify(e[i]) +
      `
`;
  return r;
}
var te = (e, n) => {
  using r = vb`JSON.parse(${Fe(e)})`;
  return typeof n > "u" ? JSON.parse(e) : JSON.parse(e, n);
};
function di(e) {
  return JSON.parse(e);
}
function Tl(e, n) {
  using r = vb`structuredClone(${Fe(e)})`;
  return structuredClone(e, n);
}
function uln(e, n, r) {
  using i = vb`fs.writeFileSync(${e}, ${Fe(n)})`;
  Vt(e, n, r);
}
function Fe(e) {
  return typeof e === "string" ? e.length : e;
}
var rn = "\u2192";
function sn() {
  return p.constants.O_NOFOLLOW | p.constants.O_NONBLOCK;
}
function tee() {
  return p.constants.O_RDONLY | p.constants.O_NONBLOCK | p.constants.O_NOCTTY;
}
var ee = /\/+/;
function Qpo(e, n) {
  let r = (l) => l.split(ee).filter(Boolean),
    i = d.resolve(e),
    s = d.resolve(n),
    o = r(i),
    a = r(s);
  return (
    d.parse(i).root === d.parse(s).root && o.length < a.length && o.every((l, u) => l === a[u])
  );
}
function Ye(e) {
  let n = "";
  for (let i of e.split(/([\\/]+)/)) {
    if (i === "." || i === "..") break;
    n += i;
  }
  let r = n.replace(/(?<=[^\\/])[\\/]+$/, "");
  return r === "" ? e : r;
}
function et(e, n) {
  if (n?.surfaceNetworkRaw === !0 || !og() || e.includes("\uFFFD")) return e;
  let r = [];
  for (let i of e.split(d.sep)) {
    if (i === ".." && r.length > 1) break;
    if (i === "..") r.pop();
    else if (i !== "" && i !== ".") r.push(i);
  }
  return d.sep + r.join(d.sep);
}
function on(e) {
  if (e.startsWith("\\\\")) return Ye(e);
  let n = e.replace(/^\/+/, "/"),
    r = wqe(n);
  if (r !== null) return r;
  return Ye(e);
}
var tt = on;
function he(e, n, r) {
  let i = nc(e);
  if (n.length === 0 || i || n.some((s) => s === "." || s === "..")) {
    if (r !== void 0 && (n.length > 0 || i)) r(d.join(e, ...n));
    return i ? tt(e) : e;
  }
  return d.join(e, ...n);
}
var x_ = "\x00unverified-ancestry",
  WD = "\x00opaque-link-text";
function De(e) {
  return Sy(d.isAbsolute(e) ? e : e.replace(/^(?:\.\.(?:[\\/]+|$))+/, ""));
}
function Sis(e, n = !1, r = !0) {
  return (
    e.includes("\uFFFD") ||
    De(e) ||
    (n &&
      (/^(?:[A-Za-z]:(?![\\/])|[\\/](?![\\/]))/.test(e) ||
        (/^[\\/]{2}\?[\\/]/.test(e) && !/^[\\/]{2}\?[\\/](?:[A-Za-z]:[\\/]|UNC[\\/])/i.test(e)) ||
        e
          .split(/[\\/]/)
          .some((i) => i !== "." && i !== ".." && (/[. ]$/.test(i) || (r && HOd(i))))))
  );
}
function eKa(e) {
  return e !== void 0 && e !== x_;
}
function wis(e) {
  return Object.assign(Error("ELOOP: symbolic link chain too long to vet"), {
    code: "ELOOP",
    path: e,
  });
}
function qe(e, n, r = !1, i = !1, s = !1) {
  if (n?.unreadableAncestry !== "unverified") return;
  let o = e !== void 0 && typeof e === "object" && "errno" in e ? e.errno : void 0;
  if (o === "ENOENT" || o === "ENOTDIR") return;
  if (o === "ENAMETOOLONG" && !r && !i && !s) return;
  return x_;
}
function ge(e) {
  return T1(e);
}
function pe(e, n) {
  return n !== void 0 && n.some((r) => T1(r) && !B6(e, r) && (nt(e, r) || Td(e)));
}
function Xe(e, n) {
  return n !== void 0 && n.some((r) => T1(r) && nt(r, e));
}
function nt(e, n) {
  let r = (o) => (o.length > 1 ? o.replace(/\/+$/, "") : o),
    [i, s] = [r(e), r(n)];
  return i === s || i.startsWith(s === "/" ? s : s + "/");
}
function Y(e, n) {
  return n === void 0 || n.every((r) => B6(e, r));
}
function me(e, n) {
  return n === void 0 || n.every((r) => V_e(e, r));
}
function Qe(e, n, r) {
  let i = Td(e) ? wqe(e) : null;
  if (i === null || !Y(i, n)) return;
  let s = d.join(e);
  if (Td(s) && kX(s) === kX(i)) return s;
  return he(e, [], r);
}
function rt(e) {
  if (e?.anchors !== void 0 && e.anchors.length > 0) return e.anchors;
  return e?.anchor !== void 0 ? [e.anchor] : void 0;
}
function jW(e, n = {}) {
  if (Sy(e) || Oa(e) || Hc(e) || wI(e)) return !0;
  let r = kg(cC, e, N_e());
  if (r === WD && n.opaqueLinkText === "throw")
    throw Object.assign(
      Error("ELOOP: symbolic link on the way cannot be checked without following it"),
      { code: "ELOOP", path: e },
    );
  return r !== void 0;
}
async function ECt(e) {
  return Sy(e) || Oa(e) || Hc(e) || wI(e) || (await WW(cC, e, N_e())) !== void 0;
}
function fln(e, n = cC) {
  return st(e, n, P_());
}
function tKa(e, n = cC) {
  return st(e, n, { surfaceNetworkRaw: !0, unreadableAncestry: "unverified" });
}
function st(e, n, r) {
  return Sy(e) || Oa(e) || Hc(e) || wI(e) || kg(n, e, r) !== void 0;
}
async function Xae(e, n = cC) {
  return Sy(e) || Oa(e) || Hc(e) || wI(e) || (await WW(n, e, P_())) !== void 0;
}
async function Eut(e, n, r = cC) {
  if (Sy(e)) return !0;
  if (Oa(e)) return !0;
  if (Hc(e)) {
    let i = kX(e);
    if (i === null || n === null || i !== kX(n)) return !0;
  }
  if (wI(e)) return !0;
  return (await sfi(e, n, { fsImpl: r })).verdict !== "clean";
}
async function sfi(e, n, { fsImpl: r = cC, signal: i } = {}) {
  let s = await WW(r, e, { ...(n === null ? {} : { anchor: n }), ...P_() }, i);
  if (s === void 0) return { verdict: "clean" };
  if (s === x_ || s === WD) return { verdict: "unverified" };
  return { verdict: "network", reaches: s };
}
function P_() {
  return { surfaceNetworkRaw: !0, unreadableAncestry: "unverified", ...N_e() };
}
function N_e() {
  return { literalLinkText: "undecodable" };
}
function kg(e, n, r) {
  return ut(ye(n, r), (i) => {
    if (i.kind === "lstat") return e.lstatSync(i.path, at) ?? lt;
    if (i.kind === "opendirNofollow") return (e.openDirNoFollowSync(i.path), "ok");
    return e.readlinkSync(i.path);
  });
}
function WW(e, n, r, i, s) {
  return an(ye(n, r), i, async (o) => {
    if (o.kind === "lstat") {
      if (s === void 0) return e.lstat(o.path);
      let a;
      try {
        a = await e.lstatBigint(o.path);
      } catch (l) {
        throw (s(o.path, void 0), l);
      }
      return (s(o.path, a), a);
    }
    if (o.kind === "opendirNofollow") return (await e.openDirNoFollow(o.path), "ok");
    return e.readlink(o.path);
  });
}
var at = { throwIfNoEntry: !1 },
  lt = { errno: "ENOENT" };
function ut(e, n) {
  let r;
  for (;;) {
    let i = e.next(r);
    if (i.done) return i.value;
    try {
      r = n(i.value);
    } catch (s) {
      r = { errno: b(s) };
    }
  }
}
async function an(e, n, r) {
  let i;
  for (;;) {
    let s = e.next(i);
    if (s.done) return s.value;
    if (n?.aborted === !0) return x_;
    try {
      i = await r(s.value);
    } catch (o) {
      i = { errno: b(o) };
    }
  }
}
async function dt(e, n, r, i, s) {
  let o = Symbol("cut short"),
    a,
    l =
      n === void 0
        ? void 0
        : new Promise((f) => {
            (a = () => f(o)), n.addEventListener("abort", a, { once: !0 });
          }),
    u;
  try {
    for (;;) {
      let f = e.next(u);
      if (f.done) return f.value;
      if (n?.aborted === !0 || r?.(f.value) === !1) return s;
      let c = i(f.value).catch((m) => ({ errno: b(m) })),
        h = await (l === void 0 ? c : Promise.race([c, l]));
      if (h === o) return s;
      u = h;
    }
  } finally {
    if (a !== void 0) n?.removeEventListener("abort", a);
  }
}
function* ye(e, n) {
  let r = rt(n),
    i = (g) => ge(g) && (n?.surfaceNetworkRaw === !0 || r !== void 0 || _R(g) || Td(g));
  if (i(e) && !pe(e, r)) return e;
  if ((Qo(e) && !wu(e) && me(e, r)) || (Td(e) && Y(e, r))) return;
  let s = d.resolve(e),
    o = d.parse(s).root,
    a = o,
    l = s.slice(o.length).split(ee).filter(Boolean),
    u = 0,
    f,
    c = l.length,
    h = !1,
    m = !1,
    k,
    L = 64,
    E = () => l.some((g) => nc(g)),
    x = () => /[. ]$/.test(l[0]);
  while (l[0] !== void 0 && u < L) {
    if (h && nc(l[0])) return x_;
    let g = d.join(a, l[0]);
    if ((Td(g) && Y(g, r)) || (i(g) && !(pe(g, r) || Xe(g, r))))
      return he(g, l.slice(1), n?.onCollapsedLanding);
    if (Kv(g)) {
      if (n?.surfaceNetworkRaw === !0 || n?.unreadableAncestry === "unverified") return x_;
      return he(g, l.slice(1), n?.onCollapsedLanding);
    }
    let I = !1;
    if (I && d.dirname(g) === "/dev/fd" && l.some((_, z) => z > 0 && (_ === ".." || _ === "."))) {
      l.shift();
      while (l[0] === "." && l.length > 1) l.shift();
      a = g;
      continue;
    }
    let S = I ? { errno: "ENOENT" } : yield { kind: "lstat", path: g };
    if (S === void 0 || typeof S === "string" || "errno" in S) {
      if (
        typeof S === "object" &&
        "errno" in S &&
        S.errno !== void 0 &&
        S.errno !== "ENOENT" &&
        S.errno !== "ENOTDIR" &&
        S.errno !== "ENAMETOOLONG"
      ) {
        if (typeof (yield { kind: "opendirNofollow", path: g }) === "string") {
          (m = !0), l.shift(), (a = g);
          continue;
        }
      }
      if (
        n?.launchAncestry &&
        !m &&
        typeof S === "object" &&
        "errno" in S &&
        (S.errno === "EPERM" || S.errno === "EACCES") &&
        Qpo(g, n.launchAncestry)
      ) {
        (h = !0), l.shift(), (a = g);
        continue;
      }
      if (typeof S === "object" && "errno" in S && (S.errno === "ENOENT" || S.errno === "ENOTDIR"))
        n?.onOutcome?.({
          kind: "absent",
          at: a,
          remaining: [...l],
          fromLinkTarget: l.length > c,
          ...(S.errno === "ENOTDIR" && { notAFolder: !0 }),
        });
      return qe(S, n, u > 0, E(), x());
    }
    let T = S;
    if (((m = !0), !T.isSymbolicLink())) {
      l.shift(), (a = g);
      continue;
    }
    u++;
    let D = g + "\x00" + l.join("\x00");
    if ((k ??= new Set()).has(D)) return;
    k.add(D);
    let O = yield { kind: "readlink", path: g };
    if (typeof O !== "string") return qe(O, n, u > 0, E(), x());
    let F = O;
    if (
      n?.literalLinkText !== void 0 &&
      (n.literalLinkText === "undecodable"
        ? F.includes("\uFFFD")
        : Sis(F, void 0, n.literalLinkText === "opaque"))
    )
      return WD;
    if (f !== void 0 && F.includes("\uFFFD")) return f;
    if (!d.isAbsolute(F)) {
      let _ = F.split(ee).filter(Boolean);
      if (n?.surfaceNetworkRaw === !0) {
        let z = Qe(
          (a.endsWith(d.sep) ? a : a + d.sep) + [..._, ...l.slice(1)].join(d.sep),
          r,
          n?.onCollapsedLanding,
        );
        if (z !== void 0) return z;
      }
      l.shift(),
        n?.onHop?.({ composed: d.resolve(a, F, ...l), leaf: l.length === 0, text: F, link: g }),
        (c = Math.min(c, l.length)),
        (l = [..._, ...l]);
      continue;
    }
    let w = F;
    if (n?.surfaceNetworkRaw === !0 && l.length > 1 && wI(w)) {
      let _ = Qe([w, ...l.slice(1)].join(d.sep), r, n?.onCollapsedLanding);
      if (_ !== void 0) return _;
    }
    if (
      (Qo(w) && !wu(w) && me(w, r)) ||
      (Td(et(w, n)) && Y(w, r)) ||
      (!nc(w) && i(w) && !(pe(w, r) || (l.length > 1 && Xe(w, r))))
    )
      return (l.shift(), he(w, l, n?.onCollapsedLanding));
    if (Td(w) || ge(w)) n?.onCollapsedLanding?.(d.join(w, ...l.slice(1)));
    if (Td(w) && Y(w, r)) f ??= tt(w);
    else if (_R(w)) f ??= "/Network";
    if (f !== void 0 && F.includes("\uFFFD")) return f;
    if (n?.surfaceNetworkRaw === !0 && nc(w) && (Qo(w) || Hc(w) || T1(w) || wI(w)))
      return (l.shift(), l.length === 0 ? w : w + d.sep + l.join(d.sep));
    l.shift();
    let X = d.parse(w).root || d.sep,
      Q = d.parse(g).root,
      oe = /^[\\/]$/.test(X) && Q !== "" && !/^[\\/]$/.test(Q);
    if (oe && (n?.surfaceNetworkRaw === !0 || n?.unreadableAncestry === "unverified")) return x_;
    n?.onHop?.({
      composed: l.length === 0 ? w : d.resolve(w, ...l),
      leaf: l.length === 0,
      text: F,
      link: g,
    }),
      (a = oe ? Q : X),
      (m = !1),
      (c = Math.min(c, l.length)),
      (l = [...w.slice(X.length).split(ee).filter(Boolean), ...l]);
  }
  if (
    l.length > 0 &&
    (n?.literalLinkText === "opaque" || n?.literalLinkText === "opaque-except-devices")
  )
    return WD;
  if (l.length > 0) return x_;
  if (u > 0 && wI(a)) return a;
  if (i(a) && !pe(a, r)) return a;
  n?.onOutcome?.({ kind: "resolved", path: a });
  return;
}
function Ao(e, n, r) {
  if ((Qo(n) && !wu(n)) || Td(n) || _R(n))
    return { resolvedPath: n, isSymlink: !1, isCanonical: !1 };
  let i = !1,
    s = !1,
    o = !1,
    a = kg(
      e,
      n,
      r?.judged
        ? {
            literalLinkText: !og() ? "opaque" : "undecodable",
            onHop: ({ link: l }) => {
              (i = !0), (s ||= Zut(l));
            },
            onOutcome: (l) => {
              o = !s && (l.kind === "resolved" || !l.fromLinkTarget);
            },
          }
        : void 0,
    );
  if (a === x_) return { resolvedPath: n, isSymlink: r?.judged === !0, isCanonical: !1 };
  if (a === WD || (a === void 0 && i && !o))
    return { resolvedPath: n, isSymlink: !0, isCanonical: !1 };
  if (a !== void 0) return { resolvedPath: a, isSymlink: !0, isCanonical: !1 };
  try {
    let l = xfe(e, n);
    return { resolvedPath: l, isSymlink: l !== n, isCanonical: !0 };
  } catch (l) {
    let u = b(l);
    return {
      resolvedPath: n,
      isSymlink: r?.judged === !0 && u !== "ENOENT" && u !== "ENOTDIR" && (i || !o),
      isCanonical: !1,
    };
  }
}
function S1(e) {
  let n = zUe();
  if (n === null) return null;
  try {
    let r = d.resolve(n),
      i = d.resolve(e.cwd()),
      s = d.parse(r).root;
    if (s !== d.parse(i).root) return null;
    let o = r.slice(s.length).split(ee).filter(Boolean),
      a = i.slice(s.length).split(ee).filter(Boolean),
      l = 0;
    while (l < o.length && l < a.length && o[l] === a[l]) l++;
    return l > 0 ? d.join(s, ...o.slice(0, l)) : null;
  } catch {
    return null;
  }
}
function xfe(e, n) {
  try {
    return e.realpathSync(n);
  } catch (r) {
    let i = b(r);
    if (i !== "EPERM" && i !== "EACCES") throw r;
    let s,
      o = S1(e);
    if (
      kg(e, n, {
        ...P_(),
        launchAncestry: o,
        onOutcome: (l) => {
          s = l;
        },
      }) !== void 0 ||
      s === void 0
    )
      throw r;
    if (s.kind === "absent")
      throw Object.assign(Error("ENOENT: no such file or directory"), {
        code: "ENOENT",
        syscall: "realpath",
        path: n,
      });
    return cn(s.path);
  }
}
var Tut = "ERR_SYMLINK_TO_NETWORK_PATH";
function GD(e, n, r) {
  let { asWritten: i, opts: s } = gt(e, n, r),
    o,
    a;
  return (
    ht(
      kg(e, i, {
        ...s,
        onOutcome: (l) => {
          (o = ct(l)), (a = ft(l));
        },
      }),
      n,
      i,
    ),
    { ...pt(i), linksResolvedPath: o, absentAt: a }
  );
}
async function _U(e, n, r) {
  let { asWritten: i, opts: s, ownHost: o } = gt(e, n, r),
    a,
    l,
    u,
    f,
    c = !o,
    h = !1,
    m,
    k = [],
    L = {
      ...s,
      onOutcome: (E) => {
        (h = !0), (a = ct(E)), (l = ft(E));
        let x = m,
          g = E.kind === "resolved" && x?.path === E.path;
        (c = !g),
          (f = g ? x.stats : void 0),
          (u =
            g && !Ni(x.stats.ino)
              ? { dev: x.stats.dev, ino: x.stats.ino, ctimeNs: x.stats.ctimeNs }
              : void 0);
      },
    };
  if (
    (ht(
      await WW(
        e,
        i,
        L,
        void 0,
        r?.fileIdentity === !0
          ? (E, x) => {
              if (((m = x === void 0 ? void 0 : { path: E, stats: x }), x?.isSymbolicLink() === !0))
                k.push(x);
            }
          : void 0,
      ),
      n,
      i,
    ),
    !h && m?.stats.isSymbolicLink() === !0)
  )
    c = !0;
  return {
    ...pt(i),
    linksResolvedPath: a,
    absentAt: l,
    ...(u !== void 0 && { identity: u }),
    ...(f !== void 0 && { endStats: f }),
    ...(r?.fileIdentity === !0 && { linksFollowed: k }),
    ...(r?.fileIdentity === !0 && c && { noFileSeen: !0 }),
  };
}
function ct(e) {
  return e.kind === "resolved" ? cn(e.path) : void 0;
}
function ft(e) {
  return e.kind === "absent"
    ? {
        at: e.at,
        remaining: e.remaining,
        fromLinkTarget: e.fromLinkTarget,
        ...(e.notAFolder && { notAFolder: !0 }),
      }
    : void 0;
}
function gt(e, n, r) {
  let i = Ab(n);
  if (CM(i) || mC(i))
    throw Object.assign(
      Error(
        "Refusing to read a file whose path could not be vetted (a device-namespace spelling; use the plain drive or share path)",
      ),
      { code: Tut, path: n, reason: "unexamined" },
    );
  let s = d.isAbsolute(i) ? d.resolve(i) : d.resolve(process.cwd(), i),
    o = Ab(s);
  if (CM(o) || mC(o))
    throw Object.assign(
      Error(
        "Refusing to read a file whose path could not be vetted (a device-namespace spelling; use the plain drive or share path)",
      ),
      { code: Tut, path: n, reason: "unexamined" },
    );
  let a = ge(o) || Td(o) || (Qo(o) && !wu(o));
  return {
    asWritten: o,
    ownHost: a,
    opts: {
      ...(a && { anchors: [o] }),
      surfaceNetworkRaw: !0,
      ...N_e(),
      ...((!a || r?.failClosed) && { unreadableAncestry: "unverified", launchAncestry: S1(e) }),
    },
  };
}
function pt(e) {
  return { resolvedPath: e, isSymlink: !1, isCanonical: !1 };
}
function ht(e, n, r) {
  if (e === void 0) return;
  let i = (o) =>
    Object.assign(
      Error(
        "Refusing to read a file whose path could not be vetted (a component that could not be examined, or a symbolic link chain too long to follow)",
      ),
      { code: Tut, path: n, reason: o },
    );
  if (e === x_) throw i("unexamined");
  if (e === WD)
    throw Object.assign(
      Error(
        'Refusing to read a file whose path could not be vetted: a symbolic link on its path has a target that may lead to a different folder than the one that was checked (such as a target that is not valid UTF-8, or, on Windows, one with ".." after a folder name), or the path runs through too many links. Replace that link, or the chain of links, with a regular folder or file.',
      ),
      { code: Tut, path: n, reason: "unexamined" },
    );
  if (ge(r) && e === r) return;
  if (!(Qo(e) || Hc(e) || ge(e) || wI(e))) throw i("unexamined");
  throw Object.assign(
    Error(
      "Refusing to read a file through a symbolic link that leads onto a network share or automount path; replace the link with a regular file to use it",
    ),
    { code: Tut, path: n, reason: "network" },
  );
}
function ifi(e) {
  return b(e) === Tut;
}
function ctr(e) {
  if (!ifi(e)) return;
  let n = it(e, "reason");
  return n === "network" || n === "unexamined" ? n : void 0;
}
function oqe(e, n, r) {
  let { resolvedPath: i } = Ao(e, n);
  if (r.has(i)) return !0;
  return (r.add(i), !1);
}
var Re = /(^|[\\/])\.\.([\\/]|$)/;
function ln(e, n = "linux") {
  let r = e.replace(n === "win32" ? /[\\/]\.(?=[\\/]|$)/g : /\/\.(?=\/|$)/g, "");
  if (r === "") return e[0];
  if (n === "win32" && /^[A-Za-z]:$/.test(r)) return r + e[2];
  return r;
}
function ZY(e, n, r) {
  let i = rt(r);
  if ((Qo(n) && !wu(n)) || Td(n) || _R(n)) {
    if (i !== void 0 && ((Td(n) && !Y(n, i)) || (Qo(n) && !wu(n) && !me(n, i)))) {
      let c = kg(e, n, { anchors: i, surfaceNetworkRaw: r?.surfaceNetworkRaw });
      if (c === x_ && r?.surfaceNetworkRaw !== !0) {
        if (r?.surfaceDotDotTargets === !0) throw wis(n);
        return n;
      }
      return c;
    }
    return n;
  }
  let s,
    o = kg(
      e,
      n,
      r?.surfaceNetworkRaw === !0
        ? { surfaceNetworkRaw: !0, anchors: i }
        : {
            onOutcome: (c) => {
              if (c.kind === "absent" && !c.remaining.some(Jz)) s = d.join(c.at, ...c.remaining);
            },
          },
    );
  if (o === x_ && r?.surfaceNetworkRaw !== !0) {
    if (r?.surfaceDotDotTargets === !0) throw wis(n);
    return;
  }
  if (o !== void 0) return r?.liveRoutesOnly === !0 ? void 0 : o;
  let a = n,
    l = [],
    u = r?.surfaceDotDotTargets === !0,
    f = (c) => (l.length === 0 ? c : u && Re.test(c) ? [c, ...l].join(d.sep) : d.join(c, ...l));
  while (a !== d.dirname(a)) {
    let c, h;
    try {
      c = e.readlinkSync(a);
    } catch (m) {
      h = b(m);
    }
    if (c !== void 0) {
      if (u && Re.test(c)) return f(d.isAbsolute(c) ? c : d.dirname(a) + d.sep + c);
      let m = d.isAbsolute(c) ? c : d.resolve(d.dirname(a), c);
      if (
        (Qo(m) && !wu(m)) ||
        Td(et(m, r)) ||
        (!nc(m) && (_R(m) || Kv(m))) ||
        (r?.surfaceNetworkRaw === !0 && nc(m))
      ) {
        if (r?.liveRoutesOnly === !0) return;
        return r?.surfaceNetworkRaw === !0 && l.length > 0 ? m + d.sep + l.join(d.sep) : f(m);
      }
      try {
        let k = xfe(e, a);
        return f(k);
      } catch {
        if (r?.liveRoutesOnly === !0) return;
        if (s !== void 0 && !0 && !u && !Jz(n)) return s;
        let k = a,
          L = 0,
          E = 64;
        while (L < E) {
          let x;
          try {
            x = e.readlinkSync(k);
          } catch {
            break;
          }
          if (u && Re.test(x)) {
            k = d.isAbsolute(x) ? x : d.dirname(k) + d.sep + x;
            break;
          }
          let g = d.isAbsolute(x) ? (u ? ln(x) : x) : d.resolve(d.dirname(k), x);
          if (
            (Qo(g) && !wu(g) && me(g, i)) ||
            (Td(g) && Y(g, i)) ||
            _R(g) ||
            Kv(g) ||
            (r?.surfaceNetworkRaw === !0 && nc(g))
          ) {
            k = g;
            break;
          }
          let I;
          try {
            I = e.lstatSync(g);
          } catch {
            k = g;
            break;
          }
          if (!I.isSymbolicLink()) {
            k = g;
            break;
          }
          (k = g), L++;
        }
        if (L >= E && r?.surfaceNetworkRaw === !0) return x_;
        return r?.surfaceNetworkRaw === !0 &&
          l.length > 0 &&
          ((Qo(k) && !wu(k)) || Td(k) || _R(k) || Kv(k) || nc(k))
          ? k + d.sep + l.join(d.sep)
          : f(k);
      }
    }
    if (h === "ENOENT") {
      l.unshift(d.basename(a)), (a = d.dirname(a));
      continue;
    }
    try {
      let m = xfe(e, a);
      if (m !== a) return f(m);
    } catch (m) {
      if (u) throw m;
    }
    return;
  }
  return;
}
function Ze(e) {
  return (Qo(e) && !wu(e)) || Hc(e) || CM(e);
}
function pln(e) {
  return mt(e, !1) ?? e;
}
function nKa(e) {
  return mt(e, !0);
}
function mt(e, n) {
  if (Ze(e)) return e;
  let r = e,
    i = "";
  for (;;) {
    if (!nc(r)) {
      let o = SR(r);
      if (o !== null) {
        let a = i === "" ? o : o.endsWith(d.sep) ? o + i : o + d.sep + i;
        if (Ze(a)) return n ? a : e;
        return a;
      }
      if (n)
        try {
          return (p.lstatSync(r), null);
        } catch (a) {
          if (!q(a)) return null;
        }
    }
    let s = d.dirname(r);
    if (s === r) return e;
    (i = i === "" ? d.basename(r) : d.basename(r) + d.sep + i), (r = s);
  }
}
function Hi(e) {
  return Ae(e, "permission");
}
function gy(e, n, r) {
  return yt(e, "permission", n, r);
}
async function oKa(e, n, r) {
  let i = re(),
    s,
    o = !1;
  return (
    await dt(
      be(e, "permission"),
      n,
      (a) => ((o = a.kind === "realpath" && a.path === e), a.kind === "lstat"),
      async (a) => {
        let l = r.get(a.path);
        if (l === void 0) (l = i.lstat(a.path).finally(() => r.delete(a.path))), r.set(a.path, l);
        let u = await l;
        return ((s = a.path === e ? u : void 0), u);
      },
      void 0,
    ),
    o ? s : void 0
  );
}
function yt(e, n, r, i) {
  let s = re();
  return dt(
    be(e, n),
    r,
    i === void 0 ? void 0 : (o) => i(o.path),
    async (o) => {
      switch (o.kind) {
        case "lstat":
          return s.lstat(o.path);
        case "opendirNofollow":
          return (await s.openDirNoFollow(o.path), "ok");
        case "readlink":
          return s.readlink(o.path);
        case "realpath":
          return s === cC ? cn(await Mt(o.path)) : s.realpath(o.path);
      }
    },
    {
      unresolved: !0,
      requested: e,
      spellings: [e],
      stoppedAt: e,
      leafIsSymlink: !1,
      reason: "cut-short",
    },
  );
}
function e8(e) {
  return bt(Ae(e, "screen"));
}
function bt(e) {
  return {
    paths: e.spellings,
    vetted: !e.unresolved,
    ...(!e.unresolved && e.linkTextClimbs && { linkTextClimbs: e.linkTextClimbs }),
  };
}
async function utr(e) {
  return bt(await yt(e, "screen", void 0));
}
function Ae(e, n) {
  let r = re();
  return ut(be(e, n), (i) => {
    switch (i.kind) {
      case "lstat":
        return r.lstatSync(i.path, at) ?? lt;
      case "opendirNofollow":
        return (r.openDirNoFollowSync(i.path), "ok");
      case "readlink":
        return r.readlinkSync(i.path);
      case "realpath":
        return r.realpathSync(i.path);
    }
  });
}
function* be(e, n) {
  let r = e,
    i = n === "root" || n === "root-alias";
  if (r === "~") r = ze().normalize("NFC");
  else if (r.startsWith("~/")) r = d.join(ze().normalize("NFC"), r.slice(2));
  let s = new Set([r]),
    o = !1,
    a = (P, v = !1, R = !1) => ({
      unresolved: !1,
      requested: r,
      spellings: Array.from(s),
      landing: P,
      leafIsSymlink: v,
      ...(R && { endsUnexamined: R }),
      ...(o && { linkTextClimbs: o }),
    });
  if ((Qo(r) && !wu(r)) || Td(r) || _R(r)) return a(r, !1, !0);
  if (i && (r.includes("\uFFFD") || Zut(r.replaceAll("\\", "/"))))
    return {
      unresolved: !0,
      requested: r,
      spellings: [r],
      stoppedAt: r,
      leafIsSymlink: !1,
      reason: "unexamined",
    };
  let l = re(),
    u = S1(l),
    f = [],
    c,
    h = !1,
    m = !1,
    k = !1,
    L = [],
    E = !1,
    x = !1,
    g = [],
    I = new Set(),
    S = (P) => {
      let v = d.resolve(P);
      if (!I.has(v)) I.add(v), g.push(P);
    },
    T = r,
    D,
    O = 32,
    F = 0,
    w = !1,
    ke = !1,
    X = !1,
    Q = () => F > O || w || X,
    oe = function* (P) {
      let v;
      for (;;) {
        let R = P.next(v);
        if (R.done) return R.value;
        let M = R.value;
        if (
          ((w ||= ke),
          (X ||= Zut(M.path.replaceAll("\\", "/"))),
          (T = M.path),
          M.kind === "readlink")
        )
          (m = !0), F++;
        else D = void 0;
        if (
          ((v = yield M),
          (k ||= typeof v === "string" && v.includes("\uFFFD")),
          typeof v === "object" && "errno" in v)
        )
          if (M.kind === "readlink") E = !0;
          else (D = v.errno), (x ||= M.kind === "opendirNofollow" && v.errno === "ELOOP");
        else if (
          M.kind === "lstat" &&
          typeof v === "object" &&
          v !== null &&
          "isSymbolicLink" in v &&
          !v.isSymbolicLink() &&
          typeof v.isDirectory === "function" &&
          !v.isDirectory()
        )
          ke = !0;
      }
    },
    H = yield* oe(
      ye(r, {
        unreadableAncestry: "unverified",
        launchAncestry: u,
        ...(n === "screen" ? { literalLinkText: "undecodable" } : {}),
        onCollapsedLanding: (P) => {
          f.push(P);
        },
        onOutcome: (P) => {
          c = P;
        },
        onHop: ({ composed: P, leaf: v, text: R }) => {
          if (v) {
            if (i) L.push(P);
            else s.add(P);
            h = !0;
          }
          if (n === "screen" && De(R)) (o = !0), S(P);
        },
      }),
    ),
    _ = n !== "screen" && !m && (D === "ENAMETOOLONG" || D === "EACCES" || D === "EPERM"),
    z = () => {
      let P = cn(r);
      return (s.add(P), a(P));
    },
    U = () =>
      _
        ? z()
        : {
            unresolved: !0,
            requested: r,
            spellings: i ? [r] : C([r, ...f, ...s]),
            stoppedAt: T,
            leafIsSymlink: h,
            reason: m || x ? "past-a-link" : "unexamined",
          },
    At = 8,
    we = function* () {
      for (let [P, v] of g.entries()) {
        if (P >= At) return !1;
        if ((Qo(v) && !wu(v)) || Td(v) || _R(v)) {
          s.add(v);
          continue;
        }
        let R = yield* oe(
          ye(v, {
            unreadableAncestry: "unverified",
            launchAncestry: u,
            onHop: ({ composed: M, text: Nt }) => {
              if (De(Nt)) S(M);
            },
          }),
        );
        if (R === x_ || E) return !1;
        if (R !== void 0) s.add(R);
      }
      return !0;
    };
  if (H === x_ || H === WD || (i && k)) return U();
  if (H !== void 0) {
    if (i && Q()) return { ...a(H, h), spellings: [r] };
    if (n === "screen" && !(yield* we())) return U();
    if (!i) f.forEach((P) => s.add(P));
    if ((s.delete(H), !i || (f.length === 0 && !Qo(H)))) s.add(H);
    return k ? U() : a(H, h, !0);
  }
  if (c === void 0) {
    if (n === "screen" && !E) return (yield* we()) && !k ? z() : U();
    return U();
  }
  if (
    c.kind === "absent" &&
    (n === "screen" ? c.remaining.some((P) => nc(P)) : m && c.remaining.some((P) => Jz(P)))
  )
    return U();
  let Z = c.kind === "absent" ? c.at : c.path,
    Se = c.kind === "absent" ? c.remaining.join(d.sep) : "",
    V = cn(Se === "" ? Z : d.join(Z, Se));
  if (m || Z !== d.parse(Z).root) s.add(V);
  let le = un(yield { kind: "realpath", path: Z }, Z, Se);
  if (le !== void 0 && le !== V) s.delete(le), s.add(le);
  if (i && Q()) return { ...a(V, h), spellings: [r] };
  if (n === "root") {
    let P = [];
    for (let v of L.slice(0, 8)) {
      if (v === r || v === V || v === le || nc(v)) continue;
      let R = yield* be(v, "root-alias");
      if (!R.unresolved && R.landing === V && R.spellings.includes(V)) P.push(v);
    }
    if (P.length > 0) {
      let v = [...s].filter((R) => R !== r);
      return { ...a(V, h), spellings: [r, ...P, ...v] };
    }
  }
  if (n === "screen" && !(yield* we())) return U();
  return k ? U() : a(V, h);
}
function un(e, n, r) {
  if (typeof e !== "string" || e === n) return;
  return r === "" ? e : d.join(e, r);
}
function TCt(e) {
  return { unresolved: !1, requested: e, spellings: [e], landing: e, leafIsSymlink: !1 };
}
function Xi(e) {
  return M6(Hi(e));
}
var dn = "bot_protected_tengu_cosmic_penguin";
function F_e(e) {
  let { requested: n, spellings: r } = Ae(e, "root");
  return Ir(dn, !0) ? r.filter((i) => i === n || i === i.trim()) : r;
}
function M6(e) {
  if (!e.unresolved) return e.spellings;
  let { resolvedPath: n, isCanonical: r, isSymlink: i } = Ao(re(), e.requested);
  return (r || i) && !e.spellings.includes(n) ? [...e.spellings, n] : e.spellings;
}
var cC = {
  cwd() {
    return process.cwd();
  },
  existsSync(e) {
    using n = vb`fs.existsSync(${e})`;
    return p.existsSync(e);
  },
  async stat(e) {
    return Ke(e);
  },
  async lstat(e) {
    return Oe(e);
  },
  async openDirNoFollow(e) {
    await (await G(e, p.constants.O_DIRECTORY | p.constants.O_NOFOLLOW)).close();
  },
  openDirNoFollowSync(e) {
    let n = p.openSync(e, p.constants.O_DIRECTORY | p.constants.O_NOFOLLOW);
    p.closeSync(n);
  },
  async lstatBigint(e) {
    return Oe(e, { bigint: !0 });
  },
  async statBigint(e) {
    return Ke(e, { bigint: !0 });
  },
  async readdir(e) {
    return qt(e, { withFileTypes: !0 });
  },
  async unlink(e) {
    return nn(e);
  },
  async rmdir(e) {
    return en(e);
  },
  async rm(e, n) {
    return tn(e, n);
  },
  async mkdir(e, n) {
    try {
      await Yt(e, { recursive: !0, ...n });
    } catch (r) {
      if (b(r) !== "EEXIST") throw r;
    }
  },
  async readFile(e, n) {
    return Je(e, { encoding: n.encoding });
  },
  async rename(e, n) {
    return Zt(e, n);
  },
  async realpath(e) {
    return cn(await Qt(e));
  },
  async readlink(e) {
    return Xt(e);
  },
  async copyFile(e, n) {
    return Kt(e, n);
  },
  async appendFile(e, n, r) {
    if (r?.mode !== void 0)
      try {
        let i = await G(e, "ax", r.mode);
        try {
          await i.appendFile(n);
        } finally {
          await i.close();
        }
        return;
      } catch (i) {
        if (b(i) !== "EEXIST") throw i;
      }
    return Jt(e, n);
  },
  async link(e, n) {
    return zt(e, n);
  },
  statSync(e) {
    using n = vb`fs.statSync(${e})`;
    return p.statSync(e);
  },
  lstatSync: pn,
  lstatBigintSync(e) {
    using n = vb`fs.lstatSync(${e})`;
    return p.lstatSync(e, { bigint: !0 });
  },
  readFileSync(e, n) {
    using r = vb`fs.readFileSync(${e})`;
    return p.readFileSync(e, { encoding: n.encoding });
  },
  readSync(e, n) {
    using r = vb`fs.readSync(${e}, ${n.length} bytes)`;
    let i = p.openSync(e, "r");
    try {
      let s = lfi(i, n.length, "file");
      return { buffer: s, bytesRead: s.length };
    } finally {
      p.closeSync(i);
    }
  },
  appendFileSync(e, n, r) {
    using i = vb`fs.appendFileSync(${e}, ${n.length} chars)`;
    if (r?.mode !== void 0)
      try {
        let s = p.openSync(e, "ax", r.mode);
        try {
          p.appendFileSync(s, n);
        } finally {
          p.closeSync(s);
        }
        return;
      } catch (s) {
        if (b(s) !== "EEXIST") throw s;
      }
    p.appendFileSync(e, n);
  },
  unlinkSync(e) {
    using n = vb`fs.unlinkSync(${e})`;
    p.unlinkSync(e);
  },
  renameSync(e, n) {
    using r = vb`fs.renameSync(${e} ${rn} ${n})`;
    p.renameSync(e, n);
  },
  readlinkSync(e) {
    using n = vb`fs.readlinkSync(${e})`;
    return p.readlinkSync(e);
  },
  realpathSync(e) {
    using n = vb`fs.realpathSync(${e})`;
    return cn(p.realpathSync(e));
  },
  mkdirSync(e, n) {
    using r = vb`fs.mkdirSync(${e})`;
    let i = { recursive: !0 };
    if (n?.mode !== void 0) i.mode = n.mode;
    try {
      p.mkdirSync(e, i);
    } catch (s) {
      if (b(s) !== "EEXIST") throw s;
    }
  },
  readdirSync(e) {
    using n = vb`fs.readdirSync(${e})`;
    return p.readdirSync(e, { withFileTypes: !0 });
  },
  rmSync(e, n) {
    using r = vb`fs.rmSync(${e})`;
    p.rmSync(e, n);
  },
  createWriteStream(e) {
    return p.createWriteStream(e);
  },
  async readFileBytes(e, n) {
    if (n === void 0) return Je(e);
    let r = await G(e, tee());
    try {
      if (!(await r.stat()).isFile()) return Buffer.alloc(0);
      return await wO(r, n, "file");
    } finally {
      await r.close();
    }
  },
  async readFileFdGated(e, n) {
    try {
      let r = sn();
      if (r === 0) {
        if (!(await Oe(e)).isFile()) return null;
      }
      let i = await G(e, p.constants.O_RDONLY | r);
      try {
        let s = await i.stat();
        if (!s.isFile() || s.size > n) return null;
        let o = Number(s.size),
          a = Buffer.allocUnsafe(o),
          l = 0;
        while (l < o) {
          let { bytesRead: u } = await i.read(a, l, o - l, l);
          if (u === 0) break;
          l += u;
        }
        return { content: (l < o ? a.subarray(0, l) : a).toString("utf8"), stats: s };
      } finally {
        await i.close();
      }
    } catch {
      return null;
    }
  },
};
function re() {
  return cC;
}
var fe = se({ hasThrown: !1 }, (e) => {
    e.hasThrown = !1;
  }),
  kt = se(new Set(), (e) => e.clear()),
  Te = se({}, (e) => {
    e.directory = void 0;
  });
function wt() {
  return p.statSync(".", { bigint: !0 });
}
function rKa() {
  try {
    Te.directory = wt();
  } catch {
    Te.directory = { dev: 0n, ino: 0n };
  }
}
function sKa() {
  let { directory: e } = Te;
  if (e === void 0) return !1;
  try {
    let n = wt();
    return Ni(e.ino) || Ni(n.ino) || ozt(n, e);
  } catch {
    return !0;
  }
}
function iKa(e) {
  kt.add(e);
}
function afi() {
  return fe.hasThrown;
}
function mln(e) {
  return !(e instanceof Error && "syscall" in e && e.syscall === "chdir");
}
function ES(e) {
  let n;
  try {
    n = process.cwd();
  } catch {}
  (fe.hasThrown = !0), process.chdir(e), (fe.hasThrown = !1);
  let r;
  try {
    r = process.cwd();
  } catch {
    r = e;
  }
  for (let i of kt) i();
  if (!yKa(r)) return;
  if (n !== void 0)
    try {
      (fe.hasThrown = !0), process.chdir(n), (fe.hasThrown = !1), process.cwd();
    } catch {}
  throw Object.assign(
    new A(`ENOENT: no such file or directory, chdir '${e}'`, "ENOENT: no such file or directory"),
    { code: "ENOENT", syscall: "chdir", path: e },
  );
}
async function Zpo(e, n, r) {
  await using i = typeof e === "string" ? await G(e, "r") : null;
  let s = typeof e === "string" ? i : e,
    o = (await s.stat()).size;
  if (o <= n) return null;
  let a = Math.min(o - n, r),
    l = Buffer.allocUnsafe(a),
    u = 0;
  while (u < a) {
    let { bytesRead: f } = await s.read(l, u, a - u, n + u);
    if (f === 0) break;
    u += f;
  }
  return { content: l.toString("utf8", 0, u), bytesRead: u, bytesTotal: o };
}
var fn = 524288;
async function wO(e, n, r, i = 0) {
  let s = r !== void 0 ? r === "file" : (await e.stat()).isFile(),
    o = [],
    a = 0,
    l = o$n();
  try {
    let u = s && i > l.length ? Buffer.alloc(Math.min(i, n)) : void 0;
    while (a < n) {
      let f = u !== void 0 && a < u.length,
        c = f ? u.subarray(a, a + fn) : l.subarray(0, n - a),
        { bytesRead: h } = await e.read(c, 0, c.length, s ? a : null);
      if (h === 0) break;
      if (!f) o.push(Buffer.from(c.subarray(0, h)));
      a += h;
    }
    if (u !== void 0) {
      if (o.length === 0) return u.subarray(0, a);
      o.unshift(u);
    }
  } finally {
    r$n(l, a);
  }
  return Buffer.concat(o, a);
}
function lfi(e, n, r) {
  let i = [],
    s = 0,
    o = o$n();
  try {
    while (s < n) {
      let a = o.subarray(0, n - s),
        l = p.readSync(e, a, 0, a.length, r === "file" ? s : null);
      if (l === 0) break;
      i.push(Buffer.from(a.subarray(0, l))), (s += l);
    }
  } finally {
    r$n(o, s);
  }
  return Buffer.concat(i, s);
}
async function OV(e, n) {
  let { bytes: r, bytesTotal: i } = await s$n(e, n);
  return { content: r.toString("utf8"), bytesRead: r.length, bytesTotal: i };
}
async function s$n(e, n) {
  await using r = typeof e === "string" ? await G(e, "r") : null;
  let i = typeof e === "string" ? r : e,
    s = (await i.stat()).size;
  if (s === 0) return { bytes: Buffer.alloc(0), bytesTotal: 0 };
  let o = Math.max(0, s - n),
    a = s - o,
    l = Buffer.allocUnsafe(a),
    u = 0;
  while (u < a) {
    let { bytesRead: f } = await i.read(l, u, a - u, o + u);
    if (f === 0) break;
    u += f;
  }
  return { bytes: l.subarray(0, u), bytesTotal: s };
}
var gn = 4194304;
async function* i$n(e, n = 65536, r = []) {
  let i = await G(e, "r"),
    s = r.pop() ?? Buffer.alloc(n),
    o = 0,
    a = 0,
    l = [];
  try {
    try {
      while (!0) {
        if (s.length - a < n / 2)
          if (s.length * 2 > gn && a > 0) l.push(Buffer.from(s.subarray(0, a))), (a = 0);
          else {
            let m = Buffer.alloc(Math.max(n, s.length * 2));
            s.copy(m, 0, 0, a), (s = m);
          }
        let { bytesRead: u } = await i.read(s, a, Math.min(n, s.length - a), o);
        if (u === 0) break;
        o += u;
        let f = s.subarray(0, a + u),
          c = 0,
          h = f.indexOf(10, a);
        while (h !== -1) {
          let m = f.subarray(c, h);
          if (l.length > 0) yield Buffer.concat([...l.splice(0), m]);
          else yield m;
          (c = h + 1), (h = f.indexOf(10, c));
        }
        if (c > 0) s.copyWithin(0, c, f.length);
        a = f.length - c;
      }
    } finally {
      await i.close();
    }
    if (l.length > 0) yield Buffer.concat([...l, s.subarray(0, a)]);
    else if (a > 0) yield s.subarray(0, a);
  } finally {
    r.push(s);
  }
}
var ce = 256;
class ACt extends Error {
  partialRead;
  constructor(e = !1) {
    super(
      "A file changed while it was being read, so the lines read from it may not be its current lines",
    );
    this.partialRead = e;
    this.name = "FileChangedDuringReadError";
  }
}
async function* SGt(
  e,
  n = 65536,
  { onOpen: r, strict: i = !0, maxBytes: s = 1 / 0, holdingAnyOf: o } = {},
) {
  let a = await G(e, tee());
  try {
    let { size: l } = await a.stat();
    r?.(l);
    let u = Buffer.allocUnsafe(Math.min(n + ce, l)),
      f = Buffer.allocUnsafe(Math.min(ce, l)),
      c = 0,
      h = l,
      m = Math.max(0, l - s),
      k = 0,
      L = l,
      E,
      x = o?.map((S) => Buffer.from(S)),
      g = async (S, T, D) => {
        let O = 0;
        while (O < T) {
          let w = await a.read(S, O, T - O, D + O);
          if (w.bytesRead === 0 || (i && w.bytesRead < T - O)) throw new ACt(w.bytesRead > 0);
          O += w.bytesRead;
        }
        let F = h + k - D;
        if (!S.subarray(F, F + c).equals(f.subarray(0, c))) throw new ACt();
      },
      I = async (S) => {
        let T = Math.max(L, h + k + c) - S,
          D = Buffer.allocUnsafe(T);
        return (await g(D, T, S), D.toString("utf8", 0, L - S));
      };
    while (h > m) {
      if (
        ((c = Math.min(ce, k)),
        u.copy(f, 0, 0, c),
        (k = Math.min(n, h - m, i && h === l ? ce : 1 / 0)),
        (h -= k),
        await g(u, k + c, h),
        i)
      )
        E ??= Buffer.from(u.subarray(Math.max(0, k - ce), k));
      let S = u.lastIndexOf(10, k - 1),
        T = u.subarray(0, k),
        D = new Set();
      for (let O of x ?? []) {
        let F = T.indexOf(O);
        while (F !== -1) {
          let w = T.indexOf(10, F);
          D.add(h + w), (F = w === -1 ? -1 : T.indexOf(O, w + 1));
        }
      }
      while (S !== -1) {
        let O = h + S + 1;
        if (O < L && (x === void 0 || L >= h + k || D.has(L)))
          yield L <= h + k ? u.toString("utf8", S + 1, L - h) : await I(O);
        (L = h + S), (S = S === 0 ? -1 : u.lastIndexOf(10, S - 1));
      }
    }
    if (L > 0 && m === 0) yield L <= k ? u.toString("utf8", 0, L) : await I(0);
    if (E !== void 0) (h = l - E.length), (k = 0), (c = E.copy(f)), await g(u, c, h);
  } finally {
    await a.close();
  }
}
function pn(e, n) {
  using r = vb`fs.lstatSync(${e})`;
  return n ? p.lstatSync(e, n) : p.lstatSync(e);
}
var Ce = { verbose: 0, debug: 1, info: 2, warn: 3, error: 4 },
  Sn = new RegExp(`(?!\\t)[${Eb}]`, "gu"),
  vn = 10485760,
  xt = 1048576,
  xn = 1e4,
  En = 262144,
  Pn = 5000,
  Et = 100,
  Ln = e2((e) => e());
function Fn(e) {
  return Object.hasOwn(Ce, e);
}
function Pt(e) {
  return BV(e) ? null : Rt(e);
}
function Lt() {}
var On = { arm: "v5", target: null };
function Rn(e, n) {
  e.stuck = e.appendSince === n ? "yes" : "no";
}
var Dn = { sessionId: "", fromBackend: !1 };
function Ft(e, n, r, i) {
  let s = J(n, "debug"),
    o = J(s, `${e.sessionId}.txt`),
    a;
  if (r === null) a = o;
  else if (i !== null && r === i) a = J(i, `${e.sessionId}.txt`);
  else a = r;
  let l = !e.fromBackend && a === o ? "v5" : "raw";
  return {
    target: a,
    arm: l,
    configHome: n,
    rotate: l === "raw" && !(ne(a) === s && a.endsWith(".txt")),
    pointLatest: l === "raw" && a !== o,
  };
}
function _e(e) {
  return kb.userNamed(wn(e) ? e : Rt(e));
}
function Tn(e) {
  return e.code === "Failed" && e.telemetryCode === "ENOENT";
}
function An(e, n = We) {
  return n ? e : void 0;
}
async function Ot(e, n, r, i) {
  let s = { namespace: "log", sessionId: n, channel: "debug" },
    o = await xe.run(!0, () => e.append(s, [{ data: r }], i ? { markLatest: !0 } : void 0));
  if (o.ok) return "landed";
  return i && o.error.code === "InvalidArgument" && o.error.argument === "opts.markLatest"
    ? "refused"
    : "dropped";
}
class Dt {
  deps;
  minLevel;
  filter;
  toStderr;
  filePath;
  runtimeDebugEnabled = !1;
  hasFormattedOutput = !1;
  debugFromLaunch;
  storageV5;
  writer = null;
  redirect = null;
  unflushedChunks = [];
  backlog = {
    chain: Promise.resolve(),
    length: 0,
    appendSince: 0,
    stuck: "no",
    droppedCount: 0,
    droppedTotal: 0,
  };
  appendOldest = this.appendOldestChunks.bind(this);
  backendLinesLogged = 0;
  exiting = !1;
  exitHandlerRegistered = !1;
  successor = null;
  writtenBytes = -1;
  rotating = !1;
  resolvedLogPath = null;
  overrideDirectory = null;
  rotationTarget = null;
  latestMarked = !1;
  latestRefused = !1;
  constructor(e) {
    this.deps = e;
    if (((this.storageV5 = An(e.storageV5)), e.launchIdentity !== void 0)) {
      (this.minLevel = e.launchIdentity.minLevel),
        (this.filter = e.launchIdentity.filter),
        (this.toStderr = e.launchIdentity.toStderr),
        (this.filePath = e.launchIdentity.filePath),
        (this.debugFromLaunch = e.launchIdentity.debugFromLaunch);
      return;
    }
    let n = Array.isArray(e.argv) ? e.argv : [],
      r = ior(),
      i;
    if (r !== void 0) i = r(n);
    else {
      let l = n.indexOf("--");
      i = l === -1 ? n : n.slice(0, l);
    }
    let s = e.env.CLAUDE_CODE_DEBUG_LOG_LEVEL?.toLowerCase().trim();
    this.minLevel = s && Fn(s) ? s : "debug";
    let o = i.find((l) => l.startsWith("--debug="));
    (this.filter = o ? Ve(o.substring(8)) : null),
      (this.toStderr = i.includes("--debug-to-stderr") || i.includes("-d2e"));
    let a = null;
    for (let [l, u] of i.entries()) {
      if (u.startsWith("--debug-file=")) {
        a = Pt(u.substring(13));
        break;
      }
      if (u === "--debug-file" && l + 1 < i.length) {
        a = Pt(i[l + 1]);
        break;
      }
    }
    (this.filePath = a),
      (this.debugFromLaunch =
        Le(e.env.DEBUG) ||
        Le(e.env.DEBUG_SDK) ||
        i.includes("--debug") ||
        i.includes("-d") ||
        this.toStderr ||
        o !== void 0 ||
        this.filePath !== null);
  }
  isDebugMode() {
    return this.runtimeDebugEnabled || this.debugFromLaunch;
  }
  mayWrite(e) {
    return this.takesLevel(e) && (this.deps.isAnt || this.isDebugMode());
  }
  drainsSyncAtExit() {
    return !(ae() && this.storageV5 !== void 0 && this.deps.syncExitDrain === !1);
  }
  launchIdentity() {
    return {
      minLevel: this.minLevel,
      filter: this.filter,
      toStderr: this.toStderr,
      filePath: this.filePath,
      debugFromLaunch: this.debugFromLaunch,
      isAnt: this.deps.isAnt,
      isTestEnvironment: this.deps.isTestEnvironment,
    };
  }
  enableDebugLogging() {
    let e = this.isDebugMode() || this.deps.isAnt;
    return ((this.runtimeDebugEnabled = !0), e);
  }
  logPath() {
    return (
      this.filePath ??
      (this.overrideDirectory !== null &&
      this.overrideDirectory === this.deps.env.CLAUDE_CODE_DEBUG_LOGS_DIR
        ? J(this.overrideDirectory, `${this.deps.sessionId()}.txt`)
        : null) ??
      this.resolvedLogPath ??
      this.deps.env.CLAUDE_CODE_DEBUG_LOGS_DIR ??
      this.defaultLogPath()
    );
  }
  defaultLogPath(e = this.deps.sessionId()) {
    return J(this.deps.configHomeDir(), "debug", `${e}.txt`);
  }
  learnedOverrideDirectory() {
    return this.overrideDirectory;
  }
  isArmed() {
    return this.storageV5 !== void 0;
  }
  takesLevel(e) {
    return Ce[e] >= Ce[this.minLevel];
  }
  log(e, { level: n } = { level: "debug" }) {
    if (!this.takesLevel(n)) return;
    let r = this.deps.limits?.();
    if (r === void 0) {
      this.emit(e, n);
      return;
    }
    let i =
        e.length > r.maxMessageLength
          ? `debug message not logged: it has ${e.length} characters, over this log's fixed limit of ${r.maxMessageLength} per message`
          : e,
      { admitted: s, leftOutBefore: o } = r.admit(i.length);
    if (!s) return;
    r.timed(() => {
      if (o > 0)
        this.emit(
          `debug messages not logged: ${o} since this log's last line, over its fixed limit on how much it logs at a time`,
          n,
        );
      this.emit(i, n);
    });
  }
  emit(e, n) {
    if (!this.shouldLog(e)) return;
    let r = Ys(e.trim());
    r = r.includes(`
`)
      ? GW(y(r))
      : r.replace(Sn, Kz);
    let s = `${new Date().toISOString()} [${n.toUpperCase()}] ${r}
`;
    if (this.toStderr) {
      this.deps.writeToStderr(s);
      return;
    }
    this.write(s);
  }
  write(e) {
    let n = this.getWriter(),
      r = Dn;
    if (this.storageV5 !== void 0) {
      if (
        ((r = { sessionId: this.deps.sessionId(), fromBackend: xe.getStore() === !0 }),
        r.fromBackend)
      )
        this.backendLinesLogged++;
    }
    if ((n.write({ origin: r, content: e }), this.exiting)) n.flush();
  }
  async flush() {
    let e = this.backendLinesLogged;
    if ((this.writer?.flush(), await this.drained(), this.storageV5 !== void 0 && this.successor))
      return this.successor.flush();
    for (let n = 0; this.backendLinesLogged !== e && n < 3; n++)
      (e = this.backendLinesLogged), this.writer?.flush(), await this.drained();
    if (this.backlog.droppedCount > 0 && this.backlog.length === 0 && !this.successor)
      this.write(""), this.writer?.flush(), await this.drained();
  }
  async drained() {
    if (this.isAppendStuck()) return;
    let e = this.backlog.chain.then(() => !0);
    do if (await ue(e, Et)) return;
    while (!this.isAppendStuck());
  }
  isAppendStuck() {
    let e = this.backlog,
      { appendSince: n } = e;
    if (e.stuck === "no" && n !== 0 && Date.now() - n >= Pn)
      (e.stuck = "suspected"), setTimeout(Rn, Et, e, n).unref();
    return e.stuck === "yes";
  }
  dispose(e) {
    this.redirect = e;
    try {
      this.writer?.dispose();
    } finally {
      (this.redirect = null), (this.writer = null);
    }
  }
  succeed(e) {
    (this.runtimeDebugEnabled = e.runtimeDebugEnabled),
      (this.hasFormattedOutput = e.hasFormattedOutput),
      (this.unflushedChunks = e.unflushedChunks),
      (this.backlog = e.backlog),
      (this.exitHandlerRegistered = e.exitHandlerRegistered),
      (e.successor = this),
      e.dispose((n) => {
        this.write(n);
      });
  }
  handleExit() {
    if (this.successor) {
      this.successor.handleExit();
      return;
    }
    if (((this.exiting = !0), this.backlog.droppedCount > 0))
      try {
        this.write("");
      } catch {}
    this.writer?.flush(), this.drainSync();
  }
  async maybeRotate(e, n, r = vn) {
    let i = ae() && this.storageV5 !== void 0 ? this.storageV5.hostFiles : void 0;
    if (this.writtenBytes < 0)
      if (i) {
        let s = await i.stat(_e(e));
        this.writtenBytes = s.ok && s.value.kind !== "absent" ? s.value.size : 0;
      } else
        this.writtenBytes = await mn(e)
          .then((s) => s.size)
          .catch(() => 0);
    else this.writtenBytes += n;
    if (this.writtenBytes <= r || this.rotating) return;
    this.rotating = !0;
    try {
      let s = e.endsWith(".txt") ? `${e.slice(0, -4)}.1.txt` : `${e}.1`;
      if (i) {
        let o = _e(e),
          a = _e(s),
          l = await i.rename(o, a);
        if (!l.ok && !Tn(l.error)) {
          if ((await i.delete(a, { missingOk: !0 }), !(await i.rename(o, a)).ok))
            await i.delete(o, { missingOk: !0 });
        }
      } else
        try {
          await vt(e, s);
        } catch (o) {
          if (!q(o)) await Ie(s).catch(() => {}), await vt(e, s).catch(() => Ie(e).catch(() => {}));
        }
      this.writtenBytes = 0;
    } finally {
      this.rotating = !1;
    }
  }
  shouldLog(e) {
    if (this.deps.isTestEnvironment && !this.toStderr && this.filePath === null) return !1;
    if (!this.deps.isAnt && !this.isDebugMode()) return !1;
    if (typeof process > "u" || typeof process.versions > "u" || typeof process.versions.node > "u")
      return !1;
    return Ge(e, this.filter);
  }
  resolveDirToFile(e) {
    return ((this.resolvedLogPath = J(e, `${this.deps.sessionId()}.txt`)), this.resolvedLogPath);
  }
  async appendGroup(e, n, r, i) {
    if (this.storageV5 !== void 0 && e.arm === "v5") {
      await this.appendV5AndMark(this.storageV5, n, r);
      return;
    }
    if (e.target === null || !this.writesFiles()) return;
    if (i) await St(ne(e.target), { recursive: !0 }).catch(() => {});
    let s = e;
    try {
      await Ne(e.target, r);
    } catch (o) {
      if (!G6(o)) throw o;
      if (this.storageV5 === void 0)
        (s = { ...e, target: this.resolveDirToFile(e.target) }), await Ne(s.target, r);
      else {
        if (
          ((this.overrideDirectory = e.target),
          (s = Ft(n, e.configHome, e.target, e.target)),
          s.arm === "v5")
        ) {
          await this.appendV5AndMark(this.storageV5, n, r);
          return;
        }
        await St(ne(s.target), { recursive: !0 }).catch(() => {});
        try {
          await Ne(s.target, r);
        } catch {
          return;
        }
      }
    }
    if (s.rotate) {
      if (this.storageV5 !== void 0 && s.target !== this.rotationTarget)
        (this.rotationTarget = s.target), (this.writtenBytes = -1);
      await this.maybeRotate(s.target, Buffer.byteLength(r)).catch(Lt);
    }
    if (s.pointLatest) this.markLatestSymlink();
  }
  async appendV5AndMark(e, n, r) {
    let i = ae(),
      s = i && !this.latestMarked && !this.latestRefused,
      o = await Ot(e, n.sessionId, r, s);
    if (o === "refused")
      (this.latestRefused = !0),
        (o = await Ot(e, n.sessionId, r, !1)),
        this.log(
          "debug log: the storage backend refused markLatest; <debug folder>/latest is not pointed in this process",
          { level: "warn" },
        );
    if (o !== "landed") return;
    if (s && !this.latestRefused) this.latestMarked = !0;
    else if (!i) this.markLatestSymlink();
  }
  markLatestSymlink() {
    if (!this.latestMarked && this.writesFiles())
      (this.latestMarked = !0), this.updateLatestSymlink();
  }
  isSessionDiskless() {
    try {
      return this.deps.diskless?.() === !0;
    } catch {
      return !0;
    }
  }
  writesFiles() {
    if (this.isSessionDiskless()) return !1;
    try {
      return (
        this.deps.defaultFile?.() !== !1 ||
        this.filePath !== null ||
        this.deps.env.CLAUDE_CODE_DEBUG_LOGS_DIR !== void 0
      );
    } catch {
      return !1;
    }
  }
  async appendOldestChunks() {
    let e = this.backlog,
      n = this.unflushedChunks[0],
      r = n?.queued;
    if (r === void 0) return;
    let i = 0,
      s = 0,
      o = !1;
    for (let { content: a, queued: l } of this.unflushedChunks) {
      if (
        l === void 0 ||
        l.owner !== r.owner ||
        l.decision.arm !== r.decision.arm ||
        l.decision.target !== r.decision.target ||
        l.origin.sessionId !== r.origin.sessionId ||
        l.origin.fromBackend !== r.origin.fromBackend ||
        (i > 0 && s + a.length > En)
      )
        break;
      i++, (s += a.length), (o ||= l.needMkdir);
    }
    if (
      ((e.appendSince = Date.now()),
      await r.owner
        .appendGroup(
          r.decision,
          r.origin,
          this.unflushedChunks
            .slice(0, i)
            .map((a) => a.content)
            .join(""),
          o,
        )
        .catch(Lt),
      (e.appendSince = 0),
      (e.stuck = "no"),
      this.unflushedChunks[0] === n)
    )
      this.unflushedChunks.splice(0, i), (e.length -= s);
  }
  drainSync() {
    if (this.unflushedChunks.length === 0) return;
    if (
      ((this.backlog.length = 0),
      !this.drainsSyncAtExit() || !this.writesFiles() || this.isAppendStuck())
    ) {
      this.unflushedChunks.length = 0;
      return;
    }
    let e = [];
    for (let n of this.unflushedChunks.splice(0)) {
      if (n.target === null) continue;
      let r = e.at(-1);
      if (r !== void 0 && r.armed === n.armed && (!n.armed || r.target === n.target))
        r.parts.push(n);
      else e.push({ target: n.target, armed: n.armed, parts: [n] });
    }
    for (let { target: n, armed: r, parts: i } of e) {
      let s = r ? n : this.logPath(),
        o = i.map((a) => a.content).join("");
      try {
        re().mkdirSync(ne(s));
      } catch {}
      try {
        re().appendFileSync(s, o);
      } catch (a) {
        if (G6(a))
          try {
            if (!r) re().appendFileSync(this.resolveDirToFile(s), o);
            else {
              let l = (c, h) => {
                  try {
                    re().appendFileSync(J(s, `${c}.txt`), h);
                  } catch {}
                },
                u = i[0]?.sessionId,
                f = "";
              for (let c of i) {
                if (c.sessionId !== u) l(u, f), (u = c.sessionId), (f = "");
                f += c.content;
              }
              l(u, f);
            }
          } catch {}
      }
    }
  }
  droppedLineTotal() {
    return this.backlog.droppedTotal;
  }
  takeDroppedNote() {
    let { droppedCount: e } = this.backlog;
    if (e === 0) return "";
    return (
      (this.backlog.droppedCount = 0),
      `${new Date().toISOString()} [WARN] debug messages not logged: ${e} since the line above, because writes to this log were over 10 s behind, with over 1 MiB waiting
`
    );
  }
  groupLines(e) {
    let n = e[0];
    if (n === void 0) return [];
    let r = this.filePath ?? this.deps.env.CLAUDE_CODE_DEBUG_LOGS_DIR ?? null,
      i = this.isSessionDiskless();
    if (i && (this.storageV5 === void 0 || r !== null)) return [];
    if (this.storageV5 === void 0)
      return [
        {
          decision: {
            target: this.logPath(),
            arm: "raw",
            configHome: "",
            rotate: !0,
            pointLatest: !0,
          },
          origin: n.origin,
          lines: e,
        },
      ];
    let s = [];
    for (let o of e) {
      if (i && o.origin.fromBackend) continue;
      let a = s.at(-1);
      if (
        a !== void 0 &&
        a.origin.sessionId === o.origin.sessionId &&
        a.origin.fromBackend === o.origin.fromBackend
      )
        a.lines.push(o);
      else
        s.push({
          decision: i ? On : Ft(o.origin, this.deps.configHomeDir(), r, this.overrideDirectory),
          origin: o.origin,
          lines: [o],
        });
    }
    return s;
  }
  getWriter() {
    if (this.writer) return this.writer;
    let e = null,
      n = this.storageV5 !== void 0;
    if (
      ((this.writer = Ee({
        writeBatch: (r) => {
          if (this.redirect) {
            this.redirect(r.map((o) => o.content).join(""));
            return;
          }
          if (this.exiting) {
            for (let o of this.groupLines(r))
              this.unflushedChunks.push({
                target: o.decision.target,
                sessionId: o.origin.sessionId,
                armed: n,
                content: this.takeDroppedNote() + o.lines.map((a) => a.content).join(""),
              });
            this.drainSync();
            return;
          }
          let i = this.writesFiles(),
            s = this.backlog;
          this.isAppendStuck();
          for (let o of this.groupLines(r)) {
            if (o.decision.arm === "raw" && !i) continue;
            if (
              s.droppedCount > 0
                ? s.length >= xt / 2
                : s.length >= xt &&
                  Date.now() - (this.unflushedChunks[0]?.queued?.at ?? 1 / 0) >= xn
            ) {
              (s.droppedCount += o.lines.length), (s.droppedTotal += o.lines.length);
              continue;
            }
            let a = this.takeDroppedNote() + o.lines.map((f) => f.content).join("");
            if (a === "") continue;
            let l = o.decision.arm === "raw" ? ne(o.decision.target) : null,
              u = l !== null && (o.origin.fromBackend || e !== l);
            if (l !== null) e = l;
            this.unflushedChunks.push({
              target: o.decision.target,
              sessionId: o.origin.sessionId,
              armed: n,
              content: a,
              queued: {
                at: Date.now(),
                owner: this,
                decision: o.decision,
                origin: o.origin,
                needMkdir: u,
              },
            }),
              (s.length += a.length),
              (s.chain = Ln(() => s.chain.then(this.appendOldest)));
          }
        },
        sizeOf: (r) => r.content.length,
        flushIntervalMs: 1000,
        maxBufferSize: 100,
        immediateMode: this.isDebugMode(),
      })),
      this.deps.registerCleanup(async () => {
        this.writer?.dispose(), await this.drained();
      }),
      !this.exitHandlerRegistered)
    )
      (this.exitHandlerRegistered = !0), this.deps.onExit(this.handleExit.bind(this));
    return this.writer;
  }
  async updateLatestSymlink() {
    try {
      let e = this.logPath();
      if (kn(e).toLowerCase() === "latest") return;
      let n = J(ne(e), "latest");
      if ((await hn(n).catch(() => null))?.isSymbolicLink()) await Ie(n).catch(() => {});
      await yn(e, n);
    } catch {}
  }
}
class Tt {
  instance = void 0;
  init = {};
  defaultFile = !0;
  limits = void 0;
  setInstance(e) {
    this.instance = e;
  }
  setInit(e) {
    this.init = e;
  }
  disableDefaultFile() {
    this.defaultFile = !1;
  }
  setLimits(e) {
    this.limits = e;
  }
}
var Nn = new W(() => new Tt());
function ie() {
  return nr(Nn);
}
function Be(e, n) {
  return new Dt({
    argv: process.argv,
    env: process.env,
    sessionId: () => B(),
    configHomeDir: () => ot(),
    onExit: (r) => {
      process.on("exit", r);
    },
    registerCleanup: (r) => {
      Ut(r);
    },
    writeToStderr: (r) => {
      zb(r, { mayDrop: !0 });
    },
    isAnt: n?.isAnt ?? !1,
    isTestEnvironment: n?.isTestEnvironment ?? !1,
    launchIdentity: n,
    storageV5:
      e.init.storageV5 !== void 0 && e.init.configHome === La() ? e.init.storageV5 : void 0,
    syncExitDrain: e.init.syncExitDrain,
    diskless: () => K(),
    defaultFile: () => e.defaultFile,
    limits: () => e.limits,
  });
}
function H_e(e) {
  let n = ie();
  n.setInit({ storageV5: e.storageV5, configHome: La(), syncExitDrain: e.syncExitDrain });
  let r = n.instance;
  if (r) {
    let i = Be(n, r.launchIdentity());
    n.setInstance(i), i.succeed(r);
  }
  if (e.syncExitDrain === !1 && !N().drainsSyncAtExit())
    t(
      "Sync exit drain off for this process: debug lines still queued at exit are dropped, so this log may end short",
    );
}
function dln() {
  ie().disableDefaultFile();
}
function N() {
  let e = ie(),
    n = e.instance;
  if (n) return n;
  let r = Be(e);
  return (e.setInstance(r), r);
}
function kCt() {
  return N().minLevel;
}
function q2a(e) {
  return N().takesLevel(e);
}
function Rfe() {
  return N().isDebugMode();
}
function cln() {
  return N().mayWrite("debug");
}
function Moe() {
  return N().toStderr;
}
function Y2a() {
  return N().filePath;
}
function X2a() {
  return N().enableDebugLogging();
}
function J2a() {
  let e = ie(),
    n = e.instance;
  if (!n) return;
  let r = Be(e);
  e.setInstance(r), r.succeed(n);
}
function vCt(e) {
  N().hasFormattedOutput = e;
}
function Q2a() {
  return N().hasFormattedOutput;
}
async function vut() {
  await ie().instance?.flush();
}
function _is() {
  return K()
    ? {}
    : {
        debug_stderr_dropped_total: vKa(),
        debug_file_dropped_total: ie().instance?.droppedLineTotal() ?? 0,
      };
}
function t(e, n = { level: "debug" }) {
  N().log(e, n);
}
function eee() {
  return N().logPath();
}
function Z2a(e, n) {
  return e === N().defaultLogPath(n);
}
function CUe(e, n) {
  return;
}
export {
  o$n,
  r$n,
  jS,
  xm,
  bPd,
  kb,
  K2a,
  kPd,
  vPd,
  _F,
  Ut,
  bCt,
  EPd,
  TPd,
  nm,
  RE,
  V2a,
  APd,
  yis,
  H_e,
  dln,
  kCt,
  q2a,
  Rfe,
  cln,
  Moe,
  Y2a,
  X2a,
  J2a,
  vCt,
  Q2a,
  vut,
  _is,
  t,
  eee,
  Z2a,
  CUe,
  vb,
  y,
  QY,
  ts,
  Jpo,
  te,
  di,
  Tl,
  uln,
  tee,
  Qpo,
  x_,
  WD,
  Sis,
  eKa,
  wis,
  jW,
  ECt,
  fln,
  tKa,
  Xae,
  Eut,
  sfi,
  P_,
  N_e,
  kg,
  WW,
  Ao,
  S1,
  xfe,
  Tut,
  GD,
  _U,
  ifi,
  ctr,
  oqe,
  ZY,
  pln,
  nKa,
  Hi,
  gy,
  oKa,
  e8,
  utr,
  TCt,
  Xi,
  F_e,
  M6,
  cC,
  re,
  rKa,
  sKa,
  iKa,
  afi,
  mln,
  ES,
  Zpo,
  wO,
  lfi,
  OV,
  s$n,
  i$n,
  ACt,
  SGt,
};
