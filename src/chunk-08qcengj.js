// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, Lmo } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { EWe, yp, Rf, mi, ou } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { Zt, OOe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { sqt } from "/$bunfs/root/chunk-bp29g8vc.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
function m() {
  return s.CLAUDE_JOB_DIR;
}
async function $yr(i, e, n) {
  l("tengu_bg_agent_action", { action: w("stop"), source: p(i), jobSessionId: Ce(B()) }),
    Lmo(void 0);
  let o = m();
  if (Zt() && o) {
    let r = new Date().toISOString(),
      t = await mi(o, e);
    if (t && !ou(t))
      await yp(
        o,
        {
          ...t,
          state: "stopped",
          detail: "stopped from session",
          tempo: "idle",
          needs: void 0,
          block: void 0,
          inFlight: void 0,
          updatedAt: r,
          firstTerminalAt: t.firstTerminalAt ?? r,
        },
        e,
      ).catch(Rf);
    else await sqt(o, e);
    if (OOe()) process.stdout.write(EWe(n ?? "Session stopped."));
  }
  return (c("job_stop_self"), yr(0, "prompt_input_exit", { suppressResumeHint: !0 }));
}
export { $yr };
