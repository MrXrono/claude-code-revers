// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _u, ET } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { DXt } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { f3e, kRe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var f = 256,
  d = new Ue(() => ({ sink: void 0, recorded: void 0 }));
function Dml(r, s, o) {
  if (s === null) return;
  try {
    let e = d.of(r);
    if (((e.sink = o), s.readFailed === !0)) return;
    let n = s.internal?.advisor_pick;
    if (typeof n !== "string") {
      e.recorded = n == null ? null : void 0;
      return;
    }
    if (((e.recorded = n), !l(n))) {
      a("advisor_pick_restore", "refused"),
        t(
          "[AdvisorTool] Not restoring this session's saved advisor: /advisor would refuse it here right now. The advisor that settings name, if any, applies; run /advisor to choose again.",
        );
      return;
    }
    if (
      (ET({ ...(_u() ?? {}), advisorModel: n }),
      vi.notifyChange("flagSettings"),
      n === "" || f3e(n))
    )
      c("advisor_pick_restore");
    else
      a(
        "advisor_pick_restore",
        DXt(on(n)) === "needs_consent" ? "awaits_consent" : "awaits_usage_credits",
      );
  } catch (e) {
    i(H(e)), m("advisor_pick_restore", "threw");
  }
}
function M_r(r, s) {
  try {
    let o = d.peek(r);
    if (o?.sink === void 0) return;
    let e = s !== null && !l(s) ? null : s;
    if (o.recorded === e) return;
    o.sink.notifyInternalMetadataChanged({ advisor_pick: e }), (o.recorded = e);
  } catch (o) {
    i(H(o));
  }
}
function l(r) {
  return r === "" || (r.length <= f && (f3e(r) || kRe(r)));
}
export { Dml, M_r };
