// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Jsi, lIe } from "/$bunfs/root/chunk-r06tnnca.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Rl } from "/$bunfs/root/chunk-c966y96e.js";
import { EventEmitter as st } from "events";
import { stat as nt } from "fs";
import { lstat as I, opendir as rt, readdir as q, realpath as _, stat as J } from "fs/promises";
import { type as ot } from "os";
import {
  basename as g,
  dirname as m,
  isAbsolute as x,
  join as y,
  normalize as at,
  relative as ht,
  resolve as b,
} from "path";
import { setImmediate as lt } from "timers/promises";
import { unwatchFile as j, watchFile as A } from "fs";
import { stat as B } from "fs/promises";
import { join as Z, resolve as R } from "path";
var tt = 40,
  et = 50,
  L = 2000,
  k = new Map(),
  O = new Map(),
  it = 1000;
class W {
  subscribers;
  hasNewcomer = !1;
  #e;
  #i;
  #t;
  #n = 0;
  #o = 0;
  #s;
  #a = !1;
  constructor(t, e, s) {
    (this.subscribers = [s]), (this.#e = t), (this.#i = e), this.#d();
  }
  #d() {
    let t = this.#e,
      e = lIe(
        t,
        (s, i) => {
          if (!i || this.hasNewcomer || this.subscribers.some((n) => n.caresFor(i)))
            (this.hasNewcomer = !1), P(this, t);
          else this.#r(t);
          if (i && i !== t) {
            let n = k.get(R(t, i));
            if (n) P(n, Z(t, i));
          }
        },
        { persistent: this.#i !== void 0 },
      );
    e.on("error", (s) => void this.#c(e, s)), (this.#t = e), (this.#n = Date.now());
  }
  drop(t) {
    if (
      ((this.subscribers = this.subscribers.filter((e) => e !== t)),
      this.subscribers.length === 0 && this.#t)
    ) {
      if ((this.#t.close(), (this.#t = void 0), clearTimeout(this.#s), this.#i !== void 0))
        k.delete(this.#i);
    }
  }
  #r(t) {
    if (this.#s) {
      this.#a = !0;
      return;
    }
    P(this, t),
      (this.#s = setTimeout(
        (e, s) => {
          if (((e.#s = void 0), e.#a)) (e.#a = !1), e.#r(s);
        },
        it,
        this,
        t,
      ).unref());
  }
  async #c(t, e) {
    if (e instanceof Jsi && t === this.#t) {
      if (Date.now() - this.#n > L) this.#o = 0;
      this.#l();
    }
    for (let s of D(this)) s.report(e);
  }
  #l() {
    let t = setTimeout((e) => void e.#b(), this.#o++ < tt ? et : L, this);
    if (this.#i === void 0) t.unref();
    this.#t = { close: () => clearTimeout(t) };
  }
  async #b() {
    let t = await B(this.#e).then(
      () => !0,
      () => !1,
    );
    if (!this.#t) return;
    try {
      if (t) this.#d(), setTimeout(P, L, this, this.#e).unref();
      else this.#l();
    } catch {
      this.#l();
    }
    P(this, this.#e);
  }
}
class G {
  subscribers;
  persistent;
  interval;
  #e;
  #i;
  #t;
  #n = !0;
  constructor(t, e, s, { persistent: i, interval: n }, r) {
    (this.subscribers = [s]),
      (this.persistent = i),
      (this.interval = n),
      (this.#e = t),
      (this.#i = e),
      (this.#t = r),
      A(e, { persistent: i, interval: n }, this.#s);
  }
  drop(t) {
    if (
      ((this.subscribers = this.subscribers.filter((e) => e !== t)),
      this.subscribers.length === 0 && this.#n)
    )
      (this.#n = !1), O.delete(this.#i), j(this.#i, this.#s);
    else if (this.#n)
      try {
        this.retune();
      } catch {}
  }
  retune(t = !0) {
    let e = [...D(this)].map((n) => n.options),
      s = e.some((n) => n.persistent),
      i = Math.min(...e.map((n) => n.interval));
    if (s === this.persistent && i === this.interval) return;
    j(this.#i, this.#s);
    try {
      A(this.#i, { persistent: s, interval: i }, this.#s);
    } catch (n) {
      throw (A(this.#i, { persistent: this.persistent, interval: this.interval }, this.#s), n);
    }
    (this.persistent = s), (this.interval = i), this.#o(t);
  }
  async #o(t) {
    if (this.#t === void 0 && !t) return;
    let e = await B(this.#i).catch(() => {
      return;
    });
    if (!e || !this.#n) return;
    if (this.#t === void 0) {
      for (let s of this.subscribers) if (s.watched.mtimeMs !== e.mtimeMs) s.notify(this.#e, e);
    } else if (M(e) !== this.#t) (this.#t = M(e)), P(this, this.#e, e);
  }
  #s = (t, e) => {
    if (t.size !== e.size || t.mtimeMs > e.mtimeMs || t.mtimeMs === 0) {
      if (this.#t !== void 0) this.#t = M(t);
      P(this, this.#e, t);
    }
  };
}
function Q(t, e, s) {
  if (!s) return new W(t, void 0, e);
  let i = R(t),
    n = k.get(i);
  if (n) (n.subscribers = [...n.subscribers, e]), (n.hasNewcomer = !0);
  else (n = new W(t, i, e)), k.set(i, n);
  return n;
}
function V(t, e, s, i) {
  let n = R(t),
    r = O.get(n);
  if (!r) return ((r = new G(t, n, e, s, i && M(i))), O.set(n, r), r);
  r.subscribers = [...r.subscribers, e];
  try {
    r.retune();
  } catch (a) {
    throw (r.drop(e), a);
  }
  return r;
}
function X(t) {
  for (let e of O.values()) {
    let s = D(e);
    if (s.has(t)) e.retune(s.size > 1);
  }
}
function D({ subscribers: t }) {
  return new Set(t.map((e) => e.owner));
}
function P({ subscribers: t }, e, s) {
  for (let i of t) i.notify(e, s);
}
function M({ mtimeMs: t, ctimeMs: e }) {
  return `${t}:${e}`;
}
var dt = /\..*\.sw[px]$|~$|\.subl.*\.tmp/,
  ct = /~\d/,
  ut = 100,
  ft = 64,
  z = 1000,
  mt = 60000,
  U = 1024;
class H {
  owner;
  watched;
  source;
  constructor(t, e) {
    this.owner = t;
    this.watched = e;
  }
  notify(t, e) {
    this.owner.heard(this, t, e);
  }
  caresFor(t) {
    return this.owner.caresFor(this.watched, t);
  }
}
class Y extends st {
  options;
  closed = !1;
  #e = new Map();
  #i = new Map();
  #t = new Map();
  #n = new Map();
  #o = new Map();
  #s = new Set();
  #a = new Map();
  #d = new Set();
  #r = new Map();
  #c = !1;
  #l = 0;
  #b = 0;
  constructor(t) {
    super();
    let { CHOKIDAR_USEPOLLING: e, CHOKIDAR_INTERVAL: s } = process.env;
    this.options = {
      persistent: !0,
      followSymlinks: !0,
      atomic: !0,
      ...t,
      usePolling:
        e === void 0
          ? ot() === "OS400" || (t.usePolling ?? !1)
          : !["", "0", "false"].includes(e.toLowerCase()),
      interval: s ? Number.parseInt(s, 10) : (t.interval ?? 100),
    };
  }
  add(t) {
    if (!this.closed) this.#p([t].flat(), !0);
    return this;
  }
  unwatch(t) {
    if (this.closed) return;
    let e = E(t);
    if (!x(e) && !this.#i.has(e)) e = b(e);
    this.#O(e), this.#o.set(e, this.#e.has(e) ? "withContents" : "alone");
  }
  close() {
    if (!this.closed) {
      (this.closed = !0), this.removeAllListeners();
      for (let t of this.#i.keys()) this.#E(t);
      this.#e.clear(), this.#t.clear(), this.#n.clear();
    }
    return Promise.resolve();
  }
  getWatched() {
    let t = {};
    for (let [e, s] of this.#e) t[e] = [...s].sort();
    return t;
  }
  setPollInterval(t) {
    if (((this.options = { ...this.options, interval: t }), this.options.usePolling)) X(this);
  }
  report(t) {
    let e = F(t);
    if (
      e !== "ENOENT" &&
      e !== "ENOTDIR" &&
      !(this.options.ignorePermissionErrors && (e === "EPERM" || e === "EACCES")) &&
      this.listenerCount("error") > 0
    )
      this.emit("error", t);
  }
  heard(t, e, s) {
    let { watched: i } = t;
    if (this.closed) return;
    if ("depth" in i) {
      if (s?.mtimeMs !== 0) this.#g(i, e, !1);
    } else if (this.#m(`watch:${i.path}`, 5)) {
      if (!s || s.mtimeMs === 0) this.#L(t, i);
      else if (i.siblings.has(g(i.path))) this.#M(i, s);
    }
  }
  caresFor(t, e) {
    return (
      !("depth" in t) ||
      !t.awaited ||
      !this.options.followSymlinks ||
      e.toLowerCase() === t.awaited.toLowerCase() ||
      e === t.realName ||
      x(e) ||
      ct.test(e) ||
      (this.#e.get(b(t.path))?.has(e) ?? !0)
    );
  }
  async #p(t, e, s, i = 1) {
    let n = t.map(E);
    for (let a of n) this.#o.delete(a);
    this.#l += n.length;
    let r = await Promise.all(
      n.map(async (a) => {
        let o = await this.#T(a, e, 0, 0, s);
        if (o === "unreadable" && !this.#c) this.#v();
        return o;
      }),
    );
    if (this.closed || r.includes("abandoned")) return;
    for (let [a, o] of n.entries()) {
      if (r[a] !== "unreadable") continue;
      let c = E(m(o));
      if (s === void 0) this.#s.add(y(c, g(o)));
      if (c !== o) {
        this.#p([c], !0, g(s || o));
        continue;
      }
      setTimeout(
        (u, p, l, h) => u.closed || void u.#p([p], !0, l, h),
        Rl({ attempt: i, baseMs: z, capMs: mt, jitter: { kind: "none" } }),
        this,
        o,
        s,
        i + 1,
      ).unref();
    }
  }
  async #T(t, e, s, i, n) {
    let r = !this.#c,
      a = this.#f(t),
      o = "scanned";
    try {
      if (!a && !(await this.#F(t, e, s, i, n))) return "abandoned";
    } catch (c) {
      this.report(c), (o = "unreadable");
    }
    if (r) this.#v();
    return o;
  }
  async #F(t, e, s, i, n) {
    let { followSymlinks: r, ignoreInitial: a } = this.options,
      o = await (r ? J : I)(t);
    if (this.closed) return !1;
    if (this.#f(t, o)) return !0;
    let c = e && a,
      u = o.isSymbolicLink();
    if (!u && !o.isDirectory()) {
      let d = this.#h(m(t));
      if (!d.has(g(t))) {
        let { mtimeMs: f, ino: S } = o;
        if (
          (this.#P(t, new H(this, { path: t, siblings: d, mtimeMs: f, ino: S })),
          !c && this.#m(`add:${t}`, 0))
        )
          this.#u("add", t, o);
      }
      return !0;
    }
    let p = b(t),
      l = r ? await _(t) : t;
    if (this.closed) return !1;
    let h = {
      path: u ? m(t) : t,
      fullPath: u ? m(p) : p,
      knownAs: t,
      realName: g(b(u ? m(t) : l)),
      depth: s,
      linksCrossed: i,
      awaited: u ? t : n,
    };
    if (u) this.#S(h.path, t), this.#u("add", t, o);
    let v = g(h.path);
    if (!c && !h.awaited && !this.#h(m(h.path)).has(v)) this.#u("addDir", h.path, o);
    this.#S(m(h.path), v), this.#h(h.path);
    let w = this.#n.get(l);
    if (s <= (this.options.depth ?? s) && !this.#t.has(l) && (i < 2 || (w?.size ?? 0) < ft)) {
      if (i >= 2) this.#n.set(l, (w ?? new Set()).add(p));
      if (!h.awaited && !(await this.#g(h, h.path, e))) return !1;
      if (
        !this.#i
          .get(t)
          ?.some(
            ({ watched: d }) =>
              "depth" in d &&
              d.fullPath === h.fullPath &&
              d.depth === s &&
              d.linksCrossed === i &&
              d.awaited === h.awaited,
          )
      )
        this.#P(t, new H(this, h), o);
    }
    if (u || l !== p) this.#t.set(p, l);
    return !0;
  }
  async #g(t, e, s) {
    let i = y(e, ""),
      n = `list:${i}`;
    if (!this.#m(n, z)) return !0;
    let { followSymlinks: r, ignorePermissionErrors: a } = this.options;
    s ||= t.retryMs !== void 0;
    let o = this.#h(t.knownAs),
      c = b(i),
      u = new Set();
    try {
      let l = this.options.namesToWatch?.(E(t.path)),
        h = l ? C([...l, ...o]) : ((await q(c).catch(K)) ?? []);
      if (h instanceof Error) throw h;
      let v = [];
      for (let [w, d] of h.entries()) {
        if (w % U === 0) {
          if (w > 0) await lt();
          v = await Promise.all(h.slice(w, w + U).map((T) => I(y(c, T)).catch(K)));
        }
        let f = v[w % U],
          S = !(f instanceof Error) && f?.isSymbolicLink();
        if (S) {
          let T = await _(y(c, d)).then(I).catch(K);
          if (T instanceof Error && F(T) !== "ENOTDIR") f = T;
        }
        if (this.closed) return !1;
        if (f instanceof Error && l && s) throw f;
        if (f instanceof Error) {
          this.report(f), u.add(d);
          continue;
        }
        let N = y(t.path, d);
        if (!f || this.#f(N, f) || !(a || S || f.isDirectory() || f.mode & 256)) continue;
        if ((u.add(d), S && !r)) {
          this.#A(i, d, f);
          continue;
        }
        if (S) {
          if (this.#t.has(y(c, d))) continue;
          this.#t.set(y(c, d), !0);
        }
        if (
          d === t.awaited ||
          (!o.has(d) && (!t.awaited || (t.knownAs === t.path && this.#s.has(N))))
        )
          this.#l++, this.#T(N, s, t.depth + 1, t.linksCrossed + (S ? 1 : 0));
      }
    } catch (l) {
      if ((this.report(l), s && F(l) !== "ENOTDIR"))
        (t.retryMs = (t.retryMs ?? z / 2) * 2),
          setTimeout((h, v) => h.#N(v), t.retryMs, this, t).unref();
      return !this.closed;
    }
    if (((t.retryMs = void 0), this.closed)) return !1;
    let p = this.#a.get(n);
    clearTimeout(p?.timer), this.#a.delete(n);
    for (let l of [...o]) if (l !== i && !u.has(l)) this.#y(i, l);
    if (p?.asked) this.#g(t, i, !1);
    return !0;
  }
  #N(t) {
    if (t.retryMs !== void 0 && this.#e.has(b(t.knownAs)) && !this.#f(t.path))
      this.#g(t, t.path, !0);
  }
  async #A(t, e, s) {
    let i = y(t, e),
      n = b(i),
      r = this.#h(t);
    this.#l++;
    let a = await _(i).catch(() => {
      return;
    });
    if (this.closed) return;
    if (a !== void 0) {
      let o = r.has(e);
      if (!o || this.#t.get(n) !== a)
        r.add(e), this.#t.set(n, a), this.#u(o ? "change" : "add", i, s);
    }
    if (!this.#c) this.#v();
  }
  async #L(t, e) {
    let s = await J(e.path).catch(() => {
      return;
    });
    if (this.closed) return;
    if (!s) {
      this.#y(m(e.path), g(e.path));
      return;
    }
    let i = s.ino !== e.ino;
    if ((this.#M(e, s), i && ["darwin", "linux", "freebsd"].includes("linux")))
      this.#E(e.path), this.#P(e.path, t);
  }
  #M(t, e) {
    let { atimeMs: s, mtimeMs: i } = e;
    if (!s || s <= i || i !== t.mtimeMs) this.#u("change", t.path, e);
    (t.mtimeMs = i), (t.ino = e.ino);
  }
  #y(t, e) {
    let s = [{ folder: t, name: e, isFolder: !1, isOpened: !1 }];
    for (let i = s.at(-1); i; i = s.at(-1)) {
      let n = y(i.folder, i.name),
        r = b(n);
      if (!i.isOpened) {
        if (((i.isOpened = !0), (i.isFolder = this.#e.has(r)), !this.#m(`remove:${n}`, 100))) {
          s.pop();
          continue;
        }
        if (!i.isFolder && this.#e.size === 1) this.#p([i.folder], !1, i.name);
        for (let c of [...this.#h(n)].reverse())
          s.push({ folder: n, name: c, isFolder: !1, isOpened: !1 });
        continue;
      }
      s.pop();
      let a = this.#h(i.folder).has(i.name);
      this.#k(i.folder, i.name), this.#n.get(String(this.#t.get(r)))?.delete(r), this.#t.delete(r);
      let o = this.#r.get(n);
      if (o) {
        if ((this.#r.delete(n), clearTimeout(o.timer), o.event === "add")) continue;
      }
      if ((this.#e.delete(r), a && !this.#f(n))) this.#u(i.isFolder ? "unlinkDir" : "unlink", n);
      this.#O(n);
    }
  }
  async #u(t, e, s) {
    if (this.closed) return;
    let i = e,
      n = this.#r.get(i);
    if (n) {
      if (((n.changedAt = Date.now()), !n.timer)) this.#w(i, n);
      return;
    }
    let r = t;
    if (this.options.atomic) {
      if (t === "unlink") {
        this.#d.add(i), setTimeout((a) => a.#W(), ut, this);
        return;
      }
      if (t === "add" && this.#d.delete(i)) r = "change";
    }
    if (this.options.awaitWriteFinish && this.#c && (r === "add" || r === "change")) {
      let a = { event: r, changedAt: Date.now() };
      this.#r.set(i, a), this.#w(i, a);
    } else if (r !== "change" || this.#m(`change:${i}`, 50))
      if (s) this.emit(r, i, s);
      else this.emit(r, i);
  }
  #W() {
    for (let t of this.#d) this.emit("unlink", t), this.#d.delete(t);
  }
  #w(t, e) {
    clearTimeout(e.timer),
      (e.timer = setTimeout(
        (s, i, n) => s.#R(i, n),
        this.options.awaitWriteFinish?.pollInterval ?? 100,
        this,
        t,
        e,
      ));
  }
  #R(t, e) {
    (e.timer = void 0),
      nt(t, (s, i) => {
        let n = this.#r.get(t);
        if (this.closed) return;
        if (s) {
          if (s.code === "ENOENT") return;
          if (this.listenerCount("error") > 0) this.emit("error", s);
          else this.#r.delete(t);
          return;
        }
        if (!n) return;
        let r = Date.now();
        if (e.size !== void 0 && e.size !== i.size) n.changedAt = r;
        if (
          ((e.size = i.size),
          r - n.changedAt >= (this.options.awaitWriteFinish?.stabilityThreshold ?? 0))
        )
          this.#r.delete(t), clearTimeout(n.timer), this.emit(e.event, t, i);
        else this.#w(t, e);
      });
  }
  #v() {
    if (++this.#b >= this.#l) (this.#c = !0), process.nextTick(() => this.emit("ready"));
  }
  #f(t, e) {
    let { atomic: s, ignored: i } = this.options;
    if (s && dt.test(t)) return !0;
    if (!i && this.#o.size === 0) return !1;
    let n = E(t);
    for (let [r, a] of this.#o) {
      let o = a === "alone" ? "" : ht(r, n);
      if (n === E(r) || (o && !o.startsWith("..") && !x(o))) return !0;
    }
    return i?.(n, e) ?? !1;
  }
  #m(t, e) {
    let s = this.#a.get(t);
    if (s) return (s.asked++, !1);
    return (
      this.#a.set(t, { asked: 0, timer: setTimeout((i, n) => i.delete(n), e, this.#a, t) }), !0
    );
  }
  #h(t) {
    let e = b(t),
      s = this.#e.get(e);
    if (!s) (s = new Set()), this.#e.set(e, s);
    return s;
  }
  #S(t, e) {
    let s = this.#h(t);
    if (e !== "." && e !== "..") s.add(e);
  }
  async #k(t, e) {
    let s = this.#h(t);
    if ((s.delete(e), s.size > 0)) return;
    let i = b(t),
      n = this.options.namesToWatch?.(E(t));
    if (n && this.options.usePolling) return;
    try {
      await (n ? (await rt(i)).close() : q(i));
    } catch {
      if (!this.closed && m(i) !== i) this.#y(m(i), g(i));
    }
  }
  #P(t, e, s) {
    if (this.closed) return;
    let { path: i } = e.watched;
    this.#S(m(i), g(i));
    try {
      e.source = this.options.usePolling
        ? V(i, e, this.options, s)
        : Q(i, e, this.options.persistent);
    } catch (r) {
      this.report(r);
      return;
    }
    let n = this.#i.get(t);
    this.#i.set(t, n ? [...n, e] : [e]);
  }
  #E(t) {
    for (let e of this.#i.get(t) ?? []) e.source?.drop(e);
    this.#i.delete(t);
  }
  #O(t) {
    this.#E(t), this.#k(m(t), g(t));
  }
}
var PL = {
  watch(t, e) {
    return new Y(e).add(t);
  },
};
function E(t) {
  let e = t.replaceAll("\\", "/").replace(/^\/{3,}/, "//");
  return at(e).replaceAll("\\", "/");
}
function F(t) {
  return t instanceof Error && "code" in t ? t.code : void 0;
}
function K(t) {
  return ["ENOENT", "EPERM", "EACCES", "ELOOP"].includes(String(F(t))) ? void 0 : t;
}
export { PL };
