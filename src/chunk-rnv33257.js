// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, j, I, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { oR } from "/$bunfs/root/chunk-831b47zw.js";
import { ed, Rt, kn, WR, VT, Rd, S, $L } from "/$bunfs/root/chunk-jcvt2azr.js";
import { nqt, Dyr } from "/$bunfs/root/chunk-a4tnxppw.js";
import { FEs, Ywr, jSe } from "/$bunfs/root/chunk-r6xjkd5m.js";
import { S4e } from "/$bunfs/root/chunk-hej83gvd.js";
import { dS } from "/$bunfs/root/chunk-prprcq6x.js";
import { $I } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { fg } from "/$bunfs/root/chunk-rm6a714h.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function lGn() {
  let e = [ot()];
  try {
    e.push(fg());
  } catch {}
  return (s) => e.some((n) => $I(s, n, !0));
}
var k = 86400000,
  x = 3;
class g {
  account;
  startedAt = 0;
  failures = 0;
  answer;
  isYes = !1;
}
var E = new W(() => new g());
async function y({ session: e, credentials: s, storageV5: n }) {
  let r = kn();
  if (!_(r)) return;
  let t = E.of(e.host);
  if (!ed(r, t.account) || Date.now() - t.startedAt >= k)
    (t.account = r),
      (t.startedAt = Date.now()),
      (t.failures = 0),
      (t.answer = void 0),
      (t.isYes = !1);
  let c = (t.answer ??= Dyr({ credentials: s, storageV5: n })),
    i = await c,
    m = ed(r, kn()) && _(r);
  if (t.answer === c) {
    if (((t.isYes = m && i === "allows"), m && i === void 0)) t.failures++;
    if (!m || (i === void 0 && t.failures < x)) t.answer = void 0;
  }
  return m ? i : void 0;
}
function A(e) {
  let s = kn(),
    n = E.of(e);
  return n.isYes && ed(s, n.account) && _(s);
}
function _(e) {
  return (
    e?.organizationUuid !== void 0 &&
    !nqt() &&
    $L() &&
    Rt() &&
    S4e({ zeroRetentionOrganizations: "out", consumerPlans: "in" }).answer === "clean" &&
    ed(e, dS())
  );
}
var l = "finished-work",
  d = "tengu_humming_noodle",
  H = 3,
  L = 10,
  P = /\.(?:html?|jsx|svg|tsx|vue)$/i,
  M = /\.(?:spec|test)\.\w+$/i,
  v = 10,
  C = ["any", "artifact", "file", "long_page", "page"],
  z = /^[\p{L}\p{M}\p{N}\p{P} ]+$/u,
  N = /\p{Default_Ignorable_Code_Point}/u,
  R = /[\p{L}\p{N}]/u,
  b = /:\/\/|@|[.\u3002][^ ]/u,
  B = f(() =>
    u({
      text: o()
        .max(100)
        .regex(z)
        .refine((e) => R.test(e) && !N.test(e) && !b.test(e.normalize("NFKC"))),
      maxShows: T().int().min(1).max(L).default(H),
      after: pt([j(C), I(j(C)).min(1)]).default("page"),
    }).nullable(),
  );
function O() {
  return S(d, null);
}
function F(e, s) {
  let n = B().safeParse(e);
  if (!n.success) {
    if (oR.of(s).claim("tips_finished_work_text")) a("tips_finished_work_text", "invalid_value");
    return null;
  }
  return n.data;
}
var Ipr = {
  id: l,
  content: async ({ session: e }) => (WR(d) || A(e.host) ? (F(O(), e.host)?.text ?? "") : ""),
  cooldownSessions: 15,
  maxLifetimeShows: L,
  isRelevant: async (e) => {
    let {
      lastTurnFiles: s = [],
      lastTurnToolUseCount: n = 0,
      session: { host: r },
    } = e;
    if (vt()) return !1;
    let t = WR(d),
      c = F(t ? O() : Rd() ? (VT(d) ?? null) : null, r);
    if (c === null) return !1;
    let i = [c.after].flat(),
      m = lGn(),
      p =
        jSe(l) < c.maxShows &&
        (i.includes("any") ||
          s.some(({ path: h, isPublished: D }) =>
            D
              ? i.includes("artifact")
              : !m(h) &&
                (i.includes("file") ||
                  ((i.includes("page") || (i.includes("long_page") && n >= v)) &&
                    P.test(h) &&
                    !M.test(h))),
          ));
    if (t) return p;
    if (!p && !FEs(l)) return !1;
    let w = await y(e);
    if (w === "refuses") Ywr(l, e.storageV5);
    return p && w === "allows";
  },
};
export { lGn, Ipr };
