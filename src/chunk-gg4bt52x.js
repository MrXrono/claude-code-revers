// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, lr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i_e, Kc, oNn, OBa, Bm, OY, GBa, zBa, KBa, VBa } from "/$bunfs/root/chunk-dp4gr656.js";
import { _In, V$t, uud } from "/$bunfs/root/chunk-yhn4vepf.js";
import { C7 } from "/$bunfs/root/chunk-amve48s7.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Z_, Xct } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { le, b$ } from "/$bunfs/root/chunk-jzqawf6h.js";
import { paa } from "/$bunfs/root/chunk-2bmszkt7.js";
import { VNe, X9s } from "/$bunfs/root/chunk-rm6a714h.js";
import { kHe, bxe, zAn, gda, h8l } from "/$bunfs/root/chunk-2rxzk6b8.js";
import { b4, v$ } from "/$bunfs/root/chunk-w2t4d2nb.js";
import { os } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { lstatSync as I, realpathSync as C } from "fs";
import { lstat as A, realpath as S, writeFile as P } from "fs/promises";
import { basename as d, dirname as a, join as s, sep as m } from "path";
var PVn = `${GBa}
<${OY}>
`,
  OVn = `
</${OY}>

${zBa}`,
  p = { enveloped: !1 },
  y = 256;
function f() {
  return b$() ? le().savedArtifactCopies : void 0;
}
function v(e) {
  let n = E();
  return n === "macos" || n === "windows" ? os(e) : e;
}
async function F(e) {
  if (K()) return e;
  let n = [];
  for (let t = e; ; t = a(t)) {
    let r = await S(t).catch(() => {
      return;
    });
    if (r !== void 0) return s(r, ...n.reverse());
    if (a(t) === t) return e;
    n.push(d(t));
  }
}
function x(e) {
  if (K()) return e;
  let n = [];
  for (let t = e; ; t = a(t))
    try {
      return s(C(t), ...n.reverse());
    } catch {
      if (a(t) === t) return e;
      n.push(d(t));
    }
}
async function u(e) {
  let n = Ca(e);
  return n === null ? null : v(s(await F(a(n)), d(n)));
}
async function L(e) {
  let n = Ca(e);
  if (n === null) return null;
  return (
    (K()
      ? void 0
      : await S(n).catch(() => {
          return;
        })) ?? s(await F(a(n)), d(n))
  );
}
function O(e) {
  if (K()) return e;
  try {
    return C(e);
  } catch {
    return s(x(a(e)), d(e));
  }
}
function yht(e, n) {
  let { artifactInlineEnvelope: t } = import.meta.require("/$bunfs/root/chunk-0hxf45cn.js"),
    { enveloped: r, lead: i, tail: o } = t({ ...e, html: "" });
  return r || n !== "" ? { enveloped: !0, notice: n, lead: i, tail: o } : p;
}
function xet(e) {
  return { enveloped: !0, notice: e, lead: PVn, tail: OVn };
}
function ZDd() {
  return {
    enveloped: !0,
    notice: "",
    lead: `${V$t}
<${OY}>
`,
    tail: `
</${OY}>

${uud}`,
  };
}
function xCs(e) {
  return {
    enveloped: !0,
    notice: e,
    lead: `${KBa}
<${OY}>
`,
    tail: `
</${OY}>

${VBa}`,
  };
}
function Agn(e) {
  return `.${e},by-others`;
}
async function PCs(e, n, t = (r, i) => P(r, i, { flag: "wx" })) {
  let r = s(e, Agn(n));
  if (
    await A(r).then(
      () => !0,
      () => !1,
    )
  )
    return !1;
  try {
    return (await t(r, ""), !0);
  } catch (i) {
    if (b(i) === "EEXIST") return !1;
    throw i;
  }
}
var k = /^(.+\.json)(?:\.tmp\.[0-9a-f]{8})?$/i;
function _(e) {
  let n = K() ? void 0 : k.exec(d(e))?.[1];
  return n === void 0 ? void 0 : s(a(e), Agn(n));
}
function T(e) {
  return dn(e) || b(e) === "ENAMETOOLONG";
}
function c(e, n, t) {
  let r = e.copies.get(n);
  if (((e.unwrapped -= r !== void 0 && !r.enveloped ? 1 : 0), e.copies.delete(n), t !== void 0))
    e.copies.set(n, t), (e.unwrapped += t.enveloped ? 0 : 1);
}
function N(e, n) {
  let t = le().savedArtifactCopies;
  c(t, e, n);
  let r = t.pending.get(e);
  if (r !== void 0) r.prior = n;
  if (t.unwrapped <= y) return;
  for (let [i, o] of t.copies) {
    if (t.unwrapped <= y) break;
    if (!o.enveloped && R(i) === void 0) c(t, i, void 0);
  }
}
async function Qzd(e) {
  let n = await u(e);
  return n === null ? void 0 : f()?.copies.get(n);
}
async function E5(e, n) {
  let t = await u(e);
  if (t !== null) N(t, n);
}
async function OCs(e, n) {
  if (K() || C7(n).some((t) => t.includes(i_e))) return;
  for (let t of e) await E5(t, xet(""));
}
async function QAe(e, n) {
  if (!n.enveloped) return;
  let t = await u(e);
  if (t === null) return;
  let r = le().savedArtifactCopies,
    i = r.pending.get(t);
  if (i === void 0) r.pending.set(t, { prior: r.copies.get(t), saves: 1 });
  else i.saves++;
  c(r, t, n);
}
async function L1e(e, n) {
  if (!n.enveloped) return;
  let t = await u(e),
    r = f(),
    i = t === null ? void 0 : r?.pending.get(t);
  if (t === null || r === void 0 || i === void 0) return;
  if ((c(r, t, n), (i.prior = n), --i.saves === 0)) r.pending.delete(t);
}
async function QDe(e, n) {
  if (!n.enveloped) return;
  let t = await u(e),
    r = f(),
    i = t === null ? void 0 : r?.pending.get(t);
  if (t === null || r === void 0 || i === void 0) return;
  if (--i.saves === 0) r.pending.delete(t), c(r, t, i.prior);
}
async function cxo(e) {
  let n = await u(e),
    t = f();
  if (n !== null && t !== void 0) c(t, n, void 0), t.pending.delete(n);
}
async function B4t(e, ...n) {
  let [, t, r] = n,
    i = lr() === null ? void 0 : s(v$(), `${r}.${kHe(t)}`);
  if (i !== void 0) await QAe(i, e);
  let o = await bxe(...n).catch(async (h) => {
    if (i !== void 0) await QDe(i, e);
    throw h;
  });
  if (i !== void 0) await ("error" in o || o.filepath !== i ? QDe(i, e) : L1e(i, e));
  if (!("error" in o)) await E5(o.filepath, e);
  return o;
}
async function Zzd(e) {
  let n = await L(e);
  if (n === null) return p;
  let t = _(n),
    r = t !== void 0 && !(await A(t).then(() => !1, T)),
    i = w(n, r);
  if (l(i) > 0 || !(await D(n))) return i;
  return { enveloped: !0, notice: Bm(!0, OBa), lead: "", tail: "" };
}
async function D(e) {
  let [n = "", t, r = ""] = v(e).toLowerCase().split(m).slice(-3);
  if (K() || t !== b4 || !g(n) || !/\.(?:txt|json)$/.test(r)) return !1;
  let i = Buffer.allocUnsafe(Z_),
    { head: o } = await Xct(e, 0, i);
  return o.includes(Kc);
}
function e2d(e) {
  let n = Ca(e);
  if (n === null) return p;
  let t = O(n),
    r = _(t),
    i = r !== void 0;
  try {
    if (r !== void 0) I(r);
  } catch (o) {
    i = !T(o);
  }
  return w(t, i);
}
function t2d(e, n) {
  if (e.enveloped) paa(n);
}
function w(e, n) {
  let t = v(e),
    r = f()?.copies.get(t) ?? X(t);
  return n ? eLd(xCs(Bm(!0, oNn)), r) : r;
}
function eLd(e, n) {
  let [t, r] = l(n) >= l(e) ? [n, e] : [e, n];
  return t.enveloped && t.lead === "" && r.enveloped ? { ...r, notice: t.notice } : t;
}
function l(e) {
  return !e.enveloped ? -1 : (e.notice === "" ? 0 : 2) + (e.lead === "" ? 0 : 1);
}
function n2d(e) {
  let { scrubArtifactEnvelopeTags: n } = import.meta.require("/$bunfs/root/chunk-smggvhz8.js");
  return n(e, "page");
}
function U(e) {
  let n = Bm(!0, oNn);
  switch (e) {
    case "page":
      return yht({ role: "owner", cowritten: !1, vouchedOwn: !1 }, n);
    case "working_page":
      return yht({ role: "writer", cowritten: !0, vouchedOwn: !1 }, n);
    case "file":
      return xet(n);
    case "unmarked_text":
      return { enveloped: !0, notice: "", lead: "", tail: "" };
  }
}
var W = /^artifact-[^-]+-.+-.*-[0-9a-f]{32}\.[^.]+$/,
  M = /^(session|cse)_/,
  G = [b4, "scratchpad"];
function R(e) {
  let n = e.toLowerCase().split(m);
  if (h8l(e) && g(n.at(-3) ?? "")) {
    let i = n.at(-1) ?? "",
      o = i.startsWith(zAn);
    if (o && i.slice(0, i.lastIndexOf(".")).endsWith(gda) && !n.includes("artifact-files"))
      return "unmarked_text";
    return o || W.test(i) ? "file" : "page";
  }
  let t = n.findIndex(
      (i, o) =>
        i === "artifact-files" &&
        (n[o - 1] === X9s ||
          (G.includes(n[o - 1] ?? "") && (g(n[o - 2] ?? "") || VNe(n[o - 3], n[o - 2])))),
    ),
    r = n.slice(t + 1);
  if (t < 0 || r.length < 2) return;
  return r[1] === "working-copy" && r.length === 3 && r[2] === "index.html"
    ? "working_page"
    : "file";
}
function g(e) {
  return ct(e) !== null || M.test(e) || e === B().toLowerCase();
}
function X(e) {
  let n = R(e);
  if (n === void 0) return p;
  return !e.toLowerCase().split(m).includes("artifact-files") && d(e).startsWith(_In)
    ? ZDd()
    : U(n);
}
export {
  PVn,
  OVn,
  yht,
  xet,
  ZDd,
  xCs,
  Agn,
  PCs,
  Qzd,
  E5,
  OCs,
  QAe,
  L1e,
  QDe,
  cxo,
  B4t,
  Zzd,
  e2d,
  t2d,
  eLd,
  n2d,
};
