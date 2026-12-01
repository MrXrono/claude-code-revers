// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { td } from "/$bunfs/root/chunk-4c2bzs43.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Pen } from "/$bunfs/root/chunk-zhskec17.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
var s = /^[a-zA-Z0-9_-]{1,64}$/;
function Ccr(i, n = td) {
  if (!("tools" in i) || i.tools === void 0) return [];
  if (!Array.isArray(i.tools))
    return (t("[bridge:meta-mcp] meta tools[] is not an array", { level: "warn" }), null);
  let e = [];
  for (let o of i.tools) {
    if (
      o === null ||
      typeof o !== "object" ||
      !("name" in o) ||
      typeof o.name !== "string" ||
      !s.test(o.name)
    )
      return (t("[bridge:meta-mcp] injected tools[] entry is malformed", { level: "warn" }), null);
    e.push({
      name: o.name,
      ...("permission_policy" in o &&
        typeof o.permission_policy === "string" && { permission_policy: o.permission_policy }),
    });
  }
  let { allow: l } = Pen({ [n]: { type: "http", tools: e } }),
    r = go(n, "");
  return l.map((o) => (o.startsWith(r) ? o.slice(r.length) : o));
}
export { Ccr };
