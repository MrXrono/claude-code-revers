// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Wh } from "/$bunfs/root/chunk-km97xqf9.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var xct = se({ asks: void 0, isAsking: !1, readAs: void 0, told: void 0 }, (e) => {
  (e.asks = void 0), (e.isAsking = !1), (e.readAs = void 0), (e.told = void 0);
});
function yVe() {
  let e = xct;
  if (e.isAsking) return ((e.readAs ??= Wh()), e.readAs);
  let n = Wh();
  if (e.asks !== void 0) {
    e.isAsking = !0;
    try {
      n = e.asks();
    } finally {
      e.isAsking = !1;
    }
  }
  let s = e.readAs !== void 0 && e.readAs !== n;
  if (((e.readAs = n), s)) ir().invalidatePolicyLayer();
  return n;
}
export { xct, yVe };
