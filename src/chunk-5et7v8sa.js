// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vb } from "/$bunfs/root/chunk-2k2hej3w.js";
import {
  Mas,
  Ymo,
  iRt,
  Has,
  Nas,
  Fas,
  RM,
  j6,
  zfe,
  fp,
  Ji,
  V$n,
} from "/$bunfs/root/chunk-8e8ebty4.js";
import { o, ce, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lI } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Ij, KO, i6r } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { XEa } from "/$bunfs/root/chunk-gtkb116k.js";
import { E1 } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { readFileSync as O, statSync as W } from "fs";
import { isAbsolute as h, join as w, resolve as y } from "path";
var S = 4194304,
  _ = f(() =>
    u({
      sourceCommand: o()
        .optional()
        .catch(void 0),
      sourceProducerPath: o()
        .optional()
        .catch(void 0),
      previousProducerPaths: I(ce())
        .transform((e) => e.filter((r) => typeof r === "string"))
        .optional()
        .catch(void 0),
    }).passthrough(),
  );
function dka(e) {
  return v(C(e).map(A));
}
async function Lsd(e, { maxAgeMs: r }) {
  let n = Z();
  return Ij(n.commandProducerDirsScannedAt, r)
    ? [...n.commandProducerDirsDenied]
    : v(await Promise.all(C(e).map(L)));
}
function k(e) {
  return e.isFile() && e.size <= S;
}
function A(e) {
  try {
    let r = w(e, "installed_plugins.json");
    if (!k(W(r))) return;
    return JSON.parse(O(r, "utf8"));
  } catch {
    return;
  }
}
async function L(e) {
  try {
    let r = await lI(w(e, "installed_plugins.json"), S);
    return r === null ? void 0 : JSON.parse(r);
  } catch {
    return;
  }
}
function v(e) {
  let r = Z(),
    n = r.commandProducerDirsDenied,
    d = R();
  r.commandProducerDirsWslProviderUndeterminable = d === "undeterminable";
  let t = d === "undeterminable" ? void 0 : d;
  (r.commandProducerDirsScannedAt = Date.now()), (r.commandProducerDirsComparable = null);
  for (let l of e) {
    let m = typeof l === "object" && l !== null && "plugins" in l ? l.plugins : void 0;
    if (typeof m !== "object" || m === null) continue;
    for (let s of Object.values(m)) {
      if (!Array.isArray(s)) continue;
      for (let g of s) {
        let a = _().safeParse(g);
        if (!a.success) continue;
        for (let P of [a.data.sourceProducerPath, ...(a.data.previousProducerPaths ?? [])]) {
          let c = P === void 0 ? void 0 : zfe(P),
            p = c === void 0 ? void 0 : x(c, t);
          if (p !== void 0) n.add(p);
        }
      }
    }
  }
  return [...n];
}
function GZt(e, { emit: r = !0 } = {}) {
  let n = R(),
    d = x(zfe(e), n === "undeterminable" ? void 0 : n);
  if (d === void 0) return;
  let t = Z().commandProducerDirsDenied;
  if (t.has(d)) return;
  if ((t.add(d), (Z().commandProducerDirsComparable = null), r)) s$t();
}
function s$t() {
  try {
    Z().commandProducerDirsChanged.emit();
  } catch (e) {
    i(e);
  }
}
var cka = E1(() => Z().commandProducerDirsChanged);
function X8s(e, { eisdirIsFolder: r } = {}) {
  return (
    Z().commandProducerDirsWslProviderUndeterminable &&
    (Ymo(zfe(e)) !== void 0 || Ymo(fp(e, { foldCase: !0, eisdirIsFolder: r })) !== void 0)
  );
}
function Hsd(e, r, n, { maxAgeMs: d = 0 } = {}) {
  let t = Z();
  if (
    !(d > 0 && Date.now() - t.commandProducerDirsScannedAt < d) ||
    t.commandProducerDirsComparable === null
  ) {
    let s = { foldCase: !0 },
      g = fp(n, s),
      a = b(r, s),
      P = dka(r),
      c = { ...s, eisdirIsFolder: !0 },
      p = P.length > 0 || fp(n, c) !== g || a.some((D) => !Ji(g, D, { alreadyComparable: !0 }));
    (t.commandProducerDirsNeedCanonicalCandidate = p),
      (t.commandProducerDirsComparable = p ? [...b(r, c), ...P.map((D) => fp(D, c))] : a);
  }
  if (X8s(e, { eisdirIsFolder: !0 })) return !0;
  if (t.commandProducerDirsComparable.length === 0) return !1;
  if (t.commandProducerDirsNeedCanonicalCandidate && j6(h(e) ? e : y(e), i6r)) return !0;
  let m = t.commandProducerDirsNeedCanonicalCandidate
    ? fp(e, { foldCase: !0, knownNotSuspect: !0 })
    : Vb(y(e)).toLowerCase();
  return t.commandProducerDirsComparable.some((s) => Ji(s, m, { alreadyComparable: !0 }));
}
function R() {
  let e = Z(),
    r = KO(),
    n = e.wslProviderOfPluginsRootMemo;
  if (n?.root === r && Ij(n.at, z)) return n.value;
  let d = XEa(r);
  if (d === "undeterminable") return "undeterminable";
  let t = d === void 0 ? void 0 : { prefix: d.prefix };
  return ((e.wslProviderOfPluginsRootMemo = { root: r, value: t, at: Date.now() }), t);
}
var z = 30000;
function x(e, r) {
  let n = Nas(e, { exactDots: !0 }) ?? (r === void 0 ? void 0 : Has(e, r.prefix));
  if (n !== void 0) return n;
  if (h(e)) return !Mas(e) && (!RM(e) || iRt(e)) ? e : void 0;
  return Fas(e, { exactDots: !0 });
}
function b(e, r) {
  return e.filter((n) => !V$n(n, ke(), r)).map((n) => fp(n, r));
}
export { dka, Lsd, GZt, s$t, cka, X8s, Hsd };
