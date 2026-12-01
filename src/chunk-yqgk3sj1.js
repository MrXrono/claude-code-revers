// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ys } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { axe, jSt } from "/$bunfs/root/chunk-qtqktx6d.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
var e = 5000;
function Cbr(o) {
  return jSt(o) && o.submittedAsNobodysWord !== !0 && !(axe(o) && lt().isPromptFromUnnamedAgent);
}
async function Mhn(o) {
  return (
    await ue(
      ys().catch(() => null),
      e,
    ),
    X(o, { safe: !0 })
  );
}
export { Cbr, Mhn };
