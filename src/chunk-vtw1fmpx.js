// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { dg, hB } from "/$bunfs/root/chunk-j8xyp0yg.js";
import { Fc, wLe, ACe, Zle, EC } from "/$bunfs/root/chunk-80fdvzwc.js";
function s(o, t) {
  let c = dg(),
    e = Fc(o),
    n = Zle(e, t),
    a = EC(e, t),
    r = !(hB() && !wLe(e, t));
  return { enabled: c, effectiveWindow: n, threshold: a, enforced: r, source: ACe(e, t) };
}
function B9a(o) {
  let t;
  return {
    notify(c, e) {
      let n = s(c, e);
      if (t !== void 0 && Ryi(t, n)) return;
      (t = n), o(n);
    },
    reset() {
      t = void 0;
    },
  };
}
function Ryi(o, t) {
  return (
    o.enabled === t.enabled &&
    o.effectiveWindow === t.effectiveWindow &&
    o.threshold === t.threshold &&
    o.enforced === t.enforced &&
    o.source === t.source
  );
}
export { B9a, Ryi };
