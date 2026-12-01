// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { sIe } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Esi } from "/$bunfs/root/chunk-b6qnje9k.js";
function t1() {
  let { forceLoginMethod: o, forceLoginGatewayUrl: e } = sIe();
  return o === "gateway" || e !== void 0;
}
function UEt(o) {
  return !s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST && (o === void 0 ? Esi() : o) === null && t1();
}
export { t1, UEt };
