// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { C, No } from "/$bunfs/root/chunk-g9vxew3r.js";
var l = 256;
function rol(e) {
  let n = new Set(No(_e().seenSecurityWarnings));
  return e.filter((r) => r.seenKey === void 0 || !n.has(r.seenKey));
}
function sol(e, n) {
  if (e.length === 0) return;
  Ve((r) => {
    let t = No(r.seenSecurityWarnings),
      s = new Set(t),
      o = C(e).filter((a) => !s.has(a));
    if (o.length === 0) return r;
    return { ...r, seenSecurityWarnings: [...t, ...o].slice(-l) };
  }, n);
}
async function wur() {
  try {
    let [
      { getAllBaseTools: e },
      { collectPermissionRuleAdvisories: n },
      { loadAllPermissionRulesFromDisk: r },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-38t2hxj9.js"),
      import("/$bunfs/root/chunk-ays11d62.js"),
      import("/$bunfs/root/chunk-hdae3vkv.js"),
    ]);
    return C(n(r(), e).map((t) => t.line));
  } catch (e) {
    return (i(e), []);
  }
}
export { rol, sol, wur };
