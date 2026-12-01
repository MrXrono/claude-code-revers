// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { td } from "/$bunfs/root/chunk-4c2bzs43.js";
import { e6t } from "/$bunfs/root/chunk-y6pskg5r.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { mj } from "/$bunfs/root/chunk-8saqnzyy.js";
import { go } from "/$bunfs/root/chunk-n6wq2tta.js";
function qpt(f, t, i, m) {
  let e = e6t(t);
  if (e === null || !mj(e) || t.some((n) => n !== e && n.name === e.name)) return;
  let c = go(td, m),
    r = f.filter((n) => mt(n, c)),
    o = r[0]?.mcpInfo;
  return r.length !== 1 ||
    (i !== void 0 && Object.hasOwn(i, c)) ||
    o?.serverName !== e.name ||
    o.toolName !== m ||
    o.scope !== e.config.scope ||
    o.serverType !== e.config.type ||
    o.hiddenFromModel === !0
    ? void 0
    : r[0];
}
export { qpt };
