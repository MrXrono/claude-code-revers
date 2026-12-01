// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
function CZe(e) {
  if (pe()) {
    let s = new Date().toISOString();
    return e.flatMap((t) => (t.pollEvent?.displayRows ?? []).map((a) => ({ ...a, timestamp: s })));
  }
  return [];
}
export { CZe };
