// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, Ze, H, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Os } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { GW } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { l, dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ur, en, ti } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { hXe, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { mw, VIe, Vn, FD, Lo, Gh, zin } from "/$bunfs/root/chunk-km97xqf9.js";
import { qs } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Qd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Xt, Xl, nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { fI } from "/$bunfs/root/chunk-92yg74mg.js";
import { En, sR } from "/$bunfs/root/chunk-xs6bnakv.js";
import { lZ } from "/$bunfs/root/chunk-12d113ev.js";
import { YXt, qQn, YJ, lWo, np, dWo, Gbe, XXt } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { WHn } from "/$bunfs/root/chunk-gw60eh8h.js";
import { PB, GPe, C$ } from "/$bunfs/root/chunk-gtkb116k.js";
import { A$, jze, ecd, tcd, Ry } from "/$bunfs/root/chunk-nctk1ycw.js";
import { DD } from "/$bunfs/root/chunk-551rmmxf.js";
import { bp, Qr } from "/$bunfs/root/chunk-65c7tjb8.js";
import { rK } from "/$bunfs/root/chunk-67afmpra.js";
import {
  yr,
  I2,
  y4n,
  bxl,
  O0s,
  kwn,
  $Ll,
  yIr,
  Vgt,
  $c,
  YS,
  hc,
  sb,
  dJ,
  pv,
  hp,
  ENs,
  Qv,
  oi,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { y1o, mGe, $Jn, kbe } from "/$bunfs/root/chunk-xwmvshwe.js";
import { xde } from "/$bunfs/root/chunk-nmxv13n0.js";
import { yot, ivn, ose, ff, lvn, _ot, h_t } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { JNo, Sx, nB, e3e, PWe } from "/$bunfs/root/chunk-jss43h1e.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import {
  yGn,
  Bpt,
  CRi,
  RRi,
  c_s,
  upn,
  yDe,
  fPt,
  xRi,
  pPt,
  fpn,
  imr,
  amr,
} from "/$bunfs/root/chunk-zq0e27fe.js";
import { LXa, HXa, ius, NXa, aus, FXa, _Qe } from "/$bunfs/root/chunk-jfbaptqx.js";
import { DBe, iDe } from "/$bunfs/root/chunk-4ac1x6qr.js";
import { PO, Ad, l_, tq } from "/$bunfs/root/chunk-bbh90v3q.js";
import { Vmt } from "/$bunfs/root/chunk-hj3ywchf.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { createHash as G, randomUUID as le } from "crypto";
import { readFile as x, stat as de } from "fs/promises";
import { join as B } from "path";
import { basename as re } from "path";
function Nor(e, n) {
  let a = Ymi(n);
  return a === null
    ? e
    : `${e}
${Fe.warning} ${a}`;
}
function Ymi(e) {
  try {
    if (e === void 0 || e === "managed") return null;
    let n = FD(e),
      a = En(n);
    if (a === void 0 || (n === "userSettings" && re(a) === fI.cowork)) return null;
    if (kwn(n) || (n !== "userSettings" && O0s(a))) return null;
    let f = sR(n).filter((u) => u.file === a && u.severity !== "warning"),
      [m] = f;
    if (m === void 0) return null;
    let r = f.length - 1,
      g =
        m.path !== ""
          ? `its "${nt(m.path, 80)}" ${r > 0 ? `and ${r} other ${P(r, "value")} are` : "is"} not valid`
          : m.errorClass === "unreadable"
            ? "it could not be read"
            : "it is not a JSON object";
    return `${Xl(a)} does not load (${g}), so Claude Code ignores the whole file, including anything this command wrote there. Fix the file, then run this command again if its change is missing. If a newer Claude Code wrote the file, update Claude Code instead.`;
  } catch (n) {
    return (
      t(`settings file check after a plugin command skipped: ${d(n)}`, { level: "warn" }), null
    );
  }
}
class VUe extends A {
  result;
  pluginCommandErrorCategory;
  constructor(e, n = {}) {
    super(e, "plugin operation returned a failure result");
    if (
      ((this.name = "PluginOperationFailedError"),
      (this.result = n),
      n.failureCode === "invalid_plugin_id" ||
        n.failureCode === "plugin_folder_held" ||
        n.failureCode === "engine_range" ||
        n.failureCode === "install_records_unreadable" ||
        n.failureCode === "directory_identity_changed" ||
        n.failureCode === "directory_binding_unreadable" ||
        n.failureCode === "directory_loaded")
    )
      this.pluginCommandErrorCategory = "validation";
  }
}
function X(e) {
  let n =
    e.kind === "command_source"
      ? [e.kind, e.pluginId, e.command, e.mode, e.catalogRevision]
      : [e.kind, e.pluginId, e.command, e.archiveUrl, e.catalogRevision];
  return G("sha256").update(y(n), "utf8").digest("hex");
}
function Xmi(e) {
  return { ...e, sha256: X(e) };
}
function Y(e, n) {
  return n === void 0 ? e : { ...e, acceptCommandMatched: j(n, e) };
}
async function Q(e, n, a) {
  return {
    kind: "entry_helper",
    pluginId: n,
    command: e.command,
    archiveUrl: zin(e).destination,
    catalogRevision: await Z(n, a),
  };
}
async function Z(e, n) {
  let a = `unreadable:${le()}`;
  if (ae() && n !== void 0) return a;
  let { marketplace: f } = Vn(e),
    m = f === void 0 ? void 0 : YS(await hc(n), f);
  if (m === void 0) return a;
  if (m.source.source === "claudeai") return a;
  let r = m.installLocation;
  try {
    if (m.source.source === "github" || m.source.source === "git") {
      if (
        await de(B(r, ".git")).then(
          () => !0,
          () => !1,
        )
      ) {
        let u = hXe(r, {}),
          c = await dt(Wt(), [...u.inCheckoutArgs, "rev-parse", "HEAD"], {
            cwd: r,
            env: u.env,
            stdin: "ignore",
          });
        return c.code === 0 ? `git:${c.stdout.trim()}` : a;
      }
      if (sb(r) === void 0) {
        let u = (await x(B(r, WHn), "utf8")).trim();
        return /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/i.test(u) ? `gcs:${u}` : a;
      }
    }
    return m.source.source === "settings"
      ? `settings:${ue([await J(r), T(m.source)])}`
      : `sha256:${await J(r)}`;
  } catch {
    return a;
  }
}
async function J(e) {
  let n = (r) => ["ENOENT", "ENOTDIR"].includes(b(r) ?? ""),
    a,
    f = !0;
  try {
    a = await x(B(e, ".claude-plugin", "marketplace.json"), "utf8");
  } catch (r) {
    if (!n(r)) throw r;
    (a = await x(e, "utf8")), (f = !1);
  }
  let m = f
    ? await x(B(e, "package.json"), "utf8").catch((r) => {
        if (n(r)) return null;
        throw r;
      })
    : null;
  return G("sha256")
    .update(y([T(te(qs(a))), m === null ? null : T(te(qs(m)))]), "utf8")
    .digest("hex");
}
function ue(e) {
  return G("sha256").update(y(e), "utf8").digest("hex");
}
function T(e) {
  if (Array.isArray(e)) return ["[", ...e.map(T)];
  if (De(e))
    return [
      "{",
      ...Object.keys(e)
        .sort()
        .map((n) => [n, T(e[n])]),
    ];
  return e;
}
function j(e, n) {
  return e !== void 0 && e.trim().toLowerCase() === X(n);
}
async function tQe(e) {
  let n = e.failureCode !== void 0 && ce.has(e.failureCode) ? e : { ...e, shownCommand: void 0 };
  await bp(
    GW(y({ ...n, nonce: K.value })) +
      `
`,
  );
}
var K = se({ value: void 0 }, (e) => {
  e.value = void 0;
});
function For() {
  return K.value;
}
function $or() {
  (K.value = s.CLAUDE_CODE_RESULT_NONCE || void 0), s.unset("CLAUDE_CODE_RESULT_NONCE");
}
var ce = new Set([
  "command_source_refused",
  "command_source_declined",
  "entry_helper_unconfirmed",
  "entry_helper_declined",
]);
function z(e, n) {
  if (e instanceof VUe) return e.result.failureCode ?? "op_failed";
  if (e instanceof np && n === "update") {
    let a = e.telemetryMessage;
    if (a.startsWith(y1o)) return a.slice(y1o.length);
  }
  return Jmi(e);
}
function Jmi(e) {
  let n = y4n(e);
  if (n !== void 0) return n;
  if (e instanceof np) return XXt(e).code;
  if (e instanceof I2) return `claudeai_${e.code}`;
  return `error_${V(kbe(e))}`;
}
function V(e) {
  return e.replaceAll("-", "_");
}
var pe = {
    invalid_plugin_id: "validation",
    plugin_folder_held: "validation",
    engine_range: "validation",
    marketplace_policy_blocked: "policy",
    plugin_policy_blocked: "policy",
    dependency_policy_blocked: "policy",
    directory_unavailable: "network",
    directory_off: "validation",
    directory_not_in_session: "validation",
    installed_from_other_marketplace: "validation",
    dependency_pinned_version_unsatisfied: "validation",
    directory_listing_not_installable: "validation",
    directory_identity_changed: "validation",
    directory_binding_unreadable: "validation",
    replace_unavailable: "validation",
    replace_needs_full_id: "validation",
    replace_needs_fresh_listing: "network",
    install_records_unreadable: "validation",
    not_installed: "validation",
    not_installed_at_scope: "validation",
    already_in_goal_state: "validation",
    settings_still_on: "validation",
  },
  fe = {
    install: "claude plugin install failed with an unclassified error",
    uninstall: "claude plugin uninstall failed with an unclassified error",
    enable: "claude plugin enable failed with an unclassified error",
    disable: "claude plugin disable failed with an unclassified error",
    "disable-all": "claude plugin disable --all failed with an unclassified error",
    update: "claude plugin update failed with an unclassified error",
    prune: "claude plugin prune failed with an unclassified error",
  };
function M(e, n) {
  return n.length === 0
    ? e
    : [e.trimEnd(), ...n].join(`
`);
}
async function dzt(e, n, a, f, m, r, g = []) {
  if (n === "install" && m === void 0 && process.stdout.isTTY) lZ(!1);
  let u = e instanceof VUe ? e.result.failureCode : void 0,
    c = kbe(e),
    o = c === "unknown" && u !== void 0 ? (pe[u] ?? c) : c,
    h = n === "disable-all" ? "disable" : n === "prune" ? void 0 : n;
  if (m && h) {
    let S = e instanceof VUe ? e.result : {};
    await tQe({
      command: h,
      outcome: "failed",
      ...(n === "disable-all" ? { all: !0 } : { plugin: a }),
      pluginId: S.pluginId ?? m.pluginId ?? r,
      scope: m.scope,
      message: Gh(M(d(e), g)),
      failureCode: z(e, n),
      commandFailed: e instanceof dWo || void 0,
      alreadyInGoalState: S.alreadyInGoalState,
      installedScope: S.installedScope,
      reverseDependents: S.reverseDependents,
      dependencies: S.dependencies,
      disableFirst: S.disableFirst,
      governingScope: S.governingScope,
      shownCommand: m.shownCommand && Xmi(m.shownCommand),
    });
  }
  if (e instanceof np && (n === "install" || n === "update")) {
    if ((console.error(Gh(M(d(e), g))), n === "install")) {
      let { code: S, kind: k } = XXt(e);
      if (k === "bad") await en("cli_plugin_install", S);
      else await ti("cli_plugin_install", S);
    } else if (n === "update") await ti("cli_plugin_update", z(e, "update"));
    return Qr(1);
  }
  let _ = e instanceof I2 ? `claudeai_${e.code}` : void 0;
  if (o === "unknown" && !(e instanceof VUe) && _ === void 0) i(Ze(H(e), fe[n]));
  else t(`Plugin command "${n}" failed: ${d(e)}`, { level: "error" });
  let C = a ? `${n} plugin "${a}"` : n === "disable-all" ? "disable all plugins" : `${n} plugins`;
  console.error(Gh(M(Ad(`Failed to ${C}: ${d(e)}`), g)));
  let I = _ ?? (u !== void 0 && (c === "unknown" || u === "not_installed") ? u : V(o));
  switch (n) {
    case "install":
      await en("cli_plugin_install", I);
      break;
    case "uninstall":
      await en("cli_plugin_uninstall", I);
      break;
    case "update":
      await en("cli_plugin_update", I);
      break;
    case "enable":
      await en("cli_plugin_enable", "cli_plugin_enable_failed");
      break;
    default:
      break;
  }
  let v = a ? await _Qe(r ?? a, Ry(), f) : {};
  return (
    await dl("tengu_plugin_command_failed", {
      command: p(n),
      error_category: p(o),
      ...{ failure_code: me(u) },
      ...v,
      ...(r !== void 0 ? { aliased_id: !0 } : {}),
    }),
    Qr(1)
  );
}
function q(e, n, a = "") {
  let f = {};
  for (let g of e) {
    let { key: u, raw: c } = ius(g),
      o = Xt(`${a}${u}`),
      h = (c.split(/\r\n|\r|\n/, 1)[0] ?? "").trim(),
      _ = Object.hasOwn(n, u) ? n[u] : void 0;
    if (!_) {
      let C = Object.keys(n).map((I) => Xt(`${a}${I}`));
      throw Error(
        `--config key "${o}" isn't declared in this plugin's userConfig.` +
          (C.length > 0 ? ` Known keys: ${C.join(", ")}.` : ""),
      );
    }
    if (h === "")
      throw Error(`--config ${o}: value is empty. Omit the flag to leave "${o}" unset.`);
    if (_.type === "number") {
      let C = Number(h);
      if (Number.isNaN(C)) throw Error(`--config ${o}: "${h}" is not a number`);
      f[u] = C;
    } else if (_.type === "boolean") {
      let C = Vmt(h);
      if (C === void 0)
        throw Error(`--config ${o}: "${h}" is not a boolean (use true/false, 1/0, yes/no, on/off)`);
      f[u] = C;
    } else f[u] = h;
  }
  let m = DD(n, (g, u) => Object.hasOwn(f, u)),
    r = ose(f, m);
  if (!r.valid) throw Error(`--config validation failed: ${r.errors.map((g) => Xt(g)).join("; ")}`);
  return f;
}
async function ge(e, n, a) {
  $c(a);
  let { enabled: f, disabled: m } = await Qv(a),
    r = lvn([...f, ...m], e),
    g = n ?? [],
    u = g.length > 0;
  if (!r) {
    if (u)
      throw Error(
        `--config was given but plugin "${e}" failed to load after install \u2014 run \`claude plugin list\` to see why.`,
      );
    return { hint: "" };
  }
  let c = r.manifest.userConfig,
    o = c && Object.keys(c).length > 0 ? c : void 0,
    h = g.map(ius).some(({ key: O }) => !(o && Object.hasOwn(o, O))),
    { local: _, remoteCount: C } = LXa(r),
    { bundles: I, unreadable: v } =
      _.length > 0 && (r.enabled || h) ? await HXa(r, _, a) : { bundles: [], unreadable: [] },
    S = { unreadable: v, remoteCount: C };
  if (u) {
    if (!o && I.length === 0)
      throw Error(
        `--config was given but plugin "${e}" declares no userConfig options` +
          (_.length > v.length ? " and its bundled MCP servers declare no user_config." : ".") +
          aus(S),
      );
    let { pluginPairs: O, bundlePairs: F } = NXa(g, o, I, S),
      U = o && O.length > 0 ? q(O, o) : void 0,
      oe = I.flatMap((N) => {
        let L = F.get(N.serverName);
        return L ? [{ bundle: N, values: q(L, N.schema, `${N.serverName}.`) }] : [];
      });
    if (o && U) await _ot(ff(r), U, o, a);
    for (let { bundle: N, values: L } of oe)
      await ivn(r.repository, N.serverName, L, N.schema, a),
        (N.existingConfig = (await yot(r.repository, N.serverName)) ?? {});
  }
  let k = [],
    R;
  if (o) {
    let O = Object.keys(await h_t(r));
    if (O.length > 0) {
      let F = O.filter((U) => o[U]?.required === !0);
      (R = O.length),
        k.push(
          `${O.length} userConfig ${P(O.length, "option")} not yet set` +
            (F.length > 0 ? ` (${F.length} required)` : "") +
            ` \u2014 run /plugin configure ${e} in Claude Code, or pass --config KEY=VALUE.`,
        );
    }
  }
  if (r.enabled)
    for (let O of I) {
      let F = FXa(O, r.name);
      if (F) k.push(F);
    }
  return {
    hint: k.join(`
`),
    unsetOptionCount: R,
  };
}
async function ee(
  e,
  n,
  { yes: a = !1, acceptedCommand: f, acceptCommand: m, onShown: r, storageV5: g } = {},
) {
  if (typeof n.source !== "object" || n.source.source !== "command") return;
  if (PB()) {
    Os(`${GPe()}
`);
    return;
  }
  if (n.source.mode === "link" && E() === "windows") {
    Os(`${qQn}
`);
    return;
  }
  let u = n.source.command,
    c = YJ(n.source);
  if (f === c && !YXt()) return;
  let o = {
    kind: "command_source",
    pluginId: e,
    command: u,
    mode: n.source.mode === "link" ? "link" : "copy",
    catalogRevision: await Z(e, g),
  };
  r?.({
    ...Y(o, m),
    ...(f !== void 0 && { previousAcceptance: f !== c ? "changed" : "unreliable" }),
  });
  let { name: h, marketplace: _ } = Vn(e),
    C = Xt(h ?? "", 200),
    I = Xt(_ ?? "", 200),
    v =
      `"${C}" is installed by running a command from marketplace "${I}" on this machine` +
      (f === void 0
        ? ""
        : f !== c
          ? " \u2014 and that command (or how its output is used) CHANGED since you accepted it"
          : " \u2014 your earlier acceptance is recorded where it cannot be relied on (a plugins root inside a workspace, on a network location, or one that could not be resolved), so please confirm it again") +
      `:
  ${u}
  (${lWo(n.source)})
`;
  Os(v);
  let S = await W({ yes: a, acceptCommand: m, shown: o, disclosure: v });
  return S === "accepted"
    ? { kind: "accepted", grantKey: c }
    : S === "declined"
      ? { kind: "declined" }
      : void 0;
}
async function W({ yes: e = !1, acceptCommand: n, shown: a, disclosure: f = "" }) {
  let m = process.stdout.isTTY && process.stdin.isTTY;
  if (e || (a !== void 0 && j(n, a))) {
    if (!rK()) return "accepted";
    if (!m)
      return (
        Os(`${e ? "-y/--yes" : "--accept-command"} is ignored inside a Claude Code session: run this in your own terminal to accept the command shown above.
`),
        "unconfirmed"
      );
  }
  if (!m && n !== void 0 && a !== void 0 && !j(n, a))
    return (
      Os(`--accept-command does not name the command shown above (it may have changed since it was shown), so it was not run. Show it to the person again before accepting it.
`),
      "unconfirmed"
    );
  if (!m)
    return (
      Os(
        rK()
          ? `Not an interactive terminal, so the command was only displayed, not accepted. Run this in your own terminal (outside the Claude Code session) to confirm the command shown above.
`
          : `Not an interactive terminal, so the command was only displayed, not accepted. Re-run in a terminal to confirm it, or pass -y/--yes to accept the command shown above.
`,
      ),
      "unconfirmed"
    );
  return (await iDe("Run this command now?", process.stdin, {
    ignoreAnswersWithinMs: DBe,
    reaskPreamble: f,
  }))
    ? "accepted"
    : "declined";
}
async function v3a(e, n = {}, a) {
  let { name: f, marketplace: m } = Vn(e);
  if (!f) return null;
  let r = m ?? n.resolvedMarketplace;
  if (!r)
    try {
      r = (await amr(f, a))?.marketplace;
    } catch (_) {
      if (_ instanceof np) return null;
      throw _;
    }
  if (!r) return null;
  let g = `${f}@${r}`;
  if (await c_s(g, n.scope ?? "user", a)) return null;
  let u = await fpn(g, void 0, a);
  if (u === null) return null;
  let c = `${imr(u)}
`;
  Os(c);
  let o = await Q(u, g, a);
  n.onShown?.(Y(o, n.acceptCommand));
  let h = await W({ yes: n.yes, acceptCommand: n.acceptCommand, shown: o, disclosure: c });
  return h === "accepted" ? u : h;
}
async function E3a(e, n = {}, a) {
  let { name: f, marketplace: m } = Vn(e);
  if (!f) return;
  let r = await hc(a),
    g = m,
    u;
  if (!g) {
    let k;
    try {
      k = await amr(f, a);
    } catch (R) {
      if (R instanceof np) return;
      throw R;
    }
    if (!k) return;
    (g = k.marketplace), (u = k.entry), n.onResolvedMarketplace?.(g);
  }
  let c = YS(r, g);
  if (C$(c?.source)) return;
  let o = `${f}@${g}`,
    h = u && n.acceptCommand === void 0 ? { entry: u } : void 0;
  if (!h) {
    let k = await yGn(g, c, a);
    n.onMarketplaceRefreshResult?.(k);
    try {
      h = await dJ(o, a);
    } catch (R) {
      if (R instanceof np) return;
      throw R;
    }
  }
  let _ = h ? Gbe(h.entry.source) : void 0;
  if (!h || !_) return;
  let C = (ae() && a !== void 0 ? await hp(a) : pv()).plugins[o] ?? [],
    I = YJ(_),
    v = !YXt(),
    S = v && C.some((k) => k.sourceCommand === I);
  if (await yIr(o, n.scope ?? "user", a)) {
    if (!S) {
      let k = C.every((R) => R.sourceCommand === void 0);
      Os(
        `"${Xt(Vn(o).name ?? "", 200)}" is already installed, and its marketplace ` +
          (k
            ? "entry now installs it by running a command on this machine that has not been reviewed yet."
            : "has since changed the command that installs it (or how its output is used).") +
          ` Review and accept it: ${mw("plugin update", o, { extra: (n.scope ?? "user") === "user" ? void 0 : `--scope ${n.scope}`, fallback: "an explicit plugin update reviews it" })}.
`,
      );
    }
    return;
  }
  if (S) return { kind: "accepted", grantKey: I };
  return ee(o, h.entry, {
    yes: n.yes,
    acceptedCommand: v ? C.find((k) => k.sourceCommand !== void 0)?.sourceCommand : void 0,
    acceptCommand: n.acceptCommand,
    onShown: n.onShown,
    storageV5: a,
  });
}
async function T3a(e, n = "user", a, f, m, r, g, u = {}) {
  let c = [];
  try {
    let o = await upn(
      u.resolvedPlugin ?? e,
      n,
      {
        shownSourceCommand: f,
        shownEntryHelper: m,
        announceRefreshResult: g,
        replaceInstalledCopy: u.replaceInstalledCopy,
        gitHubHttpsFallback: bxl((k) => {
          c.push(k);
        }),
      },
      r,
    );
    if (!o.success) throw new VUe(o.message, o);
    if (o.commandPrinted) u.onCommandPrinted?.();
    let h = o.pluginId || e,
      _ = o.scope || n;
    l("tengu_plugin_installed_cli", {
      ...(await _Qe(h, Ry(), r)),
      plugin_id: mGe(h),
      scope: p(_),
      install_source: w("cli-explicit"),
      ...$Jn(h, ENs(h, { scope: _ })),
      ...JNo({ pluginId: h, surface: "cli", replaced: o.switched !== void 0 }),
      ...(o.aliasedId ? { aliased_id: !0, ...(o.reenabled && { reenabled: !0 }) } : {}),
    });
    let C = "",
      I,
      v = a && a.length > 0 ? !0 : void 0;
    try {
      if (o.nothingWritten) {
        if (v)
          (C = l_(
            `--config values were not saved, because this command changed nothing. To set them, run /plugin configure ${o.pluginId || e} in Claude Code.`,
          )),
            (v = !1);
      } else ({ hint: C, unsetOptionCount: I } = await ge(o.pluginId || e, a, r));
    } catch (k) {
      let R = d(k);
      if ((t(`post-install userConfig step failed: ${R}`, { level: "warn" }), a && a.length > 0))
        (C = l_(`Installed, but --config not applied: ${R}`)), (v = !1);
    }
    let S = Nor(
      [o.message, ...c, ...(C ? [C] : [])].join(`
`),
      o.scope ?? n,
    );
    if (u.json)
      await tQe({
        command: "install",
        outcome: "ok",
        plugin: e,
        pluginId: o.pluginId,
        scope: o.scope || n,
        message: Gh(S),
        commandPrinted: o.commandPrinted,
        configApplied: v,
        unsetOptionCount: I,
        packagesNotInstalled: o.packagesNotInstalled,
        installedVersion: o.installedVersion,
        availableVersion: o.availableVersion,
      });
    return S;
  } catch (o) {
    return dzt(
      o,
      "install",
      e,
      r,
      u.json ? { scope: n, shownCommand: u.shownCommand } : void 0,
      o instanceof VUe && o.result.aliasedId ? o.result.pluginId : void 0,
      c,
    );
  }
}
async function ne(e, n) {
  let a = Bpt(e),
    { enabled: f, disabled: m } = await oi(ae() ? n : void 0),
    r = (ae() && n !== void 0 ? await hp(n) : pv()).plugins,
    [g, u] = e === "user" ? ["managed", "policySettings"] : ["project", "projectSettings"];
  return ecd(
    r,
    [...f, ...m],
    e,
    a,
    [...jze(FD(e)), ...jze(u), ...Object.keys(r).filter((c) => A$(r[c], g, a))]
      .filter((c) => !A$(r[c], e, a))
      .concat(f.filter(xde).map((c) => c.source)),
  );
}
async function kho(
  e,
  n,
  a,
  { unlessNamedInSettings: f = !1, unlessDirectoryNameHeld: m = !1 } = {},
) {
  {
    let r = await Vgt(e, a);
    if (r && !(f && RRi(e))) {
      if (m && Sx(e)) {
        let u = await PWe().catch(() => {
          return;
        });
        if (u === void 0 || e3e(u) || nB(u.keys(), e).length > 0) return { plugin: e, aliased: !1 };
      }
      let g = r.installed.pluginId;
      if (!n)
        Os(`${Lo(`"${nt(e, 120)}" is installed as ${g} (the same plugin from ${VIe(Vn(g).marketplace ?? "")}).`)}
`);
      return { plugin: g, aliased: !0 };
    }
  }
  return { plugin: e, aliased: !1 };
}
async function A3a(e, n = "user", a = !1, f = !1, m = !1, r, g = {}) {
  let u = { plugin: e, aliased: !1 };
  try {
    u = await kho(e, g.json, r, { unlessDirectoryNameHeld: !0 });
    let c = await yDe(u.plugin, n, !a, r);
    if (!c.success) throw new VUe(c.message, c);
    await dl("tengu_plugin_uninstalled_cli", {
      ...(await _Qe(c.pluginId || u.plugin, Ry(), r)),
      scope: p(c.scope || n),
      ...(u.aliased ? { aliased_id: !0 } : {}),
      ...(c.savedKept !== void 0 && { saved_kept: !0 }),
    });
    let o = !1,
      h = async (_) => {
        if (g.json)
          await tQe({
            command: "uninstall",
            outcome: "ok",
            plugin: e,
            pluginId: c.pluginId,
            scope: c.scope || n,
            keptData: c.dataDirKept ?? a,
            ...(c.savedKept !== void 0 && { savedKept: c.savedKept.reason }),
            ...(c.optionsLeft && { optionsLeft: c.optionsLeft }),
            message: Gh(_),
          });
        return _;
      };
    try {
      let _ = await ne(n, r);
      if (f)
        return (
          Os(`${tq(Lo(c.message))}
`),
          (o = !0),
          await ie(_, n, { dryRun: !1, yes: m, deleteDataDir: !a }, r)
        );
      return h(c.message + tcd(_.orphans, n));
    } catch (_) {
      i(Ze(H(_), "claude plugin uninstall: post-uninstall orphan scan or prune failed"));
      let I = `(${f ? "prune" : "orphan scan"} failed: ${d(_)})`;
      if (o) return I;
      let v = f ? tq(c.message) : c.message;
      return h(`${v}
${I}`);
    }
  } catch (c) {
    return dzt(c, "uninstall", e, r, g.json ? { scope: n } : void 0, u.aliased ? u.plugin : void 0);
  }
}
async function C3a(e = "user", { dryRun: n = !1, yes: a = !1 } = {}, f) {
  try {
    let m = await ne(e, f);
    return await ie(m, e, { dryRun: n, yes: a, deleteDataDir: !0 }, f);
  } catch (m) {
    return dzt(m, "prune");
  }
}
async function ie(e, n, a, f) {
  if (e.unloadable.length > 0)
    return `Skipped \u2014 cannot determine orphans: ${e.unloadable.map(Lo).join(", ")} failed to load. Fix or uninstall, then retry.`;
  if (e.orphans.size === 0)
    return e.autoCount === 0
      ? `Nothing to prune (no auto-installed plugins at ${n} scope).`
      : `Nothing to prune (${e.autoCount} auto-installed ${P(e.autoCount, "plugin", "plugins")} at ${n} scope, all still needed).`;
  let m = (ae() && f !== void 0 ? await hp(f) : pv()).plugins,
    r = Bpt(n),
    g = [...e.orphans].map((o) => {
      let h = A$(m[o], n, r);
      return `  ${Lo(o)}${h?.version ? ` (${Lo(h.version)})` : ""}`;
    }),
    u = `${e.orphans.size} auto-installed ${P(e.orphans.size, "plugin", "plugins")} no longer needed at ${n} scope:
${g.join(`
`)}`;
  if (a.dryRun)
    return `${u}
(dry run \u2014 nothing removed)`;
  if (!a.yes) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) {
      let h = n === "user" ? "" : ` --scope ${n}`;
      return `${u}
Not a TTY \u2014 run \`claude plugin prune${h} -y\` to remove.`;
    }
    if (
      (Os(`${u}
`),
      !(await iDe("Remove?")))
    )
      return "Aborted.";
  }
  let c = await $Ll(e.orphans, n, r, { deleteDataDir: a.deleteDataDir }, f);
  return (
    await dl("tengu_plugin_prune_cli", { scope: p(n), removed_count: c.length }),
    `Removed ${c.length} auto-installed ${P(c.length, "plugin", "plugins")}: ${c.map((o) => Lo(Vn(o).name)).join(", ")}`
  );
}
async function R3a(e, n, a, f = {}) {
  let m = { plugin: e, aliased: !1 };
  try {
    m = await kho(e, f.json, a, { unlessNamedInSettings: !0 });
    let r = await fPt(m.plugin, n, a);
    if (!r.success) throw new VUe(r.message, r);
    await dl("tengu_plugin_disabled_cli", {
      ...(await _Qe(r.pluginId || m.plugin, Ry(), a)),
      scope: me(r.scope),
      ...(m.aliased ? { aliased_id: !0 } : {}),
    });
    let g = Nor(r.message, r.scope ?? n);
    if (f.json)
      await tQe({
        command: "disable",
        outcome: "ok",
        plugin: e,
        pluginId: r.pluginId,
        scope: r.scope ?? n,
        message: Gh(g),
      });
    return tq(g);
  } catch (r) {
    return dzt(r, "disable", e, a, f.json ? { scope: n } : void 0, m.aliased ? m.plugin : void 0);
  }
}
async function x3a(e, n = {}) {
  try {
    let a = await xRi(e);
    if (!a.success) throw new VUe(a.message, a);
    if ((await dl("tengu_plugin_disabled_all_cli", {}), n.json))
      await tQe({ command: "disable", outcome: "ok", all: !0, message: Gh(a.message) });
    return tq(a.message);
  } catch (a) {
    return dzt(a, "disable-all", void 0, void 0, n.json ? {} : void 0);
  }
}
async function P3a(e, n, { yes: a = !1, json: f = !1, acceptCommand: m } = {}, r) {
  let g,
    u,
    c = { plugin: e, aliased: !1 };
  try {
    if (((c = await kho(e, f, r)), !f))
      Os(`${Lo(`Checking for updates for plugin "${c.plugin}"${n ? ` at ${n} scope` : ""}\u2026`)}
`);
    let o = await pPt(
        c.plugin,
        n,
        {
          explicit: !0,
          onEntryHelperDisclosure: async (C, I, v) => {
            Os(`${C}
`);
            let S = await Q(I, v, r),
              k = await W({
                yes: a,
                acceptCommand: m,
                shown: S,
                disclosure: `${C}
`,
              });
            return ((u = k === "accepted" ? void 0 : Y(S, m)), k);
          },
          announceCommandSource: async (C, I, v) => {
            let S = await ee(C, I, {
              yes: a,
              acceptedCommand: v,
              acceptCommand: m,
              onShown: (k) => {
                u = k;
              },
              storageV5: r,
            });
            if (S?.kind === "accepted") u = void 0;
            if (S?.kind === "declined")
              throw new np(
                "Aborted \u2014 the command was not run.",
                "plugin command source declined at the prompt",
              );
            return S?.grantKey;
          },
        },
        r,
      ),
      h = Lo(o.message);
    g = o.pluginId;
    let { outcome: _ } = o;
    if (_ === "failed") {
      if (o.failureCode !== void 0 && CRi(o.failureCode)) throw new np(h, `${y1o}${o.failureCode}`);
      throw new VUe(h, { failureCode: o.failureCode, pluginId: o.pluginId });
    }
    if (f)
      await tQe({
        command: "update",
        outcome: "ok",
        plugin: e,
        pluginId: o.pluginId,
        scope: o.scope ?? n,
        message: h,
        updateOutcome: _,
        oldVersion: o.oldVersion,
        newVersion: o.newVersion,
        skipReason: o.skipReason,
        blockedBy: o.blockedBy,
        packagesNotInstalled: o.packagesNotInstalled,
        refreshFailed: o.refreshFailed,
        refreshRefusedByPolicy: o.refreshRefusedByPolicy,
      });
    else {
      if (o.folderNote !== void 0)
        Os(`${Lo(o.folderNote)}
`);
      Os(`${PO(h)}
`);
    }
    if (o.outcome === "updated") {
      let C = o.pluginId || c.plugin;
      l("tengu_plugin_updated_cli", {
        ...(await _Qe(C, Ry(), r)),
        old_version: Qd(o.oldVersion),
        new_version: Qd(o.newVersion),
        ...$Jn(C, o.gitCommitSha),
        ...(c.aliased ? { aliased_id: !0 } : {}),
      });
    }
    if (c.aliased) await Ur("cli_plugin_update", { aliased_id: !0 });
    else await Ur("cli_plugin_update");
    await yr(0);
  } catch (o) {
    return dzt(
      o,
      "update",
      e,
      r,
      f ? { scope: n, pluginId: g, shownCommand: u } : void 0,
      c.aliased ? c.plugin : void 0,
    );
  }
}
export { Nor, Ymi, VUe, Xmi, tQe, For, $or, Jmi, dzt, v3a, E3a, T3a, kho, A3a, C3a, R3a, x3a, P3a };
