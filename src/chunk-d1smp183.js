// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { W7 } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { d1 } from "/$bunfs/root/chunk-551rmmxf.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { vre, Vi } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Knt } from "/$bunfs/root/chunk-hgve582x.js";
import { vfn, i5 } from "/$bunfs/root/chunk-nnr7kdgj.js";
import { gL } from "/$bunfs/root/chunk-pqrj3x4f.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var RTi = {};
yo(RTi, { askVerbs: () => $Kt, default: () => RTi });
function $Kt() {
  if (!vre("cc-plugin-verbs")) return;
  let e = i5(),
    r = Promise.all(
      ["working", "done"].map((o) =>
        e[o].ask(m(o)).catch((i) => {
          t(`ui.verbs: failed: ${W7(i)}`, { level: "error" });
        }),
      ),
    );
  (e.invalidate = gL() ? s : void 0),
    (e.resting = r),
    (e.isOwed = !1),
    r.then(() => setTimeout(f, Knt, r).unref());
}
function s() {
  let e = i5();
  if (e.resting === void 0) $Kt();
  else e.isOwed = !0;
}
function f(e) {
  let r = i5();
  if (r.resting === e) {
    if (((r.resting = void 0), r.isOwed === !0)) $Kt();
  }
}
async function m(e) {
  if (!Mi("ui.verbs", { tense: e })) return [];
  let r = vfn[e],
    o = await Vi("ui.verbs", {})({ tense: e, verbs: [r] }),
    i = (d1(o.verbs) ?? []).map(ul).filter((n) => n !== "");
  return i.every((n) => n === r) ? [] : i;
}
export { $Kt, RTi };
