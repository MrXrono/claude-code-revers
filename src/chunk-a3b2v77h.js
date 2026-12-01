// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jOe } from "/$bunfs/root/chunk-1cw4jz9j.js";
function Nbn() {
  let e = new Map();
  return (r) => {
    let u = e.get(r);
    if (u) return u;
    let t = jOe();
    return (e.set(r, t), t);
  };
}
var k8n = Nbn();
export { Nbn, k8n };
