// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { M, x, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { ke } from "/$bunfs/root/chunk-j1694q4f.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { T8, _5 } from "/$bunfs/root/chunk-rw8y43fb.js";
import { V6 } from "/$bunfs/root/chunk-dfhe0va7.js";
import { JUe } from "/$bunfs/root/chunk-4dtcgfvr.js";
var r = "anthropic/renderUnderSessionRules";
function f1d() {
  return { experimental: { [r]: { v: 1 } } };
}
var g = f(() => u({ experimental: u({ [r]: u({ v: x(1) }) }) }));
var a = f(() =>
  Ne({
    v: x(1),
    permissionContext: T8(),
    offersHandOff: M(),
    classifiesEveryCall: M(),
    grantsApply: M(),
  }),
);
function Yhi(n, i, t) {
  let e = _5(n) ? void 0 : a().safeParse(n).data;
  if (e === void 0 || i === void 0) return;
  let { mode: o, ...s } = e.permissionContext;
  if (
    !(
      o === "default" ||
      o === "dontAsk" ||
      o === "acceptEdits" ||
      (o === "auto" && e.offersHandOff)
    ) ||
    Object.values(s.alwaysAllowRules).some((l) => l.length > 0) ||
    s.strippedDangerousRules !== void 0 ||
    s.additionalWorkingDirectories.$map.length > 0 ||
    s.trustedNetworkDirectories !== void 0
  )
    return;
  return {
    offersHandOff: e.offersHandOff,
    classifiesEveryCall: e.classifiesEveryCall,
    toolPermissionContext: {
      ...JUe(V6(e.permissionContext, i, ke(), t)),
      ...(!e.grantsApply && { pollEventDeliveryGuard: !0 }),
    },
  };
}
export { f1d, Yhi };
