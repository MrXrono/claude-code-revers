// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { In, S, Mnn, uh } from "/$bunfs/root/chunk-jcvt2azr.js";
import { FB, wUt, f5o } from "/$bunfs/root/chunk-bnbk8hg2.js";
var _pt = "tengu_violin_willow";
function vcr() {
  try {
    let { value: e, source: o } = In(_pt, !1);
    return uh(o) ? e === !0 : void 0;
  } catch {
    return;
  }
}
function TKt() {
  try {
    return S(_pt, !1);
  } catch {
    return !1;
  }
}
function eZe() {
  return f5o() && vcr() === !0;
}
function Bxt({ cloudClient: e }) {
  if (wUt()) return "tengu_violin_wood";
  return e && vcr() === !1 ? _pt : void 0;
}
async function Ivi({ cloudClient: e }) {
  try {
    return (await FB()) && (!e || (await Mnn(_pt)));
  } catch {
    return !1;
  }
}
export { _pt, vcr, TKt, eZe, Bxt, Ivi };
