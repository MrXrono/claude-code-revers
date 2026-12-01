// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ko, vae } from "/$bunfs/root/chunk-spp0288m.js";
import { Ft, LVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { efo, adi, f1a, $ns, p1a, Uns, m1a } from "/$bunfs/root/chunk-92yg74mg.js";
import { Mg, N7, Kx } from "/$bunfs/root/chunk-xs6bnakv.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var Q4o = se(ko(), (e) => e.set(void 0));
function r(e) {
  return e.servedSnapshot || (e.settings !== null && !LVe());
}
function k9e(e) {
  if (vae()) return;
  let t = N7();
  if (r(t)) return Uns(Mg(), e);
  let o = Uns(Kx(), e);
  if (o === void 0 || m1a(t.settings, e)) return o;
  let n = Mg();
  return $ns(f1a(n), e) ? p1a(n, e) : void 0;
}
var s = (e) =>
    Object.entries(Q4o.get()?.().plugins ?? {}).some(
      ([t, o]) => Ft(t) === Ft(e) && o.some((n) => n.copyHash !== void 0 && n.version !== void 0),
    ),
  Z4o = (e) => adi(e).filter((t) => Uns(e, t) !== void 0 && s(t)),
  die = (e) => $ns(efo(r(N7()) ? Mg() : Kx()), e),
  aIn = (e) => k9e(e) !== void 0 && !die(e);
function Zke(e) {
  let t = k9e(e);
  return t !== void 0 && (s(e) || die(e)) ? t : void 0;
}
function pD(e) {
  let t = Zke(e),
    o = Z().listedCopyProofs.get(Ft(e)) === "matched";
  return t !== void 0 && (o || die(e)) ? t : void 0;
}
export { Q4o, k9e, Z4o, die, aIn, Zke, pD };
