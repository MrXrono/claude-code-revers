// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { M4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Yu, QN } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ut, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { kp } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Rf } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { lPt } from "/$bunfs/root/chunk-06cfg9zv.js";
import { Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { rm as p } from "fs/promises";
import { join as s } from "path";
var d = ".pending-wakeup",
  m = 1024,
  u = f(() =>
    Ne({
      toolUseId: o().min(1).max(256),
      scheduledFor: T().int().positive(),
      chainStartedAt: T().int().nonnegative(),
    }),
  );
async function A1n(n, r) {
  let e = s(n, d);
  try {
    if (r === void 0) {
      if (
        await p(e, { force: !0 }).then(
          () => !0,
          (a) => (Rf(a), !1),
        )
      )
        return;
    }
    await lPt(e, r === void 0 ? "" : y(r));
  } catch (t) {
    if (!q(t)) Rf(t);
  }
}
async function Nwi(n) {
  let r = await kp(s(n, d), m);
  if (!r) return null;
  try {
    let e = u().safeParse(te(r));
    return e.success ? e.data : null;
  } catch {
    return null;
  }
}
class _fs {
  #o = Promise.resolve();
  #r = 0;
  #e;
  #i;
  constructor() {
    this.#i = M4a(this.#n);
  }
  #n = (n) => {
    try {
      if (!Yu()) return;
      let r = QN();
      if (r === void 0) return;
      if (n !== void 0 && Yo()) return;
      this.#e ??= Ut(() => this.#o);
      let e = ++this.#r;
      this.#o = this.#o.then(() => (e === this.#r ? A1n(r, n) : void 0));
    } catch (r) {
      i(r);
    }
  };
  flush() {
    return this.#o;
  }
  dispose() {
    this.#i(), this.#o.then(() => this.#e?.());
  }
}
export { A1n, Nwi, _fs };
