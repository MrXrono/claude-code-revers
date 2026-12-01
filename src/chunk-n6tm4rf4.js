// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function x() {
  return !1;
}
var t = fn(!1);
function _le() {
  return Se(t);
}
function tMd(r) {
  let { children: o } = r;
  return (Ke(), _(x), o);
}
function Hps(r) {
  let l = v(2),
    { children: o } = r,
    c;
  if (l[0] !== o)
    (c = e(t, {
      value: !0,
      children: e(g, { flexDirection: "column", paddingLeft: 1, children: o }),
    })),
      (l[0] = o),
      (l[1] = c);
  else c = l[1];
  return c;
}
function spt(r) {
  let { children: o, bold: l, color: c } = r;
  return _le() ? e(n, { children: o }) : e(n, { bold: l, color: c, children: o });
}
export { _le, tMd, Hps, spt };
