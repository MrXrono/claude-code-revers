// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yl } from "/$bunfs/root/chunk-59ea3dz5.js";
var hbe = 31457280,
  lTn = 524288000,
  K0e = 16,
  fBr = /[^a-zA-Z0-9._-]/g,
  pBr = 200;
function z0t() {
  return yl() && S("tengu_send_file", !1);
}
var mBr = `could not be read, is not a regular file, or exceeds the ${hbe / 1048576} MiB transfer limit`,
  T4l = "this session cannot send files to other sessions on this machine",
  hBr = 1;
export { hbe, lTn, K0e, fBr, pBr, z0t, mBr, T4l, hBr };
