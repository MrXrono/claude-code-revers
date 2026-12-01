// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, ce, I, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var iKn = "ReadCalls",
  i = 240000,
  GEs = 32,
  s = 32,
  d = f(() =>
    Ne({
      seen: T().int().min(0).optional(),
      life: o().max(64).optional(),
      hold_ms: T().int().min(0).max(i).optional(),
      told: I(o().max(64)).max(GEs).optional(),
      tool_use_ids: I(o().min(1).max(256)).max(s).optional(),
      tool_host_interface: ce().optional(),
    }),
  );
function eSl(e) {
  let l = { told: GEs, tool_use_ids: s },
    r = k(e)
      ? Object.entries(l).find(([n, t]) => {
          let a = Mr(e, n);
          return Array.isArray(a) && a.length > t;
        })
      : void 0;
  if (r !== void 0) {
    let [n, t] = r;
    throw new A(
      `ReadCalls: ${n} has more than ${t} entries`,
      "ReadCalls: a list has more entries than are taken",
    );
  }
  return d().parse(e);
}
export { iKn, GEs, eSl };
