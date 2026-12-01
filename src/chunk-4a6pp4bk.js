// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { SI, LE, wR, C1 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { _r } from "/$bunfs/root/chunk-xzkd689e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { wfe, BD } from "/$bunfs/root/chunk-h74qjyr6.js";
import { os, Jno } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { wcr } from "/$bunfs/root/chunk-6v0zzydg.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var Bjn = new Set([Ee, kt, xe, Bt, st]);
var QQe = { approvalAttested: !1, modeDecidedByHost: !1 };
function _cr(n, e) {
  if (!e) return n;
  return {
    ...n,
    sandbox: n.sandbox === "required" || e.sandbox === "required" ? "required" : "tool_default",
    background:
      n.background === "forbidden" || e.background === "forbidden" ? "forbidden" : "tool_default",
    pinCwd: n.pinCwd || e.pinCwd === !0,
    scrubCredentialEnv: n.scrubCredentialEnv || e.scrubCredentialEnv === !0,
    maxTimeoutMs: N(n.maxTimeoutMs, e.maxTimeoutMs),
  };
}
function N(n, e) {
  if (e === void 0 || e <= 0) return n;
  return n === void 0 ? e : Math.min(n, e);
}
var F = "nested remote execution is not supported: a served call cannot name another machine.",
  Ums = "_simulatedSedEdit",
  M = new Map();
function Rwo() {
  return M;
}
function Bms(n, e) {
  if (e.size === 0) return n;
  let r = new Set(e.values());
  return Object.fromEntries(
    Object.entries(n)
      .filter(([t]) => !r.has(t))
      .map(([t, i]) => [e.get(t) ?? t, i]),
  );
}
function Yel(n, e) {
  if (e.size === 0) return n;
  let r = new Map([...e].map(([t, i]) => [i, t]));
  return xk(n, (t, i) => r.get(i) ?? i);
}
function Xel(n, e) {
  if (n === void 0) return;
  let r = n[_r] === e ? hn(n, [_r]) : n;
  return Object.keys(r).length === 0 ? void 0 : r;
}
function xwo(n, e, r) {
  if (_r in n) return F;
  let t = e.find((i) => Boolean(n[i]));
  return t === void 0 ? void 0 : wcr({ field: t, targetName: r });
}
function jjn(n, e) {
  return hn(n, [Ums, ...e]);
}
function Jel(n, e) {
  return Object.fromEntries(
    Object.keys(e)
      .filter((r) => Object.hasOwn(n, r))
      .map((r) => [r, e[r]]),
  );
}
import { posix as m, win32 as u } from "path";
import { isDeepStrictEqual as A } from "util";
import j, { posix as S, win32 as W } from "path";
function Wel(n) {
  if (n.tool.name !== Bt && n.tool.name !== st) return;
  let e = n.input.file_path;
  if (typeof e !== "string" || BD(e)) return;
  let r = z(e, n.description, n.sessionDir());
  if (r === void 0) return;
  let t = n.readFileState.get(r);
  return t !== void 0 && !t.isPartialView && (t.offset ?? 1) <= 1 ? t.readBaseline : void 0;
}
function z(n, e, r, t = j) {
  if (e === void 0 || (e.project_sync !== "two_way" && e.project_sync !== "upload_only")) return;
  let i = e.platform === "win32" ? W : S,
    a =
      e.home_dir !== void 0 && (n === "~" || n.startsWith("~/"))
        ? i.join(e.home_dir, n.slice(2))
        : n,
    c = w(e, i);
  if (!i.isAbsolute(a) || !i.isAbsolute(c)) return;
  let d = i.relative(c, a);
  if (!y(i, d)) return;
  let s = S.join(r, ...d.split(i.sep));
  return y(t, t.relative(r, s)) ? s : void 0;
}
function w(n, e) {
  return n.sync_root !== void 0 && e.isAbsolute(n.sync_root) && U(e, n.sync_root, n.working_dir)
    ? n.sync_root
    : n.working_dir;
}
function y(n, e) {
  return e !== "" && e.split(n.sep)[0] !== ".." && !n.isAbsolute(e);
}
function U(n, e, r) {
  let t = n.relative(e, r);
  return t === "" || y(n, t);
}
function Fms(n, e, r) {
  return (
    x(n).every(([t, i]) => A(h(t, i, r), h(t, e[t], r))) &&
    x(e).every(([t, i]) => n[t] !== void 0 || i === !1)
  );
}
function Gel(n, e, r) {
  return A(O(n, r), O(e, r));
}
function O(n, e) {
  return Object.fromEntries(x(n).map(([r, t]) => [r, h(r, t, e)]));
}
function h(n, e, r) {
  return n === "file_path" && typeof e === "string" && r === "darwin" ? e.normalize("NFC") : e;
}
function x(n) {
  return Object.entries(n).filter(([, e]) => e !== void 0);
}
function f(n) {
  return n === "win32" ? u : m;
}
function Rvi(n) {
  let e = f(n.platform),
    r = n.copy_of;
  return e.isAbsolute(n.working_dir)
    ? {
        workingDir: n.working_dir,
        homeDir: n.home_dir !== void 0 && e.isAbsolute(n.home_dir) ? n.home_dir : void 0,
        mirroredDir: w(n, e),
        platform: n.platform,
        ...(r !== void 0 &&
          f(r.platform).isAbsolute(r.dir) && {
            copyOf: {
              workingDir: r.dir,
              homeDir:
                r.home_dir !== void 0 && f(r.platform).isAbsolute(r.home_dir) ? r.home_dir : void 0,
              mirroredDir: r.dir,
              platform: r.platform,
            },
          }),
      }
    : void 0;
}
function $ms(n) {
  let e = n === void 0 ? void 0 : Rvi(n);
  if (e === void 0) return { kind: "no_announced_dir" };
  if (e.platform === "win32") return { kind: "windows_machine" };
  return E() === "windows"
    ? { kind: "windows_session" }
    : { kind: "in_announced_dir", dir: e.workingDir };
}
function Scr(n, e) {
  let r = n.file_path;
  if (typeof r !== "string") return n;
  let t = k(r, e);
  return t === void 0 ? n : { ...n, file_path: t };
}
function k(n, e) {
  let r = f(e.platform),
    t = n.trim();
  if (t === "~" || t.startsWith("~/"))
    return e.homeDir === void 0 ? void 0 : r.join(e.homeDir, t.slice(2));
  if (t === "") return r.normalize(e.workingDir);
  let i = p(t, r);
  if (r.isAbsolute(i)) return r.normalize(i);
  let a = r === u ? g(i) : void 0;
  return a !== void 0 && a !== g(e.workingDir) ? void 0 : r.resolve(e.workingDir, i);
}
function g(n) {
  let e = /^[a-z]:/i.exec(n);
  return e === null ? void 0 : os(e[0]);
}
function B(n, e) {
  let r = n.replace(/^\\\\[?.]\\UNC\\/i, "\\\\").replace(/^\\\\[?.]\\(?=[a-z]:)/i, "");
  return /^\\(?!\\)/.test(r) ? u.resolve(e, r) : r;
}
function D(n, e) {
  let r = wR(n).split("/");
  if (LE(r[1] ?? "") === "volumes" && LE(r[2] ?? "") === e)
    return D(["", ...r.slice(3)].join("/") || "/", e);
  return ["tmp", "var", "etc"].includes(LE(r[1] ?? ""))
    ? ["", "private", ...r.slice(1)].join("/")
    : r.join("/");
}
function q(n) {
  let e = D(n, "macintosh hd"),
    [r, t = ""] = e.split("/").slice(1, 3).map(LE);
  return r === "volumes" && t !== "" ? [e, D(e, t)] : [e];
}
function P(n) {
  let e = /^\/proc\/(?:self|thread-self)\/root(?=\/|$)/.exec(n);
  return e === null ? n : P(n.slice(e[0].length) || "/");
}
function p(n, e) {
  return e === u && /^\/[a-z]\//i.test(n) ? wfe(n) : n;
}
var K = 4096;
function H(n, e) {
  return e === m && n.length >= K;
}
function _(n, e, r) {
  let t = r.normalize(n);
  if (H(t, r)) return [t];
  return r === u
    ? [B(t, e.workingDir)]
    : e.platform === "darwin"
      ? C([t, v("darwin")(t)].flatMap(q))
      : [P(t)];
}
function b(n, e, r) {
  let t = n.split(r.sep),
    i = v(e.platform),
    a = r === u ? /\\+$/ : /\/+$/,
    c = (d) =>
      L(_(d, e, r), 0)
        .replace(a, "")
        .split(r.sep);
  return [
    [e.mirroredDir, "./"],
    [e.homeDir, "~/"],
  ]
    .flatMap(([d, s]) => (d === void 0 ? [] : [[c(d), s]]))
    .filter(([d]) => t.length > d.length && d.every((s, o) => i(s) === i(t[o])))
    .map(([d, s]) => [s, t.slice(d.length).join("/")])
    .filter(([, d]) => d !== "")
    .map(([d, s]) => `${d}${s}`);
}
function zel(n, e) {
  let r = f(e.platform),
    t = p(n, r);
  return r.isAbsolute(t) ? b(_(t, e, r)[0], e, r)[0] : void 0;
}
var X = [
  ["/bin", "/usr/bin"],
  ["/sbin", "/usr/sbin"],
  ["/lib", "/usr/lib"],
  ["/lib32", "/usr/lib32"],
  ["/lib64", "/usr/lib64"],
  ["/libx32", "/usr/libx32"],
  ["/var/run", "/run"],
  ["/var/lock", "/run/lock"],
];
function R(n, e, r) {
  return n === e || n.startsWith(`${e}/`) ? [`${r}${n.slice(e.length)}`] : [];
}
function T(n) {
  return X.flatMap(([e, r]) => [...R(n, e, r), ...R(n, r, e)]);
}
function G(n, e) {
  return e === "darwin"
    ? [n.replace(/^\/private(?=\/(?:tmp|var|etc)(?:\/|$))/i, "")].filter((r) => r !== n)
    : e === "linux"
      ? C(T(n).flatMap((r) => [r, ...T(r)]))
      : [];
}
function xvi(n, e) {
  let r = f(e.platform),
    t = k(n, e);
  if (t === void 0 || !r.isAbsolute(t)) return [];
  let i = _(t, e, r).flatMap((o) => [o, ...G(o, e.platform)]),
    a = v(e.platform),
    c = r.normalize(p(n.trim(), r)),
    d = i.flatMap((o) => b(o, e, r)),
    s = e.copyOf;
  return C([
    ...[...d, ...(r === u ? [] : i)]
      .flatMap((o) =>
        [o, a(o)].flatMap((l) =>
          e.platform === "darwin" ? [l, l.normalize("NFC"), l.normalize("NFD")] : [l],
        ),
      )
      .filter((o) => o !== c),
    ...(s === void 0
      ? []
      : i
          .flatMap((o) => b(o, { ...e, mirroredDir: e.workingDir, homeDir: void 0 }, r))
          .map((o) => f(s.platform).join(s.workingDir, o.slice(2)))
          .flatMap((o) => [o, ...xvi(o, s)])),
  ]);
}
function Kel(n, e) {
  let r = f(e.platform),
    t = p(n.trim(), r);
  if (!r.isAbsolute(t)) return;
  let i =
      r === u
        ? t
            .replace(/^[\\/]{2}[?.][\\/]UNC[\\/]/i, "\\\\")
            .replace(/^[\\/]{2}[?.][\\/](?=[a-z]:)/i, "")
        : t,
    a = i.split(r === u ? /[\\/]/ : "/"),
    c = r === u && /^[\\/]{2}[?.][\\/]/.test(i) ? 3 : 0,
    d = a.slice(c).findIndex((I) => /[*?[{]/.test(I)),
    s = d === -1 ? -1 : d + c,
    l = (s === -1 ? a : a.slice(0, s)).join(r.sep) || r.sep;
  return {
    root: r === u && /^[a-z]:$/i.test(l) ? `${l}${r.sep}` : l,
    rest: s === -1 ? "" : a.slice(s).join("/"),
  };
}
function v(n) {
  return n === "win32"
    ? (e) => e.toUpperCase().toLowerCase()
    : n === "darwin"
      ? (e) => LE(e.normalize("NFC"))
      : (e) => e;
}
var V = /^\/dev\/(?:fd|stdin|stdout|stderr)(?=\/|$)/,
  Y = /^\/proc\/(?:self|thread-self|\d+)\/(?:task\/\d+\/)?(?:cwd|root|fd|exe|map_files)(?=\/|$)/;
function Vel(n, e) {
  let r = k(n, e);
  if (e.platform !== "win32") {
    if (r === void 0) return "home_unknown";
    if (H(r, m)) return "too_long";
    return _(r, e, m).some((l) => V.test(l) || (e.platform !== "darwin" && Y.test(l)))
      ? "magic_link"
      : void 0;
  }
  let t = p(n.trim(), u),
    i = g(t);
  if (!u.isAbsolute(t) && i !== void 0 && i !== g(e.workingDir)) return "other_drive_relative";
  if (r === void 0) return "home_unknown";
  let a = u.normalize(t);
  if (/^\\\\[?.]\\(?![a-z]:\\|UNC\\)/i.test(a) || C1(a)) return "nt_device_namespace";
  let c = a.replace(/^\\\\[?.]\\UNC\\/i, "\\\\").replace(/^\\\\[?.]\\(?=[a-z]:)/i, ""),
    d = /^\\\\[^\\]+\\[^\\]+\$(?=\\|$)/.exec(c)?.[0];
  if (
    d !== void 0 &&
    ![e.workingDir, e.homeDir].some(
      (l) => l !== void 0 && os(u.normalize(l)).startsWith(`${os(d)}\\`),
    )
  )
    return "administrative_share";
  let s = c.replace(/^\\\\/, "");
  if (s.includes(":", /^[a-z]:/i.test(s) ? 2 : 0)) return "colon_past_drive_position";
  if (s.split("\\").some((l) => SI(l) && !/^[^. ]+\./.test(l))) return "dos_device_name";
  let o = Jno(s.replace(/~(?=\d)/g, "-"));
  return o === void 0 ||
    o === "device_path_prefix" ||
    o === "unc_or_webdav_form" ||
    o === "tilde_digit" ||
    o === "dos_device_suffix"
    ? void 0
    : o;
}
var qel = {
  nt_device_namespace: "an NT device-namespace path",
  colon_past_drive_position: "a name with an alternate-data-stream colon",
  trailing_dot_or_whitespace: "a name ending in a dot or whitespace",
  dot_run_segment: "a path with a segment of three or more dots",
  other_drive_relative: "a path relative to another drive's current directory",
  administrative_share: "a path through a hidden or administrative share",
  dos_device_name: "a path that names a DOS device",
  magic_link: "a path through an open file descriptor or a process's /proc link",
  too_long: "a path too long for a Mac or Linux machine to open",
  home_unknown: "a path from the machine's home folder, which this session does not know",
};
export {
  QQe,
  _cr,
  Wel,
  Fms,
  Gel,
  Rvi,
  $ms,
  Scr,
  zel,
  xvi,
  Kel,
  Vel,
  qel,
  Bjn,
  Ums,
  Rwo,
  Bms,
  Yel,
  Xel,
  xwo,
  jjn,
  Jel,
};
