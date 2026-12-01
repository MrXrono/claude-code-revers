// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { o, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
class nwe {
  cachedSessionId = null;
  initialized = !1;
  initializeInFlight = null;
  discoverInFlight = null;
  servedCatalogHashes = new Map();
  approvedPlans = new Map();
  verifiedProjectGrants = new Set();
  recardAllProjects = !1;
  recardProjects = new Set();
  grantIneligibleProjects = new Set();
  planStore = new Map();
  planUploads = new WeakMap();
  consentCache = null;
  consentFetch = null;
  consentCacheGeneration = 0;
  grantsFetch = null;
}
import { randomBytes as R } from "crypto";
var P = f(() => u({ projectId: o(), writes: I(o()), deletes: I(o()), localDir: o().optional() }));
var b = /^plan_[a-z0-9]{1,16}_[a-f0-9]{12}$/;
function k(e) {
  let t =
      e
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 16) || "anon",
    n = R(6).toString("hex");
  return `plan_${t}_${n}`;
}
function Qpe(e) {
  return e
    .replace(/\\/g, "/")
    .split("/")
    .filter((t) => t !== "" && t !== ".")
    .join("/");
}
var d = "\\u200B-\\u200F\\u2028\\u2029\\u00AD\\uFEFF#?",
  E = [
    [/[\u2018\u2019\u201A\u201B\u2039\u203A]/g, "'"],
    [/[\u201C\u201D\u201E\u201F\u00AB\u00BB]/g, '"'],
    [/[\u2013\u2014]/g, "-"],
    [/\u2026/g, "..."],
    [/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, " "],
    [new RegExp(`[${d}]`, "g"), ""],
  ];
function owe(e) {
  let t = Qpe(Wl(e)).split("/"),
    n = E.reduce((s, [r, i]) => s.replace(r, i), t.pop() ?? "");
  return n === "" || n === "." || n === ".." ? "" : [...t, n].join("/");
}
function DEr(e) {
  return h(Qpe(e)) || h(owe(e));
}
function h(e) {
  let t = e.toLowerCase();
  return (
    t === "claude.md" ||
    t.startsWith("claude.md/") ||
    t === "claude.local.md" ||
    t.startsWith("claude.local.md/") ||
    t === ".claude" ||
    t.startsWith(".claude/")
  );
}
function oIt(e) {
  return /[*?]/.test(e);
}
function Q4t(e) {
  let t = Qpe(e);
  return oIt(t) ? t : owe(t);
}
var x = 3,
  Z4t = 256;
function D(e) {
  let t = "",
    n = 0,
    s = 0,
    r = () => {
      if (++s > x) throw Error(`glob "${e}" exceeds ${x} '*'/'**' wildcards`);
    };
  while (n < e.length) {
    let i = e.charAt(n);
    if (i === "*" && e.charAt(n + 1) === "*")
      if ((r(), e.charAt(n + 2) === "/")) (t += "(?:.*/)?"), (n += 3);
      else (t += ".*"), (n += 2);
    else if (i === "*") r(), (t += "[^/]*"), (n += 1);
    else if (i === "?") (t += "[^/]"), (n += 1);
    else if (/[.+^$|()[\]{}\\]/.test(i)) (t += "\\" + i), (n += 1);
    else (t += i), (n += 1);
  }
  return new RegExp(`^${t}$`);
}
function LEr(e, t) {
  let n = owe(e);
  if (!n) return !1;
  if (n.length > Z4t) return !1;
  if (n.split("/").includes("..") || n.includes("\x00")) return !1;
  for (let s of t) {
    let r = Q4t(s);
    if (oIt(r))
      try {
        if (D(r).test(n)) return !0;
      } catch {}
    else if (r === n) return !0;
  }
  return !1;
}
function sEl(e, t) {
  let n = {
      projectId: t.projectId,
      writes: t.writes.map(Q4t),
      deletes: t.deletes.map(Q4t),
      ...(t.localDir !== void 0 && { localDir: t.localDir }),
    },
    s = P().safeParse(n);
  if (!s.success) throw Error("registerPlan: plan failed shape validation");
  for (let i of [...s.data.writes, ...s.data.deletes]) if (oIt(i)) D(i);
  let r = k(t.projectId);
  return (e.planStore.set(r, s.data), r);
}
function xji(e, t) {
  let n = e.planUploads.get(t) ?? new Map();
  return (e.planUploads.set(t, n), n);
}
function HEr(e, t) {
  if (!b.test(t)) return null;
  return e.planStore.get(t) ?? null;
}
function a(e) {
  return e
    .toLowerCase()
    .replace(/^urn:uuid:/, "")
    .replace(/[{}-]/g, "");
}
function iEl(e) {
  e.planStore.clear();
}
function NEr(e, t) {
  let n = a(t);
  for (let [s, r] of e.planStore) if (a(r.projectId) === n) e.planStore.delete(s);
}
var S = 900000,
  g = 20,
  Fxo = 80,
  w = 2000,
  A = 256,
  F = new RegExp(
    `[\\x00-\\x1f\\x7f-\\x9f,:[\\]\\u061C\\u2026\\u202A-\\u202E\\u2066-\\u2069\\uFF0C\\uFF1A\\uFF3B\\uFF3D${d}]`,
  );
function p(e) {
  return F.test(e);
}
function C(e, t) {
  if (e.length > g || t.length > g) return !1;
  for (let r of [...e, ...t]) if (r.length > Fxo || p(r)) return !1;
  let n = (r) =>
    r.length === 0 ? 0 : 32 + r.reduce((i, l) => i + l.length, 0) + 2 * Math.max(0, r.length - 1);
  return 240 + n(e) + n(t) <= w;
}
function Pji(e) {
  if (e === void 0 || e.length === 0 || e.length > g) return !1;
  for (let r of e) if ((y(r)?.length ?? 1 / 0) > Fxo || p(r)) return !1;
  let t = Math.max(0, Math.min(200, Math.floor(1800 / e.length) - 95)),
    n = 44 + (t > 0 ? t + 3 : 0);
  return 272 + e.reduce((r, i) => r + i.length + n, 0) + 2 * Math.max(0, e.length - 1) <= w;
}
function M(e) {
  return e.length > 0 && y(e).length <= Fxo && !p(e);
}
var $xo = new Set(["update_sharing", "add_member", "update_member_role"]);
function sqn(e, t) {
  let n = a(t);
  for (let [s, r] of e.approvedPlans) if (a(r.projectId) === n) e.approvedPlans.delete(s);
}
function aEl(e) {
  e.approvedPlans.clear();
}
function rIt(e, t) {
  if (typeof t !== "string" || t.length === 0) return;
  e.verifiedProjectGrants.add(t);
}
function FEr(e, t) {
  return e.verifiedProjectGrants.has(t);
}
function Uxo(e, t) {
  let n = a(t);
  for (let s of e.verifiedProjectGrants) if (a(s) === n) e.verifiedProjectGrants.delete(s);
}
function Fet(e, t) {
  return e.recardAllProjects || e.recardProjects.has(a(t));
}
function $Er(e, t) {
  if (typeof t !== "string" || t.length === 0) return;
  e.recardProjects.add(a(t));
}
function lEl(e) {
  e.verifiedProjectGrants.clear(), (e.recardAllProjects = !0);
}
function dEl(e, t) {
  if (typeof t !== "string" || t.length === 0) return;
  e.grantIneligibleProjects.add(a(t));
}
function cEl(e, t) {
  return e.grantIneligibleProjects.has(a(t));
}
function uEl(e, t, n, s = Date.now()) {
  if (typeof t !== "string" || t.length === 0) return !1;
  if ((sqn(e, n.projectId), !M(n.projectId) || !C(n.writes, n.deletes))) return !1;
  let r = n.serverExpiresAtMs;
  if (typeof r === "number" && !Number.isFinite(r)) return !1;
  if (typeof r === "number" && Number.isFinite(r) && r <= s) return !1;
  return (
    e.approvedPlans.set(t, {
      projectId: n.projectId,
      writes: new Set(n.writes.map(Qpe)),
      deletes: new Set(n.deletes.map(Qpe)),
      expiresAt: typeof r === "number" && Number.isFinite(r) ? Math.min(r, s + S) : s + S,
    }),
    !0
  );
}
var j = {
  write_files: (e) => {
    let t = e.files;
    if (!Array.isArray(t)) return null;
    let n = [];
    for (let s of t) {
      let r = it(s, "path");
      if (typeof r !== "string") return null;
      n.push(r);
    }
    return { targets: n, set: "writes" };
  },
  delete_files: (e) => {
    if (e.paths !== void 0 && e.files !== void 0) return null;
    let t = [];
    if (Array.isArray(e.paths)) {
      for (let n of e.paths) {
        if (typeof n !== "string") return null;
        t.push(n);
      }
      return { targets: t, set: "deletes" };
    }
    if (Array.isArray(e.files)) {
      for (let n of e.files) {
        let s = it(n, "path");
        if (typeof s !== "string") return null;
        t.push(s);
      }
      return { targets: t, set: "deletes" };
    }
    return null;
  },
  create_support_js: (e) => {
    let t = e.path;
    if (t === void 0 || t === "") return { targets: ["support.js"], set: "writes" };
    if (typeof t !== "string") return null;
    return { targets: [t], set: "writes" };
  },
};
function v(e) {
  return Object.hasOwn(j, e);
}
function T(e) {
  if (p(e)) return `rejected character in path: ${e}`;
  if (DEr(e)) return `reserved path: ${e}`;
  if (
    Qpe(e)
      .toLowerCase()
      .split("/")
      .some((n) => {
        let s = n.replace(/[\s.]+$/, "").replace(/^\s+/, "");
        return s === "claude.md" || s === "claude.local.md" || s === ".claude" || /~\d/.test(s);
      })
  )
    return `reserved segment: ${e}`;
  let t = Qpe(e);
  if (!t || t.split("/").some((n) => /^\s*\.\.[\s.]*$/.test(n)) || t.includes("\x00"))
    return `path does not normalize: ${e}`;
  return null;
}
function Bxo(e, t) {
  let n = v(e) ? j[e] : void 0;
  if (!n || !t) return { outcome: "ask", reason: "not a plan-gated operation" };
  let s = n(t);
  if (!s) return { outcome: "ask", reason: "target paths unenumerable" };
  let { targets: r, set: i } = s;
  if (r.length === 0) return { outcome: "ask", reason: "no target paths", targets: r };
  if (r.length > A) return { outcome: "ask", reason: `more than ${A} target paths`, targets: r };
  for (let l of r) {
    let c = T(l);
    if (c !== null) return { outcome: "ask", reason: c, targets: r };
  }
  return { outcome: "pass", targets: r, set: i };
}
function fEl(e, t, n, s = Date.now()) {
  if (!v(t) || !n) return { outcome: "ask", reason: "not a plan-gated operation" };
  let { plan_token: r, project_id: i } = n;
  if (typeof r !== "string" || typeof i !== "string")
    return { outcome: "ask", reason: "missing plan_token or project_id" };
  let l = e.approvedPlans.get(r);
  if (!l) return { outcome: "ask", reason: "plan_token not approved in this process" };
  if (s >= l.expiresAt)
    return (e.approvedPlans.delete(r), { outcome: "ask", reason: "approved plan expired" });
  if (l.projectId !== i) return { outcome: "ask", reason: "plan_token is for a different project" };
  let c = Bxo(t, n);
  if (c.outcome !== "pass") return { outcome: "ask", reason: c.reason };
  let _ = c.set === "writes" ? l.writes : l.deletes;
  for (let m of c.targets)
    if (!_.has(Qpe(m))) return { outcome: "ask", reason: `path not in approved plan: ${m}` };
  return { outcome: "allow" };
}
function pEl(e) {
  for (let t of e)
    if (t?.type === "text" && typeof t.text === "string")
      try {
        let n = te(t.text),
          s = n.plan_token;
        if (typeof s !== "string" || s.length === 0) return null;
        let r = n.expires_at,
          i = typeof r === "number" && Number.isFinite(r * 1000) ? r * 1000 : null;
        return { token: s, expiresAtMs: i };
      } catch {
        return null;
      }
  return null;
}
export {
  nwe,
  Qpe,
  owe,
  DEr,
  oIt,
  Q4t,
  Z4t,
  LEr,
  sEl,
  xji,
  HEr,
  iEl,
  NEr,
  Fxo,
  Pji,
  $xo,
  sqn,
  aEl,
  rIt,
  FEr,
  Uxo,
  Fet,
  $Er,
  lEl,
  dEl,
  cEl,
  uEl,
  Bxo,
  fEl,
  pEl,
};
