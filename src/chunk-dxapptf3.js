// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { NAt, _an } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { HD } from "/$bunfs/root/chunk-bsm28qf6.js";
import { cQo } from "/$bunfs/root/chunk-k6z046gp.js";
import { Nzs, S6l, Ude } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { Ule } from "/$bunfs/root/chunk-2jqvr7er.js";
import { QRe, M7t, h9, g9 } from "/$bunfs/root/chunk-n78ecyxc.js";
import { nXn, qna, L2l, H2l, N2l, F2l } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { zI, Ven } from "/$bunfs/root/chunk-g094wmcq.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function rrl(n) {
  return S("tengu_ccr_external_event_record", !1) ? n : void 0;
}
var M = new RegExp(`[${HD.open}]\\\\?`, "gu");
function E(n) {
  return n.replace(M, "<");
}
function N(n, _, h) {
  let s = _.flat(),
    d = Ven(n),
    i = nXn(n, s, d),
    o = new Set(i.map((r) => n.slice(r.from, r.to))),
    p = (r) => {
      let l = d(r),
        m = l(0);
      for (let f of i) {
        if (m !== -1 && m < f.from) m = l(f.from);
        if (m === -1) return !1;
        if (m + r.length <= f.to) return !0;
      }
      return !1;
    };
  if (_.some((r) => !r.some((l) => o.has(l)) && !r.some(p)))
    a("sdk_pasted_content", "inline_paste_not_found");
  let g = QRe();
  return F2l(
    n,
    N2l(i, H2l(n, qna([...i, ...L2l(n, s, d)]), h)),
    (r) => ({ opener: NAt(g), body: h9(r), closer: _an(g) }),
    h9,
  );
}
function qKt(n, _, h) {
  let s = n ?? "",
    { texts: d, problem: i } = Nzs(_),
    o = S6l(h);
  if (i !== void 0) a("sdk_pasted_content", i);
  if (o.problem !== void 0) a("sdk_pasted_content", o.problem);
  if (d.length === 0 && o.texts.length === 0) return s;
  let p = zI();
  if (i === void 0 && o.problem === void 0)
    c("sdk_pasted_content", { tagged: p, ...(o.texts.length > 0 && { inline: !0 }) });
  if (d.length === 0 && !p) return s;
  let g = typeof s === "string" ? [] : s.flatMap((t) => (t.type === "text" ? [t.text] : [])),
    r = new Set(g.slice(0, -1).map((t) => E(t.trim()))),
    l,
    m = (t) => t === "" || (l ??= Ven(g.at(-1) ?? ""))(t)(0) !== -1,
    f = new Map(),
    k = (t) => {
      let e = f.get(t) ?? C([t, cQo(t), Ule(t)]);
      return (f.set(t, e), e);
    },
    y = (t) => C([t, Ude(t).trim()]).flatMap(k),
    A = o.texts
      .map((t) => t.trim())
      .filter((t) => t.length >= M7t && (!y(t).some((e) => r.has(E(e))) || y(t).some(m)))
      .map((t) =>
        C(
          [
            t,
            Ude(`x${t}`).slice(1).trim(),
            Ude(`${t}x`).slice(0, -1).trim(),
            Ude(t).trim(),
          ].flatMap(k),
        ).filter((e) => e.length >= M7t),
      ),
    w = (t) =>
      !p
        ? t
        : Array.isArray(h)
          ? N(
              t,
              A,
              o.texts.map((e) => e.trim()).filter((e) => e !== "" && e.length < M7t),
            )
          : h9(t),
    P = d
      .map((t) =>
        p
          ? g9(t)
          : `

${t}`,
      )
      .join("");
  if (typeof s === "string") return Ule(w(s) + P);
  let x = s.findLastIndex((t) => t.type === "text"),
    B = new Set(
      o.texts.flatMap((t) => {
        let e = t.trim();
        return y(e)
          .filter((I) => (e.startsWith(">") ? I.startsWith(">") : I.length >= M7t))
          .map(E);
      }),
    ),
    L = (t) => p && B.has(E(t.trim())),
    u = s.map((t, e) =>
      t.type !== "text"
        ? t
        : L(t.text)
          ? { ...t, text: g9(t.text.trim()) }
          : e === x
            ? { ...t, text: w(t.text) }
            : p
              ? { ...t, text: h9(t.text) }
              : t,
    ),
    T = u[x];
  return Ule(
    T?.type !== "text"
      ? P === ""
        ? u
        : [...u, { type: "text", text: P }]
      : [...u.slice(0, x), { ...T, text: T.text + P }, ...u.slice(x + 1)],
  );
}
var ofr = 30000;
export { ofr, rrl, qKt };
