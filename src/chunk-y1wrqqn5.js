// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ux } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { vy } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ss } from "/$bunfs/root/chunk-b2bdezrg.js";
function bpn(s) {
  return (
    s.type === "assistant" &&
    s.message.model !== Ss &&
    s.isMeta !== !0 &&
    s.isVirtual !== !0 &&
    !Ux(s)
  );
}
function whr(s, t) {
  let e = s.supersedesUuids;
  if (e === void 0 || e.length === 0) return !1;
  if (e.includes(t.uuid)) return !0;
  return vy([t]).some((i) => e.includes(i.uuid));
}
export { bpn, whr };
