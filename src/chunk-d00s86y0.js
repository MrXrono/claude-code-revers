// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F_, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function i2(r) {
  if (typeof r === "string") return r;
  if (typeof r === "number") return String(r);
  if (!r) return "";
  if (Array.isArray(r)) return r.map(i2).join("");
  if (F_(r)) return i2(r.props.children);
  return "";
}
export { i2 };
