// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { M_, jTe } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { nsn } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { basename as l, dirname as t } from "path";
function yWo(e) {
  return `pr-${e}`;
}
function xCn(e) {
  return nsn(e);
}
function _Wo(e) {
  return [xCn(e)];
}
function FHe(e) {
  let r = jTe(e);
  return r === null ? null : { checkout: r, home: nsn(r) };
}
function u(e) {
  let r = /\d+$/.exec(e)?.[0];
  return r !== void 0 && e === yWo(Number(r));
}
function n(e, r) {
  for (let o = e; ; o = t(o)) {
    if (o === r || (u(l(o)) && jTe(o) !== null)) return !0;
    if (t(o) === o) return !1;
  }
}
function TXl(e) {
  let r = Zs(),
    o = r?.hookBased === !0 && u(r.worktreeName) ? (M_(r.worktreePath) ?? r.worktreePath) : null;
  return n(M_(e) ?? e, o) || n(e, o);
}
export { yWo, xCn, _Wo, FHe, TXl };
