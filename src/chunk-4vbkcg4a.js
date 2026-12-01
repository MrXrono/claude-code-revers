// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Bln } from "/$bunfs/root/chunk-j1694q4f.js";
import { oue, _e, M2e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ir } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { YEt, Ydo, Gye, i6, pae, Kye } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Odt } from "/$bunfs/root/chunk-nkhw0hes.js";
import { RHa, C7o } from "/$bunfs/root/chunk-a13rgdbc.js";
import { MQ } from "/$bunfs/root/chunk-abj28dzx.js";
import { g9s } from "/$bunfs/root/chunk-f8kka40z.js";
import { Vid } from "/$bunfs/root/chunk-d3fr0t76.js";
import { oen } from "/$bunfs/root/chunk-caqftx2e.js";
import { Ez } from "/$bunfs/root/chunk-mc37xbez.js";
import { UEt } from "/$bunfs/root/chunk-crexascc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
class p {
  settingsLoaded = !1;
  helperResult = null;
  claimSettingsLoad() {
    if (this.settingsLoaded) return !1;
    return ((this.settingsLoaded = !0), !0);
  }
  beginHelperRun() {
    return ((this.helperResult = { error: null }), this.helperResult);
  }
}
var u = new W(() => new p());
function s() {
  return u.of(F().host);
}
async function u$t(t, r) {
  if (!s().claimSettingsLoad()) return;
  g9s();
  let e = ae() ? t?.backend : void 0;
  if (ae() && e !== void 0) {
    let [
      { seedUserSettings: i },
      { primeWindowsCredManBackendEnabled: a },
      { primeRemoteManagedSettingsCache: n },
      { primeWorkspaceRoots: o },
    ] = await Promise.all([
      import("/$bunfs/root/chunk-z4tgkhpz.js"),
      import("/$bunfs/root/chunk-scejngq1.js"),
      import("/$bunfs/root/chunk-sqjcphr3.js"),
      import("/$bunfs/root/chunk-v6ekdtet.js"),
    ]);
    await o(e),
      await Promise.all([M2e(e, r), i(e, ir())]),
      a(Ez(_e())?.tengu_windows_credman === !0),
      await n(e);
  } else await M2e(void 0, r);
  if ((await YEt(), await Odt("startup"), await C7o(RHa), ae() && e !== void 0)) {
    let [
        { credentialsStoreFor: i },
        { primeFileDescriptorCredentials: a },
        { primeStoredLoginCopy: n },
      ] = await Promise.all([
        import("/$bunfs/root/chunk-456p52kh.js"),
        import("/$bunfs/root/chunk-eck2yz2q.js"),
        import("/$bunfs/root/chunk-kah3x474.js"),
      ]),
      o = i(e);
    if (o !== void 0) await a(o, { backgroundAuthSnapshot: "leave" }), await n(o);
  }
  if ((Bln(UEt), MQ(), await oue())) MQ();
  oen(e);
  let l = Vid();
  if (l)
    process.stderr.write(`${l}
`),
      process.exit(1);
}
function Tqo() {
  return s().helperResult?.error ?? null;
}
async function QPn() {
  let t = s();
  if (t.helperResult) return t.helperResult.error;
  let r = t.beginHelperRun();
  if (((r.error = await Ydo(i6(), pae(), Kye())), Gye())) MQ(), oen(void 0);
  return r.error;
}
async function Bka(t) {
  return (await u$t(t), QPn());
}
export { u$t, Tqo, QPn, Bka };
