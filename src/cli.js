// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-tvdv4xj0.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Pes } from "/$bunfs/root/chunk-tf2ezsae.js";
import { lHn, dHn, XKe, tTd, Qye } from "/$bunfs/root/chunk-wh1zmpmx.js";
import { aTd } from "/$bunfs/root/chunk-mj2zt4c0.js";
import { Des } from "/$bunfs/root/chunk-q2btnq5p.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstatSync as rt, statSync as Ae } from "fs";
import { dirname as ot } from "path";
function Re() {
  try {
    let r = process.cwd(),
      c = process.env.CLAUDE_CODE_HOST_CHECKED_FOLDER;
    delete process.env.CLAUDE_CODE_HOST_CHECKED_FOLDER;
    let S =
      !process.env.CLAUDECODE &&
      !process.env.CLAUDE_CODE_CHILD_SESSION &&
      process.argv.some((T) => /^--cloud(=|$)/.test(T));
    if (c !== void 0 && S) {
      let [, T, M, H] = /^(-?\d+):(-?\d+):(.+)$/s.exec(c) ?? [],
        G = Ae(".", { bigint: !0 });
      if (
        T === void 0 ||
        M === void 0 ||
        H === void 0 ||
        Pe(BigInt(T), BigInt(M), H) !== Pe(G.dev, G.ino, r)
      )
        return `${ce("ESTALE")}
This isn't the folder that the app checked, so Claude Code stopped.`;
    }
    if (!r.includes("\uFFFD")) return;
    let { isSameDirectory: N } = import.meta.require("/$bunfs/root/chunk-hgj63cmg.js");
    for (let T = r, M = "."; T.includes("\uFFFD"); T = ot(T), M = `${M}/..`) {
      if (le(T, rt) === void 0) continue;
      let H = le(T),
        G = le(M);
      if (H === void 0 || G === void 0 || !N(G, H))
        return `${ce("EILSEQ")}
A folder name in this path has a character Claude Code can't read, so it can't be sure the path leads to this folder. You can rename that folder, or remove anything beside it with a nearly identical name.`;
    }
    return;
  } catch (r) {
    let c = r instanceof Error && "code" in r && typeof r.code === "string" ? r.code : void 0;
    if (c === "ENOENT")
      return "The current directory no longer exists (it was deleted or moved). Start Claude Code from an existing directory.";
    return ce(c);
  }
}
function Pe(r, c, S) {
  let N = S;
  return `${BigInt.asUintN(32, r)}:${BigInt.asUintN(64, c)}:${N}`;
}
function ce(r) {
  return `Can't read the current directory${r ? ` (${r})` : ""}. Start Claude Code from a different directory.`;
}
function le(r, c = Ae) {
  try {
    return c(r, { bigint: !0 });
  } catch {
    return;
  }
}
process.env.NoDefaultCurrentDirectoryInExePath = "1";
process.env.COREPACK_ENABLE_AUTO_PIN = "0";
Des();
if (process.env.CLAUDE_CODE_REMOTE === "true") {
  let r = process.env.NODE_OPTIONS || "";
  process.env.NODE_OPTIONS = r ? `${r} --max-old-space-size=8192` : "--max-old-space-size=8192";
}
function pe(r) {
  for (let c = 0; c < r.length; c++) {
    let S = r[c];
    if (
      S === "--debug" ||
      S === "-d" ||
      S === "--debug-to-stderr" ||
      S === "-d2e" ||
      S.startsWith("--debug=") ||
      S.startsWith("--debug-file=")
    )
      continue;
    if (S === "--debug-file" && c + 1 < r.length) {
      c++;
      continue;
    }
    return !1;
  }
  return !0;
}
function de(r) {
  let c = r.indexOf("--");
  return (c === -1 ? r : r.slice(0, c)).includes("--desktop");
}
function ye(r) {
  let { eagerFindCliArg: c, eagerHasCliFlag: S } = import.meta.require(
    "/$bunfs/root/chunk-yjdfxs0k.js",
  );
  if (S("--managed-settings-in-initialize", r)) return "--managed-settings-in-initialize";
  if (c((N) => N === "--initialize-fields" || N.startsWith("--initialize-fields="), r) !== -1)
    return "--initialize-fields";
  return S("--await-initialize", r) ? "--await-initialize" : void 0;
}
function De(r) {
  let c = ye(r);
  if (c === void 0) return;
  console.error(
    `Error: ${c} can't be combined with \`--bg\`, \`--background\`, \`--routine\`, \`--worktree --tmux\` or a background session command such as \`claude logs\`: none of those reads the initialize request, so managed settings, settings, denied tools, plugins or MCP servers sent in it would be lost. Nothing was started. Remove those options, or remove ${c} and pass the values with --managed-settings, --settings, --disallowedTools, --plugin-dir or --mcp-config.`,
  ),
    process.exit(1);
}
function st(r) {
  let c,
    S,
    N,
    T,
    M,
    H,
    G = [];
  for (let I = 0; I < r.length; I++) {
    let v = r[I],
      q = v.indexOf("="),
      [n, V] = q > 0 ? [v.slice(0, q), v.slice(q + 1)] : [v, void 0],
      j = V !== void 0 || I + 1 < r.length;
    if (n === "--dangerously-skip-permissions") c = "bypassPermissions";
    else if (n === "--allow-dangerously-skip-permissions") H = !0;
    else if (n === "--permission-mode" && j) c = V ?? r[++I];
    else if (n === "--inherit-permission-mode" && j) S = V ?? r[++I];
    else if (n === "--model" && j) N = V ?? r[++I];
    else if (n === "--effort" && j) T = V ?? r[++I];
    else if (n === "--agent" && j) M = V ?? r[++I];
    else G.push(v);
  }
  let e = c ?? S;
  return {
    dispatchDefaults:
      e || N || T || M || H
        ? {
            permissionMode: e,
            ...(!c && S && { permissionModeInherited: !0 }),
            model: N,
            effort: T,
            agent: M,
            allowBypass: H,
          }
        : void 0,
    rest: G,
  };
}
async function nt() {
  if (
    process.env.CCR_AGENT_PROXY_TOKEN_FILE_DESCRIPTOR !== void 0 ||
    process.argv.includes("--session-tunnel")
  ) {
    let { guardRelayTokenDescriptor: t } = import.meta.require("/$bunfs/root/chunk-ysypzmg7.js");
    t();
  }
  let r = aTd();
  if (r === "refused") return;
  let c = process.argv[2]?.startsWith("--runner-declares=") ? process.argv.splice(2, 1)[0] : void 0;
  if (process.argv.includes("--ignore-persisted-trust")) {
    if (
      ((process.env.CLAUDE_CODE_IGNORE_PERSISTED_TRUST = "1"),
      process.argv[2] === "--ignore-persisted-trust")
    )
      process.argv.splice(2, 1);
  }
  let S = Pes(process.argv);
  if (S) console.error(S), process.exit(1);
  if (process.env.CLAUDE_CODE_REMOTE_SESSION_ORIGIN === "review") {
    let { guardRunnerReviewTokens: t } = import.meta.require("/$bunfs/root/chunk-sykjv7p8.js");
    t();
  }
  let { makeAttachServeHelperNonDumpable: N } = import.meta.require(
    "/$bunfs/root/chunk-pvs5avw5.js",
  );
  N(() => {});
  let { noteProcessStartTuning: T } = import.meta.require("/$bunfs/root/chunk-hv4hq9j7.js");
  T();
  let { startGarbageCollectionCount: M } = import.meta.require("/$bunfs/root/chunk-hyef8kxg.js");
  M();
  let { startThreadCpuMeter: H } = import.meta.require("/$bunfs/root/chunk-e934sxky.js");
  H();
  let { installCliArgvReader: G } = import.meta.require("/$bunfs/root/chunk-cjntmp2a.js");
  G((t) => import.meta.require("/$bunfs/root/chunk-yjdfxs0k.js").cliFlagWords(t));
  let e = process.argv.slice(2);
  if (
    (e.length === 1 || (e.length === 2 && e[1] === "--verbose")) &&
    (e[0] === "--version" || e[0] === "-v" || e[0] === "-V")
  ) {
    if (
      (console.log(
        `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION} (Claude Code)${Qye()}`,
      ),
      e.length === 2 &&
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
        }.GIT_SHA)
    )
      console.log(
        `Commit: ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.GIT_SHA}`,
      );
    return;
  }
  let I = Re();
  if (I) {
    console.error(I);
    let { writeStartupFailureResult: t } = await import("/$bunfs/root/chunk-8wp8qgfw.js"),
      { randomUUID: i } = await import("crypto");
    await t({ sessionId: i(), message: I, reason: "cwd_unavailable" }), process.exit(1);
  }
  if (c !== void 0) {
    let { adoptRunnerDeclaration: t } = await import("/$bunfs/root/chunk-w2sghjm3.js");
    await t(c);
  }
  if (e[0] === "--check-against-schema") {
    let { runSchemaCheckChild: t } = await import("/$bunfs/root/chunk-9ct019ps.js");
    await t();
    return;
  }
  if (e[0] === "--check-settings-text" || e[0] === "--settings-schema") {
    let { runSettingsTextChild: t } = await import("/$bunfs/root/chunk-4drtqy9t.js");
    await t(e[0] === "--settings-schema");
    return;
  }
  let { profileCheckpoint: v } = await import("/$bunfs/root/chunk-vntsbhk4.js");
  v("cli_entry");
  let q = e[0] === "--preload" || e[0] === "--bg-spare",
    n =
      !q && process.env.CLAUDE_CODE_HOVER_REST
        ? (await import("/$bunfs/root/chunk-ab3b9243.js")).pinStorageV5FromEnv()
        : void 0;
  if (!q)
    setTimeout(() => {
      if (process.env.CLAUDE_CODE_JIT_POLICY_AFTER_STARTUP)
        Promise.all([
          import("/$bunfs/root/chunk-sfvc6ryx.js"),
          import("/$bunfs/root/chunk-k864ga0v.js"),
        ]).then(([t, i]) => t.setJitPolicyAfterStartup(i.jitPolicyHandedToRuntime()));
      else if (typeof Bun < "u")
        import("/$bunfs/root/chunk-k864ga0v.js").then(
          (t) => Bun.unsafe.setJITPolicy?.(t.jitPolicyHandedToRuntime() ?? 1),
          () => Bun.unsafe.setJITPolicy?.(1),
        );
    }, 1e4).unref();
  if (r !== void 0) {
    let { loadFastPathPolicy: t } = await import("/$bunfs/root/chunk-eztq1kzp.js"),
      i = await t(n);
    if (i) {
      let { exitWithError: l } = await import("/$bunfs/root/chunk-4rccbrw6.js");
      l(i);
    }
    let { ghStandinMain: o } = await import("/$bunfs/root/chunk-zetxzfgz.js");
    await o(r);
    return;
  }
  if (e[0] === "plugin" && e[1] === "test") {
    let [
        { loadFastPathPolicy: t },
        { pluginTestFormOf: i, pluginTestGatesOf: o, pluginTestRefusal: l },
        { endPluginTest: f },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-eztq1kzp.js"),
        import("/$bunfs/root/chunk-sb5ndexe.js"),
        import("/$bunfs/root/chunk-wy9vm2nk.js"),
      ]),
      D = l(await o({ helperError: await t(n), form: i(e.slice(2)), envPin: n }));
    if (e[2] === "--file" && D !== void 0) {
      let { REPORT_MARK: p } = await import("/$bunfs/root/chunk-bcqxz97x.js");
      process.stdout.write(`${p}${JSON.stringify({ file: e[3], results: [], error: D })}
`);
      return;
    }
    if (D !== void 0)
      return (
        process.stderr.write(`claude plugin test: ${D}
`),
        (process.exitCode = 1),
        f(process.exitCode)
      );
    let { pluginTestMain: F } = await import("/$bunfs/root/chunk-9bf5v5cf.js");
    return ((process.exitCode = await F(e.slice(2))), f(process.exitCode));
  }
  if (e[0] === "plugin" && e[1] === "validate" && e[2] === "--module") {
    let t = process.ppid,
      { moduleCheckMain: i } = await import("/$bunfs/root/chunk-gkxkt2dh.js");
    await i(e.slice(2), t, (o, l) =>
      import("/$bunfs/root/chunk-m49ekyc3.js").then((f) => f.reportLine(o, l)),
    );
    return;
  }
  if (process.argv[2] === "--eval-mock-server") {
    v("cli_eval_mock_server_path");
    let { runEvalMockServer: t } = await import("/$bunfs/root/chunk-9hc791pg.js");
    try {
      await t(process.argv[3], process.argv[4]);
    } catch (i) {
      console.error(`--eval-mock-server: ${i instanceof Error ? i.message : String(i)}`),
        (process.exitCode = 1);
    }
    return;
  }
  if (process.argv[2] === "--claude-in-chrome-mcp") {
    v("cli_claude_in_chrome_mcp_path");
    let { runClaudeInChromeMcpServer: t } = await import("/$bunfs/root/chunk-sr9dm9t2.js");
    await t(n);
    return;
  } else if (process.argv[2] === "--chrome-native-host") {
    v("cli_chrome_native_host_path");
    let { runChromeNativeHost: t } = await import("/$bunfs/root/chunk-7fjcaqcp.js");
    await t();
    return;
  }
  if (e[0] === "--daemon-worker") {
    let { loadFastPathPolicy: t } = await import("/$bunfs/root/chunk-eztq1kzp.js"),
      i = await t(n);
    if (i)
      process.stderr.write(`${i}
`);
    let { sessionFactsRestored: o } = await import("/$bunfs/root/chunk-y50cb6mx.js"),
      l = await o(n);
    if (l !== null) {
      let { endsInARowOf: D, workerEndingOf: F } = await import("/$bunfs/root/chunk-zeerj34s.js"),
        p = F(l, D(e[2]));
      process.stderr.write(p.said), process.exit(p.code);
    }
    let { runDaemonWorker: f } = await import("/$bunfs/root/chunk-nzste3af.js");
    await f(e[1], n);
    return;
  }
  if (e[0] === "--bg-pty-host") {
    let { ensureFastPathSettingsLoaded: t } = await import("/$bunfs/root/chunk-eztq1kzp.js");
    try {
      await t(n, { watch: !1 });
    } catch (o) {
      process.stderr.write(`ptyHost: settings bootstrap threw (continuing; supervisor already gated): ${o?.stack ?? String(o)}
`);
    }
    let { runPtyHost: i } = await import("/$bunfs/root/chunk-jsza59mn.js");
    await i(e.slice(1));
    return;
  }
  if (e[0] === "--bg-spare") {
    let { ensureFastPathSettingsLoaded: t } = await import("/$bunfs/root/chunk-eztq1kzp.js");
    await t(void 0);
    let { runBackgroundSpare: i } = await import("/$bunfs/root/chunk-nqhtwhj1.js");
    await i(e.slice(1));
    return;
  }
  if (e[0] === "--preload") {
    let { ensureFastPathSettingsLoaded: t } = await import("/$bunfs/root/chunk-eztq1kzp.js");
    await t(void 0);
    let { runPreload: i } = await import("/$bunfs/root/chunk-wxjzkyq1.js");
    await i(e.slice(1));
    return;
  }
  if (
    e[0] === "remote-control" ||
    e[0] === "rc" ||
    e[0] === "remote" ||
    e[0] === "sync" ||
    e[0] === "bridge"
  ) {
    v("cli_bridge_path");
    let [
        { loadFastPathPolicy: t },
        { markNoDialogLaunch: i },
        { eagerParseCliFlag: o },
        { loadSettingsFromFlag: l },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-eztq1kzp.js"),
        import("/$bunfs/root/chunk-2tq747jc.js"),
        import("/$bunfs/root/chunk-yjdfxs0k.js"),
        import("/$bunfs/root/chunk-pvvvbycd.js"),
      ]),
      f = o("--settings", e.slice(1));
    if (f) l(f);
    i();
    {
      let a = await t(n);
      if (a) {
        let { exitWithError: m } = await import("/$bunfs/root/chunk-4rccbrw6.js");
        m(a);
      }
    }
    if (e.slice(1).some((a) => a === "--help" || a === "-h")) {
      let { printRemoteControlHelp: a } = await import("/$bunfs/root/chunk-r8smxe1g.js");
      await a();
      return;
    }
    let { sessionFactsRestored: D } = await import("/$bunfs/root/chunk-y50cb6mx.js"),
      F = await D(n);
    if (F !== null) {
      let { exitWithError: a } = await import("/$bunfs/root/chunk-4rccbrw6.js");
      a(F.reason);
    }
    let {
        refuseRemoteControlLocally: p,
        refuseRemoteControlIneligible: L,
        startRemoteControl: U,
      } = await import("/$bunfs/root/chunk-5g8h0tka.js"),
      _ = await p(),
      [{ pinStorageV5: C }, { seedInstallIDs: x }] = await Promise.all([
        import("/$bunfs/root/chunk-ha1yjk2v.js"),
        import("/$bunfs/root/chunk-kkfwa1v9.js"),
      ]),
      A = C(n);
    if (ae() && A !== void 0) {
      let [
          { credentialsStoreFor: a },
          { setGrowthBookCredentials: m, setGrowthBookStorageBackend: B },
          { composePolicyLimitsClient: Q, primePolicyLimitsCache: X },
          { primeFastPathCredentials: ne },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-456p52kh.js"),
          import("/$bunfs/root/chunk-3jsk2z4y.js"),
          import("/$bunfs/root/chunk-grbsdza2.js"),
          import("/$bunfs/root/chunk-m7h1kaf8.js"),
        ]),
        Z = a(A);
      m(Z), B(A), Q({ storageV5: A, credentials: Z }), await ne(Z), await X(A), await x(A);
    }
    let [
      { initSinks: W },
      { initialize1PEventLogging: z },
      { credentialsStoreFor: R },
      { initDefaultDebugLog: h },
      { watchGlobalConfigThroughStorage: s },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-zzthykbt.js"),
      import("/$bunfs/root/chunk-x6fa667r.js"),
      import("/$bunfs/root/chunk-456p52kh.js"),
      import("/$bunfs/root/chunk-vbq0ta3h.js"),
      import("/$bunfs/root/chunk-kkfwa1v9.js"),
    ]);
    W();
    let d = R(A);
    z(A);
    let u = await L(_, d);
    if (ae() && A !== void 0) h({ storageV5: A }), s(A);
    await U(u, e.slice(1), A, d);
    return;
  }
  {
    let t = tTd(e);
    if (t !== null) {
      v("cli_daemon_path");
      let { ensureFastPathSettingsLoaded: i } = await import("/$bunfs/root/chunk-eztq1kzp.js");
      await i(n);
      let { initializeErrorLogSink: o } = await import("/$bunfs/root/chunk-aafk3rfp.js");
      o();
      let { daemonMain: l } = await import("/$bunfs/root/chunk-cd03qk86.js");
      await l(t, n);
      return;
    }
  }
  let V = process.env.CLAUDE_CODE_SESSION_KIND === "bg",
    j = e.some(
      (t) =>
        t === "logs" ||
        t === "attach" ||
        t === "stop" ||
        t === "kill" ||
        t === "respawn" ||
        t === "rm",
    )
      ? import.meta
          .require("/$bunfs/root/chunk-yjdfxs0k.js")
          .backgroundSessionVerbIndex(e, { behindRootOptions: !V })
      : -1,
    k = j === -1 ? [] : e.slice(j),
    ue =
      e.includes("--bg") || e.includes("--background")
        ? import.meta.require("/$bunfs/root/chunk-yjdfxs0k.js").hasBackgroundFlag(e)
        : !1,
    Y = !1;
  if ((ue || !1) && k.length === 0 && !V && !de(e) && ye(e) === void 0)
    try {
      let [
        { eagerFindCliArg: i },
        { ensureFastPathSettingsLoaded: o },
        { resetSyncCache: l, startIsForRootProgramToJudge: f },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-yjdfxs0k.js"),
        import("/$bunfs/root/chunk-eztq1kzp.js"),
        import("/$bunfs/root/chunk-cxw74jyf.js"),
      ]);
      if (i((F) => F === "--exec" || F.startsWith("--exec="), e) === -1) await o(n), (Y = f(!1));
      if (Y) l();
    } catch {
      Y = !0;
    }
  if (!Y && (k.length > 0 || ue || !1)) {
    if ((v("cli_bg_path"), de(e)))
      console.error(
        k.length > 0
          ? `--desktop can't be combined with \`claude ${k[0]}\`.`
          : "--desktop opens the Claude Desktop app and can't run in the background (`--bg`, `--background`, `--routine`).",
      ),
        process.exit(1);
    if ((De(e), j > 0)) {
      let [{ eagerParseCliFlag: h }, { loadSettingsFromFlag: s, loadManagedSettingsFromFlag: d }] =
          await Promise.all([
            import("/$bunfs/root/chunk-yjdfxs0k.js"),
            import("/$bunfs/root/chunk-pvvvbycd.js"),
          ]),
        u = e.slice(0, j),
        a = h("--settings", u);
      if (a) s(a);
      let m = h("--managed-settings", u);
      if (m) d(m);
    }
    let [
        { loadFastPathPolicy: t },
        { setIsInteractive: i },
        {
          allowFlagFetchOnOwnCredential: o,
          getFeatureValue_CACHED_MAY_BE_STALE: l,
          hasWorkspaceTrust: f,
        },
        { checkHasTrustDialogAccepted: D },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-eztq1kzp.js"),
        import("/$bunfs/root/chunk-2tq747jc.js"),
        import("/$bunfs/root/chunk-3jsk2z4y.js"),
        import("/$bunfs/root/chunk-kkfwa1v9.js"),
      ]),
      { sessionFactsRestored: F } = await import("/$bunfs/root/chunk-y50cb6mx.js"),
      p = null,
      L = ["logs", "stop", "kill", "rm"].includes(k[0] ?? "");
    {
      let h = await t(n);
      if (h)
        if (L)
          process.stderr.write(`${h}
`);
        else {
          let { exitWithError: s } = await import("/$bunfs/root/chunk-4rccbrw6.js");
          s(h);
        }
      if (
        !D() &&
        l("tengu_sable_orrery", !0) &&
        (process.stdout.isTTY || l("tengu_functional_finch", !0))
      )
        i(!0);
      if (((p = await F(n)), p !== null && !L)) {
        let { exitWithError: s } = await import("/$bunfs/root/chunk-4rccbrw6.js");
        s(p.reason);
      }
    }
    let U = p === null;
    if (p !== null)
      process.stderr.write(`${p.reason}
`);
    let _ = await import("/$bunfs/root/chunk-0n0eg8re.js");
    if (
      (await _.ensureFleetGateHydrated({ kickGrowthBook: U && !L && (f() || o()) }),
      !_.isAgentsFleetEnabled())
    ) {
      let h =
        k[0] ??
        e.find(
          (s) =>
            s === "--bg" || s === "--background" || s === "--routine" || s.startsWith("--routine="),
        ) ??
        "--bg";
      return _.fleetGateRejected(h);
    }
    let [
        C,
        { pinStorageV5: x },
        { initDefaultDebugLog: A },
        { seedInstallIDs: W, watchGlobalConfigThroughStorage: z },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-eykxgy0t.js"),
        import("/$bunfs/root/chunk-ha1yjk2v.js"),
        import("/$bunfs/root/chunk-vbq0ta3h.js"),
        import("/$bunfs/root/chunk-kkfwa1v9.js"),
      ]),
      R = x(n);
    if (ae() && R !== void 0) {
      A({ storageV5: R }), z(R);
      let [
          { credentialsStoreFor: h },
          { setGrowthBookCredentials: s, setGrowthBookStorageBackend: d },
          { composePolicyLimitsClient: u, primePolicyLimitsCache: a },
          { primeFastPathCredentials: m },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-456p52kh.js"),
          import("/$bunfs/root/chunk-3jsk2z4y.js"),
          import("/$bunfs/root/chunk-grbsdza2.js"),
          import("/$bunfs/root/chunk-m7h1kaf8.js"),
        ]),
        B = h(R);
      s(B), d(R), u({ storageV5: R, credentials: B }), await m(B), await a(R), await W(R);
    }
    switch (k[0]) {
      case "logs":
      case "attach":
      case "stop":
      case "kill":
      case "respawn":
      case "rm": {
        let [
          { initializeAnalyticsSink: h },
          { initialize1PEventLogging: s, shutdown1PEventLogging: d },
          { shutdownDatadog: u },
          { sleep: a },
          { waitForOAuthRefreshBeforeExit: m },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-hjq905nq.js"),
          import("/$bunfs/root/chunk-x6fa667r.js"),
          import("/$bunfs/root/chunk-nz3av9nf.js"),
          import("/$bunfs/root/chunk-1qa61x95.js"),
          import("/$bunfs/root/chunk-k5ad41ee.js"),
        ]);
        if (U) h(), s(R);
        if (k[0] === "logs") await C.logsHandler(k[1], R);
        else if (k[0] === "attach") await C.attachHandler(k[1], R);
        else if (k[0] === "respawn") await C.respawnHandler(k[1], R);
        else if (k[0] === "rm") await C.rmHandler(k[1], R, void 0, U);
        else await C.stopHandler(k[1], R, U);
        return (
          await Promise.race([Promise.all([d(), u()]), a(500, void 0, { unref: !0 })]).catch(
            () => {},
          ),
          await m(),
          process.exit(process.exitCode ?? 0)
        );
      }
      default: {
        let [
          { initializeAnalyticsSink: h },
          { initialize1PEventLogging: s, shutdown1PEventLogging: d },
          { shutdownDatadog: u },
          { logEvent: a },
          { sleep: m },
          { waitForOAuthRefreshBeforeExit: B },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-hjq905nq.js"),
          import("/$bunfs/root/chunk-x6fa667r.js"),
          import("/$bunfs/root/chunk-nz3av9nf.js"),
          import("/$bunfs/root/chunk-x7x9mdcq.js"),
          import("/$bunfs/root/chunk-1qa61x95.js"),
          import("/$bunfs/root/chunk-k5ad41ee.js"),
        ]);
        h(),
          s(R),
          a("tengu_background", { via_flag: !0, via: w("flag") }),
          await C.handleBackgroundFlag(e, R),
          await Promise.race([Promise.all([d(), u()]), m(500, void 0, { unref: !0 })]).catch(
            () => {},
          ),
          await B(),
          process.exit(process.exitCode ?? 0);
      }
    }
    return;
  }
  let P = lHn(e);
  P.config.restricted ||= ["1", "true", "yes", "on"].includes(
    (process.env.CLAUDE_CODE_RESTRICTED ?? "").toLowerCase().trim(),
  );
  let { dispatchDefaults: K, rest: Te } = st(P.rest),
    J = P.hasAgentsPositional && pe(Te),
    oe;
  if ((J || ((pe(e) || oe !== void 0) && process.stdin.isTTY)) && process.stdout.isTTY) {
    let { startCapturingEarlyInput: t, consumeEarlyInput: i } = await import(
      "/$bunfs/root/chunk-b6d4kymh.js"
    );
    t();
    let [{ startMdmRawRead: o }, { startKeychainPrefetch: l }] = await Promise.all([
      import("/$bunfs/root/chunk-sjrz0p1c.js"),
      import("/$bunfs/root/chunk-5agr6tzk.js"),
    ]);
    o(), l();
    let {
        enableConfigs: f,
        getGlobalConfig: D,
        seedInstallIDs: F,
      } = await import("/$bunfs/root/chunk-kkfwa1v9.js"),
      p = !1,
      L = !1,
      U = !1;
    try {
      await f(ae() ? n?.backend : void 0),
        (L = D().defaultToAgentsView === !0),
        (p = J || (L && oe === void 0));
    } catch {}
    if (p) {
      if (P.config.settings || P.config.managedSettings) {
        let { loadSettingsFromFlag: s, loadManagedSettingsFromFlag: d } = await import(
          "/$bunfs/root/chunk-pvvvbycd.js"
        );
        if (P.config.settings) s(P.config.settings);
        if (P.config.managedSettings) d(P.config.managedSettings);
      }
      if (P.config.pluginDir.length > 0 || P.config.pluginDirNoMcp.length > 0) {
        let [{ setInlinePlugins: s, setInlinePluginsNoMcp: d }, { clearPluginCache: u }] =
          await Promise.all([
            import("/$bunfs/root/chunk-2tq747jc.js"),
            import("/$bunfs/root/chunk-kmm330zh.js"),
          ]);
        s(P.config.pluginDir), d(P.config.pluginDirNoMcp), u("claude agents --plugin-dir");
      }
      let { loadFastPathPolicy: _ } = await import("/$bunfs/root/chunk-eztq1kzp.js"),
        C = await _(n);
      if (C) {
        let { exitWithError: s } = await import("/$bunfs/root/chunk-4rccbrw6.js");
        s(C);
      }
      let x;
      if (process.env.CLAUDE_CODE_PLUGIN_DIRS?.trim()) {
        let [
            {
              mergePluginDirs: s,
              PLUGIN_DIRS_ENV_RECOVERY_HINT: d,
              PLUGIN_DIRS_ENV_VAR: u,
              settlePluginDirsEnv: a,
              withoutPluginDirs: m,
            },
            { setInlinePlugins: B },
            { clearPluginCache: Q },
          ] = await Promise.all([
            import("/$bunfs/root/chunk-g2ajtvg3.js"),
            import("/$bunfs/root/chunk-2tq747jc.js"),
            import("/$bunfs/root/chunk-kmm330zh.js"),
          ]),
          X = m(a(), P.config.pluginDirNoMcp);
        if (X.length > 0)
          (x = { name: u, hint: d }),
            B(s(P.config.pluginDir, X)),
            Q("claude agents CLAUDE_CODE_PLUGIN_DIRS");
      }
      {
        let { areSideloadFlagsDisabledByPolicy: s, sideloadFlagsBlockedMessage: d } = await import(
          "/$bunfs/root/chunk-02p4y55b.js"
        );
        if (s()) {
          let u = [];
          if (P.config.pluginDir.length > 0) u.push("--plugin-dir");
          if (P.config.pluginDirNoMcp.length > 0) u.push("--plugin-dir-no-mcp");
          if (x) u.push(x.name);
          if (u.length > 0) {
            let { exitWithError: a } = await import("/$bunfs/root/chunk-4rccbrw6.js");
            a(x ? `${d(u)} ${x.hint}` : d(u));
          }
        }
      }
      let {
        isAgentsFleetEnabled: A,
        ensureFleetGateHydrated: W,
        fleetGateRejected: z,
        consumeAgentViewRelaunchMarker: R,
      } = await import("/$bunfs/root/chunk-0n0eg8re.js");
      await W({ kickGrowthBook: !1 });
      let h = !1;
      if (p && A())
        try {
          let { startIsForRootProgramToJudge: s } = await import("/$bunfs/root/chunk-cxw74jyf.js");
          h = s(!0);
        } catch {
          h = !0;
        }
      if (h && (J || (L && oe === void 0))) {
        let s = process.argv.slice(2),
          d = [],
          u = [];
        for (let a = 0; a < s.length; a++) {
          let m = s[a];
          if (m === "--debug-file" && a + 1 < s.length) d.push(m, s[a + 1]), a++;
          else if (pe([m])) d.push(m === "--debug" || m === "-d" ? "--debug=" : m);
          else u.push(m);
        }
        process.argv.splice(2, s.length, ...d, ...(J ? u : ["--agents-view-if-allowed"]));
      }
      if (p && A() && !h) {
        let { sessionFactsRestored: s } = await import("/$bunfs/root/chunk-y50cb6mx.js"),
          d = await s(n);
        if (d !== null) {
          let { exitWithError: O } = await import("/$bunfs/root/chunk-4rccbrw6.js");
          O(d.reason);
        }
        let [
            { applyFleetViewHostWindowsEnv: u },
            { createRoot: a },
            { getBaseRenderOptions: m },
            { resolve: B },
            {
              getRootSession: Q,
              setCliSessionConfigCarried: X,
              setIsInteractive: ne,
              setRestrictedSession: Z,
              setSessionStartType: Ue,
            },
            { cliCarriesSessionConfig: Be },
            { pinStorageV5: Ge },
            { appliedSettingSourcesFlagValue: je },
          ] = await Promise.all([
            import("/$bunfs/root/chunk-bghsf1hz.js"),
            import("/$bunfs/root/chunk-67mxwp2q.js"),
            import("/$bunfs/root/chunk-s1yc0axb.js"),
            import("path"),
            import("/$bunfs/root/chunk-2tq747jc.js"),
            import("/$bunfs/root/chunk-reaj3a40.js"),
            import("/$bunfs/root/chunk-ha1yjk2v.js"),
            import("/$bunfs/root/chunk-f137cbm9.js"),
          ]),
          me = { ...P.config, settingSources: je() },
          y = Ge(n),
          ee;
        if (ae() && y !== void 0) {
          let [
            { credentialsStoreFor: O },
            { setGrowthBookCredentials: E, setGrowthBookStorageBackend: b },
            { primeFastPathCredentials: te },
          ] = await Promise.all([
            import("/$bunfs/root/chunk-456p52kh.js"),
            import("/$bunfs/root/chunk-3jsk2z4y.js"),
            import("/$bunfs/root/chunk-m7h1kaf8.js"),
          ]);
          (ee = O(y)), E(ee), b(y), await te(ee), await F(y);
        }
        import("/$bunfs/root/chunk-vszxgq7p.js").then(({ resolveSetting: O }) => {
          let { value: E } = O("theme", "dark");
          if (E.startsWith("custom:"))
            import("/$bunfs/root/chunk-gs5kjtsj.js").then((b) => b.loadCustomThemes(y));
        });
        let Ve = R();
        ne(!0), X(Be({ ...me, ...K })), Z(P.config.restricted), Ue("agents_view");
        let fe = () => {};
        process.on("unhandledRejection", fe);
        let he = Promise.resolve(),
          we = () => {},
          Ee = new Promise((O) => {
            we = O;
          });
        setImmediate(async () => {
          if (ae() && y !== void 0)
            try {
              let [
                { credentialsStoreFor: E },
                { composePolicyLimitsClient: b, primePolicyLimitsCache: te },
              ] = await Promise.all([
                import("/$bunfs/root/chunk-456p52kh.js"),
                import("/$bunfs/root/chunk-grbsdza2.js"),
              ]);
              b({ storageV5: y, credentials: E(y) }), await te(y);
            } catch (E) {
              import("/$bunfs/root/chunk-vbq0ta3h.js").then(({ logForDebugging: b }) =>
                b(
                  `Policy limits: start-up composition on the agents path failed: ${E instanceof Error ? E.message : String(E)}`,
                  { level: "warn" },
                ),
              );
            }
          he = Promise.all([
            import("/$bunfs/root/chunk-tghe28ps.js"),
            import("/$bunfs/root/chunk-aafk3rfp.js"),
            import("/$bunfs/root/chunk-hjq905nq.js"),
            import("/$bunfs/root/chunk-x6fa667r.js"),
            import("/$bunfs/root/chunk-x7x9mdcq.js"),
            import("/$bunfs/root/chunk-hnwfz6tw.js"),
            import("/$bunfs/root/chunk-3jsk2z4y.js"),
            import("/$bunfs/root/chunk-ebt84yev.js"),
            import("/$bunfs/root/chunk-kkfwa1v9.js"),
            import("/$bunfs/root/chunk-53y6xzjb.js"),
            import("/$bunfs/root/chunk-z8k8gnfq.js"),
            import("/$bunfs/root/chunk-vbq0ta3h.js"),
          ])
            .then(
              ([
                { setupGracefulShutdown: E },
                { initializeErrorLogSink: b },
                { initializeAnalyticsSink: te },
                { initialize1PEventLogging: qe },
                { logEvent: Ke },
                { captureTeammateModeSnapshotIfEnabled: Je },
                { initializeGrowthBook: Xe },
                { initializeTelemetryAfterTrust: Qe },
                { checkHasTrustDialogAccepted: ve, watchGlobalConfigThroughStorage: Ze },
                { applyConfigEnvironmentVariables: et },
                { setRepoDetectionGuards: tt },
                { initDefaultDebugLog: it },
              ]) => {
                if (
                  (E({ storageV5: y, credentials: ee }),
                  tt({ trustProbe: ve }),
                  Xe().catch(() => {}),
                  b(),
                  te(),
                  qe(y),
                  ae() && y !== void 0)
                )
                  it({ storageV5: y }), Ze(y);
                return (
                  Ee.then(() => {
                    if (ve()) et(), Qe(y);
                  }),
                  Ke("tengu_fleetview", { defaultToAgentsView: L, relaunch: Ve }),
                  Je()
                );
              },
            )
            .finally(() => process.off("unhandledRejection", fe));
          let O = () =>
            void import("/$bunfs/root/chunk-5bgykdc9.js").then((E) =>
              E.startBackgroundHousekeeping(Q().host, y),
            );
          Promise.all([
            import("/$bunfs/root/chunk-3jsk2z4y.js"),
            import("/$bunfs/root/chunk-kkfwa1v9.js"),
          ]).then(
            ([{ getFeatureValue_CACHED_MAY_BE_STALE: E }, { checkHasTrustDialogAccepted: b }]) => {
              if (E("tengu_noble_wozniak", !0))
                Ee.then(() => {
                  if (b()) O();
                });
              else O();
            },
          );
        }),
          i(),
          u();
        let ie =
          K?.permissionMode === "bypassPermissions" || K?.allowBypass
            ? await import("/$bunfs/root/chunk-vg9p335k.js")
            : void 0;
        ie?.refuseBypassUnderRoot(K);
        let Se = ie?.applyBypassPolicyGate(K) ?? K,
          re = await a(m(!1)),
          { ensureAgentsWorkspaceTrust: We, agentsTrustDecision: Ye } = await import(
            "/$bunfs/root/chunk-5zpd0axj.js"
          );
        if ((await We(re, Ye(), y), we(), ie)) await ie.ensureAgentsBypassConsent(re, Se, y);
        let _e = !0;
        try {
          _e = import.meta
            .require("/$bunfs/root/chunk-3nsps8bq.js")
            .orgConfigGateFlagOnHand(D(), process.env.CLAUDE_INTERNAL_FC_OVERRIDES);
        } catch {}
        if (_e && (await import("/$bunfs/root/chunk-6rbzsx8w.js")).orgConfigGateFlagCouldEnable()) {
          let { enforceOrgConfigGateOnLaunchLane: O } = await import(
            "/$bunfs/root/chunk-7r9gxjhw.js"
          );
          await O({
            showBlockedScreen: () =>
              import("/$bunfs/root/chunk-6nk92q7v.js").then(
                (E) => E.showOrgConfigBlockedScreen,
                () => {
                  return;
                },
              ),
            printMessage: async (E) => {
              let { endInkWithError: b } = await import("/$bunfs/root/chunk-beg06w67.js");
              await b(re, E);
            },
          });
        }
        let Ce = await import("/$bunfs/root/chunk-0n0eg8re.js"),
          $e = {
            cwdFilter: P.cwdFilter,
            dispatchExtraArgs: XKe(dHn(me, B)),
            dispatchDefaults: Se,
            entryChannel: Ce.isListReturnRelaunch()
              ? "list_return"
              : J
                ? "cli_agents"
                : "default_home",
            storageV5: y,
            credentials: ee,
          };
        {
          let { mountFleetViewWithComposerBack: O } = await import(
            "/$bunfs/root/chunk-6rz7vrer.js"
          );
          await O(re, $e);
        }
        await he.catch(() => {});
        let { gracefulShutdown: ze } = await import("/$bunfs/root/chunk-tghe28ps.js");
        await ze(0, "other", { suppressResumeHint: !0 });
        return;
      }
      if (J && !h) return z("claude agents");
    }
  }
  if (e[0] === "self-hosted-agent-proxy") {
    v("cli_self_hosted_agent_proxy_path");
    let t = { ...process.env };
    if (e[1] !== "run" && process.geteuid?.() !== 0) {
      let { ensureFastPathSettingsLoaded: o } = await import("/$bunfs/root/chunk-eztq1kzp.js");
      try {
        await o(n);
      } catch (l) {
        process.stderr.write(`claude self-hosted-agent-proxy: cannot load Claude Code's settings: ${l instanceof Error ? l.message : String(l)}
`),
          (process.exitCode = 1);
        return;
      }
    }
    let { selfHostedAgentProxyMain: i } = await import("/$bunfs/root/chunk-7h7y7vca.js");
    await i(e.slice(1), n, () => import("/$bunfs/root/chunk-rg72qhft.js"), t);
    return;
  }
  if (e[0] === "self-hosted-runner") {
    v("cli_self_hosted_runner_path");
    let t = e[1];
    if (t === "orchestrator") {
      let { selfHostedRunnerOrchestratorMain: o } = await import("/$bunfs/root/chunk-84m1ny4n.js");
      await o(e.slice(2));
      return;
    }
    if (t === "setup") {
      let { selfHostedRunnerSetupMain: o } = await import("/$bunfs/root/chunk-gerres50.js");
      await o(e.slice(2), n);
      return;
    }
    if (t === "doctor") {
      let { selfHostedRunnerDoctorMain: o } = await import("/$bunfs/root/chunk-4pyfyz4v.js");
      await o(e.slice(2), n);
      return;
    }
    if (t === "code-sign") {
      let { selfHostedRunnerCodeSignMain: o } = await import("/$bunfs/root/chunk-8w17v2m6.js");
      await o(e.slice(2));
      return;
    }
    if (t === "work-look") {
      let { selfHostedRunnerWorkLookMain: o } = await import("/$bunfs/root/chunk-dv8nz9jr.js");
      await o(e.slice(2));
      return;
    }
    if (t === "decode-token") {
      let { selfHostedRunnerDecodeTokenMain: o } = await import("/$bunfs/root/chunk-phz7rxa9.js");
      await o(e.slice(2));
      return;
    }
    let { selfHostedRunnerMain: i } = await import("/$bunfs/root/chunk-e4q4xenv.js");
    await i(e.slice(1));
    return;
  }
  let ke = e.includes("--tmux") || e.includes("--tmux=classic"),
    se;
  if (
    !Y &&
    ke &&
    (e.includes("-w") || e.includes("--worktree") || e.some((t) => t.startsWith("--worktree=")))
  ) {
    if ((v("cli_tmux_worktree_fast_path"), de(e)))
      console.error(
        "--desktop only opens the Claude Desktop app; it can't be combined with `--worktree` or `--tmux`.",
      ),
        process.exit(1);
    De(e);
    let { eagerLoadSettings: t } = await import("/$bunfs/root/chunk-pvvvbycd.js");
    t();
    let { loadFastPathPolicy: i } = await import("/$bunfs/root/chunk-eztq1kzp.js");
    {
      let f = await i(n);
      if (f) {
        let { exitWithError: D } = await import("/$bunfs/root/chunk-4rccbrw6.js");
        D(f);
      }
    }
    let { configureFastPathGlobalAgents: o } = await import("/$bunfs/root/chunk-c8synfcv.js");
    o();
    let { isWorktreeModeEnabled: l } = await import("/$bunfs/root/chunk-x43m1msm.js");
    if (l()) {
      let [{ execIntoTmuxWorktree: f }, { pinStorageV5: D }, { initDefaultDebugLog: F }] =
          await Promise.all([
            import("/$bunfs/root/chunk-2v83wjrm.js"),
            import("/$bunfs/root/chunk-ha1yjk2v.js"),
            import("/$bunfs/root/chunk-vbq0ta3h.js"),
          ]),
        p = D(n),
        L;
      if (ae() && p !== void 0) {
        F({ storageV5: p });
        let [
          { credentialsStoreFor: _ },
          { setGrowthBookCredentials: C, setGrowthBookStorageBackend: x },
          { primeFastPathCredentials: A },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-456p52kh.js"),
          import("/$bunfs/root/chunk-3jsk2z4y.js"),
          import("/$bunfs/root/chunk-m7h1kaf8.js"),
        ]);
        (L = _(p)), C(L), x(p), await A(L);
        let { seedInstallIDs: W } = await import("/$bunfs/root/chunk-kkfwa1v9.js");
        await W(p);
      }
      let U = await f(e, p, L, {
        async isLeftToRootProgram() {
          let { mayModIsolateTmuxLaunch: _ } = await import("/$bunfs/root/chunk-05bar3nw.js");
          return _(e, p, L).catch(() => !1);
        },
      });
      if (U.handled) return;
      if (U.error !== void 0) {
        let { exitWithError: _ } = await import("/$bunfs/root/chunk-4rccbrw6.js");
        _(U.error);
      }
      (se = e), (process.argv = process.argv.map((_) => (_ === "--tmux=classic" ? "--tmux" : _)));
    }
  }
  if (e.length === 1 && (e[0] === "--update" || e[0] === "--upgrade"))
    process.argv = [process.argv[0], process.argv[1], "update"];
  let ge = e.indexOf("--");
  if ((ge === -1 ? e : e.slice(0, ge)).includes("--bare")) process.env.CLAUDE_CODE_SIMPLE = "1";
  let {
    NON_REPL_SUBCOMMANDS: Fe,
    isMcpServeInvocation: Le,
    isPluginEvalInvocation: Oe,
    isRemoteControlInvocation: be,
    isAgentsJsonInvocation: Ie,
    isProjectVerbInvocation: Ne,
  } = await import("/$bunfs/root/chunk-chcgen0c.js");
  if (
    !Y &&
    se === void 0 &&
    !Fe.has(process.argv[2] ?? "") &&
    !Le(process.argv.slice(2)) &&
    !Oe(process.argv.slice(2)) &&
    !be(process.argv.slice(2)) &&
    !Ie(process.argv.slice(2)) &&
    !Ne(process.argv.slice(2))
  ) {
    let { startCapturingEarlyInput: t } = await import("/$bunfs/root/chunk-b6d4kymh.js");
    t();
  }
  let [{ startMdmRawRead: Me }, { startKeychainPrefetch: xe }] = await Promise.all([
    import("/$bunfs/root/chunk-sjrz0p1c.js"),
    import("/$bunfs/root/chunk-5agr6tzk.js"),
  ]);
  v("cli_before_prefetch_launches"),
    Me(),
    xe(),
    v("cli_before_main_import"),
    (await import("/$bunfs/root/chunk-htp4fzp0.js")).configureZodForStartup();
  let { main: He } = await import("/$bunfs/root/chunk-9rwxb3jr.js");
  v("cli_after_main_import"), await He(n, Y, se), v("cli_after_main_complete");
}
nt();
