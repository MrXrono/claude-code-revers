// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vm, R1 } from "/$bunfs/root/chunk-xjthbgqx.js";
import { mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { ZA } from "/$bunfs/root/chunk-sbae8g7x.js";
function FG(r, o) {
  let e = R1(mh(r)?.code) ?? vm(r);
  return {
    transport: ZA(r),
    ...(e !== void 0 && { err_code: e }),
    elapsed_ms: Math.round(performance.now() - o),
  };
}
export { FG };
