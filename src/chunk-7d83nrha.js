// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { edt, Ig, Ub, ZFe } from "/$bunfs/root/chunk-1qref4py.js";
import { bue } from "/$bunfs/root/chunk-bshgsv3r.js";
var o = 2000;
async function wyr(e) {
  if (e.pidSpace !== bue()) return !1;
  return (
    Ig(e.pid) ||
    (await edt(e.pid)) ||
    (e.procStart !== void 0
      ? (await Ub(e.pid, e.procStart)) === !1
      : ((await ZFe(e.pid)) ?? 0) > e.claimedAt + o)
  );
}
export { wyr };
