// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { ty } from "/$bunfs/root/chunk-km97xqf9.js";
import { Cnn, V_ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yr } from "/$bunfs/root/chunk-80fdvzwc.js";
import { a0t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { A8, Dle, vCo, hKn } from "/$bunfs/root/chunk-te0m7wzd.js";
import { aBe } from "/$bunfs/root/chunk-awtd6d4e.js";
var Gir = "https://claude.ai/settings/data-privacy-controls";
function zir() {
  let e = a0t();
  return e === void 0 ? void 0 : ty(e);
}
async function DId({ credentials: e, storageV5: o }) {
  if (!V_() || !Cnn() || (await vCo(e))) return !1;
  let [r, n] = await Promise.all([A8(e), Dle(e)]);
  if (!r.success) return !1;
  return (
    hKn(r.data, o, e), r.data.grove_enabled === null && n.success && !n.data.notice_is_grace_period
  );
}
async function V1d(e) {
  if (!(await DId(e))) return;
  l("tengu_grove_print_viewed", { dismissable: !1 });
  let o = zir();
  zb(
    aBe() === "consentService"
      ? `
[ACTION REQUIRED] We've updated our Consumer Terms and Privacy Policy. You must run \`claude\` to review the updated terms.

`
      : `
[ACTION REQUIRED] We've updated our Consumer Terms and Privacy Policy. You'll need to accept them at ${Gir}${o === void 0 ? "" : ` as ${o}`} to continue.

`,
  ),
    await yr(1);
}
export { Gir, zir, DId, V1d };
