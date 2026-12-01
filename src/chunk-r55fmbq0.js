// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import o from "path";
var xe = "Read",
  xIe = "allow_large",
  hns = 25000,
  OXe = new Set(["png", "jpg", "jpeg", "gif", "webp"]);
function vct(t) {
  let e = o.extname(t).toLowerCase().slice(1);
  return OXe.has(e) || e === "pdf";
}
export { xe, xIe, hns, OXe, vct };
