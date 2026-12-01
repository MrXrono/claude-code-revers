// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xt, tC } from "/$bunfs/root/chunk-xs6bnakv.js";
import { br, Uio, JO, hOe, VUt, Gc } from "/$bunfs/root/chunk-jcvt2azr.js";
function Bbr() {
  let e = tC("model"),
    t = e === "policySettings" || e === "flagSettings" ? xt().model : (VUt()?.model ?? xt().model),
    i = s.ANTHROPIC_MODEL || t || hOe() || void 0;
  return (i && YFi(i, "persisted")) || Gc();
}
function YFi(e, t) {
  if (!br(e)) return JO(e) ?? void 0;
  return Uio(e, t) ? void 0 : e;
}
export { Bbr, YFi };
