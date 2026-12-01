// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ac, P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { uu, Ot, rEt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { Yw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { ft } from "/$bunfs/root/chunk-gwq7054w.js";
import { Ae, rh } from "/$bunfs/root/chunk-66b6a81r.js";
import { Nc } from "/$bunfs/root/chunk-d5nfvkaf.js";
import { k_l, jwr, Wwr } from "/$bunfs/root/chunk-evpmf54a.js";
import { i2 } from "/$bunfs/root/chunk-d00s86y0.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { oe, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var pe = { claude: "briefLabelClaude", you: "briefLabelYou" },
  Z = "\u2502 ";
function y(t) {
  return Ya(t);
}
function PF(t, o, l = !1) {
  let s = Math.max(1, o),
    u = [];
  for (let m of t.split(`
`)) {
    if (m === "") {
      u.push("");
      continue;
    }
    for (let h of uu(m, s, { hard: !0, trim: !l }).split(`
`))
      u.push(...(ie(h) <= s ? [h] : rEt(h, s)));
  }
  return u;
}
function ue(t, o) {
  let l = ie(t);
  return l >= o ? t : t + Ac(" ", o - l);
}
function fe(t) {
  return `${jwr[t.who]} \u2192 ${Wwr[t.produces]}`;
}
function _(t, o, l, s) {
  return PF(y(t), o - Z.length, !0).map((u, m) =>
    r(
      n,
      {
        children: [
          e(n, { dimColor: !0, children: Z }),
          e(n, { dimColor: s, children: u === "" ? " " : u }),
        ],
      },
      `${l}${m}`,
    ),
  );
}
function Jdn(t, o) {
  return _(t.trim(), o, "msg", !1);
}
function W(t, o, l, s, u) {
  return r(
    n,
    {
      wrap: "truncate-end",
      children: [
        e(n, { bold: !0, children: o }),
        l !== null ? r(n, { dimColor: !0, children: [" (", l, ")"] }) : null,
        s !== null
          ? r(n, { dimColor: !0, children: ["  ", Ot(s, Math.max(1, u - ie(o) - 8))] })
          : null,
      ],
    },
    t,
  );
}
function ge(t) {
  return e(n, { children: " " }, t);
}
function xe(t, o, l, s) {
  let u = `${o + 1}. `,
    m = " ".repeat(u.length),
    h = s,
    c = [
      r(
        n,
        {
          wrap: "truncate-end",
          children: [
            e(n, { dimColor: !0, children: u }),
            e(n, { bold: !0, children: ue(Ot(y(t.title), h), h) }),
            "  ",
            e(n, { color: pe[t.who], children: jwr[t.who] }),
            r(n, { dimColor: !0, children: [" \u2192 ", Wwr[t.produces]] }),
          ],
        },
        `t${o}`,
      ),
    ];
  return (
    PF(y(t.description), l - u.length).forEach((a, i) =>
      c.push(r(n, { children: [m, a] }, `d${o}.${i}`)),
    ),
    PF(`from ${y(t.basis)}`, l - u.length).forEach((a, i) =>
      c.push(
        r(
          n,
          {
            dimColor: !0,
            children: [
              m,
              i === 0
                ? r(de, { children: [e(n, { italic: !0, children: "from" }), a.slice(4)] })
                : a,
            ],
          },
          `b${o}.${i}`,
        ),
      ),
    ),
    c
  );
}
function te(t, o, l) {
  let s = [],
    u = (c) => {
      if (s.length > 0) s.push(ge(`gap${s.length}`));
      s.push(c);
    };
  if (t.name !== void 0 || t.icon !== void 0 || t.color !== void 0) {
    let c = t.color !== void 0 ? k_l[t.color] : void 0,
      a = [
        ...(t.icon !== void 0 ? [["icon", t.icon]] : []),
        ...(t.color !== void 0 ? [["color", t.color]] : []),
      ],
      i = a.reduce((k, [b, p]) => k + 3 + b.length + 1 + ie(p), 0),
      d = Math.max(6, o - 22 - 7 - i);
    s.push(
      r(
        n,
        {
          wrap: "truncate-end",
          children: [
            e(n, { bold: !0, children: "Name, icon and color" }),
            "  ",
            t.name !== void 0
              ? r(de, {
                  children: [
                    e(n, { dimColor: !0, children: "name " }),
                    "\u201C",
                    Ot(y(t.name), d),
                    "\u201D",
                  ],
                })
              : null,
            a.map(([k, b], p) =>
              r(
                n,
                {
                  children: [
                    p > 0 || t.name !== void 0 ? e(n, { dimColor: !0, children: " \xB7 " }) : null,
                    r(n, { dimColor: !0, children: [k, " "] }),
                    e(n, { color: c, children: b }),
                  ],
                },
                k,
              ),
            ),
          ],
        },
        "card",
      ),
    );
  }
  if (t.summary !== void 0 && t.summary.trim() !== "") s.push(..._(t.summary.trim(), o, "sum", !0));
  let m = t.sessions ?? [];
  if (m.length > 0) {
    u(W("threads", "Threads", m.length, null, o));
    let c = Math.max(
      1,
      Math.min(
        Math.max(...m.map((a) => ie(y(a.title)))),
        o - 3 - Math.max(...m.map((a) => ie(fe(a)))) - 2,
      ),
    );
    m.forEach((a, i) => s.push(...xe(a, i, o, c)));
  }
  let h = t.routines ?? [];
  if (h.length > 0) {
    u(W("routines", "Scheduled tasks", h.length, "off until you turn one on", o));
    let c = (i) => `${y(i.cron_expression)} UTC`,
      a = Math.max(
        1,
        Math.min(
          Math.max(...h.map((i) => ie(y(i.name)))),
          o - 2 - Math.max(...h.map((i) => ie(c(i)))) - 2,
        ),
      );
    h.forEach((i, d) => {
      let k = c(i);
      if (
        (s.push(
          r(
            n,
            {
              wrap: "truncate-end",
              children: [
                e(n, { dimColor: !0, children: "\xB7 " }),
                e(n, { bold: !0, children: ue(Ot(y(i.name), a), a) }),
                "  ",
                e(n, { color: "permission", children: k }),
              ],
            },
            `r${d}`,
          ),
        ),
        i.description !== void 0 && i.description !== "")
      )
        PF(y(i.description), o - 2).forEach((b, p) =>
          s.push(r(n, { children: ["  ", b] }, `rd${d}.${p}`)),
        );
    });
  }
  if (t.instructions !== void 0 && t.instructions.trim() !== "")
    u(
      W(
        "instructions",
        "Project instructions",
        null,
        l.existingProject
          ? "replace the project\u2019s current ones when applied"
          : "set on the project on Yes",
        o,
      ),
    ),
      s.push(..._(t.instructions.trim(), o, "ins", !1));
  if (m.length + h.length > 0)
    u(
      W(
        "prompts",
        h.length === 0
          ? "Thread instructions"
          : m.length === 0
            ? "Scheduled task instructions"
            : "Thread and scheduled task instructions",
        null,
        h.length === 0
          ? "what each thread starts with"
          : m.length === 0
            ? "what each scheduled task starts with"
            : "what each one starts with",
        o,
      ),
    ),
      m.forEach((c, a) => {
        s.push(
          r(
            n,
            { dimColor: !0, wrap: "truncate-end", children: [a + 1, ". ", y(c.title)] },
            `pt${a}`,
          ),
        ),
          _(c.prompt.trim(), o - 3, `pp${a}.`, !0).forEach((i) =>
            s.push(r(n, { children: ["   ", i] }, `i${String(i.key)}`)),
          );
      }),
      h.forEach((c, a) => {
        s.push(
          r(n, { dimColor: !0, wrap: "truncate-end", children: ["\xB7 ", y(c.name)] }, `rt${a}`),
        ),
          _(c.prompt.trim(), o - 3, `rp${a}.`, !0).forEach((i) =>
            s.push(r(n, { children: ["   ", i] }, `i${String(i.key)}`)),
          );
      });
  if (t.evidence?.sessions_matched !== void 0)
    u(
      r(
        n,
        {
          dimColor: !0,
          wrap: "truncate-end",
          children: [
            "The draft counts ",
            t.evidence.sessions_matched,
            " of this folder\u2019s",
            " ",
            P(t.evidence.sessions_matched, "session"),
            " as this stream of work.",
          ],
        },
        "evidence",
      ),
    );
  return s;
}
var kcs = "Drafted by Claude from this session";
function I(t, o, l) {
  let s = t.sessions?.length ?? 0,
    u = t.routines?.length ?? 0,
    m = t.instructions !== void 0 && t.instructions.trim() !== "";
  return [
    `Brief  ${[s > 0 ? `${s} ${P(s, "thread")}` : null, u > 0 ? `${u} ${P(u, "scheduled task")}` : null, m ? "instructions" : null, s + u === 0 && !m ? "summary only" : null, `${(o / 1024).toFixed(1)} KB`].filter((c) => c !== null).join(" \xB7 ")}`,
    l === null ? "" : le(l, "show as text"),
  ]
    .filter((c) => c !== "")
    .join("  ");
}
function z(t, o) {
  return [Yw(t), le(o, "expand")].filter((l) => l !== "").join(" ");
}
function le(t, o) {
  return rh({ chord: t, action: o, parens: !0, format: { keyCase: "lower" } });
}
function O7a(t, o, l, s) {
  return Math.max(
    PF(I(t, o, l), s, !0).length,
    PF(I(t, o, null), s, !0).length + PF(z(Math.max(1, o), l), s, !0).length,
  );
}
function Qdn(t, o, l) {
  if (l === null) return Math.min(t.length, o);
  let s = 0,
    u = 0;
  for (let m of t) {
    if (((s += PF(i2(m), l, !0).length), s > o)) break;
    u++;
  }
  return u;
}
function lBn(t) {
  let d = v(61),
    {
      proposal: o,
      proposalBytes: l,
      existingProject: s,
      width: u,
      maxRows: m,
      marginTop: h,
      transcriptChord: c,
      screenReaderColumns: a,
      messageFrom: i,
    } = t,
    k;
  if (d[0] !== s || d[1] !== i || d[2] !== o || d[3] !== u)
    (k = i !== null ? Jdn(o.summary ?? "", u) : te(o, u, { existingProject: s })),
      (d[0] = s),
      (d[1] = i),
      (d[2] = o),
      (d[3] = u),
      (d[4] = k);
  else k = d[4];
  let b = k,
    p;
  if (d[5] !== m || d[6] !== b || d[7] !== a) {
    p = b.slice(0, Qdn(b, m, a));
    while (p.length < b.length && p.length > 1 && String(p.at(-1)?.key).startsWith("gap")) p.pop();
    (d[5] = m), (d[6] = b), (d[7] = a), (d[8] = p);
  } else p = d[8];
  let f = b.length - p.length;
  if (i !== null) {
    const C = a !== null ? 0 : h;
    const T = a !== null ? 0 : 1;
    let x;
    if (d[9] !== f)
      (x =
        f > 0
          ? r(n, {
              color: "warning",
              wrap: "truncate-end",
              children: [Yw(f), ". Make this terminal taller to read and send it."],
            })
          : null),
        (d[9] = f),
        (d[10] = x);
    else x = d[10];
    let w;
    if (d[11] !== i || d[12] !== a)
      (w =
        i === "drafted" ? r(n, { dimColor: !0, children: [a !== null ? "" : "  ", kcs] }) : null),
        (d[11] = i),
        (d[12] = a),
        (d[13] = w);
    else w = d[13];
    let S;
    if (d[14] !== p || d[15] !== C || d[16] !== T || d[17] !== x || d[18] !== w)
      (S = r(g, { flexDirection: "column", marginTop: C, paddingLeft: T, children: [p, x, w] })),
        (d[14] = p),
        (d[15] = C),
        (d[16] = T),
        (d[17] = x),
        (d[18] = w),
        (d[19] = S);
    else S = d[19];
    return S;
  }
  if (a !== null) {
    const C = f === 0 ? c : null;
    let T;
    if (d[20] !== o || d[21] !== l || d[22] !== C)
      (T = I(o, l, C)), (d[20] = o), (d[21] = l), (d[22] = C), (d[23] = T);
    else T = d[23];
    let x;
    if (d[24] !== T) (x = e(n, { children: T })), (d[24] = T), (d[25] = x);
    else x = d[25];
    let w;
    if (d[26] !== f || d[27] !== c)
      (w = f > 0 ? e(n, { children: z(f, c) }) : null), (d[26] = f), (d[27] = c), (d[28] = w);
    else w = d[28];
    let S;
    if (d[29] !== p || d[30] !== x || d[31] !== w)
      (S = r(ee, { compact: !0, children: [x, p, w] })),
        (d[29] = p),
        (d[30] = x),
        (d[31] = w),
        (d[32] = S);
    else S = d[32];
    return S;
  }
  let L = o.sessions?.length ?? 0,
    B = o.routines?.length ?? 0,
    ce = o.instructions !== void 0 && o.instructions.trim() !== "",
    C;
  if (d[33] === R) (C = e(n, { bold: !0, children: "Brief" })), (d[33] = C);
  else C = d[33];
  let T;
  if (d[34] !== L) (T = L > 0 ? `${L} ${P(L, "thread")}` : null), (d[34] = L), (d[35] = T);
  else T = d[35];
  let x;
  if (d[36] !== B) (x = B > 0 ? `${B} ${P(B, "scheduled task")}` : null), (d[36] = B), (d[37] = x);
  else x = d[37];
  const w = ce ? "instructions" : null,
    S = L + B === 0 && !ce ? "summary only" : null,
    J = l / 1024;
  let me;
  if (d[38] !== J) (me = J.toFixed(1)), (d[38] = J), (d[39] = me);
  else me = d[39];
  const Q = `${me} KB`;
  let U;
  if (d[40] !== T || d[41] !== x || d[42] !== w || d[43] !== S || d[44] !== Q)
    (U = r(ft, { children: [T, x, w, S, Q] })),
      (d[40] = T),
      (d[41] = x),
      (d[42] = w),
      (d[43] = S),
      (d[44] = Q),
      (d[45] = U);
  else U = d[45];
  let K;
  if (d[46] !== f || d[47] !== c)
    (K =
      f === 0
        ? r(de, {
            children: [
              "  ",
              e(Ae, { chord: c, action: "show as text", parens: !0, format: { keyCase: "lower" } }),
            ],
          })
        : null),
      (d[46] = f),
      (d[47] = c),
      (d[48] = K);
  else K = d[48];
  let N;
  if (d[49] !== U || d[50] !== K)
    (N = r(n, {
      wrap: "truncate-end",
      children: [C, r(n, { dimColor: !0, children: ["  ", U, K] })],
    })),
      (d[49] = U),
      (d[50] = K),
      (d[51] = N);
  else N = d[51];
  let Y;
  if (d[52] !== f)
    (Y = e(n, { wrap: "truncate-end", children: e(Nc, { count: f, expandable: !0 }) })),
      (d[52] = f),
      (d[53] = Y);
  else Y = d[53];
  let G;
  if (d[54] !== p || d[55] !== Y)
    (G = r(g, { flexDirection: "column", paddingLeft: 1, children: [p, Y] })),
      (d[54] = p),
      (d[55] = Y),
      (d[56] = G);
  else G = d[56];
  let he;
  if (d[57] !== h || d[58] !== N || d[59] !== G)
    (he = r(g, { flexDirection: "column", marginTop: h, children: [N, G] })),
      (d[57] = h),
      (d[58] = N),
      (d[59] = G),
      (d[60] = he);
  else he = d[60];
  return he;
}
export { PF, Jdn, kcs, O7a, Qdn, lBn };
