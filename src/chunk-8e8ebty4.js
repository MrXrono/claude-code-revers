// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { qTe, jas } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Vb } from "/$bunfs/root/chunk-2k2hej3w.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import {
  lstatSync as ut,
  readFileSync as W,
  readlinkSync as j,
  realpath as Et,
  realpathSync as lt,
  statSync as ft,
} from "fs";
import { readlink as jt } from "fs/promises";
var sRt = /(?<![.\s])[.\s]+$/,
  C5a = /\.(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])$/i,
  $oe = /~\d/;
function SI(t) {
  let n = t.indexOf("."),
    e = n === -1 ? t.length : n;
  while (e > 0 && t.charCodeAt(e - 1) === 32) e--;
  return /^(con|prn|aux|nul|com[0-9\u00B9\u00B2\u00B3]|lpt[0-9\u00B9\u00B2\u00B3])$/i.test(
    t.slice(0, e),
  );
}
function HOd(t) {
  let n = t.length;
  for (let r of [".", ":"]) {
    let o = t.indexOf(r);
    if (o !== -1 && o < n) n = o;
  }
  let e = t.slice(0, n);
  return SI(e) || /^con(?:in|out)\$ *$/i.test(e);
}
function Cas(t) {
  return sRt.test(t) || C5a.test(t);
}
function qnr(t) {
  return /^(?=[^.]{3,8}(?:\.|$))[^.]{1,6}~[0-9]{1,6}(?:\.[^.]{1,3})?$/.test(t);
}
function Ras(t) {
  return qnr(t.replace(/\u0307/g, ""));
}
function YJe(t) {
  return Array.from(t, (n) => {
    let e = n.toUpperCase();
    return [...e].length === 1 ? e : n;
  })
    .join("")
    .toLowerCase();
}
function W$n(t) {
  let n = YJe(t);
  return (
    n === "users" ||
    n === "documents and settings" ||
    n === "dokumente und einstellungen" ||
    /^do[ck]ume~[0-9]+$/.test(n)
  );
}
function Wt(t) {
  if (t.length < 3 || !W$n(t[0])) return;
  let n = Ht.get(t[2]) ?? Ut.find(([e]) => e.test(t[2]))?.[1];
  return n === void 0 ? void 0 : [...t.slice(0, 2), ...n, ...t.slice(3)];
}
function xas(t) {
  return YJe(t).split("/").filter(Boolean);
}
function nmi(t) {
  let n = xas(t),
    e = Wt(n);
  return e === void 0 ? [n] : [n, e];
}
function Pas(t, n) {
  let e = nmi(n);
  return nmi(t).flatMap((r) =>
    e.flatMap((o) =>
      r.length <= o.length && r.every((i, s) => Ft(s, i, o[s])) ? [o.slice(r.length)] : [],
    ),
  );
}
var Ht = new Map([
    ["my documents", ["documents"]],
    ["application data", ["appdata", "roaming"]],
    ["local settings", ["appdata", "local"]],
  ]),
  Ut = [
    [/^mydocu~[0-9]+$/, ["documents"]],
    [/^applic~[0-9]+$/, ["appdata", "roaming"]],
    [/^locals~[0-9]+$/, ["appdata", "local"]],
  ];
function Ft(t, n, e) {
  return omi(n, e) || (t === 0 && W$n(n) && W$n(e));
}
function omi(t, n) {
  return t === n || Ras(t) || Ras(n);
}
function Oas(t) {
  let n = t
    .replace(/(?!^)[\\/]+/g, "\\")
    .replace(/^[\\/]\?\?(?=[\\/])/, "\\\\?")
    .replace(/^[\\/]{2}[?.][\\/]UNC(?=[\\/])/i, "\\");
  return t.startsWith("\\\\?\\")
    ? n
    : n.replace(/^([\\/]{2}[?.][\\/][a-z]:)[. ]+(?=[\\/]|$)/i, "$1");
}
var R5a = /^[\\/]{2}(?:wsl\.localhost|wsl\$)[\\/][^\\/]+[\\/]mnt[\\/]([a-z])(?=$|[\\/])/i,
  Bt = /^[\\/]{2}[^\\/]+[\\/]([a-z])\$[. ]*(?=$|[\\/])/i;
function NOd(t) {
  if (!/^[\\/](?:[\\/]|\?\?[\\/])/.test(t)) return t;
  let n = Oas(t),
    e = Bt.exec(n) ?? R5a.exec(n);
  if (e === null) return Qut(n);
  let r = n.slice(e[0].length);
  return `${e[1]}:${r === "" ? "\\" : r}`;
}
var zt = 32767;
function FOd(t) {
  if (t.length > zt) return "named";
  if (/^[\\/](?![\\/]|\?\?[\\/])/.test(t)) return "current";
  return /^[\\/]{2}(?:[?.][\\/](?!(?:[a-z]:[. ]*|UNC)(?:[\\/]|$))|;)/i.test(t) ||
    /^(?!\\\\\?\\)[\\/]{2}[?.][\\/].*[\\/]\.\.[. ]*(?:[\\/]|$)/s.test(t)
    ? "unknown"
    : "named";
}
function $Od(t, n, e, r, o) {
  return (o === "unknown" ? [...t.keys()] : [0])
    .filter((i) =>
      n.every(
        (s, u) =>
          t[u + i] === s ||
          (o !== "named" && u === 0 && /^[a-z]$/.test(s)) ||
          (u < n.length - 1 && omi(t[u + i] ?? "", s)) ||
          (s === e && r?.test(t[u + i] ?? "") === !0),
      ),
    )
    .map((i) => n.length + i);
}
function Qut(t) {
  let n =
    /^[\\/]{2}(?:[?.][\\/]([A-Za-z]):|(?:localhost|127\.0\.0\.1)[\\/]([A-Za-z])\$)(?=$|[\\/])/i.exec(
      t,
    );
  if (n === null) return t;
  let e = t.slice(n[0].length);
  return `${n[1] ?? n[2]}:${e === "" ? "\\" : e}`;
}
import { homedir as at } from "os";
import {
  basename as tt,
  dirname as f,
  isAbsolute as A,
  join as nt,
  parse as D,
  relative as et,
  resolve as c,
  sep as d,
} from "path";
import * as I from "path";
function cn(t) {
  return t;
}
function Qo(t) {
  return /^[\\/]{2}/.test(t) || C1(t);
}
function Sy(t) {
  return /(^|[\\/])\.\.([\\/]|$)/.test(t);
}
var Kt =
  /^\/(?:dev\/fd|proc\/(?:self|thread-self|\d+)(?:\/task\/\d+)?\/(?:root|cwd|exe|fd|map_files))(?:\/|$)/i;
function Zut(t) {
  return Kt.test(t);
}
var Vt = 40,
  dt = 4096,
  Gt = new Set(["EINVAL", "ENOENT", "ENOTDIR", "ENAMETOOLONG"]),
  Jt = new Set(["EMFILE", "ENFILE", "ENOMEM"]),
  rt = "";
function Xt(t, n) {
  let e = n.get(t);
  if (e === void 0) {
    try {
      e = j(Buffer.from(t, "latin1"), "buffer").toString("latin1");
    } catch (r) {
      let o = k(r) ?? "";
      if (Jt.has(o)) throw r;
      e = Gt.has(o) ? null : rt;
    }
    n.set(t, e);
  }
  return e;
}
function G$n() {
  let t = [],
    n = [];
  try {
    for (let e of W("/proc/self/mountinfo", "latin1").split(`
`)) {
      let [r, o] = e.split(" - "),
        [i, s] = (r?.split(" ").slice(3, 5) ?? []).map((u) =>
          u.replace(/\\([0-7]{3})/g, (a, l) => String.fromCharCode(Number.parseInt(l, 8))),
        );
      if (s !== void 0 && o?.startsWith("autofs ") === !0) n.push(s);
      else if (i !== void 0 && s !== void 0 && s !== "/proc" && o?.startsWith("proc ") === !0)
        t.push({ point: s, root: i });
    }
  } catch {}
  return { proc: t, automount: n };
}
function Yt(t, n, e) {
  return (
    (Td(t) && (I.dirname(t) === "/net" || kX(t) !== kX(n))) ||
    e.some((r) => t.startsWith(`${r}/`) && !n.startsWith(`${r}/`))
  );
}
function Zt(t, n) {
  let e = n.find(({ point: r }) => t === r || t.startsWith(`${r}/`));
  return e === void 0 ? t : `/proc${e.root === "/" ? "" : e.root}${t.slice(e.point.length)}`;
}
function z$n(t, n = new Map(), e = { proc: [], automount: [] }) {
  let r = Buffer.from(t).toString("latin1"),
    o = [{ names: r.split("/"), next: 0, named: !1 }],
    i = "",
    s = 0,
    u = 0,
    a = !1;
  for (let l = o.at(-1); l !== void 0; l = o.at(-1)) {
    let p = l.names[l.next++];
    if (p === void 0) o.pop();
    else if (p === "..")
      (a ||= l.named && o.length > 1), (i = i.slice(0, Math.max(i.lastIndexOf("/"), 0)));
    else if (p !== "" && p !== ".") {
      (l.named = !0), (i = `${i}/${p}`);
      let R = Zt(i, e.proc);
      if (Zut(R)) {
        let w = o
          .flatMap(({ names: g, next: ct }) => g.slice(ct))
          .filter((g) => g !== "" && g !== ".");
        return R.endsWith("/fd") && /^\d+$/.test(w.join("/")) ? "descriptor" : "route";
      }
      if (++u > dt || i.length >= dt) return "unfinished";
      let E = Yt(i, r, e.automount) ? null : Xt(i, n);
      if (((a ||= E === rt), E !== null && E !== rt)) {
        if (++s > Vt) return a ? "closed" : "none";
        (i = E.startsWith("/") ? "" : i.slice(0, i.lastIndexOf("/"))),
          o.push({ names: E.split("/"), next: 0, named: !1 });
      }
    }
  }
  return a ? "closed" : "none";
}
function Nf(t) {
  return t.includes("\\");
}
function Ias() {
  return Nf(qTe ?? "");
}
function mC(t) {
  return /^[\\/]\?\?[\\/]/.test(t);
}
function vF(t) {
  if (/^[\\/]{2}[?.][\\/](?!unc[\\/])/i.test(t)) return null;
  return (
    t
      .match(/^[\\/]{2}(?:[?.][\\/]unc[\\/])?([^\\/]+)/i)?.[1]
      ?.replace(/[A-Z]/g, (n) => n.toLowerCase()) ?? null
  );
}
function nc(t) {
  return /(^|[\\/])\.{1,2}[. ]*([\\/]|$)/.test(t);
}
function CMe(t) {
  return t.split(/[/\\]/).some((n) => /^\.\. [ .]*$/.test(n));
}
function Mas(t, n = "linux") {
  return n === "win32" ? /(^|[\\/])\.{1,2}([\\/]|$)/.test(t) : /(^|\/)\.{1,2}(\/|$)/.test(t);
}
function Jz(t) {
  return Mas(t);
}
function CM(t) {
  return /^[\\/]{2}[?.][\\/]/.test(t);
}
function Kv(t) {
  if (!/\/\.(?:vol|file|nofollow|resolve)(?:\/|$)/i.test(t)) return !1;
  if (!t.startsWith("/")) return !1;
  let n = [];
  for (let e of t.split("/")) {
    if (e === "" || e === ".") continue;
    if (e === "..") {
      n.pop();
      continue;
    }
    if ((n.push(e), n.length === 1 && /^\.(?:vol|file|nofollow|resolve)$/i.test(e))) return !0;
  }
  return !1;
}
function rmi(t) {
  return /^[\\/](GLOBAL\?\?|GLOBALROOT|DosDevices|Device)[\\/]/i.test(t);
}
function V_e(t, n) {
  if (!Qo(t)) return !1;
  if (CM(t) || C1(t)) return !0;
  if (nc(t)) return !0;
  let e = vF(t);
  return e === null || e !== vF(n);
}
function v(t) {
  return (
    (t.length === 2 && t[0] !== void 0 && LE(t[0]) === "net") ||
    (t.length === 3 &&
      t[0] !== void 0 &&
      t[1] !== void 0 &&
      LE(t[0]) === "network" &&
      LE(t[1]) === "servers")
  );
}
function kX(t) {
  if (!t.startsWith("/")) return null;
  let n = [];
  for (let e of t.split("/")) {
    if (e === "" || e === ".") continue;
    if (e === "..") {
      n.pop();
      continue;
    }
    if ((n.push(e), v(n))) return N(e);
  }
  return null;
}
function N(t) {
  return t.replace(/[A-Z]/g, (n) => n.toLowerCase());
}
function LE(t) {
  return t
    .replace(/[\u200c-\u200f\u202a-\u202e\u206a-\u206f\ufeff]/g, "")
    .toUpperCase()
    .toLowerCase();
}
function Ynr(t, n = "linux") {
  let e = t.split("/");
  if (e[0] !== "") return t;
  let r, o;
  if (n === "darwin" ? v(e.slice(1, 3)) : e[1] === "net" && e.length >= 3) (r = "/net/"), (o = 2);
  else if (n === "darwin" && v(e.slice(1, 4))) (r = "/Network/Servers/"), (o = 3);
  else return t;
  let i = e[o];
  if (i === void 0 || i === "") return t;
  let s = e.slice(o + 1);
  return r + N(i).replace(/\.$/, "") + (s.length > 0 ? "/" + s.join("/") : "");
}
function Das(t) {
  let n = /^([\\/]{2,})([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*)\.(?=[\\/]|$)/.exec(t);
  if (n?.[1] === void 0 || n[2] === void 0 || n[2].toLowerCase() === "wsl.localhost") return t;
  return n[1].charAt(0).repeat(2) + n[2] + t.slice(n[1].length + n[2].length + 1);
}
function B6(t, n) {
  if (Kv(t)) return !0;
  if (Td(t)) {
    let e = kX(t);
    if (e === null || e !== kX(n)) return !0;
  }
  return smi(t, n);
}
function Ua(t, n) {
  let e = c(n, t);
  if (V_e(t, n) || V_e(e, n)) return !0;
  let r = kX(n);
  for (let o of [t, e]) {
    if (Td(o)) {
      let i = kX(o);
      if (i === null || i !== r) return !0;
    }
    if (T1(o) || wI(o) || Kv(o) || smi(o, n)) return !0;
  }
  return !1;
}
function smi(t, n, e = "linux", r = e === "darwin" && !0) {
  if (e !== "darwin" || !Qz(t, e, r)) return !1;
  let o = ot(n, e, r).complete[0] ?? null,
    { complete: i, partial: s } = ot(t, e, r);
  if (i.length === 0 && s.length === 0) return !0;
  if (o === null) return !0;
  return i.some((u) => u !== o) || s.some((u) => !o.startsWith(u));
}
var Rn = se({ value: void 0 }, (t) => {
  t.value = void 0;
});
var qt = 6;
function ot(t, n, e) {
  let r = [],
    o = [];
  if (!t.startsWith("/")) return { complete: r, partial: o };
  let i = [];
  for (let s of t.split("/")) {
    if (s === "" || s === ".") continue;
    if (s === "..") {
      i.pop();
      continue;
    }
    if ((i.push(s), i.length > qt)) continue;
    let u = "/" + i.join("/"),
      l = (n === "darwin" ? wR(u) : u).split("/").filter((R) => R !== ""),
      p = l[0]?.toLowerCase();
    if (p === "network") {
      if (l.length === 1) o.push("/network/");
      else if (l.length === 2 && l[1] !== void 0) o.push(`/network/${N(l[1])}/`);
      else if (l.length === 3 && l[1] !== void 0 && l[2] !== void 0)
        r.push(`/network/${N(l[1])}/${N(l[2])}`);
    } else if (e && p === "home" && l.length === 2) r.push(`/home/${l[1]}`);
  }
  return { complete: r, partial: o };
}
function Td(t) {
  return Hc(t);
}
function UOd() {
  try {
    let t = W("/proc/self/mountinfo", "utf8")
        .split(`
`)
        .findLast((o) => o.split(" ")[4] === "/net"),
      [n, e, r] = t?.split(" - ")[1]?.split(" ") ?? [];
    return (
      n === "autofs" &&
      (e === "-hosts" || /(?:^|\/)auto\.(?:net|smb)$/.test(e ?? "")) &&
      r?.split(",").includes("indirect") === !0
    );
  } catch {
    return !1;
  }
}
function BOd() {
  try {
    return W("/proc/self/mountinfo", "utf8")
      .split(`
`)
      .flatMap((t) => {
        let [n, e] = t.split(" - "),
          r = n?.split(" ")[4];
        return r !== void 0 && e?.startsWith("autofs ") === !0
          ? [r.replace(/\\([0-7]{3})/g, (o, i) => String.fromCharCode(Number.parseInt(i, 8)))]
          : [];
      });
  } catch {
    return;
  }
}
function jOd() {
  try {
    return (
      W("/etc/auto_master", "utf8")
        .split(`
`)
        .some((t) => {
          let n = t.replace(/#.*$/, "").trim().split(/\s+/);
          return n[0]?.toLowerCase() === "/net" && n[1] === "-hosts";
        }) && ft("/net").dev !== ft("/Users").dev
    );
  } catch {
    return !1;
  }
}
function WOd() {
  try {
    return (
      W("/etc/resolv.conf", "utf8")
        .split(`
`)
        .map((t) =>
          t
            .replace(/[#;].*$/, "")
            .trim()
            .split(/\s+/),
        )
        .findLast(([t]) => t === "search" || t === "domain")
        ?.slice(1)
        .map((t) => N(t.replace(/\.$/, ""))) ?? []
    );
  } catch (t) {
    return q(t) ? [] : void 0;
  }
}
function pee(t) {
  if (!t.startsWith("/")) return !1;
  let n = t.split("/").filter((r) => r !== "" && r !== ".");
  if (n[0] === void 0 || n.length > 3 || n.includes("..")) return !1;
  if (v(n) && (n.length === 2 || !1)) return !0;
  let e = n[0].toLowerCase();
  return n.length <= 2 && (e === "net" || !1);
}
function hl(t) {
  return Qo(t) || Td(t) || _R(t) || Kv(t);
}
function Vv(t) {
  return Td(t) || _R(t) || wI(t) || Kv(t);
}
function Hc(t) {
  return wqe(t) !== null;
}
var yt = 1024,
  Tt = 4096,
  U = new Map(),
  F = new Map();
function wqe(t) {
  if (!t.startsWith("/")) return null;
  if (t.length > Tt) return pt(t);
  let n = U.get(t);
  if (n === void 0) {
    if (((n = pt(t)), U.size >= yt)) U.clear();
    U.set(t, n);
  }
  return n;
}
function pt(t) {
  let n = [];
  for (let e of t.split("/")) {
    if (e === "" || e === ".") continue;
    if (e === "..") {
      n.pop();
      continue;
    }
    if ((n.push(e), v(n))) return "/" + n.join("/");
  }
  return null;
}
function GOd(t) {
  let n = wqe(t);
  return n === null ? null : n.slice(n.lastIndexOf("/") + 1);
}
var Qt = /^([\\/]{2}(?:wsl\.localhost|wsl\$)[\\/]+[^\\/]+)((?:[\\/].*)?)$/i;
function Ymo(t) {
  let n = Qt.exec(t);
  return n?.[1] === void 0 ? void 0 : { prefix: n[1], rest: n[2] ?? "" };
}
function wI(t) {
  if (!t.startsWith("/")) return !1;
  let n = [];
  for (let e of t.split("/")) {
    if (e === "" || e === ".") continue;
    if (e === "..") {
      n.pop();
      continue;
    }
    n.push(e);
  }
  return n.length === 1 && n[0] !== void 0 && n[0].toLowerCase() === "net";
}
function T1(t) {
  if (!t.startsWith("/")) return !1;
  if (t.length > Tt) return gt(t);
  let n = F.get(t);
  if (n === void 0) {
    if (((n = gt(t)), F.size >= yt)) F.clear();
    F.set(t, n);
  }
  return n;
}
function gt(t) {
  let n = [];
  for (let e of t.split("/")) {
    if (e === "" || e === ".") continue;
    if (e === "..") {
      n.pop();
      continue;
    }
    if ((n.push(e), n.length === 1 && n[0] !== void 0 && n[0].toLowerCase() === "network"))
      return !0;
  }
  return !1;
}
function _R(t) {
  return !1;
}
function Lw(t) {
  return Hc(t) || wI(t) || T1(t) || Kv(t);
}
function Xmo(t, n, e = null) {
  let r = VD(t),
    o = VD(n);
  if (!r && !o) return !1;
  if (r && !o) return !0;
  if (!r && o) {
    let l = e === null || Qo(e) ? null : kX(e),
      p = Qo(n) ? null : X(n);
    if (l !== null && p !== null && l === p) return !1;
    if (e !== null && Qo(e) && Qo(n) && !V_e(n, e)) return !1;
    return !0;
  }
  let i = Qo(t) ? null : X(t),
    s = Qo(n) ? null : X(n);
  if (i !== null || s !== null) return i === null || s === null || i !== s;
  let u = vF(t),
    a = vF(n);
  if (u !== null || a !== null) return u === null || a === null || u !== a;
  return t !== n;
}
function X(t) {
  return T1(t) ? null : kX(t);
}
function Qz(t, n = "linux", e = n === "darwin" && !0) {
  if (n !== "darwin") return !1;
  if (T1(t) || Kv(t)) return !0;
  if (!t.startsWith("/")) return !1;
  let { complete: r, partial: o } = ot(t, n, e);
  if (o.length > 0) return !0;
  if (r.some((s) => s.startsWith("/network/"))) return !0;
  let i = r.filter((s) => s.startsWith("/home/"));
  if (i.length > 0) {
    let s = tn();
    if (i.some((u) => u !== s)) return !0;
  }
  return !1;
}
function tn() {
  let t;
  try {
    t = at();
  } catch {
    return null;
  }
  let n = /^\/home\/([^/]+)/.exec(wR(t));
  return n ? `/home/${n[1]}` : null;
}
function VD(t) {
  return ndn(t) || T1(t);
}
function ndn(t) {
  return Oa(t) || Hc(t) || wI(t) || CM(t) || C1(t) || rmi(t) || Kv(t);
}
function Xnr(t) {
  let n = t.split("/").filter(Boolean),
    e = n.at(-1);
  if (e === void 0) return t;
  return "/" + [...n.slice(0, -1).map(LE), N(e)].join("/");
}
function XJe(t) {
  if (!t.startsWith("/")) return [];
  let n = [],
    e = [];
  for (let r of t.split("/")) {
    if (r === "" || r === ".") continue;
    if (r === "..") {
      e.pop();
      continue;
    }
    if ((e.push(r), v(e))) n.push(Xnr("/" + e.join("/")));
  }
  return n;
}
function wu(t) {
  let n = /^[\\/]{2}wsl(?:\$|\.localhost)[\\/]([^\\/]*)/i.exec(t);
  return n !== null && !/^\.{0,2}[. ]*$/.test(n[1] ?? "");
}
function Oa(t) {
  return Qo(t) && !wu(t);
}
function up(t) {
  if (Nt(t)) return at() + t.slice(1);
  return t;
}
function Jnr(t, n) {
  if (Nt(t)) return n + t.slice(1);
  return t;
}
function Nt(t) {
  return t === "~" || t.startsWith("~/") || !1;
}
function fA(t) {
  for (let n = 0; n < t.length; n++) {
    let e = t[n];
    if (e === "*" || e === "?") return n;
    if (e === "[" && t.indexOf("]", n + 1) !== -1) return n;
  }
  return -1;
}
function Ab(t) {
  if (t.startsWith("\\\\?\\UNC\\")) return "\\\\" + t.slice(8);
  if (t.startsWith("\\\\?\\") && t.length >= 7 && t[5] === ":") return t.slice(4);
  return t;
}
function A1(t) {
  if (BV(t)) {
    let n = Ab(t).replace(/^([\\/])[\\/]+/, "$1");
    for (let e = 0; e < nn && C1(n); e++) {
      n = $t(n).replace(/^([\\/])[\\/]+/, "$1");
      let r = 1;
      while (n[r] === "?" && n[r + 1] === "?" && (r + 2 === n.length || mt(n[r + 2]))) {
        r += 3;
        while (mt(n[r])) r++;
      }
      n = n.slice(0, 1) + n.slice(r);
    }
    return C1(n) ? n.slice(0, 1) : n;
  }
  return t;
}
var nn = 4;
function mt(t) {
  return t === "\\" || t === "/";
}
function BV(t) {
  if (/^\\\\\?\\volume\{/i.test(t)) return ht(t);
  if (C1(t)) return !0;
  let n = Ab(t);
  if (n !== t && ht(n)) return !0;
  return Qo(n) && !wu(n);
}
function ht(t) {
  return nc(t) || t.includes("/");
}
function M_(t) {
  try {
    return Ab(lt.native(t));
  } catch {
    return null;
  }
}
function zOd(t) {
  try {
    return (ut(t), !0);
  } catch (n) {
    return !q(n);
  }
}
async function WH(t) {
  return new Promise((n) => {
    try {
      Et.native(t, (e, r) => {
        n(e ? null : Ab(r));
      });
    } catch {
      n(null);
    }
  });
}
function Las(t) {
  try {
    return lt(t);
  } catch {
    return null;
  }
}
var en = 4,
  M = 50,
  imi = M * (en - 1),
  xt;
function SR(t) {
  return jUe(t).real ?? null;
}
function QGt(t, n, e) {
  let r = f(c(t)).toLowerCase(),
    o = c(n).toLowerCase();
  if (wt(r, o, "lexical") || Y(r, o, "lexical")) return !0;
  if (rn(t, e)) return !0;
  let i = SR(f(c(t)))?.toLowerCase();
  if (i != null && VD(i) && P5a(D(c(t)).root)) return !0;
  let s = SR(n)?.toLowerCase();
  if (s == null) return i != null && Y(i, void 0, "canonical");
  if (i == null) return !0;
  return wt(i, s, "canonical") || Y(i, s, "canonical");
}
function rn(t, n) {
  let e = c(t);
  if (x5a(f(e))) return !1;
  let r = !1;
  if (n !== void 0) r = n?.isSymbolicLink() === !0;
  else {
    let o = L(() => ut(e));
    if (o.value === void 0) return o.code !== "ENOENT" && o.code !== "ENOTDIR";
    r = o.value.isSymbolicLink();
  }
  return r && K$n(e);
}
function x5a(t) {
  return vt().includes(c(t).toLowerCase());
}
function wt(t, n, e) {
  return t === n || _t(t, n) || un(t, n, e);
}
var on = new Set([
  "node_modules",
  ".venv",
  "venv",
  "env",
  ".env",
  "virtualenv",
  ".tox",
  ".nox",
  ".direnv",
  "__pypackages__",
]);
function _t(t, n) {
  if (!t.startsWith(B(n) + d)) return !1;
  return Rt(t);
}
function Rt(t) {
  return t.split(d).some((n) => on.has(n));
}
var sn = "tengu_valiant_sparrow";
function Y(t, n, e) {
  if (!Rt(t)) return !1;
  let r = jas(),
    o = r === null ? void 0 : (e === "lexical" ? c(r) : SR(r))?.toLowerCase();
  return [o, bt(o), bt(n)].some((i) => i !== void 0 && (t === i || _t(t, i))) && Ir(sn, !0);
}
function bt(t) {
  let n = t?.indexOf(`${d}.claude${d}worktrees${d}`) ?? -1;
  return n < 0 ? void 0 : t?.slice(0, n);
}
function B(t) {
  return t.endsWith(d) ? t.slice(0, -1) : t;
}
var Z;
function un(t, n, e) {
  let { rawHome: r, rawLocal: o } = Ot();
  if (e === "lexical") return Q(vt(), t, n);
  let i = r + "\x00" + o;
  if (Z?.key === i) return Q(Z.aliasDirs, t, n);
  let s = !0,
    u = Lt(r, o, (a) => {
      if (!ln(a)) return c(a).toLowerCase();
      let l = SR(a)?.toLowerCase();
      if (l == null) return ((s = !1), c(a).toLowerCase());
      return l;
    });
  if (s) Z = { key: i, aliasDirs: u };
  return Q(u, t, n);
}
function Ot() {
  let t = (process.env.LOCALAPPDATA ?? "").trim();
  return { rawHome: at(), rawLocal: t };
}
function vt() {
  let { rawHome: t, rawLocal: n } = Ot();
  return Lt(t, n, (e) => c(e).toLowerCase());
}
function Lt(t, n, e) {
  let r = [];
  if (t) r.push(B(e(t)) + d + ["appdata", "local", "microsoft", "windowsapps"].join(d));
  if (n) {
    let o = B(e(n)) + d + ["microsoft", "windowsapps"].join(d);
    if (!r.includes(o)) r.push(o);
  }
  return r;
}
function ln(t) {
  return t.startsWith("/") && !Qo(t);
}
function KOd(t) {
  return /^[A-Za-z]:[\\/](?![\\/])/.test(t);
}
function Q(t, n, e) {
  let r = B(e);
  for (let o of t) {
    if (!(o === r || o.startsWith(r + d))) continue;
    if (n === o || n.startsWith(o + d)) return !0;
  }
  return !1;
}
var an = [
  "usr/local",
  "usr/libexec/cups",
  "usr/share/snmp",
  "AppleInternal",
  "Applications",
  "Library",
  "Users",
  "Volumes",
  "cores",
  "home",
  "media",
  "mnt",
  "opt",
  "pkg",
  "private",
  "sw",
];
function wR(t) {
  let n = t.split("/");
  if (
    n.length < 5 ||
    n[0] !== "" ||
    P(n[1] ?? "") !== "system" ||
    P(n[2] ?? "") !== "volumes" ||
    P(n[3] ?? "") !== "data"
  )
    return t;
  let e = n.slice(4);
  for (let r of an) {
    let o = r.split("/");
    if (e.length < o.length) continue;
    if (o.every((i, s) => P(e[s] ?? "") === P(i))) return "/" + e.join("/");
  }
  return t;
}
function P(t) {
  return t.toUpperCase().toLowerCase();
}
function jTe(t) {
  return tt(f(t)) === "worktrees" && tt(f(f(t))) === ".claude" ? f(f(f(t))) : null;
}
function mee(t, { allowLocalWsl: n = !1 } = {}) {
  let e = (i) => n && iRt(i);
  if (e(t)) return !1;
  if (RM(t)) return !0;
  let r = zfe(t);
  if (!A(r)) return !0;
  if (j6(r, { allowLocalWsl: n })) return !0;
  let o = c(r);
  for (;;) {
    let i = jUe(o);
    if (i.real !== void 0) return RM(i.real) && !e(i.real);
    if (i.code !== "ENOENT" && i.code !== "ENOTDIR") return !0;
    let s = f(o);
    if (s === o) return !1;
    o = s;
  }
}
function iRt(t) {
  return !1;
}
function eft(t) {
  return t;
}
var ami = /^\/mnt\/[a-z](?:\/|$)/i;
function Has(t, n, e = "") {
  if (!t.startsWith("/") || ami.test(t) || Mas(t, "linux")) return;
  let r = e === "" ? t : t.startsWith(e + "/") ? t.slice(e.length) : void 0;
  return r === void 0 ? void 0 : n.replace(/[\\/]+$/, "") + r.replace(/\//g, "\\");
}
function Nas(t, { exactDots: n = !1 } = {}) {
  return;
}
function Fas(t, { exactDots: n = !1 } = {}) {
  let e = zfe(t);
  if (n ? Mas(e, "win32") : nc(e)) return;
  let r = /^[A-Za-z]:[\\/]+(.*)$/.exec(e),
    o = Ymo(e)?.rest.replace(/^[\\/]+/, ""),
    i = (r?.[1] ?? o ?? "").replace(/\\/g, "/").replace(/\/+$/, "");
  if (i === "") return;
  let s = r ? `/mnt/${e.charAt(0).toLowerCase()}/${i}` : `/${i}`;
  return RM(s) ? void 0 : s;
}
function VOd(t) {
  return RM(t) && !iRt(t);
}
function RM(t) {
  let n = zfe(t);
  return odn(n) || Lw(n) || rmi(n);
}
function lmi(
  t,
  { allowLocalWsl: n = !1, eisdirIsFolder: e = !1, report: r, singleTry: o = !1 } = {},
) {
  let i = zfe(t);
  if (!A(i)) return !0;
  if (r !== void 0) (r.chain = []), (r.metLink = !1), (r.endedMissing = !1);
  let { root: s } = D(i);
  return _(s, jV(i.slice(s.length)), 0, n, { eisdirIsFolder: e, report: r, singleTry: o });
}
function ZGt(t, n) {
  return _(t, jV(n), 0, !1, { trustedStart: !0, trustedRoot: t });
}
function K$n(t, n = f(t)) {
  let e = L(() => j(t));
  if (e.value === void 0) return e.code !== "ENOENT" && e.code !== "EINVAL";
  let r = e.value.replace(/^\/{2,}/, "/");
  if (kt(r)) return !0;
  let o = !1;
  if (o && nc(r)) return !0;
  let i = o ? nt(D(n).root, r) : r,
    s = { trustedStart: !0, trustedRoot: n };
  if (A(i)) {
    let l = et(n, i);
    if (!nc(i) && l !== "" && !St(l) && !A(l)) return _(n, jV(l), 1, !1, s);
    return RM(i) || j6(i);
  }
  if (RM(i)) return !0;
  let u = et(n, f(t)),
    a = !St(u) && !A(u);
  return _(a ? n : f(t), [...(a ? jV(u) : []), ...jV(i)], 1, !1, s);
}
function j6(t, n = {}) {
  return lmi(t, n) || (nc(t) && lmi(c(t), n));
}
var fn = 40;
function P5a(t) {
  let n = SR(t);
  return n !== null && !xM(n);
}
function jV(t) {
  return t.split(/\/+/).filter(Boolean);
}
var dn = 3;
function C(t, n) {
  return RM(t) && !(n && iRt(t));
}
function St(t) {
  return t === ".." || /^\.\.[\\/]/.test(t);
}
function kt(t) {
  return !1;
}
function _(
  t,
  n,
  e,
  r,
  {
    trustedStart: o = !1,
    trustedRoot: i = t,
    eisdirIsFolder: s = !1,
    report: u,
    singleTry: a = !1,
  } = {},
) {
  let l = (b) => {
      if (u !== void 0) u.unclassifiable = b ?? "UNKNOWN";
      return !0;
    },
    p = (b, O) => {
      u?.chain?.push({ path: b, dev: O.dev, ino: O.ino });
    },
    R = () => {
      if (u !== void 0) u.metLink = !0;
    },
    E = i.endsWith(d) ? i : i + d,
    w = (b) => o && (b === i || b.startsWith(E)),
    g = t;
  if (!w(g) && C(g, r)) return !0;
  let ct;
  for (let [b, O] of n.entries()) {
    if (O === ".") continue;
    if (O === "..") {
      g = f(g);
      continue;
    }
    let h = nt(g, O);
    if (!w(h) && C(h, r)) return !0;
    let y = (a ? it : L)(() => ut(h, { bigint: !0 }));
    if (y.value === void 0) {
      if (y.code !== "ENOENT" && y.code !== "ENOTDIR") return l(y.code);
      if (u !== void 0) u.endedMissing = !0;
      let x = n.slice(b + 1);
      if (!h.includes("??") && !x.some((S) => S.includes("??"))) {
        let { root: S } = D(h),
          H = jV(h.slice(S.length));
        for (let J of x) {
          if (J === "..") H.pop();
          else if (J !== ".") H.push(J);
          if (C(S + H.slice(0, dn).join(d), r) && !w(S + H.join(d))) return !0;
        }
        return !1;
      }
      let T = h;
      for (let S of x)
        if (((T = S === ".." ? f(T) : S === "." ? T : nt(T, S)), !w(T) && C(T, r))) return !0;
      return !1;
    }
    let K;
    if (y.value.isSymbolicLink()) {
      if ((R(), e >= fn)) return !0;
      let x = (a ? it : L)(() => j(h));
      if (((K = x.value), K === void 0)) return l(x.code);
    } else {
      if (y.value.isDirectory()) p(h, y.value);
      g = h;
      continue;
    }
    let m = K.replace(/^\/{2,}/, "/");
    if (!(o && A(m) && !nc(m) && w(m)) && C(m, r)) return !0;
    let V = n.slice(b + 1);
    if (kt(m)) return !0;
    if (A(m)) {
      if (o && !nc(m) && w(m))
        return _(i, [...jV(m.slice(E.length)), ...V], e + 1, r, {
          trustedStart: !0,
          trustedRoot: i,
          eisdirIsFolder: s,
          report: u,
          singleTry: a,
        });
      let x = D(m).root;
      return _(x, [...jV(m.slice(x.length)), ...V], e + 1, r, {
        eisdirIsFolder: s,
        report: u,
        singleTry: a,
      });
    }
    return _(g, [...jV(m), ...V], e + 1, r, {
      trustedStart: w(g),
      trustedRoot: i,
      eisdirIsFolder: s,
      report: u,
      singleTry: a,
    });
  }
  return !1;
}
function jUe(t) {
  let n = L(() => Ab(lt.native(t)));
  return { real: n.value, code: n.code };
}
async function WTe(t) {
  let n = await Dt(
    () =>
      new Promise((e, r) => {
        Et.native(t, (o, i) => {
          if (o) r(o);
          else e(Ab(i));
        });
      }),
  );
  return { real: n.value, code: n.code };
}
function k(t) {
  return t != null && typeof t === "object" && "code" in t && typeof t.code === "string"
    ? t.code
    : void 0;
}
function L(t) {
  try {
    return { value: Qnr(t) };
  } catch (n) {
    return { code: k(n) };
  }
}
function it(t) {
  try {
    return { value: t() };
  } catch (n) {
    return { code: k(n) };
  }
}
function Qnr(t) {
  return Pt(t, () => !0);
}
function dmi(t) {
  let n = 0;
  return (e) =>
    Pt(e, () => {
      if (n + M > t) return !1;
      return ((n += M), !0);
    });
}
function Pt(t, n) {
  for (let e = 0; ; e++)
    try {
      return t();
    } catch (r) {
      let o = k(r);
      throw r;
    }
}
function Ct(t) {
  let n = k(t);
  return n === "EINVAL"
    ? { kind: "directory" }
    : n === "ENOENT"
      ? { kind: "absent" }
      : { kind: "error", code: n, error: t };
}
function WUe(t, n = !1) {
  let e,
    r = (n ? it : L)(() => {
      try {
        return j(t);
      } catch (o) {
        throw ((e = o), o);
      }
    });
  return r.value !== void 0 ? { kind: "junction", target: r.value } : Ct(e);
}
async function v0(t) {
  let n,
    e = await Dt(async () => {
      try {
        return await jt(t);
      } catch (r) {
        throw ((n = r), r);
      }
    });
  return e.value !== void 0 ? { kind: "junction", target: e.value } : Ct(n);
}
async function Dt(t) {
  for (let n = 0; ; n++)
    try {
      return { value: await t() };
    } catch (e) {
      let r = k(e);
      return { code: r };
    }
}
function odn(t) {
  return xM(t) || Hc(t);
}
function It(t) {
  return (
    nc(t) ||
    /[. :](?=[\\/]|$)/.test(t) ||
    t.split(/[\\/]/).some((n) => SI(n) || SI(n.slice(0, Math.max(0, n.indexOf(":")))))
  );
}
function zfe(t) {
  let n = /^(?:\\\\[?.]\\|\\\?\?\\)(?=[A-Za-z]:[\\/])/.exec(t);
  if (!n) return t;
  let e = t.slice(n[0].length),
    r = e.slice(2);
  return (n[0].includes("\\") && r.includes("/")) || It(r) ? t : e;
}
function st(t, n) {
  let e = Vb(eft(c(eft(t))));
  return n ? e.toLowerCase() : e;
}
function fp(t, { foldCase: n, knownNotSuspect: e = !1, eisdirIsFolder: r } = {}) {
  if (((n ??= !1), (t = zfe(t)), xM(t) || Hc(t))) return st(t, n);
  if (!e && j6(A(t) ? t : c(t), { eisdirIsFolder: r })) {
    let a = Vb(c(t));
    return n ? a.toLowerCase() : a;
  }
  let o = c(t),
    i = [],
    s = M_(o);
  while (s === null && f(o) !== o) i.unshift(tt(o)), (o = f(o)), (s = M_(o));
  s = i.length > 0 ? c(s ?? o, ...i) : (s ?? o);
  let u = Vb(eft(s));
  return n ? u.toLowerCase() : u;
}
function Ji(t, n, { alreadyComparable: e = !1, foldCase: r } = {}) {
  let o = et(e ? t : fp(t, { foldCase: r }), e ? n : fp(n, { foldCase: r }));
  return o === "" || (!A(o) && o !== ".." && !o.startsWith(`..${d}`));
}
var pn = "bot_protected_tengu_linear_frost";
function $as() {
  return Ir(pn, !0);
}
function Mt(t, n, e) {
  let r = e.foldCase ?? !1;
  return { place: st(t, r), own: [fp(n, e), st(n, r)] };
}
function V$n(t, n, e = {}) {
  if (!Ji(fp(t, e), fp(n, e), { alreadyComparable: !0 })) return !1;
  if (!$as()) return !0;
  let { place: r, own: o } = Mt(n, t, e);
  return o.some((i) => Ji(i, r, { alreadyComparable: !0 }));
}
function qOd(t, n, e = {}) {
  if (!$as()) return Ji(fp(t, e), fp(n, e), { alreadyComparable: !0 });
  let { place: r, own: o } = Mt(t, n, e);
  return o.some((i) => Ji(r, i, { alreadyComparable: !0 }));
}
function GH(t, n) {
  let e = M_(t),
    r = M_(n);
  return e !== null && r !== null && z(e) === z(r);
}
function GTe(t, n) {
  let e = M_(t),
    r = M_(n);
  return e !== null && r !== null && gn(z(e), z(r), /\//);
}
function gn(t, n, e) {
  let r = new RegExp(`(?:${e.source})+$`),
    o = t.replace(r, "").split(e),
    i = n.replace(r, "").split(e);
  return o.length <= i.length && o.every((s, u) => s === i[u]);
}
function z(t) {
  return cn(eft(t));
}
function xM(t) {
  return Qo(t);
}
function C1(t) {
  return At.test(t) || (t.includes("??") && At.test($t(t)));
}
var At = /^[\\/]\?\?[\\/]/;
function $t(t) {
  return I.win32 ? I.win32.normalize(t) : t;
}
export {
  sRt,
  C5a,
  $oe,
  SI,
  HOd,
  Cas,
  qnr,
  Ras,
  YJe,
  W$n,
  xas,
  nmi,
  Pas,
  omi,
  Oas,
  R5a,
  NOd,
  FOd,
  $Od,
  Qut,
  cn,
  Qo,
  Sy,
  Zut,
  G$n,
  z$n,
  Nf,
  Ias,
  mC,
  vF,
  nc,
  CMe,
  Mas,
  Jz,
  CM,
  Kv,
  rmi,
  V_e,
  kX,
  LE,
  Ynr,
  Das,
  B6,
  Ua,
  smi,
  Td,
  UOd,
  BOd,
  jOd,
  WOd,
  pee,
  hl,
  Vv,
  Hc,
  wqe,
  GOd,
  Ymo,
  wI,
  T1,
  _R,
  Lw,
  Xmo,
  Qz,
  VD,
  ndn,
  Xnr,
  XJe,
  wu,
  Oa,
  up,
  Jnr,
  fA,
  Ab,
  A1,
  BV,
  M_,
  zOd,
  WH,
  Las,
  imi,
  SR,
  QGt,
  x5a,
  KOd,
  wR,
  jTe,
  mee,
  iRt,
  eft,
  ami,
  Has,
  Nas,
  Fas,
  VOd,
  RM,
  lmi,
  ZGt,
  K$n,
  j6,
  P5a,
  jV,
  jUe,
  WTe,
  Qnr,
  dmi,
  WUe,
  v0,
  odn,
  zfe,
  fp,
  Ji,
  $as,
  V$n,
  qOd,
  GH,
  GTe,
  xM,
  C1,
};
