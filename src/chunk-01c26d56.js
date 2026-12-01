// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { OE } from "/$bunfs/root/chunk-09sg9z2y.js";
import { fVe, pVe } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { U2e, A7e } from "/$bunfs/root/chunk-t4e3ct0t.js";
var LZe = 2000,
  _8 = "[line break] ";
function Zpt(t, e = 0) {
  let n = LZe + (t.startsWith(_8, e) ? _8.length : 0),
    c = t.slice(e, e + fVe);
  for (let o of c.matchAll(U2e)) {
    if (o.index >= n) break;
    n += o[0].length - 1;
  }
  if (t.length - e <= n) return { code: t.slice(e), truncatedChars: 0 };
  let i = t.slice(e, e + n + 10),
    r = OE(A7e(i, n));
  return { code: r, truncatedChars: t.length - e - r.length };
}
function APt(t) {
  return ` \u2026 [+${t} chars]`;
}
function $Vt(t) {
  return !t.startsWith(" ") && (Zpt(t, 1).truncatedChars > 0 || pVe.test(t));
}
function kvo(t) {
  return (
    t.length > LZe &&
    t
      .split(`
`)
      .some((e) => Zpt(e).truncatedChars > 0)
  );
}
export { LZe, _8, Zpt, APt, $Vt, kvo };
