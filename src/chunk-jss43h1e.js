// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Jz, RM } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Xt, od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Doe, bO, Ng, mtr } from "/$bunfs/root/chunk-43b9tehq.js";
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { mo, lp } from "/$bunfs/root/chunk-km97xqf9.js";
import { t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TTe } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { o, x, Te, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { KA } from "/$bunfs/root/chunk-gtkb116k.js";
import { kx, rjr, WTn, cK } from "/$bunfs/root/chunk-xwmvshwe.js";
import { DI } from "/$bunfs/root/chunk-7cyeav73.js";
import { j3e } from "/$bunfs/root/chunk-gxz99hqm.js";
import { wc, P3r } from "/$bunfs/root/chunk-txv8ydw0.js";
var v =
    "https, http, ssh (also written git+ssh or ssh+git), user@host:path, or a local file:// address with no host. git:// isn't supported because it isn't encrypted.",
  j = /^(?!-)[A-Za-z0-9._-]+@(?:(?!-)[A-Za-z0-9._-]+|\[[0-9A-Fa-f:.]+\]):(?!\/\/)/,
  V = /^(?:(?!-)[A-Za-z0-9._-]+|\[[0-9A-Fa-f:.]+\])$/,
  q = /^(?!-)[A-Za-z0-9._-]+$/;
function w(e) {
  if (e === bO) return e;
  return od(Xt(e, 200)) || "\u201C\u201D";
}
function m1s(e) {
  if (/[\u0000-\u001f\u007f]/.test(e))
    throw new A(
      `Invalid git URL: ${w(Ng(e))} \u2014 control characters are not allowed`,
      "git URL contains control characters",
    );
  if (e.includes("%00"))
    throw new A(
      `Invalid git URL: ${w(Ng(e))} \u2014 "%00" in a git address means different things to different versions of git, so it is not allowed. Remove it.`,
      "git URL contains %00",
    );
  if (Doe(e))
    throw new A(
      `Invalid git URL: ${w(Ng(e))} \u2014 git can read a square bracket (also written %5B or %5D) as marking a server name or where a local path starts, so it could connect to a different server or open a different folder than this address names. In a server address, brackets may only surround an IPv6 address, as in git@[2001:db8::1]:repo.git. Remove them, or rename the folder whose name has them.`,
      "git URL has a square bracket that git could read as the host",
    );
  if (j.test(e)) {
    if (!e.includes("://")) return e;
    throw new A(
      `Invalid git URL: an address written as user@host:path can't contain "://", because git then reads the text before "://" as a protocol name, as in https://. Remove the "://".`,
      "scp-like git URL contains ://",
    );
  }
  let i;
  try {
    i = new URL(e);
  } catch {
    throw new A(
      `Invalid git URL: ${w(Ng(e))} (it could not be read as a URL). Supported: ${v}`,
      "Invalid git URL",
    );
  }
  if (!["https:", "http:", "ssh:", "file:", "git+ssh:", "ssh+git:"].includes(i.protocol)) {
    let r = Ng(e),
      n = e.slice(0, e.indexOf(":") + 1).toLowerCase();
    throw new A(
      r === e
        ? `Invalid git URL protocol: ${od(Xt(i.protocol, 40))}. Supported: ${v}`
        : n !== "" && r.toLowerCase().startsWith(n)
          ? `Invalid git URL: ${w(r)}. Supported: ${v}`
          : `Invalid git URL. Supported: ${v}`,
      "Invalid git URL protocol",
    );
  }
  if ((i.protocol === "https:" || i.protocol === "http:") && TTe(e))
    throw new A(
      `Invalid git URL: ${w(Ng(e))} \u2014 a backslash before the first "/" can make git connect to a different server than this address names. Remove it, or write it as %5C if it is part of a user name.`,
      "git URL has a backslash in its authority",
    );
  if (["ssh:", "git+ssh:", "ssh+git:"].includes(i.protocol)) {
    let r = /^[a-z][a-z0-9+.-]*:\/\/([^/]*)/i.exec(e)?.[1] ?? "",
      n = r.lastIndexOf("@"),
      s = n === -1 ? void 0 : r.slice(0, n),
      _ = n === -1 ? r : r.slice(n + 1),
      h = /^(.*?)(?::([0-9]{1,5}))?$/.exec(_)?.[1] ?? _;
    if (/[?#]/.test(e) || !V.test(h) || (s !== void 0 && !q.test(s))) {
      let b = /^[\u0000-\u0020]*[a-z][a-z0-9+.-]*:(?:\/\/)?([^/?#]*)/i.exec(e),
        k = b?.[1] ?? "",
        L = (b?.[0].length ?? 0) - k.length,
        U = k.slice(0, Math.max(0, k.lastIndexOf("@"))),
        S = U.search(mtr),
        B = S !== -1 ? e.slice(0, L) + `${U.slice(0, S)}:***` + e.slice(L + U.length) : e,
        C = b?.[0].includes("//") === !0,
        G = C && k !== "" && !/:(?!\d+$)|%3a/i.test(k),
        z =
          (e.includes("@") && !k.includes("@") && !G) ||
          (k.includes("@") && e.includes("@", L + k.length)),
        Y =
          /%40/i.test(e) || Ng(e) === bO
            ? bO
            : z || !C
              ? Ng(e)
              : B.replace(/[?#][\s\S]*$/, (W) => `${W[0]}***`);
      throw new A(
        `Invalid ssh git URL: the host must be a hostname or bracketed IPv6 literal (optionally :port), the user a plain name, and the URL may not carry ? or # (${w(Y)})`,
        "ssh git URL host or user has disallowed characters",
      );
    }
  }
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(e))
    throw new A(
      `Invalid git URL: ${w(Ng(e))} \u2014 a scheme URL must be spelled scheme://\u2026`,
      "git URL scheme without //",
    );
  if (
    i.protocol === "file:" &&
    (Jz(Z(e)) ||
      i.host !== "" ||
      /^file:\/\/[^/\\]/i.test(e) ||
      /^file:[\\/]*[\\]/i.test(e) ||
      RM(X(i)))
  )
    throw new A(
      `Refusing git URL ${w(Ng(e))}: a file: URL must name a local path (no host, no network-shaped path).${/^file:\/\/[a-z]:/i.test(e) ? " A drive letter such as C: counts as a local path only on Windows." : ""}`,
      "file git URL names a host or network path",
    );
  return e;
}
function Z(e) {
  try {
    return decodeURIComponent(e.replace(/^file:\/\//i, ""));
  } catch {
    return "/../malformed-percent-encoding";
  }
}
function X(e) {
  try {
    return decodeURIComponent(e.pathname);
  } catch {
    return "//malformed-percent-encoding/";
  }
}
function y8t(e) {
  try {
    return (m1s(e), null);
  } catch (i) {
    return H(i);
  }
}
function i_t(e) {
  return y8t(e) === null;
}
function Jwe(e) {
  return rjr(lp(e).marketplace);
}
function JNo({ pluginId: e, surface: i, replaced: r }) {
  return { ...(i !== void 0 && { surface: p(i) }), replaced: r, is_directory: Jwe(e) };
}
function YBl(e) {
  switch (
    (l("tengu_plugin_directory_catalog_load", {
      outcome: p(e.outcome),
      trigger: p(e.trigger),
      pages: e.pages,
      listing_count: e.listingCount,
      installable_count: e.tally.installable,
      skipped_unparseable: e.tally.unparseable,
      skipped_other_surface: e.tally.skipped.other_surface,
      skipped_no_pin: e.tally.skipped.no_pin,
      skipped_bad_url: e.tally.skipped.bad_url,
      skipped_bad_path: e.tally.skipped.bad_path,
      name_clashes: e.tally.nameClashes,
      ...(e.namesRepaired !== void 0 && { names_repaired: e.namesRepaired }),
      duration_ms: e.durationMs,
      ...(e.cacheAgeMin !== void 0 && { cache_age_min: e.cacheAgeMin }),
      ...(e.outcome === "stale_failed" && { incomplete_walk: e.incompleteWalk }),
      ...(e.outcome === "refused" && { refusal: p(e.refusal) }),
    }),
    e.outcome)
  ) {
    case "fresh_cache":
    case "walked":
      c("plugin_directory_catalog");
      return;
    case "walked_names_only":
    case "walked_not_written":
    case "stale_failed":
    case "stale_empty":
    case "stale_duplicate_id":
    case "backoff":
      a("plugin_directory_catalog", e.outcome);
      return;
    case "incomplete":
    case "duplicate_id":
    case "backoff_cold":
      m("plugin_directory_catalog", e.outcome);
      return;
    case "refused":
      switch (e.refusal) {
        case "not-served":
        case "failed":
          m("plugin_directory_catalog", e.refusal);
          return;
        case "policy":
          if (!e.blockedByOrganization) a("plugin_directory_catalog", "policy_not_loaded");
          return;
      }
  }
}
function XBl({
  directoryRows: e,
  totalRows: i,
  foldedRows: r,
  loadMs: n,
  entry: s,
  directoryState: _,
  knownMarketplaceCount: g,
}) {
  l("tengu_plugin_discover_shown", {
    directory_rows: e,
    total_rows: i,
    folded_rows: r,
    load_ms: n,
    entry: p(s),
    directory_state: p(_),
    known_marketplace_count: g,
  });
}
function _8t({ fromPluginId: e, toPluginId: i, surface: r, managedNames: n, result: s }) {
  {
    let _ = { surface: p(r), from_is_directory: Jwe(e), to_is_directory: Jwe(i) };
    if (s.outcome === "bad") {
      m("plugin_directory_switch", s.code, _);
      return;
    }
    if (s.isPrimary)
      if (s.outcome === "sad") a("plugin_directory_switch", s.code, _);
      else c("plugin_directory_switch", _);
    let g = lp(e),
      h = WTn(g.name, g.marketplace, n);
    l("tengu_plugin_marketplace_switched", {
      ..._,
      scope_changed: s.scopeChanged,
      stayed_disabled: s.stayedDisabled,
      data_dir_carried: s.dataDirCarried,
      pin_changed: s.pinChanged,
      replaced_count: s.replacedCount,
      is_primary: s.isPrimary,
      from_plugin_id_hash: h.plugin_id_hash,
      from_plugin_scope: h.plugin_scope,
      from_plugin_name_redacted: h.plugin_name_redacted,
      from_marketplace_name_redacted: h.marketplace_name_redacted,
      ...cK(i, n),
    });
  }
}
function a_t({ enabled: e, surface: i, failure: r }) {
  {
    let n = { enabled: e, surface: p(i) };
    if (r !== void 0) {
      m("plugin_directory_toggle", r, n);
      return;
    }
    c("plugin_directory_toggle", n), l("tengu_plugin_directory_toggled", n);
  }
}
function S8t(e) {
  {
    let i = kx();
    if (i.blockedLogged.has(e)) return;
    i.blockedLogged.add(e), l("tengu_plugin_directory_blocked", { by: p(e) });
  }
}
function JBl({ pluginId: e, surface: i, resultIndex: r }) {
  {
    if (!Jwe(e)) return;
    let { name: n, marketplace: s } = lp(e);
    l("tengu_plugin_directory_listing_viewed", { ...WTn(n, s), surface: p(i), result_index: r });
  }
}
function vHr({ pluginId: e, linkKind: i }) {
  {
    if (!Jwe(e)) return;
    let { name: r, marketplace: n } = lp(e);
    l("tengu_plugin_directory_link_opened", { ...WTn(r, n), link_kind: p(i) });
  }
}
function QNo({ reason: e, sourceKind: i, surface: r }) {
  l("tengu_marketplace_add_failed", {
    reason: p(e),
    source_kind: p(
      i === "github" || i === "git" || i === "url"
        ? i
        : i === "file" || i === "directory"
          ? "local"
          : "other",
    ),
    surface: p(r),
  });
}
import { join as J } from "path";
var O = "plugin-directory-bindings.json",
  T = 1,
  N = 1048576,
  ZNo = 4096,
  Q = f(() =>
    u({
      schemaVersion: x(T),
      bindings: Te(
        o(),
        u({ repositoryKey: o().min(1).max(ZNo) })
          .optional()
          .catch(void 0),
      ),
    }),
  );
function Sx(e) {
  let i = e.split("@");
  return i.length === 2 && i[1] === mo;
}
function nB(e, i) {
  if (!Sx(i)) return [];
  let r = [...e].filter((n) => Sx(n) && P3r(n, i));
  return [...r.filter((n) => n === i), ...r.filter((n) => n !== i)];
}
var E = new WeakSet();
function e3e(e) {
  return E.has(e);
}
async function PWe() {
  let e = await M();
  if (e.readFailed) E.add(e.bindings);
  return e.bindings;
}
async function EHr(e, i, r) {
  if (!Sx(e)) return;
  if (i !== void 0 && !F()) return;
  await P((n) => {
    if (i === void 0) for (let s of nB(n.keys(), e)) n.delete(s);
    else if (!(r?.keepExisting === !0 && nB(n.keys(), e).length > 0)) n.set(e, i);
  });
}
async function eFo(e, i) {
  if (!Sx(e)) return "none";
  if (!i) {
    let r = await P(() => {});
    if (e3e(r)) return "unreadable";
    return nB(r.keys(), e).length > 0 ? "held" : "none";
  }
  return (await EHr(e, void 0), "none");
}
async function w8t(e, i) {
  return b8t([[e, i ?? []]]);
}
async function b8t(e) {
  {
    let i = !1,
      r = new Map();
    for (let [n, s] of e) {
      if (!Sx(n)) continue;
      i = !0;
      let _ = s.find((g) => g.directoryRepositoryKey !== void 0)?.directoryRepositoryKey;
      if (_ !== void 0) r.set(n, _);
    }
    if (!i) return new Map();
    if (r.size === 0 || !F()) return PWe();
    return P((n) => {
      for (let [s, _] of r) if (nB(n.keys(), s).length === 0) n.set(s, _);
    });
  }
  return new Map();
}
function D9n(e) {
  return Boolean(e.directoryRepositoryKey);
}
async function Zkn(e, i) {
  {
    if (!Sx(e)) return "not-directory";
    let r = (i ?? []).find((g) => g.directoryRepositoryKey)?.directoryRepositoryKey,
      n = (g) => g.has(e) || nB(g.keys(), e).some((h) => g.get(h) === r);
    await P((g) => {
      if (r !== void 0 && !n(g)) g.set(e, r);
    });
    let s = await P(() => {}),
      _ = !e3e(s);
    if (_ && (r === void 0 ? nB(s.keys(), e).length > 0 : n(s))) return "held";
    if (r === void 0) return "no-key";
    return _ && e.length > 1024 ? "cannot-hold" : "not-persisted";
  }
  return "not-directory";
}
async function h1s(e, i, r) {
  if (!Sx(e)) return !0;
  if (!r.some(D9n)) return (await Zkn(e, i)) !== "not-persisted";
  return (await w8t(e, i), !0);
}
function F() {
  return DI() && KA() === null;
}
async function M() {
  let e = new Map();
  {
    let i = await j3e(O, N, "bindings file"),
      r = i.state === "read" ? Q().safeParse(i.json) : void 0;
    if (r?.success) {
      for (let [n, s] of Object.entries(r.data.bindings))
        if (s !== void 0 && n.length <= 1024) e.set(n, s.repositoryKey);
    }
    return {
      bindings: e,
      readFailed: i.state === "unusable" || (i.state === "read" && r?.success !== !0),
    };
  }
  return { bindings: e, readFailed: !1 };
}
async function P(e) {
  let i = new Map();
  {
    let r = kx(),
      n = r.bindingsWriteTail,
      { promise: s, resolve: _ } = Promise.withResolvers();
    (r.bindingsWriteTail = s), await n;
    try {
      let g = await M();
      if (g.readFailed) E.add(i);
      for (let [R, b] of g.bindings) i.set(R, b);
      e(i);
      for (let [R, b] of [...i]) if (R.length > 1024 || b === "") i.delete(R);
      let h = i.size !== g.bindings.size || [...i].some(([R, b]) => g.bindings.get(R) !== b);
      if (h && g.readFailed)
        t("Plugin directory bindings file could not be used; leaving it as it is", {
          level: "warn",
        });
      else if (h && K())
        t("Plugin directory bindings file not written: this session saves nothing to disk");
      else if (h) {
        let R = y({
          schemaVersion: T,
          bindings: Object.fromEntries([...i].map(([b, k]) => [b, { repositoryKey: k }])),
        });
        if (Buffer.byteLength(R) > N)
          t(
            "Plugin directory bindings file would grow past 1 MB, the most that is read back; leaving it as it is",
            { level: "warn" },
          );
        else await re().mkdir(wc()), await Po(J(wc(), O), R, 384);
      }
    } catch (g) {
      t(`Failed to update plugin directory bindings file: ${d(g)}`, { level: "warn" });
    } finally {
      _();
    }
  }
  return i;
}
export {
  m1s,
  y8t,
  i_t,
  Jwe,
  JNo,
  YBl,
  XBl,
  _8t,
  a_t,
  S8t,
  JBl,
  vHr,
  QNo,
  ZNo,
  Sx,
  nB,
  e3e,
  PWe,
  EHr,
  eFo,
  w8t,
  b8t,
  D9n,
  Zkn,
  h1s,
};
