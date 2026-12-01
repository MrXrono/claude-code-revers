// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Yve } from "/$bunfs/root/chunk-1qref4py.js";
var kDi = "CLAUDE_CODE_RELAUNCH_BYPASS_SWITCH";
async function nml(e) {
  if (e?.isBypassPermissionsModeAvailable === !1 && !e.isBypassHeldForAutoSwitch) return {};
  let i = e?.isBypassHeldForAutoSwitch ? await Yve(process.pid) : void 0;
  return { [kDi]: i === void 0 ? "seen" : `held:${process.pid}:${i}` };
}
async function oml() {
  let e = s.CLAUDE_CODE_RELAUNCH_BYPASS_SWITCH;
  if ((s.unset("CLAUDE_CODE_RELAUNCH_BYPASS_SWITCH"), !e)) return;
  let i = /^held:(\d{1,10}):(.{1,64})$/.exec(e),
    n = Number(i?.[1]);
  if (i === null || (n !== process.pid && n !== process.ppid)) return "seen";
  return (await Yve(n)) === i[2] ? "held" : "seen";
}
export { kDi, nml, oml };
