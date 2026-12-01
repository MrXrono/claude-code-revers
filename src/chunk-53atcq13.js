// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ize } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { VZ, bTe } from "/$bunfs/root/chunk-fec5znh0.js";
import { Cae } from "/$bunfs/root/chunk-789n3rpq.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { realpathSync as l } from "fs";
class u {
  #e;
  #t = !1;
  get() {
    return this.#e;
  }
  isAssumed() {
    return this.#t;
  }
  replace(e, t = !1) {
    (this.#e = e), (this.#t = t);
  }
}
var c = new Ue(() => new u());
function i9s() {
  return c.peek(F())?.get();
}
function _6r() {
  return (VZ() && !bTe() ? void 0 : i9s()) ?? (Ed() ? "UTC" : void 0);
}
function s() {
  return Ize()?.currentDate ?? void 0;
}
function boo() {
  let e = s();
  if (e !== void 0) return e;
  let t = new Date(),
    n = i9s();
  if (n !== void 0) {
    let r = new Map(
      Cae("en-US", { timeZone: n, year: "numeric", month: "2-digit", day: "2-digit" })
        .formatToParts(t)
        .map((d) => [d.type, d.value]),
    );
    return `${r.get("year")}-${r.get("month")}-${r.get("day")}`;
  }
  if (og() && i()) return t.toISOString().slice(0, 10);
  let o = t.getFullYear(),
    g = String(t.getMonth() + 1).padStart(2, "0"),
    p = String(t.getDate()).padStart(2, "0");
  return `${o}-${g}-${p}`;
}
var a = process.env.TZ;
function f(e, t) {
  let n = e;
  if (n === void 0 && t === void 0)
    try {
      n = l("/etc/localtime").match(/\/zoneinfo\/(.*)/s)?.[1];
    } catch (o) {
      n = q(o) ? "UTC" : void 0;
    }
  return n === "UTC" || n === "Etc/UTC";
}
var S = se(
  Io(() => f(void 0, void 0)),
  (e) => e.cache.clear?.(),
);
function i() {
  let e = process.env.TZ;
  return e === void 0 && a === void 0 ? S() : f(e, a);
}
function Tid() {
  if (s() !== void 0) return !1;
  let e = c.peek(F());
  return e?.get() !== void 0
    ? e.isAssumed()
    : Tn() &&
        ((og() && i()) ||
          (new Date().getTimezoneOffset() === 0 &&
            (i() || Intl.DateTimeFormat().resolvedOptions().timeZone === "UTC")));
}
class m {
  #e;
  get() {
    return ((this.#e ??= boo()), this.#e);
  }
  clear() {
    this.#e = void 0;
  }
  get captured() {
    return this.#e !== void 0;
  }
}
var bqo = new Ue(() => new m());
function Mka(e) {
  return bqo.of(e).get();
}
function Aid() {
  return Mka(F());
}
function Cid() {
  let e = s();
  return (e === void 0 ? new Date() : new Date(e)).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}
export { i9s, _6r, boo, Tid, bqo, Mka, Aid, Cid };
