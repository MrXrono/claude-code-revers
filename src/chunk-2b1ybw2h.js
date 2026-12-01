// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { MU, f2, kA } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { t5, I1 } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { SC } from "/$bunfs/root/chunk-cfbf51xx.js";
import { jy, JX, lwe, Eyn, y6t } from "/$bunfs/root/chunk-4jy48ppr.js";
import { $U } from "/$bunfs/root/chunk-ckc2m15q.js";
import { j8t, A_t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Fd } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { a_ } from "/$bunfs/root/chunk-ktps2eny.js";
import { bP } from "/$bunfs/root/chunk-ceysz27r.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Se, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function P1({
  isActive: p = !0,
  asksNothing: d = !1,
  onDrop: l,
  onTypedOver: s,
  shouldStayUp: A,
  onEnterLock: w,
  isOnDecline: m,
  leavesToDialog: Q,
}) {
  let y = et(),
    o = p && (d || !y);
  I1(o);
  let F = Ci(),
    i = SC(),
    E = O(!1),
    h = O(0),
    P = O(!1),
    S = O([]),
    I = O(!1),
    x = O(!1);
  function b(c) {
    if (
      ((E.current = !0),
      (h.current = Date.now()),
      s?.(),
      (I.current = !0),
      w?.(!0),
      i !== void 0 && c !== "")
    ) {
      let t = JX(i);
      if (t === "" && c.startsWith("!") && !P.current)
        (P.current = !0), Eyn(i, "bash"), lwe(i, c.slice(1)), S.current.push(...c.slice(1));
      else lwe(i, t + c), S.current.push(...c);
    }
  }
  function C() {
    (x.current = !0), l?.();
    let c = S.current.splice(0).join("");
    if (i !== void 0) {
      let t = JX(i);
      if ((lwe(i, t.slice(0, t.length - c.length)), P.current)) (P.current = !1), Eyn(i, "prompt");
    }
  }
  if (
    (Za(
      (c, t, D) => {
        let T = !(t.ctrl || t.meta || t.shift || t.super),
          k = (t.return || t.escape) && T;
        if (d && k) return ((x.current = !1), !1);
        if (d && t.backspace && i !== void 0) {
          let a = S.current.pop();
          if (a !== void 0) {
            let B = JX(i);
            lwe(i, B.slice(0, -a.length));
          } else if (P.current) (P.current = !1), Eyn(i, "prompt");
          return !0;
        }
        if (w) {
          if ((t.upArrow || t.downArrow) && T) (I.current = !1), (x.current = !1), w(!1);
          if (k)
            return (
              t.return && m?.() !== !0 && (I.current || (h.current !== 0 && f2(F, h.current, MU)))
            );
        }
        if (!k) {
          let a = c !== "" ? c : D;
          if (t.return || t.escape || /^(\[<\d[\d;-]*[Mm]?)+$/.test(a)) return !0;
          if (d && a.length > 1 && !a.startsWith("\x1B") && /\p{Cc}/u.test(a)) return (C(), !0);
          if (
            a === "" ||
            t.ctrl ||
            t.meta ||
            t.super ||
            t.wheelUp ||
            t.wheelDown ||
            /\p{Cc}/u.test(a) ||
            (h.current === 0 && Q?.(a) === !0)
          )
            return !1;
          if (
            ((x.current ||= A?.() === !0),
            d && (x.current || a.length > $U || (i !== void 0 && !P.current && !y6t(jy(i)))))
          )
            C();
          return (b(a.length > $U || x.current ? "" : a), !0);
        }
        if (E.current || (h.current !== 0 && f2(F, h.current, MU)))
          return ((E.current = !1), (h.current = Date.now()), !0);
        return !1;
      },
      { isActive: o },
    ),
    !o)
  )
    return;
  return d ? C : () => b("");
}
var J8a = f(() => u({ question: j(["experience", "pace"]), experience: j(j8t).optional() })),
  Q8a = f(() => j([...j8t, ...A_t, "other_question", "skip", "cancelled"]));
async function Wrr(p, d) {
  p.log("questions_shown");
  let l = "experience",
    s;
  while (!0) {
    let A = await d({ question: l, experience: s });
    switch ((await p.refresh(), A)) {
      case "new":
      case "chat":
      case "tried":
      case "agents":
        (s = A), (l = "pace");
        break;
      case "other_question":
        if (l === "pace") p.log("questions_back");
        l = l === "pace" ? "experience" : "pace";
        break;
      case "own":
      case "check":
      case "step":
        p.closeQuestions({ experience: s, pace: A, closedBy: "answer" });
        return;
      case "skip":
        p.closeQuestions({ experience: s, closedBy: "dismissal" });
        return;
      case "typing":
        p.closeQuestions({ experience: s, closedBy: "typing" });
        return;
      case "cancelled":
        return;
    }
  }
}
var N = "So far, how have you used AI?",
  z = "This tells Claude how much help to offer.",
  H = {
    new: "Not much yet",
    chat: "Autocomplete or chat",
    tried: "Agents, still learning",
    agents: "Agents, very comfortable",
  },
  U = "How do you want to work with Claude at first?",
  W = "This tells Claude when to check with you while you get started.",
  se = {
    own: {
      label: "Let Claude work on its own",
      description: "Works through your task, and asks when something\u2019s unclear",
    },
    check: {
      label: "Check in on bigger changes",
      description: "Asks Claude to share its plan and wait on multi-file or risky work",
    },
    step: {
      label: "Review each step",
      description: "Asks Claude to stop after each step and show you the change",
    },
  };
function K(p) {
  let d = p === void 0 || p === "agents";
  return A_t.map((l) => {
    let { label: s, description: A } = se[l];
    return {
      pace: l,
      label: s,
      description:
        l === "own" && d ? "The default. Works through your task and shows you what changed" : A,
    };
  });
}
V();
function q(p) {
  let o = v(32),
    { options: d, focusFirst: l, escape: s, navigationHint: A, isOverPrompt: w, onDone: m } = p,
    Q = $d(),
    { refuseInput: y } = bP(MU),
    F;
  if (o[0] !== m || o[1] !== y) (F = (i) => !y() && m(i)), (o[0] = m), (o[1] = y), (o[2] = F);
  else F = o[2];
  let E = a_(F),
    h = Se(kA),
    [P, S] = _(!1),
    I;
  if (o[3] !== h) (I = () => (h?.getState().open.length ?? 0) > 1), (o[3] = h), (o[4] = I);
  else I = o[4];
  let x;
  if (o[5] !== w || o[6] !== I)
    (x = { isActive: w, onEnterLock: S, shouldStayUp: I }), (o[5] = w), (o[6] = I), (o[7] = x);
  else x = o[7];
  let b = P1(x);
  const C = E.refused ?? l;
  let c;
  if (o[8] !== s || o[9] !== m || o[10] !== y)
    (c = () => {
      if (!y()) m(s.value);
    }),
      (o[8] = s),
      (o[9] = m),
      (o[10] = y),
      (o[11] = c);
  else c = o[11];
  let t;
  if (
    o[12] !== w ||
    o[13] !== d ||
    o[14] !== y ||
    o[15] !== E.answer ||
    o[16] !== E.attempts ||
    o[17] !== C ||
    o[18] !== c
  )
    (t = e(
      yt,
      {
        layout: "compact-vertical",
        options: d,
        defaultFocusValue: C,
        hideIndexes: w,
        disablePrintableKeybindings: !0,
        refuseInput: y,
        refuseStrayText: !0,
        onChange: E.answer,
        onCancel: c,
      },
      E.attempts,
    )),
      (o[12] = w),
      (o[13] = d),
      (o[14] = y),
      (o[15] = E.answer),
      (o[16] = E.attempts),
      (o[17] = C),
      (o[18] = c),
      (o[19] = t);
  else t = o[19];
  let D;
  if (o[20] !== s || o[21] !== Q.keyName || o[22] !== Q.pending || o[23] !== P || o[24] !== A)
    (D = Q.pending
      ? `Press ${Q.keyName} again to exit`
      : r(ft, {
          children: [
            P ? e(t5, {}) : e(Ae, { chord: "enter", action: "select" }),
            A,
            e(Ae, { chord: "escape", action: s.action }),
          ],
        })),
      (o[20] = s),
      (o[21] = Q.keyName),
      (o[22] = Q.pending),
      (o[23] = P),
      (o[24] = A),
      (o[25] = D);
  else D = o[25];
  let T;
  if (o[26] !== D) (T = e(n, { dimColor: !0, children: D })), (o[26] = D), (o[27] = T);
  else T = o[27];
  let k;
  if (o[28] !== b || o[29] !== t || o[30] !== T)
    (k = r(g, { flexDirection: "column", gap: 1, onPaste: b, children: [t, T] })),
      (o[28] = b),
      (o[29] = t),
      (o[30] = T),
      (o[31] = k);
  else k = o[31];
  return k;
}
function Ee(ne) {
  return { value: ne, label: H[ne] };
}
function Pe(p) {
  let { pace: xe, ...Ie } = p;
  return { value: xe, ...Ie };
}
function ogo(p) {
  let o = v(31),
    { asked: d, isOverPrompt: l, onDone: s } = p,
    { question: A, experience: w } = d,
    m = A === "experience",
    Q = et(),
    y = Fd(),
    F;
  if (o[0] !== y || o[1] !== s)
    (F = () => {
      if (!y()) s("other_question");
    }),
      (o[0] = y),
      (o[1] = s),
      (o[2] = F);
  else F = o[2];
  let i = F;
  const E = m ? 1 : 2;
  let h;
  if (o[3] !== E)
    (h = r(n, { dimColor: !0, children: ["Question ", E, " of 2"] })), (o[3] = E), (o[4] = h);
  else h = o[4];
  const P = m ? N : U;
  let S;
  if (o[5] !== P) (S = e(n, { bold: !0, children: P })), (o[5] = P), (o[6] = S);
  else S = o[6];
  const I = m ? z : W;
  let x;
  if (o[7] !== I) (x = e(n, { dimColor: !0, children: I })), (o[7] = I), (o[8] = x);
  else x = o[8];
  let b;
  if (o[9] !== S || o[10] !== x)
    (b = r(g, { flexDirection: "column", children: [S, x] })), (o[9] = S), (o[10] = x), (o[11] = b);
  else b = o[11];
  let C;
  if (o[12] !== i)
    (C = [
      { action: "tabs:next", run: i },
      { action: "tabs:previous", run: i },
    ]),
      (o[12] = i),
      (o[13] = C);
  else C = o[13];
  let c;
  if (o[14] !== w || o[15] !== m)
    (c = m ? j8t.map(Ee) : K(w).map(Pe)), (o[14] = w), (o[15] = m), (o[16] = c);
  else c = o[16];
  const t = m ? w : void 0;
  let D;
  if (o[17] === R) (D = { value: "skip", action: "skip" }), (o[17] = D);
  else D = o[17];
  const T = !Q && "Tab/Arrow keys to navigate";
  let k;
  if (o[18] !== l || o[19] !== s || o[20] !== c || o[21] !== t || o[22] !== T)
    (k = e(q, {
      options: c,
      focusFirst: t,
      escape: D,
      navigationHint: T,
      isOverPrompt: l,
      onDone: s,
    })),
      (o[18] = l),
      (o[19] = s),
      (o[20] = c),
      (o[21] = t),
      (o[22] = T),
      (o[23] = k);
  else k = o[23];
  let a;
  if (o[24] !== C || o[25] !== k)
    (a = e(Ea, { scope: "Tabs", bindings: C, children: k })), (o[24] = C), (o[25] = k), (o[26] = a);
  else a = o[26];
  let B;
  if (o[27] !== a || o[28] !== h || o[29] !== b)
    (B = r(g, { flexDirection: "column", gap: 1, children: [h, b, a] })),
      (o[27] = a),
      (o[28] = h),
      (o[29] = b),
      (o[30] = B);
  else B = o[30];
  return B;
}
export { P1, J8a, Q8a, Wrr, ogo };
