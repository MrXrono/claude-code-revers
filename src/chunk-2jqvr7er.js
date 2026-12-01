// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { RW } from "/$bunfs/root/chunk-dp4gr656.js";
import { FXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { zuo } from "/$bunfs/root/chunk-bsm28qf6.js";
import { cQo, uQo, _Ba, Mli, Qsn } from "/$bunfs/root/chunk-k6z046gp.js";
import { Zk } from "/$bunfs/root/chunk-jq8mffvc.js";
var k = new RegExp(`^<${RW}[ \\t>]`),
  S = `</${RW}>`,
  B = [
    "",
    `
`,
  ],
  x = /\sfrom-plugin\s*(?:=\s*(?:"[^"<>]*"|'[^'<>]*'|[^\s>]*))?/gi,
  v = /from-plugin/i;
function Ule(e, n) {
  if (typeof e === "string") return d(e, n === Zk ? "server" : "unknown");
  if (!Array.isArray(e)) return e;
  let t = P(e, uQo),
    r = e.find((o) => o.type === "text");
  return r !== void 0 && h(r.text) ? P(t, Mli) : t;
}
function SAl(e) {
  if (typeof e === "string") return _Ba(e);
  return Array.isArray(e) ? P(e, Mli) : e;
}
function P(e, n) {
  let t = e;
  for (let r of B) {
    let o = [],
      s = [],
      a = "";
    t.forEach((l, f) => {
      if (l.type === "text") {
        if (s.length > 0) a += r;
        o.push(a.length), s.push(f), (a += l.text);
      }
    });
    let i = n(a);
    if (i.length === 0) continue;
    let g = t.slice(),
      u = 0;
    s.forEach((l, f) => {
      let c = g[l],
        _ = o[f],
        C = o[f + 1] ?? 1 / 0;
      if (c.type !== "text") return;
      let p = [],
        m = 0;
      for (; u < i.length && i[u] < C; u++) {
        let E = i[u] - _;
        p.push(c.text.slice(m, E), "<\\"), (m = E + zuo(c.text, E));
      }
      if (p.length > 0) p.push(c.text.slice(m)), (g[l] = { ...c, text: p.join("") });
    }),
      (t = g);
  }
  return t;
}
function wAl(e) {
  return d(e, "peer");
}
function d(e, n) {
  let t = e.trimEnd(),
    r = t.length - S.length,
    o = h(e),
    s = o || n === "peer" ? Qsn : cQo;
  if (!(r > 0 && t.endsWith(S) && (o || (n !== "unknown" && k.test(e))))) return s(e);
  let i = A(e.slice(1, r));
  return v.test(O(i)) ? s(e) : `<${s(i)}${e.slice(r)}`;
}
function h(e) {
  return FXr.test(e);
}
function A(e) {
  let n = O(e);
  return n.replace(x, "") + e.slice(n.length);
}
function O(e) {
  let n = e.indexOf(">");
  return n < 0 ? e : e.slice(0, n);
}
export { Ule, SAl, wAl };
