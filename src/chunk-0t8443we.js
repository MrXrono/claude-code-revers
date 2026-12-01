// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, Sl, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { wD, unn, Nne } from "/$bunfs/root/chunk-jcvt2azr.js";
import { d1t } from "/$bunfs/root/chunk-1fvrae1a.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Pu, yee, CI } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { Hze } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { I0e } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { UOs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { yun } from "/$bunfs/root/chunk-gxb1cp94.js";
import { im } from "/$bunfs/root/chunk-2kb65dra.js";
import { xb } from "/$bunfs/root/chunk-0njsng12.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { Oh } from "/$bunfs/root/chunk-ssnc6ccr.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { PT } from "/$bunfs/root/chunk-xa4pqhrh.js";
import { LOt, ZTs, Whn, hwl } from "/$bunfs/root/chunk-9d3f0n70.js";
import { UTt, Cae } from "/$bunfs/root/chunk-789n3rpq.js";
import { cTe } from "/$bunfs/root/chunk-n6wq2tta.js";
import { yo, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
var lSe = {};
yo(lSe, { default: () => lSe, deliveredBy: () => X, useUserMessageSite: () => x2t });
function Iqe(i, t = new Date()) {
  let o = new Date(i);
  if (Number.isNaN(o.getTime())) return "";
  let s = LOt(),
    d = Whn(),
    { timeZone: c } = d,
    f = J(t, c) - J(o, c),
    a = Math.round(f / 86400000),
    m = "older";
  if (a === 0) m = "today";
  else if (a > 0 && a < 7) m = "week";
  if (d.kind === "preset") return ZTs(d, ae[m], s, o);
  let p = hwl(d.pattern, c, o);
  if (m === "today") return p;
  let C = Cae(s, UTt(le[m], c)).format(o);
  return m === "week" ? `${C} ${p}` : `${C}, ${p}`;
}
var ae = {
    today: { hour: "numeric", minute: "2-digit" },
    week: { weekday: "long", hour: "numeric", minute: "2-digit" },
    older: { weekday: "long", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" },
  },
  le = { week: { weekday: "long" }, older: { weekday: "long", month: "short", day: "numeric" } };
function J(i, t) {
  if (!t) return new Date(i.getFullYear(), i.getMonth(), i.getDate()).getTime();
  let o = Cae("en-US", UTt(ce, t)).formatToParts(i),
    s = {};
  for (let d of o) s[d.type] = d.value;
  return Date.UTC(Number(s.year), Number(s.month) - 1, Number(s.day));
}
var ce = { year: "numeric", month: "2-digit", day: "2-digit" };
function X(i) {
  switch (i.kind) {
    case "plugin":
      return i.name;
    case "channel":
      return cTe(i.server)?.pluginName;
    default:
      return;
  }
}
function x2t({ messageId: i, stored: t, text: o, isExpanded: s, task: d, sender: c, draw: f }) {
  let a = Ps(d),
    m = Ps(c),
    p = CI(
      "UserMessage",
      () => ({
        requestId: i,
        props: {
          text: o,
          origin: UOs(t),
          isExpanded: s,
          ...(d !== void 0 && { task: d }),
          ...(c !== void 0 && { from: c }),
        },
      }),
      [i, o, t, s, a, m],
    );
  return yee(p, (C) => f(C.props.text), X(p.props.origin));
}
var ue = 1e4,
  fe = 2500,
  he = 2500;
function olr(i) {
  if (i.length <= ue) return i;
  let t = ne(i, fe),
    o = Sl(i, he),
    s =
      It(
        i,
        `
`,
        t.length,
      ) -
      It(
        o,
        `
`,
      ),
    d = i.length - t.length - o.length;
  return { head: t, hiddenLines: s, hiddenChars: d, tail: o };
}
var ge = 4000;
function Jus(i) {
  return i.length <= ge && !(unn() && I0e(i).length > 0);
}
function g_o(i) {
  let u = v(36),
    { text: t, useBriefLayout: o, timestamp: s, bodyOnly: d, awaitingModel: c, markLinks: f } = i,
    a = d === void 0 ? !1 : d,
    m = c === void 0 ? !1 : c,
    p = yun(),
    C = p?.isQueued ?? !1,
    l = typeof t === "object",
    y = l && t.hiddenLines === 0 ? t.hiddenChars : void 0,
    R;
  if (u[0] !== t || u[1] !== l) (R = !l && Jus(t)), (u[0] = t), (u[1] = l), (u[2] = R);
  else R = u[2];
  let S = R,
    w = p?.selectionHighlight === "on",
    x = C || m;
  if (o || a) {
    let L;
    if (u[3] !== s) (L = s ? Iqe(s) : ""), (u[3] = s), (u[4] = L);
    else L = u[4];
    let Y = L;
    let M = w ? "suggestion" : x ? "inactive" : "text";
    const T = a ? 0 : 2;
    let A;
    if (u[5] !== a || u[6] !== w || u[7] !== Y || u[8] !== x)
      (A = a
        ? null
        : r(g, {
            flexDirection: "row",
            children: [
              w
                ? r(n, {
                    "aria-label": "selected:",
                    color: "suggestion",
                    children: [Fe.pointer, " "],
                  })
                : null,
              e(n, { color: w ? "suggestion" : x ? "inactive" : "briefLabelYou", children: "You" }),
              Y ? r(n, { dimColor: !0, children: [" ", Y] }) : null,
            ],
          })),
        (u[5] = a),
        (u[6] = w),
        (u[7] = Y),
        (u[8] = x),
        (u[9] = A);
    else A = u[9];
    let Q;
    if (
      u[10] !== a ||
      u[11] !== y ||
      u[12] !== f ||
      u[13] !== S ||
      u[14] !== t ||
      u[15] !== M ||
      u[16] !== l ||
      u[17] !== x
    )
      (Q = l
        ? r(de, {
            children: [
              e(n, { color: M, children: t.head }),
              e(k, { hiddenLines: t.hiddenLines, hiddenChars: y, indent: a ? 0 : 2 }),
              e(n, { color: M, children: t.tail }),
            ],
          })
        : S
          ? e(Pu, { promptMode: !0, color: M, monochrome: x, markLinks: f, children: t })
          : e(n, { color: M, children: t })),
        (u[10] = a),
        (u[11] = y),
        (u[12] = f),
        (u[13] = S),
        (u[14] = t),
        (u[15] = M),
        (u[16] = l),
        (u[17] = x),
        (u[18] = Q);
    else Q = u[18];
    let se;
    if (u[19] !== T || u[20] !== A || u[21] !== Q)
      (se = r(g, { flexDirection: "column", paddingLeft: T, children: [A, Q] })),
        (u[19] = T),
        (u[20] = A),
        (u[21] = Q),
        (u[22] = se);
    else se = u[22];
    return se;
  }
  let H = w ? "suggestion" : x ? "inactive" : "text",
    L;
  if (u[23] !== p?.selectionHighlight || u[24] !== w)
    (L = e(g, {
      flexShrink: 0,
      children:
        p?.selectionHighlight === "off"
          ? e(n, { children: "  " })
          : r(n, {
              "aria-label": w ? "selected:" : "you:",
              color: w ? "suggestion" : "inactive",
              children: [Fe.pointer, " "],
            }),
    })),
      (u[23] = p?.selectionHighlight),
      (u[24] = w),
      (u[25] = L);
  else L = u[25];
  let T;
  if (u[26] !== y || u[27] !== S || u[28] !== t || u[29] !== H || u[30] !== l || u[31] !== x)
    (T = l
      ? r(ee, {
          compact: !0,
          children: [
            e(P, { text: t.head, color: H }),
            e(k, { hiddenLines: t.hiddenLines, hiddenChars: y, indent: 3 }),
            e(P, { text: t.tail, color: H }),
          ],
        })
      : S
        ? e(Pu, { promptMode: !0, color: H, monochrome: x, children: t })
        : e(P, { text: t, color: H })),
      (u[26] = y),
      (u[27] = S),
      (u[28] = t),
      (u[29] = H),
      (u[30] = l),
      (u[31] = x),
      (u[32] = T);
  else T = u[32];
  let A;
  if (u[33] !== L || u[34] !== T)
    (A = r(g, { flexDirection: "row", children: [L, T] })), (u[33] = L), (u[34] = T), (u[35] = A);
  else A = u[35];
  return A;
}
function k(i) {
  let c = v(7),
    { hiddenLines: t, hiddenChars: o, indent: s } = i,
    d = `${t} ${t === 1 ? "line" : "lines"}`,
    f;
  if (c[0] !== o || c[1] !== t || c[2] !== d)
    (f =
      o === void 0
        ? `(${d} hidden)`
        : t === 0
          ? `(~${d1t(o)} KB hidden)`
          : `(${d}, ~${d1t(o)} KB hidden)`),
      (c[0] = o),
      (c[1] = t),
      (c[2] = d),
      (c[3] = f);
  else f = c[3];
  let a = f,
    m;
  if (c[4] !== s || c[5] !== a)
    (m = e(Oh, { title: a, titleAlign: "start", color: "subtle", padding: s })),
      (c[4] = s),
      (c[5] = a),
      (c[6] = m);
  else m = c[6];
  return m;
}
function P(i) {
  let c = v(9),
    { text: t, color: o } = i,
    s = im(),
    d = xb(),
    f,
    a;
  if (c[0] !== o || c[1] !== d || c[2] !== s || c[3] !== t) {
    a = to;
    C: {
      let m = I0e(t);
      if (m.length === 0 || !Hze(wD(s), d)) {
        let p;
        if (c[6] !== o || c[7] !== t)
          (p = e(n, { color: o, children: t })), (c[6] = o), (c[7] = t), (c[8] = p);
        else p = c[8];
        a = p;
        break C;
      }
      let l = [];
      let y = 0;
      for (const u of m) {
        if (u.start > y) l.push(e(n, { color: o, children: t.slice(y, u.start) }, `plain-${y}`));
        for (let R = u.start; R < u.end; R++)
          l.push(e(n, { color: Nne(R - u.start), children: t[R] }, `rb-${R}`));
        y = u.end;
      }
      if (y < t.length) l.push(e(n, { color: o, children: t.slice(y) }, `plain-${y}`));
      f = e(n, { children: l });
    }
    (c[0] = o), (c[1] = d), (c[2] = s), (c[3] = t), (c[4] = f), (c[5] = a);
  } else (f = c[4]), (a = c[5]);
  if (a !== to) return a;
  return f;
}
function RU(i) {
  let o = v(19),
    { text: t } = i,
    s,
    d,
    c,
    f,
    a,
    m,
    p,
    C;
  if (o[0] !== t) {
    C = to;
    y: {
      let l = olr(t);
      if (typeof l === "string") {
        C = e(n, { wrap: "wrap", children: PT(l) });
        break y;
      }
      d = ee;
      a = !0;
      m = e(n, { wrap: "wrap", children: PT(l.head) });
      p = e(k, { hiddenLines: l.hiddenLines, hiddenChars: l.hiddenChars, indent: 0 });
      s = n;
      c = "wrap";
      f = PT(l.tail);
    }
    (o[0] = t),
      (o[1] = s),
      (o[2] = d),
      (o[3] = c),
      (o[4] = f),
      (o[5] = a),
      (o[6] = m),
      (o[7] = p),
      (o[8] = C);
  } else
    (s = o[1]), (d = o[2]), (c = o[3]), (f = o[4]), (a = o[5]), (m = o[6]), (p = o[7]), (C = o[8]);
  if (C !== to) return C;
  let u;
  if (o[9] !== s || o[10] !== c || o[11] !== f)
    (u = e(s, { wrap: c, children: f })), (o[9] = s), (o[10] = c), (o[11] = f), (o[12] = u);
  else u = o[12];
  let R;
  if (o[13] !== d || o[14] !== a || o[15] !== m || o[16] !== p || o[17] !== u)
    (R = r(d, { compact: a, children: [m, p, u] })),
      (o[13] = d),
      (o[14] = a),
      (o[15] = m),
      (o[16] = p),
      (o[17] = u),
      (o[18] = R);
  else R = o[18];
  return R;
}
export { Iqe, x2t, lSe, olr, Jus, g_o, RU };
