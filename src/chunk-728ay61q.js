// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _i } from "/$bunfs/root/chunk-26kyw2j4.js";
import { hz, Hu } from "/$bunfs/root/chunk-c06abttg.js";
import { xvl } from "/$bunfs/root/chunk-0zfgvn16.js";
async function kyo(s, i) {
  using a = new DisposableStack();
  let t = new Map();
  for (let e of i) {
    if (e.type !== "http" && e.type !== "sse") continue;
    let r = Hu(s, e);
    if (!t.has(r)) t.set(r, e), a.use(xvl(r));
  }
  if ((await hz()) === _i) return { cleared: !1, reason: "credential_store_failed" };
  let c = import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpAuthModule(),
    o = { cleared: !0 };
  for (let e of t.values()) {
    let r = await c.revokeServerTokens(s, e);
    if (!r.cleared && (o.cleared || r.reason === "credential_store_failed")) o = r;
  }
  if (!o.cleared && o.reason === "credential_store_failed") return o;
  let n = await hz();
  if (n === _i || [...t.keys()].some((e) => !!n?.mcpOAuth?.[e]))
    return { cleared: !1, reason: "credential_store_failed" };
  return o;
}
export { kyo };
