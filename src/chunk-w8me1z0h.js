// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, M, j, u, tu } from "/$bunfs/root/chunk-43ad939j.js";
import { pye, WFe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { A, H, d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { H_e, t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { c, a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { mF, TE } from "/$bunfs/root/chunk-dbp7h2th.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { uRe } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { Ipe } from "/$bunfs/root/chunk-npza3qx5.js";
import { UN } from "/$bunfs/root/chunk-rcesre88.js";
import { Lso, q6o, Hso } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { HI } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { kKt, dvi } from "/$bunfs/root/chunk-9xcnqht1.js";
import { lvi, del } from "/$bunfs/root/chunk-rvyrmcm6.js";
import { btl } from "/$bunfs/root/chunk-nfnvkv2p.js";
import { wal } from "/$bunfs/root/chunk-9kh9cvh6.js";
import { eV, RKe } from "/$bunfs/root/chunk-yaek9xww.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomUUID as Te } from "crypto";
import { join as he } from "path";
function Ae(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    "type" in e &&
    (e.type === "token_update" || e.type === "auth_401_result")
  );
}
function Se(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "auth_401";
}
var _e = 300000,
  J = 240000,
  be = 300000,
  Ce = 30000,
  Re = 86400000;
function me() {
  return ut.state("daemon-auth-cooldown");
}
function Ee() {
  return ut.state("daemon-auth-status");
}
function ael(e, n, p, h, m, S = () => !1) {
  let w = () => ({ usesLoginOffFirstParty: p() }),
    g,
    b = !1,
    v = null,
    _ = new Set(),
    P = null,
    D = null;
  function I() {
    return (D ??= import("/$bunfs/root/chunk-kah3x474.js"));
  }
  function L(s) {
    let k = { type: "token_update", accessToken: s };
    for (let C of _)
      try {
        C.send(k);
      } catch {}
  }
  let Y;
  async function oe(s, k = !1) {
    if (Y === s || E() !== "macos" || !(k || S()) || gt()) return;
    Y = s;
    try {
      let C = await I();
      if (C.isUsing3PServices() && !w().usesLoginOffFirstParty) {
        Z(s);
        return;
      }
      if ((await C.getClaudeAIOAuthTokenOriginAsync(m)) !== "store") return;
      let { validateOauthTokenWithOutcome: r, isTransientValidateFailure: l } = await import(
          "/$bunfs/root/chunk-er29376a.js"
        ),
        R = await r(s);
      if (!R.ok) {
        let Q = l(R);
        if (Q) Z(s);
        a("daemon_snapshot_org_lookup", R.reason, { transient: Q }),
          n(`auth: token organization lookup: no answer (${R.reason})`);
        return;
      }
      let O = R.data?.organization_uuid,
        B = typeof O === "string" && O ? O : null;
      if ((c("daemon_snapshot_org_lookup", { named: B !== null }), g?.accessToken === s))
        g = { ...g, organizationUuid: B };
    } catch {
      Z(s), n("auth: token organization lookup failed");
    }
  }
  function Z(s) {
    if (Y === s) Y = void 0;
  }
  function X(s) {
    (g = {
      accessToken: s.accessToken,
      scopes: s.scopes,
      subscriptionType: s.subscriptionType ?? null,
      rateLimitTier: s.rateLimitTier ?? null,
      organizationUuid: null,
    }),
      oe(s.accessToken);
  }
  async function F() {
    let k = await (await I()).getClaudeAIOAuthTokensAsync(m);
    if (k?.accessToken && k.accessToken !== g?.accessToken) X(k), L(k.accessToken);
    x(k?.expiresAt ?? null);
  }
  let re,
    W = !1;
  function z(s) {
    if (((re = s), P || e.aborted)) return;
    if (v) clearTimeout(v), (v = null);
    n("auth: no token found, will re-check keychain every 30s"),
      (P = setInterval(function () {
        I()
          .then(async (C) => {
            let r = C.isUsing3PServices() && !p() && !S();
            if (r !== W)
              (W = r),
                n(
                  r
                    ? "auth: re-check skips the keychain (3P provider, no worker uses the token)"
                    : "auth: re-check reads the keychain again",
                );
            if (r) return;
            C.clearOAuthTokenCache();
            let l = await C.getClaudeAIOAuthTokensAsync(m),
              R;
            if (l?.accessToken && l.accessToken !== re && l.expiresAt && l.expiresAt > Date.now())
              R = "auth: token found via keychain re-check";
            else if (
              l?.refreshToken &&
              (await C.checkAndRefreshOAuthTokenIfNeeded({ credentials: m, storageV5: h, ...w() }))
            )
              R = "auth: token refreshed via keychain re-check retry";
            if (R) {
              if ((await F(), g && P)) clearInterval(P), (P = null), n(R);
            }
          })
          .catch((C) => n(`auth: keychain re-check error: ${C}`));
      }, Ce)),
      P.unref();
  }
  function x(s) {
    if (v) clearTimeout(v), (v = null);
    if (!s || e.aborted) return;
    let k = Math.min(Math.max(s - Date.now() - J, 5000), Re);
    n(`auth: scheduling proactive refresh in ${Math.round(k / 1000)}s`),
      (v = setTimeout(ne, k)),
      v.unref();
  }
  async function ne() {
    if (e.aborted) return;
    try {
      n("auth: proactive refresh starting");
      let s = await I(),
        k = g?.accessToken,
        C = await s.checkAndRefreshOAuthTokenIfNeededWithOutcome({
          credentials: m,
          storageV5: h,
          ...w(),
        }),
        r = C === "refreshed";
      s.clearOAuthTokenCache();
      let l = await s.getClaudeAIOAuthTokensAsync(m),
        R = l?.expiresAt ?? null,
        O = R === null || R > Date.now() + _e;
      if (l?.accessToken && (r || l.accessToken !== k || O) && (R === null || R > Date.now() + J)) {
        await F(),
          n(
            r
              ? "auth: proactive refresh succeeded"
              : "auth: token still valid (cross-process refresh or not yet due)",
          );
        return;
      }
      if (l?.accessToken && R !== null && R > Date.now()) {
        n("auth: proactive refresh failed, retrying in ~60s (token still valid)"),
          x(Date.now() + 60000 + J);
        return;
      }
      if (C === "store_write_refused") {
        n("auth: proactive refresh not sent, the Keychain would not save, retrying in ~60s"),
          x(Date.now() + 60000 + J);
        return;
      }
      n("auth: proactive refresh failed, signalling re-auth required");
      let B = l?.accessToken ?? k;
      (g = void 0), await se(), z(B);
    } catch (s) {
      n(`auth: proactive refresh error: ${s}`), x(Date.now() + 60000 + J);
    }
  }
  async function ie(s) {
    if (b) return (n("auth: 401 ignored (3P provider active, no OAuth)"), !1);
    n("auth: handling 401");
    let k = await I(),
      C;
    if (
      await k.handleOAuth401Error(s, m, h, {
        ...w(),
        onForcedRefreshOutcome: (R) => {
          C = R;
        },
      })
    )
      return (k.clearOAuthTokenCache(), await F(), n("auth: 401 recovery succeeded"), !0);
    if (C === "store_write_refused")
      return (
        n("auth: 401 recovery stopped, no refresh token sent, the Keychain would not save"),
        z(s),
        x(Date.now() + 60000 + J),
        !1
      );
    n("auth: 401 recovery failed, signalling re-auth required"),
      (g = void 0),
      await se(),
      k.clearOAuthTokenCache();
    let l = await k.getClaudeAIOAuthTokensAsync(m);
    if (l?.accessToken !== void 0 && l.accessToken !== s) return (await F(), !0);
    return (z(s), !1);
  }
  let N = null;
  function se() {
    if (N) return N;
    return (
      (N = ue().finally(() => {
        N = null;
      })),
      N
    );
  }
  async function ue() {
    let s = await I();
    if (s.getAnthropicApiKey()) {
      n("auth: browser login skipped (API key auth available)");
      return;
    }
    if (s.isUsing3PServices() && !p()) {
      n("auth: browser login skipped (3P provider, no OAuth-consuming worker)");
      return;
    }
    let k = ot(),
      C = he(k, "daemon-auth-cooldown"),
      r = he(k, "daemon-auth-status.json");
    try {
      let l;
      if (ae() && h !== void 0) {
        let O = await h.read([me()]);
        if (!O.ok)
          throw new A(
            `v5 cooldown read failed: ${O.error.code}${"telemetryCode" in O.error && O.error.telemetryCode ? ` (${O.error.telemetryCode})` : ""}`,
            "daemon-auth v5 cooldown read failed",
          );
        let B = O.value.items[0];
        l = B.found ? Buffer.from(B.value).toString("utf8") : null;
      } else l = await Xn().read(C);
      let R = l === null ? NaN : parseInt(l, 10);
      if (!Number.isNaN(R) && Date.now() - R < be) {
        n("auth: browser login skipped (cooldown)");
        return;
      }
    } catch (l) {
      if (!q(l)) n(`auth: cooldown read error: ${l}`);
    }
    try {
      if ((await Xn().mkdir(k), ae() && h !== void 0)) {
        let l = await h.write(me(), String(Date.now()), { publishDiscipline: "inPlace" });
        if (!l.ok)
          throw new A(
            `v5 cooldown write failed: ${l.error.code}${"telemetryCode" in l.error && l.error.telemetryCode ? ` (${l.error.telemetryCode})` : ""}`,
            "daemon-auth v5 cooldown write failed",
          );
      } else await Xn().write(C, String(Date.now()));
    } catch (l) {
      n(`auth: cooldown write error: ${l}`);
    }
    try {
      let { execFileNoThrow: l } = await import("/$bunfs/root/chunk-ps7bqhgx.js");
      l("notify-send", ["Claude", "Log in to Claude Code again"]);
    } catch {}
    try {
      if (ae() && h !== void 0) {
        let l = await h.write(Ee(), y({ status: "auth_required", since: Date.now() }), {
          publishDiscipline: "inPlace",
        });
        if (!l.ok)
          throw new A(
            `v5 status write failed: ${l.error.code}${"telemetryCode" in l.error && l.error.telemetryCode ? ` (${l.error.telemetryCode})` : ""}`,
            "daemon-auth v5 status write failed",
          );
      } else await Xn().write(r, y({ status: "auth_required", since: Date.now() }));
    } catch (l) {
      n(`auth: status write error: ${l}`);
    }
    n("auth: headless daemon cannot complete OAuth \u2014 run `claude auth login` to refresh");
  }
  function V(s) {
    if (!Se(s)) return;
    ie(s.failedToken)
      .then((k) => {
        for (let C of _)
          try {
            let r = { type: "auth_401_result", refreshed: k, requestId: s.requestId };
            C.send(r);
          } catch {}
      })
      .catch((k) => {
        n(`auth: 401 handler error: ${k}`);
        for (let C of _)
          try {
            let r = { type: "auth_401_result", refreshed: !1, requestId: s.requestId };
            C.send(r);
          } catch {}
      });
  }
  function le(s) {
    if ((_.add(s), s.on("message", V), g))
      try {
        let k = { type: "token_update", accessToken: g.accessToken };
        s.send(k);
      } catch {}
  }
  function ce(s) {
    s.removeListener("message", V), _.delete(s);
  }
  let de = (async () => {
    if (e.aborted) return;
    try {
      let s = await I(),
        k = await s.getClaudeAIOAuthTokensAsync(m);
      if (!k?.accessToken && s.isUsing3PServices()) {
        (b = !0), n("auth: 3P provider active, skipping OAuth refresh loop");
        return;
      }
      if (k?.accessToken) X(k), x(k.expiresAt ?? null);
      await s.checkAndRefreshOAuthTokenIfNeeded({ credentials: m, storageV5: h, ...w() }),
        await F();
    } catch (s) {
      n(`auth: init error: ${s}`);
    }
  })();
  return (
    de.then(() => {
      if (e.aborted || g || b) return;
      z();
    }),
    e.addEventListener(
      "abort",
      () => {
        if (v) clearTimeout(v), (v = null);
        if (P) clearInterval(P), (P = null);
      },
      { once: !0 },
    ),
    {
      ready: de,
      getAccessToken() {
        return g?.accessToken;
      },
      getAuthSnapshot() {
        if (g && !g.organizationUuid) oe(g.accessToken, !0);
        return g;
      },
      attachWorker: le,
      detachWorker: ce,
      dispose: U,
      [Symbol.dispose]: U,
    }
  );
  function U() {
    if (v) clearTimeout(v), (v = null);
    if (P) clearInterval(P), (P = null);
    for (let s of _) s.removeListener("message", V);
    _.clear();
  }
}
function ye(e, n, p) {
  if (typeof process.send === "function") {
    let g = function (b) {
        let v = w.get(b);
        if (v) w.delete(b), v.resolve(!1);
      },
      S = e;
    process.on("message", (b) => {
      if (!Ae(b)) return;
      if (b.type === "token_update") S = b.accessToken;
    });
    let w = new Map();
    return (
      process.on("message", (b) => {
        if (typeof b === "object" && b !== null && "type" in b && b.type === "auth_401_result") {
          let v = b,
            _ = w.get(v.requestId);
          if (_) clearTimeout(_.timer), w.delete(v.requestId), _.resolve(v.refreshed);
        }
      }),
      process.channel?.unref(),
      {
        getAccessToken() {
          return S;
        },
        reportAuth401(b) {
          let v = Te(),
            _ = { type: "auth_401", failedToken: b, requestId: v };
          return new Promise((P) => {
            let D = setTimeout(g, 30000, v);
            D.unref(), w.set(v, { resolve: P, timer: D });
            try {
              process.send(_);
            } catch {
              clearTimeout(D), w.delete(v), P(!1);
            }
          });
        },
      }
    );
  }
  let h = null;
  async function m() {
    return (h ??= await import("/$bunfs/root/chunk-kah3x474.js"));
  }
  return (
    m(),
    {
      getAccessToken() {
        return h?.getClaudeAIOAuthTokens()?.accessToken;
      },
      async reportAuth401(S) {
        return (await m()).handleOAuth401Error(S, n, p, { usesLoginOffFirstParty: !0 });
      },
    }
  );
}
function ee(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "shutdown";
}
function ke(e) {
  if (!ee(e) || typeof e !== "object" || e === null || !("cause" in e)) return;
  return e.cause === "upgrade" || e.cause === "reload" || e.cause === "yield" ? e.cause : void 0;
}
var pe = f(() =>
    u({
      dir: o(),
      name: o().optional(),
      spawnMode: j(["same-dir", "worktree"]).default("same-dir"),
      capacity: T().int().positive().default(32),
      permissionMode: tu(TE, j(mF)).optional(),
      sandbox: M().optional(),
      sessionTimeoutSeconds: T().int().positive().optional(),
      createSessionOnStart: M().default(!1),
    }).strict(),
  ),
  Oe = 60000,
  Ie = 500,
  ge = async (e, n, p, h, m, S) => {
    let w = pe().parse(e);
    if (w.sandbox)
      p(`The sandbox key is not supported for Remote Control. Remove it. ${q6o}`), process.exit(eV);
    let { initializeErrorLogSink: g } = await import("/$bunfs/root/chunk-aafk3rfp.js"),
      { initializeAnalyticsSink: b } = await import("/$bunfs/root/chunk-hjq905nq.js");
    g(), b();
    {
      let { remoteControlHybridReason: r } = await import("/$bunfs/root/chunk-sxw6shsv.js"),
        l = r();
      if (l !== void 0)
        p(
          `${l} This worker stopped. It starts again when the daemon restarts or when its entry in daemon.json changes. If the organization sign-in is still stored then, it stops again. To use Remote Control, run \`claude auth logout\`. Then run \`claude auth login\` and choose the account or organization that has your Claude subscription. Then restart the daemon.`,
        ),
          process.exit(eV);
    }
    let v = () => HI() ?? h.getAccessToken();
    if (!v()) p(Lso), process.exit(1);
    let [
      { initialize1PEventLogging: _ },
      { initializeGrowthBook: P, getFeatureValue_CACHED_MAY_BE_STALE: D, getUserAttributes: I },
      { flushAnalyticsSinks: L },
      { populateOAuthAccountInfoIfNeeded: Y },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-x6fa667r.js"),
      import("/$bunfs/root/chunk-3jsk2z4y.js"),
      import("/$bunfs/root/chunk-53tpah52.js"),
      import("/$bunfs/root/chunk-kvynwhyy.js"),
    ]);
    _(m);
    let { orgPinRefusal: oe, orgPinRefusalMayPass: Z } = await import(
        "/$bunfs/root/chunk-70t44aay.js"
      ),
      X = await oe(S);
    if (X !== null) {
      let r = Z(X);
      p(`${X.message}

${r ? "This worker tries again shortly." : "This worker has stopped. It starts again when the daemon restarts or its entry in daemon.json changes."}`),
        await L(),
        process.exit(r ? 1 : eV);
    }
    if (
      (await Y(S, m).catch((r) => {
        t(
          `[daemon:remoteControl] oauthAccount backfill failed (${r instanceof Error ? r.name : typeof r})`,
        );
      }),
      !I().organizationUUID)
    )
      t(
        "[daemon:remoteControl] no org identity; GrowthBook not initialized, gates serve cached/default values",
      );
    else
      P().catch((r) => {
        t(
          `[daemon:remoteControl] GrowthBook init failed (${r instanceof Error ? r.name : typeof r}); feature gates keep serving the disk cache`,
          { level: "error" },
        );
      });
    if (!uRe()) {
      let r = await avi();
      if (r !== void 0) p(r.reason), await L(), process.exit(r.retry ? 1 : eV);
    }
    let { runBridgeHeadless: F, BridgeHeadlessPermanentError: re } = await import(
        "/$bunfs/root/chunk-za7k9rs9.js"
      ),
      W = null,
      z = !1,
      x = (r) => {
        if (typeof process.send !== "function") return;
        try {
          process.send(r);
        } catch {}
      },
      ne = (r) => x({ type: "rc_busy", busy: r }),
      ie = () => {
        if (W !== null) clearInterval(W), (W = null);
      },
      N = (r) => {
        let l = r > 0;
        if (l !== z) (z = l), ne(l);
        if (l) {
          if (W === null) (W = setInterval((R) => R(!0), Oe, ne)), W.unref?.();
        } else ie();
      },
      se = D("tengu_daemon_upgrade_defer_busy", !0),
      ue = null,
      V = () => {},
      le = new Promise((r) => {
        V = r;
      }),
      ce = (r) => {
        if (ee(r)) (ue = ke(r) ?? null), V();
      };
    process.on("message", ce);
    let de = async () => (await Promise.race([le, G(Ie)]), ue),
      U,
      s,
      k;
    try {
      let r = await import("/$bunfs/root/chunk-ke0wdzrh.js"),
        l = r.liveToolHostChecks(w.dir, S),
        R = r.liveToolHostSwitches({
          dir: w.dir,
          checks: l,
          isOfferingFolder: () => U?.getToolHostAdvert().kind === "advertise",
          hasAccessToken: () => Boolean(v()),
        }),
        O,
        B = !1;
      (U = await r.watchToolHostAdvert({
        log: p,
        checks: l,
        refuse: r.helperRefusal,
        onVerdict: (fe) => {
          if (O !== void 0 && r.isSwitchedOffRemotely(fe))
            O.sweep("gate_off").catch((K) => i(H(K)));
        },
      })),
        (s = (fe) => {
          try {
            O = r.buildToolHostWorkHandler(
              {
                folder: w.dir,
                switches: R,
                ...fe,
                onLiveCountChange: (K) => x({ type: "rc_serving_tools", count: K }),
              },
              { unattendedGrant: void 0, withoutShellSecrets: !1 },
            );
          } catch (K) {
            i(H(K));
          }
          return O;
        });
      let Q;
      (k = async () => {
        if (O !== void 0) Q ??= r.sweepToolHostForShutdown(O);
        await Q;
      }),
        n.addEventListener("abort", () => void k?.(), { once: !0 });
    } catch (r) {
      i(H(r));
    }
    let C = !1;
    try {
      await F(
        {
          dir: w.dir,
          name: w.name,
          spawnMode: w.spawnMode,
          capacity: w.capacity,
          permissionMode: w.permissionMode,
          createSessionOnStart: w.createSessionOnStart,
          getAccessToken: v,
          onAuth401: h.reportAuth401,
          log: p,
          storageV5: m,
          credentials: S,
          onBusyChange: N,
          persistActiveSessionsOnShutdown: se,
          awaitShutdownCause: de,
          getToolHostAdvert: U?.getToolHostAdvert,
          createToolHostHandler: s,
        },
        n,
      );
    } catch (r) {
      if (!(r instanceof re)) throw r;
      p(r.message), (C = !0);
    } finally {
      await k?.();
      let { cleanupSessionPluginCache: r } = await import("/$bunfs/root/chunk-ykwn4qy2.js");
      await r(), ie(), U?.stop(), process.off("message", ce), await L();
    }
    if (C) process.exit(eV);
  };
async function avi() {
  let [{ getBridgeBlockedCode: e }, { checkBridgeMinVersion: n }, { getUserAttributes: p }] =
    await Promise.all([
      import("/$bunfs/root/chunk-sxw6shsv.js"),
      import("/$bunfs/root/chunk-kp2ssgmj.js"),
      import("/$bunfs/root/chunk-3jsk2z4y.js"),
    ]);
  if (!p().organizationUUID) return { reason: we("token_scope_limited"), retry: !1 };
  let h = await e();
  if (h !== null)
    return { reason: we(h), retry: h === "flags_unreachable" || h === "not_signed_in" };
  let m = n();
  return m === null ? void 0 : { reason: m, retry: !1 };
}
function we(e) {
  return `Remote Control cannot start (${e}). Run \`claude remote-control\` in a terminal to see why.`;
}
async function uwo(e, n, p) {
  return ps("daemon_rc_add", async () => {
    let h = "added";
    return (
      await kKt(
        (m) => {
          let S = dvi(m.remoteControl),
            w = S.findIndex((g) => g.dir === e.dir);
          if (w >= 0) {
            let g = io(e, (b) => b !== void 0);
            (S[w] = { ...S[w], ...g }), (h = "updated");
          } else S.push(e), (h = "added");
          m.remoteControl = S;
        },
        n,
        p,
      ),
      h
    );
  });
}
async function fwo(e, n, p) {
  return ps("daemon_rc_remove", async () => {
    await kKt(
      (h) => {
        let m = dvi(h.remoteControl),
          S = m.filter((w) => w.dir !== e);
        if (S.length === m.length) return !1;
        if (S.length === 0) delete h.remoteControl;
        else h.remoteControl = S;
      },
      n,
      p,
    );
  });
}
var ve = f(() => u({ intervalSeconds: T().positive().default(30) }).strict()),
  zqe = {
    heartbeat: { schema: ve, run: De, needsOAuth: !1 },
    scheduled: { schema: lvi, run: del, needsOAuth: !0 },
    remoteControl: { schema: pe, run: ge, needsOAuth: !0 },
    ...{},
  };
function Yun(e) {
  if (e === "team") return wal();
  return e === "heartbeat" || uRe() || (e === "remoteControl" && btl());
}
async function De(e, n, p, h) {
  let { intervalSeconds: m } = ve().parse(e);
  p(`heartbeat worker started (interval=${m}s)`);
  while (!n.aborted) if ((await G(m * 1000, n), !n.aborted)) p("heartbeat");
}
function We(e, n) {
  let p = () => n.abort();
  e.on("SIGTERM", p),
    e.on("SIGINT", p),
    e.on("message", (h) => {
      if (ee(h)) n.abort();
    });
}
async function Tjd(e, n) {
  if (!e || !(e in zqe))
    process.stderr.write(`unknown worker kind: ${e}
`),
      process.exit(2);
  if (!Yun(e))
    process.stderr.write(`worker kind '${e}' is not available.
`),
      process.exit(eV);
  let p = zqe[e],
    h = [];
  for await (let _ of process.stdin) h.push(_);
  let m;
  try {
    m = te(Buffer.concat(h).toString("utf8"));
  } catch (_) {
    process.stderr.write(`invalid config JSON on stdin: ${d(_)}
`),
      process.exit(2);
  }
  let S = p.schema().safeParse(m.config);
  if (!S.success)
    process.stderr.write(`config validation failed: ${S.error.message}
`),
      process.exit(2);
  let w = new AbortController();
  We(process, w), Le(w);
  let g = Ipe(n),
    b = UN(g),
    v = ye(m.initialAccessToken, b, g);
  if (ae() && g !== void 0) {
    H_e({ storageV5: g }), pye(g);
    let [
      { composePolicyLimitsClient: _, primePolicyLimitsCache: P },
      { primeFastPathCredentials: D },
      { setGrowthBookCredentials: I, setGrowthBookStorageBackend: L },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-grbsdza2.js"),
      import("/$bunfs/root/chunk-m7h1kaf8.js"),
      import("/$bunfs/root/chunk-3jsk2z4y.js"),
    ]);
    _({ storageV5: g, credentials: b }), I(b), L(g), await D(b), await P(g), await WFe(g);
  }
  try {
    await p.run(
      S.data,
      w.signal,
      (_) =>
        process.stdout.write(
          _ +
            `
`,
        ),
      v,
      g,
      b,
    );
  } catch (_) {
    if (He(_) === 429)
      process.stdout.write(`rate limited (429): ${d(_)}
`),
        process.exit(RKe);
    if (xe(_))
      process.stdout.write(`folder already served: ${d(_)}
`),
        process.exit(RKe);
    throw _;
  }
}
function xe(e) {
  let n = e;
  for (let p = 0; n != null && p < 8; p++) {
    if (it(n, "errorType") === Hso) return !0;
    n = it(n, "cause");
  }
  return !1;
}
function He(e) {
  let n = e;
  for (let p = 0; n != null && p < 8; p++) {
    let h = it(n, "status");
    if (typeof h === "number") return h;
    let m = it(it(n, "response"), "status");
    if (typeof m === "number") return m;
    n = it(n, "cause");
  }
  return;
}
var Me = 30000;
function Be(e) {
  try {
    return (process.kill(e, 0), !0);
  } catch {
    return !1;
  }
}
function Le(e, n) {
  let p = {
      ppid: () => process.ppid,
      isAlive: Be,
      log: (w) =>
        process.stdout.write(
          w +
            `
`,
        ),
      onGone: () => process.exit(0),
      intervalMs: Me,
      exitGraceMs: 2000,
      ...n,
    },
    h = p.ppid();
  if (h <= 1) return;
  let m = !1,
    S = setInterval(() => {
      if (m) return;
      if (!(!p.isAlive(h) || (E() !== "windows" && p.ppid() !== h))) return;
      (m = !0),
        clearInterval(S),
        p.log("parent supervisor gone \u2014 exiting"),
        e.abort(),
        setTimeout(p.onGone, p.exitGraceMs).unref();
    }, p.intervalMs);
  return (S.unref(), S);
}
export { ael, avi, uwo, fwo, zqe, Yun, Tjd };
