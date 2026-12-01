// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ad } from "/$bunfs/root/chunk-2dspr0xa.js";
import { sve } from "/$bunfs/root/chunk-x7z8903y.js";
import { Mo, dp } from "/$bunfs/root/chunk-n6wq2tta.js";
function K2s(o, e) {
  if (o.type !== "pending") return !1;
  let n = Mo(o.name);
  return !e.some((t) => dp(t, o.name, n));
}
async function V2s(o, e, n) {
  let { maxWaitMs: t, until: s } = n,
    i = (r) => r.clients.some((m) => e(m, r));
  if (!i(o())) return;
  let p = Date.now() + t;
  while (Date.now() < p) {
    await G(50);
    let r = o();
    if (s?.(r) || !i(r)) return;
  }
}
function bla(o) {
  return o.some($rt);
}
function $rt(o) {
  return "role" in o.config && o.config.role === "comms";
}
function yAn(o) {
  return o.mcpInfo?.role === "comms";
}
function Urt(o) {
  if (ad()) return o.filter((e) => !yAn(e));
  return o;
}
async function aXt(o) {
  if (!ad()) return;
  await V2s(o, (e, n) => K2s(e, n.tools) && !$rt(e), { maxWaitMs: sve });
}
export { K2s, V2s, bla, $rt, yAn, Urt, aXt };
