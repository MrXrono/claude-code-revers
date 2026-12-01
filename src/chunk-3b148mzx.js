// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { z$t } from "/$bunfs/root/chunk-91sf71kv.js";
import { et, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki, MU } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { Fd, va } from "/$bunfs/root/chunk-4ebzwvmn.js";
import { yr, Il } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $d } from "/$bunfs/root/chunk-0pvnvsq9.js";
import { O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
V();
function h() {
  let [o] = _(() => (z$t() ? MU : Ki));
  return o;
}
function Bft(o, { selfOpened: u, hasOpeningGrace: r = u, onCancelled: S, owedAtExit: b }) {
  let [C, s] = _(!1),
    n = O(!1),
    [c, R] = _(!1),
    e = O(!1),
    i = h(),
    E = kr(r ? i : null),
    d = !r || E,
    x = et() ? !0 : !1,
    A = Fd(i),
    { refusedWithin: g, noteRefused: v } = va();
  function w() {
    if (r && (A() || g(i))) return (v(), !0);
    return !1;
  }
  let a = $d(
    () => {
      if (e.current) return;
      let t = n.current;
      n.current = !0;
      let l = S(t);
      if (l === void 0) {
        e.current = !0;
        let p = b?.(t);
        if (p === void 0) {
          Il(1);
          return;
        }
        p.then(
          (m) => yr(1, "other", m === void 0 ? void 0 : { finalMessage: m }),
          () => yr(1),
        );
        return;
      }
      s(!0), f(l);
    },
    void 0,
    u && !c,
  );
  function D() {
    if (n.current || !d) return !1;
    return ((n.current = !0), s(!0), !0);
  }
  function f(t) {
    if (e.current) return;
    (e.current = !0), R(!0), o(t);
  }
  return {
    choicesDisabled: !d && !x,
    decided: C,
    take: D,
    refuseInput: w,
    settled: () => e.current,
    handBack: f,
    exit: a,
    exitHintShowing: a.pending && !c,
  };
}
export { Bft };
