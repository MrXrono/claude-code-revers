// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var Svo = new Ue(() => ({ laid: !1 }));
var Lhr = "ccr-triggers-2026-01-30";
function Icl(e) {
  if (!e) return;
  let t = new Date(e);
  return t.getTime() > 0 ? t : void 0;
}
function Hhr(e) {
  return e >= 200 && e < 300;
}
function Nhr(e) {
  if (e.ok) return e.data;
  throw Error(e.reason === "no-auth" ? e.detail : `triggers unavailable: ${e.reason}`);
}
export { Svo, Lhr, Icl, Hhr, Nhr };
