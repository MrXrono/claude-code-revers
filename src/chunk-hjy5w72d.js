// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { QZ, Gpo } from "/$bunfs/root/chunk-16659z4r.js";
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { VXe, _Wt, jv, vf, $Y } from "/$bunfs/root/chunk-km97xqf9.js";
import { lb } from "/$bunfs/root/chunk-c7yrpf76.js";
import { xce } from "/$bunfs/root/chunk-wpzkgvee.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { lstat as k, open as K, realpath as w } from "fs/promises";
import { join as _ } from "path";
function zJn(n) {
  return n.length >= 2 && n[0] === 80 && n[1] === 75;
}
var p = { public: "anthropic", examples: "anthropic-example" };
var JTn = "/mnt/skills",
  Y7t = "public",
  g = 3000,
  L = 33554432,
  N = 600000,
  A = /^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/;
function Naa(n, e, r) {
  r.set(e.reason, (r.get(e.reason) ?? 0) + 1),
    J("info", "skills_sync_host_mount_miss", { kind: n, ...e });
}
function gjr(n) {
  return Object.fromEntries(Array.from(n, ([e, r]) => [`mount_miss_${e}`, r]));
}
function F(n) {
  if (n.creator_type !== "anthropic" || n.id !== n.name || !VXe(n.name)) return;
  if (n.source === p.public) return "public";
  return n.source === p.examples && n.is_public_provisioned === !0 ? "examples" : void 0;
}
function _3l(n) {
  let { hostMountKinds: e } = jd();
  e.clear();
  for (let r of n) {
    let s = F(r);
    if (s !== void 0) e.set(r.id, s);
  }
}
function y() {
  return QZ() && $Y() !== 0;
}
function S3l(n) {
  let e = P(n);
  return e !== void 0 && y() ? e : void 0;
}
function P(n) {
  let e = jd().hostMountKinds.get(n.skillId);
  return e !== void 0 && n.name === n.skillId && n.source === p[e] && n.requestedVersion === void 0
    ? e
    : void 0;
}
async function w3l(n, e) {
  if (!y()) return null;
  let r = { deadline: performance.now() + g, spentMs: 0, waitedMs: 0 },
    s = await h(r, () => O(n)),
    a = Hl(1, (i, l, d) => h(r, () => E(i, l, d)));
  return {
    async readZip(i, l) {
      let d = "reason" in s ? s : (s.get(i) ?? M),
        c = "reason" in d ? d : await a(_(JTn, i, `${l.name}.skill`), l.updatedAt, d.device);
      if ("zip" in c) return c.zip;
      Naa(i, c, e);
      return;
    },
    spentMs: () => Math.round(r.spentMs),
    waitedMs: () => Math.round(r.waitedMs),
  };
}
async function h(n, e) {
  let r = jd();
  while (r.hostMountWorkOutstanding !== null && r.hostMountWorkIsCatalogs) {
    let l = r.hostMountWorkOutstanding,
      d = performance.now(),
      c = Math.min(n.deadline, r.hostMountWorkStartedAt + g) - d;
    if (c > 0)
      await ue(
        l.catch(() => {}),
        c,
      ),
        (n.waitedMs += performance.now() - d);
    if (r.hostMountWorkOutstanding === l) break;
  }
  let s = performance.now();
  if (r.hostMountWorkOutstanding !== null) return { reason: "earlier_work_outstanding" };
  if (s >= n.deadline) return { reason: "budget_spent" };
  let a = T(r, e, s, !1),
    i = await ue(a, n.deadline - s);
  return ((n.spentMs += performance.now() - s), i ?? { reason: "timed_out" });
}
async function Faa(n) {
  let e = jd();
  while (e.hostMountWorkOutstanding !== null) {
    let r = e.hostMountWorkOutstanding;
    if ((await r.catch(() => {}), e.hostMountWorkOutstanding === r))
      e.hostMountWorkOutstanding = null;
  }
  return T(e, n, performance.now(), !0);
}
function b3l() {
  let n = jd();
  return n.hostMountWorkOutstanding !== null && performance.now() - n.hostMountWorkStartedAt >= g;
}
function T(n, e, r, s) {
  let a = e();
  (n.hostMountWorkOutstanding = a), (n.hostMountWorkStartedAt = r), (n.hostMountWorkIsCatalogs = s);
  let i = () => {
    if (n.hostMountWorkOutstanding === a) n.hostMountWorkOutstanding = null;
  };
  return (a.then(i, i), a);
}
var M = { reason: "not_a_mount" };
async function O(n) {
  let e = await k(JTn).catch(S),
    r = "reason" in e || e.isDirectory() ? e : M,
    s = new Map();
  for (let a of n) {
    if ("reason" in r) {
      s.set(a, r);
      continue;
    }
    let i = await k(_(JTn, a)).catch(S);
    s.set(a, "reason" in i ? i : i.isDirectory() && i.dev !== r.dev ? { device: i.dev } : M);
  }
  return s;
}
function S(n) {
  let e = b(n);
  return e === "ENOENT" ? { reason: "no_mount" } : { reason: "probe_failed", code: e ?? "unknown" };
}
function E(n, e, r) {
  return x(n, r, L, async (s, a) => {
    let i = e !== null && A.test(e) ? Date.parse(e) : Number.NaN;
    if (Number.isNaN(i)) return { reason: "row_date_unreadable" };
    if (a.mtimeMs <= i + N) return { reason: "not_newer_than_row" };
    let l = await s.readFile();
    return zJn(l) ? { zip: l } : { reason: "not_zip" };
  });
}
async function $aa(n) {
  return (await O(new Set([n]))).get(n) ?? M;
}
async function k3l() {
  let n = await $aa(Y7t),
    e = "reason" in n ? n : await w(_(JTn, Y7t)).then((r) => ({ device: n.device, root: r }), S);
  if ("reason" in e) J("warn", "skill_host_catalog_not_read", e);
  return e;
}
async function v3l(n, e, r) {
  let s = _(n, e, "SKILL.md"),
    a = (await H(s)) ?? (await Uaa(s, r, lb));
  return "reason" in a ? a : ((await H(s)) ?? { text: a.text, filePath: s });
}
async function H(n) {
  try {
    return (await w(n)) === n ? void 0 : { reason: "file_is_link" };
  } catch (e) {
    return C(e);
  }
}
function Uaa(n, e, r) {
  return x(n, e, r, async (s) => ({ text: await s.readFile({ encoding: "utf-8" }) }));
}
async function x(n, e, r, s) {
  let a;
  try {
    a = await K(n, vf());
    let i = await a.stat();
    if (i.dev !== e) return { reason: "file_on_other_device" };
    if (!i.isFile()) return { reason: "not_a_file" };
    if (i.size > r) return { reason: "too_large" };
    return await s(a, i);
  } catch (i) {
    return C(i);
  } finally {
    await a?.close().catch(() => {});
  }
}
function C(n) {
  let e = b(n);
  switch (e) {
    case "ENOENT":
      return { reason: "file_absent" };
    case "ELOOP":
      return { reason: "file_is_link" };
    default:
      return { reason: "read_failed", code: e ?? "unknown" };
  }
}
var W = `${JTn}/${Y7t}`;
function v(n) {
  return { dir: W, skills: new Set(n) };
}
function fK(n) {
  return n.type === "prompt" && n.fromHostCatalog === !0;
}
function wL(n) {
  return n.loadedFrom === "syncedSkills" && !fK(n);
}
function Jde(n) {
  return fK(n) && xce(jv(n.name));
}
var Baa = 64,
  D = f(() => u({ skills: I(o().refine(_Wt)).min(1).max(Baa) }));
function E3l() {
  let n = Gpo();
  if (n === void 0) return null;
  let e = D().safeParse(tt(n, !1));
  if (!e.success)
    return (
      t(
        'Ignoring CLAUDE_CODE_HOST_SKILL_CATALOG: expected {"skills": 1 to 64 folder names of ASCII letters, digits, ".", "_" or "-", other than "." and ".."}',
        { level: "warn" },
      ),
      m("skill_host_catalog", "invalid_value"),
      null
    );
  return v(e.data.skills);
}
export {
  zJn,
  JTn,
  Y7t,
  Naa,
  gjr,
  _3l,
  S3l,
  w3l,
  Faa,
  b3l,
  $aa,
  k3l,
  v3l,
  Uaa,
  fK,
  wL,
  Jde,
  Baa,
  E3l,
};
