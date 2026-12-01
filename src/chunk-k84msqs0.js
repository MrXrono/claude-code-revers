// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Re, so, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { d, b, q, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { WUe, v0 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { dC, vJe, cl, Sut } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { jD, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { wue, Ig, KR, Ub, YT, mY, WOe, ZFe } from "/$bunfs/root/chunk-1qref4py.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Qg, n_e, pns } from "/$bunfs/root/chunk-gw60eh8h.js";
import { Ij, goo, KO, Dce, _ka } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstatSync as le, readdirSync as me, realpathSync as B, unlinkSync as we } from "fs";
import {
  lstat as N,
  mkdir as U,
  readFile as pe,
  readdir as Y,
  realpath as C,
  rm as Q,
  rmdir as ee,
  unlink as ge,
} from "fs/promises";
import { basename as x, dirname as h, join as g, relative as _, sep as L } from "path";
var k = ".in_use-links",
  T = 3,
  te = 4096,
  ye = 2592000000,
  ke = "tengu_snug_meteor",
  W = 2000,
  re = f(() => qt({ pid: so(), procStart: Re().optional(), procStartFt: Re().optional() }));
async function be(e) {
  await Promise.all(
    Array.from(e.ownInUseMarkerPaths).map(async (r) => {
      if (!(await he(h(r)))) return;
      let n = e.ownInUseMarkerHandles.get(r);
      if (ae() && n !== void 0) {
        let o = await n.storageV5.delete(n.key);
        if (!o.ok) t(`Failed to remove ${Qg} marker at exit: ${r}: ${bn(o.error)}`);
      }
      let i = [];
      try {
        i = await Y(h(r));
      } catch {}
      for (let o of [...ne(i, r), x(r)]) await Q(g(h(r), o), { force: !0 }).catch(() => {});
    }),
  );
}
function Se(e) {
  for (let r of e.ownInUseMarkerPaths) {
    if (!Me(h(r))) continue;
    let n = [];
    try {
      n = me(h(r));
    } catch {}
    for (let i of [...ne(n, r), x(r)])
      try {
        we(g(h(r), i));
      } catch {}
  }
  e.ownInUseMarkerPaths.clear(), e.ownInUseMarkerHandles.clear();
}
function ne(e, r) {
  return e.filter((n) => jD(n, x(r)));
}
async function he(e) {
  if (ie(e)) return (await ce(e)) === "ours";
  try {
    return (await I(e)) === "directory";
  } catch {
    return !1;
  }
}
function Me(e) {
  try {
    if (ie(e)) {
      let r = KO();
      return B(e) === g(B(r), _(r, e));
    }
    if (!le(e).isDirectory()) return !1;
    if (E() === "windows") return WUe(e).kind === "directory";
    return !0;
  } catch {
    return !1;
  }
}
async function I(e) {
  let r;
  try {
    r = await N(e);
  } catch (n) {
    if (q(n)) return "absent";
    throw n;
  }
  if (!r.isDirectory()) return r.isFile() ? "junk" : "refused";
  if (E() === "windows") {
    let n = await v0(e);
    switch (n.kind) {
      case "junction":
        return "refused";
      case "absent":
        return "absent";
      case "error":
        throw n.error;
      case "directory":
        break;
    }
  }
  return "directory";
}
function MZn(e) {
  return e.includes(".tmp.");
}
function ie(e) {
  return Bs(g(KO(), k), e, !1);
}
function H(e, r, n) {
  if ((e.ownInUseMarkerPaths.add(r), n)) e.ownInUseMarkerHandles.set(r, n);
  else e.ownInUseMarkerHandles.delete(r);
  if (e.inUseMarkerCleanup) return;
  let i = Ut(() => be(e)),
    o = () => Se(e);
  process.on("exit", o),
    (e.inUseMarkerCleanup = () => {
      i(), process.off("exit", o);
    });
}
function z(e, r) {
  e.ownInUseMarkerPaths.delete(r), e.ownInUseMarkerHandles.delete(r);
}
async function AJt(e) {
  try {
    return (await N(e)).isSymbolicLink();
  } catch {
    return !1;
  }
}
async function Ee(e) {
  let r = g(KO(), k),
    n = e;
  for (let i = 0; i < 3; i++) {
    if (!Bs(r, n, !1)) return;
    try {
      await ee(n);
    } catch (o) {
      if (b(o) !== "ENOENT") return;
    }
    n = h(n);
  }
}
function oe(e) {
  let r = KO(),
    n = _(g(r, goo), e).split(L);
  if (n.length !== 3 || n.some((i) => i === "" || i === "." || i === "..")) return;
  return g(r, k, ...n);
}
async function Ie(e) {
  let r = KO();
  try {
    let n = await C(r),
      i = r;
    for (let o of _(r, e).split(L))
      if (
        ((i = g(i, o)),
        (n = g(n, o)),
        await U(i).catch((u) => {
          let s = b(u);
          if (s !== "EEXIST" && s !== "ENOENT") throw u;
        }),
        (await C(i)) !== n)
      )
        return "redirected";
    return "ours";
  } catch (n) {
    let i = b(n);
    if (i === "ENOENT" || i === "ENOTDIR") return ue(r, e);
    return "undeterminable";
  }
}
async function se(e, r) {
  let n = g(e, k),
    i = e;
  for (let o of _(e, r).split(L)) {
    if (((i = g(i, o)), !(i === n || i.startsWith(n + L)))) continue;
    try {
      let u = await N(i);
      if (u.isSymbolicLink()) return { path: i, kind: "link" };
      if (!u.isDirectory()) return { path: i, kind: "junk" };
    } catch {
      return;
    }
  }
  return;
}
async function ue(e, r) {
  let n = await se(e, r);
  if (n === void 0) return "pruned";
  if (n.kind === "link") return "redirected";
  try {
    await ge(n.path);
  } catch {
    return "undeterminable";
  }
  return (
    t(`Removed a stray non-directory entry planted in the ${k} marker tree: ${n.path}`), "pruned"
  );
}
async function ce(e) {
  try {
    let r = await C(e),
      n = g(await C(KO()), _(KO(), e));
    return r === n ? "ours" : "redirected";
  } catch (r) {
    let n = b(r);
    if (n === "ENOENT" || n === "ENOTDIR") {
      let i = await se(KO(), e);
      return i === void 0 ? "absent" : i.kind === "link" ? "redirected" : "undeterminable";
    }
    return "undeterminable";
  }
}
async function O() {
  return y({ pid: process.pid, ...WOe(await YT()) });
}
async function DZn(e, r) {
  let n = Z(),
    i = ae() && r !== void 0;
  if (await AJt(e)) {
    let p = oe(e);
    if (p === void 0) return !1;
    let c = g(p, String(process.pid));
    for (let w = 1; ; w++)
      try {
        let l = await Ie(p);
        if (l === "pruned" && w < T) continue;
        if (l !== "ours")
          return (
            t(
              l === "pruned"
                ? `Not writing an ${k} marker: ${p} kept being pruned while it was being created (gave up after ${T} attempts)`
                : l === "undeterminable"
                  ? `Not writing an ${k} marker: ${p} could not be examined`
                  : `Not writing an ${k} marker: ${p} does not resolve inside the plugins directory`,
            ),
            !1
          );
        return (H(n, c, void 0), await vJe(c), await Po(c, await O()), !0);
      } catch (l) {
        let M = b(l);
        if ((M === "ENOENT" || M === "ENOTDIR") && w < T && (await ue(KO(), p)) === "pruned")
          continue;
        return (t(`Failed to write ${k} marker: ${e}: ${l}`), !1);
      }
  }
  let o = g(e, Qg),
    u = g(o, String(process.pid)),
    s = i ? n_e(e, Dce()) : null;
  if (i && s) {
    let p;
    try {
      p = await I(o);
    } catch (c) {
      return (t(`Not writing an ${Qg} marker: ${o} cannot be examined: ${c}`), !1);
    }
    if (p === "refused" || p === "junk") {
      if (!(await v(o)))
        return (t(`Not writing an ${Qg} marker: ${o} is not a directory of markers`), !1);
    }
  }
  let m =
    i && s ? ut.pluginCache(s.marketplace, s.plugin, s.version, [Qg, String(process.pid)]) : void 0;
  H(n, u, i && m ? { storageV5: r, key: m } : void 0);
  try {
    if (i && m) {
      let c = await O(),
        w = { mode: 438 & ~process.umask() },
        l = await r.write(m, c, w);
      if (!l.ok) await vJe(u), (l = await r.write(m, c, w));
      if (!l.ok) return (t(`Failed to write ${Qg} marker: ${e}: ${bn(l.error)}`), !1);
      return !0;
    }
    let p = !_ka(e);
    try {
      await U(o);
    } catch (c) {
      let w = b(c);
      if (w === "ENOENT" && p) await U(o, { recursive: !0 });
      else if (w !== "EEXIST") throw c;
      else {
        let l = await I(o);
        if (l !== "directory") {
          if (l !== "absent" && !(await v(o)))
            return (t(`Not writing ${Qg} marker through a non-directory: ${e}`), !1);
          await U(o, { recursive: p }).catch((M) => {
            if (b(M) !== "EEXIST") throw M;
          });
        }
      }
    }
    return (await vJe(u), await Po(u, await O()), !0);
  } catch (p) {
    return (t(`Failed to write ${Qg} marker: ${e}: ${p}`), !1);
  }
}
async function jzr(e, r) {
  if (await AJt(e)) return !0;
  let n = g(e, Qg),
    i = g(n, String(process.pid)),
    o = ae() && r !== void 0,
    u = o ? n_e(e, Dce()) : null;
  try {
    let s = await I(n);
    if (s === "absent" || (o && s === "junk")) return (z(Z(), i), !0);
    if (s === "refused" || s === "junk") return !1;
    if (o && u) {
      let m = await r.delete(
        ut.pluginCache(u.marketplace, u.plugin, u.version, [Qg, String(process.pid)]),
      );
      if (!m.ok) return (t(`Failed to remove ${Qg} marker: ${e}: ${bn(m.error)}`), !1);
    } else await Q(i, { force: !0 });
    await ee(n).catch(() => {});
  } catch (s) {
    return (t(`Failed to remove ${Qg} marker: ${e}: ${s}`), !1);
  }
  return (z(Z(), i), !0);
}
var A = ".last_inuse_sweep",
  ve = 86400000;
function V(e) {
  return Ij(e, ve);
}
async function $Jl(e, r) {
  if (e.length === 0) return;
  let n = g(KO(), A),
    i = ae() && r !== void 0,
    o = i ? pns("inUseSweep", KO()) : null;
  if (i && o) {
    let s = await r.statMeta(o);
    if (s.ok && V(s.value.mtimeMs)) return;
  } else
    try {
      let s = await N(n);
      if (s.isFile() && V(s.mtimeMs)) return;
    } catch {}
  let u = await Promise.allSettled(e.map((s) => $xe(s, void 0, r)));
  for (let [s, m] of u.entries())
    if (m.status === "rejected") t(`Failed to sweep ${Qg}: ${e[s]}: ${m.reason}`);
  if (i && o) {
    let s = await r.write(o, new Date().toISOString(), { publishDiscipline: "inPlace" });
    if (!s.ok)
      try {
        await vJe(n),
          (s = await r.write(o, new Date().toISOString(), { publishDiscipline: "inPlace" }));
      } catch (m) {
        t(`Failed to clear a non-regular ${A}: ${m}`);
      }
    if (!s.ok) t(`Failed to stamp ${A}: ${bn(s.error)}`);
    return;
  }
  try {
    await vJe(n), await Sut(n, new Date().toISOString());
  } catch (s) {
    t(`Failed to stamp ${A}: ${s}`);
  }
}
async function $xe(e, r, n) {
  if (await AJt(e)) {
    let m = oe(e);
    if (m === void 0) return !1;
    switch (await ce(m)) {
      case "ours": {
        let c = await X(m, r);
        if (!c) await Ee(m);
        return c;
      }
      case "absent":
        return !1;
      case "redirected":
        return (t(`Not scanning ${k}: ${m} does not resolve inside the plugins directory`), !1);
      case "undeterminable":
        return r?.refusedCountsAsLive ?? !0;
    }
  }
  let i = g(e, Qg),
    o = ae() ? n : void 0,
    u = o !== void 0 ? n_e(e, Dce()) : null;
  if (o === void 0 || u === null) return X(i, r);
  let s;
  try {
    s = await I(i);
  } catch (m) {
    if (_n(m)) return r?.refusedCountsAsLive ?? !0;
    throw m;
  }
  if (s === "junk") return (await v(i), !1);
  if (s === "refused") return (await v(i), r?.refusedCountsAsLive ?? !0);
  return _e(o, u, r);
}
async function v(e) {
  try {
    if ((await dC(e)) === "directory") return !0;
    return (
      t(
        `Removed a non-directory ${Qg} at ${e}; the version reads unpinned until a session marks it again`,
        { level: "warn" },
      ),
      !0
    );
  } catch (r) {
    return (
      t(
        `Could not remove a non-directory ${Qg} at ${e} (${d(r)}); treating the version as in use`,
        { level: "warn" },
      ),
      !1
    );
  }
}
var Ne = 600000;
function D(e) {
  if (typeof e !== "number" || !Number.isFinite(e)) return !1;
  return !Ij(e, Ne);
}
async function G(e, r) {
  try {
    let n = r ?? (await N(e)).mtimeMs;
    if (!D(n)) return !1;
    if ((await dC(e)) === "directory") await cl(e);
    return !0;
  } catch {
    return !1;
  }
}
async function X(e, r) {
  let n;
  try {
    let u = await I(e);
    if (u === "refused") return (await v(e), r?.refusedCountsAsLive ?? !0);
    if (u === "junk") return (await v(e), !1);
    if (u !== "directory") return !1;
    n = await Y(e);
  } catch (u) {
    if (q(u)) return !1;
    if (_n(u)) return r?.refusedCountsAsLive ?? !0;
    throw u;
  }
  let i = _ka(e) && S(ke, !0),
    o = !1;
  for (let u of n) {
    if (o && r?.requireIdentity) return !0;
    let s = g(e, u);
    if (MZn(u)) {
      if (await G(s)) continue;
      o = !0;
      continue;
    }
    let m, p;
    try {
      let l = await N(s);
      if (((p = l.mtimeMs), l.isFile() && l.size <= te)) m = await pe(s, "utf-8");
    } catch (l) {
      if (q(l)) continue;
      t(`In-use marker ${s} could not be read (${d(l)}); treating it as live`, { level: "warn" }),
        (o = !0);
      continue;
    }
    if (m === "") {
      if (await G(s, p)) continue;
      o = !0;
      continue;
    }
    let c = i ? p : void 0,
      w = re()
        .transform((l) => ({ ...l, writtenAtMs: c }))
        .safeParse(tt(m, !1));
    if (r?.excludeSelf && w.success && w.data.pid === process.pid) continue;
    if (w.success && (await de(w.data, r?.requireIdentity))) {
      o = !0;
      continue;
    }
    await cl(s);
  }
  return o;
}
async function _e(e, r, n) {
  let i = (c) => ut.pluginCache(r.marketplace, r.plugin, r.version, [Qg, c]),
    o = [],
    u = new Map(),
    s;
  do {
    let c = await e.listEntries(
      {
        namespace: "pluginCache",
        marketplace: r.marketplace,
        plugin: r.plugin,
        version: r.version,
        relPath: [Qg],
      },
      { cursor: s, skipKeyStats: !0, skipScopeStats: !0 },
    );
    if (!c.ok) {
      let w = "telemetryCode" in c.error ? c.error.telemetryCode : void 0,
        l = Object.assign(Error("in-use listing failed"), { ...(w !== void 0 && { code: w }) });
      if (w === "ENOENT" || w === "ENOTDIR") return !1;
      if (_n(l)) return n?.refusedCountsAsLive ?? !0;
      throw l;
    }
    for (let w of c.value.items) {
      if (w.kind !== "key" || w.key.namespace !== "pluginCache") continue;
      let l = w.key.relPath.at(-1);
      if (l !== void 0) o.push(l), u.set(l, w.mtimeMs);
    }
    s = c.value.cursor;
  } while (s);
  let m = o.some((c) => MZn(c) && !D(u.get(c))),
    p = o.filter((c) => !MZn(c));
  for (let c = 0; c < p.length; c += J) {
    let w = p.slice(c, c + J),
      l = await $e(e, w.map(i));
    for (let [M, j] of w.entries()) {
      let F = l[M] ?? "unreadable";
      if (F === "unreadable") {
        m = !0;
        continue;
      }
      let R = F === "absent" ? void 0 : F,
        K = R !== void 0 && Buffer.byteLength(R.raw, "utf8") > te ? void 0 : R?.raw;
      if (K === "") {
        if (!D(R?.mtimeMs)) {
          m = !0;
          continue;
        }
        if (
          !(await e.delete(i(j)).then(
            (fe) => fe.ok,
            () => !1,
          ))
        )
          m = !0;
        continue;
      }
      let P = re().safeParse(tt(K, !1));
      if (n?.excludeSelf && P.success && P.data.pid === process.pid) continue;
      if (P.success && (await de(P.data, n?.requireIdentity))) {
        m = !0;
        continue;
      }
      await e.delete(i(j)).then(
        () => {},
        () => {},
      );
    }
  }
  return m;
}
var J = 64;
async function $e(e, r) {
  let n = (u) => Buffer.from(u).toString("utf8"),
    i = await e.read(r);
  if (i.ok)
    return i.value.items.map((u) => (u.found ? { raw: n(u.value), mtimeMs: u.mtimeMs } : "absent"));
  let o = [];
  for (let u of r) {
    let s = await e.read([u]);
    o.push(
      !s.ok
        ? "unreadable"
        : s.value.items[0]?.found
          ? { raw: n(s.value.items[0].value), mtimeMs: s.value.items[0].mtimeMs }
          : "absent",
    );
  }
  return o;
}
async function UJl(e, r, n) {
  let i = new Set();
  for (let o of Z().ownInUseMarkerPaths) {
    let u = h(h(o));
    if (Bs(e, u, !1) && !r.has(u)) i.add(u);
  }
  await Promise.all(Array.from(i, (o) => jzr(o, n)));
}
async function de(e, r) {
  let { pid: n, writtenAtMs: i } = e,
    o = mY(e);
  if (n === 1 || Oc(n)) {
    if (!r) return KR(n, o);
  } else if (i === void 0 || Ig(n)) return !1;
  let u = o === void 0 ? void 0 : await Ub(n, o);
  if (u !== void 0) return u;
  if (i === void 0 || !wue(n) || i > Date.now() + W || i <= Date.now() - ye) return !1;
  if (o === void 0) {
    let s = await ZFe(n);
    if (s !== null && s > i + W) return !1;
  }
  return (a("plugin_marker_owner", o === void 0 ? "no_start_token" : "start_unreadable"), !0);
}
export { MZn, AJt, DZn, jzr, $Jl, $xe, UJl };
