// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { IRr, ZIt } from "/$bunfs/root/chunk-80fdvzwc.js";
function cCo(e, n) {
  return { targets: e.filter((t) => IRr(t, n)), outOfBandNote: ZIt(e, !0, n) };
}
async function uCo(e, n) {
  let t = await Promise.allSettled(e.map((o) => n(o.name))),
    r = 0;
  for (let o of t) if (o.status === "fulfilled" && o.value.client.type === "connected") r++;
  return { results: t, connected: r };
}
export { cCo, uCo };
