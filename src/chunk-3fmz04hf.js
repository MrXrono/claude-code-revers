// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Act } from "/$bunfs/root/chunk-dp4gr656.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Wre, rRe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
function Uyr(r) {
  if (typeof r === "string") return [{ type: "text", text: r }];
  if (!Array.isArray(r)) return [];
  return r.filter((e) => e !== null && typeof e === "object" && !Array.isArray(e));
}
var p = new RegExp(`<(${Act.join("|")})>[\\s\\S]*?(?:</\\1>|$)`, "g");
function m(r) {
  return r.replace(p, "").trim();
}
function i(r) {
  return Uyr(r)
    .flatMap((e) => (e.type === "text" && typeof e.text === "string" ? [e.text] : []))
    .map(m)
    .filter((e) => e !== "");
}
function Byr(r, e) {
  let n = [],
    o = new Set();
  for (let t of r) {
    if (
      t.type === "attachment" &&
      typeof t.attachment === "object" &&
      t.attachment !== null &&
      rRe(t)
    ) {
      let s = t.attachment.type === "queued_command" ? t.attachment.prompt : "",
        a = it(t.attachment, "source_uuid");
      if (typeof a === "string") {
        if (o.has(a)) continue;
        o.add(a);
      }
      for (let u of i(s)) n.push(`[User]: ${ne(u, e.userTextChars)}`);
      continue;
    }
    if (t.type === "user" && t.message) {
      if (t.isCompactSummary) {
        for (let s of i(t.message.content))
          n.push(`[Summary of earlier conversation]: ${ne(s, e.userTextChars)}`);
        continue;
      }
      if (!Wre(t) || (typeof t.uuid === "string" && o.has(t.uuid))) continue;
      for (let s of i(t.message.content)) n.push(`[User]: ${ne(s, e.userTextChars)}`);
    } else if (t.type === "assistant" && t.message) {
      for (let s of Uyr(t.message.content))
        if (s.type === "text" && typeof s.text === "string")
          n.push(`[Assistant]: ${ne(s.text, e.assistantTextChars)}`);
        else if (s.type === "tool_use" && typeof s.name === "string") n.push(`[Tool: ${s.name}]`);
    }
  }
  return n;
}
export { Uyr, Byr };
