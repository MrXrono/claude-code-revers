// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Spi, Tb } from "/$bunfs/root/chunk-j1694q4f.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Wh } from "/$bunfs/root/chunk-km97xqf9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { F7s, uE } from "/$bunfs/root/chunk-gtkb116k.js";
function mro() {
  let r = !1;
  try {
    r = Wh();
  } catch (o) {
    i(o);
  }
  try {
    return r && F7s();
  } catch (o) {
    return (i(o), !0);
  }
}
function cE() {
  if (!mro()) return !1;
  try {
    return uE() === "unanswered";
  } catch (r) {
    return (i(r), !0);
  }
}
function FOn() {
  try {
    Z().organizationAsk.hasHeld = !0;
  } catch (r) {
    i(r);
  }
}
function FEa(r) {
  return "origin" in r && r.origin === "server";
}
function hro(r) {
  return (Tb()?.[r] ?? []).filter(FEa);
}
function gat() {
  return hro("PreToolUse").length > 0;
}
function Dge() {
  return Spi() || gat();
}
function Kdd() {
  return Spi() && !gat();
}
export { mro, cE, FOn, FEa, hro, gat, Dge, Kdd };
