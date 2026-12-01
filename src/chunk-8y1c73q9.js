// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vT, U6, Bu } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { da } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { K8t, r0t, jWs } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Es } from "/$bunfs/root/chunk-0pz3wppe.js";
import { fO } from "/$bunfs/root/chunk-92yg74mg.js";
import { En } from "/$bunfs/root/chunk-xs6bnakv.js";
import { FEt, ZK, J$, Yg, Pdt, Dkd, Ldo } from "/$bunfs/root/chunk-wpd5bq1b.js";
import { iYt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { eGe, nrt, tGe } from "/$bunfs/root/chunk-w1xvdp8r.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var w = /^[a-z_]{2,}:\[?[^/]*\]?$/;
function XBn(e) {
  let n = [
      e.launchDirReal,
      e.launchDir,
      ...(e.sync !== void 0
        ? [e.sync.rootReal, ...(e.sync.root !== void 0 ? [e.sync.root] : [])]
        : []),
      ...e.extraReach,
    ].filter((i) => !w.test(i)),
    r = n.find((i) => !J$(i));
  if (r !== void 0)
    return (
      t(
        `[deviceHooks] reach: a root that is not an absolute path (${JSON.stringify(r)}) \u2014 everything on this machine counts as in the cloud session's reach`,
        { level: "warn" },
      ),
      [ZK]
    );
  return n.map((i) => Yg(i.replace(/\/+$/, "")) || "/");
}
function y(e, o) {
  return (e.length === 1 && e[0] === ZK) || o.some((n) => !J$(n));
}
function P(e, o) {
  let n = XBn(o);
  return y(n, e) || e.some((r) => n.some((i) => Pdt(i, Yg(r))));
}
function _us(e, o) {
  let n = XBn(o);
  return y(n, e) || e.some((r) => n.some((i) => Pdt(Yg(r), i)));
}
function v(e) {
  switch (e.type) {
    case "command":
      return e.args === void 0 ? e.command : [e.command, ...e.args].join(" ");
    case "http":
      return e.url;
    case "prompt":
    case "agent":
      return e.prompt;
    case "mcp_tool":
      return `${e.server}/${e.tool}`;
    case "script":
      return e.file ?? jWs(e.script ?? "");
  }
}
function c2t(e) {
  return da(v(e), { maxCodeUnits: 200 });
}
async function iJa(e, o, n, r = {}) {
  let i = [
    ...(r.sourceFile !== void 0 ? [r.sourceFile] : []),
    ...(r.pluginRoot !== void 0 ? [r.pluginRoot] : []),
  ];
  for (let u of i) {
    let h = await n.realpath(u).catch(() => null);
    if (h === null || _us([u, h], o) || (u === r.pluginRoot && P([u, h], o)))
      return {
        kind: "source_in_reach",
        notice: `"${c2t(e)}" is configured in a place the cloud session can write on this machine (${da(u, { maxCodeUnits: 200 })}), so it is not run for the cloud session from this machine.`,
      };
  }
  if (e.type !== "command") return { kind: "not_command", hookType: e.type };
  let s = FEt(e, {
    home: n.home,
    projectDir: o.projectDir,
    hookCwd: o.projectDirReal,
    defaultShell: n.defaultShell,
    shellPrefix: n.shellPrefix,
    ...(r.pluginRoot !== void 0 && { pluginRoot: r.pluginRoot }),
  });
  if (s.kind !== "script")
    return {
      kind: "opaque",
      reason: s.reason,
      notice: `"${c2t(e)}" is not a single script this machine can pin, so it is not run for the cloud session from this machine: it would run whatever it names in the checkout, which the session may have written. Point it at one script outside the checkout (under ~/.claude, say).`,
    };
  let l = da(s.rawPath, { maxCodeUnits: 200 }),
    { located: d, digest: m } = await D(s.resolvedPath, o, n, r.resolved);
  if (d.realPath === null || m === null || !m.ok)
    return {
      kind: "unverifiable",
      rawPath: l,
      missing: d.realPath === null && d.missing,
      notice: `${l} could not be read and pinned (missing, too large, not a regular file, more than one hard link, or it resolves to a file this machine does not read as a hook script), so its hook is not run for the cloud session from this machine.`,
    };
  let a = {
    pinnedTarget: { path: s.resolvedPath, realPath: d.realPath, sha256: m.sha256 },
    bytes: m.bytes,
    rawPath: l,
    interpreter: s.interpreter,
    site: s.site,
  };
  if (_us([s.resolvedPath, d.realPath], o))
    return {
      kind: "script_in_reach",
      ...a,
      notice: `"${c2t(e)}" sits where the cloud session can write on this machine (the checkout, the synced directory or a sandbox write inlet), so it is not run for the cloud session from this machine. Move the script outside the checkout (under ~/.claude, say).`,
    };
  return { kind: "script_outside_reach", ...a };
}
async function D(e, o, n, r) {
  let i = r?.get(e);
  if (i) return i;
  let s = (async () => {
    let l = await Dkd(e, o, n),
      d = l.realPath === null ? null : await Ldo(l.realPath, n);
    return { located: l, digest: d };
  })();
  return (r?.set(e, s), s);
}
function aJa() {
  return {
    stickyRoots: new Set(),
    pinnedScopes: new Set(),
    pinnedRoots: new Map(),
    syncRoots: new Set(),
    reachBaseline: null,
    commonRoots: null,
  };
}
function lJa(e) {
  let o = { ...T(e.launchDir), ...e.deps },
    { memory: n } = e;
  (n.reachBaseline ??= new Map(Es.map((c) => [c, o.scopeWriteEntries(c)]))),
    (n.commonRoots ??= o.commonWriteRoots());
  let { reachBaseline: r, commonRoots: i, syncRoots: s, stickyRoots: l } = n,
    d = (c) => {
      s.add(c),
        o.realpath(c).then(
          (a) => s.add(a),
          () => {},
        );
    },
    m = async () => {
      let c = o.addedDirectories().flatMap((a) => {
        try {
          return [Dt(a, e.launchDir)];
        } catch {
          return [];
        }
      });
      return [...c, ...(await Promise.all(c.map((a) => o.realpath(a).catch(() => a))))];
    };
  return {
    noteSyncRoot: d,
    async current() {
      let c = !1,
        a = (g) =>
          o.realpath(g).then(
            (S) => (J$(S) ? S : g),
            () => ((c = !0), g),
          ),
        u = await a(e.launchDir),
        h = await a(e.projectDir),
        p = null;
      try {
        p = e.syncRoot();
      } catch {
        c = !0;
      }
      if (p !== null) s.add(p), s.add(await a(p));
      let f = p === null ? void 0 : { rootReal: await a(p), root: p },
        R = C([
          ...(e.repoRoot !== null ? [e.repoRoot, await a(e.repoRoot)] : []),
          ...s,
          ...(await m()),
        ]),
        k = await a(e.configHome);
      if (
        (await r0t({
          stickyRoots: l,
          pinnedScopes: n.pinnedScopes,
          pinnedRoots: n.pinnedRoots,
          baseRoots: [...K8t({ launchDir: e.launchDir, launchDirReal: u }), ...R],
          reachBaseline: r,
          scopeSettingsFile: o.scopeSettingsFile,
          realpath: o.realpath,
          commonRoots: () => i,
          scopeRoots: o.scopeWriteRoots,
        }).catch(() => {
          c = !0;
        }),
        c)
      )
        t(
          "cloud session reach: a base root did not resolve (or sync state could not be read); every hook is treated as in reach for this answer",
          { level: "warn" },
        );
      return {
        launchDir: e.launchDir,
        launchDirReal: u,
        configHomeReal: k,
        projectDir: e.projectDir,
        projectDirReal: h,
        ...(f !== void 0 && { sync: f }),
        extraReach: c ? ["/"] : C([...R, ...l]),
      };
    },
  };
}
function T(e) {
  return {
    realpath: iYt().realpath,
    commonWriteRoots: () => nrt(e),
    scopeWriteRoots: (o, n) => tGe(e, o, n),
    scopeWriteEntries: (o) => {
      let n = eGe(o, e),
        r = En(o);
      if (o === "policySettings" || !r) return n;
      let i = fO(r, o === "flagSettings" ? (vT() ?? U6()) : void 0);
      if (i.errors.some((s) => (s.severity ?? "fatal") === "fatal"))
        return (
          t(
            `cloud session reach: the ${o} settings file could not be read or parsed at attach; its write grants are unknown, so every hook counts as in the session's reach`,
            { level: "warn" },
          ),
          [ZK]
        );
      return C([...eGe(o, e, i.settings), ...n]);
    },
    scopeSettingsFile: (o) => En(o) ?? null,
    addedDirectories: () => Bu(),
  };
}
export { XBn, _us, c2t, iJa, aJa, lJa };
