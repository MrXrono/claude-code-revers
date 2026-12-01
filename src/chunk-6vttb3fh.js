// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, x, j, I, Te, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ci } from "/$bunfs/root/chunk-j1694q4f.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Rs, A6, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { zti, H_d } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { fO } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, HS, ge, Uv } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Ty } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { l7, mat } from "/$bunfs/root/chunk-kbbmkpst.js";
import { tr, Gi } from "/$bunfs/root/chunk-w7t30t52.js";
import { Vle, L2, $c, B2, oi, GM, MNs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { cmt } from "/$bunfs/root/chunk-z17vc8qt.js";
import { _rr } from "/$bunfs/root/chunk-4mtr6f4z.js";
import { w1e, T8, _5 } from "/$bunfs/root/chunk-rw8y43fb.js";
import { gUn, yUn, _Un, XUe, $ls } from "/$bunfs/root/chunk-65zk49er.js";
import { czt, Bor, hls, gls } from "/$bunfs/root/chunk-2n2qgsef.js";
import { vqe, K6, Mls, uzt, Lls } from "/$bunfs/root/chunk-f60ejsr2.js";
import { V6 } from "/$bunfs/root/chunk-dfhe0va7.js";
import { jdn } from "/$bunfs/root/chunk-21fmd1k9.js";
import { Ept, Sfn } from "/$bunfs/root/chunk-mm2m6q24.js";
import { XC } from "/$bunfs/root/chunk-r9drsp56.js";
import { cTe } from "/$bunfs/root/chunk-n6wq2tta.js";
import { _b } from "/$bunfs/root/chunk-2qvzymv8.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
var O3a = "ReadFileForRemote",
  hRt = 4194304,
  Y = 3000000,
  X = f(() =>
    zti()
      .pick({ max_bytes: !0, encoding: !0, anchor: !0, offset: !0 })
      .extend({ path: o().max(w1e) }),
  ),
  q = f(() => X().extend({ permission_context: T8() }).strict()),
  ke = f(() =>
    u({
      file: H_d()
        .pick({
          truncated: !0,
          encoding: !0,
          lossy: !0,
          anchor: !0,
          offset: !0,
          read_bytes: !0,
          total_bytes: !0,
        })
        .extend({ contents: o().refine(D), etag: o().max(64).optional() })
        .optional(),
      error_code: x("stale_root_id")
        .optional()
        .catch(void 0),
    }),
  );
async function I3a(e, s, r) {
  if (Oe(e) && _5(e.permission_context)) throw Error("permission_context is too large");
  let { permission_context: i, path: m, max_bytes: l, ...g } = q().parse(e),
    p = r.launchPermissionContext && fdn(r.launchPermissionContext),
    c,
    n =
      p &&
      (await cmt(
        m,
        l && Math.min(l, Y),
        {
          ...V6(i, p, ci(r.session).originalCwd),
          ...(p.blockReadsOutsideWorkingDirectories && { blockReadsOutsideWorkingDirectories: !0 }),
        },
        { ...g, telemetrySource: "headless_stream" },
      ).catch((S) => {
        if (S instanceof XC && S.errorCode === "stale_root_id") c = S.errorCode;
        return;
      }));
  if (n && !D(n.contents)) throw Error("the file is too large to send back as text");
  return {
    summary: n ? `${n.contents.length} characters` : "read denied",
    output: { file: n, ...(c && { error_code: c }) },
  };
}
function fdn(e) {
  let s = [...Uv()],
    r = mat("policySettings"),
    i = [ge("policySettings")];
  for (let [l, g] of [
    ["userSettings", "userSettings"],
    ["projectSettings", "projectSettings"],
    ["localSettings", "localSettings"],
    ["localSettings", "legacyLocal"],
  ]) {
    let p = g === "legacyLocal" ? HS() : En(g),
      c = _rr(g),
      n = c !== void 0 ? c : p === void 0 ? null : fO(p);
    if (n !== null) s.push(...n.errors), r.push(...l7(n.settings, l)), i.push(n.settings);
  }
  if ((Sfn(Ept(s).slice(0, 10)), Lls())) return;
  let m = L2(
    e,
    r.filter((l) => l.ruleBehavior !== "allow"),
    { announce: !1 },
  );
  return tr(m, Ty) || Gi(m, Ty)
    ? void 0
    : {
        ...m,
        blockReadsOutsideWorkingDirectories: i.some(
          (l) => l?.permissions?.blockReadsOutsideWorkingDirectories,
        ),
      };
}
function D(e) {
  return e.length <= hRt && Buffer.byteLength(y(e)) <= hRt;
}
var M3a = "ListPluginMcpServers",
  D3a = "RelayPluginMcpMessage",
  L3a = "ResolvePluginMcpServer",
  uls = f(() =>
    u({
      pluginId: o(),
      key: o(),
      sources: czt().shape.sources.readonly().optional(),
      remoteSessionId: czt().shape.remoteSessionId,
      servers: o().optional(),
    }),
  ),
  fls = f(() => j(["stdio", "http", "sse"])),
  H = f(() => u({ name: o(), transport: fls(), address: o().optional() })),
  J = f(() => uls().extend(H().shape)),
  Ge = f(() =>
    pt([
      u({ refused: j(["unlisted", "unapproved", "disabled", "policy", "failed"]), message: o() }),
      u({ twin: o() }),
      H().extend({ signature: o().optional() }),
    ]),
  ),
  Q = f(() =>
    u({
      waitMs: T()
        .int()
        .positive()
        .optional()
        .catch(void 0),
      resync: M()
        .optional()
        .catch(void 0),
      registeredHooks: Te(o(), gUn())
        .optional()
        .catch(void 0),
      tasks: M()
        .optional()
        .catch(void 0),
      connected: I(J())
        .max(vqe)
        .optional()
        .catch(void 0),
      declared: M()
        .optional()
        .catch(void 0),
      only: I(o())
        .optional()
        .catch(void 0),
      keeps: I(o())
        .optional()
        .catch(void 0),
      featureFlags: Te(o(), Te(o(), o()))
        .optional()
        .catch(void 0),
    }),
  );
function Z({ type: e, command: s }) {
  return e === "stdio" || (e === void 0 && typeof s === "string");
}
function ee(e, s) {
  let r = e.lastIndexOf("@");
  return `plugin:${r === -1 ? e : e.slice(0, r)}:${s}`;
}
function pls(e) {
  if (!("url" in e)) return;
  return Qe(`${te(e)} ${e.url}`);
}
function te(e) {
  return (
    ("headersHelper" in e && !!e.headersHelper) ||
    ("headers" in e && Object.keys(e.headers ?? {}).length > 0)
  );
}
function ne(e) {
  let s = "url" in e ? GM(e) : null;
  return s === null ? void 0 : Qe(s);
}
async function H3a(e, s, r) {
  let i = uls().parse(e),
    { storageV5: m, credentials: l } = r.toolUseContext();
  if ((Bo(), i.sources === void 0))
    await yUn(r.session, l, { resync: !1, deadline: G(Vle(), s, { unref: !0 }) });
  s.throwIfAborted(), $c(m, l);
  let { enabled: g } = await oi(m, l),
    p = await N(i, r),
    { resolution: c } = await B(i, g, r, p);
  if (!c.isListed) {
    let { refused: b, message: O } = c;
    return { summary: b, output: { refused: b, message: O } };
  }
  if (c.isTwin) return { summary: "twin", output: { twin: c.name } };
  let { name: n, config: S } = c;
  if (p !== void 0 && (await U(p, r)))
    return {
      summary: "failed",
      output: {
        refused: "failed",
        message: `The MCP server "${n}" did not connect: this session does not run every hook of its plugin.`,
      },
    };
  let _ = fls().safeParse(S.type ?? "stdio").data;
  if (_ === void 0)
    return {
      summary: "failed",
      output: {
        refused: "failed",
        message: `The MCP server "${n}" has a transport this session cannot connect.`,
      },
    };
  let z = pls(S),
    w = ne(S);
  return { summary: "resolved", output: { name: n, transport: _, address: z, signature: w } };
}
function oe(e, s) {
  let r = `${_b(s)}_`;
  return e.some((i) => r.startsWith(`${_b(`plugin:${i}`)}_`));
}
async function N(
  { pluginId: e, key: s, sources: r, remoteSessionId: i, servers: m },
  l,
  g = 1 / 0,
) {
  if (r === void 0) return;
  try {
    let p = { sources: [...r], waitMs: g, remoteSessionId: i },
      n = (await Bor(l.toolUseContext(), p)).find(({ row: k }) => k.pluginId === e);
    if (!n?.isWritten) return m === void 0 ? n : void 0;
    await gls(n.plugin, l.toolUseContext());
    let S = { ...n.plugin, mcpServers: hls.get(m ?? "") },
      _ = n.load.enabled.filter((k) => n.unwritten.includes(k)),
      z = [S, ..._],
      w = n.unwritten.flatMap(A6);
    return S.mcpServers === void 0 || oe(w, `plugin:${S.name}:${s}`)
      ? void 0
      : { plugin: S, load: { ...n.load, enabled: z } };
  } catch (p) {
    t(`$.mcp.connect: ${d(p)}`, { level: "warn" });
    return;
  }
}
async function U({ plugin: e, load: s }, r) {
  let i = { sourceName: e.source, pluginPath: e.path };
  return (
    r.session.pluginsSync.settingsInstall.loaded?.plugins?.enabled.includes(e)
      ? [s, await _Un([e], r.toolUseContext().storageV5)]
      : [s]
  ).some(({ enabled: g, errors: p }) => {
    let c = g.map((n) => ({ ...n, modulePath: void 0 }));
    return XUe(i, { enabled: c, errors: p }, void 0);
  });
}
async function B({ pluginId: e, key: s, inline: r }, i, m, l) {
  let { storageV5: g, credentials: p } = m.toolUseContext(),
    c = l?.plugin ?? i.find((S) => Rr(S.source) === Rs && B2(S.path) === e),
    n = await jdn({
      pluginId: c?.source ?? "",
      key: s,
      storageV5: g,
      credentials: p,
      dynamicServers: {},
      load: l?.load,
      inline: r,
    });
  return { plugin: c, resolution: n };
}
function N3a(e, s, r) {
  return uzt("plugins", e, s, r);
}
async function F3a(e, s, r) {
  let i = Q().safeParse(e ?? {}).data,
    { list: m } = K6.of(r.session),
    l = mls(i ?? {}),
    g = await m(
      "plugins",
      async (...p) => {
        let c = await l(...p);
        return ((lt().pluginFeatureFlags = new Map(Object.entries(i?.featureFlags ?? {}))), c);
      },
      s,
      r,
      !1,
      { tasks: i?.tasks },
    );
  return { ...g, output: { ...g.output, hooksChecked: !0 } };
}
function mls({
  waitMs: e = 1 / 0,
  resync: s = !1,
  registeredHooks: r,
  connected: i = [],
  declared: m = !0,
  only: l,
  keeps: g = [],
}) {
  return async function (c, n) {
    let { storageV5: S, credentials: _ } = n.toolUseContext(),
      z = G(Math.min(Vle(), e), c, { unref: !0 });
    if (m || s || i.some((h) => !h.sources)) await yUn(n.session, _, { resync: s, deadline: z });
    c.throwIfAborted(), $c(S, _);
    let w = await Mls(n),
      k = await oi(S, _),
      b = new Map(k.enabled.map((h) => [h.source, { folder: B2(h.path), pluginPath: h.path }])),
      O = {},
      A = 0,
      L = 0;
    for (let [h, C] of m ? Object.entries(w) : []) {
      let { pluginSource: v } = C,
        R = v && b.get(v);
      if (!R || Rr(v) !== Rs || !Z(C) || l?.includes(h) === !1 || i.some((W) => W.name === h))
        continue;
      let P = cTe(h)?.serverName,
        F = P && ee(R.folder, P);
      if (F !== h) {
        A++;
        continue;
      }
      let E = { sourceName: v, pluginPath: R.pluginPath };
      if (XUe(E, k, r?.[R.folder])) {
        L++;
        continue;
      }
      O[F] = C;
    }
    let V = await Promise.all(i.map((h) => N(h, n, e)));
    for (let [h, C] of i.entries()) {
      let v = V[h],
        { plugin: R, resolution: P } = await B(C, k.enabled, n, v);
      if (
        R === void 0 ||
        !P.isListed ||
        P.isTwin ||
        P.name !== C.name ||
        (P.config.type ?? "stdio") !== C.transport ||
        pls(P.config) !== C.address ||
        (C.inline !== void 0 && MNs({ own: C.inline }, w).suppressed[0])
      )
        continue;
      let F = r?.[C.pluginId],
        E = { sourceName: R.source, pluginPath: R.path };
      if (v === void 0 ? XUe(E, k, F === void 0 ? [$ls] : F) : await U(v, n)) {
        L++;
        continue;
      }
      O[P.name] = P.config;
    }
    for (let h of g) {
      let C = K6.of(n.session).listed.plugins.get(h);
      Object.assign(O, C && { [h]: C.config });
    }
    if (A > 0) a("ccs_plugin_mcp", "named_otherwise_by_manifest");
    if (L > 0) a("ccs_plugin_mcp", "hooks_differ");
    return O;
  };
}
export { O3a, hRt, I3a, fdn, M3a, D3a, L3a, uls, fls, pls, H3a, N3a, F3a, mls };
