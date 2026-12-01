// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wsi } from "/$bunfs/root/chunk-s6w0h16s.js";
function QCa(n) {
  return wsi(n) ? n : void 0;
}
function u5o(n, t) {
  let e = QCa(t);
  return e === void 0 || n.isIn(e) ? void 0 : e;
}
export { QCa, u5o };
