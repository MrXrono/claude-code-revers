// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { wWt, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Yw } from "/$bunfs/root/chunk-1fvrae1a.js";
import { aS } from "/$bunfs/root/chunk-st47dq5q.js";
import { K2, UYt } from "/$bunfs/root/chunk-2ve8w7yg.js";
function p() {
  let t = aS("app:toggleTranscript", "Global", "ctrl+o");
  return Pe.dim(`(${t} to expand)`);
}
var l = 3,
  u = 10;
function d(t) {
  return (K2() ? UYt(t) : t).split(`
`);
}
function g(t, s) {
  let r = d(t),
    n = [];
  for (let e of r) {
    let a = ie(e);
    if (a <= s) n.push(e.trimEnd());
    else {
      let m = 0;
      while (m < a) {
        let c = wWt(e, m, m + s);
        n.push(c.trimEnd()), (m += s);
      }
    }
  }
  let o = n.length - l;
  if (o === 1)
    return {
      aboveTheFold: n
        .slice(0, l + 1)
        .join(`
`)
        .trimEnd(),
      remainingLines: 0,
    };
  return {
    aboveTheFold: n
      .slice(0, l)
      .join(`
`)
      .trimEnd(),
    remainingLines: Math.max(0, o),
  };
}
function gXi(t, s, r = !1) {
  let n = t.trimEnd();
  if (!n) return "";
  let o = Math.max(s - u, 10),
    e = l * o * 4,
    a = n.length > e,
    m = a ? n.slice(0, e) : n,
    { aboveTheFold: c, remainingLines: i } = g(m, o),
    f = i;
  if (a) {
    let h = Math.max(
      It(
        n,
        `
`,
      ) + 1,
      Math.ceil(ar(n).length / o),
    );
    f = Math.max(1, i, h - l);
  }
  return [c, f > 0 ? Pe.dim(Yw(f) + (r ? "" : ` ${p()}`)) : ""].filter(Boolean).join(`
`);
}
function xq(t, s) {
  if (typeof t !== "string") return !1;
  let r = t.trimEnd(),
    n = 0,
    o = 0;
  for (let i = 0; i <= l; i++) {
    if (
      ((n = r.indexOf(
        `
`,
        n,
      )),
      n === -1)
    )
      break;
    o++, n++;
  }
  if (n !== -1 && n < r.length) return !0;
  if (s === void 0) return !1;
  let e = Math.max(s - u, 10),
    a = l + 1,
    m = l * e * 4;
  if (r.length > m) return !0;
  if (o === 0 && !K2()) {
    let i = a * e;
    if (r.length <= i) return !1;
    return ie(r) > i;
  }
  let c = 0;
  for (let i of d(r)) if (((c += Math.max(1, Math.ceil(ie(i) / e))), c > a)) return !0;
  return !1;
}
export { gXi, xq };
