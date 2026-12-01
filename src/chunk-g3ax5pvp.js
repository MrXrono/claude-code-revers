// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lqe, F } from "/$bunfs/root/chunk-j1694q4f.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Dt } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Pke, OZt, Z0 } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Q8 } from "/$bunfs/root/chunk-eeesbz4w.js";
import { Vq } from "/$bunfs/root/chunk-q8fe0r07.js";
import { V7 } from "/$bunfs/root/chunk-h5aymmsw.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var u = 1000,
  c = new Ue(() => new Set());
function E9n(e, r, o, s) {
  let n = r.trustedNetworkDirectories;
  if (Pke(e, n)) return "network";
  let t = Dt(e, s);
  if (o === "person") return tB(t, r) ? "denied" : void 0;
  if (V7(e) || V7(t)) return "network";
  let i = Q8(e, t, n);
  if (!i.ok) return "network";
  return [t, ...i.pathsToCheck].some((d) => tB(d, r)) ? "denied" : void 0;
}
function tB(e, r) {
  try {
    return m(e, r);
  } catch (o) {
    if (lqe(o)) return !0;
    throw o;
  }
}
function m(e, r) {
  if (Pke(e, r.trustedNetworkDirectories)) {
    let o = c.of(F());
    if (!o.has(e) && o.size < u) o.add(e), l("tengu_attachment_unc_read_blocked", {});
    return !0;
  }
  if (Z0(e, r, [e])) return !0;
  if (Vq(e, r)) return !0;
  return OZt(e, r, "read") !== null;
}
export { E9n, tB };
