// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { G$, eR } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { z$ } from "/$bunfs/root/chunk-dkyakv15.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n, wd } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { lso, dso, hie, CYr, C9e } from "/$bunfs/root/chunk-91sf71kv.js";
import { Sh } from "/$bunfs/root/chunk-gx05qfzj.js";
import { Fi } from "/$bunfs/root/chunk-s6zqq01x.js";
import { ni } from "/$bunfs/root/chunk-wepv0qt2.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { kP } from "/$bunfs/root/chunk-hcewqach.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { eBe, nyi, oyi } from "/$bunfs/root/chunk-rtpgwhfw.js";
import { OF } from "/$bunfs/root/chunk-wyts8cpz.js";
import { qBn } from "/$bunfs/root/chunk-z3vzac91.js";
import { ipe, MQe, zft, Kft } from "/$bunfs/root/chunk-ykj0w2mt.js";
import { fi } from "/$bunfs/root/chunk-f9b7rdza.js";
import { pi } from "/$bunfs/root/chunk-kx7csh4v.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function le() {
  if (!Fi()) return;
  let c = z$();
  if (!c) return;
  if (eR.includes(c)) return G$[c];
  return;
}
function A(c) {
  let m = v(6),
    { isLoading: o, isScreenReader: a, themeColor: p } = c,
    u = p ?? void 0,
    i;
  if (m[0] !== a)
    (i = a ? e(de, { children: "$\xA0" }) : r(de, { children: [Fe.pointer, "\xA0"] })),
      (m[0] = a),
      (m[1] = i);
  else i = m[1];
  let f;
  if (m[2] !== u || m[3] !== o || m[4] !== i)
    (f = e(n, { color: u, dimColor: o, children: i })),
      (m[2] = u),
      (m[3] = o),
      (m[4] = i),
      (m[5] = f);
  else f = m[5];
  return f;
}
function BUn(c) {
  let b = v(10),
    { mode: o, isLoading: a, viewingAgentName: p, viewingAgentColor: s } = c,
    u = et(),
    m = Sh(le),
    i = s ? G$[s] : void 0;
  const d = !u || (!p && o === "bash");
  let T;
  if (b[0] !== a || b[1] !== u || b[2] !== o || b[3] !== m || b[4] !== i || b[5] !== p)
    (T = p
      ? e(A, { isLoading: a, isScreenReader: u, themeColor: i })
      : o === "bash"
        ? e(n, { color: "bashBorder", dimColor: a, children: "!\xA0" })
        : e(A, { isLoading: a, isScreenReader: u, themeColor: Fi() ? m : void 0 })),
      (b[0] = a),
      (b[1] = u),
      (b[2] = o),
      (b[3] = m),
      (b[4] = i),
      (b[5] = p),
      (b[6] = T);
  else T = b[6];
  let t;
  if (b[7] !== d || b[8] !== T)
    (t = e(g, {
      "aria-hidden": d,
      alignItems: "flex-start",
      alignSelf: "flex-start",
      flexWrap: "nowrap",
      justifyContent: "flex-start",
      children: T,
    })),
      (b[7] = d),
      (b[8] = T),
      (b[9] = t);
  else t = b[9];
  return t;
}
V();
V();
var ce = 2,
  fe = 6;
function ge(c) {
  return ar(c)
    .replace(
      /\r\n|\r/g,
      `
`,
    )
    .replaceAll("\t", "    ")
    .replace(/[^\P{Cc}\n]/gu, "");
}
function W(c) {
  let B = v(12),
    { text: o, onChange: a, onKey: p, onReturn: s, isBoxed: u, showCursor: m } = c,
    i = u === void 0 ? !1 : u,
    f = m === void 0 ? !0 : m,
    { columns: d } = Ke(),
    [b, T] = _(o.length);
  const t = i ? 0 : 1;
  let q;
  if (B[0] === R) (q = e(BUn, { mode: "prompt", isLoading: !1 })), (B[0] = q);
  else q = B[0];
  const C = Math.max(1, d - ce);
  let I;
  if (
    B[1] !== b ||
    B[2] !== a ||
    B[3] !== p ||
    B[4] !== s ||
    B[5] !== f ||
    B[6] !== C ||
    B[7] !== o
  )
    (I = e(kP, {
      value: o,
      onChange: a,
      onKeyDownBefore: p,
      inputFilter: ge,
      onSubmit: s,
      clearOnSubmit: !1,
      multiline: !0,
      disableCtrlCClear: !0,
      disableEscapeDoublePress: !0,
      placeholder: "Type your message while the session is set up",
      focus: !0,
      showCursor: f,
      columns: C,
      maxVisibleLines: fe,
      cursorOffset: b,
      onChangeCursorOffset: T,
    })),
      (B[1] = b),
      (B[2] = a),
      (B[3] = p),
      (B[4] = s),
      (B[5] = f),
      (B[6] = C),
      (B[7] = o),
      (B[8] = I);
  else I = B[8];
  let G;
  if (B[9] !== t || B[10] !== I)
    (G = r(g, { flexDirection: "row", marginTop: t, children: [q, I] })),
      (B[9] = t),
      (B[10] = I),
      (B[11] = G);
  else G = B[11];
  return G;
}
function Lo() {
  return Date.now();
}
function vo(Bo) {
  return zft(Bo, "new");
}
function Ao(Je) {
  return e(OF, { status: "pending", label: Je }, Je);
}
var S = null;
function kId(c) {
  let t = v(71),
    {
      state: o,
      cancelling: a,
      onCancel: p,
      hasPromptLine: s,
      isQuestionWaiting: u,
      hasFailed: m,
      home: i,
      SessionFrame: f,
    } = c,
    d = m === void 0 ? !1 : m,
    [b, T] = _(Lo),
    B;
  if (t[0] === R) (B = () => T(Date.now())), (t[0] = B);
  else B = t[0];
  wd(B, 1000);
  let q;
  if (t[1] !== s) (q = () => (s ? lso() : "")), (t[1] = s), (t[2] = q);
  else q = t[2];
  let [C, I] = _(q),
    G;
  if (t[3] !== s)
    (G = () => {
      let Qe = s && dso() && !j();
      if (Qe) l("tengu_cloud_create_prompt_return_ignored", {});
      return Qe;
    }),
      (t[3] = s),
      (t[4] = G);
  else G = t[4];
  let [F, Oe] = _(G),
    We;
  if (t[5] !== s) (We = () => s && CYr()), (t[5] = s), (t[6] = We);
  else We = t[6];
  let [ae, De] = _(We),
    Ee;
  if (t[7] !== o) (Ee = eBe(o)), (t[7] = o), (t[8] = Ee);
  else Ee = t[8];
  let M = Ee === "created",
    Y;
  if (t[9] !== p || t[10] !== C)
    (Y = () => (C === "" ? p() : !1)), (t[9] = p), (t[10] = C), (t[11] = Y);
  else Y = t[11];
  let je;
  if (t[12] !== p || t[13] !== Y)
    (je = { "app:interrupt": p, "app:exit": Y }), (t[12] = p), (t[13] = Y), (t[14] = je);
  else je = t[14];
  let _o = je,
    h = !M || d,
    qe;
  if (t[15] !== h) (qe = { context: "Global", isActive: h }), (t[15] = h), (t[16] = qe);
  else qe = t[16];
  ni(_o, qe);
  let Ge;
  if (t[17] === R) (Ge = ipe(0, { wake: !1 }).steps.filter(MQe).map(vo)), (t[17] = Ge);
  else Ge = t[17];
  let ko = Ge,
    Me;
  if (t[18] !== a || t[19] !== d || t[20] !== s || t[21] !== u || t[22] !== ae || t[23] !== F)
    (Me =
      s || a || d
        ? lgo({
            isCancelling: a,
            hasFailed: d,
            isQuestionWaiting: u,
            isQueued: ae,
            wasReturnPressed: F,
          })
        : "Typing is paused until the prompt opens"),
      (t[18] = a),
      (t[19] = d),
      (t[20] = s),
      (t[21] = u),
      (t[22] = ae),
      (t[23] = F),
      (t[24] = Me);
  else Me = t[24];
  let ie = Me,
    H;
  if (t[25] !== d || t[26] !== o)
    (H = d ? Kft("new", !0) : oyi(o)), (t[25] = d), (t[26] = o), (t[27] = H);
  else H = t[27];
  let U;
  if (t[28] !== H) (U = e(fi, { children: H })), (t[28] = H), (t[29] = U);
  else U = t[29];
  let z;
  if (t[30] !== b || t[31] !== o)
    (z = o.steps.map((Ye) => e(WUn, { step: Ye, state: o, now: b }, Ye.id))),
      (t[30] = b),
      (t[31] = o),
      (t[32] = z);
  else z = t[32];
  let J;
  if (t[33] !== M) (J = !M && ko.map(Ao)), (t[33] = M), (t[34] = J);
  else J = t[34];
  let He;
  if (t[35] !== U || t[36] !== z || t[37] !== J)
    (He = r(de, { children: [U, z, J] })), (t[35] = U), (t[36] = z), (t[37] = J), (t[38] = He);
  else He = t[38];
  let w = He,
    Q = f !== void 0 && (S === null || i === void 0),
    Ue;
  if (t[39] !== Q || t[40] !== d || t[41] !== s || t[42] !== C || t[43] !== h || t[44] !== F)
    (Ue = s
      ? e(W, {
          text: C,
          onChange: (Ve) => {
            I(Ve), hie(Ve), Oe(!1), De(!1);
          },
          onKey: C9e,
          onReturn: () => {
            if (d) {
              return;
            }
            if (j()) {
              De(!0);
              return;
            }
            if (!F) l("tengu_cloud_create_prompt_return_ignored", {}), Oe(!0);
          },
          isBoxed: Q,
          showCursor: !Q || h,
        })
      : void 0),
      (t[39] = Q),
      (t[40] = d),
      (t[41] = s),
      (t[42] = C),
      (t[43] = h),
      (t[44] = F),
      (t[45] = Ue);
  else Ue = t[45];
  let N = Ue,
    $e;
  if (t[46] !== a || t[47] !== d || t[48] !== ie)
    ($e = e(jUn, { status: ie, cancelling: a, hasFailed: d })),
      (t[46] = a),
      (t[47] = d),
      (t[48] = ie),
      (t[49] = $e);
  else $e = t[49];
  let X = $e;
  if (Q) {
    const x = h ? X : null;
    let O;
    if (t[50] !== f || t[51] !== N || t[52] !== w || t[53] !== x)
      (O = e(f, { prompt: N, foot: x, children: w })),
        (t[50] = f),
        (t[51] = N),
        (t[52] = w),
        (t[53] = x),
        (t[54] = O);
    else O = t[54];
    return O;
  }
  let x;
  if (t[55] !== X || t[56] !== h)
    (x = h && e(g, { marginTop: 1, children: X })), (t[55] = X), (t[56] = h), (t[57] = x);
  else x = t[57];
  let O;
  if (t[58] !== N || t[59] !== x)
    (O = r(de, { children: [N, x] })), (t[58] = N), (t[59] = x), (t[60] = O);
  else O = t[60];
  let L = O;
  if (S !== null && i !== void 0) {
    let y;
    if (t[61] !== L)
      (y = e(g, { flexDirection: "column", marginBottom: 1, flexShrink: 0, children: L })),
        (t[61] = L),
        (t[62] = y);
    else y = t[62];
    let ze;
    if (t[63] !== i.showRoster || t[64] !== i.tabs || t[65] !== w || t[66] !== y)
      (ze = e(S.CloudHomeFrame, {
        tabs: i.tabs,
        sessionId: void 0,
        offersNew: !1,
        showRoster: i.showRoster,
        onMainScreen: !0,
        footer: y,
        children: w,
      })),
        (t[63] = i.showRoster),
        (t[64] = i.tabs),
        (t[65] = w),
        (t[66] = y),
        (t[67] = ze);
    else ze = t[67];
    return ze;
  }
  let y;
  if (t[68] !== L || t[69] !== w)
    (y = r(g, { flexDirection: "column", marginTop: 1, children: [w, L] })),
      (t[68] = L),
      (t[69] = w),
      (t[70] = y);
  else y = t[70];
  return y;
}
function j() {
  let c = CYr(),
    o = qBn();
  if (o && !c) l("tengu_cloud_create_prompt_queued", {});
  return o;
}
function jUn(c) {
  let s = v(7),
    { status: o, cancelling: a, hasFailed: p } = c,
    u;
  if (s[0] !== o)
    (u =
      o === null
        ? e(Ae, { chord: "enter", action: "send your message once the session is ready" })
        : o),
      (s[0] = o),
      (s[1] = u);
  else u = s[1];
  const m = a ? "quit now" : p ? "see it now" : "cancel";
  let i;
  if (s[2] !== m)
    (i = e(pi, { action: "app:interrupt", context: "Global", fallback: "ctrl+c", description: m })),
      (s[2] = m),
      (s[3] = i);
  else i = s[3];
  let f;
  if (s[4] !== u || s[5] !== i)
    (f = e(n, { dimColor: !0, children: r(ft, { children: [u, i] }) })),
      (s[4] = u),
      (s[5] = i),
      (s[6] = f);
  else f = s[6];
  return f;
}
function lgo({
  isCancelling: c,
  hasFailed: o,
  isQuestionWaiting: a,
  isQueued: p,
  wasReturnPressed: s,
}) {
  return c
    ? "Cancelling\u2026"
    : o
      ? "Pause typing to see what went wrong"
      : a
        ? "A question is waiting. Pause typing to see it"
        : p
          ? "Your message will be sent once the session is ready"
          : s
            ? "Not sent. You can send your message once the session opens"
            : null;
}
function WUn(c) {
  let s = v(9),
    { step: o, state: a, now: p } = c,
    u;
  if (s[0] !== p || s[1] !== a || s[2] !== o)
    (u = nyi(o, a, p)), (s[0] = p), (s[1] = a), (s[2] = o), (s[3] = u);
  else u = s[3];
  let m = u,
    i;
  if (s[4] !== o.status || s[5] !== m.annotation || s[6] !== m.detail || s[7] !== m.label)
    (i = e(OF, {
      status: o.status,
      label: m.label,
      annotation: m.annotation,
      detail: m.detail,
      detailOverflow: "wrap",
    })),
      (s[4] = o.status),
      (s[5] = m.annotation),
      (s[6] = m.detail),
      (s[7] = m.label),
      (s[8] = i);
  else i = s[8];
  return i;
}
export { BUn, kId, jUn, lgo, WUn };
