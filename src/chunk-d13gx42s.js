// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ofa, ZWo } from "/$bunfs/root/chunk-jxhzwy5w.js";
var o = "anthropic/shellDirectory",
  Xor = "anthropic/shellDirectoryHeld",
  LYa = "anthropic/shellDirectoryMayBeMade",
  HYa = "anthropic/cardDirectory",
  NYa = "anthropic/shellDirectoryMadeAgain";
function Jor(e, t) {
  return { ...e, _meta: { ...e._meta, [o]: t } };
}
function Qor(e, t) {
  return (
    t.length <= Ofa &&
    !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(t) &&
    t.startsWith(`${e}/`) &&
    t !== `${e}/.` &&
    ZWo(e, t.slice(e.length + 1)) !== void 0
  );
}
export { Xor, LYa, HYa, NYa, Jor, Qor };
