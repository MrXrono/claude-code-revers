// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S, Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { w, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { wS } from "/$bunfs/root/chunk-dbp7h2th.js";
import { ge, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { c5 } from "/$bunfs/root/chunk-jkcq25s4.js";
function y_i(u, { requireOnboarding: n = !0 } = {}) {
  let o = _e();
  if ((n && !o.hasCompletedOnboarding) || o.hasSeenAutoDefaultNudge || !S("tengu_maple_pier", !0))
    return null;
  let e = ge("userSettings")?.permissions?.defaultMode,
    t = ["projectSettings", "localSettings", "flagSettings", "policySettings"].some(
      (r) => ge(r)?.permissions?.defaultMode,
    );
  if (e && e !== "auto" && !t && c5(u)) return e;
  return null;
}
function __i(u, n, o) {
  if (_e().hasSeenAutoDefaultNudge) return;
  let e = wS(n.current_mode);
  if (u === "shown") {
    l("tengu_auto_default_nudge_shown", { current_mode: me(e), surface: w("ide") });
    return;
  }
  let t = n.choice === "accept" ? "accept" : "decline";
  if (t === "accept") pr("userSettings", { permissions: { defaultMode: "auto" } }, void 0, o);
  Ve((r) => (r.hasSeenAutoDefaultNudge ? r : { ...r, hasSeenAutoDefaultNudge: !0 }), o),
    l("tengu_auto_default_nudge_resolved", {
      choice: w(t),
      outcome: t === "accept" ? w("switched") : w("declined"),
      current_mode: me(e),
      surface: w("ide"),
    });
}
export { y_i, __i };
