// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { _F, Ut } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { As } from "/$bunfs/root/chunk-apg6jyjw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { writeSync as y } from "fs";
class c {
  #n = new Map();
  #e = ze();
  hold(e) {
    this.#n.set(e.sessionId, e),
      e.onAnswered(() => this.#e.emit(e.sessionId)),
      this.#e.emit(e.sessionId);
  }
  release(e) {
    if (e.close()) this.#e.emit(e.sessionId);
  }
  of(e) {
    return this.#n.get(Xu(e));
  }
  ready(e) {
    return this.of(e)?.open() === !0;
  }
  concerns(e) {
    return this.of(e) !== void 0;
  }
  onChanged(e, t) {
    let n = Xu(e);
    return this.#e.subscribe((s) => {
      if (s === n) t();
    });
  }
}
var g = 8,
  S = 2000;
class h {
  attachSyncs = new c();
  servedCallHolds = null;
  #n = new Map();
  #e = new Map();
  #s = new Map();
  #i = new Map();
  #r;
  #a = null;
  #t = new Map();
  #d = !1;
  #l = !1;
  #c = new Set();
  #f = new Set();
  register(e, t) {
    let n = Xu(e);
    this.#n.delete(n),
      this.#e.delete(n),
      this.#s.delete(n),
      f(this.#n).forEach((r) => {
        let o = this.#n.get(r);
        this.#n.delete(r),
          o?.then(
            (a) => this.retire(a.sessionId),
            () => {},
          );
      }),
      this.#n.set(n, t);
  }
  noteSilentlyNotArmed(e, t) {
    let n = Xu(e);
    this.#e.delete(n), f(this.#e).forEach((s) => this.#e.delete(s)), this.#e.set(n, t);
  }
  silentlyNotArmed(e) {
    return this.#e.get(Xu(e));
  }
  noteNotOptedIn(e, t) {
    let n = Xu(e);
    this.#s.delete(n), f(this.#s).forEach((s) => this.#s.delete(s)), this.#s.set(n, t);
  }
  notOptedIn(e) {
    return this.#s.get(Xu(e));
  }
  take(e) {
    let t = Xu(e),
      n = this.#n.get(t);
    return (this.#n.delete(t), n);
  }
  reportSendGateAnswers(e, t) {
    return Promise.resolve(!1);
  }
  noteResumeCommandOnScreen(e) {
    this.#a = Xu(e);
  }
  hold(e, t) {
    let n = Xu(e.sessionId);
    this.retire(n), this.#e.delete(n), this.#s.delete(n);
    let s = Cl() ? (a, l) => m(this.#a === n ? (l ?? a) : a) : void 0,
      r = null,
      o = (a) =>
        (r ??= (async () => {
          await e.sync.shutdown(t, a), await e.sync.drain(_F);
        })());
    this.#t.set(n, { unregister: Ut(() => o(s)), shutDownOnce: o, sync: e.sync, root: e.gitRoot }),
      this.#o(n);
  }
  consentMayHaveChanged() {}
  retire(e) {
    let t = Xu(e),
      n = this.#t.get(t);
    if (n === void 0) return;
    this.#t.delete(t), n.unregister(), n.sync.shutdown(0), this.#o(t);
  }
  async shutDown(e) {
    let t = Xu(e),
      n = this.#t.get(t);
    if (n === void 0) return;
    let s = Date.now(),
      r = await n.shutDownOnce(void 0).then(
        () => !1,
        (o) => (i(H(o)), !0),
      );
    if (this.#t.get(t) === n) this.#t.delete(t), n.unregister(), this.#o(t);
  }
  watchState(e, t) {
    let n = Xu(e),
      s = this.#i.get(n);
    if (s === void 0)
      (s = { changed: ze(), listening: 0, last: u(this.stateOf(n)) }), this.#i.set(n, s);
    let r = s,
      o = r.changed.subscribe(t);
    if (((r.listening += 1), this.#r === void 0))
      (this.#r = setInterval(() => {
        [...this.#i.keys()].forEach((l) => this.#o(l));
      }, S)),
        this.#r.unref?.();
    let a = !0;
    return () => {
      if (!a) return;
      if (((a = !1), o(), (r.listening -= 1), r.listening === 0 && this.#i.get(n) === r))
        this.#i.delete(n);
      if (this.#i.size === 0 && this.#r !== void 0) clearInterval(this.#r), (this.#r = void 0);
    };
  }
  #o(e) {
    let t = this.#i.get(e);
    if (t === void 0) return;
    let n = this.stateOf(e),
      s = u(n);
    if (s === t.last) return;
    t.last = s;
    try {
      t.changed.emit(n);
    } catch (r) {
      i(H(r));
    }
  }
  stateOf(e) {
    return this.#t.get(Xu(e))?.sync.state();
  }
  syncOf(e) {
    return this.#t.get(Xu(e))?.sync;
  }
  servedCallFaceOf(e) {
    let t = Xu(e);
    return this.syncOf(t);
  }
  rootOf(e) {
    return this.#t.get(Xu(e))?.root;
  }
  tellUnknownEngineWord() {
    if (this.#d) return !1;
    return ((this.#d = !0), !0);
  }
  sayUnknownEngineWord() {
    if (this.#l) return !1;
    return ((this.#l = !0), !0);
  }
  sayGitNotOnStartPath(e) {
    if (this.#c.has(e)) return !1;
    return (this.#c.add(e), !0);
  }
  wholeListingOutgrew(e) {
    return this.#f.has(e);
  }
  noteWholeListingOutgrew(e) {
    this.#f.add(e);
  }
  get heldCount() {
    return this.#n.size;
  }
  get exitHookCount() {
    return this.#t.size;
  }
}
function p() {
  return new h();
}
var l6s = new W(p);
function _3() {
  return l6s.of(F().host);
}
function Bma(e) {
  return _3().take(e);
}
function m(e) {
  try {
    y(
      2,
      `${As(e)}
`,
    );
  } catch {}
}
function f(e) {
  return [...e.keys()].slice(0, Math.max(0, e.size + 1 - g));
}
function u(e) {
  switch (e?.state) {
    case void 0:
      return "none";
    case "seeding":
      return "seeding";
    case "armed":
      return `armed:${e.engine}:${e.direction}`;
    case "off":
      return `off:${e.reason}`;
    case "stopped":
      return `stopped:${e.reason}`;
  }
}
export { l6s, _3, Bma };
