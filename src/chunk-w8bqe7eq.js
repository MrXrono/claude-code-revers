// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import {
  F,
  ke,
  ME,
  Htr,
  cVa,
  IUe,
  XW,
  jGt,
  jn,
  AT,
  zGt,
  C6a,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { GH } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import {
  U1,
  WPs,
  yr,
  Il,
  Yo,
  ux,
  QOo,
  Dxl,
  egt,
  rgt,
  w5e,
  oi,
  d_,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Zn, tdn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { zo, jt, nZ, al, Zc } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  B3o,
  b7,
  ys,
  S,
  Fx,
  Sao,
  ri,
  Sg,
  YN,
  FL,
  Ve,
  _e,
  IPa,
  Zt,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Kd, __e } from "/$bunfs/root/chunk-km97xqf9.js";
import { Vye } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Uj } from "/$bunfs/root/chunk-abj28dzx.js";
import { ato } from "/$bunfs/root/chunk-drmxz6gj.js";
import { z5e } from "/$bunfs/root/chunk-hrvr1hg5.js";
import { BUl } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { BI } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { nps } from "/$bunfs/root/chunk-hvd81yys.js";
import { hWn, Wnl, rbo, gWn, yWn, Gnl, znl } from "/$bunfs/root/chunk-hjey9qfz.js";
import { c4e, Dko } from "/$bunfs/root/chunk-a8sphw9s.js";
import { PI } from "/$bunfs/root/chunk-12kyqsrb.js";
import { Lht, Xh } from "/$bunfs/root/chunk-5pwjqrpx.js";
import { hKt } from "/$bunfs/root/chunk-vxyrd99q.js";
import { g, n, L_ } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { eG, eJa } from "/$bunfs/root/chunk-z3vzac91.js";
import { Xcr, uMd, NEi } from "/$bunfs/root/chunk-fwk1ass3.js";
import { fxt } from "/$bunfs/root/chunk-r5t5568g.js";
import { eun, xU } from "/$bunfs/root/chunk-bkz6sk08.js";
import { Ihn, vCo } from "/$bunfs/root/chunk-te0m7wzd.js";
import { C2, Iqn, Mzi } from "/$bunfs/root/chunk-2r6zw9fg.js";
import { blr } from "/$bunfs/root/chunk-5skn2h9t.js";
import { Dpr } from "/$bunfs/root/chunk-8hnv7kgz.js";
import { xKt } from "/$bunfs/root/chunk-ar0scp6e.js";
import { tml, Cee } from "/$bunfs/root/chunk-chzqfgbf.js";
import { tgn } from "/$bunfs/root/chunk-vgfxjj4p.js";
import { iBe } from "/$bunfs/root/chunk-059cazvr.js";
import { aBe } from "/$bunfs/root/chunk-awtd6d4e.js";
import { YRt } from "/$bunfs/root/chunk-h9x33hfz.js";
import { odr, bSo, yZa } from "/$bunfs/root/chunk-5df668bt.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { vNr } from "/$bunfs/root/chunk-3mvbw5wn.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
import { openSync as Fe, writeSync as Be } from "fs";
import { homedir as Oe } from "os";
var xe = {
  iterm: "iTerm",
  "iterm.app": "iTerm",
  ghostty: "Ghostty",
  kitty: "kitty",
  alacritty: "Alacritty",
  wezterm: "WezTerm",
  apple_terminal: "Terminal",
};
function le(o) {
  return;
}
class ee {
  frameDurations = [];
  totalFrames = 0;
  firstRenderTime;
  lastRenderTime;
  record(o) {
    let u = performance.now();
    if (this.firstRenderTime === void 0) this.firstRenderTime = u;
    if (
      ((this.lastRenderTime = u),
      this.totalFrames++,
      this.frameDurations.push(o),
      this.frameDurations.length > 3600)
    )
      this.frameDurations.splice(0, this.frameDurations.length >> 1);
  }
  getMetrics() {
    if (this.totalFrames === 0 || this.firstRenderTime === void 0 || this.lastRenderTime === void 0)
      return;
    let o = this.lastRenderTime - this.firstRenderTime;
    if (o <= 0) return;
    let u = this.totalFrames / (o / 1000),
      f = this.frameDurations.slice().sort((T, w) => w - T),
      b = Math.max(0, Math.ceil(f.length * 0.01) - 1),
      A = f[b],
      y = A > 0 ? 1000 / A : 0;
    return { averageFps: Math.round(u * 100) / 100, low1PctFps: Math.round(y * 100) / 100 };
  }
}
function et(ot) {
  return ot(!1);
}
function tt(nt) {
  return { ...nt, phase: "save-failed" };
}
function xId(o) {
  if (s.CLAUBBIT || !ri()) return;
  XW(!0), BI(o);
}
var de =
  "Claude Code couldn't restart. After a sign-in to your organization, only a new session sends requests. Run `claude` again.";
function PId(o) {
  Ve(
    (u) => ({
      ...u,
      hasCompletedOnboarding: !0,
      lastOnboardingVersion: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
    }),
    o,
  );
}
async function B1d(o) {
  if (ME()) return !1;
  let { serverNames: u } = await bSo(o);
  return u.some((f) => rgt(f) === "pending");
}
function bXa(o, u) {
  return async (f) => {
    let b = await odr(o),
      A = tgn();
    if (b.pendingServers.length === 0) return null;
    if (Zc().bypassAutoSwitch.wasHeld) return null;
    if (A.length > 0) {
      let y = C(A.flatMap((T) => (T.file ? [ul(T.file)] : []))).join(", ");
      return (
        a("mcp_project_approval_dialog", "mcp_project_approval_skipped_settings_errors"),
        u({
          key: "mcp-approval-skipped",
          text: `skipping .mcp.json server approval (settings errors${y ? ` in ${y}` : ""}) \xB7 run \`claude doctor\` to list them, fix them, then restart`,
        }),
        null
      );
    }
    try {
      return await yZa(
        b,
        (y) => {
          try {
            let T = Ne(y);
            if (T) u(T);
          } catch (T) {
            i(H(T));
          } finally {
            f();
          }
        },
        o,
      );
    } catch (y) {
      throw (m("mcp_project_approval_dialog", "mcp_project_approval_dialog_threw"), y);
    }
  };
}
function Ne(o) {
  if (o.persistFailed)
    return (
      m("mcp_project_approval_dialog", "mcp_approval_persist_failed"),
      {
        key: "mcp-approval-persist-failed",
        text: "one or more of your MCP server choices could not be saved (check permissions on .claude/settings.local.json) \xB7 you will be asked again next startup",
      }
    );
  let u = YN();
  if (Htr().some((f) => f.workspaceKey === u) && !Sg() && FL({ onIndeterminate: "tracked" }))
    return (
      a("mcp_project_approval_dialog", "mcp_approval_persist_gated"),
      {
        key: "mcp-approval-persist-gated",
        text: "your MCP server choices apply to this session only (workspace not explicitly trusted; .claude/settings.local.json is gated) \xB7 to persist, add them to enabledMcpjsonServers in ~/.claude/settings.json",
      }
    );
  return (c("mcp_project_approval_dialog"), null);
}
async function j1d(o, u) {
  xU(o, e(n, { color: "error", children: u })), o.unmount(), await Ae(u);
}
async function Ae(o, u = "exit_with_message") {
  let { setBackgroundExitCause: f, setBackgroundExitDetail: b } = await import(
    "/$bunfs/root/chunk-ce85rq9q.js"
  );
  f(u), b(u, o);
}
function W1d(o) {
  xU(
    o,
    e(g, {
      paddingX: 1,
      children: e(n, {
        dimColor: !0,
        children: "Loading your organization's managed settings\u2026",
      }),
    }),
  );
}
async function G1d(o, u, f, b) {
  return Wir(o, u, { color: "error", beforeExit: f, unsentPrompt: b });
}
async function Wir(o, u, f) {
  let b = f?.color,
    A = f?.exitCode ?? 1,
    y = b ? e(n, { color: b, children: u }) : e(n, { children: u });
  if (
    (xU(
      o,
      f?.unsentPrompt
        ? r(g, {
            flexDirection: "column",
            children: [
              y,
              e(n, {
                children: `
Your message was not sent:
${f.unsentPrompt}`,
              }),
            ],
          })
        : y,
    ),
    o.unmount(),
    await f?.beforeExit?.(),
    A !== 0)
  )
    await Ae(u, f?.bgExitCause);
  let { flushAnalyticsSinks: T } = await import("/$bunfs/root/chunk-tghe28ps.js");
  await T();
  let { drainRegisteredWriteQueues: w } = await import("/$bunfs/root/chunk-63tsqfvj.js"),
    { withTimeout: M } = await import("/$bunfs/root/chunk-1qa61x95.js");
  await M(w(), 2000, "write queue drain timeout (exitWithMessage)").catch(() => {}),
    process.exit(A);
}
function LMe(o, u, f) {
  let b = eG();
  if (b !== void 0) return b.ask(u, f?.fitsBottomSlot);
  return new Promise((A, y) => {
    eun(
      o,
      [
        (T) =>
          u((w) => {
            A(w), T();
          }),
      ],
      { session: F(), onChangeAppState: f?.onChangeAppState, marksJobBlocked: !0 },
    ).catch(y);
  });
}
async function W_i(o, u, f, b, A) {
  if (jt()) return al();
  let y = Ja().get(process.stdout);
  y?.setBeforeExit(() => {
    if (!Yo()) nZ();
  });
  let T = xU(o, u, {}, () => y?.setBeforeExit(void 0));
  IPa(), NEi(f, b, A);
  try {
    if (
      (await Promise.race([
        o.waitUntilExit().then(() => "exited"),
        T.replaced.then(() => "replaced"),
      ])) === "replaced"
    )
      return;
  } catch (w) {
    let M = H(w),
      L = (await Dpr().catch(() => !1))
        ? " It happened while the fullscreen renderer was starting, so the next launch will use the classic renderer (CLAUDE_CODE_DISABLE_ALTERNATE_SCREEN=1 forces that any time)."
        : "";
    if (
      (U1(`Claude Code exited after an unrecoverable interface error (${M.message}).${L}`),
      Zt() || tdn())
    )
      throw w;
    try {
      z5e(M, "unhandled_rejection");
    } catch {}
    await yr(1, "other");
    return;
  }
  await WPs.of(f.host).runBeforeInteractiveShutdown(), await yr(0);
}
var Ue = 2000,
  ce = "GB post-onboarding init";
async function z1d(o, u, f, b, A, y, T, w, M, G, L, P, I) {
  let N = {
      onboardingShown: !1,
      onboardingSkippedSignIn: !1,
      mcpApprovalSkipWarning: null,
      claudeInChromeAccepted: !1,
    },
    K = (B) => {
      N.mcpApprovalSkipWarning = B;
    };
  if (Zt() || s.CLAUDE_BRIDGE_REATTACH_SESSION) {
    let B = ri(),
      h = B || (s.CLAUDE_BG_WORKSPACE_TRUSTED === !0 && GH(ke(), Oe()));
    if (!h)
      t(
        "Workspace trust is not recorded for this directory; continuing as an untrusted session (hooks and project settings env stay off)",
        { level: "warn" },
      );
    let k = [
      () => {
        if (h) XW(!0);
        if ((Sao({ preservePendingExposures: !0 }), ys().catch((E) => i(H(E))), h))
          egt(o),
            import("/$bunfs/root/chunk-swkpksdw.js")
              .then((E) => E.loadHooksModulesHeldForTrust(M, G))
              .catch((E) => i(H(E)));
        return null;
      },
      bXa(M, K),
      () => {
        if (h) Uj(), BI(M);
        if ((Xcr(o.host), blr(), h)) {
          if (!B && !jn() && !Zn()) Pe(M, G);
          setImmediate(c4e, M);
        }
        return null;
      },
    ];
    if ((await eun(u, k, { session: o, storageV5: M }), hWn())) {
      if (Lht()) xU(u, e(n, { dimColor: !0, children: znl }));
      await Xh();
    }
    if (hWn())
      return await Wir(u, Gnl, {
        color: "error",
        bgExitCause: Lht() && !Kd() ? gWn : Wnl() ? yWn : rbo,
      });
    return N;
  }
  if (Le(!1) || s.IS_DEMO) return (xId(M), Xcr(o.host), blr(), N);
  return (
    await eun(
      u,
      IId(
        {
          session: o,
          permissionMode: f,
          allowDangerouslySkipPermissions: b,
          commands: A,
          claudeInChrome: y,
          devChannels: T,
          offerClaudeInChrome: w,
          storageV5: M,
          credentials: G,
          askCloudDefaultReason: L,
          addedFolders: P,
          agents: I,
        },
        N,
      ),
      OId(o, M),
    ),
    N
  );
}
function OId(o, u) {
  return {
    session: o,
    onChangeAppState: iBe,
    marksJobBlocked: !0,
    storageV5: u,
    presentation: "inline",
  };
}
function IId(
  {
    session: o,
    permissionMode: u,
    allowDangerouslySkipPermissions: f,
    commands: b,
    claudeInChrome: A,
    devChannels: y,
    offerClaudeInChrome: T,
    storageV5: w,
    credentials: M,
    askCloudDefaultReason: G,
    addedFolders: L = [],
    agents: P,
  },
  I,
) {
  let N = _e(),
    K = !1,
    B = !0;
  return [
    (h) => {
      if (
        N.hasCompletedOnboarding &&
        s.CLAUDE_CODE_POWERUP_ONBOARDING !== "banner" &&
        s.CLAUDE_CODE_POWERUP_ONBOARDING !== "step"
      )
        return null;
      I.onboardingShown = !0;
      let k = !1;
      return import("/$bunfs/root/chunk-y110b5ct.js").then(({ Onboarding: E }) =>
        e(E, {
          host: o.host,
          orgConfigGateFollows: !0,
          onDone: ({ skippedSignIn: U }) => {
            if (((I.onboardingSkippedSignIn = U), PId(w), __e() && !jt())) {
              let x = process.argv.slice(2);
              if (x.at(-1)?.trim().toLowerCase() === "/login" && !x.at(-2)?.startsWith("-"))
                x.pop();
              Cee(
                {
                  args: x,
                  failedLine: de,
                  preSpawn: () =>
                    process.stdout.write(`
Claude Code is restarting: after a sign-in to your organization, only a new session sends requests.

`),
                },
                w,
              )
                .catch(
                  (j) => (
                    t(`Couldn't restart after the organization sign-in: ${d(j)}`, {
                      level: "error",
                    }),
                    m("auth_hybrid_sign_in", "restart_refused"),
                    yr(0, "other", { finalMessage: de })
                  ),
                )
                .catch((j) => {
                  t(`Couldn't end the start after the organization sign-in: ${d(j)}`, {
                    level: "error",
                  });
                });
              return;
            }
            h();
          },
        }),
      );
    },
    (h) => {
      if (s.CLAUBBIT) return null;
      if (((B = ri()), B && !xKt())) return null;
      return (
        (K = !0),
        (B ? Promise.resolve(!1) : tml()).then((k) => {
          if (k) return (jGt(!0), null);
          return te(
            import("/$bunfs/root/chunk-xf92dpb6.js").then(({ TrustDialog: E }) =>
              e(E, { commands: b, agents: P ?? [], onDone: h }),
            ),
          );
        })
      );
    },
    ...(s.CLAUBBIT ? [] : Ge(C(L))),
    () => {
      if (s.CLAUBBIT) return null;
      if ((XW(!0), K)) {
        if ((d_("post-trust: re-discover project @skills-dir plugins"), w5e(M)))
          oi(w, M).catch(() => {});
      }
      if (
        (import("/$bunfs/root/chunk-swkpksdw.js")
          .then((h) => h.loadHooksModulesHeldForTrust(w, M))
          .catch((h) => i(H(h))),
        Sao({ preservePendingExposures: !0 }),
        N.hasCompletedOnboarding)
      )
        return (ys().catch((h) => i(H(h))), null);
      return (b7(), pe());
    },
    () => {
      if (s.CLAUBBIT) return null;
      return null;
    },
    (h) =>
      s.CLAUBBIT
        ? null
        : bXa(w, (k) => {
            I.mcpApprovalSkipWarning = k;
          })(h),
    async (h) => {
      if (s.CLAUBBIT || !(await Dxl(o, w))) return null;
      let k = QOo(await ux(o, !0, w, M)),
        { ClaudeMdExternalIncludesDialog: E } = await import("/$bunfs/root/chunk-cy8zs3me.js");
      return e(E, { onDone: () => h(), isStandaloneDialog: !0, externalIncludes: k });
    },
    () => {
      if ((eJa(w), le(w), Uj(), Xcr(o.host), BI(w), blr(), K && !B && !jn() && !Zn())) Pe(w, M);
      if (I.onboardingShown) Ut(MId);
      else setImmediate(c4e, w);
      return uMd(o.host, N) ? pe() : null;
    },
    async (h) => {
      if (ato()) {
        let { reviewCodeModeOptInInSetup: k } = await import("/$bunfs/root/chunk-dfn3962f.js"),
          E = await k();
        if (E === "none") return null;
        let { CodeModeOptIn: U } = await import("/$bunfs/root/chunk-e8mq7msa.js");
        return e(U, { step: E, onStartWithout: () => h(), storageV5: w });
      }
      return null;
    },
    async (h) => {
      let k = aBe();
      if (k === "claudeAi") {
        let { owesConsumerTermsAnswer: U } = await import("/$bunfs/root/chunk-avj9npyx.js");
        if (!(await U({ credentials: M, storageV5: w }))) return null;
        let { AnswerOnClaudeAiNotice: x } = await import("/$bunfs/root/chunk-h6bfx1c6.js");
        return e(x, {
          location: I.onboardingShown ? "onboarding" : "policy_update_modal",
          onDone: () => h(),
        });
      }
      if (k === "consentService") {
        let { openStartupNotice: U } = await import("/$bunfs/root/chunk-1j22yrbx.js"),
          x = await U({ credentials: M, storageV5: w });
        if (x === null) return null;
        let { TrainingConsentNotice: j } = await import("/$bunfs/root/chunk-xsnjf9rf.js");
        return e(j, {
          subject: x.subject,
          location: I.onboardingShown ? "onboarding" : "policy_update_modal",
          onDone: () => {
            x.release(), h();
          },
          onQuit: () => {
            l("tengu_grove_policy_exited", {}),
              Il(0),
              (I.onboardingShown = !1),
              (I.claudeInChromeAccepted = !1),
              h("stop");
          },
        });
      }
      if (!(await Ihn(w, M)) || (await vCo(M))) return null;
      let { GroveDialog: E } = await import("/$bunfs/root/chunk-kdkx93z9.js");
      return e(E, {
        showIfAlreadyViewed: !1,
        location: I.onboardingShown ? "onboarding" : "policy_update_modal",
        onDone: (U) => {
          if (U !== "escape") {
            h();
            return;
          }
          l("tengu_grove_policy_exited", {}),
            Il(0),
            (I.onboardingShown = !1),
            (I.claudeInChromeAccepted = !1),
            h("stop");
        },
      });
    },
    async (h) => {
      if (YRt().status !== "not_started") return null;
      let { ProTrialStartScreen: k } = await import("/$bunfs/root/chunk-p5zd8pdh.js");
      return (
        l("tengu_pro_trial_start_screen_shown", {}),
        e(k, { onDone: () => h(), storageV5: w, credentials: M })
      );
    },
    async (h) => {
      if (!I.onboardingShown) return null;
      let { resolvePowerupDiscoveryArm: k } = await import("/$bunfs/root/chunk-gxpwek94.js");
      if (k() !== "step") return null;
      let { PowerupDiscoveryStep: E } = await import("/$bunfs/root/chunk-wyrb57dg.js");
      return e(E, { onDone: () => h() });
    },
    (h) => {
      let k = B3o();
      if (!k) return null;
      return te(
        import("/$bunfs/root/chunk-ptz99nw5.js").then(({ ApproveApiKey: E }) =>
          e(E, { customApiKeyTruncated: k, onDone: () => h() }),
        ),
      );
    },
    fe("bedrock", w),
    fe("vertex", w),
    async (h) => {
      let k;
      try {
        k = await Mzi();
      } catch (x) {
        return (i(x), null);
      }
      let { lines: E, hasHardFailure: U } = k;
      if (E.length === 0) return null;
      return e(Te, {
        afterMs: U ? 4000 : 1500,
        onDone: h,
        children: e(g, {
          flexDirection: "column",
          children: E.map((x) => e(n, { color: "warning", children: x }, x)),
        }),
      });
    },
    (h) => {
      if ((u !== "bypassPermissions" && !f) || Vye()) return null;
      return import("/$bunfs/root/chunk-qxs4jzr7.js").then(({ BypassPermissionsModeDialog: k }) =>
        e(k, { onAccept: () => h(), storageV5: w }),
      );
    },
    ...[],
    async (h) => {
      if (AT().length === 0 && (y?.length ?? 0) === 0) return null;
      if ((await Fx("tengu_harbor"), !y || y.length === 0)) return null;
      let [
          { isChannelsOffForSession: k },
          { isChannelsPolicyBlocked: E },
          { getSettingsForSource: U },
        ] = await Promise.all([
          import("/$bunfs/root/chunk-y9gyb1ba.js"),
          import("/$bunfs/root/chunk-dpyv5d5y.js"),
          import("/$bunfs/root/chunk-b59t7w4s.js"),
        ]),
        x = () => {
          let X = y.map((J) => ({ ...J, dev: !0 }));
          zGt(AT().concat(X)), C6a(!0);
        };
      if (k() || ve() !== "firstParty" || E(U("policySettings"))) return (x(), null);
      let { DevChannelsDialog: j } = await import("/$bunfs/root/chunk-4y3x5wtq.js");
      return e(j, {
        channels: y,
        onAccept: () => {
          x(), h();
        },
      });
    },
    (h) => {
      if (!A || _e().hasCompletedClaudeInChromeOnboarding) return null;
      return te(
        import("/$bunfs/root/chunk-za9gsxgd.js").then(({ ClaudeInChromeOnboarding: k }) =>
          e(k, { onDone: () => h() }),
        ),
      );
    },
    async (h) => {
      if (!T) return null;
      let { isChromeExtensionInstalled: k } = await import("/$bunfs/root/chunk-mg780spz.js"),
        E = await rn(k(), 1500, "chrome extension scan timed out before offer").catch(() => !0),
        U = Boolean(_e().chromeExtension?.pairedDeviceId);
      if (!E && !U)
        return (
          t("[Claude in Chrome] Skipping offer: extension not present locally (stale cache)"), null
        );
      await rn(
        ys().catch(() => {}),
        1500,
        "GrowthBook init timed out before chrome offer",
      ).catch(() => {});
      let x = S("tengu_chrome_auto_enable", !1),
        j = _e().claudeInChromeDefaultEnabled !== void 0,
        { isChromeServerPolicyDenied: X } = await import("/$bunfs/root/chunk-373e2xv9.js"),
        { isClaudeInChromeAllowed: J } = await import("/$bunfs/root/chunk-mg780spz.js");
      if (X() || !J())
        return (
          t(
            "[Claude in Chrome] Skipping offer: blocked by enterprise MCP config, managed deniedMcpServers policy, or organization policy (allow_claude_browser_extension)",
          ),
          null
        );
      if (j)
        return (
          t(
            "[Claude in Chrome] Skipping offer: decision already recorded (another instance answered)",
          ),
          (I.claudeInChromeAccepted = _e().claudeInChromeDefaultEnabled === !0),
          null
        );
      if (!x)
        return (
          t(
            "[Claude in Chrome] Skipping offer: tengu_chrome_auto_enable no longer set (stale GB cache)",
          ),
          null
        );
      let { ChromeAutoEnableDialog: W } = await import("/$bunfs/root/chunk-wpw4djgg.js");
      return e(W, {
        onDone: (Y) => {
          (I.claudeInChromeAccepted = Y), h();
        },
        isDontAskMode: u === "dontAsk",
        isAutoMode: u === "auto",
      });
    },
  ];
}
async function MId() {
  try {
    if (IUe() && vNr() === null) {
      await Dko();
      let { flushTelemetry: o } = await import("/$bunfs/root/chunk-w6vb66mr.js");
      await o();
    }
  } catch (o) {
    t(`[3P telemetry] Export before exit failed: ${d(o)}`, { level: "error" });
  }
}
function Ge(o) {
  let u = new Set();
  return o.flatMap((f) => je(f, u));
}
function je(o, u) {
  let f;
  return [0, 1].map((b) => async (A) => {
    let [{ foldersToTrustForFlag: y }, { AddedFolderTrustPrompt: T }] = await Promise.all([
      import("/$bunfs/root/chunk-8g79txa4.js"),
      import("/$bunfs/root/chunk-arwmn3mj.js"),
    ]);
    f ??= await y(o);
    let w = f[b];
    return w === void 0 || u.has(w.path)
      ? null
      : e(T, {
          atStartup: !0,
          folder: w,
          onAnswer: (M) => {
            if (M) {
              u.add(w.path), A();
              return;
            }
            yr(1, "other", {
              finalMessage: `To go on without it, start again with the same flags but without --add-dir ${zo(o)}. Add --resume to pick up an earlier conversation.`,
            });
          },
        });
  });
}
async function te(o) {
  let [u, { FullPageNotice: f }] = await Promise.all([o, import("/$bunfs/root/chunk-xqz96hgm.js")]);
  return u === null ? null : e(f, { children: u });
}
async function pe() {
  let o = Date.now();
  try {
    await rn(ys(), Ue, ce), t(`[STARTUP] post-onboarding GB await ${Date.now() - o}ms`);
  } catch (u) {
    if (
      (t(`[STARTUP] post-onboarding GB await ${Date.now() - o}ms: ${u}`, { level: "warn" }),
      !(u instanceof Error && u.message === ce))
    )
      i(H(u));
  }
  return (BUl(), null);
}
function Te(o) {
  let A = v(4),
    { afterMs: u, onDone: f, children: b } = o,
    y,
    T;
  if (A[0] !== u || A[1] !== f)
    (y = () => {
      let w = setTimeout(f, u);
      return () => clearTimeout(w);
    }),
      (T = [u, f]),
      (A[0] = u),
      (A[1] = f),
      (A[2] = y),
      (A[3] = T);
  else (y = A[2]), (T = A[3]);
  return (D(y, T), b);
}
var se = {
  bedrock: {
    accepted: "tengu_bedrock_upgrade_accepted",
    declined: "tengu_bedrock_upgrade_declined",
    saveFailed: "tengu_bedrock_upgrade_save_failed",
    relaunch: "tengu_bedrock_upgrade_relaunch",
  },
  vertex: {
    accepted: "tengu_vertex_upgrade_accepted",
    declined: "tengu_vertex_upgrade_declined",
    saveFailed: "tengu_vertex_upgrade_save_failed",
    relaunch: "tengu_vertex_upgrade_relaunch",
  },
};
function fe(o, u) {
  let f = se[o];
  return async (b) => {
    if (ve() !== o) return null;
    try {
      {
        let { startIsSureToBeRefused: P } = await import("/$bunfs/root/chunk-kah3x474.js");
        if (P()) return null;
      }
      let [A, { upgradeKey: y }] = await Promise.all([
          o === "bedrock"
            ? import("/$bunfs/root/chunk-xkeryv0f.js").then((P) =>
                Iqn("bedrock-upgrade", P.findBedrockUpgradeCandidates()).then((I) =>
                  I.map((N) => ({ ...N, toId: N.toBedrockId })),
                ),
              )
            : import("/$bunfs/root/chunk-mxmhh4ag.js").then((P) =>
                Iqn("vertex-upgrade", P.findVertexUpgradeCandidates()).then((I) =>
                  I.map((N) => ({ ...N, toId: N.toVertexId })),
                ),
              ),
          import("/$bunfs/root/chunk-64tt0db1.js"),
        ]),
        T = (o === "bedrock" ? _e().bedrockDeclinedUpgrades : _e().vertexDeclinedUpgrades) ?? {},
        w = A.filter((P) => T[P.tier] !== y(P));
      if (w.length === 0) return null;
      let [{ updateSettingsForSource: M }, { ThirdPartyModelUpgradeDialog: G }] = await Promise.all(
        [import("/$bunfs/root/chunk-b59t7w4s.js"), import("/$bunfs/root/chunk-r4dtfb6t.js")],
      );
      async function L(P, I) {
        let N = p(P.tier);
        if (!I)
          return (
            await Ve((h) => {
              let k = o === "bedrock" ? "bedrockDeclinedUpgrades" : "vertexDeclinedUpgrades";
              return { ...h, [k]: { ...h[k], [P.tier]: y(P) } };
            }, u),
            l(f.declined, { tier: N, from_key: p(P.fromKey), to_key: p(P.toKey) }),
            !1
          );
        let K =
            P.tier === "haiku"
              ? {
                  ANTHROPIC_DEFAULT_HAIKU_MODEL: P.toId,
                  ...(P.envVar === "ANTHROPIC_SMALL_FAST_MODEL" && {
                    ANTHROPIC_SMALL_FAST_MODEL: P.toId,
                  }),
                }
              : { [P.envVar]: P.toId },
          { error: B } = await M("userSettings", { env: K }, void 0, u);
        if (B) return (l(f.saveFailed, { tier: N }), !1);
        for (let h of Object.keys(K)) process.env[h] = P.toId;
        return (l(f.accepted, { tier: N, from_key: p(P.fromKey), to_key: p(P.toKey) }), !0);
      }
      return e(De, { provider: o, pending: w, answer: L, onDone: () => b(), Dialog: G });
    } catch (A) {
      return (i(A), null);
    }
  };
}
function De(o) {
  let T = v(27),
    { provider: u, pending: f, answer: b, onDone: A, Dialog: y } = o,
    w;
  if (T[0] === R) (w = { at: 0, acceptedAny: !1, phase: "asking" }), (T[0] = w);
  else w = T[0];
  let [M, G] = _(w),
    { at: L, acceptedAny: P, phase: I } = M,
    { exit: N } = L_(),
    K = O(null),
    B = f[L],
    h;
  if (T[1] !== f.length)
    (h = (k) =>
      G((E) => {
        let U = E.acceptedAny || k;
        if (E.at + 1 < f.length) {
          return { at: E.at + 1, acceptedAny: U, phase: "asking" };
        }
        return { ...E, acceptedAny: U, phase: U ? "relaunching" : "done" };
      })),
      (T[1] = f.length),
      (T[2] = h);
  else h = T[2];
  let x = h,
    j,
    X;
  if (T[3] !== x || T[4] !== N || T[5] !== A || T[6] !== I || T[7] !== u)
    (j = () => {
      if (I === "done") {
        A();
        return;
      }
      if (I === "save-failed") {
        let J = setTimeout(et, 2000, x);
        return () => clearTimeout(J);
      }
      if (I === "relaunching") {
        l(se[u].relaunch, {});
        let Me = setTimeout(fxt, 250, N);
        return () => clearTimeout(Me);
      }
    }),
      (X = [I, u, x, A, N]),
      (T[3] = x),
      (T[4] = N),
      (T[5] = A),
      (T[6] = I),
      (T[7] = u),
      (T[8] = j),
      (T[9] = X);
  else (j = T[8]), (X = T[9]);
  if ((D(j, X), I === "relaunching" && P)) {
    let W;
    if (T[10] === R)
      (W = e(n, { dimColor: !0, children: "Restarting Claude Code to apply the new model\u2026" })),
        (T[10] = W);
    else W = T[10];
    return W;
  }
  if (B === void 0 || I === "done") {
    return null;
  }
  if (I === "save-failed") {
    const W = C2[B.tier];
    let Y;
    if (T[11] !== W)
      (Y = r(n, { color: "error", children: ["Couldn't save ", W, " upgrade to settings."] })),
        (T[11] = W),
        (T[12] = Y);
    else Y = T[12];
    return Y;
  }
  const W = C2[B.tier];
  let Y;
  if (T[13] !== x || T[14] !== b || T[15] !== L || T[16] !== B || T[17] !== A)
    (Y = (Ee) => {
      if (K.current === L) {
        return;
      }
      (K.current = L),
        b(B, Ee).then(
          (Re) => {
            if (Ee && !Re) {
              G(tt);
              return;
            }
            x(Re);
          },
          (rt) => {
            i(rt), A();
          },
        );
    }),
      (T[13] = x),
      (T[14] = b),
      (T[15] = L),
      (T[16] = B),
      (T[17] = A),
      (T[18] = Y);
  else Y = T[18];
  let Ie;
  if (
    T[19] !== y ||
    T[20] !== L ||
    T[21] !== B.fromMarketingName ||
    T[22] !== B.toId ||
    T[23] !== B.toMarketingName ||
    T[24] !== W ||
    T[25] !== Y
  )
    (Ie = e(
      y,
      {
        tierLabel: W,
        fromName: B.fromMarketingName,
        toName: B.toMarketingName,
        toProviderId: B.toId,
        onDone: Y,
      },
      L,
    )),
      (T[19] = y),
      (T[20] = L),
      (T[21] = B.fromMarketingName),
      (T[22] = B.toId),
      (T[23] = B.toMarketingName),
      (T[24] = W),
      (T[25] = Y),
      (T[26] = Ie);
  else Ie = T[26];
  return Ie;
}
function K1d(o) {
  let u = 0,
    f = PI(o);
  if (f.stdin) l("tengu_stdin_interactive", {});
  let b = new ee(),
    A = nps();
  cVa(A);
  let y = s.CLAUDE_CODE_FRAME_TIMING_LOG,
    T = -1,
    w = 0,
    M = Math.max(1, s.CLAUDE_CODE_FRAME_TIMING_SAMPLE_EVERY || 1);
  if (y)
    try {
      T = Fe(y, "a");
    } catch {}
  return {
    getFpsMetrics: () => b.getMetrics(),
    stats: A,
    renderOptions: {
      ...f,
      onFrame: (G) => {
        if (
          (b.record(G.durationMs), A.observe("frame_duration_ms", G.durationMs), T >= 0 && G.phases)
        ) {
          let L = w++ % M === 0,
            P =
              JSON.stringify({
                total: G.durationMs,
                at: Date.now(),
                ...G.phases,
                ...(L && { rss: process.memoryUsage.rss(), cpu: process.cpuUsage() }),
              }) +
              `
`;
          Be(T, P);
        }
        if (hKt()) return;
        for (let L of G.flickers) {
          if (L.reason === "resize") continue;
          let P = Date.now();
          if (P - u < 1000)
            l("tengu_flicker", {
              desiredHeight: L.desiredHeight,
              actualHeight: L.availableHeight,
              reason: L.reason,
            });
          u = P;
        }
      },
    },
  };
}
function Pe(o, u) {
  import("/$bunfs/root/chunk-pqed91k1.js").then((f) => f.startMemoryWatcher(o, u));
}
export { xId, PId, B1d, bXa, j1d, W1d, G1d, Wir, LMe, W_i, z1d, OId, IId, MId, K1d };
