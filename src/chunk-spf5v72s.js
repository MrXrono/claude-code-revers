// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ho, Po, fX } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i1t } from "/$bunfs/root/chunk-bshgsv3r.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { createHash as J, randomBytes as x } from "crypto";
import {
  constants as S,
  lstatSync as Y,
  mkdirSync as B,
  readFileSync as G,
  rmSync as Z,
  writeFileSync as Q,
} from "fs";
import {
  chmod as k,
  lstat as m,
  lutimes as tt,
  mkdir as p,
  open as et,
  readdir as g,
  readFile as C,
  rm as T,
  utimes as nt,
} from "fs/promises";
import { connect as rt } from "net";
import { basename as it, dirname as I, join as r, resolve as st } from "path";
import { readFile as D } from "fs/promises";
var l = 65534,
  V = new Set([
    "/",
    "/dev",
    "/dev/shm",
    "/run",
    "/run/user",
    "/tmp",
    "/var",
    "/var/tmp",
    "/var/run",
    "/home",
    "/var/home",
    "/root",
    "/var/roothome",
    "/mnt",
    "/mnt/wslg",
  ]);
function zXl() {
  return V;
}
async function N() {
  try {
    return _(await D("/proc/self/uid_map", "utf8"));
  } catch {
    return;
  }
}
function _(t) {
  let e = [];
  for (let n of t.split(`
`)) {
    if (n.trim() === "") continue;
    let o = n.trim().split(/\s+/),
      i = Number(o[0]),
      a = Number(o[1]),
      u = Number(o[2]);
    if (
      o.length !== 3 ||
      !Number.isSafeInteger(i) ||
      i < 0 ||
      !Number.isSafeInteger(a) ||
      a < 0 ||
      !Number.isSafeInteger(u) ||
      u <= 0
    )
      return;
    e.push({ innerStart: i, hostStart: a, count: u });
  }
  return e;
}
function h(t) {
  return t.length === 1 && L(t, 0).innerStart === 0 && L(t, 0).count >= 4294967295;
}
async function y() {
  try {
    return R(await D("/proc/sys/kernel/overflowuid", "utf8"));
  } catch {
    return;
  }
}
function R(t) {
  let e = t.trim();
  if (!/^\d+$/.test(e)) return;
  let n = Number(e);
  return Number.isSafeInteger(n) ? n : void 0;
}
function z(t, e) {
  if (t.length === 0 || e === void 0) return;
  return t.some((o) => e >= o.innerStart && e < o.innerStart + o.count) ? void 0 : e;
}
async function KXl() {
  let t = process.getuid?.(),
    e = await N();
  if (e === void 0) {
    let n = (await y()) ?? l;
    return t === n
      ? { unmappedOwnerUid: void 0, uidCollapses: !0, rootUidAmbiguous: n === 0 }
      : void 0;
  }
  if (h(e)) return;
  return X(e, t);
}
async function X(t, e) {
  let n = await y(),
    o = n ?? l;
  return {
    unmappedOwnerUid: z(t, n),
    uidCollapses: t.length === 0 || (e !== void 0 && e === o),
    rootUidAmbiguous: n === 0,
  };
}
async function zWo() {
  let t = process.getuid?.();
  if (t === void 0) return;
  let e = await N();
  if (e === void 0) return;
  if (h(e)) return t;
  let n = (await y()) ?? l;
  if (e.length === 0 || t === n) return;
  if (((a) => e.some((u) => a >= u.innerStart && a < u.innerStart + u.count))(n)) return t;
  let i = e.find((a) => t >= a.innerStart && t < a.innerStart + a.count);
  return i === void 0 ? void 0 : i.hostStart + (t - i.innerStart);
}
function Lqs() {
  return ((i1t.uidsCollapse ??= H(re())), i1t.uidsCollapse);
}
function H(t) {
  let e = process.getuid?.(),
    n;
  try {
    let a = t.readFileSync("/proc/self/uid_map", { encoding: "utf8" });
    n = _(a);
  } catch {
    n = void 0;
  }
  let o;
  try {
    let u = t.readFileSync("/proc/sys/kernel/overflowuid", { encoding: "utf8" });
    o = R(u);
  } catch {
    o = void 0;
  }
  let i = o ?? l;
  if (n === void 0) return e === i;
  if (h(n)) return !1;
  return n.length === 0 || (e !== void 0 && e === i);
}
function c(t) {
  return t === void 0 ? r(ot(), "daemon") : r(t, "daemon");
}
function at() {
  return J("sha256").update(st(ot())).digest("hex").slice(0, 8);
}
function NGe() {
  let t = process.getuid?.() ?? 0,
    e = s.TERMUX_VERSION && s.PREFIX ? r(s.PREFIX, "tmp") : "/tmp";
  return r(e, `cc-daemon-${t}`, at());
}
var ct = /^[a-f0-9]{16}$/;
function Afa(t) {
  return r(c(t), "pipe.key");
}
var ut = Io(
  () => {
    let t = Afa();
    for (let e = 0; e < 8; e++) {
      let n;
      try {
        let i = Y(t);
        if (!i.isFile() || i.size > 4096) {
          try {
            Z(t, { recursive: !0, force: !0 });
          } catch {}
          n = "invalid";
        } else n = G(t, "utf8").trim();
      } catch (i) {
        if (!q(i)) throw i;
      }
      if (n !== void 0) {
        if (ct.test(n)) return n;
        if (n === "" && e < 3) continue;
        let i = x(8).toString("hex");
        return (fX(t, i, 384), i);
      }
      let o = x(8).toString("hex");
      B(c(), { recursive: !0, mode: 448 });
      try {
        return (Q(t, o, { flag: "wx", mode: 384 }), o);
      } catch (i) {
        if (b(i) !== "EEXIST") throw i;
      }
    }
    throw Error("daemon pipe.key is not a valid nonce");
  },
  () => ot(),
);
function v(t) {
  return `\\\\.\\pipe\\cc-daemon-${ut()}-${t}`;
}
function G0(t) {
  return t.replace(/cc-daemon-[0-9a-f]{16}/g, "cc-daemon-*");
}
function _Zn(t) {
  if (t instanceof Error) {
    if (((t.message = G0(t.message)), typeof t.stack === "string")) t.stack = G0(t.stack);
  }
  return t;
}
function azr(t) {
  return r(c(t), "control.key");
}
async function VXl() {
  let t = azr();
  try {
    let n = await m(t);
    if (n.isFile() && n.size <= 4096) {
      let o = (await C(t, "utf8")).trim();
      if (o) return o;
    } else await T(t, { recursive: !0, force: !0 }).catch(() => {});
  } catch (n) {
    if (!q(n)) throw n;
  }
  let e = x(16).toString("hex");
  return (await p(c(), { recursive: !0, mode: 448 }), await Po(t, e, 384), e);
}
async function Ixe() {
  try {
    let t = await m(azr());
    if (!t.isFile() || t.size > 4096) return;
    return (await C(azr(), "utf8")).trim() || void 0;
  } catch {
    return;
  }
}
async function qXl() {
  let t = c();
  if (E() === "windows") {
    await p(t, { recursive: !0 }), await k(t, 448).catch(() => {});
    return;
  }
  await p(t, { recursive: !0, mode: 448 }), P();
  let e = process.getuid?.(),
    n = await m(t);
  if (e !== void 0 && n.uid !== e)
    throw Error(`refusing to use daemon dir: ${t} is owned by uid ${n.uid}`);
  if ((n.mode & 511) !== 448) await k(t, 448);
}
var dt = "bot_protected_tengu_greedy_river";
function d() {
  return Ir(dt, !0);
}
async function KWo() {
  if (E() === "windows") return;
  let t = NGe(),
    e = I(t);
  if (!d()) {
    await p(t, { recursive: !0, mode: 448 }), await F(t), await w([e, t]);
    return;
  }
  await O(e), await O(t), await F(t);
}
async function F(t) {
  let e = new Date();
  await (d() ? tt : nt)(t, e, e).catch(() => {});
}
async function O(t) {
  await p(t, { recursive: !0, mode: 448 }).catch((e) => {
    if (b(e) !== "EEXIST" || !d()) throw e;
  }),
    await w([t]);
}
var VWo = "ENOTOWNED";
async function w(t) {
  let e = process.getuid?.();
  P();
  for (let n of t) {
    let o = await m(n);
    if (e !== void 0 && o.uid !== e)
      throw Object.assign(Error(`refusing to bind: ${n} is owned by uid ${o.uid}`), { code: VWo });
    if (!o.isDirectory() && d())
      throw Object.assign(
        new A(
          `refusing to use ${n}: it is a link or a file, not a folder. Delete it with rm (not rm -r) and try again.`,
          "refusing to bind: a socket path is a link or file, not a folder",
        ),
        { code: VWo },
      );
    if ((o.mode & 511) !== 448) {
      if (!d()) {
        await k(n, 448);
        continue;
      }
      let i = await et(n, S.O_RDONLY | S.O_DIRECTORY | S.O_NOFOLLOW | Ho).catch((a) => {
        if (!["EACCES", "ENOTDIR", "ELOOP"].includes(b(a) ?? "")) throw a;
        throw Object.assign(
          new A(
            `refusing to use ${n}: could not open it to set its mode. Delete it and try again.`,
            "refusing to bind: could not open a socket folder to set its mode",
          ),
          { code: VWo },
        );
      });
      await i.chmod(448).finally(() => i.close());
    }
  }
}
var Cfa =
  "refusing to use the daemon socket: this process runs in a user namespace without a uid mapping, so directory and peer ownership cannot be verified (start it with a mapping, e.g. unshare -Ur)";
function P() {
  if (Lqs()) throw Object.assign(Error(Cfa), { code: VWo });
}
async function YXl(t) {
  if (E() === "windows") {
    await p(t, { recursive: !0 }).catch(() => {});
    return;
  }
  await KWo();
  let e = [dJt(), dzr()];
  for (let n of e) await O(n);
  if (!e.includes(t)) {
    if (
      await p(t, { recursive: !0, mode: 448 }).then(
        () => !0,
        (o) => b(o) === "EEXIST" && d(),
      )
    )
      await w([t]);
  }
}
async function XXl() {
  if (E() === "windows" || !d()) return;
  for (let t of [dJt(), dzr(), Mxe()])
    await w([t]).catch((e) => {
      if (!q(e)) throw e;
    });
}
function ft(t) {
  return /^[0-9a-f]{8}$/.test(t) || !1;
}
async function JXl(t) {
  if (E() === "windows") return;
  let e = NGe(),
    n = I(e),
    o = it(e),
    i = d();
  if (await Hqs(n)) return;
  await g(n, { withFileTypes: !0 })
    .then(async (a) => {
      for (let u of a) {
        if (!u.isDirectory() || u.name === o || (i && !ft(u.name))) continue;
        let f = r(n, u.name);
        if (!(await pt(r(f, "control.sock")))) continue;
        let U = await m(f).catch(() => null);
        if (!U || Date.now() - U.mtimeMs < 1e4) continue;
        let j = await g(r(f, "rv")).catch(() => []),
          K = await g(r(f, "pty")).catch(() => []),
          W = await g(r(f, "spare")).catch(() => []);
        if (j.length || K.length || W.length) continue;
        if (i) {
          await t(f).catch(() => {});
          continue;
        }
        await T(f, { recursive: !0, force: !0 }).catch(() => {});
      }
    })
    .catch(() => {});
}
async function Hqs(t) {
  if (E() === "windows" || !d()) return !1;
  let e = await m(t).catch(() => null);
  return e === null || !e.isDirectory() || e.uid !== process.getuid?.();
}
async function iJt(t) {
  return (await Hqs(t)) ? [] : g(t).catch(() => []);
}
function qWo(t) {
  return t === "ENOENT" || t === "ECONNREFUSED" || t === "ENOTSOCK";
}
function pt(t) {
  let e,
    n = new Promise((i) => {
      e = i;
    }),
    o = rt(t);
  return (
    o.setTimeout(1000, () => {
      o.destroy(), e(!1);
    }),
    o.on("error", (i) => {
      e(qWo(b(i)));
    }),
    o.once("connect", () => {
      o.end(`{"op":"ping"}
`),
        e(!1);
    }),
    n
  );
}
function CYe(t) {
  return r(c(t), "dispatch");
}
function Rfa() {
  return r(c(), "dispatch", "rejected");
}
function Vhe(t) {
  return r(c(t), "roster.json");
}
var lzr = "attach-journal";
function RYe() {
  return r(c(), lzr);
}
function dzr() {
  return r(NGe(), "rv");
}
function BCn(t) {
  return r(c(t), "auth");
}
function jCn(t) {
  return r(BCn(), `${t}.json`);
}
function YWo() {
  return r(c(), "host-managed");
}
function FGe(t) {
  return r(YWo(), t);
}
function aJt() {
  return r(c(), "gateway-routed");
}
function lJt(t) {
  return r(aJt(), t);
}
function xfa() {
  return r(c(), "sign-in");
}
function czr(t) {
  return r(xfa(), t);
}
function Nqs() {
  return r(c(), "held-to-auto");
}
function Fqs(t) {
  return r(Nqs(), t);
}
function WCn(t) {
  return r(BCn(), `${t}.tokens.json`);
}
function XWo(t) {
  if (E() === "windows") return v(`rv-${t}`);
  return r(dzr(), `${t}.sock`);
}
function dJt() {
  return r(NGe(), "pty");
}
function xN(t) {
  if (E() === "windows") return v(`pty-${t}`);
  return r(dJt(), `${t}.sock`);
}
function Mxe() {
  return r(NGe(), "spare");
}
function QXl(t) {
  return r(Mxe(), `${t}.pty.sock`);
}
function ZXl(t) {
  return r(Mxe(), `${t}.claim.sock`);
}
function cJt() {
  return r(c(), "pty-pids");
}
function xYe(t) {
  return r(cJt(), `${t}.pid`);
}
function f$(t) {
  return M(t, "err");
}
function m3(t) {
  return M(t, "late");
}
function M(t, e) {
  if (E() === "windows") return r(cJt(), `${t.split("\\").pop()}.${e}`);
  return `${t}.${e}`;
}
function Dxe(t) {
  if (E() === "windows") return r(cJt(), `${t.split("\\").pop()}.exec-exit`);
  return `${t}.exec-exit`;
}
function GHe() {
  if (E() === "windows") return v("control");
  return (P(), r(NGe(), "control.sock"));
}
export {
  zXl,
  KXl,
  zWo,
  Lqs,
  NGe,
  Afa,
  G0,
  _Zn,
  azr,
  VXl,
  Ixe,
  qXl,
  KWo,
  VWo,
  Cfa,
  YXl,
  XXl,
  JXl,
  Hqs,
  iJt,
  qWo,
  CYe,
  Rfa,
  Vhe,
  lzr,
  RYe,
  dzr,
  BCn,
  jCn,
  YWo,
  FGe,
  aJt,
  lJt,
  xfa,
  czr,
  Nqs,
  Fqs,
  WCn,
  XWo,
  dJt,
  xN,
  Mxe,
  QXl,
  ZXl,
  cJt,
  xYe,
  f$,
  m3,
  Dxe,
  GHe,
};
