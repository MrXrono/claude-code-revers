// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We } from "/$bunfs/root/chunk-j1694q4f.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { uQ, jFt, xce } from "/$bunfs/root/chunk-wpzkgvee.js";
function Mml(e, r, o) {
  ao().bundledWorkflows.push({ source: "built-in", ...r, script: e, ...o });
}
function yqt() {
  if (uQ()) return [];
  let e = ao().bundledWorkflows,
    r = We() ? e.filter((o) => o.offeredToTenants) : e;
  if (jFt()) return r.filter((o) => !xce(o.name));
  return r;
}
export { Mml, yqt };
