// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var d = 3600000,
  e = se(
    {
      isDecided: !1,
      toFirstMessage: void 0,
      toFirstResult: void 0,
      atFirstMessage: void 0,
      giveUp: void 0,
    },
    (t) => {
      Tes(), (t.isDecided = !1);
    },
  );
function d5d() {
  if (e.isDecided) return;
  e.isDecided = !0;
  try {
    if (
      process.env.CLAUDE_CODE_REMOTE !== "true" ||
      process.env.CLAUDE_CODE_COUNT_GARBAGE_COLLECTIONS !== "1"
    )
      return;
    let { GCProfiler: t } = Gt("v8"),
      s = new t(),
      i = new t();
    s.start(),
      i.start(),
      (e.toFirstMessage = s),
      (e.toFirstResult = i),
      (e.giveUp = setTimeout(Tes, d)),
      e.giveUp.unref();
  } catch {}
}
function o(t) {
  if (t === void 0) return;
  try {
    let s = t
        .stop()
        .statistics.filter((n) => n.gcType === "Scavenge" || n.gcType === "MarkSweepCompact"),
      i = U(s, (n) => n.gcType === "Scavenge"),
      r = s.at(-1)?.afterGC.heapStatistics.usedHeapSize,
      u = {
        eden: i,
        full: s.length - i,
        wall_ms: Math.round(s.reduce((n, a) => n + a.cost, 0) / 1000),
        ...(r !== void 0 && { heap_after_mib: Math.round(r / 1048576) }),
      };
    return Object.values(u).every(Number.isSafeInteger) ? u : void 0;
  } catch {
    return;
  }
}
function B$a() {
  (e.atFirstMessage ??= o(e.toFirstMessage)), (e.toFirstMessage = void 0);
}
function Tes() {
  let { atFirstMessage: t } = e;
  clearTimeout(e.giveUp), o(e.toFirstMessage);
  let s = o(e.toFirstResult);
  return (
    (e.toFirstMessage = void 0),
    (e.toFirstResult = void 0),
    (e.atFirstMessage = void 0),
    (e.giveUp = void 0),
    s && { ...(t && { to_first_message: t }), to_first_result: s }
  );
}
export { d5d, B$a, Tes };
