// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ut, t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yn } from "/$bunfs/root/chunk-amve48s7.js";
import { ji } from "/$bunfs/root/chunk-02075ryk.js";
import { xLe, Ame, F8 } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Ma } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { d0r } from "/$bunfs/root/chunk-vtkgx540.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
function lpn(e, r, a = (n) => !ns(n.status)) {
  for (let n of Object.values(e)) {
    let s = n.cwd;
    if (s === void 0 || !a(n)) continue;
    if (r.some((u) => Ma(s, u))) return n;
  }
  return;
}
function Rko(e, r) {
  return !ns(e.status) || xLe(e) || Ame(e.id, r);
}
function qal(e) {
  let r = { ...e, resuming: new Set(), subscriptions: [] };
  r.subscriptions.push(
    yn().agentSettled.subscribe((a, n, s) => f(r, a, s?.stranded === !0, !1)),
    yn().taskEvicted.subscribe((a) => f(r, a, !1, !0)),
  ),
    f(r, void 0, !1, !1);
}
function f(e, r, a, n) {
  try {
    let s = r !== void 0 && ji(d0r(r)?.signal.reason) === "background";
    if (r !== void 0 && a) e.resuming.add(r);
    else if (r !== void 0) e.resuming.delete(r);
    if (
      e.findOccupant(
        (o) => !(n && o.id === r) && (e.resuming.has(o.id) || Rko(o, e.taskRegistry)),
      ) !== void 0 &&
      !s
    )
      return;
    for (let o of e.subscriptions) o();
    if (
      (t(
        `Agent worktree ${e.worktreePath}: ${s ? "a /background handoff was seen; lock kept" : "no live task is left in it; releasing its lock"}`,
      ),
      !s)
    ) {
      let o = F8(e.worktreePath, e.gitRoot);
      o.finally(Ut(() => o));
    }
  } catch (s) {
    if (!$e(s)) i(s);
  }
}
export { lpn, Rko, qal };
