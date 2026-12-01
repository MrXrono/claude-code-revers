// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { P8, a6e } from "/$bunfs/root/chunk-n4n7f22f.js";
import { Gx, xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var RWi = "anthropic/workingToken",
  Rht = new Ue(() => ({ noLongerLive: new Set() }));
function gTl(i, s) {
  if (s.name !== xs || !K()) return;
  let d = i.call;
  i.call = async (n, e, r, a, l, t) => {
    let f = Rht.peek(e.session),
      p = i.mcpInfo?.toolName ?? "";
    await f?.textTakenBack?.(p, n, e.toolUseId, e.agentId);
    let o =
      a6e(P8.peek(e.session)?.host, s)?.serverId === Gx ? await f?.savesSettled?.(p, n) : void 0;
    if (o === void 0) return d(n, e, r, a, l, t);
    let { signal: m } = e.abortController,
      u = m.aborted,
      c = !1;
    try {
      let k = await d(
        n,
        e,
        r && (async (...v) => (await o.asking(), r(...v))),
        a,
        l,
        o.token === void 0 ? t : { ...t, mcpCallMeta: { ...t?.mcpCallMeta, [RWi]: o.token } },
      );
      return ((c = !0), k);
    } finally {
      o.release(c || (m.aborted && !u));
    }
  };
}
export { RWi, Rht, gTl };
