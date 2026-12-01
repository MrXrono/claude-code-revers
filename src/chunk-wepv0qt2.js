// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wpe } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { oc } from "/$bunfs/root/chunk-ajj1z57p.js";
import { D, St, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function Gn(e, t, n = {}) {
  let { context: o = "Global", isActive: i = !0 } = n,
    r = oc(),
    [s] = _(() => ({ handler: t }));
  St(() => {
    s.handler = t;
  }),
    D(() => {
      if (!r || !i) return;
      return r.registerHandler({
        action: e,
        context: o,
        handler: () => s.handler(),
        singleKey: !0,
      });
    }, [e, o, r, i, s]);
}
function ni(e, t = {}) {
  let { context: n = "Global", isActive: o = !0 } = t,
    i = oc(),
    [r] = _(() => ({ handlers: e })),
    s = Object.keys(e).sort().join("|");
  St(() => {
    r.handlers = e;
  }),
    D(() => {
      if (!i || !o) return;
      let a = Object.keys(r.handlers).map((l) =>
        i.registerHandler({
          action: l,
          context: n,
          handler: () => r.handlers[l]?.(),
          singleKey: !0,
        }),
      );
      return () => {
        for (let l of a) l();
      };
    }, [n, s, i, o, r]);
}
function Lun(e) {
  let t = oc(),
    n = Pt(t?.keyHandlerRegistry.handlersChanged.subscribe ?? wpe, () => t?.hasHandler(e) ?? !1);
  return t !== null && n ? () => t.runAction(e) : null;
}
function Za(e, { isActive: t = !0 } = {}) {
  let n = oc(),
    [o] = _(() => ({ handler: e }));
  St(() => {
    o.handler = e;
  }),
    D(() => {
      if (!t || !n) return;
      return n.registerPreDispatch({ handler: (i, r, s) => o.handler(i, r, s) });
    }, [t, n, o]);
}
export { Gn, ni, Lun, Za };
