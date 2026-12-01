// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Iv } from "/$bunfs/root/chunk-jcvt2azr.js";
import { zo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n, Rn } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { MM } from "/$bunfs/root/chunk-ceysz27r.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { F1 } from "/$bunfs/root/chunk-8b9xgh1a.js";
import { D, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function Q() {
  l("tengu_claude_md_includes_dialog_shown", {});
}
function Z(oe, ne) {
  return r(n, { dimColor: !0, wrap: "truncate-middle", children: ["  ", zo(oe.path)] }, ne);
}
function Rlr(C, i, d) {
  Iv(
    (t) => ({
      ...t,
      hasClaudeMdExternalIncludesApproved: C,
      hasClaudeMdExternalIncludesWarningShown: !0,
    }),
    d,
  ),
    l(
      C
        ? "tengu_claude_md_external_includes_dialog_accepted"
        : "tengu_claude_md_external_includes_dialog_declined",
      { source: p(i) },
    );
}
function xlr(C) {
  let o = v(47),
    { onDone: i, isStandaloneDialog: d, externalIncludes: t } = C,
    { storageV5: c } = Xe(),
    U;
  if (o[0] === R) (U = []), (o[0] = U);
  else U = o[0];
  D(Q, U);
  let W;
  if (o[1] !== t) (W = t ?? []), (o[1] = t), (o[2] = W);
  else W = o[2];
  let a = W,
    Y;
  if (o[3] !== a) (Y = a.length <= F1 ? a : a.slice(0, F1 - 2)), (o[3] = a), (o[4] = Y);
  else Y = o[4];
  let x = Y,
    _,
    w,
    E,
    y,
    k,
    u,
    S,
    b,
    A,
    m,
    g,
    M,
    j;
  if (o[5] !== a || o[6] !== t || o[7] !== d || o[8] !== i || o[9] !== x || o[10] !== c) {
    let K = a.slice(x.length);
    let h;
    if (o[24] !== i || o[25] !== c)
      (h = function s(X) {
        Rlr(X, "dialog", c), i();
      }),
        (o[24] = i),
        (o[25] = c),
        (o[26] = h);
    else h = o[26];
    let s = h;
    _ = MM;
    b = "Allow external CLAUDE.md file imports?";
    A = "warning";
    if (o[27] !== s)
      (m = { label: "No, disable external imports", run: () => s(!1) }), (o[27] = s), (o[28] = m);
    else m = o[28];
    if (o[29] !== s)
      (g = [{ label: "Yes, allow external imports", run: () => s(!0) }]), (o[29] = s), (o[30] = g);
    else g = o[30];
    M = !0;
    j = !d;
    w = "disable";
    E = d;
    y = !d;
    k = !d;
    if (o[31] === R)
      (u = e(n, {
        children:
          "This project's CLAUDE.md or .claude/rules imports files outside the current working directory. Never allow this for third-party repositories.",
      })),
        (o[31] = u);
    else u = o[31];
    S =
      t &&
      t.length > 0 &&
      r(ee, {
        compact: !0,
        children: [
          e(n, { dimColor: !0, children: "External imports:" }),
          x.map(Z),
          K.length > 0
            ? r(de, {
                children: [
                  r(n, {
                    dimColor: !0,
                    wrap: "truncate",
                    children: [
                      "  ",
                      "\u2026 +",
                      K.length,
                      " ",
                      P(K.length, "import"),
                      " not shown.",
                    ],
                  }),
                  r(n, {
                    dimColor: !0,
                    wrap: "truncate",
                    children: ["  ", "Yes covers those too, plus any this project adds later."],
                  }),
                ],
              })
            : null,
        ],
      });
    (o[5] = a),
      (o[6] = t),
      (o[7] = d),
      (o[8] = i),
      (o[9] = x),
      (o[10] = c),
      (o[11] = _),
      (o[12] = w),
      (o[13] = E),
      (o[14] = y),
      (o[15] = k),
      (o[16] = u),
      (o[17] = S),
      (o[18] = b),
      (o[19] = A),
      (o[20] = m),
      (o[21] = g),
      (o[22] = M),
      (o[23] = j);
  } else
    (_ = o[11]),
      (w = o[12]),
      (E = o[13]),
      (y = o[14]),
      (k = o[15]),
      (u = o[16]),
      (S = o[17]),
      (b = o[18]),
      (A = o[19]),
      (m = o[20]),
      (g = o[21]),
      (M = o[22]),
      (j = o[23]);
  let h;
  if (o[32] === R)
    (h = r(n, {
      dimColor: !0,
      children: [
        "Important: Only use Claude Code with files you trust. Accessing untrusted files may pose security risks",
        " ",
        e(Rn, { url: "https://code.claude.com/docs/en/security" }),
        " ",
      ],
    })),
      (o[32] = h);
  else h = o[32];
  let q;
  if (
    o[33] !== _ ||
    o[34] !== w ||
    o[35] !== E ||
    o[36] !== y ||
    o[37] !== k ||
    o[38] !== u ||
    o[39] !== S ||
    o[40] !== b ||
    o[41] !== A ||
    o[42] !== m ||
    o[43] !== g ||
    o[44] !== M ||
    o[45] !== j
  )
    (q = r(_, {
      title: b,
      color: A,
      no: m,
      answers: g,
      noFirst: M,
      declineTakesClick: j,
      escapeAction: w,
      exitOnCtrlCD: E,
      hideBorder: y,
      hideInputGuide: k,
      children: [u, S, h],
    })),
      (o[33] = _),
      (o[34] = w),
      (o[35] = E),
      (o[36] = y),
      (o[37] = k),
      (o[38] = u),
      (o[39] = S),
      (o[40] = b),
      (o[41] = A),
      (o[42] = m),
      (o[43] = g),
      (o[44] = M),
      (o[45] = j),
      (o[46] = q);
  else q = o[46];
  return q;
}
export { Rlr, xlr };
