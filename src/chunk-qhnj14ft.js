// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pP } from "/$bunfs/root/chunk-j1694q4f.js";
import { su } from "/$bunfs/root/chunk-jcvt2azr.js";
import { vCi, ECi } from "/$bunfs/root/chunk-zge2f9x4.js";
import { Rf } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class i {
  activePark = null;
}
var d = new W(() => new i());
async function pcn(r, e, n, a) {
  if (!su()) return !1;
  let o = d.of(r),
    t = await vCi(e, n, a);
  switch (t.kind) {
    case "refused":
      return !1;
    case "already":
      if (o.activePark?.needs !== e) s(o, e, { tempo: "idle", needs: void 0, detail: "" }, a);
      return !0;
    case "wrote":
      return (s(o, e, t.prior, a), !0);
  }
}
function s(r, e, n, a) {
  r.activePark?.unsubscribe();
  let o = pP(() => {
    if (su()) return;
    let t = r.activePark;
    if (!t || t.needs !== e) return;
    (r.activePark = null), t.unsubscribe(), ECi(e, t.prior, t.storageV5).catch(Rf);
  });
  r.activePark = { needs: e, prior: n, storageV5: a, unsubscribe: o };
}
export { pcn };
