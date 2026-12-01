// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lw, Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { eo, g, n, Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki, id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { I1 } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { SC } from "/$bunfs/root/chunk-cfbf51xx.js";
import { Dk, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { jy, JX, lwe } from "/$bunfs/root/chunk-4jy48ppr.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { be, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
var T = new WeakMap();
function h(o, t = "") {
  let s = T.get(o);
  if (s === void 0) (s = { needsArrow: t.trim() !== "", pastes: 0, pastesAtArrow: 0 }), T.set(o, s);
  return s;
}
function R(o, t) {
  h(o).needsArrow = t.trim() !== "";
}
function E(o) {
  let t = h(o);
  (t.needsArrow = !1), (t.pastesAtArrow = t.pastes);
}
function I(o) {
  h(o).pastes += 1;
}
function vcs(o, t) {
  let s = h(o, t);
  return s.needsArrow || s.pastes > s.pastesAtArrow;
}
V();
var k = new WeakMap();
function j(o, t) {
  k.set(o, t);
}
function P(o) {
  return k.get(o);
}
function se() {}
function re(b) {
  return b + 1;
}
var D = 60000,
  sBe = 1000;
function I7a({
  inactiveSince: o,
  contextTokens: t,
  percentOfFiveHourLimit: s,
  trigger: i,
  focusedAction: l,
  offersLookUp: a,
  ask: u,
  onDone: f,
}) {
  "use no memo";
  let C = Z(o, i === "idle"),
    d = SC(),
    m = i === "idle",
    [, w] = _(0),
    b = H(d, m ? u : null, w);
  _(() => {
    if (m) R(u, b);
  }),
    I1(),
    Za(
      (c, A) => {
        if (A.upArrow || A.downArrow) E(u), w((X) => X + 1);
      },
      { isActive: m },
    );
  let N = m && b.trim() !== "",
    B = m && vcs(u, b),
    K = Ci(),
    L = Dk(),
    [U] = _(() => P(u) ?? "new_conversation"),
    Y = () => id(K, L(), sBe),
    { refusedWithin: q, noteRefused: z } = va(),
    J = (c) => {
      if (l === "new_conversation" && c === "new_conversation" && (Y() || q(Ki))) return (z(), !1);
      return f(c);
    },
    Q =
      i === "idle" && d !== void 0
        ? (c) => {
            I(u),
              w((A) => A + 1),
              lwe(
                d,
                JX(d) +
                  c.text.replace(
                    /\r\n?/g,
                    `
`,
                  ),
              );
          }
        : void 0,
    F = r(Je, {
      title: "Resume this conversation?",
      color: "warning",
      onCancel: () => f("dismiss"),
      inputGuide: r(ft, {
        children: [
          B ? e(Ae, { chord: ["up", "down"], action: "pick a row first" }) : null,
          e(Ae, { chord: "enter", action: "confirm" }),
          e(pi, {
            action: "confirm:no",
            context: "Confirmation",
            fallback: "Esc",
            description: m ? "dismiss" : "resume",
          }),
        ],
      }),
      children: [
        r(ee, {
          compact: !0,
          children: [
            r(n, {
              children: [
                "This conversation has been inactive for ",
                C,
                " and is",
                " ",
                Fr(t),
                " tokens long.",
                " ",
                s >= 100
                  ? r(de, {
                      children: [
                        "Resuming it will use ",
                        e(n, { bold: !0, children: "all" }),
                        " of your 5-hour usage limit.",
                      ],
                    })
                  : r(de, {
                      children: [
                        "Resuming it will use about",
                        " ",
                        r(n, { bold: !0, children: [s, "%"] }),
                        " of your 5-hour usage limit.",
                      ],
                    }),
              ],
            }),
            N &&
              e(n, {
                dimColor: !0,
                children: "Your unsent message will still be there after you answer.",
              }),
          ],
        }),
        e(yt, {
          options: [
            { value: "resume", label: "Resume" },
            {
              value: "new_conversation",
              label: "Start a new conversation",
              ...(a && { description: "Claude can look this one up if you refer to it later" }),
            },
          ],
          hideIndexes: i === "idle",
          onUpFromFirstItem: i === "idle" ? W : void 0,
          ...(l === "new_conversation" && { selectedValue: Jr }),
          ...(l === "new_conversation" && {
            defaultFocusValue: U,
            onDownFromLastItem: i === "idle" ? W : void 0,
            onFocus: (c) => {
              if (c !== "dismiss") j(u, c);
            },
          }),
          onChange: J,
        }),
      ],
    });
  return Q === void 0 ? F : e(g, { flexDirection: "column", onPaste: Q, children: F });
}
function Z(o, t) {
  let s = eo(),
    [i] = _(() => ({ since: o, text: x(o) }));
  if (i.since !== o) (i.since = o), (i.text = x(o));
  let l = be(
    (a) => {
      if (!t) return () => {};
      let u = s.setTimeout(function f() {
        (i.text = x(i.since)), a(), (u = s.setTimeout(f, D));
      }, D);
      return () => u();
    },
    [s, i, t],
  );
  return Pt(
    l,
    () => i.text,
    () => i.text,
  );
}
function x(o) {
  return lw(Math.max(0, Date.now() - o));
}
function H(o, t, s) {
  let i = v(8),
    l;
  if (i[0] !== o) (l = o === void 0 ? null : jy(o)), (i[0] = o), (i[1] = l);
  else l = i[1];
  let a = l,
    u;
  if (i[2] !== t || i[3] !== s || i[4] !== a)
    (u = (f) =>
      a === null
        ? se
        : (() => {
            let C = a.getState().value;
            return a.subscribe(() => {
              let d = a.getState().value;
              if (t !== null && d !== C) R(t, d), s(re);
              (C = d), f();
            });
          })()),
      (i[2] = t),
      (i[3] = s),
      (i[4] = a),
      (i[5] = u);
  else u = i[5];
  let m = u,
    w;
  if (i[6] !== a) (w = () => (a === null ? "" : a.getState().value)), (i[6] = a), (i[7] = w);
  else w = i[7];
  return Pt(m, w);
}
function W() {}
export { vcs, sBe, I7a };
