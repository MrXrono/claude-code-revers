// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { P, mr } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Fh, rw } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Au, PCd, mos, Tja, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Mn, l1t, Fr } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { KM } from "/$bunfs/root/chunk-tzs3r6q1.js";
import { g, n, wd } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Sn } from "/$bunfs/root/chunk-rq16cfpp.js";
import { gl, gs, Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { gw, M1 } from "/$bunfs/root/chunk-n1h0gvmk.js";
import { P$l, LO } from "/$bunfs/root/chunk-a52n9wh5.js";
import { T_r, ITo } from "/$bunfs/root/chunk-4xbw37x0.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { am } from "/$bunfs/root/chunk-ena3eadq.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Bf, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Pcn(i, t) {
  let s = (a) => rw(a) ?? Fh(a);
  if (t != null) return `${i == null ? "" : `${s(i)} `}${PCd} ${s(t)}`;
  return i != null ? s(i) : "";
}
function Wt(Y) {
  return Y.state === "done";
}
function $t(Me) {
  return Me.state === "error";
}
function Dt(it) {
  return it.state === "start" || it.state === "progress";
}
function Lt(B) {
  return B.state === "done";
}
function It(W) {
  return W.state === "error";
}
function Et(B, W) {
  return e(n, { dimColor: !0, children: B }, W);
}
function xus(i) {
  let t = new Map(),
    s = [],
    a = new Map();
  for (let o of i)
    if (o.type === "workflow_agent") t.set(o.index, o);
    else if (o.type === "workflow_log") s.push(o.message);
    else if (o.type === "workflow_phase") a.set(o.index, { title: o.title, kind: o.kind });
  return { agents: [...t.values()].sort((o, d) => o.index - d.index), logs: s, phaseTitles: a };
}
function se(i, t) {
  if (!i.some((a) => a.phaseIndex != null)) return null;
  let s = new Map();
  for (let a of i) {
    let o = a.phaseIndex ?? 0,
      d = s.get(o);
    if (!d) {
      let u = t.get(o);
      (d = { phaseIndex: o, title: u?.title ?? `Phase ${o}`, kind: u?.kind, agents: [] }),
        s.set(o, d);
    }
    d.agents.push(a);
  }
  return [...s.values()].sort((a, o) => a.phaseIndex - o.phaseIndex);
}
function K(i) {
  let m = v(31),
    { row: t, isLast: s } = i,
    a = s ? "\u2514\u2500" : "\u251C\u2500",
    o = t.state === "start" || t.state === "progress",
    d;
  u: switch (t.state) {
    case "done": {
      d = "success";
      break u;
    }
    case "error": {
      d = "error";
      break u;
    }
    case "start":
    case "progress": {
      d = "running";
    }
  }
  let c;
  if (
    m[0] !== o ||
    m[1] !== t.agentType ||
    m[2] !== t.durationMs ||
    m[3] !== t.fallbackModel ||
    m[4] !== t.model ||
    m[5] !== t.tokens ||
    m[6] !== t.toolCalls
  ) {
    c = [];
    if (t.agentType != null) c.push(t.agentType);
    if (t.model != null || t.fallbackModel != null) {
      let l;
      if (m[8] !== t.fallbackModel || m[9] !== t.model)
        (l = Pcn(t.model, t.fallbackModel)),
          (m[8] = t.fallbackModel),
          (m[9] = t.model),
          (m[10] = l);
      else l = m[10];
      c.push(l);
    }
    if (t.tokens != null) {
      let l;
      if (m[11] !== t.tokens) (l = Fr(t.tokens)), (m[11] = t.tokens), (m[12] = l);
      else l = m[12];
      c.push(`${l} tokens`);
    }
    if (t.toolCalls != null && t.toolCalls > 0) {
      const l = t.toolCalls;
      let f;
      if (m[13] !== t.toolCalls) (f = P(t.toolCalls, "tool")), (m[13] = t.toolCalls), (m[14] = f);
      else f = m[14];
      c.push(`${l} ${f}`);
    }
    if (t.durationMs != null) {
      let l;
      if (m[15] !== t.durationMs) (l = Mn(t.durationMs)), (m[15] = t.durationMs), (m[16] = l);
      else l = m[16];
      c.push(l);
    }
    if (o && c.length === 0) c.push("\u2026running");
    (m[0] = o),
      (m[1] = t.agentType),
      (m[2] = t.durationMs),
      (m[3] = t.fallbackModel),
      (m[4] = t.model),
      (m[5] = t.tokens),
      (m[6] = t.toolCalls),
      (m[7] = c);
  } else c = m[7];
  let l;
  if (m[17] !== d) (l = e(Sn, { status: d })), (m[17] = d), (m[18] = l);
  else l = m[18];
  const f = t.label;
  let p;
  if (m[19] !== c)
    (p = c.length > 0 && r(n, { dimColor: !0, children: ["  ", c.join(" \xB7 ")] })),
      (m[19] = c),
      (m[20] = p);
  else p = m[20];
  let h;
  if (m[21] !== t.error || m[22] !== t.state)
    (h =
      t.state === "error" &&
      t.error &&
      r(n, { color: "error", children: [" ", "\u2014", " ", t.error] })),
      (m[21] = t.error),
      (m[22] = t.state),
      (m[23] = h);
  else h = m[23];
  let w;
  if (m[24] !== o || m[25] !== t.label || m[26] !== l || m[27] !== p || m[28] !== h || m[29] !== a)
    (w = e(g, {
      paddingLeft: 1,
      children: r(n, { dimColor: o, children: [a, " ", l, " ", f, p, h] }),
    })),
      (m[24] = o),
      (m[25] = t.label),
      (m[26] = l),
      (m[27] = p),
      (m[28] = h),
      (m[29] = a),
      (m[30] = w);
  else w = m[30];
  return w;
}
function we(i) {
  let o = v(41),
    { group: t, verbose: s, width: a } = i,
    d;
  if (o[0] !== t.agents) (d = t.agents.filter(Wt)), (o[0] = t.agents), (o[1] = d);
  else d = o[1];
  let u = d,
    m,
    c,
    l,
    f,
    p;
  if (o[2] !== u.length || o[3] !== t.agents || o[4] !== s) {
    let h = t.agents.filter($t);
    let w = t.agents.filter(Dt);
    p = t.agents.length;
    c = u.length;
    l = h.length;
    m = c + l === p && p > 0;
    f = s ? t.agents : [...h, ...w];
    (o[2] = u.length),
      (o[3] = t.agents),
      (o[4] = s),
      (o[5] = m),
      (o[6] = c),
      (o[7] = l),
      (o[8] = f),
      (o[9] = p);
  } else (m = o[5]), (c = o[6]), (l = o[7]), (f = o[8]), (p = o[9]);
  let b = f,
    k = t.agents[0]?.model,
    y;
  if (o[10] !== k || o[11] !== t.agents)
    (y = k && t.agents.every((X) => X.model === k) ? Pcn(k, void 0) : void 0),
      (o[10] = k),
      (o[11] = t.agents),
      (o[12] = y);
  else y = o[12];
  let A = y,
    B = !m ? "running" : l > 0 ? "error" : "success";
  const W = t.kind === "child" ? "permission" : "subtle";
  let G;
  if (o[13] !== t.title)
    (G = e(n, { bold: !0, children: t.title })), (o[13] = t.title), (o[14] = G);
  else G = o[14];
  let O;
  if (o[15] !== B) (O = e(Sn, { status: B })), (o[15] = B), (o[16] = O);
  else O = o[16];
  const F = A && ` \xB7 ${A}`;
  let D;
  if (o[17] !== l)
    (D = l > 0 && r(n, { color: "error", children: [" ", "\xB7", " ", l, " failed"] })),
      (o[17] = l),
      (o[18] = D);
  else D = o[18];
  let j;
  if (o[19] !== c || o[20] !== F || o[21] !== D || o[22] !== p)
    (j = r(n, { dimColor: !0, children: [c, "/", p, F, D] })),
      (o[19] = c),
      (o[20] = F),
      (o[21] = D),
      (o[22] = p),
      (o[23] = j);
  else j = o[23];
  let z;
  if (o[24] !== G || o[25] !== O || o[26] !== j)
    (z = e(g, { paddingX: 1, children: r(n, { children: [G, "  ", O, " ", j] }) })),
      (o[24] = G),
      (o[25] = O),
      (o[26] = j),
      (o[27] = z);
  else z = o[27];
  let L;
  if (o[28] !== c || o[29] !== s)
    (L =
      !s &&
      c > 0 &&
      e(g, {
        paddingLeft: 1,
        children: r(n, { dimColor: !0, children: [e(Sn, { status: "success" }), " ", c, " done"] }),
      })),
      (o[28] = c),
      (o[29] = s),
      (o[30] = L);
  else L = o[30];
  let I;
  if (o[31] !== b) {
    let M;
    if (o[33] !== b.length)
      (M = (Q, ce) => e(K, { row: Q, isLast: ce === b.length - 1 }, Q.index)),
        (o[33] = b.length),
        (o[34] = M);
    else M = o[34];
    I = b.map(M);
    (o[31] = b), (o[32] = I);
  } else I = o[32];
  let M;
  if (o[35] !== z || o[36] !== L || o[37] !== I || o[38] !== W || o[39] !== a)
    (M = r(g, {
      flexDirection: "column",
      borderStyle: "single",
      borderColor: W,
      alignSelf: "flex-start",
      width: a,
      children: [z, L, I],
    })),
      (o[35] = z),
      (o[36] = L),
      (o[37] = I),
      (o[38] = W),
      (o[39] = a),
      (o[40] = M);
  else M = o[40];
  return M;
}
var Ne = 8;
function be(i) {
  let a = v(26),
    { agents: t, verbose: s } = i,
    o;
  if (a[0] !== t || a[1] !== s) (o = s ? t : t.slice(-Ne)), (a[0] = t), (a[1] = s), (a[2] = o);
  else o = a[2];
  let d = o,
    u = t.length - d.length,
    m;
  if (a[3] !== t) (m = U(t, Lt)), (a[3] = t), (a[4] = m);
  else m = a[4];
  let c = m,
    l = U(t, It);
  const f = t.length;
  let p;
  if (a[5] !== t.length) (p = P(t.length, "agent")), (a[5] = t.length), (a[6] = p);
  else p = a[6];
  let h;
  if (a[7] !== l)
    (h = l > 0 && r(n, { color: "error", children: [" ", "\xB7", " ", l, " failed"] })),
      (a[7] = l),
      (a[8] = h);
  else h = a[8];
  let w;
  if (a[9] !== t.length || a[10] !== c || a[11] !== p || a[12] !== h)
    (w = r(n, { children: [f, " ", p, " ", "\xB7", " ", c, " done", h] })),
      (a[9] = t.length),
      (a[10] = c),
      (a[11] = p),
      (a[12] = h),
      (a[13] = w);
  else w = a[13];
  let b;
  if (a[14] !== u || a[15] !== d) {
    let k;
    if (a[17] !== u || a[18] !== d.length)
      (k = (y, X) => e(K, { row: y, isLast: X === d.length - 1 && u === 0 }, y.index)),
        (a[17] = u),
        (a[18] = d.length),
        (a[19] = k);
    else k = a[19];
    b = d.map(k);
    (a[14] = u), (a[15] = d), (a[16] = b);
  } else b = a[16];
  let k;
  if (a[20] !== u)
    (k =
      u > 0 &&
      e(g, {
        paddingLeft: 1,
        children: r(n, { dimColor: !0, children: ["\u2514\u2500 \xB7 \xB7 \xB7 +", u, " more"] }),
      })),
      (a[20] = u),
      (a[21] = k);
  else k = a[21];
  let A;
  if (a[22] !== w || a[23] !== b || a[24] !== k)
    (A = r(ee, { compact: !0, children: [w, b, k] })),
      (a[22] = w),
      (a[23] = b),
      (a[24] = k),
      (a[25] = A);
  else A = a[25];
  return A;
}
function DSi(i) {
  let m = v(18),
    { collected: t, verbose: s, width: a } = i,
    { agents: o, logs: d, phaseTitles: u } = t;
  if (o.length === 0 && d.length === 0) {
    return null;
  }
  let c, l, f, p, h;
  if (m[0] !== o || m[1] !== d || m[2] !== u || m[3] !== s || m[4] !== a) {
    let w = se(o, u);
    let b;
    if (m[10] !== d) (b = d.at(-1)), (m[10] = d), (m[11] = b);
    else b = m[11];
    let k = b;
    let y = d.slice(-3, -1);
    c = ee;
    l = !0;
    f =
      k &&
      e(g, {
        marginBottom: w || o.length > 0 ? 1 : 0,
        children: r(n, { children: [Fe.pointer, " ", k] }),
      });
    p = w
      ? e(ee, {
          compact: !0,
          children: w.map((X, A) =>
            r(
              Bf,
              {
                children: [
                  e(we, { group: X, verbose: s, width: a }),
                  A < w.length - 1 &&
                    e(g, { paddingLeft: 3, children: e(n, { dimColor: !0, children: "\u2193" }) }),
                ],
              },
              X.phaseIndex,
            ),
          ),
        })
      : o.length > 0
        ? e(be, { agents: o, verbose: s })
        : null;
    h =
      y.length > 0 &&
      e(g, { flexDirection: "column", paddingLeft: 3, marginTop: 1, children: y.map(Et) });
    (m[0] = o),
      (m[1] = d),
      (m[2] = u),
      (m[3] = s),
      (m[4] = a),
      (m[5] = c),
      (m[6] = l),
      (m[7] = f),
      (m[8] = p),
      (m[9] = h);
  } else (c = m[5]), (l = m[6]), (f = m[7]), (p = m[8]), (h = m[9]);
  let b;
  if (m[12] !== c || m[13] !== l || m[14] !== f || m[15] !== p || m[16] !== h)
    (b = r(c, { compact: l, children: [f, p, h] })),
      (m[12] = c),
      (m[13] = l),
      (m[14] = f),
      (m[15] = p),
      (m[16] = h),
      (m[17] = b);
  else b = m[17];
  return b;
}
V();
function bo() {
  return Date.now();
}
var C = 4,
  Ve = 80;
function Ce(i) {
  let t = v(2),
    s;
  if (t[0] === R) (s = Tja()), (t[0] = s);
  else s = t[0];
  let a = s,
    [o, d] = _(0),
    u = am(),
    m;
  if (t[1] === R) (m = () => d((c) => (c + 1) % a.length)), (t[1] = m);
  else m = t[1];
  return (wd(m, i && !u ? Ve : null), a[o % a.length]);
}
function Te(i) {
  let o = v(14),
    { done: t, total: s, running: a } = i,
    d;
  if (o[0] !== t || o[1] !== s)
    (d = s > 0 ? Math.round((t / s) * C) : 0), (o[0] = t), (o[1] = s), (o[2] = d);
  else d = o[2];
  let u = d,
    m = Math.min(a ? C - 1 : C, Math.max(0, u)),
    c = a ? Math.min(C - m, 1) : 0,
    l = C - m - c,
    f = Ce(c > 0),
    p;
  if (o[3] !== m)
    (p = m > 0 && e(n, { color: "success", children: mos.repeat(m) })), (o[3] = m), (o[4] = p);
  else p = o[4];
  let h;
  if (o[5] !== f || o[6] !== c)
    (h = c > 0 && e(n, { color: "success", children: f })), (o[5] = f), (o[6] = c), (o[7] = h);
  else h = o[7];
  let w;
  if (o[8] !== l)
    (w = l > 0 && e(n, { color: "subtle", dimColor: !0, children: mos.repeat(l) })),
      (o[8] = l),
      (o[9] = w);
  else w = o[9];
  let b;
  if (o[10] !== p || o[11] !== h || o[12] !== w)
    (b = r(n, { children: [p, h, w] })), (o[10] = p), (o[11] = h), (o[12] = w), (o[13] = b);
  else b = o[13];
  return b;
}
var Pus = 9,
  qe = 12;
function Ous(i) {
  let d = v(8),
    t = Ke(),
    { rows: s, columns: a } = gs(t),
    o = gl(),
    u;
  if (d[0] !== o || d[1] !== i || d[2] !== s)
    (u = o ? s : KM() ? Math.floor(s / 2) : i ? Math.max(qe, s - Pus) : s),
      (d[0] = o),
      (d[1] = i),
      (d[2] = s),
      (d[3] = u);
  else u = d[3];
  let m = u,
    c = o ? M1 : gw,
    l = Math.max(24, a - 2 * c),
    f;
  if (d[4] !== m || d[5] !== s || d[6] !== l)
    (f = { availableRows: m, width: l, rows: s }), (d[4] = m), (d[5] = s), (d[6] = l), (d[7] = f);
  else f = d[7];
  return f;
}
function Ocn(i) {
  let o = v(1),
    t = i.status === "running",
    [s, a] = _(bo),
    d;
  if (o[0] === R) (d = () => a(Date.now())), (o[0] = d);
  else d = o[0];
  return (
    wd(d, t ? 1000 : null), Math.max(0, (i.endTime ?? s) - i.startTime - (i.totalPausedMs ?? 0))
  );
}
var de = 17;
function Ius(i) {
  let y = v(27),
    { index: t, title: s, done: a, total: o, status: d, selected: u } = i,
    m = u === void 0 ? !1 : u,
    c = d === "done",
    l = d === "failed",
    f = c || l,
    p = m ? "permission" : c ? "success" : l ? "error" : "inactive",
    h = m ? Fe.pointer : " ",
    w = c ? Fe.tick : l ? Fe.cross : String(t),
    b = ie(h) + 1 + ie(w) + 1,
    k = Math.max(1, de - b),
    X;
  if (y[0] !== s || y[1] !== k) (X = Ot(s, k)), (y[0] = s), (y[1] = k), (y[2] = X);
  else X = y[2];
  let A = X,
    B = `${h} ${w} ${A}`,
    W = Math.max(0, de - ie(B)),
    G = o > 0 ? `${a}/${o}` : "";
  const O = m ? "permission" : void 0;
  let F;
  if (y[3] !== h || y[4] !== O)
    (F = e(n, { color: O, children: h })), (y[3] = h), (y[4] = O), (y[5] = F);
  else F = y[5];
  let D;
  if (y[6] !== p || y[7] !== w)
    (D = e(n, { color: p, children: w })), (y[6] = p), (y[7] = w), (y[8] = D);
  else D = y[8];
  const j = m ? "permission" : c ? "success" : l ? "error" : void 0,
    z = !m && !f;
  let L;
  if (y[9] !== A || y[10] !== j || y[11] !== z)
    (L = e(n, { color: j, dimColor: z, children: A })),
      (y[9] = A),
      (y[10] = j),
      (y[11] = z),
      (y[12] = L);
  else L = y[12];
  let I;
  if (y[13] !== W) (I = " ".repeat(W)), (y[13] = W), (y[14] = I);
  else I = y[14];
  let M;
  if (y[15] !== F || y[16] !== D || y[17] !== L || y[18] !== I)
    (M = r(n, { wrap: "truncate-end", children: [F, " ", D, " ", L, I] })),
      (y[15] = F),
      (y[16] = D),
      (y[17] = L),
      (y[18] = I),
      (y[19] = M);
  else M = y[19];
  const Q = m ? "permission" : c ? "success" : l ? "error" : void 0,
    ce = !m && !f;
  let Y;
  if (y[20] !== G || y[21] !== Q || y[22] !== ce)
    (Y = e(n, { wrap: "truncate-end", color: Q, dimColor: ce, children: G })),
      (y[20] = G),
      (y[21] = Q),
      (y[22] = ce),
      (y[23] = Y);
  else Y = y[23];
  let Me;
  if (y[24] !== M || y[25] !== Y)
    (Me = r(g, { children: [M, Y] })), (y[24] = M), (y[25] = Y), (y[26] = Me);
  else Me = y[26];
  return Me;
}
function Mus(i) {
  let l = v(14),
    { done: t, total: s, running: a, complete: o, dotState: d, phaseText: u } = i,
    m = o ? ` \xB7 ${Fe.ellipsis} to view` : "",
    c = d === "failed" ? "error" : "success",
    f;
  if (l[0] !== c) (f = e(n, { color: c, children: Au })), (l[0] = c), (l[1] = f);
  else f = l[1];
  let p;
  if (l[2] !== t || l[3] !== a || l[4] !== s)
    (p = e(Te, { done: t, total: s, running: a })), (l[2] = t), (l[3] = a), (l[4] = s), (l[5] = p);
  else p = l[5];
  const h = u ? ` \xB7 ${u}` : "",
    w = ` \xB7 ${t}/${s} agents`;
  let b;
  if (l[6] !== m || l[7] !== h || l[8] !== w)
    (b = r(n, { dimColor: !0, children: [h, w, m] })),
      (l[6] = m),
      (l[7] = h),
      (l[8] = w),
      (l[9] = b);
  else b = l[9];
  let k;
  if (l[10] !== f || l[11] !== p || l[12] !== b)
    (k = r(n, { wrap: "truncate-end", children: [f, " ", p, b] })),
      (l[10] = f),
      (l[11] = p),
      (l[12] = b),
      (l[13] = k);
  else k = l[13];
  return k;
}
function Icn(i) {
  let d = v(13),
    { name: t, subtext: s, stats: a, width: o } = i,
    u;
  if (d[0] !== t)
    (u = e(n, { bold: !0, color: "permission", wrap: "truncate-end", children: t })),
      (d[0] = t),
      (d[1] = u);
  else u = d[1];
  let m;
  if (d[2] !== s)
    (m = e(g, {
      flexGrow: 1,
      flexShrink: 1,
      overflow: "hidden",
      children: e(n, { dimColor: !0, wrap: "truncate-end", children: s }),
    })),
      (d[2] = s),
      (d[3] = m);
  else m = d[3];
  let c;
  if (d[4] !== a)
    (c = a
      ? e(g, { flexShrink: 0, marginLeft: 2, children: e(n, { dimColor: !0, children: a }) })
      : null),
      (d[4] = a),
      (d[5] = c);
  else c = d[5];
  let l;
  if (d[6] !== m || d[7] !== c || d[8] !== o)
    (l = r(g, { width: o, overflow: "hidden", children: [m, c] })),
      (d[6] = m),
      (d[7] = c),
      (d[8] = o),
      (d[9] = l);
  else l = d[9];
  let f;
  if (d[10] !== u || d[11] !== l)
    (f = r(ee, { compact: !0, children: [u, l] })), (d[10] = u), (d[11] = l), (d[12] = f);
  else f = d[12];
  return f;
}
function Re(i) {
  let t = U(i.agents, (l) => l.state === "done"),
    s = U(i.agents, (l) => l.state === "error" && !T_r(l)),
    a = i.agents.length,
    o = t + s === a && a > 0,
    d = 0,
    u = 1 / 0,
    m = 0;
  for (let l of i.agents) {
    if (l.tokens) d += l.tokens;
    if (l.startedAt != null) {
      if (l.startedAt < u) u = l.startedAt;
      let f = l.lastProgressAt ?? l.startedAt;
      if (f > m) m = f;
    }
  }
  let c = u < 1 / 0 ? m - u : 0;
  return {
    title: i.title,
    status: o ? (s > 0 ? "failed" : "done") : "running",
    agents: i.agents,
    doneCount: t,
    totalCount: a,
    tokens: d,
    durationMs: c,
  };
}
function xo(i) {
  return {
    title: i,
    status: "not-started",
    agents: [],
    doneCount: 0,
    totalCount: 0,
    tokens: 0,
    durationMs: 0,
  };
}
function st(i) {
  return i.toLowerCase().trim();
}
function ko(i, t) {
  let s = st(i),
    a = st(t);
  if (!s || !a) return s === a;
  return s === a || s.startsWith(a) || a.startsWith(s);
}
function yo(i, t) {
  let s = new Set(),
    a = [];
  function o(d) {
    for (let u of t) {
      if (s.has(u)) continue;
      if (ko(d, u.title)) return (s.add(u), u);
    }
    return;
  }
  for (let d of i ?? []) {
    let u = o(d.title);
    a.push(u ? Re(u) : xo(d.title));
  }
  for (let d of t) if (!s.has(d)) a.push(Re(d));
  return a;
}
function LSi(i) {
  let t = xus(i.workflowProgress),
    s = se(t.agents, t.phaseTitles) ?? [],
    a = yo(i.phases, s);
  if (a.length === 0 && t.agents.length > 0)
    return [Re({ phaseIndex: 0, title: "Agents", agents: t.agents })];
  return a;
}
var ue = 16;
function HSi(i, t) {
  return null;
}
var at = ue + 8,
  Se = "aeiou",
  Po = new Map([
    ["commit", "committing"],
    ["submit", "submitting"],
    ["format", "formatting"],
    ["edit", "editing"],
    ["exit", "exiting"],
    ["setup", null],
    ["cleanup", null],
    ["init", null],
  ]),
  Co = /^[A-Za-z]{3,12}$/;
function To(i) {
  if (!Co.test(i)) return i;
  let t = i.toLowerCase(),
    s = Po.get(t);
  if (s !== void 0) return s === null ? i : i[0] + s.slice(1);
  if (t.endsWith("ing")) return i;
  if (t.endsWith("ie")) return `${i.slice(0, -2)}ying`;
  if (t.endsWith("e") && !t.endsWith("ee") && !t.endsWith("ye")) return `${i.slice(0, -1)}ing`;
  let a = t.at(-1);
  if (
    t.length <= 4 &&
    !Se.includes(t.at(-3)) &&
    Se.includes(t.at(-2)) &&
    !Se.includes(a) &&
    !"wxy".includes(a)
  )
    return `${i}${a}ing`;
  return `${i}ing`;
}
var Ae = " & ";
function NSi(i) {
  let { titles: t, positionStart: s, totalPhases: a } = i,
    o = t.map((u) => To(mr(u)));
  if (o.length === 1) return `${Ot(o[0] ?? "", ue)} (${s}/${a})`;
  if (o.length === 2) {
    let u = o.map((c) => Ot(c, ue)).join(Ae),
      m = Math.floor((at - Ae.length) / 2);
    return ie(u) <= at ? u : o.map((c) => Ot(c, m)).join(Ae);
  }
  let d = ` +${o.length - 1}`;
  return Ot(o[0] ?? "", ue - ie(d)) + d;
}
function FSi(i, t) {
  let s = 0,
    a = 0;
  for (let o of i) (s += o.doneCount), (a += o.totalCount);
  return { doneAgents: s, totalAgents: Math.max(t, a, s) };
}
function $Si(i) {
  if (i.script.length > 0) {
    let t = LO(i.script);
    if (!("error" in t) && t.meta.description) return t.meta.description;
  }
  return i.description || i.summary || "";
}
function USi(i, t, s, a) {
  let o =
      i.status === "completed"
        ? " \xB7 done"
        : i.status === "killed"
          ? " \xB7 stopped"
          : i.status === "paused"
            ? " \xB7 paused"
            : ns(i.status)
              ? " \xB7 failed"
              : "",
    d = i.status === "running" && i.rateLimitWait !== void 0 ? P$l(i.rateLimitWait) : t,
    u = `${s.doneAgents}/${s.totalAgents} ${P(s.totalAgents, "agent")} \xB7 ${l1t(a)}${o}`;
  return { name: i.workflowName ?? i.summary ?? i.description, subtext: d, stats: u };
}
function S2t(i, t = 0) {
  let s = 0,
    a = 0,
    o = 0,
    d = 0,
    u = !1;
  for (let l of i) {
    if (l.type !== "workflow_agent") continue;
    if ((s++, l.state === "done")) a++, d++;
    else if (l.state === "error") o++, d++;
    else if (l.state === "start" || l.state === "progress") {
      if (((u = !0), ITo(l))) d++;
    }
  }
  let m = Math.max(t, s),
    c = !u && s > 0 && a + o >= m;
  return { done: a, failedCount: o, running: u, total: m, started: d, complete: c };
}
export { Pcn, xus, DSi, Pus, Ous, Ocn, Ius, Mus, Icn, LSi, HSi, NSi, FSi, $Si, USi, S2t };
