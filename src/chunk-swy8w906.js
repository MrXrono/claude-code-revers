// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Mro } from "/$bunfs/root/chunk-ttd9rb2s.js";
var $n = "Skill",
  IB = "skill__",
  K7s =
    "This list is shortened to save room: a description that ends in \u2026 is cut there. The skills themselves are not cut. When a request fits a skill's name or the shown part of its description, use the skill.",
  Iro = ["Base directory for this skill: ", 'This skill is served by MCP server "'],
  V7s = `${Iro[0]}none given on this line

`;
function K4o(e) {
  return typeof e === "string" && e.startsWith(V7s) ? e.slice(V7s.length) : e;
}
function Akt(e) {
  return IB + e.replaceAll(":", "__").replace(/[^a-zA-Z0-9_-]/g, "_");
}
function bcd(e) {
  let i = [
    ...(e.aliases ?? []),
    ...(e.shedAliases ?? []),
    ...(e.unqualifiedName != null ? [e.unqualifiedName] : []),
    ...Mro(e),
    ...(e.directoryListingName !== void 0 ? [e.directoryListingName] : []),
  ];
  return i.length ? i.map(Akt) : void 0;
}
export { $n, IB, K7s, Iro, V7s, K4o, Akt, bcd };
