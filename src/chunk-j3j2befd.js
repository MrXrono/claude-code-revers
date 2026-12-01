// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $ye } from "/$bunfs/root/chunk-we8hdwty.js";
import { Yxo, eTl, tTl, nTl, oTl } from "/$bunfs/root/chunk-xm0tgsw7.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { bz } from "/$bunfs/root/chunk-pxm1nak9.js";
import { IGo } from "/$bunfs/root/chunk-j4fjspf9.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function yTr() {
  return IGo() && $ye("allow_mcp_task_worker_wake");
}
function Jgn(e) {
  return (
    e.type === "http" &&
    e.scope === "dynamic" &&
    !nd(e) &&
    e.headersHelper === void 0 &&
    bz(e.url) !== null &&
    yTr()
  );
}
function qxo(e, r) {
  {
    let o = k(e) ? e[eTl] : void 0,
      t = k(o) && o[nTl] === r ? o[tTl] : void 0;
    if (typeof t === "boolean") return t ? "service" : "client";
  }
  return;
}
function iWi(e, r, o) {
  return { [Yxo]: `${e}.${r ?? ""}.${o}` };
}
class aWi {
  #o = !0;
  #r = Date.now();
  #e;
  #t;
  constructor(e) {
    this.#e = !e;
  }
  isInForce() {
    return !this.#e;
  }
  async untilPoll(e) {
    if (!e.aborted && !this.#e && !this.#o) {
      let r = Promise.withResolvers(),
        o = () => r.resolve();
      (this.#t = o),
        e.addEventListener("abort", o, { once: !0 }),
        await r.promise,
        e.removeEventListener("abort", o);
    }
  }
  polled() {
    this.#o = !1;
  }
  look() {
    if (Date.now() - this.#r < oTl) return !1;
    return ((this.#r = Date.now()), this.pollAgain(), !0);
  }
  pollAgain() {
    (this.#o = !0), this.#t?.();
  }
  begin() {
    (this.#e = !1), (this.#o = !0), (this.#r = Date.now());
  }
  end() {
    (this.#e = !0), this.#t?.();
  }
}
export { yTr, Jgn, qxo, iWi, aWi };
