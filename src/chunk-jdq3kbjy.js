// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { spe, jft } from "/$bunfs/root/chunk-3by81zn1.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rKt } from "/$bunfs/root/chunk-zr9e8c4h.js";
import { HL, r7e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { $d, Je } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { wh } from "/$bunfs/root/chunk-3jjndvwz.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { qr } from "/$bunfs/root/chunk-npdh2m4n.js";
import { C2 } from "/$bunfs/root/chunk-2r6zw9fg.js";
import { OF } from "/$bunfs/root/chunk-wyts8cpz.js";
import { Ks } from "/$bunfs/root/chunk-935crwd3.js";
import { Ga } from "/$bunfs/root/chunk-30wtapgd.js";
import { rt } from "/$bunfs/root/chunk-j5a1qywb.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Kt } from "/$bunfs/root/chunk-h56r03bj.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
var ue = fn(null);
function l2t(b) {
  let m = v(24),
    { steps: t, stepProps: a, initialData: l, onCancel: d, title: o, exitOnCtrlCD: i } = b,
    f;
  if (m[0] !== l) (f = l === void 0 ? {} : l), (m[0] = l), (m[1] = f);
  else f = m[1];
  let c = f,
    k = i === void 0 ? !1 : i,
    p = spe(0, d),
    [g, x] = _(c),
    S = $d(k ? void 0 : d),
    u = S.pending ? `Press ${S.keyName} again to ${k ? "exit" : "cancel"}` : null,
    L;
  if (m[2] === R) (L = (ie) => x((q) => ({ ...q, ...ie }))), (m[2] = L);
  else L = m[2];
  let T;
  if (m[3] !== p) (T = () => p.push(p.top + 1)), (m[3] = p), (m[4] = T);
  else T = m[4];
  let A;
  if (m[5] !== p) (A = (Ke) => p.push(Ke)), (m[5] = p), (m[6] = A);
  else A = m[6];
  let ae;
  if (
    m[7] !== u ||
    m[8] !== p.back ||
    m[9] !== p.top ||
    m[10] !== T ||
    m[11] !== A ||
    m[12] !== o ||
    m[13] !== g
  )
    (ae = {
      currentStepIndex: p.top,
      wizardData: g,
      updateWizardData: L,
      goNext: T,
      goBack: p.back,
      goToStep: A,
      title: o,
      pendingExitHint: u,
    }),
      (m[7] = u),
      (m[8] = p.back),
      (m[9] = p.top),
      (m[10] = T),
      (m[11] = A),
      (m[12] = o),
      (m[13] = g),
      (m[14] = ae);
  else ae = m[14];
  let K = ae,
    y;
  if (m[15] !== a || m[16] !== t)
    (y = (h) => {
      let P = t[h];
      return P && e(P, { ...a });
    }),
      (m[15] = a),
      (m[16] = t),
      (m[17] = y);
  else y = m[17];
  let M;
  if (m[18] !== p || m[19] !== y)
    (M = e(rKt, { value: !0, children: e(jft, { stack: p, children: y }) })),
      (m[18] = p),
      (m[19] = y),
      (m[20] = M);
  else M = m[20];
  let O;
  if (m[21] !== K || m[22] !== M)
    (O = e(ue.Provider, { value: K, children: M })), (m[21] = K), (m[22] = M), (m[23] = O);
  else O = m[23];
  return O;
}
function ky() {
  let b = Se(ue);
  if (!b) throw Error("useWizard must be used within a WizardProvider");
  return b;
}
function CX(b) {
  let m = v(6),
    { currentStepIndex: t, title: a, goBack: l, pendingExitHint: d } = ky();
  const o = a || "Wizard",
    i = t > 0 ? "go back" : "cancel";
  let f;
  if (m[0] !== l || m[1] !== d || m[2] !== b || m[3] !== o || m[4] !== i)
    (f = { title: o, subtitle: b, onCancel: l, escapeAction: i, inputGuide: d }),
      (m[0] = l),
      (m[1] = d),
      (m[2] = b),
      (m[3] = o),
      (m[4] = i),
      (m[5] = f);
  else f = m[5];
  return f;
}
function TO(b) {
  let c = v(20),
    { color: t, children: a, subtitle: l, enterAction: d, takesEscape: o } = b,
    i = d === void 0 ? "select" : d,
    m = o === void 0 ? !1 : o;
  const f = CX(l);
  let k, p, g;
  if (c[0] !== f)
    ({ escapeAction: k, inputGuide: g, ...p } = f), (c[0] = f), (c[1] = k), (c[2] = p), (c[3] = g);
  else (k = c[1]), (p = c[2]), (g = c[3]);
  let x;
  if (c[4] !== k || c[5] !== p || c[6] !== m)
    (x = m ? [{ action: "confirm:no", hint: k, run: p.onCancel }] : void 0),
      (c[4] = k),
      (c[5] = p),
      (c[6] = m),
      (c[7] = x);
  else x = c[7];
  let S;
  if (c[8] !== g)
    (S = g && e(n, { dimColor: !0, italic: !0, children: g })), (c[8] = g), (c[9] = S);
  else S = c[9];
  let u;
  if (c[10] !== i || c[11] !== k || c[12] !== S)
    (u = e(wh, { enterAction: i, escapeAction: k, marginTop: 0, children: S })),
      (c[10] = i),
      (c[11] = k),
      (c[12] = S),
      (c[13] = u);
  else u = c[13];
  let L;
  if (c[14] !== a || c[15] !== t || c[16] !== p || c[17] !== x || c[18] !== u)
    (L = r(Je, {
      ...p,
      color: t,
      keys: x,
      hideInputGuide: !0,
      isCancelActive: !1,
      children: [a, u],
    })),
      (c[14] = a),
      (c[15] = t),
      (c[16] = p),
      (c[17] = x),
      (c[18] = u),
      (c[19] = L);
  else L = c[19];
  return L;
}
function kn(b) {
  let [u, L] = b;
  return r(n, { children: [e(n, { color: "suggestion", children: u }), " = ", L] }, u);
}
function _cn(b) {
  let d = v(27),
    { result: t } = b,
    { goNext: a, goBack: l } = ky();
  if (t.status === "ok") {
    let o;
    if (d[0] !== t.identity)
      (o = e(n, { bold: !0, children: t.identity })), (d[0] = t.identity), (d[1] = o);
    else o = d[1];
    let i;
    if (d[2] !== t.note || d[3] !== o)
      (i = r(rt, { status: "success", detail: t.note, children: ["Authenticated as ", o] })),
        (d[2] = t.note),
        (d[3] = o),
        (d[4] = i);
    else i = d[4];
    let m;
    if (d[5] === R) (m = [{ label: "Continue", value: "continue" }]), (d[5] = m);
    else m = d[5];
    let f;
    if (d[6] !== a) (f = () => a()), (d[6] = a), (d[7] = f);
    else f = d[7];
    let c;
    if (d[8] !== l || d[9] !== f)
      (c = e(yt, { hideIndexes: !0, options: m, onChange: f, onCancel: l })),
        (d[8] = l),
        (d[9] = f),
        (d[10] = c);
    else c = d[10];
    let k;
    if (d[11] !== i || d[12] !== c)
      (k = r(TO, { subtitle: "Verification", enterAction: "continue", children: [i, c] })),
        (d[11] = i),
        (d[12] = c),
        (d[13] = k);
    else k = d[13];
    return k;
  }
  let o;
  if (d[14] !== t.error)
    (o = e(rt, { status: "error", children: t.error })), (d[14] = t.error), (d[15] = o);
  else o = d[15];
  let i;
  if (d[16] !== t.command)
    (i =
      t.command &&
      e(Ks, { children: e(n, { bold: !0, color: "suggestion", children: t.command }) })),
      (d[16] = t.command),
      (d[17] = i);
  else i = d[17];
  let m;
  if (d[18] !== o || d[19] !== i)
    (m = r(ee, { compact: !0, children: [o, i] })), (d[18] = o), (d[19] = i), (d[20] = m);
  else m = d[20];
  let f;
  if (d[21] !== l || d[22] !== a)
    (f = e(qr, {
      hideIndexes: !0,
      cancelFirst: !0,
      focus: "cancel",
      confirmLabel: "Save anyway (skip verification)",
      cancelLabel: "Go back and fix",
      onConfirm: a,
      onCancel: l,
    })),
      (d[21] = l),
      (d[22] = a),
      (d[23] = f);
  else f = d[23];
  let c;
  if (d[24] !== m || d[25] !== f)
    (c = r(TO, { subtitle: "Verification failed", color: "error", children: [m, f] })),
      (d[24] = m),
      (d[25] = f),
      (d[26] = c);
  else c = d[26];
  return c;
}
function Scn(b) {
  let m = v(19),
    { settingsPath: t, entries: a, verifiedIdentity: l, saveError: d, onSave: o } = b,
    { goBack: i } = ky(),
    f;
  if (m[0] !== t)
    (f = r(n, { children: ["These will be written to ", t, " under env:"] })),
      (m[0] = t),
      (m[1] = f);
  else f = m[1];
  let c;
  if (m[2] !== a) (c = a.map(kn)), (m[2] = a), (m[3] = c);
  else c = m[3];
  let k;
  if (m[4] !== c) (k = e(Ks, { children: c })), (m[4] = c), (m[5] = k);
  else k = m[5];
  let p;
  if (m[6] !== l)
    (p = l && r(rt, { status: "success", children: ["Verified as ", l] })), (m[6] = l), (m[7] = p);
  else p = m[7];
  let g;
  if (m[8] !== d) (g = e(Ga, { error: d })), (m[8] = d), (m[9] = g);
  else g = m[9];
  let x;
  if (m[10] !== i || m[11] !== o)
    (x = e(qr, { confirmLabel: "Save", cancelLabel: "Cancel", onConfirm: o, onCancel: i })),
      (m[10] = i),
      (m[11] = o),
      (m[12] = x);
  else x = m[12];
  let S;
  if (m[13] !== f || m[14] !== k || m[15] !== p || m[16] !== g || m[17] !== x)
    (S = r(TO, { subtitle: "Confirm and save", children: [f, k, p, g, x] })),
      (m[13] = f),
      (m[14] = k),
      (m[15] = p),
      (m[16] = g),
      (m[17] = x),
      (m[18] = S);
  else S = m[18];
  return S;
}
var RX = ["sonnet", "opus", "haiku", "fable"];
function Fe() {
  return {
    sonnet: s.ANTHROPIC_DEFAULT_SONNET_MODEL,
    opus: s.ANTHROPIC_DEFAULT_OPUS_MODEL,
    haiku: s.ANTHROPIC_DEFAULT_HAIKU_MODEL,
    fable: s.ANTHROPIC_DEFAULT_FABLE_MODEL,
  };
}
V();
function Qn(ce) {
  return [ce, "pending"];
}
function wcn(b) {
  let i = v(68),
    { provider: t, onPins: a } = b,
    { goBack: l, goNext: d, wizardData: o } = ky(),
    m;
  if (i[0] !== t || i[1] !== o)
    (m = () => t.resolveTierDefaults(o)), (i[0] = t), (i[1] = o), (i[2] = m);
  else m = i[2];
  let [f] = _(m),
    [c] = _(Fe),
    k;
  if (i[3] !== f || i[4] !== c)
    (k = () => Object.fromEntries(RX.map((p) => [p, c[p] ?? f[p].auto ?? f[p].fallback]))),
      (i[3] = f),
      (i[4] = c),
      (i[5] = k);
  else k = i[5];
  let [g, x] = _(k),
    S;
  if (i[6] === R)
    (S = { sonnet: "pending", opus: "pending", haiku: "pending", fable: "pending" }), (i[6] = S);
  else S = i[6];
  let [u, L] = _(S),
    [ie, q] = _("summary"),
    T;
  if (i[7] !== g || i[8] !== t || i[9] !== o)
    (T = RX.map((A) =>
      e(
        Ue,
        {
          candidate: g[A],
          probe: (Ke) => t.probe(o, Ke),
          onState: (ae) => L((K) => ({ ...K, [A]: ae })),
        },
        A,
      ),
    )),
      (i[7] = g),
      (i[8] = t),
      (i[9] = o),
      (i[10] = T);
  else T = i[10];
  let y = T;
  if (ie !== "summary") {
    let h = ie.picking;
    const P = f[h];
    const M = g[h];
    const O = c[h];
    let C;
    if (i[11] !== h)
      (C = (Qe) => {
        x((It) => ({ ...It, [h]: Qe }));
        let Wt = RX.indexOf(h);
        let I = RX[Wt + 1];
        q(I ? { picking: I } : "summary");
      }),
        (i[11] = h),
        (i[12] = C);
    else C = i[12];
    let F;
    if (i[13] === R) (F = () => q("summary")), (i[13] = F);
    else F = i[13];
    let z;
    if (
      i[14] !== t ||
      i[15] !== P.fallback ||
      i[16] !== M ||
      i[17] !== O ||
      i[18] !== C ||
      i[19] !== h ||
      i[20] !== o
    )
      (z = e(
        je,
        {
          tier: h,
          provider: t,
          wizardData: o,
          fallback: P.fallback,
          current: M,
          existingPin: O,
          onPick: C,
          onCancel: F,
        },
        h,
      )),
        (i[14] = t),
        (i[15] = P.fallback),
        (i[16] = M),
        (i[17] = O),
        (i[18] = C),
        (i[19] = h),
        (i[20] = o),
        (i[21] = z);
    else z = i[21];
    let w;
    if (i[22] !== y || i[23] !== z)
      (w = r(de, { children: [y, z] })), (i[22] = y), (i[23] = z), (i[24] = w);
    else w = i[24];
    return w;
  }
  let P;
  if (i[25] !== u) (P = RX.every((ye) => u[ye] !== "pending")), (i[25] = u), (i[26] = P);
  else P = i[26];
  let Pe = P,
    M;
  if (i[27] !== Pe || i[28] !== u)
    (M = Pe && RX.some((Ce) => u[Ce] !== "pending" && u[Ce].ok)),
      (i[27] = Pe),
      (i[28] = u),
      (i[29] = M);
  else M = i[29];
  let N = M,
    O;
  if (i[30] !== N || i[31] !== g || i[32] !== u)
    (O =
      N &&
      RX.some((se) => {
        let J = u[se];
        return J !== "pending" && J.ok && ke(g[se]);
      })),
      (i[30] = N),
      (i[31] = g),
      (i[32] = u),
      (i[33] = O);
  else O = i[33];
  let E = O,
    C;
  if (i[34] !== g || i[35] !== d || i[36] !== a || i[37] !== u)
    (C = (H) => {
      if (H === "manual") {
        q({ picking: "sonnet" });
        return;
      }
      if (H === "pin" || H === "pin1m") {
        let ce = (Q) => {
          let X = u[Q];
          if (X === "pending" || !X.ok) {
            return;
          }
          let le = g[Q];
          return H === "pin1m" && ke(le) ? wt(le) : le;
        };
        a({
          pinSonnet: ce("sonnet"),
          pinOpus: ce("opus"),
          pinHaiku: ce("haiku"),
          pinFable: ce("fable"),
        });
      } else a({ pinSonnet: void 0, pinOpus: void 0, pinHaiku: void 0, pinFable: void 0 });
      d();
    }),
      (i[34] = g),
      (i[35] = d),
      (i[36] = a),
      (i[37] = u),
      (i[38] = C);
  else C = i[38];
  let Xe = C,
    F;
  if (i[39] !== t.intro) (F = e(n, { children: t.intro })), (i[39] = t.intro), (i[40] = F);
  else F = i[40];
  let z;
  if (i[41] === R)
    (z = e(n, { dimColor: !0, children: "Each candidate is tested with a one-token request:" })),
      (i[41] = z);
  else z = i[41];
  let w;
  if (i[42] !== g || i[43] !== u || i[44] !== t.reasonLabel)
    (w = RX.map((he) => {
      let pe = u[he];
      return e(
        OF,
        {
          status: pe === "pending" ? "running" : pe.ok ? "completed" : "failed",
          label: C2[he],
          annotation: ` \xB7 ${g[he]}${pe === "pending" || pe.ok ? "" : ` \xB7 ${t.reasonLabel[pe.reason]}`}`,
        },
        he,
      );
    })),
      (i[42] = g),
      (i[43] = u),
      (i[44] = t.reasonLabel),
      (i[45] = w);
  else w = i[45];
  let we;
  if (i[46] !== w) (we = r(ee, { compact: !0, children: [z, w] })), (i[46] = w), (i[47] = we);
  else we = i[47];
  let De;
  if (i[48] !== N)
    (De = N ? [{ label: "Pin the working models", value: "pin" }] : []), (i[48] = N), (i[49] = De);
  else De = i[49];
  let Re;
  if (i[50] !== E)
    (Re = E ? [{ label: "Pin the working models with 1M context", value: "pin1m" }] : []),
      (i[50] = E),
      (i[51] = Re);
  else Re = i[51];
  let Lt, Et;
  if (i[52] === R)
    (Lt = { label: "Choose different models\u2026", value: "manual" }),
      (Et = { label: "Skip \u2014 use Claude Code defaults (auto-updates)", value: "skip" }),
      (i[52] = Lt),
      (i[53] = Et);
  else (Lt = i[52]), (Et = i[53]);
  let ze;
  if (i[54] !== De || i[55] !== Re)
    (ze = [...De, ...Re, Lt, Et]), (i[54] = De), (i[55] = Re), (i[56] = ze);
  else ze = i[56];
  let Me;
  if (i[57] !== l || i[58] !== Xe || i[59] !== ze)
    (Me = e(yt, { declineValue: "skip", options: ze, onChange: Xe, onCancel: l })),
      (i[57] = l),
      (i[58] = Xe),
      (i[59] = ze),
      (i[60] = Me);
  else Me = i[60];
  let Oe;
  if (i[61] !== we || i[62] !== Me || i[63] !== F)
    (Oe = r(TO, { subtitle: "Pin model versions", children: [F, we, Me] })),
      (i[61] = we),
      (i[62] = Me),
      (i[63] = F),
      (i[64] = Oe);
  else Oe = i[64];
  let Ht;
  if (i[65] !== y || i[66] !== Oe)
    (Ht = r(de, { children: [y, Oe] })), (i[65] = y), (i[66] = Oe), (i[67] = Ht);
  else Ht = i[67];
  return Ht;
}
function ke(b) {
  return r7e(b) && !HL(b, { byItsOwnName: !0 });
}
function wt(b) {
  return /\[1m\]$/i.test(b) ? b : `${b}[1m]`;
}
function Ue(b) {
  let d = v(6),
    { candidate: t, probe: a, onState: l } = b,
    o;
  if (d[0] !== t || d[1] !== l || d[2] !== a)
    (o = () => {
      let i = !1;
      return (
        l("pending"),
        a(t).then((m) => {
          if (!i) l(m);
        }),
        () => {
          i = !0;
        }
      );
    }),
      (d[0] = t),
      (d[1] = l),
      (d[2] = a),
      (d[3] = o);
  else o = d[3];
  let f;
  if (d[4] !== t) (f = [t]), (d[4] = t), (d[5] = f);
  else f = d[5];
  return (D(o, f), null);
}
function je(b) {
  let c = v(64),
    {
      tier: t,
      provider: a,
      wizardData: l,
      fallback: d,
      current: o,
      existingPin: i,
      onPick: m,
      onCancel: f,
    } = b,
    k;
  if (c[0] !== o || c[1] !== i || c[2] !== d || c[3] !== a || c[4] !== t || c[5] !== l)
    (k = () => {
      let p = a.listTierCandidates(t, l);
      for (const g of [d, o, i]) {
        if (g && !p.includes(g)) p.push(g);
      }
      return p;
    }),
      (c[0] = o),
      (c[1] = i),
      (c[2] = d),
      (c[3] = a),
      (c[4] = t),
      (c[5] = l),
      (c[6] = k);
  else k = c[6];
  let [x] = _(k),
    S;
  if (c[7] !== x) (S = () => Object.fromEntries(x.map(Qn))), (c[7] = x), (c[8] = S);
  else S = c[8];
  let [u, L] = _(S),
    ie;
  if (c[9] !== x || c[10] !== a || c[11] !== l)
    (ie = () => {
      let q = !1;
      for (const T of x)
        a.probe(l, T).then((A) => {
          if (!q) L((Ke) => ({ ...Ke, [T]: A }));
        });
      return () => {
        q = !0;
      };
    }),
      (c[9] = x),
      (c[10] = a),
      (c[11] = l),
      (c[12] = ie);
  else ie = c[12];
  let ae;
  if (c[13] === R) (ae = []), (c[13] = ae);
  else ae = c[13];
  D(ie, ae);
  let K;
  if (c[14] !== x || c[15] !== u) {
    let y;
    if (c[17] !== u) (y = (h) => u[h] !== "pending"), (c[17] = u), (c[18] = y);
    else y = c[18];
    K = x.every(y);
    (c[14] = x), (c[15] = u), (c[16] = K);
  } else K = c[16];
  let P = K,
    y;
  if (c[19] !== u)
    (y = (M) => {
      let O = u[M];
      return O !== void 0 && O !== "pending" && O.ok;
    }),
      (c[19] = u),
      (c[20] = y);
  else y = c[20];
  let C = y,
    Qe;
  if (c[21] !== P || c[22] !== x || c[23] !== C)
    (Qe = P ? x.toSorted((It, Wt) => (C(It) ? 0 : 1) - (C(Wt) ? 0 : 1)) : x),
      (c[21] = P),
      (c[22] = x),
      (c[23] = C),
      (c[24] = Qe);
  else Qe = c[24];
  let I = Qe,
    F;
  if (
    c[25] !== o ||
    c[26] !== i ||
    c[27] !== d ||
    c[28] !== u ||
    c[29] !== a.reasonLabel ||
    c[30] !== I
  ) {
    let z;
    if (c[32] !== o || c[33] !== i || c[34] !== d || c[35] !== u || c[36] !== a.reasonLabel)
      (z = (w) => ({
        value: w,
        label: e(qe, {
          id: w,
          state: u[w] ?? "pending",
          reasonLabel: a.reasonLabel,
          suffix:
            w === i
              ? "currently pinned"
              : w === d
                ? "built-in default"
                : w === o
                  ? "selected"
                  : void 0,
        }),
      })),
        (c[32] = o),
        (c[33] = i),
        (c[34] = d),
        (c[35] = u),
        (c[36] = a.reasonLabel),
        (c[37] = z);
    else z = c[37];
    F = I.map(z);
    (c[25] = o),
      (c[26] = i),
      (c[27] = d),
      (c[28] = u),
      (c[29] = a.reasonLabel),
      (c[30] = I),
      (c[31] = F);
  } else F = c[31];
  let ye = F,
    z;
  if (c[38] !== o || c[39] !== d || c[40] !== C || c[41] !== a.preferOnSettle || c[42] !== I)
    (z = () => {
      for (const Pe of a.preferOnSettle ?? []) {
        let Ce = Pe === "current" ? o : d;
        if (C(Ce)) {
          return Ce;
        }
      }
      return I.find(C);
    }),
      (c[38] = o),
      (c[39] = d),
      (c[40] = C),
      (c[41] = a.preferOnSettle),
      (c[42] = I),
      (c[43] = z);
  else z = c[43];
  let N = z;
  const se = `Pin ${C2[t]} model`;
  let J;
  if (c[44] !== a || c[45] !== t || c[46] !== l)
    (J = a.pickerSubtitle(t, l)), (c[44] = a), (c[45] = t), (c[46] = l), (c[47] = J);
  else J = c[47];
  let E;
  if (c[48] !== J) (E = e(n, { dimColor: !0, children: J })), (c[48] = J), (c[49] = E);
  else E = c[49];
  const H = P ? "settled" : "pending";
  let Q;
  if (c[50] !== P || c[51] !== o || c[52] !== N)
    (Q = P ? N() : o), (c[50] = P), (c[51] = o), (c[52] = N), (c[53] = Q);
  else Q = c[53];
  let X;
  if (c[54] !== f || c[55] !== m || c[56] !== ye || c[57] !== H || c[58] !== Q)
    (X = e(yt, { options: ye, defaultValue: Q, onChange: m, onCancel: f }, H)),
      (c[54] = f),
      (c[55] = m),
      (c[56] = ye),
      (c[57] = H),
      (c[58] = Q),
      (c[59] = X);
  else X = c[59];
  let le;
  if (c[60] !== se || c[61] !== E || c[62] !== X)
    (le = r(TO, { subtitle: se, children: [E, X] })),
      (c[60] = se),
      (c[61] = E),
      (c[62] = X),
      (c[63] = le);
  else le = c[63];
  return le;
}
function qe(b) {
  let m = v(12),
    { id: t, state: a, suffix: l, reasonLabel: d } = b,
    o = a !== "pending" && !a.ok;
  const i = a === "pending" ? "pending" : a.ok ? "success" : "error";
  let f;
  if (m[0] !== i) (f = e(Sn, { status: i, withSpace: !0 })), (m[0] = i), (m[1] = f);
  else f = m[1];
  const c = o && d[a.reason];
  let k;
  if (m[2] !== l) (k = l && e(n, { dimColor: !0, children: l })), (m[2] = l), (m[3] = k);
  else k = m[3];
  let p;
  if (m[4] !== t || m[5] !== c || m[6] !== k)
    (p = r(ft, { children: [t, c, k] })), (m[4] = t), (m[5] = c), (m[6] = k), (m[7] = p);
  else p = m[7];
  let g;
  if (m[8] !== o || m[9] !== f || m[10] !== p)
    (g = r(n, { dimColor: o, children: [f, p] })), (m[8] = o), (m[9] = f), (m[10] = p), (m[11] = g);
  else g = m[11];
  return g;
}
async function Sar(b, t, a) {
  let l;
  try {
    l = await b();
  } catch (d) {
    return { ok: !1, reason: a(d) };
  }
  try {
    return (
      await l.messages.create({
        model: Kt(t),
        max_tokens: 1,
        messages: [{ role: "user", content: "." }],
      }),
      { ok: !0 }
    );
  } catch (d) {
    let o = it(d, "status");
    if (o === 401) return { ok: !1, reason: "auth" };
    if (o === 403) return { ok: !1, reason: "permission" };
    if (o === 400 || o === 404) return { ok: !1, reason: "model" };
    if (o === 429) return { ok: !0 };
    if (o === void 0) return { ok: !1, reason: "network" };
    return { ok: !1, reason: "other" };
  }
}
export { l2t, ky, CX, TO, _cn, Scn, RX, wcn, Sar };
