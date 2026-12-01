// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { uF, UIe, uos, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { AHe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Mn, lw, Nu, K$ } from "/$bunfs/root/chunk-1fvrae1a.js";
import { eN } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { eo, et, g, n, AP, ku, ype } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { HSo, lpt, ppe, iKt, MF, JH, f8 } from "/$bunfs/root/chunk-d3tqjb36.js";
import { i8n } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { C7i } from "/$bunfs/root/chunk-nabj303b.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { GMe } from "/$bunfs/root/chunk-awm3h4rq.js";
import { yun } from "/$bunfs/root/chunk-gxb1cp94.js";
import { edr } from "/$bunfs/root/chunk-xp7tgcp0.js";
import { sG } from "/$bunfs/root/chunk-xe37p8r6.js";
import { am } from "/$bunfs/root/chunk-ena3eadq.js";
import { sy } from "/$bunfs/root/chunk-s9pwdrga.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Aae } from "/$bunfs/root/chunk-789n3rpq.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function tt(o, t, s, i) {
  let a = o[t] ? f8(o[t]) : null,
    f = o[s] ? f8(o[s]) : null;
  if (a && f) return JH(MF(a, f, ppe(i)));
  return i > 0.5 ? s : t;
}
var Jlr = "\u25CF",
  se = 2000,
  ae = { r: 0, g: 0, b: 0 };
function Ext(o) {
  let B = v(34),
    {
      frame: t,
      messageColor: s,
      stalledIntensity: i,
      thinkingIntensity: a,
      reducedMotion: f,
      time: u,
    } = o,
    S = i === void 0 ? 0 : i,
    c = a === void 0 ? 0 : a,
    E = f === void 0 ? !1 : f,
    m = u === void 0 ? 0 : u,
    w = eN();
  if (E) {
    let h = 1 - iKt(m, se);
    let L = c > 0 ? "warning" : s;
    let M = w[L];
    let H, I, U, N, P, k, b, C;
    if (B[0] !== M || B[1] !== h || B[2] !== L) {
      let y = M ? f8(M) : null;
      U = y && MF(MF(y, ae, 0.5), y, ppe(h));
      I = g;
      P = !0;
      k = "wrap";
      b = 1;
      C = 2;
      H = n;
      N = U ? JH(U) : L;
      (B[0] = M),
        (B[1] = h),
        (B[2] = L),
        (B[3] = H),
        (B[4] = I),
        (B[5] = U),
        (B[6] = N),
        (B[7] = P),
        (B[8] = k),
        (B[9] = b),
        (B[10] = C);
    } else
      (H = B[3]),
        (I = B[4]),
        (U = B[5]),
        (N = B[6]),
        (P = B[7]),
        (k = B[8]),
        (b = B[9]),
        (C = B[10]);
    const d = !U && h < 0.5;
    const W = c >= 0.5;
    let A;
    if (B[11] !== H || B[12] !== d || B[13] !== W || B[14] !== N)
      (A = e(H, { color: N, dimColor: d, bold: W, children: Jlr })),
        (B[11] = H),
        (B[12] = d),
        (B[13] = W),
        (B[14] = N),
        (B[15] = A);
    else A = B[15];
    let T;
    if (B[16] !== I || B[17] !== A || B[18] !== P || B[19] !== k || B[20] !== b || B[21] !== C)
      (T = e(I, { "aria-hidden": P, flexWrap: k, height: b, width: C, children: A })),
        (B[16] = I),
        (B[17] = A),
        (B[18] = P),
        (B[19] = k),
        (B[20] = b),
        (B[21] = C),
        (B[22] = T);
    else T = B[22];
    return T;
  }
  let N;
  if (B[23] === R) (N = lpt()), (B[23] = N);
  else N = B[23];
  let x = N,
    K = S > 0,
    P;
  if (B[24] !== K || B[25] !== s || B[26] !== S || B[27] !== w || B[28] !== c)
    (P = K ? tt(w, s, "error", S) : c > 0 ? tt(w, s, "warning", c) : s),
      (B[24] = K),
      (B[25] = s),
      (B[26] = S),
      (B[27] = w),
      (B[28] = c),
      (B[29] = P);
  else P = B[29];
  let j = P;
  const k = !K && c >= 0.5,
    b = x[t % x.length];
  let C;
  if (B[30] !== j || B[31] !== k || B[32] !== b)
    (C = e(g, {
      "aria-hidden": !0,
      flexWrap: "wrap",
      height: 1,
      width: 2,
      children: e(n, { bold: k, color: j, children: b }),
    })),
      (B[30] = j),
      (B[31] = k),
      (B[32] = b),
      (B[33] = C);
  else C = B[33];
  return C;
}
V();
function Y1n(o) {
  let f = v(17),
    { command: t, args: s, color: i } = o,
    a = s === void 0 ? t : `${t} ${s}`,
    u;
  if (f[0] === R) (u = i8n()), (f[0] = u);
  else u = f[0];
  let S = u,
    [c, E] = _(!1),
    m = Hk();
  if (!S) {
    let w;
    if (f[1] !== i || f[2] !== a)
      (w = r(n, { underline: !0, color: i, children: ["/", a] })),
        (f[1] = i),
        (f[2] = a),
        (f[3] = w);
    else w = f[3];
    return w;
  }
  let w;
  if (f[4] !== t || f[5] !== a || f[6] !== m)
    (w = (h) => {
      if (m(h)) {
        return;
      }
      l("tengu_slash_link_clicked", { command: p(t) }),
        S(a, { kind: "human" }, { namesOwnCommand: !0 });
    }),
      (f[4] = t),
      (f[5] = a),
      (f[6] = m),
      (f[7] = w);
  else w = f[7];
  let L, M;
  if (f[8] === R) (L = () => E(!0)), (M = () => E(!1)), (f[8] = L), (f[9] = M);
  else (L = f[8]), (M = f[9]);
  let B;
  if (f[10] !== i || f[11] !== c || f[12] !== a)
    (B = r(n, { underline: !0, bold: c, color: i, children: ["/", a] })),
      (f[10] = i),
      (f[11] = c),
      (f[12] = a),
      (f[13] = B);
  else B = f[13];
  let H;
  if (f[14] !== w || f[15] !== B)
    (H = e(g, { onClick: w, onMouseEnter: L, onMouseLeave: M, children: B })),
      (f[14] = w),
      (f[15] = B),
      (f[16] = H);
  else H = f[16];
  return H;
}
V();
V();
V();
var Jft = fn(!1),
  gSo = fn(!1);
var hAe = fn(!1);
function Qft(o) {
  let M = v(26),
    { tone: t, text: s, detail: i, subLines: a, linkify: f } = o,
    u = f ? sG : n,
    c = Se(gSo) ? " " : o.state === "live" && !o.reducedMotion ? uos[o.frame % uos.length] : UIe,
    E = t === "gold" ? "warning" : t === "red" ? "error" : void 0,
    m = t === "red";
  const w = t === "dim",
    h = t === "red" ? "error:" : t === "gold" ? "warning:" : void 0,
    L = t === "dim";
  let B;
  if (M[0] !== c || M[1] !== E || M[2] !== w || M[3] !== h || M[4] !== L)
    (B = r(n, {
      "aria-hidden": w,
      "aria-label": h,
      italic: !0,
      color: E,
      dimColor: L,
      children: [c, " "],
    })),
      (M[0] = c),
      (M[1] = E),
      (M[2] = w),
      (M[3] = h),
      (M[4] = L),
      (M[5] = B);
  else B = M[5];
  const H = m ? "error" : void 0,
    I = !m;
  let U;
  if (M[6] !== u || M[7] !== s) (U = e(u, { children: s })), (M[6] = u), (M[7] = s), (M[8] = U);
  else U = M[8];
  let N;
  if (M[9] !== u || M[10] !== i)
    (N = i !== void 0 && r(n, { dimColor: !0, children: [" \xB7 ", e(u, { children: i })] })),
      (M[9] = u),
      (M[10] = i),
      (M[11] = N);
  else N = M[11];
  let P;
  if (M[12] !== H || M[13] !== I || M[14] !== U || M[15] !== N)
    (P = r(n, { italic: !0, color: H, dimColor: I, children: [U, N] })),
      (M[12] = H),
      (M[13] = I),
      (M[14] = U),
      (M[15] = N),
      (M[16] = P);
  else P = M[16];
  let k;
  if (M[17] !== u || M[18] !== a)
    (k = a?.map((b, C) => e(n, { dimColor: !0, children: e(u, { children: b }) }, C))),
      (M[17] = u),
      (M[18] = a),
      (M[19] = k);
  else k = M[19];
  let y;
  if (M[20] !== P || M[21] !== k)
    (y = r(g, { flexDirection: "column", flexGrow: 1, children: [P, k] })),
      (M[20] = P),
      (M[21] = k),
      (M[22] = y);
  else y = M[22];
  let d;
  if (M[23] !== y || M[24] !== B)
    (d = r(g, { flexDirection: "row", children: [B, y] })), (M[23] = y), (M[24] = B), (M[25] = d);
  else d = M[25];
  return d;
}
var Pt = 150;
function ySo(o) {
  let S = v(8),
    { tone: t, text: s } = o,
    i = am(),
    [a, f] = ku(i ? null : Pt);
  const u = Math.floor(f / Pt);
  let c;
  if (S[0] !== i || S[1] !== u || S[2] !== s || S[3] !== t)
    (c = e(Qft, { state: "live", tone: t, text: s, linkify: !1, frame: u, reducedMotion: i })),
      (S[0] = i),
      (S[1] = u),
      (S[2] = s),
      (S[3] = t),
      (S[4] = c);
  else c = S[4];
  let E;
  if (S[5] !== a || S[6] !== c)
    (E = e(g, { ref: a, flexDirection: "column", underFloat: "text", children: c })),
      (S[5] = a),
      (S[6] = c),
      (S[7] = E);
  else E = S[7];
  return E;
}
function ZD(o) {
  let t = GMe(),
    s = yun()?.isQueued === !0;
  return !o && !t && !s && sy();
}
function Qbi(o) {
  let t = ZD(o),
    s = yun();
  return s?.isQueued === !0 ? s.noticeSystemLines : t;
}
V();
function _So(o) {
  let h = v(52),
    {
      message: t,
      mode: s,
      messageColor: i,
      glimmerIndex: a,
      flashOpacity: f,
      shimmerColor: u,
      stalledIntensity: S,
      thinkingIntensity: c,
    } = o,
    E = S === void 0 ? 0 : S,
    m = c === void 0 ? 0 : c,
    w = eN(),
    L;
  if (h[0] !== t) {
    L = [];
    for (const M of Aae(t)) L.push({ segment: M, width: ie(M) });
    (h[0] = t), (h[1] = L);
  } else L = h[1];
  let B;
  if (h[2] !== t) (B = ie(t)), (h[2] = t), (h[3] = B);
  else B = h[3];
  let H;
  if (h[4] !== L || h[5] !== B)
    (H = { segments: L, messageWidth: B }), (h[4] = L), (h[5] = B), (h[6] = H);
  else H = h[6];
  let { segments: I, messageWidth: U } = H;
  if (!t) {
    return null;
  }
  let N = a - 1,
    P = a + 1,
    k;
  if (h[7] !== i || h[8] !== E || h[9] !== w || h[10] !== m)
    (k = E > 0 ? tt(w, i, "error", E) : m > 0 ? tt(w, i, "warning", m) : void 0),
      (h[7] = i),
      (h[8] = E),
      (h[9] = w),
      (h[10] = m),
      (h[11] = k);
  else k = h[11];
  let b = k,
    C;
  if (
    h[12] !== f ||
    h[13] !== i ||
    h[14] !== U ||
    h[15] !== s ||
    h[16] !== u ||
    h[17] !== P ||
    h[18] !== N ||
    h[19] !== w ||
    h[20] !== b
  )
    (C = b ?? (s === "tool-use" ? tt(w, i, u, f) : N >= U || P < 0 ? i : void 0)),
      (h[12] = f),
      (h[13] = i),
      (h[14] = U),
      (h[15] = s),
      (h[16] = u),
      (h[17] = P),
      (h[18] = N),
      (h[19] = w),
      (h[20] = b),
      (h[21] = C);
  else C = h[21];
  let y = C;
  if (y !== void 0) {
    let d;
    if (h[22] !== t || h[23] !== y)
      (d = e(n, { color: y, children: t })), (h[22] = t), (h[23] = y), (h[24] = d);
    else d = h[24];
    const W = b ?? i;
    let A;
    if (h[25] !== W) (A = e(n, { color: W, children: " " })), (h[25] = W), (h[26] = A);
    else A = h[26];
    let T;
    if (h[27] !== d || h[28] !== A)
      (T = r(de, { children: [d, A] })), (h[27] = d), (h[28] = A), (h[29] = T);
    else T = h[29];
    return T;
  }
  let x = Math.max(0, N),
    K,
    j,
    nt;
  if (h[30] !== x || h[31] !== I || h[32] !== P) {
    let J = 0;
    j = "";
    nt = "";
    K = "";
    for (const { segment: F, width: z } of I) {
      if (J + z <= x) j = j + F;
      else if (J > P) K = K + F;
      else nt = nt + F;
      J = J + z;
    }
    (h[30] = x), (h[31] = I), (h[32] = P), (h[33] = K), (h[34] = j), (h[35] = nt);
  } else (K = h[33]), (j = h[34]), (nt = h[35]);
  let d;
  if (h[36] !== j || h[37] !== i)
    (d = j && e(n, { color: i, children: j })), (h[36] = j), (h[37] = i), (h[38] = d);
  else d = h[38];
  let W;
  if (h[39] !== nt || h[40] !== u)
    (W = e(n, { color: u, children: nt })), (h[39] = nt), (h[40] = u), (h[41] = W);
  else W = h[41];
  let A;
  if (h[42] !== K || h[43] !== i)
    (A = K && e(n, { color: i, children: K })), (h[42] = K), (h[43] = i), (h[44] = A);
  else A = h[44];
  let T;
  if (h[45] !== i) (T = e(n, { color: i, children: " " })), (h[45] = i), (h[46] = T);
  else T = h[46];
  let Z;
  if (h[47] !== T || h[48] !== d || h[49] !== W || h[50] !== A)
    (Z = r(de, { children: [d, W, A, T] })),
      (h[47] = T),
      (h[48] = d),
      (h[49] = W),
      (h[50] = A),
      (h[51] = Z);
  else Z = h[51];
  return Z;
}
V();
function Pe() {
  return { toolWindowStart: null, toolWindowEnd: null, thinkingBurstStart: null, wasThinking: !1 };
}
function We(o, t) {
  let { toolWindowStart: s, toolWindowEnd: i, thinkingBurstStart: a } = o;
  if (t.hasActiveTools) {
    if (t.toolWindowStartedAt !== null) s = Math.min(t.toolWindowStartedAt, t.now);
    else if (s === null || i !== null) s = t.now;
    i = null;
  } else if (s !== null && i === null) i = t.now;
  if (!t.hasActiveTools && t.thinkingStatus !== null) (s = null), (i = null);
  if (t.isThinking) {
    if (!o.wasThinking) a = t.now;
  } else a = null;
  return { toolWindowStart: s, toolWindowEnd: i, thinkingBurstStart: a, wasThinking: t.isThinking };
}
function De(o, t) {
  if (t.showToolCallTimer && t.hasActiveTools && o.toolWindowStart !== null) {
    let s = t.now - o.toolWindowStart;
    if (s >= 2000) return { kind: "tool-running", toolMs: s };
  }
  if (t.outputLimitRecovery !== null && !t.hasActiveTools)
    return { kind: "recovering", recovery: t.outputLimitRecovery };
  if (
    t.showToolCallTimer &&
    !t.hasActiveTools &&
    t.thinkingStatus === null &&
    o.toolWindowStart !== null &&
    o.toolWindowEnd !== null
  ) {
    let s = o.toolWindowEnd - o.toolWindowStart;
    if (s >= 2000) return { kind: "tool-done", toolMs: s };
  }
  if (t.thinkingStatus === "thinking" && !t.hasActiveTools)
    return {
      kind: "thinking",
      thinkingMs: o.thinkingBurstStart !== null ? t.now - o.thinkingBurstStart : 0,
    };
  if (typeof t.thinkingStatus === "number")
    return { kind: "thought-for", thoughtMs: t.thinkingStatus };
  return { kind: "none" };
}
function Ge(o, t) {
  if (t.hasActiveTools) return 0;
  if (!t.isThinking || o.thinkingBurstStart === null) return 0;
  let s = t.now - o.thinkingBurstStart;
  return Math.min(Math.max((s - 1e4) / 1e4, 0), 1);
}
V();
function $e(o, t, s = !1, i = !1, a) {
  let f = O(o),
    u = O(t),
    S = O(0),
    c = O(o),
    E = O(a);
  if (t > u.current || E.current !== a)
    (E.current = a), (f.current = o), (u.current = t), (S.current = 0), (c.current = o);
  else if (t < u.current) u.current = t;
  let m;
  if (s) (m = 0), (f.current = o);
  else m = o - f.current;
  let w = m > 1e4 && !s,
    h = w ? Math.min((m - 1e4) / 1e4, 1) : 0;
  if (!i && (h > 0 || S.current > 0)) {
    let M = o - c.current;
    if (M >= 50) {
      let B = Math.floor(M / 50),
        H = S.current;
      for (let I = 0; I < B; I++) {
        let U = h - H;
        if (Math.abs(U) < 0.01) {
          H = h;
          break;
        }
        H += U * 0.1;
      }
      (S.current = H), (c.current = o);
    }
  } else (S.current = h), (c.current = o);
  let L = i ? h : S.current;
  return { isStalled: w, stalledIntensity: L, timeSinceLastToken: m };
}
var In = [1e4, 45000, 300000],
  vn = 2000,
  En = 2000,
  An = 200,
  Zt = 10,
  Bn = 1e4,
  Ln = 20000,
  Nn = 30000,
  On = 45000;
function Pn(o) {
  let t = iKt(o, En);
  return Math.round(t * (HSo().length - 1));
}
function Wn(o) {
  return `thought for ${Math.max(1, Math.round(o / 1000))}s`;
}
function Dn({ attempt: o, limit: t }) {
  return o > 1 ? `picking the thought back up (${o} of ${t})` : "picking the thought back up";
}
function Gn(o) {
  if (o >= On) return "deep in thought";
  if (o >= Nn) return "thinking some more";
  if (o >= Ln) return "thinking more";
  if (o >= Bn) return "still thinking";
  return "thinking";
}
function $n(o) {
  return ppe((Math.sin((o / 1000) * Math.PI) + 1) / 2);
}
function He({
  mode: o,
  reducedMotion: t,
  hasActiveTools: s,
  toolWindowStartedAt: i,
  responseLength: a,
  message: f,
  overrideColor: u,
  loadingStartTime: S,
  totalPausedMs: c,
  pauseStartTime: E,
  thinkingStatus: m,
  effortSuffix: w,
  isCompacting: h,
  compactingStartTime: L,
  isResponseHeld: M = !1,
  showToolCallTimer: B,
  outputLimitRecovery: H = null,
  agentId: I,
  glimmerParked: U = !1,
  isCovered: N = !1,
}) {
  let [P, k] = ku(t ? null : N ? 1000 : o === "requesting" && !U ? 50 : 100),
    b = Date.now(),
    y = h && L !== null ? Math.max(0, b - L) : E !== null ? E - S - c : b - S - c,
    d = O(Pe()),
    W = {
      now: b,
      isThinking: o === "thinking",
      hasActiveTools: s,
      toolWindowStartedAt: i !== null && i >= S ? i : null,
      thinkingStatus: m,
      showToolCallTimer: B,
      outputLimitRecovery: H,
    };
  d.current = We(d.current, W);
  let A = De(d.current, W),
    T = Ge(d.current, W),
    x = a,
    K = s || o === "thinking" || (h && o !== "responding") || M || E !== null,
    { isStalled: j, stalledIntensity: nt, timeSinceLastToken: J } = $e(k, x, K, t, I),
    F = O(new Set()),
    z = O(0),
    Z = O(I);
  if (Z.current !== I) (Z.current = I), (F.current = new Set()), (z.current = 0);
  if (J === 0) {
    if (F.current.size > 0)
      l("tengu_spinner_stall_cleared", {
        max_stall_ms: Math.round(z.current),
        mode: p(o),
        override_color: u != null,
        response_length: x,
        thresholds_fired: F.current.size,
      }),
        (F.current = new Set()),
        (z.current = 0);
  } else {
    if (J > z.current) z.current = J;
    for (let X of In)
      if (J >= X && !F.current.has(X))
        F.current.add(X),
          l("tengu_spinner_stalled_ui", {
            threshold_ms: X,
            mode: p(o),
            override_color: u != null,
            time_since_last_token_ms: Math.round(J),
            response_length: x,
            render_loop_dark: J - X > 5000,
          });
  }
  let Rt = t ? 0 : Pn(k),
    dt = o === "requesting" ? 50 : An,
    at = oe(() => ie(f), [f]),
    Q = at + 2 * Zt,
    It = Math.floor(k / dt),
    $t = t ? -100 : j ? -100 : o === "requesting" ? (It % Q) - Zt : at + Zt - (It % Q),
    ht = t ? 0 : o === "tool-use" ? $n(k) : 0,
    q = O(x),
    ot = O(k),
    gt = O(I);
  if (gt.current !== I || Math.abs(x - q.current) > vn)
    (gt.current = I), (q.current = x), (ot.current = k);
  if (t) (q.current = x), (ot.current = k);
  else {
    let X = Math.floor((k - ot.current) / 50);
    if (X > 0) {
      ot.current += X * 50;
      for (let Bt = 0; Bt < X; Bt++) {
        let mt = x - q.current;
        if (mt === 0) break;
        let Tt = Math.abs(mt),
          ut;
        if (Tt < 70) ut = 3;
        else if (Tt < 200) ut = Math.max(8, Math.ceil(Tt * 0.15));
        else ut = 50;
        q.current = mt > 0 ? Math.min(q.current + ut, x) : Math.max(q.current - ut, x);
      }
    }
  }
  let pt = q.current,
    lt = Math.round(pt / 4),
    rt = O(0),
    it = O(k);
  if (o !== "thinking" || s) (rt.current = 0), (it.current = k);
  else if (!t && (T > 0 || rt.current > 0)) {
    let X = k - it.current;
    if (X >= 50) {
      let Bt = Math.floor(X / 50),
        mt = rt.current;
      for (let Tt = 0; Tt < Bt; Tt++) {
        let ut = T - mt;
        if (Math.abs(ut) < 0.01) {
          mt = T;
          break;
        }
        mt += ut * 0.1;
      }
      (rt.current = mt), (it.current = k);
    }
  } else (rt.current = T), (it.current = k);
  let kt = t ? T : rt.current,
    wt = Mn(y),
    bt = ie(wt),
    vt = lt,
    xt = Nu(vt),
    Et = `${Fe.arrowDown} ${xt} tokens`,
    At = ie(Et),
    Mt = A.kind === "thinking" ? Gn(A.thinkingMs) : "thinking",
    Y;
  switch (A.kind) {
    case "tool-running":
      Y = `running tool for ${Mn(A.toolMs)}`;
      break;
    case "tool-done":
      Y = `ran tool for ${Mn(A.toolMs)}`;
      break;
    case "recovering":
      Y = Dn(A.recovery);
      break;
    case "thinking":
      Y = `${Mt}${w}`;
      break;
    case "thought-for":
      Y = Wn(A.thoughtMs);
      break;
    case "none":
      Y = null;
      break;
  }
  let Ht = Y ? ie(Y) : 0;
  return {
    viewportRef: P,
    time: k,
    elapsedMs: y,
    frame: Rt,
    glimmerIndex: $t,
    flashOpacity: ht,
    stalledIntensity: nt,
    thinkingIntensity: kt,
    statusText: A,
    progressiveThinkingBase: Mt,
    thinkingText: Y,
    thinkingWidth: Ht,
    timerText: wt,
    timerWidth: bt,
    totalTokens: vt,
    tokenCount: xt,
    tokensWidth: At,
    glimmerMessageWidth: at,
  };
}
function mZa(o) {
  let [t, s] = _(null),
    i = O(null),
    a = O([]),
    f = eo();
  return (
    D(() => {
      if (o === "thinking") {
        if (i.current === null) {
          for (let u of a.current) u();
          (a.current = []), (i.current = Date.now()), s("thinking");
        }
      } else if (i.current !== null) {
        let u = Date.now() - i.current,
          S = Math.max(0, 2000 - u);
        i.current = null;
        let c = () => {
          s(u), a.current.push(f.setTimeout(() => s(null), 2000));
        };
        if (S > 0) a.current.push(f.setTimeout(c, S));
        else c();
      }
    }, [o, f]),
    D(
      () => () => {
        for (let u of a.current) u();
        a.current = [];
      },
      [],
    ),
    t
  );
}
var Hn = ie(" \xB7 "),
  Ke = ie("thinking"),
  Kn = 16000,
  je = 3000,
  jn = 2;
function Un(o, t, s) {
  let i = f8(s.inactive),
    a = f8(s.inactiveShimmer),
    f = f8(s.warning);
  if (!i || !a || !f) return t > 0.5 ? "warning" : void 0;
  let u = (o - je) / 1000,
    S = o < je ? 0 : (Math.sin((u * Math.PI * 2) / jn) + 1) / 2,
    c = MF(i, a, ppe(S));
  return JH(t > 0 ? MF(c, f, ppe(t)) : c);
}
function hZa({
  mode: o,
  reducedMotion: t,
  hasActiveTools: s,
  toolWindowStartedAt: i,
  responseLengthRef: a,
  message: f,
  messageColor: u,
  shimmerColor: S,
  overrideColor: c,
  loadingStartTimeRef: E,
  totalPausedMsRef: m,
  pauseStartTimeRef: w,
  spinnerSuffix: h,
  verbose: L,
  columns: M,
  thinkingStatus: B,
  effortSuffix: H,
  isCompacting: I = !1,
  compactingStartTime: U = null,
  isResponseHeld: N = !1,
  showToolCallTimer: P = !1,
  retryStatus: k = null,
  outputLimitRecovery: b = null,
  agentId: C,
}) {
  let y = He({
      mode: o,
      reducedMotion: t,
      hasActiveTools: s,
      toolWindowStartedAt: i,
      responseLength: a.current,
      message: f,
      overrideColor: c,
      loadingStartTime: E.current,
      totalPausedMs: m.current,
      pauseStartTime: w.current,
      thinkingStatus: B,
      effortSuffix: H,
      isCompacting: I,
      compactingStartTime: U,
      isResponseHeld: N,
      showToolCallTimer: P,
      outputLimitRecovery: b,
      agentId: C,
      isCovered: k !== null,
    }),
    d = eN(),
    W = et(),
    A = ZD(L),
    {
      viewportRef: T,
      time: x,
      elapsedMs: K,
      frame: j,
      glimmerIndex: nt,
      flashOpacity: J,
      stalledIntensity: F,
      thinkingIntensity: z,
      statusText: Z,
      progressiveThinkingBase: Rt,
      timerText: dt,
      timerWidth: at,
      totalTokens: Q,
      tokenCount: It,
      tokensWidth: $t,
      glimmerMessageWidth: ht,
    } = y,
    { thinkingText: q, thinkingWidth: ot } = y,
    gt = ht + 2,
    pt = Hn,
    lt = q !== null,
    rt = L || lt || I || Q > 0 || K > Kn || Boolean(h),
    it = M - gt - 5,
    kt = lt && it > ot;
  if (!kt && lt && Z.kind === "thinking" && (H || Rt !== "thinking")) {
    if (it > Ke) (q = "thinking"), (ot = Ke), (kt = !0);
  }
  let wt = kt ? ot + pt : 0,
    bt = rt && it > wt + at,
    vt = wt + (bt ? at + pt : 0),
    xt = rt && Q > 0 && it > vt + $t,
    Et = kt && Z.kind === "thinking" && !h && !bt && !xt,
    At = Un(x, z, d),
    Mt = z > 0 ? "warning" : void 0,
    Y = [
      ...(h ? [e(n, { dimColor: !0, children: h }, "suffix")] : []),
      ...(!W && bt ? [e(n, { dimColor: !0, children: dt }, "elapsedTime")] : []),
      ...(!W && xt
        ? [
            r(
              g,
              {
                flexDirection: "row",
                children: [e(tn, { mode: o }), r(n, { dimColor: !0, children: [It, " tokens"] })],
              },
              "tokens",
            ),
          ]
        : []),
      ...(!W && kt && q
        ? [
            Z.kind === "thinking" && !t
              ? e(n, { dimColor: !At, color: At, children: Et ? `(${q})` : q }, "thinking")
              : e(n, { dimColor: !Mt, color: Mt, children: q }, "thinking"),
          ]
        : []),
    ],
    Ht =
      Y.length > 0
        ? Et
          ? e(ft, { children: Y })
          : r(de, {
              children: [
                e(n, { dimColor: !0, children: "(" }),
                e(ft, { children: Y }),
                e(n, { dimColor: !0, children: ")" }),
              ],
            })
        : null,
    X = oe(() => k && e(gun, { status: k, columns: M }), [k, M]);
  if (I && k === null && A)
    return e(g, {
      ref: T,
      flexDirection: "column",
      marginTop: 1,
      width: "100%",
      children: e(ySo, { tone: "dim", text: _h(f, "\u2026") }),
    });
  return e(g, {
    ref: T,
    flexDirection: "column",
    width: "100%",
    children: e(g, {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: 1,
      width: "100%",
      children:
        X ??
        r(de, {
          children: [
            e(Ext, {
              frame: j,
              messageColor: u,
              stalledIntensity: c ? 0 : F,
              thinkingIntensity: c ? 0 : z,
              reducedMotion: t,
              time: x,
            }),
            e(_So, {
              message: f,
              mode: o,
              messageColor: u,
              glimmerIndex: nt,
              flashOpacity: J,
              shimmerColor: S,
              stalledIntensity: c ? 0 : F,
              thinkingIntensity: c ? 0 : z,
            }),
            Ht,
          ],
        }),
    }),
  });
}
function gun(o) {
  let m = v(72),
    { status: t, columns: s } = o,
    i = et(),
    [a, , f] = AP(),
    [u, S] = _(0),
    c = eo(),
    { deadline: E } = t,
    w,
    h;
  if (m[0] !== c || m[1] !== E || m[2] !== i || m[3] !== f)
    (w = () => {
      if (i) {
        return;
      }
      if (f()) S(Date.now());
      return ype(
        c,
        () => {
          if (f()) S(Date.now());
        },
        () => (((E - Date.now()) % 1000) + 1000) % 1000 || 1000,
      );
    }),
      (h = [c, E, i, f]),
      (m[0] = c),
      (m[1] = E),
      (m[2] = i),
      (m[3] = f),
      (m[4] = w),
      (m[5] = h);
  else (w = m[4]), (h = m[5]);
  D(w, h);
  let L = Math.min(E - u, E - Date.now()),
    M = Math.max(0, Math.ceil(L / 1000)) * 1000,
    B;
  if (m[6] !== t.kind)
    (B = t.kind === "low_priority_waiting" ? AHe().waitBanner : null), (m[6] = t.kind), (m[7] = B);
  else B = m[7];
  let H = B;
  const I = M >= 300000;
  let U;
  if (m[8] !== M || m[9] !== I)
    (U = Mn(M, { mostSignificantOnly: I })), (m[8] = M), (m[9] = I), (m[10] = U);
  else U = m[10];
  let N = U,
    P;
  if (m[11] === R) (P = e(n, { color: "error", children: uF })), (m[11] = P);
  else P = m[11];
  let k;
  if (m[12] !== a)
    (k = e(g, { ref: a, "aria-hidden": !0, flexWrap: "wrap", height: 1, width: 2, children: P })),
      (m[12] = a),
      (m[13] = k);
  else k = m[13];
  let b = k;
  if (t.kind === "stalled") {
    const C = ` \xB7 will retry in ${N} \xB7 check your network`;
    let y;
    if (m[14] !== C)
      (y = e(st, { message: "Waiting for API response", children: C })), (m[14] = C), (m[15] = y);
    else y = m[15];
    let d;
    if (m[16] !== b || m[17] !== y)
      (d = r(de, { children: [b, y] })), (m[16] = b), (m[17] = y), (m[18] = d);
    else d = m[18];
    return d;
  }
  if (t.kind === "low_priority_waiting") {
    let W = ` \xB7 next try in ${N} \xB7 attempt ${t.attempt} \xB7 esc to interrupt`;
    let A = Math.max(10, s - 2 - ie(W) - 2);
    let C;
    if (m[19] === R) (C = e(n, { color: "warning", children: uF })), (m[19] = C);
    else C = m[19];
    let y;
    if (m[20] !== a)
      (y = e(g, { ref: a, "aria-hidden": !0, flexWrap: "wrap", height: 1, width: 2, children: C })),
        (m[20] = a),
        (m[21] = y);
    else y = m[21];
    const d = H ?? "";
    let T;
    if (m[22] !== A || m[23] !== d) (T = Ot(d, A)), (m[22] = A), (m[23] = d), (m[24] = T);
    else T = m[24];
    let x;
    if (m[25] !== T || m[26] !== W)
      (x = e(st, { color: "warning", message: T, children: W })),
        (m[25] = T),
        (m[26] = W),
        (m[27] = x);
    else x = m[27];
    let K;
    if (m[28] !== x || m[29] !== y)
      (K = r(de, { children: [y, x] })), (m[28] = x), (m[29] = y), (m[30] = K);
    else K = m[30];
    return K;
  }
  if (t.kind === "auto_mode_unavailable") {
    const C = ` \xB7 next try in ${N} \xB7 attempt ${t.attempt}/${t.maxRetries} \xB7 `;
    let y;
    if (m[31] === R)
      (y = e(Ae, { chord: "escape", action: "interrupt", format: { keyCase: "lower" } })),
        (m[31] = y);
    else y = m[31];
    let d;
    if (m[32] !== C)
      (d = r(st, { message: "Auto mode check unavailable", children: [C, y] })),
        (m[32] = C),
        (m[33] = d);
    else d = m[33];
    let T;
    if (m[34] !== b || m[35] !== d)
      (T = r(de, { children: [b, d] })), (m[34] = b), (m[35] = d), (m[36] = T);
    else T = m[36];
    return T;
  }
  let j = t.error.noResponse;
  if (j) {
    let nt = t.attempt >= t.maxRetries;
    let C;
    if (m[37] !== j.retryWaitMs) (C = lw(j.retryWaitMs)), (m[37] = j.retryWaitMs), (m[38] = C);
    else C = m[38];
    let J = C;
    let F = nt
      ? ` \xB7 retrying once, waiting up to ${J}`
      : ` \xB7 retrying, waiting up to ${J} \xB7 attempt ${t.attempt}/${t.maxRetries}`;
    let z = Math.max(10, s - 2 - ie(F) - 2);
    let y;
    if (m[39] !== j.waitedMs) (y = lw(j.waitedMs)), (m[39] = j.waitedMs), (m[40] = y);
    else y = m[40];
    const d = `No response from the API after ${y}`;
    let T;
    if (m[41] !== z || m[42] !== d) (T = Ot(d, z)), (m[41] = z), (m[42] = d), (m[43] = T);
    else T = m[43];
    let x;
    if (m[44] !== T) (x = e(n, { color: "error", children: T })), (m[44] = T), (m[45] = x);
    else x = m[45];
    let K;
    if (m[46] !== F) (K = e(n, { dimColor: !0, children: F })), (m[46] = F), (m[47] = K);
    else K = m[47];
    let Z;
    if (m[48] !== x || m[49] !== K)
      (Z = r(n, { children: [x, K] })), (m[48] = x), (m[49] = K), (m[50] = Z);
    else Z = m[50];
    let Rt;
    if (m[51] === R)
      (Rt = e(n, {
        dimColor: !0,
        children:
          "A proxy or gateway that buffers streaming responses can cause this \xB7 set CLAUDE_STREAM_FIRST_BYTE_TIMEOUT_MS to change the first wait",
      })),
        (m[51] = Rt);
    else Rt = m[51];
    let dt;
    if (m[52] !== Z)
      (dt = r(g, {
        flexBasis: 0,
        flexDirection: "column",
        flexGrow: 1,
        flexShrink: 1,
        children: [Z, Rt],
      })),
        (m[52] = Z),
        (m[53] = dt);
    else dt = m[53];
    let at;
    if (m[54] !== b || m[55] !== dt)
      (at = r(de, { children: [b, dt] })), (m[54] = b), (m[55] = dt), (m[56] = at);
    else at = m[56];
    return at;
  }
  let Q = t.error.rateLimits,
    C;
  if (m[57] !== Q) (C = Q?.resetsAt ? ` (${K$(Q.resetsAt)})` : ""), (m[57] = Q), (m[58] = C);
  else C = m[58];
  let ht = ` \xB7 ${M === 0 ? "retrying\u2026" : `retrying in ${N}${C}`} \xB7 attempt ${t.attempt}/${t.maxRetries}`,
    q =
      t.attempt >= Math.min(3, t.maxRetries) ||
      t.error.isNetworkDown ||
      t.error.connection?.isSSLError ||
      Q,
    y;
  if (m[59] !== Q || m[60] !== q || m[61] !== t.error.formatted) {
    let ot = Q?.rateLimitType ? C7i(Q.rateLimitType) : "usage limit";
    y = !q ? edr : Q ? `${ot[0]?.toUpperCase()}${ot.slice(1)} reached` : t.error.formatted;
    (m[59] = Q), (m[60] = q), (m[61] = t.error.formatted), (m[62] = y);
  } else y = m[62];
  let gt = y,
    pt = Math.max(10, s - 2 - ie(ht) - 2),
    d;
  if (m[63] !== pt || m[64] !== gt) (d = Ot(gt, pt)), (m[63] = pt), (m[64] = gt), (m[65] = d);
  else d = m[65];
  let lt = d,
    T;
  if (m[66] !== ht || m[67] !== lt)
    (T = e(st, { message: lt, children: ht })), (m[66] = ht), (m[67] = lt), (m[68] = T);
  else T = m[68];
  let x;
  if (m[69] !== b || m[70] !== T)
    (x = r(de, { children: [b, T] })), (m[69] = b), (m[70] = T), (m[71] = x);
  else x = m[71];
  return x;
}
function st(o) {
  let f = v(6),
    { message: t, color: s, children: i } = o,
    a = s === void 0 ? "error" : s,
    u;
  if (f[0] !== a || f[1] !== t)
    (u = e(n, { color: a, children: t })), (f[0] = a), (f[1] = t), (f[2] = u);
  else u = f[2];
  let S;
  if (f[3] !== i || f[4] !== u)
    (S = e(g, { flexBasis: 0, flexGrow: 1, children: r(n, { dimColor: !0, children: [u, i] }) })),
      (f[3] = i),
      (f[4] = u),
      (f[5] = S);
  else S = f[5];
  return S;
}
function tn(o) {
  let s = v(2),
    { mode: t } = o;
  switch (t) {
    case "tool-input":
    case "tool-use":
    case "responding":
    case "thinking": {
      let i;
      if (s[0] === R)
        (i = e(g, {
          width: 2,
          children: e(n, { "aria-hidden": !0, dimColor: !0, children: Fe.arrowDown }),
        })),
          (s[0] = i);
      else i = s[0];
      return i;
    }
    case "requesting": {
      let i;
      if (s[1] === R)
        (i = e(g, {
          width: 2,
          children: e(n, { "aria-hidden": !0, dimColor: !0, children: Fe.arrowUp }),
        })),
          (s[1] = i);
      else i = s[1];
      return i;
    }
  }
}
export { Y1n, Jft, gSo, hAe, Qft, ySo, ZD, Qbi, _So, Jlr, Ext, mZa, hZa, gun };
