// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { yc } from "/$bunfs/root/chunk-02mj1kr1.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
function YMi() {
  return X("bot_protected_tengu_virtual_quilt", { safe: !0 });
}
function Cpl(t) {
  if (!YMi()) return {};
  return {
    isDisplayOnly: !0,
    metaMessages: [
      `<system-reminder>
The output of /list-agents was shown to the user and not to you.${tn(t, yc) ? ` To see what it lists, call ${yc}.` : ""}
</system-reminder>`,
    ],
  };
}
export { YMi, Cpl };
