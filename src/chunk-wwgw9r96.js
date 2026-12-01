// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { AXa, CXa, RXa, Qfe, Qir } from "/$bunfs/root/chunk-rrgw2kxz.js";
import { D, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function IBn(t, i) {
  let { credentials: r, storageV5: a } = Xe(),
    [e] = _(Qir),
    o = Pt(e.subscribe, e.getSnapshot),
    { view: n } = o,
    [c, C] = _(null),
    [g, u] = _(!1),
    [f, p] = _(!1),
    l = n.phase === "READY" && !Qfe(n.message);
  return (
    D(() => {
      if (l) p(!1);
    }, [l, n]),
    D(() => {
      let s = e.retainControl(t, { credentials: r, storageV5: a });
      return (u(!0), s);
    }, [e, t, r, a]),
    {
      snapshot: g ? o : { ...o, isOpeningReadOut: !0 },
      isLocked: c === n,
      isChoiceInDoubt: f && o.subject !== t.key,
      choose(s, m) {
        if (c === n) return !1;
        return (
          C(n),
          p(!0),
          e.confirm({
            entryPoint: i,
            decision: s,
            recordVersion: n.record_version,
            epoch: n.epoch,
            shown: { presentation: RXa[i], preselection: m },
            text: { id: AXa, version_id: 0, lang: CXa },
          })
        );
      },
      tryAgain: () => e.tryAgain(),
    }
  );
}
export { IBn };
