// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ut } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { N6 } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, HM, o5, TP, bjn, g, n, Rn, xO, Ci, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { xK } from "/$bunfs/root/chunk-91sf71kv.js";
import { id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { I1 } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { A8, rTs, mKn, Dle, sTs, hKn } from "/$bunfs/root/chunk-te0m7wzd.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { Za } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { Ea } from "/$bunfs/root/chunk-3jjndvwz.js";
import { iG } from "/$bunfs/root/chunk-r425180v.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { Jr, yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { Z6 } from "/$bunfs/root/chunk-kn41hkgd.js";
import { qft } from "/$bunfs/root/chunk-qng32syd.js";
import { Rb } from "/$bunfs/root/chunk-10x0dxrc.js";
import { ud } from "/$bunfs/root/chunk-mkmjxdey.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, Or, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var Zfe = {
  SAVED: "Saved",
  ALREADY_SET_ELSEWHERE: "This was already your answer.",
  NOT_SAVED_CHANGED_ELSEWHERE: "Not saved, because this setting changed somewhere else.",
  SAVE_FAILED: "Couldn't save your choice. Please try again.",
  NOT_ELIGIBLE: "Not saved. This choice isn't available to you.",
};
function vft(d) {
  return d === "SAVE_FAILED" ? "Couldn't save your choice." : Zfe[d];
}
var MBn =
    "Your choice may not have been saved. Check it on claude.ai, signed in to the account you chose it for.",
  Be = "Not available for this account.",
  Eft = {
    ORGANIZATION_TYPE: Be,
    ORGANIZATION_POLICY: Be,
    ACCOUNT_POLICY: Be,
    GENERIC: "Can't be turned on right now.",
  };
V();
function at(Z) {
  return Z.value === "accept_opt_in";
}
function ct(y) {
  return y + 1;
}
var z = 750;
function Ee() {
  let s = v(10),
    d = Ci(),
    i = oc(),
    a;
  if (s[0] === R) (a = xK()), (s[0] = a);
  else a = s[0];
  let o = O(a),
    h = O(0),
    W;
  if (s[1] !== d)
    (W = function C() {
      return id(d, h.current, bjn);
    }),
      (s[1] = d),
      (s[2] = W);
  else W = s[2];
  let C = W,
    t;
  if (s[3] === R)
    (t = function w() {
      (o.current = !0), (h.current = Date.now());
    }),
      (s[3] = t);
  else t = s[3];
  let w = t,
    f;
  if (s[4] !== C || s[5] !== i)
    (f = (A, I, G) => {
      if (I.return) {
        h.current = 0;
        return;
      }
      let ce = !I.ctrl && !I.meta && !I.super && /^\P{Cc}/u.test(A || G);
      let P = i?.resolve(A, I, ["Select"]);
      let X = N6(A) === "1" || (P?.type === "match" && P.action === "select:accept");
      if (ce && (!X || C())) w();
    }),
      (s[4] = C),
      (s[5] = i),
      (s[6] = f);
  else f = s[6];
  Za(f);
  let m;
  if (s[7] === R) (m = () => o.current), (s[7] = m);
  else m = s[7];
  let x;
  if (s[8] !== C)
    (x = {
      isOpen: m,
      note: w,
      end() {
        o.current = C();
      },
    }),
      (s[8] = C),
      (s[9] = x);
  else x = s[9];
  return x;
}
function mo() {
  let d = HM.currentEvent;
  return d instanceof o5 && N6(d.shortcutKey) === "1";
}
function Pe(d) {
  let i = v(47),
    s,
    a,
    o,
    h;
  if (i[0] !== d)
    ({ isAtStartup: s, typedText: h, onChange: o, ...a } = d),
      (i[0] = d),
      (i[1] = s),
      (i[2] = a),
      (i[3] = o),
      (i[4] = h);
  else (s = i[1]), (a = i[2]), (o = i[3]), (h = i[4]);
  let W;
  if (i[5] !== a.options) (W = a.options.some(at)), (i[5] = a.options), (i[6] = W);
  else W = i[6];
  let C = W,
    t;
  if (i[7] !== s || i[8] !== h) (t = () => !(s && h.isOpen())), (i[7] = s), (i[8] = h), (i[9] = t);
  else t = i[9];
  let { refuseInput: w } = Z6(t, C),
    f = kr(z),
    [A, I] = _(Jr),
    [G, ce] = _(0),
    P = O(!1),
    X = O(!1),
    m = et(),
    x;
  if (i[10] !== w)
    (x = (F, c, le) => /\r\n?\r/.test(le) && w(!0, !0) && /^(\r\n?)+$/.test(le)),
      (i[10] = w),
      (i[11] = x);
  else x = i[11];
  const B = C && !m;
  let ve;
  if (i[12] !== B) (ve = { isActive: B }), (i[12] = B), (i[13] = ve);
  else ve = i[13];
  Za(x, ve);
  let j;
  if (i[14] !== w || i[15] !== h)
    (j = function S(u) {
      let De = u === void 0 ? !1 : u;
      if (!w(!0, De, z)) {
        return !1;
      }
      if ((h.end(), !X.current)) (X.current = !0), l("tengu_grove_policy_key_ignored", {});
      return !0;
    }),
      (i[14] = w),
      (i[15] = h),
      (i[16] = j);
  else j = i[16];
  let S = j,
    u;
  if (i[17] !== A || i[18] !== m || i[19] !== o || i[20] !== S)
    (u = function Q(K) {
      if (K === "accept_opt_in") {
        if (A !== Jr) {
          return !1;
        }
        if (S(!m && qft())) {
          if (P.current) (P.current = !1), ce(ct);
          return !1;
        }
      }
      return (I(K), o(K));
    }),
      (i[17] = A),
      (i[18] = m),
      (i[19] = o),
      (i[20] = S),
      (i[21] = u);
  else u = i[21];
  let Q = u,
    H;
  if (i[22] !== S)
    (H = function ee() {
      if (!mo()) {
        return !1;
      }
      if (S()) {
        return !0;
      }
      return ((P.current = !0), !1);
    }),
      (i[22] = S),
      (i[23] = H);
  else H = i[23];
  let ee = H;
  if (!C) {
    let he;
    if (i[24] !== a || i[25] !== o)
      (he = e(yt, { ...a, onChange: o })), (i[24] = a), (i[25] = o), (i[26] = he);
    else he = i[26];
    return he;
  }
  const he = h.note;
  let k;
  if (i[27] !== f || i[28] !== a.options) {
    let q;
    if (i[30] !== f)
      (q = (Y) =>
        !f && Y.value === "accept_opt_in"
          ? { ...Y, label: e(n, { dimColor: !0, children: Y.label }) }
          : Y),
        (i[30] = f),
        (i[31] = q);
    else q = i[31];
    k = a.options.map(q);
    (i[27] = f), (i[28] = a.options), (i[29] = k);
  } else k = i[29];
  let q;
  if (i[32] !== m || i[33] !== w || i[34] !== ee)
    (q = () => (m ? ee() : w())), (i[32] = m), (i[33] = w), (i[34] = ee), (i[35] = q);
  else q = i[35];
  let oe;
  if (i[36] === R)
    (oe = () => {
      P.current = !1;
    }),
      (i[36] = oe);
  else oe = i[36];
  let E;
  if (i[37] !== A || i[38] !== Q || i[39] !== a || i[40] !== G || i[41] !== k || i[42] !== q)
    (E = e(
      yt,
      { ...a, options: k, selectedValue: A, refuseInput: q, onFocus: oe, onChange: Q },
      G,
    )),
      (i[37] = A),
      (i[38] = Q),
      (i[39] = a),
      (i[40] = G),
      (i[41] = k),
      (i[42] = q),
      (i[43] = E);
  else E = i[43];
  let te;
  if (i[44] !== E || i[45] !== h.note)
    (te = e(g, { flexDirection: "column", onPaste: he, children: E })),
      (i[44] = E),
      (i[45] = h.note),
      (i[46] = te);
  else te = i[46];
  return te;
}
function Ft() {
  l("tengu_grove_privacy_settings_viewed", {});
}
var wo = ` _____________
 |          \\  \\
 | NEW TERMS \\__\\
 |              |
 |  ----------  |
 |  ----------  |
 |  ----------  |
 |  ----------  |
 |  ----------  |
 |              |
 |______________|`;
function DBn() {
  let d = v(1),
    i;
  if (d[0] === R)
    (i = e(xO, {
      children: e(g, {
        flexShrink: 0,
        children: e(n, { color: "professionalBlue", children: wo }),
      }),
    })),
      (d[0] = i);
  else i = d[0];
  return i;
}
var Ne = { label: "Accept terms \xB7 Help improve our AI models: OFF", value: "accept_opt_out" };
function uo() {
  let d = v(9),
    i;
  if (d[0] === R)
    (i = r(n, {
      children: [
        "An update to our Consumer Terms and Privacy Policy will take effect on",
        " ",
        e(n, { bold: !0, children: "October 8, 2025" }),
        ". You can accept the updated terms today.",
      ],
    })),
      (d[0] = i);
  else i = d[0];
  let s;
  if (d[1] === R) (s = e(n, { children: "What's changing?" })), (d[1] = s);
  else s = d[1];
  let a, o;
  if (d[2] === R)
    (a = e(n, { children: "\xB7 " })),
      (o = e(n, { bold: !0, children: "Help improve our AI models " })),
      (d[2] = a),
      (d[3] = o);
  else (a = d[2]), (o = d[3]);
  let h;
  if (d[4] === R)
    (h = e(g, {
      paddingLeft: 1,
      children: r(n, {
        children: [
          a,
          o,
          r(n, {
            children: [
              "\u2014 Allow the use of your chats and coding sessions to train and improve Anthropic AI models. Change anytime in your Privacy Settings (",
              e(Rn, { url: "https://claude.ai/settings/data-privacy-controls" }),
              ").",
            ],
          }),
        ],
      }),
    })),
      (d[4] = h);
  else h = d[4];
  let W;
  if (d[5] === R)
    (W = r(g, {
      flexDirection: "column",
      children: [
        s,
        h,
        e(g, {
          paddingLeft: 1,
          children: r(n, {
            children: [
              e(n, { children: "\xB7 " }),
              e(n, { bold: !0, children: "Updates to data retention " }),
              e(n, {
                children:
                  "\u2014 To help us improve our AI models and safety protections, we're extending data retention to 5 years.",
              }),
            ],
          }),
        }),
      ],
    })),
      (d[5] = W);
  else W = d[5];
  let C;
  if (d[6] === R)
    (C = e(Rn, { url: "https://www.anthropic.com/news/updates-to-our-consumer-terms" })),
      (d[6] = C);
  else C = d[6];
  let t;
  if (d[7] === R) (t = e(Rn, { url: "https://anthropic.com/legal/terms" })), (d[7] = t);
  else t = d[7];
  let w;
  if (d[8] === R)
    (w = r(de, {
      children: [
        i,
        W,
        r(n, {
          children: [
            "Learn more (",
            C,
            ") or read the updated Consumer Terms (",
            t,
            ") and Privacy Policy (",
            e(Rn, { url: "https://anthropic.com/legal/privacy" }),
            ")",
          ],
        }),
      ],
    })),
      (d[8] = w);
  else w = d[8];
  return w;
}
function Tft(d) {
  let o = v(18),
    { gap: i, sentenceRef: s } = d,
    a = i === void 0 ? 1 : i,
    h;
  if (o[0] === R)
    (h = e(n, { children: "We've updated our Consumer Terms and Privacy Policy." })), (o[0] = h);
  else h = o[0];
  let W;
  if (o[1] === R) (W = e(n, { children: "What's changing?" })), (o[1] = W);
  else W = o[1];
  let C;
  if (o[2] === R) (C = e(n, { bold: !0, children: "Help improve our AI models" })), (o[2] = C);
  else C = o[2];
  let t;
  if (o[3] !== s) (t = e(g, { ref: s })), (o[3] = s), (o[4] = t);
  else t = o[4];
  let w, f;
  if (o[5] === R)
    (w = e(n, {
      children:
        "Allow the use of your chats and coding sessions to train and improve Anthropic AI models. You can change this anytime in Privacy Settings",
    })),
      (f = e(Rn, { url: "https://claude.ai/settings/data-privacy-controls" })),
      (o[5] = w),
      (o[6] = f);
  else (w = o[5]), (f = o[6]);
  let A;
  if (o[7] !== t)
    (A = r(g, { flexDirection: "column", children: [C, t, w, f] })), (o[7] = t), (o[8] = A);
  else A = o[8];
  let I;
  if (o[9] === R)
    (I = r(g, {
      flexDirection: "column",
      children: [
        e(n, { bold: !0, children: "How this affects data retention" }),
        e(n, {
          children:
            "Turning ON the improve Claude setting extends data retention from 30 days to 5 years. Turning it OFF keeps the default 30-day data retention. Delete data anytime.",
        }),
      ],
    })),
      (o[9] = I);
  else I = o[9];
  let G;
  if (o[10] !== a || o[11] !== A)
    (G = r(g, { flexDirection: "column", gap: a, children: [W, A, I] })),
      (o[10] = a),
      (o[11] = A),
      (o[12] = G);
  else G = o[12];
  let ce;
  if (o[13] === R)
    (ce = e(Rn, { url: "https://www.anthropic.com/news/updates-to-our-consumer-terms" })),
      (o[13] = ce);
  else ce = o[13];
  let P;
  if (o[14] === R) (P = e(Rn, { url: "https://anthropic.com/legal/terms" })), (o[14] = P);
  else P = o[14];
  let X;
  if (o[15] === R)
    (X = r(n, {
      children: [
        "Learn more (",
        ce,
        ") or read the updated Consumer Terms (",
        P,
        ") and Privacy Policy (",
        e(Rn, { url: "https://anthropic.com/legal/privacy" }),
        ")",
      ],
    })),
      (o[15] = X);
  else X = o[15];
  let m;
  if (o[16] !== G) (m = r(de, { children: [h, G, X] })), (o[16] = G), (o[17] = m);
  else m = o[17];
  return m;
}
function Ge(d) {
  return d.finally(Ut(() => d));
}
function Qcs(d) {
  let c = v(77),
    { showIfAlreadyViewed: i, location: s, confirmSave: a, onDone: o, onOffPicked: h } = d,
    [W, C] = _(null),
    [t, w] = _(null),
    [f, A] = _(!1);
  I1(!t?.domain_excluded && !t?.grove_locked_by_claude_science);
  let I = O(!1),
    [G, ce] = _(!1),
    [P, X] = _(),
    { credentials: m, storageV5: x } = Xe(),
    F = Ee(),
    le,
    B;
  if (c[0] !== m || c[1] !== s || c[2] !== o || c[3] !== i || c[4] !== x)
    (le = () => {
      let S = async function S() {
        let [ve, j] = await Promise.all([A8(m), Dle(m)]);
        if (ve.success) hKn(ve.data, x, m);
        let u = j.success ? j.data : null;
        w(u);
        let De = sTs(ve, j, i);
        if ((C(De), !De)) {
          o("skip_rendering");
          return;
        }
        rTs(m),
          l("tengu_grove_policy_viewed", {
            location: p(s),
            dismissable: u?.notice_is_grace_period,
          });
      };
      S();
    }),
      (B = [i, s, o, m, x]),
      (c[0] = m),
      (c[1] = s),
      (c[2] = o),
      (c[3] = i),
      (c[4] = x),
      (c[5] = le),
      (c[6] = B);
  else (le = c[5]), (B = c[6]);
  if ((D(le, B), W === null)) {
    let K;
    if (c[7] !== s || c[8] !== F)
      (K =
        s === "settings"
          ? null
          : e(ud, {
              onKeyDown: (Q) => {
                if (TP(Q) || Q.name === "return") F.note();
              },
              onPaste: F.note,
              children: null,
            })),
        (c[7] = s),
        (c[8] = F),
        (c[9] = K);
    else K = c[9];
    return K;
  }
  if (!W) {
    return null;
  }
  let K;
  if (
    c[10] !== a ||
    c[11] !== m ||
    c[12] !== t?.notice_is_grace_period ||
    c[13] !== o ||
    c[14] !== h
  )
    (K = async function k(H) {
      if (H !== "defer" && H !== "escape") {
        if ((A(!0), H === "accept_opt_out")) (I.current = !0), h?.();
      }
      if ((H === "accept_opt_in" || H === "accept_opt_out") && a && !(await a(X))) {
        return;
      }
      he: switch (H) {
        case "accept_opt_in": {
          if (I.current) {
            return;
          }
          let ee = (await mKn(!0, m, { onlyIfUnset: !0 })) === !1;
          if (
            (l("tengu_grove_policy_submitted", {
              state: !ee,
              dismissable: t?.notice_is_grace_period,
            }),
            I.current)
          ) {
            return;
          }
          if (ee) {
            ce(!0);
            return;
          }
          break he;
        }
        case "accept_opt_out": {
          await mKn(!1, m),
            l("tengu_grove_policy_submitted", {
              state: !1,
              dismissable: t?.notice_is_grace_period,
            });
          break he;
        }
        case "defer": {
          l("tengu_grove_policy_dismissed", { state: !0 });
          break he;
        }
        case "escape": {
          l("tengu_grove_policy_escaped", {});
        }
      }
      o(H);
    }),
      (c[10] = a),
      (c[11] = m),
      (c[12] = t?.notice_is_grace_period),
      (c[13] = o),
      (c[14] = h),
      (c[15] = K);
  else K = c[15];
  let k = K,
    q;
  if (c[16] !== t?.domain_excluded || c[17] !== f)
    (q = t?.domain_excluded
      ? [
          {
            label:
              "Accept terms \xB7 Help improve our AI models: OFF (for emails with your domain)",
            value: "accept_opt_out",
          },
        ]
      : [
          {
            label: "Accept terms \xB7 Help improve our AI models: ON",
            value: "accept_opt_in",
            disabled: f,
          },
          Ne,
        ]),
      (c[16] = t?.domain_excluded),
      (c[17] = f),
      (c[18] = q);
  else q = c[18];
  let Y = q;
  if (t?.grove_locked_by_claude_science) {
    let oe;
    if (c[19] === R) (oe = [Ne]), (c[19] = oe);
    else oe = c[19];
    Y = oe;
  }
  let oe;
  if (c[20] !== t?.notice_is_grace_period || c[21] !== k)
    (oe = function E() {
      if (t?.notice_is_grace_period) {
        k("defer");
        return;
      }
      k("escape");
    }),
      (c[20] = t?.notice_is_grace_period),
      (c[21] = k),
      (c[22] = oe);
  else oe = c[22];
  let E = oe,
    te;
  if (c[23] !== o)
    (te = function Z() {
      o("accept_opt_out");
    }),
      (c[23] = o),
      (c[24] = te);
  else te = c[24];
  let Z = te;
  if (P) {
    let y;
    if (c[25] !== o) (y = () => o("escape")), (c[25] = o), (c[26] = y);
    else y = c[26];
    let b;
    if (c[27] !== P) (b = e(Ga, { error: P })), (c[27] = P), (c[28] = b);
    else b = c[28];
    let N;
    if (c[29] !== y || c[30] !== b)
      (N = e(Rb, { title: "Help improve our AI models", onClose: y, children: b })),
        (c[29] = y),
        (c[30] = b),
        (c[31] = N);
    else N = c[31];
    return N;
  }
  if (G) {
    const y = s !== "settings";
    let b;
    if (c[32] === R)
      (b = r(ft, {
        children: [
          e(Ae, { chord: "enter", action: "continue" }),
          e(Ae, { chord: "escape", action: "close" }),
        ],
      })),
        (c[32] = b);
    else b = c[32];
    let N;
    if (c[33] !== Z) (N = [{ action: "confirm:yes", run: Z }]), (c[33] = Z), (c[34] = N);
    else N = c[34];
    let J;
    if (c[35] === R)
      (J = e(n, {
        children:
          "This setting wasn't turned on. It's off for your account. You can review it any time with /privacy-settings.",
      })),
        (c[35] = J);
    else J = c[35];
    let L;
    if (c[36] !== N)
      (L = e(Ea, { scope: "Confirmation", claimFocus: !0, bindings: N, children: J })),
        (c[36] = N),
        (c[37] = L);
    else L = c[37];
    let ue;
    if (c[38] !== Z || c[39] !== L || c[40] !== y)
      (ue = e(Je, {
        title: "Help improve our AI models",
        color: "professionalBlue",
        onCancel: Z,
        exitOnCtrlCD: y,
        inputGuide: b,
        children: L,
      })),
        (c[38] = Z),
        (c[39] = L),
        (c[40] = y),
        (c[41] = ue);
    else ue = c[41];
    return ue;
  }
  const y = s !== "settings" || f;
  let b;
  if (c[42] !== f)
    (b = f ? e(n, { children: "Saving\u2026" }) : e(Ae, { chord: "enter", action: "confirm" })),
      (c[42] = f),
      (c[43] = b);
  else b = c[43];
  let N;
  if (c[44] !== f || c[45] !== s)
    (N = !(f && s === "settings") && e(Ae, { chord: "escape", action: "cancel" })),
      (c[44] = f),
      (c[45] = s),
      (c[46] = N);
  else N = c[46];
  let J;
  if (c[47] !== b || c[48] !== N)
    (J = r(ft, { children: [b, N] })), (c[47] = b), (c[48] = N), (c[49] = J);
  else J = c[49];
  let L;
  if (c[50] !== t?.notice_is_grace_period)
    (L = e(g, {
      flexDirection: "column",
      gap: 1,
      flexGrow: 1,
      children: t?.notice_is_grace_period ? e(uo, {}) : e(Tft, {}),
    })),
      (c[50] = t?.notice_is_grace_period),
      (c[51] = L);
  else L = c[51];
  let ue;
  if (c[52] === R) (ue = e(DBn, {})), (c[52] = ue);
  else ue = c[52];
  let U;
  if (c[53] !== L)
    (U = r(g, { flexDirection: "row", children: [L, ue] })), (c[53] = L), (c[54] = U);
  else U = c[54];
  let T;
  if (c[55] === R)
    (T = r(g, {
      flexDirection: "column",
      children: [
        e(n, { bold: !0, children: "Please select how you'd like to continue" }),
        e(n, { children: "Your choice takes effect immediately upon confirmation." }),
      ],
    })),
      (c[55] = T);
  else T = c[55];
  const ye = s !== "settings",
    pe = t?.notice_is_grace_period ? "defer" : "accept_opt_out";
  let _e;
  if (c[56] !== t?.notice_is_grace_period || c[57] !== f)
    (_e = t?.notice_is_grace_period ? [{ label: "Not now", value: "defer", disabled: f }] : []),
      (c[56] = t?.notice_is_grace_period),
      (c[57] = f),
      (c[58] = _e);
  else _e = c[58];
  let Ce;
  if (c[59] !== Y || c[60] !== _e) (Ce = [...Y, ..._e]), (c[59] = Y), (c[60] = _e), (c[61] = Ce);
  else Ce = c[61];
  let ne;
  if (c[62] !== k)
    (ne = async (fe) => {
      if (fe === "defer" && I.current) {
        return;
      }
      let Te = k(fe);
      await (fe === "accept_opt_out" ? Ge(Te) : Te);
    }),
      (c[62] = k),
      (c[63] = ne);
  else ne = c[63];
  let ie;
  if (c[64] !== E || c[65] !== ye || c[66] !== pe || c[67] !== Ce || c[68] !== ne || c[69] !== F)
    (ie = r(g, {
      flexDirection: "column",
      gap: 1,
      children: [
        T,
        e(Pe, {
          isAtStartup: ye,
          typedText: F,
          declineValue: pe,
          options: Ce,
          onChange: ne,
          onCancel: E,
        }),
      ],
    })),
      (c[64] = E),
      (c[65] = ye),
      (c[66] = pe),
      (c[67] = Ce),
      (c[68] = ne),
      (c[69] = F),
      (c[70] = ie);
  else ie = c[70];
  let we;
  if (c[71] !== E || c[72] !== J || c[73] !== U || c[74] !== ie || c[75] !== y)
    (we = r(Je, {
      title: "Updates to Consumer Terms and Policies",
      color: "professionalBlue",
      onCancel: E,
      exitOnCtrlCD: y,
      inputGuide: J,
      children: [U, ie],
    })),
      (c[71] = E),
      (c[72] = J),
      (c[73] = U),
      (c[74] = ie),
      (c[75] = y),
      (c[76] = we);
  else we = c[76];
  return we;
}
var LBn = "Couldn't confirm your choice was saved";
function Zcs(d) {
  let u = v(48),
    {
      settings: i,
      domainExcluded: s,
      lockedByClaudeScience: a,
      confirmSave: o,
      readStored: h,
      onDone: W,
      onChoose: C,
    } = d,
    [t, w] = _(i.grove_enabled),
    { refuseInput: f } = Z6(),
    A = kr(z),
    I = O(i.grove_enabled),
    { credentials: G } = Xe(),
    [ce, P] = _(),
    [X, m] = _(),
    x = s || a || !!ce,
    [F, c] = _(!1),
    le = O(!1),
    [B, ve] = _(!1),
    j = O(!1),
    De;
  if (u[0] === R) (De = []), (u[0] = De);
  else De = u[0];
  D(Ft, De);
  let S = B && !F,
    K = Or(W),
    Q;
  if (u[1] !== K || u[2] !== S)
    (Q = () => {
      if (S) K();
    }),
      (u[1] = K),
      (u[2] = S),
      (u[3] = Q);
  else Q = u[3];
  let H;
  if (u[4] !== S) (H = [S]), (u[4] = S), (u[5] = H);
  else H = u[5];
  D(Q, H);
  let ee;
  if (u[6] === R)
    (ee = function k(he) {
      (I.current = he), w(he);
    }),
      (u[6] = ee);
  else ee = u[6];
  let k = ee,
    q;
  if (u[7] !== o || u[8] !== G || u[9] !== h)
    (q = async function te(Y) {
      if (!(await o(P))) {
        k(!Y);
        return;
      }
      m(void 0);
      let oe = await mKn(Y, G);
      if (j.current) {
        return;
      }
      let E = oe ?? (await h());
      if ((k(E ?? !0), E !== Y)) m(E === void 0 ? LBn : Zfe.SAVE_FAILED);
    }),
      (u[7] = o),
      (u[8] = G),
      (u[9] = h),
      (u[10] = q);
  else q = u[10];
  let te = q,
    Z;
  if (u[11] !== x || u[12] !== C || u[13] !== f || u[14] !== te)
    (Z = function L(y) {
      if (y.ctrl || y.meta) {
        return;
      }
      if (!x && (y.key === "tab" || y.key === "return" || y.key === " ")) {
        y.preventDefault();
        let b = !I.current;
        let N = f(b, qft(), z);
        if ((b && N) || le.current || j.current) {
          return;
        }
        C?.(b), (le.current = !0), c(!0), k(b);
        let J = te(b);
        (b ? J : Ge(J)).finally(() => {
          (le.current = !1), c(!1);
        });
      }
    }),
      (u[11] = x),
      (u[12] = C),
      (u[13] = f),
      (u[14] = te),
      (u[15] = Z);
  else Z = u[15];
  let L = Z,
    ue;
  if (u[16] !== A)
    (ue = A
      ? e(n, { color: "error", children: "false" })
      : e(n, { dimColor: !0, children: "false" })),
      (u[16] = A),
      (u[17] = ue);
  else ue = u[17];
  let U = ue;
  if (a) {
    let T;
    if (u[18] === R) (T = e(n, { dimColor: !0, children: "false" })), (u[18] = T);
    else T = u[18];
    U = T;
  } else if (s) {
    let T;
    if (u[19] === R)
      (T = e(n, { color: "error", children: "false (for emails with your domain)" })), (u[19] = T);
    else T = u[19];
    U = T;
  } else if (X === LBn) {
    let T;
    if (u[20] === R) (T = e(n, { dimColor: !0, children: "true" })), (u[20] = T);
    else T = u[20];
    U = T;
  } else if (t) {
    let T;
    if (u[21] === R) (T = e(n, { color: "success", children: "true" })), (u[21] = T);
    else T = u[21];
    U = T;
  }
  let T;
  if (u[22] === R)
    (T = () => {
      (j.current = !0), ve(!0);
    }),
      (u[22] = T);
  else T = u[22];
  const ye = F || x ? "close" : "cancel";
  let pe;
  if (u[23] !== B || u[24] !== S || u[25] !== F || u[26] !== x)
    (pe = S
      ? "Closing\u2026"
      : B
        ? "Saving\u2026"
        : F
          ? r(ft, {
              children: [
                e(n, { children: "Saving\u2026" }),
                e(Ae, { chord: "escape", action: "close" }),
              ],
            })
          : x
            ? void 0
            : r(ft, {
                children: [
                  e(Ae, { chord: ["enter", "tab", "space"], action: "toggle" }),
                  e(Ae, { chord: "escape", action: "cancel" }),
                ],
              })),
      (u[23] = B),
      (u[24] = S),
      (u[25] = F),
      (u[26] = x),
      (u[27] = pe);
  else pe = u[27];
  let _e;
  if (u[28] === R)
    (_e = r(n, {
      children: [
        "Review and manage your privacy settings at",
        " ",
        e(Rn, { url: "https://claude.ai/settings/data-privacy-controls" }),
      ],
    })),
      (u[28] = _e);
  else _e = u[28];
  let Ce;
  if (u[29] === R)
    (Ce = e(g, {
      width: 43,
      children: e(n, { bold: !0, children: "Help improve our AI models" }),
    })),
      (u[29] = Ce);
  else Ce = u[29];
  let ne;
  if (u[30] !== U)
    (ne = r(g, { gap: 1, children: [Ce, e(g, { minWidth: 5, children: U })] })),
      (u[30] = U),
      (u[31] = ne);
  else ne = u[31];
  let fe;
  if (u[32] !== a)
    (fe = a && e(n, { dimColor: !0, children: "Not available for this account." })),
      (u[32] = a),
      (u[33] = fe);
  else fe = u[33];
  const Te = ce ?? X;
  let ie;
  if (u[34] !== Te) (ie = e(iG, { children: e(Ga, { error: Te }) })), (u[34] = Te), (u[35] = ie);
  else ie = u[35];
  let we;
  if (u[36] !== ne || u[37] !== fe || u[38] !== ie)
    (we = r(g, { flexDirection: "column", children: [ne, fe, ie] })),
      (u[36] = ne),
      (u[37] = fe),
      (u[38] = ie),
      (u[39] = we);
  else we = u[39];
  let Fe;
  if (u[40] !== L || u[41] !== we)
    (Fe = r(ud, { gap: 1, onKeyDown: L, children: [_e, we] })),
      (u[40] = L),
      (u[41] = we),
      (u[42] = Fe);
  else Fe = u[42];
  let Yo;
  if (u[43] !== B || u[44] !== pe || u[45] !== Fe || u[46] !== ye)
    (Yo = e(Je, {
      title: "Data privacy",
      color: "professionalBlue",
      onCancel: T,
      exitOnCtrlCD: B,
      escapeAction: ye,
      inputGuide: pe,
      children: Fe,
    })),
      (u[43] = B),
      (u[44] = pe),
      (u[45] = Fe),
      (u[46] = ye),
      (u[47] = Yo);
  else Yo = u[47];
  return Yo;
}
export { Zfe, vft, MBn, Eft, DBn, Tft, Qcs, LBn, Zcs };
