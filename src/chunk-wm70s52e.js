// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, x, j, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { edt, Ig, KR, Ub } from "/$bunfs/root/chunk-1qref4py.js";
import { zrn } from "/$bunfs/root/chunk-vcyzgfr4.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { mI, mTe, hTe, Ep } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { _O } from "/$bunfs/root/chunk-ttrycs6v.js";
import { lGo, vNt } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { mkdir as w, readFile as R, stat as z, unlink as M } from "fs/promises";
import { dirname as U, join as A } from "path";
var h = 50,
  _Ei = 14400000,
  b = 2592000000,
  _ = 604800000;
function B(e, r, n) {
  return lGo() && Boolean(e?.length) && r !== void 0 && cMd(r, n, _);
}
function lMd(e, r) {
  return B(e.projectThreadSessionIds, e.projectThreadSessionIdsPersistedAt, r)
    ? e.projectThreadSessionIds
    : void 0;
}
function dMd(e, r) {
  return B(e.parkedProjectThreadSessionIds, e.parkedProjectThreadSessionIdsPersistedAt, r)
    ? (e.parkedProjectThreadSessionIds ?? [])
    : [];
}
var k = 4096;
function v(e, r) {
  if (E() !== "windows" && (e + r).includes("\\")) return cn(e) === cn(r);
  let n = hTe();
  return mTe(cn(e), n) === mTe(cn(r), n);
}
function Hjd(e, r, n) {
  return (
    vNt() &&
    ((e.dir !== void 0 && !v(e.dir, r)) ||
      (e.machineId !== void 0 && n.machineId !== null && e.machineId !== n.machineId))
  );
}
function Njd(e, r, n, a, i) {
  if (n === a)
    return i?.environmentId === n
      ? {
          dir: i.dir,
          machineId: i.machineId,
          accountUuid: i.accountUuid,
          organizationUuid: i.organizationUuid,
        }
      : {};
  let { machineId: d, accountUuid: g, organizationUuid: c } = r;
  if (d === null || g === void 0 || !_O(g) || (c && !_O(c)) || e.length > k) return {};
  return { dir: e, machineId: d, accountUuid: g, organizationUuid: c || void 0 };
}
function O(e, r, n, a) {
  let i = n?.environmentReuse;
  if (
    i &&
    e.source === "standalone" &&
    e.dir !== void 0 &&
    v(e.dir, r) &&
    e.machineId === i.machineId &&
    e.accountUuid !== void 0 &&
    e.accountUuid === i.accountUuid &&
    e.organizationUuid === (i.organizationUuid || void 0) &&
    e.procStart !== void 0 &&
    vNt()
  )
    return b;
  if (n?.projectThreadResume && (lMd(e, a) !== void 0 || dMd(e, a).length > 0)) return _;
  return _Ei;
}
var Fjd = 900000,
  N = 120000;
function cMd(e, r, n) {
  return r - e <= n && e - r <= N;
}
var oWn = 64,
  p = f(() => o().max(256).refine(_O)),
  F = f(() =>
    u({
      sessionId: pt([x(""), p()]),
      environmentId: p(),
      source: j(["standalone", "repl"]),
      pid: T().optional(),
      procStart: o().optional(),
      dir: o().max(k).optional(),
      machineId: p().optional(),
      accountUuid: p().optional(),
      organizationUuid: p().optional(),
      environmentRevivedAt: T().int().min(0).max(8640000000000000).optional(),
      activeSessionIds: I(p()).max(oWn).optional(),
      activeSessionIdsPersistedAt: T().int().min(0).max(8640000000000000).optional(),
      projectThreadSessionIds: I(p()).max(oWn).optional(),
      parkedProjectThreadSessionIds: I(p()).max(oWn).optional(),
      parkedProjectThreadSessionIdsPersistedAt: T().int().min(0).max(8640000000000000).optional(),
      projectThreadSessionIdsPersistedAt: T().int().min(0).max(8640000000000000).optional(),
    }),
  );
function P(e) {
  return A(Ep(), mI(e), "bridge-pointer.json");
}
function S(e) {
  let r = mI(e);
  return Hr(r) ? ut.bridgePointer(r) : null;
}
async function $jd(e, r, n) {
  let a = P(e),
    i = ae() && n !== void 0 ? S(e) : null;
  if (ae() && n !== void 0 && i) {
    let d = await n.write(i, y(r), { mode: 438 & ~process.umask() });
    if (!d.ok) return (t(`[bridge:pointer] write failed: ${bn(d.error)}`, { level: "warn" }), !1);
    return (t(`[bridge:pointer] wrote ${a}`), !0);
  }
  try {
    return (
      await w(U(a), { recursive: !0 }), await Po(a, y(r)), t(`[bridge:pointer] wrote ${a}`), !0
    );
  } catch (d) {
    return (t(`[bridge:pointer] write failed: ${d}`, { level: "warn" }), !1);
  }
}
function Ujd() {
  let e = Promise.resolve();
  return (r) => ((e = e.then(r, r)), e);
}
async function enl(e, r, n) {
  let a = P(e),
    i,
    d,
    g = n ? S(e) : null;
  if (n && g) {
    let m = await n.read([g]);
    if (!m.ok || !m.value.items[0].found) return null;
    (d = m.value.items[0].mtimeMs), (i = Buffer.from(m.value.items[0].value).toString("utf8"));
  } else
    try {
      (d = (await z(a)).mtimeMs), (i = await R(a, "utf8"));
    } catch {
      return null;
    }
  let c = F().safeParse(D(i));
  if (!c.success) {
    if (!r?.noClear) t(`[bridge:pointer] invalid schema, clearing: ${a}`), await tnl(e, n);
    return null;
  }
  let l = Date.now(),
    s = Math.max(0, l - d);
  if (!r?.ignoreTtl && s > O(c.data, e, r, l)) {
    let m = c.data.source === "standalone" && s <= b;
    if (!r?.noClear && !m) t(`[bridge:pointer] stale mtime, clearing: ${a}`), await tnl(e, n);
    return null;
  }
  return { ...c.data, ageMs: s };
}
function Bjd(e, r) {
  return e.ageMs > _Ei ? r : e.environmentRevivedAt;
}
async function jjd(e) {
  if (e.pid === void 0 || e.pid === process.pid) return !1;
  if (e.ageMs <= _Ei || e.procStart === void 0) return Oc(e.pid) && (await KR(e.pid, e.procStart));
  let r = await Ub(e.pid, e.procStart);
  return r === void 0 ? Oc(e.pid) : r && !Ig(e.pid) && !(await edt(e.pid));
}
async function Wjd(e, r, n) {
  let a = await enl(e, n, r);
  if (a) return { pointer: a, dir: e };
  let i = await zrn(e);
  if (i.length <= 1) return null;
  if (i.length > h)
    return (t(`[bridge:pointer] ${i.length} worktrees exceeds fanout cap ${h}, skipping`), null);
  let d = mI(e),
    g = i.filter((s) => mI(s) !== d),
    c = await Promise.all(
      g.map(async (s) => {
        let m = await enl(s, void 0, r);
        return m ? { pointer: m, dir: s } : null;
      }),
    ),
    l = null;
  for (let s of c) if (s && (!l || s.pointer.ageMs < l.pointer.ageMs)) l = s;
  if (l) t(`[bridge:pointer] fanout found pointer in worktree ${l.dir} (ageMs=${l.pointer.ageMs})`);
  return l;
}
async function tnl(e, r) {
  let n = P(e),
    a = r ? S(e) : null;
  if (r && a) {
    let i = await r.delete(a);
    if (i.ok || i.error.code === "NotFound") t(`[bridge:pointer] cleared ${n}`);
    else t(`[bridge:pointer] clear failed: ${bn(i.error)}`, { level: "warn" });
    return;
  }
  try {
    await M(n), t(`[bridge:pointer] cleared ${n}`);
  } catch (i) {
    if (!q(i)) t(`[bridge:pointer] clear failed: ${i}`, { level: "warn" });
  }
}
function D(e) {
  try {
    return te(e);
  } catch {
    return null;
  }
}
export { _Ei, lMd, dMd, Hjd, Njd, Fjd, cMd, oWn, $jd, Ujd, enl, Bjd, jjd, Wjd, tnl };
