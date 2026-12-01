// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { KT } from "/$bunfs/root/chunk-jcvt2azr.js";
async function sZe(e, t, i, r = !0) {
  let a = t ?? (await KT(e, void 0, void 0, i));
  if (a.valid) return null;
  if (r) {
    let { sendOrgValidationRefusal: n } = await import("/$bunfs/root/chunk-s77pe4j1.js");
    await n(a);
  }
  return a;
}
function Ljd(e) {
  return e.reason === "org_verify_failed" || e.policyUnreadable === !0;
}
export { sZe, Ljd };
