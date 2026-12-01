// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { cn, hl, wu, Ab, M_ } from "/$bunfs/root/chunk-8e8ebty4.js";
import { ot, La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { wm, fOd, pOd, vfi, DTe, Vz } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, vb, te, Tl, Qpo, x_, WD, kg, WW, Ao, GD, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, qe, Rp, ul, EKa } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { rWt, s0, Xns } from "/$bunfs/root/chunk-gp5zg7y0.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { jb, Aan, HW, pxd, k_e, Cu, bS, Ier, hfe } from "/$bunfs/root/chunk-cvfbzk1b.js";
import { Rm } from "/$bunfs/root/chunk-jtwnzrr9.js";
import {
  UQo,
  Lt,
  kVe,
  iAt,
  ios,
  WXe,
  VQo,
  Wdi,
  vin,
  los,
  Lc,
  Xdi,
  AVe,
  Hct,
  c_e,
  zCd,
  T6,
  OW,
  Qdi,
  hO,
  f_e,
  mAt,
  VCd,
  NNn,
  gci,
  qEe,
  yci,
  Pin,
  p_e,
  BNn,
  yWt,
  jja,
  Wja,
  Gja,
  uZo,
  kci,
  vci,
  HZ,
  jNn,
  YEe,
  Tci,
  WNn,
  xos,
  Aci,
  GNn,
  Rci,
  tWa,
  Ofo,
  nWa,
  oWa,
  rWa,
  zNn,
  vAt,
  ife,
  Hfo,
  Vn,
  Ft,
  Wct,
  tTe,
  hWa,
  CZo,
  Kin,
  OWa,
  Up,
  nTe,
  bGa,
  kGa,
  NZo,
  Xfo,
  UZo,
  Qw,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { mer } from "/$bunfs/root/chunk-592bdwx6.js";
import { nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { qFn, dGt, jz } from "/$bunfs/root/chunk-16659z4r.js";
import { qer, Dss, Uxd, Hpo, Xer, Wss } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { tt, Drs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { sut, Oan, J } from "/$bunfs/root/chunk-fec5znh0.js";
import { uCd, fCd, SNn } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { Es, NQo } from "/$bunfs/root/chunk-0pz3wppe.js";
import { FQo, ql, hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { pJe, gfe, Gv, Kt, eb, cc, mJe, CFn } from "/$bunfs/root/chunk-h56r03bj.js";
import { Bz, CE } from "/$bunfs/root/chunk-7jg200t7.js";
import { qn, Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { cut, wM, ZAt, $an, GFn, a2a, lMe } from "/$bunfs/root/chunk-7q9m1w1j.js";
import { k, Kb } from "/$bunfs/root/chunk-grpz3ary.js";
import { ezt } from "/$bunfs/root/chunk-e00a632f.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { join as Ro } from "path";
class In {
  managedFilePath = void 0;
  dropInDir = void 0;
  getManagedFilePath() {
    return ((this.managedFilePath ??= _o()), this.managedFilePath);
  }
  getDropInDir() {
    return ((this.dropInDir ??= Ro(Jw(), "managed-settings.d")), this.dropInDir);
  }
  clearDropInDir() {
    this.dropInDir = void 0;
  }
  reset() {
    (this.managedFilePath = void 0), (this.dropInDir = void 0);
  }
}
var Ln = new In();
function Jw() {
  return Ln.getManagedFilePath();
}
function _o() {
  let e = u1a();
  if (e !== void 0) return e;
  switch (E()) {
    case "macos":
      return "/Library/Application Support/ClaudeCode";
    case "windows":
      return "C:\\Program Files\\ClaudeCode";
    default:
      return "/etc/claude-code";
  }
}
function u1a() {
  return;
}
function min() {
  return Ln.getDropInDir();
}
function cF() {
  return !1;
}
function fin(e) {
  return !1;
}
function VAd(e, n) {
  return { document: e, inForce: !1 };
}
function qAd(e) {
  return;
}
function YAd() {
  return !1;
}
var Z7 = 30;
function cNn(e, n) {
  return e === 0 || n === 0 ? 0 : Math.max(e, n);
}
var XAd = 3,
  JAd = 3,
  l1a = 1,
  Lns = ["todos", "statsig", "logs", "access-audit"];
function Jx(e, ...n) {
  let o = n.at(-1),
    r = n.length > 1 && typeof o === "function" && Object(o),
    a = Object(e);
  for (let l of r ? n.slice(0, -1) : n) if (l) Nn(a, l, r, new UQo());
  return a;
}
function Nn(e, n, o, r) {
  if (e === n) return;
  let a = Object(n),
    l = Array.isArray(e) && !Array.isArray(n) && e;
  for (let c of a2a(n)) {
    if (l && (c === "length" || (/^[1-9]\d*$/.test(c) && Number(c) > l.length))) continue;
    let d = a[c];
    if (!$an(d)) {
      let m = o ? o(Ge(e, c), d, c, e) : void 0;
      Dn(e, c, m === void 0 ? d : m);
      continue;
    }
    let u = Ge(e, c),
      g = Ge(a, c),
      p = (g && r.partnerOf(g)) ?? (o ? o(u, g, c, e) : void 0);
    if (p === void 0) {
      let m = Co(u, g);
      if (m) r.enter(Object(g), m), Nn(m, g, o, r), r.leave();
      p = m ?? g;
    }
    Dn(e, c, p);
  }
}
function Co(e, n) {
  if (!Array.isArray(n)) return !cut(n) ? void 0 : ZAt(e) ? e : {};
  return Object(Array.isArray(e) ? e : []);
}
function Ge(e, n) {
  return n === "__proto__" || (n === "constructor" && typeof e[n] === "function") ? void 0 : e[n];
}
function Dn(e, n, o) {
  if (o === void 0 ? !(n in e) : !GFn(e[n], o)) lMe(e, n, o);
}
import { homedir as $t } from "os";
import { basename as jt, dirname as le, join as K, resolve as F, sep as Nr } from "path";
var Fn = se(new Set(), (e) => e.clear());
function odi(e) {
  Fn.add(e);
}
var $n = se(new Set(), (e) => e.clear());
function jn(e, n) {
  let o = n.filter((r) => !$n.has(`${e}:${r}`));
  for (let r of o) $n.add(`${e}:${r}`);
  return o;
}
function Hns() {
  return ["keys", "hook"].filter((e) => Fn.has(e));
}
var To = new Set(["EBUSY", "EMFILE", "ENFILE", "EAGAIN", "EINTR"]);
function TH(e) {
  if (e === void 0) return !1;
  return To.has(e) || (e === "EPERM" && E() === "windows");
}
function uNn(e) {
  return e.code === "Unavailable" || ("telemetryCode" in e && TH(e.telemetryCode));
}
var oe = 64;
function Pct(e, n) {
  if (typeof e !== "object" || e === null) return !1;
  let o = [{ container: e, depth: 1 }];
  for (let r = o.pop(); r; r = o.pop()) {
    if (r.depth > n) return !0;
    let a = Array.isArray(r.container) ? r.container : Object.values(r.container);
    for (let l of a)
      if (typeof l === "object" && l !== null) o.push({ container: l, depth: r.depth + 1 });
  }
  return !1;
}
var Io = 2000000;
function _Ve(e, n = oe) {
  if (!Ye(e)) return { copy: Tl(e), cut: 0, dropped: [] };
  let o = Array.isArray(e) ? [] : {},
    r = 0,
    a = new Map(),
    l = [{ from: e, into: o, depth: 1 }],
    c = 0;
  for (let u = l.pop(); u; u = l.pop()) {
    if (((c += 1), c > Io)) throw RangeError("settings document has too many objects to copy");
    let g = Array.isArray(u.from) ? u.from.entries() : Object.entries(u.from);
    for (let [p, m] of g) {
      let y = u.top ?? String(p),
        w = m;
      if (Ye(m))
        if (u.depth >= n) {
          r += 1;
          let v = a.get(y);
          if (v) v.count += 1;
          else {
            let A = [String(p)];
            for (let _ = u; _; _ = _.up) if (_.key !== void 0) A.unshift(String(_.key));
            a.set(y, { key: y, count: 1, path: A.join(".") });
          }
          if (!Array.isArray(u.into) && Lo(m)) continue;
          w = null;
        } else {
          let v = Array.isArray(m) ? [] : {};
          l.push({ from: m, into: v, depth: u.depth + 1, key: p, up: u, top: y }), (w = v);
        }
      else if ((typeof m === "object" && m !== null) || typeof m === "function") w = Tl(m);
      if (Array.isArray(u.into)) u.into.push(w);
      else
        Object.defineProperty(u.into, p, {
          value: w,
          enumerable: !0,
          writable: !0,
          configurable: !0,
        });
    }
  }
  let d = new Map(Object.keys(e).map((u, g) => [u, g]));
  return {
    copy: o,
    cut: r,
    dropped: [...a.values()].sort((u, g) => (d.get(u.key) ?? 0) - (d.get(g.key) ?? 0)),
  };
}
function Lo(e) {
  let n = new Set(),
    o = [e];
  for (let r = o.pop(); r; r = o.pop()) {
    if (Array.isArray(r)) return !1;
    if (n.has(r)) continue;
    n.add(r);
    for (let a of Object.values(r)) {
      if (!Ye(a)) return !1;
      o.push(a);
    }
  }
  return !0;
}
function Ye(e) {
  if (typeof e !== "object" || e === null) return !1;
  let n = Object.getPrototypeOf(e);
  return Array.isArray(e) || n === Object.prototype || n === null;
}
var Hn = new WeakMap();
function pe(e) {
  let n = Hn.get(e);
  if (n === void 0) (n = xn(e, 1, new Set())), Hn.set(e, n);
  if (!n) return Tl(e);
  using o = vb`copyOfParsedSettings()`;
  return ze(e);
}
function xn(e, n, o) {
  if (typeof e !== "object" || e === null) return typeof e !== "function" && typeof e !== "symbol";
  if (n > oe || o.has(e)) return !1;
  o.add(e);
  let r = Object.getPrototypeOf(e),
    a = Reflect.ownKeys(e);
  return (
    (Kb(e)
      ? r === Array.prototype && a.length === e.length + 1 && a[e.length] === "length"
      : (r === Object.prototype || r === null) && a.every((c) => typeof c === "string")) &&
    Object.values(e).every((c) => xn(c, n + 1, o))
  );
}
function ze(e) {
  if (Kb(e)) {
    let o = e.slice();
    for (let r = 0; r < o.length; r++) {
      let a = o[r];
      if (typeof a === "object" && a !== null) o[r] = ze(a);
    }
    return o;
  }
  let n = { ...e };
  for (let o of Object.keys(n)) {
    let r = n[o];
    if (typeof r === "object" && r !== null) n[o] = ze(r);
  }
  return n;
}
function pin(e) {
  let n = Kt(e.trim().toLowerCase());
  if (n === "") return { kind: "ignored" };
  if (eb(n)) return { kind: "family", family: n };
  let o = n.startsWith("claude-") ? n.slice(7) : "";
  if (eb(o)) return { kind: "family", family: o };
  if (Gv(n) || n === "default") return { kind: "ignored" };
  let r = cc(n) !== null || n.startsWith("claude-") ? n : `claude-${n}`,
    a = cc(r);
  return a !== null
    ? { kind: "model", id: a, latest: RQo(r, a), spelling: r }
    : { kind: "literal", value: n };
}
function Do(e, n) {
  let o = e.toLowerCase(),
    r = o.lastIndexOf(n.base);
  return r === -1 ? "" : o.slice(r + n.base.length);
}
var No =
  /^(?:arn:aws(?:-[a-z]+)*:bedrock:[a-z0-9-]*:\d*:(?:foundation-model|inference-profile)\/|(?:projects\/[^/]+\/locations\/[^/]+\/)?publishers\/anthropic\/models\/)$/;
function QAd(e, n) {
  let o = e.toLowerCase(),
    r = o.lastIndexOf(n.base);
  if (r === -1) return !1;
  let a = o.slice(0, o.lastIndexOf("/", r) + 1);
  return a === "" || No.test(a);
}
function RQo(e, n) {
  return n.trailer === void 0 && Do(e, n).startsWith("-latest");
}
function Nns(e, n, o) {
  return CFn(e.id, n) && (e.id.trailer ?? "") === (n.trailer ?? "") && (!o || e.latest);
}
function rdi(e, n) {
  for (let o of n) {
    if (eb(o)) continue;
    let r = o.indexOf(e);
    if (r === -1) continue;
    let a = r + e.length;
    if (a === o.length || o[a] === "-") return !0;
  }
  return !1;
}
function $o(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function Un(e) {
  let n;
  for (let o of pJe) {
    let r = cc(o);
    if (r !== null && r.family === e && !r.legacyVersionFirst && (n === void 0 || mJe(r, n) > 0))
      n = r;
  }
  return n?.base;
}
function Wn(e, n) {
  let o = pin(e);
  switch (o.kind) {
    case "ignored": {
      if (e.trim() === "") return "An empty availableModels entry was ignored.";
      let r = Un("opus");
      return `"${WXe(e)}" in availableModels was ignored, because "availableModelsMatch" is "exact" and this name means a different model depending on the release and settings. List the model IDs you want to allow instead${r === void 0 ? "" : `, for example "${r}"`}.`;
    }
    case "family": {
      let r = n.filter((l) => pin(l).kind !== "ignored").map((l) => Kt(l.trim().toLowerCase()));
      if (eb(e.trim().toLowerCase()) && rdi(o.family, r)) return;
      let a = Un(o.family);
      return `"${WXe(e)}" in availableModels allows every ${$o(o.family)} model, including future releases, even though "availableModelsMatch" is "exact". To allow only some versions, list their model IDs instead${a === void 0 ? "" : `, for example "${a}"`}.`;
    }
    case "model":
      return;
    case "literal":
      return Fo(e, o.value);
  }
}
function Fo(e, n) {
  let o = `"${WXe(e)}" in availableModels allows only a model named exactly "${WXe(n)}".`,
    r = n.replace(/(\d)\.(\d)/g, "$1-$2");
  if (r !== n) {
    let l = r.startsWith("claude-") ? r : `claude-${r}`;
    if (cc(l) !== null) return `${o} To allow a version, write it with a hyphen: "${WXe(l)}".`;
  }
  let a = new RegExp(`^(${gfe.join("|")})\\s+(\\d+)(?:\\.(\\d+))?$`).exec(n);
  if (a) {
    let [, l, c, d] = a;
    return `${o} To allow a version, write its model ID, for example "claude-${l}-${c}${d !== void 0 ? `-${d}` : ""}".`;
  }
  return;
}
function d1a(e) {
  return e !== void 0 && (e.commit !== void 0 || e.pr !== void 0);
}
function Jn(e, n) {
  let o = e?.commitTrailers;
  if (typeof o === "boolean") return o ? "explicit-enabled" : "disabled";
  if (e !== void 0 && d1a(e)) return e.commit === "" ? "disabled" : "implicit-enabled";
  if (n !== void 0) return n ? "implicit-enabled" : "disabled";
  return;
}
var c1a = [
  "allowManagedMcpServersOnly",
  "allowedMcpServers",
  "deniedMcpServers",
  "disabledMcpjsonServers",
  "enabledMcpjsonServers",
  "enableAllProjectMcpServers",
  "disableClaudeAiConnectors",
  "managedMcpServers",
];
function tUe({ slot: e, adminTiers: n }) {
  return e?.allowManagedMcpServersOnly === !0 || n.some((o) => o.allowManagedMcpServersOnly === !0);
}
function SVe({ slot: e, adminTiers: n }) {
  return e?.allowedMcpServers ?? n.find((o) => o.allowedMcpServers !== void 0)?.allowedMcpServers;
}
function Kn(e, n) {
  return c1a.filter((o) => e[o] !== void 0 && !jo(o, e, n));
}
function jo(e, n, o) {
  let r = o.slot ?? {};
  switch (e) {
    case "deniedMcpServers":
      return !0;
    case "allowManagedMcpServersOnly":
      return n.allowManagedMcpServersOnly === tUe(o);
    case "disableClaudeAiConnectors":
      return (
        n.disableClaudeAiConnectors ===
        (r.disableClaudeAiConnectors === !0 ||
          o.adminTiers.some((a) => a.disableClaudeAiConnectors === !0))
      );
    case "allowedMcpServers":
      return wm(n.allowedMcpServers, tUe(o) ? SVe(o) : r.allowedMcpServers);
    case "disabledMcpjsonServers":
      return (n.disabledMcpjsonServers ?? []).every(
        (a) => r.disabledMcpjsonServers?.includes(a) === !0,
      );
    case "enabledMcpjsonServers":
      return (n.enabledMcpjsonServers ?? []).every(
        (a) => r.enabledMcpjsonServers?.includes(a) === !0,
      );
    case "enableAllProjectMcpServers":
      return (n.enableAllProjectMcpServers ?? !1) === (r.enableAllProjectMcpServers ?? !1);
    case "managedMcpServers": {
      let a = r.managedMcpServers ?? {};
      return Object.entries(n.managedMcpServers ?? {}).every(
        ([l, c]) => Object.hasOwn(a, l) && wm(a[l], c),
      );
    }
  }
}
import {
  accessSync as Zn,
  constants as Le,
  lstatSync as Bn,
  readlinkSync as Ho,
  realpath as xo,
  realpathSync as Uo,
} from "fs";
import { access as Xn } from "fs/promises";
import {
  basename as Vo,
  dirname as Wo,
  join as Qe,
  parse as Jo,
  resolve as en,
  sep as Gn,
} from "path";
import { promisify as Ko } from "util";
function ZAd({ link: e, read: n }) {
  let o = `${ul(e.path)}: ${ul(Vo(e.path))} is reached through a link`,
    r = ul(e.folder),
    a;
  switch (e.kind) {
    case "inside":
      return null;
    case "outside":
      a = `${o} that leads outside ${r}.`;
      break;
    case "unverified":
      a = `${o}, and Claude Code couldn't tell whether the link leads outside ${r}.`;
      break;
  }
  return [
    n ? `${a} Claude Code still reads it.` : a,
    "Suggested fix: Ask your administrator to replace the link with the file or folder it points to.",
  ];
}
function sdi(e, n, o, r, a) {
  let l = re(),
    c = et(e, n, o, r),
    d = c.next();
  while (!d.done) {
    let u;
    try {
      u = Bo(l, d.value, a);
    } catch (g) {
      d = c.throw(g);
      continue;
    }
    d = c.next(u);
  }
  return d.value;
}
async function eCd(e, n, o, r) {
  let a = re(),
    l = et(e, n, o, r),
    c = l.next();
  while (!c.done) {
    let d;
    try {
      d = await Go(a, c.value);
    } catch (u) {
      c = l.throw(u);
      continue;
    }
    c = l.next(d);
  }
  return c.value;
}
var Qn = { unreadableAncestry: "unverified", surfaceNetworkRaw: !0, literalLinkText: "opaque" };
function Bo(e, { ask: n, path: o }, r) {
  switch (n) {
    case "isLink": {
      let a = e.lstatSync(o);
      return (r.set(o, { uid: a.uid, gid: a.gid, mode: a.mode }), a.isSymbolicLink());
    }
    case "networkJunction":
      return kg(e, o, Qn);
    case "realpath":
      return Ab(Uo.native(o));
    case "writable":
      return (Zn(o, Le.W_OK), !0);
  }
}
async function Go(e, { ask: n, path: o }) {
  switch (n) {
    case "isLink":
      return (await e.lstat(o)).isSymbolicLink();
    case "networkJunction":
      return WW(e, o, Qn);
    case "realpath":
      return Ab(await Ko(xo.native)(o));
    case "writable":
      return (await Xn(o, Le.W_OK), !0);
  }
}
function* et(e, n, o, r) {
  let a = Qe(e, ...n),
    l;
  try {
    if (((l = yield* Ze(en(e), r)), !l)) {
      let g = e,
        p = !1;
      for (let [m, y] of n.entries())
        if (((g = Qe(g, y)), (p = m === n.length - 1 ? (o ?? (yield* Ze(g))) : yield* Ze(g, r)), p))
          break;
      if (!p) return null;
    }
  } catch {
    return null;
  }
  if (l) {
    let g = rt() ? yield* Yn(yield* Xe(a)) : "unknown";
    return { path: a, folder: e, kind: "outside", targetWritable: g };
  }
  let c = yield* Xe(a),
    d = yield* Xe(e);
  if (c === "gone" || d === "gone") return null;
  if (d === "unverified" || "network" in d || c === "unverified")
    return { path: a, folder: e, kind: "unverified" };
  if ("real" in c && Qpo(d.real, c.real)) return { path: a, folder: e, kind: "inside" };
  let u = yield* Yn(c);
  return { path: a, folder: e, kind: "outside", targetWritable: u };
}
function* Ze(e, n) {
  let o = n?.get(e);
  if (o === void 0) (o = (yield { ask: "isLink", path: e }) === !0), n?.set(e, o);
  return o;
}
function* Xe(e) {
  if (hl(e) && !wu(e)) return { network: e };
  try {
    let n = yield { ask: "networkJunction", path: e };
    if (n === x_ || n === WD) return "unverified";
    if (typeof n === "string") return { network: n };
    let o = yield { ask: "realpath", path: e };
    return typeof o === "string" ? { real: o } : "unverified";
  } catch (n) {
    let o = b(n);
    return o === "ENOENT" || o === "ENOTDIR" ? "gone" : "unverified";
  }
}
function rt() {
  try {
    let e = E();
    return e !== "windows" && e !== "wsl";
  } catch {
    return !1;
  }
}
function* Yn(e) {
  try {
    if (typeof e === "string" || !("real" in e) || !rt()) return "unknown";
    let n = yield* zn(e.real);
    if (n === "yes") return "yes";
    let o = yield* zn(Wo(e.real));
    if (o === "yes") return "yes";
    return n === "no" && o === "no" ? "no" : "unknown";
  } catch {
    return "unknown";
  }
}
function* zn(e) {
  try {
    return (yield { ask: "writable", path: e }, "yes");
  } catch (n) {
    return nn(n);
  }
}
function nn(e) {
  switch (b(e)) {
    case "EACCES":
    case "EPERM":
    case "EROFS":
      return "no";
    default:
      return "unknown";
  }
}
function tn(e) {
  try {
    return (Zn(e, Le.W_OK), "yes");
  } catch (n) {
    return nn(n);
  }
}
async function tCd(e) {
  try {
    return (await Xn(e, Le.W_OK), "yes");
  } catch (n) {
    return nn(n);
  }
}
function idi(e, n) {
  return {
    uids: n === void 0 || n === e ? [e] : [e, n],
    groups: () => [
      ...(process.getgroups?.() ?? []),
      ...(process.getegid ? [process.getegid()] : []),
      ...(process.getgid ? [process.getgid()] : []),
    ],
  };
}
function Fns(e, n, o) {
  for (let r of e.uids) {
    let a = pOd({ file: n, folder: o, posix: !0, euid: r, groups: e.groups });
    if (a !== !1) return a;
  }
  return !1;
}
var Yo = 40;
function st(e, n, o) {
  let r = en(e),
    a;
  try {
    for (let l = 0; l <= Yo; l++) {
      let c = Jo(r).root,
        d = c,
        u,
        g = r.slice(d.length).split(Gn).filter(Boolean),
        p;
      for (let [m, y] of g.entries()) {
        let w = o.get(d);
        if (w === void 0) {
          u ??= Bn(d);
          let O = { uid: u.uid, gid: u.gid, mode: u.mode };
          (w = Fns(n, O, O) === !1 && tn(d) === "no" && u.dev), o.set(d, w);
        }
        if (w === !1) return !0;
        let v = Qe(d, y),
          A = o.get(v),
          _ = A === void 0 ? Bn(v) : void 0;
        if (_?.isSymbolicLink()) {
          let O = Ho(v),
            T = O.split(Gn).filter((M) => M && M !== ".");
          if (T.lastIndexOf("..") > T.findIndex((M) => M !== "..")) return !0;
          p = en(d, O, ...g.slice(m + 1));
          break;
        }
        let S = _ === void 0 ? A : _.dev;
        if (E() === "macos" && S !== !1) {
          if (((a ??= S), S !== a && S !== o.get(c))) return !0;
        }
        (d = v), (u = _);
      }
      if (p === void 0) return !1;
      r = p;
    }
  } catch {}
  return !0;
}
var it = 512;
function Oct(e) {
  return e.map(zo);
}
function zo(e) {
  let {
      file: n,
      severity: o,
      docLink: r,
      statusOnly: a,
      startupFatal: l,
      loadedWithoutGuardHook: c,
      errorClass: d,
      errno: u,
      unreadCause: g,
      preserveOnWrite: p,
      mcpErrorMetadata: m,
      userWritable: y,
      wslIgnored: w,
      substituted: v,
      onlySubstitutes: A,
      removal: _,
      unattendedSafe: S,
      line: O,
      column: T,
      path: M,
      message: L,
      expected: N,
      suggestion: h,
      invalidValue: I,
      ...D
    } = e,
    j = D;
  return {
    file: n,
    severity: o,
    docLink: r,
    statusOnly: a,
    startupFatal: l,
    loadedWithoutGuardHook: c,
    errorClass: d,
    errno: u,
    unreadCause: g,
    preserveOnWrite: p,
    mcpErrorMetadata: m,
    userWritable: y,
    wslIgnored: w,
    substituted: v,
    onlySubstitutes: A,
    removal: _,
    unattendedSafe: S,
    line: O,
    column: T,
    path: Pe(M),
    message: Pe(L),
    expected: N === void 0 ? void 0 : Pe(N),
    suggestion: h === void 0 ? void 0 : Pe(h),
    invalidValue: typeof I === "string" ? Pe(I) : void 0,
  };
}
function Pe(e) {
  let n = Kin(e.replace(/\s+/gu, " "));
  return n.length > it ? `${n.slice(0, it - 1)}\u2026` : n;
}
function at(e, n) {
  if (n === null) return e;
  let o = [...n.values];
  return {
    settings: Jx(
      hn(
        e.settings,
        o.filter(([, r]) => r === void 0).map(([r]) => r),
      ),
      Tl(Object.fromEntries(o.filter(([, r]) => r !== void 0))),
      (r, a) => a,
    ),
    errors: [...e.errors, ...n.errors],
  };
}
var qo = [
    ["permissions", "additionalDirectories"],
    ["permissions", "blockReadsExemptPaths"],
    ["autoMode", "allow"],
    ["autoMode", "environment"],
    ["enabledMcpjsonServers"],
    ["extraKnownMarketplaces"],
    ["sandbox", "excludedCommands"],
    ["sandbox", "ignoreViolations"],
    ["sandbox", "filesystem", "allowRead"],
    ["sandbox", "filesystem", "allowWrite"],
    ["sandbox", "network", "allowedDomains"],
    ["sandbox", "network", "allowMachLookup"],
    ["sandbox", "network", "allowUnixSockets"],
    ["sandbox", "network", "httpProxyPort"],
    ["sandbox", "network", "socksProxyPort"],
  ],
  Zo = [
    ["allow", !0],
    ["deny", !1],
    ["ask", !1],
  ];
function lt(e) {
  let n = Tl(e);
  for (let r of qo) bS(n, r, void 0);
  for (let r of HW()) {
    let a = hfe(r, n);
    if (
      r.path[0] !== "disableAllHooks" &&
      Cu(n, r.path) !== void 0 &&
      !k_e(r.restrictive).some((l) => l === a)
    )
      bS(n, r.path, void 0);
  }
  for (let [r, a] of Zo) {
    let l = ["permissions", r],
      c = Cu(n, l);
    if (Array.isArray(c)) {
      let d = c.filter((u) => jb.test(String(u)) === a);
      bS(n, l, d.length > 0 ? d : void 0);
    }
  }
  for (let r of GNn) {
    let a = ["autoMode", r],
      l = Cu(n, a);
    if (Array.isArray(l) && !l.includes(Rm)) bS(n, a, [Rm, ...l]);
  }
  let o = Cu(n, ["enabledPlugins"]);
  if (k(o)) {
    let r = Object.entries(o).filter(([, a]) => a !== !0);
    bS(n, ["enabledPlugins"], r.length > 0 ? Object.fromEntries(r) : void 0);
  }
  return n;
}
var Xo = "bot_protected_tengu_foamy_pebble";
function fNn() {
  return Ir(Xo, !0);
}
var xQo = se({ isOn: !0, settled: !0 }, (e) => {
  (e.isOn = !0), (e.settled = !0);
});
var Qo = new Set(["github", "git", "url", "npm", "settings"]),
  efo = (e) => [...(e?.prependPlugins ?? []), ...(e?.appendPlugins ?? [])],
  adi = (e) => Object.entries(e?.enabledPlugins ?? {}).flatMap(([n, o]) => (o === !0 ? [n] : [])),
  f1a = (e) => [...efo(e), ...adi(e)],
  $ns = (e, n) => e.some((o) => Ft(o) === Ft(n));
function p1a(e, n) {
  let { marketplace: o } = Vn(n);
  if (o === void 0) return;
  let r = e?.extraKnownMarketplaces ?? {},
    a = Object.keys(r).find((c) => Ft(c) === Ft(o)),
    l = a === void 0 ? void 0 : r[a]?.source;
  return l !== void 0 && Qo.has(l.source) ? l : void 0;
}
function Uns(e, n) {
  return $ns(adi(e), n) ? p1a(e, n) : void 0;
}
function m1a(e, n) {
  return $ns(efo(e), n) || Uns(e, n) !== void 0;
}
function dt(e, n) {
  let o = n.flatMap((a) => Object.entries(a.extraKnownMarketplaces ?? {})),
    r = n.flatMap(f1a).filter((a) => !m1a(e, a));
  return Object.entries(e.extraKnownMarketplaces ?? {}).flatMap(([a, l]) => {
    let c = Ft(a),
      d = o.find(([g]) => Ft(g) === c)?.[1].source,
      u = C(
        r.filter((g) => {
          let { marketplace: p = "" } = Vn(g);
          return Ft(p) === c;
        }),
      );
    return d === void 0 || u.length === 0 || Lt(d, l.source) ? [] : [{ name: a, pluginIds: u }];
  });
}
var ie = "https://code.claude.com/docs/en",
  nr = [
    {
      matches: (e) => e.path === "permissions.defaultMode" && e.code === "invalid_value",
      tip: {
        suggestion:
          'Valid modes: "acceptEdits" (ask before file changes), "plan" (analysis only), "bypassPermissions" (auto-accept all), or "default" (standard behavior)',
        docLink: `${ie}/iam#permission-modes`,
      },
    },
    {
      matches: (e) => e.path === "apiKeyHelper" && e.code === "invalid_type",
      tip: {
        suggestion:
          'Provide a shell command that outputs your API key to stdout. The script should output only the API key. Example: "/bin/generate_temp_api_key.sh"',
      },
    },
    {
      matches: (e) => e.path === "cleanupPeriodDays" && e.code === "too_small",
      tip: {
        suggestion:
          'cleanupPeriodDays must be at least 1. To keep transcripts for a long time, set a large number (e.g. 3650 for ~10 years). To disable transcript writes entirely, remove this setting and use the --no-session-persistence CLI flag or the SDK persistSession:false option instead. (0 is rejected because it previously silently disabled all transcript writes, which users setting it to mean "never clean up" did not expect.)',
      },
    },
    {
      matches: (e) => e.path.startsWith("env.") && e.code === "invalid_type",
      tip: {
        suggestion:
          'Environment variables must be strings. Wrap numbers and booleans in quotes. Example: "DEBUG": "true", "PORT": "3000"',
        docLink: `${ie}/settings#environment-variables`,
      },
    },
    {
      matches: (e) =>
        (e.path === "permissions.allow" || e.path === "permissions.deny") &&
        e.code === "invalid_type" &&
        e.expected === "array",
      tip: {
        suggestion:
          'Permission rules must be in an array. Format: ["Tool(specifier)"]. Examples: ["Bash(npm run build)", "Edit(docs/**)", "Read(~/.zshrc)"]. Use * for wildcards.',
      },
    },
    {
      matches: (e) => e.path === "hooks" && e.code === "unrecognized_keys",
      tip: {
        suggestion:
          "Not a recognized hook event. Common events: PreToolUse, PostToolUse, UserPromptSubmit, SessionStart, SessionEnd, Stop. Check spelling and capitalization.",
        docLink: `${ie}/hooks`,
      },
    },
    {
      matches: (e) =>
        /\.hooks\.\d+\.command$/.test(e.path) &&
        e.code === "invalid_type" &&
        e.received === "undefined",
      tip: {
        suggestion:
          'Command hooks require `command`. For exec form (no shell), set `command` to the executable and `args` to its arguments: {"type": "command", "command": "echo", "args": ["hi"]}. For shell form, set `command` to the full shell string: {"type": "command", "command": "echo hi"}.',
        docLink: `${ie}/hooks#exec-form-and-shell-form`,
      },
    },
    {
      matches: (e) => e.path.includes("hooks") && e.code === "invalid_type",
      tip: {
        suggestion:
          'Hooks use a matcher + hooks array. The matcher is a string: a tool name ("Bash"), pipe-separated list ("Edit|Write"), or empty to match all. Example: {"PostToolUse": [{"matcher": "Edit|Write", "hooks": [{"type": "command", "command": "echo Done"}]}]}',
      },
    },
    {
      matches: (e) => e.code === "invalid_type" && e.expected === "boolean",
      tip: { suggestion: 'Use true or false without quotes. Example: "includeCoAuthoredBy": true' },
    },
    {
      matches: (e) => e.code === "unrecognized_keys",
      tip: {
        suggestion: "Check for typos or refer to the documentation for valid fields",
        docLink: `${ie}/settings`,
      },
    },
    {
      matches: (e) => e.code === "invalid_value" && e.enumValues !== void 0,
      tip: { suggestion: void 0 },
    },
    {
      matches: (e) =>
        e.code === "invalid_type" &&
        e.expected === "object" &&
        e.received === null &&
        e.path === "",
      tip: {
        suggestion:
          "Check for missing commas, unmatched brackets, or trailing commas. Use a JSON validator to identify the exact syntax error.",
      },
    },
    {
      matches: (e) => e.path === "permissions.additionalDirectories" && e.code === "invalid_type",
      tip: {
        suggestion:
          'Must be an array of directory paths. Example: ["~/projects", "/tmp/workspace"]. You can also use --add-dir flag or /add-dir command',
        docLink: `${ie}/iam#working-directories`,
      },
    },
  ],
  tr = {
    permissions: `${ie}/iam#configuring-permissions`,
    env: `${ie}/settings#environment-variables`,
    hooks: `${ie}/hooks`,
  };
function ut(e) {
  let n = nr.find((r) => r.matches(e));
  if (!n) return null;
  let o = { ...n.tip };
  if (e.code === "invalid_value" && e.enumValues && !o.suggestion)
    o.suggestion = `Valid values: ${e.enumValues.map((r) => `"${r}"`).join(", ")}`;
  if (!o.docLink && e.path) o.docLink = tr[qe(e.path, ".")];
  return o;
}
var or = f(() => jNn(Pin(), { strictPolicyHelperKeys: !0 }).strict());
function ct(e) {
  return e.code === "invalid_type";
}
function ft(e) {
  return e.code === "invalid_value";
}
function rr(e) {
  return e.code === "unrecognized_keys";
}
function gt(e) {
  return e.code === "too_small";
}
function tfo(e) {
  return e.line === void 0
    ? e.message
    : `${e.message} (line ${e.line}${e.column === void 0 ? "" : `, column ${e.column}`})`;
}
function p1(e) {
  return e.severity !== "warning" && !e.loadedWithoutGuardHook;
}
var sr =
  'a PreToolUse/PermissionRequest hook that cannot be loaded does not run, nor does any other hook of the document where "hooks" is listed here as ignored; fix or remove the entry. The managed settings document is not skipped for it, unlike a user or project settings file';
function mt(e) {
  return e.map((n) =>
    n.severity !== "warning" && n.message.includes(hO)
      ? { ...n, message: n.message.replace(hO, () => sr), loadedWithoutGuardHook: !0 }
      : n,
  );
}
function ldi(e) {
  if (e.severity === "warning" && !e.startupFatal) return { ...e, userWritable: !0 };
  let { startupFatal: n, loadedWithoutGuardHook: o, ...r } = e;
  return { ...r, severity: "warning", statusOnly: !0, userWritable: !0 };
}
function W(e) {
  if (e === null) return "null";
  if (e === void 0) return "undefined";
  if (Array.isArray(e)) return "array";
  return typeof e;
}
function pt(e) {
  let n = e.match(/received (\w+)/);
  return n ? n[1] : void 0;
}
function me(e, n) {
  return e.issues
    .flatMap((r) => {
      if (r.code !== "invalid_union" || r.path.join(".") !== "attribution") return [r];
      let a = r.errors.flat().filter((l) => l.path.length > 0);
      return a.length > 0 ? a.map((l) => ({ ...l, path: [...r.path, ...l.path] })) : [r];
    })
    .map((r) => {
      let a = r.path.map(String).join("."),
        l = r.message,
        c,
        d,
        u,
        g,
        p;
      if (ft(r))
        (d = r.values.map((y) => String(y))), (u = d.join(" | ")), (g = void 0), (p = void 0);
      else if (ct(r)) {
        u = r.expected;
        let y = pt(r.message);
        (g = y ?? W(r.input)), (p = y ?? W(r.input));
      } else if (gt(r)) u = String(r.minimum);
      else if (r.code === "custom" && "params" in r) (g = r.params.received), (p = g);
      let m = ut({
        path: a,
        code: r.code,
        expected: u,
        received: g,
        enumValues: d,
        message: r.message,
        value: g,
      });
      if (ft(r))
        (c = d?.map((y) => `"${y}"`).join(", ")), (l = `Invalid value. Expected one of: ${c}`);
      else if (ct(r)) {
        let y = pt(r.message) ?? W(r.input);
        if (r.expected === "object" && y === "null" && a === "") l = "Invalid or malformed JSON";
        else l = `Expected ${r.expected}, but received ${y}`;
      } else if (rr(r)) {
        let y = r.keys.join(", ");
        l = `Unrecognized ${P(r.keys.length, "field")}: ${y}`;
      } else if (gt(r))
        (l = `Number must be greater than or equal to ${r.minimum}`), (c = String(r.minimum));
      return {
        file: n,
        path: a,
        message: l,
        expected: c,
        invalidValue: p,
        suggestion: m?.suggestion,
        docLink: m?.docLink,
      };
    });
}
function h1a(e) {
  try {
    let n = te(e),
      o = _1a(n);
    if (o !== void 0)
      return {
        isValid: !1,
        error: `Settings validation failed:
- ${o}`,
      };
    let r = k(n) ? { ...n } : n,
      a = tTe(r, "settings").map(hWa),
      l = n;
    if (k(n)) {
      let v = Wct.map((A) => A.alias).filter((A) => A in n && n[A] === null);
      if (v.length > 0) {
        let A = { ...n };
        for (let _ of v) delete A[_];
        l = A;
      }
    }
    let c = or().safeParse(l),
      d = c.success ? [] : me(c.error, "settings"),
      u = y1a(n);
    if (u !== void 0) d.push({ path: udi, message: `"crossSessionInbound" ${u}.` });
    let g = fdi(n);
    if (g !== void 0)
      d.push({
        path: "strictPluginOnlyCustomization",
        message: `"strictPluginOnlyCustomization" ${g}.`,
      });
    let p = pdi(n);
    if (p !== void 0) d.push({ path: "allowedProviders", message: `"allowedProviders" ${p}.` });
    let m = g1a(n),
      y = cdi(r);
    if (d.length === 0 && a.length === 0 && m.length === 0 && y.length === 0)
      return { isValid: !0 };
    return {
      isValid: !1,
      error:
        `Settings validation failed:
` +
        [
          ...a.map((v) => `- ${v}`),
          ...d.map((v) => {
            let A = `- ${v.path}: ${v.message}`;
            if (v.suggestion) A += `. ${v.suggestion}`;
            return A;
          }),
          ...y.map((v) => `- ${v}`),
          ...m.map((v) => `- ${v}`),
        ].join(`
`),
    };
  } catch (n) {
    return {
      isValid: !1,
      error: `Invalid JSON: ${n instanceof Error ? n.message : "Unknown parsing error"}`,
    };
  }
}
function ddi(e, n) {
  let o = _Ve(e),
    r = o.copy,
    a = [];
  if (r && typeof r === "object") {
    let y = r;
    for (let w of ["policyHelper", "policyHelpers"])
      if (y[w] !== void 0) {
        if (y[w] !== null) a.push(w);
        delete y[w];
      }
  }
  let l = new Map(),
    c = ye(De(r, o), n),
    d = [
      ...c,
      ...he(r, n, {
        mcpServerEntrySalvageOnly: !0,
        policySource: !0,
        marketplacePatternIndexMapOut: l,
      }),
    ],
    u = n.startsWith("policyHelpers.") ? "payload" : "managedSettings",
    g = fdi(r);
  if (g !== void 0)
    return {
      error: `${u} rejected: strictPluginOnlyCustomization: ${g}`,
      warnings: d,
      strippedKeys: a,
    };
  let p = pdi(r);
  if (p !== void 0)
    return { error: `${u} rejected: allowedProviders: ${p}`, warnings: d, strippedKeys: a };
  if (c.some((y) => y.severity === "fatal"))
    return {
      error: `${u} rejected: hooks: written as nested arrays with values more than ${oe} levels deep, which may hold a PreToolUse/PermissionRequest hook that cannot be loaded; write "hooks" as an object of event names`,
      warnings: d,
      strippedKeys: a,
    };
  let m = YEe(r).safeParse(r);
  if (!m.success) {
    let y = m.error.issues
      .slice(0, 3)
      .map((w) => {
        let v = hr(w.path, l);
        return v.length ? `${v.join(".")}: ${w.message}` : w.message;
      })
      .join("; ");
    return { error: `${u} rejected: ${y}`, warnings: d, strippedKeys: a };
  }
  return (Rr(r, m.data), { settings: m.data, warnings: d, strippedKeys: a });
}
function g1a(e) {
  if (!e || typeof e !== "object" || Array.isArray(e)) return [];
  let n = e.policyHelpers;
  if (!n || typeof n !== "object" || Array.isArray(n)) return [];
  let o = [],
    r = n;
  if (r.default !== void 0 && r.default !== null) o.push(["policyHelpers.default", r.default]);
  for (let l of HZ) {
    let c = r[l];
    if (c && typeof c === "object" && !Array.isArray(c)) {
      let d = c.defaultSettings;
      if (d !== void 0 && d !== null) o.push([`policyHelpers.${l}.defaultSettings`, d]);
    }
  }
  let a = [];
  for (let [l, c] of o) {
    let d = k(c) ? { ...c } : c;
    for (let g of tTe(d, l)) a.push(`${l}: ${hWa(g)}`);
    for (let g of cdi(d)) a.push(`${l}.${g}`);
    let u = ddi(c, l);
    if ("error" in u)
      a.push(
        `${l}: not a valid static settings payload \u2014 Claude Code refuses to start on it when delivered from an OS-admin policy source (${u.error})`,
      );
  }
  return a;
}
function ar(e, n, o) {
  if (!e || typeof e !== "object") return [];
  let r = e;
  if (!r.permissions || typeof r.permissions !== "object") return [];
  let a = r.permissions,
    l = [],
    c = new Map();
  for (let d of ["allow", "deny", "ask"]) {
    let u = a[d];
    if (!Array.isArray(u)) continue;
    let g = u.filter((p) => {
      if (typeof p !== "string")
        return (
          l.push({
            file: n,
            path: `permissions.${d}`,
            message: `Non-string value in ${d} array was removed`,
            severity: "warning",
            invalidValue: p,
          }),
          !1
        );
      let m = p_e(p, d);
      if (!m.valid) {
        let y = `Invalid permission rule "${p}" was skipped: ${m.error}`;
        if (m.suggestion) y += `. ${m.suggestion}`;
        return (
          l.push({
            file: n,
            path: `permissions.${d}`,
            message: y,
            severity: "warning",
            invalidValue: p,
          }),
          !1
        );
      }
      return !0;
    });
    if (o?.policySource && d !== "allow" && u.length > 0 && g.length === 0) {
      if (!o.strictParseFollows) continue;
      c.set(d, "unreadable");
    } else if (g.length < u.length) c.set(d, "trimmed");
    a[d] = g;
  }
  return (
    tWa(
      "permissions",
      a,
      (d) => c.get(d),
      (d) =>
        l.push({
          file: n,
          path: d.path,
          message: d.message,
          severity: "warning",
          ...(d.substituted && { substituted: d.substituted }),
        }),
    ),
    l
  );
}
var lr = new Set(Lc),
  dr = oe / 2;
function ur(e) {
  let n = [{ array: e, depth: 1 }];
  for (let o = n.pop(); o; o = n.pop())
    for (let r of o.array)
      if (Array.isArray(r)) n.push({ array: r, depth: o.depth + 1 });
      else if (o.depth >= dr && (r === null || (k(r) && Object.values(r).includes(null))))
        return !0;
  return !1;
}
function cr(e, n) {
  if (!e || typeof e !== "object") return [];
  return [
    ...(c_e(e, zCd)
      ? [
          {
            file: n,
            path: "hooks",
            message: `PreToolUse/PermissionRequest hooks are declared outside "hooks" (at the top level or under another key) \u2014 ${hO}.`,
            severity: "fatal",
            docLink: "https://code.claude.com/docs/en/hooks",
          },
        ]
      : []),
    ...fr(e, n),
  ];
}
function fr(e, n) {
  if (!("hooks" in e)) return [];
  if (e.hooks === null || typeof e.hooks !== "object" || Array.isArray(e.hooks)) {
    let a = W(e.hooks);
    if (Array.isArray(e.hooks) && (e.hooks.some(k) || T6(e.hooks) || ur(e.hooks)))
      return [
        {
          file: n,
          path: "hooks",
          message: `"hooks" must be an object mapping event names to matcher arrays; received ${a} \u2014 ${hO}.`,
          invalidValue: a,
          docLink: "https://code.claude.com/docs/en/hooks",
        },
      ];
    return (
      delete e.hooks,
      [
        {
          file: n,
          path: "hooks",
          message: `"hooks" must be an object mapping event names to matcher arrays; received ${a}. This field was ignored.`,
          severity: "warning",
          invalidValue: a,
          docLink: "https://code.claude.com/docs/en/hooks",
        },
      ]
    );
  }
  let o = e.hooks;
  if (AVe(o))
    return [
      {
        file: n,
        path: "hooks",
        message: `"hooks" must be an object mapping event names to matcher arrays; received a single matcher \u2014 ${hO}.`,
        docLink: "https://code.claude.com/docs/en/hooks",
      },
    ];
  let r = [];
  for (let a of Object.keys(o)) {
    let l = Rp(a);
    if (!lr.has(a)) {
      if (Hct(o[a], 3, { matchersCount: !Array.isArray(o[a]) })) {
        r.push({
          file: n,
          path: `hooks.${l}`,
          message: `"${l}" is not a hook event, but it holds PreToolUse/PermissionRequest hooks \u2014 ${hO}.`,
          docLink: "https://code.claude.com/docs/en/hooks",
        });
        continue;
      }
      delete o[a],
        r.push({
          file: n,
          path: `hooks.${l}`,
          message: `Unknown hook event "${l}" was ignored. Valid events: ${Lc.join(", ")}`,
          severity: "warning",
          invalidValue: l,
          docLink: "https://code.claude.com/docs/en/hooks",
          preserveOnWrite: !0,
        });
      continue;
    }
    if (!Array.isArray(o[a])) {
      let c = o[a],
        d = W(c);
      if ((OW.has(a) && c !== null) || Hct(c, 3, { matchersCount: !1 })) {
        r.push({
          file: n,
          path: `hooks.${l}`,
          message: `Hook event "${l}" must be an array of matchers; received ${d} \u2014 ${hO}.`,
          invalidValue: d,
          docLink: "https://code.claude.com/docs/en/hooks",
        });
        continue;
      }
      delete o[a],
        r.push({
          file: n,
          path: `hooks.${l}`,
          message: `Hook event "${l}" must be an array of matchers; received ${d}. This entry was ignored.`,
          severity: "warning",
          invalidValue: d,
          docLink: "https://code.claude.com/docs/en/hooks",
          ...(c !== null && { preserveOnWrite: !0 }),
        });
    }
  }
  for (let [a, l] of Object.entries(o)) {
    let { stripped: c, unloadableGuards: d } = Qdi(l, a);
    for (let u of d)
      r.push({
        file: n,
        path: u.aboutType ? `hooks.${a}.${u.path}.type` : `hooks.${a}.${u.path}`,
        message: `${u.problem} \u2014 ${hO}.${u.aboutType ? ` Valid types: ${[...Xdi()].join(", ")}` : ""}`,
        severity: "fatal",
        invalidValue: u.received,
        docLink: "https://code.claude.com/docs/en/hooks",
      });
    for (let u of c)
      r.push({
        file: n,
        path: u.aboutType ? `hooks.${a}.${u.path}.type` : `hooks.${a}.${u.path}`,
        message: u.aboutType
          ? `${u.problem}; entry ignored. Valid types: ${[...Xdi()].join(", ")}`
          : `${u.problem}; ${u.hookIndex === void 0 ? "matcher" : "entry"} ignored.`,
        severity: "warning",
        invalidValue: u.received,
        docLink: "https://code.claude.com/docs/en/hooks",
        preserveOnWrite: !0,
      });
  }
  if (r.length > 0 && Object.keys(o).length === 0) delete e.hooks;
  return r;
}
var gr = [
  { key: "allowedMcpServers", schema: kci },
  { key: "deniedMcpServers", schema: vci },
];
function pr(e, n, o) {
  if (!e || typeof e !== "object") return [];
  let r = e,
    a = [];
  for (let { key: l, schema: c } of gr) {
    if (!(l in r)) continue;
    if (!Array.isArray(r[l])) {
      if (o?.keepWholeFieldInvalid) continue;
      let g = r[l];
      delete r[l],
        a.push({
          file: n,
          path: l,
          message: `"${l}" must be an array; received ${W(g)}. This field was ignored.`,
          severity: "warning",
          invalidValue: g,
        });
      continue;
    }
    let d = r[l],
      u = [];
    for (let g = 0; g < d.length; g++) {
      let p = c().safeParse(d[g]);
      if (p.success) u.push(d[g]);
      else
        a.push({
          file: n,
          path: `${l}[${g}]`,
          message: `Invalid entry was ignored: ${p.error.issues[0]?.message ?? "failed validation"}`,
          severity: "warning",
          invalidValue: d[g],
        });
    }
    if (u.length < d.length) r[l] = u;
  }
  return a;
}
var yt = ["strictKnownMarketplaces", "blockedMarketplaces"];
function mr(e) {
  if (!k(e) || !Object.values(e).includes(null)) return;
  for (let n of Tci()) if (e[n] === null) delete e[n];
}
function yr(e, n, o) {
  if (!k(e)) return [];
  let r = [];
  for (let a of yt) {
    let l = e[a];
    if (!Array.isArray(l)) continue;
    let c = [],
      d = [];
    for (let u = 0; u < l.length; u++) {
      let g = NNn().safeParse(l[u]);
      if (!g.success) {
        c.push(l[u]), d.push(u);
        continue;
      }
      let p = Aci(g.data);
      if (p === null) {
        c.push(l[u]), d.push(u);
        continue;
      }
      if (a === "blockedMarketplaces") {
        c.push(l[u]),
          d.push(u),
          r.push({
            file: n,
            path: `${a}[${u}]`,
            message: `Unenforceable entry was kept: ${p}; it can never match a marketplace source, but marketplace restrictions stay active`,
            severity: "warning",
          });
        continue;
      }
      r.push({
        file: n,
        path: `${a}[${u}]`,
        message: `Invalid entry was ignored: ${p}`,
        severity: "warning",
      });
    }
    if (c.length < l.length) (e[a] = c), o?.set(a, d);
  }
  return r;
}
function cdi(e) {
  if (!k(e)) return [];
  let n = [];
  for (let o of yt) {
    let r = e[o];
    if (!Array.isArray(r)) continue;
    for (let [a, l] of r.entries()) {
      let c = NNn().safeParse(l);
      if (!c.success) continue;
      let d = Aci(c.data);
      if (d !== null)
        n.push(
          `${o}[${a}]: ${d} \u2014 on policy tiers (managed settings) ${o === "blockedMarketplaces" ? "clients keep it with a warning, but it can never match, so it blocks nothing" : "clients silently strip it at load"}; in user/project/local files the key is inert; fix or remove the entry`,
        );
    }
  }
  return n;
}
function hr(e, n) {
  let o = e[0],
    r = e[1];
  if (typeof o !== "string" || typeof r !== "number") return e;
  let a = n.get(o)?.[r];
  return a === void 0 ? e : [o, a, ...e.slice(2)];
}
function Sr(e, n) {
  if (!k(e) || e.managedMcpServers === void 0) return [];
  let r = [],
    a = Wdi(e.managedMcpServers, (l, c) =>
      r.push({
        file: n,
        path: l ? `managedMcpServers.${l}` : "managedMcpServers",
        message: l ? `Managed MCP server was ignored: ${c}` : c,
        severity: "warning",
      }),
    );
  if (a === void 0) delete e.managedMcpServers;
  else e.managedMcpServers = a;
  return r;
}
function br(e) {
  if (!e || typeof e !== "object") return;
  let n = e.source;
  if (!n || typeof n !== "object") return;
  let o = n.source;
  return typeof o === "string" ? o : void 0;
}
function wr(e) {
  if (!e || typeof e !== "object") return !1;
  let n = e.source;
  if (!n || typeof n !== "object") return !1;
  let o = n.plugins;
  return Array.isArray(o) && o.some(gci);
}
function vr(e) {
  let n = k(e) ? e.source : void 0;
  return k(n) && n.source === "settings" && typeof n.name === "string" ? n.name : void 0;
}
function kr(e, n) {
  if (!e || typeof e !== "object") return [];
  let o = e,
    r = "extraKnownMarketplaces";
  if (!(r in o)) return [];
  let a = o[r];
  if (!a || typeof a !== "object" || Array.isArray(a)) {
    let d = W(a);
    return (
      delete o[r],
      [
        {
          file: n,
          path: r,
          message: `"${r}" must be an object mapping marketplace names to declarations; received ${d}. This field was ignored.`,
          severity: "warning",
          invalidValue: d,
        },
      ]
    );
  }
  let l = a,
    c = [];
  for (let d of Object.keys(l)) {
    let u = jja().safeParse(l[d]),
      g,
      p = !1;
    if (!u.success) {
      let m = br(l[d]);
      if ((m !== void 0 && !VCd.has(m)) || wr(l[d])) continue;
      g = yci(u.error.issues);
      {
        let y = vr(l[d]);
        p = u.error.issues.every((w) => w.message === mAt) && y === d && f_e(y);
      }
    } else if (u.data.source.source === "settings" && u.data.source.name !== d)
      g = `key "${qEe(d)}" must match the settings source name "${qEe(u.data.source.name)}"`;
    if (g !== void 0)
      c.push({
        file: n,
        path: `${r}.${qEe(d)}`,
        message: p
          ? "Marketplace entry was ignored: its name reads like an official Anthropic or Claude marketplace. It stays in this file: rename it (the key and the source's name) to use it, or delete it. If /plugin also shows a marketplace of this name as refused, remove that one in /plugin \u2192 Marketplaces once this entry is renamed or deleted."
          : `Invalid marketplace entry was ignored: ${g}`,
        severity: "warning",
        ...(p && { preserveOnWrite: !0 }),
      }),
        delete l[d];
  }
  return c;
}
function Or(e, n) {
  if (!e || typeof e !== "object") return [];
  let o = e,
    r = "modelPicker";
  if (!(r in o)) return [];
  let a = o[r];
  if (!k(a) || !Array.isArray(a.options)) {
    let u = k(a) ? `options: ${W(a.options)}` : W(a);
    return (
      delete o[r],
      [
        {
          file: n,
          path: r,
          message: `"${r}" must be an object with an "options" array of { model, label?, description?, behavesAs? } rows; received ${u}. This field was ignored.`,
          severity: "warning",
          invalidValue: u,
        },
      ]
    );
  }
  let l = [];
  if ("replaceBuiltInOptions" in a && typeof a.replaceBuiltInOptions !== "boolean") {
    let u = W(a.replaceBuiltInOptions);
    delete a.replaceBuiltInOptions,
      l.push({
        file: n,
        path: `${r}.replaceBuiltInOptions`,
        message: `"replaceBuiltInOptions" must be true or false; received ${u}. This entry was ignored (the rows are added to the built-in lineup).`,
        severity: "warning",
        invalidValue: u,
      });
  }
  let c = a.options,
    d = [];
  for (let u = 0; u < c.length; u++) {
    let g = uZo().safeParse(c[u]);
    if (g.success) {
      d.push(c[u]);
      continue;
    }
    l.push({
      file: n,
      path: `${r}.options.${u}`,
      message: `${Pr(g.error.issues[0])}. This row was ignored; the other rows still apply.`,
      severity: "warning",
      invalidValue: W(c[u]),
    });
  }
  if (d.length !== c.length) a.options = d;
  return l;
}
function Er(e, n) {
  if (!e || typeof e !== "object" || Array.isArray(e)) return [];
  let o = e;
  if (!("modelPricing" in o) || o.modelPricing === void 0) return [];
  let r = o.modelPricing;
  if (!r || typeof r !== "object" || Array.isArray(r))
    return (
      delete o.modelPricing,
      [
        {
          file: n,
          path: "modelPricing",
          message: `"modelPricing" must be an object; received ${W(r)}. It was ignored.`,
          severity: "warning",
        },
      ]
    );
  let a = r,
    l = [];
  if (a.multiplier !== void 0 && !Gja().safeParse(a.multiplier).success)
    l.push({
      file: n,
      path: "modelPricing.multiplier",
      message: '"multiplier" must be a number greater than 0 and at most 10. It was ignored.',
      severity: "warning",
      invalidValue: a.multiplier,
    }),
      delete a.multiplier;
  if (a.overrides !== void 0) {
    let c = a.overrides;
    if (!c || typeof c !== "object" || Array.isArray(c))
      l.push({
        file: n,
        path: "modelPricing.overrides",
        message: `"overrides" must be an object mapping model ID to rates; received ${W(c)}. It was ignored.`,
        severity: "warning",
      }),
        delete a.overrides;
    else {
      let d = c;
      for (let u of Object.keys(d)) {
        let g = Wja().safeParse(d[u]);
        if (g.success && u !== "constructor" && u !== "__proto__") continue;
        let p = g.success ? void 0 : g.error.issues[0];
        l.push({
          file: n,
          path: `modelPricing.overrides.${qEe(u)}`,
          message: `Invalid pricing row was ignored (${p ? `${p.path.join(".") || "row"}: ${p.message}` : "not a model ID"}).`,
          severity: "warning",
          invalidValue: d[u],
        }),
          delete d[u];
      }
    }
  }
  return l;
}
function Pr(e) {
  if (!e) return "Invalid modelPicker row";
  return `modelPicker row ${e.path.length > 0 ? `"${e.path.join(".")}" ` : ""}${e.message}`.trim();
}
function Mr(e, n, o) {
  if (!e || typeof e !== "object" || Array.isArray(e)) return [];
  let r = e,
    a = r.crossSessionInbound;
  if (a === void 0 || ht(a)) return [];
  if (o?.policySource) r.crossSessionInbound = "refuse";
  else delete r.crossSessionInbound;
  return [_r(a, n, o?.policySource === !0)];
}
function ht(e) {
  return typeof e === "string" && BNn.includes(e);
}
var udi = "crossSessionInbound";
function y1a(e) {
  if (!k(e)) return;
  let n = e.crossSessionInbound;
  if (n === void 0 || ht(n)) return;
  return St(n);
}
function ye({ dropped: e, copy: n }, o, r = !1) {
  return e.map(({ key: a, count: l, path: c }) => {
    let d = qEe(a),
      u = `${l === 1 ? "A value" : `${l} values`} under "${d}" ${l === 1 ? "is" : "are"} nested more than ${oe} levels deep`;
    if (a === "hooks" && k(n) && Array.isArray(n.hooks))
      return {
        file: o,
        path: "hooks",
        message: `"hooks" is written as nested arrays and holds ${l === 1 ? "a value" : `${l} values`} more than ${oe} levels deep that ${l === 1 ? "was" : "were"} left out \u2014 ${hO}. Write "hooks" as an object of event names.`,
        severity: "fatal",
        docLink: "https://code.claude.com/docs/en/hooks",
      };
    return {
      file: o,
      path: Ar(c),
      message: `${u}, so Claude Code ignores ${l === 1 ? "it" : "them"}${r ? `, and leaves ${l === 1 ? "it" : "them"} out if it saves a setting to this file` : ""}. Reduce the nesting under "${d}".`,
      severity: "warning",
    };
  });
}
function De(e, n) {
  return { dropped: n.dropped.filter(({ key: o }) => k(e) && Object.hasOwn(e, o)), copy: e };
}
function Ar(e) {
  let n = e.split(".").map(qEe);
  return (n.length <= 7 ? n : [...n.slice(0, 6), "\u2026"]).join(".");
}
function _1a(e) {
  let { dropped: n } = _Ve(e);
  if (n.length === 0) return;
  let o = n.map(({ key: r }) => `"${qEe(r)}"`).join(", ");
  return `${o} ${n.length === 1 ? "holds" : "hold"} objects or arrays nested more than ${oe} levels deep, and Claude Code ignores anything nested that deep; reduce the nesting under ${o}`;
}
function fdi(e) {
  if (!k(e)) return;
  let n = e.strictPluginOnlyCustomization;
  if (n === void 0 || n === null || typeof n === "boolean" || Array.isArray(n)) return;
  return `must be true, false, or an array of surface names; received ${W(n)}`;
}
function pdi(e) {
  if (!k(e)) return;
  let n = e.allowedProviders;
  if (n === void 0) return;
  if (!Array.isArray(n)) return `must be an array of provider names; received ${W(n)}`;
  let o = n.find((a) => typeof a !== "string");
  if (o !== void 0) return `entries must be provider names (strings); received ${W(o)}`;
  let r = n.filter((a) => !los(a));
  return r.length === 0
    ? void 0
    : `unknown provider ${P(r.length, "name")} ${r.map((a) => JSON.stringify(a)).join(", ")}; known names: ${vin.join(", ")}`;
}
function Rr(e, n) {
  if (!k(e) || !Array.isArray(e.allowedProviders)) return;
  Object.assign(n, { allowedProviders: e.allowedProviders.filter(los) });
}
function St(e) {
  let n = BNn.map((r) => `"${r}"`).join(", "),
    o = typeof e === "string" ? `"${qEe(e).replace(/^<key>$/, "<value>")}"` : W(e);
  return `must be one of ${n}; received ${o}`;
}
function _r(e, n, o = !1) {
  let r = BNn.map((l) => `"${l}"`).join(", "),
    a = o
      ? 'In managed settings an unrecognized value is treated as "refuse" (the most restrictive): cross-session messages to this session are turned away until an administrator fixes it.'
      : "This value was ignored; while it is present, cross-session messages are held for your approval instead of being delivered. Set it to one of the values above.";
  return {
    file: n,
    path: udi,
    message: `"crossSessionInbound" ${St(e)}. ${a}`,
    severity: "warning",
    expected: r,
    ...(o && { statusOnly: !0 }),
  };
}
function Cr(e, n, o) {
  if (!k(e)) return [];
  let r = e.teammateMode;
  if (r === void 0 || mer.some((u) => u === r)) return [];
  let a = o?.policySource === !0;
  if (!a) delete e.teammateMode;
  let l = mer.map((u) => `"${u}"`).join(", "),
    c = typeof r === "string" ? `"${qEe(r).replace(/^<key>$/, "<value>")}"` : W(r);
  return [
    {
      file: n,
      path: "teammateMode",
      message: `"teammateMode" must be one of ${l}; received ${c}. ${a ? 'In managed settings this value is ignored and teammates use the mode from other settings or the default ("in-process").' : 'This value is ignored and teammates use the mode from your other settings or the default ("in-process"); change it to one of the values above.'}`,
      severity: "warning",
      expected: l,
      ...(a ? { statusOnly: !0 } : { unattendedSafe: !0 }),
    },
  ];
}
var mdi = "remoteControl.shareHostProfile";
function Tr(e, n, o) {
  if (!k(e) || e.remoteControl === void 0) return [];
  let r = o?.policySource === !0,
    a = yWt.map((y) => `"${y}"`).join(", "),
    l = r
      ? 'In managed settings this is treated as "off" (the most restrictive): Remote Control environments report nothing about this machine until an administrator fixes it.'
      : "While it is present, Remote Control environments report nothing about this machine.",
    c = (y) => ({
      file: n,
      path: mdi,
      message: `${y}. ${l}`,
      severity: "warning",
      expected: a,
      ...(r ? { statusOnly: !0 } : { preserveOnWrite: !0 }),
    }),
    d = (y) => (typeof y === "string" ? `"${qEe(y).replace(/^<key>$/, "<value>")}"` : W(y)),
    u = e.remoteControl;
  if (!k(u)) {
    if (r) e.remoteControl = { shareHostProfile: "off" };
    else delete e.remoteControl;
    return [
      c(
        `"remoteControl" must be an object like { "shareHostProfile": ${a.replace(/, /g, " | ")} }; received ${d(u)}`,
      ),
    ];
  }
  let g = [],
    p = Object.keys(u).filter((y) => y !== "shareHostProfile");
  if (p.length > 0) {
    if (r) u.shareHostProfile = "off";
    g.push(
      c(
        `"remoteControl" has an unrecognized key ${p.map((y) => `"${qEe(y)}"`).join(", ")} (its only key is "shareHostProfile")`,
      ),
    );
  }
  let m = u.shareHostProfile;
  if (m !== void 0 && !(typeof m === "string" && yWt.includes(m))) {
    if (r) u.shareHostProfile = "off";
    else delete u.shareHostProfile;
    g.push(c(`"${mdi}" must be one of ${a}; received ${d(m)}`));
  }
  return g;
}
var Lr = ["enabledMcpjsonServers", "disabledMcpjsonServers"],
  Dr = /^[A-Za-z0-9_-]+$/;
function tWt(e) {
  if (!k(e)) return;
  for (let n of Lr) {
    let o = e[n];
    if (typeof o === "string" && Dr.test(o)) e[n] = [o];
  }
}
function he(e, n, o) {
  let r = [...tTe(e, n)];
  if ((mr(e), !o?.policySource)) tWt(e);
  return (
    r.push(
      ...ar(e, n, {
        policySource: o?.policySource,
        strictParseFollows: o?.mcpServerEntrySalvageOnly,
      }),
      ...cr(e, n),
      ...kr(e, n),
      ...Or(e, n),
      ...Er(e, n),
      ...Mr(e, n, { policySource: o?.policySource }),
      ...Tr(e, n, { policySource: o?.policySource }),
      ...Cr(e, n, { policySource: o?.policySource }),
      ...(o?.skipMcpServerEntryFilter
        ? []
        : pr(e, n, { keepWholeFieldInvalid: o?.mcpServerEntrySalvageOnly })),
      ...(o?.mcpServerEntrySalvageOnly ? Sr(e, n) : []),
      ...(o?.mcpServerEntrySalvageOnly ? yr(e, n, o.marketplacePatternIndexMapOut) : []),
    ),
    r
  );
}
function nfo(e) {
  let n = new Set(e.allowedSources);
  return (n.add("flagSettings"), n.add("policySettings"), Es.filter((o) => n.has(o)));
}
function $r() {
  return K(Jw(), "managed-settings.json");
}
function bt(e) {
  return e.path === "" && (p1(e) || e.userWritable === !0);
}
function on(e) {
  return e.map((n) => {
    let { invalidValue: o } = n,
      r = o !== void 0 && o !== null,
      a = r ? EKa(o) : void 0,
      l = a === void 0 ? void 0 : ul(a);
    return {
      ...n,
      path: ul(n.path),
      message: ul(n.message),
      ...(n.expected !== void 0 && { expected: ul(n.expected) }),
      ...(n.suggestion !== void 0 && { suggestion: ul(n.suggestion) }),
      ...(r && (a === void 0 || typeof o === "string" || l !== a) && { invalidValue: l }),
    };
  });
}
function wt(e, n, o) {
  return e.map((r) =>
    (r.severity !== "warning" || r.startupFatal === !0) &&
    r.file !== void 0 &&
    n.has(r.file) &&
    fn(o, le(r.file)) === "yes" &&
    fn(o, r.file) !== "no"
      ? { ...ldi(r), message: `${r.message} (Not fatal. This account can change ${ul(r.file)}.)` }
      : r,
  );
}
function S1a(e) {
  if (fin(e)) return { why: "a --managed-settings document stands in their place in this session" };
  if (e.diskless) return { why: "this process reads no managed settings files" };
  let n,
    o,
    r = un(e, (d, u, g) => {
      if (n === void 0 && g()) n = { path: u, why: Ht(d) };
      else if (n === void 0 && E() === "macos" && xr(d, u)) n = { path: u, why: Ur };
      else if (DY(d) === "didNotLoad") o ??= u;
      return d;
    }),
    a = K(Jw(), "managed-settings.d");
  if (((n ??= ofo(e.store, a, "drop-ins")), n !== void 0)) return { why: n.why, file: Ne(n.path) };
  if (ifo(e))
    return o === void 0
      ? { why: "a managed settings file, or another administrator source, does not load" }
      : { why: "one of them does not load. Mend that file", file: Ne(o) };
  let l = lU(de(e)).tierSources[0] === "plist" ? "plist" : "file";
  if (l === "plist") {
    if (e.mdm?.().matchesDevicePlist !== !0) return { why: Hr, about: "profile" };
    let d = ofo(e.store, Xns());
    if (d !== void 0) return { why: Fr, file: Ne(d.path), about: "profile" };
    let u = ofo(e.store, Jw());
    if (u !== void 0) return { why: jr, file: Ne(u.path), about: "profile" };
  }
  let c = (l === "plist" ? e.mdm?.().settings : r.settings)?.apiKeyHelper;
  if (!c?.trim())
    return l === "plist"
      ? {
          why: "it is not set there, or is empty, and the profile takes the managed settings files' place. Set it in the profile",
          about: "profile",
        }
      : { why: "apiKeyHelper is not set there, or is empty" };
  return afo(e)[0]?.apiKeyHelper === c
    ? { command: c, source: l }
    : { why: hdi, ...(l === "plist" && { about: "profile" }) };
}
var Fr =
    "this account could change the device-level plist, or a folder above it (root always can; an unanswered check, or a file or folder off the startup disk, counts as can). Close both to this account",
  jr =
    "this account could add or change managed settings files, whose `env` applies to the profile's command (root always can; an unanswered check, or a folder off the startup disk, counts as can). Close their folder, and those above it, to this account",
  Hr =
    "this account's device-management settings don't match a device-level profile, or none could be read. If logged out at that Mac's screen, log in once, or ask your administrator to remove this account's old copy. Start a new session. If it stays, keep Claude Code's keys at the device level alone";
function ofo(e, n, o) {
  let r = re(),
    a = o === "drop-ins",
    l = { why: Ht({ settings: {}, errors: [] }), path: n },
    c = { why: Vr, path: n },
    d;
  try {
    d = r.lstatSync(n);
  } catch (g) {
    if (!q(g)) return l;
    return a ? void 0 : ofo(e, le(n));
  }
  if (d.isSymbolicLink()) {
    try {
      d = r.statSync(n);
    } catch {
      return a ? c : l;
    }
    if (a && !d.isDirectory()) return c;
  }
  if (a && !d.isDirectory()) return;
  let u = { uid: d.uid, gid: d.gid, mode: d.mode };
  return pNn(e, n, u, u) ? l : void 0;
}
function xr(e, n) {
  if (DY(e) !== "absent") return !1;
  try {
    return re().lstatSync(n).isSymbolicLink();
  } catch (o) {
    return !q(o);
  }
}
var Ur =
    "one of them is a link to a file that does not exist, so who could fill it cannot be told. Point it at a file closed to this account (0644), or remove the link",
  Vr =
    "managed-settings.d is a link that leads to no folder that can be looked at, so who could fill it cannot be told. Point it at a folder that is closed to this account (0755), or remove the link";
function Ht(e) {
  if (DY(e) === "loaded")
    return E() === "macos"
      ? "this account could change one of them, or a folder above it (root always can; an unanswered check, or a file or folder off the startup disk, counts as can). Give them to another account, closed to this one (0644, folders 0755)"
      : "this account could change one of them, or a folder on the way to it from / (root always can, and a check that gets no answer counts as can). Give them to another account, closed to this one (0644, folders 0755)";
  return DY(e) === "absent" || e.errors.some((n) => n.errorClass === "unreadable")
    ? "this account could not read one of them, so who could change it cannot be told. Make it readable to this account"
    : "one of them does not load, and this account could change it (a check that gets no answer counts as can). Mend that file, and close it to this account";
}
function Ne(e) {
  return `"${Wr(jt(e))}" in ${le(e)}`;
}
function Wr(e) {
  return [...ul(e).replaceAll('"', "'")].slice(0, 100).join("");
}
var hdi =
  "another administrator source, such as settings that your organization serves or a policy helper's answer, takes priority";
function a_e(e) {
  if (e.diskless)
    return { settings: null, errors: [], documentHasPolicyContent: !1, loadState: "absent" };
  if (fin(e)) return hV(e.parentManaged ?? {}, nfe);
  let n,
    o = new Set(),
    r = (h, I) => {
      if (h === yn) return !0;
      if (((n ??= e.asksOrganization?.() === !0), !n || !h())) return !1;
      if (Vt() && !Ut(I)) o.add(I);
      return !0;
    },
    a = !1,
    l = new Map(),
    c = new Set(),
    d = un(e, (h, I, D) => {
      if (h.settings === null) {
        if ((l.delete(I), !r(D, I))) return h;
        return (vfi.forEach((j) => c.add(j)), { ...h, errors: on(h.errors) });
      }
      if (!r(D, I)) return (l.set(I, ql(h.settings, WNn)), h);
      return ((a = !0), { ...h, settings: {}, errors: on(h.errors) });
    });
  if (!a)
    return c.size === 0 ? d : { ...d, errors: wt(d.errors, o, e.store), lostSignInPins: [...c] };
  let u = new Map(),
    g = new Map(),
    p = un(e, (h, I, D) => {
      if (!r(D, I) || h.settings === null)
        return (u.delete(I), g.delete(I), { ...h, settings: h.settings && {}, errors: [] });
      let j = Kr(h, h.settings, I);
      for (let x of vfi) if (h.settings[x] !== void 0 && j.settings?.[x] === void 0) c.add(x);
      return (
        u.set(I, Object.keys(j.settings ?? {})), g.set(I, j.errors.slice(h.errors.length)), j
      );
    }),
    m = new Set([...g.values()].flat()),
    y = p.errors.filter(
      (h) => bt(h) && !m.has(h) && !d.errors.some((I) => bt(I) && I.file === h.file),
    );
  if (y.length > 0) vfi.forEach((h) => c.add(h));
  let w = wt([...d.errors, ...on(y), ...m], o, e.store),
    v = UXe(DY(d), DY(p)),
    A = d.settings ?? {},
    _ = p.settings ?? {},
    S = !Dae({ ...d, settings: A }) && { heldOnly: !0 };
  if (Object.keys(_).length === 0)
    return { ...d, errors: w, loadState: v, ...S, lostSignInPins: [...c] };
  let O = Object.keys(A).length === 0,
    T = Object.assign({}, ...l.values()),
    M = {
      ...(O ? _ : hn($e([A, _], "merge", !1, 0).admin, "parentSettingsBehavior")),
      ...ql(A, "parentSettingsBehavior"),
      ...T,
    },
    L = M,
    N = A;
  for (let [h, I] of u)
    for (let D of I)
      if (D in N && wm(L[D], N[D]))
        w.push({
          file: h,
          path: ul(D),
          message: `In a cloud session that takes its managed settings from your organization, a managed settings file may only restrict: "${ul(D)}" was ignored in ${ul(h)}, since another managed settings document sets it and this one adds nothing to it.`,
          severity: "warning",
          statusOnly: !0,
          userWritable: !0,
        });
  return {
    ...(O ? p : d),
    settings: M,
    errors: w,
    loadState: v,
    ...S,
    lostSignInPins: [...c],
    ...(!ZTt(A) && { onlyHeldContent: !0 }),
    settingsNotHeld: A,
    heldOffPlugins: Object.keys(_.enabledPlugins ?? {}).filter(
      (h) => A.enabledPlugins?.[h] === void 0,
    ),
    heldAllowLists: vn.filter((h) => _[h] !== void 0 && A[h] === void 0),
  };
}
function w1a(e) {
  let n = e.store.policy.heldOffPlugins;
  if (n !== void 0) return n;
  let o = [];
  if (e.asksOrganization?.() === !0) {
    let r = e.file?.() ?? a_e(e),
      a = [l_e(e)?.settings?.enabledPlugins, e.mdm?.()?.settings?.enabledPlugins];
    o = (r.heldOffPlugins ?? []).filter((l) => a.every((c) => c?.[l] === void 0));
  }
  return ((e.store.policy.heldOffPlugins = o), o);
}
function b1a(e, n) {
  if (n === void 0 || n.length === 0) return n;
  try {
    let { policy: o } = e.store;
    if (o.vouchingAllowList === void 0) {
      let a = Jr(e);
      o.vouchingAllowList = { value: a };
    }
    let r = o.vouchingAllowList.value;
    return r === null ? n : n.filter((a) => r.some((l) => wm(l, a)));
  } catch (o) {
    return (
      (e.store.policy.vouchingAllowList = { value: [] }),
      t("marketplace allow-list: which entries vouch could not be told; none does", {
        level: "error",
      }),
      i(o),
      []
    );
  }
}
function Jr(e) {
  if (e.asksOrganization?.() !== !0) return null;
  let n = e.file?.() ?? a_e(e);
  if (n.settings === null || n.heldAllowLists?.includes("strictKnownMarketplaces") !== !0)
    return null;
  let o = hn(n.settings, "strictKnownMarketplaces");
  return (
    go({ ...e, store: new DTe(), file: () => ({ ...n, settings: o }) })?.strictKnownMarketplaces ??
    []
  );
}
function Kr(e, n, o) {
  let r = NZo(n),
    a = Br(n, r).map((l) => ({ ...l, key: ul(l.key) }));
  if (a.length === 0) return e;
  if (!vt.has(o))
    vt.add(o),
      t(
        `${ul(o)}: not taken as written: ${a.map(({ key: l }) => l).join(", ")}: this session takes its managed settings from its organization, and a managed settings file may only restrict there`,
        { level: "warn" },
      );
  return {
    ...e,
    settings: r,
    errors: [
      ...e.errors,
      ...a
        .filter(({ key: l }) => !QTt(l))
        .map(({ key: l, became: c }) => ({
          file: o,
          path: l,
          message: `In a cloud session that takes its managed settings from your organization, a managed settings file may only restrict: "${l}" ${c} in ${ul(o)}.`,
          severity: "warning",
          statusOnly: !0,
          userWritable: !0,
        })),
    ],
  };
}
function Br(e, n) {
  let o = (r, a) =>
    a === "disableAllHooks" && e.disableAllHooks === !0 && n.allowManagedHooksOnly === !0
      ? 'was taken as "allowManagedHooksOnly"'
      : a === "allowManagedHooksOnly" && r === !0
        ? 'was set by "disableAllHooks"'
        : r === void 0
          ? "was ignored"
          : "was kept in part";
  return Object.keys(e).flatMap((r) => {
    let a = e[r],
      l = n[r];
    if (wm(a, l)) return [];
    if (!k(a) || !k(l)) return [{ key: r, became: o(l, r) }];
    return Object.keys(a)
      .filter((c) => !wm(a[c], l[c]))
      .map((c) => ({ key: `${r}.${c}`, became: o(l[c], r) }));
  });
}
function xt(e) {
  return E() === "wsl" && (!e || CZo());
}
var vt = se(new Set(), (e) => e.clear()),
  rn = se(new Set(), (e) => e.clear());
function un(e, n) {
  let o = e.mdm?.()?.heldDocuments ?? [];
  if (xt(e.asksOrganization?.() === !0)) {
    let r = gNn(we({ ...e, file: () => ({ settings: null, errors: [] }) }));
    if (e.wslInherits?.()) {
      let a = o.length === 0 ? void 0 : r || gNn(JTt(s0, e.store)),
        l = JTt(s0, e.store, n, a ? o : []);
      if (a ?? (gNn(l) || r)) return l;
      let c = JTt(Jw(), e.store, n, o);
      return { ...c, errors: [...l.errors, ...c.errors], loadState: UXe(l.loadState, c.loadState) };
    }
    if (r) return JTt(null, e.store, n, o);
  }
  return JTt(Jw(), e.store, n, o);
}
var yn = () => !0;
function Gr(e, n, o) {
  o.push(...n.errors);
  let { settings: r } = n;
  if (!r || Object.keys(r).length === 0) return;
  for (let [a, l] of Rci) {
    let c = a.split(".");
    if (Cu(r, c) === void 0) continue;
    let d = n.errors.find((p) => p.substituted && p.path === a),
      u = d !== void 0,
      g = Cu(e.merged, c);
    if (u && g !== void 0 && !e.floors.has(a)) {
      let p = c.at(-1);
      if (l.inert.has(l.read(g))) {
        FQo(r, c),
          o.push({
            file: d.file,
            path: a,
            message: `That substitute is not applied: "${p}" keeps the value an earlier managed-settings document of this folder wrote.`,
            severity: "warning",
            statusOnly: !0,
          });
        continue;
      }
      o.push({
        file: d.file,
        path: a,
        message: `That substitute also displaces the wider "${p}" an earlier managed-settings document of this folder wrote, until this document is fixed.`,
        severity: "warning",
        statusOnly: !0,
      });
    }
    if (u) e.floors.add(a);
    else e.floors.delete(a);
  }
  if (
    ((e.merged = Jx(e.merged, r, LY)),
    (e.found = !0),
    ZTt(r) && !n.errors.some((a) => a.onlySubstitutes))
  )
    e.authored = !0;
}
function BEe(e) {
  return E() === "wsl" && e ? [s0, Jw()] : [Jw()];
}
function tfe(e) {
  return e.endsWith(".json") && !e.startsWith(".");
}
function gdi(e) {
  return (e.isFile() || e.isSymbolicLink()) && tfe(e.name);
}
function kt(e, n, o, r) {
  let a = e.managedFileProtections,
    l = {
      file: r,
      folder: e.managedDocumentLinks.folderIsLink.get(n) === !1 ? a.folderOwners.get(n) : void 0,
      posix: E() !== "windows" && !o.startsWith(s0),
    };
  return (
    a.note(o, fOd({ ...l, linked: e.managedDocumentLinks.isLinked(o) })),
    () => pNn(e, o, l.file, l.folder)
  );
}
function pNn(e, n, o, r) {
  let a = process.geteuid?.(),
    l = process.getuid?.();
  if (Ut(n)) return Ot;
  if (Vt()) return !0;
  if (E() === "windows" || a === void 0) return Ot;
  let c = e.managedDocumentLinks.linkOf(n),
    d = idi(a, l);
  if (Fns(d, o, c === null ? r : o) !== !1 || c?.kind === "unverified") return !0;
  if (fn(e, n) !== "no") return !0;
  let p = (e.policy.walkedDocuments ??= new Map()),
    m = p.get(n) ?? st(n, d, (e.policy.certainDirectories ??= new Map()));
  return (p.set(n, m), m);
}
function Ut(e) {
  return xt(!0) && (e === rWt || e.startsWith(`${s0}${Nr}`));
}
function Vt() {
  return process.geteuid?.() === 0 || process.getuid?.() === 0;
}
function fn(e, n) {
  let o = (e.policy.writableNow ??= new Map()),
    r = o.get(n) ?? tn(n);
  return (o.set(n, r), r);
}
var Ot = !1;
function Et(e, n, o, r, a) {
  let l = e.managedDocumentLinks;
  l.noteWalked(K(n, ...o), !r.errors.some((c) => c.errorClass === "unreadable"), () =>
    sdi(n, o, a, l.folderIsLink, e.managedFileProtections.folderOwners),
  );
}
function JTt(e, n, o = (a) => a, r = []) {
  let a = [],
    l = { merged: {}, found: !1, authored: !1, floors: new Set() },
    c = !1,
    d = "absent";
  for (let { path: S, parsed: O, userWritable: T } of r) {
    let M = sn(l, a, o, () => ({ parsed: O, isHeld: yn }), S, T);
    (d = UXe(d, M.loadState)), (c ||= oWt(M.parsed));
  }
  if (e === null) return Pt(l, a, c, d, n);
  let u = K(e, "managed-settings.json"),
    g = sn(
      l,
      a,
      o,
      () => {
        let S = IY(u, n, void 0, !0);
        if (DY(S) === "absent") return { parsed: S, isHeld: () => !1 };
        return (
          Et(n, e, ["managed-settings.json"], S), { parsed: S, isHeld: kt(n, F(e), u, S.fileOwner) }
        );
      },
      u,
    );
  (d = UXe(d, g.loadState)), (c ||= oWt(g.parsed));
  let p = K(e, "managed-settings.d"),
    m = [],
    y,
    w = n.frozenFolderMembership(p),
    v = void 0,
    A,
    _ = (S) => {
      let O = b(S),
        T = O === "ENOENT" || O === "ENOTDIR";
      if (
        (n.noteFolderListed(p, T ? [] : "failed"),
        n.noteRawFolderListing(p, T ? "absent" : "failed"),
        !T)
      )
        t(`managed-settings.d read failed: ${S}`, { level: "error" }),
          a.push(PQo(p, S, "directory")),
          (d = "didNotLoad"),
          o({ settings: null, errors: [] }, p, () => !0);
    };
  try {
    let S = n.folderListingForPolicyWalk(p);
    if (S !== void 0) m = S;
    else {
      let O;
      try {
        O = re().readdirSync(p).filter(gdi);
      } catch (M) {
        if (w === void 0) throw M;
        (v = M), (O = []);
      }
      let T = O.map((M) => M.name).sort();
      if (
        ((A = new Set(T)),
        (y = new Set(O.filter((M) => !M.isFile()).map((M) => M.name))),
        v === void 0)
      )
        n.noteRawFolderListing(p, T), n.noteWalkListing(p, T);
      m = T;
    }
    if (w !== void 0) m = C([...m, ...w]).sort();
    n.noteFolderListed(p, m);
  } catch (S) {
    _(S);
  }
  for (let S of m) {
    let O = K(p, S),
      T = sn(
        l,
        a,
        o,
        () => {
          let M = IY(O, n, void 0, !0);
          if (DY(M) === "absent") return { parsed: M, isHeld: () => !1 };
          return (
            Et(n, e, ["managed-settings.d", S], M, A?.has(S) === !0 ? y?.has(S) : void 0),
            { parsed: M, isHeld: kt(n, p, O, M.fileOwner) }
          );
        },
        O,
      );
    (d = UXe(d, T.loadState)), (c ||= oWt(T.parsed));
  }
  if (v !== void 0) _(v);
  return Pt(l, a, c, d, n);
}
function sn(e, n, o, r, a, l) {
  let c = n.length,
    d = { settings: null, errors: [], loadState: "didNotLoad" },
    u = d,
    g = () => !0,
    p;
  try {
    let m = r();
    (u = m.parsed), (g = m.isHeld);
    let y = o(u, a, g);
    if (y.settings && Object.keys(y.settings).length > 0)
      p = { ...e, merged: Tl(e.merged), floors: new Set(e.floors) };
    if ((Gr(e, y, n), p !== void 0)) rn.delete(a);
    return { parsed: u, loadState: DY(u) };
  } catch (m) {
    if (ezt(m)) throw m;
    if (!rn.has(a)) rn.add(a), i(m);
    if (p !== void 0) Object.assign(e, p);
    return (
      (n.length = c),
      n.push(WUd(a, m, { userWritable: l })),
      o(
        d,
        a,
        g === yn
          ? g
          : () => {
              try {
                return g();
              } catch {
                return !0;
              }
            },
      ),
      { parsed: u, loadState: "didNotLoad" }
    );
  }
}
function Pt(e, n, o, r, a) {
  let l = e.found && sfo(e.merged) ? e.merged : null;
  if (l?.forceLoginOrgUUID !== void 0) a.managedFileProtections.setsOrgPin = !0;
  return {
    settings: l,
    errors: n,
    documentHasPolicyContent: o,
    loadState: r,
    ...(l !== null && !e.authored && ZTt(l) && { onlySubstitutes: !0 }),
  };
}
function ydi(e, n) {
  if (q(e)) gin(n);
  else t(ul(`settings file read failed at ${n}: ${e}`), { level: "error" });
}
function IY(e, n, o, r) {
  let a = o !== void 0 ? `${e}\x00pinned` : e,
    l = n.parsedFiles.get(a);
  if (l) {
    if (l.settings !== null && !n.walkRead(a) && Object.keys(l.settings).length > 0)
      n.noteReadFromDisk(e, !0);
    return { ...l, settings: l.settings ? pe(l.settings) : null };
  }
  let c,
    d = fO(e, o, r, ({ ino: u, size: g, mtimeMs: p, ctimeMs: m }) => {
      c = { ino: u, size: g, mtimeMs: p, ctimeMs: m };
    });
  if (o === void 0 && d.loadState === "absent") c ??= null;
  if (c !== void 0) n.noteFirstRead(e, c);
  if (o === void 0)
    n.noteReadFromDisk(e, d.settings !== null && !!c?.size), n.noteRead(e, d, r === !0);
  return (n.parsedFiles.set(a, d), { ...d, settings: d.settings ? pe(d.settings) : null });
}
function gn(e, n, o) {
  let r = IY(e, n, o),
    a =
      r.settings === null && r.errors.some((l) => l.errorClass === "unreadable")
        ? n.settingsAtLastRead(e)
        : void 0;
  if (a === void 0 || !fNn()) return r;
  return (n.noteKeptCopyServed(e), { ...r, settings: lt(a) });
}
function we(e) {
  let n = e.mdm?.();
  if (!n) return { settings: null, errors: [], documentHasPolicyContent: !1, loadState: "absent" };
  return {
    settings: n.settings && Object.keys(n.settings).length > 0 ? n.settings : null,
    errors: Gns(
      n,
      () => l_e(e),
      () => e.file?.() ?? a_e(e),
    ),
    documentHasPolicyContent: oWt(n),
    loadState: DY(n),
    ...(n.onlySubstitutes && { onlySubstitutes: n.onlySubstitutes }),
  };
}
function hV(e, n) {
  return Yr(Wt(e, n));
}
function Wt(e, n) {
  let o = Mt.get(e),
    r = o?.get(n);
  if (r) return r;
  let a = zr(e, n);
  if (o) o.set(n, a);
  else Mt.set(e, new Map([[n, a]]));
  return a;
}
function Yr(e) {
  return {
    settings: e.settings && pe(e.settings),
    errors: e.errors.map((n) => ({ ...n })),
    documentHasPolicyContent: e.documentHasPolicyContent,
    loadState: e.loadState,
    removed: e.removed,
    ...(e.onlySubstitutes && { onlySubstitutes: e.onlySubstitutes }),
  };
}
var Mt = new WeakMap();
function zr(e, n) {
  let o = _Ve(e),
    r = o.copy,
    a = [...ye(o, n), ...he(r, n, { skipMcpServerEntryFilter: !0, policySource: !0 })],
    l = [],
    c = oWa(Yt(n, l), n, r).safeParse(r);
  if (!c.success)
    return {
      settings: null,
      errors: [...a, ...me(c.error, n)],
      documentHasPolicyContent: !1,
      loadState: "didNotLoad",
      removed: [],
    };
  let d = [...oo(a, c.data, l), ...l],
    u = e,
    g = Object.keys(c.data).length > 0 ? c.data : null;
  return {
    settings: g,
    errors: d,
    documentHasPolicyContent: oCd(e, c.data),
    loadState: "loaded",
    removed: Object.keys(u).filter(
      (p) =>
        Jt(p, u[p]) &&
        c.data[p] === void 0 &&
        d.every((m) => m.statusOnly || (m.path !== p && !m.path.startsWith(`${p}.`))),
    ),
    ...(g !== null && l.some((p) => p.onlySubstitutes) && { onlySubstitutes: !0 }),
  };
}
function Jt(e, n) {
  let o = Tci();
  return o.includes(e) || Wct.some(({ alias: r, canonical: a }) => r === e && o.includes(a))
    ? nWa(e, n)
    : Ofo(e) && Bt(e, n);
}
function Bt(e, n) {
  return (
    n === null ||
    (k(n) &&
      Object.keys(n).length > 0 &&
      Object.entries(n).every(([o, r]) => {
        let a = `${e}.${o}`;
        return nWa(a, r) || (Ofo(a) && Bt(a, r));
      }))
  );
}
function QTt(e) {
  return dGt() && (e === "managedMcpServers" || e.startsWith("managedMcpServers."));
}
var Bns = ["managedMcpServers", "isolation", "attributionProjectPolicy"],
  jUd = [...Bns, "deniedModels", "availableModelsMatch"];
function Gt(e, n) {
  if (!k(e)) return [];
  let o = [];
  for (let r of jUd) {
    if (!(r in e)) continue;
    if ((delete e[r], !QTt(r)))
      o.push({
        file: n,
        path: r,
        message: `"${r}" is only honored from managed settings and was ignored here.`,
        severity: "warning",
        preserveOnWrite: !0,
      });
  }
  return o;
}
function Yt(e, n) {
  return (o) => {
    if (QTt(o.path)) return;
    if (
      (n.push({
        file: e,
        path: o.path,
        message: o.message,
        severity: "warning",
        ...(o.statusOnly && { statusOnly: o.statusOnly }),
        ...(o.startupFatal && { startupFatal: o.startupFatal }),
        ...(o.substituted && { substituted: o.substituted }),
        ...(o.onlySubstitutes && { onlySubstitutes: o.onlySubstitutes }),
        ...(o.removal && { removal: o.removal }),
      }),
      o.statusOnly || o.startupFatal)
    )
      t(ul(`${e}: ${o.path}: ${o.message}`), { level: o.startupFatal ? "error" : "warn" });
  };
}
function l_e(e) {
  let n = e?.remote ? e.remote() : Qw((w) => hV(w, "remote managed settings").settings),
    o =
      !e?.remote && !QTt("managedMcpServers") && UZo()
        ? [
            {
              file: "remote managed settings",
              path: "managedMcpServers",
              message:
                "The organization's MCP servers in the cached remote settings are withheld until the server confirms them this session; they connect as soon as it does.",
              severity: "warning",
              statusOnly: !0,
            },
          ]
        : [],
    r = e?.remote ? void 0 : Up(),
    a =
      (r?.state === "stale_cache" || r?.state === "failed") && r.failure.errorKind === "ruled_empty"
        ? Oct(r.failure.rulings ?? [])
        : [];
  if (!n || Object.keys(n).length === 0)
    return {
      settings: null,
      errors: [...o, ...a],
      servedSnapshot: !1,
      documentHasPolicyContent: !1,
    };
  let {
      settings: l,
      errors: c,
      documentHasPolicyContent: d,
      onlySubstitutes: u,
    } = hV(n, "remote managed settings"),
    g = kGa(n),
    p = g && Wt(g, "remote managed settings"),
    m = (p?.errors ?? []).filter(
      ({ path: w, substituted: v }) =>
        v === !0 && k(Cu(p?.settings, w.split("."))) && !wM(Cu(g, w.split("."))),
    ),
    y = [...yo, "deniedMcpServers", "skillOverrides"].flatMap((w) => {
      let v = w.split("."),
        [A, _] = v,
        S = (T) => {
          let M = Cu(T, v);
          return A === "autoMode" && _ !== void 0 && Array.isArray(M)
            ? zNn(Cu(T, [A])).lists[_] === void 0
            : wM(M);
        },
        O = Cu(g, v);
      return !wM(O) && !(w === "skillOverrides" && k(O)) && S(p?.settings) && S(n)
        ? (p?.errors.find(({ path: T }) => T === w || T.startsWith(`${w}[`)) ??
            (A === "autoMode" && _ !== void 0 && zNn(Cu(p?.settings, [A])).listsThatLostARule.has(_)
              ? {
                  file: "remote managed settings",
                  path: w,
                  message: `None of these rules is in effect: the autoMode block lists may hold ${rWa} characters together, hard_deny first, and none of these fits`,
                  suggestion: "Shorten the autoMode block lists",
                  severity: "warning",
                }
              : []))
        : [];
    });
  return {
    settings: l,
    errors: [...o, ...a, ...Oct([...m, ...y, ...c])],
    servedSnapshot: bGa(n),
    documentHasPolicyContent: d,
    ...(u && { onlySubstitutes: u }),
  };
}
var nfe = "parent managed settings",
  hin = ["cleanupPeriodDays", "desktopSessionCleanupPeriodDays"];
function mNn(e) {
  let n = e.parentManaged;
  if (!n || Object.keys(n).length === 0) return { settings: null, errors: [] };
  let o = hV(n, nfe);
  for (let r of Bns)
    if (o.settings?.[r] !== void 0 && !QTt(r))
      o.errors.push({
        file: nfe,
        path: r,
        message: `"${r}" is only honored from the organization's managed settings sources (server-managed, MDM, managed-settings.json), not from settings a host passes in, and was ignored here.`,
        severity: "warning",
        statusOnly: !0,
      });
  return o;
}
function _di(e) {
  if (e.parentManaged && e.parentOrganizationSettings)
    return hV(e.parentOrganizationSettings.tier, nfe);
  return null;
}
function hNn(e) {
  let n = e.flagInline;
  if (!n) return { settings: null, errors: [] };
  let o = dGt(),
    r = e.store.inlineFlagParse;
  if (r?.inline !== n || r.desktopSupplied !== o)
    (r = { inline: n, desktopSupplied: o, parsed: jns(n) }), (e.store.inlineFlagParse = r);
  let { settings: a, errors: l } = r.parsed;
  return { settings: a && pe(a), errors: l.map((c) => ({ ...c })) };
}
function jns(e) {
  let n = _Ve(e),
    o = n.copy,
    r = [
      ...Gt(o, "SDK inline settings"),
      ...ye(De(o, n), "SDK inline settings"),
      ...he(o, "SDK inline settings"),
    ],
    a = YEe(o).safeParse(o);
  if (!a.success) return { settings: null, errors: [...r, ...me(a.error, "SDK inline settings")] };
  if (r.some((l) => l.severity === "fatal")) return { settings: null, errors: r };
  return { settings: a.data, errors: r };
}
var jm = 2097152,
  an = null;
function c5d(e, n) {
  let o = an;
  an = e;
  try {
    return n();
  } finally {
    an = o;
  }
}
function fO(e, n, o, r) {
  try {
    let a;
    if (n !== void 0) a = n;
    else {
      let l = o || QR(e) ? Ao(re(), e) : GD(re(), e);
      if (o) {
        let c = {};
        a = Bz(l.resolvedPath, jm, (u) => {
          (c.owner = { uid: u.uid, gid: u.gid, mode: u.mode }), r?.(u);
        });
        let d = _T(a, e, o);
        return c.owner ? { ...d, fileOwner: c.owner } : d;
      }
      a = Bz(l.resolvedPath, jm, r);
    }
    return _T(a, e, o);
  } catch (a) {
    return Fe(a, e);
  }
}
async function k1a(e) {
  try {
    let n = {},
      { content: o } = await CE(e, jm, (a) => {
        n.owner = { uid: a.uid, gid: a.gid, mode: a.mode };
      }),
      r = _T(o, e, !0);
    return n.owner ? { ...r, fileOwner: n.owner } : r;
  } catch (n) {
    return Fe(n, e);
  }
}
function $Xe(e, n, o = !1) {
  let r, a;
  try {
    if (!QR(e)) GD(re(), e);
    let { resolvedPath: d, isSymlink: u, isCanonical: g } = Ao(re(), e);
    if (!o && u && (!g || sut(d))) return (n.delete(e), qr(e));
    let p;
    if (o)
      p = Bz(d, jm, (m) => {
        a = m.ctimeMs;
      });
    else
      p = Oan(d, g, jm, u, void 0, (m) => {
        a = m.ctimeMs;
      });
    if (p === null) return (n.delete(e), { ...Zr(e), failedForNow: !0 });
    r = p;
  } catch (d) {
    if (!TH(b(d))) return (n.delete(e), Fe(d, e));
    return { ...Fe(d, e), failedForNow: !0 };
  }
  let l = n.get(e),
    c = l !== void 0 && l.content === r ? l.parsed : _T(r, e);
  return (
    n.set(e, { content: r, parsed: c, changedAt: a }),
    { settings: c.settings ? pe(c.settings) : null, errors: c.errors, textRead: r }
  );
}
function qr(e) {
  return zt(e, `Settings file leads to another host and was not read: ${e}`);
}
function Zr(e) {
  return zt(
    e,
    `Settings file could not be verified against the route its check resolved, and was not read: ${e}`,
  );
}
function zt(e, n) {
  return {
    settings: null,
    errors: [{ file: e, path: "", message: n, severity: "fatal" }],
    loadState: "didNotLoad",
  };
}
function _T(e, n, o) {
  if (e.trim() === "") return { settings: {}, errors: [], loadState: "loaded" };
  let r = tt(e, !1);
  if (o) {
    if (!k(r)) return { settings: null, errors: [Wns(n)], loadState: "didNotLoad" };
    let u = _Ve(r),
      g = u.copy,
      p = [...ye(u, n), ...he(g, n, { skipMcpServerEntryFilter: !0, policySource: !0 })],
      m = [],
      y = oWa(Yt(n, m), n, g).safeParse(g);
    if (!y.success)
      return {
        settings: null,
        errors: [...p, ...me(y.error, n)],
        documentHasPolicyContent: !1,
        loadState: "didNotLoad",
      };
    return {
      settings: y.data,
      errors: [...oo(p, y.data, m), ...m],
      documentHasPolicyContent: oCd(r, y.data),
      loadState: "loaded",
    };
  }
  let a = _Ve(r),
    l = a.copy,
    c = [...Gt(l, n), ...ye(De(l, a), n, !0), ...he(l, n)],
    d = YEe(l).safeParse(l);
  if (!d.success) {
    let u = r === null ? Drs(e) : void 0,
      g = me(d.error, n).map((p) => ({ ...p, ...u }));
    return { settings: null, errors: [...c, ...g] };
  }
  if (c.some((u) => u.severity === "fatal")) return { settings: null, errors: c };
  return { settings: d.data, errors: c };
}
function Wns(e, { userWritable: n = !1 } = {}) {
  return qt(
    e,
    "could not be parsed as a JSON object; none of its settings are in effect. Fix or remove it.",
    n,
  );
}
function WUd(e, n, { userWritable: o = !1 } = {}) {
  return qt(
    e,
    `could not be applied because of a bug in Claude Code, so none of its settings are in effect. Report this to Anthropic support. Error: ${n instanceof Error ? n.message : String(n)}`,
    o,
  );
}
function qt(e, n, o) {
  return o
    ? {
        file: e,
        path: "",
        message: `Managed settings document (${e}) ${n}`,
        severity: "warning",
        statusOnly: !0,
        userWritable: !0,
      }
    : { file: e, path: "", message: `Managed settings document ${n}`, startupFatal: !0 };
}
function QR(e) {
  let n = La();
  if (n === null) return !1;
  let o = cn(le(F(e))),
    r = F(n);
  return o === cn(r) || o === Xr(r);
}
var ln;
function Xr(e) {
  if (ln?.lexical !== e) {
    let n = le(e);
    ln = { lexical: e, physical: cn(K(M_(n) ?? n, jt(e))) };
  }
  return ln.physical;
}
function gin(e) {
  t(ul(`Broken symlink or missing file encountered for settings.json at path: ${e}`));
}
function ofe() {
  return { settings: null, errors: [], loadState: "absent" };
}
function Fe(e, n) {
  if (ezt(e)) throw e;
  if ((ydi(e, n), q(e))) return ofe();
  return { settings: null, errors: [PQo(n, e)], loadState: "didNotLoad" };
}
function PQo(e, n, o = "file") {
  return {
    file: e,
    path: "",
    message: `${o === "directory" ? "Managed settings drop-in directory" : "Settings file"} could not be read: ${n instanceof Error ? n.message : String(n)}`,
    severity: "fatal",
    errorClass: "unreadable",
    ...(b(n) !== void 0 && { errno: b(n) }),
  };
}
function v1a(e) {
  return {
    file: e,
    path: "wslInheritsWindowsSettings",
    message: `"wslInheritsWindowsSettings" in ${e} holds a value that cannot be read (it takes true or false) and no Windows administrator policy is deployed beside it (HKLM or ${s0}), so whether WSL inherits Windows policy is unknown: no Windows or managed-file policy is in effect (/etc/claude-code is not read beneath it), and unless server-managed settings supply the policy \u2014 they apply regardless \u2014 sign-in and policy enforcement fail closed until the flag is fixed.`,
    severity: "fatal",
    statusOnly: !0,
  };
}
function At(e) {
  return e.path === "wslInheritsWindowsSettings" && e.severity === "fatal";
}
function Gns(e, n, o) {
  let r =
    e.withheldFlagRecord && o().heldOnly === !0 ? [...e.errors, e.withheldFlagRecord] : e.errors;
  if (!r.some(At)) return r;
  if (!Dae(n())) return r;
  return r.map((a) => (At(a) ? { ...a, severity: "warning" } : a));
}
var Qr;
function u5d(e) {
  throw Error("setSettingsRootForTesting needs NODE_ENV=test");
}
function Zt(e) {
  return;
}
function yin(e, n) {
  let o = Zt(e);
  if (o !== void 0) return o;
  switch (e) {
    case "userSettings":
      return F(ot());
    case "policySettings":
      return F(zns(n));
    case "projectSettings":
      return F(n.projectConfigDir ?? zns(n));
    case "localSettings": {
      if (n.launchsLocalSettingsStoreRoot !== void 0) return n.launchsLocalSettingsStoreRoot;
      if (n.projectConfigDir !== void 0) return F(n.projectConfigDir);
      return Fz(zns(n), n.canonicalGitRoot);
    }
    case "flagSettings":
      return n.flagPath ? le(F(n.flagPath)) : F(zns(n));
  }
}
function Xt(e) {
  if (e.launchsLocalSettingsStoreRoot !== void 0) {
    let n = e.projectConfigDir ?? e.cwd;
    return n !== null && e.launchsLocalSettingsStoreRoot !== F(n) ? F(n) : null;
  }
  if (e.projectConfigDir !== void 0 || e.cwd === null) return null;
  return Fz(e.cwd, e.canonicalGitRoot) !== F(e.cwd) ? F(e.cwd) : null;
}
function zns(e) {
  if (e.cwd === null) throw new Vz();
  return e.cwd;
}
function Fz(e, n) {
  let o = Sdi(e, n);
  if (o.decided !== void 0) return o.decided;
  if (!zUd(o.root)) return o.cwdResolved;
  return o.root;
}
function Sdi(e, n) {
  let o = n?.(e);
  if (!o) return { decided: F(e) };
  let r = F(o),
    a = F(e);
  if (r === a) return { decided: r };
  let l;
  try {
    l = wdi();
  } catch {
    return { decided: a };
  }
  if (r === l) return { decided: a };
  return { decided: void 0, root: r, cwdResolved: a };
}
function GUd(e) {
  return ir().localStoreProbes.canonicalRootOwnerUids(e, es);
}
function es(e) {
  let n = re(),
    o = null;
  try {
    o = n.lstatSync(K(e, ".claude")).uid;
  } catch (r) {
    if (!q(r)) throw r;
  }
  return { rootUid: n.statSync(e).uid, gitEntryUid: ns(e), claudeEntryUid: o };
}
function ns(e) {
  let n = re();
  try {
    return n.lstatSync(K(e, ".git")).uid;
  } catch (o) {
    throw o;
  }
}
function zUd(e) {
  if (typeof process.getuid !== "function" && typeof process.geteuid !== "function")
    return (
      t(
        `localSettings: not canonicalizing the consent store to ${e} \u2014 this platform has no uid semantics to verify directory ownership with, so the store stays at the session cwd (canonicalization is POSIX-only)`,
        { level: "warn" },
      ),
      !1
    );
  let n = typeof process.geteuid === "function" ? process.geteuid() : process.getuid?.();
  try {
    let { rootUid: o, gitEntryUid: r, claudeEntryUid: a } = GUd(e);
    if (o === n && r === n && (a === null || a === n)) return !0;
    return (
      t(
        `localSettings: not canonicalizing the consent store to ${e} \u2014 it (uid ${o}), its .git entry (uid ${r}), or its .claude entry (uid ${a ?? "absent"}) is not owned by the current user (uid ${n}); the store stays at the session cwd (the pre-canonicalization behavior). If you own this repo, chown it (including .git and .claude) or run from a directory you own.`,
        { level: "warn" },
      ),
      !1
    );
  } catch (o) {
    return (
      t(
        `localSettings: not canonicalizing the consent store to ${e} \u2014 its ownership could not be verified (${o instanceof Error ? o.message : String(o)}); the store stays at the session cwd`,
        { level: "warn" },
      ),
      !1
    );
  }
}
function wdi() {
  return ir().localStoreProbes.normalizedRealHomeDir(ts);
}
function ts() {
  let e = M_($t());
  if (e === null) throw Error("home directory realpath unavailable");
  return cn(e);
}
function E1a(e, n) {
  return e === "localSettings" || e === "projectSettings" ? F(zns(n)) : yin(e, n);
}
function jEe() {
  return C([ot(), K($t(), ".claude")]);
}
var fI = { default: "settings.json", cowork: "cowork_settings.json" };
function os(e) {
  if (e.coworkPlugins || s.CLAUDE_CODE_USE_COWORK_PLUGINS) return fI.cowork;
  return fI.default;
}
function MY(e, n) {
  switch (e) {
    case "userSettings":
      return K(yin(e, n), os(n));
    case "projectSettings":
    case "localSettings": {
      if (n.diskless || (n.cwd === null && n.projectConfigDir === void 0)) return;
      let o = yin(e, n),
        r = K(o, pO(e));
      if (Sn(n) && Hfo(o, yin("projectSettings", n))) return;
      return r;
    }
    case "policySettings":
      return $r();
    case "flagSettings":
      return n.flagPath;
  }
}
function pO(e) {
  switch (e) {
    case "projectSettings":
      return K(".claude", "settings.json");
    case "localSettings":
      return K(".claude", "settings.local.json");
  }
}
function nUe(e) {
  if (e.diskless || Zt("localSettings") !== void 0) return;
  let n = Xt(e);
  if (n === null || Sn(e)) return;
  return K(n, pO("localSettings"));
}
function Sn(e) {
  let n = e.projectConfigDir ?? e.cwd;
  return n !== null && ife(F(n)) && vAt(F(n));
}
function KUd(e, n) {
  if (
    (e !== "projectSettings" && e !== "localSettings") ||
    n.diskless ||
    (n.cwd === null && n.projectConfigDir === void 0)
  )
    return [];
  if (!Sn(n)) return [];
  let o = [],
    r = yin(e, n),
    a = K(r, pO(e));
  if (Hfo(r, yin("projectSettings", n))) o.push(a);
  let l = e === "localSettings" ? Xt(n) : null;
  if (l !== null && ife(l)) o.push(K(l, pO("localSettings")));
  return o;
}
var Qt =
  " is not used: it is in a connector-downloads folder, where Claude Code saves files from claude.ai connectors, so no settings are taken from it. To use it, move or rename the folder named connector-downloads.";
function VUd(e) {
  return { file: e, path: "", message: `${ul(e)}${Qt}`, severity: "fatal", statusOnly: !0 };
}
function _in(e) {
  return e.path === "" && e.message.endsWith(Qt);
}
function bdi(e, n) {
  let o = n.repoTierFreeze.tier(e);
  if (o !== void 0) return o.settings;
  return n.perSource.get(e);
}
function nWt(e, n) {
  let o = bdi(e, n.store);
  if (o !== void 0) return o;
  let r = DQo(e, n, { keepUnreadableFileSettings: !0 }),
    a = r && Me(e, r, n);
  return (n.store.perSource.set(e, a), a);
}
function nCd(e) {
  return (e.parentSettingsBehavior ?? (jz() ? "merge" : "first-wins")) === "merge";
}
function qUd(e, n = !1) {
  return !e || nCd(e) || n;
}
var YUd = [
  ["permissions", "defaultMode"],
  ["modelPicker", "replaceBuiltInOptions"],
];
function rs(e) {
  let n = {};
  for (let { path: o, restrictive: r } of HW()) {
    let a = Cu(e, o);
    if (o[0] === "sandbox" && k_e(r).includes(a)) bS(n, o, a);
  }
  return n.sandbox ?? {};
}
function Kns(e, n) {
  return Cu(e, n);
}
function eo(e) {
  let n = e?.disableAllHooks;
  return n !== void 0 && n !== null && n !== !1 && n !== "false";
}
var bn = ["disableRemoteControl", "disableAgentView", "disableWorkflows", "disableArtifact"],
  wn = ["enableWorkflows", "enableArtifact"],
  ss = new Set([...bn, ...wn]);
function OQo(e, n, o, r) {
  let a = {};
  if (e.allowManagedHooksOnly === !0 || e.disableAllHooks === !0 || eo(o))
    a.allowManagedHooksOnly = !0;
  if (e.disableSkillShellExecution === !0) a.disableSkillShellExecution = !0;
  for (let u of bn) if (e[u] === !0) a[u] = !0;
  for (let u of wn) if (e[u] === !1) a[u] = !1;
  if (
    n.hooks === void 0 &&
    !Object.values(n.enabledPlugins ?? {}).some((u) => u !== !1 && u !== void 0)
  ) {
    if (e.allowedHttpHookUrls?.length === 0) a.allowedHttpHookUrls = [];
    if (e.httpHookAllowedEnvVars?.length === 0) a.httpHookAllowedEnvVars = [];
  }
  if (e.disableCommandPluginSources === !0) a.disableCommandPluginSources = !0;
  if (e.disableSideloadFlags === !0) a.disableSideloadFlags = !0;
  let l = kVe(e) ?? kVe(o ?? {});
  if (l !== void 0) a.pluginConfigs = l;
  if (e.disableWindowsBashCommandSplit === !0) a.disableWindowsBashCommandSplit = !0;
  if (e.allowManagedMcpServersOnly === !0) a.allowManagedMcpServersOnly = !0;
  if (e.disableClaudeAiConnectors === !0) a.disableClaudeAiConnectors = !0;
  if (e.disableDirectMcpSkills === !0) a.disableDirectMcpSkills = !0;
  if (e.syncClaudeAiSkills === !1) a.syncClaudeAiSkills = !1;
  if (e.syncClaudeAiPlugins === !1) a.syncClaudeAiPlugins = !1;
  if (e.remoteTools?.allowUnattendedServing === !1)
    a.remoteTools = { ...a.remoteTools, allowUnattendedServing: !1 };
  if (Aan(e.disablePluginDirectory) === !0) a.disablePluginDirectory = !0;
  if (e.allowManagedPermissionRulesOnly === !0) a.allowManagedPermissionRulesOnly = !0;
  if (e.disableAutoMode === "disable") a.disableAutoMode = "disable";
  let c = e.remoteControl?.shareHostProfile;
  if (c === "off" || c === "basic") a.remoteControl = { ...a.remoteControl, shareHostProfile: c };
  if (Jn(e.attribution, e.includeCoAuthoredBy) === "disabled")
    a.attribution = { ...a.attribution, commitTrailers: !1 };
  if (e.attribution?.sessionUrl === !1) a.attribution = { ...a.attribution, sessionUrl: !1 };
  let d = e.strictPluginOnlyCustomization;
  if (d === !0 || (Array.isArray(d) && d.length > 0)) a.strictPluginOnlyCustomization = d;
  if (e.deniedMcpServers) a.deniedMcpServers = e.deniedMcpServers;
  if (e.blockedMarketplaces?.length) a.blockedMarketplaces = e.blockedMarketplaces;
  if (e.deniedModels && e.deniedModels.length > 0) a.deniedModels = e.deniedModels;
  if (n.forceLoginOrgUUID === void 0 && e.forceLoginOrgUUID)
    a.forceLoginOrgUUID = e.forceLoginOrgUUID;
  for (let u of be) if (n[u] === void 0 && e[u]) Object.assign(a, { [u]: e[u] });
  if (e.enforceAvailableModels === !0) a.enforceAvailableModels = !0;
  if (e.availableModelsMatch === "exact") a.availableModelsMatch = "exact";
  if (e.permissions) {
    let u = ql(e.permissions, ["deny", "ask"]);
    for (let g of ["deny", "ask"]) {
      let p = u[g];
      if (p !== void 0)
        u[g] = p.filter((m) => {
          if (!jb.test(m)) return !0;
          return (
            t(
              `Ignoring ${g} rule "${m}" from the parent process's managed settings: a rule starting with "!" removes paths from the rules listed before it instead of restricting anything, so it is not merged into the policy rules. Spell the deny without the exception instead.`,
              { level: "warn" },
            ),
            !1
          );
        });
    }
    if (e.permissions.disableBypassPermissionsMode === "disable")
      u.disableBypassPermissionsMode = "disable";
    if (e.permissions.disableAutoMode === "disable") u.disableAutoMode = "disable";
    if (e.permissions.blockReadsOutsideWorkingDirectories === !0)
      u.blockReadsOutsideWorkingDirectories = !0;
    if (e.permissions.blockWritesOutsideWorkingDirectories === !0)
      u.blockWritesOutsideWorkingDirectories = !0;
    if (e.permissions.denyInsteadOfPrompting === !0) u.denyInsteadOfPrompting = !0;
    if (n.allowManagedPermissionRulesOnly !== !0) {
      let { allow: g, additionalDirectories: p } = e.permissions;
      if (g && n.sandbox?.network?.allowManagedDomainsOnly !== !0) u.allow = g;
      if (p) u.additionalDirectories = p;
    }
    if (Object.keys(u).length > 0) a.permissions = u;
  }
  if (e.sandbox) {
    let { network: u, filesystem: g, credentials: p } = e.sandbox,
      m = {},
      y = u ? ql(u, ["deniedDomains"]) : {},
      w = g ? ql(g, ["denyRead", "denyWrite"]) : {};
    if (u) {
      if (n.sandbox?.network?.allowManagedDomainsOnly !== !0 && u.allowedDomains)
        y.allowedDomains = u.allowedDomains;
    }
    if (Object.keys(y).length > 0) m.network = y;
    if (g) {
      if (n.sandbox?.filesystem?.allowManagedReadPathsOnly !== !0 && g.allowRead)
        w.allowRead = g.allowRead;
    }
    if (Object.keys(w).length > 0) m.filesystem = w;
    if (p) {
      let v = (p.files ?? []).map((S) =>
          S.mode === "deny"
            ? { path: S.path, mode: "deny" }
            : { path: S.path, mode: "mask", injectHosts: [] },
        ),
        A = (p.envVars ?? [])
          .filter((S) => S.mode === "deny")
          .map((S) => ({ name: S.name, mode: "deny" })),
        _ = { ...(v.length > 0 && { files: v }), ...(A.length > 0 && { envVars: A }) };
      if (p.sigv4) {
        let S = {};
        for (let O of ["streaming", "presigned", "sigv4a"])
          if (p.sigv4[O] === "deny") S[O] = "deny";
        _.sigv4 = S;
      }
      {
        let S = no(p.awsPairs ?? [], []);
        if (S.length > 0) _.awsPairs = S;
      }
      if (Object.keys(_).length > 0) m.credentials = _;
    }
    if ((Jx(m, rs(e)), Object.keys(m).length > 0)) a.sandbox = m;
  }
  if (r) {
    for (let g of HW()) {
      let p = Cu(e, g.path);
      if (pxd().has(g.path.join(".")) && Ier(g, Cu(r, g.path)) && Ier(g, p)) bS(a, g.path, p);
    }
    let u = r.disabledMcpjsonServers;
    if (Array.isArray(u) && u.length > 0 && u.every((g) => typeof g === "string"))
      a.disabledMcpjsonServers = u;
  }
  return a;
}
function no(e, n) {
  let o = iAt,
    r = new Set(n.flatMap(Rt));
  return C(e.flatMap(Rt))
    .filter((a) => o.includes(a) && !r.has(a))
    .map((a, l) => ({ accessKeyIdVar: a, secretAccessKeyVar: `${ios}${l + 1}_` }));
}
function Rt(e) {
  if (!k(e)) return [];
  return [e.accessKeyIdVar, e.secretAccessKeyVar, e.sessionTokenVar].filter(
    (n) => typeof n === "string",
  );
}
var XUd = new Set([
  ...[...Hpo].filter((e) => e !== "ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION"),
  ...Xer,
  "CLAUDE_CODE_AUTO_MODE_MODEL",
  "CLAUDE_CODE_BG_CLASSIFIER_MODEL",
  "CLAUDE_CODE_SUBAGENT_MODEL_FORCE",
]);
function JUd(e, n) {
  if (!n || !e) return null;
  let o = {};
  if (e.model !== void 0) o.model = e.model;
  if (e.availableModels !== void 0) o.availableModels = e.availableModels;
  if (
    e.availableModelsMatch === "exact" ||
    (e.availableModelsMatch !== void 0 && e.availableModels !== void 0)
  )
    o.availableModelsMatch = e.availableModelsMatch;
  if (e.enforceAvailableModels !== void 0) o.enforceAvailableModels = e.enforceAvailableModels;
  if (e.deniedModels !== void 0 && e.deniedModels.length > 0) o.deniedModels = e.deniedModels;
  if (e.fallbackModel !== void 0) o.fallbackModel = e.fallbackModel;
  if (e.modelPicker !== void 0) o.modelPicker = e.modelPicker;
  return Object.keys(o).length > 0 ? o : null;
}
function QUd(e) {
  let n = [];
  for (let o of e?.deniedModels ?? []) {
    let { warning: r } = VQo(o);
    if (r !== void 0)
      n.push({
        file: "managed settings",
        path: "deniedModels",
        message: r,
        severity: "warning",
        statusOnly: !0,
      });
  }
  return n;
}
function ZUd(e) {
  if (e?.availableModelsMatch !== "exact") return [];
  let n = e.availableModels ?? [];
  return n.flatMap((o) => {
    let r = Wn(o, n);
    return r === void 0
      ? []
      : [
          {
            file: "managed settings",
            path: "availableModels",
            message: r,
            severity: "warning",
            statusOnly: !0,
          },
        ];
  });
}
function _t(e, n) {
  let o = e.deniedModels;
  if ((Object.assign(e, n), o !== void 0 && n.deniedModels !== void 0))
    e.deniedModels = C([...o, ...n.deniedModels]);
}
function kdi(e, n = !1) {
  if (
    (delete e.model, delete e.fallbackModel, delete e.modelPicker, delete e.modelOverrides, e.env)
  ) {
    let o = {};
    for (let [r, a] of Object.entries(e.env)) {
      let l = r.toUpperCase();
      if (!XUd.has(l) || (n && l === Wss)) o[r] = a;
    }
    e.env = o;
  }
}
function T1a(e) {
  let n = e.store.policy.pairedModelOverrides;
  if (n !== void 0) return n.value;
  try {
    nWt("policySettings", e);
  } catch {}
  return e.store.policy.pairedModelOverrides?.value;
}
function A1a(e) {
  if (e.store.policy.deniedModelsOverrides === void 0)
    try {
      nWt("policySettings", e);
    } catch {}
  return e.store.policy.deniedModelsOverrides?.value;
}
function C1a(e) {
  if (!e.hostManagedProvider || IQo(e).some((n) => n.modelPricing !== void 0)) return;
  return mNn(e).settings?.modelPricing;
}
function R1a(e) {
  let n = e.store.policy.hostToolSearchEnv;
  if (n !== void 0) return n.value;
  let o;
  if (e.hostManagedProvider) {
    let r = mNn(e).settings?.env ?? {};
    for (let [a, l] of Object.entries(r)) {
      if (a === "ENABLE_TOOL_SEARCH") {
        o = l;
        break;
      }
      if (o === void 0 && a.toUpperCase() === "ENABLE_TOOL_SEARCH") o = l;
    }
  }
  return ((e.store.policy.hostToolSearchEnv = { value: o }), o);
}
function IQo(e) {
  let n = e.store.policy.allTiers;
  if (n !== void 0) return n;
  let o = hs(e);
  return ((e.store.policy.allTiers = o), o);
}
function Eoe(e) {
  return e === "helper" || e === "plist" || e === "hklm" || e === "file";
}
function ne() {
  return E() === "macos" ? "plist" : "hklm";
}
function x1a(e) {
  let n = Mct(e);
  return {
    forceLoginMethod: n?.forceLoginMethod,
    forceLoginGatewayUrl: n?.forceLoginGatewayUrl,
    gatewayInternalNetworks: n?.gatewayInternalNetworks,
  };
}
function vdi(e) {
  let n = k6(e);
  if (n.composes === "tier") return "helper";
  let o = lU(e);
  if (n.composes === "remoteSlot" || o.present.remote) return "remote";
  if (o.present.mdm) return ne();
  if (o.present.file) return "file";
  if (o.parentSlice || o.hostModelOverlay) return "parent";
  let r = e.hkcu?.();
  return r && Object.keys(r.settings).length > 0 ? "hkcu" : null;
}
function P1a(e) {
  let n = k6(e),
    o = n.composes === "none" ? null : n.mergedOver,
    r = lU(e),
    a = [];
  if (n.composes === "tier") a.push("helper");
  if (n.composes === "remoteSlot" || r.present.remote) a.push("remote");
  if (r.present.mdm) a.push(ne());
  if (r.present.file) a.push("file");
  let l = Edi(e) ?? [],
    [c, ...d] = a,
    u = d.filter((p) => p !== o && !l.includes(p)),
    g = e.hkcu?.();
  if (g && Object.keys(g.settings).length > 0 && (c || r.parentSlice)) u.push("hkcu");
  return u;
}
function O1a(e) {
  let n = lU(e),
    o = [];
  if (n.present.remote) o.push("remote");
  if (n.present.mdm) o.push(ne());
  if (n.present.file) o.push("file");
  if (n.parentSlice || n.hostFeatureOverlay || n.hostModelOverlay) o.push("parent");
  if (!n.admin && !n.parentSlice) {
    let r = e.hkcu?.();
    if (r && Object.keys(r.settings).length > 0) o.push("hkcu");
  }
  return {
    sources: fin(e) ? C(o.map((r) => (r === "file" ? "parent" : r))) : o,
    behavior: n.mode === "merge" ? "merge" : "first-wins",
  };
}
function I1a(e) {
  if (k6(e).composes === "tier") return !0;
  let { admin: n, parentSlice: o } = lU(e);
  return n !== null || o !== null;
}
function lU(e, n = l_e(e)) {
  let o = [],
    { settings: r, servedSnapshot: a } = n;
  o.push(...n.errors);
  let l = k6(e),
    c = to(l, r),
    d = we(e),
    u = d.settings;
  o.push(...d.errors);
  let g = je(u),
    p = e.file?.() ?? a_e(e),
    m = p.settings;
  o.push(...p.errors);
  let y = je(m),
    w = Dae(d),
    v = Dae(p),
    A = v && p.heldOnly === !0,
    _ =
      (e.policyOnlyServerTier?.() === "unconfirmed" || e.remoteHeldOutsideOrgPin?.() === !0) &&
      ((w && e.mdm?.().userWritable !== !0) || v),
    S = _ && c && e.remoteHeldOutsideOrgPin?.() !== !0 ? us(c) : c,
    O = !_ && (l.composes === "remoteSlot" ? S !== null : Dae(n)),
    T = dn(S, O),
    M = dn(g, w),
    L = p.onlyHeldContent ? ro : dn(y, v),
    N = !_ && S !== null && T >= Math.max(M, L),
    h = g !== null && M >= L,
    I = [
      [_ ? null : r, N],
      [u, h],
      [m, y !== null],
    ],
    j = (
      l.composes === "remoteSlot"
        ? l.helper
        : I.find(
            ([R, H]) => R !== null && (R === r && a ? H : R.managedSourcesBehavior !== void 0 || H),
          )?.[0]
    )?.managedSourcesBehavior,
    x = _ ? S : null,
    X = S !== null && !N,
    Y = X ? null : j === "merge" && S !== null && xQo.isOn ? is(S, e, o) : S,
    ve = g !== null && !h && Y === null,
    V = ve ? null : g,
    Q = [],
    wo = [
      [X, "remote", S],
      [ve, ne(), g],
    ];
  for (let [R, H, G] of wo) {
    if (!R || G === null) continue;
    if ((Q.push([G, H]), !ZTt(G) || G === x)) continue;
    let ae = H === "remote" && w ? ne() : "file";
    o.push({
      file: Ict[H],
      path: Object.keys(G).find((ge) => !WNn.includes(ge)) ?? "",
      message: `${Ict[H]} holds only values that could not be applied as written, so ${Ict[ae]} supplies the managed settings while that fail-closed reading still binds beside it (the most restrictive value of each such key applies), until it is fixed.`,
      severity: "warning",
      statusOnly: !0,
    });
  }
  let { settings: ke, errors: vo } = mNn(e);
  o.push(...vo);
  let kn = _di(e);
  o.push(...(kn?.errors ?? []));
  let Z = kn?.settings ?? ke,
    Ae = Y !== null && a && l.composes !== "remoteSlot",
    On = !(Y !== null && O && !Ae) && !(V !== null && w),
    He = On && (!v || A),
    ue = He && A,
    z =
      ue && Z && y
        ? hn(
            y,
            be.filter((R) => Z[R] !== void 0),
          )
        : y,
    En = (w ? V : null) ?? (v ? y : null),
    ko = Z !== null && (En === null || nCd(En) || ue),
    B = [
      cs(Y, a && l.composes !== "remoteSlot", [
        V,
        z && hn(z, p.heldAllowLists ?? []),
        ...(ko ? [ql(Z, be)] : []),
      ]),
      V,
      z,
      ...Q.map(([R]) => R),
    ].filter((R) => R !== null),
    Oo = [
      ...(Y !== null ? ["remote"] : []),
      ...(V !== null ? [ne()] : []),
      ...(y !== null ? ["file"] : []),
      ...Q.map(([, R]) => R),
    ],
    Pn = (R) => B.some((H) => H !== z && H[R] !== void 0),
    xe = z !== null && p.onlyHeldContent === !0 && On && j !== "merge" && B[0] !== z,
    Ue = Y !== null && e.policyOnlyServerTier?.() !== void 0,
    { admin: ce, merged: Re } = $e(
      xe ? B.filter((R) => R !== z) : B,
      j,
      Ae,
      xe ? B.length - 2 : Q.length,
      Ue,
    ),
    Mn = (R) =>
      tUe({ slot: R, adminTiers: B }) ||
      (Z?.allowManagedMcpServersOnly === !0 && R?.allowManagedMcpServersOnly !== !1),
    An = (R, H) =>
      Re
        ? Pn(R)
        : (B[0] !== z && B[0]?.[R] !== void 0) || (R === "allowedMcpServers" && Pn(R) && Mn(H)),
    fe =
      ce && z && xe
        ? $e(
            [
              ce,
              hn(
                z,
                vn.filter((R) => An(R, ce)),
              ),
            ],
            "merge",
            !1,
            0,
          ).admin
        : ce && x && !Re
          ? $e([ce, x], "merge", !1, 0).admin
          : ce;
  if (Ue && fe !== null) {
    let { kept: R } = ho(e);
    for (let H of rCd) {
      let G = Cu(R, H),
        ae = Cu(fe, H),
        ge = SNn.some((Te) => Te === H[0]) && Cu(B[0], H) !== void 0;
      if (G !== void 0 && !ge)
        bS(
          fe,
          H,
          oBd.includes(H.join(".")) && Array.isArray(G) && Array.isArray(ae) ? C([...ae, ...G]) : G,
        );
    }
  }
  let Oe = fe === null ? [n, d, p].find(oWt) : void 0,
    ee = fe ?? (Oe ? {} : null),
    Ve = {
      remote: Y !== null || Oe === n,
      mdm: V !== null || Oe === d,
      file: y !== null || Oe === p,
    },
    Rn = [];
  if (Re) {
    let R = Ve.remote ? "remote" : Ve.mdm ? ne() : "file",
      H = [
        [V, ne()],
        [z, "file"],
      ];
    for (let [G, ae] of H) {
      if (G === null || G === B[0] || (Ae && G === B[1])) continue;
      let ge = rfo.filter((Be) =>
          Object.values(G[Be] ?? {}).some((Tn) => Tn !== void 0 && Tn !== null),
        ),
        [Te] = ge;
      if (Te === void 0) continue;
      Rn.push(ae),
        o.push({
          file: Ict[ae],
          path: Te,
          message: `${ge.map((Be) => `"${Be}"`).join(" and ")} in ${Ict[ae]} ignored: policy helper configuration is read from the highest managed settings source only (${Ict[R]} here), even with managedSourcesBehavior "merge". Configure the helper in that source instead.`,
          severity: "warning",
          statusOnly: !0,
        });
    }
  }
  let We = (R) => R !== null && (R === B[0] || Object.keys(hn(R, sCd)).length > 0),
    Eo = { remote: We(Y), mdm: We(V), file: We(z) },
    Ee = {
      allowManagedPermissionRulesOnly:
        B.some((R) => R.allowManagedPermissionRulesOnly === !0) || void 0,
      forceLoginOrgUUID: ee?.forceLoginOrgUUID,
      ...ql(ee ?? {}, be),
      hooks: ee?.hooks,
      enabledPlugins: ee?.enabledPlugins,
      allowedMcpServers: Mn(ee) ? SVe({ slot: ee, adminTiers: B }) : ee?.allowedMcpServers,
      sandbox: {
        network: {
          allowManagedDomainsOnly:
            B.some((R) => R.sandbox?.network?.allowManagedDomainsOnly === !0) || void 0,
        },
        filesystem: {
          allowManagedReadPathsOnly:
            B.some((R) => R.sandbox?.filesystem?.allowManagedReadPathsOnly === !0) || void 0,
        },
      },
    },
    Je = !fin(e) && qUd(fe, He),
    _e = ue && Z ? Ct(Z, Ee) : Z,
    _n =
      Je && Z && !ue
        ? be.filter(
            (R) =>
              Z[R] !== void 0 &&
              p.heldAllowLists?.includes(R) === !0 &&
              wm(Ee[R], y?.[R]) &&
              !An(R, ee),
          )
        : [],
    Ke =
      (_e || eo(e.parentManaged) || kVe(e.parentManaged ?? {})) && Je
        ? ue
          ? OQo(
              _e ?? {},
              {
                ...Ee,
                allowManagedPermissionRulesOnly: !0,
                sandbox: {
                  network: { allowManagedDomainsOnly: !0 },
                  filesystem: { allowManagedReadPathsOnly: !0 },
                },
              },
              e.parentManaged,
              e.parentOrganizationSettings?.own,
            )
          : OQo(_e ?? {}, hn(Ee, _n), e.parentManaged, e.parentOrganizationSettings?.own)
        : null,
    Ce = Ke && Object.keys(Ke).length > 0 ? Ke : null,
    Cn =
      Ce &&
      !ee &&
      Object.entries(Ce).every(
        ([R, H]) => ss.has(R) && e.parentOrganizationSettings?.own[R] !== H,
      ) &&
      Object.keys(e.hkcu?.().settings ?? {}).length > 0
        ? Ce
        : null,
    Po = Cn ? null : Ce,
    Mo = JUd(Z === ke ? _e : ue && ke ? Ct(ke, Ee) : ke, e.hostManagedProvider);
  return {
    tiers: B,
    tierSources: Oo,
    admin: ee,
    parentSlice: Po,
    hostFeatureOverlay: Cn,
    hostModelOverlay: Mo,
    errors: o,
    present: Ve,
    mode: j,
    merged: Re,
    composed: Eo,
    snapshotFirst: Ae,
    parentNeverShutOut: He,
    shadowedHelperSources: Rn,
    parentIncluded: Je,
    heldEmpty: Oe !== void 0,
    fileNotHeld: p.settingsNotHeld,
    heldInTheHostsPlace: _n,
    policyOnlyLeads: Ue,
  };
}
function $e(e, n, o, r, a = !1) {
  let l = e[0];
  if (!l) return { admin: null, merged: !1 };
  let { managedSourcesBehavior: c, ...d } = l,
    u = n === "merge" && e.length >= 2;
  if (!u && r === 0 && !a) return { admin: c === void 0 ? l : d, merged: !1 };
  let g = e.slice(u || a ? 1 : e.length - r).map((m, y) => {
    let w = u && o && y === 0,
      v = w ? { ...m } : hn(m, sCd);
    if (!w) {
      for (let _ of YUd) if (Cu(v, _) !== void 0) bS(v, _, void 0);
    }
    let A = Cu(v.sandbox, ["enabledPlatforms"]);
    if (Array.isArray(A) && A.includes(E())) bS(v, ["sandbox", "enabledPlatforms"], void 0);
    else if (A !== void 0) delete v.sandbox;
    return v;
  });
  if (!u) return (Tt(d, [l, ...g]), { admin: d, merged: !1 });
  let p = {};
  for (let m of [...g].reverse()) Jx(p, m, pn);
  return (Jx(p, d, o ? fs : pn), Tt(p, [l, ...g]), as(p, [l, ...g], o), { admin: p, merged: !0 });
}
var rfo = ["policyHelper", "policyHelpers"],
  Ict = {
    remote: "server-managed settings",
    plist: "the managed preferences plist",
    hklm: "the HKLM policy key",
    file: "managed-settings.json",
  };
function sfo(e) {
  return Object.keys(e).some((n) => !WNn.includes(n));
}
function ZTt(e) {
  return Object.entries(e).some(([n, o]) => !WNn.includes(n) && !xos(o));
}
function je(e) {
  return e && sfo(e) ? e : null;
}
function is(e, n, o) {
  let r = e.extraKnownMarketplaces;
  if (r === void 0) return e;
  let a = dt(e, afo(n));
  if (a.length === 0) return e;
  for (let { name: c, pluginIds: d } of a) {
    let u = nt(c),
      g = d.map((y) => nt(y)).join(", "),
      [p, m] = d.length === 1 ? [`its plugin ${g}`, g] : [`its plugins ${g}`, "each of them"];
    o.push({
      file: Ict.remote,
      path: "extraKnownMarketplaces",
      message: `Server-managed settings declare the marketplace ${u}, but this computer\u2019s managed settings use ${p}, so ${u} keeps this computer\u2019s source. Your admin can move it by adding ${m} to prependPlugins or appendPlugins in server-managed settings, or by enabling ${m} there and declaring ${u} with a git, GitHub, URL, npm, or settings source.`,
      severity: "warning",
      statusOnly: !0,
    });
  }
  let l = new Set(a.map(({ name: c }) => c));
  return { ...e, extraKnownMarketplaces: Hs(r, (c, d) => l.has(d)) };
}
function to(e, n) {
  return e.composes === "remoteSlot" ? e.helper : je(n);
}
function Dae(e) {
  return e.settings !== null && ZTt(e.settings) && !e.onlySubstitutes;
}
function oo(e, n, o) {
  return Dae({ settings: n }) && !o.some((r) => r.onlySubstitutes) ? mt(e) : e;
}
var ro = 0;
function dn(e, n) {
  if (e === null) return -1;
  if (n) return 2;
  return ZTt(e) ? 1 : ro;
}
function oCd(e, n) {
  return (
    Object.entries(e).some(([o, r]) => r !== null && !Jt(o, r) && !WNn.includes(o)) ||
    (n !== null && sfo(n))
  );
}
function oWt(e) {
  return e.documentHasPolicyContent ?? (e.settings !== null && sfo(e.settings));
}
function DY(e) {
  return e.loadState ?? (e.settings !== null ? "loaded" : "absent");
}
function UXe(e, n) {
  if (e === "didNotLoad" || n === "didNotLoad") return "didNotLoad";
  return e === "loaded" || n === "loaded" ? "loaded" : "absent";
}
function gNn(e) {
  return e.userWritable !== !0 && (oWt(e) || e.loadState === "didNotLoad");
}
function as(e, n, o) {
  let r = n.findIndex((l) => l.availableModels !== void 0),
    a = n.findIndex((l) => l.modelOverrides !== void 0);
  if (a !== -1 && (r === -1 || a <= r || (o && r === 0)))
    e.modelOverrides = { ...n[a].modelOverrides };
  else delete e.modelOverrides;
}
var so = [
    "allowedMcpServers",
    "availableModels",
    "strictKnownMarketplaces",
    "allowedChannelPlugins",
    "allowedProviders",
  ],
  ls = ["awsPairs", "ripgrep"];
function io(e, n, o) {
  if (n === void 0) return e;
  if (Array.isArray(n)) return o === "awsPairs" && Array.isArray(e) ? [...n, ...no(e, n)] : [...n];
  if (!k(n)) return n;
  return qn(n, (r) => (Array.isArray(r) ? [...r] : r));
}
var vn = [
    "allowedMcpServers",
    "availableModels",
    "strictKnownMarketplaces",
    "allowedChannelPlugins",
    "allowedProviders",
    "allowedMarketplaces",
    "allowedHttpHookUrls",
    "httpHookAllowedEnvVars",
  ],
  be = ["allowedMcpServers", "availableModels", "strictKnownMarketplaces", "allowedProviders"],
  ao = [
    ["allowManagedMcpServersOnly", "allowedMcpServers"],
    ["enforceAvailableModels", "availableModels"],
  ];
function Ct(e, n) {
  return hn(
    e,
    ao.filter(([, o]) => e[o] === void 0 && n[o] === void 0).map(([o]) => o),
  );
}
var ds = [
  ...ao.map(([e]) => e),
  "allowManagedPermissionRulesOnly",
  "allowManagedHooksOnly",
  "pluginConfigs",
  "disableAllHooks",
  "allowedHttpHookUrls",
  "httpHookAllowedEnvVars",
  "strictPluginOnlyCustomization",
  "sandbox.network.allowManagedDomainsOnly",
  "sandbox.filesystem.allowManagedReadPathsOnly",
  "sandbox.enabled",
];
function us(e) {
  return je(
    OQo(hn(e, ds), {
      ...Object.fromEntries(be.map((n) => [n, []])),
      forceLoginOrgUUID: [],
      allowManagedPermissionRulesOnly: !0,
      sandbox: {
        network: { allowManagedDomainsOnly: !0 },
        filesystem: { allowManagedReadPathsOnly: !0 },
      },
    }),
  );
}
function cs(e, n, o) {
  if (e === null || !n) return e;
  let r = vn.filter((a) => o.some((l) => l?.[a] !== void 0));
  return r.length === 0 ? e : hn(e, r);
}
function pn(e, n, o) {
  if (o !== void 0 && (so.includes(o) || ls.includes(o))) return io(e, n, o);
  return lo(e, n, o);
}
function fs(e, n, o) {
  if (o !== void 0 && so.includes(o)) return io(e, n, o);
  if ((o === "deny" || o === "ask") && Array.isArray(e) && Array.isArray(n) && nTe())
    return [...e, ...n];
  return lo(e, n, o);
}
function lo(e, n, o) {
  if (Array.isArray(e) && Array.isArray(n) && o !== "fallbackModel") return C([...n, ...e]);
  return LY(e, n, o);
}
function Tt(e, n) {
  let o = n[0],
    r = e;
  for (let a of HW()) {
    let { path: l, restrictive: c } = a,
      d = k_e(c),
      u = Math.min(...n.map((g) => d.indexOf(hfe(a, g))).filter((g) => g !== -1));
    if (Number.isFinite(u)) bS(r, l, d[u]);
    else if (Cu(o, l) === void 0 && Cu(e, l) !== void 0) bS(r, l, void 0);
  }
  if (e.strictPluginOnlyCustomization !== !0) {
    let a = C(
      n.flatMap((l) =>
        Array.isArray(l.strictPluginOnlyCustomization) ? l.strictPluginOnlyCustomization : [],
      ),
    );
    if (a.length > 0) e.strictPluginOnlyCustomization = a;
    else if (o?.strictPluginOnlyCustomization === void 0) delete e.strictPluginOnlyCustomization;
  }
}
function Edi(e) {
  let n = e.store.policy.mergedSources;
  if (n !== void 0) return n.value;
  let o = gs(e);
  return ((e.store.policy.mergedSources = { value: o }), o);
}
function gs(e) {
  if (k6(e).composes === "tier") return null;
  let { merged: n, composed: o } = lU(e);
  if (!n) return null;
  let r = [];
  if (o.remote) r.push("remote");
  if (o.mdm) r.push(ne());
  if (o.file) r.push("file");
  return r;
}
function k6(e) {
  let n = e.helper?.() ?? null;
  if (!n) return { composes: "none" };
  let o = e.helperArmedFromRemote?.() === !1 ? "tier" : "remoteSlot";
  if (e.helperMergesOutput?.() !== !0) return { composes: o, helper: n, mergedOver: null };
  if (!e.store.policy.mergedHelper) {
    let { base: r, mergedOver: a } =
      o === "remoteSlot" ? { base: l_e(e).settings, mergedOver: "remote" } : uo(e);
    e.store.policy.mergedHelper = {
      helper: eBd(r, n),
      mergedOver: Object.keys(co(r)).length > 0 ? a : null,
    };
  }
  return { composes: o, ...e.store.policy.mergedHelper };
}
function uo(e) {
  let n = we(e);
  if (lU({ ...e, helper: void 0 }).present.mdm)
    return { base: n.settings, mergedOver: ne(), errors: n.errors };
  let o = e.file?.() ?? a_e(e);
  return { base: o.settings, mergedOver: "file", errors: [...n.errors, ...o.errors] };
}
function co(e) {
  return hn(e ?? {}, rfo);
}
function ps(e, n) {
  let o = new Map();
  for (let [a, l] of Object.entries(n)) {
    let c = a.toUpperCase();
    if (!o.has(c)) o.set(c, l);
  }
  let r = {};
  for (let [a, l] of Object.entries(e)) r[a] = o.get(a.toUpperCase()) ?? l;
  return Object.assign(r, n);
}
var ms = [
  "forceLoginOrgUUID",
  "gatewayInternalNetworks",
  "allowedHttpHookUrls",
  "httpHookAllowedEnvVars",
  "allowRead",
];
function ys(e, n, o) {
  let r = o !== void 0 && n !== void 0 && ms.includes(o) ? n : pn(e, n, o);
  return r === n && Array.isArray(r) ? [...r] : r;
}
function eBd(e, n) {
  let o = co(e),
    r = Jx({}, o, n, ys);
  if (o.env && n.env) r.env = ps(o.env, n.env);
  return r;
}
function M1a(e) {
  let n = k6(e);
  if (n.composes === "tier") return [n.helper];
  let {
      tiers: o,
      tierSources: r,
      present: a,
      merged: l,
      snapshotFirst: c,
      policyOnlyLeads: d,
    } = lU(e),
    u = o.filter((g, p) => (r[p] === "file" ? a.file : r[p] !== "remote" && a.mdm));
  if (l) return u;
  if (d) {
    let g = Mct(e);
    return g === null ? [] : [g];
  }
  if (a.remote && !c) return [];
  return u.slice(0, 1);
}
function D1a(e) {
  let n = e.mdm?.().userWritable === !0,
    o = k6(e);
  if (o.composes === "tier" && !mo(e)) return [o.helper];
  let { tiers: r, tierSources: a } = lU(e),
    l = { remoteVerified: !1, mdmUserWritable: n };
  return r.filter((c, d) => mn(a[d], l));
}
function Tdi(e, n, o) {
  if (n === null || n[o] !== void 0) return;
  return Rdi({ ...e, helper: void 0 }, !1).find((r) => r[o] !== void 0)?.[o];
}
function MQo(e) {
  return [
    ...(e.mdm?.().userWritable === !0 ? [] : we(e).errors.filter((n) => n.userWritable !== !0)),
    ...(e.file?.() ?? a_e(e)).errors,
  ];
}
function L1a(e) {
  if (e.mdm?.().userWritable !== !0) {
    let n = we(e);
    if (Dae(n) && n.settings?.managedSourcesBehavior !== "merge")
      return n.errors.filter((o) => o.userWritable !== !0);
  }
  return MQo(e);
}
function Adi(e) {
  if (
    k6(e).composes === "tier" &&
    e.helperArmedFromUserWritableBase?.() === !1 &&
    e.helperMergesOutput?.() !== !0
  )
    return !1;
  return tBd(e) || Cdi(e);
}
function tBd(e) {
  let n = we(e);
  return (
    (e.mdm?.().userWritable !== !0 && n.loadState === "didNotLoad") ||
    n.errors.some((o) => o.errorClass === "unreadable" && o.userWritable !== !0)
  );
}
function Cdi(e) {
  return DY(e.file?.() ?? a_e(e)) === "didNotLoad";
}
function hs(e) {
  let n = k6(e);
  if (n.composes === "tier") return [n.helper];
  let { tiers: o, parentSlice: r } = lU(e);
  return r ? [...o, r] : o;
}
function H1a(e) {
  let n = e.store.policy.adminTiers;
  if (n !== void 0) return n;
  let o = k6(e),
    r = o.composes === "tier" ? [o.helper] : lU(e).tiers;
  return ((e.store.policy.adminTiers = r), r);
}
function Rdi(e, n) {
  let o = e.mdm?.().userWritable === !0,
    r = k6(e);
  if (r.composes === "tier")
    return e.helperArmedFromUserWritableBase?.() !== !1 || (e.helperMergesOutput?.() === !0 && o)
      ? []
      : [r.helper];
  let {
      tiers: a,
      tierSources: l,
      parentSlice: c,
      parentNeverShutOut: d,
      merged: u,
      snapshotFirst: g,
      fileNotHeld: p,
    } = lU(e),
    m = { remoteVerified: n, mdmUserWritable: o },
    y = a.flatMap((w, v) => {
      let A = l[v];
      if (!mn(A, m)) return [];
      return A === "file" && p !== void 0 ? [p] : [w];
    });
  if (c !== null && !d && mn(l[u && g ? 1 : 0], m)) y.push(c);
  return y;
}
function mn(e, { remoteVerified: n, mdmUserWritable: o }) {
  switch (e) {
    case "remote":
      return n;
    case "plist":
    case "hklm":
      return !o;
    case "file":
      return !0;
    case void 0:
      return !1;
  }
}
function N1a(e) {
  if (k6(e).composes === "tier") return [];
  let { tiers: n, tierSources: o } = lU(e);
  return fo(n, o, nWt("policySettings", e) ?? {});
}
function fo(e, n, o) {
  let r = { slot: o, adminTiers: e };
  return e.flatMap((a, l) => {
    let c = n[l],
      d = Kn(a, r);
    return c !== void 0 && d.length > 0 ? [{ source: c, keys: d }] : [];
  });
}
function F1a(e) {
  if (k6(e).composes === "tier") return !1;
  return lU(e).parentIncluded;
}
function $1a(e) {
  if (fin(e)) return !0;
  if (Object.keys(e.parentManaged ?? {}).length === 0) return;
  if (k6(e).composes === "tier") return !1;
  let { parentIncluded: n, parentSlice: o, hostFeatureOverlay: r } = lU(e);
  if (!n) return !1;
  return o === null && r === null ? void 0 : !0;
}
function U1a(e) {
  let { tiers: n, admin: o, parentSlice: r } = lU({ ...e, helper: void 0 });
  if (n.some((a) => a.forceRemoteSettingsRefresh === !0)) return !0;
  if (!e.remote && OWa()) return !0;
  return !o && !r && e.hkcu?.().settings.forceRemoteSettingsRefresh === !0;
}
function B1a(e) {
  let n = e.store.policy.durableTiers;
  if (n !== void 0) return n;
  let o = Ss(e);
  return ((e.store.policy.durableTiers = o), o);
}
function Ss(e) {
  let n = k6(e);
  if (n.composes === "tier") return [n.helper];
  let { tiers: o, admin: r } = lU(e);
  if (!r) {
    let a = e.hkcu?.();
    if (a && Object.keys(a.settings).length > 0) return [a.settings];
  }
  return o;
}
function j1a(e) {
  let n = e.store.policy.adminAuthored;
  if (n !== void 0) return n.value;
  let o = go(e);
  return ((e.store.policy.adminAuthored = { value: o }), o);
}
function go(e) {
  let n = k6(e);
  if (n.composes === "tier") return n.helper;
  let { admin: o, parentSlice: r, snapshotFirst: a } = lU(e);
  if (a) return Mct(e);
  if (o) return o;
  if (r) return null;
  let l = e.hkcu?.();
  return l && Object.keys(l.settings).length > 0 ? l.settings : null;
}
var po = ["apiKeyHelper", "awsAuthRefresh", "awsCredentialExport", "gcpAuthRefresh"];
var yNn = [...po, "otelHeadersHelper", "proxyAuthHelper"],
  nBd = [
    "disableAllHooks",
    "enabledPlugins",
    "extraKnownMarketplaces",
    "agent",
    "allowedHttpHookUrls",
    "httpHookAllowedEnvVars",
    "autoMemoryDirectory",
    "modelOverrides",
    "allowedMcpServers",
    "skipWebFetchPreflight",
    "autoUploadSessions",
    "xaaIdp",
    "claudeMdExcludes",
    "enableAllProjectMcpServers",
    "enabledMcpjsonServers",
  ];
function bs(e, n, o) {
  let r = o.launchFolderKeysFrom?.(e) ?? "as_read";
  if (r === "as_read") return n;
  let a = nBd.filter((u) => n[u] !== void 0),
    l = { ...n };
  for (let u of a) delete l[u];
  let c =
    r === "none"
      ? []
      : HW().filter(
          (u) =>
            u.path[0] !== "sandbox" &&
            Cu(l, u.path) !== void 0 &&
            !k_e(u.restrictive).some((g) => g === hfe(u, l)),
        );
  if (a.length === 0 && c.length === 0) return n;
  for (let { path: u } of c) bS(l, u, void 0);
  let d = jn(
    MY(e, o) ?? e,
    c.map(({ path: u }) => u.join(".")),
  );
  if (d.length > 0)
    t(
      `Ignoring ${d.join(", ")} in ${e === "localSettings" ? ".claude/settings.local.json" : ".claude/settings.json"}: this session's host does not trust the folder, so that file can make these settings stricter, not looser. To use such a value, set it in user or managed settings.`,
      { level: "warn" },
    );
  if (a.length > 0) odi("keys");
  return l;
}
function Me(e, n, o) {
  return xdi(e, bs(e, n, o), o);
}
function xdi(e, n, o) {
  let r = yNn.some((d) => n[d] !== void 0);
  if (!r && e !== "policySettings") return n;
  let a = o.credentialHelperKeysFrom(e);
  if (a === "as_read") return n;
  if (a === "no_api_key_helper") {
    let { apiKeyHelper: d, ...u } = n;
    return u;
  }
  let l = e === "policySettings" && a === "machine_admin" ? ws(o) : {};
  if (!r && Object.keys(l).length === 0) return n;
  let c = { ...n };
  for (let d of yNn) delete c[d];
  return Object.assign(c, l);
}
function ws(e) {
  let n = Mct(e),
    o = {};
  for (let r of yNn) {
    let a = n?.[r];
    if (a !== void 0) o[r] = a;
  }
  return o;
}
function Mct(e) {
  let n = de(e),
    o = k6(n);
  return o.composes === "tier" ? o.helper : lU(n).admin;
}
function W1a(e) {
  return Mct({ ...e, helper: void 0 });
}
function G1a(e) {
  return Mct(e)?.forceLoginOrgUUID !== void 0 || ifo(e);
}
function ifo(e) {
  return Adi(de(e));
}
function de(e) {
  let n = e.helperArmedFromRemote?.() === !1 && e.helperArmedFromUserWritableBase?.() === !1;
  return {
    ...e,
    store: new DTe(),
    remote: () => null,
    helper: n ? e.helper : () => null,
    ...(e.mdm?.().userWritable === !0 && { mdm: () => ({ settings: {}, errors: [] }) }),
  };
}
function mo(e) {
  return (
    e.helperArmedFromUserWritableBase?.() !== !1 ||
    (e.helperMergesOutput?.() === !0 && e.mdm?.().userWritable === !0)
  );
}
function It(e, n) {
  if (n.store.policy.machineLoginPins === void 0) {
    let a = Mct(n);
    n.store.policy.machineLoginPins = {
      value: { forceLoginOrgUUID: a?.forceLoginOrgUUID, forceLoginMethod: a?.forceLoginMethod },
    };
  }
  let { forceLoginOrgUUID: o, forceLoginMethod: r } = n.store.policy.machineLoginPins.value;
  if (o !== void 0) e.forceLoginOrgUUID = o;
  if (r === "claudeai" || r === "console") e.forceLoginMethod = r;
}
function Pdi(e) {
  try {
    let n = e;
    if (n === void 0) return !0;
    if (n.length === 0) return !1;
    let o = E();
    return n.includes(o);
  } catch (n) {
    return (t(`Failed to check enabledPlatforms: ${n}`), !0);
  }
}
var yo = [
    "permissions.deny",
    "permissions.ask",
    "deniedModels",
    "blockedMarketplaces",
    ...GNn.map((e) => `autoMode.${e}`),
  ],
  rCd = [
    ["model"],
    ["fallbackModel"],
    ["advisorModel"],
    ["modelOverrides"],
    ["modelPricing"],
    ["modelPicker"],
    ["processWrapper"],
    ["sandbox", "credentials", "files"],
    ["sandbox", "credentials", "envVars"],
    ["sandbox", "credentials", "awsPairs"],
    ["availableModels"],
    ["requiredMinimumVersion"],
    ["requiredMaximumVersion"],
    ["strictKnownMarketplaces"],
    ["allowedMarketplaces"],
    ["allowedChannelPlugins"],
    ["permissions", "deny"],
    ["permissions", "ask"],
    ["deniedModels"],
    ["blockedMarketplaces"],
    ["disabledMcpjsonServers"],
    ["sandbox", "filesystem", "denyRead"],
    ["sandbox", "filesystem", "denyWrite"],
    ["sandbox", "network", "deniedDomains"],
    ...GNn.map((e) => ["autoMode", e]),
    ["sandbox", "filesystem", "allowRead"],
    ["hooks"],
    ["allowedHttpHookUrls"],
    ["httpHookAllowedEnvVars"],
    ["managedMcpServers"],
    ["extraKnownMarketplaces"],
    ["additionalMarketplaces"],
    ["enabledPlugins"],
    ["pluginConfigs"],
    ["pluginTrustMessage"],
    ["pluginSuggestionMarketplaces"],
    ["claudeMd"],
    ["cleanupPeriodDays"],
    ["desktopSessionCleanupPeriodDays"],
  ],
  oBd = [
    ...yo,
    "disabledMcpjsonServers",
    "sandbox.filesystem.denyRead",
    "sandbox.filesystem.denyWrite",
    "sandbox.network.deniedDomains",
  ];
function ho(e) {
  if (e.store.policy.machineBeneathPolicyOnly === void 0) {
    let n = Mct(e),
      o = n === null ? null : Xfo(n);
    if (o !== n)
      t(
        `Managed settings: Left out the "!" rules among this computer's ask and deny rules, under the organization's settings`,
        { level: "warn" },
      );
    let r = Pdi(Cu(o, ["sandbox", "enabledPlatforms"])),
      a = {};
    for (let l of rCd) {
      let c = r || l[0] !== "sandbox" || l[1] === "credentials" ? Cu(o, l) : void 0;
      if (c !== void 0) bS(a, l, c);
    }
    if (n === null && Object.keys(e.parentManaged ?? {}).length === 0) {
      let l = e.hkcu?.().settings;
      for (let c of hin) if (l?.[c] !== void 0) a[c] = l[c];
    }
    e.store.policy.machineBeneathPolicyOnly = { kept: a, env: Odi(e) };
  }
  return e.store.policy.machineBeneathPolicyOnly;
}
function Odi(e) {
  return X1a({ ...de(e), helper: () => null, hkcu: void 0, parentManaged: null }).settings?.env;
}
function z1a(e, n) {
  return Vns(e, n) !== void 0;
}
function K1a(e) {
  return Vns(e, null) !== void 0;
}
function Vns(e, n) {
  if (ifo(e)) return "other";
  let o = lU({ ...de(e), helper: () => null }).admin,
    r = o?.forceLoginOrgUUID,
    a = rfo.some((l) => Object.values(o?.[l] ?? {}).some((c) => c !== void 0 && c !== null));
  if (
    r === void 0
      ? o !== null
      : !(typeof r === "string" ? [r] : r).some((l) =>
          n === null ? l.length > 0 : l.toLowerCase() === n.toLowerCase(),
        )
  )
    return r === void 0 && !a ? "names_none" : "other";
  return a ? "other" : void 0;
}
function V1a(e, n) {
  let o = de(e),
    r = e.helperArmedFromUserWritableBase?.() === !1,
    a = n ? { ...o, remote: e.remote, helper: r ? e.helper : () => null } : o,
    l = k6(a);
  return l.composes === "tier" ? l.helper : lU(a).admin;
}
function afo(e) {
  let n = de(e),
    o = k6(n);
  if (o.composes === "tier") return [o.helper];
  return lU(n).tiers.filter((r) => r !== null);
}
function q1a(e) {
  let n = l_e(e);
  if (to(k6(e), n.settings) === null) return { settings: null, servedSnapshot: !1 };
  let { tiers: o, tierSources: r, snapshotFirst: a } = lU(e, n),
    l = r.indexOf("remote");
  return { settings: l === -1 ? null : (o[l] ?? null), servedSnapshot: a };
}
var sCd = [
  ...yNn,
  "forceLoginOrgUUID",
  "forceLoginMethod",
  "forceLoginGatewayUrl",
  "gatewayInternalNetworks",
  "allowNestedModelAccessUnderForceLogin",
  "parentSettingsBehavior",
  "env",
  "modelPicker",
  ...rfo,
  ...WNn,
  "modelCatalogUrl",
  "modelCatalogPublicKey",
];
function So(e) {
  return Dss.some((n) => e.startsWith(n)) || qer.includes(e);
}
function iCd(e, n, o, r = 0) {
  let a = new Map(),
    l = new Map(),
    c = !1;
  for (let [d, u] of e.entries()) {
    let g = new Set(),
      p = n?.[d] === !0;
    for (let [m, y] of Object.entries(u ?? {})) {
      let w = m.toUpperCase(),
        v = So(w);
      if (v && y.trim() === "") continue;
      if (v && c) continue;
      if (v && d > r && n?.[d] === !0) continue;
      let A = a.get(w);
      if (A !== void 0) {
        if (g.has(w)) l.set(m, y);
        else if (!l.has(m)) l.set(m, A);
        continue;
      }
      if (d > r && o?.[d]?.has(w)) continue;
      if ((l.set(m, y), g.add(w), a.set(w, y), v)) p = !0;
    }
    if (p) c = !0;
  }
  return Object.fromEntries(l);
}
var vs = "CLAUDE_CODE_DISABLE_ADMIN_ENV_UNION";
function Y1a(e, n) {
  let o = e.store.policy.adminTierEnvView;
  if (o !== void 0) return o[n];
  let r = IQo(e),
    a =
      s.CLAUDE_CODE_DISABLE_ADMIN_ENV_UNION === !0 && !lU(e).policyOnlyLeads
        ? (r[0]?.env ?? {})
        : iCd(r.map((c) => c.env)),
    l = {};
  for (let [c, d] of Object.entries(a)) {
    let u = c.toUpperCase();
    if (c === u || !(u in l)) l[u] = d;
  }
  return ((e.store.policy.adminTierEnvView = l), l[n]);
}
function Dt(e) {
  if (!e) return;
  let n = {};
  for (let [o, r] of Object.entries(e)) if (o.toUpperCase() !== vs) n[o] = r;
  return n;
}
function ks(e, n) {
  let o = Object.entries(e ?? {}),
    r = n ?? {};
  return o.length === Object.keys(r).length && o.every(([a, l]) => r[a] === l);
}
function Nt(e, n) {
  if (n === e.store.parentLeftOutReason) return;
  if (((e.store.parentLeftOutReason = n), n !== null))
    t(`--managed-settings left out of the policy tier: ${n}`, { level: "warn" });
}
function X1a(e) {
  let n = k6(e),
    o = (e.helperWarnings?.() ?? []).filter((h) => !QTt(h.path)),
    r = !fin(e) && Object.keys(e.parentManaged ?? {}).length > 0;
  if (n.composes === "tier") {
    Nt(
      e,
      r ? "a policy helper supplies that tier (parentSettingsBehavior does not apply to it)" : null,
    );
    let { helper: h } = n;
    e.store.lastPolicyEnvComposition = null;
    let I = mo(e),
      D = e.hostManagedProvider || I ? { ...h } : h;
    if (e.hostManagedProvider) kdi(D);
    if (I) It(D, e);
    (e.store.policy.pairedModelOverrides = {
      value: e.hostManagedProvider && h.availableModels !== void 0 ? h.modelOverrides : void 0,
    }),
      (e.store.policy.deniedModelsOverrides = {
        value: e.hostManagedProvider ? h.modelOverrides : void 0,
      });
    let j = (e.store.policy.helperBaseStatusNotices ??= [
      ...(e.helperMergesOutput?.() === !0 ? uo(e).errors.filter((x) => !x.statusOnly) : []),
      ...lU(e).errors.filter((x) => x.statusOnly),
    ]);
    return { settings: D, errors: [...j, ...o] };
  }
  let {
      tiers: a,
      tierSources: l,
      admin: c,
      parentSlice: d,
      hostFeatureOverlay: u,
      hostModelOverlay: g,
      errors: p,
      present: m,
      snapshotFirst: y,
      parentIncluded: w,
      heldInTheHostsPlace: v,
      policyOnlyLeads: A,
    } = lU(e),
    _ = null;
  if (r && !w)
    _ =
      "an administrator's managed settings apply and do not set parentSettingsBehavior to 'merge'";
  else if (r && !d && !u && !g)
    _ =
      "nothing shuts it out, yet none of its keys was kept (unreadable, no restriction, or already set by an administrator)";
  if ((Nt(e, _), p.push(...o), !c && !d)) {
    (e.store.lastPolicyEnvComposition = null),
      (e.store.policy.pairedModelOverrides = { value: void 0 }),
      (e.store.policy.deniedModelsOverrides = { value: void 0 });
    let h = e.hkcu?.();
    if (h && Object.keys(h.settings).length > 0) {
      let I = e.hostManagedProvider || u ? { ...h.settings, ...u } : h.settings;
      if (e.hostManagedProvider) {
        if ((kdi(I), g)) _t(I, g);
      }
      return { settings: I, errors: [...p, ...h.errors] };
    }
    if (g) return { settings: { ...g }, errors: [...p, ...(h?.errors ?? [])] };
    return { settings: null, errors: [...p, ...(h?.errors ?? [])] };
  }
  let S = Jx({}, d ?? {}, hn(c ?? {}, v), LY);
  if (d?.availableModelsMatch === "exact") S.availableModelsMatch = "exact";
  if (d?.allowManagedHooksOnly === !0) S.allowManagedHooksOnly = !0;
  if (d?.disableSkillShellExecution === !0) S.disableSkillShellExecution = !0;
  if (d?.disableWindowsBashCommandSplit === !0) S.disableWindowsBashCommandSplit = !0;
  for (let h of bn) if (d?.[h] === !0) S[h] = !0;
  for (let h of wn) if (d?.[h] === !1) S[h] = !1;
  if (a.some((h) => h.forceRemoteSettingsRefresh === !0)) S.forceRemoteSettingsRefresh = !0;
  if (l.includes("remote") || e.mdm?.().userWritable === !0) It(S, e);
  let O = s.CLAUDE_CODE_DISABLE_ADMIN_ENV_UNION === !0 && !A,
    T = S.env;
  if (!O) {
    let h = a;
    if (A) {
      let D = ho(e).env,
        j = new Set(
          Object.entries(D ?? {})
            .filter(([, V]) => V.trim() !== "")
            .map(([V]) => V.toUpperCase()),
        ),
        x = fCd(a[0]?.env ?? {}, D),
        X = Object.entries(a[0]?.env ?? {})
          .filter(([V]) => {
            let Q = V.toUpperCase();
            return !((uCd.includes(Q) && j.has(Q)) || x.dropped.includes(Q));
          })
          .concat(x.cleared.map((V) => [V, ""])),
        [Y, ve] = jl(X, ([V, Q]) => qer.includes(V.toUpperCase()) && ui(Q));
      h = [
        { ...a[0], env: Object.fromEntries(ve.some(([V]) => So(V.toUpperCase())) ? X : ve) },
        { env: { ...D, ...Object.fromEntries(Y) } },
      ];
    }
    let I = iCd(
      h.map((D) => D.env),
      h.map((D) => (D.otelHeadersHelper ?? "").trim() !== ""),
      h.map((D) => {
        let j = new Set();
        for (let x of po) {
          let X = D[x];
          if (typeof X === "string" && X.trim() !== "") for (let Y of Uxd[x]) j.add(Y);
        }
        return j.size > 0 ? j : void 0;
      }),
      y || A ? 1 : 0,
    );
    if (Object.keys(I).length > 0) S.env = I;
    else delete S.env;
  }
  if (S.env) {
    let h = Dt(S.env);
    if (h && Object.keys(h).length > 0) S.env = h;
    else delete S.env;
  }
  let M = qFn();
  if (e.hostManagedProvider) {
    if ((kdi(S, M), g)) _t(S, g);
  }
  let L = { env: Dt(T) };
  if (e.hostManagedProvider) kdi(L, M);
  let N = !O && !ks(S.env, L.env);
  (e.store.lastPolicyEnvComposition = {
    unionOptedOut: O,
    unionChangedEnv: N,
    remoteTierPresent: m.remote,
    mdmTierPresent: m.mdm,
    fileTierPresent: m.file,
    adminTierCount: a.length,
    tiersWithEnv: U(a, (h) => Object.keys(h.env ?? {}).length > 0),
  }),
    (e.store.policy.pairedModelOverrides = {
      value:
        e.hostManagedProvider &&
        c?.availableModels !== void 0 &&
        c.modelOverrides !== void 0 &&
        g?.availableModels === void 0
          ? c.modelOverrides
          : void 0,
    }),
    (e.store.policy.deniedModelsOverrides = {
      value: e.hostManagedProvider ? c?.modelOverrides : void 0,
    });
  for (let { source: h, keys: I } of fo(a, l, S)) {
    let [D] = I;
    if (D === void 0) continue;
    let j = Ict[h],
      x = I.length === 1;
    p.push({
      file: j,
      path: D,
      message: `${I.map((X) => `"${X}"`).join(" and ")} in ${j} ${x ? "is" : "are"} not applied: ${j} is not the managed settings source that applies for ${x ? "this key" : "these keys"} (/status lists the setting sources). Remove ${x ? "it" : "them"} from ${j}, or set ${x ? "it" : "them"} in the source that applies.`,
      severity: "warning",
      statusOnly: !0,
    });
  }
  return { settings: S, errors: p };
}
function DQo(
  e,
  n,
  { includeLegacyLocalSettings: o = !0, keepUnreadableFileSettings: r = !1 } = {},
) {
  if (e === "policySettings") return X1a(n).settings;
  let a = r ? gn : IY,
    l = MY(e, n),
    { settings: c } = l
      ? a(l, n.store, e === "flagSettings" ? n.flagExpectedContent : void 0)
      : { settings: null };
  if (e === "flagSettings") {
    let { settings: d } = hNn(n);
    if (d) return Jx(c || {}, d, LY);
  }
  if (e === "localSettings" && o) {
    let d = nUe(n);
    if (d) {
      let { settings: u } = a(d, n.store);
      if (u) return (n.onLegacyLocalSettingsRead?.("per_source"), Jx(u, c || {}, LY));
    }
  }
  return c;
}
function lfo(e, n) {
  let o = n.store.repoTierFreeze.tier(e);
  if (o !== void 0) return [...o.errors];
  let r = [],
    a = MY(e, n);
  if (a) r.push(...IY(a, n.store, e === "flagSettings" ? n.flagExpectedContent : void 0).errors);
  if (e === "flagSettings") r.push(...hNn(n).errors);
  if (e === "localSettings") {
    let l = nUe(n);
    if (l) r.push(...IY(l, n.store).errors);
  }
  return r;
}
function dfo(e, n) {
  return { ...e, ...n };
}
function LY(e, n, o) {
  if (o === "modelPicker" && n !== void 0) return bo(n);
  if (Array.isArray(e) && Array.isArray(n)) {
    if (o === "fallbackModel") return n;
    return C([...e, ...n]);
  }
  if ((o === "extraKnownMarketplaces" || o === "managedMcpServers") && k(e) && k(n))
    return dfo(e, n);
  return;
}
function bo(e) {
  if (!k(e)) return e;
  let n = e.options;
  return { ...e, ...(Array.isArray(n) && { options: n.map((o) => (k(o) ? { ...o } : o)) }) };
}
function rBd(e, n) {
  if (n) {
    if (n.availableModels !== void 0) e.availableModels = [...n.availableModels];
    if (n.enforceAvailableModels !== void 0) e.enforceAvailableModels = n.enforceAvailableModels;
    if (n.modelPicker !== void 0) e.modelPicker = bo(n.modelPicker);
  }
  let o = n?.deniedModels;
  if (o !== void 0) e.deniedModels = [...o];
  else delete e.deniedModels;
}
function Idi(e) {
  if (e.store.isLoadingFromDisk) return { settings: {}, errors: [] };
  let n = Date.now();
  J("info", "settings_load_started"), (e.store.isLoadingFromDisk = !0);
  try {
    let o = e.store.pluginBase,
      r = {};
    if (o) r = Jx(r, o, LY);
    r = { ...r, ...e.store.userBase };
    let a = [],
      l = new Set(),
      c = new Set(),
      d = (O) => {
        for (let T of O) {
          let M = `${T.file}:${T.path}:${T.message}`;
          if (!l.has(M)) l.add(M), a.push(T);
        }
      },
      u = [],
      g = [Jw()];
    if (E() === "wsl" && e.wslInherits?.()) g.push(s0);
    let p = new Set(g.map((O) => F(K(O, "managed-settings.json")))),
      m = new Set(g.map((O) => F(K(O, "managed-settings.d")))),
      y = (O) => {
        let T = F(O);
        return p.has(T) || m.has(le(T));
      },
      w = (O, T, M) => {
        if (M?.channelLabel !== !0 && y(O)) return;
        let L = T.sandbox?.filesystem?.allowRead?.length ?? 0,
          N = T.sandbox?.network?.allowedDomains?.length ?? 0;
        if (L > 0 || N > 0) u.push({ file: O, allowReadCount: L, allowedDomainsCount: N });
      },
      v = null;
    for (let O of nfo(e)) {
      if (O === "policySettings") {
        let { settings: L, errors: N } = X1a(e);
        if (((v = L), d(QUd(L)), d(ZUd(L)), L)) r = Jx(r, Me(O, L, e), LY);
        d(N);
        continue;
      }
      let T = e.store.repoTierFreeze.tier(O);
      if (T !== void 0) {
        let L = MY(O, e);
        if (L) c.add(F(L));
        if ((d([...T.errors]), T.settings)) r = Jx(r, T.settings, LY);
        continue;
      }
      if (O === "localSettings") {
        let L = nUe(e);
        if (L && !c.has(F(L))) {
          c.add(F(L));
          let { settings: N, errors: h } = gn(L, e.store);
          if ((d(h), N))
            e.onLegacyLocalSettingsRead?.("cascade"), w(L, N), (r = Jx(r, Me(O, N, e), LY));
        }
      }
      for (let L of KUd(O, e)) {
        let N;
        try {
          N = GD(re(), L).absentAt === void 0;
        } catch {
          N = !0;
        }
        if (N)
          d([VUd(L)]), t(`Settings file ${L} is not used: it is in a connector-downloads folder`);
      }
      let M = MY(O, e);
      if (M) {
        let L = F(M),
          N = O === "flagSettings" && e.flagExpectedContent !== void 0;
        if (!c.has(L) || N) {
          c.add(L);
          let { settings: h, errors: I } = gn(
            M,
            e.store,
            O === "flagSettings" ? e.flagExpectedContent : void 0,
          );
          if ((d(I), h)) {
            if (O === "flagSettings" && e.flagInlineJson === !0) w(NQo, h, { channelLabel: !0 });
            else w(M, h);
            r = Jx(r, Me(O, h, e), LY);
          }
        }
      }
      if (O === "flagSettings") {
        let { settings: L, errors: N } = hNn(e);
        if ((d(N), L))
          w("SDK inline settings", L, { channelLabel: !0 }), (r = Jx(r, Me(O, L, e), LY));
      }
    }
    rBd(r, v);
    let A = Tdi(e, v, "cleanupPeriodDays"),
      _ = r.cleanupPeriodDays ?? Z7,
      S = r.cleanupPeriodDays === void 0 && !nfo(e).includes("userSettings");
    if (A !== void 0 && !S && cNn(_, A) !== _) r.cleanupPeriodDays = A;
    if (u.length > 0) {
      let O = IQo(e),
        T = (M, L, N, h, I) => ({
          file: M,
          path: L,
          severity: "warning",
          statusOnly: !0,
          message: `${L} is ignored \u2014 managed settings set ${N}, so only ${h} from managed settings are honored. The ${I === 1 ? "entry" : `${I} entries`} in ${M} will NOT apply (see https://code.claude.com/docs/en/settings#sandbox-settings).`,
        });
      if (O.some((M) => M.sandbox?.filesystem?.allowManagedReadPathsOnly === !0)) {
        for (let M of u)
          if (M.allowReadCount > 0)
            d([
              T(
                M.file,
                "sandbox.filesystem.allowRead",
                "allowManagedReadPathsOnly",
                "allowRead paths",
                M.allowReadCount,
              ),
            ]);
      }
      if (O.some((M) => M.sandbox?.network?.allowManagedDomainsOnly === !0)) {
        for (let M of u)
          if (M.allowedDomainsCount > 0)
            d([
              T(
                M.file,
                "sandbox.network.allowedDomains",
                "allowManagedDomainsOnly",
                "allowed domains (and WebFetch domain rules)",
                M.allowedDomainsCount,
              ),
            ]);
      }
    }
    return (
      J("info", "settings_load_completed", {
        duration_ms: Date.now() - n,
        source_count: c.size,
        error_count: a.length,
      }),
      (e.store.hookedMerge.computed = r),
      at({ settings: r, errors: a }, e.store.hookedMerge.answers)
    );
  } finally {
    e.store.isLoadingFromDisk = !1;
  }
}
function sBd(e) {
  let n = e.store.mergedSettings;
  if (n !== null) return n;
  let o = Idi(e);
  return ((e.store.mergedSettings = o), o);
}
function iBd(e) {
  let { settings: n } = sBd(e);
  return n || {};
}
function f5d(e) {
  e.store.invalidateAll();
  let n = [];
  for (let o of nfo(e)) {
    let r = nWt(o, e);
    if (r && Object.keys(r).length > 0) n.push({ source: o, settings: r });
  }
  return { effective: iBd(e), sources: n };
}
function p5d(e, n) {
  let o = nfo(n);
  for (let r = o.length - 1; r >= 0; r--) {
    let a = o[r];
    if (nWt(a, n)?.[e] !== void 0) return a;
  }
  return null;
}
export {
  Jx,
  cF,
  fin,
  VAd,
  qAd,
  YAd,
  Z7,
  cNn,
  XAd,
  JAd,
  l1a,
  Lns,
  odi,
  Hns,
  TH,
  uNn,
  Pct,
  _Ve,
  pin,
  QAd,
  RQo,
  Nns,
  rdi,
  d1a,
  c1a,
  tUe,
  SVe,
  ZAd,
  sdi,
  eCd,
  tCd,
  idi,
  Fns,
  Jw,
  u1a,
  min,
  Oct,
  fNn,
  xQo,
  efo,
  adi,
  f1a,
  $ns,
  p1a,
  Uns,
  m1a,
  tfo,
  p1,
  ldi,
  h1a,
  ddi,
  g1a,
  cdi,
  udi,
  y1a,
  _1a,
  fdi,
  pdi,
  mdi,
  tWt,
  nfo,
  S1a,
  ofo,
  hdi,
  a_e,
  w1a,
  b1a,
  BEe,
  tfe,
  gdi,
  pNn,
  JTt,
  ydi,
  IY,
  hV,
  QTt,
  Bns,
  jUd,
  l_e,
  nfe,
  hin,
  mNn,
  _di,
  hNn,
  jns,
  jm,
  c5d,
  fO,
  k1a,
  $Xe,
  _T,
  Wns,
  WUd,
  QR,
  gin,
  ofe,
  PQo,
  v1a,
  Gns,
  u5d,
  yin,
  zns,
  Fz,
  Sdi,
  GUd,
  zUd,
  wdi,
  E1a,
  jEe,
  fI,
  MY,
  pO,
  nUe,
  KUd,
  VUd,
  _in,
  bdi,
  nWt,
  nCd,
  qUd,
  YUd,
  Kns,
  OQo,
  XUd,
  JUd,
  QUd,
  ZUd,
  kdi,
  T1a,
  A1a,
  C1a,
  R1a,
  IQo,
  Eoe,
  x1a,
  vdi,
  P1a,
  O1a,
  I1a,
  lU,
  rfo,
  Ict,
  sfo,
  ZTt,
  Dae,
  oCd,
  oWt,
  DY,
  UXe,
  gNn,
  Edi,
  k6,
  eBd,
  M1a,
  D1a,
  Tdi,
  MQo,
  L1a,
  Adi,
  tBd,
  Cdi,
  H1a,
  Rdi,
  N1a,
  F1a,
  $1a,
  U1a,
  B1a,
  j1a,
  yNn,
  nBd,
  xdi,
  Mct,
  W1a,
  G1a,
  ifo,
  Pdi,
  rCd,
  oBd,
  Odi,
  z1a,
  K1a,
  Vns,
  V1a,
  afo,
  q1a,
  sCd,
  iCd,
  Y1a,
  X1a,
  DQo,
  lfo,
  dfo,
  LY,
  rBd,
  Idi,
  sBd,
  iBd,
  f5d,
  p5d,
};
