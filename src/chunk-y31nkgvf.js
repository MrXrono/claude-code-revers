// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { om, fee } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Xy } from "/$bunfs/root/chunk-v2370tgk.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { A3 } from "/$bunfs/root/chunk-emxvxqz4.js";
import { uQ, xce } from "/$bunfs/root/chunk-wpzkgvee.js";
function WPt(o) {
  return i() && !xce(A3) && (o === void 0 || l(o));
}
function i() {
  if (!Xy()) return !1;
  if (uQ() || om()) return !1;
  if (s.CLAUDE_CODE_ENTRYPOINT === "local-agent") return !1;
  let o = xt().skillOverrides?.[A3];
  if (o === "off" || o === "user-invocable-only") return !1;
  let e = fee();
  if (e !== void 0 && !e.includes(A3)) return !1;
  return !0;
}
function l(o) {
  return o.some((e) => mt(e, $n));
}
export { WPt };
