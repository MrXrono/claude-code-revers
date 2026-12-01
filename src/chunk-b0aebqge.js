// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ca } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Bt, st } from "/$bunfs/root/chunk-1qref4py.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function KTr(r, i) {
  let s = r.sameTurnErroredToolUseIds;
  if (s === void 0 || s.size === 0) return null;
  let o = new Map();
  for (let t of r.sameTurnToolUses ?? [])
    for (let e of t.message.content) {
      if (e.type !== "tool_use" || (e.name !== st && e.name !== Bt) || !k(e.input)) continue;
      let a = e.input.file_path ?? e.input.path ?? e.input.file,
        n = typeof a === "string" ? Ca(a) : null;
      if (n === null || !i.includes(n)) continue;
      if (s.has(e.id)) o.set(n, !0);
      else if (e.name === Bt) o.set(n, !1);
    }
  return i.find((t) => o.get(t) === !0) ?? null;
}
export { KTr };
