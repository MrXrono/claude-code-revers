// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Ae } from "/$bunfs/root/chunk-66b6a81r.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { Yw, qie } from "/$bunfs/root/chunk-1fvrae1a.js";
import { sm } from "/$bunfs/root/chunk-6g3wxcd7.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { YH } from "/$bunfs/root/chunk-5x5qj6mf.js";
import { V0o, q9i } from "/$bunfs/root/chunk-80fdvzwc.js";
import { sg, Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { mSe } from "/$bunfs/root/chunk-q0dsbzz5.js";
import { RQe, k1n } from "/$bunfs/root/chunk-kpp4b33m.js";
import { Gcn } from "/$bunfs/root/chunk-tevctak3.js";
import { vI } from "/$bunfs/root/chunk-5deb82cn.js";
import { Nt } from "/$bunfs/root/chunk-mqdb1wcd.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var pe = 40,
  fe = 3,
  Y =
    "(another command ran in this repository at the same time; a change made by either may show under either result)",
  ge =
    "(a git step in this command can move the working tree, so these may be its changes, not edits)",
  Z = null;
function B({ diff: t, verbose: s, style: o, treeMoved: d }) {
  let { columns: h } = Ke();
  if (t.skipped || ((t.unavailable || t.shared) && t.files.length === 0))
    return e(Nt, {
      children: t.skipped
        ? "(file diff skipped for this git command)"
        : t.unavailable
          ? t.moreFiles > 0
            ? t.shared
              ? `(file diff unavailable for this command; ${N(t.moreFiles)} changed in this repository while it ran, by it or by other commands)`
              : `(file diff unavailable for this command; ${N(t.moreFiles)} changed)`
            : "(file diff unavailable for this command)"
          : Y,
    });
  Z ??= t;
  let a =
      s || Z === t
        ? "(files that changed while this command ran, by the command or by another process; a convenience view, not a review or audit of the command)"
        : null,
    c = t.shared ? Y : null,
    P = (t.changedFiles ?? [])
      .filter((i) => !t.files.some((f) => f.filePath === i))
      .slice(0, s ? void 0 : fe),
    M = (o === "condensed" || d) && !s;
  return r(ee, {
    compact: !0,
    children: [
      t.files.map((i) => {
        let f = i.hunks.flatMap((u) => u.lines),
          D = i.created ? "Created" : i.deleted ? "Deleted" : "Updated",
          { hunks: m, hiddenLines: g } = s ? { hunks: i.hunks, hiddenLines: 0 } : be(i.hunks, pe);
        return e(
          no,
          {
            children: r(ee, {
              compact: !0,
              children: [
                r(n, {
                  children: [
                    D,
                    " ",
                    e(n, { bold: !0, children: s ? i.filePath : jr(i.filePath) }),
                    " ",
                    e(vI, {
                      added: U(f, (u) => u.startsWith("+")),
                      removed: U(f, (u) => u.startsWith("-")),
                    }),
                  ],
                }),
                M
                  ? null
                  : e(mSe, {
                      hunks: m,
                      dim: !1,
                      width: h - 12,
                      filePath: i.filePath,
                      firstLine: null,
                    }),
                M ? null : e(Nc, { count: g, expandable: !0 }),
              ],
            }),
          },
          i.filePath,
        );
      }),
      t.moreFiles > 0
        ? e(no, {
            children: r(ee, {
              compact: !0,
              children: [
                r(n, {
                  dimColor: !0,
                  children: [
                    t.files.length > 0
                      ? `${Yw(t.moreFiles, "file")} changed`
                      : `${N(t.moreFiles)} changed (binary, mode only or too large to show)`,
                    t.unavailable ? " (part of the diff is unavailable)" : "",
                  ],
                }),
                P.map((i) => e(sm, { filePath: i, children: s ? i : jr(i) }, i)),
                e(n, { dimColor: !0, children: P.length > 0 && qie(t.moreFiles - P.length) }),
              ],
            }),
          })
        : null,
      d ? r(Nt, { children: [ge, s ? null : r(de, { children: [" ", e(sg, {})] })] }) : null,
      c ? e(Nt, { children: c }) : null,
      a ? e(Nt, { children: a }) : null,
    ],
  });
}
function N(t) {
  return `${t} ${t === 1 ? "file" : "files"}`;
}
function be(t, s) {
  let o = [],
    d = 0,
    h = 0;
  for (let a of t) {
    let c = s - d;
    if (c <= 0) h += a.lines.length;
    else if (a.lines.length <= c) o.push(a), (d += a.lines.length);
    else o.push({ ...a, lines: a.lines.slice(0, c) }), (h += a.lines.length - c), (d = s);
  }
  return { hunks: o, hiddenLines: h };
}
function Pe(Q) {
  return r(
    Nt,
    {
      settled: !0,
      children: ["[Image sent to Claude:", " ", e(sm, { filePath: Q, children: jr(Q) }), "]"],
    },
    Q,
  );
}
function te(t) {
  if (!t.match(/<sandbox_violations>([\s\S]*?)<\/sandbox_violations>/)) return { cleanedStderr: t };
  return { cleanedStderr: Gcn(t).trim() };
}
function ne(t) {
  let s = t.match(V0o);
  if (!s) return { cleanedStderr: t, cwdResetWarning: null };
  let o = s[1] ?? null;
  return { cleanedStderr: t.replace(V0o, "").trim(), cwdResetWarning: o };
}
function Bcn(t) {
  let l = v(62),
    { content: s, verbose: o, timeoutMs: d, style: h, command: a } = t,
    {
      stdout: c,
      stderr: P,
      isImage: M,
      returnCodeInterpretation: i,
      noOutputExpected: f,
      backgroundTaskId: D,
      bashEditDiff: m,
      persistedOutputPath: g,
      persistedOutputSize: u,
      viewedImagePaths: W,
    } = s,
    p = c === void 0 ? "" : c,
    G = P === void 0 ? "" : P,
    ue;
  if (l[0] !== W) (ue = W === void 0 ? [] : W), (l[0] = W), (l[1] = ue);
  else ue = l[1];
  let b = ue,
    ce;
  if (l[2] !== m || l[3] !== a)
    (ce = m !== void 0 && a !== void 0 && q9i(a)), (l[2] = m), (l[3] = a), (l[4] = ce);
  else ce = l[4];
  let J = ce,
    F,
    k,
    T,
    _,
    K,
    C,
    L,
    O,
    E;
  if (
    l[5] !== M ||
    l[6] !== g ||
    l[7] !== u ||
    l[8] !== G ||
    l[9] !== p ||
    l[10] !== o ||
    l[11] !== b
  ) {
    K = to;
    lt: {
      let { cleanedStderr: Me } = te(G);
      ({ cleanedStderr: T, cwdResetWarning: k } = ne(Me));
      let S;
      if (l[21] !== b) (S = b.map(Pe)), (l[21] = b), (l[22] = S);
      else S = l[22];
      E = S;
      if (M) {
        let w;
        if (l[23] === R)
          (w = e(Nt, { oneRow: !0, children: "[Image sent to Claude]" })), (l[23] = w);
        else w = l[23];
        let y;
        if (l[24] !== E) (y = r(ee, { compact: !0, children: [w, E] })), (l[24] = E), (l[25] = y);
        else y = l[25];
        K = y;
        break lt;
      }
      F = ee;
      C = !0;
      if (l[26] !== p || l[27] !== o)
        (L = p !== "" ? e(YH, { content: p, verbose: o }) : null),
          (l[26] = p),
          (l[27] = o),
          (l[28] = L);
      else L = l[28];
      if (l[29] !== g || l[30] !== u || l[31] !== o)
        (O = o && g ? e(k1n, { path: g, size: u }) : null),
          (l[29] = g),
          (l[30] = u),
          (l[31] = o),
          (l[32] = O);
      else O = l[32];
      _ = T.trim() !== "" ? e(YH, { content: T, verbose: o, isError: !0 }) : null;
    }
    (l[5] = M),
      (l[6] = g),
      (l[7] = u),
      (l[8] = G),
      (l[9] = p),
      (l[10] = o),
      (l[11] = b),
      (l[12] = F),
      (l[13] = k),
      (l[14] = T),
      (l[15] = _),
      (l[16] = K),
      (l[17] = C),
      (l[18] = L),
      (l[19] = O),
      (l[20] = E);
  } else
    (F = l[12]),
      (k = l[13]),
      (T = l[14]),
      (_ = l[15]),
      (K = l[16]),
      (C = l[17]),
      (L = l[18]),
      (O = l[19]),
      (E = l[20]);
  if (K !== to) return K;
  let S;
  if (l[33] !== k) (S = k ? e(Nt, { children: k }) : null), (l[33] = k), (l[34] = S);
  else S = l[34];
  let w;
  if (l[35] !== m || l[36] !== h || l[37] !== J || l[38] !== o)
    (w = m ? e(B, { diff: m, verbose: o, style: h, treeMoved: J }) : null),
      (l[35] = m),
      (l[36] = h),
      (l[37] = J),
      (l[38] = o),
      (l[39] = w);
  else w = l[39];
  let y;
  if (
    l[40] !== D ||
    l[41] !== m ||
    l[42] !== k ||
    l[43] !== f ||
    l[44] !== i ||
    l[45] !== T ||
    l[46] !== p ||
    l[47] !== b.length
  )
    (y =
      D || (p === "" && T.trim() === "" && !k && !m && (b.length === 0 || i))
        ? e(Nt, {
            oneRow: !0,
            children: D
              ? r(de, {
                  children: [
                    "Running in the background",
                    " ",
                    e(Ae, { chord: "down", action: "manage", parens: !0 }),
                  ],
                })
              : i || (f ? "Done" : "(No output)"),
          })
        : null),
      (l[40] = D),
      (l[41] = m),
      (l[42] = k),
      (l[43] = f),
      (l[44] = i),
      (l[45] = T),
      (l[46] = p),
      (l[47] = b.length),
      (l[48] = y);
  else y = l[48];
  let H;
  if (l[49] !== d)
    (H = d && e(no, { children: e(RQe, { timeoutMs: d }) })), (l[49] = d), (l[50] = H);
  else H = l[50];
  let he;
  if (
    l[51] !== F ||
    l[52] !== _ ||
    l[53] !== S ||
    l[54] !== w ||
    l[55] !== y ||
    l[56] !== H ||
    l[57] !== C ||
    l[58] !== L ||
    l[59] !== O ||
    l[60] !== E
  )
    (he = r(F, { compact: C, children: [L, O, _, S, w, y, E, H] })),
      (l[51] = F),
      (l[52] = _),
      (l[53] = S),
      (l[54] = w),
      (l[55] = y),
      (l[56] = H),
      (l[57] = C),
      (l[58] = L),
      (l[59] = O),
      (l[60] = E),
      (l[61] = he);
  else he = l[61];
  return he;
}
export { Bcn };
