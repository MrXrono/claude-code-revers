// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, sv } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Bqo, zNe, Tva, jqo } from "/$bunfs/root/chunk-9y1kjctc.js";
function bRi(d, s, m, i) {
  let e = Bqo(d),
    r = e !== null ? jqo() : null,
    n = r?.code === "hooks_held" ? null : r;
  if (n !== null) a("goal_set", n.code, { origin: p("restored") });
  let t;
  if (e === null || n !== null) {
    if (
      (s((o) => ((t = o.activeGoal), o.activeGoal === void 0 ? o : { ...o, activeGoal: void 0 })),
      t !== void 0)
    )
      zNe(t, "resume_swap");
    return;
  }
  if (
    (m.add(B(), "Stop", "", Tva(e)),
    s(
      (o) => (
        (t = o.activeGoal),
        {
          ...o,
          activeGoal: {
            condition: e,
            iterations: i?.iterations ?? 0,
            setAt: i?.setAt ?? Date.now(),
            ...(i?.lastReason !== void 0 && { lastReason: i.lastReason }),
            origin: "restored",
            tokensAtStart: sv(),
          },
        }
      ),
    ),
    t !== void 0)
  )
    zNe(t, "resume_swap");
  l("tengu_goal_restored_on_resume", { promptLength: e.length }),
    l("tengu_stop_hook_added", { promptLength: e.length, via: w("goal"), origin: p("restored") });
}
export { bRi };
