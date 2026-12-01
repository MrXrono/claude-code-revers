// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { __, nH } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { FF } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
function c5(e) {
  let s = __(),
    o = !!e.isAutoModeAvailable && s;
  if (!o)
    t(
      `[auto-mode] canCycleToAuto=false: ctx.isAutoModeAvailable=${e.isAutoModeAvailable} isAutoModeGateEnabled=${s} reason=${nH()}`,
    );
  return o;
}
function GEo(e) {
  return !!e.isBypassPermissionsModeAvailable && !HR();
}
function fmt(e) {
  switch (e.mode) {
    case "default":
      return "acceptEdits";
    case "acceptEdits":
      return "plan";
    case "plan":
      if (GEo(e)) return "bypassPermissions";
      if (c5(e)) return "auto";
      return "default";
    case "bypassPermissions":
      if (c5(e)) return "auto";
      return "default";
    case "dontAsk":
      return "default";
    default:
      return "default";
  }
}
function eDi(e, s) {
  let o = fmt(e);
  return { nextMode: o, context: FF(e.mode, o, e, s) };
}
export { c5, GEo, fmt, eDi };
