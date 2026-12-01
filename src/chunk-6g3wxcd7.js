// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pr } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Xo, m0 } from "/$bunfs/root/chunk-3e8h0aht.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ve, _e, qu, Iv } from "/$bunfs/root/chunk-jcvt2azr.js";
import { TXo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Dan } from "/$bunfs/root/chunk-fec5znh0.js";
import { fu } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { uFe } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { D1, FM } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { ua } from "/$bunfs/root/chunk-cfbf51xx.js";
import { gFo, J9n, LQi, KLt, yFo } from "/$bunfs/root/chunk-7s42x0a7.js";
import { n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { W5 } from "/$bunfs/root/chunk-3ww4hjjp.js";
import { SG, ZF } from "/$bunfs/root/chunk-hewyrh8x.js";
import { s0e, Vkn } from "/$bunfs/root/chunk-sh4akh5g.js";
import { fn, Se, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { resolve as rt, sep as me, win32 as he } from "path";
V();
var U = 400,
  nfs = 150,
  ae = 2000,
  B = { hunks: new Map(), skippedLarge: new Set() };
async function N(t, r, o) {
  try {
    let f = await gFo(t, o, r);
    if (o?.aborted) return null;
    if (f === null) return (a("repl_diff_read", "git_diff_failed"), null);
    let s = f.stats.filesCount === 0 ? B : await LQi(o, J9n(f));
    if (o?.aborted) return null;
    if (s === null) a("repl_diff_read", "git_hunks_failed");
    else c("repl_diff_read");
    return { result: f, hunks: s };
  } catch (f) {
    if (o?.aborted) return null;
    return (i(f), a("repl_diff_read", "git_diff_threw"), null);
  }
}
class j {
  #e = null;
  set(t, r, o, f) {
    this.#e = { baseMode: t, refreshKey: r, round: o, at: f };
  }
  take(t, r) {
    let o = this.#e;
    if (o === null) return;
    if (r - o.at > ae) {
      this.#e = null;
      return;
    }
    if (o.baseMode !== t) return;
    return ((this.#e = null), { round: o.round, refreshKey: o.refreshKey });
  }
  get isPrimed() {
    return this.#e !== null;
  }
}
var q = new W(() => new j());
async function rlr(t, r, o, f) {
  let s = await N(t, r, f);
  if (f?.aborted) return;
  q.of(t).set(r, o, s && { result: s.result, baseMode: r, hunks: s.hunks ?? B }, Date.now());
}
function ofs(t = 0, r = !0, o = "auto") {
  let s = Se(FM)?.setTimeout ?? D1,
    l = ua(),
    [u] = _(() => (r ? q.of(l).take(o, Date.now()) : void 0)),
    [h, k] = _(u?.round ?? null),
    [b, T] = _(u === void 0),
    H = O(u !== void 0),
    L = O(u !== void 0 && u.refreshKey === t),
    [te, ne] = _(0);
  return (
    D(() => TXo(() => ne((w) => w + 1)), []),
    D(() => {
      if (!r) return;
      if (L.current) {
        L.current = !1;
        return;
      }
      let w = !1,
        A = new AbortController();
      async function M() {
        let S = await N(l, o, A.signal);
        if (w) return;
        if (S !== null) {
          let g = J9n(S.result);
          k((P) => ({
            result: S.result,
            baseMode: o,
            hunks: S.hunks ?? (P !== null && J9n(P.result) === g ? P.hunks : B),
          }));
        }
        (H.current = !0), T(!1);
      }
      let y = s(M, H.current || t !== 0 ? nfs : 0);
      return () => {
        (w = !0), y(), A.abort();
      };
    }, [t, r, te, o, l]),
    oe(() => {
      if (!h)
        return {
          stats: null,
          files: [],
          hunks: new Map(),
          loading: r && b,
          source: { kind: "working-tree" },
          baseMode: o,
        };
      let { stats: w, perFileStats: A, source: M } = h.result,
        y = [];
      for (let [S, g] of A) {
        let P = g.isUntracked,
          G = h.hunks.skippedLarge.has(S),
          re = g.added + g.removed,
          ie = !G && !g.isBinary && re > U;
        y.push({
          path: S,
          linesAdded: g.added,
          linesRemoved: g.removed,
          isBinary: g.isBinary,
          isLargeFile: G,
          isTruncated: ie,
          isUntracked: P,
          preSession: g.preSession,
        });
      }
      return (
        y.sort((S, g) => S.path.localeCompare(g.path)),
        {
          stats: w,
          files: y,
          hunks: h.hunks.hunks,
          loading: !1,
          source: M,
          baseMode: h.baseMode,
          noCommits: h.result.noCommits,
        }
      );
    }, [h, b, r, o])
  );
}
function C(t) {
  return {
    stats: null,
    files: [],
    hunks: new Map(),
    loading: t,
    source: { kind: "working-tree" },
    baseMode: "auto",
  };
}
function fe(t) {
  let r = new Set(t.skippedLarge),
    o = new Set(t.restricted),
    f = t.perFileStats
      .map((s) => {
        let l = r.has(s.path);
        return {
          path: s.path,
          linesAdded: s.added,
          linesRemoved: s.removed,
          isBinary: s.isBinary,
          isLargeFile: l,
          isTruncated: !l && !s.isBinary && s.added + s.removed > U,
          isUntracked: s.isUntracked,
          isRestricted: o.has(s.path),
        };
      })
      .sort((s, l) => s.path.localeCompare(l.path));
  return {
    stats: t.stats,
    files: f,
    hunks: new Map(t.hunks.map((s) => [s.path, s.hunks])),
    loading: !1,
    source: t.source,
    baseMode: "branch-point",
  };
}
function le(t) {
  let [r, o] = _(() => ({ data: C(t), notice: null }));
  return (
    D(() => {
      if (!t) return;
      let f = Xo();
      if (!f || !m0("controlChannel")) {
        a("remote_workspace_diff_fetch", "no_channel"),
          o({
            data: C(!1),
            notice:
              "Workspace changes aren't available over this connection \xB7 showing per-turn changes only",
          });
        return;
      }
      let s = !1;
      return (
        f
          .sendControlRequest({ subtype: "get_workspace_diff" })
          .then((l) => {
            if (s) return;
            c("remote_workspace_diff_fetch"),
              o({ data: l.diff ? fe(l.diff) : C(!1), notice: null });
          })
          .catch((l) => {
            if (s) return;
            let u = d(l),
              h = u.includes("Unsupported control request subtype") ? "unsupported_subtype" : ZF(l);
            if (h === "unsupported_subtype") a("remote_workspace_diff_fetch", h);
            else m("remote_workspace_diff_fetch", h);
            o({
              data: C(!1),
              notice:
                h === "unsupported_subtype"
                  ? "The remote workspace's Claude Code is too old to report workspace changes \xB7 showing per-turn changes only"
                  : l instanceof SG
                    ? "Timed out fetching workspace changes \xB7 showing per-turn changes only"
                    : h === "disconnected" || h === "not_connected"
                      ? "Lost the connection to the cloud session \xB7 showing per-turn changes only"
                      : h === "not_delivered"
                        ? "Couldn't reach the cloud session \xB7 showing per-turn changes only"
                        : `Couldn't fetch workspace changes: ${u}`,
            });
          }),
        () => {
          s = !0;
        }
      );
    }, [t]),
    r
  );
}
function Twi(t) {
  let r = ofs(0, !t),
    o = le(t);
  return t ? o : { data: r, notice: null };
}
class K {
  lastLoggedSessionId = null;
  autoOpenPending = !1;
}
var w_o = new W(() => new K()),
  VJa = new W(() => ({ lastLoggedSessionId: null })),
  P2t = new W(() =>
    se({ cycled: !1 }, (t) => {
      (t.cycled = !1), (t.unsentPick = void 0);
    }),
  );
var ue =
    "The diff panel shows git changes \u2014 the current directory isn\u2019t in a git repository",
  qJa = "The diff panel isn\u2019t available right now \u2014 run /diff again to see your changes";
function Awi(t) {
  w_o.of(t).autoOpenPending = !0;
}
function YJa(t) {
  let r = w_o.of(t),
    o = r.autoOpenPending;
  return ((r.autoOpenPending = !1), o);
}
function z(t) {
  w_o.of(t).autoOpenPending = !1;
}
function slr() {
  return KLt() || yFo() !== null;
}
function rfs({
  enabled: t,
  fullscreen: r,
  columns: o,
  isThinClient: f,
  isMainFocused: s,
  hasGitRepo: l,
}) {
  return t && r && !f && s && o >= s0e && l;
}
function Cwi(t) {
  let r = _e().diffSidebarOpen;
  if (r === !1) return !1;
  return t >= (r === !0 ? s0e : Vkn) && slr();
}
function X(t, r, o, f) {
  let s = o === "diff" ? "convo" : "diff";
  z(t),
    r((u) =>
      u.replTab === s && u.panelFileView === null ? u : { ...u, replTab: s, panelFileView: null },
    );
  let l = s === "diff";
  if (_e().diffSidebarOpen !== l) Ve((u) => ({ ...u, diffSidebarOpen: l }), f);
  return (c("repl_tab_switch", { tab: p(s) }), s);
}
async function de(t, r, o, f, s) {
  if ((await rlr(t, b_o(), f), r() === "diff")) return;
  X(t, o, "convo", s);
}
var pe = "Diff panel shown",
  ce = "Diff panel hidden",
  XJa = 2000;
function JJa(t) {
  switch (t.status) {
    case "shown":
      return pe;
    case "hidden":
      return ce;
    case "refused":
      return t.text;
  }
}
function ilr({
  host: t,
  getReplTab: r,
  setAppState: o,
  columns: f,
  trackSequence: s,
  storageV5: l,
}) {
  if (r() === "diff") return (X(t, o, "diff", l), { status: "hidden" });
  if (!slr()) return { status: "refused", reason: "no-git", text: ue };
  if (f < s0e)
    return {
      status: "refused",
      reason: "too-narrow",
      text: `Resize your terminal to at least ${s0e} columns to show the diff panel`,
    };
  return { status: "shown", settled: de(t, r, o, s, l).catch(i) };
}
function ixt(t, r) {
  z(t),
    r((o) =>
      o.replTab === "convo" && o.panelFileView === null
        ? o
        : { ...o, replTab: "convo", panelFileView: null },
    );
}
function Rwi(t, r, o) {
  if ((ixt(t, r), _e().diffSidebarOpen !== !1)) Ve((f) => ({ ...f, diffSidebarOpen: !1 }), o);
  c("repl_tab_switch", { tab: p("convo") });
}
var I = ["session", "uncommitted", "branch"];
function b_o() {
  let t = qu().diffSidebarBaseMode;
  return t === "uncommitted" || t === "branch" ? t : "session";
}
function xwi(t, r) {
  let o = I[(I.indexOf(t) + 1) % I.length] ?? "session";
  return (
    Iv((f) => (f.diffSidebarBaseMode === o ? f : { ...f, diffSidebarBaseMode: o }), r),
    c("repl_diff_base_switch", { mode: p(o) }),
    o
  );
}
function k_o(t) {
  return uFe(ge(t));
}
function ge(t) {
  let r = Pr(),
    o = E() === "windows",
    f = o ? he.sep : me,
    s = (k) => (o ? k.replaceAll("/", f).toLowerCase() : k),
    l = s(t),
    u = s(r);
  if (l.length !== t.length || u.length !== r.length) return t;
  if (l === u) return "";
  let h = u.endsWith(f) ? u : u + f;
  return l.startsWith(h) ? t.slice(h.length) : t;
}
import { isAbsolute as De, win32 as Y } from "path";
function alr(t) {
  if (E() === "windows") return Y.isAbsolute(t) && Y.parse(t).root.length > 1;
  return De(t);
}
V();
import { homedir as J } from "os";
import { isAbsolute as ke, sep as be } from "path";
var axt = fn(null);
function sm(t) {
  let l = v(9),
    { filePath: r, children: o } = t,
    f = Se(axt),
    s = o ?? r;
  if (v_o(r) || (typeof s === "string" && v_o(s))) {
    let u;
    if (l[0] === R) (u = e(n, { dimColor: !0, children: Dan })), (l[0] = u);
    else u = l[0];
    return u;
  }
  let u;
  if (l[1] !== f || l[2] !== s)
    (u = f !== null && typeof s === "string" ? fu(s, f) : s), (l[1] = f), (l[2] = s), (l[3] = u);
  else u = l[3];
  let h = u,
    k;
  if (l[4] !== r) (k = alr(r) ? W5(r) : null), (l[4] = r), (l[5] = k);
  else k = l[5];
  let b = k,
    T;
  if (l[6] !== h || l[7] !== b)
    (T = b === null ? e(n, { children: h }) : e(Rn, { url: b, children: h })),
      (l[6] = h),
      (l[7] = b),
      (l[8] = T);
  else T = l[8];
  return T;
}
function v_o(t) {
  let r = ye(t);
  return ke(r) ? k_o(r) : uFe(r);
}
function ye(t) {
  if (t === "~") return J();
  return t.startsWith("~" + be) ? J() + t.slice(1) : t;
}
export {
  nfs,
  rlr,
  ofs,
  Twi,
  w_o,
  VJa,
  P2t,
  qJa,
  Awi,
  YJa,
  slr,
  rfs,
  Cwi,
  XJa,
  JJa,
  ilr,
  ixt,
  Rwi,
  b_o,
  xwi,
  alr,
  k_o,
  axt,
  sm,
  v_o,
};
