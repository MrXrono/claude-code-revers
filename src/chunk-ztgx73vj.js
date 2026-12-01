// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
class r2n {
  scriptSha256ById = new Map();
}
function OTo(r, s, i) {
  let n = s.get(r2n).scriptSha256ById.get(r);
  if (n !== void 0) return n;
  let e = Object.values(i.all()).find(
    (t) =>
      t.type === "local_workflow" && t.workflowRunId === r && t.withholdScriptFromSdkEvents === !0,
  );
  if (e === void 0) return;
  return e.script === "" ? "" : Qe(e.script);
}
var WDi =
  "This workflow run hides its script, and this session has not loaded that script, so it cannot resume the run. Start a new run without resumeFromRunId.";
async function kml(r, s, i, n) {
  let e = OTo(r, s, i);
  if (e === "") return { kind: "refused", reason: WDi };
  if (e !== void 0) return { kind: "hidden", scriptSha256: e };
  let t = await n();
  if ("refusal" in t) return { kind: "refused", reason: t.refusal };
  if (t.hiddenScriptSha256 !== void 0)
    return {
      kind: "refused",
      reason:
        "This workflow run hides its script, and this process has no record of starting it, so it will not resume it. Start a new run without resumeFromRunId.",
    };
  if (t.hasUnreadLine === !0)
    return {
      kind: "refused",
      reason: `A line of the journal of workflow run ${r} cannot be read, so this session cannot tell whether the run hides its script and will not resume it. Start a new run without resumeFromRunId; it runs again the agents this run had finished.`,
    };
  return { kind: "shared" };
}
export { r2n, OTo, WDi, kml };
