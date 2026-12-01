// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, Foe } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ctn } from "/$bunfs/root/chunk-x7z8903y.js";
function wvl(e, t) {
  return (
    t < ctn &&
    !(e.timeout !== void 0 && e.timeout >= 1000) &&
    ye() &&
    S("tengu_rosy_finch", !1) === !0
  );
}
function iEr(e) {
  if (!ye() || (e.timeout ?? 0) > ctn) return 0;
  let t = S("tengu_enchanted_leaf", 0);
  return typeof t === "number" && Number.isFinite(t) && t > 0 ? t * 1000 : 0;
}
function h() {
  let e = Foe()?.clientPlatform;
  if (e === void 0) return !1;
  let t = S("tengu_snug_orbit", []);
  return Array.isArray(t) && t.includes(e);
}
function bvl(
  e,
  { inFlight: t, timeoutMs: b, pauses: d, questionBoundMs: u, armTimeout: g, timedOut: M },
) {
  let p = performance.now(),
    o = b,
    s = 0,
    m = 0,
    f = !1,
    r = !1,
    n,
    l = (i) => {
      if (t?.has(e)) g(p + i - performance.now(), i);
    };
  (e.questionOpened = () => {
    if (n === void 0) {
      if (((n = !d || h()), d && n)) a("mcp_question_pause", "skipped_app_on_list");
    }
    if (n && u === 0) return;
    if (((f ||= !n), s++ === 0)) {
      m = performance.now();
      let i = n ? o : ctn,
        _ = m - p + u;
      (r = u > 0 && _ < i), l(r ? _ : i);
    }
  }),
    (e.questionClosed = () => {
      if (n && u === 0) return;
      if (--s === 0) {
        if (!n) o = Math.min(o + performance.now() - m, ctn);
        (r = !1), l(o);
      }
    }),
    (e.returned = () => {
      if (f) c("mcp_question_pause");
    }),
    M.catch(() => {
      if (r) a("mcp_question_pause", "question_bound_timeout");
      else if (f) a("mcp_question_pause", s > 0 || o === ctn ? "ceiling_timeout" : "timeout");
    });
}
export { wvl, iEr, bvl };
