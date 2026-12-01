// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mmd, fl, iw, Cd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ke, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, ole } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  Nf,
  nc,
  Jz,
  LE,
  Ymo,
  up,
  Jnr,
  Ab,
  SR,
  mee,
  eft,
  Has,
  Nas,
  Fas,
  RM,
  ZGt,
  fp,
  Ji,
} from "/$bunfs/root/chunk-8e8ebty4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { kb, t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ns, P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ITe } from "/$bunfs/root/chunk-43b9tehq.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import {
  Lt,
  tAt,
  Wh,
  Cin,
  Rin,
  iZo,
  dci,
  cci,
  Dja,
  kos,
  vos,
  Lja,
  aZo,
  uci,
  xin,
  tg,
  em,
  vk,
  Ffo,
  uU,
  Vn,
  Ft,
  ty,
  Kd,
  vWa,
  LVe,
  TWa,
  AWa,
  li,
  hM,
  sX,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { SH } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Tp } from "/$bunfs/root/chunk-fec5znh0.js";
import { cr, vfe } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { aGt, kTe } from "/$bunfs/root/chunk-0ctd58ej.js";
import { Rer } from "/$bunfs/root/chunk-wc38jjpd.js";
import { Xt, Xl } from "/$bunfs/root/chunk-2f28sjd2.js";
import { P0n, ge, Jdo, FNa, sXe, pEe, yb } from "/$bunfs/root/chunk-xs6bnakv.js";
import { nI } from "/$bunfs/root/chunk-we8hdwty.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { $$t, wTa, ttn, tso } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { _9e } from "/$bunfs/root/chunk-27cr6c2m.js";
import { wc, CK } from "/$bunfs/root/chunk-txv8ydw0.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { Ger } from "/$bunfs/root/chunk-axfqtr52.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var j = !0;
var ye = () => X(Mmd, { safe: j }),
  eFe = () => Wh() && ye();
function F7s() {
  return eFe();
}
var uE = () => (F7s() ? (Kd() ? "answered" : "unanswered") : "unasked");
var Fj = ["userSettings", "flagSettings", "policySettings"];
function Wce(e) {
  let r = new Set(rs()),
    n = Xke(e),
    o,
    i;
  for (let u of Fj) {
    if (!r.has(u)) continue;
    let a = ge(u)?.pluginConfigs;
    for (let l of n) {
      let f = a?.[l];
      if (f?.options) o = { ...o, ...f.options };
      if (f?.mcpServers) {
        i = i ?? {};
        for (let [c, p] of Object.entries(f.mcpServers)) i[c] = { ...i[c], ...p };
      }
    }
  }
  return { options: o, mcpServers: i };
}
function Xke(e) {
  let r = N.get(e);
  if (r !== void 0) return [r, e];
  let n = uU(e);
  if (n.length > 0) return [...n.toReversed(), e];
  let o = `@${em}`,
    i = e.endsWith(o) ? e.slice(0, -o.length) : "";
  return i !== "" && !i.includes("@") ? [i, e] : [e];
}
var N = se(new Map(), (e) => {
  e.clear();
});
function qEa(e) {
  N.clear();
  for (let [r, n] of e) N.set(r, n);
}
function Sat(e) {
  let r = new Set(rs()),
    n;
  for (let o of Fj) {
    if (!r.has(o)) continue;
    let i = c7(ge(o)?.enabledPlugins, e);
    if (i !== void 0) n = i;
  }
  return n;
}
function kro(e, r) {
  let n = vk(r),
    o = uU(n);
  if (o.length === 0) return { deciding: r, written: r, replaced: [] };
  let i = o.filter((u) => e?.[u] !== void 0);
  return { deciding: e?.[n] === void 0 ? (i[0] ?? n) : n, written: n, replaced: i };
}
function c7(e, r) {
  let n = vk(r);
  return [n, ...uU(n), r].map((o) => e?.[o]).find((o) => o !== void 0);
}
import { lstat as Ce, realpath as R, stat as m } from "fs/promises";
import { basename as Ae, dirname as S, isAbsolute as J, join as q, resolve as k } from "path";
import { stat as we } from "fs/promises";
import { isAbsolute as Pe, resolve as V, sep as be } from "path";
function Me(e) {
  if (Pe(e)) return kb.workspace(e);
  return kb.workspace(E() === "windows" ? V(e) : re().cwd() + be + e);
}
function T(e) {
  return Object.assign(
    new A(`ENOENT: no such file or directory, stat '${e}'`, "ENOENT: no such file or directory"),
    { code: "ENOENT", syscall: "stat", path: e },
  );
}
function O4o(e) {
  return Object.assign(
    new A(`ENOENT: no such file or directory, open '${e}'`, "ENOENT: no such file or directory"),
    { code: "ENOENT", syscall: "open", path: e },
  );
}
function W(e) {
  return e.code === "Failed" &&
    (ole(e.telemetryCode) !== void 0 || /^ERR_/.test(e.telemetryCode ?? "")) &&
    e.cause instanceof Error
    ? e.cause
    : void 0;
}
function U(e, r) {
  return e === "workspace" ? Me(r) : kb.system(V(r));
}
async function $7s(e, r, n = "workspace") {
  if (K()) throw T(r);
  if (!ae() || e === void 0) return we(r);
  if (r === "") throw T(r);
  let o = await e.hostFiles.stat(U(n, r), { follow: !0 });
  if (!o.ok)
    throw (
      W(o.error) ??
      Object.assign(
        new A(
          `Failed to probe the local marketplace path ${r}: ${bn(o.error)}`,
          "failed to probe a local marketplace path (v5 backend error)",
        ),
        { cause: o.error },
      )
    );
  if (o.value.kind === "absent") throw T(r);
  let i = o.value.kind === "directory";
  return { isDirectory: () => i };
}
async function vro(e, r, n) {
  if (n === "" || K()) return { absent: "ENOENT" };
  let o = await e.hostFiles.readText(U(r, n));
  if (!o.ok)
    throw (
      W(o.error) ??
      Object.assign(
        new A(
          `Failed to read the marketplace file ${n}: ${bn(o.error)}`,
          "failed to read a local marketplace file (v5 backend error)",
        ),
        { cause: o.error },
      )
    );
  return o.value.found ? { text: o.value.value } : { absent: "ENOENT" };
}
async function YEa(e, r, n = "workspace") {
  if (K()) return !1;
  if (!ae() || e === void 0) return Tp(r);
  if (r === "") return !1;
  let o = await e.hostFiles.stat(U(n, r), { follow: !0 });
  return o.ok && o.value.kind !== "absent";
}
import { normalize as xe, parse as Ee, resolve as L, sep as Re } from "path";
var GOn = `is on a network drive, has "." or ".." in its path, or couldn't be checked`;
function XG(e, { trustedRoots: r = [] } = {}) {
  let n = Oe(e, r),
    { absolute: o, root: i, tail: u } = n;
  if (n.dotSegmentInTail) return { absolute: o, suspect: !0 };
  if (i !== void 0) {
    let l = L(ke(), i);
    return { absolute: o, suspect: ZGt(l, u) };
  }
  let a = n.networkShapedUnvouched || mee(o);
  return { absolute: o, suspect: a };
}
function Oe(e, r) {
  if (e.trim() === "")
    return { absolute: e, root: void 0, tail: e, dotSegmentInTail: !1, networkShapedUnvouched: !0 };
  let n = L(ke(), e),
    { root: o, tail: i } = _e(e, r);
  return {
    absolute: n,
    root: o,
    tail: i,
    dotSegmentInTail: Jz(i),
    networkShapedUnvouched: o === void 0 && (RM(e) || RM(n)),
  };
}
function De(e) {
  return [wc(), ...CK(), ...e];
}
function _e(e, r) {
  let n = eft(e),
    o;
  for (let i of De(r))
    for (let u of [i, xe(i)]) {
      let a = eft(u.replace(/[\\/]+$/, ""));
      if (a === "" || a === ".") continue;
      let l;
      if (n === a) l = "";
      else if (n.startsWith(a + Re) || n.startsWith(a + "/"))
        l = e.slice(e.length - (n.length - a.length));
      if (l !== void 0 && (o === void 0 || l.length < o.tail.length)) o = { root: i, tail: l };
    }
  return o ?? { root: void 0, tail: e };
}
function Hge(e) {
  switch (E()) {
    case "windows":
      return LE(eft(e));
    case "macos":
      return LE(e);
    default:
      return e;
  }
}
function Ero(e) {
  if (e.trim() === "") return;
  return Hge(fp(L(ke(), e), { foldCase: !0 }));
}
function XEa(e) {
  if (E() !== "windows") return;
  let r = Ee(e).root,
    n = (i) => Ymo(Ab(i)),
    o = n(r);
  if (o === void 0) {
    let i = SR(r);
    if (i === null) return "undeterminable";
    o = n(i);
  }
  return o === void 0 ? void 0 : { walkRoot: r, ...o };
}
function U7s(e) {
  let r = XEa(e);
  if (r === void 0 || r === "undeterminable") return r;
  return { walkRoot: r.walkRoot, distroDir: r.rest.replace(/[\\/]+$/, "").replace(/[\\/]+/g, "/") };
}
function B7s(e, r) {
  return (
    Fas(e, { exactDots: !0 }) ??
    Nas(e, { exactDots: !0 }) ??
    (r === void 0 ? void 0 : Has(e, r.walkRoot, r.distroDir))
  );
}
function I4o(e) {
  if (!J(e)) return !1;
  return E() !== "windows" || /^(?:[A-Za-z]:[\\/]|[\\/]{2})/.test(e);
}
function Tro(e, r) {
  if (!tg(e)) return e;
  let n = r === void 0 ? up(e.path) : Jnr(e.path, r),
    o = I4o(n) ? k(n) : n;
  return o === e.path ? e : { ...e, path: o };
}
function B(e, r) {
  let n = T3r(e);
  if (n === void 0 || e === void 0 || !tg(e)) return [];
  if (
    !(r !== void 0 && r.source === e.source && "path" in r && r.path === e.path) ||
    !I4o(n) ||
    nc(n)
  )
    return [];
  return [n];
}
function T3r(e) {
  switch (e?.source) {
    case "directory":
      return e.path;
    case "file":
      return Ae(S(e.path)) === ".claude-plugin" ? S(S(e.path)) : void 0;
    default:
      return;
  }
}
async function scd(e, { entrySource: r, marketplaceLocation: n, pluginPath: o }) {
  let i = T3r(e);
  if (
    i === void 0 ||
    typeof r !== "string" ||
    !I4o(i) ||
    k(n) !== k(i) ||
    !Bs(k(i), k(o), !0) ||
    [i, o].some((l) => Nf(l) || nc(l))
  )
    return !1;
  let [u, a] = await Promise.all([
    R(i).catch(() => {
      return;
    }),
    R(o).catch(() => {
      return;
    }),
  ]);
  return u !== void 0 && a !== void 0 && Bs(u, a, !0);
}
function Ekt(e, r, n) {
  let o = Q(e, r, n);
  return o === void 0 ? [] : B(o.marketplaceSource, o.corroboratingSource);
}
function JEa(e, r, n) {
  let { absolute: o, suspect: i } = XG(e, { trustedRoots: B(r, n) });
  return i ? void 0 : o;
}
function Ie(e) {
  return `Marketplace directory refused: its recorded location ${Xl(e)} ${GOn}. ${Ns($$t["network-location"])}.`;
}
var A3r = /^\.(?:[\\/]+|$)/;
function C3r(e) {
  let r = e.replace(A3r, "");
  return r !== "" && (J(r) || Jz(r) || RM(r) || Nf(r));
}
function ve(e, r) {
  let n = r.replace(A3r, "");
  if (n === "") return e;
  if (C3r(r) || ZGt(e, n)) return;
  return q(e, n);
}
function Ne(e) {
  return `Plugin source path refused: ${Xt(e, 300)} does not stay inside its marketplace directory. Check that the marketplace entry has a plain relative path.`;
}
async function j7s(
  e,
  r,
  {
    marketplaceSource: n,
    corroboratingSource: o,
    storageV5: i,
    localMarketplaceSpace: u = "workspace",
  },
) {
  let a = JEa(e, n, o);
  if (a === void 0) return { kind: "location-refused" };
  let l, f;
  try {
    l = (n !== void 0 && tg(n) ? await $7s(i, a, u) : await m(a)).isDirectory();
  } catch (g) {
    f = g;
  }
  let c = Be(a, n, l);
  if (c === void 0) return { kind: "entry-refused", marketplaceDir: S(a) };
  let p = ve(c, r);
  if (l === void 0) {
    let g = b(f);
    return g === "ENOENT" || g === "ENOTDIR"
      ? { kind: "location-missing", error: f, marketplaceDir: c, entryPath: p }
      : {
          kind: "location-error",
          error: f,
          marketplaceDir: c,
          entryPath: p,
          entryRefusedLexically: C3r(r),
        };
  }
  if (p === void 0) return { kind: "entry-refused", marketplaceDir: c };
  let h = await Y(c),
    G = !1;
  if (!h) {
    for (let g of B(n, o))
      if (Ji(g, c) && !(await Y(g))) {
        G = !0;
        break;
      }
  }
  if (!G) {
    if (h) {
      if (!(await Te(c, r)))
        return { kind: "entry-refused", marketplaceDir: c, cause: "plain-directory-walk" };
    } else if (!Ji(c, p) || !(await Ue(c, p))) return { kind: "entry-refused", marketplaceDir: c };
  }
  return { kind: "ok", marketplaceDir: c, entryPath: p };
}
async function Y(e) {
  if (E() === "windows") return !1;
  if (Nf(e)) return !0;
  let r;
  try {
    r = await m(e, { bigint: !0 });
  } catch {
    return !1;
  }
  if (!r.isDirectory()) return !1;
  if (r.ino === 0n) return !0;
  let n;
  try {
    n = await R(e);
  } catch {
    return !0;
  }
  try {
    let o = await m(n, { bigint: !0 });
    return o.ino === 0n || o.dev !== r.dev || o.ino !== r.ino;
  } catch {
    return !0;
  }
}
async function Te(e, r) {
  if (C3r(r)) return !1;
  let n = r.replace(A3r, ""),
    o = e;
  for (let i of n.split("/").filter(Boolean)) {
    o = q(o, i);
    let u;
    try {
      u = await Ce(o);
    } catch (a) {
      let l = b(a);
      if (l === "ENOENT" || l === "ENOTDIR") return !0;
      return (
        t(
          `Marketplace entry ${Xl(o)} refused: lstat failed (${b(a) ?? Xt(d(a), 160)}) while walking a tree realpath cannot judge`,
        ),
        !1
      );
    }
    if (!u.isDirectory())
      return (
        t(
          `Marketplace entry ${Xl(o)} refused: ${u.isSymbolicLink() ? "a symlink" : "not a directory"} under a marketplace directory realpath cannot judge; only plain directories are allowed there`,
        ),
        !1
      );
  }
  return !0;
}
async function Ue(e, r) {
  if (E() === "windows") return !0;
  let n = (f) => (
      t(
        `Marketplace entry ${Xl(r)} refused: ${f} (its declared spelling does not provably open inside ${Xl(e)})`,
      ),
      !1
    ),
    o = (f) => b(f) ?? Xt(d(f), 160),
    i;
  try {
    i = await R(r);
  } catch (f) {
    let c = b(f);
    if (c !== "ENOENT" && c !== "ENOTDIR") return n(`realpath failed (${o(f)})`);
    try {
      await m(r);
    } catch (p) {
      let h = b(p);
      return h === "ENOENT" || h === "ENOTDIR" ? !0 : n(`stat failed (${o(p)})`);
    }
    return n("it exists but realpath cannot resolve it as spelled");
  }
  let u;
  try {
    u = await Promise.all([m(r, { bigint: !0 }), m(i, { bigint: !0 })]);
  } catch (f) {
    return n(`stat failed (${o(f)})`);
  }
  let [a, l] = u;
  if (a.ino === 0n || l.ino === 0n) return n("the filesystem reports no inode number");
  if (a.dev !== l.dev || a.ino !== l.ino)
    return n(`its spelling opens a different file from the one realpath names (${Xl(i)})`);
  if (!Ji(e, i)) return n(`it opens ${Xl(i)}, outside the marketplace directory`);
  return !0;
}
function x(e) {
  return e === "location-refused"
    ? `its marketplace's recorded location ${GOn}`
    : "its marketplace entry path does not stay inside the marketplace directory (an absolute, climbing, network-shaped, backslash-containing or link-traversing entry, an entry of a fetched marketplace that resolves or opens outside its tree \u2014 or a relative entry in a url-catalog marketplace, which has no local directory)";
}
function icd(e) {
  switch (e.kind) {
    case "ok":
    case "location-missing":
      return e.entryPath === void 0
        ? { entryPath: void 0, reason: x("entry-refused") }
        : { entryPath: e.entryPath };
    case "location-error":
      return e.entryPath !== void 0
        ? { entryPath: e.entryPath }
        : e.entryRefusedLexically
          ? { entryPath: void 0, reason: x("entry-refused") }
          : {
              entryPath: void 0,
              reason: `its marketplace directory could not be examined (${b(e.error) ?? "unknown error"})`,
            };
    case "location-refused":
    case "entry-refused":
      return { entryPath: void 0, reason: x(e.kind) };
  }
}
function g9e(e) {
  switch (e.kind) {
    case "ok":
      return { entryPath: e.entryPath };
    case "location-missing":
      return { entryPath: void 0, reason: "its marketplace directory does not exist" };
    case "location-error":
      return {
        entryPath: void 0,
        reason: `its marketplace directory could not be examined (${b(e.error) ?? "unknown error"})`,
      };
    case "location-refused":
    case "entry-refused":
      return { entryPath: void 0, reason: x(e.kind) };
  }
}
async function xQ(e, r, n, o, i, u, a) {
  return j7s(r, n, {
    ...(Q(e, o, i) ?? { marketplaceSource: void 0, corroboratingSource: void 0 }),
    storageV5: u,
    localMarketplaceSpace: a,
  });
}
function Q(e, r, n) {
  let { marketplace: o } = Vn(e);
  if (!o) return;
  let i = Object.hasOwn(n, o) ? n[o]?.source : void 0;
  return {
    marketplaceSource: (r !== void 0 && Object.hasOwn(r, o) ? r[o]?.source : void 0) ?? i,
    corroboratingSource: i,
  };
}
var Le = /[\\/]marketplace\.json$/i;
function Be(e, r, n) {
  if (n === !0) return e;
  if (r?.source === "url" || (r === void 0 && /\.json$/i.test(e))) return n === !1 ? void 0 : e;
  return n === !1 || Le.test(e) ? S(e) : e;
}
function Ben(e, r, n) {
  switch (e.kind) {
    case "location-refused":
      return { code: "marketplace_location_refused", message: Ie(r) };
    case "location-missing":
      return {
        code: "marketplace_dir_missing",
        message: `Marketplace directory not found at path: ${Xl(r)}`,
      };
    case "location-error":
      return {
        code: "marketplace_dir_unreadable",
        message: `Marketplace directory could not be read at path: ${Xl(r)} (${b(e.error) ?? "unknown error"})`,
      };
    case "entry-refused":
      return {
        code: "marketplace_entry_path_refused",
        message: Ne(n) + (e.cause === "plain-directory-walk" ? Fe : ""),
      };
  }
}
var Fe =
  " The marketplace directory's own path cannot be resolved reliably on this platform (for example, a backslash in one of its components), so only plain directories are accepted as entries there (no links); move the marketplace (or the plugins directory) to a plain path to lift that.";
function y(e) {
  return e !== void 0 && ttn(e) ? e : null;
}
function He() {
  return y(s.CLAUDE_CODE_ORGANIZATION_UUID ?? Cd()?.organizationUuid);
}
function ee() {
  return y(Cd()?.organizationUuid);
}
async function JG(e) {
  let { handedOverBucket: r } = jd();
  if (r !== null) return r;
  let n = He();
  if (n === null) return null;
  switch (await iw(e)) {
    case "store":
      return Aro();
    case "none":
      if (fl().source === "claude.ai") return null;
      return tso(n, y(s.CLAUDE_CODE_ACCOUNT_UUID) ?? void 0);
    case "env":
    case "fd":
      return tso(n, y(s.CLAUDE_CODE_ACCOUNT_UUID) ?? void 0);
  }
}
function Aro() {
  let e = Cd(),
    r = y(s.CLAUDE_CODE_ORGANIZATION_UUID ?? e?.organizationUuid),
    n = y(e?.accountUuid);
  return r === null || n === null ? null : tso(r, n);
}
function acd() {
  return fl().source === "claude.ai" ? Aro() : null;
}
function M4o() {
  let { handedOverBucket: e } = jd();
  if (e !== null) return e;
  let r = Cd();
  return `${s.CLAUDE_CODE_ORGANIZATION_UUID ?? r?.organizationUuid ?? ""}_${r?.accountUuid ?? s.CLAUDE_CODE_ACCOUNT_UUID ?? ""}`;
}
var te = { source: "pluginDirectory" };
function Th(e) {
  let r = ge("policySettings")?.enabledPlugins;
  return [e, Ffo(e) ?? e].some((n) => c7(r, n) === !1);
}
function u7() {
  let e = C();
  return e.length === 0 ? null : e.flat();
}
function C() {
  return [
    ge("policySettings")?.strictKnownMarketplaces,
    Z().namedByOrganization.strictKnownMarketplaces,
  ].filter((e) => e !== void 0);
}
function tFe() {
  if (I()?.some((e) => e.source === "skills-dir")) return !1;
  return C().every((e) => e.some((r) => r.source === "skills-dir"));
}
function D4o(e) {
  return `Plugins from ${e}/ are blocked by your organization's managed settings (strictKnownMarketplaces or blockedMarketplaces). Ask your administrator to add {"source":"skills-dir"} to strictKnownMarketplaces, or remove it from blockedMarketplaces.`;
}
function rH() {
  return ge("policySettings")?.disableSideloadFlags === !0;
}
function PB() {
  if (uE() === "unanswered") return !0;
  return Cro();
}
function Cro() {
  if (_9e()?.commandPluginSourcesOff === !0) return !0;
  let e = ge("policySettings");
  if (e?.disableCommandPluginSources !== void 0) return e.disableCommandPluginSources === !0;
  if (e?.allowManagedHooksOnly !== !0) return !1;
  let r = Jdo();
  return !(
    r?.disableAllHooks === !0 &&
    r.allowManagedHooksOnly !== !0 &&
    !FNa() &&
    !sXe().some((n) => n.allowManagedHooksOnly === !0)
  );
}
function Rro() {
  {
    if (li() !== null) return !0;
    let e = ge("policySettings")?.disablePluginDirectory;
    return e !== void 0 && e !== !1;
  }
  return !1;
}
function KA() {
  {
    if (li() !== null) return "hybrid_session";
    if (Rro()) return "managed_setting";
    if (VOn(te)) return "blocklist";
    if (!Ah(te)) return "allowlist";
    let e = nI("allow_plugin_directory_search");
    return e === "org_denied" || e === "latched" ? "policy_limit" : null;
  }
  return null;
}
function PQ() {
  let e = KA();
  return e === null ? "" : wTa(e);
}
function zOn(e) {
  let r = (I() ?? []).filter(F),
    n = C()
      .map((a) => a.filter(F))
      .filter((a) => a.length > 0);
  if (r.length === 0 && n.length === 0) return !1;
  if (e === void 0) return !0;
  let o = { source: "git", url: e },
    i = de(o);
  if (iZo(e) || vfe(e) || M(e) || i === null || i === "") return !0;
  if (r.some((a) => !fe(a.hostPattern) || H(o, a, { blocklistDirection: !0 }))) return !0;
  let u = /^https:\/\//i.test(e);
  return n.some((a) => !(u && i !== "" && a.some((l) => Ke(i, l.hostPattern))));
}
function QEa() {
  return yb() !== "remote" || vWa();
}
function KOn() {
  return yb() !== "remote" || LVe();
}
function L4o(e) {
  return !tAt() || yb() !== "remote" || TWa() || !AWa(e);
}
function R3r() {
  return !eFe();
}
var x3r =
  "it is declared by remotely managed settings that this session could not verify with the server, or that have not been approved on this machine yet \u2014 make sure Claude Code can reach your managed-settings server, and approve the managed-settings dialog once in an interactive session (or ask your admin)";
function Tkt(e, r) {
  if (uE() === "unanswered") return "organization_unanswered";
  if (!PB()) return null;
  if (e === void 0 || !R3r()) return "lockdown";
  if (!KOn()) return "remote_policy_unconsented";
  let n = ge("policySettings")?.extraKnownMarketplaces ?? {};
  if (e.source === "settings" && r !== void 0)
    return (Object.hasOwn(n, r) ? n[r] : void 0)?.source.source !== "settings" ? "lockdown" : null;
  return Object.values(n).some((o) => v(e, o.source)) ? null : "lockdown";
}
function ZEa(e, r) {
  return Tkt(e, r) !== null;
}
function H4o(e, r = []) {
  let n = r.length > 0 ? `: ${r.map((i) => ty(i)).join(", ")}` : "",
    o =
      uE() === "unanswered"
        ? "(waiting for your organization's settings)"
        : "(managed policy) \u2014 ask your admin";
  return `${e} ${P(e, "marketplace")} not updated ${o}${n}`;
}
var $e =
  "Command-sourced plugins are disabled by your organization's managed settings (disableCommandPluginSources / allowManagedHooksOnly). The plugin was not installed or updated and its command was not run.";
function jen(e) {
  if (uE() === "unanswered") {
    let r = Z().organizationAsk;
    (r.isCommandHeld = !0), (r.isMarketplaceHeld ||= e === "marketplace");
  }
}
function GPe() {
  return uE() === "unanswered"
    ? "Command-sourced plugins aren't running in this session yet. Your organization's settings haven't been read, so it isn't known whether it allows them. The plugin was not installed or updated and its command was not run. They'll run once your organization's settings are read, if it allows them."
    : $e;
}
var W7s = "disabled by your organization's managed settings (disableSideloadFlags)";
function I$t(e) {
  let n = `${e.join(", ")} ${e.length === 1 ? "is" : "are"} ${W7s}. Plugins, custom agents, and MCP servers can only be loaded from sources your administrator has approved. Ask your administrator to remove disableSideloadFlags from managed settings, or use an approved marketplace / settings file instead.`;
  if (sX())
    return `${n} No organization sign-in can be read, so your organization's settings here may be an older cached copy: run ${hM()} to read the current settings, or \`claude auth logout\` to sign out of all accounts and clear any cached settings.`;
  return n;
}
function I() {
  let e = ge("policySettings"),
    r = Z().namedByOrganization.blockedMarketplaces;
  if (!e?.blockedMarketplaces) return r ?? null;
  return r === void 0 ? e.blockedMarketplaces : [...e.blockedMarketplaces, ...r];
}
function Wen() {
  let e = I();
  return (
    u7() !== null ||
    (e !== null && e.some((r) => r.source !== "skills-dir" && r.source !== "pluginDirectory"))
  );
}
function C$(e) {
  return e === void 0 ? Wen() : !Ah(e);
}
function G7s() {
  return ge("policySettings")?.pluginTrustMessage;
}
function Gen() {
  return ge("policySettings")?.pluginSuggestionMarketplaces ?? [];
}
function N4o(e, r) {
  let n = pEe(),
    o = n?.extraKnownMarketplaces?.[e]?.source;
  if (o && v(r, o)) return !0;
  return P0n(n?.strictKnownMarketplaces)?.some((i) => z(r, i)) ?? !1;
}
function eTa(e, r) {
  let n = Ft(e);
  return Object.keys(r?.extraKnownMarketplaces ?? {}).some((o) => Ft(o) === n);
}
function M$t(e, r, n) {
  if (e.source === "claudeai") {
    let l = ee();
    return (
      l !== null &&
      e.organizationUuid.toLowerCase() === l.toLowerCase() &&
      (e.scope === "org" || e.scope === "default")
    );
  }
  let o = n ? n.policySettings : pEe(),
    i = n?.declaredUnder,
    u = o?.extraKnownMarketplaces,
    a = xin(e);
  if (a === null) return !1;
  if (a.source === "npm" && (a.registry === void 0 || !Rin(a.package))) return !1;
  if (
    a.source === "settings" &&
    a.plugins.some((l) => {
      if (typeof l.source !== "object") return !0;
      switch (l.source.source) {
        case "npm":
          return l.source.registry === void 0 || !Rin(l.source.package);
        case "url":
        case "github":
        case "git-subdir":
        case "archive":
          return !1;
        default:
          return !0;
      }
    })
  )
    return !1;
  if (
    u !== void 0 &&
    Object.entries(u).some(([l, f]) => {
      if (i !== void 0 && Ft(l) !== Ft(i)) return !1;
      let c = Tro(f.source, r),
        p = xin(c);
      return p !== null && v(a, p) && ne(a, p);
    })
  )
    return !0;
  if (i !== void 0) return !1;
  return (
    P0n(o?.strictKnownMarketplaces)?.some((l) => {
      if (
        l.source === "hostPattern" ||
        l.source === "pathPattern" ||
        l.source === "pluginDirectory"
      )
        return !1;
      if (
        a.source === "github" &&
        l.source === "github" &&
        (l.path || void 0) !== (a.path || void 0)
      )
        return !1;
      let f = Tro(l, r),
        c = xin(f);
      return c !== null && z(a, c) && ne(a, c);
    }) ?? !1
  );
}
function ne(e, r) {
  if (e.source !== "npm") return !0;
  if (r.source !== "npm" || e.registry === void 0 || r.registry === void 0) return !1;
  let n = oe(e.registry),
    o = oe(r.registry);
  return n !== null && n === o;
}
function oe(e) {
  let r;
  try {
    r = new URL(e);
  } catch {
    return null;
  }
  if (((r.hostname = aGt(r.hostname)), !r.pathname.endsWith("/"))) r.pathname = `${r.pathname}/`;
  return r.toString();
}
function zen(e) {
  if (e.source !== "github" && e.source !== "git") return !1;
  if (e.source === "git") {
    if (e.url.includes("://")) {
      let r;
      try {
        r = new URL(e.url).protocol;
      } catch {
        r = null;
      }
      if (r === null || !ze.has(r)) return !1;
    } else if (Ger(e.url) === null) return !1;
  }
  return Cin(e) && (e.ref || void 0) === void 0 && (e.path || void 0) === void 0;
}
var ze = new Set(["https:", "ssh:", "git+https:", "git+ssh:"]);
function v(e, r) {
  if (e.source !== r.source) return !1;
  switch (e.source) {
    case "url":
      return r.source === "url" && y9e(e.url) === y9e(r.url);
    case "github":
      return (
        r.source === "github" &&
        e.repo.toLowerCase() === r.repo.toLowerCase() &&
        (e.ref || void 0) === (r.ref || void 0) &&
        (e.path || void 0) === (r.path || void 0)
      );
    case "git": {
      if (r.source !== "git") return !1;
      let n = r.url;
      return (
        (M(e.url) || M(n) ? e.url === n : uci(e.url) === uci(n)) &&
        (e.ref || void 0) === (r.ref || void 0) &&
        (e.path || void 0) === (r.path || void 0)
      );
    }
    case "npm":
      return r.source === "npm" && e.package === r.package;
    case "file":
      return r.source === "file" && e.path === r.path;
    case "directory":
      return r.source === "directory" && e.path === r.path;
    case "settings":
      return r.source === "settings" && e.name === r.name && Lt(e.plugins, r.plugins);
    case "pluginDirectory":
      return !0;
    default:
      return !1;
  }
}
function D$t(e) {
  let r = Ge(e);
  return r === null ? null : aGt(r);
}
function Ge(e) {
  let r = ce(e);
  return r !== null && ue(r) ? null : r;
}
function ue(e) {
  return e.startsWith("[") && e.endsWith("]") && Rer(e.slice(1, -1));
}
function M(e) {
  return kTe(e);
}
function ce(e) {
  switch (e.source) {
    case "github":
      return cr;
    case "git": {
      if (iZo(e.url)) return null;
      return ITe(e.url)?.host ?? null;
    }
    case "url":
      try {
        return new URL(e.url).hostname;
      } catch {
        return null;
      }
    case "claudeai":
      return "claude.ai";
    default:
      return null;
  }
}
function de(e) {
  if (e.source === "git" && !e.url.includes("://")) {
    let r = Ger(e.url);
    return r ? aGt(r.host) : null;
  }
  return D$t(e);
}
function H(e, r, n) {
  let o = n?.blocklistDirection ? D$t(e) : de(e);
  if (!o) return !1;
  let i = n?.blocklistDirection && o === dci ? [o, cr] : [o];
  try {
    let u = new RegExp(r.hostPattern);
    return i.some((a) => u.test(a));
  } catch {
    return (
      t(`Invalid hostPattern regex in policy settings: ${r.hostPattern}`, { level: "error" }), !1
    );
  }
}
function fe(e) {
  try {
    return (new RegExp(e), !0);
  } catch {
    return (t(`Invalid hostPattern regex in policy settings: ${e}`, { level: "error" }), !1);
  }
}
function Ke(e, r) {
  if (!fe(r)) return !1;
  try {
    return new RegExp(`^(?:${r})$`).test(e);
  } catch {
    return !1;
  }
}
function pe(e, r) {
  if (e.source !== "file" && e.source !== "directory") return !1;
  try {
    return new RegExp(r.pathPattern).test(e.path);
  } catch {
    return (
      t(`Invalid pathPattern regex in policy settings strictKnownMarketplaces: ${r.pathPattern}`, {
        level: "error",
      }),
      !1
    );
  }
}
function tTa() {
  let e = u7();
  if (!e) return [];
  return e.filter(F).map((r) => r.hostPattern);
}
function F(e) {
  return e.source === "hostPattern";
}
function ie(e) {
  let r = cci(e);
  if (r !== null && r.includes("*"))
    return (
      t(
        `Invalid owner-wildcard url in policy settings blockedMarketplaces: ${e} (wildcards are only supported in github-form entries, as "<owner>/*"); entry does not match github.com sources`,
        { level: "error" },
      ),
      null
    );
  return r;
}
function y9e(e) {
  try {
    let r = new URL(e);
    return ((r.hostname = aGt(r.hostname)), r.toString());
  } catch {
    return e;
  }
}
function je(e, r) {
  let n = e.split("/");
  if (n.length !== 2) return !1;
  let [o, i] = n;
  if (o === void 0 || i === void 0 || !kos(o) || !kos(i)) return !1;
  return o === r;
}
function O(e, r) {
  let n = Lja(r),
    o = vos(e);
  if (o === null) {
    if (e.includes("*"))
      t(
        `Invalid owner-wildcard repo in policy settings blockedMarketplaces: ${e} (only "<owner>/*" is supported); entry only matches a literally identical repo string`,
        { level: "error" },
      );
    return n === e || r === e;
  }
  let i = n.split("/");
  if (i.length !== 2) return !1;
  let [u, a] = i;
  if (u === void 0 || a === void 0 || !kos(u) || !Dja.test(a)) return !1;
  return u.toLowerCase() === o.toLowerCase();
}
function le(e) {
  if (e.startsWith("/") || e.startsWith("\\") || /^[A-Za-z]:/.test(e)) return !1;
  return !e.split(/[\\/]/).some((r) => r === "..");
}
function w(e, r) {
  if (!e) return !0;
  return e === (r || void 0);
}
function D(e, r) {
  return w(e, r) || (e !== void 0 && r !== void 0 && SH(r) && !SH(e));
}
function Ve(e, r) {
  if (e.source === r.source)
    switch (e.source) {
      case "github": {
        if (r.source !== "github" || !O(r.repo, e.repo)) return !1;
        return D(r.ref, e.ref) && w(r.path, e.path);
      }
      case "git": {
        if (r.source !== "git") return !1;
        let n = ie(r.url),
          o = n === null ? null : cci(e.url);
        if (!(n !== null && o !== null ? O(n, o) : aZo(e.url) === aZo(r.url))) return !1;
        return D(r.ref, e.ref) && w(r.path, e.path);
      }
      case "url":
        return r.source === "url" && y9e(e.url) === y9e(r.url);
      case "npm":
        return r.source === "npm" && e.package === r.package;
      case "file":
        return r.source === "file" && e.path === r.path;
      case "directory":
        return r.source === "directory" && e.path === r.path;
      case "settings":
        return r.source === "settings" && e.name === r.name;
      case "pluginDirectory":
        return !0;
      default:
        return !1;
    }
  if (e.source === "git" && r.source === "github") {
    let n = cci(e.url);
    if (n !== null && O(r.repo, n)) return D(r.ref, e.ref) && w(r.path, e.path);
  }
  if (e.source === "github" && r.source === "git") {
    let n = ie(r.url);
    if (n !== null && O(n, e.repo)) return D(r.ref, e.ref) && w(r.path, e.path);
  }
  if (e.source === "git" && r.source === "url") {
    if (!e.url.includes("://")) return !1;
    let n = { stripDotGit: !0 };
    return aZo(e.url, n) === aZo(r.url, n);
  }
  return !1;
}
function VOn(e) {
  let r = I();
  if (r === null) return !1;
  return r.some((n) => {
    if (n.source === "hostPattern") return H(e, n, { blocklistDirection: !0 });
    if (n.source === "pathPattern") return pe(e, n);
    return Ve(e, n);
  });
}
function Ah(e) {
  if (e.source === "git" && (iZo(e.url) || M(e.url)) && Wen()) return !1;
  let r = ce(e);
  if (r !== null && ue(r) && Wen()) return !1;
  if (e.source === "pluginDirectory" && Rro()) return !1;
  if (VOn(e)) return !1;
  return C().every((n) => n.some((o) => z(e, o)));
}
function z(e, r) {
  if (e.source === "git" && (vfe(e.url) || M(e.url))) return !1;
  if (r.source === "hostPattern") {
    if ((e.source === "github" || e.source === "git") && e.path && !le(e.path)) return !1;
    if (e.source === "claudeai" && e.scope !== "org" && e.scope !== "default") return !1;
    return H(e, r);
  }
  if (r.source === "pathPattern") return pe(e, r);
  if (e.source === "github" && r.source === "github") {
    let n = vos(r.repo);
    if (n === null && r.repo.includes("*"))
      t(
        `Invalid owner-wildcard repo in policy settings strictKnownMarketplaces: ${r.repo} (only "<owner>/*" is supported); entry only matches a literally identical repo string`,
        { level: "error" },
      );
    if (n !== null)
      return (
        je(e.repo, n) &&
        (r.ref || void 0) === (e.ref || void 0) &&
        (r.path ? r.path === (e.path || void 0) : !e.path || le(e.path))
      );
  }
  if (r.source === "skills-dir") return !1;
  return v(e, r);
}
export {
  eFe,
  F7s,
  uE,
  Fj,
  Wce,
  Xke,
  qEa,
  Sat,
  kro,
  c7,
  O4o,
  $7s,
  vro,
  YEa,
  GOn,
  XG,
  Hge,
  Ero,
  XEa,
  U7s,
  B7s,
  I4o,
  Tro,
  T3r,
  scd,
  Ekt,
  JEa,
  A3r,
  C3r,
  j7s,
  icd,
  g9e,
  xQ,
  Ben,
  JG,
  Aro,
  acd,
  M4o,
  Th,
  u7,
  tFe,
  D4o,
  rH,
  PB,
  Cro,
  Rro,
  KA,
  PQ,
  zOn,
  QEa,
  KOn,
  L4o,
  R3r,
  x3r,
  Tkt,
  ZEa,
  H4o,
  jen,
  GPe,
  W7s,
  I$t,
  Wen,
  C$,
  G7s,
  Gen,
  N4o,
  eTa,
  M$t,
  zen,
  D$t,
  tTa,
  y9e,
  VOn,
  Ah,
};
