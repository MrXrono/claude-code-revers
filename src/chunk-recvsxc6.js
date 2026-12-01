// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ife, Os } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { L6 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var e = /\u2028|\u2029/g,
  o = "tengu_sober_inkwell";
function t() {
  return X(o, { safe: !0 });
}
function lAi(n) {
  return y(n).replace(e, (r) => (r === "\u2028" ? "\\u2028" : "\\u2029"));
}
function ere(n) {
  if (t()) return L6(y(n));
  return lAi(n);
}
function ZKt(n) {
  let r =
    ere(n) +
    `
`;
  Ife.frameBeingWritten = r;
  try {
    Os(r);
  } finally {
    Ife.frameBeingWritten = void 0;
  }
}
function dAi(n, r) {
  if (t()) return L6(y(n, null, r));
  return y(n, null, r);
}
export { lAi, ere, ZKt, dAi };
