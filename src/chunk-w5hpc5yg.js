// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { z$o } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { iHn, Oz, sU } from "/$bunfs/root/chunk-3z8bwdme.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { open as R, readdir as _, readFile as S, readlink as x } from "fs/promises";
var O = 10,
  A = 10,
  T = 50,
  w = 64,
  h = 262144,
  k = 8192,
  L = 3584,
  N = 10;
function y(e, s) {
  let n = iHn(s);
  return n === void 0
    ? void 0
    : { pid: e, ppid: n.ppid, session: n.session, starttime: n.starttime, hasExited: sU(Oz(s)) };
}
function I(e, s, n) {
  let r = new Set([0, s.session, ...n]);
  for (let o of e)
    if (o.starttime <= s.starttime || (!o.hasExited && o.ppid === s.pid && o.pid === o.session))
      r.add(o.session);
  let a = new Set();
  for (let o of e) if (!o.hasExited && !r.has(o.session)) a.add(o.session);
  return a;
}
var M = "0A",
  B = /\s0A\s/;
function ubs(e) {
  let s = [];
  for (let n of e.split(`
`)) {
    if (!B.test(n)) continue;
    let [, r, , a, , , , , , o] = n.trim().split(/\s+/);
    if (a !== M || r === void 0 || o === void 0) continue;
    let c = Number.parseInt(r.slice(r.lastIndexOf(":") + 1), 16);
    if (!Number.isNaN(c)) s.push({ port: c, inode: o });
  }
  return s;
}
function F(e, s, n) {
  return new Set(
    e.filter(({ port: r, inode: a }) => !s.has(r) && !n.has(a)).map(({ port: r }) => r),
  );
}
class d extends Error {}
function p(e) {
  let s = b(e);
  return s === "ENOENT" || s === "ESRCH";
}
async function D(e = 1 / 0, s = "/proc", n = () => performance.now()) {
  let r = await z$o.otherPids(s),
    a = [];
  for (let o = 0; o < r.length; o += w) {
    if (n() > e) throw new d("the pass over /proc ran out of time");
    let c = await Promise.all(
      r.slice(o, o + w).map(async (f) => {
        let u;
        try {
          u = await S(`${s}/${f}/stat`, "utf8");
        } catch (l) {
          if (p(l)) return [];
          throw l;
        }
        let m = y(Number(f), u);
        if (m === void 0) throw new d("a stat line could not be parsed");
        return (z$o.note(s, f, u), [m]);
      }),
    );
    a.push(...c.flat());
  }
  return a;
}
async function P(e) {
  let s = await R(e, "r");
  try {
    let n = Buffer.allocUnsafe(k),
      r = 0;
    for (;;) {
      if (r === n.length) {
        let c = Buffer.allocUnsafe(Math.min(4 * n.length, h + 1));
        n.copy(c, 0, 0, r), (n = c);
      }
      let a = n.length - r,
        { bytesRead: o } = await s.read(n, r, a, null);
      if (((r += o), r > h)) throw new d("a socket table is too long to count from");
      if (o === 0 || (o < Math.min(a, L) && n[r - 1] === N)) return n.toString("latin1", 0, r);
    }
  } finally {
    await s.close();
  }
}
async function U(e = "/proc") {
  let s = ubs(await P(`${e}/net/tcp`)),
    n;
  try {
    n = await P(`${e}/net/tcp6`);
  } catch (r) {
    if (p(r)) return s;
    throw r;
  }
  return [...s, ...ubs(n)];
}
async function v(e = "/proc") {
  let s = await Promise.all(
      (await _(`${e}/self/fd`)).map(async (r) => {
        try {
          return await x(`${e}/self/fd/${r}`);
        } catch (a) {
          if (p(a)) return "";
          throw a;
        }
      }),
    ),
    n = new Set();
  for (let r of s) {
    let a = /^socket:\[([0-9]+)\]$/.exec(r)?.[1];
    if (a !== void 0) n.add(a);
  }
  return n;
}
var C = {
    readOwnStat: () => S("/proc/self/stat", "utf8"),
    readProcessRows: (e) => D(e),
    readListeningSockets: () => U(),
    readOwnSocketInodes: () => v(),
  },
  g = "an unexpected error";
class E {
  #n;
  #t = new Map();
  #e;
  constructor(e = C) {
    this.#e = e;
  }
  enableCounting() {
    this.reset(),
      (this.#n = Promise.all([
        this.#s("other_process_sessions", async () => {
          let e = await this.#e.readOwnStat();
          if (Number.parseInt(e, 10) !== process.pid)
            throw new d("/proc/self/stat names another pid");
          let s = y(process.pid, e);
          if (s === void 0) throw new d("a stat line could not be parsed");
          return s;
        }),
        this.#s(
          "listening_ports",
          async () => new Set((await this.#e.readListeningSockets()).map(({ port: e }) => e)),
        ),
      ]).then(
        ([e, s]) => ({ self: e, ports: s }),
        () => ({ self: void 0, ports: void 0 }),
      ));
  }
  async look() {
    let e = await this.#n;
    if (e === void 0) return;
    let { self: s, ports: n } = e,
      [r, a] = await Promise.all([
        s === void 0
          ? void 0
          : this.#s("other_process_sessions", async () => {
              if (s.pid === 1) throw new d("process 1 cannot tell its own children from orphans");
              let o = await this.#e.readProcessRows(performance.now() + T);
              if (!o.some(({ pid: c }) => c === s.pid))
                throw new d("/proc does not list this process");
              return o;
            }),
        n === void 0
          ? void 0
          : this.#s("listening_ports", async () => {
              let o = await this.#e.readListeningSockets(),
                c = await this.#e.readOwnSocketInodes();
              return F(o, n, c).size;
            }),
      ]);
    return {
      ...(s !== void 0 && r !== void 0 && { self: s, rows: r }),
      ...(a !== void 0 && { newPorts: a }),
    };
  }
  count(e, s) {
    return {
      ...(e?.self !== void 0 &&
        e.rows !== void 0 && { other_process_sessions: Math.min(I(e.rows, e.self, s).size, O) }),
      ...(e?.newPorts !== void 0 && { listening_ports: Math.min(e.newPorts, A) }),
    };
  }
  reset() {
    (this.#n = void 0), this.#t.clear();
  }
  async #s(e, s) {
    let n;
    try {
      return await s();
    } catch (r) {
      if (((n = r instanceof d ? r.message : (b(r) ?? g)), n === g && this.#t.get(e) !== n)) i(r);
      return;
    } finally {
      if (this.#t.get(e) !== n)
        this.#t.set(e, n),
          t(
            n === void 0
              ? `mcp serve: ${e} is on the CPU report again`
              : `mcp serve: ${e} is left off the CPU report: ${n}`,
            { level: n === void 0 ? "info" : "warn" },
          );
    }
  }
}
var fbs = se(new E(), (e) => e.reset());
export { ubs, fbs };
