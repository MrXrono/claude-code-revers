// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Uc } from "/$bunfs/root/chunk-472q6bep.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
function JDi(e) {
  let r = e.args !== void 0 ? `, args: ${y(e.args)}` : "";
  return `${Uc}({scriptPath: '${e.scriptPath}', resumeFromRunId: '${e.workflowRunId}'${r}})`;
}
function A_r(e) {
  return e.scriptPath !== void 0 && e.workflowRunId !== void 0
    ? `
<recovery>${pn(`Its finished agent calls are saved. Only if the user asks you to resume it, call: ${JDi(e)}`)}</recovery>`
    : "";
}
export { JDi, A_r };
