// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function w() {
  let e = new Map(),
    r = new Map(),
    o = 0,
    n = 0,
    a = 0,
    m = !1,
    s = [],
    f = (t, p) => {
      e.set(t, p), s.push(t), (n += 1);
    };
  return {
    answerOf: (t) => e.get(t),
    pendingOf: (t) => r.get(t),
    revision: () => n,
    asksStored: () => m,
    settledSince: (t) => (t < a ? void 0 : s.slice(t - a)),
    settle: f,
    resolve: (t, p) => {
      let l = o,
        c = p.then((h) => {
          if (l === o) f(t, h), r.delete(t);
          return h;
        });
      return (
        r.set(t, c),
        c.catch(() => {
          if (l === o) r.delete(t);
        }),
        c
      );
    },
    invalidatePromptAttachments: (t) => {
      (m = t ?? (m && s.length === 0)),
        (o += 1),
        e.clear(),
        r.clear(),
        (n += 1),
        (a = n),
        (s.length = 0);
    },
  };
}
var lxe = se(w(), (e) => e.invalidatePromptAttachments(!1));
var fHe = lxe.answerOf;
export { lxe, fHe };
