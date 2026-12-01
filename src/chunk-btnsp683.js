// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Om } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Dne, nz, $B, eye, bve, Fh, jB, on, Rt, Ve, _e, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { PE } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { Jn, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { gja, yja, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { Gqe } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { He } from "/$bunfs/root/chunk-vd99xwv6.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { dE, ROn } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { yxt } from "/$bunfs/root/chunk-2kb65dra.js";
import { Xe, hi, eN, bh } from "/$bunfs/root/chunk-e02svrb3.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { Vyt } from "/$bunfs/root/chunk-b5wnjpke.js";
import { _Re } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { Op } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { Ai, et, g, n, Rn, AP, Hxt, ku } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Zqo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { TI } from "/$bunfs/root/chunk-86cxz710.js";
import { Zye } from "/$bunfs/root/chunk-551rmmxf.js";
import { Dh } from "/$bunfs/root/chunk-hgve582x.js";
import { tD } from "/$bunfs/root/chunk-ng8177a5.js";
import { RRe, Ey } from "/$bunfs/root/chunk-nmxv13n0.js";
import { mB } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { Fus } from "/$bunfs/root/chunk-v10z51jh.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { MF, JH, f8 } from "/$bunfs/root/chunk-d3tqjb36.js";
import { fpe, Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { n2, cAe, Yus } from "/$bunfs/root/chunk-jgzfp2hw.js";
import { vR } from "/$bunfs/root/chunk-f7wgpz4v.js";
import { Nqe, CI, za } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { GV } from "/$bunfs/root/chunk-nh4bkx8v.js";
import { qRt, _2t, xSi } from "/$bunfs/root/chunk-qpq20q42.js";
import { YRt, ISi } from "/$bunfs/root/chunk-h9x33hfz.js";
import { $E } from "/$bunfs/root/chunk-r31sexvp.js";
import { uAe, fAe } from "/$bunfs/root/chunk-d0805hs0.js";
import { xb, Lqe } from "/$bunfs/root/chunk-0njsng12.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { am } from "/$bunfs/root/chunk-ena3eadq.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Yqe } from "/$bunfs/root/chunk-4v02e7t8.js";
import { Uyt } from "/$bunfs/root/chunk-hewyrh8x.js";
import { fn, Se, D, St, Ky, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { FWr } from "/$bunfs/root/chunk-zfrrc5rt.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function rSe(t) {
  return _e().seenNotifications?.[t] ?? 0;
}
function sSe(t, o, a) {
  Ve((i) => {
    let c = i.seenNotifications?.[t] ?? 0,
      d = a === void 0 ? c + 1 : Math.max(c, a);
    return d === c ? i : { ...i, seenNotifications: { ...i.seenNotifications, [t]: d } };
  }, o);
}
var dt = "rc-active-badge",
  Mr = 5;
function ct() {
  let t = Xr();
  if (t.verboseRcActive === void 0) t.verboseRcActive = rSe(dt) < Mr;
  return t.verboseRcActive;
}
function M(t) {
  return t === "/rc active" && !ct() ? "/rc" : t;
}
function bo(t) {
  try {
    let o = new URL(t);
    return (o.searchParams.set("from", "cli"), o.toString());
  } catch {
    return t;
  }
}
function Te(t, o) {
  l("tengu_rc_pill_clicked", { trigger: p(t), label: p(o) });
}
function CSi(t) {
  let { label: o } = Yqe({
    error: t.replBridgeError,
    connected: t.replBridgeConnected,
    sessionActive: t.replBridgeSessionActive,
    reconnecting: t.replBridgeReconnecting,
  });
  Te("keyboard", M(o));
}
function Ro(t) {
  let o = Xr();
  if (o.rcActiveImpressionRecorded) return;
  if (!ct()) return;
  (o.rcActiveImpressionRecorded = !0), sSe(dt, t);
}
function mt(t) {
  let o = Jn().programBadgeRows.getState(),
    a = o ? bve(o.entry.catalog, [t]) : $B() ? eye(t) : void 0;
  if (
    a?.program_badge?.message === void 0 ||
    !Dne(a) ||
    !Ls() ||
    !Rt() ||
    vt() ||
    FWr(o?.scope ?? nz()?.scope)
  )
    return;
  let i = PE(a.program_badge.message);
  if (i === "") return;
  return { text: i, isWarning: a.program_badge.variant === "warning" };
}
function le(t) {
  let o = Jn().programBadgeRows,
    a = He(o, () => ut(t)?.text),
    i = He(o, () => ut(t)?.isWarning === !0);
  return a === void 0 ? void 0 : { text: a, isWarning: i };
}
function ut(t) {
  return t === void 0 ? void 0 : mt(t);
}
V();
function _r(S) {
  return S.replBridgeSessionUrl;
}
var Uar = 60;
function g2t(t) {
  let i = v(4),
    { columns: o } = Ke(),
    a = t && o >= Uar,
    c;
  if (i[0] !== a)
    (c = (d) =>
      a && !d.replBridgeOutboundOnly && (d.replBridgeEnabled || d.replBridgeError !== void 0)
        ? Yqe({
            error: d.replBridgeError,
            connected: d.replBridgeConnected,
            sessionActive: d.replBridgeSessionActive,
            reconnecting: d.replBridgeReconnecting,
          })
        : null),
      (i[0] = a),
      (i[1] = c);
  else c = i[1];
  let f = Q(c),
    m;
  if (i[2] !== f) (m = f !== null && mB() ? f : null), (i[2] = f), (i[3] = m);
  else m = i[3];
  return m;
}
function yJa(t) {
  return Pe.level === 0 && t.label !== "/rc active" ? t.label.replace(/^\/rc/, "rc") : "rc";
}
function y2t(t) {
  let w = v(16),
    { status: o, highlighted: a, compact: i } = t,
    c = a === void 0 ? !1 : a,
    d = Q(_r),
    { storageV5: f } = Xe(),
    m = i !== void 0,
    u,
    b;
  if (w[0] !== m || w[1] !== o.label || w[2] !== f)
    (u = () => {
      if (!m && o.label === "/rc active") Ro(f);
    }),
      (b = [m, o.label, f]),
      (w[0] = m),
      (w[1] = o.label),
      (w[2] = f),
      (w[3] = u),
      (w[4] = b);
  else (u = w[3]), (b = w[4]);
  D(u, b);
  let x;
  if (w[5] !== i?.label || w[6] !== o.label)
    (x = i?.label ?? M(o.label)), (w[5] = i?.label), (w[6] = o.label), (w[7] = x);
  else x = w[7];
  let I = x,
    Re = c ? "background" : void 0;
  const y = i?.ink.color ?? Re ?? o.color,
    ve = i?.ink.bold,
    C = i?.ink.inverse ?? c;
  let A;
  if (w[8] !== I || w[9] !== d)
    (A = d ? e(Rn, { url: bo(d), children: I }) : I), (w[8] = I), (w[9] = d), (w[10] = A);
  else A = w[10];
  let E;
  if (w[11] !== y || w[12] !== ve || w[13] !== C || w[14] !== A)
    (E = e(n, { color: y, bold: ve, inverse: C, wrap: "truncate", children: A })),
      (w[11] = y),
      (w[12] = ve),
      (w[13] = C),
      (w[14] = A),
      (w[15] = E);
  else E = w[15];
  return E;
}
V();
var T = 128,
  Bo = 24 * T,
  me = 2,
  Bt = { column: n2 + 1, row: 0 },
  Dr = 7,
  Gr = 0.9,
  Ur = 1.8,
  xt = { behind: 3.5, share: 0.4 },
  Le = 8,
  Or = { r: 255, g: 255, b: 255 },
  So = {
    crest: 0.8,
    wood: { r: 208, g: 162, b: 100 },
    woodLit: { r: 255, g: 240, b: 184 },
    ember: { r: 240, g: 128, b: 72 },
    gold: { r: 255, g: 204, b: 104 },
    bright: { r: 255, g: 236, b: 160 },
    flare: { r: 255, g: 252, b: 235 },
  },
  xo = {
    crest: 0.7,
    wood: { r: 150, g: 104, b: 48 },
    woodLit: { r: 196, g: 120, b: 24 },
    ember: { r: 232, g: 150, b: 40 },
    gold: { r: 240, g: 118, b: 24 },
    bright: { r: 238, g: 84, b: 16 },
    flare: { r: 224, g: 40, b: 8 },
  },
  yt = Bo / T,
  vo = 2,
  At = 3,
  Co = 4;
function yo(t) {
  let { wood: o, gold: a } = t ? xo : So;
  return { wand: JH(o), flame: JH(a), isFlaring: !1 };
}
function Ao(t, o, a) {
  let i = MF(t, Or, (a ? xo : So).crest),
    c = ((o % Bo) / 1000) * Dr;
  return (d, f) => {
    let m = Math.hypot(d - Bt.column, 2 * (f - Bt.row)),
      w = Math.max(kt(c - m), xt.share * kt(c - xt.behind - m));
    return JH(MF(t, i, Math.round(w * Le) / Le));
  };
}
function ko(t, o) {
  let { wood: a, woodLit: i, ember: c, gold: d, bright: f, flare: m } = o ? xo : So,
    w = Math.floor((t % Bo) / T);
  if (w < vo) return { wand: JH(i), flame: JH(m), isFlaring: !0 };
  if (w < vo + At) {
    let x = (w - vo + 1) / At;
    return { wand: JH(MF(i, a, x)), flame: JH(MF(f, d, x)), isFlaring: !1 };
  }
  if (w >= yt - Co) {
    let x = (w - (yt - Co) + 1) / Co;
    return { wand: JH(MF(a, i, x / 2)), flame: JH(MF(d, f, x)), isFlaring: !1 };
  }
  let u = Math.floor(t / T),
    b = Math.round((Math.abs(Math.sin(u * 12.9898) * 43758.5453) % 1) * Le) / Le;
  return { wand: JH(a), flame: JH(MF(c, d, b)), isFlaring: !1 };
}
function kt(t) {
  return Math.exp(t >= 0 ? -t / Ur : t / Gr);
}
function en(Ko) {
  return Ko + 1;
}
var Ie = { eyes: "open", arms: "one-up", feet: "both" };
function Fe(t) {
  let K = v(21),
    { fullscreen: o, entrance: a, ultra: i, fadeColor: c } = t,
    d = am(),
    f = et(),
    m = f8(eN().effortUltra),
    w = _Re(hi()[0]),
    u = Gqe(),
    b = O(u),
    x = Se(bh),
    I = x?.columns,
    Re = x?.rows,
    [y, ve, C] = AP(),
    { isVisible: A } = ve,
    [, E] = Ky(en, 0),
    S =
      i &&
      c === void 0 &&
      o &&
      Hxt(T) === T &&
      u !== "blurred" &&
      !Zt() &&
      Om() === void 0 &&
      !d &&
      m !== null &&
      Pe.level >= 3 &&
      uAe(),
    [Ce, j] = ku(S ? T : null),
    P = S && A,
    h;
  if (K[0] !== S || K[1] !== u || K[2] !== A || K[3] !== C)
    (h = () => {
      let sr = b.current !== u;
      if (((b.current = u), S && (sr || C() !== A))) E();
    }),
      (K[0] = S),
      (K[1] = u),
      (K[2] = A),
      (K[3] = C),
      (K[4] = h);
  else h = K[4];
  let B;
  if (
    K[5] !== S ||
    K[6] !== I ||
    K[7] !== u ||
    K[8] !== A ||
    K[9] !== C ||
    K[10] !== Re ||
    K[11] !== j
  )
    (B = [S, u, A, j, I, Re, C]),
      (K[5] = S),
      (K[6] = I),
      (K[7] = u),
      (K[8] = A),
      (K[9] = C),
      (K[10] = Re),
      (K[11] = j),
      (K[12] = B);
  else B = K[12];
  if ((St(h, B), f)) {
    return null;
  }
  let Qe = c ?? (i ? "effortUltra" : void 0),
    Jo = e(No, { wand: P ? ko(j, w) : yo(w), usesTerminalColors: m === null, fadeColor: c });
  const Be = g;
  let k;
  if (K[13] !== Ce || K[14] !== y)
    (k = (Ze) => {
      Ce(Ze), y(Ze);
    }),
      (K[13] = Ce),
      (K[14] = y),
      (K[15] = k);
  else k = K[15];
  const ar = 0,
    eo = i ? n2 + me : n2,
    xe = o
      ? e(cAe, {
          sequence: a,
          delayMs: 100,
          color: Qe,
          rest: i
            ? { pose: Ie, paint: P && m !== null ? Ao(m, j, w) : void 0, held: Jo, heldWidth: me }
            : void 0,
        })
      : r(de, { children: [e(fAe, { pose: i ? Ie : "default", color: Qe }), i ? Jo : null] });
  let oo;
  if (K[16] !== Be || K[17] !== k || K[18] !== eo || K[19] !== xe)
    (oo = e(Be, { ref: k, flexShrink: ar, width: eo, children: xe })),
      (K[16] = Be),
      (K[17] = k),
      (K[18] = eo),
      (K[19] = xe),
      (K[20] = oo);
  else oo = K[20];
  return oo;
}
function No(t) {
  let f = v(9),
    { wand: o, usesTerminalColors: a, fadeColor: i } = t;
  const c = i ?? (a ? "warning" : o.wand),
    d = i === void 0;
  let m;
  if (f[0] !== c || f[1] !== d)
    (m = e(n, { color: c, bold: d, children: yja })), (f[0] = c), (f[1] = d), (f[2] = m);
  else m = f[2];
  const w = i ?? (a ? "warning" : o.flame),
    u = i === void 0 && o.isFlaring;
  let b;
  if (f[3] !== w || f[4] !== u)
    (b = e(n, { color: w, bold: u, children: gja })), (f[3] = w), (f[4] = u), (f[5] = b);
  else b = f[5];
  let x;
  if (f[6] !== m || f[7] !== b)
    (x = r(n, { children: [m, b] })), (f[6] = m), (f[7] = b), (f[8] = x);
  else x = f[8];
  return x;
}
function fe() {
  switch (s.CLAUDE_CODE_TUI_JUST_SWITCHED) {
    case "fullscreen":
      return Op() ? "fullscreen" : void 0;
    case "default":
      return Op() ? void 0 : "default";
    default:
      return;
  }
}
function De() {
  let t = v(6);
  switch (fe()) {
    case "fullscreen": {
      let o, a, i, c;
      if (t[0] === R)
        (o = r(n, {
          children: [
            e(Sn, { status: "success", withSpace: !0 }),
            e(n, { color: "success", children: "Using flicker-free rendering" }),
            e(n, { dimColor: !0, children: " \xB7 if you want to go back, use /tui classic" }),
          ],
        })),
          (a = r(n, {
            dimColor: !0,
            children: ["  ", "\xB7 Click to move your cursor in the text input"],
          })),
          (i = r(n, {
            dimColor: !0,
            children: ["  ", "\xB7 Click to expand collapsed tool results"],
          })),
          (c = r(n, {
            dimColor: !0,
            children: [
              "  ",
              "\xB7 By default, text auto-copies when you select it (/config to change)",
            ],
          })),
          (t[0] = o),
          (t[1] = a),
          (t[2] = i),
          (t[3] = c);
      else (o = t[0]), (a = t[1]), (i = t[2]), (c = t[3]);
      let d;
      if (t[4] === R)
        (d = r(ee, {
          compact: !0,
          children: [
            o,
            a,
            i,
            c,
            r(n, {
              dimColor: !0,
              children: [
                "  ",
                "\xB7 Hold ",
                Vyt(),
                " while selecting to use your terminal's native copy instead",
              ],
            }),
          ],
        })),
          (t[4] = d);
      else d = t[4];
      return d;
    }
    case "default": {
      let o;
      if (t[5] === R)
        (o = e(n, { dimColor: !0, children: "Switched back to the classic renderer" })), (t[5] = o);
      else o = t[5];
      return o;
    }
    default: {
      return null;
    }
  }
}
V();
function n1n(t) {
  let o = vR().countedNoticeImpressions;
  if (o.has(t)) return !1;
  return (o.add(t), !0);
}
function vQe(t) {
  return vR().countedNoticeImpressions.has(t);
}
var xqe = fn(!0);
function nG() {
  return Se(xqe);
}
function kR(t, o, { enabled: a = !0 } = {}) {
  let i = nG();
  D(() => {
    if (!a || !i) return;
    if (n1n(t)) o();
  }, [a, i, t, o]);
}
function Hft(t) {
  if (typeof t === "string" || t.type !== "Box")
    return typeof t !== "string" && t.type === "engine";
  let { backgroundColor: o, borderStyle: a } = t.props ?? {};
  return o === void 0 && a === void 0 && (t.children ?? []).every(Hft);
}
function Fn(Kn) {
  return Kn.agent;
}
function _n(Yn) {
  return H(Yn)?.id;
}
function Ccn(t) {
  let o = v(95),
    a;
  if (o[0] !== t) (a = t === void 0 ? {} : t), (o[0] = t), (o[1] = a);
  else a = o[1];
  let { oneShotsAllowed: i, hint: c } = a,
    d = i === void 0 ? !0 : i,
    { columns: f } = Ke(),
    m = et(),
    w = Q(Fn),
    u = xb(),
    b = yxt(),
    x;
  if (o[2] !== b) (x = on(b)), (o[2] = b), (o[3] = x);
  else x = o[3];
  let I = x,
    Re = jB(b),
    { version: y, cwd: ve, billingType: C, agentName: A } = _2t(),
    E = GV(w ?? A ?? ""),
    S = tD(ve),
    Ce;
  if (o[4] === R) (Ce = fe()), (o[4] = Ce);
  else Ce = o[4];
  let j = Ce !== void 0,
    P = Ai(),
    K = Lqe(I),
    h = nG(),
    sr = $E(),
    B = g2t(P && h && !sr),
    Qe;
  if (o[5] !== h) (Qe = (Jo) => (h ? H(Jo)?.model : void 0)), (o[5] = h), (o[6] = Qe);
  else Qe = o[6];
  let Be = Q(Qe),
    k = Be ? Fh(Be) : void 0,
    Ze;
  if (o[7] !== h) (Ze = (ar) => (h ? H(ar)?.effort : void 0)), (o[7] = h), (o[8] = Ze);
  else Ze = o[8];
  let eo = Q(Ze),
    xe;
  if (o[9] !== h)
    (xe = (oo) => h && Uyt(oo.viewingAgentTaskId, oo.tasks).teammate !== void 0),
      (o[9] = h),
      (o[10] = xe);
  else xe = o[10];
  let Ko = Q(xe),
    lr;
  if (o[11] !== h)
    (lr = (Dn) => (h ? H(Dn)?.pickedEffortModel : void 0)), (o[11] = h), (o[12] = lr);
  else lr = o[12];
  let dr = Q(lr),
    Yo =
      k !== void 0 && dr !== void 0 && !Ko ? { loopModel: on(k), pickedEffortModel: dr } : void 0,
    Un = Q((Gn) =>
      Yo === void 0 ? void 0 : Zqo({ ...Yo, getAppState: () => Gn, sessionFallback: void 0 }),
    ),
    Qo = Q(_n),
    to = Math.max(f - 15, 20),
    Xo = m ? y : Ei(y, Math.max(to - 13, 6)),
    ro = Re + ROn(I, u),
    oe = k ? jB(k) + ROn(on(k), Ko ? void 0 : Yo ? (Un ?? dE() ?? void 0) : u, Fus(eo)) : ro,
    cr = le(h ? I : void 0),
    On = le(k ? on(k) : void 0),
    L = k ? On : cr,
    mr,
    Zo;
  if (o[13] === R) (Zo = YRt()), (mr = ISi(Zo)), (o[13] = mr), (o[14] = Zo);
  else (mr = o[13]), (Zo = o[14]);
  let no = mr,
    ot = Zo.status === "expired",
    ur;
  if (o[15] === R) (ur = no ? ie(` \xB7 ${no}`) : 0), (o[15] = ur);
  else ur = o[15];
  let qn = ur,
    fr;
  if (o[16] === R)
    (fr = no && e(n, { color: ot ? "suggestion" : "warning", children: no })), (o[16] = fr);
  else fr = o[16];
  let ye = fr,
    io = to - qn,
    gr = Ye(cr),
    Hn = Math.min(ie(ro), ie(C)) + ie(gr) <= io,
    {
      shouldSplit: tt,
      truncatedModel: rt,
      truncatedBilling: nt,
    } = m
      ? { shouldSplit: !1, truncatedModel: oe, truncatedBilling: C }
      : xSi(oe, C, io, Hn ? ro + gr : ro),
    pr = ie(Ye(L)),
    jn = ie(rt) + (tt ? 0 : ie(` \xB7 ${nt}`)),
    te =
      L === void 0
        ? void 0
        : m || jn + pr <= io
          ? "model"
          : tt && ie(nt) + pr <= io
            ? "plan"
            : "own",
    wr;
  if (o[17] !== L)
    (wr = L?.isWarning
      ? r(n, { color: "warning", children: [e(Sn, { status: "warning", withSpace: !0 }), L.text] })
      : L?.text),
      (o[17] = L),
      (o[18] = wr);
  else wr = o[18];
  let W = wr,
    hr = r(n, { children: [nt, ye && " \xB7 ", ye] }),
    br;
  if (o[19] !== B) (br = B ? 3 + ie(M(B.label)) : 0), (o[19] = B), (o[20] = br);
  else br = o[20];
  let zn = br,
    $n = (E ? to - 1 - ie(E) - 3 : to) - zn,
    it = m ? S : qRt(S, Math.max($n, 10));
  const st = E && `@${E}`;
  let Rr;
  if (o[21] !== st || o[22] !== it)
    (Rr = [st, it].filter(Boolean)), (o[21] = st), (o[22] = it), (o[23] = Rr);
  else Rr = o[23];
  let Ae = Rr.join(" \xB7 "),
    so;
  if (o[24] !== P || o[25] !== d || o[26] !== K)
    (so = e($o, { fullscreen: P, oneShotsAllowed: d, ultra: K })),
      (o[24] = P),
      (o[25] = d),
      (o[26] = K),
      (o[27] = so);
  else so = o[27];
  let vr;
  if (o[28] === R) (vr = e(n, { bold: !0, children: "Claude Code" })), (o[28] = vr);
  else vr = o[28];
  let ao;
  if (o[29] !== Xo)
    (ao = r(n, { children: [vr, " ", r(n, { dimColor: !0, children: ["v", Xo] })] })),
      (o[29] = Xo),
      (o[30] = ao);
  else ao = o[30];
  const at = tt
    ? r(de, {
        children: [
          e(n, { dimColor: !0, children: r(ft, { children: [rt, te === "model" && W] }) }),
          e(n, { dimColor: !0, children: r(ft, { children: [te === "plan" && W, hr] }) }),
        ],
      })
    : e(n, { dimColor: !0, children: r(ft, { children: [rt, te === "model" && W, hr] }) });
  let lo;
  if (o[31] !== te || o[32] !== W)
    (lo = te === "own" && e(n, { dimColor: !0, children: W })),
      (o[31] = te),
      (o[32] = W),
      (o[33] = lo);
  else lo = o[33];
  let co;
  if (o[34] !== Ae || o[35] !== B)
    (co = B
      ? r(g, {
          flexDirection: "row",
          children: [
            r(n, { dimColor: !0, wrap: "truncate-start", children: [Ae, " \xB7 "] }),
            e(be, { status: B }),
          ],
        })
      : Ae && e(n, { dimColor: !0, children: Ae })),
      (o[34] = Ae),
      (o[35] = B),
      (o[36] = co);
  else co = o[36];
  let mo;
  if (o[37] !== ao || o[38] !== at || o[39] !== lo || o[40] !== co)
    (mo = r(ee, { compact: !0, children: [ao, at, lo, co] })),
      (o[37] = ao),
      (o[38] = at),
      (o[39] = lo),
      (o[40] = co),
      (o[41] = mo);
  else mo = o[41];
  let uo;
  if (o[42] !== so || o[43] !== mo)
    (uo = r(g, { flexDirection: "row", gap: 2, alignItems: "center", children: [so, mo] })),
      (o[42] = so),
      (o[43] = mo),
      (o[44] = uo);
  else uo = o[44];
  const lt = !j && c;
  let Cr;
  if (o[45] !== uo || o[46] !== lt)
    (Cr = r(ee, { compact: !0, children: [uo, lt] })), (o[45] = uo), (o[46] = lt), (o[47] = Cr);
  else Cr = o[47];
  let re = Cr,
    Br,
    Sr;
  if (o[48] !== E || o[49] !== C || o[50] !== S || o[51] !== h || o[52] !== oe || o[53] !== y)
    (Br = () => ({
      requestId: h ? "site:welcome" : "site:welcome:copy",
      props: { version: y, model: oe, plan: C, cwd: S, agent: E || null, isLive: h },
    })),
      (Sr = [y, oe, C, S, E, h]),
      (o[48] = E),
      (o[49] = C),
      (o[50] = S),
      (o[51] = h),
      (o[52] = oe),
      (o[53] = y),
      (o[54] = Br),
      (o[55] = Sr);
  else (Br = o[54]), (Sr = o[55]);
  let Y = za.useRenderInput("Welcome", Br, Sr),
    xr;
  if (o[56] !== re) (xr = () => re), (o[56] = re), (o[57] = xr);
  else xr = o[57];
  let ne = za.useRenderDrawing(Y, xr),
    yr;
  if (o[58] !== Y || o[59] !== ne)
    (yr = Ey.hasRenderHooksFor(Y) ? ne.drawn : void 0), (o[58] = Y), (o[59] = ne), (o[60] = yr);
  else yr = o[60];
  let F = yr,
    se = F !== void 0 && F.type !== "engine",
    Ar;
  if (o[61] !== F) (Ar = F === void 0 || Zye([F]).size > 0), (o[61] = F), (o[62] = Ar);
  else Ar = o[62];
  let G = Ar,
    kr;
  if (o[63] !== L?.isWarning || o[64] !== W || o[65] !== ye)
    (kr =
      (L?.isWarning || ot) &&
      e(n, { dimColor: !0, children: r(ft, { children: [L?.isWarning && W, ot && ye] }) })),
      (o[63] = L?.isWarning),
      (o[64] = W),
      (o[65] = ye),
      (o[66] = kr);
  else kr = o[66];
  let ke = kr,
    Tr;
  if (o[67] !== B || o[68] !== G || o[69] !== ke)
    (Tr =
      !G &&
      (ke || B) &&
      r(g, {
        flexDirection: "row",
        children: [
          ke,
          ke && B && e(n, { dimColor: !0, children: " \xB7 " }),
          B && e(be, { status: B }),
        ],
      })),
      (o[67] = B),
      (o[68] = G),
      (o[69] = ke),
      (o[70] = Tr);
  else Tr = o[70];
  let ae = Tr,
    Er;
  if (o[71] !== F || o[72] !== G || o[73] !== ae)
    (Er = !G && !ae && Hft(F)), (o[71] = F), (o[72] = G), (o[73] = ae), (o[74] = Er);
  else Er = o[74];
  let fo = Er,
    go = fo && !j,
    po;
  if (o[75] !== se || o[76] !== re || o[77] !== Y || o[78] !== ne)
    (po = se
      ? ne.node
      : e(g, {
          flexDirection: "column",
          renderEvent: Ey.RENDER_EVENT,
          renderComponent: Y.component,
          children: re,
        })),
      (o[75] = se),
      (o[76] = re),
      (o[77] = Y),
      (o[78] = ne),
      (o[79] = po);
  else po = o[79];
  let wo;
  if (o[80] !== c || o[81] !== G || o[82] !== fo)
    (wo =
      j &&
      r(de, {
        children: [
          e(g, {
            paddingLeft: 2,
            flexDirection: "column",
            marginTop: fo ? 0 : 1,
            children: e(De, {}),
          }),
          G && c,
        ],
      })),
      (o[80] = c),
      (o[81] = G),
      (o[82] = fo),
      (o[83] = wo);
  else wo = o[83];
  let Lr;
  if (o[84] !== ae || o[85] !== po || o[86] !== wo)
    (Lr = r(g, { flexDirection: "column", flexGrow: 1, children: [po, ae, wo] })),
      (o[84] = ae),
      (o[85] = po),
      (o[86] = wo),
      (o[87] = Lr);
  else Lr = o[87];
  let ho = Lr,
    Ir;
  if (o[88] !== P || o[89] !== ho || o[90] !== go || o[91] !== se || o[92] !== m || o[93] !== Qo)
    (Ir = P
      ? e(g, { display: go ? "none" : "flex", children: ho })
      : e(
          TI,
          { updatesWhenBackInView: !0, isEmpty: go, needsTopInView: se && !m, children: ho },
          Qo,
        )),
      (o[88] = P),
      (o[89] = ho),
      (o[90] = go),
      (o[91] = se),
      (o[92] = m),
      (o[93] = Qo),
      (o[94] = Ir);
  else Ir = o[94];
  return Ir;
}
function $o(t) {
  let d = v(4),
    { fullscreen: o, oneShotsAllowed: a, ultra: i } = t,
    c = Yus(a && o),
    f;
  if (d[0] !== c || d[1] !== o || d[2] !== i)
    (f = e(Fe, { fullscreen: o, entrance: c, ultra: i })),
      (d[0] = c),
      (d[1] = o),
      (d[2] = i),
      (d[3] = f);
  else f = d[3];
  return f;
}
function be(t) {
  let c = v(10),
    { status: o } = t,
    [a, i] = _(!1),
    d;
  if (c[0] !== o.label)
    (d = (f) => {
      Te("click", M(o.label)), f.allowDefault();
    }),
      (c[0] = o.label),
      (c[1] = d);
  else d = c[1];
  let m, w;
  if (c[2] === R) (m = () => i(!0)), (w = () => i(!1)), (c[2] = m), (c[3] = w);
  else (m = c[2]), (w = c[3]);
  let u;
  if (c[4] !== a || c[5] !== o)
    (u = e(y2t, { status: o, highlighted: a })), (c[4] = a), (c[5] = o), (c[6] = u);
  else u = c[6];
  let b;
  if (c[7] !== d || c[8] !== u)
    (b = e(g, { flexShrink: 0, onClick: d, onMouseEnter: m, onMouseLeave: w, children: u })),
      (c[7] = d),
      (c[8] = u),
      (c[9] = b);
  else b = c[9];
  return b;
}
function Ye(t) {
  if (t === void 0) return "";
  return ` \xB7 ${t.isWarning ? `${fpe.warning.icon} ` : ""}${t.text}`;
}
function H(t) {
  let { teammate: o, localAgent: a } = Uyt(t.viewingAgentTaskId, t.tasks);
  return o ?? a;
}
export { rSe, sSe, CSi, Uar, g2t, yJa, y2t, n1n, vQe, xqe, nG, kR, Hft, Ccn };
