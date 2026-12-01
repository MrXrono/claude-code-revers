// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Pas } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { wUe, lut } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Np } from "/$bunfs/root/chunk-z48wzrc7.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { posix as W } from "path";
function mZ(n) {
  let e = n.length;
  for (;;) {
    let o = e;
    while (o > 0 && n[o - 1] === " ") o--;
    let l = n.slice(0, o);
    if (l === "." || l === "..") return l;
    let r = o;
    while (r > 0 && n[r - 1] === ".") r--;
    if (r === e) return l;
    e = r;
  }
}
function Lkd(n) {
  if (/^\\(?:\\\?|\?\?)\\/.test(n)) return n;
  let e =
    /^(?:[\\/]{2,}[?.](?=[\\/])|[\\/]\?\?(?=[\\/])|[\\/]{2,}[^\\/]*(?:[\\/]+[^\\/]+)?|[a-z]:(?=[\\/]))/i.exec(
      n,
    )?.[0] ?? "";
  if (e === "" && !/^[\\/]/.test(n)) return n;
  let o = [],
    l = !1;
  for (let a of n.slice(e.length).split(/[\\/]+/)) {
    if (a === "") continue;
    let u = mZ(a);
    if (((l ||= u !== a || u === "." || u === ".."), u === "..")) o.pop();
    else if (u !== "" && u !== ".") o.push(u);
  }
  if (!l) return n;
  let r = n.includes("\\") ? "\\" : "/";
  return `${e}${r}${o.join(r)}`;
}
var y = "unread",
  Hkd = "served-mount-table-unreadable",
  X = /^\/mnt\/([a-z])(?=\/|$)/i,
  U = /^([a-z]):(?:[\\/](.*))?$/is,
  Y = /^(?:[\\/]{2}[?.]|[\\/]\?\?)[\\/](?:(UNC[\\/])(?=[^\\/])|(?=[a-z]:))/i,
  z =
    /(?:^|[,;])aname=drvfsa?;(?:[^,;]*;)*path=(?:(?:[\\/]{2}[?.]|[\\/]\?\?)[\\/])?([a-z]):([^,;]*)(?=[,;]|$)/i,
  G = new Set(["drvfs", "cifs", "smb3", "smbfs", "ntfs", "ntfs3", "fuseblk", "vfat", "exfat"]),
  F = /(?:^|[,;])aname=drvfsa?(?=[,;]|$)/i,
  J = /^(?:\\\\|\/\/)[^\\/]/,
  Q = /^(?:\\\\|\/\/|UNC\\)[^\\/]+[\\/]+[a-z]\$(?:[\\/](.*))?$/is,
  B = /^(?:\\\\|\/\/|UNC\\)([^\\/]+)[\\/]+([^\\/]+)(?:[\\/](.*))?$/is,
  Z = /(?:^|,)prefixpath=([^,]*)/,
  nn =
    /(?:^|[,;])aname=drvfsa?;(?:[^,;]*;)*path=((?:\\\\|\/\/|UNC\\|[\\/]\?\?[\\/])[^,;]*)(?=[,;]|$)/i,
  en =
    /^\d+ \d+ \d+:\d+ ([^ ]+) ([^ ]+) (r[ow])(?:,[^ ]*)?(?: [^ ]+)*? - ([^ ]+) ([^ ]*) ((r[ow])(?:,.*)?)$/s,
  tn = 2000,
  f = se({ read: void 0, readAt: 0, lastListed: void 0 }, (n) => {
    (n.read = void 0), (n.readAt = 0), (n.lastListed = void 0);
  });
function mrn() {
  if (E() !== "wsl") return [];
  let n = w();
  return n === "unreadable" ? [] : n.secondRootMounts;
}
var on = "/mnt/wslg/distro";
function hrn() {
  let n = mrn().map((e) => e.mountPoint);
  return (Hdo() ? C([...n, on]) : n).toSorted((e, o) => o.length - e.length);
}
function cHa(n) {
  let e = hrn();
  if (e.length === 0) return;
  let o = W.normalize(n),
    l = e.find((r) => lut(o, r));
  return l && (o.slice(l.length) || "/");
}
function Hdo() {
  if (E() !== "wsl") return !1;
  let n = w();
  return n === "unreadable" || n.malformedLineNumber !== void 0;
}
function rn(n) {
  let e = n.split(`
`),
    o = e.map(an),
    l = o.findIndex((s, c) => e[c] !== "" && (s === void 0 || dn(s))),
    r = o.map((s) => (s === void 0 ? _ : un(s))),
    u = r
      .flatMap((s, c) => s.otherWindowsMounts.map((p) => [p.mountPoint, e[c]]))
      .reduce((s, [c, p]) => {
        let R = s.get(c);
        if (R === void 0) s.set(c, [p]);
        else R.push(p);
        return s;
      }, new Map());
  return {
    driveMounts: q(r.flatMap((s) => s.drives)).toSorted(
      (s, c) => c.mountPoint.length - s.mountPoint.length,
    ),
    otherWindowsMounts: [
      ...new Map(
        r.flatMap((s) => s.otherWindowsMounts).map((s) => [`${s.mountPoint}\x00${s.within}`, s]),
      ).values(),
    ].toSorted((s, c) => c.mountPoint.length - s.mountPoint.length),
    otherWindowsVolumes: r.flatMap((s) => s.otherWindowsVolumes),
    otherWindowsMountLines: new Map(
      [...u].map(([s, c]) => [
        s,
        c.join(`
`),
      ]),
    ),
    secondRootMountCandidates: sn(o.filter((s) => s !== void 0)),
    malformedLineNumber: l === -1 ? void 0 : l + 1,
  };
}
function sn(n) {
  let e = new Set(n.filter((r) => r.mountPoint === "/").map((r) => r.fstype));
  return [
    ...n
      .filter((r) => e.has(r.fstype) && r.mountPoint !== "/" && W.isAbsolute(r.mountPoint))
      .reduce((r, { mountPoint: a, readOnly: u }) => r.set(a, u && (r.get(a) ?? !0)), new Map()),
  ].map(([r, a]) => ({ mountPoint: r, readOnly: a }));
}
function ln(n) {
  if (n.length === 0) return [];
  let e = re(),
    o = e.statSync("/");
  return n.filter(({ mountPoint: l }) => {
    try {
      let r = e.statSync(l);
      return o.dev === r.dev && o.ino === r.ino;
    } catch (r) {
      let a = b(r);
      if (a === "ENOENT" || a === "ENOTDIR") return !1;
      return (
        t(`[wsl] Could not look at ${l} (${a ?? d(r)}): taken for a second mount of the root disk`),
        !0
      );
    }
  });
}
function an(n) {
  let e = en.exec(n);
  if (e === null) return;
  let o = L(e, 1),
    l = L(e, 2),
    r = L(e, 4),
    a = L(e, 5),
    u = L(e, 6),
    s = e[3],
    c = e[7];
  return {
    root: wUe(o).replace(/\/\/deleted$/, ""),
    mountPoint: wn(W.normalize(wUe(l))),
    readOnly: s === "ro" || c === "ro",
    fstype: r,
    source: j(wUe(a)),
    options: u,
  };
}
function dn({ fstype: n, source: e, options: o }) {
  return (
    n === "9p" &&
    (o.split(",trans=").length !== 2 ||
      o.split(/aname=/i).length > 2 ||
      o.split(/path=/i).length > 2 ||
      (U.test(e) && F.test(o) && !z.test(o)))
  );
}
var _ = { drives: [], otherWindowsMounts: [], otherWindowsVolumes: [] };
function un({ root: n, mountPoint: e, fstype: o, source: l, options: r }) {
  if (!W.isAbsolute(e)) return _;
  let a = g(n),
    u = U.exec(l),
    s = z.exec(r);
  if ((u ?? s) === null) {
    if (!mn(o, l, r)) return _;
    let S = /\\[0-7]{3}/.test(r) ? [r, wUe(r)] : [r],
      v = C(
        S.flatMap((m) => {
          let h = j(nn.exec(m)?.[1] ?? l),
            P = Z.exec(m)?.[1];
          return P === void 0 || P === "" ? [h] : [h, `${h}/${P}`];
        }),
      );
    return {
      drives: [],
      otherWindowsMounts: v.flatMap((m) => cn(m, a)).map((m) => ({ mountPoint: e, within: m })),
      otherWindowsVolumes: v.flatMap((m) => fn(m, a)).map((m) => ({ mountPoint: e, ...m })),
    };
  }
  let p = s?.[2] ?? "";
  return {
    drives: [
      ...(u === null ? [] : [[L(u, 1), u[2] ?? ""]]),
      ...(s === null ? [] : [[L(s, 1), p]]),
      ...(u === null && s !== null && /\\[0-7]{3}/.test(p) ? [[L(s, 1), wUe(p)]] : []),
    ].flatMap(([S, v]) => {
      let m = g(v);
      return C(x(a, m).flatMap((h) => [h.join("/"), ...T(h)])).map((h) => ({
        mountPoint: e,
        letter: S.toLowerCase(),
        within: h,
      }));
    }),
    otherWindowsMounts: [],
    otherWindowsVolumes: [],
  };
}
function k(n, e) {
  return e.length > 0 && e.every((o, l) => Np(o) === Np(n[l] ?? "")) ? [n, n.slice(e.length)] : [n];
}
function x(n, e) {
  return k(n, e).map((o) => [...e, ...o]);
}
function cn(n, e) {
  let o = g(B.exec(n)?.[3] ?? "");
  return [...(Q.test(n) ? x(e, o) : []), ...k(e, o), []].flatMap(T);
}
function fn(n, e) {
  let [, o, l, r] = B.exec(n) ?? [],
    a = /^([a-z])\$$/i.exec(l ?? "")?.[1]?.toLowerCase(),
    u =
      o === void 0 || l === void 0
        ? [{ volume: n.startsWith("/dev/") ? n : y }]
        : [
            { volume: `//${Np(o)}/${Np(l)}` },
            ...(a === void 0 ? [] : [{ volume: D(a), letter: a }]),
          ];
  return C(
    [...x(e, g(r ?? "")), ...(u.some(({ volume: s }) => s === y) ? [[]] : [])].flatMap(T),
  ).flatMap((s) => u.map((c) => ({ ...c, within: s })));
}
function j(n) {
  return n.replace(Y, (e, o) => (o === void 0 ? "" : "//"));
}
function D(n) {
  return `drive:${n.toLowerCase()}`;
}
function T(n) {
  let e = n.map((o) => mZ(qe(o, ":"))).filter((o) => o !== "");
  return C([n, e].map((o) => W.normalize(`/${o.join("/")}`).slice(1)));
}
function mn(n, e, o) {
  return G.has(n) || n.startsWith("fuseblk.") || F.test(o) || J.test(e);
}
function $Et(n) {
  if (E() !== "wsl") return [];
  let e = X.exec(n),
    o = Np(n),
    l = g(n),
    r = [
      ...H().filter((a) => V(a.mountPoint, o)),
      ...(e === null ? [] : [{ mountPoint: e[0], letter: L(e, 1).toLowerCase(), within: "" }]),
    ];
  return q(r).map((a) => ({ ...a, beneath: N(a, l) }));
}
function u0n(n) {
  if (E() !== "wsl" || n === "") return [];
  let e = Np(n === "/" ? "/" : `${n.replace(/\/+$/, "")}/`);
  return H().filter((o) => Np(o.mountPoint).startsWith(e));
}
function YQr(n) {
  if (E() !== "wsl") return [];
  let e = w();
  if (e === "unreadable") return [];
  let o = Np(n),
    l = g(n);
  return e.otherWindowsMounts
    .filter((r) => V(r.mountPoint, o))
    .map((r) => ({ mountPoint: r.mountPoint, beneath: N(r, l) }));
}
function M(n) {
  if (E() !== "wsl") return [];
  let e = w(),
    o = Np(n),
    l = g(n);
  return [
    ...$Et(n).flatMap((r) => [
      { volume: D(r.letter), beneath: r.beneath },
      { volume: I(r.mountPoint), beneath: r.beneath },
    ]),
    ...YQr(n).map((r) => ({ volume: I(r.mountPoint), beneath: r.beneath })),
    ...(e === "unreadable" ? [] : e.otherWindowsVolumes)
      .filter((r) => V(r.mountPoint, o))
      .map((r) => ({ volume: r.volume, beneath: N(r, l) })),
  ];
}
function uHa(n, e) {
  let o = E() === "wsl" ? w() : "unreadable";
  if (o === "unreadable") return !1;
  let l = new Set(M(n).map((a) => a.volume)),
    r = [
      ...o.driveMounts.map(({ mountPoint: a, letter: u }) => ({
        mountPoint: a,
        volume: D(u),
        letter: u,
        namesDrive: !0,
      })),
      ...o.otherWindowsVolumes.map((a) => ({ ...a, namesDrive: !1 })),
    ].flatMap((a) =>
      a.letter === void 0 ? [a] : [a, { ...a, mountPoint: `/mnt/${a.letter}`, namesDrive: !0 }],
    );
  return [...l]
    .filter((a) => a !== y)
    .some((a) => {
      let u = r.filter((s) => s.volume === a);
      return (
        new Set(u.map((s) => Np(s.mountPoint))).size > 1 &&
        (e === "all" || u.some((s) => !s.namesDrive))
      );
    });
}
function Nkd(n) {
  let e = E() === "wsl" ? w() : "unreadable";
  return e !== "unreadable" && e.otherWindowsVolumes.some((o) => o.volume === y) && M(n).length > 0;
}
function I(n) {
  return `at:${Np(n)}`;
}
function V(n, e) {
  return lut(e, Np(n));
}
function N(n, e) {
  return [...g(n.within), ...e.slice(g(n.mountPoint).length)].join("/");
}
function Fkd(n) {
  if (E() !== "wsl") return;
  let e = w();
  return e === "unreadable" ? void 0 : e.otherWindowsMountLines.get(n);
}
function hri(n) {
  if (E() !== "wsl" || n === "") return [];
  let e = w();
  if (e === "unreadable") return [];
  let o = Np(n === "/" ? "/" : `${n.replace(/\/+$/, "")}/`);
  return e.otherWindowsMounts.filter((l) => Np(l.mountPoint).startsWith(o));
}
function H() {
  if (E() !== "wsl") return [];
  let n = w();
  return n === "unreadable" ? [] : n.driveMounts;
}
function w() {
  if (f.read === void 0 || Date.now() - f.readAt > tn) {
    let n = gn();
    (f.read = n === "unreadable" && f.read !== void 0 ? f.read : n), (f.readAt = Date.now());
  }
  return f.read;
}
function gn() {
  try {
    let {
      driveMounts: n,
      otherWindowsMounts: e,
      otherWindowsVolumes: o,
      otherWindowsMountLines: l,
      secondRootMountCandidates: r,
      malformedLineNumber: a,
    } = rn(re().readFileSync("/proc/self/mountinfo", { encoding: "utf8" }));
    if (a !== void 0 && (typeof f.read !== "object" || f.read.malformedLineNumber !== a))
      i(
        new A(
          `[wsl] Line ${a} of /proc/self/mountinfo is not a whole line of that file (as when a line break in a folder's name splits an entry in two), repeats an option, or names a drive as its source but none in its drvfs options. It may belong to a Windows drive, so this machine serves no cloud session while the line is there.`,
          "[wsl] /proc/self/mountinfo holds a line that is not whole, repeats an option, or names a drive only as its source; no cloud session is served while it does",
        ),
      );
    let u =
        n.length === 0
          ? "(none named; /mnt/<letter> applies)"
          : n
              .map(
                (c) =>
                  `${c.letter.toUpperCase()}:${c.within === "" ? "" : `\\${c.within.replaceAll("/", "\\")}`} at ${c.mountPoint}`,
              )
              .join(", "),
      s =
        e.length === 0
          ? u
          : `${u}; Windows mounts that name no drive: ${e.map((c) => (c.within === "" ? c.mountPoint : `${c.mountPoint} (or from ${c.within.replaceAll("/", "\\")})`)).join(", ")}`;
    if (s !== f.lastListed)
      (f.lastListed = s), t(`[wsl] Windows drives in /proc/self/mountinfo: ${s}`);
    return {
      driveMounts: n,
      otherWindowsMounts: e,
      otherWindowsVolumes: o,
      otherWindowsMountLines: l,
      secondRootMounts: ln(r),
      malformedLineNumber: a,
    };
  } catch (n) {
    let e = b(n) ?? d(n);
    if (f.read === void 0)
      i(
        new A(
          `[wsl] Could not read /proc/self/mountinfo (${e}): this machine's Windows drives cannot be located, so it serves no cloud session until a retry succeeds (retried automatically).`,
          "[wsl] Could not read /proc/self/mountinfo; no cloud session is served until a retry succeeds",
        ),
      );
    else t(`[wsl] Could not read /proc/self/mountinfo (${e})`);
    return ((f.lastListed = void 0), "unreadable");
  }
}
function q(n) {
  let e = new Set();
  return n.filter((o) => {
    let l = `${o.mountPoint}\x00${o.letter}\x00${o.within}`;
    if (e.has(l)) return !1;
    return (e.add(l), !0);
  });
}
function g(n) {
  return n.split(/[\\/]+/).filter(Boolean);
}
function wn(n) {
  return n.length > 1 && n.endsWith("/") ? n.slice(0, -1) : n;
}
import { posix as O } from "path";
function w7o(n, e) {
  return K(M(O.normalize(n)), e);
}
function f0n(n, e) {
  if (E() !== "wsl") return !1;
  let o = M(O.normalize(n));
  return o.length > 0 && p0n(e).some((l) => K(o, l).length > 0);
}
function p0n(n) {
  let e = O.normalize(n);
  return C([n, ...[...u0n(e), ...hri(e)].map((o) => o.mountPoint)]);
}
function K(n, e) {
  return M(O.normalize(e)).flatMap((o) =>
    n.flatMap((l) =>
      o.volume === l.volume || [o.volume, l.volume].includes(y) ? Pas(o.beneath, l.beneath) : [],
    ),
  );
}
export { mZ, Lkd, Hkd, mrn, hrn, cHa, Hdo, $Et, u0n, YQr, uHa, Nkd, Fkd, hri, w7o, f0n, p0n };
