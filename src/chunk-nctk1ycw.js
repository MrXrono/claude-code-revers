// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, K, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import {
  WEe,
  Wh,
  dU,
  Ios,
  Hin,
  mw,
  em,
  Rs,
  Zr,
  ey,
  vk,
  zos,
  jct,
  Vn,
  Rr,
  Ft,
  AWt,
  of,
  Vos,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Xt, nt, od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { _o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { ANa, ge, lc, N7, pEe, kZ, Kx, OZr, ZNa } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Uo, s0n, N0a } from "/$bunfs/root/chunk-we8hdwty.js";
import { pl } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { vae } from "/$bunfs/root/chunk-spp0288m.js";
import { Zke } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { Og } from "/$bunfs/root/chunk-88t0xg7c.js";
import { dIn, cie } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { eFe, uE, eTa, M$t, zen } from "/$bunfs/root/chunk-gtkb116k.js";
import { x6o, EIn, Uud, LYr } from "/$bunfs/root/chunk-gvep5y8h.js";
import { uI, Hz, efe, $Ee, Ins } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var J = new W(() => pl());
function yat() {
  let e = s0n({ whenUnreadable: !1 }),
    n = J.of(F().host),
    o = n.get();
  if (o === null) n.set(e ? N0a().stamp : null);
  else {
    let { stamp: r, hasAnswered: s } = N0a();
    n.set(s && r === o ? null : o);
  }
  return n.get() !== null || e || Uo("hipaa");
}
var $On = "cc-plugin-hipaa-default";
var Uze = $On + "@" + Zr;
var d7 = WEe + "@" + Zr;
var Vdd = () => ({
  outermost: [d7],
  seat: `${d7} seated outermost by default: it is not known that neither policy nor plan would seat it`,
});
var h3r = se(pl(), (e) => e.set(null)),
  g3r = se(pl(), (e) => e.set(null));
var Bze = se(pl(), (e) => e.set(null));
var Se = ["free", "pro", "max"];
function p9e() {
  let e = h3r.get(),
    n = Se.includes(e),
    o = Bze.get() === "empty" && uE() === "answered",
    r = Uud(),
    s = r === void 0 || r === e,
    c = LYr(),
    u = c !== void 0 && g3r.get()?.toLowerCase() === c.toLowerCase();
  return n && o && s && u;
}
function O7s() {
  if (Bze.get() !== "served") Bze.set("empty");
}
function I7s(e, n, o) {
  let r = Wh() ? x6o() : null;
  if (r?.kind === "bearer" && Qe(r.token) === e && !EIn()) h3r.set(n ?? null), g3r.set(o ?? null);
}
function M7s(e) {
  let n = k(e),
    o = n ? e.settings : void 0,
    r = k(o) && Object.keys(o).length === 0,
    s = e === null || e === void 0 || e === "" || (n && Object.keys(e).length === 0);
  if (!r && !s) Bze.set("served");
}
var P$t = pl();
function QNe() {
  let e = ge("policySettings");
  return e !== null && Object.keys(e).length > 0;
}
var gro = se(pl(), (e) => e.set(null));
function D7s(e, n = !1) {
  let o = e !== void 0,
    r = e?.indexOf(d7) ?? -1,
    s = r !== -1,
    c = QNe() || OZr(),
    u = c || P$t.get()?.() === !0,
    i = o || u,
    d = i ? void 0 : _o(),
    m = d === "team" || d === "enterprise",
    f = gro.get(),
    l = f !== null,
    a = o ? s : u || m || n || l,
    g = o
      ? s
        ? `seated by managed prependPlugins at position ${r + 1}`
        : "not seated: managed prependPlugins does not list it"
      : u
        ? c
          ? "seated outermost: this machine has managed settings"
          : "seated outermost: this machine has a managed MCP server file"
        : m
          ? `seated outermost: the organization is ${d}`
          : n
            ? "seated outermost but for the HIPAA mod: that mod is on here"
            : l
              ? "seated outermost: it was seated earlier in this session, and a seat holds until the session ends"
              : `not seated: no managed settings and not a Team or Enterprise organization (${d ?? "none"})`;
  if (a) {
    let p = i || m || f === !0;
    gro.set(p || "by-mark");
  }
  return { outermost: a ? [d7] : [], seat: `${d7} ${g}` };
}
var qdd = !0;
import { win32 as Y } from "path";
function y3r(e, n) {
  return Q(e) === Q(n);
}
function B(e, n, o) {
  return e.scope === n && e.projectPath === o;
}
function _3r(e, n, o) {
  if (e.scope !== n) return !1;
  if (e.projectPath === void 0 || o === void 0) return e.projectPath === o;
  return y3r(e.projectPath, o);
}
function Ydd(e, n, o) {
  return !B(e, n, o) && _3r(e, n, o);
}
function A$(e, n, o) {
  let r = $Ea(e, n, o);
  return r >= 0 ? e?.[r] : void 0;
}
function $Ea(e, n, o) {
  if (e === void 0) return -1;
  let r = e.findIndex((s) => B(s, n, o));
  return r >= 0 ? r : e.findIndex((s) => _3r(s, n, o));
}
function yro(e, n, o) {
  let r = (e ?? []).filter((c) => B(c, n, o));
  if (r.length > 0) return r;
  let s = A$(e, n, o);
  return s === void 0 ? [] : [s];
}
function Q(e) {
  if (
    E() !== "windows" ||
    /^\/(?!\/)/.test(e) ||
    /^[\\/]{2}[?.][\\/]/.test(e) ||
    /(^|[\\/])\.{1,2}([\\/]|$)/.test(e)
  )
    return e;
  let n = Y.normalize(e),
    o = n.length > Y.parse(n).root.length ? n.replace(/[\\/]+$/, "") : n;
  return /^[a-z]:/i.test(o) ? o.charAt(0).toLowerCase() + o.slice(1) : o;
}
var L7s = (e) => jct(e, [ge("policySettings")?.enabledPlugins])?.enabled === !1;
function UEa(e, n = "dependencies") {
  let o = k(e) ? e[n] : void 0;
  if (!Array.isArray(o)) return;
  let r = new Map();
  for (let s of o) {
    if (s === null || typeof s !== "object") continue;
    let c = "name" in s ? s.name : void 0;
    if (typeof c !== "string" || c.length === 0) continue;
    let u = "version" in s && typeof s.version === "string" ? s.version : void 0,
      i = "sha" in s && typeof s.sha === "string" ? s.sha : void 0;
    if (u === void 0 && i === void 0) continue;
    let d = "marketplace" in s && typeof s.marketplace === "string" ? s.marketplace : void 0,
      m = d ? `${c}@${d}` : c;
    r.set(m, { version: u, sha: i });
  }
  return r.size > 0 ? r : void 0;
}
function ML(e, n) {
  if (Vn(e).marketplace) return e;
  let o = Vn(n).marketplace;
  if (!o || ey(o)) return e;
  return `${e}@${o}`;
}
function $en(e) {
  let n = new Set((e.manifest.dependencies ?? []).map((o) => ML(o, e.source)));
  return (e.manifest.optionalDependencies ?? [])
    .map((o) => ML(o, e.source))
    .filter((o) => !n.has(o));
}
function kkt(e, n, o) {
  let r = vk(e),
    s = Vn(r),
    c = Vn(n);
  if (!s.marketplace) return c.name === s.name || n === H(e);
  return n === r || (c.name === s.name && c.marketplace === em) || n === z(r, o);
}
function z(e, n) {
  let { name: o, marketplace: r } = Vn(e);
  if (r === void 0 || dU(r.toLowerCase()) || Vn(n).marketplace !== Rs) return;
  let s = `${o}@${Rs}`;
  return s === n ? void 0 : s;
}
var R = 1024,
  X = 4096;
function j(e) {
  return (
    t(`intersectConstraints: ${e} \u2014 treating as too complex`, { level: "warn" }),
    { ok: !1, reason: "too-complex" }
  );
}
function UOn(e) {
  if (e.length === 0) return { ok: !0, range: "*" };
  let n = 0;
  for (let u of e) n += u.length;
  if (n > X) return j(`total input ${n} chars > ${X}`);
  let o = [];
  for (let u of e) {
    let i = $Ee(u);
    if (i === null) return { ok: !1, reason: "invalid" };
    o.push(
      i
        .split("||")
        .map((d) => d.trim())
        .filter(Boolean),
    );
  }
  let r = o[0] ?? [];
  if (r.length > R) return j(`${r.length} conjuncts after 1/${e.length} inputs > ${R}`);
  for (let u = 1; u < o.length; u++) {
    let i = o[u] ?? [],
      d = r.length * i.length;
    if (d > R) return j(`${d} conjuncts after ${u + 1}/${e.length} inputs > ${R}`);
    let m = [];
    for (let f of r) for (let l of i) m.push(`${f} ${l}`);
    r = m;
  }
  let s = r.filter((u) => {
    let i = $Ee(u);
    return i !== null && Ins(i) !== null;
  });
  if (s.length === 0) return { ok: !1, reason: "disjoint" };
  let c = $Ee(s.join(" || "));
  return c === null ? { ok: !1, reason: "disjoint" } : { ok: !0, range: c };
}
var ee = 200;
function ne(e) {
  return /^[\x20-\x7e]+$/.test(e) && $Ee(e) !== null ? e : od(Xt(e, 64)) || "\u201C\u201D";
}
function $e(e) {
  return /^[0-9A-Za-z][0-9A-Za-z.+-]{0,63}$/.test(e) ? e : od(Xt(e, 64)) || "\u201C\u201D";
}
function te(e) {
  if (e.length <= ee) return e;
  let n = e.slice(0, ee),
    o = n.lastIndexOf("\u201C") > n.lastIndexOf("\u201D") ? n.slice(0, n.lastIndexOf("\u201C")) : n;
  return `${o}\u2026 (+${e.length - o.length} chars)`;
}
function A4o(e, n, o, r, s, c) {
  let u = te(o.map(ne).join(", ")),
    i = BOn(Wze(n));
  switch (r) {
    case "disjoint":
      return `${e} ${i} has conflicting version requirements (no version satisfies all of: ${u})`;
    case "too-complex":
      return `${e} ${i} has version requirements too complex to intersect \u2014 simplify the ranges: ${u}`;
    case "invalid":
      return `${e} ${i} has an invalid version requirement among: ${u}`;
    case "installed-unsatisfied":
      return `${e} ${i} is installed at ${s === void 0 ? "an unknown version" : $e(s)}, which does not satisfy: ${u}${c ? `. To look for a version in range, ${mw("plugin update", n, { fallback: "update that plugin" })}` : ""}`;
  }
}
function S3r(e, n, o) {
  let r = te(ne(o));
  return `${e} ${BOn(Wze(n))} has no git tag satisfying ${r}`;
}
function _ro(e, n) {
  let o = uI(e) ?? Hz(e)?.version;
  return o !== void 0 && efe(o, n);
}
function Xdd(e, n) {
  let o = [];
  for (let r of n) {
    if (!r.depConstraints) continue;
    for (let [s, c] of r.depConstraints)
      if (ML(s, r.source) === e) {
        o.push({ plugin: r, constraint: c });
        break;
      }
  }
  return o;
}
async function Jdd(e, n, o, r = new Set(), s) {
  let c = Vn(e).marketplace,
    u = [],
    i = new Set(),
    d = [];
  async function m(l, a) {
    if (l !== e && o.has(l) && !s?.has(l)) return null;
    let g = Vn(l).marketplace;
    if (!o.has(l) && g !== c && !(g && r.has(g)))
      return { ok: !1, reason: "cross-marketplace", dependency: l, requiredBy: a };
    if (d.includes(l)) return { ok: !1, reason: "cycle", chain: [...d, l] };
    if (i.has(l)) return null;
    i.add(l);
    let p = await n(l);
    if (!p) {
      if (l !== e && o.has(l))
        return (
          t(
            `resolveDependencyClosure: force-included ${l} has no catalog entry; skipping (pinner stays demoted)`,
          ),
          null
        );
      return { ok: !1, reason: "not-found", missing: l, requiredBy: a };
    }
    d.push(l);
    for (let h of p.dependencies ?? []) {
      let b = ML(h, l),
        S = await m(b, l);
      if (S) return S;
    }
    return (d.pop(), u.push(l), null);
  }
  let f = await m(e, e);
  if (f) return f;
  return { ok: !0, closure: u };
}
function BEa(e, n = new Set(), o = new Map(), r = []) {
  let s = new Set(r);
  if (s.size > 0) {
    let i = e.map((d) => ({ ...d, enabled: d.enabled || !(n.has(d.source) || L7s(d.source)) }));
    for (let d of U(i, new Set(), o).demoted) s.delete(d);
  }
  let c = U(e, s, o);
  if (n.size === 0) return c;
  let u = new Map(U(e, s.union(n), o).errors.map((i) => [i.source, i]));
  return {
    demoted: c.demoted,
    errors: c.errors.map((i) =>
      i.type === "dependency-unsatisfied" && i.reason === "not-enabled"
        ? (u.get(i.source) ?? { ...i, needsOtherClaudeCodeVersion: !0 })
        : i,
    ),
  };
}
function Qdd(e, n, o) {
  let r = dIn(e),
    s = [...n.enabled, ...n.disabled].filter((d) => r.has(d.source) && o(d.source));
  if (s.length === 0) return e;
  let c = new Set(
      [...e.errors, ...n.errors.filter((d) => r.has(d.source))]
        .filter(cie)
        .map((d) => d.source)
        .filter(o),
    ),
    u = [...e.disabled, ...s].map((d) => ({ ...d, enabled: d.enabled || c.has(d.source) })),
    { demoted: i } = BEa([...e.enabled, ...u]);
  for (let d of u) d.enabled &&= !i.has(d.source);
  return {
    enabled: [...e.enabled, ...u.filter((d) => d.enabled)],
    disabled: u.filter((d) => !d.enabled),
  };
}
function U(e, n, o) {
  let r = new Set(e.map((a) => a.source)),
    s = new Set(e.filter((a) => a.enabled || n.has(a.source)).map((a) => a.source)),
    c = new Map(e.map((a) => [a.source, a])),
    u = new Set(e.map((a) => Vn(a.source).name)),
    i = new Map();
  for (let a of s) {
    let g = Vn(a).name;
    i.set(g, (i.get(g) ?? 0) + 1);
  }
  let d = [],
    m = !0;
  while (m) {
    m = !1;
    for (let a of e) {
      if (!s.has(a.source) || n.has(a.source)) continue;
      for (let g of a.manifest.dependencies ?? []) {
        let p = vk(ML(g, a.source)),
          h = !Vn(p).marketplace,
          b = h ? H(p) : void 0,
          S = h ? void 0 : `${Vn(p).name}@${em}`,
          M = S !== void 0 && !s.has(p) && s.has(S),
          L = o.get(p),
          x = L !== void 0 && L !== a.source ? L : z(p, a.source),
          I = x !== void 0 && !s.has(p) && !M && s.has(x),
          A = h ? (i.get(p) ?? 0) > 0 || (b !== void 0 && s.has(b)) : s.has(p) || M || I,
          v;
        if (!A) {
          let y = S !== void 0 && !r.has(p) && r.has(S),
            w = x !== void 0 && !r.has(p) && !y && r.has(x);
          v = {
            type: "dependency-unsatisfied",
            source: a.source,
            plugin: a.name,
            dependency: y ? S : w ? x : p,
            reason: (h ? u.has(p) || (b !== void 0 && r.has(b)) : r.has(p) || y || w)
              ? "not-enabled"
              : "not-found",
          };
        } else if (!h && !M) {
          let y = a.depConstraints?.get(g)?.version;
          if (y !== void 0) {
            let w = I ? x : p,
              T = c.get(w),
              D = T?.resolvedVersion ?? T?.manifest.version;
            if (!(I && D === void 0) && !_ro(D, y))
              v = {
                type: "dependency-version-unsatisfied",
                source: a.source,
                plugin: a.name,
                dependency: w,
                required: y,
                installed: D,
              };
          }
        }
        if (v) {
          s.delete(a.source);
          let y = Vn(a.source).name,
            w = i.get(y) ?? 0;
          if (w <= 1) i.delete(y);
          else i.set(y, w - 1);
          d.push(v), (m = !0);
          break;
        }
      }
    }
  }
  let f = new Set(e.filter((a) => a.enabled && !s.has(a.source)).map((a) => a.source)),
    l = new Map();
  for (let a of s) {
    let { name: g, marketplace: p } = Vn(a);
    if (p === Rs && !n.has(a)) l.set(Ft(g), a);
  }
  return {
    demoted: f,
    errors: d.map((a) => {
      if (a.type !== "dependency-unsatisfied" || a.reason !== "not-found") return a;
      let { name: g, marketplace: p } = Vn(a.dependency),
        h =
          p === void 0 || dU(p.toLowerCase()) || Vn(a.source).marketplace === Rs
            ? void 0
            : l.get(Ft(g));
      return h === void 0 ? a : { ...a, sameNameSyncedPlugin: h };
    }),
  };
}
function Sro(e, n) {
  return oe(e, n).map((o) => o.name);
}
function oe(e, n) {
  return n.filter(
    (o) =>
      o.enabled &&
      o.source !== e &&
      (o.manifest.dependencies ?? []).some((r) => kkt(ML(r, o.source), e, o.source)),
  );
}
function Zdd(e, n) {
  let o = new Set([e]),
    r = [],
    s = (c) => {
      for (let { source: u } of oe(c, n)) {
        if (o.has(u)) continue;
        o.add(u), s(u), r.push(u);
      }
    };
  return (s(e), r);
}
function YC(e) {
  return e === !0 || Array.isArray(e);
}
function jze(e) {
  return new Set(
    Object.entries(lc(e)?.enabledPlugins ?? {})
      .filter(([, n]) => YC(n))
      .map(([n]) => n),
  );
}
function ecd(e, n, o, r, s = []) {
  let c = new Set(),
    u = new Set();
  for (let [a, g] of Object.entries(e)) {
    let p = A$(g, o, r);
    if (!p) continue;
    if (p.auto === !0) u.add(a);
    else c.add(a);
  }
  if (u.size === 0) return { orphans: new Set(), unloadable: [], autoCount: 0 };
  let i = new Map(n.map((a) => [a.source, a])),
    d = [];
  for (let a of [...c, ...u]) if (!i.has(a)) d.push(a);
  if (d.length > 0) return { orphans: new Set(), unloadable: d, autoCount: u.size };
  let m = new Set();
  function f(a) {
    if (m.has(a)) return;
    m.add(a);
    let g = i.get(a);
    if (!g) return;
    for (let p of g.manifest.dependencies ?? []) f(ML(p, g.source));
    for (let p of $en(g)) if (e[p]?.length) f(p);
  }
  for (let a of [...c, ...s]) f(a);
  let l = new Set();
  for (let a of u) if (!m.has(a)) l.add(a);
  return { orphans: l, unloadable: [], autoCount: u.size };
}
function tcd(e, n) {
  if (e.size === 0) return "";
  let o = [...e].map((u) => m9e(Vn(u).name)),
    r = 5,
    s = o.length <= r ? o.join(", ") : `${o.slice(0, r).join(", ")}, \u2026`,
    c = n === "user" ? "" : ` --scope ${n}`;
  return `
${e.size} auto-installed ${P(e.size, "dependency", "dependencies")} no longer needed: ${s}. Run \`claude plugin prune${c}\` to remove.`;
}
var Le = /^[A-Za-z0-9][-A-Za-z0-9._]*$/,
  Ae = 64,
  H7s = 256,
  N = 5;
function m9e(e, n = Ae) {
  return e.length <= n && Le.test(e) ? e : od(Xt(e.replace(Vos, ""), 64)) || "\u201C\u201D";
}
function Wze(e) {
  let { name: n, marketplace: o } = Vn(e);
  if (o === void 0) return m9e(n);
  return `${n}@${o}` === e ? `${m9e(n)}@${m9e(o)}` : m9e(e);
}
function BOn(e) {
  return e.startsWith("\u201C") ? e : `"${e}"`;
}
function Gze(e) {
  if (e.length === 0) return "";
  let n = e.length,
    o = e.slice(0, N).map((s) => m9e(Vn(s).name)),
    r = n <= N ? o.join(", ") : `${o.join(", ")}, \u2026`;
  return ` (+ ${n} ${P(n, "dependency", "dependencies")}: ${r})`;
}
function jEa(e, n) {
  if (e.length === 0) return "";
  let o = e.length,
    r = n.map((i) => Vn(i).marketplace).find((i) => i !== void 0),
    s =
      r !== void 0
        ? ` Is the ${BOn(m9e(r, H7s))} marketplace added?`
        : n.length > 0
          ? " Add the dependency's marketplace, then re-run install."
          : "",
    c = e.slice(0, N).map(Wze).join(", "),
    u = o <= N ? `${c}.` : `${c} and ${o - N} more.`;
  return ` \u2014 ${o} ${P(o, "dependency", "dependencies")} still unresolved: ${u}${s}`;
}
function WEa(e) {
  if (!e || e.length === 0) return "";
  return ` \u2014 warning: required by ${e.map(Wze).join(", ")}`;
}
function C4o(e, n) {
  let o = new Map(n.map((f) => [f.source, f])),
    r = new Map();
  for (let f of n) {
    let l = r.get(f.name);
    if (!l || (!l.enabled && f.enabled)) r.set(f.name, f);
  }
  let s = (f, l) => {
      let a = vk(f),
        { name: g, marketplace: p } = Vn(a);
      if (!p) {
        let L = o.get(a) ?? r.get(a),
          x = H(a),
          I = x === void 0 ? void 0 : o.get(x);
        return L?.enabled || !I?.enabled ? (L ?? I) : I;
      }
      let h = o.get(a);
      if (h?.enabled) return h;
      let b = o.get(`${g}@${em}`);
      if (b?.enabled) return b;
      let S = l === void 0 ? void 0 : z(a, l),
        M = S === void 0 ? void 0 : o.get(S);
      if (M?.enabled) return M;
      return h ?? b ?? M;
    },
    c = [],
    u = [],
    i = s(e, void 0),
    d = new Set([e]);
  if (i) d.add(i.source);
  let m = i ? (i.manifest.dependencies ?? []).map((f) => ({ id: f, declaringId: i.source })) : [];
  while (m.length > 0) {
    let f = m.shift();
    if (!f) break;
    let l = ML(f.id, f.declaringId),
      a = s(l, f.declaringId);
    if (!a) {
      if (!d.has(l)) d.add(l), u.push(l);
      continue;
    }
    if (d.has(a.source)) continue;
    d.add(a.source), c.push(a.source);
    for (let g of a.manifest.dependencies ?? []) m.push({ id: g, declaringId: a.source });
  }
  return { closure: c, missing: u };
}
function H(e) {
  let n = Ios(e);
  return n === e || Hin(e) ? void 0 : `${n}@${Zr}`;
}
function Ry() {
  let e = h9e();
  return e ? new Set(e.map((n) => n.name)) : null;
}
function RB() {
  let e = ge("policySettings"),
    n = V(),
    o = O(e),
    r = n === e ? null : O(n),
    { pluginIds: s } = Z().namedByOrganization;
  return o || r || s.size > 0 ? new Set([...(o ?? []), ...(r ?? []), ...s]) : null;
}
function w3r() {
  let e = Kx(),
    n = _(e),
    o = de(n),
    r = o ? e : ge("policySettings"),
    s = pEe();
  if (N7().servedSnapshot) return { enables: r, names: s };
  if (o) return { enables: r, names: e };
  let c = new Map(),
    u = new Set();
  for (let d of n) {
    let m = Object.entries(d.extraKnownMarketplaces ?? {}).filter(([f]) => !u.has(Ft(f)));
    for (let [f, l] of m) c.set(f, l);
    for (let [f] of m) u.add(Ft(f));
  }
  let i = u.size > 0 || n.some((d) => d.strictKnownMarketplaces !== void 0);
  return {
    enables: r,
    names: i
      ? {
          extraKnownMarketplaces: Object.fromEntries(c),
          ...(e?.strictKnownMarketplaces !== void 0 && {
            strictKnownMarketplaces: e.strictKnownMarketplaces,
          }),
        }
      : s,
  };
}
function zA(e) {
  let n = O(V());
  if (n === null || vae()) return n;
  let o = e === void 0 ? Z().vouchedManagedPluginIds : ie(e).vouched,
    r = [...n].filter((s) => Rr(s) === Zr || o.has(Ft(s)));
  return r.length > 0 ? new Set(r) : null;
}
function BPe(e) {
  let n = Ft(e);
  return [...(zA() ?? [])].some((o) => Ft(o) === n);
}
function ie(e) {
  let n = w3r(),
    o = new Set([...(O(n.enables) ?? [])].map(Ft)),
    r = e.filter((i) => o.has(Ft(i.source))),
    s = r.filter((i) => Rr(i.source) !== Zr && !ae(i, n.names)),
    c = new Set(s.map((i) => Ft(i.source))),
    u = new Set(r.map((i) => Ft(i.source)).filter((i) => !c.has(i)));
  return { written: o, fromElsewhere: s, vouched: u };
}
function ncd(e) {
  let { written: n, fromElsewhere: o, vouched: r } = ie(e),
    s = pEe();
  for (let i of o) {
    if (i.modulePath === void 0 || Zke(i.source) !== void 0) continue;
    let m = nt(i.source);
    if (i.readInPlace !== !0)
      t(
        `${m} is enabled by managed settings, but it is not read in place from a local folder its marketplace is registered from: it loads from a copy (the plugin cache, an archive or a seed directory), or that marketplace has no folder of its own. Nothing yet records which source a copy was taken from, so it is not treated as the organization's: its hooks module runs in the user tier, and does not load where only managed hooks may. It is seated when managed settings declare its marketplace under extraKnownMarketplaces as a local directory and that marketplace lists it by a relative path. A plugin delivered from a remote source takes the tier when managed settings enable it and declare its marketplace with a remote source, once its copy matches a recorded hash.`,
        { level: "warn" },
      );
    else if (ae(i, s))
      t(
        `${m} is enabled by managed settings, but the source its marketplace is registered from is named only by ${re}, so it is not treated as the organization's: its hooks module runs in the user tier. It is seated when managed settings the session vouches for (this machine's own, or remote managed settings once the server confirms them) declare that source for its marketplace under extraKnownMarketplaces.`,
        { level: "warn" },
      );
    else
      t(
        `${m} is enabled by managed settings, but managed settings do not name the source its marketplace is registered from, so it is not treated as the organization's: its hooks module runs in the user tier. It is seated when the marketplace is registered from the source that managed settings declare for it under extraKnownMarketplaces.`,
        { level: "warn" },
      );
  }
  let c = G(_(Kx()))
      ? "settings it does vouch for list or enable plugins on this machine"
      : "a managed settings source on this machine was not read whole (a load error, or a plugin key it could not apply), so what it says of plugins is not known",
    u = new Set([...(O(ge("policySettings")) ?? [])].map(Ft));
  for (let i of e) {
    let d = Ft(i.source);
    if (i.modulePath !== void 0 && Rr(i.source) !== Zr && u.has(d) && !n.has(d))
      t(
        `${nt(i.source)} is enabled only by ${re}, while ${c}, so it is not treated as the organization's: its hooks module runs in the user tier, and does not load where only managed hooks may. It can be seated only once managed settings the session vouches for enable it: this machine's own, or remote managed settings once the server confirms them.`,
        { level: "warn" },
      );
  }
  Z().vouchedManagedPluginIds = r;
}
function ae(e, n, o) {
  let r = Rr(e.source),
    s = e.marketplaceSource;
  if (r === void 0 || s === void 0 || e.readInPlace !== !0 || dU(Ft(r))) return !1;
  if (of(r)) return zen(s) || M$t(s, o, { policySettings: n, declaredUnder: r });
  return M$t(s, o, { policySettings: n, declaredUnder: eTa(r, n) ? r : void 0 });
}
var re =
  "managed settings this session does not vouch for (such as remote managed settings the server has not confirmed this session, or a document your user account can write)";
function V() {
  let e = Kx();
  return de(_(e)) ? e : ge("policySettings");
}
function de(e) {
  return G(e) || ZNa();
}
function O(e) {
  let n = vae();
  if (n) return new Set(n.managedIds);
  let o = e?.enabledPlugins;
  if (!o) return null;
  let r = new Set();
  for (let [s, c] of Object.entries(o)) if (c === !0 && s.includes("@")) r.add(vk(s));
  return r.size > 0 ? r : null;
}
function h9e(e = ge("policySettings")?.enabledPlugins) {
  if (!e) return null;
  let n = new Set(ANa()),
    o = [];
  for (let [r, s] of Object.entries(e)) {
    if (typeof s !== "boolean" || !r.includes("@")) continue;
    let { name: c, marketplace: u } = Vn(r);
    if (c) {
      let i = `${c}@${u ?? ""}` === r;
      o.push({
        name: c,
        marketplace: i ? (u ?? "") : "",
        enabled: s,
        ...(!s && n.has(r) && { heldOff: !0 }),
      });
    }
  }
  return o.length > 0 ? o : null;
}
function N7s(e) {
  return {
    enabled: e.enabled,
    name: e.name,
    ...(e.marketplace !== "" && !dU(Ft(e.marketplace)) && { marketplace: e.marketplace }),
  };
}
function jPe(e, n, o) {
  if (!e) return { outcome: "unmatched" };
  let r = Ft(n),
    s = e.filter((d) => zos(d).some((m) => Ft(m) === r)),
    c = s.some((d) => d.enabled) ? s.filter((d) => d.heldOff !== !0) : s,
    u = c[0];
  if (u === void 0) return { outcome: "unmatched" };
  let i = c.find((d) => !d.enabled);
  if (i) return { outcome: "locked", entry: i };
  if (o !== void 0 && c.some((d) => !dU(Ft(d.marketplace)) && Ft(d.marketplace) === Ft(o)))
    return { outcome: "admitted" };
  return { outcome: "locked", entry: u };
}
function C4() {
  let e = vae();
  if (e) return e.order;
  let n = QNe() || OZr(),
    o = rs().includes("userSettings") ? ge("userSettings") : null,
    r = yat(),
    s = n ? void 0 : D7s(void 0, r),
    c = s !== void 0 && s.outermost.length > 0,
    u = eFe(),
    i = u && !n && p9e(),
    d = !n && !c && u && !i,
    m = !n && !c && !d,
    f = n ? Kx() : m ? o : null,
    l = n ? ge("policySettings") : null,
    a = ["prependPlugins", "appendPlugins"],
    g = m && (K() || Ed()),
    p = a.map((v) => f?.[v]?.map(C).filter((y) => !(g && AWt(y)))),
    h = s ?? D7s(p[0]),
    S = n && h.outermost.length === 0 ? D7s(l?.prependPlugins?.map(C)) : h,
    M = S.outermost.length > 0 ? S : h,
    x = u && !i && M.outermost.length === 0 && (!n || qdd) ? Vdd() : M,
    [I, A] = a.map((v, y) => {
      let w = p[y] ?? Oe({ key: v, slot: l, holder: f, outermost: x.outermost });
      return {
        ids: w,
        from: w === void 0 ? "none" : n ? "policy" : "user",
        shadowed: !m && o?.[v] !== void 0,
      };
    });
  return {
    prepend: (I.ids ?? []).filter(Ne),
    append: A.ids ?? [],
    from: { prepend: I.from, append: A.from },
    shadowed: a.filter((v, y) => [I, A][y].shadowed),
    ...(c && { shadowedBy: "seat" }),
    ...(d && { shadowedBy: "host" }),
    ...x,
    ...(r && { outermost: [Uze, ...x.outermost] }),
  };
}
function Ne(e) {
  return e !== Uze;
}
function C(e) {
  return vk(Ft(e));
}
function Oe({ key: e, slot: n, holder: o, outermost: r }) {
  let s = n?.[e]?.map(C);
  if (s === void 0) return;
  let c = _(o);
  if (e === "prependPlugins" && G(c)) return;
  let u = new Set(
    c
      .flatMap((i) => [
        ...(i.prependPlugins ?? []),
        ...(i.appendPlugins ?? []),
        ...Object.keys(i.enabledPlugins ?? {}),
      ])
      .map(C),
  );
  return s.filter((i) => !u.has(i) && !r.includes(i));
}
function _(e) {
  return [e ?? {}, ...kZ()];
}
function G(e) {
  return e.some(
    (n) =>
      (n.prependPlugins?.length ?? 0) > 0 ||
      (n.appendPlugins?.length ?? 0) > 0 ||
      Object.values(n.enabledPlugins ?? {}).some((o) => o !== !1),
  );
}
function b3r() {
  let e = vae();
  if (e) return [...e.managedIds];
  return [ge("policySettings"), V()]
    .flatMap((n) => Object.entries(n?.enabledPlugins ?? {}))
    .filter(([n, o]) => YC(o) && n.includes("@"))
    .map(([n]) => vk(n));
}
function O$t() {
  return Og() || b3r().length > 0;
}
function jOn() {
  let e = b3r();
  return e.length > 0 ? new Set(e) : null;
}
function _at(e) {
  let n = Ft(e);
  return Og() || b3r().some((o) => Ft(o) === n);
}
export {
  yat,
  $On,
  Uze,
  d7,
  Vdd,
  h3r,
  g3r,
  Bze,
  p9e,
  O7s,
  I7s,
  M7s,
  P$t,
  QNe,
  gro,
  D7s,
  qdd,
  y3r,
  _3r,
  Ydd,
  A$,
  $Ea,
  yro,
  L7s,
  UEa,
  ML,
  $en,
  kkt,
  UOn,
  A4o,
  S3r,
  _ro,
  Xdd,
  Jdd,
  BEa,
  Qdd,
  Sro,
  Zdd,
  YC,
  jze,
  ecd,
  tcd,
  H7s,
  m9e,
  Wze,
  BOn,
  Gze,
  jEa,
  WEa,
  C4o,
  Ry,
  RB,
  w3r,
  zA,
  BPe,
  ncd,
  h9e,
  N7s,
  jPe,
  C4,
  b3r,
  O$t,
  jOn,
  _at,
};
