// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ke, oS } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, T, M, x, u, pt, jo } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { _O, Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { pXe, lo, Bh } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { S, Wnn, CBt, Dei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { qB } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { QT } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { jg } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Yhe } from "/$bunfs/root/chunk-x9w33qz0.js";
import { prt, mrt, kBo, oK } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { qbe } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { qJs } from "/$bunfs/root/chunk-cqceyc9s.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { Tv } from "/$bunfs/root/chunk-pwjrdk19.js";
import { yys, SCi } from "/$bunfs/root/chunk-2zbykhq2.js";
import { _p } from "/$bunfs/root/chunk-jx17vkaz.js";
import { zj, Kj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { SZn } from "/$bunfs/root/chunk-6gsfse17.js";
import { JLt } from "/$bunfs/root/chunk-cnwv1q22.js";
import { S3e, Lot } from "/$bunfs/root/chunk-nmxv13n0.js";
import { xqi, Vxr, qxr, aMo, SDs, TMo, wDs, tRe, ate, Mt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { hol } from "/$bunfs/root/chunk-grgnmqnc.js";
import { tio, tvt } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { hkr, gkr, HOt } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { sre } from "/$bunfs/root/chunk-chzqfgbf.js";
import { gol } from "/$bunfs/root/chunk-svmtnv1p.js";
import { VVt } from "/$bunfs/root/chunk-8386f96t.js";
import { Ole } from "/$bunfs/root/chunk-8ajmkrb9.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function te(e) {
  return {};
}
function re(e) {
  return [];
}
var de = "Anything you haven\u2019t pushed stays on this computer.",
  be = ["rebase", "merge", "cherry-pick", "revert", "bisect"],
  Re = f(() => {
    let e = o().catch(""),
      n = jo("type", [
        u({
          type: x("source_revision_not_on_remote_error"),
          result: e,
          revision: e,
          default_branch: e,
        }),
        u({
          type: x("source_revision_stale_on_remote_error"),
          revision: e,
          unpushed_commit_count: T().int().nonnegative().catch(0),
          is_dirty: M().catch(!1),
          mid_operation: e,
        }),
      ]);
    return pt([u({ error: n }).transform((r) => r.error), n]);
  });
function le(e) {
  let n = Re().safeParse(e);
  if (!n.success) return;
  let r = n.data,
    g = V(r.revision);
  switch (r.type) {
    case "source_revision_not_on_remote_error":
      return ie(r.result) === "not_on_remote"
        ? { kind: "not_on_remote", revision: g, defaultBranch: V(r.default_branch) }
        : { kind: "inconclusive", revision: g };
    case "source_revision_stale_on_remote_error":
      return {
        kind: "stale",
        revision: g,
        unpushedCount: r.unpushed_commit_count,
        isDirty: r.is_dirty,
        midOperation: be.find((s) => s === ie(r.mid_operation)) ?? null,
      };
  }
}
function ue(e) {
  switch (e.kind) {
    case "not_on_remote":
      return {
        notice: [
          `${e.revision || "This branch"} isn\u2019t on the remote yet. The cloud session starts from the default branch${e.defaultBranch && `, ${e.defaultBranch},`} instead.`,
          `Staying on this computer: your work on ${e.revision || "this branch"}.`,
        ],
        fallback: "default_branch",
      };
    case "stale":
      return {
        notice: q(
          me(e.revision || "this branch"),
          pe(e.unpushedCount || null, e.isDirty, e.midOperation),
        ),
        fallback: "proceed_as_is",
      };
    case "inconclusive":
      return {
        notice: [
          `Couldn\u2019t confirm ${e.revision || "this branch"} is on the remote. If it isn\u2019t, the cloud session may not start.`,
          "The cloud session starts from what the remote has. Anything you haven\u2019t pushed stays on this computer.",
        ],
        fallback: "proceed_as_is",
      };
  }
}
function ce(e) {
  if (e === null || e.submodules_unverified)
    return {
      notice: [`Couldn\u2019t check your git state. ${se("this branch")}`, de],
      covers: ["proceed_as_is", "default_branch"],
    };
  let n = e.branch === null ? "this commit" : V(e.branch) || "this branch",
    r = pe(e.unpushed_count, e.is_dirty, e.mid_operation);
  if (e.unpushed_count === null)
    return { notice: q(se(n), r), covers: ["proceed_as_is", "default_branch"] };
  return r.length > 0 ? { notice: q(me(n), r), covers: ["proceed_as_is"] } : void 0;
}
function ie(e) {
  return e.replace(/^REVISION_PREFLIGHT_RESULT_/, "").toLowerCase();
}
function V(e) {
  let n = e.replace(/^refs\/heads\//, "");
  return /\s/u.test(n) ? "" : CBt(n, "");
}
function me(e) {
  return `The cloud session starts from ${e} as it was last pushed.`;
}
function se(e) {
  return `The cloud session starts from ${e} as it was last pushed, or from the default branch if it isn\u2019t on the remote.`;
}
function pe(e, n, r) {
  let g = [
    ...(e ? [`${e} unpushed ${e === 1 ? "commit" : "commits"}`] : []),
    ...(n ? ["uncommitted changes"] : []),
    ...(r ? [`a ${r} in progress`] : []),
  ];
  return e === null && g.length > 0 ? [...g, "anything else you haven\u2019t pushed"] : g;
}
function q(e, n) {
  return n.length > 0
    ? [
        `Some changes won\u2019t come with you. ${e}`,
        `Staying on this computer: ${new Intl.ListFormat("en", { type: "conjunction" }).format(n)}.`,
      ]
    : [e, de];
}
var Ee = "tengu_teleport_permission_mode_refused";
async function Y(e) {
  if (jg()) return { ok: !1, message: Yhe, mayHaveCommitted: !1 };
  let {
      sessionId: n,
      baseUrl: r,
      accessToken: g,
      environmentId: s,
      trustedDeviceToken: h,
      outcomeBranch: E,
      permissionMode: b,
    } = e,
    H = `${r}/v1/code/sessions/${n}/move-to-cloud`,
    k = tio(g);
  if (h) k["X-Trusted-Device-Token"] = h;
  let y;
  try {
    y = await On.post(
      H,
      {
        environment_id: s,
        ...(E && { outcome_branch: E }),
        ...(b && { permission_mode: b }),
        ...Fe(e.sourceRevision),
        ...Oe(e.memoryMode),
        ...(e.revisionFallback && { revision_fallback: e.revisionFallback }),
      },
      { headers: k, timeout: 15000, validateStatus: (_) => _ < 600 },
    );
  } catch (_) {
    let A = _ !== null && typeof _ === "object" && "code" in _ ? String(_.code) : "",
      v = A === "ENOTFOUND" || A === "ECONNREFUSED",
      N = `Couldn't reach the server: ${d(_)}${v ? "" : ". The move may still have gone through. Check the session at claude.ai/code."}`;
    if (!v) e.onMayHaveMoved?.(N);
    return { ok: !1, message: N, mayHaveCommitted: !v };
  }
  if (y.status === 200 || y.status === 201) {
    e.onMoved?.();
    let _ = Ae(y.data),
      A = _?.environment_kind ?? "cloud",
      v = _?.environment_id ?? s;
    return (
      t(`[code-session] move-to-cloud ${n} \u2192 ${A} (env ${v})`),
      {
        ok: !0,
        environmentKind: A,
        sessionId: n,
        ...He(e.sourceRevision, y.data),
        ...Ne(e.memoryMode, y.data),
        ...te(y.data),
      }
    );
  }
  if (y.status === 401 && e.onAuth401 !== void 0) {
    let _ = e.onAuth401,
      A = qB(y.config),
      v;
    try {
      v = await _(g, A);
    } catch (N) {
      t(`[code-session] move-to-cloud ${n}: the 401 handler failed, not resending: ${d(N)}`);
    }
    if (v !== void 0 && (A || v !== g))
      return Y({
        ...e,
        accessToken: v,
        onAuth401: (N, L) => (_(N, L).catch(() => {}), Promise.resolve(void 0)),
      });
  }
  let R =
    y.status >= 500
      ? `The server responded with ${y.status}. The move may still have gone through. Check the session at claude.ai/code.`
      : void 0;
  if (R !== void 0) e.onMayHaveMoved?.(R);
  let I = zj(y.data) ?? "",
    F = SZn(y.data);
  if (R === void 0 && b && F === "move_permission_mode_refused") {
    t(
      `[code-session] move-to-cloud ${n} refused for its permission mode (${y.status})${I ? `: ${I}` : ""}; moving without one`,
    );
    let _ = await Y({ ...e, permissionMode: void 0 });
    try {
      l(Ee, {
        retry_without_mode: w(_.ok ? "success" : _.mayHaveCommitted ? "maybe_committed" : "failed"),
      });
    } catch {}
    return _;
  }
  let O =
    y.status === 400 && F === "session_not_bridge"
      ? "This session is already in the cloud. Refresh claude.ai/code to see it."
      : void 0;
  if (O !== void 0) e.onMayHaveMoved?.(O);
  if (
    (t(
      `[code-session] move-to-cloud ${n} failed ${y.status}${F ? ` [${F}]` : ""}${I ? `: ${I}` : ""}`,
    ),
    R !== void 0)
  )
    return { ok: !1, message: R, mayHaveCommitted: !0 };
  if (O !== void 0) return { ok: !1, message: O, mayHaveCommitted: !0 };
  let P = Kj(y.data),
    B = /^the request was invalid\.?$/i.test(P ?? "") ? void 0 : P;
  return (
    e.onRefusal?.({ status: y.status, codes: tvt(y.data), message: B }),
    {
      ok: !1,
      message:
        B ??
        `The server couldn\u2019t move this session (HTTP ${y.status}). Run with --debug to see the raw response.`,
      mayHaveCommitted: !1,
      reason: F,
      revisionConflict: y.status === 409 ? le(y.data) : void 0,
    }
  );
}
function Ae(e) {
  if (e === null || typeof e !== "object" || !("session" in e) || !De(e.session)) return;
  let n = e.session;
  return {
    environment_kind: typeof n.environment_kind === "string" ? n.environment_kind : void 0,
    environment_id: typeof n.environment_id === "string" ? n.environment_id : void 0,
  };
}
function Fe(e) {
  return {};
}
function Oe(e) {
  return {};
}
function Ne(e, n) {
  return {};
}
function He(e, n) {
  return {};
}
function Q(e) {
  return;
}
async function Ie(e) {
  if (!lo(fe())) return { kind: "no-git" };
  let n = ke(),
    r = await Bh(n),
    [g, s] = await Promise.all([Me(r), SCi(n, r === "HEAD" ? null : r)]);
  return {
    kind: "ready",
    outcomeBranch: `claude/teleport-${e.slice(-8)}`,
    checkout: g,
    localWork: s,
  };
}
var ve =
  "Couldn\u2019t confirm this session\u2019s Remote Control connection and git branch are unchanged, so nothing moved. Run /teleport again.";
async function _e(e) {
  if (oS())
    return (m("teleport_to_cloud", "restricted_session"), { kind: "precondition", message: SDs });
  {
    let C = hol();
    if (C !== void 0)
      return (
        m("teleport_to_cloud", "repl_mode_not_carried"), { kind: "precondition", message: C }
      );
  }
  let n = z(_c()),
    r = n?.bridgeSessionId;
  if (!n || !r)
    return (
      m("teleport_to_cloud", "no_bridge"),
      {
        kind: "precondition",
        message:
          "This session isn\u2019t connected to Remote Control. Run /remote-control first, then try again.",
      }
    );
  let g = ae() && e.credentials !== void 0 ? await mrt(e.credentials) : prt();
  if (!g)
    return (
      m("teleport_to_cloud", "no_auth"),
      {
        kind: "precondition",
        message:
          "Not signed in to claude.ai. Run /login with your claude.ai account and try again.",
      }
    );
  let s = await Ie(r);
  switch (s.kind) {
    case "no-git":
      return (
        m("teleport_to_cloud", "no_git"),
        {
          kind: "precondition",
          message: `${fe()} isn\u2019t a git repository, so the cloud has nothing to clone. Try again from one that has a remote.`,
        }
      );
    case "ready":
      break;
    default:
      return s;
  }
  if (n.gitRepoUrl === null)
    return (
      m("teleport_to_cloud", "no_git_remote"),
      {
        kind: "precondition",
        message:
          "Can\u2019t move. Moving to the cloud needs a remote named origin, in a repository that isn\u2019t your home directory. A new session started from one can move.",
      }
    );
  let { checkout: h, outcomeBranch: E } = s,
    b = ce(s.localWork),
    H = b === void 0 ? n.publishGitStateBeforeHandoff?.() : void 0,
    k = gt() ? null : await Be(n),
    y =
      k && Gr(k.host) && S("tengu_teleport_github_access_precheck", !0)
        ? aMo(k.owner, k.name).catch(() => null)
        : null,
    R;
  try {
    R = await VVt(e.storageV5, e.credentials);
  } catch (C) {
    return (
      m("teleport_to_cloud", "env_lookup_failed"),
      { kind: "precondition", message: `Couldn\u2019t look up cloud environments: ${d(C)}` }
    );
  }
  let I = (C) => C.kind !== "bridge" && !S3e(C),
    F = R.selectedTarget && I(R.selectedTarget) ? R.selectedTarget : Lot(R.availableTargets, I);
  if (!F || S3e(F)) {
    if (R.environmentsError)
      return (
        m("teleport_to_cloud", "env_lookup_failed"),
        {
          kind: "precondition",
          message: `Couldn\u2019t look up cloud environments: ${R.environmentsError}`,
        }
      );
    return (
      m("teleport_to_cloud", "no_environment"),
      {
        kind: "precondition",
        message:
          "No cloud environment available. Create one at claude.ai/code (or run /web-setup), then try again." +
          (S3e(R.selectedTarget)
            ? " Your default environment is self-hosted. Continuing in the cloud needs an Anthropic-hosted one."
            : ""),
      }
    );
  }
  let O = await y;
  if (k && (O?.verdict === "github_not_connected" || O?.verdict === "github_repo_not_found"))
    return (
      m("teleport_to_cloud", O.verdict),
      {
        kind: "precondition",
        message:
          O.verdict === "github_not_connected"
            ? Vxr({ subject: `Cloud sessions clone ${k.owner}/${k.name}`, ...X() })
            : qxr({ owner: k.owner, name: k.name, ...X(), apostrophe: "\u2019" }),
      }
    );
  await H;
  let P,
    B = n;
  if (b !== void 0) {
    P = Q();
    let C = await ge(e, b.notice, r, h);
    if (C.kind !== "confirmed") return C;
    (B = C.handle), await B.publishGitStateBeforeHandoff?.();
  }
  l("tengu_teleport_to_cloud", { action: w("start") });
  let _ = _p(r, B.sessionIngressUrl, { from: "cli" }),
    A = {
      sessionUrl: _,
      accessToken: g,
      environmentId: F.environment_id,
      outcomeBranch: E,
      checkout: h,
    },
    { result: v, memoryMode: N } = await he(e, B, {
      ...A,
      memoryModeAtNotice: P,
      isAfterYes: b !== void 0,
    }),
    L = new Set(b?.covers),
    U;
  while (!v.ok && v.revisionConflict !== void 0 && U === void 0) {
    wDs(r);
    let { notice: C, fallback: D } = ue(v.revisionConflict),
      oe = !L.has(D),
      W = await ge(e, oe ? C : void 0, r, h);
    if (W.kind !== "confirmed") return W;
    if ((L.add(D), oe && D === "default_branch")) await W.handle.publishGitStateBeforeHandoff?.();
    else U = D;
    ({ result: v, memoryMode: N } = await he(e, W.handle, {
      ...A,
      memoryModeAtNotice: N,
      isAfterYes: !0,
      revisionFallback: U,
    }));
  }
  if (!v.ok) {
    let C = !v.mayHaveCommitted && v.reason === "github_token_missing";
    if (v.mayHaveCommitted) a("teleport_to_cloud", "maybe_committed");
    else
      m(
        "teleport_to_cloud",
        C
          ? "github_not_connected"
          : v.reason === "unconfirmed_before_move"
            ? "unconfirmed_before_move"
            : "request_failed",
      ),
        wDs(r);
    return (
      l("tengu_teleport_to_cloud", {
        action: w(v.mayHaveCommitted ? "maybe_committed" : "failed"),
      }),
      {
        kind: "server-error",
        failure: C
          ? {
              ...v,
              message: `No GitHub account is connected to your Claude account (or the connection expired). ${xqi(X())}`,
            }
          : v,
        sessionId: r,
      }
    );
  }
  let xe = !1;
  if (U !== void 0) a("teleport_to_cloud", `revision_${U}`);
  else c("teleport_to_cloud");
  let { environmentKind: K } = v;
  l("tengu_teleport_to_cloud", {
    action: w("success"),
    environment_kind: Wnn(K) ? p(K) : w(K === "cloud" ? "cloud" : "other"),
  });
  let ee = re(v);
  return {
    kind: "ok",
    success: v,
    sessionUrl: _,
    ...(ee.length > 0 && {
      afterMove: ee.join(`
`),
    }),
  };
}
async function ge(e, n, r, g) {
  if (n !== void 0) {
    let h = await e.confirmMove?.(n);
    if (h !== !0) {
      if (h === !1) l("tengu_teleport_to_cloud", { action: w("declined") });
      return { kind: "precondition", message: "Teleport cancelled" };
    }
  }
  let s = await Ce(r, g);
  if (s === null)
    return (
      m("teleport_to_cloud", "unconfirmed_before_move"),
      l("tengu_teleport_to_cloud", { action: w("failed") }),
      { kind: "precondition", message: ve }
    );
  return { kind: "confirmed", handle: s };
}
async function Ce(e, n) {
  let r = await yys(Bh(ke()).then(Me)).catch((s) => {
      t(`[teleport] the checkout could not be read again: ${d(s)}`);
      return;
    }),
    g = z(_c());
  return g?.bridgeSessionId === e && r === n ? g : null;
}
async function Me(e) {
  return e === "HEAD" ? pXe(ke()) : e;
}
async function he(e, n, r) {
  TMo(n.bridgeSessionId);
  let g = !1;
  try {
    n.stopLocalPreview?.(), await n.settleUploadsBeforeHandoff?.();
    let s = (await mrt(e.credentials)) ?? r.accessToken,
      h = await Tv();
    if (r.isAfterYes && (await Ce(n.bridgeSessionId, r.checkout)) === null)
      return {
        result: { ok: !1, message: ve, mayHaveCommitted: !1, reason: "unconfirmed_before_move" },
        memoryMode: r.memoryModeAtNotice,
      };
    let E = gol(),
      b = Q(r.memoryModeAtNotice);
    return (
      (g = !0),
      {
        result: await Y({
          onMoved: () => {
            e.onMoved?.(r.sessionUrl), ye(e);
          },
          onMayHaveMoved: (k) => {
            e.onMayHaveMoved?.(k), ye(e);
          },
          sessionId: n.bridgeSessionId,
          baseUrl: oK(),
          accessToken: s,
          onAuth401: (k, y) => kBo(k, e.credentials, y),
          environmentId: r.environmentId,
          trustedDeviceToken: h,
          outcomeBranch: r.outcomeBranch,
          permissionMode: E,
          memoryMode: b,
          revisionFallback: r.revisionFallback,
        }),
        memoryMode: b,
      }
    );
  } catch (s) {
    if (!g) wDs(n.bridgeSessionId);
    throw s;
  }
}
function ye(e) {
  try {
    e.beforeMove?.();
  } catch (n) {
    t(`[teleport] the step at the move's commit point failed: ${d(n)}`, { level: "error" });
  }
}
function we(e) {
  return qbe() ? { kind: "reconnect", oldSessionId: e } : { kind: "disconnect" };
}
var j = "/remote-control is no longer active. Run /remote-control to start a new session.";
function J(e, n) {
  let r = `Session now in the cloud: ${e}`;
  switch (n.kind) {
    case "disconnected":
      return `${r}
${j}`;
    case "reconnected":
      return `${r}
New /remote-control session is active \xB7 Continue here, on your phone, or at ${n.newUrl}`;
    case "reconnect-pending":
      return `${r}
Starting a new /remote-control session. It\u2019ll show as /rc shortly.`;
  }
}
function z(e) {
  return e && !e.outboundOnly ? e : null;
}
function Be(e) {
  if (e.gitRepoUrl === void 0) return QT();
  return e.gitRepoUrl ? qJs(e.gitRepoUrl) : Promise.resolve(null);
}
function X() {
  return {
    webSetupHint: JLt() ? "run /web-setup to reuse your GitHub CLI login" : "",
    rerun: "then run /teleport again",
  };
}
var Pe = 1e4,
  $e = 100,
  Se = 250;
function Z(e, n = !1) {
  e.setAppState((r) => {
    if (!r.replBridgeEnabled) return r;
    return {
      ...r,
      replBridgeSkipNextArchive: !0,
      replBridgeEnabled: !1,
      replBridgeExplicit: !1,
      replBridgeOutboundOnly: !1,
      ...(n && { replBridgeSessionGroupingId: void 0 }),
    };
  });
}
function Ue(e) {
  e.setAppState((n) => {
    if (n.replBridgeEnabled) return n;
    return { ...n, replBridgeEnabled: !0 };
  });
}
async function Le(e, n, r = Pe) {
  let g = Date.now() + r;
  while (Date.now() < g) {
    if (n.aborted) return null;
    let s = _c()?.bridgeSessionId;
    if (s && s !== e) return s;
    await G($e, n);
  }
  return null;
}
async function $_i(e, n) {
  let r, g, s;
  try {
    return await We(e, n, {
      onMoved: (h) => {
        r = h;
      },
      onAfterMove: (h) => {
        g = h;
      },
      onMayHaveMoved: (h) => {
        s = h;
      },
    });
  } catch (h) {
    if (r !== void 0)
      return (
        i(h),
        `Session now in the cloud: ${r}
Claude Code didn\u2019t finish updating Remote Control in this terminal after the move (${d(h)}).${
          g === void 0
            ? ""
            : `
${g}`
        }`
      );
    if (s !== void 0)
      return (
        i(h),
        `${s}
Claude Code didn\u2019t finish updating Remote Control in this terminal (${d(h)}).`
      );
    throw h;
  }
}
async function $1d(e) {
  let n = z(_c()),
    r = n?.bridgeSessionId ?? ate()?.id;
  if (!r || !_O(r)) return;
  let g = await Dei(r, void 0, e.credentials).catch((b) => {
    t(
      `[teleport] Couldn't read Remote Control session ${r} to see whether it was moved elsewhere, so the move goes on: ${d(b)}`,
      { level: "error" },
    );
    return;
  });
  if (g === void 0 || Bn(String(g.session.id)) !== Bn(r)) return;
  let s = g.session.environment_kind;
  if (typeof s !== "string" || s === "" || s === "bridge" || s === "chat") return;
  let E = `Can't move this session to the cloud: it was already moved there from another device or app. Continue it at ${_p(r, n?.sessionIngressUrl, { from: "cli" })}`;
  if (n === null) return (TMo(r), tRe(void 0, void 0, void 0, e.storageV5), E);
  return (
    Te(e, r),
    `${E}
${j}`
  );
}
async function We(e, n, r) {
  if (Ole())
    return "Couldn\u2019t teleport: this conversation or this Claude Code process ran under an organization sign-in (not a claude.ai login), or Claude Code could not check that. A cloud session runs under a claude.ai login, outside the organization of that sign-in. You can continue this conversation here. To teleport a new conversation, start Claude Code again. If you use an organization sign-in, run `claude auth logout` before you start Claude Code again.";
  if (jg()) return Yhe;
  let g = !1,
    s;
  try {
    s = await _e({
      beforeMove: () => {
        if (((g = gkr("cloud_handoff")), g))
          e.applyMessageOp({ type: "append", messages: [Mt(hkr.cloud_handoff, "warning")] });
      },
      onMoved: r.onMoved,
      onMayHaveMoved: (h) => r.onMayHaveMoved(`Couldn\u2019t teleport: ${h}`),
      credentials: e.credentials,
      storageV5: e.storageV5,
      confirmMove: n,
    });
  } finally {
    HOt();
  }
  switch (s.kind) {
    case "precondition":
      return s.message;
    case "server-error": {
      if (s.failure.mayHaveCommitted)
        return (
          r.onMayHaveMoved(sre(`Couldn\u2019t teleport: ${s.failure.message}`, g)),
          Te(e, s.sessionId),
          sre(
            `Couldn\u2019t teleport: ${s.failure.message}
${j}`,
            g,
          )
        );
      return sre(`Couldn\u2019t teleport: ${s.failure.message}`, g);
    }
    case "ok": {
      r.onAfterMove(s.afterMove),
        TMo(s.success.sessionId),
        tRe(void 0, void 0, void 0, e.storageV5);
      let h = s.sessionUrl,
        { afterMove: E } = s,
        b = (y) =>
          E === void 0
            ? y
            : `${y}
${E}`,
        H = we(s.success.sessionId);
      if (H.kind === "disconnect")
        return (setTimeout(Z, Se, e, !0), b(J(h, { kind: "disconnected" })));
      Z(e), await G(0), Ue(e);
      let k = await Le(H.oldSessionId, e.abortController.signal);
      return b(
        J(
          h,
          k
            ? { kind: "reconnected", newUrl: _p(k, void 0, { from: "cli" }) }
            : { kind: "reconnect-pending" },
        ),
      );
    }
  }
}
function Te(e, n) {
  TMo(n), tRe(void 0, void 0, void 0, e.storageV5), setTimeout(Z, Se, e, !0);
}
export { $_i, $1d };
