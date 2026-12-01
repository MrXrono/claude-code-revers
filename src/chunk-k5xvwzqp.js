// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, Nf, Td, wu, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ke, zr, K, wX } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y, jW, ECt, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, Hf, qe, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Dt, Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Es, rs, Yt, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Lve, _Bt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { th } from "/$bunfs/root/chunk-fec5znh0.js";
import { Aa, vf, Zg, Rs, Rr, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { EE, xAt } from "/$bunfs/root/chunk-hh04f5zh.js";
import { fO } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, sR, HS, ge, vd, _m } from "/$bunfs/root/chunk-xs6bnakv.js";
import { jQ, vie } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { OAn } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { or, sH } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { Cne } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { jG, Oce, qno } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { KIt, IOs, lme, P6e, Xxr, uDs, SMo, jSn, Lgt, JU } from "/$bunfs/root/chunk-80fdvzwc.js";
import { yst, KGr, Wte } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { Nle, V4e } from "/$bunfs/root/chunk-kh0n7db2.js";
import { x4t, C1e, CRo, qDe, oht, P4t, RRo, rht, ogn } from "/$bunfs/root/chunk-mxywjcc7.js";
import { $Ui, pbl, ngn, Vkr, jUi } from "/$bunfs/root/chunk-caak43f5.js";
import { rgn } from "/$bunfs/root/chunk-p1wqrz4t.js";
import { v5 } from "/$bunfs/root/chunk-a1bq82rd.js";
import { kit, oqr } from "/$bunfs/root/chunk-xpr6x0vd.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import {
  lstat as Be,
  readdir as Oe,
  readlink as Pn,
  realpath as Ln,
  stat as De,
} from "fs/promises";
import {
  dirname as Rt,
  extname as de,
  join as oe,
  posix as ne,
  relative as W,
  resolve as Fn,
  sep as j,
  win32 as he,
} from "path";
import { lstat as tn, open as nn, realpath as rn } from "fs/promises";
import { isAbsolute as on, join as sn, relative as an, sep as ln } from "path";
function et(e, n = Nle) {
  if (e.isSymbolicLink()) return "symlink";
  if (!e.isFile()) return "not_regular_file";
  if (e.nlink > 1) return "hard_link";
  if (e.size > n) return "too_large";
  return null;
}
function un(e) {
  return e === "" || e === ".." || e.startsWith(`..${ln}`) || on(e);
}
async function dn(e, n) {
  let r = Buffer.allocUnsafe(n),
    o = 0;
  while (o < n) {
    let { bytesRead: s } = await e.read(r, o, n - o, o);
    if (s === 0) break;
    o += s;
  }
  return r.subarray(0, o);
}
async function tt(e, n, r) {
  let o = await dn(e, Number(n.size));
  if (BigInt(o.length) < n.size)
    return (
      t(
        `working file ${r}: ${o.length} of the ${n.size} bytes that its stat promised came, with no error; skipped as changed`,
      ),
      { kind: "skip", skipped: { path: r, reason: "changed" } }
    );
  return {
    kind: "read",
    content: o,
    mode: Number(n.mode) & 511,
    dev: n.dev,
    ino: n.ino,
    mtimeMs: Number(n.mtimeNs) / 1e6,
    ctimeMs: Number(n.ctimeNs) / 1e6,
  };
}
async function nt(e, n, r, o = null, s = Nle) {
  try {
    if (o !== null) return await cn(o, r, s);
    let a = sn(e, r),
      u = await tn(a, { bigint: !0 }),
      d = et(u, s);
    if (d !== null) return { kind: "skip", skipped: { path: r, reason: d } };
    if (Nf(a)) return { kind: "skip", skipped: { path: r, reason: "unreadable" } };
    if (un(an(n, await rn(a))))
      return { kind: "skip", skipped: { path: r, reason: "outside_root" } };
    let c = await nn(a, vf());
    try {
      let f = await c.stat({ bigint: !0 });
      if (f.dev !== u.dev || f.ino !== u.ino)
        return { kind: "skip", skipped: { path: r, reason: "changed" } };
      if (f.size > s) return { kind: "skip", skipped: { path: r, reason: "too_large" } };
      return await tt(c, f, r);
    } finally {
      await c.close();
    }
  } catch (a) {
    let u = b(a),
      d =
        u === "ELOOP" || u === "EMLINK" || u === "WORKING_PARENT_NOT_DIRECTORY"
          ? "symlink"
          : "unreadable";
    return {
      kind: "skip",
      skipped: { path: r, reason: d },
      ...(d === "unreadable" && u !== void 0 && { errnoCode: u }),
    };
  }
}
async function cn(e, n, r) {
  let o = await e.open(n, vf());
  try {
    let s = await o.stat({ bigint: !0 }),
      a = et(s, r);
    if (a !== null) return { kind: "skip", skipped: { path: n, reason: a } };
    return await tt(o, s, n);
  } finally {
    await o.close();
  }
}
var He = /(^|[\s\][])@(?=((?:[^\s\\]|\\ )+))/g;
function Pe(e, n = ie, r) {
  let o = e.replace(
      /\r\n?/g,
      `
`,
    ),
    s =
      r === void 0
        ? n
        : (u) => {
            let d = n(u);
            if (!d) r.push(u);
            return d;
          },
    a = at(o, KIt(o), lt, s);
  return Fe(a, n) ? te(a) : a;
}
var ie = () => !1;
function fn(e, n) {
  if (e.type === "code" || e.type === "codespan" || e.type === "escape") return e.raw;
  if (e.type === "html") return mn(e.raw, n);
  let r = [...(e.tokens ?? []), ...(e.items ?? [])];
  if (r.length === 0) return e.type === "text" ? rt(e.raw, n) : e.raw;
  let o = at(e.raw, r, (s) => s, n);
  return e.type === "text" ? rt(o, n) : o;
}
function at(e, n, r, o) {
  let s = "",
    a = 0;
  for (let u of n) {
    let d = e.indexOf(u.raw, a);
    if (d === -1) return s + lt(e.slice(a));
    (s += r(e.slice(a, d)) + fn(u, o)), (a = d + u.raw.length);
  }
  return s + r(e.slice(a));
}
function rt(e, n) {
  return e.replace(He, (r, o, s) => (n(me(s)) ? r : `${o}\\@`));
}
function me(e) {
  return qe(e, "#").replaceAll("\\ ", " ");
}
function mn(e, n) {
  let r = e.trimStart();
  if (!(r.startsWith("<!--") && r.includes("-->"))) return e;
  let o = [],
    s = "",
    a = 0;
  for (let d of e.matchAll(/<!--[\s\S]*?-->/g))
    o.push({ rawStart: a, residueStart: s.length }),
      (s += e.slice(a, d.index)),
      (a = d.index + d[0].length);
  return (
    o.push({ rawStart: a, residueStart: s.length }),
    (s += e.slice(a)),
    [...s.matchAll(He)]
      .filter((d) => !n(me(d[2] ?? "")))
      .map((d) => {
        let c = d.index + (d[1] ?? "").length,
          { rawStart: f, residueStart: m } = o.findLast((S) => S.residueStart <= c) ?? {
            rawStart: 0,
            residueStart: 0,
          };
        return f + (c - m);
      })
      .reduceRight((d, c) => `${d.slice(0, c)}\\${d.slice(c)}`, e)
  );
}
function lt(e) {
  let n = null;
  return e
    .split(`
`)
    .map((r) => {
      let o = /^[\s>]*(`{3,}|~{3,})/.exec(r)?.[1] ?? null;
      if (n === null) {
        if (o === null) return pn(r);
        return ((n = o), r);
      }
      if (o !== null && o[0] === n[0] && o.length >= n.length && /^[\s>]*[`~]+\s*$/.test(r))
        n = null;
      return r;
    })
    .join(`
`);
}
function pn(e) {
  return e.replace(/@/g, (n, r) => (Le(e, r) || /[\p{L}\p{N}]/u.test(e[r - 1] ?? "") ? n : "\\@"));
}
function ut(e) {
  return Object.keys(KIt(e).links).length > 0;
}
function te(e) {
  return e.replace(/@/g, (n, r) => (Le(e, r) ? n : "\\@"));
}
function Le(e, n) {
  let r = 0;
  while (e[n - 1 - r] === "\\") r++;
  return r % 2 === 1;
}
var Re = { vettable: !1 };
function Ee(e, n) {
  let r = KIt(n),
    s = [
      ...C(C([n, e]).flatMap((u) => [u, u.replace(/\\([[\]])/g, "$1")])).map((u) =>
        it(u, "as_loader"),
      ),
      ...gn(r).map((u) => it(u, "every_at")),
    ],
    a = C([...ct(r), ...s.flatMap((u) => (u.vettable ? u.spellings : []))]);
  return s.every((u) => u.vettable) && a.length <= yn ? { vettable: !0, spellings: a } : Re;
}
function gn(e) {
  let n = (r) =>
    r.flatMap((o) => {
      if (o.type === "code" || o.type === "codespan") return [];
      if (o.type === "html") {
        let s = o.raw.trimStart();
        return s.startsWith("<!--") && s.includes("-->")
          ? [o.raw.replace(/<!--[\s\S]*?-->/g, "")]
          : [];
      }
      return n([...(o.tokens ?? []), ...(o.items ?? [])]);
    });
  return n(e);
}
var dt = 4096,
  hn = 64,
  yn = 4096,
  Sn = 1048576,
  _n = /@(?!@)(?=[^\s\\]|\\ )/g,
  kn = new RegExp(String.raw`(?:[^\s\\]|\\ ){1,${dt + 1}}`, "y"),
  ve = /[\p{L}\p{N}]/u,
  bn = /[*_[\]!<`]/g;
function it(e, n) {
  let r = [],
    o = 0,
    s = new RegExp(kn);
  for (let a of e.matchAll(_n)) {
    if (n === "as_loader" && (ve.test(e[a.index - 1] ?? "") || Le(e, a.index))) continue;
    s.lastIndex = a.index + 1;
    let u = s.exec(e)?.[0] ?? "";
    if (((o += u.length), u.length > dt || o > Sn)) return Re;
    let d = Rn(u);
    if (d.length > hn) return Re;
    r.push({ run: u, closers: d });
  }
  return {
    vettable: !0,
    spellings: r.flatMap(({ run: a, closers: u }) =>
      C([a, ...u.map((d) => a.slice(0, d))]).flatMap((d) => {
        let c = me(d);
        return c === "" || c.startsWith("@") ? [] : [c];
      }),
    ),
  };
}
function Rn(e) {
  return [...e.matchAll(bn)].filter((n) => n.index > 0 && !vn(e, n)).map((n) => n.index);
}
function vn(e, n) {
  return n[0] === "_" && ve.test(e[n.index - 1] ?? "") && ve.test(e[n.index + 1] ?? "");
}
function Fe(e, n = ie) {
  return Te(e).some((r) => !n(r));
}
function Te(e) {
  return ct(KIt(e));
}
function ct(e) {
  let n = (r) =>
    r.flatMap((o) => {
      if (o.type === "code" || o.type === "codespan") return [];
      if (o.type === "html") {
        let s = o.raw.trimStart();
        return s.startsWith("<!--") && s.includes("-->")
          ? st(o.raw.replace(/<!--[\s\S]*?-->/g, ""))
          : [];
      }
      return [
        ...(o.type === "text" ? st(o.text ?? o.raw) : []),
        ...n([...(o.tokens ?? []), ...(o.items ?? [])]),
      ];
    });
  return n(e);
}
function st(e) {
  return [...e.matchAll(He)].flatMap((n) => {
    let r = me(n[2] ?? "");
    return r.startsWith("./") ||
      r.startsWith("~/") ||
      (r.startsWith("/") && r !== "/") ||
      (!r.startsWith("@") && !/^[#%^&*()]+/.test(r) && /^[a-zA-Z0-9._-]/.test(r))
      ? [r]
      : [];
  });
}
function Ie(e) {
  let o = KIt(`${e}

<!-- ccr-home-probe -->
`).findLast((s) => s.type !== "space");
  return !(o?.type === "html" && o.raw.trim() === "<!-- ccr-home-probe -->");
}
function ft(e) {
  return `

<!-- inlined import: ${encodeURI(e)} -->

`;
}
import { join as mt } from "path";
var pt = 4096,
  pe = !0;
async function gt(e, n) {
  if (K())
    return (
      t("home inventory: memory files not read in a diskless session; nothing is sent"), null
    );
  let r = { reads: 0 },
    o = await Hn(e, r, n);
  if (o === null) return null;
  let s = new Map();
  for (let a = o.pop(); a !== void 0; a = o.pop()) {
    let u = `${a.type}\x00${th(a.path)}`;
    if (s.has(u)) continue;
    if (n?.aborted) return null;
    s.set(u, a);
    let d = await lme(a.path, a.type, new Set(), pe, IOs - 2);
    if (((r.reads += d.length), r.reads > pt)) return null;
    o.push(...d.filter((c) => c.path !== a.path));
  }
  return [...s.values()];
}
async function Hn(e, n, r) {
  let o = (d, c) => () => lme(d, c, new Set(), pe, c === "User" ? 0 : IOs - 1),
    s = (d, c) => async () => [
      ...(await P6e({
        rulesDir: d,
        type: c,
        processedPaths: new Set(),
        includeExternal: pe,
        conditionalRule: !1,
      })),
      ...(await P6e({
        rulesDir: d,
        type: c,
        processedPaths: new Set(),
        includeExternal: pe,
        conditionalRule: !0,
      })),
    ],
    a = [
      o(Lve("Managed"), "Managed"),
      s(_Bt(), "Managed"),
      o(mt(e, qDe), "User"),
      s(mt(e, oht), "User"),
    ],
    u = [];
  for (let d of a) {
    if (r?.aborted) return null;
    let c = await d();
    if (((n.reads += c.length), n.reads > pt)) return null;
    u.push(...c);
  }
  return u;
}
var se = ".md",
  Tn = 50000,
  vt = j === he.sep ? he : ne,
  In = j === he.sep ? /[\\/]+/ : /\/+/;
function ce(e, n) {
  return (n === "/" ? e : e.split(n).join("/")).normalize("NFC");
}
function G(e, n = vt) {
  return e === ".." || e.startsWith(`..${n.sep}`) || n.isAbsolute(e);
}
function xn(e, n, r = vt) {
  let o = r.relative(e, n);
  if (r.isAbsolute(o)) return null;
  let s = r.resolve(e, o),
    a = r.resolve(n);
  return (r === he ? s.toLowerCase() === a.toLowerCase() : s === a) ? o : null;
}
async function z(e) {
  if (Nf(e)) throw Error("realpath would misread a backslash in the path");
  return Ln(e);
}
function ht(e) {
  return Nf(e) ? { resolvedPath: e, isSymlink: !1, isCanonical: !1 } : Ao(re(), e);
}
var An = 4096;
async function Ne(e, n, r, o) {
  let s;
  try {
    s = await z(n);
  } catch {
    return "unresolvable";
  }
  let a = W(e.realConfigHome, s);
  if (a === "" || G(a)) return "outside";
  let u = ce(a, j);
  return {
    realPath: s,
    nativeRel: a,
    rel: u,
    lexicalRel: r ?? u,
    rawRels: C([Ht(a), ...(o === null ? [] : [o])]),
  };
}
async function Mn(e, n) {
  try {
    let r = await z(n);
    return Se(e, r) || !G(W(e.realConfigHome, r));
  } catch {
    return !0;
  }
}
function Se(e, n) {
  return !G(W(n, e.realConfigHome));
}
function Ht(e) {
  return j === "/" ? e : e.split(j).join("/");
}
function Pt(e, n) {
  let r = [e.configHome, e.realConfigHome].map((o) => W(o, n)).find((o) => o !== "" && !G(o));
  return r === void 0 ? null : { rel: ce(r, j), raw: Ht(r) };
}
function Ke(e) {
  let n = Aa(qe(e, "/"));
  return (
    Hf(e) &&
    e.includes("/") &&
    de(e).toLowerCase() === se &&
    !V4e(e) &&
    !Un.test(e) &&
    !Xxr.has(n) &&
    !n.startsWith("agent-memory") &&
    !Cn(e) &&
    !Lt(e)
  );
}
function Lt(e) {
  let n = Aa(qe(e, "/"));
  return n === Aa(oht) || n === Aa(P4t);
}
function Cn(e) {
  let [n, r] = e.split("/");
  return Aa(n ?? "") === "skills" && Aa(r ?? "") === Cne;
}
var Un = /~\d/,
  Bn = 32;
async function On(e) {
  let n = e,
    r = new Set();
  for (let o = 0; o < Bn; o += 1) {
    if (r.has(n)) return !1;
    r.add(n);
    let s;
    try {
      s = await Pn(n);
    } catch (u) {
      return yt(u);
    }
    if (s.includes("\uFFFD")) throw Error("link body is not valid UTF-8");
    let a;
    try {
      a = Fn(await z(Rt(n)), s);
    } catch (u) {
      if (b(u) === "ENAMETOOLONG") throw u;
      return yt(u);
    }
    if ($n(s)) throw Error("link body climbs out of a directory it entered");
    if (Oa(s) || jW(a, { opaqueLinkText: "throw" })) return !0;
    try {
      if (!(await Be(a)).isSymbolicLink()) return !1;
    } catch (u) {
      if (!D(u) || (b(u) === "ENAMETOOLONG" && !Dn(s))) throw u;
      return !1;
    }
    n = a;
  }
  throw Error("link chain too long to vet");
}
function yt(e) {
  if (D(e) || b(e) === "EINVAL") return !0;
  throw e;
}
function D(e) {
  let n = b(e);
  return n === "ENOENT" || n === "ENOTDIR" || n === "ELOOP" || n === "ENAMETOOLONG";
}
function Dn(e) {
  return e.split(/[\\/]/).some((n) => [...n].length > 255);
}
async function Et(e) {
  try {
    return (await De(e), !1);
  } catch (n) {
    return D(n);
  }
}
async function Nn(e) {
  try {
    return !(await De(e)).isDirectory();
  } catch (n) {
    return D(n);
  }
}
function $n(e) {
  let n = !1;
  for (let r of e.split(In))
    if (r === "..") {
      if (n) return !0;
    } else if (r !== "" && r !== ".") n = !0;
  return !1;
}
var ue = { ok: !1, reason: "aborted" };
async function Tt({
  configHome: e,
  isUserSettingsFileSendable: n,
  readRules: r,
  createFilter: o,
  signal: s,
  aliasDirectories: a = An,
  settingsToCloud: u = jQ,
}) {
  if (K()) return { ok: !1, reason: "diskless" };
  if (!(await u().catch(() => !1))) return { ok: !1, reason: "flag_off" };
  try {
    if (!n || !r.complete) return xe({ rulesUnreadable: !0 });
    if (!Yt("userSettings")) return xe({ rulesUnreadable: !1 });
    let d;
    try {
      d = await z(e);
    } catch (H) {
      if (D(H) && (await Et(e))) return xe({ rulesUnreadable: !1 });
      return { ok: !1, reason: "alias_unreadable" };
    }
    let c = {
      configHome: e,
      realConfigHome: d,
      aliasBudget: { left: a },
      giveUp: null,
      topLevelLinks: [],
    };
    c.topLevelLinks = await jn(c);
    let f = o(e, { realRoot: d, readRules: r }),
      m = { held: new Map() },
      S = new Set(),
      _ = new Set(),
      L = new Map(),
      E = new Map(),
      F = sH() ? { files: [], leftBehind: [] } : await Wn(c);
    if (c.giveUp === null) {
      let H = await gt(e, s);
      if (v5(s)) return ue;
      if (H === null) return { ok: !1, reason: "too_many_links" };
      for (let T of H) {
        if (v5(s)) return ue;
        await Ge(c, f, T, E);
      }
    }
    let x = await Yn(c, f, F.files, m, S, _, L, E, s);
    if (x === null) return ue;
    let I = or("outputStyles") ? { files: [], leftBehind: [] } : await At(c, P4t),
      h = await qn(c, f, I.files, m, S, _, E);
    if (c.giveUp !== null) return { ok: !1, reason: c.giveUp };
    let g = [...m.held.values()],
      B = new Set(),
      R = new Map();
    for (let H of [
      ...g.filter((T) => T.kind === "output_style"),
      ...g.filter((T) => T.kind !== "output_style"),
    ]) {
      if (v5(s)) return ue;
      let T = await Jn(c, f, H, E, B, _);
      if (T.entry === null) B.add(H.location.realPath);
      R.set(H, T);
    }
    let v = g.flatMap((H) => R.get(H) ?? []),
      { kept: M, droppedOverCap: O } = pbl(
        v
          .flatMap(({ entry: H, foldedIncludes: T }) =>
            H === null ? [] : [{ content: H.content, entry: H, foldedIncludes: T }],
          )
          .toSorted((H, T) => Kn(H.entry, T.entry)),
      ),
      N = [...L].filter(([H]) => !S.has(H) && !_.has(H)).map(([H, T]) => E.get(H) ?? T),
      X = [
        ...F.leftBehind,
        ...x,
        ...N,
        ...I.leftBehind,
        ...h,
        ...v.flatMap((H) => H.leftBehind),
        ...O.flatMap(({ entry: H, foldedIncludes: T }) => [
          { path: H.path, reason: "over_cap" },
          ...T.map((le) => ({ path: le, reason: "include_not_sent" })),
        ]),
      ],
      A = M.map(({ entry: H }) => H);
    return { ok: !0, inventory: { entries: A, summary: xt(A, X), leftBehind: X } };
  } catch (d) {
    if (v5(s)) return ue;
    return (
      t(`home inventory: gave the run up \u2014 ${d instanceof Error ? d.message : String(d)}`),
      { ok: !1, reason: "alias_unreadable" }
    );
  }
}
function xe({ rulesUnreadable: e }) {
  return {
    ok: !0,
    inventory: { entries: [], summary: { ...xt([], []), rulesUnreadable: e }, leftBehind: [] },
  };
}
function xt(e, n) {
  return {
    withheldSensitive: q(n, "sensitive"),
    withheldReadDenied: q(n, "read_denied"),
    rulesUnreadable: !1,
    includesNotSent: q(n, "include_not_sent"),
    symlinksNotSent: q(n, "symlink_not_sent"),
    notDestinations: q(n, "not_destination"),
    unreadable: q(n, "unreadable"),
    overCap: q(n, "over_cap"),
    undefusable: q(n, "undefusable"),
    inlinedImports: e.reduce((r, o) => r + o.folded.length, 0),
    defusedImports: e.reduce((r, o) => r + o.defused, 0),
  };
}
function q(e, n) {
  return U(e, (r) => r.reason === n);
}
var St = { claude_md: 0, rule: 1, output_style: 2 };
function Kn(e, n) {
  return (
    St[e.kind] - St[n.kind] ||
    e.content.length - n.content.length ||
    (e.path < n.path ? -1 : e.path > n.path ? 1 : 0)
  );
}
async function Wn(e) {
  let n = oe(e.configHome, qDe),
    r = await Mt(e, n),
    o = await At(e, oht);
  if (r === null) return o;
  let s = r.isSymlink ? await fe(e, n) : void 0;
  if (s?.isDirectory() === !0 && (await Mn(e, n))) e.giveUp ??= "alias_unreadable";
  if (s === null || (s !== void 0 && !s.isFile()))
    return {
      files: o.files,
      leftBehind: [{ path: qDe, reason: "symlink_not_sent" }, ...o.leftBehind],
    };
  return {
    files: [
      { path: n, lexicalRel: qDe, rawLexicalRel: qDe, viaSymlink: r.isSymlink, aliasOnly: !1 },
      ...o.files,
    ],
    leftBehind: o.leftBehind,
  };
}
async function At(e, n) {
  let r = oe(e.configHome, n),
    o = await Mt(e, r);
  if (o === null) return { files: [], leftBehind: [] };
  if (o.isSymlink) {
    let s = await fe(e, r);
    if (s === null || !s.isDirectory())
      return {
        files:
          s !== null && s.isFile()
            ? [{ path: r, lexicalRel: n, rawLexicalRel: n, viaSymlink: !0, aliasOnly: !0 }]
            : [],
        leftBehind: [{ path: n, reason: "symlink_not_sent" }],
      };
  }
  return Ct(e, r, [n], o.isSymlink, new Set());
}
async function jn(e) {
  let n;
  try {
    n = await Oe(e.configHome, { withFileTypes: !0 });
  } catch (o) {
    if (!D(o)) e.giveUp ??= "alias_unreadable";
    return [];
  }
  let r = [];
  for (let o of n) {
    let s = oe(e.configHome, o.name),
      a = await We(e, s, o);
    if (a === null || !a.isSymbolicLink()) continue;
    if ((await fe(e, s)) === null) continue;
    let u;
    try {
      u = await z(s);
    } catch {
      e.giveUp ??= "alias_unreadable";
      continue;
    }
    if (Se(e, u)) {
      e.giveUp ??= "alias_unreadable";
      continue;
    }
    let d = W(e.realConfigHome, u);
    if (!G(d)) r.push({ name: o.name.normalize("NFC"), targetRel: ce(d, j) });
  }
  return r;
}
function Gn(e, n) {
  return e.topLevelLinks.flatMap(({ name: r, targetRel: o }) =>
    n === o ? [r] : n.startsWith(`${o}/`) ? [`${r}/${n.slice(o.length + 1)}`] : [],
  );
}
async function Mt(e, n) {
  try {
    return { isSymlink: (await Be(n)).isSymbolicLink() };
  } catch (r) {
    if (!D(r)) e.giveUp ??= "alias_unreadable";
    return null;
  }
}
async function Ct(e, n, r, o, s) {
  let a = r.join("/").normalize("NFC"),
    u = { files: [], leftBehind: [{ path: a, reason: "symlink_not_sent" }] },
    d;
  try {
    let m = await z(n);
    if (s.has(m)) return { files: await Ce(e, n, r, new Set([m])), leftBehind: [] };
    let S = W(e.realConfigHome, m);
    if (Se(e, m)) return ((e.giveUp ??= "alias_unreadable"), u);
    if (G(S)) return u;
    let _ = `${ce(S, j)}/x.md`;
    if (o && rht(_) === null)
      return { files: Ke(_) ? await Ce(e, n, r, new Set([m])) : [], leftBehind: u.leftBehind };
    s.add(m), (d = await Oe(n, { withFileTypes: !0 }));
  } catch (m) {
    if (o || !D(m) || !(await Nn(n))) e.giveUp ??= "alias_unreadable";
    return { files: [], leftBehind: [] };
  }
  let c = [],
    f = [];
  for (let m of d.toSorted(Ut)) {
    let S = oe(n, m.name),
      _ = [...r, m.name].join("/"),
      L = _.normalize("NFC"),
      E = await We(e, S, m);
    if (E === null) continue;
    let F = E.isSymbolicLink(),
      x = m.name.endsWith(se),
      I = F ? await fe(e, S) : E;
    if (I === null) {
      if (de(m.name).toLowerCase() === se) f.push({ path: L, reason: "symlink_not_sent" });
    } else if (I.isDirectory()) {
      let h = await Ct(e, S, [...r, m.name], o || F, s);
      c.push(...h.files), f.push(...h.leftBehind);
    } else if (I.isFile() && (x || F || (o && de(m.name).toLowerCase() === se)))
      c.push({ path: S, lexicalRel: L, rawLexicalRel: _, viaSymlink: o || F, aliasOnly: !x });
  }
  return { files: c, leftBehind: f };
}
async function Ce(e, n, r, o) {
  let s;
  try {
    s = await Oe(n, { withFileTypes: !0 });
  } catch {
    return ((e.giveUp ??= "alias_unreadable"), []);
  }
  let a = [];
  for (let u of s.toSorted(Ut)) {
    let d = oe(n, u.name),
      c = [...r, u.name].join("/"),
      f = await We(e, d, u);
    if (f === null) continue;
    let m = f.isSymbolicLink(),
      S = m ? await fe(e, d) : f;
    if (S === null) continue;
    if (S.isDirectory()) {
      let _ = await zn(e, d, o);
      if (_ !== null) a.push(...(await Ce(e, d, [...r, u.name], new Set([...o, _]))));
    } else if (S.isFile() && (m || de(u.name).toLowerCase() === se))
      a.push({
        path: d,
        lexicalRel: c.normalize("NFC"),
        rawLexicalRel: c,
        viaSymlink: m,
        aliasOnly: !0,
      });
  }
  return a;
}
async function zn(e, n, r) {
  let o;
  try {
    o = await z(n);
  } catch {
    return ((e.giveUp ??= "alias_unreadable"), null);
  }
  let s = W(e.realConfigHome, o);
  if (Se(e, o)) return ((e.giveUp ??= "alias_unreadable"), null);
  if (r.has(o) || G(s)) return null;
  let a = `${ce(s, j)}/x.md`;
  if (rht(a) === null && !Ke(a)) return null;
  if (e.aliasBudget.left <= 0) return ((e.giveUp ??= "too_many_links"), null);
  return ((e.aliasBudget.left -= 1), o);
}
async function We(e, n, r) {
  if (
    r.isSymbolicLink() ||
    r.isFile() ||
    r.isDirectory() ||
    r.isFIFO() ||
    r.isSocket() ||
    r.isCharacterDevice() ||
    r.isBlockDevice()
  )
    return r;
  try {
    return await Be(n);
  } catch (o) {
    if (!D(o)) e.giveUp ??= "alias_unreadable";
    return null;
  }
}
async function fe(e, n) {
  let r;
  try {
    r = await On(n);
  } catch {
    return ((e.giveUp ??= "alias_unreadable"), null);
  }
  if (r) return null;
  try {
    return await De(n);
  } catch (o) {
    if (!D(o)) e.giveUp ??= "alias_unreadable";
    return null;
  }
}
function Ut(e, n) {
  return e.name < n.name ? -1 : e.name > n.name ? 1 : 0;
}
function Z(e, n, r) {
  if (r !== null || !e.has(n)) e.set(n, r);
}
async function Bt(e, n, r, o, s, a) {
  let u = await Ne(e, r.path, r.lexicalRel, r.rawLexicalRel);
  if (r.aliasOnly) {
    if (u === "unresolvable") e.giveUp ??= "alias_unreadable";
    else if (u !== "outside") {
      let f = Q(e, n, u, r.lexicalRel);
      if (f !== null) Z(a, u.realPath, f);
    }
    return { kind: "attributed" };
  }
  if (u === "unresolvable") {
    if (r.viaSymlink) e.giveUp ??= "alias_unreadable";
    return Ae(r, r.viaSymlink ? "symlink_not_sent" : "unreadable");
  }
  if (u === "outside") return Ae(r, "symlink_not_sent");
  let d = r.viaSymlink ? u.rel : r.lexicalRel,
    c = ogn(d);
  if (c === null) {
    let f = r.viaSymlink ? Q(e, n, u, r.lexicalRel) : null;
    if (!r.viaSymlink || f !== null) Z(a, u.realPath, f);
    if (s.has(u.realPath)) return { kind: "attributed" };
    return (
      s.add(u.realPath),
      f === null
        ? Ae(r, r.viaSymlink ? "symlink_not_sent" : "not_destination")
        : { kind: "refused", left: f }
    );
  }
  if (o.has(u.realPath)) {
    let f = Q(e, n, u, r.lexicalRel);
    if (f !== null) Z(a, u.realPath, f);
    return { kind: "attributed" };
  }
  return { kind: "candidate", candidate: { ...c, location: u, imports: [], styleVia: new Map() } };
}
function Ae(e, n) {
  return { kind: "refused", left: { path: e.lexicalRel, reason: n } };
}
function je(e, n) {
  let r = RRo(n.destination);
  if (e.held.has(r)) return null;
  return (e.held.set(r, n), n);
}
async function Yn(e, n, r, o, s, a, u, d, c) {
  let f = [];
  for (let m of r) {
    if (v5(c)) return null;
    let S = await Bt(e, n, m, s, a, d);
    if (S.kind === "refused") f.push(S.left);
    if (S.kind !== "candidate") continue;
    let { candidate: _ } = S,
      L = m.lexicalRel === qDe ? m.path : _.location.realPath,
      E = await lme(L, "User", new Set(), !0);
    if (E.length === 0) {
      let F = await Ue(e, _.location);
      if (F.kind === "read" && F.content.includes(0))
        f.push({ path: m.lexicalRel, reason: "unreadable" });
      continue;
    }
    if (je(o, _) === null) {
      for (let F of E) await Ge(e, n, F, d);
      f.push({ path: m.lexicalRel, reason: "not_destination" });
      continue;
    }
    s.add(_.location.realPath), f.push(...(await Vn(e, n, _, E, o, s, a, u, d)));
  }
  return f;
}
function Me(e) {
  return e.globs === void 0 ? "" : y(e.globs.toSorted());
}
async function Vn(e, n, r, o, s, a, u, d, c) {
  let f = [],
    m = o.find((h) => h.parent === void 0),
    S = o.filter((h) => h !== m),
    _ = new Map(),
    L = (h, g) => ({
      candidate: h,
      isStyle: h.kind === "output_style",
      withheld: _t(e, n, h.location) !== null || c.get(h.location.realPath) != null,
      scope: Me(g),
    }),
    E = new Map(m === void 0 ? [] : [[m.path, L(r, m)]]),
    F = new Map(),
    x = (h, g) => {
      if (!u.has(h)) u.add(h), F.set(h, f.push(g) - 1);
    },
    I = (h, g) => {
      let B = F.get(h);
      if (B === void 0) x(h, g);
      else f[B] = g;
    };
  for (let h of o) await Ge(e, n, h, c);
  for (let h of S) {
    let g = E.get(h.parent ?? "");
    if (g === void 0) continue;
    let B = Pt(e, h.path),
      R = await Ne(e, h.path, B?.rel ?? null, B?.raw ?? null);
    if (R === "outside" || R === "unresolvable") {
      x(h.path, { path: B?.rel ?? h.path, reason: "include_not_sent" });
      continue;
    }
    if (a.has(R.realPath) || c.has(R.realPath)) {
      let A = c.get(R.realPath) ?? Q(e, n, R, R.lexicalRel);
      if (A !== null) Z(c, R.realPath, A), I(R.realPath, A);
      continue;
    }
    let v = ogn(R.rel);
    if (v !== null) {
      let A = je(s, { ...v, location: R, imports: [], styleVia: new Map() });
      if (A === null) {
        x(R.realPath, { path: R.lexicalRel, reason: "not_destination" });
        continue;
      }
      if ((a.add(R.realPath), A.kind === "output_style")) {
        _.set(h.path, R.realPath);
        let H = h.parent === void 0 ? void 0 : _.get(h.parent);
        if (H !== void 0) g.candidate.styleVia.set(R.realPath, H);
        if (!g.withheld && !g.isStyle && g.scope === Me(h))
          g.candidate.imports.push({ location: R, via: H ?? null, asStyle: !0 });
      }
      E.set(
        h.path,
        A.kind === "output_style"
          ? { ...g, withheld: g.withheld || _t(e, n, A.location) !== null }
          : L(A, h),
      );
      continue;
    }
    if (g.withheld) continue;
    let M = C([R.rel, R.lexicalRel, ...R.rawRels]).every(Ke),
      O = M ? Q(e, n, R, R.lexicalRel) : null,
      N = O?.reason ?? null,
      X = Lt(R.rel) && de(R.rel).toLowerCase() === se;
    if (O !== null || X) Z(c, R.realPath, O);
    if (!M || N !== null) {
      x(R.realPath, {
        path: R.lexicalRel,
        reason: N ?? (X ? "not_destination" : "include_not_sent"),
      });
      continue;
    }
    if (g.isStyle || g.scope !== Me(h)) {
      d.set(R.realPath, { path: R.lexicalRel, reason: "include_not_sent" });
      continue;
    }
    g.candidate.imports.push({
      location: R,
      via: h.parent === void 0 ? null : (_.get(h.parent) ?? null),
    }),
      _.set(h.path, R.realPath),
      a.add(R.realPath),
      E.set(h.path, g);
  }
  return f;
}
async function Ge(e, n, r, o) {
  if (Nf(r.path)) {
    e.giveUp ??= "alias_unreadable";
    return;
  }
  let s = Rt(ht(r.path).resolvedPath),
    a = Ee(r.content, ee(r.rawContent ?? r.content).body);
  if (!a.vettable) {
    e.giveUp ??= "alias_unreadable";
    return;
  }
  for (let u of a.spellings) {
    if (u.includes("\x00")) continue;
    let d = Dt(u, s);
    if ((Qo(u) || Qo(d)) && G(W(e.configHome, d))) continue;
    let c = ht(d);
    if (!c.isCanonical) {
      if (!c.isSymlink && !(await Xn(d))) e.giveUp ??= "alias_unreadable";
      continue;
    }
    let f = Pt(e, d);
    if (f === null) {
      let _ = c.resolvedPath;
      if (o.get(_) != null || G(W(e.realConfigHome, _))) continue;
      let L = xn(e.configHome, d);
      if (L === null) {
        e.giveUp ??= "alias_unreadable";
        continue;
      }
      switch (OAn(d) || OAn(_) ? "sensitive" : n(L, !0)) {
        case "sensitive":
        case "sensitive_tracked":
        case "host_config":
          Z(o, _, { path: u, reason: "sensitive" });
          break;
        case "read_denied":
        case "rules_unreadable":
          Z(o, _, { path: u, reason: "read_denied" });
          break;
        case "content_filter":
        case null:
          break;
      }
      continue;
    }
    let m = await Ne(e, d, f.rel, f.raw);
    if (m === "unresolvable") {
      e.giveUp ??= "alias_unreadable";
      continue;
    }
    if (m === "outside" || o.get(m.realPath) != null) continue;
    let S = Q(e, n, m, m.lexicalRel);
    if (S !== null) Z(o, m.realPath, S);
  }
}
async function Xn(e) {
  if ((Qo(e) && !wu(e)) || Td(e)) return !0;
  try {
    return (await z(e), !1);
  } catch (n) {
    return D(n) && (await Et(e));
  }
}
async function qn(e, n, r, o, s, a, u) {
  let d = [];
  for (let c of r) {
    let f = await Bt(e, n, c, s, a, u);
    if (f.kind === "refused") d.push(f.left);
    else if (f.kind === "candidate")
      if (f.candidate.kind !== "output_style")
        d.push({ path: c.lexicalRel, reason: "symlink_not_sent" });
      else if (je(o, f.candidate) === null)
        d.push({ path: c.lexicalRel, reason: "not_destination" });
      else s.add(f.candidate.location.realPath);
  }
  return d;
}
function _t(e, n, r) {
  return Ot(e, n, r)?.reason ?? null;
}
function Q(e, n, r, o) {
  let s = Ot(e, n, r);
  return s === null ? null : { path: s.alias ?? o, reason: s.reason };
}
function Ot(e, n, r) {
  let o = C([r.lexicalRel, r.rel, ...r.rawRels]),
    s = C(o.flatMap((d) => Gn(e, d))).filter((d) => !o.includes(d)),
    a = [...o, ...s];
  if ([...a, ...a.map((d) => oe(e.configHome, ...d.split("/"))), r.realPath].some((d) => OAn(d)))
    return { reason: "sensitive", alias: null };
  for (let d of a) {
    let c = s.includes(d) ? d : null;
    switch (n(d, !1)) {
      case "sensitive":
      case "sensitive_tracked":
      case "host_config":
        return { reason: "sensitive", alias: c };
      case "read_denied":
      case "rules_unreadable":
        return { reason: "read_denied", alias: c };
      case "content_filter":
      case null:
        break;
    }
  }
  return null;
}
async function Jn(e, n, r, o, s, a) {
  let u = Q(e, n, r.location, r.destination),
    d = o.get(r.location.realPath) ?? null;
  if (u !== null) return J(r, u.reason, a, u.path);
  if (d !== null) return J(r, d.reason, a, d.path);
  if (!(await bt(e, r.location))) return J(r, "unreadable", a);
  let c = await Ue(e, r.location);
  if (c.kind === "skip") return J(r, nr(c.skipped.reason), a);
  if (c.content.length > C1e) return J(r, "over_cap", a);
  let f = c.content.toString("utf8");
  if (Oce(f)) {
    let v = J(r, "credential", a);
    return {
      ...v,
      leftBehind: v.leftBehind.map((M) => (M.reason === "credential" ? { ...M, ...wt(f, 0) } : M)),
    };
  }
  let m =
      r.kind === "output_style"
        ? { content: c.content, defusedPaths: [] }
        : Zn(r.destination, c.content, r.imports.length > 0),
    S = [m.content],
    _ = [],
    L = [],
    E = m.content.length,
    F = [],
    x = r.imports.length > 0 && Ie(ee(m.content.toString("utf8")).body),
    I = new Set(s);
  for (let { location: v, via: M, asStyle: O } of r.imports) {
    let N = (en) => {
        if (!O) F.push(en);
      },
      X = Q(e, n, v, v.lexicalRel);
    if (
      X !== null ||
      o.has(v.realPath) ||
      I.has(v.realPath) ||
      (M !== null && tr(M, I, r.styleVia)) ||
      x
    ) {
      if ((I.add(v.realPath), !a.has(v.realPath)))
        a.add(v.realPath),
          N(X ?? o.get(v.realPath) ?? { path: v.lexicalRel, reason: "include_not_sent" });
      continue;
    }
    let A = (await bt(e, v)) ? await Ue(e, v) : null;
    if (A === null || A.kind === "skip") {
      I.add(v.realPath), N({ path: v.lexicalRel, reason: "include_not_sent" });
      continue;
    }
    let { head: H, body: T } = ee(A.content.toString("utf8"));
    if (Ie(T) || ut(T)) {
      I.add(v.realPath), N({ path: v.lexicalRel, reason: "include_not_sent" });
      continue;
    }
    let le = Buffer.from(ft(v.rel) + Pe(T));
    if (E + le.length > C1e) {
      I.add(v.realPath), N({ path: v.lexicalRel, reason: "over_cap" });
      continue;
    }
    if (Oce(T)) {
      I.add(v.realPath),
        N({
          path: v.lexicalRel,
          reason: "credential",
          ...wt(
            T,
            It(
              H,
              `
`,
            ),
          ),
        });
      continue;
    }
    if ((S.push(le), _.push(v.lexicalRel), !O)) L.push(v.lexicalRel);
    E += le.length;
  }
  let h = Buffer.concat(S),
    g = r.kind !== "output_style" && S.length > 1 && Qn(m.content, h, r.destination) ? er(h) : h;
  if (r.kind !== "output_style" && g !== h && ye(g, ie)) return J(r, "undefusable", a);
  if (!g.equals(c.content) && Oce(g.toString("utf8"))) {
    let v = J(r, "credential", a),
      M = new Set(F.map((O) => O.path));
    return { ...v, leftBehind: [...v.leftBehind.filter((O) => !M.has(O.path)), ...F] };
  }
  let B = new Set(_),
    R = U(
      m.defusedPaths,
      (v) => !B.has(ne.normalize(ne.join(ne.dirname(r.destination), v)).normalize("NFC")),
    );
  return {
    entry: { path: r.destination, kind: r.kind, content: g, sha256: Qe(g), folded: _, defused: R },
    foldedIncludes: L,
    leftBehind: F,
  };
}
function Zn(e, n, r) {
  let o = (x) => Nt(e, x),
    s = n.toString("utf8").replace(
      /\r\n?/g,
      `
`,
    ),
    a = ee(s),
    u = a.head,
    d = u !== "" && s.startsWith("\uFEFF") ? "\uFEFF" : "",
    c =
      r && u === "" && /^\uFEFF?---\s*\n/.test(s)
        ? `
`
        : "",
    f = c + d + u,
    m = a.body,
    S = [],
    _ = Pe(m, o, S),
    L =
      _ === m && c === ""
        ? { content: n, defusedPaths: [] }
        : { content: Buffer.from(f + _), defusedPaths: S };
  if (L.content !== n && (ee(n.toString("utf8")).head === "") !== (u === ""))
    return { content: Buffer.from(te(s)), defusedPaths: kt(m, o) };
  if (!ye(L.content, o)) return L;
  let E = kt(m, o),
    F = Buffer.from(f + te(m));
  return ye(F, ie)
    ? { content: Buffer.from(c + te(s)), defusedPaths: E }
    : { content: F, defusedPaths: E };
}
function kt(e, n) {
  let r = Ee(e, e);
  return r.vettable ? r.spellings.filter((o) => !n(o)) : [];
}
function Qn(e, n, r) {
  let o = (u) => Nt(r, u),
    s = (u) => Te(ee(u.toString("utf8")).body),
    a = s(n);
  return a.some((u) => !o(u)) || U(a, o) > U(s(e), o);
}
function er(e) {
  let n = e.toString("utf8"),
    { head: r, body: o } = ee(n),
    s = r !== "" && n.startsWith("\uFEFF") ? "\uFEFF" : "",
    a = Buffer.from(s + r + te(o));
  return ye(a, ie) ? Buffer.from(te(n)) : a;
}
function ye(e, n) {
  return Fe(ee(e.toString("utf8")).body, n);
}
function ee(e) {
  let n = e.startsWith("\uFEFF") ? e.slice(1) : e,
    r = jG.exec(n)?.[0];
  return r === void 0 ? { head: "", body: e } : { head: r, body: n.slice(r.length) };
}
function Nt(e, n) {
  if (n.startsWith("/") || n.startsWith("~")) return !1;
  let r = ne.normalize(ne.join(ne.dirname(e), n)),
    o = r.startsWith("../") ? null : rht(r);
  return o === "claude_md" || o === "rule";
}
function tr(e, n, r) {
  let o = new Set();
  for (let s = e; s !== void 0 && !o.has(s); s = r.get(s)) {
    if (n.has(s)) return !0;
    o.add(s);
  }
  return !1;
}
async function bt(e, n) {
  try {
    return (await z(oe(e.realConfigHome, n.nativeRel))) === n.realPath;
  } catch {
    return !1;
  }
}
function wt(e, n) {
  let r = e.split(`
`),
    o = r.length > Tn ? -1 : r.findIndex((s) => Oce(s));
  return o === -1 ? {} : { line: n + o + 1 };
}
function J(e, n, r, o = e.destination) {
  let s = [
      { realPath: e.location.realPath, row: { path: o, reason: n } },
      ...e.imports
        .filter((u) => !u.asStyle)
        .map(({ location: u }) => ({
          realPath: u.realPath,
          row: { path: u.lexicalRel, reason: "include_not_sent" },
        })),
    ],
    a = [];
  for (let { realPath: u, row: d } of s) if (!r.has(u)) r.add(u), a.push(d);
  return { entry: null, foldedIncludes: [], leftBehind: a };
}
function Ue(e, n) {
  return nt(e.realConfigHome, e.realConfigHome, n.nativeRel);
}
function nr(e) {
  switch (e) {
    case "symlink":
    case "hard_link":
      return "symlink_not_sent";
    case "too_large":
      return "over_cap";
    case "sensitive":
    case "sensitive_tracked":
    case "host_config":
      return "sensitive";
    case "read_denied":
    case "rules_unreadable":
      return "read_denied";
    case "content_filter":
    case "filtered":
    case "dependency_dir":
    case "outside_root":
    case "changed":
    case "not_regular_file":
    case "lane_path":
    case "over_budget":
    case "left_behind":
    case "unreadable":
    case "upload_failed":
    case "unpushed_only":
    case "ignored":
      return "unreadable";
  }
}
import { readdir as rr } from "fs/promises";
import { isAbsolute as ir, join as ae, relative as sr, sep as ar } from "path";
var Y = { covers: "all" };
function _e(e) {
  if (!jUi(e)) return { covers: "matchers", matchers: [] };
  let n = jt(e);
  if (!Array.isArray(n)) return Y;
  let r = [];
  for (let o of n) {
    let s = k(o) ? o.matcher : void 0;
    if (typeof s !== "string") return Y;
    if (s.trim() === "" || s === "*" || s === ".*") return Y;
    r.push(s);
  }
  return { covers: "matchers", matchers: r };
}
function Wt(e) {
  if (e.covers === "all") return !0;
  let n = e.matchers;
  if (n.length === 0) return !1;
  return (r) =>
    EE(r)
      ? n.some((o) => {
          let s = oqr(o);
          return s === void 0 || s.some((a) => xAt(r, a));
        })
      : n.some((o) => kit(o, r));
}
function lr(e) {
  let n = e.filter(jUi);
  if (n.length === 0) return;
  let r = n.map(jt);
  return (
    n.find((s, a) => !Array.isArray(r[a])) ?? {
      PreToolUse: r.flatMap((s) => (Array.isArray(s) ? s : [])),
    }
  );
}
function jt(e) {
  return k(e) && Object.hasOwn(e, "PreToolUse") ? e.PreToolUse : void 0;
}
function Gt(e, n) {
  return e.covers === "all" || n.covers === "all"
    ? Y
    : { covers: "matchers", matchers: C([...e.matchers, ...n.matchers]) };
}
function ur({
  sources: e,
  sourcesIncomplete: n,
  processGuard: r,
  plugins: o,
  repoEnabledPluginKeys: s,
}) {
  if (
    n ||
    e.some((d) => !d.read) ||
    o === null ||
    o.errors.length > 0 ||
    o.warnings.some((d) => d.type === "project-scope-suppressed-untrusted") ||
    o.warnings.some((d) => d.type === "plugin-renamed" && (s === void 0 || s.has(Ft(d.source)))) ||
    o === null
  )
    return Y;
  let u = o.enabled.filter(
    (d) =>
      d.scope === "project" ||
      Rr(d.source) === Rs ||
      (d.scope !== "user" && (s === void 0 || s.has(Ft(d.source)))),
  );
  if (u.some((d) => d.hooksConfig === void 0 && d.manifest.hooks !== void 0)) return Y;
  return [
    r,
    ...e.map((d) => (d.read ? _e(d.hooks) : Y)),
    ...u.map((d) => _e(d.hooksConfig)),
  ].reduce(Gt, { covers: "matchers", matchers: [] });
}
function ze(e) {
  return e.some(
    (n) => n.severity !== "warning" || n.path === "hooks" || n.path.startsWith("hooks."),
  );
}
function zt(e, n, r = jQ) {
  return {
    sources: Es,
    hooksOf: (o) => {
      if (o === "userSettings" || o === "flagSettings") return;
      if (o === "policySettings") return ge(o)?.hooks;
      let s = Xe(o).map(we);
      return lr([...s.map((a) => a?.hooks), vd(o)?.hooks]);
    },
    sourcesIncomplete: () =>
      ze(_m().errors) || Ye().some((o) => ze(Vt(o).errors)) || (be.some((o) => !Yt(o)) && cr()),
    processGuard: () => {
      let o = fr(),
        s = (n() ?? []).filter((a) => a.hooks.length > 0 && !mr(a.skillRoot, o));
      return Gt(_e(wX()), _e({ PreToolUse: s }));
    },
    loadPlugins: async () => {
      if ((await Promise.all(Ye().map(ECt))).some(Boolean))
        throw Error("an --add-dir settings file names another host");
      let [o, s] = await Promise.all([JU(e), Yt("projectSettings") ? 0 : dr()]),
        a =
          s === 0
            ? o
            : {
                ...o,
                warnings: [
                  ...o.warnings,
                  {
                    type: "project-scope-suppressed-untrusted",
                    source: `(unlisted)@${Zg}`,
                    count: s,
                    warning:
                      "project skill directories on disk were not loaded: the project settings source is off for this process",
                  },
                ],
              },
        u = new Set(Ve({ enabledPlugins: { ...Wte(), ...(_m().settings?.enabledPlugins ?? {}) } })),
        d = Kt().filter((f) => !u.has(f)),
        c = be.some((f) => !Yt(f)) ? a.enabled.filter((f) => f.settings?.agent !== void 0) : [];
      return d.length === 0 && c.length === 0
        ? a
        : {
            ...a,
            errors: [
              ...a.errors,
              ...d.map((f) => ({
                type: "generic-error",
                source: f,
                error: "enabled in a settings file this process did not load",
              })),
              ...c.map((f) => ({
                type: "generic-error",
                source: f.source,
                error: "names a main-thread agent this process did not resolve",
              })),
            ],
          };
    },
    repoEnabledPluginKeys: () => new Set([...Kt(), ...Ve(ge("policySettings"))].map(Ft)),
    settingsToCloud: r,
  };
}
async function dr() {
  let e = ae(zr() ?? ke(), ".claude", "skills");
  if (e === ae(ot(), "skills")) return 0;
  if (await ECt(e)) return 1;
  return rr(e, { withFileTypes: !0 }).then(
    (n) => U(n, (r) => r.isDirectory() || r.isSymbolicLink()),
    (n) => (["ENOENT", "ENOTDIR"].includes(b(n) ?? "") ? 0 : 1),
  );
}
function cr() {
  return (
    _m().settings?.agent !== void 0 ||
    be.flatMap((e) => Xe(e).map(we)).some((e) => e?.agent !== void 0)
  );
}
var be = Es.filter((e) => e !== "policySettings" && kf.has(e));
function fr() {
  let e = ae(ot(), "skills");
  return { own: [e, ae(ot(), "commands"), qno()], synced: ae(e, Cne) };
}
function mr(e, n) {
  return e !== void 0 && !$t(n.synced, e) && n.own.some((r) => $t(r, e));
}
function $t(e, n) {
  let r = sr(e, n);
  return r !== "" && r.split(ar)[0] !== ".." && !ir(r);
}
function Xe(e) {
  return [En(e), e === "localSettings" ? HS() : void 0].filter((n) => n !== void 0);
}
function Ye() {
  let e = KGr();
  return C([...e, ...yst(e)]).flatMap((n) =>
    ["settings.json", "settings.local.json"].map((r) => ae(n, ".claude", r)),
  );
}
function we(e) {
  let { settings: n, errors: r } = Vt(e);
  if (ze(r)) throw Error("a settings file could not be read");
  return n;
}
function Vt(e) {
  if (jW(e)) throw Error("a settings file names another host");
  return fO(e);
}
function Kt() {
  return [...be.flatMap((n) => Xe(n).map(we)), ...Ye().map(we)].flatMap(Ve);
}
function Ve(e) {
  return Object.entries(e?.enabledPlugins ?? {})
    .filter(([, n]) => n !== !1)
    .map(([n]) => n);
}
async function Xt(e) {
  if (
    !(await Promise.resolve()
      .then(e.settingsToCloud)
      .catch(() => !1))
  )
    return Y;
  let n = e.sources.map((u) => {
      try {
        return { read: !0, hooks: e.hooksOf(u) };
      } catch {
        return { read: !1 };
      }
    }),
    r;
  try {
    r = e.sourcesIncomplete();
  } catch {
    r = !0;
  }
  let o;
  try {
    o = e.processGuard();
  } catch {
    o = Y;
  }
  let s;
  try {
    s = await e.loadPlugins();
  } catch {
    s = null;
  }
  let a;
  try {
    a = e.repoEnabledPluginKeys?.();
  } catch {
    a = void 0;
  }
  return ur({
    sources: n,
    sourcesIncomplete: r,
    processGuard: o,
    plugins: s,
    repoEnabledPluginKeys: a,
  });
}
async function qt() {
  Bo();
  let e = sR("userSettings"),
    n = ge("userSettings");
  return e.some(pr) || (n === null && (await gr(En("userSettings"))))
    ? { kind: "broken" }
    : { kind: "sendable", settings: n ?? {}, hasLostAnAllowEntry: e.some(Jt) };
}
function pr(e) {
  return (
    e.severity !== "warning" ||
    e.path === "permissions" ||
    (e.path.startsWith("permissions.") && !Jt(e))
  );
}
function Jt({ path: e }) {
  return e.startsWith("permissions.allow");
}
async function gr(e) {
  try {
    return e !== void 0 && (await re().lstat(e)).isSymbolicLink();
  } catch {
    return !1;
  }
}
var hr = 3,
  yr = 0;
async function LUi({
  signal: e,
  storageV5: n,
  sessionPreToolUse: r = () => {
    return;
  },
  launchConsent: o,
  now: s = Date.now,
  hookGuardHere: a = () => Xt(zt(n, r, jSn(o).enabled)),
  withRunnerPack: u = !1,
} = {}) {
  let d = jSn(o);
  if (!vie(d.enabledNow())) return { kind: "none", reason: "flag_off" };
  let c = s(),
    f = await Sr(e, a, o, d, u).catch((m) => {
      if ($e(m) || v5(e)) return { kind: "none", reason: "aborted" };
      return (i(m), { kind: "none", reason: "failed" });
    });
  return (Zt(f, s() - c), f);
}
async function Sr(e, n, r, o, s) {
  if (!Lgt(r)) return { kind: "none", reason: "no_consent" };
  if (!rs().includes("userSettings")) return { kind: "none", reason: "user_settings_disabled" };
  let a = ot(),
    u = await qt(),
    d = u.kind === "sendable" ? u : null,
    c = SMo(),
    [f, m] = await Promise.all([
      Tt({
        configHome: a,
        isUserSettingsFileSendable: d !== null,
        readRules: c,
        createFilter: uDs,
        signal: e,
        settingsToCloud: o.enabled,
      }),
      n().catch(() => ({ covers: "all" })),
    ]);
  if (
    (l("tengu_home_seed_hook_guard", {
      kind: w(m.covers === "all" ? "all" : m.matchers.length > 0 ? "matchers" : "none"),
      matcher_count: m.covers === "all" ? 0 : m.matchers.length,
      allow_entry_lost_at_parse: d?.hasLostAnAllowEntry ?? !1,
    }),
    v5(e) || (!f.ok && f.reason === "aborted"))
  )
    return { kind: "none", reason: "aborted" };
  if (!f.ok)
    return f.reason === "flag_off"
      ? { kind: "none", reason: "flag_off" }
      : {
          kind: "none",
          reason: "home_unvettable",
          cause: f.reason === "too_many_links" ? f.reason : "alias_unreadable",
          configHome: a,
        };
  let S = Vkr(d?.settings ?? null, {
    preToolUseHookActiveHere: Wt(m),
    hasLostAnAllowEntryAtParse: d?.hasLostAnAllowEntry ?? !1,
    settingsToCloud: o.enabledNow,
  });
  return _r({
    inventory: f.inventory,
    settings: S,
    configHome: a,
    unreadableSettingsFiles: (c.unreadableSettingsFiles ?? []).map(rgn),
    writtenAtMs: yr,
    withRunnerPack: s,
  });
}
function _r({
  inventory: e,
  settings: n,
  configHome: r,
  unreadableSettingsFiles: o,
  writtenAtMs: s,
  withRunnerPack: a = !1,
}) {
  let u = n.document,
    d = wr(e, n),
    c = {
      summary: d,
      leftBehind: e.leftBehind,
      unreadable: e.summary.unreadable,
      settings: u === null ? n.reason : "sent",
      configHome: r,
    };
  if (e.summary.rulesUnreadable)
    return {
      kind: "empty",
      reason: "rules_unreadable",
      unreadableSettingsFiles: o,
      ...c,
      settings: u === null ? n.reason : "nothing_to_send",
    };
  if (e.entries.length === 0 && u === null)
    return { kind: "empty", reason: "nothing_to_send", ...c };
  let m = {
      kind: "ready",
      pack: ngn({
        generation: 1,
        writtenAtMs: s,
        files: e.entries.map((L) => $Ui(L.path, L.content)),
        settings: u,
        summary: d,
      }),
      description: kr(e, u),
      ...c,
    },
    S = a ? e.entries.find((L) => L.kind === "claude_md") : void 0;
  return m;
}
function kr(e, n) {
  return {
    claudeMd: e.entries.some((r) => r.kind === "claude_md"),
    rules: U(e.entries, (r) => r.kind === "rule"),
    outputStyles: U(e.entries, (r) => r.kind === "output_style"),
    inlinedImports: e.summary.inlinedImports,
    settingsKeys: n === null ? [] : br(n),
    permissionRules:
      (n?.permissions?.allow?.length ?? 0) +
      (n?.permissions?.deny?.length ?? 0) +
      (n?.permissions?.ask?.length ?? 0),
  };
}
function br(e) {
  return Object.keys(Qt).filter((n) => e[n] !== void 0);
}
function wr(e, n) {
  let { counts: r } = n;
  return {
    withheldSensitive: e.summary.withheldSensitive,
    withheldReadDenied: e.summary.withheldReadDenied,
    rulesUnreadable: e.summary.rulesUnreadable,
    includesNotSent: e.summary.includesNotSent,
    symlinksNotSent: e.summary.symlinksNotSent,
    notDestinations: e.summary.notDestinations,
    overCap: e.summary.overCap,
    unreadable: e.summary.unreadable,
    settingsKeysWithheld: r.withheldKeys,
    credentialTextsWithheld: r.withheldCredentialTexts,
    rulesCoveringDeviceTools: r.rules.coveringDeviceTools,
    droppedRules: {
      rooted: r.rules.droppedRooted,
      device: r.rules.droppedDevice,
      invalid: r.rules.droppedInvalid,
      guarded: r.rules.droppedGuarded,
      overCap: r.rules.droppedOverCap,
      credential: r.rules.droppedCredential,
      credentialRestrictions: r.rules.droppedCredentialRestrictions,
    },
  };
}
var bAs = { kind: "none", reason: "self_hosted_runner" };
function HUi() {
  Zt(bAs, 0);
}
function Zt(e, n) {
  if (e.kind === "none") {
    l("tengu_home_seed_plan", {
      outcome: p(e.reason),
      cause: e.reason === "home_unvettable" ? p(e.cause) : void 0,
      duration_ms: n,
    });
    return;
  }
  let { summary: r } = e,
    o = vAs(e.leftBehind),
    s = {
      settings_keys_withheld: r.settingsKeysWithheld,
      credential_texts_withheld: r.credentialTextsWithheld,
      rules_dropped_rooted: r.droppedRules.rooted,
      rules_dropped_device: r.droppedRules.device,
      rules_dropped_invalid: r.droppedRules.invalid,
      rules_dropped_over_cap: r.droppedRules.overCap,
      rules_dropped_credential: r.droppedRules.credential,
      restrictions_dropped_credential: r.droppedRules.credentialRestrictions,
      rules_dropped_guarded: r.droppedRules.guarded,
      rules_covering_device_tools: r.rulesCoveringDeviceTools,
      withheld_sensitive: r.withheldSensitive,
      withheld_read_denied: r.withheldReadDenied,
      withheld_credential: o.others + (o.claudeMd ? 1 : 0),
      claude_md_withheld_credential: o.claudeMd,
      includes_not_sent: r.includesNotSent,
      symlinks_not_sent: r.symlinksNotSent,
      claude_md_link_not_sent: e.leftBehind.some(
        (u) => u.reason === "symlink_not_sent" && u.path === qDe,
      ),
      not_destinations: r.notDestinations,
      over_cap: r.overCap,
      unreadable: e.unreadable,
      duration_ms: n,
    };
  if (e.kind === "empty") {
    l("tengu_home_seed_plan", {
      outcome: p(e.reason),
      settings: p(e.settings),
      settings_files_in_error:
        e.reason === "rules_unreadable" ? e.unreadableSettingsFiles.length : void 0,
      ...s,
    });
    return;
  }
  let { description: a } = e;
  l("tengu_home_seed_plan", {
    outcome: w("ready"),
    settings: p(e.settings),
    files: a.rules + a.outputStyles + (a.claudeMd ? 1 : 0),
    pack_bytes: e.pack.length,
    settings_keys: a.settingsKeys.length,
    rules_kept: a.permissionRules,
    includes_inlined: a.inlinedImports,
    ...s,
  });
}
var Qt = {
  language: "language",
  outputStyle: "output style",
  attribution: "attribution",
  includeCoAuthoredBy: "co-author preference",
  includeGitInstructions: "git-instructions preference",
  alwaysThinkingEnabled: "thinking preference",
  showThinkingSummaries: "thinking-summary preference",
  permissions: "permission rules",
};
function NUi(e) {
  let n = [
    ...(e.claudeMd ? ["CLAUDE.md"] : []),
    ...Je(e.rules, "rules file"),
    ...Je(e.outputStyles, "output-style file"),
    ...Je(e.permissionRules, "permission rule"),
    ...e.settingsKeys.flatMap((r) => (r === "permissions" ? [] : [Qt[r]])),
    ...(e.inlinedImports > 0
      ? [`${e.inlinedImports} @${P(e.inlinedImports, "import")} folded in`]
      : []),
  ];
  return n.length === 0
    ? "Sent settings from this machine to the cloud session: only the narrowed permission allow list"
    : `Sent settings from this machine to the cloud session: ${n.join(", ")}`;
}
function Je(e, n) {
  return e > 0 ? [`${e} ${P(e, n)}`] : [];
}
var Wkr = "Your deny and ask rules are not in force in the cloud session",
  Gkr = "The cloud session's settings stay as they were",
  zkr = "Your deny and ask rules may not be in force in the cloud session";
function kAs(
  { summary: e, leftBehind: n, unreadable: r, settings: o, configHome: s },
  { launch: a, settingsFile: u },
) {
  let d = Ms(s),
    c = [
      V(
        n,
        "symlink_not_sent",
        e.symlinksNotSent,
        (g) => `${g} linked ${P(g, "file")} (links are not followed)`,
      ),
      V(
        n,
        "include_not_sent",
        e.includesNotSent,
        (g) => `${g} @${P(g, "import")} outside ${d} or not markdown`,
      ),
      V(n, "sensitive", e.withheldSensitive, (g) => `${g} ${P(g, "file")} named like credentials`),
      V(
        n,
        "read_denied",
        e.withheldReadDenied,
        (g) => `${g} ${P(g, "file")} your Read rules or sandbox settings cover`,
      ),
      V(
        n,
        "not_destination",
        e.notDestinations,
        (g) =>
          `${g} ${P(g, "file")} with ${P(g, "a name", "names")} the cloud session cannot create`,
      ),
      V(
        n,
        "over_cap",
        e.overCap,
        (g) =>
          `${g} ${P(g, "file")} over a limit of ${x4t} files, ${wn(C1e)} per file or ${wn(CRo)} in total`,
      ),
      V(n, "unreadable", r, (g) => `${g} ${P(g, "file")} that changed while being read`),
      V(
        n,
        "undefusable",
        U(n, (g) => g.reason === "undefusable"),
        (g) => `${g} ${P(g, "file")} whose @imports could not be made safe`,
      ),
      V(
        n,
        "credential",
        U(n, (g) => g.reason === "credential"),
        (g) => `${g} ${P(g, "file")} ${Ze(g)}`,
      ),
    ].flatMap((g) => (g === null ? [] : [g])),
    f =
      e.droppedRules.rooted +
      e.droppedRules.device +
      e.droppedRules.invalid +
      e.droppedRules.overCap,
    m = e.droppedRules.credentialRestrictions,
    S = e.droppedRules.credential - m,
    _ = e.credentialTextsWithheld,
    L = e.droppedRules.guarded,
    E =
      o === "schema_rejected"
        ? "failed validation"
        : o === "settings_too_large"
          ? "is over the size limit"
          : o === "settings_unreadable"
            ? "could not be read"
            : null,
    F = [
      ...(e.settingsKeysWithheld > 0
        ? [
            `${e.settingsKeysWithheld} ${P(e.settingsKeysWithheld, "key")} (hooks, env and the like are never sent)`,
          ]
        : []),
      ...(f > 0
        ? [
            `${f} permission ${P(f, "rule")} that ${P(f, "names", "name")} a path or device tool on this machine or could not be read`,
          ]
        : []),
      ...(S > 0 ? [`${S} allow ${P(S, "rule")} ${Ze(S)}`] : []),
      ...(_ > 0 ? [`${_} ${P(_, "text")} (attribution, language, output style) ${Ze(_)}`] : []),
      ...(L > 0
        ? [
            `${L} allow ${P(L, "rule")} that stayed because a hook, a plugin or a rule that was not sent may guard ${P(L, "it", "them")}`,
          ]
        : []),
    ],
    x = c.length > 0 ? [`Not sent from ${d}: ${c.join("; ")}`] : [];
  if (E !== null)
    return [
      a === "reopen_sent_nothing"
        ? `${Gkr}: ${u} ${E}`
        : `${Wkr}: ${u} ${E}; ${o === "settings_too_large" ? "make it smaller" : "fix it"} and ${a === "reopen_sent" ? "re-open the session" : "start a new cloud session"}`,
      ...x,
    ].join(". ");
  let I = F.length > 0 ? [`Settings kept on this machine: ${F.join("; ")}`] : [],
    h =
      m > 0
        ? [
            `${m} deny or ask ${P(m, "rule is", "rules are")} not in force in the cloud session: ${P(m, "it looks like it holds", "they look like they hold")} a credential (reword ${P(m, "it", "them")} in ${u})`,
            ...I,
            ...x,
          ]
        : [...x, ...I];
  return h.length === 0 ? null : h.join(". ");
}
function vAs(e) {
  let n = e.filter((r) => r.reason === "credential").map((r) => r.path);
  return { claudeMd: n.includes(qDe), others: U(n, (r) => r !== qDe) };
}
function FUi(e) {
  let n = e.filter((o) => o.reason === "symlink_not_sent").map((o) => o.path),
    r = [...n.filter((o) => o === qDe), ...n.filter((o) => o !== qDe)]
      .slice(0, 2)
      .map((o) => (o === oht || o === P4t ? `${o}/` : ho(o)));
  return { names: r, more: n.length - r.length };
}
function Ze(e) {
  return `that ${P(e, "looks", "look")} like ${P(e, "it holds", "they hold")} a credential`;
}
function V(e, n, r, o) {
  if (r === 0) return null;
  let s = e
      .filter((c) => c.reason === n)
      .map((c) => ho(c.path) + (c.line === void 0 ? "" : `:${c.line}`)),
    a = s.slice(0, hr),
    u = s.length - a.length,
    d = a.length === 0 ? "" : ` (${a.join(", ")}${u > 0 ? ` and ${u} more` : ""})`;
  return o(r) + d;
}
export { LUi, bAs, HUi, NUi, Wkr, Gkr, zkr, kAs, vAs, FUi };
