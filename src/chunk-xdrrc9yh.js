// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vbn } from "/$bunfs/root/chunk-hgve582x.js";
import { yE } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { sS } from "/$bunfs/root/chunk-j0gnzk0e.js";
var UTo = "tengu_fancy_truffle";
function Uml(t, n) {
  return n === null || n.trim() === t.trim() ? void 0 : { sent: n, typed: t };
}
function pLi(t, n) {
  return t && { sent: n(t.sent), typed: n(t.typed) };
}
function Bml(t) {
  return { sent: yE(t.sent).text, typed: yE(t.typed).text };
}
function U_r(t, n) {
  return t === n.sent ? n.typed : "";
}
function jml(t, n) {
  let e = sS(t);
  return e !== null && sS(U_r(t, n))?.commandName !== e.commandName;
}
function Wml(t, n) {
  for (let e of t) if (e.type === "user") e[Vbn] = n;
}
export { UTo, Uml, pLi, Bml, U_r, jml, Wml };
