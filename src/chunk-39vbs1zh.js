// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { abd } from "/$bunfs/root/chunk-pxm1nak9.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
var r = "(value set by your organization)";
function Hpt(e, t) {
  if (t !== "managed") return e;
  return { ...e, url: abd(e.url) ?? r, ...(e.headers && { headers: qn(e.headers, () => r) }) };
}
function o4e(e) {
  return e === "cached" ? "pending" : e;
}
export { Hpt, o4e };
