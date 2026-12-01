// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ME, uC } from "/$bunfs/root/chunk-j1694q4f.js";
import { Er } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Zve } from "/$bunfs/root/chunk-zym88kdd.js";
import { YO } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { OP, sYn, RC, LT, iy } from "/$bunfs/root/chunk-80fdvzwc.js";
import { DR } from "/$bunfs/root/chunk-6n4d71ge.js";
import { xX } from "/$bunfs/root/chunk-5x6r3866.js";
import { ySa, K3s, V3s, _Sa } from "/$bunfs/root/chunk-qxsm29f1.js";
function Qyi({ session: l, store: g, scope: n, alsoLookOn: p, storageV5: u, credentials: y }) {
  if (!_Sa()) return () => {};
  let s = xX.of(l),
    o = [],
    c = !1,
    a = () => {
      c = !0;
      for (let t of o.splice(0)) t();
    },
    f = async () => {
      if (c || uC() || !DR() || !V3s()) return;
      let t = sYn(),
        { servers: S } = await LT(n.dynamicMcpConfig ?? {}, { storageV5: u, credentials: y });
      if ((await OP(), c || Zve())) return;
      if (sYn() !== t) return f();
      let r = ySa({
        toolPermissionContext: g.getState().toolPermissionContext,
        configuredNames: new Set([...Object.keys(n.dynamicMcpConfig ?? {}), ...Object.keys(S)]),
        fixedServerSet: ME() ? "strict_mcp_config" : iy() ? "managed_mcp_config" : null,
        allowedByPolicy: RC,
      });
      if (r === "waiting") return;
      if ((a(), r !== null)) n.updateDynamicMcpConfig((M) => ({ ...M, [r.name]: r.config }));
    },
    d = () => f().catch(i),
    m = () => void d(),
    e = () => queueMicrotask(m),
    C = () => {
      K3s(s.getSnapshot().loginCompleted, "as_it_completed"), e();
    };
  try {
    if (
      (o.push(s.subscribe(C)), o.push(Er(e)), o.push(YO(e)), o.push(vi.subscribe(e)), p !== void 0)
    )
      o.push(p(d));
    K3s(s.getSnapshot().loginCompleted, "later"), m();
  } catch (t) {
    throw (a(), t);
  }
  return a;
}
export { Qyi };
