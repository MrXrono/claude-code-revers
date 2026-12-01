// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SI } from "/$bunfs/root/chunk-8e8ebty4.js";
import { qe, Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
function o(n) {
  return Cp(qe(n, "."), " ");
}
function Hka(n) {
  return /^con(in|out)\$$/i.test(o(n));
}
var r = /[<>"|?*\\\x00-\x1f]/;
function Uid(n) {
  return n.split("/").some((t) => r.test(t));
}
function Ybt(n) {
  return n
    .split("/")
    .some((t) => t.includes(":") || t.endsWith(".") || t.endsWith(" ") || SI(o(t)) || Hka(t));
}
var e = /^[^.]{1,6}~\d+(\.[^.]{1,3})?$/;
function l9s(n) {
  return Cp(qe(n, ":"), ". ");
}
var i = /:|[. ](?:\/|$)/;
function Bid(n) {
  return i.test(n)
    ? [
        n
          .split("/")
          .map(l9s)
          .filter((t) => t !== "")
          .join("/"),
      ]
    : [];
}
function kqo(n) {
  return n.split("/").some((t) => e.test(l9s(t)));
}
export { Hka, Uid, Ybt, l9s, Bid, kqo };
