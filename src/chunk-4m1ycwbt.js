// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { PJe, B, xln, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { JS } from "/$bunfs/root/chunk-hgve582x.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { KJ } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { yPn, Obt, _Pn } from "/$bunfs/root/chunk-jzqawf6h.js";
import { P8r, O8r } from "/$bunfs/root/chunk-xdmk0evh.js";
import { MKr } from "/$bunfs/root/chunk-vh0gycq3.js";
import { yme, Btt, H5t, mDs, jgt, Mt, K8, XS } from "/$bunfs/root/chunk-80fdvzwc.js";
import { yZt } from "/$bunfs/root/chunk-13kvryr4.js";
import { k5 } from "/$bunfs/root/chunk-m1cbc0k6.js";
import { Ape } from "/$bunfs/root/chunk-grgnmqnc.js";
import { Hir } from "/$bunfs/root/chunk-a0qy1jrd.js";
import { Ej } from "/$bunfs/root/chunk-bz3x9wvs.js";
import { Yit } from "/$bunfs/root/chunk-yw50bzga.js";
import { sat } from "/$bunfs/root/chunk-9y1kjctc.js";
function syo(e, o, p, n, d = []) {
  k5("conversation_reset"), KJ("conversation_reset"), XS(K8), Obt(), _Pn(), yPn(), yZt();
  let r = B();
  for (let s of sat(e.sessionHooksRegistry, r)) e.sessionHooksRegistry.remove(r, "Stop", s);
  p(),
    Btt(),
    e.markConversationRemote?.(),
    Yit(e.readFileState),
    yme(e.memorySelector),
    xln(),
    jgt(o);
  let i = O8r(o);
  if (i) a("teleport_resume_history", "summarized_rows_absent");
  else c("teleport_resume_history");
  let m = i ? [Mt(P8r, "warning")] : [];
  Hir(
    n,
    r,
    [...o, ...m].map((s) => s.uuid),
  ),
    e.applyMessageOp({ type: "replace-all", messages: [...H5t(o), ...m] }),
    JS.get()?.restore([]),
    Ape(!0),
    Ct().markIncomplete(void 0, PJe),
    mDs(o, d);
  let t = MKr(o);
  if (t !== void 0 && t !== r) Ct().recordDerivedFrom([Ej(t, "teleport")]);
}
export { syo };
