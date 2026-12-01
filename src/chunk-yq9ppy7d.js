// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { e2 } from "/$bunfs/root/chunk-5pjhcf5r.js";
function rV(t, e) {
  return (r) => t((S) => c(S, e, S[e], r(S[e])));
}
function fXo(t) {
  return (e) =>
    t((r) => {
      let S = e(r);
      return Object.is(S, r) ? r : { ...r, ...S };
    });
}
function ZZr(t) {
  return {
    getSnapshot: t.getSnapshot,
    getState: t.getState,
    setState: fXo(t.setState),
    subscribe: t.subscribe,
  };
}
function Jdt(t, e, r) {
  return { get: () => t()[r], set: rV(e, r) };
}
function Krn(t, e) {
  return (r, S) => ({
    get: () => r()[t] ?? e,
    set: (a) =>
      S((s) => {
        let n = s[t] ?? e;
        return c(s, t, n, a(n));
      }),
  });
}
function ees(t) {
  let e = t;
  return {
    get: () => e,
    set: (r) => {
      e = r(e);
    },
  };
}
function Br(t, e) {
  let r = t,
    S = new Set(),
    a = e && e2(e),
    s = () => r;
  return {
    getSnapshot: s,
    getState: s,
    setState: (n) => {
      let o = r,
        i = n(o);
      if (Object.is(i, o)) return;
      (r = i), a?.({ newState: i, oldState: o });
      for (let u of S) u();
    },
    subscribe: (n) => {
      let o = e2(n);
      return (S.add(o), () => S.delete(o));
    },
  };
}
function c(t, e, r, S) {
  return Object.is(S, r) ? t : { ...t, [e]: S };
}
export { rV, fXo, ZZr, Jdt, Krn, ees, Br };
