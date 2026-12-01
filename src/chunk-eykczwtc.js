// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { Jl } from "/$bunfs/root/chunk-gtqys1d1.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { gl, gs, UE, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { eo, et, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Pi } from "/$bunfs/root/chunk-8q86f8bc.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o_, ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { zo, ADn, hue } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { zys, apn, bko, kko, Zys, a4e, Lal } from "/$bunfs/root/chunk-s334373v.js";
import { qMe, Fqe, kP } from "/$bunfs/root/chunk-hcewqach.js";
import { ua, Dr } from "/$bunfs/root/chunk-cfbf51xx.js";
import { $So } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { RI } from "/$bunfs/root/chunk-hgysy571.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { qft } from "/$bunfs/root/chunk-qng32syd.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { OU, nu, Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { Jho } from "/$bunfs/root/chunk-sq44wxpj.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Dfn, Rbo } from "/$bunfs/root/chunk-6bw3nmad.js";
import { be, D, St, Ky, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function vr(G) {
  return e(Fo.Item, { label: zo(G.title), meta: Ie(G) }, G.draft_id);
}
function Cr(Y) {
  return e(Fo.Item, { label: zo(Y.title), meta: Ie(Y) }, Y.draft_id);
}
var ke = ["bug", "idea", "missing_capability"],
  Mt = { bug: "bug", idea: "idea", missing_capability: "missing capability" },
  qe = [void 0, ...bko],
  je = [void 0, ...kko];
function Ge(m) {
  return m === void 0 ? "(none)" : m.replace(/_/g, " ");
}
var Le = ["type", "title", "area", "failure_mode", "task_category", "details", "send"],
  xe = Le.length - 1,
  ve = 500,
  Zt = 1000,
  kt = 6,
  xt = 3,
  vt = 5,
  Ce = 3,
  De = 2;
function U1n({ messages: m, onDone: d, abortSignal: u, onWriteNew: c, only: a }) {
  let [p, x] = _(null),
    [E, I] = _(0),
    K = et(),
    [f, h] = _(() => (a?.held.getState().receiptId === void 0 ? "list" : "receipt")),
    [i, T] = _(null),
    [ae, L, A] = Jl(0),
    [F, b, W] = Jl(null),
    [N, M] = _(null),
    q = O(-1 / 0),
    [re, C] = _(null),
    [j, ne] = _(() => a?.held.getState().receiptId ?? null),
    z = Ke().columns - (K ? 6 : 8),
    y = eo(),
    H = O(!1),
    B = O(0),
    G = O(!1),
    Y = O(!1),
    { storageV5: Q, credentials: Kt } = Xe(),
    Vt = ua(),
    Z = Dr((t) => t.id),
    le = c !== void 0,
    ce = a !== void 0,
    st = He(a?.held),
    ue = st?.isSending === !0,
    Ne = f === "list" && st?.edits !== void 0,
    $t = $So("panel"),
    ie = ce && $t,
    Wt = ce && !K ? Bt : oe,
    fe = be(async () => {
      let { queued: t } = await a4e(void 0, Q).catch(() => ({ queued: [], expired: [] }));
      Lal(U(t, (s) => s.source_session_id === Z)), x(t);
      let o = t.length - (le ? 0 : 1);
      return (I((s) => Math.min(s, Math.max(0, o))), t);
    }, [Z, le, Q, I]);
  D(() => {
    fe().then((t) => {
      if (ce) return;
      l("tengu_feedback_queue_opened", {
        queued_count: Pi(t.length),
        this_session_count: Pi(U(t, (o) => o.source_session_id === Z)),
      });
    });
  }, [fe, Z, ce]);
  let ot = (p ?? []).filter((t) => t.source_session_id === Z),
    at = (p ?? []).filter((t) => t.source_session_id !== Z),
    ee = [...ot, ...at],
    dt = le && E === ee.length,
    lt = ee.length + (le ? 1 : 0),
    qt = ee[E],
    Oe = i ? apn(i.request_ids).length : 0,
    me = be(
      (t) => {
        if (t === void 0) d();
        else d(t, { display: "system" });
      },
      [d],
    ),
    [jt, Pe] = Ky((t) => t + 1, 0),
    w = Le[ae],
    ge = UE(),
    [Gt, Yt] = _(),
    ct = f === "review" && w === "send";
  St(() => {
    if (!ct) return;
    return (Ct(ge), () => ge?.handle?.scrollTo(0));
  }, [ge, ct, Gt, re]);
  let we = w === "title" || w === "area" || w === "details",
    Ve = be(
      (t) => {
        T(t),
          C(null),
          b({
            type: t.type,
            title: hue(t.title),
            area: hue(t.area ?? ""),
            failureMode: t.failure_mode,
            taskCategory: t.task_category,
            details: ADn(t.details),
          }),
          M(null),
          (q.current = -1 / 0),
          L(xe),
          (B.current = y.now()),
          (H.current = !1),
          (Y.current = !1),
          h("review");
      },
      [y, L, b],
    );
  D(() => {
    if (!a || p === null || f !== "list" || ue) return;
    let t = a.held.getState();
    if (t.receiptId !== void 0) {
      ne(t.receiptId), h("receipt");
      return;
    }
    let o = p.find((s) => s.draft_id === a.draftId);
    if (o === void 0) {
      a.onEnd({ status: "discarded" });
      return;
    }
    if ((Ve(o), t.edits)) b(t.edits);
    C(t.error ?? null);
  }, [a, p, f, ue, Ve, b]),
    D(() => {
      if (f === "review" && F) a?.held.setState((t) => ({ ...t, edits: F }));
    }, [a, f, F]);
  let ut = be(
      async (t) => {
        let o = y.now(),
          s = B.current;
        if (((B.current = Math.max(o, s)), o - s < ve || G.current || H.current)) return;
        G.current = !0;
        try {
          await Rbo(t, "panel", Q).catch(() => {});
          let k = await fe();
          if (a) {
            if (k.some((S) => S.draft_id === a.draftId))
              C("Couldn't discard the draft. Try again.");
            else a.onEnd({ status: "discarded" });
            return;
          }
          h("list"), T(null);
        } finally {
          G.current = !1;
        }
      },
      [fe, y, Q, a],
    ),
    $e = be(
      (t) => {
        T(t), x((k) => (k ? k.map((S) => (S.draft_id === t.draft_id ? t : S)) : k));
        let { transcriptAvailable: o, ...s } = t;
        return Zys(s, new Date(), Q).then((k) => {
          if (!k.success)
            C(
              k.reason === "too_large"
                ? "That draft is too large to save. Trim the details."
                : "Could not save the draft to disk.",
            );
        });
      },
      [Q],
    ),
    We = be(() => {
      let t = W();
      if (!i || !t) return i;
      let o = hue(i.title),
        s = hue(i.area ?? ""),
        k = ADn(i.details),
        S = t.title === o || t.title.trim() === "" ? i.title : t.title.trim(),
        ye = t.area === s ? (i.area ?? "") : t.area.trim(),
        wt = t.details === k ? i.details : t.details.trim() === "" ? "" : t.details;
      if (
        t.type === i.type &&
        S === i.title &&
        (ye === "" ? void 0 : ye) === i.area &&
        t.failureMode === i.failure_mode &&
        t.taskCategory === i.task_category &&
        wt === i.details
      )
        return i;
      return {
        ...i,
        type: t.type,
        title: S,
        area: ye === "" ? void 0 : ye,
        failure_mode: t.failureMode,
        task_category: t.taskCategory,
        details: wt,
      };
    }, [i, W]),
    mt = be(() => {
      let t = We();
      if (t && t !== i) {
        if (i && t.details === "" && i.details !== "" && y.now() - q.current < ve)
          t = { ...t, details: i.details };
        $e(t);
      }
    }, [We, i, $e, y]),
    X = be(
      (t) => {
        M(null),
          C((o) => (o === Se ? null : o)),
          (B.current = y.now()),
          L((o) => Math.max(0, Math.min(xe, o + t)));
      },
      [y, L],
    ),
    Ut = be(
      (t, o) => {
        if (t === "type")
          b((s) => {
            if (!s) return s;
            let k = ke.indexOf(s.type),
              S = ke[(k + o + ke.length) % ke.length];
            return S ? { ...s, type: S } : s;
          });
        else if (t === "failure_mode")
          b((s) => {
            if (!s) return s;
            let k = qe.indexOf(s.failureMode),
              S = qe.length;
            return { ...s, failureMode: qe[(k + o + S) % S] };
          });
        else if (t === "task_category")
          b((s) => {
            if (!s) return s;
            let k = je.indexOf(s.taskCategory),
              S = je.length;
            return { ...s, taskCategory: je[(k + o + S) % S] };
          });
      },
      [b],
    );
  async function Xt(t) {
    if (!i || A() !== xe || Y.current || H.current || G.current) return;
    if (y.now() - B.current < ve) {
      Pe();
      return;
    }
    if (Ct(ge) || (t && !K && qft())) {
      B.current = y.now();
      return;
    }
    if (W()?.title.trim() === "") {
      C("Title is blank. Type a title, or press esc on the field to restore it.");
      return;
    }
    let o = We() ?? i;
    if (
      ((H.current = !0),
      a?.held.setState((k) => ({ ...k, isSending: !0, error: void 0 })),
      h("submitting"),
      C(null),
      o !== i)
    )
      await $e(o);
    let s;
    try {
      s = await Dfn({
        draft: o,
        includeTranscript: t,
        currentSessionMessages: m,
        signal: u,
        storageV5: Q,
        host: Vt,
        credentials: Kt,
      });
    } catch {
      s = {
        success: !1,
        error: "Couldn't send feedback. The draft is still queued. Try again later.",
      };
    }
    if (((H.current = !1), s.success)) a?.onEnd({ status: "sent", feedbackId: s.feedbackId });
    if (
      (a?.held.setState((k) => ({
        ...k,
        isSending: !1,
        ...(s.success ? { receiptId: s.feedbackId } : { error: s.error }),
      })),
      s.success)
    )
      await fe(), ne(s.feedbackId), h("receipt");
    else C(s.error), (B.current = y.now()), Pe(), h("review");
  }
  function Jt(t) {
    if (t.ctrl || t.meta) return;
    if (f === "submitting") {
      t.preventDefault();
      return;
    }
    if (t.key === "escape" && !(f === "review" && we)) return;
    if (f === "receipt") {
      if ((t.preventDefault(), ie)) return;
      if ((p?.length ?? 0) > 0 && !a) h("list"), T(null);
      else me(`Feedback sent (receipt ${j})`);
      return;
    }
    if (f === "list") {
      if (!p || a) {
        t.preventDefault();
        return;
      }
      if (t.key.toLowerCase() === "w" && c) {
        t.preventDefault(), c();
        return;
      }
      if (lt === 0) {
        t.preventDefault(), me();
        return;
      }
      if (ee.length > 0) return;
      if (t.key === "up" || t.key === "down") t.preventDefault();
      else if (t.key === "return" && c) t.preventDefault(), c();
      else if (t.key !== "escape") t.preventDefault(), me();
      return;
    }
    if (f === "review" && i) {
      if (Y.current) {
        t.preventDefault();
        return;
      }
      if (we) {
        if (t.key === "escape") t.preventDefault(), pt();
        return;
      }
      let o = Le[A()];
      if (t.key === "up" || t.key === "down" || t.key === "return") {
        if (!t.defaultPrevented) t.preventDefault(), X(t.key === "up" ? -1 : 1);
      } else if (t.key === "left" || t.key === "right")
        t.preventDefault(), Ut(o, t.key === "left" ? -1 : 1);
      else if (t.key.toLowerCase() === "d" && o === "send") {
        if ((t.preventDefault(), !ie)) ut(i);
      }
    }
  }
  let se = be(() => {
      if (Y.current || H.current || G.current) return;
      if (((Y.current = !0), mt(), a)) {
        a.onEnd({ status: "queued" });
        return;
      }
      (B.current = -1 / 0), h("list"), T(null);
    }, [mt, a]),
    pt = be(() => {
      if (Ne) return;
      if (f !== "review") {
        me();
        return;
      }
      let t = Le[A()];
      if (t !== "title" && t !== "area" && t !== "details") {
        se();
        return;
      }
      b((o) => (o && i ? { ...o, [t]: t === "details" ? ADn(i.details) : hue(i[t] ?? "") } : o)),
        M(null),
        (B.current = y.now()),
        L(xe),
        C((o) => (o === Se ? null : o));
    }, [f, i, A, se, b, Ne, L, me, y]);
  function ht(t) {
    if (y.now() - B.current >= t) return !1;
    return ((B.current = y.now()), !0);
  }
  function zt() {
    if (!(ie || (a && ht(Zt)))) se();
  }
  let gt = !ce && !(K && ee.length > 0),
    Qt =
      f === "list"
        ? r(ft, {
            children: [
              lt > 0 &&
                gt &&
                e(Ae, { chord: "enter", action: dt ? "write new feedback" : "review" }),
              qt !== void 0 && gt && e(Ae, { chord: "d", action: "discard" }),
              e(Ae, { chord: "esc", action: "close" }),
            ],
          })
        : f === "review"
          ? r(ft, {
              children: [
                e(Ae, { chord: ["up", "down"], action: "move" }),
                (w === "type" || w === "failure_mode" || w === "task_category") &&
                  e(Ae, { chord: ["left", "right"], action: "change" }),
                e(Ae, { chord: "enter", action: w === "send" ? "confirm" : "next" }),
                w === "details" &&
                  e(Ae, { chord: Fqe() ? "shift+enter" : "ctrl+j", action: "new line" }),
                w === "send" && !ie && e(Ae, { chord: "d", action: "discard" }),
                e(Ae, { chord: "esc", action: we ? "cancel edit" : "go back" }),
              ],
            })
          : null,
    bt = f !== "submitting" && !ue && !we;
  return e(ud, {
    onKeyDown: Jt,
    children: r(Je, {
      title: a ? "Review feedback" : "Feedback drafts",
      onCancel: pt,
      isCancelActive: bt,
      hideInputGuide: f === "receipt" || f === "submitting" || ue || Ne,
      inputGuide: Qt,
      children: [
        ie &&
          e(rt, {
            status: "warning",
            hint: bt && e(Ae, { chord: "esc", action: "go back to it" }),
            children: "A request is waiting for your answer",
          }),
        f === "list" &&
          (p === null || a) &&
          e(Ht, {
            message: ue
              ? "Sending feedback\u2026"
              : a
                ? "Loading draft\u2026"
                : "Loading drafts\u2026",
          }),
        f === "list" &&
          !a &&
          p !== null &&
          ee.length === 0 &&
          r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(wo, {
                hint: "When Claude drafts feedback, it appears here for your review",
                children: "No feedback drafts yet",
              }),
              c
                ? r(g, {
                    flexDirection: "column",
                    gap: 1,
                    children: [
                      e(Nt, { isSelected: dt }),
                      e(n, {
                        dimColor: !0,
                        children: "/bug works anytime. Any other key closes this panel.",
                      }),
                    ],
                  })
                : e(n, { dimColor: !0, children: "Any key closes this panel." }),
            ],
          }),
        f === "list" &&
          !a &&
          p !== null &&
          ee.length > 0 &&
          r(g, {
            flexDirection: "column",
            children: [
              e(Ot, {
                thisSession: ot,
                others: at,
                hasWriteNew: le,
                defaultFocusIndex: E,
                onFocus: I,
                onOpen: Ve,
                onWriteNew: () => c?.(),
                onDiscard: (t) => void ut(t),
              }),
              e(g, {
                marginTop: 1,
                children: e(n, {
                  dimColor: !0,
                  wrap: "wrap",
                  children:
                    "Drafts live only on this machine and are never sent without you. Unsent drafts expire after 30 days.",
                }),
              }),
            ],
          }),
        f === "review" &&
          i &&
          F &&
          r(g, {
            flexDirection: "column",
            children: [
              r(g, {
                children: [
                  e(te, { isFocused: w === "type" }),
                  e(n, { children: "Type: " }),
                  e(Me, { value: Mt[F.type], isFocused: w === "type" }),
                ],
              }),
              e(oe, {
                label: "Title:",
                value: F.title,
                isFocused: w === "title",
                bold: !0,
                columns: z,
                cursorOffset: N,
                onChange: (t) => b((o) => (o ? { ...o, title: t } : o)),
                onCursorChange: M,
                onNext: () => X(1),
                onPrev: () => X(-1),
                onExit: se,
              }),
              e(oe, {
                label: "Area:",
                value: F.area,
                isFocused: w === "area",
                dim: !0,
                columns: z,
                cursorOffset: N,
                onChange: (t) => b((o) => (o ? { ...o, area: t } : o)),
                onCursorChange: M,
                onNext: () => X(1),
                onPrev: () => X(-1),
                onExit: se,
              }),
              r(g, {
                children: [
                  e(te, { isFocused: w === "failure_mode" }),
                  e(n, { children: "Failure mode: " }),
                  e(Me, { value: Ge(F.failureMode), isFocused: w === "failure_mode" }),
                ],
              }),
              r(g, {
                children: [
                  e(te, { isFocused: w === "task_category" }),
                  e(n, { children: "Task: " }),
                  e(Me, { value: Ge(F.taskCategory), isFocused: w === "task_category" }),
                ],
              }),
              e(Wt, {
                label: "Details:",
                value: F.details,
                isFocused: w === "details",
                dim: !0,
                multiline: !0,
                columns: z,
                cursorOffset: N,
                onChange: (t) => {
                  let o = Buffer.byteLength(t, "utf8");
                  if (o > zys && o >= Buffer.byteLength(F.details, "utf8")) {
                    C(Se);
                    return;
                  }
                  b((s) => {
                    if (s && s.details.trim() !== "" && t.trim() === "") q.current = y.now();
                    return s ? { ...s, details: t } : s;
                  }),
                    C((s) => (s === Se ? null : s));
                },
                onCursorChange: M,
                onNext: () => X(1),
                onPrev: () => X(-1),
                onExit: se,
              }),
              r(g, {
                marginTop: 1,
                children: [
                  e(te, { isFocused: !1 }),
                  r(n, {
                    dimColor: !0,
                    wrap: "wrap",
                    children: [
                      "Environment info (",
                      zo(i.os),
                      ", v",
                      zo(i.cli_version),
                      ",",
                      " ",
                      zo(i.model),
                      i.effort !== void 0 && r(de, { children: [", effort", " ", zo(i.effort)] }),
                      i.thinking_type !== void 0 &&
                        r(de, {
                          children: [
                            ", thinking ",
                            i.thinking_type,
                            i.thinking_budget !== void 0 &&
                              r(de, { children: [" (budget ", i.thinking_budget, ")"] }),
                          ],
                        }),
                      i.assistant_turn_count !== void 0 &&
                        r(de, {
                          children: [
                            ", turn ",
                            i.assistant_turn_count,
                            i.message_count !== void 0 &&
                              r(de, { children: ["/", i.message_count] }),
                            i.subagent_count !== void 0 &&
                              i.subagent_count > 0 &&
                              r(de, {
                                children: [
                                  " ",
                                  "with ",
                                  i.subagent_count,
                                  " ",
                                  P(i.subagent_count, "subagent"),
                                ],
                              }),
                          ],
                        }),
                      ", drafted ",
                      Pt(i.created_at),
                      " ago)",
                      Oe > 0 ? ` and ${Oe} API request ${P(Oe, "id")} are` : " is",
                      " ",
                      "always attached.",
                      i.trigger !== "model_judgment" && ` The report is tagged "${Ge(i.trigger)}".`,
                    ],
                  }),
                ],
              }),
              re && e(g, { marginTop: 1, children: e(Ga, { error: re }) }),
              e(g, {
                marginTop: 1,
                children: e(n, {
                  dimColor: !0,
                  wrap: "wrap",
                  children:
                    "We may use these reports to debug related issues and improve Claude Code. Turn off Claude-drafted feedback anytime in /config.",
                }),
              }),
              e(g, {
                marginTop: 1,
                children: e(RI, {
                  value: Pe,
                  children: e(
                    yt,
                    {
                      options: [
                        { label: "Not now", value: "later" },
                        {
                          label: "Send feedback, report only",
                          value: "report",
                          description: i.transcriptAvailable
                            ? void 0
                            : "The transcript has expired",
                        },
                        ...(i.transcriptAvailable
                          ? [
                              {
                                label: "Send feedback with transcript",
                                value: "transcript",
                                description: er(i, Z),
                              },
                            ]
                          : []),
                      ],
                      layout: "compact-vertical",
                      isDisabled: w !== "send",
                      declineValue: "later",
                      selectedValue: Jr,
                      hideIndexes: !0,
                      holdsFirstRow: !0,
                      hidePromptWhileDisabled: !0,
                      disablePrintableKeybindings: !0,
                      refuseStrayText: !0,
                      refuseInput: K ? () => ht(ve) : void 0,
                      onFocus: Yt,
                      onUpFromFirstItem: () => X(-1),
                      onDownFromLastItem: () => {},
                      onChange: (t) => (t === "later" ? zt() : Xt(t === "transcript")),
                    },
                    `${w === "send"}-${jt}`,
                  ),
                }),
              }),
            ],
          }),
        f === "submitting" && e(Ht, { message: "Sending feedback\u2026" }),
        f === "receipt" &&
          r(g, {
            flexDirection: "column",
            children: [
              r(rt, { status: "success", children: ["Feedback sent (receipt ", j, "). Thanks!"] }),
              e(g, {
                marginTop: 1,
                children: e(n, {
                  dimColor: !0,
                  italic: !0,
                  children: ie
                    ? e(Ae, { chord: "escape", action: "close" })
                    : "Any key to continue",
                }),
              }),
            ],
          }),
      ],
    }),
  });
}
function Ct(m) {
  let d = m?.handle,
    u = !!d && d.getScrollTop() + d.getViewportHeight() < d.getFreshScrollHeight();
  return (d?.scrollTo(Number.MAX_SAFE_INTEGER), u);
}
function er(m, d) {
  return m.source_session_id === d
    ? "Sends this conversation to Anthropic"
    : zo(`Sends that conversation to Anthropic: session ${m.source_session_id}, from ${m.cwd}`);
}
var Se = `That edit would push Details past the ${Math.floor(zys / 1024)}KB limit. Trim the details first.`;
function Dt(m, d) {
  return o_(
    m.replace(
      /\r\n|\r/g,
      `
`,
    ),
  )
    .split(`
`)
    .map((u) => ho(u))
    .join(
      d
        ? `
`
        : " ",
    );
}
function te(m) {
  let a = v(3),
    { isFocused: d } = m;
  const u = d ? "suggestion" : void 0,
    c = d ? `${Fe.pointer} ` : "  ";
  let p;
  if (a[0] !== u || a[1] !== c)
    (p = e(n, { color: u, children: c })), (a[0] = u), (a[1] = c), (a[2] = p);
  else p = a[2];
  return p;
}
function Me(m) {
  let c = v(6),
    { value: d, isFocused: u } = m;
  if (!u) {
    let a;
    if (c[0] !== d) (a = e(n, { dimColor: !0, children: d })), (c[0] = d), (c[1] = a);
    else a = c[1];
    return a;
  }
  let a;
  if (c[2] === R) (a = r(n, { dimColor: !0, children: [Fe.triangleLeft, " "] })), (c[2] = a);
  else a = c[2];
  let p;
  if (c[3] === R) (p = r(n, { dimColor: !0, children: [" ", Fe.triangleRight] })), (c[3] = p);
  else p = c[3];
  let x;
  if (c[4] !== d) (x = r(n, { children: [a, d, p] })), (c[4] = d), (c[5] = x);
  else x = c[5];
  return x;
}
function oe(m) {
  let A = v(35),
    {
      label: d,
      value: u,
      isFocused: c,
      bold: a,
      dim: p,
      multiline: x,
      maxRows: E,
      columns: I,
      cursorOffset: K,
      onChange: f,
      onCursorChange: h,
      onNext: i,
      onPrev: T,
      onExit: ae,
    } = m,
    L = et(),
    F;
  if (A[0] !== I || A[1] !== c || A[2] !== E || A[3] !== u)
    (F = E === void 0 ? 0 : qMe(u, Math.max(1, I - (c ? 3 : 2))).lines.length - E),
      (A[0] = I),
      (A[1] = c),
      (A[2] = E),
      (A[3] = u),
      (A[4] = F);
  else F = A[4];
  let b = F,
    W;
  if (A[5] !== c) (W = e(te, { isFocused: c })), (A[5] = c), (A[6] = W);
  else W = A[6];
  let N;
  if (A[7] !== d) (N = e(n, { children: d })), (A[7] = d), (A[8] = N);
  else N = A[8];
  let M;
  if (A[9] !== W || A[10] !== N)
    (M = r(g, { children: [W, N] })), (A[9] = W), (A[10] = N), (A[11] = M);
  else M = A[11];
  let q;
  if (
    A[12] !== a ||
    A[13] !== I ||
    A[14] !== K ||
    A[15] !== p ||
    A[16] !== c ||
    A[17] !== L ||
    A[18] !== E ||
    A[19] !== x ||
    A[20] !== f ||
    A[21] !== h ||
    A[22] !== ae ||
    A[23] !== i ||
    A[24] !== T ||
    A[25] !== b ||
    A[26] !== u
  )
    (q = e(g, {
      marginLeft: 4,
      children: c
        ? e(g, {
            borderStyle: x && !L ? "single" : void 0,
            borderLeft: !0,
            borderTop: !1,
            borderBottom: !1,
            borderRight: !1,
            borderDimColor: !0,
            paddingLeft: x && !L ? 1 : 0,
            children: e(kP, {
              value: u,
              onChange: f,
              columns: x && !L ? I - 2 : I,
              onSubmit: i,
              onExit: ae,
              onHistoryUp: T,
              onHistoryDown: i,
              cursorOffset: K ?? (E === void 0 ? u.length : 0),
              onChangeCursorOffset: h,
              multiline: x,
              maxVisibleLines: E,
              inputFilter: (re) => Dt(re, x),
              clearOnSubmit: !1,
              disableCtrlCClear: !0,
              disableBackslashReturn: x,
              disableCursorMovementForUpDownKeys: !x,
              disableEscapeDoublePress: !0,
              showCursor: !0,
              focus: !0,
            }),
          })
        : x
          ? e(Jho, { value: u, bold: a, dim: p, columns: I, maxRows: E, isCutMarkedBelow: b > 0 })
          : e(n, { bold: a, dimColor: p, wrap: "wrap", children: hue(u) }),
    })),
      (A[12] = a),
      (A[13] = I),
      (A[14] = K),
      (A[15] = p),
      (A[16] = c),
      (A[17] = L),
      (A[18] = E),
      (A[19] = x),
      (A[20] = f),
      (A[21] = h),
      (A[22] = ae),
      (A[23] = i),
      (A[24] = T),
      (A[25] = b),
      (A[26] = u),
      (A[27] = q);
  else q = A[27];
  let C;
  if (A[28] !== c || A[29] !== b)
    (C =
      b > 0 &&
      e(g, {
        marginLeft: 4,
        children: r(n, {
          wrap: "truncate",
          children: [
            e(Nc, { count: b }),
            e(n, { color: "warning", children: " will be sent too" }),
            !c && e(n, { dimColor: !0, children: " \xB7 move here to read" }),
          ],
        }),
      })),
      (A[28] = c),
      (A[29] = b),
      (A[30] = C);
  else C = A[30];
  let j;
  if (A[31] !== M || A[32] !== q || A[33] !== C)
    (j = r(g, { flexDirection: "column", children: [M, q, C] })),
      (A[31] = M),
      (A[32] = q),
      (A[33] = C),
      (A[34] = j);
  else j = A[34];
  return j;
}
function Bt(m) {
  let a = v(6),
    { box: d, rows: u } = OU(Ce + De);
  const c = Math.max(Ce, (u ?? 0) - De);
  let p;
  if (a[0] !== m || a[1] !== c)
    (p = e(oe, { ...m, maxRows: c })), (a[0] = m), (a[1] = c), (a[2] = p);
  else p = a[2];
  let x;
  if (a[3] !== d || a[4] !== p)
    (x = e(g, { ref: d, flexDirection: "column", children: p })),
      (a[3] = d),
      (a[4] = p),
      (a[5] = x);
  else x = a[5];
  return x;
}
var Be = "+ Write new feedback";
function Nt(m) {
  let a = v(3),
    { isSelected: d } = m;
  const u = d ? "suggestion" : void 0,
    c = d ? `${Fe.pointer} ` : "  ";
  let p;
  if (a[0] !== u || a[1] !== c)
    (p = r(n, { color: u, children: [c, Be] })), (a[0] = u), (a[1] = c), (a[2] = p);
  else p = a[2];
  return p;
}
function Ot(m) {
  let h = v(34),
    {
      thisSession: d,
      others: u,
      hasWriteNew: c,
      defaultFocusIndex: a,
      onFocus: p,
      onOpen: x,
      onWriteNew: E,
      onDiscard: I,
    } = m,
    { rows: K } = gs(Ke()),
    f = gl(),
    i;
  if (h[0] !== u || h[1] !== d) (i = [...d, ...u]), (h[0] = u), (h[1] = d), (h[2] = i);
  else i = h[2];
  let T = i,
    ae = (d.length > 0 ? 1 : 0) + (u.length > 0 ? 1 : 0) + T.length + (c ? 2 : 0),
    L = Math.max(vt, K - xt - (f ? 0 : kt));
  const A = ae > L ? L - 2 : L;
  let F;
  if (h[3] !== x || h[4] !== E || h[5] !== T)
    (F = (b) => {
      let W = T[b];
      if (W) x(W);
      else E();
    }),
      (h[3] = x),
      (h[4] = E),
      (h[5] = T),
      (h[6] = F);
  else F = h[6];
  let N;
  if (h[7] !== I || h[8] !== T)
    (N = (M, q) => {
      let re = T[q];
      if (M.key.toLowerCase() === "d" && re && !M.ctrl) M.preventDefault(), I(re);
    }),
      (h[7] = I),
      (h[8] = T),
      (h[9] = N);
  else N = h[9];
  let C;
  if (h[10] !== d.length)
    (C =
      d.length > 0 &&
      e(nu.Heading, { children: e(n, { bold: !0, children: "This session" }) }, "this-session")),
      (h[10] = d.length),
      (h[11] = C);
  else C = h[11];
  let j;
  if (h[12] !== d) (j = d.map(vr)), (h[12] = d), (h[13] = j);
  else j = h[13];
  let ne;
  if (h[14] !== u.length)
    (ne =
      u.length > 0 &&
      e(
        nu.Heading,
        { children: e(n, { bold: !0, children: "Other sessions" }) },
        "other-sessions",
      )),
      (h[14] = u.length),
      (h[15] = ne);
  else ne = h[15];
  let z;
  if (h[16] !== u) (z = u.map(Cr)), (h[16] = u), (h[17] = z);
  else z = h[17];
  let y;
  if (h[18] !== c) (y = c && e(nu.Heading, {}, "gap")), (h[18] = c), (h[19] = y);
  else y = h[19];
  let H;
  if (h[20] !== c) (H = c && e(Fo.Item, { label: Be }, "write-new")), (h[20] = c), (h[21] = H);
  else H = h[21];
  let B;
  if (
    h[22] !== a ||
    h[23] !== p ||
    h[24] !== H ||
    h[25] !== A ||
    h[26] !== F ||
    h[27] !== N ||
    h[28] !== C ||
    h[29] !== j ||
    h[30] !== ne ||
    h[31] !== z ||
    h[32] !== y
  )
    (B = r(Fo, {
      wrap: !1,
      visibleCount: A,
      defaultFocusIndex: a,
      overflowHint: "count",
      onFocus: p,
      onSelect: F,
      onRowKeyDown: N,
      children: [C, j, ne, z, y, H],
    })),
      (h[22] = a),
      (h[23] = p),
      (h[24] = H),
      (h[25] = A),
      (h[26] = F),
      (h[27] = N),
      (h[28] = C),
      (h[29] = j),
      (h[30] = ne),
      (h[31] = z),
      (h[32] = y),
      (h[33] = B);
  else B = h[33];
  return B;
}
function Ie(m) {
  return [
    Mt[m.type],
    Pt(m.created_at),
    zo(m.cwd),
    m.transcriptAvailable ? "transcript available" : "transcript expired (report only)",
  ];
}
function Pt(m) {
  let d = Date.now() - Date.parse(m);
  if (!Number.isFinite(d) || d < 0) return "now";
  let u = Math.floor(d / 60000);
  if (u < 60) return `${Math.max(1, u)}m`;
  let c = Math.floor(u / 60);
  if (c < 24) return `${c}h`;
  return `${Math.floor(c / 24)}d`;
}
export { U1n };
