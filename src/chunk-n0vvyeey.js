// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { hS } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ye, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { _4 } from "/$bunfs/root/chunk-afpj92cd.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var a = "tengu_sleepy_wicket",
  _ = 20,
  u = se({ hasEnded: !1, releases: [] }, (e) => {
    (e.hasEnded = !1), (e.releases.length = 0);
  });
function c() {
  return (
    !u.hasEnded &&
    (K() ||
      (s.CLAUDE_CODE_HOST_OWNED_SPAWN_ENV === !0 &&
        _4(s.CLAUDE_CODE_REMOTE_SESSION_ID, s.CLAUDE_CODE_ENVIRONMENT_KIND) &&
        ye()))
  );
}
function l() {
  if (X(a, { safe: !1 })) ubr(a);
}
function lSl(e, o) {
  if (!c()) return e;
  let n = e.export.bind(e),
    r = e.shutdown.bind(e),
    t = [],
    f = 0;
  return (
    (e.export = (d, p) => {
      if (t !== void 0) l();
      if (t === void 0) {
        n(d, p);
        return;
      }
      if (t.length < _) t.push(d);
      else f++;
      p({ code: hS.SUCCESS });
    }),
    (e.shutdown = () => {
      if (t !== void 0) l();
      if (t !== void 0 && t.length > 0)
        J("info", "org_export_not_sent_no_turn", {
          signal: o,
          kept_batches: t.length,
          dropped_batches: f,
        }),
          (t.length = 0),
          (f = 0);
      return r();
    }),
    u.releases.push(() => {
      let d = t ?? [];
      t = void 0;
      for (let p of d)
        try {
          n(p, () => {});
        } catch (E) {
          i(E);
        }
      return { sent: d.length, dropped: f };
    }),
    e
  );
}
function ubr(e) {
  u.hasEnded = !0;
  let o = u.releases.splice(0).map((n) => n());
  if (o.length > 0)
    J("info", "org_export_wait_ended", {
      reason: e,
      sent_batches: o.reduce((n, r) => n + r.sent, 0),
      dropped_batches: o.reduce((n, r) => n + r.dropped, 0),
    });
}
export { lSl, ubr };
