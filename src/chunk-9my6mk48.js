// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { aaa, HSt } from "/$bunfs/root/chunk-2bmszkt7.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { mmd, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { UEe } from "/$bunfs/root/chunk-02075ryk.js";
import { bbn } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Yc } from "/$bunfs/root/chunk-nmxv13n0.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { pre } from "/$bunfs/root/chunk-m7eep0pq.js";
import { $3, aie } from "/$bunfs/root/chunk-g094wmcq.js";
import { WT } from "/$bunfs/root/chunk-z6fv0pba.js";
var l = 30000;
function NGn() {
  return S(mmd, !1) === !0;
}
function Uxi(e) {
  return $3(e) || (e.priority === "later" && bbn(e) && NGn());
}
function bPt(e) {
  return aie(e) && e.waitsOutStop !== !0 && !Uxi(e);
}
function nhr(e, o) {
  if (o?.stopped_by_permission_check === !0) return !1;
  return e.aborted ? UEe(e.reason) === "turn_teardown" : WT(o?.terminal_reason);
}
function AZe(e, { notQueuedYet: o = [], spares: t = () => !1 } = {}) {
  let n = !1;
  return (
    Yc(() => {
      if (s.CLAUDE_CODE_REMOTE || !NGn()) return;
      let a = [...e.getCommandQueue(), ...o].filter(u);
      if (a.length === 0 && So().inbound.markedMessages?.anyWaits() !== !0) return;
      if (((n = !0), a.some((r) => r.waitsOutStop !== !0))) c("ccr_message_found_at_stop");
      e.holdThroughStop((r) => u(r) && !t(r), l);
    }),
    n
  );
}
function u(e) {
  return (
    (bbn(e) ||
      $3(e) ||
      (e.rowSource === "harness" &&
        typeof e.value === "string" &&
        HSt(e.value) &&
        e.value.includes(aaa))) &&
    !(e.origin?.kind === "peer" && e.origin.hostInjected === !0)
  );
}
function Wdl(e, o) {
  try {
    e.toolState.get(pre).add(o, e.abortController);
  } catch (t) {
    i(t);
  }
}
function Y_s(e) {
  try {
    e.toolState.get(pre).forget(e.abortController.signal);
  } catch (o) {
    i(o);
  }
}
function X_s(e) {
  try {
    let o = e.abortController.signal;
    if (!e.toolState.get(pre).endedTurns.has(o)) return !1;
    if (!o.aborted) e.abortController.abort("end_conversation");
    return !0;
  } catch (o) {
    return (i(o), !1);
  }
}
function ohr(e, o) {
  try {
    e.toolState.get(pre).declinedTurns.add(o);
  } catch (t) {
    i(t);
  }
}
function Bxi(e, o) {
  try {
    if (!e.toolState.get(pre).declinedTurns.delete(o)) return !1;
    return (
      e.abortController.abort(),
      import.meta.require("/$bunfs/root/chunk-z8ttjjdv.js").holdQueuedReports(e.messageQueue),
      !0
    );
  } catch (t) {
    return (i(t), !1);
  }
}
export { NGn, Uxi, bPt, nhr, AZe, Wdl, Y_s, X_s, ohr, Bxi };
