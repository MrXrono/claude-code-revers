// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { createHash as e } from "crypto";
function mLr() {
  return (
    e("sha256").update(`${B()} ${process.hrtime.bigint()}`).digest().readUInt32BE(0) / 4294967296
  );
}
export { mLr };
