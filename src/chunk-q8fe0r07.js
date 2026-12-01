// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { FPn, Oke, cm, yPe } from "/$bunfs/root/chunk-y5yhn7bn.js";
function Vq(e, o) {
  let r = o.restricted && FPn(e);
  return (r && !cm(e, o, r) && yPe(e, {}, r, { restricted: !0 }).behavior !== "allow") || Oke(e, o);
}
export { Vq };
