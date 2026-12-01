// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
var o = null;
function Xcd(n) {
  o = n;
}
function IS() {
  return (
    s.CLAUDE_CODE_RESTRICT_PERSONAL_CONFIG === !0 || Le(o?.()?.CLAUDE_CODE_RESTRICT_PERSONAL_CONFIG)
  );
}
var t = 300;
function dtn() {
  let n = o?.(),
    e = (
      n === void 0 ? s.CLAUDE_CODE_PERSONAL_CONFIG_FIX : n.CLAUDE_CODE_PERSONAL_CONFIG_FIX
    )?.trim();
  if (e === void 0 || e === "" || e.length > t || /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(e)) return;
  return e;
}
function Jcd() {
  let n = o?.(),
    e = (n === void 0 ? s.CLAUDE_CODE_PERSONAL_HOOKS_OFF : n.CLAUDE_CODE_PERSONAL_HOOKS_OFF)
      ?.trim()
      .toLowerCase();
  switch (e) {
    case void 0:
    case "":
    case "none":
    case "0":
    case "false":
    case "no":
    case "off":
      return;
    case "retry":
    case "fix":
    case "launch":
      return e;
    default:
      return "host";
  }
}
export { Xcd, IS, dtn, Jcd };
