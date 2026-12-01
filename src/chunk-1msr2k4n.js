// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fx } from "/$bunfs/root/chunk-jcvt2azr.js";
import { FB } from "/$bunfs/root/chunk-bnbk8hg2.js";
import { TKt } from "/$bunfs/root/chunk-ze726svc.js";
var n = "tengu_violin_fret";
async function SId() {
  try {
    return await Fx(n);
  } catch {
    return !1;
  }
}
async function wgi() {
  return TKt() && (await FB()) && (await SId());
}
export { SId, wgi };
