// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Jn } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ave, Jp } from "/$bunfs/root/chunk-s0722ngg.js";
import { RCe, ySn, Aje, R5t, KIo, oqi, iMs, x5t, yxr, kgt } from "/$bunfs/root/chunk-80fdvzwc.js";
async function dur({ isAfterSignIn: s }) {
  try {
    if (ye() || vt()) return;
    if (ave()) await Jp();
    let o = Jn(),
      r = KIo();
    if (r === null) {
      o.programBadgeRows.setState(() => {
        return;
      });
      return;
    }
    if (f(r)) return;
    if ((await yxr(), !s && (f(r) || o.servedCatalogAsked))) return;
    let n = await kgt({ allowNetwork: !0, evenIfFresh: !0 });
    if (!RCe(KIo(), r)) return;
    let e = n.fetchMs === void 0 ? await R5t(r, "cc") : void 0,
      t = e === void 0 ? n.fetchStatus : e.status,
      d = e === void 0 ? n.fetchReason : e.status === "error" ? e.reason : void 0;
    if (e !== void 0 && (t === "ok" || t === "empty" || iMs(d)))
      await x5t(r, ySn({ catalog: e.status === "ok" ? e.catalog : null, etag: void 0 }));
    if (t === "error")
      a("model_catalog_badge_fetch", "fetch_error", {
        ...(d !== void 0 && { fetch_reason: p(d) }),
      });
    else if (t !== "skipped") c("model_catalog_badge_fetch", { fetch_status: p(t) });
  } catch (o) {
    i(o), a("model_catalog_badge_fetch", "threw");
  }
}
function f(s) {
  let o = oqi(s);
  return o !== void 0 && !Aje(o);
}
export { dur };
