// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pL, kJ } from "/$bunfs/root/chunk-hgve582x.js";
import { $e, Ze, H, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { b_d } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Sr, ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import {
  oOd,
  B,
  FKa,
  ke,
  Pr,
  GVa,
  Mln,
  ye,
  DUe,
  $ln,
  vmo,
  Uln,
  K,
  s_,
  vMe,
  KGt,
  Ct,
  pc,
} from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Js, dH } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { pR } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { rat } from "/$bunfs/root/chunk-n8pccja5.js";
import {
  _Cr,
  NCl,
  iL,
  BCr,
  VCr,
  wwe,
  bwe,
  yme,
  zSn,
  MP,
  t5e,
  QPr,
  mLs,
  ULe,
  zu,
  nWe,
  Y3t,
  oWe,
  PYi,
  S0o,
  QCe,
  ste,
  ZCe,
  QYi,
  e8i,
  kl,
  t8i,
  cFs,
  ay,
  $me,
  r8i,
  W2,
  C0o,
  x0o,
  fyt,
  pyt,
  lte,
  mJ,
  yw,
  myt,
  GLe,
  y8i,
  M0o,
  q1,
  MYn,
  lWe,
  ib,
  Syt,
  K8,
  Mh,
  XS,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { B7t, fHt, E2s } from "/$bunfs/root/chunk-2bmszkt7.js";
import { PC, CR, xbn, kLr } from "/$bunfs/root/chunk-nabj303b.js";
import { yPn, Obt, _Pn } from "/$bunfs/root/chunk-jzqawf6h.js";
import { pf, Hvn } from "/$bunfs/root/chunk-nmxv13n0.js";
import { fba } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { KXt } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { Yp } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { Ka, n2o, r2o } from "/$bunfs/root/chunk-qeqysmdn.js";
import { U_ } from "/$bunfs/root/chunk-xej8keg9.js";
import { Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { Fi } from "/$bunfs/root/chunk-s6zqq01x.js";
import { gJi } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { yZt } from "/$bunfs/root/chunk-13kvryr4.js";
import { qKo } from "/$bunfs/root/chunk-xqza341a.js";
import { s7t, j0 } from "/$bunfs/root/chunk-c0f92sje.js";
import { Tst } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { v4t } from "/$bunfs/root/chunk-wzys7dmp.js";
import { GDe } from "/$bunfs/root/chunk-hw30nkex.js";
import { dKr, cKr } from "/$bunfs/root/chunk-y8pvpbbq.js";
import { GSe } from "/$bunfs/root/chunk-mwxhk90k.js";
import { G4e } from "/$bunfs/root/chunk-74ryvnrg.js";
import { Vhn } from "/$bunfs/root/chunk-2jjb3bn7.js";
import { Y$i } from "/$bunfs/root/chunk-f7wgpz4v.js";
import { z$i } from "/$bunfs/root/chunk-8gth5en0.js";
import { X$i } from "/$bunfs/root/chunk-8sdnehqb.js";
import { vet } from "/$bunfs/root/chunk-bqj1zmbg.js";
import { Dee } from "/$bunfs/root/chunk-mfkm79kr.js";
import { xkr } from "/$bunfs/root/chunk-dxf6c62z.js";
import { Yhn } from "/$bunfs/root/chunk-q3cwa3xm.js";
import { z2 } from "/$bunfs/root/chunk-8t66h71h.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Bg, lHe, xrt, dHt } from "/$bunfs/root/chunk-px5mn7p7.js";
import { ZVs, g7l, qJ } from "/$bunfs/root/chunk-prprcq6x.js";
import { Ej } from "/$bunfs/root/chunk-bz3x9wvs.js";
import { zNe } from "/$bunfs/root/chunk-9y1kjctc.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomUUID as je } from "crypto";
import { rename as Fe } from "fs/promises";
var Be = null,
  Le = null;
async function* W$i({
  session: o,
  setMessages: n,
  readFileState: u,
  sessionEnvVars: l,
  toolState: T,
  memorySelector: p,
  getAppState: d,
  setAppState: N,
  sessionHooksRegistry: X,
  dialogStore: ge,
  isolationLatch: y,
  sessionState: Se,
  taskRegistry: Z,
  clearedSessionTitle: I,
  storageV5: m,
  credentials: j,
  deferSessionStartHooks: V,
  releaseDeferredSessionStartHooks: Ce,
  resetTrigger: F,
  resetUserMessageUuid: ve,
  resetByHuman: he,
  keepsCwd: Te,
  conversationOnly: C,
}) {
  if ((xkr(o), XS((e) => K8(e) && C?.outlivesClear(e) !== !0), Obt(), C))
    await C.raiseSessionEnd(), X.clear(o.id);
  else
    await MYn(o, "clear", {
      sessionHooks: X,
      getAppState: d,
      signal: AbortSignal.timeout(lWe()),
      storageV5: m,
      credentials: j,
    });
  BCr("conversation_clear"), await x0o(m);
  let g = new Set(),
    L = new Map(),
    x = d?.().tasks,
    z = x !== void 0 && Object.values(x).some((e) => pf(e) && D(e) && !ns(e.status) && !h(e, x, g));
  if (d && y?.current != null && !z) {
    let { tasks: e } = d(),
      r = Object.values(e).filter((f) => !h(f, e, g) && (Dn(f) || Bg(f)));
    if (r.every(He)) {
      for (let f of r) if ((g.add(f.id), Dn(f))) L.set(f.id, f.agentId);
    }
  }
  let k = new Set(),
    ee = [],
    P = [],
    te = [];
  if (d) {
    let { tasks: e } = d();
    for (let r of Object.values(e)) {
      if (h(r, e, g)) continue;
      if ((te.push(r), Dn(r))) {
        if ((k.add(r.agentId), ee.push(r), r.status === "running")) P.push(r.agentId);
      } else if (Bg(r)) {
        if ((k.add(r.identity.agentId), r.status === "running" && r.identity.resumableAgentId))
          P.push(r.identity.resumableAgentId);
      }
    }
  }
  Ce?.(), bwe("clear"), GSe(o, void 0), n((e) => (QPr.of(o).rollOverContext("main", wwe(e)), []));
  let oe = d
    ? Object.values(d().tasks).some((e) => !h(e, d().tasks, g) && dHt.has(e.type) && CR(e))
    : !1;
  if ((z$i(o, k, N, T, m, oe), !oe)) rat("cleared");
  if (!C && !Te && !Syt()) Ue();
  if (
    (u.clear(),
    G4e.of(o.host).reset(),
    MP.of(o).discardAll(),
    XS(
      (e) => e.mode === "task-notification" && typeof e.value === "string" && zSn(e.value) !== null,
    ),
    l?.clear(),
    yme(p),
    y && k.size === 0 && g.size === 0 && !z)
  )
    y.current = null;
  let we =
    d === void 0 ||
    z ||
    Mh()
      .getCommandQueue()
      .some((e) => e.mode === "task-notification" && C?.outlivesClear(e) !== !0) ||
    Object.values(d().tasks).some((e) => !h(e, d().tasks, g) && !ue.has(e.type) && !ns(e.status));
  if (k.size === 0 && g.size === 0 && !we) b_d();
  if (d) cKr(d);
  let O = ay(B()),
    re = $me(),
    R = !I && O !== void 0,
    Ae = R && cFs(kl(B())),
    E,
    W;
  if ((yPn(), N)) {
    if (
      (ge?.dismissKind(GDe.kind),
      Be?.retireResponsePair(o),
      qKo(new Set()),
      N((e) => {
        let r = {},
          f = [];
        for (let [v, S] of Object.entries(e.tasks)) {
          if (!h(S, e.tasks, g)) {
            r[v] =
              Dn(S) && S.waitingNoticeRecipient !== void 0
                ? { ...S, waitingNoticeRecipient: void 0 }
                : S;
            continue;
          }
          f.push(v);
          try {
            if (S.status === "running") {
              if (pf(S)) S.shellCommand?.kill(), S.shellCommand?.cleanup();
              if ("abortController" in S) S.abortController?.abort();
            }
          } catch (Ne) {
            i(Ne);
          }
          U_(v);
        }
        (E = U(Object.values(r), (v) => !(pe() && xrt(v)) && !ue.has(v.type) && !xbn(v))),
          (W = e.activeGoal);
        let w = e.transcripts;
        if (w && f.length > 0) {
          w = { ...w };
          for (let v of f) delete w[v];
        }
        return {
          ...dKr(e),
          ...(e.toolPermissionContext?.planDoc !== void 0 && {
            toolPermissionContext: { ...e.toolPermissionContext, planDoc: void 0 },
          }),
          tasks: r,
          ...(w !== e.transcripts && { transcripts: w }),
          ...(e.viewingAgentTaskId !== void 0 &&
            f.includes(e.viewingAgentTaskId) && {
              viewingAgentTaskId: void 0,
              viewSelectionMode: "none",
            }),
          runningSubagents: E === 0 ? 0 : e.runningSubagents,
          ...{ endedByModel: !1 },
          attribution: Hvn(),
          cacheBreakerPhrase: void 0,
          sendMessagePins: {},
          agentNameRegistry: Yhn(e.agentNameRegistry, r),
          frameUrls: {},
          standaloneAgentContext:
            R && e.standaloneAgentContext?.name ? { name: e.standaloneAgentContext.name } : void 0,
          fileHistory: { snapshots: [], trackedFiles: new Set(), snapshotSequence: 0 },
        };
      }),
      W !== void 0)
    )
      zNe(W, "session_clear");
    Dee({});
  }
  if (
    y &&
    k.size === 0 &&
    g.size > 0 &&
    d &&
    ![...g].some((e) => Object.hasOwn(d().tasks, e) || ce(e, L.get(e) ?? e)) &&
    !Object.values(d().tasks).some((e) => Dn(e) && [...L.values()].includes(e.agentId))
  )
    y.current = null;
  if (Z && E === 0) Z.resetWebSearchBudget();
  if (d) {
    for (let e of d().mcp.clients)
      if (e.name === "ide" && e.type === "connected")
        await v4t.call("disconnect", { server: e.name, connection: vet(e) }).catch(() => {});
  }
  fba();
  let Ie = B(),
    Oe = I ? (zu() ?? Yp()) : void 0;
  if (ZVs(yw())) await dH(o.host).catch(i);
  let Ee = ZCe(),
    se = E === 0 && k.size === 0 ? void 0 : vMe(),
    G = E === 0 && k.size === 0 ? void 0 : Ct().names(),
    Me = Ct().unreported(B(), G !== void 0),
    ne = Ct().names().filter(fHt),
    Pe = Ct()
      .names()
      .filter((e) => Ct().isForSession(e)),
    be = [...M0o()],
    Re = !1,
    _e = !1,
    Q = yw(),
    ie = Q?.restricted && qJ() ? Q : g7l(Q);
  if ((C0o(), ie)) W2({ sessionOwner: ie });
  if (Ee) QYi();
  if (Re) DUe(!0), vmo(!0);
  if (_e) $ln(!0), Uln(!0);
  if (se !== void 0) KGt(se);
  if (G !== void 0) Ct().replace(G);
  else Ct().replace(ne), r8i();
  Ct().keepUnreported(Me), Ct().oweUnsent(), E2s(ne);
  for (let e of Pe) Ct().recordEvent(void 0, e, B7t({ name: e }));
  let _ = je();
  if (ye() || (pc() && Tst())) {
    let e = F === "clear" ? ct(ve) : null;
    GSe(o, _),
      Js({
        type: "conversation_reset",
        new_conversation_id: _,
        uuid: _,
        ...(F !== void 0 && { trigger: F }),
        ...(e !== null && {
          user_message_uuid: e,
          ...(he === !0 && { user_message_from_human: !0 }),
        }),
        timestamp: new Date().toISOString(),
      }),
      c("bridge_conversation_reset");
  }
  if (
    (Vhn.of(o.host).conversationReset(),
    yield { type: "conversation_reset", newConversationId: _ },
    !C)
  )
    GVa(m), Mln();
  if (ye() && pR() && S0o() && !K()) PYi();
  let M = kl(B()),
    xe = Ae || (R && cFs(M)),
    Y = new Map();
  for (let e of ee)
    if (e.forkedSkillName === void 0) {
      let r = Sr(e.agentId);
      Y.set(r, nWe(r));
    }
  if (
    (FKa({ setCurrentAsParent: !0, next: C?.nextSessionId }),
    Ct().replaceDerivedFrom(M === void 0 ? [] : [Ej(M, "clear")]),
    kLr(M, te),
    K())
  )
    Ct().markIncomplete(void 0, oOd);
  if (R && O !== void 0) lte(O);
  let Ke = Promise.resolve(!0);
  if (
    (yZt(),
    _Pn(),
    Y$i.of(o).reset(),
    lt().needsAuthNoticedThisSession.clear(),
    KXt(o),
    s.CLAUDE_CODE_SESSION_ID && !C)
  )
    s.set("CLAUDE_CODE_SESSION_ID", B());
  await QCe();
  let ae = s_();
  if (ae !== void 0) pyt(ae);
  for (let e of Le?.pauseStampsCarriedAcrossClear(d?.().mcp.clients, be) ?? [])
    y8i({ ...e, afterUuid: null }, m);
  if ((e8i(), t8i(M), C)) {
    await le(P, Y, m);
    return;
  }
  if ((await gJi(B(), Yp(), m), Fi()))
    await (await import("/$bunfs/root/chunk-rkjajmm8.js")).noteSessionTaskListAfterClear();
  let de = s7t(B());
  if (de !== B())
    try {
      await Fe(j0(de), j0(B())), c("task_list_clear_move");
    } catch (e) {
      if (!q(e))
        (Eo().ownTaskListId = void 0),
          a("task_list_clear_move", `move_failed_${b(e) ?? "unknown"}`);
    }
  if (I) await ste(Ie, I.name, Oe, "user", m, I.by);
  else if (O) {
    if ((await ste(B(), O, void 0, "user", m, "carried"), re))
      await fyt(B(), re, void 0, "user", m);
  }
  await le(P, Y, m);
  let { isCoordinatorMode: De } = import.meta.require("/$bunfs/root/chunk-99cz8a69.js");
  if ((mJ(De() ? "coordinator" : "normal"), pe())) {
    if ((r2o(), NCl(), n2o(!1), Ka())) {
      let e = _Cr();
      W2({ replMode: !0, replTypedEvents: e }),
        myt({ type: "repl-mode", replMode: !0, ...(e && { typedEvents: !0 }), sessionId: B() });
    }
  }
  let me = Zs();
  if (me) q1(me, m);
  if (y?.current) GLe(y.current, m);
  if (y) Se?.notifyInternalMetadataChanged({ isolation_latch: y.current });
  if (V) {
    if (
      (V((e) =>
        ULe(o, "clear", { signal: e, storageV5: m, credentials: j }).catch((r) => {
          if ($e(r)) t(`SessionStart hooks after /clear aborted: ${H(r).message}`);
          else i(Ze(H(r), "SessionStart hooks after /clear threw"));
          return [];
        }),
      ),
      mLs())
    )
      n(X$i);
    return;
  }
  let J = await ULe(o, "clear", { storageV5: m, credentials: j });
  if (J.length > 0)
    await pL(
      kJ({
        keep: (e) => n((r) => (e[0]?.uuid === J[0]?.uuid ? [...e] : [...r, ...e])),
        rows: () => [],
        isHookable: !0,
      }),
      J,
    );
  if (mLs()) n(X$i);
}
async function le(o, n, u) {
  for (let l of o) t5e(l);
  await Promise.all(
    Array.from(n, async ([l, T]) => {
      try {
        let p = await Y3t(T, u);
        if (p) {
          let d = VCr(T)
            ? { ...p, worktreePath: void 0, inheritedWorktreePath: void 0, cwd: void 0 }
            : p;
          await oWe(l, d, u, !0);
        }
      } catch (p) {
        t(`/clear did not carry the settings file of agent ${l}: ${iL(p)}`, { level: "error" });
      }
    }),
  );
}
function Ue() {
  let o = ke();
  try {
    ib(o);
  } catch {
    t(`/clear: originalCwd "${o}" no longer exists; falling back`);
    let n = Pr();
    if (n !== o)
      try {
        ib(n);
      } catch {}
  }
}
function D(o) {
  return "isBackgrounded" in o && o.isBackgrounded === !1;
}
function fe(o) {
  return ns(o.status) && !PC(o);
}
function h(o, n, u) {
  if (pf(o) && o.agentId !== void 0 && D(o)) {
    let l = lHe(n, o.agentId);
    return l !== void 0 && (fe(l) || h(l, n, u));
  }
  if (Dn(o) && o.parentAgentId !== void 0 && D(o)) {
    let { parentAgentId: l } = o,
      T =
        lHe(n, l) ??
        Object.values(n).find(
          (p) =>
            Bg(p) &&
            p.status === "running" &&
            p.startTime <= o.startTime &&
            p.identity.resumableAgentId === l,
        );
    return T === void 0 || fe(T) || h(T, n, u);
  }
  return D(o) || u.has(o.id);
}
function He(o) {
  return (
    Dn(o) &&
    z2(o) &&
    (o.keepaliveReasons?.size ?? 0) === 0 &&
    o.finalizing !== !0 &&
    o.resuming !== !0 &&
    (o.pendingMessages?.length ?? 0) === 0 &&
    !ce(o.id, o.agentId)
  );
}
function ce(o, n) {
  return (
    yn().resumesInFlight.has(n) ||
    Mh()
      .getCommandQueue()
      .some((u) => u.mode === "task-notification" && (u.taskId === o || u.agentId === n))
  );
}
var ue = new Set(["local_bash", "monitor_mcp", "monitor_ws", "mcp_task", "post_turn_memory"]);
function G$i(o) {
  return Object.values(o).some((n) => !h(n, o, new Set()) && dHt.has(n.type) && !ns(n.status));
}
export { W$i, G$i };
