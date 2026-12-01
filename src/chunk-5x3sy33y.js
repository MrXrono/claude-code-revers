// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { y, te, Ao, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni, kI } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { aP } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { lo, hjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { tS } from "/$bunfs/root/chunk-16659z4r.js";
import { NL, eY, In, S, uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import {
  ENn,
  nd,
  tX,
  SAt,
  bWt,
  ZEe,
  Mci,
  lRd,
  bZo,
  vf,
  tP,
  IW,
  lUe,
  vWt,
  Uin,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { Vf, rae, bz } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Whe } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { ZZt, $id } from "/$bunfs/root/chunk-wevvc4bk.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { createHash as U } from "crypto";
import {
  lstat as m,
  open as X,
  readdir as M,
  realpath as P,
  stat as Y,
  unlink as L,
  writeFile as K,
} from "fs/promises";
import { basename as V, dirname as T, join as g, resolve as q } from "path";
var mwt = Whe,
  hwt = "x-download-token",
  I = "downloads",
  A7l = `/${I}`,
  C7l = /^[A-Za-z0-9_-]{43}$/,
  G = 128,
  R7l = "claude-ai-oauth",
  XHt = 5368709120,
  GXt = 524288000,
  xGr = 1000,
  Qca = 10;
function Zca(n) {
  if (!ENn(n) || n.length > G) return;
  return `/${mn().MCP_PROXY_PATH.replace("{server_id}", n).replace(/^\/+/, "")}/${I}`;
}
function x7l(n) {
  let e = Zca(n);
  return e === void 0 ? void 0 : `${mn().MCP_PROXY_URL}${e}`;
}
function P7l(n) {
  return tX(n) && n.id !== void 0 ? { via: "claude-ai", connectorId: n.id } : void 0;
}
function tqs(n) {
  return n.type === "http" &&
    n.url !== void 0 &&
    n.scope === "dynamic" &&
    !nd(n) &&
    !tS() &&
    qd.bridgeCarrier === void 0 &&
    rae(n.url) &&
    bz(n.url) !== null
    ? n.url
    : void 0;
}
function O7l(n) {
  return n.url !== void 0 && Vf(n.url);
}
var k = "tengu_piped_planet";
function Ute() {
  if (S(k, !1)) return ((x.for = NL()), !0);
  return Z();
}
var x = se({ for: void 0 }, (n) => {
  n.for = void 0;
});
function Z() {
  let { for: n } = x;
  if (n?.accountUuid === void 0) return !1;
  let { source: e } = In(k, !1);
  if (uh(e)) return ((x.for = void 0), !1);
  let o = NL();
  return o.accountUuid === n.accountUuid && o.organizationUuid === n.organizationUuid && eY();
}
var B = "tengu_jaunty_snowglobe";
function J() {
  return S(B, !1);
}
function zXt() {
  return Ute() || J();
}
function Jjo() {
  return (
    !zXt() &&
    [k, B].every((n) => {
      let { source: e } = In(n, !1);
      return e !== "disabled" && uh(e);
    })
  );
}
var F = se(new Map(), (n) => n.clear()),
  W = se({ begunOrFound: !1 }, (n) => {
    n.begunOrFound = !1;
  });
function BVd() {
  W.begunOrFound = !0;
}
function eua() {
  return W.begunOrFound;
}
function tua() {
  return F.size > 0;
}
var N = 4096;
async function _(n) {
  return P(n).catch(() => q(n));
}
var D = se(new Set(), (n) => n.clear());
function gwt(n) {
  if (typeof n !== "string") return !1;
  return IW(n) || D.has(n) || D.has(Ca(n) ?? n);
}
var Q = 32767;
function Qjo(n) {
  if (typeof n !== "string") return;
  if (lUe(n) === "desktop_browser") return bWt;
  if (n.length > Q) return gwt(n) ? "" : void 0;
  let e = n.split(/[\\/]/),
    o = -1,
    t = e.map((a) => (o += a.length + 1)),
    r = (a) => n.slice(0, t[a]),
    s = lRd() - 1,
    i = e.slice(0, -1).findIndex((a, c) => vWt(a) || (c === s && Mci(r(c))));
  if (i === -1) return gwt(n) ? "" : void 0;
  let d = r(i);
  if (d === ZEe() && SAt.test(n.slice(d.length + 1))) return r(i + 1);
  return i === e.length - 2 && bZo.test(sl(e)) ? void 0 : d;
}
async function nua(n) {
  if (D.has(n)) return !0;
  let e = IW(n),
    o = !1;
  try {
    let t = await P(n);
    (e ||= await Uin(t)), (o = await _Cn([t]));
  } catch (t) {
    let r = b(t);
    if (r === "EPERM" || r === "EACCES") {
      let s = Ao(re(), n);
      (e ||= !s.isCanonical || IW(s.resolvedPath)),
        (o = s.isCanonical && (await _Cn([s.resolvedPath])));
    } else e ||= r !== "ENOENT" && r !== "ENOTDIR";
  }
  if (e || o) D.add(n);
  return e || o;
}
async function _Cn(n) {
  return (
    await Promise.all(
      C(n).map((o) =>
        m(R(o)).then(
          () => !0,
          () => !1,
        ),
      ),
    )
  ).includes(!0);
}
var nn = 250,
  v = 10;
async function A(n) {
  for (let e = 0; e < v; e++) {
    let o = await ue(n, nn / v);
    if (o !== void 0) return o;
  }
  return;
}
var O = se(new Map(), (n) => n.clear());
async function nqs(n) {
  let e = lo(n);
  return e === null || (await hjt(e)) ? n : e;
}
var E = se(new Map(), (n) => n.clear());
async function oua(n) {
  let e = n.join("\x00"),
    o = E.get(e);
  if (o === void 0) (o = en(n).finally(() => E.delete(e))), E.set(e, o);
  let t = await A(o);
  return t === void 0 ? "unknown" : on([...n, ...t]);
}
async function en(n) {
  let e = C([...(await Promise.all(n.map((u) => nqs(u)))), ...n.map(ZZt)]),
    o = await Promise.all(C([...n, ...e]).map((u) => _(u))),
    t = C([...n, ...e, ...o].flatMap((u) => $id(u))),
    [r] = t;
  if (r === void 0) return e;
  let s = T(r),
    i = await _(s);
  if (![...n, ...e, ...o].some((u) => Bs(u, s, !0) || Bs(u, i, !0))) return [...e, ...t];
  let a = await M(s).catch((u) => {
      let l = b(u);
      if (l === "ENOENT" || l === "ENOTDIR") return [];
      throw u;
    }),
    c = await Promise.all(
      a.map((u) =>
        m(g(s, u, tP)).then(
          (l) => (l.isDirectory() || l.isSymbolicLink() ? "found" : "none"),
          (l) => {
            let w = b(l);
            return w === "ENOENT" || w === "ENOTDIR" ? "none" : "unknown";
          },
        ),
      ),
    ),
    f = a.find((u, l) => c[l] === "found"),
    p = f === void 0 ? a.filter((u, l) => c[l] === "unknown") : [f];
  return [...e, ...t, ...p.map((u) => g(s, u))];
}
async function on(n) {
  if (n.some((i) => IW(`${i}/.`))) return "found";
  if (n.some((i) => O.get(i)?.waitedInVain)) return "unknown";
  let e = [];
  for (let i of C(n)) {
    let d = O.get(i);
    if (d !== void 0) {
      e.push(d);
      continue;
    }
    let a = sn(i).finally(() => O.delete(i)),
      c = { check: a, waitedInVain: !1 };
    A(a).then((f) => {
      c.waitedInVain = f === void 0;
    }),
      O.set(i, c),
      e.push(c);
  }
  if (e.length === 0) return "none";
  let { promise: o, resolve: t } = Promise.withResolvers(),
    r = 0,
    s = !1;
  for (let { check: i } of e)
    i.then((d) => {
      if (d === "found") {
        t("found");
        return;
      }
      if (((s ||= d === "unknown"), ++r === e.length)) t(s ? "unknown" : "none");
    });
  return (await A(o)) ?? "unknown";
}
function R(n) {
  return g(T(n), `.${V(n)}.from.json`);
}
async function rua(n, e, o) {
  let t = T(n),
    r = R(n),
    s = y({
      connector: e.connectorName,
      size: e.size,
      sha256: e.sha256Hex,
      ...(e.offeredName !== void 0 && { offered_name: e.offeredName }),
    });
  if (
    !(
      (await Bbe(t, o)) &&
      (await L(r).then(
        () => !0,
        (d) => b(d) === "ENOENT",
      )) &&
      (await Bbe(t, o)) &&
      (await aP(r)
        .then(() => K(r, s, { flag: "wx", mode: 420 }))
        .then(
          () => !0,
          () => !1,
        ))
    )
  ) {
    let d = await Bbe(t, o);
    return d &&
      (await L(n).then(
        () => !0,
        (c) => b(c) === "ENOENT",
      ))
      ? { recorded: !1 }
      : { recorded: !1, leftBehind: { path: d ? n : void 0 } };
  }
  return (F.set(await _(n), e), D.add(n), { recorded: !0 });
}
async function Bbe(n, e) {
  let o = await m(n, { bigint: !0 }).catch(() => {
    return;
  });
  return (
    o !== void 0 &&
    o.isDirectory() &&
    !o.isSymbolicLink() &&
    (Ni(e.ino) || (o.dev === e.dev && o.ino === e.ino))
  );
}
async function j(n) {
  let e = await m(n, { bigint: !0 }).catch(() => {
    return;
  });
  if (e === void 0 || !e.isFile()) return;
  let o = await X(n, vf()).catch(() => {
      return;
    }),
    t = await o?.stat({ bigint: !0 }).catch(() => {
      return;
    });
  if (o === void 0 || t === void 0 || !t.isFile() || kI(e, t)) {
    await o?.close().catch(() => {});
    return;
  }
  return { handle: o, stats: t };
}
async function z(n) {
  let e = await j(R(n));
  if (e === void 0) return;
  let o;
  try {
    if (e.stats.size > BigInt(N)) return;
    let a = Buffer.alloc(N + 1),
      { bytesRead: c } = await e.handle.read(a, 0, a.length, 0);
    if (c > N) return;
    o = a.subarray(0, c).toString("utf8");
  } catch {
    return;
  } finally {
    await e.handle.close().catch(() => {});
  }
  let t;
  try {
    t = te(o);
  } catch {
    return;
  }
  if (!De(t)) return;
  let { connector: r, size: s, sha256: i, offered_name: d } = t;
  return typeof r === "string" &&
    r !== "" &&
    typeof s === "number" &&
    Number.isSafeInteger(s) &&
    s >= 0 &&
    s <= XHt &&
    typeof i === "string" &&
    /^[0-9a-f]{64}$/.test(i)
    ? { connectorName: r, size: s, sha256Hex: i, ...(typeof d === "string" && { offeredName: d }) }
    : void 0;
}
async function sua(n) {
  return IW(n) ? (F.get(n) ?? (await z(n))) : void 0;
}
var h = se(new Map(), (n) => n.clear()),
  tn = 64;
async function rn(n, e) {
  let o = await j(n);
  if (o === void 0) return;
  try {
    let { dev: t, ino: r, size: s, mtimeNs: i, ctimeNs: d } = o.stats;
    if (s !== BigInt(e)) return { size: Number(s), sha256Hex: void 0 };
    let a =
        Ni(r) || Date.now() * 1e6 - Number(i > d ? i : d) < 2000000000
          ? void 0
          : `${t}:${r}:${s}:${i}:${d}`,
      c = a === void 0 ? void 0 : h.get(a);
    if (c !== void 0) return { size: e, sha256Hex: c };
    let f = U("sha256"),
      p = Buffer.alloc(1048576);
    for (let l = 0; ; ) {
      let { bytesRead: w } = await o.handle.read(p, 0, p.length, l);
      if (w === 0) break;
      f.update(p.subarray(0, w)), (l += w);
    }
    let u = f.digest("hex");
    if (a !== void 0) {
      if (h.size >= tn) h.clear();
      h.set(a, u);
    }
    return { size: e, sha256Hex: u };
  } catch {
    return;
  } finally {
    await o.handle.close().catch(() => {});
  }
}
async function oqs(n) {
  if (!IW(n)) return;
  let e = F.get(await _(n)) ?? (await z(n));
  if (e === void 0) return;
  let o = await rn(n, e.size);
  if (o === void 0) return;
  return {
    connectorName: e.connectorName,
    sha256Hex: e.sha256Hex,
    changed: o.size !== e.size || o.sha256Hex !== e.sha256Hex,
  };
}
async function sn(n) {
  let e = await P(n).catch(() => {
    return;
  });
  if (e !== void 0 && IW(`${e}/.`)) return "found";
  let o = await m(g(n, tP)).then(
    (t) => (t.isDirectory() || t.isSymbolicLink() ? "found" : "none"),
    (t) => {
      let r = b(t);
      return r === "ENOENT" || r === "ENOTDIR" ? "none" : "unknown";
    },
  );
  if (o === "found" || o === "unknown") return o;
  try {
    let { mtimeMs: t } = await Y(n),
      r = H.get(n);
    if (r !== void 0 && r.mtimeMs === t && Date.now() - r.listedAt < dn) return r.answer;
    let s = await M(n, { withFileTypes: !0 }),
      i = "none";
    for (let d of s) {
      if (!vWt(d.name)) continue;
      if (d.isDirectory() || d.isSymbolicLink()) {
        i = "found";
        break;
      }
      if (!d.isFile()) {
        let a = await m(g(n, d.name)).catch(() => {
          return;
        });
        if (a === void 0) i = "unknown";
        else if (a.isDirectory() || a.isSymbolicLink()) {
          i = "found";
          break;
        }
      }
    }
    if (i !== "unknown") H.set(n, { mtimeMs: t, answer: i, listedAt: Date.now() });
    return i;
  } catch (t) {
    let r = b(t);
    return r === "ENOENT" || r === "ENOTDIR" ? "none" : "unknown";
  }
}
var dn = 60000,
  H = se(new Map(), (n) => n.clear());
export {
  mwt,
  hwt,
  A7l,
  C7l,
  R7l,
  XHt,
  GXt,
  xGr,
  Qca,
  Zca,
  x7l,
  P7l,
  tqs,
  O7l,
  Ute,
  zXt,
  Jjo,
  BVd,
  eua,
  tua,
  gwt,
  Qjo,
  nua,
  _Cn,
  nqs,
  oua,
  rua,
  Bbe,
  sua,
  oqs,
};
