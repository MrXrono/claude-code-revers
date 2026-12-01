// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { b5o, Z3 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { iae } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Rue } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { VC } from "/$bunfs/root/chunk-t3j4zcrq.js";
var vOt = {
  mayAsk() {
    let t = Rue(),
      e = t === void 0 ? iae() : t;
    return VC() && b5o(s.ANTHROPIC_BASE_URL ?? e ?? "https://api.anthropic.com");
  },
  getHeaders() {
    return Z3();
  },
};
export { vOt };
