// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { CW } from "/$bunfs/root/chunk-dp4gr656.js";
import { yqn } from "/$bunfs/root/chunk-t19a9hv1.js";
import { w6e } from "/$bunfs/root/chunk-80fdvzwc.js";
function t(e) {
  if (!Array.isArray(e)) return yqn(e);
  return e.some((r) => yqn([r]));
}
function n4e(e) {
  if (t(e)) return "seeded-comment";
  return (Array.isArray(e) ? e.map(i) : [e]).some((n) => typeof n === "string" && w6e(n))
    ? "teammate-reply"
    : void 0;
}
function aCi(e) {
  return n4e(
    Array.isArray(e)
      ? e.map((r) =>
          typeof r === "object" && r !== null && "text" in r ? { ...r, text: o(r.text) } : r,
        )
      : o(e),
  );
}
function o(e) {
  return typeof e === "string" ? e.replaceAll(`<\\${CW}`, `<${CW}`) : e;
}
function i(e) {
  return typeof e === "object" && e !== null && "text" in e ? e.text : void 0;
}
export { n4e, aCi };
