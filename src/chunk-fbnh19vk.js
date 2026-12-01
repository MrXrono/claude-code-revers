// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { km, d, xu, R1 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { ZVe, N2a, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Os } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { AUe } from "/$bunfs/root/chunk-hn14mg5e.js";
import { $po } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { PWt, li, xH, rFn, lrs, XIe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Eio, s7e, ya, mb, m7e, Zj } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ur, en, ti } from "/$bunfs/root/chunk-a897rq0n.js";
import { Um, ge, xt, eXo } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve, Xdt } from "/$bunfs/root/chunk-b6qnje9k.js";
import { jt, al } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { qL, Nv } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { bKe, G1t, gW, aae, QOe } from "/$bunfs/root/chunk-nkhw0hes.js";
import { iae } from "/$bunfs/root/chunk-tgngjq0q.js";
import { _Ln, mh, eae } from "/$bunfs/root/chunk-vsyqv80r.js";
import { oKe, xni, Zve, DMa, Z8o, e9o, a1t, Vie, Flo } from "/$bunfs/root/chunk-zym88kdd.js";
import { Qve } from "/$bunfs/root/chunk-vc075rc8.js";
import { Bfa } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { g, n, jqe } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { tSe } from "/$bunfs/root/chunk-pcw1y52p.js";
import { Qr } from "/$bunfs/root/chunk-65c7tjb8.js";
import { _C } from "/$bunfs/root/chunk-hvd81yys.js";
import { fie } from "/$bunfs/root/chunk-kfr5ym5a.js";
import { a6o } from "/$bunfs/root/chunk-abj28dzx.js";
import { mgt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Nqr, Fqr } from "/$bunfs/root/chunk-6n4d71ge.js";
import { eZi, Y1s } from "/$bunfs/root/chunk-hdrc16ke.js";
import { xyn } from "/$bunfs/root/chunk-rbqtf9w2.js";
import { PI } from "/$bunfs/root/chunk-12kyqsrb.js";
import { Xh } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { Kcs, G_i, z_i } from "/$bunfs/root/chunk-1z6q5e23.js";
import { VDe } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { iBe } from "/$bunfs/root/chunk-059cazvr.js";
import { dSe } from "/$bunfs/root/chunk-r50h305c.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { PO, l_ } from "/$bunfs/root/chunk-bbh90v3q.js";
import { _fn } from "/$bunfs/root/chunk-mm2m6q24.js";
import { wur } from "/$bunfs/root/chunk-qr3g2jt1.js";
import { ggr } from "/$bunfs/root/chunk-3p9tzvx3.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { cwd as K } from "process";
import { stripVTControlCharacters as X } from "util";
import { createInterface as z } from "readline";
var H = {
    default: "not set",
    anthropic: "set to an Anthropic host",
    custom: "set to a custom host",
  },
  x =
    "- Not tested: Claude Code would refuse this test's requests in this session, so it sends none. Run claude and send a prompt to see why",
  B =
    "- Not tested: Claude Code would refuse this test's requests in this session, so it sends none. Run claude to see why",
  b =
    "- Not tested: this session uses a cloud provider or a gateway, or your settings name a gateway, not the Anthropic API",
  Y = new Set([
    "ANTHROPIC_BASE_URL",
    "ANTHROPIC_UNIX_SOCKET",
    "ANTHROPIC_PROFILE",
    ...$po,
    "CLAUDE_CODE_PROXY_RESOLVES_HOSTS",
    "ANTHROPIC_AUTH_TOKEN",
    "ANTHROPIC_API_KEY",
  ]);
function U(u) {
  let f = u === "projectSettings" && Yt("userSettings") && Um();
  return Yt(u) && !f ? Object.keys(ge(u)?.env ?? {}) : [];
}
async function D() {
  if ((await ue(Xh(), 30000), jt())) return al();
  if (ve() !== "firstParty" || mb() === "gateway" || Qve() !== void 0) return [b];
  if (m7e())
    return [
      "- Not tested: a managed settings source did not load, so Claude Code sends no test request",
    ];
  if (Zve() || DMa()) {
    if (PWt())
      return [
        "- Not tested: your organization's latest settings were not fetched, and they may forbid this test. Your organization sign-in is due for renewal: run claude to renew it, then run claude doctor again",
      ];
    let o = oKe(),
      y = o?.state === "failed" || o?.state === "stale_cache" ? o.failure : void 0;
    return [
      `- Not tested: your organization's latest settings did not load (${!y ? "no outcome of their fetch is recorded" : `their fetch failed: ${y.noResponse ? "no answer" : Vie(y.errorKind, y.httpStatus).replaceAll("`", "")}`}), and they may forbid this test. The "Managed settings (remote)" and "Organization policy" lines above say more. If the cause is a network failure, see https://code.claude.com/docs/en/network-config`,
    ];
  }
  let u = XIe(),
    f = [u, ...lrs(u).map(([, o]) => o)]
      .flatMap((o) => Object.entries(o?.env ?? {}))
      .find(
        ([o, y]) =>
          (rFn.has(o.toUpperCase()) ||
            o.toUpperCase() === "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC") &&
          process.env[o] !== String(y),
      );
  if (f) {
    let o = f[0].toUpperCase();
    return [
      o === "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC"
        ? `- Not tested: your organization's settings set ${o}, which this run of claude doctor did not apply, and this test does not run when it is set`
        : `- Not tested: your organization's settings set ${o} to a value that this run of claude doctor did not apply, so a test in this run might not match your sessions`,
    ];
  }
  if (s.ANTHROPIC_UNIX_SOCKET)
    return [
      "- Not tested: API requests go through ANTHROPIC_UNIX_SOCKET, which this test does not use",
    ];
  let a;
  try {
    a = mn().BASE_API_URL;
  } catch (o) {
    if (!s.CLAUDE_CODE_CUSTOM_OAUTH_URL) throw o;
    return ["- Not tested: CLAUDE_CODE_CUSTOM_OAUTH_URL is not an approved endpoint"];
  }
  let A = new Set([...U("flagSettings"), ...U("policySettings")].map((o) => o.toUpperCase())),
    c = C([...U("projectSettings"), ...U("localSettings")]).filter(
      (o) => Y.has(o.toUpperCase()) && !A.has(o.toUpperCase()),
    );
  if (c.length > 0)
    return [
      `- Not tested: this folder's settings set ${c.join(", ")}, which this run of claude doctor may not apply, so a test might not match your sessions`,
    ];
  if (gW() !== void 0)
    return [
      "- Not tested: this machine's allowedProviders policy refuses this session's API route. Run claude to see why and what to change",
    ];
  {
    let o = fie(!0);
    if (o !== "none" && o !== "hybrid" && o !== "claude_ai") return [B];
  }
  try {
    QOe("firstParty");
  } catch (o) {
    if (!(o instanceof bKe) && !(o instanceof G1t)) throw o;
    return [x];
  }
  if (xH() !== void 0) return [b];
  let h = AUe();
  if (h) return [`- Not tested: ${h} is set`];
  if (
    [...U("projectSettings"), ...U("localSettings")].some(
      (o) => o.toUpperCase() === "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC",
    )
  )
    return [
      "- Not tested: CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC is set in this folder's settings",
    ];
  if (s.CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER && xt().proxyAuthHelper && Nv() !== void 0)
    return [
      "- Not tested: claude doctor does not run the proxyAuthHelper, so its requests would lack the proxy's credential",
    ];
  if (s.ANTHROPIC_BASE_URL === void 0 && iae() !== void 0)
    return [
      "- Not tested: a workload identity profile sets its own base_url, which this test does not use",
    ];
  let { api: _, oauth: S } = G_i(s.ANTHROPIC_BASE_URL || a),
    E = qL()?.source,
    T = mgt(),
    R = (await z_i(ya() ? [_, S] : [_], { primeProxyAuthHelper: !1 })).map((o) => {
      let y = URL.parse(o.url)?.hostname,
        O = y && zx(y) ? y : void 0,
        v = o.outcome === "response" && o.status !== 200 && O !== void 0,
        i;
      switch (o.outcome) {
        case "response":
          i = `answered HTTP ${o.status} in ${o.elapsedMs} ms`;
          break;
        case "timeout":
          i = `no answer in ${Kcs / 1000} s`;
          break;
        case "error": {
          let m = R1(mh(o.error)?.code),
            w =
              o.url !== S && m && _Ln(m) && o.error instanceof Error
                ? eae(new km({ cause: o.error }))
                : (m ?? xu(o.error) ?? "an unknown error");
          i = `failed after ${o.elapsedMs} ms: ${w}${m && !w.includes(m) ? ` (${m})` : ""}`;
        }
      }
      return {
        passed: o.outcome === "response" && !v,
        line: `- ${o.url === S ? "Sign-in" : "API"} (${O ?? "custom host"})${o.usedProxy && E ? ` via ${E}` : ""}: ${i}${v ? " (expected 200)" : ""}`,
      };
    });
  return [
    ...R.map((o) => o.line),
    `- ANTHROPIC_BASE_URL: ${H[T.base_url]} \xB7 NODE_EXTRA_CA_CERTS: ${T.extra_ca_certs ? "set" : "not set"} \xB7 CLAUDE_CODE_CLIENT_CERT: ${T.client_cert ? "set" : "not set"}`,
    ...(R.every((o) => o.passed)
      ? []
      : [
          "  A proxy, firewall, VPN or security software between this machine and the host can cause these results. See https://code.claude.com/docs/en/network-config",
        ]),
  ];
}
var j = 5000;
function Zmi(u, f = process.stdin) {
  let a = () => {},
    A = new Promise((h) => {
      a = h;
    }),
    c = z({ input: f, output: process.stdout });
  return (
    c.question(`${u} [y/N] `, (h) => {
      let _ = h.trim().toLowerCase();
      a(_ === "y" || _ === "yes"), c.close();
    }),
    c.once("close", () => a(!1)),
    A
  );
}
function UBd() {
  return jqe({ ...PI(!1), patchConsole: !1 });
}
function q(u) {
  return { ok: !0, days: N2a, seconds: ZVe };
}
async function BBd(u, f) {
  l("tengu_setup_token_command", {});
  let a = q(f?.expiresInDays);
  if (!a.ok) {
    u.unmount(),
      process.stderr.write(`${a.message}
`),
      await en("cli_setup_token", a.errorCode),
      await Qr(1);
    return;
  }
  let A = Zj(!0);
  if (!A.valid)
    u.unmount(),
      process.stderr.write(`${A.message}
setup-token creates a long-lived Claude.ai subscription token, which this policy does not permit.
`),
      await en("cli_setup_token", "force_login_method_refused"),
      await Qr(1);
  let c = aae("firstParty");
  if (c !== void 0)
    u.unmount(),
      process.stderr.write(`${c}
setup-token creates a long-lived Claude.ai subscription token, which this machine's allowedProviders policy does not permit.
`),
      await en("cli_setup_token", "provider_not_allowed"),
      await Qr(1);
  let h = !ya(),
    { ConsoleOAuthFlow: _ } = await import("/$bunfs/root/chunk-bfvmeqzs.js"),
    S = F(),
    E = !1,
    T = !1;
  if (
    (await new Promise((I) => {
      u.render(
        e(_C, {
          session: S,
          onChangeAppState: (R) => iBe(R, S),
          children: r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(tSe, {}),
              h &&
                r(g, {
                  flexDirection: "column",
                  children: [
                    e(n, {
                      color: "warning",
                      children: l_(
                        "You already have authentication configured via environment variable or API key helper.",
                        "Warning: ",
                      ),
                    }),
                    e(n, {
                      color: "warning",
                      children:
                        "The setup-token command will create a new OAuth token which you can use instead.",
                    }),
                  ],
                }),
              r(g, {
                paddingLeft: 1,
                flexDirection: "column",
                gap: 1,
                children: [
                  r(n, {
                    bold: !0,
                    children: [
                      "This will guide you through long-lived (",
                      a.days === 365 ? "1-year" : `${a.days}-day`,
                      ") auth token setup for your Claude account. Claude subscription required.",
                    ],
                  }),
                  e(_, {
                    onDone: () => {
                      I();
                    },
                    onAccountOnHold: () => {
                      (E = !0), I();
                    },
                    onOrgConfigRefused: () => {
                      (T = !0), I();
                    },
                    mode: "setup-token",
                    expiresIn: a.seconds,
                    urlOutdent: 1,
                  }),
                ],
              }),
            ],
          }),
        }),
      );
    }),
    u.unmount(),
    E)
  ) {
    await en("cli_setup_token", "account_on_hold"), await Qr(1);
    return;
  }
  if (T) {
    await en("cli_setup_token", "org_config_refused"), await Qr(1);
    return;
  }
  await Ur("cli_setup_token"), await Qr(0);
}
async function jBd(u) {
  l("tengu_doctor_command", {});
  let f;
  try {
    let a = await xyn({ probeKeychain: !0, storageV5: u }),
      A = dSe(),
      c = [
        "Claude Code doctor",
        "",
        `Running: ${a.installationType} (${a.version})`,
        ...({
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.GIT_SHA
          ? [
              `Commit: ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.GIT_SHA.slice(0, 12)}`,
            ]
          : []),
        "Platform: linux-x64",
        ...(a.packageManager ? [`Package manager: ${p(a.packageManager)}`] : []),
        `Path: ${p(a.installationPath)}`,
        ...(a.invokedBinary !== a.installationPath ? [`Invoked: ${p(a.invokedBinary)}`] : []),
        `Config install method: ${p(a.configInstallMethod)}`,
        `Search: ${a.ripgrepStatus.working ? "OK" : "Not working"} (${a.ripgrepStatus.mode === "embedded" ? "bundled" : p(a.ripgrepStatus.systemPath || "system")})`,
        `Auto-updates: ${a.packageManager ? "Managed by package manager" : p(a.autoUpdates)}`,
        `Auto-update channel: ${A === "rc" ? "slow" : A}`,
        `Last update attempt: ${W(a.lastUpdateResult)}`,
      ];
    if (li() !== null && xni()) await ue(Xh(), j);
    let h = oKe(),
      _;
    if (h) c.push(`Managed settings (remote): ${p(Flo(h))}`);
    else if (xni())
      _ =
        c.push(
          "Managed settings (remote): checking\u2026 (fetch in progress; re-run in a moment)",
        ) - 1;
    {
      let i = e9o();
      if (i !== null) c.push(`Managed settings (fetched): ${p(i)}`);
      let m = ve();
      if (m !== "firstParty" && a6o())
        c.push(`API provider: ${Xdt(m)} (chosen by your organization)`);
      let w = Z8o();
      if (w !== null) c.push(`Managed settings (cached): ${p(w)}`);
      let N = fie();
      if (N !== "none")
        c.push(
          `Anthropic sign-in: ${N === "hybrid" ? "required by this computer's managed settings (enforceAnthropicSignIn), and signed in to your organization" : N === "claude_ai" ? "required by this computer's managed settings (enforceAnthropicSignIn), and this session uses a claude.ai login (a start does not confirm it with Anthropic)" : p(a1t(N, !1, !0))}`,
        );
    }
    let S = D().catch(
      (i) => (
        t(`claude doctor: the API connectivity section failed: ${d(i)}`, { level: "error" }), null
      ),
    );
    {
      let { waitForPolicyLimitsToLoad: i, POLICY_LIMITS_FIRST_ATTEMPT_WAIT_MS: m } = await import(
          "/$bunfs/root/chunk-grbsdza2.js"
        ),
        { getLastFetchOutcome: w } = await import("/$bunfs/root/chunk-8hz3pfx8.js"),
        N = !1,
        k = i().then(() => {
          N = !0;
        }),
        M = Date.now() + m;
      while (!N && w() === null && Date.now() < M) await Promise.race([k, G(200)]);
    }
    let E = c.push("Organization policy: \u2026") - 1,
      T = await S,
      I = oKe();
    if (_ !== void 0 && I) c[_] = `Managed settings (remote): ${p(Flo(I))}`;
    if (
      (c.push(
        "",
        "API connectivity",
        ...(T ?? ["- Not tested: an internal error stopped this test"]),
      ),
      !T)
    )
      await ti("cli_doctor", "api_connectivity_unavailable");
    let { statusNotices: R, invalidEntries: o } = _fn(VDe().errors);
    if (o.length > 0) {
      c.push("", Pe.yellow(l_("Invalid settings", "")));
      for (let i of o) {
        let m = [i.file, i.path].flatMap((w) => (w ? [p(w)] : [])).join(" \u203A ");
        c.push(
          `- ${m ? `${m}: ` : ""}${p(i.message)}${
            i.suggestion
              ? `
  Suggested fix: ${p(i.suggestion)}`
              : ""
          }`,
        );
      }
    }
    if (R.length > 0) {
      c.push("");
      for (let i of R) c.push(`- ${p(i.message)}`);
    }
    let y = await wur();
    if (y.length > 0) {
      c.push("", Pe.yellow(l_("Permission rules that may not work as written", "")));
      for (let i of y) c.push(`- ${p(i)}`);
    }
    let O = eXo();
    if (O.length > 0) {
      c.push("");
      for (let [i, m] of O)
        c.push(`- ${i}
  ${m}`);
    }
    let v = [
      { name: "BASH_MAX_OUTPUT_LENGTH", default: Y1s, upperLimit: eZi },
      { name: "CLAUDE_CODE_MAX_OUTPUT_TOKENS", ...s7e("claude-opus-4-6") },
    ]
      .map((i) => ({ name: i.name, ...Eio(i.name, process.env[i.name], i.default, i.upperLimit) }))
      .filter((i) => i.status !== "valid");
    if (v.length > 0) {
      c.push("", Pe.yellow(l_("Environment variables", "")));
      for (let i of v) c.push(`- ${i.name}: ${p(i.message ?? i.status)}`);
    }
    if (a.multipleInstallations.length > 1) {
      c.push("", Pe.yellow(l_("Multiple installations found", "")));
      for (let i of a.multipleInstallations) c.push(`- ${p(`${i.type} at ${i.path}`)}`);
    }
    try {
      let i = await Bfa();
      if ((c.push("", "Remote Control"), i.inRemoteSession))
        c.push(
          "Inside a cloud session \u2014 Remote Control is unavailable here. Use it from the local session instead.",
        );
      else {
        c.push(
          p(
            i.disabledReason ?? "Control this session from claude.ai/code or the Claude mobile app",
          ),
        );
        for (let m of i.checks.filter((w) => !w.ok))
          c.push(p(`- ${m.label}${m.detail ? ` (${m.detail})` : ""}`));
      }
    } catch {
      await ti("cli_doctor", "bridge_info_unavailable");
    }
    if (((c[E] = `Organization policy: ${p(Fqr(Nqr()))}`), a.warnings.length > 0)) {
      c.push(
        "",
        Pe.yellow(l_(`${a.warnings.length} ${P(a.warnings.length, "warning")} found`, "")),
      );
      for (let i of a.warnings) c.push(`- ${p(i.issue)}`, `  Fix: ${p(i.fix)}`);
    } else c.push("", PO("No installation issues found.", ""));
    if (!ggr())
      c.push(
        "",
        "For a full setup checkup that can also fix issues, run /doctor in a Claude Code session on this machine.",
      );
    Os(
      c.join(`
`) +
        `
`,
    ),
      (f = {
        warnings: a.warnings.length,
        settings_errors: o.length,
        env_var_issues: v.length,
        multiple_installs: a.multipleInstallations.length > 1,
        ripgrep_working: a.ripgrepStatus.working,
      });
  } catch (a) {
    throw (await en("cli_doctor", "diagnostic_failed"), a);
  }
  await Ur("cli_doctor", f), await Qr(0);
}
function p(u) {
  return ho(X(u)).replaceAll("`", "");
}
function W(u) {
  if (!u) return "none recorded";
  let f = p(u.timestamp.slice(0, 10));
  switch (u.outcome) {
    case "success":
      return u.version_to ? `success \u2192 ${p(u.version_to)} (${f})` : `success (${f})`;
    case "failed":
      return `failed (${p(u.status)}) \u2014 ${f}`;
  }
}
async function WBd(u, f, a) {
  if (s.DISABLE_UPDATES)
    process.stdout.write(`Updates are disabled by your administrator. Contact your IT team to get the latest version.
`),
      process.exit(0);
  let { awaitPolicyLimitsColdStart: A } = await import("/$bunfs/root/chunk-grbsdza2.js");
  await A();
  let { setup: c } = await import("/$bunfs/root/chunk-4wctaf94.js");
  await c(K(), "default", !1, !1, void 0, !1, void 0, void 0, void 0, a);
  let { install: h } = await import("/$bunfs/root/chunk-n3p9cwd4.js");
  await new Promise((_) => {
    let S = [];
    if (u) S.push(u);
    if (f.force) S.push("--force");
    h.call(
      async (E) => {
        if (E.includes("failed")) await en("cli_install", "cli_install_failed");
        else await Ur("cli_install");
        await Qr(E.includes("failed") ? 1 : 0), _();
      },
      { storageV5: a },
      S,
    );
  });
}
export { Zmi, UBd, BBd, jBd, WBd };
