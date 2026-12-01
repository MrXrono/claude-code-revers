// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
var wSa = { delete_asset: "ask", delete_artifact: "ask", read_shared_artifact: "ask", ...{} },
  q3s = { read_shared_artifact: "blocked" },
  pod = { ...q3s, delete_asset: "blocked" };
function mod(e) {
  return { ...e, ...Hs(wSa, (t, s) => e?.[s] === "blocked"), ...q3s };
}
export { wSa, q3s, pod, mod };
