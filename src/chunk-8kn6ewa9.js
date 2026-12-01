// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _6r } from "/$bunfs/root/chunk-53atcq13.js";
function Ypt(e, r) {
  return e
    .toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      ...(r?.includeYear && { year: "numeric" }),
      hour: "numeric",
      minute: "2-digit",
      timeZone: _6r(),
    })
    .replace(/,? at |, (?=\d{1,2}:)/, " ")
    .replace(/[ \u202f]([AP]M)/i, (o, t) => t.toLowerCase());
}
export { Ypt };
