// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kr } from "/$bunfs/root/chunk-j1694q4f.js";
import { CBl } from "/$bunfs/root/chunk-j78hbbk5.js";
import { LZn } from "/$bunfs/root/chunk-gxfgh1q1.js";
var n = [
  "PATH",
  "HOME",
  "USERPROFILE",
  "SystemRoot",
  "TMPDIR",
  "TEMP",
  "TMP",
  "LANG",
  "LC_ALL",
  "TERM",
  "NO_COLOR",
  "FORCE_COLOR",
  "USER_TYPE",
  "CLAUDE_CONFIG_DIR",
  ...CBl,
];
function USs(r) {
  let o = {};
  for (let t of n) {
    let e = r[t];
    if (e !== void 0) o[t] = e;
  }
  return { ...o, ...LZn() };
}
function KMd(r) {
  return Kr() === null ? r : { ...r, CLAUDE_CODE_DISABLE_FEATURE_FLAGS: "1" };
}
export { USs, KMd };
