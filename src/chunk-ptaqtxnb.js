// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Oe } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { gB } from "/$bunfs/root/chunk-2rwddpb1.js";
import { Xxe } from "/$bunfs/root/chunk-2dbpyk6d.js";
function tjd(t, o, s) {
  let e = QBn(s);
  if (e.size === 0) return;
  t.dropRewound(Xxe, e),
    gB(
      o.removeByFilter(
        (n) => {
          let r = n.pollEvent?.replToolUseId;
          return r !== void 0 && e.has(r);
        },
        { reason: "rewound" },
      ),
      "a rewind removed the REPL call this event comes from",
    );
}
function QBn(t) {
  let o = new Set();
  for (let s of t) {
    if (s.type !== "assistant" || !Array.isArray(s.message.content)) continue;
    for (let e of s.message.content)
      if (Oe(e) && e.type === "tool_use" && typeof e.id === "string") o.add(e.id);
  }
  return o;
}
export { tjd, QBn };
