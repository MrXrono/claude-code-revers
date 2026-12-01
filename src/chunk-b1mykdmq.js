// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { X$ } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var Yca = "no_reply_needed",
  PHe = `__${Yca}`,
  l = `mcp__${X$}${PHe}`,
  Xca = ["__message_coordinator", "__message_thread"];
function Jca(e) {
  return !Xca.some((r) => e.endsWith(r));
}
function OHe() {
  return new Set(
    (s.CLAUDE_CODE_TERMINAL_MCP_TOOLS || "")
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean),
  );
}
function BQn() {
  return OHe()
    .values()
    .some((e) => e.endsWith(PHe) && e !== l);
}
function YHt(e) {
  let r = OHe();
  if (r.size === 0) return !1;
  let _ = new Set();
  for (let n = e.length - 1; n >= 0; n--) {
    let o = L(e, n);
    if (o.type === "user") {
      if (o.isMeta) continue;
      let t = o.message.content;
      if (!Array.isArray(t)) return !1;
      let a = !1;
      for (let i of t)
        if (i.type === "tool_result") {
          if (((a = !0), !i.is_error)) _.add(i.tool_use_id);
        }
      if (!a) return !1;
    } else if (o.type === "assistant") {
      for (let t of o.message.content)
        if (t.type === "tool_use" && _.has(t.id) && r.has(t.name)) return !0;
    }
  }
  return !1;
}
export { Yca, PHe, Xca, Jca, OHe, BQn, YHt };
