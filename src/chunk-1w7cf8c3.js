// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { wTe } from "/$bunfs/root/chunk-fec5znh0.js";
import { Pe, Q2e } from "/$bunfs/root/chunk-d8nsajt0.js";
import { PIe } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { hi } from "/$bunfs/root/chunk-e02svrb3.js";
import { Ai, et, cKt, Vc, Uun, CO, co, g, Qoe, n, Ro, Uy } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { K2, oNo } from "/$bunfs/root/chunk-2ve8w7yg.js";
import { Ede } from "/$bunfs/root/chunk-9t6vcwgw.js";
import { Yoe } from "/$bunfs/root/chunk-agkq7k5r.js";
import { Sdr } from "/$bunfs/root/chunk-gdwfsb36.js";
import { oh } from "/$bunfs/root/chunk-8tbfg51d.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { LZe, _8, Zpt, APt } from "/$bunfs/root/chunk-01c26d56.js";
import { $_, Se, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { wCt } from "/$bunfs/root/chunk-z59grn2w.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
import { extname as Ae } from "path";
var bt = 500;
function Run(s, l, i, a, o = { left: Number.MAX_SAFE_INTEGER }, h) {
  let c = `${a}\x00${h}\x00${Ede.pluginGrammarGeneration}\x00${Q2e()}`,
    d = wCt(c, i),
    k = s.get(d);
  if (k !== void 0) {
    if ((s.delete(d), k.code === i && k.variant === c))
      return (s.set(d, k), (o.left -= k.work), k.highlighted);
  }
  let w = o.left,
    H = l.highlight(i, { language: a, theme: h, work: o });
  if (s.size >= bt) {
    let p = s.keys().next().value;
    if (p !== void 0) s.delete(p);
  }
  return (s.set(d, { variant: c, code: i, highlighted: H, work: w - o.left }), H);
}
function F(s) {
  let l = new Map();
  if (s.length <= LZe) return { text: s, markers: l };
  return {
    text: s
      .split(`
`)
      .map((o, h) => {
        let { code: c, truncatedChars: d } = Zpt(o);
        if (d > 0) return (l.set(h, APt(d)), c);
        return o;
      })
      .join(`
`),
    markers: l,
  };
}
function G(s, l) {
  if (l.size === 0) return s;
  return s
    .split(`
`)
    .map((i, a) => {
      let o = l.get(a);
      return o ? i + Pe.dim(o) : i;
    })
    .join(`
`);
}
function re(s) {
  let d = v(16),
    { code: l, filePath: i, dim: a, skipColoring: o } = s,
    h = a === void 0 ? !1 : a,
    c = o === void 0 ? !1 : o,
    k,
    w;
  if (d[0] !== l || d[1] !== h || d[2] !== c) {
    w = to;
    L: {
      k = wTe(l);
      if (c) {
        let { text: H, markers: p } = F(k);
        const f = e(Ro, { children: G(H, p) });
        let m;
        if (d[5] !== h || d[6] !== f)
          (m = e(n, { dimColor: h, children: f })), (d[5] = h), (d[6] = f), (d[7] = m);
        else m = d[7];
        w = m;
        break L;
      }
    }
    (d[0] = l), (d[1] = h), (d[2] = c), (d[3] = k), (d[4] = w);
  } else (k = d[3]), (w = d[4]);
  if (w !== to) return w;
  let f;
  if (d[8] !== i) (f = Ae(i).slice(1)), (d[8] = i), (d[9] = f);
  else f = d[9];
  let b = f,
    m;
  if (d[10] !== k || d[11] !== b)
    (m = e(pe, { codeWithSpaces: k, language: b })), (d[10] = k), (d[11] = b), (d[12] = m);
  else m = d[12];
  let E;
  if (d[13] !== h || d[14] !== m)
    (E = e(n, { dimColor: h, children: m })), (d[13] = h), (d[14] = m), (d[15] = E);
  else E = d[15];
  return E;
}
function pe(s) {
  let a = v(8),
    { codeWithSpaces: l, language: i } = s,
    o;
  if (a[0] === R) (o = Yoe()), (a[0] = o);
  else o = a[0];
  let h = o,
    [c] = hi(),
    { highlightedCode: d } = CO(),
    k = Ede.pluginGrammarGeneration,
    w;
  if (a[1] !== l || a[2] !== d || a[3] !== i || a[4] !== c) {
    b: {
      let { text: H, markers: p } = F(l);
      let f = "markdown";
      if (i) {
        if (h.supportsLanguage(i)) f = i;
        else t(`Language not supported while highlighting code, falling back to markdown: ${i}`);
      }
      try {
        w = G(Run(d, h, H, f, void 0, c), p);
      } catch (m) {
        let L = m;
        if (L instanceof Error && L.message.includes("Unknown language")) {
          w =
            (t(`Language not supported while highlighting code, falling back to markdown: ${L}`),
            G(Run(d, h, H, "markdown", void 0, c), p));
          break b;
        }
        w = G(H, p);
      }
    }
    (a[1] = l), (a[2] = d), (a[3] = i), (a[4] = c), (a[5] = w);
  } else w = a[5];
  let E = w,
    m;
  if (a[6] !== E) (m = e(Ro, { children: E })), (a[6] = E), (a[7] = m);
  else m = a[7];
  return m;
}
function Vt(nr, or) {
  return e(n, { children: e(Ro, { children: nr }) }, or);
}
function Yt() {
  return 1;
}
function Zt(I, at) {
  return at === 0 || ar(I).trim() !== "" ? [at] : [];
}
var ve = 80;
function Y(s) {
  let l = v(2),
    i;
  if (l[0] !== s) (i = K2() ? oNo(s) : s), (l[0] = s), (l[1] = i);
  else i = l[1];
  return i;
}
var wA = $_(function (l) {
  let N = v(51),
    {
      code: i,
      filePath: a,
      width: o,
      isWidthFixed: h,
      dim: c,
      startLine: d,
      lineNumbers: k,
      rowsBroken: w,
    } = l,
    H = h === void 0 ? !1 : h,
    p = c === void 0 ? !1 : c,
    f = d === void 0 ? 1 : d,
    m = k === void 0 ? !0 : k,
    L = w === void 0 ? !1 : w,
    b = Y(i),
    E = O(null),
    [He, Le] = _(ve),
    dt = o || He,
    [A] = hi(),
    I = Se(Qoe),
    j = oh().syntaxHighlightingDisabled ?? !1,
    Z;
  if (N[0] !== b || N[1] !== a || N[2] !== L || N[3] !== j) {
    Jr: {
      if (j) {
        Z = null;
        break Jr;
      }
      let gt = Sdr();
      if (!gt) {
        Z = null;
        break Jr;
      }
      Z = new gt(wTe(b), a, L);
    }
    (N[0] = b), (N[1] = a), (N[2] = L), (N[3] = j), (N[4] = Z);
  } else Z = N[4];
  let T = Z,
    ut,
    mt;
  if (N[5] !== o)
    (ut = () => {
      if (!o && E.current) {
        let { width: ht } = co(E.current);
        if (ht > 0) Le(ht - 2);
      }
    }),
      (mt = [o]),
      (N[5] = o),
      (N[6] = ut),
      (N[7] = mt);
  else (ut = N[6]), (mt = N[7]);
  D(ut, mt);
  let ct;
  if (N[8] !== b) (ct = le(b)), (N[8] = b), (N[9] = ct);
  else ct = N[9];
  let X = String(ct).length + 2,
    Ee;
  Kr: {
    if (!m || f === 1) {
      Ee = null;
      break Kr;
    }
    let ft = le(b);
    let de = String(f + ft - 1).length;
    const M = Math.max(0, de - String(ft).length);
    let x;
    if (N[10] !== de || N[11] !== M)
      (x = { digits: de, extraCols: M }), (N[10] = de), (N[11] = M), (N[12] = x);
    else x = N[12];
    Ee = x;
  }
  let De = Ee,
    er = Ai() || f !== 1,
    M;
  Vr: {
    if (T === null) {
      M = null;
      break Vr;
    }
    let z = dt - (De?.extraCols ?? 0) + (m ? 0 : X);
    if (m && !er) {
      let x;
      if (N[13] !== T || N[14] !== z || N[15] !== p || N[16] !== I || N[17] !== A)
        (x = T.render(A, z, p, I)),
          (N[13] = T),
          (N[14] = z),
          (N[15] = p),
          (N[16] = I),
          (N[17] = A),
          (N[18] = x);
      else x = N[18];
      let W;
      if (N[19] !== x) (W = { split: !1, lines: x }), (N[19] = x), (N[20] = W);
      else W = N[20];
      M = W;
      break Vr;
    }
    let x;
    if (N[21] !== T || N[22] !== z || N[23] !== p || N[24] !== I || N[25] !== A)
      (x = T.renderSplit(A, z, p, I)),
        (N[21] = T),
        (N[22] = z),
        (N[23] = p),
        (N[24] = I),
        (N[25] = A),
        (N[26] = x);
    else x = N[26];
    let { gutters: Me, contents: Re } = x;
    let W;
    if (N[27] !== Re || N[28] !== Me)
      (W = { split: !0, gutters: Me, contents: Re }), (N[27] = Re), (N[28] = Me), (N[29] = W);
    else W = N[29];
    M = W;
  }
  let u = M,
    x;
  Yr: {
    if (De === null || u === null || !u.split) {
      x = null;
      break Yr;
    }
    let { digits: ae } = De;
    let W;
    if (N[30] !== ae || N[31] !== u.gutters || N[32] !== f) {
      let Fe = f;
      W = u.gutters.map((tr) => {
        if (ar(tr).trim() === "") {
          return " ".repeat(ae + 2);
        }
        let rr = Fe;
        return ((Fe = Fe + 1), ` ${String(rr).padStart(ae)} `);
      });
      (N[30] = ae), (N[31] = u.gutters), (N[32] = f), (N[33] = W);
    } else W = N[33];
    x = W;
  }
  let Be = x,
    ir = et();
  if (u && H && o !== void 0 && o > X && m && f === 1 && !ir && Pe.level >= 2 && !PIe(b)) {
    let W;
    if (
      N[34] !== X ||
      N[35] !== u.contents ||
      N[36] !== u.gutters ||
      N[37] !== u.lines ||
      N[38] !== u.split ||
      N[39] !== o
    )
      (W = u.split
        ? r(g, {
            flexDirection: "row",
            children: [
              e(Uy, {
                fromLeftEdge: !0,
                flexShrink: 0,
                children: e(n, { dangerouslySetAnsi: { lines: u.gutters, width: X } }),
              }),
              e(n, { dangerouslySetAnsi: { lines: u.contents, width: o - X } }),
            ],
          })
        : e(g, { children: e(n, { dangerouslySetAnsi: { lines: u.lines, width: o } }) })),
        (N[34] = X),
        (N[35] = u.contents),
        (N[36] = u.gutters),
        (N[37] = u.lines),
        (N[38] = u.split),
        (N[39] = o),
        (N[40] = W);
    else W = N[40];
    return W;
  }
  let W;
  if (
    N[41] !== b ||
    N[42] !== p ||
    N[43] !== Be ||
    N[44] !== a ||
    N[45] !== m ||
    N[46] !== u ||
    N[47] !== L ||
    N[48] !== f ||
    N[49] !== j
  )
    (W = e(g, {
      ref: E,
      children: u
        ? e(g, {
            flexDirection: "column",
            children: u.split
              ? u.contents.map((pt, ge) =>
                  !m
                    ? e(n, { children: e(Ro, { children: pt }) }, ge)
                    : e(Ce, { gutter: u.gutters[ge], content: pt, displayGutter: Be?.[ge] }, ge),
                )
              : u.lines.map(Vt),
          })
        : r(ee, {
            compact: !0,
            children: [
              m && f !== 1 && r(n, { dimColor: !0, children: ["\u2026 from line ", f] }),
              e(re, {
                code: b,
                filePath: a,
                dim: p,
                skipColoring:
                  j ||
                  (L &&
                    b.includes(`
${_8}`)),
              }),
            ],
          }),
    })),
      (N[41] = b),
      (N[42] = p),
      (N[43] = Be),
      (N[44] = a),
      (N[45] = m),
      (N[46] = u),
      (N[47] = L),
      (N[48] = f),
      (N[49] = j),
      (N[50] = W);
  else W = N[50];
  return W;
});
function Ops(s, l, i) {
  let k = v(8),
    a = Y(s),
    [o] = hi(),
    c = oh().syntaxHighlightingDisabled ?? !1,
    d;
  if (k[0] !== a || k[1] !== l || k[2] !== c || k[3] !== o || k[4] !== i) {
    L: {
      let w = c ? null : Sdr();
      if (w === null) {
        let { text: H, markers: p } = F(wTe(a));
        let f = cKt([G(H, p)]);
        let m = f.split(`
`);
        if (m.length > 1 && m.at(-1) === "") m.pop();
        if (Uun(f, i).width <= i) {
          d = m.map(Yt);
          break L;
        }
        let b;
        if (k[6] !== i)
          (b = (E) =>
            Math.max(
              1,
              It(
                Vc(E.replace(/\r$/, ""), i, "wrap"),
                `
`,
              ) + 1,
            )),
            (k[6] = i),
            (k[7] = b);
        else b = k[7];
        d = m.map(b);
        break L;
      }
      let { gutters: He } = new w(wTe(a), l).renderSplit(o, i, !1);
      let Le = He.flatMap(Zt);
      d = Le.map((dt, A) => (Le[A + 1] ?? He.length) - dt);
    }
    (k[0] = a), (k[1] = l), (k[2] = c), (k[3] = o), (k[4] = i), (k[5] = d);
  } else d = k[5];
  return d;
}
function le(s) {
  let l =
    It(
      s,
      `
`,
    ) + 1;
  return s.endsWith(`
`)
    ? l - 1
    : l;
}
function Ce(s) {
  let o = v(8),
    { gutter: l, content: i, displayGutter: a } = s,
    h;
  if (o[0] !== a || o[1] !== l)
    (h = e(Uy, {
      fromLeftEdge: !0,
      children:
        a === void 0
          ? e(n, { children: e(Ro, { children: l }) })
          : e(n, { dimColor: !0, children: a }),
    })),
      (o[0] = a),
      (o[1] = l),
      (o[2] = h);
  else h = o[2];
  let c;
  if (o[3] !== i) (c = e(n, { children: e(Ro, { children: i }) })), (o[3] = i), (o[4] = c);
  else c = o[4];
  let d;
  if (o[5] !== h || o[6] !== c)
    (d = r(g, { flexDirection: "row", children: [h, c] })), (o[5] = h), (o[6] = c), (o[7] = d);
  else d = o[7];
  return d;
}
export { Run, wA, Ops };
