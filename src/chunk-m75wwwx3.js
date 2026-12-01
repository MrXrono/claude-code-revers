// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var Zjr = "anthropic/chromeUploadFiles",
  t = "anthropic/chromeUploadMaxBytes",
  e8l = "anthropic/chromeUploadAutoModeOnly",
  n = "anthropic/chromeUploadCard",
  s = "sha256-v2",
  Xrt = "fileDigests";
function eWr(e) {
  return e?.[n] === s;
}
var Jrt = new Ue(() => ({}));
function tWr(e, r) {
  let o = e?.[t];
  return typeof o === "number" && Number.isInteger(o) && o > 0 ? Math.min(o, r) : r;
}
export { Zjr, e8l, Xrt, eWr, Jrt, tWr };
