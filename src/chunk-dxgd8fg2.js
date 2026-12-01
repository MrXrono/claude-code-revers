// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w4e } from "/$bunfs/root/chunk-j93ptx7d.js";
import { Z4e, JAe } from "/$bunfs/root/chunk-9w8wt5by.js";
import { wit } from "/$bunfs/root/chunk-vdhp21md.js";
import { qb } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, nr, yP, cee } from "/$bunfs/root/chunk-j1694q4f.js";
import { bR, Ze, H, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ut, t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { fmn, pmn } from "/$bunfs/root/chunk-54aawv3v.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { hni, wlo, jXr, nSd, ZIa, oSd, rSd, blo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { xo, Pd, Ml } from "/$bunfs/root/chunk-02075ryk.js";
import { ht } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { sbd, ibd } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { If } from "/$bunfs/root/chunk-4he3ta8c.js";
import {
  sRr,
  Fc,
  oJ,
  GF,
  GMs,
  uv,
  _wn,
  zgt,
  Q5n,
  ib,
  il,
  Mh,
  J9i,
  hFl,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { P$ } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { _st, SYe } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { tn, WA } from "/$bunfs/root/chunk-n8pccja5.js";
import { Xm } from "/$bunfs/root/chunk-xej8keg9.js";
import { Cte } from "/$bunfs/root/chunk-ny8905g4.js";
import { H4l, Psa } from "/$bunfs/root/chunk-3kn5camk.js";
import { s9 } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Eh } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { sur } from "/$bunfs/root/chunk-knq5brg3.js";
import { hmn } from "/$bunfs/root/chunk-d0zk8k82.js";
import { l5 } from "/$bunfs/root/chunk-8wpww2qy.js";
import { $zn } from "/$bunfs/root/chunk-eym78edq.js";
import { Z3a, eYa, tYa } from "/$bunfs/root/chunk-pqtmk9jr.js";
import { Hal, CA, Ele } from "/$bunfs/root/chunk-s334373v.js";
import { UN } from "/$bunfs/root/chunk-rcesre88.js";
import { i1e } from "/$bunfs/root/chunk-pw48cjcv.js";
import { Xor } from "/$bunfs/root/chunk-d13gx42s.js";
import { qfe, lft, dft, Hhi, ydn, ERt, UYa, Nhi } from "/$bunfs/root/chunk-314gh4b3.js";
import { JUe } from "/$bunfs/root/chunk-4dtcgfvr.js";
import { efn } from "/$bunfs/root/chunk-jxyy658w.js";
import { Xhn } from "/$bunfs/root/chunk-q3cwa3xm.js";
import { OBo } from "/$bunfs/root/chunk-c4ns743c.js";
import { fj } from "/$bunfs/root/chunk-rhesfy3k.js";
import { gse } from "/$bunfs/root/chunk-px5mn7p7.js";
import { cD, jA } from "/$bunfs/root/chunk-yw50bzga.js";
import { gFe } from "/$bunfs/root/chunk-8t269xcn.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var Ue = 30000;
function J(S, D, u = Ue) {
  if (S === void 0) return { report: void 0, [Symbol.dispose]() {} };
  let U = 0,
    _ = 0,
    V = (k, C) => (
      (_ = k > _ ? k : _ + 0.001),
      D({ method: "notifications/progress", params: { progressToken: S, progress: _, message: C } })
    ),
    N = setInterval(() => {
      U += 1;
      let k = (U * u) / 1000;
      V(k, `Running for ${k}s`).catch((C) => {
        t(`MCP server: progress heartbeat not sent: ${d(C)}`);
      });
    }, u);
  return (
    N.unref?.(),
    {
      report: (k) => V(0, k),
      [Symbol.dispose]() {
        clearInterval(N);
      },
    }
  );
}
var xe = "anthropic/errexitHonored",
  Ve = new W(() => ({ isSaid: !1 }));
function Ae(S) {
  nr(Ve).isSaid = S === "1";
}
function qe(S) {
  return "closeSSEStream" in S;
}
var Uor = "callerGone";
async function GBd(S, D, u, U, _, V) {
  ib(S), Hal(F().host, S);
  let N = cls(D, u, F(), "stdio", U, _, V),
    k = new $zn();
  await N.connect(k), Ut(() => N.close());
}
class Le extends s9 {
  #e;
  constructor(S) {
    super();
    this.#e = S;
  }
  get(S) {
    return this.#e.get(S);
  }
}
function cls(S, D, u, U, _, V = "raw", N = { kind: "absent" }, k) {
  let C = N.kind === "parsed" ? N.context : void 0,
    Ee = UN(_),
    n = U === "http";
  blo(u.host, wlo);
  let ee = { isNew: !0, isFetchedFor: !1 },
    O = If();
  if (
    (O.disableBackgroundAgentLaunch(),
    O.disableRemoteAgentIsolation(),
    O.disableBackgroundDeadline(),
    O.disableForkSubagent(),
    O.disableViewImages(),
    O.disableUnsandboxedCommands(),
    O.disablePersonOnlySteps(),
    n)
  )
    Nhi(O);
  else O.disableBackgroundCompletionNotice(), O.disableGitWorktreeWithoutTrust();
  if ((hFl(J9i()), fj(), yP())) sur(_).catch(i);
  if ((Cte(), cee())) sRr().catch(i);
  let Me = jA(cD, void 0, n),
    He = new s9(),
    de = { activeAgents: [], allAgents: [] },
    ve = n
      ? Promise.resolve()
      : GF(fe(), _)
          .then((o) => {
            de = oJ(
              o,
              o.allAgents.filter((g) => {
                if (_st(g)) return !0;
                return (SYe(g, "subagent", "definition"), !1);
              }),
            );
          })
          .catch((o) => {
            i(o);
          }),
    h = new w4e(
      {
        name: "claude/tengu",
        version: {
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
      },
      { capabilities: { tools: { listChanged: !0 } } },
    ),
    he = xo(),
    q = () => ERt(n);
  if (n) {
    let { toolOutputServerCapabilities: o } = import.meta.require("/$bunfs/root/chunk-3che3xss.js"),
      g = o(q, C);
    if (g !== void 0) {
      if ((h.registerCapabilities(g), !gFe())) {
        let { backgroundCommands: w, keepsBackgroundCommandsCapability: L } = import.meta.require(
          "/$bunfs/root/chunk-t3asd99s.js",
        );
        h.registerCapabilities(L(w.of(u.host).life));
      }
    }
    if (C !== void 0) {
      let { holdsSafetyAsksCapability: w } = import.meta.require("/$bunfs/root/chunk-xkyg4jtg.js");
      h.registerCapabilities(w());
      let { rendersUnderSessionRulesCapability: L } = import.meta.require(
        "/$bunfs/root/chunk-36qxf29y.js",
      );
      h.registerCapabilities(L());
    }
    let { interfaceVersionCapability: r } = import.meta.require("/$bunfs/root/chunk-qjfjzhkz.js");
    h.registerCapabilities(r());
    let { checksPlainCallsCapability: v } = import.meta.require("/$bunfs/root/chunk-xkyg4jtg.js");
    h.registerCapabilities(v());
  }
  let Y = null,
    Ie = () => {
      if (Y === null) return;
      let o = q()
        .map((r) => r.name)
        .join(`
`);
      if (o === Y) return;
      let g = Y;
      (Y = o),
        h.sendToolListChanged().catch((r) => {
          if (Y === o) Y = g;
          t(`mcp serve: tools/list_changed not sent: ${d(r)}`);
        });
    },
    Re = !1,
    De = P$(() => {
      queueMicrotask(() => {
        if (Re) return;
        try {
          Ie();
        } catch (o) {
          t(`mcp serve: tool re-list on policy verdict failed: ${d(o)}`, { level: "error" });
        }
      });
    }),
    pe = () => h.sendToolListChanged();
  (h.oninitialized = () => {
    Z3a(u.host, pe);
  }),
    (h.onclose = () => {
      eYa(u.host, pe), (Re = !0), De(), he.abort(Ml("shutdown"));
    }),
    h.setRequestHandler(Z4e, async () => {
      await ve;
      let o = await UYa(U, { agentDefinitions: de });
      return (
        (Y = o
          .map((g) => g.name)
          .join(`
`)),
        { tools: o }
      );
    });
  let Ne = { session: u, run: (o) => o(), bind: (o) => o, [Symbol.dispose]: () => {} };
  function Q(o, g, r, v = C) {
    let w = Pd(he),
      L = () => w.abort(Ml("remote-cancel"));
    if (o.aborted) L();
    else o.addEventListener("abort", L, { once: !0 });
    let te = new Le(He),
      b,
      G = () => {
        if (((b ??= { ...qfe(), ...(v !== void 0 && { toolPermissionContext: v }) }), !n)) return b;
        return { ...b, toolPermissionContext: JUe(b.toolPermissionContext) };
      },
      x = ht();
    return {
      toolUseContext: {
        abortController: w,
        messageQueue: Mh(),
        session: r,
        agentContext: { agentType: "main", agentId: qb() },
        sessionFallback: void 0,
        options: {
          commands: [],
          tools: g,
          toolCatalog: Ele,
          mainLoopModel: x,
          thinkingConfig: { type: "disabled", mechanical: !0 },
          mcpClients: [],
          mcpResources: {},
          isNonInteractiveSession: !0,
          runQuery: l5,
          getPlanModeSetting: void 0,
          debug: S,
          verbose: D,
          agentDefinitions: de,
        },
        getAppState: G,
        setAppState: () => {},
        markPrResolvedThisSession: () => {},
        isUltrareviewOverageConfirmed: () => !1,
        markUltrareviewOverageConfirmed: () => {},
        getAdvisorSetting: () => G().advisorModel,
        getMcp: () => G().mcp,
        getProactivityLevel: () => G().proactivityLevel,
        getWebBrowser: () => G().webBrowser,
        setToolPermissionContext: () => {},
        setSessionToolPermissionContext: () => {},
        taskRegistry: gse,
        queuedNotificationsRegistry: hmn,
        sessionHooksRegistry: efn,
        setWebBrowserSlice: () => {},
        setArtifactReadVersion: () => {},
        getArtifactReadObservation: wit(G),
        artifactRegistries: fmn(),
        setArtifactContractTarget: () => {},
        getArtifactContractTarget: () => ({ targetSlug: void 0, pins: {} }),
        enqueuePendingMemoryUpdate: () => {},
        agentLifecycle: Xhn,
        teammateColors: pmn,
        rootToolSurface: { tools: g, mainLoopModel: x },
        messages: [],
        turnStartIndex: 0,
        modelFacts: Fc(x),
        loopModel: x,
        readFileState: Me,
        toolState: te,
        toolDecisions: new Map(),
        permissionRelays: i1e,
        getFileHistoryState: () => {
          return;
        },
        applyFileHistoryOp: () => {},
        applyAttributionOp: () => {},
        storageV5: _,
        credentials: Ee,
      },
      toolState: te,
    };
  }
  return (
    tYa(
      h,
      JAe,
      n,
      u.host,
      async (
        { params: { name: o, arguments: g, _meta: r } },
        { signal: v, sendNotification: w, authInfo: L, requestId: te },
      ) => {
        let { transport: b } = h;
        using G = n
          ? import.meta.require("/$bunfs/root/chunk-21cv5ysh.js").servingCall(u.host)
          : void 0;
        let x = async (e) => {
            if (n) {
              let l = import.meta.require("/$bunfs/root/chunk-21cv5ysh.js"),
                [p, f] = await Promise.all([
                  l.lookAtOtherPrograms(u.host, r),
                  l.lookAtDiskFree(u.host, r),
                ]);
              return l.withCpuReport(e, u.host, r, p, f);
            }
            return e;
          },
          oe = n && b !== void 0 && blo(u.host, r?.[hni]);
        if (n && b !== void 0) {
          let e = r?.[nSd];
          if (ee.isNew && e === void 0) Psa(u.host);
          let l = Z(),
            p = l.refusedByCaller,
            f = rSd(r?.[oSd]) ?? (ee.isNew ? { ...p, ids: "" } : p);
          if (f.writer !== p.writer || f.nth >= p.nth)
            (l.refusedByCaller = f), (l.isPluginBinCheckOwed ||= f.ids !== p.ids);
          (ee.isNew = !1), H4l(u.host, e);
        }
        let ye = () => {
          if (b !== void 0 && qe(b)) b.closeSSEStream(te);
        };
        if (v.aborted) ye();
        else v.addEventListener("abort", ye, { once: !0 });
        if ((await ve, n)) {
          let { refuseCallerInterface: e } = import.meta.require("/$bunfs/root/chunk-qjfjzhkz.js"),
            { bringsToolHostPermissionRequest: l } = import.meta.require(
              "/$bunfs/root/chunk-3che3xss.js",
            ),
            p = l(r) ? void 0 : e(o, r);
          if (p !== void 0) return p;
        }
        if (N.kind === "unreadable") {
          let e = `${o} was not run: this server could not read its launch settings (CLAUDE_CODE_MCP_SERVE_SETTINGS), so it runs nothing.`;
          return (
            t(`MCP server: ${e}`, { level: "error" }),
            { isError: !0, content: [{ type: "text", text: e }] }
          );
        }
        if (n && b !== void 0) {
          let { takeSessionEndHooks: e } = import.meta.require("/$bunfs/root/chunk-de4pecsc.js");
          e(r?.[jXr], { session: u, storageV5: _, credentials: Ee });
        }
        if (n && C !== void 0) {
          let { takeShellDirectoryHeld: e } = import.meta.require("/$bunfs/root/chunk-r7mshpg9.js");
          e(r?.[Xor], u);
        }
        if (n && b !== void 0) Ae(r?.[xe]), ibd(r?.[sbd]);
        if (n && b !== void 0 && r?.[ZIa] !== void 0) {
          let { takeModEnv: e } = import.meta.require("/$bunfs/root/chunk-cfqp0nbz.js");
          await e(r[ZIa]);
        }
        if (n && o !== (await import("/$bunfs/root/chunk-v65v067q.js")).RUN_MONITOR_COMMAND_CALL) {
          let { bringsToolHostPermissionRequest: e, refusedResult: l } = import.meta.require(
            "/$bunfs/root/chunk-3che3xss.js",
          );
          if (e(r)) {
            let { handleToolHostPermissionRequest: p } = await import(
                "/$bunfs/root/chunk-48n40ekr.js"
              ),
              f = await p({
                name: o,
                args: g,
                meta: r,
                servedTools: q,
                launchPermissionContext: C,
                newCall: () => {
                  let M = Q(lft.has(o) ? Oe(v, L) : v, q(), u);
                  return { toolUseContext: M.toolUseContext, release: () => ce(M.toolState) };
                },
                startHeartbeat: () => J(r?.progressToken, w),
                callerLogsSharedEvents: oe,
              });
            return await x(
              f ??
                l({
                  code: "unsupported_protocol",
                  message: `${o} was not run: this server gave no answer to the permission request sent with it. Retrying won't help.`,
                }),
            );
          }
        }
        let Pe = g?.deny_rules;
        using R =
          C === void 0 && !(Array.isArray(Pe) && Pe.length > 0)
            ? Ne
            : (await import("/$bunfs/root/chunk-6af4gkej.js")).ownCallDirectory(u, v);
        if (n) {
          let { countedUnlessRepeated: e, SERVED_FILE_CALLS: l } = await import(
              "/$bunfs/root/chunk-gzta9v1g.js"
            ),
            { fetchWhereAFileTurnsHooksOff: p } = import.meta.require(
              "/$bunfs/root/chunk-c4zv1fdc.js",
            );
          ee.isFetchedFor ||= p();
          let f = l.get(o);
          if (f) {
            using M = J(r?.progressToken, w);
            let A,
              P = L?.extra?.[Uor];
            try {
              let { summary: j, output: s } = await e(
                  o,
                  R.bind(() =>
                    f(g, v, {
                      tellToolListChanged: pe,
                      toolUseContext: () => (A ??= Q(v, q(), R.session)).toolUseContext,
                      session: R.session,
                      launchPermissionContext: C,
                      workspaceRoot: k,
                      ...(oe && { callerLogsSharedEvents: !0 }),
                      reportProgress: M.report,
                      callerGone: P instanceof AbortSignal ? P : void 0,
                      meta: r,
                      checkAsServedTool: async (B, ge, Te) => {
                        let ae = tn(lft.has(B) ? CA() : q(), B);
                        if (!ae?.isEnabled())
                          return {
                            rejection: `${o} was not run: this server does not serve ${B}.`,
                          };
                        let le = WA(ae, ge);
                        if (!le.success)
                          return {
                            rejection: `${o} was not run: its input is not valid for ${B}: ${le.error.message}`,
                          };
                        let { toolUseContext: _e } = (A ??= Q(v, q(), R.session)),
                          Ce = await ae.validateInput?.(le.data, _e);
                        if (Ce && !Ce.result)
                          return {
                            rejection: `${o} was not run: ${B} refused its input: ${Ce.message}`,
                          };
                        let ke = C && JUe(C),
                          we =
                            Te.length === 0
                              ? ke
                              : (
                                  await import("/$bunfs/root/chunk-zan4s4yf.js")
                                ).withDenyRulesOfOneCall(ke, Te);
                        if (Te.length > 0 && we === void 0)
                          return {
                            rejection: `${o} was not run: one of the deny rules sent with it could not be read. Retrying won't help.`,
                          };
                        let { checkPlainCall: Fe } = await import("/$bunfs/root/chunk-3che3xss.js");
                        return Fe(ae, le.data, _e, we, r);
                      },
                    }),
                  ),
                ),
                { encodeServedOutput: I } = await import("/$bunfs/root/chunk-gf6jy1ex.js");
              return await x(R.run(() => I(j, s)));
            } catch (j) {
              let { ServedCallError: s } = await import("/$bunfs/root/chunk-cqrmyn78.js");
              return await x({
                isError: !0,
                content: [{ type: "text", text: d(j) }],
                ...(j instanceof s && j.meta !== void 0 && { _meta: j.meta }),
              });
            } finally {
              if (A) ce(A.toolState);
            }
          }
        }
        let re = q(),
          z = n && lft.has(o),
          be = oe;
        if (n && !z) {
          let { answerToolOutputRequest: e } = await import("/$bunfs/root/chunk-3che3xss.js"),
            l = await R.run(() =>
              e({
                name: o,
                args: g,
                meta: r,
                tools: re,
                launchPermissionContext: C,
                newCall: () => {
                  let p = Q(v, re, R.session);
                  return { toolUseContext: p.toolUseContext, release: () => ce(p.toolState) };
                },
                startHeartbeat: () => J(r?.progressToken, w),
              }),
            );
          if (l !== void 0) return l;
        }
        let K,
          ue,
          me = !1;
        {
          let {
            CHECK_PLAIN_CALL: e,
            checkPlainCallArgs: l,
            INPUT_REFUSED_KEY: p,
            MOD_OWN_CALL_KEY: f,
          } = import.meta.require("/$bunfs/root/chunk-xkyg4jtg.js");
          if (n && o === e) (K = l().parse(g)), (ue = { _meta: { [p]: !0 } });
          me = n && !z && r?.[f] === "1";
        }
        let se = me && C !== void 0 ? { ...C, alwaysDenyRules: {} } : C,
          X = K?.tool ?? o,
          E = z ? Eh(CA(), o) : Eh(re, X);
        if (!E) {
          let e = `Tool ${X} not found`;
          if (K !== void 0) return { isError: !0, content: [{ type: "text", text: e }] };
          throw Error(e);
        }
        let { toolUseContext: Se, toolState: je } = Q(z ? Oe(v, L) : v, re, R.session, se),
          ne = { ...(K?.input ?? g) },
          ie = Hhi(U).filter((e) => e in ne);
        try {
          if (!E.isEnabled()) {
            let s = `Tool ${X} is not enabled`;
            return (
              t(`MCP server: ${s}`, { level: "error" }),
              { isError: !0, content: [{ type: "text", text: s }] }
            );
          }
          let e = n ? dft(E, ne) : WA(E, hn(ne, ie));
          if (!e.success) {
            let s = `Tool ${X} arguments failed schema validation: ${e.error.message}`;
            return (
              t(`MCP server: ${s}`, { level: "error" }),
              { isError: !0, content: [{ type: "text", text: s }], ...ue }
            );
          }
          let l = await R.run(() => E.validateInput?.(e.data, Se));
          if (l && !l.result) {
            let s = `Tool ${X} input is invalid: ${l.message}`;
            return (
              t(`MCP server: ${s}`, { level: "error" }),
              {
                isError: !0,
                content: [{ type: "text", text: s }],
                ...(!l.deniedByPermissionRule && ue),
              }
            );
          }
          let p = !1;
          if (n && V === "rendered") {
            let { asksForEditResult: s } = await import("/$bunfs/root/chunk-2yfv3s90.js");
            p = s(E.name, r);
          }
          let f = await R.run(async () =>
            (await import("/$bunfs/root/chunk-3che3xss.js")).checkPlainCall(
              E,
              e.data,
              Se,
              n && se !== void 0 ? JUe(se) : se,
              r,
              K !== void 0,
              me,
            ),
          );
          if ("rejection" in f)
            return (
              t(`MCP server: ${f.rejection}`, { level: "error" }),
              {
                isError: !0,
                content: [{ type: "text", text: f.rejection }],
                ...(f.meta !== void 0 && { _meta: f.meta }),
              }
            );
          if (K !== void 0) {
            let { NOT_REFUSED: s } = import.meta.require("/$bunfs/root/chunk-xkyg4jtg.js"),
              { encodeServedOutput: I } = await import("/$bunfs/root/chunk-gf6jy1ex.js");
            return await x(R.run(() => I(s, s)));
          }
          using M = J(r?.progressToken, w);
          let A = await R.run(() =>
              E.call(
                e.data,
                { ...f.toolUseContext, permissionPhase: f.toolUseContext.permissionPhase ?? {} },
                uv,
                il({ content: [] }),
                void 0,
                V === "raw" ? { gitDiffRead: !0 } : p ? { smallResultAsked: !0 } : void 0,
              ),
            ),
            P,
            j = !1;
          if (z) {
            let { encodeUnlistedToolResult: s } = await import("/$bunfs/root/chunk-gf6jy1ex.js");
            P = R.run(() => s(E, A));
          } else if (V === "rendered") {
            let { renderToolResultForMCP: s, withinAnswerLimit: I } = await import(
                "/$bunfs/root/chunk-ky2hn0jc.js"
              ),
              { answer: B, tooLarge: ge } = I(E, await R.run(() => s(E, A, Se)));
            (P = p
              ? await (await import("/$bunfs/root/chunk-2yfv3s90.js")).withEditResult(B, A)
              : B),
              (j = ge);
          }
          if (P === void 0) {
            let s = A.data,
              I =
                typeof s === "object" &&
                s !== null &&
                "backgroundTaskId" in s &&
                typeof s.backgroundTaskId === "string"
                  ? { ...s, backgroundOutputPath: Xm(s.backgroundTaskId) }
                  : s;
            P = { content: [{ type: "text", text: y(I) }] };
          }
          if (ie.length > 0) {
            let s = ydn(ie),
              I = P.content.at(-1);
            if (n && I?.type === "text")
              I.text += `
${s}`;
            else P.content.push({ type: "text", text: s });
          }
          if (!be)
            if (j) a(_wn(E.name), "result_too_large");
            else c(_wn(E.name));
          return await x(P);
        } catch (e) {
          let p =
            (e instanceof Error ? OBo(e) : [String(e)])
              .filter(Boolean)
              .join(`
`)
              .trim() || "Error";
          if (zgt(e)) t(`MCP server tool call '${o}' aborted`);
          else {
            let { code: M, isSad: A } = Q5n(e);
            if (A) {
              if ((t(`MCP server tool call '${o}' failed: ${p}`, { level: "error" }), !be))
                a(_wn(E.name), M);
            } else {
              let P = H(e);
              i("telemetryMessage" in P ? P : Ze(P, `mcp server tool '${E.name}' threw`)),
                m(_wn(E.name), M);
            }
          }
          let f = [p];
          if (
            !n &&
            e instanceof bR &&
            e.sandboxed &&
            (ie.length > 0 || GMs(String(ne.command), E.name === kt ? "powershell" : "bash"))
          )
            f.push(
              "[serve-mode] This command ran in the sandbox. claude mcp serve cannot ask for approval, so it ignores dangerouslyDisableSandbox and sandbox.excludedCommands. If the sandbox blocked the command, tell the user: they can change the sandbox settings or run it themselves.",
            );
          return await x({ isError: !0, content: f.map((M) => ({ type: "text", text: M })) });
        } finally {
          ce(je);
        }
      },
    ),
    h
  );
}
function ce(S) {}
function Oe(S, D) {
  let u = D?.extra?.[Uor];
  return u instanceof AbortSignal ? AbortSignal.any([S, u]) : S;
}
export { Uor, GBd, cls };
