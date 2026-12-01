// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { Ac, mr, TGt } from "/$bunfs/root/chunk-09sg9z2y.js";
import { pM, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { fu, Ot, GK, aW } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { et, g, n, Rn, Ro } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { ALo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { RRe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { Cun, sjn, ijn, vBe, CI, za } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { Q } from "/$bunfs/root/chunk-v0gafg2n.js";
import { u2, XMe, cpt, BQe, ems } from "/$bunfs/root/chunk-9pb1vy5f.js";
import { Hk } from "/$bunfs/root/chunk-hgysy571.js";
import { Zu } from "/$bunfs/root/chunk-hxth9wmx.js";
import { $E } from "/$bunfs/root/chunk-r31sexvp.js";
import { J1n } from "/$bunfs/root/chunk-77nrj7xv.js";
import { wo } from "/$bunfs/root/chunk-wmbadymh.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { $_, oe, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { ds } from "/$bunfs/root/chunk-qtqktx6d.js";
import { juo, dd } from "/$bunfs/root/chunk-789n3rpq.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { yo, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
var ge = {};
yo(ge, { CommandRowSite: () => Je, default: () => ge, nameCell: () => Qe });
V();
V();
function Je({ id: o, command: s, children: t }) {
  let d = CI("CommandRow", () => ({ requestId: `site:command-row:${o}`, props: ALo(s) }), [o, s]),
    i = oe(() => RRe(d), [d]),
    { drawn: u } = sjn(i, d, { version: ijn(d), staticAsks: void 0, submittedBy: void 0 });
  return t(i && u?.type === "Text" ? u : void 0);
}
var Gt = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff\u{10800}-\u{10fff}\u{1e800}-\u{1efff}]/u;
function Qe(o, { name: s, shown: t, columns: d, style: i, matchesIn: u }) {
  let a = (o.type === "Text" ? (o.children ?? []) : []).flatMap((x) =>
      typeof x !== "string" && x.type === "Text"
        ? [{ text: String(x.children?.[0]), props: x.props ?? {} }]
        : [],
    ),
    l = a.map((x) => x.text).join(""),
    c =
      l.replace(/^\//, "") === s &&
      t.startsWith(`/${s}`) &&
      a.every(({ props: x }) => !x.backgroundColor && !x.inverse),
    f = c ? t.slice(s.length + 1) : ` ${t}`,
    b = d - ie(f);
  if (b < (c ? ie(l) : 1) || Gt.test(l)) return;
  let w = Ot(l, b),
    h = w + f,
    L = c ? 0 : w.length + 1,
    j = u(h.slice(L)),
    N = a.flatMap((x) => Array(x.text.length).fill(x.props));
  return {
    width: ie(h),
    tree: {
      type: "Text",
      children: Array.from(dd().segment(h), ({ segment: x, index: E }) => {
        let X = E < w.length ? (N[E] ?? {}) : {},
          re = j.some(([I, fe]) => I <= E - L && E - L < fe);
        return {
          type: "Text",
          props: {
            ...(X.color === void 0 && i),
            ...X,
            ...(re && { dimColor: !1, weight: "bold" }),
          },
          children: [x],
        };
      }),
    },
  };
}
function wn(c, f) {
  return e(n, { color: c.color, dimColor: c.dimColor, bold: c.bold, children: c.text }, f);
}
function kn() {
  return null;
}
var Re = /\s+/g,
  Ze = "*",
  Me = " [plugin]";
function wun(o) {
  let s = o.arrowedSuggestionId;
  return s != null && o.suggestions[o.selectedSuggestion]?.id === s ? s : null;
}
function Ut(o, s, t, d) {
  let i = (l) => o[l] ?? 1,
    u = (l) => {
      let c = l + 1,
        f = i(l);
      while (c < o.length && f + i(c) <= s) (f += i(c)), c++;
      return { start: l, end: c, usedRows: f };
    },
    a = u(Math.max(0, Math.min(d, o.length - 1)));
  if (t >= a.end) a = u(t);
  else if (t < a.start) a = { start: t, end: t + 1, usedRows: i(t) };
  while (a.start > 0 && a.usedRows + i(a.start - 1) <= s) a.start--, (a.usedRows += i(a.start));
  return u(a.start);
}
var Xt = 5,
  Ge = 30;
function tt(o) {
  if (o.startsWith("file-")) return "+";
  if (o.startsWith("mcp-resource-")) return pM;
  if (o.startsWith("mcp-template")) return pM;
  if (o.startsWith("agent-")) return "*";
  return "+";
}
function qe(o, s, t = !1) {
  let d = o.toLowerCase();
  if (d.length !== o.length) return [];
  let i = d.indexOf(s);
  if (i !== -1) return St(o, [[i, i + s.length]]);
  if (t) return [];
  let u = [],
    a = 0;
  for (let l of s) {
    let c = d.indexOf(l, a);
    if (c === -1) return [];
    let f = c + l.length,
      b = u.at(-1);
    if (b && b[1] === c) b[1] = f;
    else u.push([c, f]);
    a = f;
  }
  return St(o, u);
}
function ce(o, s, t) {
  let { text: d, color: i } = o,
    u = s ? qe(d, s, t) : [];
  if (u.length === 0) return [o];
  let a = [],
    l = 0;
  for (let [c, f] of u)
    a.push(
      { ...o, text: d.slice(l, c) },
      { text: d.slice(c, f), color: i, dimColor: !1, bold: !0 },
    ),
      (l = f);
  return (a.push({ ...o, text: d.slice(l) }), a);
}
function P(o) {
  let t = v(9),
    { runs: s } = o,
    d;
  if (t[0] !== s) {
    d = [];
    for (const i of s) {
      if (i.text === "") {
        continue;
      }
      let u = d.at(-1);
      if (u && u.color === i.color && u.dimColor === i.dimColor && u.bold === i.bold)
        d[d.length - 1] = { ...u, text: u.text + i.text };
      else d.push(i);
    }
    (t[0] = s), (t[1] = d);
  } else d = t[1];
  let a = d.length === 1 ? d[0] : void 0;
  if (a) {
    let l;
    if (t[2] !== a.bold || t[3] !== a.color || t[4] !== a.dimColor || t[5] !== a.text)
      (l = e(n, {
        wrap: "truncate",
        color: a.color,
        dimColor: a.dimColor,
        bold: a.bold,
        children: a.text,
      })),
        (t[2] = a.bold),
        (t[3] = a.color),
        (t[4] = a.dimColor),
        (t[5] = a.text),
        (t[6] = l);
    else l = t[6];
    return l;
  }
  let l;
  if (t[7] !== d) (l = e(n, { wrap: "truncate", children: d.map(wn) })), (t[7] = d), (t[8] = l);
  else l = t[8];
  return l;
}
function Ee(o) {
  return (
    o.startsWith("file-") ||
    o.startsWith("mcp-resource-") ||
    o.startsWith("mcp-template") ||
    o.startsWith("agent-")
  );
}
var Ue = $_(function (s) {
  let h = v(74),
    {
      item: t,
      maxColumnWidth: d,
      describedNameWidth: i,
      isSelected: u,
      allowWrap: a,
      label: l,
    } = s,
    c = a === void 0 ? !0 : a,
    f = Ke().columns,
    b = et(),
    w = Ee(t.id),
    L;
  if (h[0] !== t.id) (L = t.id.startsWith("emoji:")), (h[0] = t.id), (h[1] = L);
  else L = h[1];
  let j = L,
    N = b && !j ? "" : u ? `${Fe.pointer} ` : "  ",
    x = ie(N);
  if (w) {
    let E;
    if (h[2] !== t.id) (E = tt(t.id)), (h[2] = t.id), (h[3] = E);
    else E = h[3];
    let X = E;
    let re = u ? "suggestion" : void 0;
    let I = !u;
    let fe = t.id.startsWith("file-");
    let ae = t.id.startsWith("mcp-resource-");
    let y;
    if (h[4] !== t.id) (y = t.id.startsWith("mcp-template-value::")), (h[4] = t.id), (h[5] = y);
    else y = h[5];
    let Y = y;
    let H = t.id.startsWith("mcp-template::");
    let O = t.description ? 3 : 0;
    let B;
    if (fe || H || Y) {
      let k;
      if (h[6] !== t.description)
        (k = t.description ? Math.min(20, ie(t.description)) : 0),
          (h[6] = t.description),
          (h[7] = k);
      else k = h[7];
      let ve = k;
      let z = f - x - 2 - 4 - O - ve;
      let S;
      if (h[8] !== Y || h[9] !== t.displayText || h[10] !== z)
        (S = Y ? GK(t.displayText, z) : fu(t.displayText, z)),
          (h[8] = Y),
          (h[9] = t.displayText),
          (h[10] = z),
          (h[11] = S);
      else S = h[11];
      B = S;
    } else if (ae) {
      let k;
      if (h[12] !== t.displayText)
        (k = Ot(t.displayText, Ge)), (h[12] = t.displayText), (h[13] = k);
      else k = h[13];
      B = k;
    } else B = t.displayText;
    let D = ie(B);
    let C = b ? D : Math.max(D, Math.min(i, Math.floor(f * 0.4)));
    let k;
    if (h[14] !== b || h[15] !== C || h[16] !== D || h[17] !== O)
      (k = b ? " \u2013 " : Ac(" ", C - D + O)),
        (h[14] = b),
        (h[15] = C),
        (h[16] = D),
        (h[17] = O),
        (h[18] = k);
    else k = h[18];
    let K = k;
    let A = f - x - 2 - C - O - 4;
    let F;
    if (t.description) {
      let Se = Math.max(0, A);
      let S;
      if (h[19] !== t.description || h[20] !== Se)
        (S = Ot(t.description.replace(Re, " "), Se)),
          (h[19] = t.description),
          (h[20] = Se),
          (h[21] = S);
      else S = h[21];
      let Ye = S;
      F = `${N}${X} ${B}${K}${Ye}`;
    } else F = `${N}${X} ${B}`;
    let S;
    if (h[22] !== I || h[23] !== F || h[24] !== re)
      (S = e(n, { color: re, dimColor: I, wrap: "truncate", children: F })),
        (h[22] = I),
        (h[23] = F),
        (h[24] = re),
        (h[25] = S);
    else S = h[25];
    return S;
  }
  let he = t.description || t.tag || t.kind !== void 0 || t.sourceTag,
    xe = d ?? ie(t.displayText) + 5,
    E;
  if (h[26] !== xe || h[27] !== f || h[28] !== he || h[29] !== b || h[30] !== t)
    (E = he ? Xe(t, f, xe, b) : Math.min(xe, f - 4)),
      (h[26] = xe),
      (h[27] = f),
      (h[28] = he),
      (h[29] = b),
      (h[30] = t),
      (h[31] = E);
  else E = h[31];
  let G = E,
    q = t.color || (u ? "suggestion" : void 0),
    m = !u,
    T = j && u,
    R = G - 2 - (he && !j ? x : 0),
    M = t.displayText;
  if (ie(M) > R) {
    let y;
    if (h[32] !== M || h[33] !== R)
      (y = M.includes("/") || M.includes("\\") ? GK(M, R) : Ot(M, R)),
        (h[32] = M),
        (h[33] = R),
        (h[34] = y);
    else y = h[34];
    M = y;
  }
  let J, Z, y, k, S, ze;
  if (
    h[35] !== c ||
    h[36] !== T ||
    h[37] !== f ||
    h[38] !== G ||
    h[39] !== M ||
    h[40] !== u ||
    h[41] !== t ||
    h[42] !== l ||
    h[43] !== R ||
    h[44] !== N ||
    h[45] !== x ||
    h[46] !== m ||
    h[47] !== q
  ) {
    ze = to;
    nr: {
      let vn = " ".repeat(Math.max(0, G - ie(M) - x));
      let Dt = t.tag ? `[${t.tag}] ` : "";
      let Nt = ie(Dt);
      let { kindLaneText: Et, kindLabel: jt, sourceText: It } = je(t);
      let vt = jt === "skill" ? "skill" : jt === "agent" ? "background" : void 0;
      let Ht = ie(Et) + ie(It);
      let $t = Math.max(0, f - G - Nt - Ht - 4);
      let At = t.description ? t.description.replace(Re, " ").trim() : "";
      let [Hn, Pt] = c ? Rt(At, $t) : [Ot(At, $t), ""];
      let $n = u ? "suggestion" : void 0;
      let He = { color: q, dimColor: m, bold: T };
      let Bt = { color: $n, dimColor: m, bold: T };
      let Kt = [
        { text: Et, color: vt, dimColor: vt === void 0, bold: !1 },
        { text: Dt, color: void 0, dimColor: !0, bold: !1 },
        { text: It, color: void 0, dimColor: !0, bold: !1 },
        ...ce({ ...Bt, text: Hn }, t.query, !0),
      ];
      let de;
      if (
        h[54] !== t.command ||
        h[55] !== t.displayText ||
        h[56] !== t.query ||
        h[57] !== l ||
        h[58] !== R ||
        h[59] !== m ||
        h[60] !== q
      )
        (de =
          l &&
          t.command &&
          ge.nameCell(l, {
            name: ds(t.command),
            shown: t.displayText,
            columns: R,
            style: { ...(q && { color: q }), dimColor: m },
            matchesIn: (An) => (t.query ? qe(An, t.query) : []),
          })),
          (h[54] = t.command),
          (h[55] = t.displayText),
          (h[56] = t.query),
          (h[57] = l),
          (h[58] = R),
          (h[59] = m),
          (h[60] = q),
          (h[61] = de);
      else de = h[61];
      let We = de;
      let Pn = We && We.width + Me.length <= R ? Me : "";
      let _t = We
        ? r(n, {
            wrap: "truncate",
            children: [
              e(P, { runs: [{ ...He, text: N.slice(0, -1) + Ze }] }),
              za.rebuild(We.tree, kn),
              e(P, {
                runs: [
                  { text: Pn.padEnd(G - We.width - x), color: void 0, dimColor: !0, bold: !1 },
                  ...Kt,
                ],
              }),
            ],
          })
        : e(P, {
            runs: [
              { ...He, text: N },
              ...ce({ ...He, text: M }, t.query, !1),
              { ...He, text: vn },
              ...Kt,
            ],
          });
      if (!Pt) {
        ze = _t;
        break nr;
      }
      let $e = G + Nt + Ht;
      let On = Ot(Pt, Math.max(0, f - $e - 4));
      Z = g;
      k = "column";
      S = _t;
      J = P;
      let le;
      if (h[62] !== $e) (le = " ".repeat($e)), (h[62] = $e), (h[63] = le);
      else le = h[63];
      let Vt;
      if (h[64] !== le)
        (Vt = { text: le, color: void 0, dimColor: !1, bold: !1 }), (h[64] = le), (h[65] = Vt);
      else Vt = h[65];
      y = [Vt, ...ce({ ...Bt, text: On }, t.query, !0)];
    }
    (h[35] = c),
      (h[36] = T),
      (h[37] = f),
      (h[38] = G),
      (h[39] = M),
      (h[40] = u),
      (h[41] = t),
      (h[42] = l),
      (h[43] = R),
      (h[44] = N),
      (h[45] = x),
      (h[46] = m),
      (h[47] = q),
      (h[48] = J),
      (h[49] = Z),
      (h[50] = y),
      (h[51] = k),
      (h[52] = S),
      (h[53] = ze);
  } else (J = h[48]), (Z = h[49]), (y = h[50]), (k = h[51]), (S = h[52]), (ze = h[53]);
  if (ze !== to) return ze;
  let de;
  if (h[66] !== J || h[67] !== y) (de = e(J, { runs: y })), (h[66] = J), (h[67] = y), (h[68] = de);
  else de = h[68];
  let le;
  if (h[69] !== Z || h[70] !== k || h[71] !== S || h[72] !== de)
    (le = r(Z, { flexDirection: k, children: [S, de] })),
      (h[69] = Z),
      (h[70] = k),
      (h[71] = S),
      (h[72] = de),
      (h[73] = le);
  else le = h[73];
  return le;
});
function Zft({
  suggestions: o,
  selectedSuggestion: s,
  maxColumnWidth: t,
  emptyMessage: d,
  overlay: i,
  noPad: u,
  onSelect: a,
  hoveredId: l,
  onHoverChange: c,
  cursorRowId: f,
  keepWindow: b = !1,
}) {
  let { rows: w, columns: h } = Ke(),
    L = et(),
    j = Hk(),
    N = vBe("CommandRow", "terminal") && !L,
    x = oe(() => t ?? o.reduce((m, T) => Math.max(m, ie(TGt(T.displayText))), 0) + 5, [o, t]),
    E = oe(
      () =>
        o.reduce((m, T) => {
          if (!T.description || !Ee(T.id)) return m;
          let R = ie(TGt(T.displayText));
          return Math.max(m, T.id.startsWith("mcp-resource-") ? Math.min(R, Ge) : R);
        }, 0),
      [o],
    ),
    [X, re] = _(null),
    I = i ? Xt : Math.max(1, Math.min(Math.max(6, Math.floor(w / 2)), w - 3));
  if (o.length === 0) {
    if (!d) return null;
    let m = u ? 0 : Math.max(0, I - 1);
    return r(g, {
      flexDirection: "column",
      justifyContent: i ? void 0 : "flex-end",
      children: [
        e(wo, { children: d }),
        Array.from({ length: m }, (T, R) => e(n, { children: " " }, `pad-${R}`)),
      ],
    });
  }
  let fe = L || b || i,
    ae = !fe && I >= 3 && o.length > I,
    y = ae ? I - 1 : I,
    Y = Math.max(0, Math.min(s, o.length - 1)),
    H = Math.max(0, Y - y),
    O = o.slice(H, Y + y + 1).map(bn),
    B = y >= 2,
    k = Y - H,
    ve = O.map((m, T) => (B && (!ae || T === k) ? Tn(m, h, x, L) : 1)),
    z = fe || (!ae && ve.reduce((m, T) => m + T, 0) <= y),
    S = ae || o.length < y,
    D = ve.map((m, T) => (z || (S && T === k) ? m : 1)),
    C = k,
    K = k + 1,
    A = D[k] ?? 1,
    F = 0,
    Se = Math.floor(y / 2);
  while (C > 0 && A < y && F + (D[C - 1] ?? 1) <= Se) C--, (F += D[C] ?? 1);
  A += F;
  while (K < O.length && A + (D[K] ?? 1) <= y) (A += D[K] ?? 1), K++;
  while (C > 0 && A + (D[C - 1] ?? 1) <= y) C--, (A += D[C] ?? 1);
  if (b) {
    let m = Ut(D, y, k, (X ?? H + C) - H);
    if (((C = m.start), (K = m.end), (A = m.usedRows), H + C !== X)) re(H + C);
  }
  let Ye = O.slice(C, K),
    he = !u ? y : z ? 0 : Math.min(y, o.length + 1),
    xe = Math.max(0, he - A),
    G = o[s]?.id,
    q = l != null && o.some((m) => m.id === l) ? l : void 0;
  return r(g, {
    flexDirection: "column",
    justifyContent: i ? void 0 : "flex-end",
    onMouseLeave: a ? () => c?.(null) : void 0,
    children: [
      Ye.map((m, T) => {
        let R = H + C + T,
          M = {
            item: m,
            maxColumnWidth: x,
            describedNameWidth: E,
            isSelected: m.id === (q ?? G),
            allowWrap: B && (z || (S && C + T === k)),
          },
          J =
            N && m.command
              ? e(
                  Je,
                  { id: m.id, command: m.command, children: (Z) => e(Ue, { ...M, label: Z }) },
                  m.id,
                )
              : e(Ue, { ...M }, m.id);
        if (f != null && m.id === f) return e(J1n, { active: !0, children: J }, m.id);
        if (!a) return J;
        return e(
          g,
          {
            onMouseEnter: () => c?.(m.id),
            onClick: (Z) => {
              if (j(Z)) return;
              a(R, m.id);
            },
            children: J,
          },
          m.id,
        );
      }),
      ae &&
        r(g, {
          onMouseEnter: a ? () => c?.(null) : void 0,
          children: [
            e(Zu, { direction: "above", count: H + C }),
            e(Zu, { direction: "below", count: o.length - H - K }),
          ],
        }),
      Array.from({ length: xe }, (m, T) => e(n, { children: " " }, `pad-${T}`)),
    ],
  });
}
var rki = $_(Zft);
function je(o) {
  let t = o.kind === void 0 || o.kind === "action" ? "" : o.kind === "info" ? "config" : o.kind,
    d = o.kind === void 0 ? "" : t + Ac(" ", 7 - ie(t)),
    i = o.sourceTag ? `[${o.sourceTag}] ` : "";
  return { kindLaneText: d, kindLabel: t, sourceText: i };
}
function Xe(o, s, t, d) {
  let i = Math.floor(s * 0.4);
  return t > i ? i + yn(o, s, d) : t;
}
function yn(o, s, t) {
  if (t || o.id.startsWith("emoji:")) return 0;
  let d = o.tag ? ie(`[${o.tag}] `) : 0,
    { kindLaneText: i, sourceText: u } = je(o),
    a = s - Math.floor(s * 0.4) - d - ie(i) - ie(u) - 4 - (o.description ? 1 : 0),
    l = ie(`${Fe.pointer} `);
  return a < 0 ? l : Math.min(l, a);
}
function Tn(o, s, t, d) {
  if (Ee(o.id) || !o.description) return 1;
  let i = Xe(o, s, t, d),
    u = o.tag ? ie(`[${o.tag}] `) : 0,
    { kindLaneText: a, sourceText: l } = je(o),
    c = Math.max(0, s - i - u - ie(a) - ie(l) - 4);
  if (c <= 0) return 1;
  let f = o.description.replace(Re, " ").trim();
  return ie(f) > c ? 2 : 1;
}
function bn(o) {
  let s = TGt(o.displayText),
    t = o.description && mr(o.description),
    d = o.tag && mr(o.tag),
    i = o.sourceTag && mr(o.sourceTag);
  if (s === o.displayText && t === o.description && d === o.tag && i === o.sourceTag) return o;
  return { ...o, displayText: s, description: t, tag: d, sourceTag: i };
}
function Rt(o, s) {
  if (s <= 0 || ie(o) <= s) return [o, ""];
  let t = aW(o, s),
    d = o.slice(t.length);
  if (d.startsWith(" ")) return [t, d.trimStart()];
  let i = t.lastIndexOf(" ");
  if (i > 0) return [t.slice(0, i), o.slice(i + 1)];
  return [t, d];
}
function St(o, s) {
  if (s.length === 0 || !juo.test(o)) return s;
  let t = new Set();
  for (let { index: i } of dd().segment(o)) t.add(i);
  let d = [];
  for (let [i, u] of s) {
    let a = i;
    while (a > 0 && !t.has(a)) a--;
    let l = u;
    while (l < o.length && !t.has(l)) l++;
    let c = d.at(-1);
    if (c && a <= c[1]) c[1] = Math.max(c[1], l);
    else d.push([a, l]);
  }
  return d;
}
var bun = se(ko(), (o) => o.set(void 0));
var SBe = () => bun.get() ?? { kept: void 0, takenAfter: 0, runs: 0 };
var wBe = () => bun.set({ ...SBe(), kept: void 0 });
function Ie(o) {
  let t = v(2),
    { text: s } = o,
    d;
  if (t[0] !== s)
    (d = e(n, { dimColor: !0, italic: !0, wrap: "truncate-end", children: s })),
      (t[0] = s),
      (t[1] = d);
  else d = t[1];
  return d;
}
function ept({ segments: o }) {
  return o.map((s, t) => {
    let d = e(
      n,
      { color: s.color, dimColor: s.dim, bold: s.bold, children: e(Ro, { children: s.text }) },
      t,
    );
    return s.url === void 0 ? d : e(Rn, { url: s.url, children: d }, t);
  });
}
function In(x) {
  return x.notifications.current;
}
function NQe(o) {
  let c = v(22),
    { drawnOnRow1: s, wrapRows: t } = o,
    d = s === void 0 ? !1 : s,
    i = Q(In),
    u = Q(u2),
    a = $E(),
    l = BQe();
  if (!i || !XMe(i, u) || (a && cpt(i, l))) {
    return null;
  }
  if (d) {
    return null;
  }
  let f;
  if (c[0] !== i || c[1] !== a) (f = a ? ems(i) : void 0), (c[0] = i), (c[1] = a), (c[2] = f);
  else f = c[2];
  let b = f;
  if (b?.surface === "toast") {
    let w;
    if (c[3] !== i.key || c[4] !== b.text)
      (w = e(Ie, { text: b.text }, i.key)), (c[3] = i.key), (c[4] = b.text), (c[5] = w);
    else w = c[5];
    return w;
  }
  if ("jsx" in i) {
    let w;
    if (c[6] !== i.jsx || c[7] !== i.key)
      (w = e(n, { wrap: "truncate", children: i.jsx }, i.key)),
        (c[6] = i.jsx),
        (c[7] = i.key),
        (c[8] = w);
    else w = c[8];
    return w;
  }
  if ("segments" in i) {
    let w;
    if (c[9] !== i.segments)
      (w = e(ept, { segments: i.segments })), (c[9] = i.segments), (c[10] = w);
    else w = c[10];
    let h;
    if (c[11] !== i.key || c[12] !== w)
      (h = e(n, { wrap: "truncate", children: w }, i.key)),
        (c[11] = i.key),
        (c[12] = w),
        (c[13] = h);
    else h = c[13];
    return h;
  }
  let L = i.wrap ? t : void 0;
  const w = !i.color,
    h = L === void 0 ? "truncate" : "wrap";
  let j;
  if (c[14] !== i.text) (j = e(Ro, { children: i.text })), (c[14] = i.text), (c[15] = j);
  else j = c[15];
  let N;
  if (c[16] !== i.color || c[17] !== L || c[18] !== w || c[19] !== h || c[20] !== j)
    (N = e(n, { color: i.color, dimColor: w, wrap: h, maxLines: L, children: j })),
      (c[16] = i.color),
      (c[17] = L),
      (c[18] = w),
      (c[19] = h),
      (c[20] = j),
      (c[21] = N);
  else N = c[21];
  return N;
}
export { wun, Zft, rki, bun, SBe, wBe, ept, NQe };
