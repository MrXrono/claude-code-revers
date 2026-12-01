// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { da } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y, ts, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { m1, FY, mWt, h1, YEe, oC, em, Zg, Zr, vk, uU, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { zo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { FL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Es, rs, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { vfe } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { o, T, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { Fj, tFe, Wen, Ah } from "/$bunfs/root/chunk-gtkb116k.js";
import { TYe, WHe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { K4e, KUi } from "/$bunfs/root/chunk-y599fsff.js";
import { I9, sNt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { i_t } from "/$bunfs/root/chunk-jss43h1e.js";
import { UOo, hc, Qje, Hme, qCe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { l6l } from "/$bunfs/root/chunk-jgkena3t.js";
import { MAe, Cbo } from "/$bunfs/root/chunk-7z445x5q.js";
import { Bkr } from "/$bunfs/root/chunk-ytcrshsk.js";
import { TRo } from "/$bunfs/root/chunk-z2akfq16.js";
import { uKe, fy } from "/$bunfs/root/chunk-7yhstyjw.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { hostname as _n } from "os";
import { dirname as mn, join as yn } from "path";
var wn = f(() =>
    u({ version: x(1), choice: j(["accepted", "declined"]), decidedAt: o(), hostname: o() }),
  ),
  je = "cloud-plugins-consent";
function Me() {
  return ut.state(je);
}
function hxt() {
  return yn(ot(), "state", `${je}.json`);
}
async function We(e) {
  let n;
  try {
    n = await e.readText();
  } catch (r) {
    return (
      t(`cloud-plugins consent: store unreadable (${d(r)})`, { level: "warn" }), "unreadable"
    );
  }
  if (n === void 0) return "unset";
  try {
    let r = wn().safeParse(te(n));
    return r.success && r.data.hostname === e.hostname() ? r.data.choice : "unset";
  } catch {
    return "unset";
  }
}
async function Sn(e) {
  let n = await We(e);
  return n === "unreadable" ? "unset" : n;
}
function kn(e, n) {
  return n === "declined" || (n === "unset" && e) ? "declined" : "accepted";
}
async function FQa(e, n) {
  try {
    return (
      await n.writeText(
        y(
          { version: 1, choice: e, decidedAt: n.now().toISOString(), hostname: n.hostname() },
          null,
          2,
        ) +
          `
`,
      ),
      !0
    );
  } catch (r) {
    return (t(`cloud-plugins consent: answer not saved (${d(r)})`, { level: "warn" }), !1);
  }
}
function F1n(e) {
  return {
    readText: async () => {
      if (e) {
        let n = await e.readText([Me()]);
        if (!n.ok) throw Error("cloud-plugins consent read failed");
        let r = n.value.items[0];
        return r.found ? r.value : void 0;
      }
      try {
        return await Xn().read(hxt());
      } catch (n) {
        if (q(n)) return;
        throw n;
      }
    },
    writeText: async (n) => {
      if (e) {
        if (!(await e.write(Me(), n, { mode: 384 })).ok)
          throw Error("cloud-plugins consent write failed");
        return;
      }
      let r = hxt();
      await Xn().mkdir(mn(r), 448), await Xn().atomicWrite(r, n, 384);
    },
    now: () => new Date(),
    hostname: _n,
  };
}
function $Qa() {
  return { value: null, persisted: !1, given: !1 };
}
async function nun(e, n, r) {
  let { answer: s, given: g } = await bn(e, n);
  if (s !== "accepted" || g || r === void 0 || !(await r.storeUntrusted().catch(() => !0)))
    return s;
  return (Rn(r.onUntrusted), "unset");
}
async function bn(e, n) {
  let r = !1;
  if (e.value === null)
    (r = !0), (e.value = Sn(n).then((L) => ((e.persisted = L !== "unset"), L))), (e.given = !1);
  let { value: s, given: g } = e,
    S = await s;
  if (S !== "accepted" || r) return { answer: S, given: g };
  let E = await We(n),
    { value: b, given: h } = e;
  if (b !== null && b !== s) return { answer: await b, given: h };
  if (E === "accepted") e.persisted = !0;
  let N = kn(e.persisted, E);
  if (N === "declined")
    return ((e.value = Promise.resolve(N)), (e.given = !1), { answer: N, given: !1 });
  return { answer: N, given: g };
}
function Rn(e) {
  try {
    e?.();
  } catch (n) {
    t(`cloud-plugins consent: callback failed (${d(n)})`, { level: "warn" });
  }
}
var Ke = ["userSettings", "projectSettings", "localSettings", "flagSettings"],
  Cn = new Set(["userSettings", "flagSettings"]),
  Pn = Es.toReversed(),
  En = 200,
  Fn = 32,
  Ee = 2000,
  vn = 256,
  Tn = 1024,
  An = 140,
  On = 128,
  Nn = 256,
  Dn = 16,
  Ln = 128,
  xn = 262144,
  In = new Set([fy, "claude-code-marketplace"]),
  Mn = new Set(["https:", "ssh:", "git+ssh:", "git+https:"]),
  $e = new Set(["http:", "git:", "git+http:"]),
  jn = new Set(["ssh:", "git+ssh:"]),
  Wn = new Set(["https:"]),
  $n = /^[\x21-\x7e]+$/,
  Un = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\/[A-Za-z0-9._-]+$/,
  Bn = /^(?:([A-Za-z0-9][A-Za-z0-9._-]*)@)?(\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9][A-Za-z0-9._-]*):(.*)$/,
  Kn = /^[A-Za-z0-9][A-Za-z0-9+.-]*::/,
  Hn = /^[A-Za-z0-9._/@+][A-Za-z0-9._/@+-]*$/,
  Yn = /^[A-Za-z0-9._/@+][A-Za-z0-9._/@+ -]*$/,
  He = /(?:^|[/:])\.\.(?:$|[/?#;])/,
  Ye = /%2e|%2f|%5c|%3b|%3f|%23|\\/i,
  Gn = /^[^:]*:\/\/[^/?#]*%/,
  zn = [
    "invalid_id",
    "invalid_value",
    "directory_loaded",
    "unknown_builtin",
    "ambiguous_marketplace",
    "blocked_by_policy",
    "not_installed_here",
    "unknown_marketplace",
    "untrusted_for_folder",
    "reserved_name_conflict",
    "not_provided_by_container",
    "local_marketplace",
    "needs_credentials",
    "insecure_transport",
    "invalid_marketplace",
    "over_cap",
    "guard_builtin_not_own_choice",
  ];
function X_o(e) {
  let n = mt(),
    r = [],
    s = new Map(),
    g = [],
    S = nt(e),
    E = { byPolicy: Ue(e.policyRefusedMarketplaces), asReserved: Ue(e.reservedNameConflicts) };
  for (let [A, F] of [...Zn(e, n)].sort(([z], [V]) => me(z, V))) {
    let z = Rr(A) ?? "",
      V = s.get(z) ?? tt(z, e, E);
    s.set(z, V);
    let M = et(A, F, z, V, S, e);
    if (M !== void 0) {
      if ((n[M]++, M !== "directory_loaded")) r.push({ id: A, reason: M });
      continue;
    }
    let ee = {
      id: A,
      value: F.value === !0,
      ownMention: F.ownMention,
      marketplace: z,
      declaration: V.kind === "declare" && F.value === !0 ? V.source : void 0,
    };
    g.push(ee), g.push(...uU(A).map((W) => ({ ...ee, id: W })));
  }
  let b = ht(gt(g, n, r), n, r),
    h = {
      enabledPlugins: Object.fromEntries(b.map(({ id: A, value: F }) => [A, F])),
      extraKnownMarketplaces: Object.fromEntries(
        b
          .flatMap(({ marketplace: A, declaration: F }) =>
            F === void 0 ? [] : [[A, { source: F }]],
          )
          .sort(([A], [F]) => me(A, F)),
      ),
    },
    N = {
      forwarded: b.length,
      forwardedDisabled: U(b, ({ value: A }) => !A),
      marketplacesDeclared: Object.keys(h.extraKnownMarketplaces).length,
      dropped: n,
    };
  r.sort((A, F) => me(A.id, F.id));
  let L = Jn(e)
    ? "over_read_cap"
    : !YEe(h).safeParse(h).success
      ? "schema_rejected"
      : Buffer.byteLength(Vn(h), "utf8") > xn
        ? "too_large"
        : void 0;
  if (L !== void 0)
    return {
      patch: { enabledPlugins: {}, extraKnownMarketplaces: {} },
      dropped: [...r, ...b.map(({ id: A }) => ({ id: A, reason: "over_cap" }))].sort((A, F) =>
        me(A.id, F.id),
      ),
      counts: {
        forwarded: 0,
        forwardedDisabled: 0,
        marketplacesDeclared: 0,
        dropped: { ...n, over_cap: n.over_cap + b.length },
      },
      refusedWhole: L,
    };
  return { patch: h, dropped: r, counts: N };
}
function Vn(e) {
  return y(m1(e));
}
function Ge(e) {
  return {
    forwarded: e.forwarded,
    forwarded_disabled: e.forwardedDisabled,
    marketplaces_declared: e.marketplacesDeclared,
    ...Object.fromEntries(zn.map((n) => [`dropped_${n}`, e.dropped[n]])),
  };
}
function qn(e, n) {
  if (!k(n)) return { kind: "drop", reason: "invalid_marketplace" };
  switch (Q(n, "source")) {
    case "github":
      return it(e, n);
    case "git":
      return at(e, n);
    case "url":
      return dt(e, n);
    case "directory":
    case "file":
    case "npm":
    case "settings":
      return { kind: "drop", reason: "local_marketplace" };
    default:
      return { kind: "drop", reason: "invalid_marketplace" };
  }
}
function Zn(e, n) {
  let r = new Map(),
    s = new Set();
  for (let g of Ke) {
    let S = e.enabledPluginsByTier[g];
    if (!k(S)) continue;
    let E = Cn.has(g) || (g === "localSettings" && e.localSettingsAreOwnChoice),
      b = Object.keys(S);
    n.over_cap += Math.max(0, b.length - Ee);
    for (let h of b.slice(0, Ee)) {
      let N = S[h],
        L = ze(S, h);
      if (N === void 0 || L === void 0) continue;
      if (!Fj.includes(g) && e.trustedOnlyBuiltinIds.has(L.toLowerCase())) {
        n.guard_builtin_not_own_choice++;
        continue;
      }
      if (!Qn(L)) {
        s.add(L);
        continue;
      }
      let A = r.get(L);
      r.set(L, {
        value: N,
        ownChoice: (A?.ownChoice ?? !1) || (E && N === !0),
        ownMention: (A?.ownMention ?? !1) || (E && typeof N === "boolean"),
      });
    }
  }
  return ((n.invalid_id += s.size), r);
}
function Jn(e) {
  return Ke.some((n) => {
    let r = e.enabledPluginsByTier[n];
    return k(r) && Object.keys(r).length > Ee;
  });
}
function Qn(e) {
  return e.length <= vn && h1().safeParse(e).success;
}
function et(
  e,
  n,
  r,
  s,
  g,
  { installedPluginIds: S, builtinPluginIds: E, directoryPluginsAllowedByPolicy: b },
) {
  let h = r.toLowerCase();
  if (h === em) return "directory_loaded";
  if (typeof n.value !== "boolean") return "invalid_value";
  if (h === Zg && !b) return "blocked_by_policy";
  if (h === Zr && !E.has(e)) return "unknown_builtin";
  if (n.value && g.has(e.toLowerCase())) return "blocked_by_policy";
  if (s.kind === "drop" && n.value) return s.reason;
  if (n.value && !n.ownChoice && !S.has(e) && h !== Zr && h !== Zg) return "not_installed_here";
  return;
}
function nt({ enabledPluginsByTier: e }) {
  let n = e.policySettings;
  return new Set(
    k(n)
      ? Object.keys(n)
          .filter((r) => n[r] === !1)
          .flatMap((r) => ze(n, r) ?? [])
          .map((r) => r.toLowerCase())
      : [],
  );
}
function ze(e, n) {
  let r = vk(n),
    s = [r, ...uU(r)],
    g = s.indexOf(n);
  return s.slice(0, g === -1 ? s.length : g).some((E) => Object.hasOwn(e, E) && e[E] !== void 0)
    ? void 0
    : r;
}
function Ue(e) {
  return new Set([...e].map((n) => n.toLowerCase()));
}
function tt(e, n, r) {
  let s = e.toLowerCase();
  if (s === Zr || s === Zg) return { kind: "reserved" };
  if (r.byPolicy.has(s)) return { kind: "drop", reason: "blocked_by_policy" };
  let g = rt(e, n),
    S = FY.has(s);
  if (g === void 0 && n.marketplaceRestrictionPolicyActive && s !== fy)
    return { kind: "drop", reason: S ? "blocked_by_policy" : Be(e, n) };
  if (S)
    return r.asReserved.has(s)
      ? { kind: "drop", reason: "reserved_name_conflict" }
      : In.has(s)
        ? { kind: "reserved" }
        : { kind: "drop", reason: "not_provided_by_container" };
  if (mWt(e)) return { kind: "drop", reason: "reserved_name_conflict" };
  if (g === void 0) return { kind: "drop", reason: Be(e, n) };
  return qn(e, g);
}
function Be(e, n) {
  return st(e, n) ? "untrusted_for_folder" : "unknown_marketplace";
}
function rt(e, n) {
  let r = k(n.registeredMarketplaces) ? Q(n.registeredMarketplaces, e) : void 0;
  if (r !== void 0) return k(r) ? (Q(r, "source") ?? null) : null;
  for (let s of Pn) {
    if (kf.has(s) && !n.folderTrustedForProjectPlugins) continue;
    let g = Ve(n, s, e);
    if (g !== void 0) return k(g) ? (Q(g, "source") ?? null) : null;
  }
  return;
}
function st(e, n) {
  return !n.folderTrustedForProjectPlugins && [...kf].some((r) => Ve(n, r, e) !== void 0);
}
function Ve(e, n, r) {
  let s = e.declaredMarketplacesByTier[n];
  return k(s) ? Q(s, r) : void 0;
}
function it(e, n) {
  let r = Q(n, "repo");
  if (typeof r !== "string" || r.length > An || !Un.test(r) || r.split("/").some(Je))
    return { kind: "drop", reason: "invalid_marketplace" };
  let s = Ze(n);
  return s === void 0
    ? { kind: "drop", reason: "invalid_marketplace" }
    : ve(e, { source: "github", repo: r, ...s });
}
function at(e, n) {
  let r = Q(n, "url"),
    s = qe(r);
  if (s === void 0) return { kind: "drop", reason: "invalid_marketplace" };
  let g = pt(s);
  if (g !== "network") return { kind: "drop", reason: g };
  if (!i_t(s)) return { kind: "drop", reason: "invalid_marketplace" };
  let S = Ze(n);
  return S === void 0
    ? { kind: "drop", reason: "invalid_marketplace" }
    : ve(e, { source: "git", url: s, ...S });
}
function dt(e, n) {
  let r = qe(Q(n, "url"));
  if (r === void 0) return { kind: "drop", reason: "invalid_marketplace" };
  let s = Q(n, "headers");
  if (Q(n, "headersHelper") !== void 0 || (s !== void 0 && !(k(s) && Object.keys(s).length === 0)))
    return { kind: "drop", reason: "needs_credentials" };
  let g = Qe(r, Wn);
  return g === "network" ? ve(e, { source: "url", url: r }) : { kind: "drop", reason: g };
}
function qe(e) {
  return typeof e === "string" && e.length > 0 && e.length <= Tn && $n.test(e) ? e : void 0;
}
function Ze(e) {
  let n = Q(e, "ref"),
    r = Q(e, "path"),
    s = Q(e, "sparsePaths"),
    g = Q(e, "skipLfs");
  if (
    (n !== void 0 && !lt(n)) ||
    (r !== void 0 && !ct(r)) ||
    (s !== void 0 && !ft(s)) ||
    (g !== void 0 && typeof g !== "boolean")
  )
    return;
  return {
    ...(n !== void 0 && { ref: n }),
    ...(r !== void 0 && { path: r }),
    ...(s !== void 0 && { sparsePaths: s }),
    ...(g !== void 0 && { skipLfs: g }),
  };
}
function lt(e) {
  return typeof e === "string" && e.length <= On && Hn.test(e) && !e.split("/").some(Je);
}
function ct(e) {
  return typeof e === "string" && e.length <= Nn && Xe(e);
}
function ft(e) {
  return (
    Array.isArray(e) &&
    e.length <= Dn &&
    e.every((n) => typeof n === "string" && n.length <= Ln && Xe(n))
  );
}
function Xe(e) {
  return Yn.test(e) && !e.startsWith("/") && !e.split("/").some((n) => n === "..");
}
function Je(e) {
  return e === "." || e === "..";
}
function ve(e, n) {
  return oC("extraKnownMarketplaces").safeParse({ [e]: { source: n } }).success
    ? { kind: "declare", source: n }
    : { kind: "drop", reason: "invalid_marketplace" };
}
function pt(e) {
  if (e.startsWith("-") || Kn.test(e) || vfe(e)) return "invalid_marketplace";
  if (e.includes("://")) return Qe(e, Mn);
  if (/^[A-Za-z]:[\\/]/.test(e) || /^[./~]/.test(e)) return "local_marketplace";
  let n = Bn.exec(e);
  if (n === null) return "invalid_marketplace";
  let [, , r = "", s = ""] = n;
  if (s.length === 0 || /^[-:]/.test(s) || He.test(s) || Ye.test(s)) return "invalid_marketplace";
  if (/[?#]/.test(s)) return "needs_credentials";
  return en(r) ? "local_marketplace" : "network";
}
function Qe(e, n) {
  let r;
  try {
    r = new URL(e);
  } catch {
    return "invalid_marketplace";
  }
  if (r.protocol === "file:") return "local_marketplace";
  if (
    !(n.has(r.protocol) || $e.has(r.protocol)) ||
    Gn.test(e) ||
    r.hostname === "" ||
    /^\[?-/.test(r.hostname) ||
    r.username.startsWith("-")
  )
    return "invalid_marketplace";
  if (
    r.password !== "" ||
    (r.username !== "" && !jn.has(r.protocol)) ||
    r.search !== "" ||
    r.hash !== "" ||
    e.includes("?") ||
    e.includes("#")
  )
    return "needs_credentials";
  if (en(r.hostname)) return "local_marketplace";
  if (He.test(e) || Ye.test(e)) return "invalid_marketplace";
  return $e.has(r.protocol) ? "insecure_transport" : "network";
}
function en(e) {
  return KUi(e, "address") || K4e(e) || !/[.:]/.test(e.replace(/\.+$/, ""));
}
function gt(e, n, r) {
  let s = new Map();
  for (let { marketplace: g, declaration: S } of e)
    if (S !== void 0) {
      let E = g.toLowerCase(),
        b = s.get(E) ?? new Set();
      b.add(ts(m1(S))), s.set(E, b);
    }
  return e.filter(({ id: g, marketplace: S, declaration: E }) => {
    if (E === void 0 || (s.get(S.toLowerCase())?.size ?? 0) <= 1) return !0;
    return (n.ambiguous_marketplace++, r.push({ id: g, reason: "ambiguous_marketplace" }), !1);
  });
}
function ht(e, n, r) {
  let s = new Set(_t(e).slice(0, Fn)),
    g = e.filter(({ declaration: b, marketplace: h }) => b === void 0 || s.has(h)),
    S = [
      ...g.filter(({ value: b, ownMention: h }) => h && !b),
      ...g.filter(({ value: b, ownMention: h }) => h && b),
      ...g.filter(({ value: b, ownMention: h }) => !h && b),
      ...g.filter(({ value: b, ownMention: h }) => !h && !b),
    ]
      .slice(0, En)
      .sort((b, h) => me(b.id, h.id)),
    E = new Set(S.map(({ id: b }) => b));
  for (let { id: b } of e) if (!E.has(b)) n.over_cap++, r.push({ id: b, reason: "over_cap" });
  return S;
}
function _t(e) {
  let n = e.filter(({ declaration: g }) => g !== void 0),
    r = C(n.filter(({ ownMention: g }) => g).map(({ marketplace: g }) => g)).sort(),
    s = new Set(r);
  return [
    ...r,
    ...C(n.map(({ marketplace: g }) => g))
      .filter((g) => !s.has(g))
      .sort(),
  ];
}
function me(e, n) {
  return e < n ? -1 : e > n ? 1 : 0;
}
function mt() {
  return {
    invalid_id: 0,
    invalid_value: 0,
    directory_loaded: 0,
    unknown_builtin: 0,
    ambiguous_marketplace: 0,
    blocked_by_policy: 0,
    not_installed_here: 0,
    unknown_marketplace: 0,
    untrusted_for_folder: 0,
    reserved_name_conflict: 0,
    not_provided_by_container: 0,
    local_marketplace: 0,
    needs_credentials: 0,
    insecure_transport: 0,
    invalid_marketplace: 0,
    over_cap: 0,
    guard_builtin_not_own_choice: 0,
  };
}
function Q(e, n) {
  return Object.hasOwn(e, n) ? e[n] : void 0;
}
function nn({
  admission: e,
  readChoices: n,
  transport: r,
  clock: s,
  bound: g,
  onNotice: S,
  onOutcome: E,
  onState: b,
}) {
  let h = g === void 0 ? {} : { bound: g },
    N = "idle",
    L = null,
    A = (_) => {
      if (((N = _), _ !== "skipped")) L = null;
      ce(() => b?.(_), Se);
    },
    F = null,
    z = null,
    V = !1,
    M = null,
    ee = !1,
    W = null,
    G = null,
    pe = !1;
  function ne(_, R) {
    if (R === "read_failed" || R === "internal_error" || R === "refused_whole")
      m("ccr_cloud_plugins_forward", R, h);
    (L = R),
      A("skipped"),
      l("tengu_cloud_plugins_skipped", { reason: p(R), ...h, reattach: _.reattach });
  }
  function le(_) {
    ce(() => E?.(_), Se);
    let R = y(
      _.refusedByWorker === void 0
        ? [_.forwarded, _.forwardedDisabled, _.loaded, _.notApplied, _.stayed]
        : ["refused", _.refusedByWorker, _.stayed],
    );
    if (R !== M || (_.messageWentFirst && !ee))
      ce(() => {
        S(_), (M = R), (ee = _.messageWentFirst);
      }, Se);
  }
  function fe(_, R, v, H) {
    let Y = W !== null;
    return {
      forwarded: R.forwarded,
      forwardedDisabled: R.forwardedDisabled,
      loaded: Y ? null : v,
      stayed: R.stayed,
      notApplied: H || Y,
      messageWentFirst: !Y && !H && _.messageWentFirst,
      ...(W !== null && { refusedByWorker: W.reason }),
    };
  }
  function ie(_) {
    return ce(() => r.post(_), kt);
  }
  function oe(_, R, v, H) {
    V = !0;
    let Y = ie({ subtype: "apply_flag_settings", settings: { [MAe]: R.patch } }),
      de = () => Te(_, H) === "current";
    return (
      Y.response.then(
        () => {
          if (de()) W = null;
        },
        (_e) => {
          let re = St(_e);
          if (
            (l("tengu_cloud_plugins_apply_unconfirmed", {
              at: p(v),
              ...h,
              standing: p(Te(_, H)),
              ...(re !== null && { refused_by_worker: p(re) }),
            }),
            re !== null && de())
          )
            (W = { reason: re, generation: H }), le(fe(_, R, null, !0));
        },
      ),
      Y
    );
  }
  function he(_, R) {
    let v = X_o(R);
    if (
      (l("tengu_cloud_plugins_forwarded", {
        ...Ge(v.counts),
        refused_whole: v.refusedWhole !== void 0,
        ...h,
        reattach: _.reattach,
      }),
      v.refusedWhole !== void 0)
    ) {
      le({
        forwarded: 0,
        forwardedDisabled: 0,
        loaded: null,
        stayed: v.dropped,
        notApplied: !0,
        messageWentFirst: !1,
      }),
        ne(_, "refused_whole");
      return;
    }
    if (
      v.counts.forwarded === 0 &&
      v.counts.marketplacesDeclared === 0 &&
      !_.reattach &&
      !_.workerKnownAtConnect &&
      !V
    ) {
      if (v.dropped.length > 0)
        le({
          forwarded: 0,
          forwardedDisabled: 0,
          loaded: null,
          stayed: v.dropped,
          notApplied: !1,
          messageWentFirst: !1,
        });
      ne(_, "nothing_to_forward");
      return;
    }
    let H = {
      patch: v.patch,
      patchKey: y(v.patch),
      forwardedEnabledIds: new Set(
        Object.entries(v.patch.enabledPlugins)
          .filter(([, Y]) => Y)
          .map(([Y]) => Y.toLowerCase()),
      ),
      forwarded: v.counts.forwarded,
      forwardedDisabled: v.counts.forwardedDisabled,
      stayed: v.dropped,
    };
    if (((_.plan = H), A("waiting_for_worker"), _.generation !== null))
      (_.earlyApply = "skipped"), B(_, H, _.generation, "connect");
    else
      Ae(oe(_, H, "connect", null)).then((Y) => {
        _.earlyApply = Y;
      });
  }
  function B(_, R, v, H) {
    if (_.handledGeneration !== null && v <= _.handledGeneration) return;
    let Y = _.handledGeneration !== null;
    (_.handledGeneration = v), (_.reloadTaken = !1), (W = yt(v, _, W)), (ee = !1);
    let de = () => Te(_, v),
      _e = (X) => {
        l("tengu_cloud_plugins_reload", {
          early_apply: p(_.earlyApply),
          generation_changed: Y,
          install_frames_seen: _.installFrames,
          forwarded_enabled: R.forwardedEnabledIds.size,
          ...h,
          reattach: _.reattach,
          ...X,
        });
      };
    A("posted");
    let re = null,
      we = (X, w, K) => {
        let D = X === "accepted" && w === "accepted";
        if (de() === "current") {
          if (((_.reloadTaken = D), D && W === null)) G = { generation: v, patchKey: R.patchKey };
          let J = X === "session_inactive" || w === "session_inactive";
          if (!D) {
            if (J) a("ccr_cloud_plugins_forward", "session_inactive", { ...h });
            else m("ccr_cloud_plugins_forward", "posts_refused", { ...h });
            le(fe(_, R, null, !0));
          } else if (W !== null) a("ccr_cloud_plugins_forward", "refused_by_worker", { ...h });
          else c("ccr_cloud_plugins_forward", { ...h, message_went_first: _.messageWentFirst });
          A(D ? "settled" : "failed");
        }
        K.then((J) => {
          if (
            (_e({
              apply_outcome: p(X),
              reload_outcome: p(w),
              standing: p(de()),
              message_went_first: _.messageWentFirst,
              reload_rtt_ms: re === null ? -1 : s.now() - re,
              answered: J !== null,
              loaded_of_forwarded: J?.loaded ?? -1,
              worker_error_count: J?.workerErrors ?? -1,
            }),
            de() === "current" && (D || J !== null))
          ) {
            if ((le(fe(_, R, J?.loaded ?? null, !1)), (_.messageWentFirst = !1), J !== null)) {
              if (((_.reloadTaken = !0), W === null)) G = { generation: v, patchKey: R.patchKey };
              A("settled");
            }
          }
        });
      };
    Ae(oe(_, R, H, v)).then((X) => {
      if (X !== "accepted" || de() !== "current") {
        we(X, "not_posted", Promise.resolve(null));
        return;
      }
      re = s.now();
      let w = ie({ subtype: "reload_plugins" }),
        K = w.response.then(
          (D) => Rt(R, D),
          () => null,
        );
      Ae(w).then((D) => {
        we(X, D, K);
      });
    });
  }
  function ue(_) {
    return (
      G !== null &&
      _.generation === G.generation &&
      (_.plan === null || _.plan.patchKey === G.patchKey)
    );
  }
  function ae(_) {
    let R = pe && !(G !== null && z === G.generation);
    return (
      (pe = !1),
      {
        reattach: _,
        workerKnownAtConnect: z !== null,
        reloadTaken: !1,
        messageWentFirst: R,
        closed: !1,
        plan: null,
        generation: z,
        handledGeneration: null,
        earlyApply: "pending",
        installFrames: 0,
      }
    );
  }
  return {
    connected({ reattach: _ }) {
      if (F !== null) F.closed = !0;
      let R = ae(_);
      F = R;
      let v = ce(e, () => "internal_error");
      if (v !== "admitted") {
        ne(R, v);
        return;
      }
      A("reading"),
        Promise.resolve()
          .then(n)
          .then(
            (H) => {
              if (!R.closed)
                ce(
                  () => he(R, H),
                  () => ne(R, "internal_error"),
                );
            },
            () => {
              if (!R.closed) ne(R, "read_failed");
            },
          );
    },
    workerUp(_) {
      if (z !== null && _ < z) return;
      if (((z = _), F === null || (F.generation !== null && _ <= F.generation))) return;
      F.generation = _;
      let R = F,
        v = R.plan;
      if (v !== null)
        ce(
          () => B(R, v, _, "worker_up"),
          () => ne(R, "internal_error"),
        );
    },
    pluginInstallFrame() {
      if (F !== null) F.installFrames++;
    },
    messageSent() {
      if (F === null) {
        pe = !0;
        return;
      }
      if (!F.reloadTaken && N !== "skipped" && !ue(F)) F.messageWentFirst = !0;
    },
    disconnected() {
      if (F !== null) (F.closed = !0), (F = null);
      A("idle");
    },
    state: () => N,
    skipped: () => (N === "skipped" ? L : null),
  };
}
function Te(e, n) {
  return e.closed ? "disconnected" : e.handledGeneration === n ? "current" : "superseded";
}
function yt(e, n, r) {
  if (r === null || r.generation === e) return r;
  return r.generation === null && !n.workerKnownAtConnect ? { ...r, generation: e } : null;
}
function ce(e, n) {
  try {
    return e();
  } catch (r) {
    return (i(r), n(r));
  }
}
function Se() {}
var wt = [
  "not_managed_cloud_worker",
  "entrypoint",
  "disabled",
  "hermetic",
  "not_admitted",
  "flag_off",
  "flag_unsettled",
  "malformed",
  "other",
];
function St(e) {
  let n = e instanceof Error ? e.message : typeof e === "string" ? e : "";
  if (n === Cbo) return "other";
  let r = `${Cbo}: `;
  if (!n.startsWith(r)) return null;
  let s = n.slice(r.length).trim();
  return wt.find((g) => g === s) ?? "other";
}
function kt(e) {
  let n = Promise.reject(e);
  return (n.catch(Se), { posted: Promise.resolve("failed"), response: n });
}
function Ae(e) {
  return e.posted.catch(() => "failed");
}
var bt = f(() => u({ plugins: I(u({ source: o().optional() })), error_count: T().int() }));
function Rt(e, n) {
  let r = bt().safeParse(n);
  if (!r.success) return { loaded: null, workerErrors: -1 };
  return {
    loaded: new Set(
      r.data.plugins.flatMap(({ source: s }) =>
        s !== void 0 && e.forwardedEnabledIds.has(s.toLowerCase()) ? [s.toLowerCase()] : [],
      ),
    ).size,
    workerErrors: r.data.error_count,
  };
}
async function Kfs(e) {
  let n = rs().map((h) => [h, ge(h)]),
    [r, s] = await Promise.all([hc(e), Hme(e)]),
    g = sNt(),
    S = n
      .filter(([h]) => g || !kf.has(h))
      .flatMap(([, h]) =>
        Object.entries(h?.extraKnownMarketplaces ?? {}).map(([N, { source: L }]) => [N, L]),
      ),
    E = [...S, ...Object.entries(r).map(([h, { source: N }]) => [h, N]), [fy, uKe]],
    b = n.find(([h]) => h === "localSettings")?.[1]?.enabledPlugins;
  return {
    enabledPluginsByTier: Object.fromEntries(n.map(([h, N]) => [h, N?.enabledPlugins])),
    declaredMarketplacesByTier: Object.fromEntries(
      n.map(([h, N]) => [h, N?.extraKnownMarketplaces]),
    ),
    registeredMarketplaces: r,
    folderTrustedForProjectPlugins: g,
    localSettingsAreOwnChoice:
      !(k(b) && Object.keys(b).length > 0) || !FL({ onIndeterminate: "tracked" }),
    directoryPluginsAllowedByPolicy: tFe(),
    builtinPluginIds: new Set([...ao().builtinPlugins.keys()].map((h) => `${h}@${Zr}`)),
    trustedOnlyBuiltinIds: new Set(
      [...ao().builtinPlugins.keys()]
        .map((h) => `${h}@${Zr}`)
        .filter(I9)
        .map((h) => h.toLowerCase()),
    ),
    installedPluginIds: new Set(
      Object.entries(s.plugins)
        .filter(([, h]) => qCe(h))
        .map(([h]) => h),
    ),
    policyRefusedMarketplaces: new Set(E.filter(([, h]) => !Ah(h)).map(([h]) => h)),
    marketplaceRestrictionPolicyActive: Wen(),
    reservedNameConflicts: new Set([
      ...Object.entries(r)
        .filter(([h, N]) => Qje(h, N) !== null)
        .map(([h]) => h),
      ...S.filter(([h, N]) => !Object.hasOwn(r, h) && UOo(h, N) !== null).map(([h]) => h),
    ]),
  };
}
var cbi = 5000,
  Oe = 6;
function Vfs(e) {
  if (e === void 0) return;
  if (e.refusedByWorker !== void 0) return "refused_by_worker";
  if (e.notApplied) return "not_applied";
  let n = e.forwarded - e.forwardedDisabled;
  if (e.forwarded === 0) return e.stayed.length > 0 ? "none_to_send" : void 0;
  if (n === 0) return;
  if (e.loaded === null) return "not_confirmed";
  if (e.loaded < n) return e.loaded === 0 ? "not_installed" : "some_not_installed";
  return;
}
function Ct(e) {
  return e === "skipped" || e === "failed";
}
function Pt(e) {
  return e === "reading" || e === "posted";
}
function Et(e) {
  return e === "read_failed" || e === "internal_error" ? e : void 0;
}
var ubi = {
  now: () => Date.now(),
  setTimeout(e, n) {
    let r = setTimeout(e, n);
    return () => clearTimeout(r);
  },
};
function Dlr(e) {
  let { sessionId: n, reattach: r, manager: s, memory: g } = e,
    S = (w) => {
      try {
        e.say(w);
      } catch (K) {
        i(K);
      }
    },
    E = e.readChoices ?? (() => Kfs(e.storageV5)),
    b = e.clock ?? ubi,
    h = e.muted ?? TYe,
    N = (w) =>
      new Promise((K, D) => {
        let J = b.setTimeout(() => D(Error("a local read for plugin forwarding timed out")), cbi);
        Promise.resolve().then(w).then(K, D).finally(J);
      }),
    L = () => N(E),
    A = e.consentDeps ?? F1n(e.storageV5),
    F = e.distrust ?? fbi(e.reach),
    z = () => N(() => nun(g.consentPin, A, F)),
    V = new AbortController(),
    M = "no_consent",
    ee,
    W,
    G = () => {
      try {
        e.onChange?.();
      } catch (w) {
        i(w);
      }
    },
    pe = (w) => {
      (W = w), tn(w, S), G();
    },
    ne = !1,
    le = !1,
    fe = !1,
    ie = h(),
    oe = !1,
    he = !1,
    B = nn({
      admission: () => M,
      readChoices: () =>
        L().then(
          (w) => ((ne = !1), w),
          (w) => {
            throw ((ne = !0), w);
          },
        ),
      transport: {
        post(w) {
          let { posted: K, response: D } = s.postControlRequest(w, { answerExpected: !1 });
          return { posted: K.then(({ outcome: J }) => J), response: D };
        },
      },
      clock: b,
      ...(e.bound !== void 0 && { bound: e.bound }),
      onNotice: (w) => {
        if (
          w.forwarded > w.forwardedDisabled &&
          w.loaded !== 0 &&
          !w.notApplied &&
          w.refusedByWorker === void 0
        )
          le = !0;
        tn(w, S);
      },
      onOutcome: (w) => {
        (W = w), G();
      },
      onState: () => G(),
    }),
    ue = !1,
    ae = null,
    _ = () => {
      if (!he) (he = !0), S({ line: Ft, level: "notice" });
    },
    R = () => {
      if (oe) return;
      (oe = !0),
        (W = void 0),
        B.disconnected(),
        _(),
        l("tengu_cloud_plugins_admission", {
          admission: p("flag_off"),
          source: p("muted"),
          reattach: r,
        }),
        G();
    },
    v = () => {
      if (
        ((oe = !1), (W = void 0), S({ line: vt, level: "notice" }), B.connected({ reattach: r }), Y)
      )
        B.messageSent();
      G();
    },
    H = (w) => {
      if (V.signal.aborted) return;
      if ((g.setAsideSessions.delete(n), !ue)) {
        ae = w;
        return;
      }
      let K = w === "accepted" ? "admitted" : "opted_out";
      if (K === M && !ne) return;
      let D = "decided";
      if (
        ((M = K),
        (ee = D),
        (W = void 0),
        G(),
        l("tengu_cloud_plugins_admission", { admission: p(K), source: p(D), reattach: r }),
        K === "admitted" && ie)
      ) {
        R();
        return;
      }
      if (((oe = !1), B.disconnected(), B.connected({ reattach: r }), Y)) B.messageSent();
    },
    Y = !1,
    de = g.decided.subscribe((w) => {
      try {
        H(w);
      } catch (K) {
        i(K);
      }
    }),
    _e = (e.onMuteRecheck ?? WHe)(() => {
      try {
        let w = h();
        if (V.signal.aborted || w === ie) return;
        if (((ie = w), w)) {
          if (M === "admitted" && ue && Pt(B.state())) {
            R();
            return;
          }
          G();
          return;
        }
        if (((he = !1), oe)) {
          v();
          return;
        }
        G();
      } catch (w) {
        i(w);
      }
    }),
    re = () => {
      if (M !== "admitted") return;
      nun(g.consentPin, A, F).then(
        (w) => {
          if (w !== "accepted") H("declined");
        },
        () => {},
      );
    };
  we()
    .catch((w) => (i(w), { admission: "no_consent", source: "internal_error", unsent: [] }))
    .then((w) => {
      if (
        (l("tengu_cloud_plugins_admission", {
          admission: p(w.admission),
          source: p(w.source),
          reattach: r,
        }),
        V.signal.aborted)
      )
        return;
      if (w.source === "read_failed" || w.source === "internal_error") {
        if (
          (m("ccr_cloud_plugins_forward", w.source), (ee = w.source), (ue = !0), G(), ae !== null)
        )
          H(ae);
        return;
      }
      if (((M = w.admission), (ee = w.source), (ue = !0), M === "admitted" && ie)) R();
      else B.connected({ reattach: r }), G();
      if (w.unsent.length > 0) pe(Nt(w.unsent));
      if (ae !== null) H(ae);
    })
    .catch((w) => {
      i(w);
    });
  async function we() {
    let w = await z().catch(() => null);
    if (w === null) return { admission: "no_consent", source: "read_failed", unsent: [] };
    if (w !== "unset")
      return {
        admission: w === "accepted" ? "admitted" : "opted_out",
        source: "stored",
        unsent: [],
      };
    let K = await L().then(
      (gn) => gn,
      () => null,
    );
    if (K === null) return { admission: "no_consent", source: "read_failed", unsent: [] };
    let D = X_o(K);
    if (D.counts.forwarded === 0 && D.counts.marketplacesDeclared === 0)
      return { admission: "no_consent", source: "not_asked", unsent: D.dropped };
    if (V.signal.aborted) return { admission: "no_consent", source: "detached", unsent: [] };
    let J = F.withheld();
    if (J !== null) {
      if ((g.setAsideSessions.add(n), ae === null)) S({ line: At(J), level: "warning" });
      return { admission: "no_consent", source: "untrusted_store", unsent: [] };
    }
    if (!g.pointedToCommand.shown && ae === null)
      (g.pointedToCommand.shown = !0),
        S({
          line: Ot(D.counts.forwarded - D.counts.forwardedDisabled, D.counts.forwarded),
          level: "debug",
        });
    return { admission: "no_consent", source: "undecided", unsent: [] };
  }
  let X = (w) => () => {
    try {
      w();
    } catch (K) {
      i(K);
    }
  };
  return {
    workerKnownUp: X(() => {
      if (M === "admitted" && ie) R();
      B.workerUp(g.generations.known(n));
    }),
    workerCameUp: X(() => {
      if (M === "opted_out" && le && !fe) (fe = !0), S({ line: Tt, level: "notice" });
      re();
      let w = g.generations.next(n);
      if (M === "admitted" && ie) R();
      else if (M === "admitted" && ue && ne) {
        if (((W = void 0), B.disconnected(), B.connected({ reattach: r }), Y)) B.messageSent();
      }
      B.workerUp(w);
    }),
    pluginInstallFrame: X(() => B.pluginInstallFrame()),
    messageSent: X(() => {
      (Y = !0), B.messageSent();
    }),
    teardown: X(() => {
      if (V.signal.aborted) return;
      g.setAsideSessions.delete(n), V.abort(), _e(), de(), B.disconnected();
    }),
    state: () => ({
      settled: ue,
      admission: M,
      source: ee,
      notice: W,
      muted: oe,
      answerPending: M === "admitted" && !oe && W === void 0 && !Ct(B.state()),
      gaveUp: Et(B.skipped()),
    }),
  };
}
var Ft =
    "Remote tool serving was turned off by Anthropic (emergency switch). Your plugins are not sent from this computer while it is off; they are sent again once it is back on.",
  vt =
    "Remote tool serving was turned back on by Anthropic. Your plugins are sent to this cloud session again from this computer.",
  Tt =
    "This cloud session restarted without your plugins: they are no longer sent from this machine, because the saved Yes was withdrawn (a No in /cloud-plugins, or the answer was removed). Run /cloud-plugins to change that.";
function fbi(e) {
  let n = null,
    r = null,
    s = null,
    g = () =>
      (n ??= Promise.resolve()
        .then(() => e.judge())
        .catch(() => "unknown")
        .then((S) => ((r = S), S)));
  return {
    storeUntrusted: () => g().then((S) => S !== "outside"),
    onUntrusted: () => {
      s = r === null || r === "outside" ? "unknown" : r;
    },
    withheld: () => s,
  };
}
function At(e) {
  let n = zo(hxt());
  return `The saved answer about your plugins is not used for this cloud session, because ${e === "in_launch_dir" ? `the session itself can change ${n} from the folder or repository it runs in` : e === "in_other_root" ? `the session itself can change ${n} through a folder it may write on this machine (an added directory or a settings write grant)` : `it could not be checked that the session cannot change ${n}`}; run /cloud-plugins to decide for this session.`;
}
function Ot(e, n) {
  return `${e > 0 ? `Your ${e} enabled ${P(e, "plugin")} can be used in` : `Your ${n} plugin ${P(n, "choice")} can apply to`} your cloud sessions from this machine \u2014 run /cloud-plugins to decide (nothing is sent until you do).`;
}
function Nt(e) {
  return {
    forwarded: 0,
    forwardedDisabled: 0,
    loaded: null,
    stayed: e,
    notApplied: !1,
    messageWentFirst: !1,
  };
}
function tn(e, n) {
  Dt(e).forEach(n);
}
function Dt(e) {
  return [...Lt(e), ...xt(e.stayed, e.forwarded === 0)];
}
function Lt(e) {
  if (e.forwarded === 0 && e.refusedByWorker === void 0 && !e.notApplied) return [];
  if (e.refusedByWorker !== void 0)
    return [
      {
        line: `This cloud session did not take your plugins: ${Mt[e.refusedByWorker]}. Your plugins on this machine are unchanged.`,
        level: "warning",
      },
    ];
  if (e.notApplied)
    return [
      {
        line: "Your plugins may not have reached this cloud session: it did not accept the request. They will be sent again if the session restarts or you reconnect to it; /reload-plugins shows what is loaded there now.",
        level: "warning",
      },
    ];
  let n = e.forwarded - e.forwardedDisabled,
    r = e.forwardedDisabled,
    s = r > 0 ? ` (${r} you turned off here ${P(r, "stays", "stay")} off there)` : "";
  if (n === 0)
    return [
      {
        line: `The ${r} ${P(r, "plugin")} you turned off here ${P(r, "is", "are")} off in this cloud session too.`,
        level: "debug",
      },
    ];
  let g = e.loaded !== null && e.loaded >= n,
    S = P(n, "it", "them"),
    E =
      e.loaded === null
        ? `Sent your ${n} enabled ${P(n, "plugin")} to this cloud session${s}; it has not confirmed ${S} \u2014 /reload-plugins shows what loaded.`
        : e.loaded >= n
          ? `Using your ${n} ${P(n, "plugin")} in this cloud session${s}.`
          : e.loaded === 0
            ? `${n === 1 ? "Your enabled plugin could not" : `None of your ${n} enabled plugins could`} be installed in this cloud session yet${s} \u2014 the session is still fetching ${n === 1 ? "it" : "them"} or cannot reach ${n === 1 ? "its" : "their"} marketplace; /reload-plugins shows what loaded.`
            : `Using ${e.loaded} of your ${n} plugins in this cloud session${s}; the other ${n - e.loaded} could not be installed there yet \u2014 the session is still fetching ${n - e.loaded === 1 ? "it" : "them"} or cannot reach ${n - e.loaded === 1 ? "its" : "their"} marketplace; /reload-plugins shows what loaded.`,
    b = !e.messageWentFirst
      ? ""
      : e.loaded === null
        ? ` If ${P(n, "it", "they")} loaded, ${P(n, "it applies", "they apply")} from your next prompt; the one already sent may have run without ${S}.`
        : ` ${P(n, "It applies", "They apply")} from your next prompt; the one already sent may have run without ${S}.`;
  return [{ line: `${E}${b}`, level: g && !e.messageWentFirst ? "debug" : "notice" }];
}
function xt(e, n) {
  if (e.length === 0) return [];
  let r = e
      .slice(0, Oe)
      .map(({ id: S, reason: E }) => `${da(S, { maxCodeUnits: 80 })} (${It[E]})`)
      .join("; "),
    s = e.length > Oe ? `; and ${e.length - Oe} more` : "";
  return [
    {
      line: `${n ? `Not using your plugins in this cloud session; ${e.length} ${P(e.length, "stays", "stay")} on this machine` : `${e.length} of your plugin choices ${P(e.length, "stays", "stay")} on this machine`}: ${r}${s}.`,
      level: "debug",
    },
  ];
}
var It = {
    invalid_id: "not a plugin@marketplace id",
    invalid_value: "its setting is not true or false",
    directory_loaded: "loaded with --plugin-dir, which exists only on this machine",
    unknown_builtin: "this build has no such built-in plugin",
    ambiguous_marketplace: "its marketplace name is spelled in conflicting ways here",
    blocked_by_policy: "your organization's policy does not allow it",
    not_installed_here:
      "only the repository\u2019s settings enable it and it is not installed on this machine; the cloud session goes by its own copy of the repository for that",
    unknown_marketplace: "its marketplace is not known on this machine",
    untrusted_for_folder:
      "its marketplace is declared by this folder's files, which aren't trusted for plugins here",
    reserved_name_conflict:
      "its marketplace name is reserved for an official marketplace it does not match",
    not_provided_by_container:
      "its marketplace name is reserved for an official marketplace that cloud sessions do not have",
    local_marketplace: "its marketplace lives on this machine or your network",
    needs_credentials: "its marketplace needs credentials, which are never sent",
    insecure_transport: "its marketplace is fetched over an unencrypted connection",
    invalid_marketplace: "its marketplace source is malformed",
    over_cap: "over the limit of plugins one cloud session is sent",
    guard_builtin_not_own_choice:
      "a repository set it, and only your own settings may decide this one",
  },
  Mt = {
    disabled: "plugin forwarding is switched off in that container",
    not_managed_cloud_worker: "that kind of cloud session does not take plugins from your machine",
    entrypoint: "that kind of cloud session does not take plugins from your machine",
    hermetic: "that cloud session runs sealed off from outside configuration",
    not_admitted: "plugin forwarding is not available there",
    flag_off: "plugin forwarding is not switched on for your account there",
    flag_unsettled: "it could not confirm in time that plugin forwarding is on for your account",
    malformed: "it did not accept the request",
    other: "it did not accept the request",
  };
var qfs = "Synced from this computer:",
  pbi = {
    files: "A message is waiting \xB7 esc to take it back",
    settings: "A message is waiting for your settings to upload \xB7 esc to take it back",
  },
  Llr = {
    projectFiles: "Project files",
    settings: "Settings",
    plugins: "Plugins",
    localTools: "Local tools",
  },
  un = ["projectFiles", "settings", "plugins"],
  jt = Fe.tick,
  Yfs = Fe.cross,
  Wt = "\u2026",
  Ne = { mark: "synced" },
  ke = { mark: "pending" };
function O(e) {
  return { mark: "not_synced", words: e };
}
function $t(e) {
  switch (e.mark) {
    case "synced":
      return jt;
    case "pending":
      return Wt;
    case "not_synced":
      return Yfs;
  }
}
function Ce(e, n) {
  let r = `${$t(n)} ${e}`;
  switch (n.mark) {
    case "synced":
    case "pending":
      return n.mark === "pending" || n.note === void 0 ? r : `${r} (${n.note})`;
    case "not_synced":
      return `${r} \u2014 ${n.words}`;
  }
}
function Ut(e) {
  return [
    qfs,
    ...un.flatMap((n) => {
      let r = e[n];
      return r === void 0 ? [] : [Ce(Llr[n], r)];
    }),
    ...(e.localTools === void 0 ? [] : [Ce(Llr.localTools, e.localTools)]),
  ];
}
function UQa(e) {
  let [n, ...r] = Ut(e),
    s = `${n} ${r.join(" \xB7 ")}`,
    g = Xfs(e),
    S = g === void 0 ? s : `${s}. ${g}`,
    E = Jfs(e);
  if (E === void 0) return S;
  return g === void 0 ? `${S}. ${E}.` : `${S} ${E}.`;
}
function Xfs(e) {
  return;
}
function Jfs(e) {
  if (e.repositoryTrust === void 0 || e.repositoryTrust === "nothing_to_mark") return;
  return l6l(e.repositoryTrust);
}
function BQa(e, n, r) {
  if (!1)
    switch (s?.mark) {
      case "pending":
      case "synced":
      case "not_synced":
      case void 0:
    }
  return;
}
function jQa(e, n) {
  return (
    e.whileClosed === n.whileClosed &&
    e.isFileSyncOn === n.isFileSyncOn &&
    e.repositoryTrust === n.repositoryTrust &&
    on(e.localTools, n.localTools) &&
    un.every((r) => on(e[r], n[r]))
  );
}
function WQa(e, n, r) {
  switch (e.kind) {
    case "announced":
      return e.status === "announced" && n === void 0 ? { on: !0, name: r } : { on: !1 };
    case "refused":
    case "unsupported":
      return { on: !1 };
    case "retry":
    case "failed":
      return;
  }
}
function GQa(e, n, r) {
  if (n !== void 0 && e?.on !== !0) return O(n);
  if (e === void 0) return;
  return e.on
    ? { mark: "synced", note: `served by this machine (${e.name})` }
    : O("not serving this session");
}
function on(e, n) {
  return e === void 0 || n === void 0 ? e === n : Bt(e, n);
}
function Bt(e, n) {
  return (
    Ce("", e) === Ce("", n) &&
    "firstTryFailed" in e === "firstTryFailed" in n &&
    "isFirstUploadIn" in e === "isFirstUploadIn" in n
  );
}
function zQa(e) {
  switch (e) {
    case "elsewhere":
      return "not_from_here";
    case "unknown":
    case "failed":
      return "lookup_failed";
    case "here_only":
      return "not_opted_in";
    case "held":
    case "nowhere":
    case "not_looked":
    case void 0:
      return "not_set_up";
  }
}
function KQa(e) {
  switch (e.state) {
    case "seeding":
      return !0;
    case "armed":
      return e.syncedFiles !== 0;
    case "off":
      return e.reason === "internal_error";
    case "stopped":
      return !Kt.some((n) => n === e.reason);
    case "absent":
      return Ht.some((n) => n === e.reason);
  }
}
var Kt = ["withdrawn", "switched_off", "engine_declined", "shut_down"],
  Ht = [
    "no_container_origin",
    "preflight_failed",
    "not_granted",
    "folder_too_large",
    "root_unresolved",
    "path_misread",
  ];
function VQa(e, n) {
  return e.state === "absent" && e.reason === "not_offered" ? void 0 : Yt(e, n);
}
function Yt(e, n) {
  switch (e.state) {
    case "seeding":
    case "armed":
      return O(be("off", void 0, n));
    case "absent":
      return O(be(e.state, e.reason, n));
    case "off":
    case "stopped":
      return O("rowWords" in e && e.rowWords !== void 0 ? e.rowWords : be(e.state, e.reason, n));
  }
}
function mbi(e) {
  return;
}
function qQa(e) {
  return !1;
}
function Hlr(e) {
  return { fromUpload: e?.kind === "bundle" };
}
var rn = "not set up for this session",
  ye = {
    not_opted_in: rn,
    not_from_here: "this session was not started from this folder",
    not_set_up: rn,
    lookup_failed: "this computer could not check its records of this session",
  },
  Gt = {},
  sn = { ...ye, ...Gt, seeded_elsewhere: ye.not_from_here, not_seeded: ye.not_set_up };
function be(e, n, r, s) {
  return (
    (n !== void 0 && Object.hasOwn(sn, n) ? sn[n] : void 0) ??
    (e === "stopped" ? "sync stopped for this session" : "sync is off for this session")
  );
}
function YQa(e) {
  return (e.kind === "absent"
    ? e.reason
    : e.outcome?.kind === "none"
      ? e.outcome.reason
      : void 0) === "no_project_files"
    ? { kind: "absent", reason: "not_sent" }
    : e;
}
function XQa(e) {
  if (e.kind === "absent") return O(se[e.reason]);
  let { outcome: n, readBack: r } = e;
  if (n === void 0) return ke;
  let s = n.keptForCredential,
    g = n.keptAsLinks === void 0 ? [] : [zt(n.keptAsLinks)];
  if (n.kind === "none") {
    let h = [
      ...(s === void 0
        ? []
        : [
            `${an(s)} kept here: ${P(s.others + (s.claudeMd ? 1 : 0), "it looks like it holds", "they look like they hold")} a credential`,
          ]),
      ...g,
    ];
    return O(h.length > 0 && n.reason === "nothing_to_send" ? h.join("; also ") : Re(n.reason));
  }
  let S = [...(s === void 0 ? [] : [`without ${an(s)}`]), ...g],
    E = S.length === 0 ? Ne : { mark: "synced", note: S.join("; also ") },
    b =
      n.settingsRefused === void 0
        ? void 0
        : O(n.settingsRefused === "self_hosted_runner" ? Le : cn[n.settingsRefused]);
  switch (n.outcome) {
    case "sent":
    case "unchanged":
    case "conflict_resolved":
      return b ?? (r === void 0 ? E : dn(r, E));
    case "deadline":
      return b ?? (r === void 0 ? O("the upload took too long") : dn(r, E));
    case "raced":
      return O("another launch of this session sent its settings first");
    case "not_forwarded_at_create":
      return O(fn);
    case "lane_full":
      return O("the session holds as many uploaded files as it may");
    case "unavailable":
      return O("not available for this session");
    case "unauthorized":
      return O(TRo);
    case "failed":
      return O("the upload failed");
    case "aborted":
      return O("the upload was cancelled");
  }
}
function an({ claudeMd: e, others: n }) {
  if (!e) return `${n} ${P(n, "file")}`;
  return n === 0 ? "CLAUDE.md" : `CLAUDE.md and ${n} more ${P(n, "file")}`;
}
function zt({ names: e, more: n }) {
  let r = n > 0 ? `${e.join(", ")} and ${n} more` : e.join(" and ");
  return e.length + n === 1
    ? `${r} is a link, so it wasn't sent`
    : `${r} are links, so they weren't sent`;
}
function dn(e, n) {
  switch (e.verdict) {
    case "applied_before_first_ask":
    case "applied_late":
      return e.left === null ? n : O(Bkr[e.left]);
    case "behind":
      return n;
    case "not_applied":
      return O("the cloud session could not apply them");
    case "stale":
      return O("the cloud session holds a different copy");
    case "not_seen":
      return O("the cloud session has not confirmed them");
    case "unreadable":
      return O("the cloud session's answer could not be read");
  }
}
var cn = {
    schema_rejected: "your settings file has errors",
    settings_too_large: "your settings file is too large",
    settings_unreadable: "your settings file could not be read",
  },
  De = "turned off by Anthropic for now (emergency switch)",
  Vt = "your rules don't apply on a self-hosted runner",
  Le = `not sent: ${Vt}`,
  fn = "this machine has no record of sending them to this session",
  se = {
    unsupported: "not available in this version",
    not_enabled: "not enabled for this account",
    kept_on_this_machine: "you chose not to send them",
    not_decided: "not decided on this machine yet (/config, for new sessions)",
    launch_keeps_them: "this launch keeps them on this machine",
    not_sent: "not sent with this session",
    no_project_files: "not sent with this session",
  };
function Re(e) {
  switch (e) {
    case "flag_off":
      return se.not_enabled;
    case "no_consent":
      return "kept on this machine (see /config)";
    case "user_settings_disabled":
      return "this launch does not load your user settings";
    case "unbound":
      return "this session is not bound to this machine";
    case "aborted":
      return "the upload was cancelled";
    case "failed":
      return "preparing them failed";
    case "too_slow":
      return "preparing them took too long";
    case "no_project_files":
      return se.no_project_files;
    case "self_hosted_runner":
      return Le;
    case "home_unvettable":
      return "your settings folder could not be fully examined";
    case "nothing_to_send":
      return "nothing to send from this machine";
    case "rules_unreadable":
      return "a settings file here has errors";
  }
}
function JQa(e, n, r) {
  return e === void 0
    ? { kind: "absent", reason: n }
    : { kind: "seed", outcome: e.outcome(), readBack: r };
}
var xe = {
  not_enabled: "not enabled for this account",
  switched_off: "switched off on this machine",
  attach_failed: "could not be sent from this machine",
};
function QQa(e) {
  if (e.kind === "pending") return ke;
  if (e.kind === "absent") return O(xe[e.reason]);
  let { state: n } = e;
  if (n.muted) return O(De);
  if (!n.settled || n.answerPending) return ke;
  switch (n.admission) {
    case "flag_off":
      return O("not enabled for this account");
    case "opted_out":
      return O("you chose not to send them");
    case "no_consent":
      if (n.source === "undecided" && e.onPool !== void 0)
        return e.onPool === "yes" ? O(Pe.refused_by_worker) : ke;
      return O(Ie(n.source));
    case "admitted":
      return qt(n);
  }
}
function Ie(e) {
  switch (e) {
    case "not_asked":
      return "no plugins to send from this machine";
    case "read_failed":
      return "your plugin choices here could not be read";
    case "detached":
    case "internal_error":
      return "they could not be sent this time";
    case "bound_elsewhere":
      return "this machine could not show that this session is bound to it";
    case "binding_unknown":
      return "could not check this session's binding";
    case "muted":
      return De;
    case "untrusted_store":
      return "the saved answer here could be changed by this session; run /cloud-plugins to decide for it";
    case void 0:
    case "undecided":
    case "stored":
    case "decided":
      return "run /cloud-plugins to send them";
  }
}
function qt(e) {
  let n = Vfs(e.notice);
  if (n !== void 0) return O(Pe[n]);
  return e.notice === void 0 && e.gaveUp !== void 0 ? O(Ie(e.gaveUp)) : Ne;
}
var Pe = {
  refused_by_worker: "this cloud session does not take plugins",
  not_applied: "the cloud session did not accept them",
  none_to_send: "no plugins to send from this machine",
  not_confirmed: "sent, not confirmed by the session",
  not_installed: "they could not be installed there",
  some_not_installed: "some could not be installed there",
};
function hbi(e) {
  let n = Xt();
  function r(g) {
    return g?.mark === "not_synced" && !n.has(g.words) ? g : void 0;
  }
  let s = {
    projectFiles: Zt(r(e.projectFiles)),
    settings:
      e.settings.mark === "synced" && e.settings.note !== void 0 ? e.settings : r(e.settings),
    plugins: r(e.plugins),
    localTools: e.localTools?.mark === "synced" ? e.localTools : r(e.localTools),
    whileClosed: e.whileClosed === "upload_only" ? "upload_only" : void 0,
    repositoryTrust: e.repositoryTrust === "declined" ? "declined" : void 0,
  };
  return Object.values(s).some((g) => g !== void 0) ? s : void 0;
}
function Zt(e) {
  return e?.mark === "not_synced"
    ? O(e.words.replace(/\(to be asked again: \/config,.*\)$/, "(run /config to be asked again)"))
    : e;
}
function Xt() {
  return new Set([
    ye.not_set_up,
    ye.not_from_here,
    ...Object.values(se),
    Re("no_consent"),
    Re("user_settings_disabled"),
    Re("nothing_to_send"),
    xe.switched_off,
    Ie("not_asked"),
    Pe.refused_by_worker,
  ]);
}
function ZQa(e, n) {
  let r = e.directory_sync;
  return {
    projectFiles: O(
      be(
        r.state === "stopped" ? "stopped" : "off",
        r.reason,
        { fromUpload: r.started_from_upload === !0 },
        n,
      ),
    ),
    settings: ln(e.settings),
    plugins: ln(e.plugins),
    ...Jt(r),
    ...(e.repository_trust !== void 0 && { repositoryTrust: e.repository_trust }),
  };
}
function Jt(e) {
  let n = mbi(
    e.state === "armed"
      ? {
          state: "armed",
          direction: e.direction ?? "pending",
          firstUpload:
            e.first_upload === void 0 ? null : e.first_upload === "landed" ? "landed" : "pending",
        }
      : { state: e.state },
  );
  return n === void 0 ? {} : { whileClosed: n };
}
function ln(e) {
  if (e === void 0) return O("not enabled for this launch");
  if (e.state === "forwarded") return Ne;
  return O(e.reason !== void 0 && Qt(e.reason) ? pn[e.reason] : "not sent from this machine");
}
function Qt(e) {
  return Object.hasOwn(pn, e);
}
var pn = {
  unsupported: se.unsupported,
  flag_off: se.not_enabled,
  launch_flag: se.launch_keeps_them,
  declined: se.kept_on_this_machine,
  no_consent: "not decided yet on this machine",
  unbound: "this session is not bound to this machine",
  switched_off: xe.switched_off,
  bound_elsewhere: "this machine could not show that this session is bound to it",
  binding_unknown: "could not check this session's binding",
  not_seeded: se.not_sent,
  nothing_to_forward: "nothing to send from this machine",
  nothing_to_send: "nothing to send from this machine",
  rules_unreadable: "a settings file here has errors",
  plan_failed: "preparing them failed",
  user_settings_disabled: "this launch does not load your user settings",
  muted: De,
  too_slow: "preparing them took too long",
  no_project_files: se.no_project_files,
  self_hosted_runner: Le,
  home_unvettable: "your settings folder could not be fully examined",
  aborted: "the upload was cancelled",
  deadline: "the upload took too long",
  raced: "another launch of this session sent its settings first",
  not_forwarded_at_create: fn,
  lane_full: "the session holds as many uploaded files as it may",
  unavailable: "not available for this session",
  unauthorized: TRo,
  failed: "the upload failed",
  ...cn,
  ...Pe,
  unreadable: "your plugin choices here could not be read",
  could_not_send: "they could not be sent this time",
};
export {
  hxt,
  FQa,
  F1n,
  $Qa,
  nun,
  X_o,
  Kfs,
  cbi,
  Vfs,
  ubi,
  Dlr,
  fbi,
  qfs,
  pbi,
  Llr,
  Yfs,
  UQa,
  Xfs,
  Jfs,
  BQa,
  jQa,
  WQa,
  GQa,
  zQa,
  KQa,
  VQa,
  mbi,
  qQa,
  Hlr,
  YQa,
  XQa,
  JQa,
  QQa,
  hbi,
  ZQa,
};
