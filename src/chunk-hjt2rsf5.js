// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { H, d, b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { L_e, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, di } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne, Co } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, T, M, ce, x, j, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { dP, XZ, xV, zan } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { _O } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { YFa } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { qKe, tHn, qx, $$e, dI } from "/$bunfs/root/chunk-fpen4vnx.js";
import { lNa, wvd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { NS } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { mE, BMn, cPa, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { OD } from "/$bunfs/root/chunk-we8hdwty.js";
import { w_ } from "/$bunfs/root/chunk-yn9vr3pb.js";
import { HI } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { Q6r } from "/$bunfs/root/chunk-xzkd689e.js";
import { AAe, hEi, wpt, aDe } from "/$bunfs/root/chunk-tpncynxy.js";
import { oZe } from "/$bunfs/root/chunk-q00tms03.js";
import { Sve } from "/$bunfs/root/chunk-wmezjsmf.js";
import { YO, JPe } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { zw, wUt } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { vYe, UWo, TYe, WHe, Khe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { wbo } from "/$bunfs/root/chunk-94whxr88.js";
import { wtl } from "/$bunfs/root/chunk-nfnvkv2p.js";
import { cfn, Vjn, Xqe, Nwo, qjn } from "/$bunfs/root/chunk-6q164krz.js";
import { qod } from "/$bunfs/root/chunk-y5kmd4v5.js";
import { Mp } from "/$bunfs/root/chunk-3z3czdbc.js";
import { eV } from "/$bunfs/root/chunk-yaek9xww.js";
import { OH } from "/$bunfs/root/chunk-5pa5wwth.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { lstat as Rt, stat as kt } from "fs/promises";
import { join as At } from "path";
import { randomUUID as ye } from "crypto";
var je = 10080;
function ve(e) {
  let n;
  try {
    n = S("tengu_violin_sordino", e);
  } catch {
    n = e;
  }
  return typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= je ? n : void 0;
}
import { StringDecoder as Ke } from "string_decoder";
var Je = 262144,
  Xe = 48,
  qe = /^[A-Za-z0-9_.:-]+$/,
  Ye = "a tool",
  Ze = 128,
  ke = f(() => o().transform((e) => (qe.test(e) ? e.slice(0, Xe) : Ye))),
  Ae = f(() => o().min(1).max(256)),
  Qe = f(() =>
    u({
      call_id: Ae(),
      tool: ke(),
      state: j(["running", "asked"]),
      since: T(),
      classifier_eligible: M()
        .optional()
        .catch(void 0),
    }).transform((e) => ({
      callId: e.call_id,
      tool: e.tool,
      state: e.state,
      since: e.since,
      classifierEligible: e.classifier_eligible,
    })),
  ),
  et = f(() =>
    u({
      call_id: Ae(),
      tool: ke(),
      ended: j(["completed", "denied", "withdrawn", "refused", "failed"]),
      code: o()
        .max(64)
        .regex(/^[a-z0-9_]+$/)
        .optional()
        .catch(void 0),
      at: T(),
    }).transform((e) => ({
      callId: e.call_id,
      tool: e.tool,
      ended: e.ended,
      code: e.code,
      at: e.at,
    })),
  );
function Re(e) {
  return I(ce())
    .transform((n) =>
      n.slice(0, Ze).flatMap((l) => {
        let _ = e.safeParse(l);
        return _.success ? [_.data] : [];
      }),
    )
    .catch([]);
}
var tt = f(() =>
  u({
    type: x("system"),
    subtype: x("cloud_session_delta"),
    cloud_session: u({
      serving: u({ state: j(["on", "off", "pending", "revoked"]) })
        .optional()
        .catch(void 0),
      calls: u({ live: Re(Qe()), recent: Re(et()) })
        .optional()
        .catch(void 0),
    }),
  }),
);
function ot(e) {
  if (!e.includes("cloud_session_delta")) return;
  let n;
  try {
    n = di(e);
  } catch {
    return;
  }
  let l = tt().safeParse(n);
  if (!l.success) return;
  let { serving: _, calls: R } = l.data.cloud_session;
  return { serving: _?.state, live: R?.live ?? [], recent: R?.recent ?? [] };
}
function Oe(e) {
  let n = new Ke("utf8"),
    l = "",
    _ = !1;
  return function (v) {
    let A = typeof v === "string" ? v : n.write(v);
    for (;;) {
      let N = A.indexOf(`
`);
      if (N < 0) break;
      let P = l + A.slice(0, N);
      if (((A = A.slice(N + 1)), (l = ""), _)) {
        _ = !1;
        continue;
      }
      let O = ot(P);
      if (O !== void 0) e(O);
    }
    if (_) return;
    if (((l += A), l.length > Je)) (l = ""), (_ = !0);
  };
}
var Ie = "CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED",
  be = "CLAUDE_CODE_REMOTE_TOOLS_HOST_IDLE_RELEASE_MINUTES",
  nt = 60,
  rt = 2500,
  Se = 3000,
  it = 200,
  st = 1024,
  dt = 320,
  ge = /^cse_[A-Za-z0-9_]{1,124}$/,
  lt = /^env_[A-Za-z0-9_-]{1,124}$/,
  at = new Set(
    [
      ...oZe,
      ...wpt.filter((e) => !hEi.includes(e)),
      ..._t([...tHn, ...xV, "CLAUDE_BRIDGE_OAUTH_TOKEN"]),
      "CLAUDE_CODE_OAUTH_SCOPES",
      ...XZ.filter((e) => e !== "ANTHROPIC_BASE_URL"),
      "CLAUDE_BRIDGE_BASE_URL",
      "CLAUDE_BRIDGE_SESSION_INGRESS_URL",
      "CLAUDE_REMOTE_TOOLS_BRIDGE_URL",
      "CLAUDE_BG_AUTH_SNAPSHOT_PATH",
      "CLAUDE_CODE_ACCOUNT_UUID",
      "CLAUDE_CODE_ORGANIZATION_UUID",
      "CLAUDE_CODE_USER_EMAIL",
      "CLAUDE_CODE_ENVIRONMENT_KIND",
      "CLAUDE_CODE_SESSION_KIND",
      "CLAUDE_BG_SESSION_PERMISSION_RULES",
      "CLAUDE_JOB_DIR",
    ].map((e) => qx(e)),
  ),
  Ce = new Set([...zan, "CLAUDE_CODE_HOST_CREDS_FILE"]),
  ut = new Set([
    ...Ce,
    "ANTHROPIC_FEDERATION_RULE_ID",
    "ANTHROPIC_ORGANIZATION_ID",
    "ANTHROPIC_PROFILE",
    "ANTHROPIC_CONFIG_DIR",
  ]),
  ft = new Set([
    ...dP.filter((e) => e.startsWith("CLAUDE_CODE_USE_")),
    "CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST",
  ]);
function ct(e, { unattendedGrant: n, withoutShellSecrets: l, guest: _, testVm: R }) {
  let v = lNa() ? wvd() : void 0;
  if (v === void 0) throw Pe();
  let A = qx(v),
    N = qx(Ie),
    P = qx(be),
    O = { ...e };
  for (let [F, g] of Object.entries(O)) {
    let L = qx(F);
    if (Ce.has(L) && De(L, g, e)) throw Me();
    if (at.has(L) || L === A || L === N || L === P || L.endsWith("_FILE_DESCRIPTOR")) delete O[F];
  }
  if ((aDe(O), AAe(O), (O[v] = "1"), l)) {
    let F = new Set(L_e(s));
    for (let g of $$e(O)) if (!(/^(?:CLAUDE|ANTHROPIC)_/.test(g) && F.has(g))) delete O[g];
    delete O.SSH_AGENT_PID, Object.assign(O, qKe(O).respelled);
  }
  if (n !== void 0) O[Ie] = n;
  let V = ve(nt);
  if (V !== void 0) O[be] = String(V);
  return O;
}
function pt({ workId: e, environmentId: n }, l) {
  let _ = ge.test(e) && lt.test(n);
  if (!_)
    t("[tool-host] the request ids are not in a usable form; starting the helper without them");
  return (
    y({
      type: "control_request",
      request_id: l,
      request: {
        subtype: "initialize",
        ...(_ && { attachServeRequest: { workId: e, environmentId: n } }),
      },
    }) +
    `
`
  );
}
function he(e) {
  if (!lNa())
    return (
      t(
        "[tool-host] no helper: this build cannot make a helper process sign in only with the stored login",
        { level: "error" },
      ),
      Pe()
    );
  for (let [l, _] of Object.entries(e)) {
    let R = qx(l);
    if (De(R, _, e))
      return (
        t(`[tool-host] no helper: ${R} says this process signs in or sends its traffic elsewhere`, {
          level: "error",
        }),
        Me()
      );
  }
  let n = w_();
  if (n)
    return (
      t(`[tool-host] ${n}`, { level: "error" }),
      Error("tool host helper: the process wrapper is not usable")
    );
  return;
}
function Ne(
  e,
  {
    env: n,
    unattendedGrant: l,
    withoutShellSecrets: _,
    guest: R,
    testVm: v,
    selfInvocation: A = () => Mp({ pinToCurrentBinary: !0 }),
    spawn: N = dI,
    after: P = gt,
    killTree: O = mE,
  },
) {
  let V = he(n);
  if (V !== void 0) throw V;
  if (!ge.test(e.sessionId)) throw Error("tool host helper: the session id is not usable");
  let F = A(),
    g = N(
      F.cmd,
      [
        ...F.prefixArgs,
        "--attach-serve",
        e.sessionId,
        "--input-format",
        "stream-json",
        "--output-format",
        "stream-json",
      ],
      {
        cwd: e.folder,
        env: NS(() =>
          ct(n, {
            unattendedGrant: l,
            withoutShellSecrets: _,
            ...(R !== void 0 && { guest: R }),
            ...(v !== void 0 && { testVm: v }),
          }),
        ),
        extendEnv: !1,
        stdio: ["pipe", "pipe", "pipe"],
        windowsHide: !0,
        toolCgroupClass: "agent",
      },
    ),
    { promise: L, resolve: ie } = Promise.withResolvers(),
    z = [],
    Z = !1,
    Y = Buffer.alloc(0),
    h = 0,
    C,
    ee = () => {};
  function K(W, k) {
    if (Z) return;
    (Z = !0), ee();
    let D = te(rf(Co(Y.toString("utf8"))));
    ie({ code: W, signal: k, stderrFirstLine: D === "" ? void 0 : ne(D, dt) });
  }
  try {
    g.on("exit", (k, D) => {
      if (((C = [k, D]), h <= 0)) {
        K(k, D);
        return;
      }
      ee = P(it, () => K(k, D));
    }),
      g.on("error", (k) => {
        if ((t(`[tool-host] helper process error: ${te(d(k))}`), !Z))
          K(null, null), me(g, "SIGKILL");
      });
    for (let k of [g.stdin, g.stdout, g.stderr]) k?.on("error", () => {});
    for (let k of [g.stdout, g.stderr])
      if (k !== null && !k.readableEnded)
        (h += 1),
          k.once("end", () => {
            if (((h -= 1), C !== void 0 && h <= 0)) K(...C);
          });
    let W = Oe((k) => {
      for (let D of z)
        try {
          D(k);
        } catch (q) {
          t(`[tool-host] status listener failed: ${te(d(q))}`);
        }
    });
    if (
      (g.stdout?.on("data", (k) => {
        if (z.length > 0) W(k);
      }),
      g.stderr?.on("data", (k) => {
        let D = st - Y.length;
        if (D > 0) {
          let q = typeof k === "string" ? Buffer.from(k) : k;
          Y = Buffer.concat([Y, q.subarray(0, D)]);
        }
      }),
      g.pid === void 0 || g.stdin === null)
    )
      K(null, null);
    else g.stdin.write(pt(e, ye()));
  } catch (W) {
    throw (me(g, "SIGKILL"), W);
  }
  let se;
  return {
    pid: g.pid,
    exited: L,
    onStatus(W) {
      z.push(W);
    },
    stop(W) {
      if (Z) return Promise.resolve();
      return (
        (se ??= new Promise((k) => {
          t(`[tool-host] stopping helper (${W})`);
          let D = E() === "windows",
            q = W === "released";
          try {
            if (q)
              g.stdin?.write(
                y({
                  type: "control_request",
                  request_id: ye(),
                  request: { subtype: "end_session", reason: Q6r },
                }) +
                  `
`,
              );
            g.stdin?.end();
          } catch {}
          if (!D && !q) me(g, "SIGTERM");
          let fe = P(rt, () => {
              if (D && g.pid !== void 0) O(g.pid).catch(() => {});
              else me(g, "SIGKILL");
            }),
            ae = P(Se, k);
          L.then(() => {
            fe(), ae(), k();
          });
        })),
        se
      );
    },
  };
}
function te(e) {
  return e.replace(
    /(?:cse|session|env)_[A-Za-z0-9_-]{16,}|[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}/g,
    "<id>",
  );
}
function De(e, n, l) {
  if (!n) return !1;
  if (ft.has(e)) return Le(n);
  return (
    ut.has(e) ||
    (e === "ANTHROPIC_BASE_URL" && !mt(n, l)) ||
    (e.startsWith("CLAUDE_LOCAL_OAUTH_") && !xe(n))
  );
}
function Pe() {
  return Error("tool host helper: this build cannot hold a helper to the stored login");
}
function Me() {
  return Error("tool host helper: this process signs in or sends its traffic elsewhere");
}
function _t(e) {
  return e.flatMap((n) => [n, `INPUT_${n}`]);
}
function mt(e, n) {
  if (vc(e)) return !0;
  return Le(n.USE_LOCAL_OAUTH) && xe(e);
}
function xe(e) {
  try {
    return OH(new URL(e).hostname);
  } catch {
    return !1;
  }
}
function gt(e, n) {
  let l = setTimeout(n, e);
  return (l.unref(), () => clearTimeout(l));
}
function me(e, n) {
  try {
    e.kill(n);
  } catch (l) {
    t(`[tool-host] ${n} not delivered: ${te(d(l))}`);
  }
}
var Et = 4,
  Ue = 30000,
  He = 600000,
  Ve = 3,
  Fe = 10,
  Tt = 3,
  St = 2500,
  ht = 5000,
  Ht = 30000,
  wt = 64,
  vt = 128,
  oe = "[tool-host]";
function Ge(e) {
  let n = e.now ?? Date.now,
    l = new Map(),
    _ = new Set(),
    R = new Map(),
    v = 0,
    A = new Set(),
    N = new Map(),
    P = new Map(),
    O = [],
    { NEGATIVE_INFINITY: V, NEGATIVE_INFINITY: F } = Number,
    g = 0,
    L = 0,
    ie = new Map(),
    z = 0;
  async function Z(r, a) {
    if (a.signal.aborted) return "unsettled";
    let p = We(r, a);
    if (p === void 0)
      return (t("[tool-host] item or environment id unusable; item left"), "unsettled");
    if (l.has(p) || [...A].some((Q) => Q.workId === p)) return (h(a, p), "handled");
    if (_.has(p)) return "unsettled";
    let w = typeof r.data === "object" && r.data !== null && "id" in r.data ? r.data.id : void 0,
      J = typeof w === "string" && ge.test(w) ? Ek(w) : void 0;
    if (typeof w !== "string" || J === void 0 || J === Ek(p))
      return (t("[tool-host] session id unusable; item stopped"), re(l, p, !0), h(a, p), "handled");
    let pe = Y(w);
    if (pe !== void 0) return C(a, p, w, pe);
    if (n() < v) return "unsettled";
    _.add(p);
    try {
      await e.api.acknowledgeWork(a.environmentId, p, a.environmentSecret, Sve(p));
    } catch (Q) {
      if (ee(Q, p) !== "give_up") return "unsettled";
      let Te = cfn(Q);
      return C(a, p, w, "start_failed", Te === 404 || Te === 409 || Te === 410);
    } finally {
      _.delete(p);
    }
    R.delete(p);
    let B = a.signal.aborted ? "start_failed" : Y(w);
    if (B !== void 0) return C(a, p, w, B);
    re(l, p, !0);
    let Ee = n(),
      de;
    try {
      de = e.spawnHelper({
        sessionId: w,
        workId: p,
        environmentId: a.environmentId,
        folder: e.folder,
      });
    } catch (Q) {
      return (
        t(`[tool-host] helper not started: ${te(d(Q))}`, { level: "error" }),
        fe(w),
        C(a, p, w, "start_failed")
      );
    }
    let le = N.get(w);
    L += 1;
    let _e = ie.get(w);
    if (_e === void 0) (z += 1), (_e = z), re(ie, w, _e);
    let X = {
      ordinal: L,
      sessionOrdinal: _e,
      sessionId: w,
      workId: p,
      startedAt: Ee,
      handle: de,
      stoppedHere: !1,
      startedTimer: void 0,
    };
    if (
      ((X.startedTimer = setTimeout(q, Ue, X)),
      X.startedTimer.unref?.(),
      A.add(X),
      N.set(w, X),
      le !== void 0)
    )
      W(le),
        Xqe(oe, "supersede", async () => {
          await le.handle.stop("superseded"), se(le);
        });
    if ((D(), Xqe(oe, "exit", async () => K(X, await de.exited)), e.onEvent !== void 0))
      de.onStatus((Q) => {
        if (!X.stoppedHere && A.has(X))
          k({ kind: "status", helper: X.ordinal, session: X.sessionOrdinal, status: Q });
      });
    return (
      h(a, p),
      Xqe(oe, "status line", () =>
        e.logger.logStatus(`Serving tools to a cloud session in ${e.folder}`),
      ),
      k({ kind: "started", helper: X.ordinal, session: X.sessionOrdinal }),
      "handled"
    );
  }
  function Y(r) {
    if (!we(e.switches.gateOn)) return "gate_off";
    if (!we(e.switches.servingOn) || n() - F < He) return "serving_off";
    if (!we(e.switches.folderServed)) return "not_served";
    let a = n() - He,
      p = P.get(r) ?? [];
    if (U(p, (J) => J > a) >= Ve || U(O, (J) => J > a) >= Fe) return "at_capacity";
    let w = N.has(r) ? 1 : 0;
    return A.size - w >= Et ? "at_capacity" : void 0;
  }
  function h(r, a) {
    Xqe(oe, "stop", () => e.api.stopWork(r.environmentId, a, r.environmentSecret, !0, Sve(a)));
  }
  function C(r, a, p, w, J = !1) {
    if ((re(l, a, !0), !J)) ae(p, a, w), k({ kind: "refused", code: w });
    return (h(r, a), m("bridge_tool_host_work", J ? "withdrawn" : w), "handled");
  }
  function ee(r, a) {
    let p = cfn(r);
    if ((t(`[tool-host] acknowledge failed (${p ?? "no response"})`), p === 429))
      v = n() + Math.min(Nwo(r) ?? ht, Ht);
    let w = (R.get(a) ?? 0) + 1;
    if (qjn(r) || w >= Tt) return (R.delete(a), "give_up");
    return (re(R, a, w), "retry");
  }
  function K(r, a) {
    let p = n() - r.startedAt,
      w = !r.stoppedHere && a.code !== 0,
      J = w && a.code === eV,
      pe = J && n() - V < He;
    if (J) V = n();
    let B = !w ? void 0 : pe ? "serving_off" : p < Ue ? "start_failed" : "helper_exited";
    if (B === "start_failed") fe(r.sessionId);
    if (B === "serving_off") F = n();
    if (B === "start_failed" || B === "serving_off") q(r, B);
    if ((se(r), B !== void 0)) ae(r.sessionId, r.workId, B);
    k({
      kind: "ended",
      helper: r.ordinal,
      session: r.sessionOrdinal,
      code: B,
      stoppedHere: r.stoppedHere,
    });
    let Ee = a.signal ?? `exit code ${a.code ?? "none"}`,
      de = B === void 0 ? "" : `, reported as ${B}`,
      le = w && a.stderrFirstLine !== void 0 ? `: ${a.stderrFirstLine}` : "";
    e.logger.logVerbose(
      `Tool helper for a cloud session ended (pid ${r.handle.pid ?? "none"}, ${Ee}, after ${Math.round(p / 1000)}s${de}${le})`,
    );
  }
  function se(r) {
    if ((q(r), A.delete(r), N.get(r.sessionId) === r)) N.delete(r.sessionId);
    D();
  }
  function W(r) {
    (r.stoppedHere = !0), k({ kind: "stopping", helper: r.ordinal, session: r.sessionOrdinal });
  }
  function k(r) {
    Xqe(oe, "event", () => e.onEvent?.(r));
  }
  function D() {
    let r = 0;
    for (let a of A) if (!a.stoppedHere) r += 1;
    if (r === g) return;
    (g = r), Xqe(oe, "live count report", () => e.onLiveCountChange(r));
  }
  function q(r, a) {
    if (r.startedTimer === void 0) return;
    if ((clearTimeout(r.startedTimer), (r.startedTimer = void 0), a === void 0))
      c("bridge_tool_host_work");
    else m("bridge_tool_host_work", a);
  }
  function fe(r) {
    let a = n();
    O = O.concat(a).slice(-Fe);
    let p = P.get(r) ?? [];
    P.delete(r), re(P, r, p.concat(a).slice(-Ve));
  }
  function ae(r, a, p) {
    Xqe(oe, "report", () => e.api.refuseToolHost?.(r, a, p, AbortSignal.timeout(St)));
  }
  return {
    async handle(r, a) {
      try {
        return await Z(r, a);
      } catch (p) {
        m("bridge_tool_host_work", "handler_threw"),
          t(`[tool-host] handling a request failed unexpectedly (${Vjn(p)})`, { level: "error" });
        try {
          let w = We(r, a);
          if (w !== void 0) return (re(l, w, !0), h(a, w), "handled");
        } catch {}
        return "unsettled";
      }
    },
    async sweep(r) {
      let a = r === "gate_off" ? "gate_off" : "helper_exited";
      await Promise.allSettled(
        [...A].map(async (p) => {
          if (!p.stoppedHere) ae(p.sessionId, p.workId, a), W(p), D();
          await p.handle.stop(r), se(p);
        }),
      );
    },
    liveCount: () => A.size,
  };
}
function We(e, n) {
  let l = e.id;
  return typeof l === "string" && l.length <= vt && _O(l) && _O(n.environmentId) ? l : void 0;
}
function we(e) {
  try {
    return e();
  } catch (n) {
    return (
      t(`[tool-host] a switch could not be read, taken as off: ${te(d(n))}`, { level: "error" }), !1
    );
  }
}
function re(e, n, l) {
  e.set(n, l);
  for (let _ of e.keys()) {
    if (e.size <= wt) break;
    e.delete(_);
  }
}
var Ot = { macos: "darwin", linux: "linux", windows: "win32" };
async function yt(e) {
  let n = e.gate();
  if (n === !1) return { kind: "withdraw", blocker: "gate_off" };
  let l = e.localDeviceFlag();
  if (l === !1) return { kind: "withdraw", blocker: "flag_off" };
  let _ = Ot[e.platform()];
  if (_ === void 0) return { kind: "withdraw", blocker: "platform" };
  let R = await e.offReason();
  if (R !== void 0 && R !== "unknown") return { kind: "withdraw", blocker: R };
  if (!(await e.signsInFromStoredLogin())) return { kind: "withdraw", blocker: "not_stored_login" };
  let v = await e.gitEntry();
  if (v === "other") return { kind: "withdraw", blocker: "not_git_checkout" };
  let A;
  if (
    await e.inExcludedRepository((N) => {
      A = N;
    })
  )
    return { kind: "withdraw", blocker: "excluded_repository", ...(A !== void 0 && { why: A }) };
  if (n === "unknown" || l === "unknown") return { kind: "unknown", waitingOn: "feature_flags" };
  if (R === "unknown") return { kind: "unknown", waitingOn: "policy" };
  return {
    kind: "advertise",
    advert: {
      cliVersion: {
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
      platform: _,
    },
    ...(v === "absent" && { withoutGit: !0 }),
  };
}
function Lvi(e, n, l = wtl) {
  return {
    gate: l,
    localDeviceFlag: () => (wUt() ? !1 : zw() || "unknown"),
    platform: E,
    offReason: async () => {
      let _ = Khe(e);
      if (_ === "profile_dirs_unread" || _ === "profile_dirs_unreadable") await vYe(), (_ = Khe(e));
      if (_ !== void 0) return _;
      let { servedToolsUnavailableReason: R } = await import("/$bunfs/root/chunk-v2tg6cc3.js"),
        v = R();
      return v === "policy_org" && !JPe() ? "unknown" : v;
    },
    signsInFromStoredLogin: () => It(n),
    gitEntry: () => bt(e),
    inExcludedRepository: (_) => wbo(e, { onRefused: _ }),
  };
}
async function It(e) {
  if (HI() !== void 0 || !BMn()) return !1;
  let n = await Vo().readAsync(e);
  return Boolean(n?.claudeAiOauth?.refreshToken);
}
async function bt(e) {
  try {
    let n = await Rt(At(e, ".git"));
    if (!n.isDirectory() && !n.isFile()) return "other";
    return (await YFa(e)) ? "other" : "root";
  } catch (n) {
    if (b(n) === "ENOENT") {
      if (
        !(
          await kt(e).catch((R) => {
            if (!_n(R)) i(H(R));
            return;
          })
        )?.isDirectory()
      )
        return "other";
      return (await YFa(e)) ? "other" : "absent";
    }
    if (!_n(n)) i(H(n));
    return "other";
  }
}
var Ct = 3000,
  Lt = 120000,
  Nt = { feature_flags: "flags_unloaded", policy: "policy_unloaded", failed_read: "error" },
  Be = 1e4,
  ze = 60000;
async function Hvi({
  log: e,
  checks: n,
  signals: l = [WHe, OD, YO, UWo],
  refuse: _,
  onVerdict: R,
}) {
  let v = { kind: "unknown", waitingOn: "feature_flags" },
    A = "gate_off",
    N = !1,
    P,
    O = Number.NEGATIVE_INFINITY,
    V,
    F = performance.now(),
    g,
    L;
  function ie(h) {
    if (h.kind !== "unknown") return ((F = void 0), clearTimeout(g), (g = void 0), h);
    F ??= performance.now();
    let C = Lt - (performance.now() - F);
    if (C <= 0) return { kind: "withdraw", blocker: Nt[h.waitingOn] };
    if (g === void 0)
      (g = setTimeout(() => {
        (g = void 0), z();
      }, C)),
        g.unref?.();
    return h;
  }
  async function z() {
    try {
      let h;
      try {
        h = await yt(n);
        let K = h.kind === "advertise" ? _?.() : void 0;
        if (K !== void 0) h = { kind: "withdraw", blocker: K };
      } catch (K) {
        i(H(K)), (h = { kind: "unknown", waitingOn: "failed_read" });
      }
      if (N) return;
      let C = ie(h);
      if (h.kind === "unknown" && h.waitingOn === "feature_flags") {
        if ((cPa(), L === void 0)) L = { since: performance.now(), pastGrace: !1 };
        if (C.kind === "withdraw" && !L.pastGrace)
          (L.pastGrace = !0), m("bridge_tool_host_first_flags", "grace_ran_out");
      } else if (L !== void 0 && h.kind !== "unknown")
        c("bridge_tool_host_first_flags", { wait_ms: Math.round(performance.now() - L.since) }),
          (L = void 0);
      if (((v = C), R?.(C), C.kind === "unknown")) return;
      let ee =
        C.kind === "advertise"
          ? C.withoutGit
            ? "advertised_without_git"
            : "advertised"
          : C.blocker;
      if (ee !== A)
        (A = ee),
          e(
            `cloud sessions may use this folder: ${C.kind === "advertise" ? (C.withoutGit ? "yes (not the top folder of a git repository)" : "yes") : `no (${C.blocker})`}`,
          );
    } catch (h) {
      i(H(h));
    }
  }
  function Z() {
    if (P !== void 0) {
      P();
      return;
    }
    if (N || V !== void 0) return;
    if (v.kind === "unknown") {
      z();
      return;
    }
    let h = Date.now() - O,
      C = h >= 0 && h < ze ? Math.max(Be, ze - h) : Be;
    (V = setTimeout(() => {
      (V = void 0), (O = Date.now()), z();
    }, C)),
      V.unref?.();
  }
  await z();
  let Y = l.map((h) => h(Z));
  if (v.kind === "unknown" && v.waitingOn === "feature_flags") {
    let h = new AbortController();
    (P = () => {
      z().then(() => {
        if (v.kind !== "unknown") h.abort();
      });
    }),
      await G(Ct, h.signal),
      (P = void 0);
  }
  return {
    getToolHostAdvert: () =>
      v.kind === "advertise" ? { kind: "advertise", advert: v.advert } : { kind: v.kind },
    stop: () => {
      N = !0;
      for (let h of Y) h();
      clearTimeout(V), (V = void 0), clearTimeout(g), (g = void 0);
    },
  };
}
function Tcr(e) {
  return (
    e.kind === "withdraw" &&
    (e.blocker === "gate_off" || e.blocker === "flag_off" || e.blocker === "muted")
  );
}
function Nvi({ dir: e, checks: n, isOfferingFolder: l, hasAccessToken: _ }) {
  function R() {
    return Khe(e, { ignoringMute: !0 });
  }
  return {
    gateOn: () => n.gate() === !0 && n.localDeviceFlag() === !0 && !TYe(),
    servingOn: () => {
      if (!_() || !l() || Gms() !== void 0) return !1;
      let v = R();
      if (v !== void 0 && v !== "launched_from_home") return !1;
      return !qod();
    },
    folderServed: () => R() !== "launched_from_home",
  };
}
function Gms(e = $e()) {
  let n = he(e);
  if (n === void 0) return;
  return n.message.includes("signs in or sends its traffic elsewhere")
    ? "other_sign_in"
    : "no_helper";
}
function Fvi(e, n) {
  return Ge({ ...e, spawnHelper: (l) => Ne(l, { env: $e(), ...n }) });
}
async function $vi(e) {
  try {
    await ue(e.sweep("shutdown"), Se);
  } catch (n) {
    i(H(n));
  }
}
function $e() {
  return process.env;
}
export { Lvi, Hvi, Tcr, Nvi, Gms, Fvi, $vi };
