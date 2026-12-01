// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Mn, Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Oi } from "/$bunfs/root/chunk-9pb1vy5f.js";
import { mc } from "/$bunfs/root/chunk-v8tvdgmb.js";
import { Rze } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { LO } from "/$bunfs/root/chunk-a52n9wh5.js";
import { icn, SBn } from "/$bunfs/root/chunk-jmaydg8f.js";
import { gBn, FRt, yBn } from "/$bunfs/root/chunk-nhxhyz6s.js";
import { iv } from "/$bunfs/root/chunk-tg9z95jr.js";
import { Yh } from "/$bunfs/root/chunk-99e3szyf.js";
import { Pmt, ehn } from "/$bunfs/root/chunk-rb8wg6cy.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { TBn, qcs } from "/$bunfs/root/chunk-9wx6nx8y.js";
import { RBn, xBn, e2t, kft } from "/$bunfs/root/chunk-6wmss8t3.js";
import { X6 } from "/$bunfs/root/chunk-8gnwssep.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { DDi } from "/$bunfs/root/chunk-svfrkjwb.js";
import { Li, bs, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
function bo() {
  return [];
}
function To(re) {
  return re.tasks;
}
function Vo(B) {
  return B.type === "local_workflow";
}
function Ao(X) {
  return X.workflowRunId;
}
function Oo(m) {
  return !!m;
}
function Lo(h) {
  return { task: Ee(h), snapshot: h };
}
function xo(S) {
  return { task: S };
}
function Bo(ae, b) {
  return b.task.startTime - ae.task.startTime;
}
function Wo(cs) {
  return cs.task.status === "running";
}
function Ee(o) {
  return {
    id: o.taskId,
    type: "local_workflow",
    description: o.summary ?? "Dynamic workflow",
    status: o.status,
    startTime: o.startTime,
    endTime: o.startTime + o.durationMs,
    toolUseId: void 0,
    outputFile: "",
    outputOffset: 0,
    notified: !0,
    script: o.script,
    scriptPath: o.scriptPath,
    prompt: o.script,
    summary: o.summary,
    workflowName: o.workflowName,
    phases: o.phases,
    defaultModel: o.defaultModel,
    workflowRunId: o.runId,
    workflowProgress: o.workflowProgress,
    progressVersion: 0,
    agentCount: o.agentCount,
    totalTokens: o.totalTokens ?? 0,
    totalToolCalls: o.totalToolCalls ?? 0,
    logs: o.logs,
    result: o.result,
    error: o.error,
  };
}
function z(o) {
  o("Dynamic workflows dialog dismissed", { display: "system" });
}
function S_i(o) {
  let d = v(11),
    { onDone: t, storageV5: s, promptVisibleBelow: l } = o;
  mc("workflow-history-dialog");
  let f;
  if (d[0] !== s) (f = () => DDi(s).catch(bo)), (d[0] = s), (d[1] = f);
  else f = d[1];
  let [c] = _(f),
    i;
  if (d[2] !== t)
    (i = e(X6, {
      title: "Dynamic workflows",
      message: "Loading dynamic workflow history\u2026",
      onClose: () => z(t),
    })),
      (d[2] = t),
      (d[3] = i);
  else i = d[3];
  let g;
  if (d[4] !== t || d[5] !== l || d[6] !== c)
    (g = e(Pe, { snapshotsPromise: c, onDone: t, promptVisibleBelow: l })),
      (d[4] = t),
      (d[5] = l),
      (d[6] = c),
      (d[7] = g);
  else g = d[7];
  let p;
  if (d[8] !== i || d[9] !== g)
    (p = e(Li, { fallback: i, children: g })), (d[8] = i), (d[9] = g), (d[10] = p);
  else p = d[10];
  return p;
}
function Pe(o) {
  let g = v(13),
    { snapshotsPromise: t, onDone: s, promptVisibleBelow: l } = o,
    d = bs(t),
    f = Q(To),
    c = iv(),
    i = Yh(),
    p;
  if (g[0] !== d || g[1] !== f) {
    let J = Object.values(f ?? {}).filter(Vo);
    let ie = new Set(J.map(Ao).filter(Oo));
    let Ie = d.filter((n) => !ie.has(n.runId)).map(Lo);
    p = [...J.map(xo), ...Ie].sort(Bo);
    (g[0] = d), (g[1] = f), (g[2] = p);
  } else p = g[2];
  let ee = p,
    T;
  if (g[3] !== s || g[4] !== l || g[5] !== i || g[6] !== c)
    (T = (A) => {
      let { id: k, status: he, calledInSessionId: Re } = A;
      return {
        onResume: (L) => {
          if (l && RBn()) {
            xBn(i, L, { calledInSessionId: Re }),
              s("Workflow resume queued", { display: "displayOnly" });
            return;
          }
          s(L, { shouldQuery: !0, display: "system", metaMessages: [L] });
        },
        ...(he === "running" && {
          onKill: () => e2t(k, c),
          onPause: () => kft(k, c),
          onSkipAgent: (De) => Pmt(k, De, c),
          onRetryAgent: (w) => ehn(k, w, c),
        }),
      };
    }),
      (g[3] = s),
      (g[4] = l),
      (g[5] = i),
      (g[6] = c),
      (g[7] = T);
  else T = g[7];
  let A;
  if (g[8] !== ee || g[9] !== s || g[10] !== l || g[11] !== T)
    (A = e(Y, {
      runs: ee,
      controlsFor: T,
      emptyText: "No dynamic workflows yet",
      emptyHint: "Ask Claude to run a workflow and it shows here",
      onDone: s,
      promptVisibleBelow: l,
    })),
      (g[8] = ee),
      (g[9] = s),
      (g[10] = l),
      (g[11] = T),
      (g[12] = A);
  else A = g[12];
  return A;
}
function Y(o) {
  let n = v(62),
    {
      runs: t,
      controlsFor: s,
      emptyText: l,
      emptyHint: d,
      initialRunId: f,
      keepsListOfOne: c,
      listNote: i,
      now: g,
      onDone: p,
      promptVisibleBelow: J,
    } = o,
    ie = c === void 0 ? !1 : c,
    Ie;
  if (n[0] !== f || n[1] !== t)
    (Ie = () => {
      let T = t.find((ee) => ee.task.id === f) ?? (t.length === 1 ? t[0] : void 0);
      return T ? { mode: "detail", itemId: T.task.id, isFromList: !1 } : { mode: "list" };
    }),
      (n[0] = f),
      (n[1] = t),
      (n[2] = Ie);
  else Ie = n[2];
  let [A, k] = _(Ie),
    [he, Re] = _(0),
    L;
  if (n[3] !== f || n[4] !== t)
    (L = () => (t.some((De) => De.task.id === f) ? f : void 0)), (n[3] = f), (n[4] = t), (n[5] = L);
  else L = n[5];
  let [w, re] = _(L),
    B = t.length === 1 && !ie ? t[0] : void 0,
    X;
  if (n[6] !== B || n[7] !== A)
    (X = A.mode === "list" && B ? { mode: "detail", itemId: B.task.id, isFromList: !1 } : A),
      (n[6] = B),
      (n[7] = A),
      (n[8] = X);
  else X = n[8];
  let m = X;
  if (m !== A) k(m);
  let h;
  if (n[9] !== w) (h = (S) => S.task.id === w), (n[9] = w), (n[10] = h);
  else h = n[10];
  let ae = t.findIndex(h),
    b = ae < 0 ? Math.min(he, t.length - 1) : ae,
    W = t[b],
    [de, G] = _(!1);
  if (w !== void 0 && ae < 0) re(void 0), G(!0);
  let H = t.length > 1 || (ie && m.mode === "detail" && m.isFromList);
  if (m.mode === "detail") {
    let C, y;
    if (
      n[11] !== s ||
      n[12] !== H ||
      n[13] !== t ||
      n[14] !== p ||
      n[15] !== J ||
      n[16] !== m.itemId
    ) {
      y = to;
      $e: {
        let u;
        if (n[19] !== m.itemId)
          (u = (me) => me.task.id === m.itemId), (n[19] = m.itemId), (n[20] = u);
        else u = n[20];
        let te = t.find(u);
        if (!te) {
          y = (k({ mode: "list" }), G(!0), null);
          break $e;
        }
        let I;
        if (n[21] !== p)
          (I = (F) => (F ? p(F, { display: "system" }) : z(p))), (n[21] = p), (n[22] = I);
        else I = n[22];
        let M;
        if (n[23] !== H)
          (M = H
            ? () => {
                G(!1), k({ mode: "list" });
              }
            : void 0),
            (n[23] = H),
            (n[24] = M);
        else M = n[24];
        C = e(
          qcs,
          { workflow: te.task, onDone: I, onBack: M, promptVisibleBelow: J, ...s(te.task) },
          te.task.id,
        );
      }
      (n[11] = s),
        (n[12] = H),
        (n[13] = t),
        (n[14] = p),
        (n[15] = J),
        (n[16] = m.itemId),
        (n[17] = C),
        (n[18] = y);
    } else (C = n[17]), (y = n[18]);
    if (y !== to) return y;
    return C;
  }
  if (m.mode === "save") {
    let x, C, y;
    if (n[25] !== t || n[26] !== m.itemId) {
      y = to;
      us: {
        let u;
        if (n[30] !== m.itemId)
          (u = (Ge) => Ge.task.id === m.itemId), (n[30] = m.itemId), (n[31] = u);
        else u = n[31];
        x = t.find(u);
        if (!x || x.task.script.length === 0) {
          y = (k({ mode: "list" }), null);
          break us;
        }
        let Se = LO(x.task.script);
        C = !("error" in Se) ? Se.meta.name : Rze(x.task.summary ?? x.task.description);
      }
      (n[25] = t), (n[26] = m.itemId), (n[27] = x), (n[28] = C), (n[29] = y);
    } else (x = n[27]), (C = n[28]), (y = n[29]);
    if (y !== to) return y;
    let ve = C;
    let u;
    if (n[32] !== p)
      (u = (He) => {
        if (He) p(He, { display: "system" });
        else k({ mode: "list" });
      }),
        (n[32] = p),
        (n[33] = u);
    else u = n[33];
    let I;
    if (n[34] !== ve || n[35] !== x.task.script || n[36] !== u)
      (I = e(TBn, { script: x.task.script, defaultName: ve, onDone: u })),
        (n[34] = ve),
        (n[35] = x.task.script),
        (n[36] = u),
        (n[37] = I);
    else I = n[37];
    return I;
  }
  let se = U(t, Wo),
    ne = t.length - se,
    C;
  if (n[38] !== p) (C = () => z(p)), (n[38] = p), (n[39] = C);
  else C = n[39];
  let K = C,
    y;
  if (n[40] !== s)
    (y = (u) => {
      let { task: be } = u;
      return be.status === "running" ? s(be).onKill : void 0;
    }),
      (n[40] = s),
      (n[41] = y);
  else y = n[41];
  let pe = y,
    u;
  if (n[42] !== ne || n[43] !== i || n[44] !== t.length || n[45] !== se)
    (u =
      t.length === 0
        ? void 0
        : (i ?? r(ft, { children: [se > 0 && `${se} running`, ne > 0 && `${ne} completed`] }))),
      (n[42] = ne),
      (n[43] = i),
      (n[44] = t.length),
      (n[45] = se),
      (n[46] = u);
  else u = n[46];
  const I = t.length > 0 ? "view" : void 0;
  let M;
  if (
    n[47] !== d ||
    n[48] !== l ||
    n[49] !== b ||
    n[50] !== W ||
    n[51] !== w ||
    n[52] !== de ||
    n[53] !== t ||
    n[54] !== g ||
    n[55] !== pe
  )
    (M =
      t.length === 0
        ? e(wo, { hint: d, children: l })
        : e(Fo, {
            wrap: !1,
            defaultFocusIndex: b,
            onFocus: (Te) => {
              let Ke = t[Te]?.task.id;
              if (Ke !== w && (w !== void 0 || Te !== b)) G(!1);
              Re(Te), re(Ke);
            },
            onSelect: (xt) => {
              let qe = t[xt];
              if (qe) G(!1), k({ mode: "detail", itemId: qe.task.id, isFromList: !0 });
            },
            rowActions: [
              {
                on: "x",
                hint: W && pe(W) ? "stop" : "",
                run: (Bt) => {
                  let _e = t[Bt];
                  if (de) G(!1);
                  else if (_e) pe(_e)?.();
                },
              },
              {
                on: "s",
                hint: W && W.task.script.length > 0 ? "save" : "",
                run: (fs) => {
                  let Ue = t[fs];
                  if (Ue && Ue.task.script.length > 0) k({ mode: "save", itemId: Ue.task.id });
                },
              },
            ],
            children: t.map((Wt) => e(Fo.Item, { ...yt(Wt, g) }, Wt.task.id)),
          })),
      (n[47] = d),
      (n[48] = l),
      (n[49] = b),
      (n[50] = W),
      (n[51] = w),
      (n[52] = de),
      (n[53] = t),
      (n[54] = g),
      (n[55] = pe),
      (n[56] = M);
  else M = n[56];
  let Ct;
  if (n[57] !== K || n[58] !== M || n[59] !== u || n[60] !== I)
    (Ct = e(Je, {
      title: "Dynamic workflows",
      subtitle: u,
      onCancel: K,
      escapeAction: "close",
      enterAction: I,
      children: M,
    })),
      (n[57] = K),
      (n[58] = M),
      (n[59] = u),
      (n[60] = I),
      (n[61] = Ct);
  else Ct = n[61];
  return Ct;
}
function yt({ task: o, snapshot: t }, s) {
  let l = t?.totalTokens ?? o.totalTokens ?? 0,
    d = Math.max(0, (o.endTime ?? s ?? Date.now()) - o.startTime - (o.totalPausedMs ?? 0));
  return {
    label: o.workflowName ?? o.summary ?? o.description,
    icon: vo[o.status],
    meta: [
      Mn(d),
      o.agentCount > 0 ? `${o.agentCount} ${P(o.agentCount, "agent")}` : "",
      l > 0 ? `${Fr(l)} tokens` : "",
    ],
  };
}
var vo = {
  pending: e(Sn, { status: "pending" }),
  running: e(Sn, { status: "running" }),
  paused: e(Sn, { status: "off", "aria-label": "paused:" }),
  completed: e(Sn, { status: "success" }),
  failed: e(Sn, { status: "error" }),
  killed: e(Sn, { status: "error", "aria-label": "stopped:" }),
};
function rs(Te) {
  return Te.remoteWorkflowRuns;
}
function as(Ke) {
  return Ke.remoteWorkerReportedGone;
}
function ds() {
  return new icn();
}
function ms(xt) {
  return xt.id;
}
function ps(qe, Bt) {
  return Bt.task.startTime - qe.task.startTime;
}
function ls(o) {
  let { task: _e } = o;
  return _e.status === "running";
}
function Mcs(o) {
  let i = v(38),
    { initialRunId: t, onDone: s, promptVisibleBelow: l } = o;
  mc("cloud-workflows-dialog");
  let d = Q(rs),
    f = Q(as),
    { addNotification: c } = Oi(),
    g;
  if (i[0] === R) (g = new Set()), (i[0] = g);
  else g = i[0];
  let [p, J] = _(g),
    ie;
  if (i[1] === R) (ie = new Map()), (i[1] = ie);
  else ie = i[1];
  let [n, Ie] = _(ie),
    ee;
  if (i[2] === R) (ee = new Map()), (i[2] = ee);
  else ee = i[2];
  let [T, A] = _(ee),
    k = O(!0),
    he,
    Re;
  if (i[3] === R)
    (he = () => () => {
      k.current = !1;
    }),
      (Re = []),
      (i[3] = he),
      (i[4] = Re);
  else (he = i[3]), (Re = i[4]);
  D(he, Re);
  let [L] = _(ds),
    De;
  if (i[5] !== d) (De = new Set(d.map(ms))), (i[5] = d), (i[6] = De);
  else De = i[6];
  let w = De,
    re;
  if (i[7] !== T || i[8] !== w || i[9] !== L || i[10] !== d || i[11] !== n) {
    const X = d.map((B) => ({
      run: B,
      stopped: T.get(B.id)?.run.runId === B.runId ? n.get(B.id) : void 0,
    }));
    const m = [...T.values()];
    let h;
    if (i[13] !== w)
      (h = (S) => {
        let { run: ae } = S;
        return !w.has(ae.id);
      }),
        (i[13] = w),
        (i[14] = h);
    else h = i[14];
    const S = m.filter(h);
    let b;
    if (i[15] !== n)
      (b = (W) => {
        let { run: de, at: G } = W;
        return { run: de, stopped: n.get(de.id) ?? G };
      }),
        (i[15] = n),
        (i[16] = b);
    else b = i[16];
    const W = [...X, ...S.map(b)];
    let H;
    if (i[17] !== L)
      (H = (C) => {
        let { run: y, stopped: u } = C;
        return { task: SBn(y, L.of(y.wireProgress), u) };
      }),
        (i[17] = L),
        (i[18] = H);
    else H = i[18];
    re = W.map(H).sort(ps);
    (i[7] = T), (i[8] = w), (i[9] = L), (i[10] = d), (i[11] = n), (i[12] = re);
  } else re = i[12];
  let me = re,
    te = me.some(ls),
    $e = gBn(te ? 1000 : null),
    X;
  if (i[19] !== f) (X = FRt(f)), (i[19] = f), (i[20] = X);
  else X = i[20];
  let I = X,
    m;
  if (i[21] !== c || i[22] !== t || i[23] !== s || i[24] !== d)
    (m = function K(F) {
      J((M) => new Set(M).add(F));
      let Ge = d.find((x) => x.id === F);
      if (Ge !== void 0) A((us) => new Map(us).set(F, { run: Ge, at: Date.now() }));
      yBn(F, (Se) => {
        if (k.current && t === void 0) {
          s(Se.text, { display: "system" });
          return;
        }
        if ((c(Se), k.current)) s();
      })
        .then((ve) => {
          if (ve) Ie((He) => new Map(He).set(F, Date.now()));
        })
        .finally(() =>
          J((se) => {
            let ne = new Set(se);
            return (ne.delete(F), ne);
          }),
        );
    }),
      (i[21] = c),
      (i[22] = t),
      (i[23] = s),
      (i[24] = d),
      (i[25] = m);
  else m = i[25];
  let K = m,
    h;
  if (i[26] !== I || i[27] !== K || i[28] !== p)
    (h = (S) => {
      let { id: be, status: pe } = S;
      return I && pe === "running" && !p.has(be) ? { onKill: () => K(be) } : {};
    }),
      (i[26] = I),
      (i[27] = K),
      (i[28] = p),
      (i[29] = h);
  else h = i[29];
  const S = f && te ? "The cloud session may have stopped, and its workflows too" : void 0;
  let b;
  if (
    i[30] !== t ||
    i[31] !== $e ||
    i[32] !== s ||
    i[33] !== l ||
    i[34] !== me ||
    i[35] !== h ||
    i[36] !== S
  )
    (b = e(Y, {
      runs: me,
      controlsFor: h,
      emptyText: "No dynamic workflows to show",
      emptyHint: "Runs that ended before this terminal attached may not be listed",
      initialRunId: t,
      keepsListOfOne: !0,
      listNote: S,
      now: $e,
      onDone: s,
      promptVisibleBelow: l,
    })),
      (i[30] = t),
      (i[31] = $e),
      (i[32] = s),
      (i[33] = l),
      (i[34] = me),
      (i[35] = h),
      (i[36] = S),
      (i[37] = b);
  else b = i[37];
  return b;
}
export { S_i, Mcs };
