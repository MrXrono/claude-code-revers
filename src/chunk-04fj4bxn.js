// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var u = [
    "BUN_GC_TIMER_INTERVAL",
    "MIMALLOC_PURGE_HOLES_MIN_INTERVAL",
    "BUN_IDLE_GC_SECONDS",
    "MIMALLOC_PURGE_DELAY",
    "BUN_JSC_useFTLJIT",
    "BUN_JSC_percentCPUPerMBForEdenTimer",
    "BUN_JSC_percentCPUPerMBForFullTimer",
  ],
  _ = new Set(["", "0", "false", "no", "off"]),
  n = se(
    { isNoted: !1, namesSet: void 0, purgeDelayMs: void 0, isCollectionTimerOff: void 0 },
    (e) => {
      (e.isNoted = !1),
        (e.namesSet = void 0),
        (e.purgeDelayMs = void 0),
        (e.isCollectionTimerOff = void 0);
    },
  );
function d(e) {
  return e !== void 0 && !_.has(e.toLowerCase());
}
function l5d() {
  if (n.isNoted) return;
  n.isNoted = !0;
  try {
    let e = process.env,
      r = 0;
    for (let [s, f] of u.entries()) if (e[f]) r |= 1 << s;
    let t = e.MIMALLOC_PURGE_DELAY,
      i = t !== void 0 && /^\d{1,7}$/.test(t) ? Number(t) : void 0,
      o = d(e.BUN_GC_TIMER_DISABLE);
    if (
      ((n.purgeDelayMs = i),
      (n.isCollectionTimerOff = o),
      (n.namesSet = r),
      e.CLAUDE_CODE_GC_TIMER_FOR_THIS_PROCESS)
    )
      delete e.BUN_GC_TIMER_INTERVAL, delete e.CLAUDE_CODE_GC_TIMER_FOR_THIS_PROCESS;
  } catch {}
}
function XXo() {
  return n.namesSet;
}
function JXo() {
  return n.purgeDelayMs;
}
function Ees() {
  return n.isCollectionTimerOff;
}
export { l5d, XXo, JXo, Ees };
