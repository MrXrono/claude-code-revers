// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zXo } from "/$bunfs/root/chunk-fpen4vnx.js";
import { mP, BH, vT, U6 } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, Nf, Kv, V_e, smi, Hc, wI, Lw, XJe, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, x_, WD, Sis, kg, WW, cC } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { KIe } from "/$bunfs/root/chunk-km97xqf9.js";
import { En, HS, ge, E$e } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Qct } from "/$bunfs/root/chunk-804jst39.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { ces, my, nct } from "/$bunfs/root/chunk-y3ygk339.js";
import { fO, $Xe } from "/$bunfs/root/chunk-92yg74mg.js";
import { Es, Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ddo, yS } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { hD, Wc, IQ, jge } from "/$bunfs/root/chunk-abj28dzx.js";
import { xf, c$, fZn, mNt, u$ } from "/$bunfs/root/chunk-3ye2y2ps.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { realpathSync as Hn } from "fs";
import { basename as Un, join as H } from "path";
import { delimiter as B } from "path";
var xxe = [
  "GIT_EXEC_PATH",
  "DEVELOPER_DIR",
  "GIT_TEXTDOMAINDIR",
  "LD_PRELOAD",
  "LD_LIBRARY_PATH",
  "LD_AUDIT",
  "GCONV_PATH",
  "NLSPATH",
  "LOCPATH",
  "PSMODULEPATH",
  "DYLD_INSERT_LIBRARIES",
  "DYLD_LIBRARY_PATH",
  "DYLD_FRAMEWORK_PATH",
  "DYLD_FALLBACK_LIBRARY_PATH",
  "DYLD_FALLBACK_FRAMEWORK_PATH",
  "DYLD_VERSIONED_LIBRARY_PATH",
  "DYLD_VERSIONED_FRAMEWORK_PATH",
  "OPENSSL_CONF",
  "OPENSSL_CONF_INCLUDE",
  "OPENSSL_MODULES",
  "OPENSSL_ENGINES",
];
function VGr(n, e, o) {
  if (n === "GIT_EXEC_PATH") return e.includes(B) ? [e, ...e.split(B)] : [e];
  if (
    n === "DEVELOPER_DIR" ||
    n === "GIT_TEXTDOMAINDIR" ||
    n === "OPENSSL_CONF" ||
    n === "OPENSSL_CONF_INCLUDE" ||
    n === "OPENSSL_MODULES" ||
    n === "OPENSSL_ENGINES"
  )
    return [e];
  if (o) return e.split(B);
  if (n === "LD_PRELOAD") return e.split(/[\s:]+/).filter((r) => r !== "");
  if (n === "LD_LIBRARY_PATH") return e.split(/[:;]/);
  return e.split(":");
}
var On = ["LD_PRELOAD", "LD_LIBRARY_PATH", "LD_AUDIT"];
function qGr(n, e) {
  return (On.includes(n) && e.includes("$")) || (n === "NLSPATH" && e.includes("%"));
}
import { constants as wn } from "fs";
import {
  access as Sn,
  lstat as V,
  open as Xn,
  readlink as rn,
  realpath as M,
  stat as Tn,
} from "fs/promises";
import { homedir as on } from "os";
import {
  basename as Nn,
  dirname as k,
  isAbsolute as P,
  join as O,
  parse as Pn,
  posix as F,
  relative as Dn,
  resolve as h,
  sep as p,
  win32 as D,
} from "path";
function $ua(n, e, o, r = process.env) {
  let i = Si(r, "GIT_CONFIG_GLOBAL"),
    s = Si(r, "XDG_CONFIG_HOME");
  return [
    ...n.filter((u) => u !== ""),
    ...sn(o, r),
    ...(i ? [i] : []),
    ...wqs(r).flatMap((u) => [`${s || `${u}${p}.config`}${p}git${p}config`, `${u}${p}.gitconfig`]),
  ].map((u) => Sst(e, u));
}
function AXl(n, e, o, r) {
  return [...n.filter((i) => i !== ""), ...sn(o, r)].map((i) => Sst(e, i));
}
function sn(n, e) {
  if (SWo(Si(e, "GIT_CONFIG_NOSYSTEM"))) return [];
  let o = Si(e, "GIT_CONFIG_SYSTEM"),
    r = Si(e, "PROGRAMDATA"),
    i = E() === "windows";
  return [
    ...(o ? [o] : []),
    ...(i ? [] : ["/etc/gitconfig"]),
    ...(n === null ? [] : [`${n}${p}etc${p}gitconfig`]),
    ...(i && r ? [`${r}${p}Git${p}config`] : []),
  ];
}
function SWo(n) {
  let e = n?.trim().toLowerCase();
  if (e === void 0 || ["", "false", "no", "off"].includes(e)) return !1;
  if (["true", "yes", "on"].includes(e)) return !0;
  return /^[-+]?\d+$/.test(e) && Number(e) !== 0;
}
function un() {
  return C([
    my(),
    nct(),
    ...u$().map((n) => (n === "~" || n.startsWith("~/") ? O(on(), n.slice(1)) : n)),
  ]);
}
function an(n, e, o) {
  return o.find((r) => !cn(r) && eZn(r, e).verdict === "foreign" && Kk(r, n));
}
function YGr(n, e, o, { pattern: r = !1 } = {}) {
  if (n.verdict !== "foreign") return n;
  let i = an(n.spelling, e, o);
  return i === void 0 ? n : Y(n.spelling, i, E() === "windows", r);
}
async function wwt(n, e, o) {
  if (n.verdict !== "foreign") return n;
  let r = an(n.spelling, e, o);
  return r === void 0 ? n : dn(n.spelling, r, E() === "windows");
}
function wqs(n = process.env) {
  let e = Si(n, "HOME"),
    o = Si(n, "HOMEDRIVE"),
    r = Si(n, "HOMEPATH");
  return C([e, E() === "windows" && o && r ? `${o}${r}` : void 0, on()].filter((i) => Boolean(i)));
}
async function CXl(n, e, o, r = [], i = []) {
  let s = e.GIT_DIR ?? O(o, ".git"),
    u = e.GIT_COMMON_DIR ?? s,
    l = async (a) => (Nf(a) ? null : M(a).catch((g) => (b(g) === "ENOENT" ? a : null))),
    c = await Promise.all(
      [[o, h(n)], [s], [u]].map(async (a) => [...a, ...(await Promise.all(a.map(l)))]),
    );
  if (c.some((a) => a.includes(null))) return null;
  let [_, y, m] = c.map((a) => C(a.filter((g) => g !== null))),
    T = async (a) => {
      if (In(a)) return { derived: [a] };
      let g = await wwt(await LGe(a, o), o, i);
      if (g.verdict === "foreign")
        return {
          unexamined: a,
          detail:
            "it names another host than this checkout\u2019s or the owner\u2019s home and temp server",
        };
      if (g.verdict !== "local")
        return { unexamined: a, detail: `its route cannot be vouched for (${g.verdict})` };
      return I(g.spelling);
    },
    I = (a) =>
      M(a).then(
        (g) => ({ resolved: g }),
        async (g) => {
          let S = b(g);
          if (S === "ENOENT" || S === "ENOTDIR") return tn(a, o);
          let R = await V(a).catch(() => null);
          if (R === null || R.isDirectory()) return { unexamined: a, detail: S ?? d(g) };
          return R.isSymbolicLink() ? tn(a, o) : { derived: [a] };
        },
      ),
    N = await Promise.all(r.map(T)),
    f = N.find((a) => "unexamined" in a);
  if (f !== void 0) return f;
  let L = N.flatMap((a) => ("resolved" in a ? [a.resolved] : [])).filter((a) => P(a)),
    w = N.flatMap((a) => ("derived" in a ? a.derived : [])).filter((a) => P(a)),
    A = C([...r, ...L, ...w]),
    v = C([..._, ...y, ...m, ...A]),
    x = E() === "windows" ? [] : await Promise.all(C([..._, ...y, ...m]).map(l));
  if (x.includes(null)) return null;
  let Q = (a, g) =>
      Tn(a, { bigint: !0 }).then(
        (S) => {
          let R = mn(S);
          return R === void 0 ? [] : [[R, a]];
        },
        async (S) => {
          let R = b(S);
          if (R === "ENOENT" || (R === "ENOTDIR" && !g)) return [];
          if (g) return null;
          let en = await V(a).catch(() => null);
          return en !== null && !en.isDirectory() ? [] : { unexamined: a, detail: R ?? d(S) };
        },
      ),
    U = await Promise.all([
      ...C(x.filter((a) => a !== null)).map((a) => Q(a, !0)),
      ...(E() === "windows" ? [] : C(L).map((a) => Q(a, !1))),
    ]);
  if (U.includes(null)) return null;
  let nn = U.find((a) => a !== null && !Array.isArray(a));
  if (nn !== void 0) return nn;
  return {
    ids: new Map(U.filter((a) => Array.isArray(a)).flat()),
    roots: v,
    trees: _,
    fixed: C([
      ...y.flatMap((a) => [a, O(a, "config"), O(a, "config.worktree"), O(a, "commondir")]),
      ...m.flatMap((a) => [a, O(a, "config"), O(a, "worktrees")]),
    ]),
  };
}
async function tn(n, e) {
  let o = await W(n, e);
  return o === null
    ? { unexamined: n, detail: "it is too deep or too long to resolve" }
    : { derived: [n, o] };
}
var bn = 8;
async function W(n, e, o = bn, r = 0) {
  if (wWo(n, r)) return null;
  let i = await M(n).catch(() => null);
  if (i !== null) return i;
  let s = o > 0 ? await rn(n).catch(() => null) : null;
  if (s !== null) {
    let c = await M(k(n)).catch(() => k(n)),
      { spelling: _, verdict: y } = await An(s, c, e);
    return y === "local" ? W(_, e, o - 1, r) : n;
  }
  let u = k(n);
  if (u === n) return n;
  let l = await W(u, e, o, r + 1);
  return l === null ? null : O(l, Nn(n));
}
var Uua = 256;
function wWo(n, e) {
  return e > Uua || n.length > 32767;
}
function In(n) {
  return E() === "macos" && Kk("/dev/fd", n);
}
async function Bua(n, e) {
  let o = await Promise.all(
      C(e.filter((i) => i !== null)).map(async (i) => ({ path: i, reachable: await j(i, n) })),
    ),
    r = o.find(({ reachable: i }) => i === !0);
  if (r !== void 0) return r.path;
  return o.some(({ reachable: i }) => i === null) ? null : void 0;
}
function Ln(n) {
  return /^[A-Za-z]:[\\/][^:]*$/.test(n);
}
function eJt(n) {
  return E() === "windows" && !Ln(n);
}
function eZn(n, e, { pattern: o = !1 } = {}) {
  let r = E() === "windows";
  return Y(ln(n, r), e, r, o);
}
function ln(n, e) {
  return e ? fZn(q(c$(mNt(n)))) : fZn(n).replace(/^\/\/+/, "/");
}
function jua(n, e, o) {
  let r = E() === "windows";
  if (Sis(n, r)) return { spelling: n, verdict: "opaque" };
  let { isAbsolute: i, join: s } = r ? D : F,
    u = i(n) ? n : s(e, n);
  return Y(r ? q(c$(u)) : u, o, r);
}
async function An(n, e, o) {
  let r = E() === "windows";
  if (Sis(n, r)) return { spelling: n, verdict: "opaque" };
  let { isAbsolute: i, join: s } = r ? D : F,
    u = i(n) ? n : s(e, n);
  return dn(r ? q(c$(u)) : u, o, r);
}
async function dn(n, e, o) {
  let r = K(n, e, o);
  return "verdict" in r ? r : X(r.spelling, await WW(cC, r.spelling, { anchor: e, ...J }), e);
}
function Y(n, e, o, r = !1) {
  let i = K(n, e, o, r);
  return "verdict" in i ? i : X(i.spelling, kg(cC, i.spelling, { anchor: e, ...J }), e);
}
async function LGe(n, e) {
  let o = E() === "windows",
    r = K(ln(n, o), e, o);
  return "verdict" in r ? r : X(r.spelling, await WW(cC, r.spelling, { anchor: e, ...J }), e);
}
var J = { unreadableAncestry: "unverified", literalLinkText: "opaque" };
function K(n, e, o, r = !1) {
  if (o) {
    let c = D.normalize(n);
    if (/^[\\/]{2}[.?](?:[\\/]|$)/.test(c)) return { spelling: c, verdict: "opaque" };
    if (Oa(c) && V_e(c, e)) return { spelling: c, verdict: "foreign" };
  }
  let i = (o ? D : F).resolve(n);
  if (!o && Kv(i)) return { spelling: i, verdict: "opaque" };
  if (PCn(i, e)) return { spelling: i, verdict: "foreign" };
  let s = i.split("/"),
    u = r ? s.findIndex((c) => xf(c)) : -1,
    l = u === -1 ? i : s.slice(0, u).join("/");
  return !o && l.includes("\\") ? { spelling: i, verdict: "opaque" } : { spelling: i };
}
function PCn(n, e, o = !1) {
  if (E() === "windows") return Oa(n) && V_e(n, e);
  let r = n.replace(/^\/{2,}/, "/"),
    i = XJe(e);
  return (
    Qo(r) ||
    XJe(r).some((s) => !i.includes(s)) ||
    (vn(r) && ((o && cn(r)) || (!Kk(r, e) && !Kk(e, r)))) ||
    smi(r, e)
  );
}
function X(n, e, o) {
  if (e === void 0) return { spelling: n, verdict: "local" };
  if (e === n)
    return PCn(n, o) ? { spelling: n, verdict: "foreign" } : { spelling: n, verdict: "unreadable" };
  if (e === x_) return { spelling: n, verdict: "unreadable" };
  if (e === WD) return { spelling: n, verdict: "opaque" };
  return { spelling: n, verdict: "linked", via: e };
}
function bwt({ spelling: n, verdict: e, via: o }, r) {
  if (e === "foreign") return [n];
  return E() === "windows"
    ? C([...xn, ...[n, r, o ?? ""].filter(Qo).map((i) => D.parse(i).root)])
    : ["/"];
}
function cn(n) {
  return wI(n) || /^\/network(?:\/servers)?$/i.test(F.resolve("/", n));
}
function vn(n) {
  return Lw(n) && !Hc(n);
}
var xn = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ", (n) => `${n}:\\`);
function q(n) {
  let e = /^[\\/]{2}\.(?:[\\/](.*))?$/s.exec(n);
  if (e === null) return n;
  let o = (e[1] ?? "").split(/[\\/]+/).reduce((s, u) => {
      if (u === "..") s.pop();
      else if (u !== "" && u !== ".") s.push(u);
      return s;
    }, []),
    [r = "", ...i] = o;
  if (/^[A-Za-z]:$/.test(r)) return `${r}\\${i.join("\\")}`;
  if (r.toUpperCase() === "UNC" && i.length >= 2) return `\\\\${i.join("\\")}`;
  return `\\\\.\\${o.join("\\")}`;
}
function fn(n) {
  return process.getuid === void 0 || n === process.getuid();
}
async function gn(n) {
  return Sn(n, wn.W_OK).then(
    () => !0,
    (e) => !["EACCES", "EROFS", "EPERM"].includes(b(e) ?? ""),
  );
}
async function RXl(n, e) {
  return !e.isDirectory() && e.nlink > 1 && (fn(e.uid) || (await gn(n)));
}
function mn(n) {
  return n.isDirectory() && n.ino !== 0n ? `${n.dev}:${n.ino}` : void 0;
}
var kn = 40;
async function j(n, e, o = kn, r = { secondNames: !0 }) {
  let { nestedRoot: i, replaceable: s, lands: u, asksForAnotherHost: l } = Cn(e);
  if (Mn(n, e)) return !0;
  if (E() === "windows" && n !== h(n)) return j(h(n), e, o, r);
  let { root: _ } = Pn(n),
    y = hn(n, _),
    m = _,
    T = !1;
  for (let [I, N] of y.entries()) {
    if (N === "..") {
      if (T) return !0;
      m = k(m);
      continue;
    }
    let f = O(m, N);
    if (s(f) || l(f)) return !0;
    let { entry: L, alias: w } = await Fn(f, e, r.secondNames);
    switch (L) {
      case null:
        return null;
      case "device":
        return i(f);
      case "shared":
        return !0;
      case "shared_if_writable":
        if (await gn(f)) return !0;
        (T = w !== void 0 && w !== f), (m = w ?? f);
        break;
      case "sealed":
        (T = !1), (m = f);
        break;
      case "absent":
        return u(h(f, ...y.slice(I + 1)));
      case "link": {
        if (i(f)) return !0;
        let A = await rn(f).catch(() => null);
        if (A === null || o === 0) return null;
        let v = Gn(f, A);
        if (v === null) return !0;
        let x = [Sst(m, v), ...y.slice(I + 1)];
        return j(x.join(p), e, o - 1, r);
      }
      case "entry":
        (T = w !== void 0 && w !== f), (m = w ?? f);
    }
  }
  return u(m);
}
function hn(n, e) {
  return n
    .slice(e.length)
    .split(p === "/" ? /\/+/ : /[\\/]+/)
    .filter((o) => o !== "" && o !== ".");
}
function Cn(n) {
  let e = (i) => n.roots.some((s) => Kk(s, i)),
    o = (i) => n.roots.some((s) => Kk(s, i) && Kk(i, s)),
    r = (i) => n.fixed.includes(i);
  return {
    inside: e,
    kept: r,
    nestedRoot: (i) => o(i) && !r(i) && n.roots.some((s) => Kk(s, i) && !Kk(i, s)),
    replaceable: (i) => e(i) && !o(i) && !r(i),
    lands: (i) => e(i) && !r(i),
    asksForAnotherHost: (i) => n.roots.every((s) => PCn(i, s)),
  };
}
function Mn(n, e) {
  return !P(n) || eJt(n) || e.roots.every((o) => PCn(n, o, !0)) || n.includes("\uFFFD");
}
async function Fn(n, e, o) {
  let r;
  return {
    entry: await V(n, { bigint: !0 }).then(
      (s) => {
        let u = mn(s);
        return (
          (r = u === void 0 ? void 0 : e.ids.get(u)),
          s.isSymbolicLink()
            ? "link"
            : s.isCharacterDevice()
              ? "device"
              : o && !s.isDirectory() && s.nlink > 1n
                ? fn(Number(s.uid))
                  ? "shared"
                  : "shared_if_writable"
                : "entry"
        );
      },
      (s) => {
        let u = b(s);
        return u === "ENOENT" || u === "ENOTDIR"
          ? "absent"
          : ["EACCES", "EPERM"].includes(u ?? "")
            ? "sealed"
            : null;
      },
    ),
    alias: r,
  };
}
function Gn(n, e) {
  let o = E() === "windows",
    r = o ? /^[A-Za-z]:/.exec(n)?.[0] : void 0;
  if (o && /^[A-Za-z]:(?![\\/])/.test(e)) return null;
  let i = r !== void 0 && /^[\\/](?![\\/])/.test(e) ? `${r}${e}` : e;
  return i.includes("\uFFFD") ? null : i;
}
function bWo(n) {
  let e = XGr(n);
  return e === null ? void 0 : /^gitdir: (.+)$/s.exec(e)?.[1];
}
function XGr(n) {
  if (n === void 0) return null;
  let e = n.replace(/[\r\n]+$/, "");
  return e === "" || /[\r\n\0\uFFFD]/.test(e) ? null : e;
}
function Sst(n, e) {
  return P(e) ? e : `${n}${p}${e}`;
}
function Kk(n, e) {
  if (!P(e)) return !1;
  let o = E(),
    r = o === "macos" || o === "windows",
    i = (l) => (r ? l.normalize("NFC").toLowerCase() : l),
    s = Dn(i(n), i(e)),
    u = s === ".." || s.startsWith(`..${p}`) || s.startsWith("../");
  return s === "" || (!u && !P(s));
}
var Z = ["projectSettings", "localSettings"],
  Bn = ["CLAUDE_CODE_TMPDIR", "TMPDIR", "TEMP", "TMP"],
  lNt = [
    "CLAUDE_CONFIG_DIR",
    "HOME",
    "USERPROFILE",
    "HOMEDRIVE",
    "HOMEPATH",
    "CLAUDE_CODE_USE_COWORK_PLUGINS",
  ],
  Wua = ["GIT_CONFIG_GLOBAL", "GIT_CONFIG_SYSTEM"],
  Gua = [...Wua, ...lNt, ...Bn, "XDG_CONFIG_HOME", "PATH", ...xxe];
function bqs() {
  return vT() === void 0 && BH() !== void 0 ? [...Z, "flagSettings"] : Z;
}
function $n() {
  let n = bqs();
  return Es.filter((e) => !n.includes(e) && Yt(e));
}
function xXl(n, e = "unknown") {
  let o = bqs().includes("flagSettings") ? BH() : void 0,
    r = o === void 0 ? [] : [z(o, U6())],
    i = [
      ...Z.map((l) => ({ tier: l, file: En(l) })),
      { tier: "localSettings", file: HS() },
    ].flatMap(({ tier: l, file: c }) =>
      c === void 0 ? [] : [{ tier: l, file: c, names: z(c, void 0, e) }],
    ),
    s = [H(n.workTree, ".claude", "settings.json"), H(n.workTree, ".claude", "settings.local.json")]
      .filter((l) => !i.some(({ file: c }) => c === l))
      .map((l) => z(l, void 0, e)),
    u = i.map(({ names: l }) => l);
  if ([...r, ...u, ...s].includes(null)) return null;
  return [...r, ...i.filter(({ tier: l }) => !mP() && !E$e(l)).map(({ names: l }) => l)].flatMap(
    (l) => l ?? [],
  );
}
function z(n, e, o = "unknown") {
  let {
    settings: r,
    errors: i,
    textRead: s,
  } = e === void 0 ? $Xe(n, new Map()) : { ...fO(n, e), textRead: void 0 };
  if (r === null && i.length === 0) return [];
  return r === null || i.some((u) => u.severity !== "warning") ? null : Object.keys(r.env ?? {});
}
function Vn(n) {
  let e = {};
  for (let o of n)
    try {
      let r = ge(o)?.env;
      if (r) {
        let i = io(r, (s) => typeof s === "string");
        Object.assign(e, jge(i, o));
      }
    } catch {}
  return e;
}
function kWo() {
  let n = Wc(),
    e = n === void 0 || lNt.every((o) => Si(process.env, o) === Si(n, o));
  return { ...IQ(), ...(e ? Vn($n()) : {}) };
}
function JGr(n) {
  let e = Wc();
  if (e === void 0) return;
  let o = kWo(),
    r = lNt;
  return n.find((i) => {
    let s = Si(process.env, i);
    return s !== Si(e, i) && (r.includes(i) || s !== Si(o, i));
  });
}
function kwt(n) {
  let e = Wc();
  if (e === void 0) return n;
  let o = kWo(),
    r = lNt,
    i = new Set(
      Object.keys(n).filter((s) => {
        let u = n[s];
        return (
          u !== void 0 &&
          u !== Si(e, s) &&
          (r.includes(s.toUpperCase()) || u !== Si(o, s)) &&
          hD(s, u)
        );
      }),
    );
  if (i.size === 0) return n;
  return {
    ...io(n, (s, u) => !i.has(u)),
    ...Object.fromEntries(
      [...i].flatMap((s) => {
        let u = Si(e, s);
        return u === void 0 ? [] : [[s, u]];
      }),
    ),
  };
}
function zua() {
  let n = un(),
    e = Wc();
  if (e === void 0) return n;
  let o = pn(e);
  if (o === void 0) return n;
  let r = Un(my()),
    i = H(o, r),
    s = Buffer.byteLength(i) <= ces ? i : H(_n(e) ?? o, r);
  return C([...n, i, s]);
}
function HGe() {
  let n = Wc();
  if (n !== void 0 && G.snapshot === n) return G.roots;
  let e = n ?? process.env,
    i = [
      Si(e, "HOME") ||
        (E() === "windows"
          ? Si(e, "USERPROFILE") ||
            (Si(e, "HOMEDRIVE") && Si(e, "HOMEPATH")
              ? `${Si(e, "HOMEDRIVE")}${Si(e, "HOMEPATH")}`
              : void 0)
          : void 0),
      pn(e),
    ]
      .filter((u) => u !== void 0 && u !== "")
      .map((u) => {
        let l = eZn(u, u);
        if (l.verdict !== "local")
          return (
            t(
              `[repositorySettings] start root ${u} cannot be vouched for (${l.verdict}): it exempts nothing`,
              { level: "warn" },
            ),
            { roots: [], transient: l.verdict === "unreadable" }
          );
        try {
          let c = Hn(l.spelling);
          return { roots: C([u, l.spelling, c]), transient: !1 };
        } catch {
          return { roots: [u, l.spelling], transient: !1 };
        }
      }),
    s = C(i.flatMap(({ roots: u }) => u));
  if (n !== void 0 && !i.some(({ transient: u }) => u)) (G.snapshot = n), (G.roots = s);
  return s;
}
var G = se({ snapshot: void 0, roots: [] }, (n) => {
  (n.snapshot = void 0), (n.roots = []);
});
function pn(n) {
  return Rn(Si(n, "CLAUDE_CODE_TMPDIR") || void 0) ?? _n(n);
}
function _n(n) {
  let e = (r) => Si(n, r) || void 0,
    o = "/tmp";
  return Rn(e("TMPDIR") ?? e("TMP") ?? e("TEMP") ?? "/tmp");
}
function Rn(n) {
  return n !== void 0 && n.length > 1 ? n.replace(/[\\/]+$/, "") : n;
}
function tJt(n) {
  return n !== void 0 && KIe(n);
}
function wst(n, e) {
  if (tJt(n)) {
    if (Qct().some((_) => _.toUpperCase() === "BUN_OPTIONS")) return "--install=disable";
    let o = yS(e, "BUN_OPTIONS"),
      r = e[o],
      i = Si(kWo(), "BUN_OPTIONS"),
      s = Si(Wc() ?? {}, "BUN_OPTIONS"),
      u =
        r === void 0 ||
        r === i ||
        (i === void 0 && (r === s || !hD(o, r)) && r !== ddo("BUN_OPTIONS")),
      l = i ?? s,
      c = u ? r : l !== void 0 && !zXo("BUN_OPTIONS", l) ? l : void 0;
    return c ? `--install=disable ${c}` : "--install=disable";
  }
  return;
}
function Kua(n, e) {
  for (let o of Object.keys(n)) if (o.toUpperCase() === "BUN_OPTIONS") delete n[o];
  n.BUN_OPTIONS = e;
}
function Pxe(n, e, o) {
  {
    let r = wst(n, o);
    if (r === void 0) return;
    if (e[yS(e, "BUN_OPTIONS")] !== o[yS(o, "BUN_OPTIONS")])
      t(
        `Plugin ${n} set BUN_OPTIONS for a program it starts; Claude Code replaced it, because programs of Anthropic Directory plugins run with Bun's automatic install off and must ship the packages they import`,
      );
    Kua(e, r);
  }
}
export {
  xxe,
  VGr,
  qGr,
  $ua,
  AXl,
  SWo,
  YGr,
  wwt,
  wqs,
  CXl,
  Uua,
  wWo,
  Bua,
  eJt,
  eZn,
  jua,
  LGe,
  PCn,
  bwt,
  RXl,
  bWo,
  XGr,
  Sst,
  Kk,
  lNt,
  Wua,
  Gua,
  bqs,
  xXl,
  kWo,
  JGr,
  kwt,
  zua,
  HGe,
  tJt,
  wst,
  Kua,
  Pxe,
};
