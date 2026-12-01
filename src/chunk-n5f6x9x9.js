// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at, tle } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { P, Cln } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ht, S, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { dfe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { G$, Ot, LXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Yw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { eo, et, g, n, Ro, ku } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { yee, CI, za } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { ROn } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { Q, ra } from "/$bunfs/root/chunk-v0gafg2n.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { lpt } from "/$bunfs/root/chunk-d3tqjb36.js";
import { qIs, UPr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fi } from "/$bunfs/root/chunk-s6zqq01x.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { c9 } from "/$bunfs/root/chunk-c0f92sje.js";
import { Fpr, mal, gal, yal, _al, $pr, lVt } from "/$bunfs/root/chunk-am9y1nve.js";
import { Y1n, ZD, mZa, hZa } from "/$bunfs/root/chunk-an1fc9gt.js";
import { e5 } from "/$bunfs/root/chunk-6zrvt62p.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { HQe } from "/$bunfs/root/chunk-fjx4cw7z.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Zlr, eki, X1n } from "/$bunfs/root/chunk-xp7tgcp0.js";
import { LQe } from "/$bunfs/root/chunk-5szzrs13.js";
import { Di } from "/$bunfs/root/chunk-pah28ds6.js";
import { xb } from "/$bunfs/root/chunk-0njsng12.js";
import { Fs } from "/$bunfs/root/chunk-nyxc7e5v.js";
import { oh } from "/$bunfs/root/chunk-8tbfg51d.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { n5 } from "/$bunfs/root/chunk-ena3eadq.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Gvi, zvi, zjn } from "/$bunfs/root/chunk-4v02e7t8.js";
import { i5 } from "/$bunfs/root/chunk-nnr7kdgj.js";
import { Eal } from "/$bunfs/root/chunk-59z2h5fh.js";
import { D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Bg, p_ } from "/$bunfs/root/chunk-px5mn7p7.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
function Zt(u) {
  return u.expandedView;
}
function oo(te, le) {
  return parseInt(te, 10) - parseInt(le, 10);
}
function ro(X) {
  return `#${X}`;
}
function fps(o) {
  let m = v(2),
    { hidden: i } = o,
    c = Q(Zt) === "tasks",
    a = HQe();
  if (i || !c || !a || a.length === 0) {
    return null;
  }
  let p;
  if (m[0] !== a)
    (p = e(Di, { children: e(pe, { tasks: a, isStandalone: !0 }) })), (m[0] = a), (m[1] = p);
  else p = m[1];
  return p;
}
var $e = 30000;
function re(o, i) {
  let c = parseInt(o.id, 10),
    a = parseInt(i.id, 10);
  if (!isNaN(c) && !isNaN(a)) return c - a;
  return o.id.localeCompare(i.id);
}
function pe({ tasks: o, isStandalone: i = !1 }) {
  let c = Q((t) => t.teamContext),
    a = Q((t) => t.tasks),
    [m, p] = _(0),
    { rows: u, columns: x } = Ke(),
    k = eo(),
    f = O(null);
  f.current ??= new Map(o.filter((t) => t.status === "completed").map((t) => [t.id, null]));
  let l = f.current,
    B = u <= 10 ? 0 : Math.min(5, Math.max(3, u - 14)),
    I = new Set(o.filter((t) => t.status === "completed").map((t) => t.id)),
    M = Date.now();
  for (let t of I) if (!l.has(t)) l.set(t, M);
  for (let t of l.keys()) if (!I.has(t)) l.delete(t);
  if (
    (D(() => {
      let t = Date.now(),
        d = 1 / 0;
      for (let T of l.values()) {
        if (T === null) continue;
        let b = T + $e;
        if (b > t && b < d) d = b;
      }
      if (d === 1 / 0) return;
      return k.setTimeout(() => p((T) => T + 1), d - t);
    }, [o, k, l, m]),
    !c9())
  )
    return null;
  if (o.length === 0) return null;
  let A = {};
  if (Fi() && c?.teammates) {
    for (let t of Object.values(c.teammates))
      if (t.color) {
        let d = G$[t.color];
        if (d) A[t.name] = d;
      }
  }
  let w = {},
    N = new Set();
  if (Fi()) {
    for (let t of Object.values(a))
      if (Bg(t) && t.status === "running") {
        N.add(t.identity.agentName), N.add(t.identity.agentId);
        let d = t.progress?.recentActivities,
          T = (d && UPr(d)) ?? t.progress?.lastActivity?.activityDescription;
        if (T) (w[t.identity.agentName] = T), (w[t.identity.agentId] = T);
      }
  }
  let q = U(o, (t) => t.status === "completed"),
    j = U(o, (t) => t.status === "in_progress"),
    z = new Set(o.filter((t) => t.status !== "completed").map((t) => t.id)),
    y = o.length > B,
    W,
    E;
  if (y) {
    let t = [],
      d = [];
    for (let h of o.filter((Y) => Y.status === "completed")) {
      let Y = l.get(h.id);
      if (typeof Y === "number" && M - Y < $e) t.push(h);
      else d.push(h);
    }
    t.sort(re), d.sort(re);
    let T = o.filter((h) => h.status === "in_progress").sort(re),
      b = o
        .filter((h) => h.status === "pending")
        .sort((h, Y) => {
          let te = h.blockedBy.some((X) => z.has(X)),
            le = Y.blockedBy.some((X) => z.has(X));
          if (te !== le) return te ? 1 : -1;
          return re(h, Y);
        }),
      F = [...t, ...T, ...b, ...d];
    (W = F.slice(0, B)), (E = F.slice(B));
  } else (W = [...o].sort(re)), (E = []);
  let H = "";
  if (E.length > 0) {
    let t = [],
      d = U(E, (h) => h.status === "pending"),
      T = U(E, (h) => h.status === "in_progress"),
      b = U(E, (h) => h.status === "completed");
    if (T > 0) t.push(`${T} in progress`);
    if (d > 0) t.push(`${d} open`);
    if (b > 0) t.push(`${b} done`);
    let F = t.length === 1 ? t[0]?.replace(/^\d+ /, "") : t.join(", ");
    H = `${Yw(E.length, "task")} (${F})`;
  }
  let L = r(de, {
    children: [
      W.map((t) =>
        e(
          Je,
          {
            task: t,
            ownerColor: t.owner ? A[t.owner] : void 0,
            openBlockers: t.blockedBy.filter((d) => z.has(d)),
            activity: t.owner ? w[t.owner] : void 0,
            ownerActive: t.owner ? N.has(t.owner) : !1,
            columns: x,
          },
          t.id,
        ),
      ),
      B > 0 && H && e(n, { dimColor: !0, children: H }),
    ],
  });
  if (i)
    return r(g, {
      flexDirection: "column",
      marginTop: 1,
      marginLeft: 2,
      children: [
        e(n, {
          dimColor: !0,
          children: r(ft, {
            children: [
              r(de, {
                children: [
                  r(n, { bold: !0, children: [q, "/", o.length] }),
                  " ",
                  P(o.length, "task"),
                  " done",
                ],
              }),
              j > 0 && `${j} in progress`,
            ],
          }),
        }),
        L,
      ],
    });
  return e(ee, { compact: !0, children: L });
}
function pps(o) {
  switch (o) {
    case "completed":
      return { icon: Fe.tick, color: "success" };
    case "in_progress":
      return { icon: Fe.squareSmallFilled, color: "claude" };
    case "pending":
      return { icon: Fe.squareSmall, color: void 0 };
  }
}
function Je(o) {
  let l = v(37),
    { task: i, ownerColor: c, openBlockers: a, activity: m, ownerActive: p, columns: u } = o,
    x = i.status === "completed",
    k = i.status === "in_progress",
    f = a.length > 0,
    B;
  if (l[0] !== i.status) (B = pps(i.status)), (l[0] = i.status), (l[1] = B);
  else B = l[1];
  let { icon: I, color: M } = B,
    A = k && !f && m,
    w = u >= 60 && i.owner && p,
    N;
  if (l[2] !== w || l[3] !== i.owner)
    (N = w ? ie(` (@${i.owner})`) : 0), (l[2] = w), (l[3] = i.owner), (l[4] = N);
  else N = l[4];
  let q = N,
    j = Math.max(15, u - 15 - q),
    z;
  if (l[5] !== j || l[6] !== i.subject)
    (z = Ot(i.subject, j)), (l[5] = j), (l[6] = i.subject), (l[7] = z);
  else z = l[7];
  let y = z,
    W = Math.max(15, u - 15),
    E;
  if (l[8] !== m || l[9] !== W) (E = m ? Ot(m, W) : void 0), (l[8] = m), (l[9] = W), (l[10] = E);
  else E = l[10];
  let H = E,
    L;
  if (l[11] !== M || l[12] !== I)
    (L = r(n, { color: M, children: [I, " "] })), (l[11] = M), (l[12] = I), (l[13] = L);
  else L = l[13];
  const t = x || f;
  let d;
  if (l[14] !== y || l[15] !== x || l[16] !== k || l[17] !== t)
    (d = e(n, { bold: k, strikethrough: x, dimColor: t, children: y })),
      (l[14] = y),
      (l[15] = x),
      (l[16] = k),
      (l[17] = t),
      (l[18] = d);
  else d = l[18];
  let T;
  if (l[19] !== c || l[20] !== w || l[21] !== i.owner)
    (T =
      w && e(Fs, { children: c ? r(n, { color: c, children: ["@", i.owner] }) : `@${i.owner}` })),
      (l[19] = c),
      (l[20] = w),
      (l[21] = i.owner),
      (l[22] = T);
  else T = l[22];
  let b;
  if (l[23] !== f || l[24] !== a)
    (b =
      f &&
      r(n, {
        dimColor: !0,
        children: [" ", Fe.pointerSmall, " blocked by", " ", [...a].sort(oo).map(ro).join(", ")],
      })),
      (l[23] = f),
      (l[24] = a),
      (l[25] = b);
  else b = l[25];
  let F;
  if (l[26] !== L || l[27] !== d || l[28] !== T || l[29] !== b)
    (F = r(g, { children: [L, d, T, b] })),
      (l[26] = L),
      (l[27] = d),
      (l[28] = T),
      (l[29] = b),
      (l[30] = F);
  else F = l[30];
  let h;
  if (l[31] !== H || l[32] !== A)
    (h = A && H && r(n, { dimColor: !0, children: ["  ", H, Fe.ellipsis] })),
      (l[31] = H),
      (l[32] = A),
      (l[33] = h);
  else h = l[33];
  let Y;
  if (l[34] !== F || l[35] !== h)
    (Y = r(ee, { compact: !0, children: [F, h] })), (l[34] = F), (l[35] = h), (l[36] = Y);
  else Y = l[36];
  return Y;
}
V();
function ue() {
  let o = He(i5().working, Zlr);
  return oe(() => dfe(o) ?? "", [o]);
}
function Ko(b) {
  return b.isBriefOnly;
}
function Jo(F) {
  return F.viewingAgentTaskId;
}
function Qo(B) {
  return B.settings.prefersReducedMotion;
}
var ae = "\u2026";
function mps(o) {
  let y = v(25),
    {
      mode: i,
      overrideMessage: c,
      workerWait: a,
      overrideColor: m,
      overrideShimmerColor: p,
      isCompacting: u,
      isResponseHeld: x,
      compactingHintText: k,
      compactingStartTime: f,
      turnEffort: l,
      turnModel: B,
      sentEffort: I,
      retryStatus: M,
      outputLimitRecovery: A,
      defaultVerb: w,
    } = X1n(o.agentId),
    N = c ?? (a === "slow" ? eki : null),
    q = Q(Ko),
    j = Q(Jo),
    z = s.CLAUDE_CODE_BRIEF,
    W,
    E;
  if (y[0] !== w || y[1] !== i || y[2] !== N || y[3] !== o.agentId)
    (W = () => ({
      requestId: o.agentId ?? "main",
      props: { word: w, message: N, suffix: ae, mode: i },
    })),
      (E = [o.agentId, w, N, i]),
      (y[0] = w),
      (y[1] = i),
      (y[2] = N),
      (y[3] = o.agentId),
      (y[4] = W),
      (y[5] = E);
  else (W = y[4]), (E = y[5]);
  let H = za.useRenderInput("Spinner", W, E),
    L;
  if (y[6] !== q || y[7] !== j)
    (L = tle() && (z || S("tengu_kairos_brief", !1)) && q && !j),
      (y[6] = q),
      (y[7] = j),
      (y[8] = L);
  else L = y[8];
  let t = L,
    d;
  if (
    y[9] !== t ||
    y[10] !== k ||
    y[11] !== f ||
    y[12] !== u ||
    y[13] !== x ||
    y[14] !== i ||
    y[15] !== A ||
    y[16] !== m ||
    y[17] !== p ||
    y[18] !== o ||
    y[19] !== M ||
    y[20] !== I ||
    y[21] !== l ||
    y[22] !== B ||
    y[23] !== a
  )
    (d = (T) =>
      t
        ? e(kt, { mode: i, overrideMessage: T.props.message })
        : e(Tt, {
            ...o,
            mode: i,
            overrideMessage: T.props.message,
            overrideColor: m,
            overrideShimmerColor: p,
            isCompacting: u,
            isResponseHeld: x || a !== null,
            compactingHintText: k,
            compactingStartTime: f,
            turnEffort: l,
            turnModel: B,
            sentEffort: I,
            retryStatus: M,
            outputLimitRecovery: A,
            defaultVerb: T.props.word,
            suffix: T.props.suffix ?? ae,
          })),
      (y[9] = t),
      (y[10] = k),
      (y[11] = f),
      (y[12] = u),
      (y[13] = x),
      (y[14] = i),
      (y[15] = A),
      (y[16] = m),
      (y[17] = p),
      (y[18] = o),
      (y[19] = M),
      (y[20] = I),
      (y[21] = l),
      (y[22] = B),
      (y[23] = a),
      (y[24] = d);
  else d = y[24];
  return za.useRenderHook(H, d);
}
function Tt({
  mode: o,
  loadingStartTimeRef: i,
  totalPausedMsRef: c,
  pauseStartTimeRef: a,
  responseLengthRef: m,
  overrideColor: p,
  overrideShimmerColor: u,
  overrideMessage: x,
  isCompacting: k,
  isResponseHeld: f,
  compactingHintText: l,
  compactingStartTime: B,
  spinnerSuffix: I,
  verbose: M,
  hasActiveTools: A = !1,
  toolWindowStartedAt: w = null,
  afterReplyText: N = !1,
  turnEffort: q,
  turnModel: j,
  sentEffort: z,
  retryStatus: y,
  outputLimitRecovery: W,
  defaultVerb: E,
  suffix: H,
  agentId: L,
}) {
  let t = oh(),
    d = et(),
    T = n5(t.prefersReducedMotion) || d,
    b = Q((C) => C.spinnerTip),
    F = Q((C) => C.spinnerTipLabel),
    h = He(Eal),
    Y = Q((C) => C.briefTranscript),
    te = Q((C) => C.expandedView) === "tasks",
    le = Ke(),
    X = ZD(M) ? LQe : 0,
    Ve = Math.max(1, le.columns - X),
    ne = HQe(),
    wt = mZa(o),
    ye = L === void 0 || L === at(),
    we = ye ? ne?.find((C) => C.status !== "pending" && C.status !== "completed") : void 0,
    J = ye ? Xo(ne) : void 0,
    Ct = ue(),
    je = we
      ? [we.activeForm, we.subject].map((C) => C?.replace(/\s+/g, " ").trim()).find(Boolean)
      : void 0,
    Ce = x ?? (je === void 0 ? void 0 : LXr(je, Ve)) ?? (E || Ct),
    Rt = H === ae && Cln.test(Ce) ? Ce : Ce + H;
  D(() => {
    let C = "spinner-" + o;
    return (
      e5.startCLIActivity(C),
      () => {
        e5.endCLIActivity(C);
      }
    );
  }, [o]);
  let St = xb(),
    Mt = ROn(j ?? ht(), St, q ?? void 0, z ?? void 0),
    Et =
      a.current !== null ? a.current - i.current - c.current : Date.now() - i.current - c.current,
    vt = "claude",
    Bt = "claudeShimmer",
    At = p ?? vt,
    It = u ?? Bt,
    _t = S("tengu_shining_fractals", !1),
    Lt = !1,
    Pt = t.spinnerTipsEnabled !== !1 && !h && Et > 30000 && !_e().btwUseCount,
    me = Lt
      ? b
      : lVt()
        ? b
        : Pt && !J
          ? "Use /btw to ask a side question without interrupting Claude"
          : b,
    De = me === b && F ? F : "Tip",
    Re = J
      ? `Next: ${J.subject.replace(/\s+/g, " ").trim()}`
      : b === Fpr && Y
        ? mal
        : me
          ? `${De}: ${me}`
          : void 0,
    Se = N && !A && (o === "responding" || o === "tool-use"),
    [We, Nt] = _(Se);
  if (We && !Se) Nt(!1);
  let Vt = Se && (We || o === "tool-use"),
    Me;
  if (y?.kind === "retrying") {
    let C = y.error.status === 529 || y.error.formatted.toLowerCase().includes("overload"),
      jt = y.attempt >= Math.min(3, y.maxRetries);
    if (C && jt) Me = qIs().trim();
  }
  return r(g, {
    flexDirection: "column",
    width: "100%",
    alignItems: "flex-start",
    paddingLeft: X,
    children: [
      e(hZa, {
        mode: o,
        reducedMotion: T,
        hasActiveTools: A,
        toolWindowStartedAt: w,
        responseLengthRef: m,
        message: Rt,
        messageColor: At,
        shimmerColor: It,
        overrideColor: p,
        loadingStartTimeRef: i,
        totalPausedMsRef: c,
        pauseStartTimeRef: a,
        spinnerSuffix: I,
        verbose: M,
        columns: Ve,
        thinkingStatus: wt,
        effortSuffix: Mt,
        isCompacting: k,
        compactingStartTime: B,
        isResponseHeld: f,
        showToolCallTimer: _t,
        retryStatus: y,
        outputLimitRecovery: W,
        agentId: L,
      }),
      ye && te && ne && ne.length > 0
        ? e(Di, { children: e(no, { children: e(pe, { tasks: ne }) }) })
        : k && l
          ? e(Di, { children: e(no, { children: e(n, { dimColor: !0, children: l }) }) })
          : y
            ? Me
              ? e(Di, { children: e(no, { children: e(n, { dimColor: !0, children: Me }) }) })
              : null
            : Re && !Vt
              ? e(Di, {
                  children: e(no, {
                    children:
                      !J && me === $pr
                        ? r(g, {
                            flexDirection: "row",
                            flexWrap: "wrap",
                            children: [
                              r(n, { dimColor: !0, children: [De, ": ", gal, " \xB7", " "] }),
                              e(g, {
                                flexShrink: 0,
                                children: e(Y1n, { command: yal, args: _al, color: "suggestion" }),
                              }),
                            ],
                          })
                        : e(n, {
                            dimColor: !0,
                            wrap: J ? "truncate-end" : "wrap",
                            children: J ? Re : e(Ro, { children: Re }),
                          }),
                  }),
                })
              : null,
    ],
  });
}
var K = 2,
  ce = 3,
  Fo = 12,
  Yo = 1;
function be(o, i, c) {
  let a = i > 0 ? `${i} in background` : "",
    m = o - K - ce,
    p = m - (a ? 1 + ie(a) : 0);
  if (a && p < (c ? Fo : Yo)) return { labelBudget: m, rightText: "" };
  return { labelBudget: p, rightText: a };
}
function kt({ mode: o, overrideMessage: i }) {
  let c = oh(),
    a = et(),
    m = n5(c.prefersReducedMotion) || a,
    p = ue(),
    u = Q((t) => t.remoteConnectionStatus);
  D(() => {
    let t = "spinner-" + o;
    return (
      e5.startCLIActivity(t),
      () => {
        e5.endCLIActivity(t);
      }
    );
  }, [o]);
  let [, x] = ku(m ? null : 120),
    k = Q((t) => U(Object.values(t.tasks), p_) + t.remoteBackgroundTasks.length),
    f = u === "reconnecting" || u === "disconnected",
    { columns: l } = Ke(),
    { labelBudget: B, rightText: I } = be(l, k, f),
    M = Ot(i ?? p, B),
    A = Ot(u === "reconnecting" ? "Reconnecting" : "Disconnected", B),
    w = f ? A : M,
    N = Math.floor(x / 300) % 3,
    q = m ? (Cln.test(w) ? "   " : "\u2026  ") : ".".repeat(N + 1).padEnd(3),
    j = oe(() => ie(M), [M]),
    z = m || f ? -100 : zvi(Math.floor(x / Gvi), j),
    { before: y, shimmer: W, after: E } = zjn(M, z),
    H = (f ? ie(A) : j) + ce,
    L = Math.max(1, l - K - H - ie(I));
  return r(g, {
    flexDirection: "row",
    width: "100%",
    marginTop: 1,
    paddingLeft: K,
    children: [
      f
        ? e(n, { color: "error", children: A + q })
        : r(de, {
            children: [
              y ? e(n, { dimColor: !0, children: y }) : null,
              W ? e(n, { children: W }) : null,
              E ? e(n, { dimColor: !0, children: E }) : null,
              e(n, { dimColor: !0, children: q }),
            ],
          }),
      I
        ? r(de, {
            children: [e(n, { children: " ".repeat(L) }), e(n, { dimColor: !0, children: I })],
          })
        : null,
    ],
  });
}
function Jbi() {
  let o = Q((l) => l.remoteConnectionStatus),
    i = Q((l) => U(Object.values(l.tasks), p_) + l.remoteBackgroundTasks.length),
    { columns: c } = Ke(),
    a = o === "reconnecting" || o === "disconnected",
    { labelBudget: m, rightText: p } = be(c, i, a),
    u = o === "reconnecting" ? 1 : 0,
    x = Ot(o === "reconnecting" ? "Reconnecting" : "Disconnected", m + ce - u),
    k = !a ? "" : o === "reconnecting" && !x.endsWith("\u2026") ? x + "\u2026" : x;
  if (!k && !p) return e(g, { height: 2 });
  let f = Math.max(1, c - K - ie(k) - ie(p));
  return e(g, {
    marginTop: 1,
    paddingLeft: K,
    children: r(n, {
      children: [
        k ? e(n, { color: "error", children: k }) : null,
        p ? r(de, { children: [" ".repeat(f), e(n, { dimColor: !0, children: p })] }) : null,
      ],
    }),
  });
}
function DQe() {
  let m = v(9),
    o = et(),
    i = n5(ra(Qo)) || o,
    [c, a] = ku(i ? null : 120);
  if (i) {
    let p;
    if (m[0] === R) (p = e(n, { color: "text", children: "\u25CF" })), (m[0] = p);
    else p = m[0];
    let u;
    if (m[1] !== c)
      (u = e(g, { ref: c, "aria-hidden": !0, flexWrap: "wrap", height: 1, width: 2, children: p })),
        (m[1] = c),
        (m[2] = u);
    else u = m[2];
    return u;
  }
  let p;
  if (m[3] === R) (p = lpt()), (m[3] = p);
  else p = m[3];
  let x = p,
    k = Math.floor(a / 120) % x.length;
  const u = x[k];
  let f;
  if (m[4] !== u) (f = e(n, { color: "text", children: u })), (m[4] = u), (m[5] = f);
  else f = m[5];
  let l;
  if (m[6] !== c || m[7] !== f)
    (l = e(g, { ref: c, "aria-hidden": !0, flexWrap: "wrap", height: 1, width: 2, children: f })),
      (m[6] = c),
      (m[7] = f),
      (m[8] = l);
  else l = m[8];
  return l;
}
function pZa({ entries: o, responseLength: i, event: c }) {
  if (c.type === "start") return (o.push({ id: c.id }), i);
  let a = c.id != null ? o.find((m) => m.id === c.id) : o.findLast((m) => m.id == null);
  if (!a) return i;
  if (c.type === "content_block_start")
    return (
      (a.thinkingTokenEstimate = 0),
      (a.thinkingBlockBaseline = i),
      (a.sawEstimatedTokensThisBlock = !1),
      i
    );
  if (c.type === "thinking_progress") {
    if (
      ((a.sawEstimatedTokensThisBlock = !0),
      (a.thinkingTokenEstimate = (a.thinkingTokenEstimate ?? 0) + c.estimatedTokensDelta),
      a.outputTokens == null && c.id == null)
    )
      return Math.max(i, (a.thinkingBlockBaseline ?? 0) + a.thinkingTokenEstimate * 4);
    return i;
  }
  if (c.type === "thinking_signature") {
    if (c.chars > 0 && a.outputTokens == null) {
      if (a.sawEstimatedTokensThisBlock)
        return (
          (a.thinkingTokenEstimate = Math.max(
            a.thinkingTokenEstimate ?? 0,
            Math.ceil(c.chars / 4),
          )),
          Math.max(i, (a.thinkingBlockBaseline ?? 0) + a.thinkingTokenEstimate * 4)
        );
      return i + c.chars;
    }
    return i;
  }
  return ((a.outputTokens = c.outputTokens), c.id == null ? Math.max(i, c.outputTokens * 4) : i);
}
function Xo(o) {
  if (!o) return;
  let i = o.filter((a) => a.status === "pending");
  if (i.length === 0) return;
  let c = new Set(o.filter((a) => a.status !== "completed").map((a) => a.id));
  return i.find((a) => !a.blockedBy.some((m) => c.has(m))) ?? i[0];
}
export { fps, pps, mps, Jbi, DQe, pZa };
