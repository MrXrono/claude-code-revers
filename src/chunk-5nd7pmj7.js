// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, Ok, gP, K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Vv, wu, RM, j6, jV, fp, Ji, V$n, qOd, xM } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { ot, La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, Hi, e8, Xi } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { wct } from "/$bunfs/root/chunk-gw60eh8h.js";
import { WN, Qze } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Cy } from "/$bunfs/root/chunk-w7b06r1r.js";
import { wc, CK } from "/$bunfs/root/chunk-txv8ydw0.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomBytes as O } from "crypto";
import { basename as U, isAbsolute as H, join as c, resolve as u, sep as g } from "path";
function Ij(e, r, i = Date.now()) {
  return Number.isFinite(e) && Math.abs(i - e) < r;
}
import { join as y } from "path";
var Q9 = () => y(ot(), "dev-mods");
import { readdirSync as h, readlinkSync as x, realpathSync as N } from "fs";
import { dirname as E, join as k, resolve as W } from "path";
var P = 5,
  I = 4,
  R = "tengu_tender_rivest";
function Z8s() {
  return X(R, { safe: !0 });
}
function s6r(e) {
  if (!Z8s()) return S(e, I);
  let { links: r, isWhole: i } = f(e, P, new Map());
  return { links: C(r), isWhole: i };
}
function f(e, r, i) {
  if ((i.get(e) ?? 0) >= r) return { links: [], isWhole: !0 };
  i.set(e, r);
  try {
    let o = h(e, { withFileTypes: !0 }).map((n) => {
      let a = k(e, n.name),
        m = n.name === "node_modules" && r < P - 1 ? 0 : r - 1;
      if (n.isSymbolicLink()) return v(a, m, i);
      return n.isDirectory() && m > 0 ? f(a, m, i) : { links: [], isWhole: !0 };
    });
    return { links: o.flatMap((n) => n.links), isWhole: o.every((n) => n.isWhole) };
  } catch (o) {
    let n = b(o);
    return { links: [], isWhole: n === "ENOENT" || n === "ENOTDIR" };
  }
}
function v(e, r, i) {
  let o = Hi(e);
  if (o.unresolved) return { links: [...o.spellings, ...p(e)], isWhole: e8(e).vetted };
  if (o.endsUnexamined === !0) return { links: [...o.spellings, ...p(e)], isWhole: r === 0 };
  if (r === 0) return { links: o.spellings, isWhole: !0 };
  let { links: n, isWhole: a } = f(o.landing, r, i);
  return {
    links: [...o.spellings, ...n.filter((l) => !Ji(o.landing, l, { alreadyComparable: !0 }))],
    isWhole: a,
  };
}
function S(e, r) {
  try {
    let i = h(e, { withFileTypes: !0 }).map((o) => {
      let n = k(e, o.name);
      if (o.isSymbolicLink()) return { links: [n, ...p(n)], isWhole: !0 };
      return o.isDirectory() && r > 1 && o.name !== "node_modules"
        ? S(n, r - 1)
        : { links: [], isWhole: !0 };
    });
    return { links: i.flatMap((o) => o.links), isWhole: i.every((o) => o.isWhole) };
  } catch (i) {
    let o = b(i);
    return { links: [], isWhole: o === "ENOENT" || o === "ENOTDIR" };
  }
}
function p(e) {
  try {
    return [W(w(E(e)), x(e))];
  } catch {
    return [];
  }
}
function w(e) {
  try {
    return N(e);
  } catch {
    return e;
  }
}
import { normalize as A, sep as D } from "path";
var F = 1024;
function qy(e) {
  let r = Cy().foldedSegmentsBySpelling,
    i = r.get(e);
  if (i === void 0) {
    if (((i = A(e).split(D).map(Aa).join(D)), r.size >= F)) r.clear();
    r.set(e, i);
  }
  return i;
}
var goo = "cache";
function KO() {
  return u(ke(), wc());
}
function Dce() {
  return c(KO(), goo);
}
function _ka(e) {
  let r = La();
  return r !== null && [WN, Qze].some((i) => Bs(c(r, i), e, !1));
}
function wPe() {
  return L() ?? c(KO(), "mcpb");
}
function cqo() {
  return c(ot(), "plugins", "packages");
}
function L() {
  let e = s.CLAUDE_CODE_PLUGIN_MCPB_DIR;
  return e && H(e) && !V$n(u(e), ke()) && !qOd(ke(), u(e)) ? u(e) : void 0;
}
function Usd() {
  return L() !== void 0;
}
function Bsd(e, r) {
  let i = e.map((n) => n.split(wPe() + g)),
    o = i.flatMap(([, ...n]) => n);
  return o.length > 0 && o.every((n) => /^[0-9a-f]{20}(?=[\\/]|$)/.test(n))
    ? i.map(([n, ...a]) => [n, ...a.map((l) => l.slice(0, 16) + l.slice(20))].join(c(r, wct) + g))
    : void 0;
}
function uqo() {
  return `t-${O(4).toString("hex")}`;
}
function Vbt() {
  return C([u(ot(), "plugins"), u(ot(), "cowork_plugins"), KO(), ...CK().map((e) => u(ke(), e))]);
}
function fqo(e = ke()) {
  return C([...Ok(), ...gP()].map((r) => u(e, r)));
}
function jsd(e) {
  let r = fqo();
  if (r.length === 0) return !1;
  if (j6(e, i6r)) return !0;
  let i = r.join("\x00"),
    o = Z(),
    n = o.inlinePluginRootsComparableMemo;
  if (n?.roots !== i || !Ij(n.at, B))
    (n = {
      roots: i,
      comparable: r.map((l) => fp(l, { foldCase: !0, knownNotSuspect: !j6(l, i6r) })),
      at: Date.now(),
    }),
      (o.inlinePluginRootsComparableMemo = n);
  let a = fp(e, { foldCase: !0, knownNotSuspect: !0 });
  return n.comparable.some((l) => Ji(l, a, { alreadyComparable: !0 }));
}
var B = 30000,
  i6r = { allowLocalWsl: !0, eisdirIsFolder: !0 };
function W8e(e, r = !1) {
  if (K()) return !0;
  let i = Xi(u(Q9())),
    o = qy(u(e));
  if (i.map(qy).some((d) => o === d || o.startsWith(d + g))) return !0;
  let n = xM(e) || RM(e),
    a = !Vv(e) && (!n || wu(e));
  if (a && j6(e, i6r)) return !0;
  let l = fp(e, { foldCase: !0, knownNotSuspect: a }),
    { links: m, isWhole: _ } = r ? { links: [], isWhole: !0 } : s6r(Q9());
  if (!_)
    return (
      t(
        "dev mods: a folder under the dev-mods root, or a place a link there leads to, could not be read or is on the network, so every path counts as mod code and edits ask, until it can be read or the link is removed",
      ),
      !0
    );
  return [...i, ...m].some((d) =>
    Ji(fp(d, { foldCase: !0, eisdirIsFolder: !0 }), l, { alreadyComparable: !0 }),
  );
}
function KZt(e) {
  return !(K() || Ed()) && (W8e(e) || jV(e.toLowerCase()).includes(U(Q9())));
}
export {
  Ij,
  Q9,
  Z8s,
  s6r,
  qy,
  goo,
  KO,
  Dce,
  _ka,
  wPe,
  cqo,
  Usd,
  Bsd,
  uqo,
  Vbt,
  fqo,
  jsd,
  i6r,
  W8e,
  KZt,
};
