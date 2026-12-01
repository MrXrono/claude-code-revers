// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ie, _At } from "/$bunfs/root/chunk-km97xqf9.js";
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { MXe } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { hi, Gdr } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Ai, eo, et, Vc, CO, Hdr, co, g, Qoe, n, Uy, Ko } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { K2, oNo } from "/$bunfs/root/chunk-2ve8w7yg.js";
import { kZa } from "/$bunfs/root/chunk-gdwfsb36.js";
import { oh } from "/$bunfs/root/chunk-8tbfg51d.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { _8, Zpt, APt } from "/$bunfs/root/chunk-01c26d56.js";
import { $_, Se, D, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { H1l } from "/$bunfs/root/chunk-0fsj24xh.js";
import { muo } from "/$bunfs/root/chunk-551rmmxf.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { idn } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
V();
function Xe(T, N) {
  return e(g, { children: T }, N);
}
var _e = 200,
  Ge = 0.4;
function Q(o) {
  let x = v(16),
    { patch: d, dim: i, width: t, asSpokenText: c, inBlocks: a } = o,
    f = c === void 0 ? !1 : c,
    l = a === void 0 ? !1 : a,
    [u] = hi(),
    h = Se(Qoe),
    y;
  if (
    x[0] !== f ||
    x[1] !== i ||
    x[2] !== l ||
    x[3] !== h ||
    x[4] !== d.lines ||
    x[5] !== d.oldStart ||
    x[6] !== d.rowsBroken ||
    x[7] !== u ||
    x[8] !== t
  )
    (y = De(d.lines, d.oldStart, t, i, u, d.rowsBroken, h, f, l)),
      (x[0] = f),
      (x[1] = i),
      (x[2] = l),
      (x[3] = h),
      (x[4] = d.lines),
      (x[5] = d.oldStart),
      (x[6] = d.rowsBroken),
      (x[7] = u),
      (x[8] = t),
      (x[9] = y);
  else y = x[9];
  let S = y;
  if (f) {
    let k;
    if (x[10] !== S) (k = e(n, { children: S })), (x[10] = S), (x[11] = k);
    else k = x[11];
    return k;
  }
  let k;
  if (x[12] !== S) (k = S.map(Xe)), (x[12] = S), (x[13] = k);
  else k = x[13];
  let w;
  if (x[14] !== k)
    (w = e(g, { flexDirection: "column", flexGrow: 1, children: k })), (x[14] = k), (x[15] = w);
  else w = x[15];
  return w;
}
function Fe(o) {
  return o.map((d) => {
    let i = d.startsWith("+")
        ? "add"
        : d.startsWith("-")
          ? "remove"
          : d.startsWith("\\")
            ? "note"
            : "nochange",
      { code: t, truncatedChars: c } = Zpt(d, 1);
    return { code: t, i: 0, type: i, originalCode: t, truncatedChars: c };
  });
}
function qe(o) {
  let d = [],
    i = 0;
  while (i < o.length) {
    let t = o[i];
    if (!t) {
      i++;
      continue;
    }
    if (t.type === "remove") {
      let c = [t],
        a = i + 1;
      while (a < o.length && o[a]?.type === "remove") {
        let u = o[a];
        if (u) c.push(u);
        a++;
      }
      let f = o[a]?.type === "note" ? o[a++] : void 0,
        l = [];
      while (a < o.length && o[a]?.type === "add") {
        let u = o[a];
        if (u) l.push(u);
        a++;
      }
      if (c.length > 0 && l.length > 0) {
        let u = Math.min(c.length, l.length);
        for (let h = 0; h < u; h++) {
          let x = c[h],
            y = l[h];
          if (x && y)
            (x.wordDiff = !0), (y.wordDiff = !0), (x.matchedLine = y), (y.matchedLine = x);
        }
        if ((d.push(...c.filter(Boolean)), f)) d.push(f);
        d.push(...l.filter(Boolean)), (i = a);
      } else {
        for (let u of c) d.push(u);
        i += c.length;
      }
    } else d.push(t), i++;
  }
  return d;
}
function Ve(o, d) {
  return H1l(o, d);
}
function Ye(o, d, i, t, c, a) {
  let { type: f, i: l, wordDiff: u, matchedLine: h, originalCode: x } = o;
  if (!u || !h) return null;
  let y = f === "remove" ? x : h.originalCode,
    S = f === "remove" ? h.originalCode : x,
    k = Ve(y, S),
    w = y.length + S.length;
  if (k.filter((P) => P.added || P.removed).reduce((P, K) => P + K.value.length, 0) / w > Ge || t)
    return null;
  let L = f === "add" ? "+" : "-",
    W = L.length,
    s = Math.max(1, d - i - 1 - W),
    B = [],
    m = [],
    C = 0;
  if (
    (k.forEach((P, K) => {
      let p = !1,
        A;
      if (f === "add") {
        if (P.added) (p = !0), (A = "diffAddedWord");
        else if (!P.removed) p = !0;
      } else if (f === "remove") {
        if (P.removed) (p = !0), (A = "diffRemovedWord");
        else if (!P.added) p = !0;
      }
      if (!p) return;
      Vc(P.value, s, "wrap")
        .split(`
`)
        .forEach((H, z) => {
          if (!H) return;
          if (z > 0 || C + ie(H) > s) {
            if (m.length > 0) B.push({ content: [...m], contentWidth: C }), (m = []), (C = 0);
          }
          m.push(e(n, { backgroundColor: A, children: H }, `part-${K}-${z}`)), (C += ie(H));
        });
    }),
    m.length > 0)
  )
    B.push({ content: m, contentWidth: C });
  let b = o.truncatedChars > 0 ? APt(o.truncatedChars) : "",
    E = -1,
    j = B.at(-1);
  if (b && j !== void 0) {
    if (j.contentWidth + ie(b) > s) B.push({ content: [], contentWidth: 0 });
    E = B.length - 1;
  }
  return B.map(({ content: P, contentWidth: K }, p) => {
    let A = `${f}-${l}-${p}`,
      M = f === "add" ? "diffAdded" : "diffRemoved",
      J = p === 0 ? l : void 0,
      H = (J !== void 0 ? J.toString().padStart(i) : " ".repeat(i)) + " ";
    if (a) return { type: a, gutter: H + L, code: P };
    let z = p === E ? b : "",
      G = H.length + W + K + ie(z),
      F = Math.max(0, d - G);
    return r(
      g,
      {
        flexDirection: "row",
        children: [
          e(Uy, {
            fromLeftEdge: !0,
            children: r(n, { color: c ? "text" : void 0, backgroundColor: M, children: [H, L] }),
          }),
          e(n, { color: c ? "text" : void 0, backgroundColor: M, children: P }),
          z ? e(n, { dimColor: !0, children: z }) : null,
          e(n, {
            "aria-hidden": !0,
            color: c ? "text" : void 0,
            backgroundColor: M,
            children: " ".repeat(F),
          }),
        ],
      },
      A,
    );
  });
}
function De(o, d, i, t, c, a, f, l, u) {
  let h = Math.max(1, Math.floor(i)),
    x = Fe(o),
    y = qe(x),
    S = Qe(y, d, a),
    k = Math.max(...S.map(({ i: s }) => s), 0),
    w = Math.max(k.toString().length + 1, 0),
    T = h - w - 2,
    N = S.flatMap((s, B) => {
      let { type: m, code: C, i: b, wordDiff: E, matchedLine: j } = s,
        P =
          u &&
          T > 1 &&
          m !== "note" &&
          s.truncatedChars === 0 &&
          _At.test(C) &&
          _At.test(s.originalCode)
            ? m
            : void 0;
      if (E && j && !l) {
        let G = Ye(s, h, w, t, c, P);
        if (G !== null) return G;
      }
      let K = 2,
        p = Math.max(1, h - w - 1 - K),
        M = Vc(C, p, "wrap").split(`
`),
        J = s.truncatedChars > 0 ? APt(s.truncatedChars) : "",
        H = -1,
        z = M.at(-1);
      if (J && z !== void 0) {
        if (ie(z) + ie(J) > p) M.push("");
        H = M.length - 1;
      }
      return M.flatMap((G, F) => {
        let ge = `${m}-${b}-${F}`,
          ke = F === 0 && m !== "note" ? b : void 0,
          re = (ke !== void 0 ? ke.toString().padStart(w) : " ".repeat(w)) + " ",
          se = { add: "+", remove: "-", nochange: " ", note: "\\" }[m],
          U = F === H ? J : "";
        if (l)
          return [
            `${
              B + F === 0
                ? ""
                : `
`
            }${re}${se}${G && ` ${G}`}`,
            U && ` ${U}`,
          ];
        if (P) return { type: P, gutter: re + se, code: G };
        let Oe = re.length + 1 + ie(G) + ie(U),
          ze = Math.max(0, h - Oe),
          de = We(m, t);
        return r(
          g,
          {
            flexDirection: "row",
            children: [
              e(Uy, {
                fromLeftEdge: !0,
                children: r(n, {
                  color: c ? "text" : void 0,
                  backgroundColor: de,
                  dimColor: t || m === "nochange" || m === "note",
                  children: [re, se],
                }),
              }),
              e(n, {
                color: de || f ? "text" : void 0,
                backgroundColor: de,
                dimColor: t || m === "note",
                children: G,
              }),
              U ? e(n, { dimColor: !0, children: U }) : null,
              e(n, {
                "aria-hidden": !0,
                color: c ? "text" : void 0,
                backgroundColor: de,
                dimColor: t,
                children: " ".repeat(ze),
              }),
            ],
          },
          ge,
        );
      });
    }),
    L = [],
    W = [];
  return (
    N.forEach((s, B) => {
      if (!Le(s)) {
        L.push(s);
        return;
      }
      W.push(s);
      let m = N[B + 1];
      if (W.length < _e && Le(m) && m.type === s.type) return;
      let C = We(s.type, t);
      L.push(
        r(g, {
          flexDirection: "row",
          height: W.length,
          children: [
            e(Uy, {
              fromLeftEdge: !0,
              flexShrink: 0,
              children: e(n, {
                color: c ? "text" : void 0,
                backgroundColor: C,
                dimColor: t || s.type === "nochange",
                wrap: "truncate-rows",
                children: W.map(({ gutter: b }) => b).join(`
`),
              }),
            }),
            e(g, {
              width: T,
              backgroundColor: C,
              children: e(n, {
                color: C || f ? "text" : void 0,
                backgroundColor: C,
                dimColor: t,
                wrap: "truncate-rows",
                children: W.map(({ code: b }, E) =>
                  typeof b === "string"
                    ? `${
                        E === 0
                          ? ""
                          : `
`
                      }${b}`
                    : [
                        E === 0
                          ? ""
                          : `
`,
                        b,
                      ],
                ),
              }),
            }),
          ],
        }),
      ),
        (W = []);
    }),
    L
  );
}
function Le(o) {
  return typeof o === "object" && o !== null && "gutter" in o;
}
function We(o, d) {
  if (o === "add") return d ? "diffAddedDimmed" : "diffAdded";
  if (o === "remove") return d ? "diffRemovedDimmed" : "diffRemoved";
  return;
}
function Qe(o, d, i) {
  let t = d,
    c = [],
    a = [...o];
  for (let f = a.shift(); f !== void 0; f = a.shift()) {
    let { code: l, type: u, originalCode: h, truncatedChars: x, wordDiff: y, matchedLine: S } = f,
      k = {
        code: l,
        type: u,
        i: t,
        originalCode: h,
        truncatedChars: x,
        wordDiff: y,
        matchedLine: S,
      };
    switch (u) {
      case "nochange":
        t++, c.push(k);
        break;
      case "note":
        c.push({ ...k, i: 0 });
        break;
      case "add":
        if (i && l.startsWith(_8)) {
          c.push({ ...k, i: t - 1 });
          break;
        }
        t++, c.push(k);
        break;
      case "remove": {
        c.push(k);
        let w = 0;
        while (a[0]?.type === "remove") {
          t++;
          let T = WS(a),
            {
              code: N,
              type: L,
              originalCode: W,
              truncatedChars: s,
              wordDiff: B,
              matchedLine: m,
            } = T,
            C = {
              code: N,
              type: L,
              i: t,
              originalCode: W,
              truncatedChars: s,
              wordDiff: B,
              matchedLine: m,
            };
          c.push(C), w++;
        }
        t -= w;
        break;
      }
    }
  }
  return c;
}
function pt() {
  return new Map();
}
function gt(F, ge) {
  return F + ge.length;
}
var Ae = [
  "diffAdded",
  "diffRemoved",
  "diffAddedDimmed",
  "diffRemovedDimmed",
  "diffAddedWord",
  "diffRemovedWord",
];
function ve(o) {
  if (!o) return;
  let d;
  for (let i of Ae) {
    let t = o[i];
    if (t !== void 0) (d ??= {}), (d[i] = t);
  }
  return d;
}
var Te = 1000;
function Be(o, d, i, t, c, a, f, l, u, h, x, y) {
  let S = kZa();
  if (!S) return null;
  let k = x ? muo(i) : 0,
    w = k > 0 && k < u ? k : 0,
    T = l ? Ae.map((C) => l[C] ?? "").join(",") : "",
    N = `${f}|${T}|${u}|${h ? 1 : 0}|${y ? 1 : 0}|${w}|${Pe.level}|${t ?? ""}|${c}`,
    L = o.get(i),
    W = L?.get(N);
  if (W) return W;
  let s = d.get(i),
    B = s?.firstLine === t && s.filePath === c ? s.colorDiff : new S(me(i), t, c, a);
  if (L) d.set(i, { firstLine: t, filePath: c, colorDiff: B });
  let m;
  if (w > 0) {
    let { gutters: C, contents: b } = B.renderSplit(f, u, h, l, y);
    m = { split: !0, gutterWidth: w, gutters: Hdr(C), contents: Hdr(b) };
  } else {
    let C = B.render(f, u, h, l, y);
    m = { split: !1, joined: Hdr(C) };
  }
  if (!L) (L = new Map()), o.set(i, L);
  if (L.size >= 4) L.clear();
  return (L.set(N, m), m);
}
function Me(o) {
  if (!o.lines.some((i) => i.includes("\t"))) return o;
  let d = o.lines.map((i) => i.slice(0, 1) + MXe(i.slice(1)));
  return { ...o, lines: d };
}
function me(o) {
  return K2() ? { ...o, lines: o.lines.map(oNo) } : o;
}
var X = 500,
  _Ae = $_(function (d) {
    let T = v(33),
      {
        patch: i,
        dim: t,
        filePath: c,
        firstLine: a,
        fileContent: f,
        width: l,
        skipHighlighting: u,
      } = d,
      h = u === void 0 ? !1 : u,
      [x] = hi(),
      y = ve(Gdr()),
      k = oh().syntaxHighlightingDisabled ?? !1,
      w = et(),
      N;
    if (T[0] !== w || T[1] !== i) (N = w ? Me(i) : i), (T[0] = w), (T[1] = i), (T[2] = N);
    else N = T[2];
    let L;
    if (T[3] !== N) (L = me(N)), (T[3] = N), (T[4] = L);
    else L = T[4];
    let W = L,
      s = Math.max(1, Math.floor(l)),
      B = Ai(),
      m = Se(Qoe),
      { structuredDiff: C } = CO(),
      [b] = _(pt),
      E = eo(),
      j = h || k || w ? null : Be(C, b, i, a, c, f ?? null, x, y, s, t, B, m),
      P;
    if (T[5] !== E || T[6] !== b)
      (P = () => {
        if (b.size === 0) {
          return;
        }
        return E.setTimeout(() => b.clear(), Te);
      }),
        (T[5] = E),
        (T[6] = b),
        (T[7] = P);
    else P = T[7];
    let K;
    if (T[8] !== j || T[9] !== E || T[10] !== b)
      (K = [j, E, b]), (T[8] = j), (T[9] = E), (T[10] = b), (T[11] = K);
    else K = T[11];
    if ((D(P, K), !j)) {
      if (!w && (i.lines.length > X || i.lines.reduce(gt, 0) > X * s)) {
        let p;
        if (T[12] !== t || T[13] !== W || T[14] !== s)
          (p = e(pe, { patch: W, dim: t, width: s })),
            (T[12] = t),
            (T[13] = W),
            (T[14] = s),
            (T[15] = p);
        else p = T[15];
        return p;
      }
      const p = w ? l - 1 : l;
      const A = w && i.lines.length > X;
      let M;
      if (T[16] !== t || T[17] !== W || T[18] !== p || T[19] !== A)
        (M = e(g, { children: e(Q, { patch: W, dim: t, width: p, asSpokenText: A }) })),
          (T[16] = t),
          (T[17] = W),
          (T[18] = p),
          (T[19] = A),
          (T[20] = M);
      else M = T[20];
      return M;
    }
    if (j.split) {
      let { gutterWidth: J, gutters: H, contents: z } = j;
      let p;
      if (T[21] !== J || T[22] !== H)
        (p = e(Uy, {
          fromLeftEdge: !0,
          flexShrink: 0,
          children: e(n, { dangerouslySetAnsi: { joined: H, width: J } }),
        })),
          (T[21] = J),
          (T[22] = H),
          (T[23] = p);
      else p = T[23];
      const A = s - J;
      let M;
      if (T[24] !== z || T[25] !== A)
        (M = e(n, { dangerouslySetAnsi: { joined: z, width: A } })),
          (T[24] = z),
          (T[25] = A),
          (T[26] = M);
      else M = T[26];
      let G;
      if (T[27] !== p || T[28] !== M)
        (G = r(g, { flexDirection: "row", children: [p, M] })),
          (T[27] = p),
          (T[28] = M),
          (T[29] = G);
      else G = T[29];
      return G;
    }
    let p;
    if (T[30] !== j.joined || T[31] !== s)
      (p = e(g, { children: e(n, { dangerouslySetAnsi: { joined: j.joined, width: s } }) })),
        (T[30] = j.joined),
        (T[31] = s),
        (T[32] = p);
    else p = T[32];
    return p;
  }),
  Ee = 12;
function pe(o) {
  let a = v(11),
    { patch: d, dim: i, width: t } = o,
    c = O(null),
    f;
  if (a[0] === R)
    (f = () => (c.current === null ? 0 : Math.floor(co(c.current).width))), (a[0] = f);
  else f = a[0];
  let l = Ko(f),
    u = l > 0 && l < Math.min(t, Ee),
    h;
  if (a[1] !== t) (h = e(g, { children: e(g, { ref: c, width: t }) })), (a[1] = t), (a[2] = h);
  else h = a[2];
  const x = u ? t : Math.min(l || t, t),
    y = !u;
  let S;
  if (a[3] !== i || a[4] !== d || a[5] !== x || a[6] !== y)
    (S = e(g, { children: e(Q, { patch: d, dim: i, width: x, inBlocks: y }) })),
      (a[3] = i),
      (a[4] = d),
      (a[5] = x),
      (a[6] = y),
      (a[7] = S);
  else S = a[7];
  let k;
  if (a[8] !== h || a[9] !== S)
    (k = r(g, { flexDirection: "column", children: [h, S] })), (a[8] = h), (a[9] = S), (a[10] = k);
  else k = a[10];
  return k;
}
function mSe({ hunks: o, dim: d, width: i, filePath: t, firstLine: c, fileContent: a }) {
  return idn(
    o.map((f, l) =>
      e(
        ee,
        {
          compact: !0,
          children: e(_Ae, {
            patch: f,
            dim: d,
            width: i,
            filePath: t,
            firstLine: c,
            fileContent: a,
          }),
        },
        `hunk-${l}`,
      ),
    ),
    (f) =>
      e(
        Uy,
        { fromLeftEdge: !0, children: e(n, { dimColor: !0, children: "..." }) },
        `ellipsis-${f}`,
      ),
  );
}
export { _Ae, mSe };
