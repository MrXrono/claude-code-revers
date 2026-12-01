// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { Ab, zfe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { xlo } from "/$bunfs/root/chunk-1qref4py.js";
import { $j } from "/$bunfs/root/chunk-tnxbyfgh.js";
import { normalize as o } from "path";
import { createHash as g } from "crypto";
function s(e) {
  return {
    sha256: g("sha256").update(e, "utf8").digest("hex"),
    bytes: Buffer.byteLength(e, "utf8"),
  };
}
function jZt(e, t) {
  return Buffer.byteLength(t, "utf8") === e.bytes && s(t).sha256 === e.sha256;
}
var C =
  "File has been modified since read, either by the user or by a linter. Read it again before attempting to write it.";
function moo(e) {
  return e === void 0
    ? C
    : `File has been modified on ${e} since this session read it. Read it again there (Read with "_host": "${e}") before attempting to write it.`;
}
function q8s(e) {
  return e === void 0
    ? xlo
    : `File content on ${e} has changed since this session read it. Read it again there (Read with "_host": "${e}"), then retry.`;
}
var cD = 5000,
  S = 26214400,
  y = 4096;
function Y8s(e) {
  return Bun.hash(e).toString(36);
}
function Oj(e) {
  if ((e.offset ?? 1) > 1 || e.isPartialView) return !1;
  if (e.limit === void 0) return !0;
  return (
    e.content !== "" &&
    It(
      e.content,
      `
`,
    ) +
      1 <
      e.limit
  );
}
function wne(e) {
  return e !== void 0 && Oj(e) && !e.contentNotInModelContext;
}
function X9(e, t) {
  if (e.contentHash !== void 0) return e.contentHash === Y8s(t);
  return e.content === t;
}
function Kbt(e, t) {
  return (
    c(e, t) ||
    (e.contentFromTranscript === !0 &&
      t.endsWith(`
`) &&
      c(e, t.slice(0, -1)))
  );
}
function c(e, t) {
  return e.readBaseline !== void 0 ? jZt(e.readBaseline, t) : X9(e, t);
}
function BA(e) {
  return e.charCodeAt(0) === 65279 ? e.slice(1) : e;
}
function KC(e) {
  return BA(e).replaceAll(
    `\r
`,
    `
`,
  );
}
function n6r(e, t) {
  return X9(e, KC(t));
}
class l {
  keepsReadBaselines;
  cache;
  readsUnderWay = new Map();
  readsBeforeCompaction;
  everHeld = new Set();
  startOnly = new Set();
  namedElsewhere = new Set();
  constructor(e, t, n = !1) {
    this.keepsReadBaselines = n;
    this.cache = new Nd({
      max: e,
      maxSize: t,
      sizeCalculation: (r) => Math.max(1, Buffer.byteLength(r.content)),
    });
  }
  get(e) {
    return this.cache.get(o(e));
  }
  noteReadUnderWay(e, t) {
    let n = o(e);
    this.readsUnderWay.set(n, t),
      t
        .catch(() => {})
        .then(() => {
          if (this.readsUnderWay.get(n) === t) this.readsUnderWay.delete(n);
        });
  }
  hasReadUnderWay(e) {
    return this.readsUnderWay.has(o(e));
  }
  markStartOnly(e) {
    this.startOnly.add(o(e));
  }
  noteWholeTextShown(e, t) {}
  startOnlyPaths() {
    return [...this.startOnly];
  }
  markNamedElsewhere(e) {
    this.namedElsewhere.add(h(o(e)));
  }
  namedElsewherePaths() {
    return [...this.namedElsewhere];
  }
  holdsOnlyStartOf(e) {
    let t = o(e);
    if (wne(this.cache.get(t))) return !1;
    return (
      this.startOnly.has(t) ||
      (!wne(this.readsBeforeCompaction?.peek(t)) && this.namedElsewhere.has(h(t)))
    );
  }
  set(e, t) {
    let n = o(e),
      r = this.cache.get(n),
      i = t.keepContent ?? r?.keepContent,
      a = t.contentHash ?? Y8s(t.content),
      f = t.contentLength ?? t.content.length,
      m = t.content !== "" || t.contentHash === void 0,
      p = !(this.keepsReadBaselines || $j())
        ? void 0
        : m && !t.contentFromTranscript && Oj(t)
          ? s(t.content)
          : (t.readBaseline ?? (a === r?.contentHash ? r?.readBaseline : void 0)),
      d = i && t.content === "" && a === r?.contentHash && r.content ? r.content : t.content,
      u = i || Buffer.byteLength(d) <= y ? d : "";
    if (
      (this.cache.set(n, {
        ...t,
        keepContent: i,
        contentHash: a,
        contentLength: f,
        content: u,
        readBaseline: p,
      }),
      Oj(t))
    )
      this.readsBeforeCompaction?.delete(n);
    return (this.remember(n), this);
  }
  remember(e) {
    if ((this.everHeld.delete(e), this.everHeld.add(e), this.everHeld.size > this.cache.max))
      for (let t of this.everHeld) {
        this.everHeld.delete(t);
        break;
      }
  }
  has(e) {
    return this.cache.has(o(e));
  }
  delete(e) {
    let t = o(e);
    return (this.readsBeforeCompaction?.delete(t), this.cache.delete(t));
  }
  clear() {
    this.cache.clear(), (this.readsBeforeCompaction = void 0), this.namedElsewhere.clear();
  }
  clearForCompaction() {
    let e = this.readsBeforeCompaction ?? new Nd({ max: this.cache.max });
    for (let [n, { value: r }] of this.cache.dump())
      if (!r.isPartialView && !r.refreshedBehindModel && !e.has(n)) e.set(n, { ...r, content: "" });
    let t = [...this.namedElsewhere];
    this.clear(), (this.readsBeforeCompaction = e);
    for (let n of t) this.namedElsewhere.add(n);
  }
  readBeforeCompaction(e) {
    return this.readsBeforeCompaction?.peek(o(e));
  }
  renewReadBeforeCompaction(e) {
    let t = o(e),
      n = this.cache.peek(t);
    if (n !== void 0) this.readsBeforeCompaction?.set(t, { ...n, content: "" });
  }
  forgetReadsBeforeCompaction() {
    this.readsBeforeCompaction = void 0;
  }
  shareReadsUnderWayOf(e) {
    this.readsUnderWay = e.readsUnderWay;
  }
  copyReadsBeforeCompactionFrom(e) {
    if (e.readsBeforeCompaction !== void 0)
      (this.readsBeforeCompaction = new Nd({ max: this.cache.max })),
        this.readsBeforeCompaction.load(e.readsBeforeCompaction.dump());
  }
  get size() {
    return this.cache.size;
  }
  get max() {
    return this.cache.max;
  }
  get maxSize() {
    return this.cache.maxSize;
  }
  get calculatedSize() {
    return this.cache.calculatedSize;
  }
  keys() {
    return this.cache.keys();
  }
  everHeldPaths() {
    return new Set([...this.everHeld, ...this.cache.keys()]);
  }
  entries() {
    return this.cache.entries();
  }
  dump() {
    return this.cache.dump();
  }
  load(e) {
    this.cache.load(e);
    for (let t of this.cache.rkeys()) this.remember(t);
  }
}
function jA(e, t = S, n = !1) {
  return new l(e, t, n);
}
function o6r(e) {
  return Object.fromEntries(e.entries());
}
function WZt(e) {
  return Array.from(e.keys());
}
function Pze(e, t) {
  let n = jA(e.max, e.maxSize),
    r = e.dump();
  if (t?.stripSeededFromContext) {
    for (let i of r)
      if (i[1].value?.seededFromContext) i[1].value = { ...i[1].value, seededFromContext: !1 };
  }
  n.load(r), n.copyReadsBeforeCompactionFrom(e), n.shareReadsUnderWayOf(e);
  for (let i of e.startOnlyPaths()) n.markStartOnly(i);
  for (let i of e.namedElsewherePaths()) n.markNamedElsewhere(i);
  return n;
}
function Yit(e, { rowsStay: t = !1 } = {}) {
  let n = t ? e.namedElsewherePaths() : [],
    r = [];
  for (let [i, a] of e.entries()) if (a.startupMemorySeed) r.push([i, a]);
  e.clear();
  for (let [i, a] of r) e.set(i, a);
  for (let i of n) e.markNamedElsewhere(i);
}
function Dsd(e, t) {
  let n = Pze(e);
  for (let [r, i] of t.entries()) {
    let a = n.get(r);
    if (!a || i.timestamp > a.timestamp) n.set(r, i);
  }
  for (let r of t.namedElsewherePaths()) n.markNamedElsewhere(r);
  return n;
}
function h(e) {
  let t = zfe(Ab(e))
      .normalize("NFC")
      .toUpperCase()
      .toLowerCase()
      .toUpperCase()
      .toLowerCase()
      .normalize("NFC"),
    n = t.length;
  for (;;) {
    while (n > 0 && (t[n - 1] === "." || t[n - 1] === " ")) n--;
    if (!t.endsWith("::$data", n)) return t.slice(0, n);
    n -= 7;
  }
}
export { jZt, moo, q8s, cD, Y8s, Oj, wne, X9, Kbt, BA, KC, n6r, jA, o6r, WZt, Pze, Yit, Dsd };
