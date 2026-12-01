// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pfe } from "/$bunfs/root/chunk-16pxay6h.js";
import { Al, nVa, s_, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { lt, J7e, xd, i7o, Q7e, rO, xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Ut, t, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Bn, pX } from "/$bunfs/root/chunk-ttrycs6v.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { bt, S, J7r, Sye } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { w7e, qFe } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { e1 } from "/$bunfs/root/chunk-we8hdwty.js";
import { Mue } from "/$bunfs/root/chunk-y08vgvnd.js";
import { BLn, Vf, fdo, bz, rEe, gKe } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Jne, hz, Hu, Gve } from "/$bunfs/root/chunk-c06abttg.js";
import { hD } from "/$bunfs/root/chunk-abj28dzx.js";
import { Ust } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { yB, Zxe, lke } from "/$bunfs/root/chunk-j13nq7a5.js";
import { U9 } from "/$bunfs/root/chunk-qeqysmdn.js";
import { Nke, Hce, j_ } from "/$bunfs/root/chunk-znjh9sz3.js";
import { uG } from "/$bunfs/root/chunk-nzze6j6q.js";
import { Gk } from "/$bunfs/root/chunk-n15jq2k2.js";
import { eMt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { _N, LWl, ZS, PJ, y7n, ZZi, eea, tea, J5 } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Yr } from "/$bunfs/root/chunk-8k17a733.js";
import { fRn } from "/$bunfs/root/chunk-hftskd6q.js";
import { vr } from "/$bunfs/root/chunk-eyq7w5d2.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as Pe } from "crypto";
import { basename as ct, join as H } from "path";
var re = { "com.anthropic/tool-search": {} },
  pe = { ...re, "com.anthropic/code-mode": {} },
  le = [void 0, re, pe],
  Ze = [void 0, "stdio", "sse", "http", "ws"];
function qCs(e, r) {
  if (
    !Ze.includes(r.type) ||
    rEe(r) ||
    Sye(e, r) ||
    r.scope === "agent" ||
    r.alwaysLoad === !0 ||
    !(s.CLAUDE_CODE_MCP_TOOL_DISCOVERY ?? S("tengu_floofy_dragonfly", !1))
  )
    return;
  let n = nVa();
  if (n === void 0 || s_() !== void 0) return;
  let i = U9(),
    o = n.model();
  return !(
    n.toolNames.has(i ? fr : vr) &&
    j_() &&
    Hce(o) &&
    !Nke(bt(o)) &&
    !Al(er(), w7e) &&
    !Al(er(), qFe) &&
    !eMt() &&
    !e1()
  )
    ? void 0
    : i
      ? pe
      : re;
}
function ye(e) {
  if (e.kind !== "resolved" || !ZS()) return;
  let r = J5(),
    n = r.lastResolvedAccountToken;
  if (((r.lastResolvedAccountToken = e.token), n === void 0 || n === e.token)) return;
  (lt().identityEpoch += 1), tji(), qe();
}
function qe() {
  let e = lt();
  if (!e.identityTrippedHandler) {
    e.identityTripUnowned = !0;
    return;
  }
  queueMicrotask(() => {
    let r = lt().identityTrippedHandler;
    if (!r) {
      lt().identityTripUnowned = !0;
      return;
    }
    try {
      r();
    } catch (n) {
      t(`MCP identity-change handler failed: ${d(n)}`, { level: "warn" });
    }
  });
}
function hEr(e) {
  let r = lt();
  return (
    (r.identityTrippedHandler = e),
    () => {
      if (r.identityTrippedHandler === e) r.identityTrippedHandler = null;
    }
  );
}
function gEr() {
  let e = lt(),
    r = e.identityTripUnowned;
  return ((e.identityTripUnowned = !1), r);
}
function ne() {
  if (!ZS()) return;
  ye(eea());
}
function V4t() {
  let e = eea();
  return (ye(e), e);
}
function Q1i() {
  let e = V4t();
  return e.kind === "unwired" || e.kind === "incomplete" ? void 0 : e.token;
}
function Wi() {
  return (ne(), lt().identityEpoch);
}
function Z1i() {
  let e = lt();
  if (!ZS()) return e.identityEpoch;
  return ((e.identityEpoch += 1), e.identityEpoch);
}
var Je = "baseline:rearmed";
function Fvl() {
  if (!ZS()) return;
  Z1i(), (J5().lastResolvedAccountToken = Je);
}
function eji(e, r) {
  return J7e(e, r) ? -1 : Wi();
}
function Fee(e) {
  return (ne(), e === lt().identityEpoch);
}
function tji() {
  let e = lt();
  if (e.identityChangedThisProcess) return;
  (e.identityChangedThisProcess = !0), a("mcp_discovery_cache", "identity_changed");
}
function he() {
  return (ne(), lt().identityChangedThisProcess);
}
import {
  createCipheriv as Ne,
  createDecipheriv as et,
  createHash as rt,
  randomBytes as ve,
} from "crypto";
var Se = 32,
  U = 12,
  I = 16,
  F = "v2:",
  ge = Buffer.from("mcp-dc", "utf8"),
  nt = /^[A-Za-z0-9+/]{43}=$/;
function Ee(e) {
  if (typeof e !== "string" || !nt.test(e)) return;
  let r = Buffer.from(e, "base64");
  return r.length === Se ? r : void 0;
}
async function j() {
  let e = await hz();
  if (e === _i) return;
  let r = me(e?.mcpDiscoveryCacheKey);
  if (r) return r;
  let n = ve(Se).toString("base64"),
    i = !1;
  try {
    i = (
      await Vo().mutate((l) => (Ee(l.mcpDiscoveryCacheKey) ? l : { ...l, mcpDiscoveryCacheKey: n }))
    ).success;
  } catch {
    i = !1;
  }
  if (!i) return;
  let o = await hz();
  if (o === _i) return;
  return me(o?.mcpDiscoveryCacheKey);
}
function me(e) {
  return Ee(e);
}
function Ce(e, r, n) {
  if (!Number.isInteger(e) || e < 0 || e > 255)
    throw Error("discovery-cache seal: schema version must fit one byte");
  let i = [r, n].map((l) => Buffer.from(l, "utf8")),
    o = Buffer.allocUnsafe(ge.length + 1 + i.reduce((l, p) => l + 4 + p.length, 0)),
    u = ge.copy(o, 0);
  u = o.writeUInt8(e, u);
  for (let l of i) (u = o.writeUInt32BE(l.length, u)), (u += l.copy(o, u));
  return o;
}
function we(e, r) {
  let n = ve(U),
    i = Ne("aes-256-gcm", e.key, n, { authTagLength: I });
  i.setAAD(e.aad);
  let o = Buffer.concat([i.update(r, "utf8"), i.final()]),
    u = i.getAuthTag();
  return F + z(e.cacheKey) + ":" + Buffer.concat([n, o, u]).toString("base64url");
}
function z(e) {
  return rt("sha256").update(e, "utf8").digest().subarray(0, ke).toString("base64url");
}
var ke = 16,
  _e = Math.ceil((ke * 4) / 3),
  it = new RegExp(`^[A-Za-z0-9_-]{${_e}}$`),
  st = /^[A-Za-z0-9_-]*$/;
function Re(e) {
  return Me(e)?.digest;
}
function Me(e) {
  if (!e.startsWith(F)) return;
  let r = F.length + _e;
  if (e.length <= r || e[r] !== ":") return;
  let n = e.slice(F.length, r),
    i = e.slice(r + 1);
  if (!it.test(n) || !st.test(i)) return;
  return { digest: n, body: i };
}
function ie(e, r) {
  if (!r.startsWith(F)) return { ok: !1, reason: "v1" };
  let n = Me(r);
  if (!n) return { ok: !1, reason: "short" };
  if (n.digest !== z(e.cacheKey)) return { ok: !1, reason: "header" };
  let i = Buffer.from(n.body, "base64url");
  if (i.length < U + I) return { ok: !1, reason: "short" };
  let o = i.subarray(0, U),
    u = i.subarray(i.length - I),
    l = i.subarray(U, i.length - I);
  try {
    let p = et("aes-256-gcm", e.key, o, { authTagLength: I });
    return (
      p.setAuthTag(u),
      p.setAAD(e.aad),
      { ok: !0, plaintext: Buffer.concat([p.update(l), p.final()]).toString("utf8") }
    );
  } catch {
    return { ok: !1, reason: "tag" };
  }
}
function $vl(e) {
  let r = J5();
  (r.accountResolver = e), (r.lastResolvedAccountToken = void 0);
}
function Uvl(e) {
  J5().eraResolver = e;
}
function at() {
  return J5().eraResolver();
}
function Bvl() {
  return J5().accountResolver !== void 0;
}
function Mgn(e, r) {
  return !Fee(r) && _N(e);
}
function bxo(e, r) {
  return { name: e, type: "failed", config: r, error: fRn, errorCode: "IDENTITY_CHANGED" };
}
function dt() {
  return V4t().token;
}
var se = 1,
  ft = 900,
  pt = 14400,
  yt = 604800,
  ht = 1;
function Te() {
  let e = s.MCP_DISCOVERY_CACHE_STRIKES;
  return e && e > 0 ? e : ht;
}
var gt = 384,
  Oe = 448,
  Z = f(() => {
    let e = import.meta
        .require("/$bunfs/root/chunk-zmj0s8bc.js")
        .mcpClientModule()
        .discoveryWireSchemas(),
      r = Gk();
    return r.object({
      v: r.literal(se),
      serverName: r.string(),
      cacheKey: r.string(),
      savedAt: r.number(),
      toolsSavedAt: r.number().optional(),
      consecutiveRefreshFailures: r.number().int().nonnegative(),
      serverInfo: e.implementation.optional(),
      negotiatedEra: r.enum(tea).optional(),
      capabilities: e.serverCapabilities,
      tools: r.array(e.tool),
      commands: r.array(e.prompt),
      resources: r.array(e.resource),
      templates: r.array(e.resourceTemplate).optional(),
    });
  });
function mt() {
  let e = s.MCP_DISCOVERY_CACHE_TTL_S;
  return Math.min((e && e > 0 ? e : ft) * 1000, xe());
}
function xe() {
  let e = s.MCP_DISCOVERY_CACHE_MAX_STALE_S;
  return Math.min(e && e > 0 ? e : pt, yt) * 1000;
}
function Dgn(e) {
  return He(e) === void 0;
}
function vt(e) {
  return J.some((r) => r.reason === e);
}
var J = [
  {
    prop: "discoveryCache",
    reason: "opt-out",
    excludes: (e) => e === !1,
    normalize: (e) => (e === !1 ? !1 : void 0),
    valueDomain: [void 0, !1],
  },
  {
    prop: "headersHelper",
    reason: "headers-helper",
    excludes: (e) => Boolean(e),
    normalize: (e) => (e ? e : void 0),
    valueDomain: [void 0],
  },
];
function Ie(e) {
  let r = { ...e };
  for (let { prop: n, normalize: i } of J) {
    if (!(n in r)) continue;
    let o = i(r[n]);
    if (o === void 0) delete r[n];
    else r[n] = o;
  }
  return r;
}
function St(e) {
  let r = e;
  if (typeof r.url === "string" && pfe(r.url)) return !0;
  if (De(r.headers)) {
    for (let n of Object.values(r.headers)) if (typeof n === "string" && pfe(n)) return !0;
  }
  return !1;
}
var Et = [
    "MCP_DISCOVERY_CACHE_TTL_S",
    "MCP_DISCOVERY_CACHE_MAX_STALE_S",
    "MCP_DISCOVERY_CACHE_STRIKES",
  ],
  Ct = [Q7e, rO, xs];
function Le(e) {
  let r = process.env[e];
  return r !== void 0 && hD(e, r);
}
function Fe() {
  return Tn() && s.MCP_DISCOVERY_CACHE === !0 && !Le("MCP_DISCOVERY_CACHE");
}
function Be(e) {
  if (
    !Fe() ||
    Et.some(Le) ||
    e.type !== "http" ||
    e.scope !== "dynamic" ||
    e.agentSource !== void 0 ||
    nd(e)
  )
    return !1;
  let r = bz(e.url);
  if (r === null) return !1;
  let n = Bn(r.sessionSegment);
  if (!pX(r.sessionSegment) || !qd.ownCcrSessionIds.some((y) => Bn(y) === n)) return !1;
  let i = yB(e.headers, "x-mcp-server-id"),
    o = i[0];
  if (
    i.length !== 1 ||
    o === void 0 ||
    !fdo.test(o) ||
    r.toolboxMcpServerId !== o ||
    r.mcpServerId === o
  )
    return !1;
  let u = yB(e.headers, Zxe);
  if (u.length !== 1 || (u[0] !== "directory" && u[0] !== "custom")) return !1;
  if (
    yB(e.headers, lke).length > 0 ||
    !r.upstreamUrl ||
    /^ccr-owner-resolved:/i.test(r.upstreamUrl)
  )
    return !1;
  let l = [r.mcpServerId, o],
    p = [`cse_${n}`, `session_${n}`];
  return !(
    gKe(e.url) ||
    l.some((y) => BLn.includes(y)) ||
    [...J7r(), ...Ct].some((y) => p.some((h) => l.includes(Mue(h, y))))
  );
}
function YCs(e) {
  return Dgn(e) && !Be(e);
}
function He(e) {
  let r = y7n();
  if (r !== void 0) return r;
  if (he()) return "identity-changed";
  if (e.type !== "http" && e.type !== "sse") return "transport";
  if (xd(e) || i7o(e)) return "cli-owned";
  if (St(e)) return "env-placeholder";
  if (Gve(e.url) && !Jne(e)) return "ambient-credential";
  if (Vf(e.url)) {
    if (!Be(e)) return "ambient-credential";
  } else if (Fe()) return "ambient-credential";
  let n = e;
  for (let { prop: i, reason: o, excludes: u } of J) if (u(n[i])) return o;
  return;
}
function P() {
  return H(ot(), "mcp-discovery-cache");
}
async function Dt(e, r) {
  if (!Dgn(r)) return !1;
  return (await $e(e, r)).kind !== "degenerate";
}
async function $e(e, r) {
  if (r.type !== "http" && r.type !== "sse") return { kind: "none" };
  let n = await hz();
  if (n === _i) return { kind: "degenerate" };
  let i = n?.mcpOAuth?.[Hu(e, r)];
  if (!i) return { kind: "none" };
  let o = i.refreshToken;
  if (!o) return { kind: "degenerate" };
  return { kind: "resolved", hash: Qe(o).slice(0, 16) };
}
async function wt(e, r) {
  if (r.type !== "http" && r.type !== "sse") return "grant:none";
  let n = await $e(e, r);
  switch (n.kind) {
    case "none":
      return "grant:none";
    case "resolved":
      return `grant:${n.hash}`;
    case "degenerate":
      return;
  }
}
async function kt(e, r) {
  let n = V4t();
  if (n.kind === "unwired" || n.kind === "incomplete") return;
  let i = await wt(e, r);
  if (i === void 0) return;
  let o = [n.token];
  if (r.type === "http" || r.type === "sse") o.push(i);
  return { fingerprint: Pe("sha256").update(o.join("\x00")).digest("hex"), grantToken: i };
}
function Ke(e, r, n, i, o) {
  let u = [
    e,
    r,
    `era:${n}`,
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION ?? "unknown",
    ...(i ? ["offer:io.modelcontextprotocol/ui"] : []),
    ...Object.keys(o ?? {}).map((l) => `offer:${l}`),
  ].join("\x00");
  return `${Pe("sha256").update(u).digest("hex").slice(0, 32)}.json`;
}
function Ve(e, r) {
  return tea.flatMap((n) => [!1, !0].flatMap((i) => le.map((o) => Ke(e, r, n, i, o))));
}
var _t = /^[0-9a-f]{16}\0/;
function N1e(e) {
  let r = `${e}-`,
    n = J5().filePathMemo;
  for (let i of n.keys()) {
    if (!i.startsWith(r)) continue;
    if (_t.test(i.slice(r.length))) n.delete(i);
  }
}
function M(e, r) {
  return Yr(e, Ie(r));
}
async function Rt(e, r) {
  return (await k(e, r))?.path;
}
async function n6e(e, r) {
  if (!ZS()) return;
  try {
    return (await k(e, r))?.legToken;
  } catch {
    return;
  }
}
async function k(e, r) {
  let n = M(e, r),
    i = at(),
    o = Ust(),
    u = qCs(e, r),
    l = Object.keys(u ?? {}).join(),
    p = dt(),
    y = `${n}\x00${p}\x00era:${i}\x00ui:${o}\x00${l}`,
    h = J5().filePathMemo,
    v = h.get(y);
  if (v) return v;
  let g = (async () => {
    let E = await kt(e, r);
    if (E === void 0) return;
    return {
      path: H(P(), Ke(n, E.fingerprint, i, o, u)),
      grantToken: E.grantToken,
      fingerprint: E.fingerprint,
      cacheKey: n,
      aad: Ce(se, n, E.fingerprint),
      legToken: `${E.grantToken}\x00era:${i}\x00${p}\x00${l}`,
    };
  })();
  h.set(y, g);
  let C = () => {
    if (h.get(y) === g) h.delete(y);
  };
  return (
    g.then((E) => {
      if (E === void 0) C();
    }, C),
    g
  );
}
function T() {
  return J5().storage;
}
function w() {
  return J5().storageV5;
}
function ce(e) {
  return ut.userConfigDir("mcp-discovery-cache", [ct(e)]);
}
var Mt = { namespace: "userConfigDir", dir: "mcp-discovery-cache" },
  O = 8388608;
function ae(e) {
  return Math.max(e.savedAt, e.toolsSavedAt ?? 0);
}
class K extends Error {
  reason;
  constructor(e, r) {
    super(r);
    this.reason = e;
    this.name = "RefusedDiscoveryEntryError";
  }
}
class de extends K {
  constructor() {
    super("oversize", "discovery-cache: oversize entry");
    this.name = "OversizeDiscoveryEntryError";
  }
}
class W extends K {
  constructor() {
    super("symlink", "discovery-cache: symlinked entry refused");
    this.name = "SymlinkedDiscoveryEntryError";
  }
}
class X extends K {
  constructor() {
    super("non-regular", "discovery-cache: non-regular entry refused");
    this.name = "NonRegularDiscoveryEntryError";
  }
}
function Q(e) {
  return e instanceof K;
}
async function N(e, r) {
  let n = J5().readGate;
  if (n) await n;
  if (r) return At(r, e);
  try {
    if (Lr === 0) {
      let o = await T().lstat(e);
      if (o === void 0) return;
      if (o.isSymbolicLink) throw new W();
      if (!o.isFile) throw new X();
    }
    let i;
    try {
      i = await T().readTail(e, O + 1, { noFollow: !0 });
    } catch (o) {
      let u = b(o);
      if (u === "ELOOP") throw new W();
      if (u === "ENXIO") throw new X();
      throw o;
    }
    if (i.length > O) throw new de();
    return i.toString("utf8");
  } catch (i) {
    if (q(i)) return;
    throw i;
  }
}
async function At(e, r) {
  let n = ce(r),
    i = await e.read([{ key: n, offset: 0, length: O + 1 }], { symlinks: "refuse" });
  if (!i.ok) {
    let u = "cause" in i.error ? b(i.error.cause) : void 0;
    if (u === "ELOOP") throw new W();
    if (u === "ENXIO") throw new X();
    throw Error("discovery-cache: read failed", { cause: i.error });
  }
  let o = i.value.items[0];
  if (!o.found) return;
  if (o.totalBytes > O) throw new de();
  return Buffer.from(o.value).toString("utf8");
}
async function Pt(e, r, n) {
  if (n) {
    let o = await n.write(ce(e), r);
    if (!o.ok) throw Error("discovery-cache: write failed", { cause: o.error });
    return;
  }
  let i = T();
  await i.mkdir(P(), Oe), await i.atomicWrite(e, r, gt);
}
async function Tt(e) {
  if (!e) return T().list(P());
  let r = [],
    n;
  do {
    let i = await e.listEntries(Mt, {
      skipKeyStats: !0,
      skipScopeStats: !0,
      ...(n !== void 0 && { cursor: n }),
    });
    if (!i.ok) throw Error("discovery-cache: list failed", { cause: i.error });
    for (let o of i.value.items)
      if (o.kind === "key" && o.key.namespace === "userConfigDir") {
        let u = o.key.relPath[0];
        if (u !== void 0 && o.key.relPath.length === 1) r.push(u);
      }
    n = i.value.cursor;
  } while (n);
  return r;
}
async function B(e, r) {
  if (r) {
    let n = await r.delete(ce(e));
    if (!n.ok) throw Error("discovery-cache: delete failed", { cause: n.error });
    return;
  }
  try {
    await T().delete(e);
  } catch (n) {
    if (!q(n)) throw n;
  }
}
async function jvl(e, r, n = Date.now()) {
  let i = He(r);
  if (i !== void 0 && !vt(i))
    return { kind: "miss", reason: i === "transport" ? "transport" : "disabled" };
  if (i !== void 0) {
    x();
    let D = Ht(e, r),
      _ = $t(D),
      te = J5().admissionPurgedKeySets;
    if (!te.has(_))
      te.add(_),
        Bt(e, r, D).then((Xe) => {
          if (!Xe) te.delete(_);
        });
    return (
      Ge(e, `discovery-cache: ${i} \u2014 purging this server's cache-key family, serving miss`),
      { kind: "miss", reason: "disabled" }
    );
  }
  let o;
  try {
    o = await k(e, r);
  } catch (D) {
    return (
      Ge(e, `discovery-cache: fingerprint failed: ${D}`), { kind: "miss", reason: "no-fingerprint" }
    );
  }
  if (o === void 0) return { kind: "miss", reason: "no-fingerprint" };
  let u = o.path,
    l = () => {
      R(u, e, void 0).catch(() => {});
    },
    p = () => (l(), m("mcp_discovery_cache", "corrupt_entry"), { kind: "miss", reason: "corrupt" }),
    y;
  try {
    y = await N(u, w());
  } catch (D) {
    if (Q(D)) return (Ge(e, `discovery-cache: ${D.reason} entry, deleting`), p());
    return (Ge(e, `discovery-cache: read failed: ${D}`), { kind: "miss", reason: "absent" });
  }
  if (y === void 0) return { kind: "miss", reason: "absent" };
  let h = await je(y, o, e, () => R(u, e, void 0));
  if (h.miss) {
    if (h.miss === "unsealed")
      if (h.cause === "v1") a("mcp_discovery_cache", "unsealed_v1");
      else m("mcp_discovery_cache", `unsealed_${h.cause}`);
    return { kind: "miss", reason: h.miss };
  }
  let v = Z().safeParse(tt(h.plaintext, !1));
  if (!v.success) return (Ge(e, "discovery-cache: corrupt entry, deleting"), p());
  let g = v.data;
  if (g.cacheKey !== M(e, r))
    return (Ge(e, "discovery-cache: entry keyed for another server, deleting"), p());
  if (g.consecutiveRefreshFailures >= Te())
    return (l(), { kind: "miss", reason: "strike-threshold" });
  let C = xe();
  if (ae(g) - n > C) return (l(), { kind: "miss", reason: "expired" });
  let E = Math.max(0, n - g.savedAt);
  if (E >= C) return (l(), { kind: "miss", reason: "expired" });
  if (E < mt() && !(g.capabilities.tools && g.tools.length === 0))
    return { kind: "fresh", entry: g, ageMs: E };
  return { kind: "stale", entry: g, ageMs: E };
}
function V(e, r, n) {
  return J5()
    .serializeWrite(e, n)
    .catch((i) => {
      Ge(r, `discovery-cache: write op failed: ${i}`);
    });
}
function Y(e) {
  return J5().deleteGenerationByCacheKey.get(e) ?? 0;
}
function ee(e) {
  J5().deleteGenerationByCacheKey.set(e, Y(e) + 1);
}
var Ye = 8;
async function Ot(e, r) {
  if (r.type !== "http" && r.type !== "sse") return [];
  let n = await hz();
  if (n === _i) return _i;
  let i = Hu(e, r),
    o = n?.mcpOAuth?.[i],
    u = [];
  if (typeof o?.accessToken === "string") u.push(o.accessToken);
  if (typeof o?.refreshToken === "string") u.push(o.refreshToken);
  if (typeof o?.clientSecret === "string") u.push(o.clientSecret);
  let l = n?.mcpOAuthClientConfig?.[i]?.clientSecret;
  if (typeof l === "string") u.push(l);
  return u;
}
var oe = /auth|token|key|secret|cookie|session|sig|pass|cred|bearer/i,
  xt = /^\s*[A-Za-z][A-Za-z0-9!#$%&'*+.^_`|~-]*\s+(?=\S)/;
function Ue(e, r, n) {
  if (typeof r !== "string" || !oe.test(e)) return;
  if ((n(r.trim()), n(r.replace(xt, "").trim()), /^cookie$/i.test(e)))
    for (let i of r.split(";")) {
      let o = i.indexOf("=");
      n((o === -1 ? i : i.slice(o + 1)).trim());
    }
}
function KVn(e, r) {
  let n = uG();
  if (n.recordingOff()) return;
  let i = new Map();
  for (let [o, u] of Object.entries(e ?? {})) i.set(o.toLowerCase(), u);
  for (let [o, u] of Object.entries(r)) {
    if (i.get(o.toLowerCase()) === u) continue;
    Ue(o, u, (l) => {
      if (l.length >= Ye) n.record(l);
    });
  }
}
var It = 268435456;
function be(e) {
  let r = [e],
    n = ts(e).slice(1, -1);
  if (n !== e) r.push(n);
  try {
    let i = encodeURIComponent(e);
    if (i !== e) r.push(i);
  } catch {}
  return r;
}
function Lt(e, r, n = []) {
  let i = r,
    o = new Set(),
    u = (p) => {
      if (p !== void 0 && p.length >= Ye) o.add(p);
    };
  for (let [p, y] of Object.entries(i.headers ?? {})) Ue(p, y, u);
  try {
    let p = typeof i.url === "string" ? new URL(i.url) : void 0;
    for (let [y, h] of p?.searchParams.entries() ?? []) if (oe.test(y)) for (let v of be(h)) u(v);
    for (let y of p?.search.replace(/^\?/, "").split("&") ?? []) {
      let h = y.indexOf("=");
      if (h > 0 && oe.test(y.slice(0, h))) u(y.slice(h + 1));
    }
    for (let y of p ? [p.password, p.username] : [])
      if (y) {
        u(y);
        try {
          u(decodeURIComponent(y));
        } catch {}
      }
  } catch {}
  for (let p of n) u(p);
  let l = uG().snapshot();
  if (!l.complete) return "presented-log-incomplete";
  for (let p of l.atoms) u(p);
  if (o.size * e.length > It) return "scan-budget";
  for (let p of o) for (let y of be(p)) if (e.includes(y)) return "material";
  return;
}
function ue(e, r) {
  return { key: e, cacheKey: r.cacheKey, aad: r.aad };
}
async function je(e, r, n, i) {
  let o = await j();
  if (o === void 0)
    return (
      Ge(
        n,
        "Discovery cache: sealing key unavailable (secure storage unreadable) \u2014 cache off for this process",
      ),
      ZZi(),
      { miss: "key-unavailable" }
    );
  let u = ie(ue(o, r), e);
  if (u.ok) return { plaintext: u.plaintext };
  Ge(n, `Discovery cache: entry did not open (${u.reason}) \u2014 discarded`);
  try {
    await i();
  } catch (l) {
    Ge(n, `discovery-cache: reap after failed open skipped ${l}`);
  }
  return { miss: "unsealed", cause: u.reason };
}
function A({ verdict: e, code: r }) {
  if (e === "written") c("mcp_discovery_cache");
  else if (e === "terminal") m("mcp_discovery_cache", r);
  else a("mcp_discovery_cache", r);
  return e;
}
async function fe(e) {
  let { path: r, serverName: n, config: i, cacheKey: o, entry: u, context: l, label: p } = e;
  if (y7n() !== void 0)
    return (
      Ge(n, `Discovery cache ${p} refused: the cache turned off since this round started`),
      { verdict: "superseded", code: "disabled" }
    );
  if (J7e(n, i))
    return (
      Ge(n, `Discovery cache ${p} refused: nobody asked for the dial that listed this`),
      { verdict: "superseded", code: "unasked_dial" }
    );
  if (Y(o) !== e.capturedDeleteGeneration)
    return (
      Ge(n, `Discovery cache ${p} refused: entry deleted since this round started (tombstone)`),
      { verdict: "superseded", code: "tombstone" }
    );
  if (!Fee(l.identityEpoch))
    return (
      Ge(
        n,
        `Discovery cache ${p} refused: identity changed since this round was fetched (stale epoch)`,
      ),
      { verdict: "superseded", code: "stale_epoch" }
    );
  let y = await j();
  if (y === void 0)
    return (
      ZZi(),
      Ge(
        n,
        `Discovery cache ${p} refused: sealing key unavailable (secure storage unreadable) \u2014 cache off for this process`,
      ),
      { verdict: "superseded", code: "key_unavailable" }
    );
  let h;
  try {
    h = await Ot(n, i);
  } catch {
    h = _i;
  }
  if (h === _i)
    return (
      Ge(
        n,
        `Discovery cache ${p} refused: OAuth token store unreadable (cannot verify no secrets on disk)`,
      ),
      { verdict: "transient", code: "transient" }
    );
  let v;
  try {
    v = await k(n, i);
  } catch {
    return { verdict: "transient", code: "transient" };
  }
  if (v === void 0 || v.path !== r || v.legToken !== l.grantLeg)
    return (
      Ge(
        n,
        `Discovery cache ${p} refused: grant or era changed since this round was fetched (stale leg)`,
      ),
      { verdict: "superseded", code: "stale_grant" }
    );
  let g = Z().safeParse(u);
  if (!g.success)
    return (
      Ge(n, `Discovery cache ${p} refused: entry failed schema validation`),
      { verdict: "terminal", code: "schema" }
    );
  let C = ts(g.data);
  if (Buffer.byteLength(C, "utf8") > O)
    return (
      Ge(n, `Discovery cache ${p} refused: serialized entry exceeds DISCOVERY_ENTRY_MAX_BYTES`),
      { verdict: "terminal", code: "oversize" }
    );
  if (y7n() !== void 0)
    return (
      Ge(n, `Discovery cache ${p} refused: the cache turned off since this round started`),
      { verdict: "superseded", code: "disabled" }
    );
  let E = Lt(C, i, h);
  if (E !== void 0) {
    if (uG().takeOverflowNotice())
      Ge(
        n,
        "Discovery cache: presented-credential log is full \u2014 cache writes are refused for the rest of this process",
      );
    if (E === "scan-budget")
      return (
        Ge(
          n,
          `Discovery cache ${p} refused: secret-material scan exceeds its work budget (materials \xD7 entry size) \u2014 not scanned, not written`,
        ),
        { verdict: "terminal", code: "scan_budget" }
      );
    if (E === "presented-log-incomplete")
      return (
        Ge(
          n,
          `Discovery cache ${p} refused: presented-credential log incomplete (cannot verify no secrets on disk)`,
        ),
        { verdict: "terminal", code: "presented_log_incomplete" }
      );
    return (
      Ge(n, `Discovery cache ${p} refused: entry would carry presented secret material`),
      { verdict: "terminal", code: "secret_material" }
    );
  }
  let D = we(ue(y, v), C);
  if (Buffer.byteLength(D, "utf8") > O)
    return (
      Ge(n, `Discovery cache ${p} refused: sealed entry exceeds DISCOVERY_ENTRY_MAX_BYTES`),
      { verdict: "terminal", code: "oversize" }
    );
  try {
    await Pt(r, D, w());
  } catch (_) {
    return (
      Ge(n, `Discovery cache ${p} refused: disk write failed (${d(_)})`),
      { verdict: "transient", code: "transient" }
    );
  }
  return { verdict: "written", code: "written" };
}
async function R(e, r, n) {
  if (n !== void 0) ee(n);
  await V(e, r, () => B(e, w()));
}
async function Ft(e, r) {
  await Promise.race([
    e.then(
      () => {},
      () => {},
    ),
    G(r, void 0, { unref: !0 }),
  ]);
}
async function Det(e, r = 1500) {
  x(), await Ft(e, r);
}
function x() {
  if (!PJ()) return;
  let e = J5();
  if (e.flushCleanup) return;
  e.flushCleanup = Ut(() => e.drain(LWl));
}
async function Wvl(e, r, n, i) {
  let o = i.now ?? Date.now(),
    u = M(e, r),
    l = Y(u);
  if (!Fee(i.identityEpoch)) return "superseded";
  if (i.grantLeg === void 0) return "superseded";
  if (!Dgn(r)) return "superseded";
  x();
  let p;
  try {
    p = await k(e, r);
  } catch {
    return A({ verdict: "transient", code: "transient" });
  }
  if (p === void 0) return "superseded";
  if (p.legToken !== i.grantLeg)
    return (
      Ge(
        e,
        "Discovery cache write refused: grant changed since this round was fetched (stale grant)",
      ),
      A({ verdict: "superseded", code: "stale_grant" })
    );
  let y = p.path,
    h = {
      v: se,
      serverName: e,
      cacheKey: u,
      savedAt: o,
      consecutiveRefreshFailures: 0,
      ...(n.serverInfo && { serverInfo: n.serverInfo }),
      ...(n.negotiatedEra !== void 0 && { negotiatedEra: n.negotiatedEra }),
      capabilities: n.capabilities,
      tools: n.tools,
      commands: n.commands,
      resources: n.resources,
      templates: n.templates,
    },
    v = y,
    g;
  return (
    await V(v, e, async () => {
      if (!(await Dt(e, r))) return;
      let C;
      try {
        C = await N(v, w());
      } catch (E) {
        if (!Q(E)) {
          Ge(e, `Discovery cache write deferred: existing entry unreadable (${d(E)})`),
            (g = { verdict: "transient", code: "transient" });
          return;
        }
        C = void 0;
      }
      if (C !== void 0) {
        let E = await j(),
          D = E && p ? ie(ue(E, p), C) : void 0,
          _ = D?.ok ? Z().safeParse(tt(D.plaintext, !1)) : void 0;
        if (_?.success && ae(_.data) > o) {
          g = { verdict: "superseded", code: "fresher_on_disk" };
          return;
        }
      }
      g = await fe({
        path: v,
        serverName: e,
        config: r,
        cacheKey: u,
        entry: h,
        context: i,
        capturedDeleteGeneration: l,
        label: "write",
      });
    }),
    g ? A(g) : "superseded"
  );
}
async function ze(e, r) {
  let n = e.path,
    i;
  try {
    i = await N(n, w());
  } catch (l) {
    if (Q(l)) {
      await B(n, w());
      return;
    }
    throw l;
  }
  if (i === void 0) return;
  let o = await je(i, e, r, () => B(n, w()));
  if (o.miss) return;
  let u = Z().safeParse(tt(o.plaintext, !1));
  if (!u.success) {
    await B(n, w());
    return;
  }
  return u.data;
}
async function Gvl(e, r, n, i) {
  if (!Fee(i.identityEpoch)) return;
  if (i.grantLeg === void 0) return;
  let o = M(e, r),
    u = Y(o);
  if ((x(), !Dgn(r))) return;
  let l;
  try {
    l = await k(e, r);
  } catch {
    A({ verdict: "transient", code: "transient" });
    return;
  }
  if (l === void 0) return;
  if (l.legToken !== i.grantLeg) {
    Ge(
      e,
      "Discovery cache tools merge refused: grant changed since this refresh was fetched (stale grant)",
    ),
      A({ verdict: "superseded", code: "stale_grant" });
    return;
  }
  let p = l.path;
  await V(p, e, async () => {
    let y = await ze(l, e);
    if (!y) return;
    if (ae(y) > i.fetchedAt) {
      A({ verdict: "superseded", code: "fresher_on_disk" });
      return;
    }
    let h = {
      ...y,
      tools: n,
      ...(Number.isFinite(i.fetchedAt) && i.fetchedAt > y.savedAt && { toolsSavedAt: i.fetchedAt }),
    };
    A(
      await fe({
        path: p,
        serverName: e,
        config: r,
        cacheKey: o,
        entry: h,
        context: i,
        capturedDeleteGeneration: u,
        label: "tools merge",
      }),
    );
  });
}
async function nji(e, r, n) {
  if (!Fee(n.identityEpoch)) return;
  if (J7e(e, r)) return;
  if (n.grantLeg === void 0) return;
  let i = M(e, r),
    o = Y(i);
  if ((x(), !Dgn(r))) return;
  let u;
  try {
    u = await k(e, r);
  } catch {
    return;
  }
  if (u === void 0) return;
  if (u.legToken !== n.grantLeg) {
    Ge(
      e,
      "Discovery cache refresh-failure strike refused: grant changed since this refresh was fetched (stale grant)",
    );
    return;
  }
  let l = u.path;
  await V(l, e, async () => {
    let p = await ze(u, e);
    if (!p) return;
    if (!Fee(n.identityEpoch)) {
      Ge(
        e,
        "Discovery cache refresh-failure strike refused: identity changed since this refresh was fetched (stale epoch)",
      );
      return;
    }
    let y;
    try {
      y = await k(e, r);
    } catch {
      return;
    }
    if (y === void 0 || y.path !== l || y.legToken !== n.grantLeg) {
      Ge(
        e,
        "Discovery cache refresh-failure strike refused: grant changed since this refresh was fetched (stale grant)",
      );
      return;
    }
    let h = { ...p, consecutiveRefreshFailures: p.consecutiveRefreshFailures + 1 };
    if (h.consecutiveRefreshFailures >= Te()) {
      ee(i), await B(l, w());
      return;
    }
    await fe({
      path: l,
      serverName: e,
      config: r,
      cacheKey: i,
      entry: h,
      context: n,
      capturedDeleteGeneration: o,
      label: "refresh-failure strike",
    });
  });
}
function yEr(e, r) {
  (async () => {
    let n = Wi();
    await nji(e, r, { identityEpoch: n, grantLeg: await n6e(e, r) });
  })().catch((n) =>
    t(`discovery-cache: strike after failed lazy dial of "${e}" did not land: ${d(n)}`),
  );
}
async function We(e, r) {
  for (let o of r) ee(o);
  let n = new Set([...r].map(z)),
    i = await Tt(w());
  for (let o of i) {
    if (!o.endsWith(".json")) continue;
    let u = H(P(), o);
    try {
      let l;
      try {
        l = await N(u, w());
      } catch (y) {
        if (Q(y)) {
          await R(u, e, void 0);
          continue;
        }
        throw y;
      }
      if (l === void 0) continue;
      let p = Re(l);
      if (p === void 0) {
        await R(u, e, void 0);
        continue;
      }
      if (n.has(p)) await R(u, e, void 0);
    } catch (l) {
      Ge(e, `discovery-cache: purge scan skipped ${l}`);
    }
  }
}
async function Ae(e, r) {
  await We(e, new Set([M(e, r)]));
}
function Bt(e, r, n) {
  let i = P(),
    o = !1;
  return V(i, e, async () => {
    let u;
    try {
      u = (await k(e, r))?.fingerprint;
    } catch {
      u = void 0;
    }
    if (u === void 0) {
      await We(e, n), (o = !0);
      return;
    }
    let l = [];
    for (let p of n) {
      let y = p;
      for (let h of Ve(p, u)) l.push(R(H(i, h), e, y)), (y = void 0);
    }
    await Promise.all(l), (o = !0);
  }).then(() => o);
}
function Ht(e, r) {
  let n = Ie(r),
    i = J.map(({ prop: l, normalize: p, valueDomain: y }) => {
      let h = new Set(y.map((g) => p(g))),
        v = n[l];
      if (v !== void 0) h.add(v);
      return { prop: l, states: [...h] };
    }),
    o = new Set(),
    u = (l, p) => {
      if (l === i.length) {
        o.add(Yr(e, p));
        return;
      }
      let { prop: y, states: h } = L(i, l);
      for (let v of h) {
        let g = { ...p };
        if (v === void 0) delete g[y];
        else g[y] = v;
        u(l + 1, g);
      }
    };
  return (u(0, { ...n }), o);
}
function $t(e) {
  return [...e].sort().join(`
`);
}
async function oji(e, r) {
  if (r.type !== "http" && r.type !== "sse") return;
  if (!PJ()) return;
  x(), ee(M(e, r));
  try {
    let n = await k(e, r);
    if (n === void 0) {
      await Ae(e, r);
      return;
    }
    let i = M(e, r),
      o = P(),
      u = new Set(Ve(i, n.fingerprint).map((p) => H(o, p))),
      l = [R(n.path, e, i)];
    for (let p of u) if (p !== n.path) l.push(R(p, e, void 0));
    await Promise.all(l), await Ae(e, r);
  } catch (n) {
    Ge(e, `discovery-cache: delete failed: ${n}`);
  }
}
async function zvl(e, r) {
  let n;
  try {
    n = await Rt(e, r);
  } catch {
    return async () => {};
  }
  if (n === void 0) return async () => {};
  try {
    return (
      await T().mkdir(P(), Oe),
      await tc(n, {
        realpath: !1,
        retries: 0,
        stale: 60000,
        onCompromised: (i) =>
          Ge(e, `discovery-cache: refresh lock compromised, skipping refresh: ${i}`),
      })
    );
  } catch (i) {
    let o = i instanceof Error ? i.message : String(i);
    if (i?.code === "ELOCKED" || o.includes("already being held")) {
      Ge(e, "discovery-cache: refresh lock held elsewhere, skipping");
      return;
    }
    return (Ge(e, `discovery-cache: lock error, proceeding: ${o}`), async () => {});
  }
}
export {
  hEr,
  gEr,
  V4t,
  Q1i,
  Wi,
  Z1i,
  Fvl,
  eji,
  Fee,
  tji,
  qCs,
  $vl,
  Uvl,
  Bvl,
  Mgn,
  bxo,
  Dgn,
  YCs,
  N1e,
  n6e,
  jvl,
  KVn,
  Det,
  Wvl,
  Gvl,
  nji,
  yEr,
  oji,
  zvl,
};
