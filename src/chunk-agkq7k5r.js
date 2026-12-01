// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { kT } from "/$bunfs/root/chunk-09sg9z2y.js";
import { PSo, TZa, EBe } from "/$bunfs/root/chunk-73jjxqs0.js";
import { _Re } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { yns } from "/$bunfs/root/chunk-789n3rpq.js";
var o = "\x1B[0m";
function r(e) {
  return Pe.level > 0 && e.includes(o) ? o + e.replace(/\r?\n/g, `${o}$&${o}`) + o : Pe.reset(e);
}
var s = Pe.blueBright,
  u = new Map(
    Object.entries({
      keyword: s,
      built_in: Pe.cyan,
      type: Pe.cyan.dim,
      literal: s,
      number: Pe.green,
      regexp: Pe.red,
      string: Pe.red,
      subst: r,
      symbol: r,
      class: s,
      function: Pe.yellow,
      title: r,
      "title.function": Pe.yellow,
      "title.class": s,
      params: r,
      comment: Pe.green,
      doctag: Pe.green,
      meta: Pe.grey,
      "meta-keyword": r,
      "meta-string": r,
      "meta.keyword": r,
      "meta.string": r,
      section: r,
      tag: Pe.grey,
      name: s,
      attr: Pe.cyan,
      attribute: r,
      variable: r,
      bullet: r,
      code: r,
      emphasis: Pe.italic,
      strong: Pe.bold,
      link: Pe.underline,
      quote: r,
      addition: Pe.green,
      deletion: Pe.red,
    }),
  ),
  f = new Map(Array.from(u, ([e, t]) => [e, t === s ? Pe.blue : t]));
function d(e, t) {
  let i = kT(e, "hljs-");
  for (;;) {
    let n = t.get(i);
    if (n) return n;
    let l = i.lastIndexOf(".");
    if (l < 0) return;
    i = i.slice(0, l);
  }
}
function S(e) {
  let t = [],
    i = [];
  h(e, t, i);
  let n = yns(i);
  if (n === i) return;
  t.forEach(({ siblings: l, at: g }, a) => {
    l[g] = n[a];
  });
}
function h(e, t, i) {
  e.children.forEach((n, l) => {
    if (typeof n === "string") t.push({ siblings: e.children, at: l }), i.push(n);
    else h(n, t, i);
  });
}
function y(e, t) {
  if (typeof e === "string") return e;
  let i = e.children.map((g) => y(g, t)).join(""),
    n = e.scope,
    l = n ? d(n, t) : void 0;
  return l ? l(i) : i;
}
function b(e, t) {
  let i = t?.language;
  if (!i || Pe.level === 0) return e;
  try {
    let n = EBe(i);
    if (!n) return e;
    let l = t?.work,
      a = (
        l
          ? TZa(l, (p) => p.highlight(e, { language: n, ignoreIllegals: !0 }))
          : PSo().highlight(e, { language: n, ignoreIllegals: !0 })
      ).tree;
    S(a);
    let m = t?.theme && _Re(t.theme) ? f : u;
    return a.children.map((p) => y(p, m)).join("");
  } catch {
    return e;
  }
}
function H(e) {
  return EBe(e) !== null;
}
var L = { highlight: b, supportsLanguage: H };
function Yoe() {
  return L;
}
export { Yoe };
