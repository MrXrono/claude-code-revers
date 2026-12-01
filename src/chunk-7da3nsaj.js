// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { EZ } from "/$bunfs/root/chunk-xs6bnakv.js";
function WDe() {
  return S("tengu_toasty_phoenix", !1);
}
function o$i() {
  return EZ("remoteMessageReceipts").find(
    ({ source: e, value: t }) => e !== "flagSettings" || t === "off",
  );
}
function BCo() {
  return o$i()?.value ?? "on";
}
function EKn() {
  return !gt() && BCo() !== "off";
}
function jCo() {
  return WDe() && EKn();
}
export { WDe, o$i, BCo, EKn, jCo };
