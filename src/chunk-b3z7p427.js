// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bl, Ll, xI, ep, WU } from "/$bunfs/root/chunk-qg4qcnzv.js";
function QOt(r) {
  return r instanceof Error && "code" in r && r.code === "CLAUDEAI_BEARER_REJECTED";
}
function kxo(r) {
  if (r instanceof WU) return !0;
  if (QOt(r)) return !1;
  if (r instanceof xI && (r.status === 403 || r.status === 401))
    return r.code !== bl.ClientHttpAuthentication && r.code !== bl.ClientHttpForbidden;
  if (
    r instanceof Error &&
    !(r instanceof ep) &&
    !(r instanceof Ll) &&
    "code" in r &&
    (r.code === 403 || r.code === 401)
  )
    return !0;
  return !1;
}
export { QOt, kxo };
