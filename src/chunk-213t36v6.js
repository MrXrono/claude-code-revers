// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { kZe, AA, Sal } from "/$bunfs/root/chunk-f4dse1e0.js";
import { _Re } from "/$bunfs/root/chunk-pk7j2dq5.js";
var dGn = "\x1B]8;;",
  cGn = "\x07";
function TA(e, r, t) {
  let n = r === void 0 ? void 0 : ar(r),
    o = n === void 0 || tRi(e, n);
  if (
    !(
      (o && (t?.assumeSupport ?? !1) && process.stdout.isTTY === !0 && (kZe() ?? !0)) ||
      (t?.supportsHyperlinks ?? AA())
    )
  ) {
    let i = t?.shownUrlStart ?? "",
      s = (t?.mayWriteHyperlink ?? Sal(e)) ? `${dGn}${e}${cGn}${e}${dGn}${cGn}` : e;
    if (r !== void 0 && !o) return `${r}${i} (${s})`;
    return `${i}${s}`;
  }
  let p = ((t?.themeName ? _Re(t.themeName) : !1) ? Pe.blue : Pe.blueBright)(r ?? e);
  return `${dGn}${e}${cGn}${p}${dGn}${cGn}`;
}
function tRi(e, r) {
  return r === e || e === `http://${r}` || e === `https://${r}`;
}
export { dGn, cGn, TA, tRi };
