// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { Jt, ph, Ju, tM } from "/$bunfs/root/chunk-146dcaqz.js";
import { uue, byd, Vei, eO } from "/$bunfs/root/chunk-jcvt2azr.js";
import { B_ } from "/$bunfs/root/chunk-2y4qz8jq.js";
import { Hqr } from "/$bunfs/root/chunk-6n4d71ge.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
function ESa(r) {
  let t = byd.has(r) ? tM : (uue.get(r) ?? Vei.get(r));
  if (t === void 0) return [Jt, ph, Ju, tM];
  return t === Jt ? [Jt] : B_() ? [Jt, t] : [t, Jt];
}
function TSa() {
  return X("tengu_tidy_toast", { safe: !0 });
}
function wod(r, t) {
  if (t.mcpInfo === void 0 || !(Hqr(r) || (We() && eO(r.config)))) return;
  let o = t.mcpInfo.toolName;
  (t.mcpInfo = { ...t.mcpInfo, standsInForBuiltIn: !0 }),
    (t.hookMatcherFamilyNames = () => (We() && !TSa() ? [] : ESa(o)));
}
export { ESa, TSa, wod };
