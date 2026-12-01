// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Hie, $s, Rd, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Un, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { jt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Yo, sMt, iHs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Age } from "/$bunfs/root/chunk-ct1gzj0k.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
var L = "tengu_noble_lobster";
var P = "tengu_hidden_gray",
  M = "tengu_gentle_heron",
  F = 8,
  O = 100,
  w = 134217728,
  C = 50,
  I = 3,
  x = 10,
  y = 30,
  h = 0.01;
async function rgi(r, n, o, R) {
  try {
    let u = !Ls();
    if (!rg() || !1 || s.CLAUDE_CODE_REMOTE || !Un() || (u && !Rd())) return;
    let e,
      d = 0,
      _ = 0,
      p = !1;
    do {
      if (
        (await G(_ === 0 ? O : C, void 0, { clock: r, unref: !0 }),
        n() || !S(L, !0) || !1 || (o === "repl_release_startup_code" && !S(P, !0)))
      )
        return;
      let l = r.monotonicNow(),
        T = process.memoryUsage().heapUsed;
      if (((p = !1), u && !$s())) e = "no_flag_answer";
      else if (Hie() !== null) e = "sign_in_renewal";
      else if (R()) e = "person_at_keys";
      else if (T > w) e = "large_heap";
      else {
        _++, Bun.shrink(), await G(0, void 0, { clock: r, unref: !0 });
        let g = r.monotonicNow() - l;
        (e = g >= x && process.memoryUsage().heapUsed < T ? void 0 : "skipped"),
          (p = e === "skipped" && g <= y && _ < I);
      }
      if (_ > 0 && !p) iHs();
      d += r.monotonicNow() - l;
    } while (p);
    if (e === void 0 && o === "repl_release_startup_code" && $s() && S(M, !0)) {
      let l = Age(F);
      t(`[release start-up code] JIT policy ${l}`);
    }
    let f = Math.round(d);
    if ((t(`[release start-up code] ${e ?? "released"} in ${f}ms`), Math.random() >= h)) return;
    let A = { duration_ms: f, attempts: _, sample_rate: h };
    if (e === void 0) c(o, A);
    else a(o, e, A);
  } catch (E) {
    i(H(E)), m(o, "threw");
  }
}
function lrr(r) {
  sMt(r).then(() => {
    let n = r.userPresence;
    n.flushIfDirty();
    let o = n.lastInteractionTime();
    return rgi(
      r.host.clock,
      () => Yo() || jt(),
      "repl_release_startup_code",
      () => (n.flushIfDirty(), n.lastInteractionTime() !== o),
    );
  });
}
export { rgi, lrr };
