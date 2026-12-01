// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gza, FAt } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { nXn, wte, D0e, ghe, VWe } from "/$bunfs/root/chunk-nvvbxqtp.js";
import { $U } from "/$bunfs/root/chunk-ckc2m15q.js";
import { qU } from "/$bunfs/root/chunk-80fdvzwc.js";
import { QRe, S1r, CTn } from "/$bunfs/root/chunk-n78ecyxc.js";
import { zI } from "/$bunfs/root/chunk-g094wmcq.js";
function Yfr(t, d = QRe()) {
  let r = FAt(t);
  if (!r.some((e) => e.kind === "block" && e.id === d)) return { text: t, pastedContents: {} };
  let n = new Set();
  for (let [e, i] of r.entries())
    if (i.kind === "block" && i.id === d && i.body.length <= $U && wte(i.body) <= 2) n.add(e);
  for (;;) {
    let e = b(
      u(r, d, n, () => {
        return;
      }),
    );
    if (e.length === 0) break;
    for (let i of e) n.delete(i);
  }
  let o = u(r, d, n, (e, i) => ({ id: qU(t, i), type: "text", content: e }));
  return { text: o.text, pastedContents: o.entries };
}
function u(t, d, r, n) {
  let o = {},
    e = [],
    i = [],
    s = "";
  for (let [f, c] of t.entries()) {
    if (c.kind === "text") {
      s += c.text;
      continue;
    }
    if (c.id !== d) {
      s += c.raw;
      continue;
    }
    if (r.has(f)) {
      let m = CTn(c.body, o, S1r);
      if (m) {
        o[m.id] = m;
        let l = s.length + c.body.length - c.body.trimStart().length;
        i.push({ piece: f, from: l, to: l + m.content.length });
      }
      s += c.body;
      let p = t[f + 1];
      if (p !== void 0 && (p.kind === "block" || !gza(p.text)))
        s += `
`;
      continue;
    }
    let P = s.length,
      a = n(c.body, o);
    if (a) (o[a.id] = a), (s += D0e(a.id, wte(c.body)));
    e.push({ from: P, to: s.length });
  }
  return { text: s, entries: o, pills: e, shortPastes: i };
}
function b(t) {
  let d = VWe(t.entries),
    r = [],
    n = 0;
  for (let o of [...t.pills, void 0]) {
    let e = o?.from ?? t.text.length,
      i = nXn(t.text.slice(n, e), d);
    for (let s of t.shortPastes)
      if (s.from >= n && s.to <= e && !i.some((f) => f.from + n <= s.from && s.to <= f.to + n))
        r.push(s.piece);
    n = o?.to ?? n;
  }
  return r;
}
function oCi(t) {
  return zI() ? Yfr(t) : { text: t, pastedContents: {} };
}
var y = (t, d, r) => ({ ...t, display: d, pastedContents: r });
function Eee(t, d) {
  let r = Yfr(d),
    n = {};
  for (let o of Object.values(t.pastedContents)) {
    let e = r.text.includes(ghe(o.id));
    if (o.type === "image" && e) n[o.id] = o;
  }
  return y(t, r.text, { ...n, ...r.pastedContents });
}
export { Yfr, oCi, Eee };
