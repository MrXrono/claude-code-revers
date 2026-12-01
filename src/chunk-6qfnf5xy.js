// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vc, g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { a_ } from "/$bunfs/root/chunk-ktps2eny.js";
import { P, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { R6, g_e, yWa, _Wa, SWa, wWa, Yci } from "/$bunfs/root/chunk-km97xqf9.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Fd, Dk, Lk, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { Ol } from "/$bunfs/root/chunk-n6tgqg1q.js";
import { zBn } from "/$bunfs/root/chunk-kjsz6bzc.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function bt(Dt) {
  return Dt + 1;
}
function vt(Ot, _t) {
  return r(
    g,
    {
      paddingLeft: 2,
      flexDirection: "row",
      children: [e(n, { dimColor: !0, children: "\xB7 " }), e(n, { children: Ot })],
    },
    _t,
  );
}
function Ct(jt, zt) {
  return r(
    g,
    {
      paddingLeft: 2,
      flexDirection: "row",
      children: [e(n, { dimColor: !0, children: "\xB7 " }), e(n, { children: jt })],
    },
    `tail-${zt}`,
  );
}
var N = 20,
  _n = 40,
  jn = 14,
  zn = 4,
  Nn = 6;
function Q(t, s) {
  let a = Math.max(1, s - Nn);
  return (
    It(
      Vc(t, a, "wrap"),
      `
`,
    ) + 1
  );
}
function rn(t, s, a) {
  let c = jn + a.reduce((l, u) => l + Q(u, s), 0);
  return Math.min(_n, t - c);
}
function Z(t, s, a, c, l, u) {
  let h = a ? `(at most ${N} are listed)` : "(list trimmed to fit the screen)",
    d =
      (c > 0 ? `, ${c} executing ${P(c, "a command", "commands")}` : "") +
      (l > 0 ? `, ${l} ${P(l, "sandbox setting")}` : "") +
      (u > 0 ? `, ${u} ${P(u, "isolation setting")}` : "");
  return s
    ? `\u22EF and ${t} more not shown ${h}${d} \u2014 choose No unless you expected every one of these settings`
    : `${t} ${P(t, "setting")} not shown ${h}${d} \u2014 choose No unless you expected every one of these settings`;
}
function an(t, s, a) {
  if (t.length === 0) return { head: [], tail: [], elided: 0 };
  let c = t.map((p) => Q(p, s)),
    l = c.reduce((p, i) => p + i, 0),
    u = Math.max(
      Q(Z(t.length, !0, !1, t.length, t.length, t.length), s),
      Q(Z(t.length, !0, !0, t.length, t.length, t.length), s),
    );
  if (t.length <= N && l <= Math.max(a, u)) return { head: t, tail: [], elided: 0 };
  let h = u,
    d = 0,
    o = t.length,
    m = (p) => h + c[p] <= a;
  if (m(0)) (h += c[0]), (d = 1);
  while (o - 1 >= Math.max(d, t.length - zn) && o - 1 > 0 && m(o - 1)) o--, (h += c[o]);
  while (d < o && d + (t.length - o) < N && m(d)) (h += c[d]), d++;
  return { head: t.slice(0, d), tail: t.slice(o), elided: o - d };
}
function dn(t, { commandRows: s, sandboxRows: a, isolationRows: c, envRows: l, categoryRows: u }) {
  let h = U(Object.values(t.payloadSlots), (m) => m?.shellSettings.hooks !== void 0),
    d = s.length - h,
    o = [];
  if (d > 0) o.push(`${P(d, "command setting")} \xD7${d}`);
  if (a.length > 0) o.push(`${P(a.length, "sandbox setting")} \xD7${a.length}`);
  if (c.length > 0) o.push(`${P(c.length, "isolation setting")} \xD7${c.length}`);
  if (l.length > 0) o.push(`${P(l.length, "env var")} \xD7${l.length}`);
  if (u.length > 0 || h > 0) o.push("hooks");
  return o.join(", ");
}
var I = {
    intro:
      "Your organization has configured managed settings that could allow execution of arbitrary code or interception of your prompts and responses.",
    listLabel: "Settings requiring approval:",
    advice:
      "Only accept if you trust your organization's IT administration and expect these settings to be configured.",
    risk: "these can run code or redirect traffic on this machine.",
  },
  cn = {
    intro:
      "Your organization has configured Claude Code to send telemetry to the destination below. Depending on your organization's settings, this can include the content of your prompts and responses.",
    listLabel: "Telemetry destination:",
    advice: "Only accept if you recognize this as your organization's telemetry collector.",
    risk: "this redirects where telemetry from this machine is sent.",
  },
  ln = {
    intro:
      "Your organization has configured virtual machine (VM) isolation settings for Claude Code on this machine.",
    listLabel: I.listLabel,
    advice: I.advice,
    risk: "these can change where Claude Code runs or what it can connect to.",
  },
  un = {
    intro:
      "Your organization's settings name a Google Cloud project, region, or Foundry resource for Claude Code.",
    listLabel: I.listLabel,
    advice: I.advice,
    risk: "these can change where your prompts and Claude's responses go.",
  },
  w = Ki;
function jRt(t) {
  let s = v(2),
    a;
  if (s[0] !== t) (a = e(_e, { ...t }, t.reveal)), (s[0] = t), (s[1] = a);
  else a = s[1];
  return a;
}
function _e(t) {
  let i = v(98),
    {
      settings: s,
      baseline: a,
      reveal: c,
      onAccept: l,
      onReject: u,
      wouldTakeAnswer: h,
      answerWindowMs: d,
    } = t,
    o = c !== "default",
    { columns: m, rows: p } = Ke(),
    W,
    C,
    M,
    je,
    T,
    Y,
    ze,
    Ne,
    $n;
  if (i[0] !== a || i[1] !== m || i[2] !== s || i[3] !== p) {
    let kn = R6(s);
    let F = yWa(a, kn);
    let A = g_e(F.changed) ? F.changed : kn;
    C = _Wa(A, s) ? cn : SWa(A, s) ? ln : Yci(A, s) ? un : I;
    let We = A === F.changed ? F.unchangedCount : 0;
    let O = F.removedCount;
    M =
      We > 0
        ? `\uFF0B ${We} other active ${P(We, "setting")} unchanged since your last approval`
        : null;
    let G;
    if (i[13] !== O)
      (G =
        O > 0
          ? `\u2212 ${O} previously approved ${P(O, "setting")} no longer ${O === 1 ? "requires" : "require"} approval`
          : null),
        (i[13] = O),
        (i[14] = G);
    else G = i[14];
    T = G;
    let En = wWa(A);
    Y = `Approving applies: ${dn(A, En)} \u2014 ${C.risk}`;
    let xt = rn(p, m, [C.intro, C.advice, Y, ...(M ? [M] : []), ...(T ? [T] : [])]);
    let { commandRows: H, sandboxRows: ee, isolationRows: ne, envRows: Lt, categoryRows: Rt } = En;
    W = H;
    Ne = ee;
    je = ne;
    ze = [...W, ...Ne, ...je, ...Lt, ...Rt];
    $n = an(ze, m, xt);
    (i[0] = a),
      (i[1] = m),
      (i[2] = s),
      (i[3] = p),
      (i[4] = W),
      (i[5] = C),
      (i[6] = M),
      (i[7] = je),
      (i[8] = T),
      (i[9] = Y),
      (i[10] = ze),
      (i[11] = Ne),
      (i[12] = $n);
  } else
    (W = i[4]),
      (C = i[5]),
      (M = i[6]),
      (je = i[7]),
      (T = i[8]),
      (Y = i[9]),
      (ze = i[10]),
      (Ne = i[11]),
      ($n = i[12]);
  let q = $n,
    Ye = q.head.length,
    Fe = ze.length - q.tail.length,
    Ge = Math.max(0, Math.min(W.length, Fe) - Ye),
    Pe = W.length + Ne.length,
    qe = Math.max(0, Math.min(Pe, Fe) - Math.max(W.length, Ye)),
    $t = Pe + je.length,
    Je = Math.max(0, Math.min($t, Fe) - Math.max(Pe, Ye)),
    G;
  if (
    i[15] !== C ||
    i[16] !== Ge ||
    i[17] !== Je ||
    i[18] !== qe ||
    i[19] !== M ||
    i[20] !== T ||
    i[21] !== Y ||
    i[22] !== q
  )
    (G = {
      ...q,
      elidedCommandCount: Ge,
      elidedSandboxCount: qe,
      elidedIsolationCount: Je,
      copy: C,
      riskLine: Y,
      hiddenLine: M,
      removedLine: T,
    }),
      (i[15] = C),
      (i[16] = Ge),
      (i[17] = Je),
      (i[18] = qe),
      (i[19] = M),
      (i[20] = T),
      (i[21] = Y),
      (i[22] = q),
      (i[23] = G);
  else G = i[23];
  let {
      head: x,
      tail: L,
      elided: te,
      elidedCommandCount: Be,
      elidedSandboxCount: Xe,
      elidedIsolationCount: Ve,
      copy: f,
      riskLine: Qe,
      hiddenLine: ie,
      removedLine: se,
    } = G,
    H;
  if (i[24] !== l || i[25] !== u)
    (H = (kt) => (kt === "confirm" ? l() : u())), (i[24] = l), (i[25] = u), (i[26] = H);
  else H = i[26];
  let j = a_(H),
    Ue = Fd(w),
    { refusedWithin: Ze, noteRefused: He, epoch: Et } = va(),
    en = Dk(),
    [St, Mt] = _(0),
    ee;
  if (i[27] === R)
    (ee = () => {
      Mt(bt);
    }),
      (i[27] = ee);
  else ee = i[27];
  let ne;
  if (i[28] !== s) (ne = [s]), (i[28] = s), (i[29] = ne);
  else ne = i[29];
  D(ee, ne);
  let Tt = Lk(`${Et}:${St}`, w),
    Sn;
  if (i[30] !== o || i[31] !== Ue || i[32] !== He || i[33] !== Ze)
    (Sn = function k() {
      if (!o) {
        return !1;
      }
      if (Ue() || Ze(w)) {
        return (He(), !0);
      }
      return !1;
    }),
      (i[30] = o),
      (i[31] = Ue),
      (i[32] = He),
      (i[33] = Ze),
      (i[34] = Sn);
  else Sn = i[34];
  let k = Sn,
    In;
  if (i[35] !== k || i[36] !== h)
    (In = function re() {
      if (k()) {
        return !0;
      }
      return h?.() === !1;
    }),
      (i[35] = k),
      (i[36] = h),
      (i[37] = In);
  else In = i[37];
  let re = In,
    Mn;
  if (i[38] !== j || i[39] !== k)
    (Mn = function b(At) {
      if (k()) {
        return;
      }
      j.answer(At);
    }),
      (i[38] = j),
      (i[39] = k),
      (i[40] = Mn);
  else Mn = i[40];
  let b = Mn,
    Tn;
  if (i[41] !== b) (Tn = () => b("cancel")), (i[41] = b), (i[42] = Tn);
  else Tn = i[42];
  let An;
  if (i[43] === R) (An = { context: "Confirmation" }), (i[43] = An);
  else An = i[43];
  Gn("confirm:no", Tn, An);
  let ae;
  if (i[44] !== f.intro) (ae = e(n, { children: f.intro })), (i[44] = f.intro), (i[45] = ae);
  else ae = i[45];
  let de;
  if (i[46] !== f.listLabel)
    (de = e(n, { dimColor: !0, children: f.listLabel })), (i[46] = f.listLabel), (i[47] = de);
  else de = i[47];
  let ce;
  if (i[48] !== x) (ce = x.map(vt)), (i[48] = x), (i[49] = ce);
  else ce = i[49];
  let le;
  if (
    i[50] !== te ||
    i[51] !== Be ||
    i[52] !== Ve ||
    i[53] !== Xe ||
    i[54] !== x.length ||
    i[55] !== L.length
  )
    (le =
      te > 0 &&
      e(g, {
        paddingLeft: 2,
        children: e(n, {
          color: "warning",
          children: Z(te, x.length + L.length > 0, x.length + L.length === N, Be, Xe, Ve),
        }),
      })),
      (i[50] = te),
      (i[51] = Be),
      (i[52] = Ve),
      (i[53] = Xe),
      (i[54] = x.length),
      (i[55] = L.length),
      (i[56] = le);
  else le = i[56];
  let ue;
  if (i[57] !== L) (ue = L.map(Ct)), (i[57] = L), (i[58] = ue);
  else ue = i[58];
  let he;
  if (i[59] !== ie)
    (he = ie && e(g, { paddingLeft: 2, children: e(n, { dimColor: !0, children: ie }) })),
      (i[59] = ie),
      (i[60] = he);
  else he = i[60];
  let me;
  if (i[61] !== se)
    (me = se && e(g, { paddingLeft: 2, children: e(n, { dimColor: !0, children: se }) })),
      (i[61] = se),
      (i[62] = me);
  else me = i[62];
  let ge;
  if (i[63] !== de || i[64] !== ce || i[65] !== le || i[66] !== ue || i[67] !== he || i[68] !== me)
    (ge = r(g, { flexDirection: "column", children: [de, ce, le, ue, he, me] })),
      (i[63] = de),
      (i[64] = ce),
      (i[65] = le),
      (i[66] = ue),
      (i[67] = he),
      (i[68] = me),
      (i[69] = ge);
  else ge = i[69];
  let pe;
  if (i[70] !== f.advice) (pe = e(n, { children: f.advice })), (i[70] = f.advice), (i[71] = pe);
  else pe = i[71];
  let fe;
  if (i[72] !== Qe) (fe = e(n, { color: "warning", children: Qe })), (i[72] = Qe), (i[73] = fe);
  else fe = i[73];
  const nn = o ? `${j.attempts}:${Tt.remountKey}` : `${j.attempts}`,
    tn = o ? w : d,
    on = o ? "cancel" : (j.refused ?? "confirm");
  let we, ye;
  if (i[74] !== b)
    (we = () => b("confirm")), (ye = () => b("cancel")), (i[74] = b), (i[75] = we), (i[76] = ye);
  else (we = i[75]), (ye = i[76]);
  let be;
  if (
    i[77] !== o ||
    i[78] !== re ||
    i[79] !== en ||
    i[80] !== nn ||
    i[81] !== tn ||
    i[82] !== on ||
    i[83] !== we ||
    i[84] !== ye
  )
    (be = e(
      qr,
      {
        openedAt: en,
        windowMs: tn,
        refuseInput: re,
        confirmLabel: "Yes, I trust these settings",
        cancelLabel: "No, exit Claude Code",
        cancelFirst: o,
        focus: on,
        hideIndexes: o,
        disablePrintableKeybindings: o,
        onConfirm: we,
        onCancel: ye,
      },
      nn,
    )),
      (i[77] = o),
      (i[78] = re),
      (i[79] = en),
      (i[80] = nn),
      (i[81] = tn),
      (i[82] = on),
      (i[83] = we),
      (i[84] = ye),
      (i[85] = be);
  else be = i[85];
  const sn = o ? "select" : "confirm";
  let ve;
  if (i[86] !== sn) (ve = e(Ae, { chord: "enter", action: sn })), (i[86] = sn), (i[87] = ve);
  else ve = i[87];
  let Dn;
  if (i[88] === R) (Dn = e(Ae, { chord: "escape", action: "exit" })), (i[88] = Dn);
  else Dn = i[88];
  let Ce;
  if (i[89] !== ve)
    (Ce = e(zBn, { children: r(ft, { children: [ve, Dn] }) })), (i[89] = ve), (i[90] = Ce);
  else Ce = i[90];
  let On;
  if (i[91] !== ae || i[92] !== ge || i[93] !== pe || i[94] !== fe || i[95] !== be || i[96] !== Ce)
    (On = e(Ol, {
      color: "warning",
      titleColor: "warning",
      title: "Managed settings require approval",
      children: r(g, {
        flexDirection: "column",
        gap: 1,
        paddingTop: 1,
        children: [ae, ge, pe, fe, be, Ce],
      }),
    })),
      (i[91] = ae),
      (i[92] = ge),
      (i[93] = pe),
      (i[94] = fe),
      (i[95] = be),
      (i[96] = Ce),
      (i[97] = On);
  else On = i[97];
  return On;
}
export { jRt };
