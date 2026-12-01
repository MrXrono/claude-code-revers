// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { Ze, H, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Qo, Lw, Oa } from "/$bunfs/root/chunk-8e8ebty4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { CF } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { It, mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Xe, eN } from "/$bunfs/root/chunk-e02svrb3.js";
import { Dy, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { uTe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { gl, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Ai, eo, et, Vc, VSo, co, g, n, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bh } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { tF, Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { dw, t9o } from "/$bunfs/root/chunk-1fvrae1a.js";
import { o_t } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { eSe, gC, wP } from "/$bunfs/root/chunk-160tnk30.js";
import { DM } from "/$bunfs/root/chunk-cfbf51xx.js";
import { Qjs, c9t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { zrn } from "/$bunfs/root/chunk-vcyzgfr4.js";
import { dNo } from "/$bunfs/root/chunk-fasvk0an.js";
import { Pqe } from "/$bunfs/root/chunk-kt20jpw6.js";
import {
  B6t,
  AMt,
  xje,
  U6n,
  cDr,
  ste,
  Gy,
  nRe,
  jwe,
  wFs,
  RYn,
  lbn,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { ob } from "/$bunfs/root/chunk-3jjndvwz.js";
import { gw, D_ } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { XH } from "/$bunfs/root/chunk-97awp16b.js";
import { CA } from "/$bunfs/root/chunk-s334373v.js";
import { bQe, kQe } from "/$bunfs/root/chunk-wewh05hv.js";
import { Drr, zgi, Ezt } from "/$bunfs/root/chunk-sq44wxpj.js";
import { zm } from "/$bunfs/root/chunk-4tvs6ja8.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { oAe } from "/$bunfs/root/chunk-egkgwmew.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { Fs } from "/$bunfs/root/chunk-nyxc7e5v.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _Wn, Afn } from "/$bunfs/root/chunk-g7yyz4cj.js";
import { jqt } from "/$bunfs/root/chunk-3x3c8n39.js";
import { be, nbe, D, Or, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { basename as mo } from "path";
V();
function Fn(a, p) {
  if (a === "") return { matches: p };
  let f = a
      .trim()
      .replace(/\/?([?#].*)?$/, "")
      .split("/")
      .at(-1),
    u = p.find(({ pastedIds: h }) => h.some((L) => L === f));
  if (u) return { matches: [u], pastedMatch: u };
  let m = a.toLowerCase();
  return { matches: p.filter(({ searchableText: h }) => h.toLowerCase().includes(m)) };
}
function Bn(a, p, { matches: f, pastedMatch: u }, m) {
  if (u) return [m(u)];
  if (f.length === 0) return a;
  let h = new Set(p),
    L = a.findLastIndex((C) => [C, ...(C.children ?? [])].some(({ value: G }) => h.has(G.log))) + 1,
    T = a.slice(0, L),
    k = Map.groupBy(f, ({ lastActive: C }) => T.findIndex(({ value: G }) => G.log.modified < C));
  return [
    ...T.flatMap((C, G) => [...(k.get(G) ?? []).map(m), C]),
    ...(k.get(-1) ?? []).map(m),
    ...a.slice(L),
  ];
}
function An(a, p, f) {
  let { id: u, title: m, badge: h = "", details: L } = a;
  return {
    id: `other:${u}`,
    value: { otherSession: a },
    label: Ot(mr(m), p - ie(h)) + h,
    description: Ot(mr(L), f),
  };
}
function Wn(a) {
  return "log" in a.value;
}
V();
function Hn({ log: a, onExit: p, onSelect: f }) {
  let [u, m] = _(null),
    { storageV5: h } = Xe();
  D(() => {
    if ((m(null), nRe(a))) jwe(a, { storageV5: h }).then(m);
  }, [a, h]);
  let L = nRe(a) && u === null,
    T = u ?? a,
    k = oe(() => AMt(xje(U6n(T.messages)), { site: "preview" }), [T.messages]),
    C = Gy(T) || "",
    G = CA();
  Gn("confirm:no", p, { context: "Confirmation" }),
    Gn(
      "confirm:yes",
      () => {
        f(u ?? a);
      },
      { context: "Confirmation" },
    );
  let Q = Ai(),
    J = gl(),
    N = Q && !J && !s.CLAUDE_CODE_DISABLE_VIRTUAL_SCROLL,
    [P] = _(() => new Ezt()),
    K = Drr();
  if (L)
    return r(g, {
      flexDirection: "column",
      padding: 1,
      children: [
        e(Ht, { message: "Loading session\u2026" }),
        e(n, {
          dimColor: !0,
          children: e(ft, {
            children: e(pi, {
              action: "confirm:no",
              context: "Confirmation",
              fallback: "Esc",
              description: "go back",
            }),
          }),
        }),
      ],
    });
  let M = r(de, {
    children: [
      e(bQe, { latchAnnouncementSlot: !1 }),
      e(kQe, {
        source: { kind: "static", messages: k, conversationId: C },
        tools: G,
        commands: [],
        screen: "transcript",
        history: N ? void 0 : "all",
        scrollViewport: N ? P : void 0,
      }),
    ],
  });
  return r(ee, {
    compact: !0,
    children: [
      N
        ? e(g, {
            flexDirection: "column",
            onWheel: (F) => {
              let S = P.handle;
              if (!S) return;
              if (F.deltaY < 0) zgi(S, K(-1, performance.now()).rows, !1);
              else S.scrollBy(K(1, performance.now()).rows);
              F.preventDefault();
            },
            children: e(ud, {
              onKeyDown: (F) => {
                let S = P.handle;
                if (!S) return;
                let Se = S.getViewportHeight(),
                  ve = Math.max(1, Math.floor(Se / 2)),
                  se = S.getScrollTop() + S.getPendingDelta(),
                  Te = Math.max(0, S.getScrollHeight() - Se),
                  Re = new Map([
                    ["up", se - 1],
                    ["down", se + 1],
                    ["pageup", se - ve],
                    ["pagedown", se + ve],
                    ["home", 0],
                    ["end", Te],
                  ]).get(F.key);
                if (Re !== void 0) S.scrollTo(Math.min(Re, Te)), F.preventDefault();
              },
              children: e(XH, {
                ref: P.attach,
                flexDirection: "column",
                flexGrow: 1,
                stickyScroll: !0,
                children: M,
              }),
            }),
          })
        : M,
      r(g, {
        flexShrink: 0,
        flexDirection: "column",
        borderTopDimColor: !0,
        borderBottom: !1,
        borderLeft: !1,
        borderRight: !1,
        borderStyle: "single",
        paddingLeft: 2,
        children: [
          r(n, {
            children: [
              dw(T.modified),
              " \xB7",
              " ",
              T.messageCount,
              " messages",
              T.gitBranch ? ` \xB7 ${T.gitBranch}` : "",
            ],
          }),
          e(n, {
            dimColor: !0,
            children: r(ft, {
              children: [
                N && e(Ae, { chord: ["up", "down"], action: "scroll" }),
                e(Ae, { chord: "enter", action: "resume" }),
                e(pi, {
                  action: "confirm:no",
                  context: "Confirmation",
                  fallback: "Esc",
                  description: "go back",
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
V();
function fr(Fe) {
  let Ve = "";
  if (Fe.hasChildren) Ve = Fe.isExpanded ? "\u25BC " : "\u25B6 ";
  else if (Fe.depth > 0) Ve = "  \u25B8 ";
  return Ve + Fe.node.label;
}
function on(a) {
  let S = v(46),
    {
      nodes: p,
      onSelect: f,
      onCancel: u,
      onFocus: m,
      focusNodeId: h,
      visibleOptionCount: L,
      layout: T,
      overflowHint: k,
      isDisabled: C,
      hidePromptWhileDisabled: G,
      hideIndexes: re,
      isNodeExpanded: Q,
      onExpand: J,
      onCollapse: N,
      onUpFromFirstItem: P,
    } = a,
    K = T === void 0 ? "expanded" : T,
    M = C === void 0 ? !1 : C,
    F = re === void 0 ? !1 : re,
    Se;
  if (S[0] === R) (Se = new Set()), (S[0] = Se);
  else Se = S[0];
  let [ve, se] = _(Se),
    Te = O(!1),
    Re = O(null),
    _e;
  if (S[1] !== ve || S[2] !== Q)
    (_e = (xe) => {
      if (Q) {
        return Q(xe);
      }
      return ve.has(xe);
    }),
      (S[1] = ve),
      (S[2] = Q),
      (S[3] = _e);
  else _e = S[3];
  let je = _e,
    Dt;
  if (S[4] !== je || S[5] !== p) {
    Dt = [];
    function _t(z, ae, Lo) {
      let Rt = !!z.children && z.children.length > 0;
      let le = je(z.id);
      if (
        (Dt.push({ node: z, depth: ae, isExpanded: le, hasChildren: Rt, parentId: Lo }),
        Rt && le && z.children)
      ) {
        for (const dn of z.children) _t(dn, ae + 1, z.id);
      }
    }
    for (const Pt of p) _t(Pt, 0);
    (S[4] = je), (S[5] = p), (S[6] = Dt);
  } else Dt = S[6];
  let Y = Dt,
    ln = fr,
    ye;
  if (S[7] !== Y)
    (ye = Y.map((Ue) => ({
      label: ln(Ue),
      description: Ue.node.description,
      dimDescription: Ue.node.dimDescription ?? !0,
      value: Ue.node.id,
    }))),
      (S[7] = Y),
      (S[8] = ye);
  else ye = S[8];
  let ce = ye,
    Mt;
  if (S[9] !== Y) {
    let Ee = new Map();
    Mt = (Y.forEach((kt) => Ee.set(kt.node.id, kt.node)), Ee);
    (S[9] = Y), (S[10] = Mt);
  } else Mt = S[10];
  let X = Mt,
    Ft;
  if (S[11] !== Y) (Ft = (cn) => Y.find((un) => un.node.id === cn)), (S[11] = Y), (S[12] = Ft);
  else Ft = S[12];
  let ue = Ft,
    Bt;
  if (S[13] !== ue || S[14] !== N || S[15] !== J)
    (Bt = (Ie, fn) => {
      let it = ue(Ie);
      if (!it || !it.hasChildren) {
        return;
      }
      if (fn) {
        if (J) J(Ie);
        else se((At) => new Set(At).add(Ie));
      } else if (N) N(Ie);
      else
        se((pn) => {
          let fe = new Set(pn);
          return (fe.delete(Ie), fe);
        });
    }),
      (S[13] = ue),
      (S[14] = N),
      (S[15] = J),
      (S[16] = Bt);
  else Bt = S[16];
  let te = Bt,
    pe;
  if (S[17] !== ue || S[18] !== h || S[19] !== M || S[20] !== X || S[21] !== m || S[22] !== te)
    (pe = (Oe) => {
      if (!h || M) {
        return;
      }
      let me = ue(h);
      if (!me) {
        return;
      }
      if (Oe.key === "right" && me.hasChildren) Oe.preventDefault(), te(h, !0);
      else if (Oe.key === "left") {
        if (me.hasChildren && me.isExpanded) Oe.preventDefault(), te(h, !1);
        else if (me.parentId !== void 0) {
          if ((Oe.preventDefault(), (Te.current = !0), te(me.parentId, !1), m)) {
            let q = X.get(me.parentId);
            if (q) m(q);
          }
        }
      }
    }),
      (S[17] = ue),
      (S[18] = h),
      (S[19] = M),
      (S[20] = X),
      (S[21] = m),
      (S[22] = te),
      (S[23] = pe);
  else pe = S[23];
  let we = pe,
    at;
  if (S[24] !== X || S[25] !== f)
    (at = (Wt) => {
      let dt = X.get(Wt);
      if (!dt) {
        return;
      }
      f(dt);
    }),
      (S[24] = X),
      (S[25] = f),
      (S[26] = at);
  else at = S[26];
  let Ce = at,
    Me;
  if (S[27] !== X || S[28] !== m)
    (Me = (lt) => {
      if (Te.current) {
        Te.current = !1;
        return;
      }
      if (Re.current === lt) {
        return;
      }
      if (((Re.current = lt), m)) {
        let $t = X.get(lt);
        if ($t) m($t);
      }
    }),
      (S[27] = X),
      (S[28] = m),
      (S[29] = Me);
  else Me = S[29];
  let ct = Me,
    W;
  if (
    S[30] !== h ||
    S[31] !== Ce ||
    S[32] !== ct ||
    S[33] !== F ||
    S[34] !== G ||
    S[35] !== M ||
    S[36] !== K ||
    S[37] !== u ||
    S[38] !== P ||
    S[39] !== ce ||
    S[40] !== k ||
    S[41] !== L
  )
    (W = e(yt, {
      options: ce,
      onChange: Ce,
      onFocus: ct,
      onCancel: u,
      defaultFocusValue: h,
      visibleOptionCount: L,
      layout: K,
      overflowHint: k,
      isDisabled: M,
      showsFocusWhileDisabled: !0,
      hidePromptWhileDisabled: G,
      hideIndexes: F,
      onUpFromFirstItem: P,
    })),
      (S[30] = h),
      (S[31] = Ce),
      (S[32] = ct),
      (S[33] = F),
      (S[34] = G),
      (S[35] = M),
      (S[36] = K),
      (S[37] = u),
      (S[38] = P),
      (S[39] = ce),
      (S[40] = k),
      (S[41] = L),
      (S[42] = W);
  else W = S[42];
  let I;
  if (S[43] !== we || S[44] !== W)
    (I = e(g, { tabIndex: 0, autoFocus: !0, onKeyDown: we, children: W })),
      (S[43] = we),
      (S[44] = W),
      (S[45] = I);
  else I = S[45];
  return I;
}
var pr = [];
function hr(a, p) {
  let f = a.replace(/\s+/g, " ").trim();
  return Ot(f, p);
}
var gr = 2,
  Sr = 4,
  xr = 2000,
  ho = 1000,
  go = 50000,
  yr = 0.3;
var br = { format: { modCase: "title", charCase: "upper" } },
  wr = 60000,
  Lr = 50,
  vr = 5,
  Tr = 700,
  Er = 50;
function So({ before: a, match: p, after: f }, u) {
  return Pe.dim(a) + u(p) + Pe.dim(f);
}
function Ir(a) {
  return a.replace(new RegExp(Qjs.source + '[^,\\s"]*', "g"), (p) => {
    let f = c9t(p);
    return f ? `PR #${f.prNumber} ${f.prRepository}` : p;
  });
}
function Nr(a, p, f) {
  let u = a.toLowerCase().indexOf(p.toLowerCase());
  if (u === -1) return null;
  let m = u + p.length,
    h = Math.max(0, u - f),
    L = Math.min(a.length, m + f),
    T = a.slice(h, u),
    k = a.slice(u, m),
    C = a.slice(m, L);
  return {
    before: (h > 0 ? "\u2026" : "") + T.replace(/\s+/g, " ").trimStart(),
    match: k.trim(),
    after: C.replace(/\s+/g, " ").trimEnd() + (L < a.length ? "\u2026" : ""),
  };
}
function rn(a, p, f) {
  let { isGroupHeader: u = !1, isChild: m = !1, forkCount: h = 0 } = f || {},
    L = u && h > 0 ? gr : m ? Sr : 0,
    T = u && h > 0 ? ` (+${h} other ${h === 1 ? "session" : "sessions"})` : "",
    k = a.isSidechain ? " (sidechain)" : "",
    C = a.artifactCount !== void 0 && a.artifactCount > 0 ? `  ${Dy} ${a.artifactCount}` : "",
    G = p - L - k.length - T.length - ie(C);
  return `${hr(oAe(a), G)}${k}${T}${C}`;
}
function sn(a, p) {
  let { isChild: f = !1, showProjectPath: u = !1, isArchived: m = !1 } = p || {},
    h = f ? "    " : "",
    L = t9o({ ...a, isArchived: m }),
    T = u && a.projectPath ? ` \xB7 ${a.projectPath}` : "";
  return h + L + T;
}
async function Dr(a, p, f, u) {
  try {
    return (await ps("session_archive", () => dNo(a, p, { archived: f, by: "cli" }, u)), !0);
  } catch (m) {
    return (t(`session archive: ${d(m)}`, { level: "error" }), !1);
  }
}
function Rr(a) {
  return (
    t(`session rename: ${d(a)}`, { level: "error" }), "Couldn't rename the session. Try again."
  );
}
function dyo({
  logs: a,
  otherSessions: p,
  listsConversations: f = !0,
  title: u = "Resume session",
  maxHeight: m = 1 / 0,
  forceWidth: h,
  onCancel: L,
  onSelect: T,
  onLogsChanged: k,
  onLoadMore: C,
  hasMore: G = !1,
  initialSearchQuery: re,
  isLoading: Q = !1,
  reloadGeneration: J = 0,
  showAllProjects: N = !1,
  onToggleAllProjects: P,
  currentSessionId: K,
  canArchive: M = !1,
  footerNote: F,
}) {
  let { storageV5: S } = Xe(),
    Se = gs(Ke()),
    ve = gl(),
    se = O(null),
    Te = Ko(() => _r(se.current)),
    Re = h === void 0 ? Se.columns : h,
    _e = p?.rows ?? pr,
    xe = a.length === 0 && _e.length === 0,
    je = $d(L),
    Dt = !1,
    z = ob(!1),
    ae = br,
    Lo = "show all projects",
    Rt = sh(),
    le = eo(),
    dn = et(),
    _t = !1,
    Pt = eN(),
    Y = oe(() => (o) => o_t(o, Pt.warning), [Pt.warning]),
    ln = oe(() => (F === void 0 ? 0 : ie(F.join(" \xB7 "))), [F]),
    [ye, Ue] = _(null),
    [ce, Mt] = _(!0),
    [Ee, kt] = _(!1),
    [X, Ft] = _(!1),
    [cn, un] = _(null),
    [ue, Bt] = _(null),
    [Ie, fn] = _([]),
    [it, At] = _(!1),
    pn = DM(),
    [fe] = _(() => pn.originalCwd),
    [te, pe] = _(""),
    [Oe, me] = _(),
    [q, we] = _(),
    at = O(-1 / 0),
    [Wt, dt] = _(new Set()),
    [Ce, Me] = _(null),
    [lt, $t] = _(1),
    [ct, W] = _(re ? "search" : "list"),
    I = q ? "rename" : ct,
    [Fe, Ve] = _(null),
    [ut, vo] = _(!1),
    [jt, mn] = _(() => new Map()),
    hn = O(Promise.resolve()),
    Ut = O(0),
    [gn, pt] = _(null),
    {
      query: he,
      setQuery: Kt,
      cursorOffset: To,
      handleKeyDown: Eo,
      handlePaste: Io,
    } = gC({
      isActive: I === "search",
      onExit: () => {
        W("list"), l("tengu_session_search_toggled", { enabled: !1 });
      },
      onExitUp: () => {
        W("list"), l("tengu_session_search_toggled", { enabled: !1 });
      },
      passthroughCtrlKeys: xe ? ["n", "a"] : ["n"],
      initialQuery: re || "",
    }),
    mt = Ir(he),
    Ge = nbe(mt),
    [Le, Sn] = _("");
  D(() => {
    if (!Ge) {
      Sn("");
      return;
    }
    return le.setTimeout(() => Sn(Ge), 300);
  }, [Ge, le]);
  let [Qe, Vt] = _(null),
    xn = !1;
  D(() => {
    if (!f) return;
    Bh().then((c) => Ue(c));
    let o = Date.now();
    zrn(fe)
      .then(async (c) => (c.length, c))
      .then((c) => {
        l("tengu_worktree_detection", {
          duration_ms: Date.now() - o,
          worktree_count: c.length,
          success: !0,
        }),
          Ft(c.length > 1),
          fn(c),
          un(c[0] ?? null),
          Bt(Afn(fe, c) ?? null),
          At(!0);
      })
      .catch(() => {
        l("tengu_worktree_detection", {
          duration_ms: Date.now() - o,
          worktree_count: 0,
          success: !1,
        }),
          At(!0);
      });
  }, [fe, f]);
  let yn = oe(() => null, [a, !1]),
    ze = oe(() => {
      let o = a.filter((c) => {
        let y = Gy(c);
        if (K && y === K) return !0;
        if (c.customTitle ?? c.aiTitle) return !0;
        if (cDr(c.messages)) return !0;
        if (c.firstPrompt || c.customTitle || c.aiTitle) return !0;
        return !1;
      });
      if (!ce && ye) o = o.filter((c) => c.gitBranch === ye);
      if (X && !Ee && !N) {
        let c = ue ?? fe,
          y = new Map();
        o = o.filter((x) => {
          if (x.isAlias) return !0;
          let U = x.projectPath ?? x.listedUnder;
          if (U === void 0) return !1;
          let w = y.get(U);
          if (w === void 0) {
            let ne = Afn(U, Ie);
            (w = ne === void 0 ? _Wn(U, c) : ne === c), y.set(U, w);
          }
          return w;
        });
      }
      return o;
    }, [a, K, ce, ye, X, Ee, N, fe, ue, Ie]),
    ge = oe(() => new Set(M ? ze.filter((o) => jt.get(o) ?? o.archived) : []), [ze, M, jt]),
    qe = oe(() => (ut ? ze : ze.filter((o) => !ge.has(o))), [ze, ge, ut]),
    [Gt] = _(() => new WeakMap()),
    ht = oe(() => {
      if (!mt) return qe;
      let o = mt.toLowerCase();
      return qe.filter((c) => {
        let y = Gt.get(c);
        if (y === void 0)
          (y = [
            oAe(c),
            c.gitBranch || "",
            c.tag || "",
            c.prNumber ? `pr #${c.prNumber} ${c.prRepository || ""}` : "",
          ].map((x) => x.toLowerCase())),
            Gt.set(c, y);
        return y.some((x) => x.includes(o));
      });
    }, [qe, mt, Gt]);
  D(() => {
    Vt(null);
    return;
  }, [Le, Ge, yn, !1, le]);
  let { filteredLogs: Ye, snippets: gt } = oe(() => {
      let o = new Map(),
        c = ht;
      if (Qe && Le && Qe.query === Le) {
        for (let w of Qe.results)
          if (w.searchableText) {
            let ne = Nr(w.searchableText, Le, Lr);
            if (ne) o.set(w.log, ne);
          }
        let y = new Set(c.map((w) => w.messages[0]?.uuid)),
          x = new Set(qe),
          U = Qe.results.map((w) => w.log).filter((w) => !y.has(w.messages[0]?.uuid) && x.has(w));
        c = [...c, ...U];
      }
      return { filteredLogs: c, snippets: o };
    }, [ht, Qe, Le, qe]),
    St = Re - 2 * gw,
    Je = Math.max(30, St - 4),
    Be = oe(() => {
      let o = Ar(Ye);
      return Array.from(o.entries()).map(([c, y]) => {
        let x = y[0],
          U = gt.get(x),
          w = U ? So(U, Y) : null;
        if (y.length === 1) {
          let A = sn(x, { showProjectPath: N, isArchived: ge.has(x) });
          return {
            id: `log:${c}:0`,
            value: { log: x },
            label: rn(x, Je),
            description: w
              ? `${A}
  ${w}`
              : A,
            dimDescription: !0,
          };
        }
        let ne = y.length - 1,
          $e = y.slice(1).map((A, jo) => {
            let Pn = gt.get(A),
              Mn = Pn ? So(Pn, Y) : null,
              kn = sn(A, { isChild: !0, showProjectPath: N, isArchived: ge.has(A) });
            return {
              id: `log:${c}:${jo + 1}`,
              value: { log: A },
              label: rn(A, Je, { isChild: !0 }),
              description: Mn
                ? `${kn}
      ${Mn}`
                : kn,
              dimDescription: !0,
            };
          }),
          Tt = sn(x, { showProjectPath: N, isArchived: ge.has(x) });
        return {
          id: `group:${c}`,
          value: { log: x },
          label: rn(x, Je, { isGroupHeader: !0, forkCount: ne }),
          description: w
            ? `${Tt}
  ${w}`
            : Tt,
          dimDescription: !0,
          children: $e,
        };
      });
    }, [Ye, Je, N, gt, Y, ge]),
    Qt = M ? Be.flatMap((o) => [o, ...(o.children ?? [])]).find((o) => o.id === Ce?.id) : Ce,
    j = Qt?.value.log ?? null,
    Co = () => {
      if (!j) return "";
      let o = Gy(j);
      if (!o) return "";
      let c = Ye.filter((w) => Gy(w) === o);
      if (!(c.length > 1)) return "";
      let x = Wt.has(o);
      if (c.indexOf(j) > 0 || x) return e(Ae, { chord: "left", action: "collapse", ...z });
      return e(Ae, { chord: "right", action: "expand", ...z });
    },
    bn =
      ge.size > 0 &&
      e(Ae, { chord: "ctrl+s", action: ut ? "hide archived" : "show archived", ...ae }),
    No = async () => {
      let o = j ? Gy(j) : void 0;
      if (!j || !o) {
        W("list"), pe("");
        return;
      }
      if (te.trim()) {
        if ((await ste(o, te.trim(), j.fullPath, "user", S, "user"), k)) k();
      }
      W("list"), pe("");
    },
    xt = oe(() => Fn(he, _e), [he, _e]),
    [wn, Ln] = dn ? [tF, 1 / 0] : [Je, St - 2],
    bt = oe(() => Bn(Be, ht, xt, (o) => An(o, wn, Ln)), [Be, ht, xt, wn, Ln]),
    vn = Ce?.id ?? Oe,
    zt = xt.matches.length > 0,
    Tn = zt ? bt.findIndex((o) => [o, ...(o.children ?? [])].some(({ id: c }) => c === vn)) : -1,
    Xt = bt[Tn]?.value,
    wt = Xt && "otherSession" in Xt ? Xt.otherSession : void 0,
    Z = zt ? bt.length : Ye.length,
    tt = zt ? Math.max(1, Tn + 1) : lt,
    En = async () => {
      let o = at.current + Tr - le.now();
      if (o > 0) await new Promise((c) => le.setTimeout(c, o)), await En();
    },
    Do = async () => {
      if (!p || !q) return;
      let { session: o } = q,
        c = te.trim(),
        y = { session: o, isSaving: c !== "" };
      we(y);
      let x = c ? await p.onRename(o, c).catch(Rr) : void 0;
      await En();
      let U = x === void 0 ? void 0 : { session: o, error: x };
      we((w) => (w === y ? U : w));
    },
    Ro = (o) => {
      let { log: c } = o.value,
        { fullPath: y } = c,
        x = Gy(c);
      if (!x || y === void 0) return;
      let U = (A) => jt.get(A) ?? A.archived ?? !1,
        w = !U(c);
      mn((A) => new Map(A).set(c, w));
      let ne = Be.findIndex((A) => A.id === o.id),
        $e =
          w && !ut
            ? [...Be.slice(ne + 1), ...Be.slice(0, Math.max(ne, 0)).reverse()].find(
                (A) => !U(A.value.log),
              )
            : void 0;
      if ($e) Me($e);
      let Tt = Ut.current;
      hn.current = hn.current.then(async () => {
        if (await Dr(y, x, w, S)) return;
        if ((mn((A) => new Map(A).set(c, !w)), $e && Ut.current === Tt))
          Me((A) => (A?.id === $e.id ? o : A));
        pt(
          w
            ? "Couldn't archive the session. Try again."
            : "Couldn't unarchive the session. Try again.",
        );
      });
    },
    _o = () => {
      W("list"), Kt(""), l("tengu_session_search_toggled", { enabled: !1 });
    },
    Oo = () => {
      W("search"), l("tengu_session_search_toggled", { enabled: !0 });
    };
  D(() => {
    if (J === 0) return;
    Vt(null);
  }, [J]);
  let Po = (o) => {
    if ((Me(o), o.id !== Ce?.id)) pt(null);
    let c = Ye.findIndex((y) => Gy(y) === Gy(o.value.log));
    if (c >= 0) $t(c + 1);
  };
  Gn(
    "confirm:no",
    () => {
      we(void 0), W("list"), pe("");
    },
    { context: "Settings", isActive: I === "rename" },
  );
  let Mo = (o) => {
    if (Wn(o)) me(void 0), Po(o);
    else me(o.id), Me(null), pt(null);
  };
  function ko(o) {
    if ((Ut.current++, pt(null), I === "preview")) return;
    if (M && I !== "rename" && o.ctrl && o.key === "s") {
      o.preventDefault(), vo((c) => !c);
      return;
    }
    if (I === "rename");
    else if (I === "search") {
      if ((Eo(o), o.ctrl && o.key === "n")) o.preventDefault(), _o();
      else if (o.ctrl && o.key === "a" && P && xe)
        o.preventDefault(), P(), l("tengu_session_all_projects_toggled", { enabled: N });
    } else {
      if (Z === 0 && (o.key === "up" || o.key === "down" || o.key === "return")) {
        o.preventDefault(), W("search");
        return;
      }
      let c = o.key.toLowerCase(),
        y = eSe(o);
      if (o.ctrl && o.key === "a" && P)
        o.preventDefault(), P(), l("tengu_session_all_projects_toggled", { enabled: N });
      else if (o.ctrl && o.key === "b" && f) {
        o.preventDefault();
        let x = !ce;
        Mt(x), l("tengu_session_branch_filter_toggled", { enabled: !x });
      } else if (o.ctrl && o.key === "w" && X) {
        o.preventDefault();
        let x = !Ee;
        kt(x), l("tengu_session_worktree_filter_toggled", { enabled: !x });
      } else if (M && o.ctrl && o.key === "e") {
        if ((o.preventDefault(), Qt)) Ro(Qt);
      } else if (c === "/" && !o.ctrl)
        o.preventDefault(), W("search"), l("tengu_session_search_toggled", { enabled: !0 });
      else if (o.ctrl && o.key === "r" && wt)
        o.preventDefault(), we({ session: wt }), pe(""), l("tengu_session_rename_started", {});
      else if (o.ctrl && o.key === "r" && j)
        o.preventDefault(), W("rename"), pe(""), l("tengu_session_rename_started", {});
      else if ((o.key === " " || (o.ctrl && o.key === "v")) && j)
        o.preventDefault(),
          Ve(j),
          W("preview"),
          l("tengu_session_preview_opened", { messageCount: j.messageCount });
      else if (!o.defaultPrevented && !o.ctrl && y !== void 0)
        o.preventDefault(), W("search"), Kt(y), l("tengu_session_search_toggled", { enabled: !0 });
    }
  }
  function Fo(o) {
    if (I === "search") {
      Io(o);
      return;
    }
    let c = (o.text.split(/\r\n|\r|\n/, 2)[0] ?? "").trim();
    if (I === "preview" || I === "rename" || !(j || wt) || !c) return;
    o.preventDefault(), W("search"), Kt(c), l("tengu_session_search_toggled", { enabled: !0 });
  }
  let We = [],
    In = !!P && !N && it,
    Cn = cn ?? fe;
  if (In) We.push(mo(Cn));
  if (!ce && ye) We.push(ye);
  if (X && !Ee && !N) {
    let o = ue ?? fe;
    if (!(In && Cn === o)) We.push(mo(o));
  }
  let Bo = !!P && !N && !it,
    Nn = (We.length > 0 || Bo) && I !== "search",
    Dn = 3,
    Ao = (ve ? 3 : 5) + Dn + (Nn ? 1 : 0),
    Rn = F !== void 0 && I !== "rename" && ln <= St && m - (5 + Dn + 1) - 3 >= 3,
    Wo = Math.max(M ? 3 : 2, Te) + (Rn ? 1 : 0),
    _n = gt.size > 0 ? 4 : 3,
    On = m - Ao - Wo,
    He = Math.max(1, Math.floor(On / _n)),
    Ho = I === "rename" && !0 && m >= 16,
    $o = a.length + _e.length,
    qt = !xt.pastedMatch && tt + He * 2 >= Z,
    Lt = G && !Q && qt && Boolean(he.trim()),
    vt = O({ focusedIndex: -1, visible: -1, empty: 0 });
  if (
    (D(() => {
      if (!C) return;
      if (Lt) {
        C(Er);
        return;
      }
      let o = vt.current;
      if (o.focusedIndex !== tt || o.visible !== Z)
        vt.current = { focusedIndex: tt, visible: Z, empty: 0 };
      if (qt && vt.current.empty < vr) vt.current.empty++, C(He * 3);
    }, [tt, He, Z, $o, qt, Lt, C]),
    xe && !P)
  )
    return null;
  if (I === "preview" && Fe)
    return e(Hn, {
      log: Fe,
      onExit: () => {
        W("list"), Ve(null);
      },
      onSelect: T,
    });
  return e(g, {
    flexDirection: "column",
    maxHeight: m - 1,
    onKeyDownCapture: (o) => {
      if (o.key === "return") at.current = le.now();
    },
    onKeyDown: ko,
    onPaste: Fo,
    children: r(yo, {
      isRedesign: !1,
      title: u,
      titleDetail: r(de, {
        children: [
          r(Fs, { when: I === "list" && Z > He, children: [tt, " of ", Z] }),
          Q && e(n, { dimColor: !0, children: " \xB7 Refreshing\u2026" }),
          Lt && Z > 0 && e(n, { dimColor: !0, children: " \xB7 searching\u2026" }),
        ],
      }),
      children: [
        e(wP, {
          query: he,
          isFocused: I === "search",
          isTerminalFocused: Rt,
          cursorOffset: To,
          isSearchLineUnpadded: !0,
        }),
        Nn &&
          I !== "rename" &&
          (We.length > 0
            ? e(g, {
                flexShrink: 0,
                paddingLeft: 2,
                children: e(n, {
                  dimColor: !0,
                  wrap: "truncate-end",
                  children: e(ft, { children: We }),
                }),
              })
            : e(g, { flexShrink: 0, height: 1 })),
        e(g, { ref: se, flexShrink: 0, children: e(n, { children: " " }) }),
        (I === "search" || I === "list") &&
          Boolean(he.trim()) &&
          Z === 0 &&
          !xn &&
          !Q &&
          e(g, {
            marginBottom: 1,
            flexShrink: 0,
            children: e(wo, {
              children: Lt ? "Searching older sessions\u2026" : `No sessions match "${he}".`,
            }),
          }),
        ge.size > 0 &&
          I === "list" &&
          !Q &&
          !he.trim() &&
          Z === 0 &&
          e(g, {
            marginBottom: 1,
            flexShrink: 0,
            children: e(wo, { children: "Archived sessions are hidden." }),
          }),
        xe &&
          I === "list" &&
          !Q &&
          !he.trim() &&
          e(g, {
            marginBottom: 1,
            flexShrink: 0,
            children: e(wo, {
              children: N ? "No sessions yet" : "No sessions in this project yet",
            }),
          }),
        q
          ? e(zm, {
              label: "New session name",
              value: te,
              onChange: (o) => {
                if (!q.isSaving) pe(o), we({ session: q.session });
              },
              onSubmit: Do,
              inputFilter: (o) => o.replace(/[\r\n]+/g, " "),
              placeholder: mr(q.session.title),
              hint: q.isSaving ? "Saving\u2026" : void 0,
              error: q.error,
            })
          : I === "rename" && j
            ? e(zm, {
                label: "New session name",
                value: te,
                onChange: pe,
                onSubmit: No,
                inputFilter: (o) => o.replace(/[\r\n]+/g, " "),
                placeholder: oAe(j),
              })
            : e(on, {
                nodes: bt,
                onSelect: ({ value: o }) => {
                  if ("log" in o) T(o.log);
                  else p?.onOpen(o.otherSession);
                },
                onFocus: Mo,
                onCancel: L,
                focusNodeId: vn,
                visibleOptionCount: He,
                layout: "expanded",
                overflowHint: On > He * _n ? "count" : "glyph",
                isDisabled: I === "search",
                hidePromptWhileDisabled: !0,
                hideIndexes: !0,
                isNodeExpanded: (o) => {
                  if (I === "search" || !ce) return !0;
                  let c = typeof o === "string" && o.startsWith("group:") ? o.substring(6) : null;
                  return c ? Wt.has(c) : !1;
                },
                onExpand: (o) => {
                  let c = typeof o === "string" && o.startsWith("group:") ? o.substring(6) : null;
                  if (c) dt((y) => new Set(y).add(c)), l("tengu_session_group_expanded", {});
                },
                onCollapse: (o) => {
                  let c = typeof o === "string" && o.startsWith("group:") ? o.substring(6) : null;
                  if (c)
                    dt((y) => {
                      let x = new Set(y);
                      return (x.delete(c), x);
                    });
                },
                onUpFromFirstItem: Oo,
              }),
        Rn &&
          e(g, {
            flexShrink: 0,
            children: e(n, {
              dimColor: !0,
              wrap: "truncate-end",
              children: e(ft, { children: F }),
            }),
          }),
        e(g, {
          marginTop: Ho ? 1 : 0,
          children: je.pending
            ? r(n, { dimColor: !0, italic: !0, children: ["Press ", je.keyName, " again to exit"] })
            : gn !== null
              ? e(n, { color: "error", children: gn })
              : I === "rename"
                ? e(n, {
                    dimColor: !0,
                    italic: !0,
                    children: r(ft, {
                      children: [
                        !q?.isSaving && e(Ae, { chord: "enter", action: "save", ...z }),
                        e(pi, {
                          action: "confirm:no",
                          context: "Confirmation",
                          fallback: "Esc",
                          description: q?.isSaving ? "close" : "cancel",
                          ...z,
                        }),
                      ],
                    }),
                  })
                : I === "search"
                  ? e(n, {
                      dimColor: !0,
                      italic: !0,
                      children: r(ft, {
                        children: [
                          "Type to search",
                          xe &&
                            P &&
                            e(Ae, {
                              chord: "ctrl+a",
                              action: N ? "only show current repo" : "show all projects",
                              ...ae,
                            }),
                          bn,
                          Z > 0 && e(Ae, { chord: "enter", action: "select", ...z }),
                          e(pi, {
                            action: "confirm:no",
                            context: "Confirmation",
                            fallback: "Esc",
                            description: "clear",
                            ...z,
                          }),
                        ],
                      }),
                    })
                  : e(n, {
                      dimColor: !0,
                      italic: !0,
                      children: r(ft, {
                        children: [
                          P &&
                            e(Ae, {
                              chord: "ctrl+a",
                              action: N ? "only show current repo" : "show all projects",
                              ...ae,
                            }),
                          ye &&
                            e(Ae, {
                              chord: "ctrl+b",
                              action: ce ? "only show current branch" : "show all branches",
                              ...ae,
                            }),
                          X &&
                            e(Ae, {
                              chord: "ctrl+w",
                              action: Ee ? "only show current worktree" : "show all worktrees",
                              ...ae,
                            }),
                          j && e(Ae, { chord: "space", action: "preview", ...z }),
                          (j || wt) && e(Ae, { chord: "ctrl+r", action: "rename", ...ae }),
                          M &&
                            j &&
                            e(Ae, {
                              chord: "ctrl+e",
                              action: ge.has(j) ? "unarchive" : "archive",
                              ...ae,
                            }),
                          bn,
                          !xe && "Type to search",
                          Z > 0 && St >= 60 && e(Ae, { chord: "enter", action: "resume" }),
                          e(pi, {
                            action: "confirm:no",
                            context: "Confirmation",
                            fallback: "Esc",
                            description: "close",
                            format: z.format,
                          }),
                          Co(),
                        ],
                      }),
                    }),
        }),
      ],
    }),
  });
}
function _r(a) {
  let p = a?.parentNode?.childNodes.at(-1);
  if (!p || p.nodeName === "#text") return 0;
  let [f] = p.childNodes;
  if (!f || f.nodeName === "#text") return 0;
  let u = Vc(VSo(f), co(f).width);
  return (
    It(
      u,
      `
`,
    ) + 1
  );
}
function yo(a) {
  let m = v(6),
    { title: p, titleDetail: f, children: u } = a,
    h;
  if (m[0] !== p || m[1] !== f)
    (h = e(g, {
      flexShrink: 0,
      children: r(n, { bold: !0, color: "permission", children: [p, f] }),
    })),
      (m[0] = p),
      (m[1] = f),
      (m[2] = h);
  else h = m[2];
  let L;
  if (m[3] !== u || m[4] !== h)
    (L = r(D_, { color: "permission", children: [h, u] })), (m[3] = u), (m[4] = h), (m[5] = L);
  else L = m[5];
  return L;
}
function Fr(a) {
  if (a.type !== "user" && a.type !== "assistant") return "";
  let p = "message" in a ? a.message?.content : void 0;
  if (!p) return "";
  let f = a.type === "user" && a.isCompactSummary ? a.modelOnlyText : void 0;
  if (typeof p === "string") return Pqe(uTe(p, a.type === "user" ? a.pluginPrompt : void 0), f);
  if (Array.isArray(p))
    return p
      .map((u) => {
        if (typeof u === "string") return u;
        if ("text" in u && typeof u.text === "string") return Pqe(u.text, f);
        return "";
      })
      .filter(Boolean)
      .join(" ");
  return "";
}
function Br(a) {
  let f = (
      a.messages.length <= xr ? a.messages : [...a.messages.slice(0, ho), ...a.messages.slice(-ho)]
    )
      .map(Fr)
      .filter(Boolean)
      .join(" "),
    m =
      `${[a.customTitle, a.aiTitle, a.summary, a.firstPromptShown ?? a.firstPrompt, a.gitBranch, a.tag, a.prNumber ? `PR #${a.prNumber}` : void 0, a.prRepository].filter(Boolean).join(" ")} ${f}`.trim();
  return m.length > go ? m.slice(0, go) : m;
}
function Ar(a) {
  let p = new Map();
  for (let f of a) {
    let u = Gy(f);
    if (u) {
      let m = p.get(u);
      if (m) m.push(f);
      else p.set(u, [f]);
    }
  }
  return (
    p.forEach((f) =>
      f.sort((u, m) => new Date(m.modified).getTime() - new Date(u.modified).getTime()),
    ),
    p
  );
}
V();
var an = { logs: [], allStatLogs: [], nextIndex: 0 };
function bo(a, p) {
  return a.filter((f) => !f.isSidechain && !f.nothingSaid && Gy(f) !== p);
}
function cyo(a, p) {
  let { storageV5: f } = Xe(),
    [u, m] = _(an),
    [h, L] = _(-1),
    [{ showAllProjects: T, reloads: k }, C] = _({ showAllProjects: !1, reloads: 0 }),
    G = Or(p);
  D(() => {
    if (a === void 0) return;
    let P = !1,
      K = (F, S) => {
        if (!P) m(F), L(k), G({ failed: S });
      };
    return (
      (T ? wFs(void 0, void 0, f) : RYn(a, void 0, void 0, f)).then(
        (F) => {
          let S = bo(F.logs, B());
          K(() => ({ ...F, logs: S }), !1);
        },
        (F) => {
          i(Ze(H(F), "session list: load")), K((S) => ({ ...S, logs: [...S.logs] }), !0);
        },
      ),
      () => {
        P = !0;
      }
    );
  }, [a, T, k, f]);
  let re = (P) => C((K) => ({ showAllProjects: P, reloads: K.reloads + 1 })),
    Q = u.nextIndex < u.allStatLogs.length,
    J = O(null),
    N = be(
      async (P, K) => {
        if (!Q || J.current === u) return;
        J.current = u;
        let M = { logs: an.logs, nextIndex: u.nextIndex };
        do {
          let S = M.nextIndex;
          M = await lbn(u.allStatLogs, S, P, f, K).catch(
            (Se) => (i(Ze(H(Se), "session list: page")), { logs: [], nextIndex: S + P }),
          );
        } while (K === void 0 && M.logs.length > 0 && M.logs.every((S) => S.nothingSaid));
        let F = B6t(bo(M.logs, B()));
        m((S) => (S === u ? { ...u, logs: u.logs.concat(F), nextIndex: M.nextIndex } : S));
      },
      [u, Q, f],
    );
  return {
    logs: u.logs,
    scanned: u.nextIndex,
    hasMore: Q,
    loading: h !== k,
    reloads: k,
    showAllProjects: T,
    loadMore: N,
    reload: () => re(T),
    toggleAllProjects: () => re(!T),
    clear: () => m(an),
  };
}
import { lstat as Wr } from "fs/promises";
import { posix as Hr, win32 as $r } from "path";
function Xcs() {
  return E() === "windows" ? ";" : "&&";
}
async function uyo(a, p, f) {
  if (!p || !a.projectPath || _Wn(a.projectPath, ke())) return null;
  if (Afn(a.projectPath, f) !== void 0 && !(E() === "windows" && Oa(a.projectPath))) return null;
  if (!Qo(a.projectPath) && !Lw(a.projectPath) && !(await jr(a.projectPath))) return null;
  let u = Gy(a),
    m = CF(u) ? ` ${u}` : "";
  return `cd ${Cr([a.projectPath])} ${Xcs()} claude --resume${m}`;
}
async function jr(a) {
  let p = E() === "windows",
    { parse: f, sep: u } = p ? $r : Hr,
    m = p ? f(a).root.replaceAll("/", u) : f(a).root,
    h = a
      .slice(f(a).root.length)
      .split(p ? /[\\/]+/ : u)
      .filter(Boolean),
    L = m;
  for (let T of h) {
    L = L === "" || L.endsWith(u) ? L + T : L + u + T;
    try {
      if ((await Wr(L)).isSymbolicLink()) return !0;
    } catch (k) {
      let C = b(k);
      return C !== "ENOENT" && C !== "ENOTDIR";
    }
  }
  return !0;
}
export { dyo, cyo, Xcs, uyo };
