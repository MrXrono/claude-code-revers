// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ci } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ki, id } from "/$bunfs/root/chunk-2pnqzxqw.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { kyn } from "/$bunfs/root/chunk-qaek8bv7.js";
import { jRt } from "/$bunfs/root/chunk-6qfnf5xy.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
function PBn({ children: n }) {
  let [t, u] = _(null),
    [l, c] = _(!1),
    r = O({ current: 0, revealedAt: null });
  if (
    (D(() => {
      let s = null;
      return (
        kyn(
          (f, d, R) =>
            new Promise((a) => {
              (s = a), (r.current = { current: 0, revealedAt: null });
              function p(o, v) {
                if (s !== a || v !== r.current.current) return !1;
                return ((s = null), u(null), c(o === "rejected"), a(o), !0);
              }
              u({ settings: f, baseline: d, version: 0, answer: p }),
                (async () => {
                  for await (let o of R) {
                    if (s !== a) return;
                    (r.current = { current: r.current.current + 1, revealedAt: null }),
                      u({
                        settings: o.settings,
                        baseline: o.baseline,
                        version: r.current.current,
                        answer: p,
                      });
                  }
                })().catch((o) => i(o));
            }),
        ),
        () => {
          kyn(null);
          let f = s;
          (s = null), f?.("deferred_no_consent_surface");
        }
      );
    }, []),
    l)
  )
    return null;
  if (t === null) return n;
  return e(m, { review: t, gate: r.current });
}
function m({ review: n, gate: t }) {
  let u = Ci();
  D(() => {
    if (t.current === n.version) t.revealedAt = Date.now();
  }, [t, n.version, n.settings, n.baseline]);
  function l() {
    return t.current === n.version && t.revealedAt !== null && !id(u, t.revealedAt, Ki);
  }
  function c(r) {
    if (!l()) {
      if (t.revealedAt !== null) t.revealedAt = Date.now();
      return !1;
    }
    return n.answer(r, n.version);
  }
  return e(jRt, {
    settings: n.settings,
    baseline: n.baseline,
    reveal: "org_config_hold",
    wouldTakeAnswer: l,
    onAccept: () => c("approved"),
    onReject: () => c("rejected"),
  });
}
export { PBn };
