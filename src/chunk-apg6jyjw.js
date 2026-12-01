// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Dw } from "/$bunfs/root/chunk-09sg9z2y.js";
import { stripVTControlCharacters as t } from "util";
function As(r) {
  return t(Dw(r)).replace(/(?![\t\n])[\p{Cc}\p{Cf}\u2028\u2029]/gu, "");
}
export { As };
