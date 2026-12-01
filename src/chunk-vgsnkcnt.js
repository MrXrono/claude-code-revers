// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cV, EIe, NHn } from "/$bunfs/root/chunk-kvsk6k4n.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { types as w } from "util";
function a() {
  let { stack: e } = Error();
  if (typeof e !== "string" || Error.stackTraceLimit < 8) return "unread";
  return e.includes("processTicksAndRejections") ? "tick" : "clean";
}
async function PDe() {
  await void 0;
  let e = a();
  while (e !== "clean") await ei(), (e = e === "tick" ? a() : "clean");
}
function gqt(e) {
  PDe().then(e);
}
function u(e, t) {
  if (a() === "clean") e(t);
  else gqt(() => e(t));
}
function FDi(e) {
  if (!w.isPromise(e) || Object.getPrototypeOf(e) !== Promise.prototype) return e;
  return {
    __proto__: null,
    then: Object.setPrototypeOf((n, o) => {
      e.then(
        (r) => u(n, r),
        (r) => u(o, r),
      );
    }, null),
  };
}
import * as f from "vm";
var CTo = `(() => {
  const msg = 'import() is not available in this script.'
  const err = Object.freeze({
    __proto__: null,
    name: 'Error',
    message: msg,
    stack: 'Error: ' + msg,
    toString: Object.freeze(() => 'Error: ' + msg),
  })
  return () => { throw err }
})()`,
  c;
function vmn() {
  if (c !== void 0) return c;
  let e = cV({ __proto__: null }, { codeGeneration: { strings: !1, wasm: !1 } });
  NHn(e);
  let t = f.runInContext(CTo, e);
  return (EIe(e, { importModuleDynamically: t }, "no scripts"), (c = t), t);
}
var v = 5000,
  g = 270000;
class p {
  now;
  entries = new Map();
  constructor(e = Date.now) {
    this.now = e;
  }
  async enter(e, t) {
    let n = this.now();
    for (let [i, d] of this.entries) if (d.state === "warm" && d.until <= n) this.entries.delete(i);
    let o = this.entries.get(e),
      r,
      m = 0;
    if (o === void 0) (r = h()), this.entries.set(e, r);
    else if (o.state === "warming" && t.capMs > 0) {
      let i = this.now();
      await _(o.ready, t.capMs, t.signal), (m = Math.max(0, this.now() - i));
    }
    let l = !1;
    return {
      leader: r !== void 0,
      waitedMs: m,
      responded: () => {
        (l = !0), this.markWarm(e);
      },
      done: () => {
        if (l || r === void 0) return;
        if (this.entries.get(e) === r && r.state === "warming") this.entries.delete(e), r.release();
      },
    };
  }
  stateOf(e) {
    let t = this.entries.get(e);
    if (t === void 0) return "cold";
    if (t.state === "warm") return t.until > this.now() ? "warm" : "cold";
    return "warming";
  }
  clear() {
    for (let e of this.entries.values()) if (e.state === "warming") e.release();
    this.entries.clear();
  }
  markWarm(e) {
    let t = this.entries.get(e);
    if ((this.entries.set(e, { state: "warm", until: this.now() + g }), t?.state === "warming"))
      t.release();
  }
}
function h() {
  let e;
  return {
    state: "warming",
    ready: new Promise((n) => {
      e = n;
    }),
    release: e,
  };
}
function _(e, t, n) {
  if (n?.aborted) return Promise.resolve();
  let o = new AbortController(),
    r = () => o.abort();
  return (
    n?.addEventListener("abort", r, { once: !0 }),
    Promise.race([e, G(t, o.signal)]).finally(() => {
      o.abort(), n?.removeEventListener("abort", r);
    })
  );
}
var E = new W(() => new p());
function w_r() {
  return E.of(F().host);
}
function x(e) {
  return e ?? v;
}
function b_r() {
  return s.DISABLE_PROMPT_CACHING ? 0 : x(s.CLAUDE_CODE_WORKFLOW_PREFIX_STAGGER_MS);
}
export { PDe, gqt, FDi, CTo, vmn, w_r, b_r };
