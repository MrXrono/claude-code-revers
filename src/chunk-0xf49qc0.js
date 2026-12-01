// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vt, nY } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { ZWt } from "/$bunfs/root/chunk-fec5znh0.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { xe, xIe, hns } from "/$bunfs/root/chunk-r55fmbq0.js";
var I1l = ` To read it anyway, up to what still fits in your context, call ${xe} again with ${xIe}: true \u2014 only if you genuinely need all of it or the user asked for the whole file.`,
  oZi = ` Even with ${xIe}, this is more than fits in the context you have left this turn (other large reads in the same turn share that room).`,
  M1l = ` ${xIe} is not available where this read runs; read it in parts with offset and limit.`,
  rZi = 128;
class g0e extends Error {
  tokenCount;
  maxTokens;
  constructor(e, t, r = "") {
    super(
      `File content (${e} tokens) exceeds maximum allowed tokens (${t}). Use offset and limit parameters to read specific portions of the file, or search for specific content instead of reading the whole file.${r}`,
    );
    this.tokenCount = e;
    this.maxTokens = t;
    this.name = "MaxFileReadTokenExceededError";
  }
}
var n = new WeakMap();
function X1s(e, t) {
  n.set(e, t);
}
function SNr(e) {
  return n.get(e);
}
function i() {
  let e = s.CLAUDE_CODE_FILE_READ_MAX_OUTPUT_TOKENS;
  if (e !== void 0 && e > 0) return e;
  return;
}
function rj() {
  let e = Eo();
  return (
    (e.defaultFileReadingLimits ??= { maxSizeBytes: ZWt, maxTokens: i() ?? hns }),
    e.defaultFileReadingLimits
  );
}
function $8t() {
  return Vt("tengu_tab_read_sep", !1);
}
function D1l() {
  return nY("tengu_tab_read_sep") !== void 0;
}
export { I1l, oZi, M1l, rZi, g0e, X1s, SNr, rj, $8t, D1l };
