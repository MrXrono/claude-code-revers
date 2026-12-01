// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { HJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { dP, XZ, EUe, fut, Vae, CTe, $ss, Npo, JZ } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Ybe, m_ } from "/$bunfs/root/chunk-4mbfdw8k.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { AAe, Xtl, aDe, nWn } from "/$bunfs/root/chunk-tpncynxy.js";
import { Pz } from "/$bunfs/root/chunk-fpen4vnx.js";
import { ckn } from "/$bunfs/root/chunk-tqkpv8ja.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { B4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { pm, c6o, hD } from "/$bunfs/root/chunk-abj28dzx.js";
import { gD, bYr, S_, w_, G3 } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { jPo } from "/$bunfs/root/chunk-6tx77kpj.js";
import { RN } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { kGo } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { Mp, $ke, UNe, e7, Too } from "/$bunfs/root/chunk-3z3czdbc.js";
import { spawn as j } from "child_process";
import { constants as Q } from "fs";
import {
  access as Z,
  mkdtemp as ee,
  open as te,
  readdir as ne,
  realpath as re,
  stat as V,
} from "fs/promises";
import { homedir as oe, tmpdir as ae } from "os";
import { dirname as se, join as H } from "path";
var ie = 1e4,
  F = 250,
  Wcr = 120000,
  le = 1000,
  de = 600000,
  ce = 1e4,
  q = /^(.+)\/Caskroom\/[^/]+\/[^/]+\/claude$/,
  W = "/node_modules/@anthropic-ai/",
  _e = 60000;
async function mEi(n) {
  try {
    let e = await V(n);
    if (!e.isFile() || e.size >= jPo) return "present";
    return Date.now() - Math.max(e.mtimeMs, e.ctimeMs) < _e ? "fresh_stub" : "stale_stub";
  } catch (e) {
    return b(e) === "ENOENT" ? "missing" : "present";
  }
}
var ue = new Set([
  "ENOENT",
  "EACCES",
  "ENOEXEC",
  "EFTYPE",
  "ETXTBSY",
  "EBUSY",
  "EUNKNOWN",
  "EPERM",
]);
async function Bwo(n, e, { withoutOAuthTokenEnv: i = !1 } = {}) {
  let o = w_();
  if (o)
    return (
      m("agent_launcher", "invalid_config"),
      { err: new A(o, "CLAUDE_CODE_PROCESS_WRAPPER is misconfigured") }
    );
  if (!(await G3()))
    return (
      m("agent_launcher", "launcher_not_runnable"),
      {
        err: new A(
          `${gD}: launcher \`${S_()[0]}\` was deleted or is not executable \u2014 restore it (or fix the setting); background sessions are not started unwrapped`,
          "CLAUDE_CODE_PROCESS_WRAPPER launcher is not runnable",
        ),
      }
    );
  let { wrapper: _, invocation: u } = NS(() => ({ wrapper: S_(), invocation: Mp() })),
    { cmd: r, prefixArgs: c, target: S } = u,
    D = [r, ...c, ...n],
    g = ge({ dropShellOAuthToken: i || (await uhs(e)) });
  if (E() === "windows") {
    if (bYr().platformIgnored) a("agent_launcher", "platform_unsupported");
    let C = await X(D, g);
    if (C.ok) return { err: null };
    t(
      `daemon: WMI spawn failed (${C.reason}); falling back to direct spawn \u2014 daemon will not survive SSH/terminal close`,
      { level: "warn" },
    ),
      l("tengu_bg_daemon_wmi_fallback", {
        timeout: C.reason === "timeout",
        enoent: C.reason === "enoent",
        no_powershell: C.reason === "no-powershell",
        rc: C.rc,
      });
  }
  let f = E() === "macos" ? await fe() : [],
    O = await ee(H(ae(), "cc-daemon-")).catch(() => null),
    N = O ? H(O, "stderr.log") : void 0,
    P = N ? await te(N, "w").catch(() => null) : null;
  try {
    if (_.length > 0) return { ...(await Ee(n, g, f, P)), stderrPath: N };
    let C = await I(await L(f, D), g, P?.fd),
      { err: U } = C,
      h = b(U),
      K = !1,
      M;
    if (h !== void 0 && ue.has(h) && jwo(S)) {
      let p = await Gcr(S);
      if (((K = !p.recovered && p.installInProgressAtEnd), (M = p.waitedMs), p.recovered)) {
        if (E() === "windows") C = (await X(D, g)).ok ? { err: null } : await I(D, g, P?.fd);
        else C = await I(await L(f, D), g, P?.fd);
        h = b(C.err);
      }
      if (
        (l("tengu_bg_daemon_spawn_reinstall_wait", {
          waited_ms: p.waitedMs,
          recovered: p.recovered,
          respawn_ok: p.recovered && C.err === null,
          extended: p.extended,
          install_in_progress: p.installInProgressAtEnd,
          errno: Zo(U) ?? w("unknown"),
          ...(p.recovered && C.err !== null && { respawn_errno: Zo(C.err) ?? w("unknown") }),
        }),
        p.recovered && C.err === null)
      )
        return (
          t(`daemon: ${S} was being reinstalled (exec ${b(U)}); started it after ${p.waitedMs}ms`),
          { ...C, stderrPath: N, recoveredAfterReinstallWait: !0, reinstallWaitedMs: M }
        );
      t(
        p.recovered
          ? `daemon: ${S} came back after ${p.waitedMs}ms of an npm reinstall but starting it failed again (exec ${b(C.err)})`
          : `daemon: ${S} not runnable after waiting ${p.waitedMs}ms for an npm reinstall (exec ${b(U)}; install ${p.installInProgressAtEnd ? "still in progress" : p.extended ? "ended" : "not seen"})`,
      );
    }
    let T = { gaveUpOnNpmInstallInProgress: K, reinstallWaitedMs: M };
    if (h !== "ENOENT" && h !== "EACCES") return { ...C, stderrPath: N, ...T };
    let R = new Set([S]),
      v = NS(() => Mp({ pinToCurrentBinary: !0 }));
    if (!R.has(v.target)) {
      R.add(v.target),
        l("tengu_bg_daemon_spawn_execpath_fallback", {
          errno_enoent: h === "ENOENT",
          errno_eacces: h === "EACCES",
        });
      let p = await I(await L(f, [v.cmd, ...v.prefixArgs, ...n]), g, P?.fd);
      if (b(p.err) !== "ENOENT") return { ...p, stderrPath: N, ...T };
    }
    let { link: k, waitedMs: x } = await z(v.target);
    if (x > 0) T.reinstallWaitedMs = (M ?? 0) + x;
    if (k !== null && !R.has(k)) {
      R.add(k),
        l("tengu_bg_daemon_spawn_homebrew_fallback", {
          errno_enoent: h === "ENOENT",
          errno_eacces: h === "EACCES",
          waited_ms: x,
        });
      let p = await I(await L(f, [k, ...n]), g, P?.fd);
      if (p.err === null) return { ...p, stderrPath: N, ...T, recoveredAfterReinstallWait: x > 0 };
    }
    let B = UNe();
    if (!R.has(B)) {
      R.add(B),
        l("tengu_bg_daemon_spawn_launcher_fallback", {
          errno_enoent: h === "ENOENT",
          errno_eacces: h === "EACCES",
        });
      let p = await I(await L(f, [B, ...n]), g, P?.fd);
      if (b(p.err) !== "ENOENT") return { ...p, stderrPath: N, ...T };
    }
    let y = await Too();
    if (
      (l("tengu_bg_daemon_spawn_versions_fallback", { found: y !== null }), y !== null && !R.has(y))
    )
      return { ...(await I(await L(f, [y, ...n]), g, P?.fd)), stderrPath: N, ...T };
    return { err: U, stderrPath: N, ...T };
  } finally {
    await P?.close().catch(() => {});
  }
}
async function Ee(n, e, i, o) {
  let _ = async (O) => {
      let N = NS(() => e7(O));
      return I(await L(i, [N.cmd, ...N.prefixArgs, ...n]), e, o?.fd);
    },
    u = $ke();
  if (await iZe(u.cmd, { rejectNpmStub: !0 })) return _(u);
  let r = !1,
    c;
  if (jwo(u.cmd)) {
    let O = await Gcr(u.cmd);
    if (
      ((c = O.waitedMs),
      l("tengu_bg_daemon_spawn_reinstall_wait", {
        waited_ms: O.waitedMs,
        recovered: O.recovered,
        respawn_ok: O.recovered,
        extended: O.extended,
        install_in_progress: O.installInProgressAtEnd,
        probe: !0,
      }),
      O.recovered)
    )
      return { ...(await _(u)), recoveredAfterReinstallWait: !0, reinstallWaitedMs: c };
    r = O.installInProgressAtEnd;
  }
  let S = $ke({ pinToCurrentBinary: !0 });
  if (S.cmd !== u.cmd && (await iZe(S.cmd)))
    return (
      l("tengu_bg_daemon_spawn_execpath_fallback", {
        errno_enoent: !1,
        errno_eacces: !1,
        probe: !0,
      }),
      { ...(await _(S)), reinstallWaitedMs: c }
    );
  let { link: D, waitedMs: g } = await z(S.cmd);
  if (g > 0) c = (c ?? 0) + g;
  if (D !== null && (await iZe(D)))
    return (
      l("tengu_bg_daemon_spawn_homebrew_fallback", {
        errno_enoent: !1,
        errno_eacces: !1,
        probe: !0,
        waited_ms: g,
      }),
      {
        ...(await _({ cmd: D, prefixArgs: [], target: D })),
        recoveredAfterReinstallWait: g > 0,
        reinstallWaitedMs: c,
      }
    );
  let f = await Too();
  if (
    (l("tengu_bg_daemon_spawn_versions_fallback", { found: f !== null, probe: !0 }),
    f !== null && f !== S.cmd && (await iZe(f)))
  )
    return { ...(await _({ cmd: f, prefixArgs: [], target: f })), reinstallWaitedMs: c };
  return (
    m("agent_launcher", "no_runnable_target"),
    {
      err: new A(
        `no runnable Claude Code binary was found to run through the configured launcher \u2014 last tried: ${f ?? S.cmd}`,
        "no runnable claude binary for the configured launcher",
      ),
      gaveUpOnNpmInstallInProgress: r,
      reinstallWaitedMs: c,
    }
  );
}
async function iZe(n, e = {}) {
  try {
    let i = await V(n);
    if (!i.isFile()) return !1;
    if (e.rejectNpmStub && i.size < jPo) return !1;
    return (await Z(n, Q.X_OK), !0);
  } catch {
    return !1;
  }
}
function jwo(n) {
  return n.replace(/\\/g, "/").includes(W);
}
async function aMd(n) {
  let e = q.exec(n)?.[1];
  if (e === void 0) return null;
  let i = H(e, "bin", "claude"),
    o = await re(i).catch(() => null);
  return o !== null && o !== n && o.startsWith(`${e}/Caskroom/`) ? i : null;
}
async function z(n) {
  for (let e = 0; ; e += F) {
    let i =
        q.test(n) &&
        (await V(`${se(n)}.upgrading`).then(
          () => !0,
          () => !1,
        )),
      o = await aMd(n);
    if ((i || e > 0) && o !== null && !(await iZe(o))) o = null;
    if (o !== null || !i || e >= ce) {
      if (o === null && e > 0) l("tengu_bg_daemon_spawn_homebrew_wait_gave_up", { waited_ms: e });
      return { link: o, waitedMs: e };
    }
    await G(F);
  }
}
async function Y(n) {
  let e = n.replace(/\\/g, "/").indexOf(W);
  if (e === -1) return !1;
  let i = n.slice(0, e + W.length - 1),
    o = n.slice(e + W.length).split(/[\\/]/)[0];
  if (!o) return !1;
  let _ = `.${o}-`,
    u;
  try {
    u = await ne(i, { withFileTypes: !0 });
  } catch {
    return !1;
  }
  for (let r of u) {
    if (!r.isDirectory() || !r.name.startsWith(_)) continue;
    try {
      let c = await V(H(i, r.name));
      if (Date.now() - Math.max(c.ctimeMs, c.mtimeMs) < de) return !0;
    } catch {}
  }
  return !1;
}
async function Gcr(n) {
  let e = Date.now(),
    i = e + ie;
  while (Date.now() < i)
    if ((await G(F), await iZe(n, { rejectNpmStub: !0 })))
      return { recovered: !0, waitedMs: Date.now() - e, extended: !1, installInProgressAtEnd: !1 };
  let o = await Y(n);
  if (!o)
    return { recovered: !1, waitedMs: Date.now() - e, extended: !1, installInProgressAtEnd: !1 };
  let _ = e + Wcr;
  while (Date.now() < _) {
    if ((await G(le), await iZe(n, { rejectNpmStub: !0 })))
      return { recovered: !0, waitedMs: Date.now() - e, extended: !0, installInProgressAtEnd: o };
    if (!o) break;
    o = await Y(n);
  }
  return { recovered: !1, waitedMs: Date.now() - e, extended: !0, installInProgressAtEnd: o };
}
async function I(n, e, i) {
  let o;
  try {
    o = oe();
  } catch {
    o = void 0;
  }
  let _ = await J(n, e, i, o);
  if (o !== void 0 && _.err) return J(n, e, i, void 0);
  return _;
}
async function J(n, e, i, o) {
  let _ = null,
    u;
  try {
    let r = j(n[0], n.slice(1), {
      detached: !0,
      stdio: ["ignore", "ignore", i ?? "ignore"],
      windowsHide: !0,
      env: e,
      ...(o !== void 0 && { cwd: o }),
    });
    Pz(r.pid),
      r.once("error", (c) => {
        _ = c;
      }),
      (u = {
        pid: r.pid,
        exited: new Promise((c) => {
          r.once("exit", (S, D) => c({ code: S, signal: D }));
        }),
      }),
      r.unref();
  } catch (r) {
    _ = r;
  }
  return (await new Promise((r) => setImmediate(r)), _ ? { err: _ } : { err: null, child: u });
}
async function fe() {
  let n = process.getuid?.();
  if (n === void 0) return [];
  let e = await new Promise((i) => {
    let o = !1,
      _,
      u = (c) => {
        if (o) return;
        (o = !0), clearTimeout(r), i(c);
      },
      r = setTimeout(() => {
        _.kill(), u(!1);
      }, 5000);
    r.unref();
    try {
      _ = j("/bin/launchctl", ["asuser", String(n), "/usr/bin/true"], {
        stdio: "ignore",
        windowsHide: !0,
      });
    } catch {
      u(!1);
      return;
    }
    _.once("error", () => u(!1)), _.once("exit", (c) => u(c === 0));
  });
  return (
    l("tengu_bg_daemon_macos_aqua_wrap", { has_gui: e }),
    e ? ["/bin/launchctl", "asuser", String(n)] : []
  );
}
async function L(n, e) {
  if (n.length === 0) return e;
  let i = e[0];
  if (!(await iZe(i, { rejectNpmStub: jwo(i) }))) return e;
  return [...n, ...e];
}
async function X(n, e) {
  let i;
  try {
    i = me(pe(n));
  } catch (u) {
    return { ok: !1, reason: d(u) };
  }
  let o = await RN();
  if (!o) return { ok: !1, reason: "no-powershell" };
  let _ = Buffer.from(i, "utf16le").toString("base64");
  return new Promise((u) => {
    let r = !1,
      c,
      S = (f) => {
        if (r) return;
        (r = !0), clearTimeout(g), u(f);
      },
      D = (f) => S({ ok: !1, reason: b(f) === "ENOENT" ? "enoent" : d(f) }),
      g = setTimeout(() => {
        c.kill(), S({ ok: !1, reason: "timeout" });
      }, 5000);
    g.unref();
    try {
      c = j(o, ["-NoProfile", "-NonInteractive", "-EncodedCommand", _], {
        stdio: "ignore",
        windowsHide: !0,
        env: e,
      });
    } catch (f) {
      D(f);
      return;
    }
    c.once("error", D),
      c.once("exit", (f) => {
        if (f === 0) S({ ok: !0 });
        else S({ ok: !1, reason: `Win32_Process.Create rc=${f}`, rc: f ?? void 0 });
      });
  });
}
function me(n) {
  return [
    '$ErrorActionPreference = "Stop"',
    '$e = [string[]](Get-ChildItem Env: | ForEach-Object { "$($_.Name)=$($_.Value)" })',
    "$s = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ EnvironmentVariables = $e; ShowWindow = [uint16]0; CreateFlags = [uint32]8 }",
    `$r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = ${Se(n)}; CurrentDirectory = $env:USERPROFILE; ProcessStartupInformation = $s }`,
    "exit $r.ReturnValue",
  ].join(`
`);
}
function pe(n) {
  return n.map(we).join(" ");
}
function we(n) {
  if (n.length > 0 && !/[\s"]/.test(n)) return n;
  let e = '"',
    i = 0;
  while (i < n.length) {
    let o = 0;
    while (n[i] === "\\") o++, i++;
    if (i === n.length) e += "\\".repeat(o * 2);
    else if (n[i] === '"') (e += "\\".repeat(o * 2 + 1) + '"'), i++;
    else (e += "\\".repeat(o) + n[i]), i++;
  }
  return e + '"';
}
function Se(n) {
  if (/[\u2018\u2019\u201A\u201B]/.test(n))
    throw Error("unsupported Unicode single-quote in command line");
  return `'${n.replaceAll("'", "''")}'`;
}
async function uhs(n) {
  let e = NS(() => process.env.CLAUDE_CODE_OAUTH_TOKEN);
  if (E() === "macos" || !e) return !1;
  return !!(await Vo().readAsync(n))?.claudeAiOauth?.refreshToken;
}
function ge(n) {
  return NS(() => Ae(n));
}
function Ae(n) {
  let e = c6o();
  if (e[m_]) {
    let r = new Set(Ybe);
    for (let c of Object.keys(e)) if (r.has(c.toUpperCase())) delete e[c];
  }
  if (((e.INVOCATION_ID = ""), kGo())) e.CLAUDE_CODE_REMOTE_SDK_URL = s.CLAUDE_CODE_REMOTE_SDK_URL;
  let i = process.env[gD];
  if (i) e[gD] = i;
  else delete e[gD];
  let o = new Set(
    [
      "CLAUDE_CODE_OAUTH_TOKEN",
      JZ(e),
      HJe() ? JZ({ CLAUDE_CODE_HOST_AUTH_ENV_VAR: ckn() }) : void 0,
    ].flatMap((r) => (r === void 0 ? [] : [r.toUpperCase()])),
  );
  for (let r of Object.keys(e)) {
    if (!o.has(r.toUpperCase())) continue;
    let c = process.env[r];
    if (c === void 0) delete e[r];
    else if (!hD(r, c)) e[r] = c;
  }
  delete e.CLAUDECODE,
    delete e.CLAUDE_CODE_SESSION_ID,
    delete e.CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS,
    delete e.CLAUDE_CODE_CHILD_NOTES_DIR,
    delete e.CLAUDE_CODE_CHILD_SESSION,
    delete e.CLAUDE_CODE_SESSION_ATTENDED,
    delete e.CLAUDE_CODE_BRIDGE_CHILD_HELD_TO_AUTO,
    delete e.CLAUDE_CODE_CHROME_MCP_ORG_DENIED,
    delete e.CLAUDE_CODE_EVAL_INTERVIEW_SESSION,
    delete e.CLAUDE_CODE_BRIDGE_SESSION_ID,
    delete e.CLAUDE_CODE_HOST_WORKTREE,
    delete e.CLAUDE_CODE_HOST_WORKTREE_FENCE,
    Xtl(e);
  for (let r of Object.keys(e)) {
    let c = r.toUpperCase();
    if (
      c === "CLAUDE_CODE_PLUGIN_DIRS" ||
      c === "CLAUDE_CODE_ATTRIBUTION_PROJECT" ||
      c === "CLAUDE_PROJECT_UUID" ||
      c === "CLAUDE_CODE_SPEND_PROJECT" ||
      c === "CLAUDE_CODE_SKIP_PLUGIN_LOCAL_MCP_SERVERS" ||
      c === "CLAUDE_CODE_SKIP_PLUGIN_MCP_BUNDLES" ||
      c === "CLAUDE_CODE_PLUGIN_REMOTE_MCP_REACHABLE_HOSTS_HINT"
    )
      delete e[r];
  }
  aDe(e),
    nWn(e),
    delete e.CLAUDE_BG_SESSION_PERMISSION_RULES,
    delete e.CLAUDE_BG_MEMORY_TOGGLED_OFF,
    delete e.CLAUDE_BG_AUTO_MEMORY_OFF,
    delete e.CLAUDE_BG_GATEWAY_WITHHELD,
    delete e[EUe],
    delete e[fut],
    delete e.CLAUDE_BG_SESSION_CREDENTIAL,
    AAe(e);
  let _ = new Set(["CLAUDE_BG_AUTH_SNAPSHOT_PATH", ...CTe].map((r) => r.toUpperCase()));
  for (let r of Object.keys(e)) if (_.has(r.toUpperCase())) delete e[r];
  let u = JZ(e);
  if (Le(e.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST)) {
    for (let r of [...Vae, ...XZ, ...dP]) delete e[r];
    if ((Npo(e), u)) delete e[u];
    delete e.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST,
      delete e.CLAUDE_CODE_HOST_AUTH_ENV_VAR,
      delete e.CLAUDE_CODE_LAUNCHER_RUNS_API_KEY_HELPER,
      delete e.CLAUDE_CODE_HOST_GATEWAY_LINEAGE;
  }
  if (n.dropShellOAuthToken || B4()) {
    for (let r of Object.keys(e)) if (r.toUpperCase() === "CLAUDE_CODE_OAUTH_TOKEN") delete e[r];
  }
  return ($ss(pm(), e), e);
}
export { Wcr, mEi, Bwo, iZe, jwo, aMd, Gcr, uhs };
