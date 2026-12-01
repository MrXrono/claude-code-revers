// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { sv, ye, yR, AT } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { em, Pw, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { Mdt } from "/$bunfs/root/chunk-pjr6yk99.js";
import { jx } from "/$bunfs/root/chunk-1qref4py.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { die } from "/$bunfs/root/chunk-h0xwr7tc.js";
import { oFe, B3 } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { uE } from "/$bunfs/root/chunk-gtkb116k.js";
import { Nke, Hce, j_ } from "/$bunfs/root/chunk-znjh9sz3.js";
import { ff } from "/$bunfs/root/chunk-2j7ebmn1.js";
import {
  A_n,
  igt,
  wIo,
  wIs,
  pVi,
  rMt,
  kIo,
  nOl,
  vwe,
  U6e,
  oJ,
  GF,
  L8,
  KLl,
  Vje,
  D5,
  Bwn,
  $c,
  Wwn,
  Zje,
  hp,
  X3n,
  W3t,
  Qv,
  oi,
  JU,
  r0o,
  Q3i,
  n$s,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fq, uzl } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { w0t } from "/$bunfs/root/chunk-h9ke9568.js";
import { o6e, aRs } from "/$bunfs/root/chunk-bh5pyv8f.js";
import { HTo } from "/$bunfs/root/chunk-qet0afh4.js";
import { Yen, zce, R4 } from "/$bunfs/root/chunk-hbh2z188.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { basename as V } from "path";
function Q(n, e) {
  if (e.pluginSource !== void 0 && Pw(e.pluginSource) === em) return !0;
  let r = o6e(n, AT());
  if (r === void 0) return !1;
  return r.kind === "server" || aRs(e.pluginSource, r);
}
function MDe() {
  return Zn() ? Q : void 0;
}
async function I_r(n, e) {
  return 0;
}
async function fDd(n, e) {
  let r = Z().listedCopyHashes;
  if (!HTo() || Zn() || r.size === 0) return;
  try {
    let h = new Date().toISOString();
    for (let [f, { foldedId: p, hash: a }] of r) {
      let o = n.find((y) => Ft(ff(y)) === p);
      if (o === void 0) continue;
      let m = ff(o),
        { plugins: c } = await hp(e);
      if (
        (!die(m) &&
          ((c[m]?.[0]?.version ?? o.manifest.version) === void 0 ||
            (o.extractedFrom ?? o.path) !== f)) ||
        c[m]?.some((y) => y.installPath === f && y.copyHash === a)
      )
        continue;
      await X3n(
        m,
        {
          ...c[m]?.[0],
          version: V(f).replace(/\.zip$/, ""),
          resolvedVersion: void 0,
          installedAt: h,
          lastUpdated: h,
          installPath: f,
          gitCommitSha: o.gitCommitSha ?? c[m]?.[0]?.gitCommitSha,
        },
        "managed",
        void 0,
        e,
      );
    }
    Zje();
  } catch (h) {
    t(`A listed mod's copy has no install record, so the next session will not prove it: ${d(h)}`, {
      level: "warn",
    });
  }
}
async function f5(n, e, r, h = {}) {
  let f = h.applyStagedInstalls ?? !0,
    p = Z();
  p.partsBeingRebuilt += 1;
  let a = zce();
  using o = {
    [Symbol.dispose]: () => {
      (p.partsBeingRebuilt -= 1), uzl(a);
    },
  };
  let m = yR(),
    { changesLanded: c, holdsSet: y } = m;
  using w = {
    [Symbol.dispose]: () => {
      m.endHoldSetBefore(y);
    },
  };
  let u = Z().organizationAsk,
    P = f && uE() !== "unanswered" ? u.heldReresolve : null;
  if (P) (u.heldReresolve = null), await P().catch(i);
  if ((t("refreshActivePlugins: clearing all plugin caches"), f)) {
    Mdt();
    let g = Z();
    g.installedPluginsSnapshot = g.hooksLoad?.records ?? g.installedPluginsSnapshot;
    let S = g.hookHotReloadSettingsSnapshot === Vje();
    if ((Zje(), S)) g.hookHotReloadSettingsSnapshot = Vje();
  }
  let b =
    s.CLAUDE_CODE_CCR_ONE_PLUGIN_LOAD_PER_RELOAD &&
    !s.CLAUDE_CODE_SYNC_PLUGIN_INSTALL &&
    !W3t() &&
    Z().pluginLoadsRunning === 0;
  if (($c(e, r, b ? "caller" : "clear"), f)) nOl();
  if (b) Bwn(e, r).catch(i);
  let _;
  if (b) {
    let g = oi(e, r),
      S = await g.catch((j) => {
        i(j);
        return;
      });
    if (Z().pluginLoadCacheOnly === g && !W3t()) _ = S;
  }
  (_ ??= await Qv(e, r)), await fDd(_.enabled, e), Wwn();
  let O = Z().pluginLoadCacheOnly;
  await n$s(e), Me.refreshConfig();
  let L = !1;
  try {
    await D5(e, r);
  } catch (g) {
    (L = !0), i(g), t(`refreshActivePlugins: loadPluginHooks failed: ${d(g)}`);
  }
  (a = zce()), Wwn();
  let [R, I, W] = await Promise.all([vwe(e), U6e(e), H(e)]),
    { enabled: k, disabled: v, errors: J, warnings: K } = await R4(_),
    E = [],
    D = [],
    { mcp_count: B, lsp_count: M } = await G(k, E, D, e);
  await I_r(
    k.filter((g) => !Fq(g)),
    E,
  );
  let x = [...K, ...D, ...wIo(k)],
    C = [...J, ...E],
    A = z(n, W);
  if (
    (lt().connectionCache?.forgetListingsOfManyServers({ keepTools: ye() }),
    n.applyRefresh(
      { enabled: k, disabled: v, commands: R, errors: C, warnings: x, agentDefinitions: A },
      h.keepsConnectorList,
    ),
    kIo(e, r),
    !L)
  )
    await r0o(k, e).catch(i), m.reloaded(c);
  let N = k.reduce((g, S) => {
      if (!S.hooksConfig) return g;
      return (
        g +
        Object.values(S.hooksConfig).reduce(
          (j, X) => j + (X?.reduce((Y, q) => Y + q.hooks.length, 0) ?? 0),
          0,
        )
      );
    }, 0),
    T = ao();
  T.isAnnouncingFreshLoad = O !== void 0 && Z().pluginLoadCacheOnly === O;
  try {
    L8.emit();
  } finally {
    T.isAnnouncingFreshLoad = !1;
  }
  return (
    t(
      `refreshActivePlugins: ${k.length} enabled, ${R.length} commands, ${I.length} skills, ${A.allAgents.length} agents, ${N} hooks, ${B} MCP, ${M} LSP`,
    ),
    {
      enabled_count: U(k, (g) => g.isBuiltin !== !0),
      disabled_count: U(v, (g) => g.isBuiltin !== !0),
      command_count: R.length,
      skill_count: I.length,
      agent_count: A.allAgents.length,
      hook_count: N,
      mcp_count: B,
      lsp_count: M,
      error_count: C.length + (L ? 1 : 0),
      errors: C,
      warnings: x,
      agentDefinitions: A,
    }
  );
}
async function G(n, e, r, h) {
  let [f, p] = await Promise.all([
    Promise.all(
      n.map(async (a) => {
        let o = await A_n(a, e, h, { warnings: r });
        return o ? Object.keys(o).length : 0;
      }),
    ),
    Promise.all(
      n.map(async (a) => {
        if (a.lspServers) return Object.keys(a.lspServers).length;
        let o = await igt(a, e, h);
        if (o) a.lspServers = o;
        return o ? Object.keys(o).length : 0;
      }),
    ),
  ]);
  return { mcp_count: f.reduce((a, o) => a + o, 0), lsp_count: p.reduce((a, o) => a + o, 0) };
}
async function hks(n, e, r) {
  Wwn();
  let h = zce(),
    f = n.get().enabled,
    [{ enabled: p, disabled: a, errors: o, warnings: m }, c, y] = await Promise.all([
      oi(e, r).then(R4),
      vwe(e),
      H(e),
    ]),
    w = [],
    u = [],
    { mcp_count: F, lsp_count: P } = await G(p.filter(Yen), w, u, e);
  if (
    (await I_r(
      p.filter((b) => !Fq(b)),
      w,
    ),
    zce() !== h || n.get().enabled !== f)
  )
    return hks(n, e, r);
  if (
    (n.applyJoin(
      {
        enabled: p,
        disabled: a,
        commands: c,
        errors: [...o, ...w],
        warnings: [...m, ...u, ...wIo(p)],
        agentDefinitions: z(n, y),
      },
      F > 0,
    ),
    P > 0)
  )
    kIo(e, r);
}
async function H(n) {
  return GF(jx(), n);
}
function z(n, e) {
  let r = n.flagAgents();
  return r.length === 0 ? e : oJ(e, [...e.allAgents, ...r]);
}
function wqt({ error_count: n, errors: e }) {
  return n - e.length + U(e, B3);
}
async function LSe(n) {
  let e = new Set(n.mcpClients.filter((u) => u.config.pluginSource !== void 0).map((u) => u.name)),
    r,
    h = () => (r ??= JU(n.storageV5)),
    f = await Q3i(n.dynamicMcpConfig ?? {}, n.storageV5, h, MDe());
  for (let u of KLl(n.dynamicMcpConfig)) f.add(u);
  let p = [...f].filter((u) => !e.has(u)).sort(),
    a = [...e].filter((u) => !f.has(u)).sort(),
    o = p.length > 0 || a.length > 0,
    m = j_() && Hce(n.model) && !Nke(n.model),
    c = sv() > 0,
    y = null;
  if (w0t() && !0 && !m && c && !or("lspServers")) {
    let u = pVi()
      ? { hasServers: !1, loaderFailed: !1, loaderFailedApplyHealable: !1, derivationFailed: !1 }
      : await ee(h, n.storageV5, n.credentials);
    if (!rMt()) {
      if (u.hasServers) y = "adds";
      else if (u.loaderFailedApplyHealable) y = "may-add";
    } else if (!u.hasServers && !u.derivationFailed) {
      if (u.loaderFailedApplyHealable) y = "may-remove";
      else if (!u.loaderFailed) y = "removes";
    }
  }
  return {
    mcpServersAdded: p,
    mcpServersRemoved: a,
    toolSearchEnabled: m,
    lspToolChange: y,
    wouldInvalidateCache: (o || y !== null) && !m && c,
  };
}
async function ee(n, e, r) {
  let { enabled: h, errors: f } = await n(),
    p = !1,
    a = f.some(oFe),
    o = f.some(
      (c) =>
        oFe(c) &&
        !(
          c.type === "plugin-not-installed" &&
          c.registryReadFailed !== !0 &&
          c.loadsOnFullLoad !== !0
        ) &&
        !(c.type === "marketplace-not-found" && c.registryReadFailed !== !0) &&
        c.type !== "dependency-version-unsatisfied" &&
        !(c.type === "dependency-unsatisfied" && c.reason !== "not-found"),
    ),
    m = !1;
  for (let c of h) {
    let y = [];
    try {
      let w = await wIs(c, y, e, r);
      if (w !== void 0 && Object.keys(w).length > 0) p = !0;
    } catch {
      m = !0;
    }
    if (y.length > 0) m = !0;
  }
  return { hasServers: p, loaderFailed: a, loaderFailedApplyHealable: o, derivationFailed: m };
}
function i2n(n, e) {
  l("tengu_reload_plugins_cache_impact", {
    mcp_changed: n.mcpServersAdded.length > 0 || n.mcpServersRemoved.length > 0,
    lsp_changed: n.lspToolChange !== null,
    tool_search_on: n.toolSearchEnabled,
    warned: e.warned,
    forced: e.forced,
  });
}
export { MDe, I_r, fDd, f5, hks, wqt, LSe, i2n };
