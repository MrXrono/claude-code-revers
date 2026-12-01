// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var n = se({ accepted: !1 }, (e) => {
  e.accepted = !1;
});
function pe() {
  return n.accepted;
}
function zs() {
  return n.accepted;
}
function nx() {
  return zs();
}
function Can() {
  return pe();
}
var t = { isOn: void 0 };
function mxd(e) {
  t.isOn = e;
}
function jZ() {
  if (n.accepted)
    try {
      return t.isOn?.() === !0;
    } catch {
      return !1;
    }
  return !1;
}
function Rza(e) {
  n.accepted = e;
}
export { pe, zs, nx, Can, mxd, jZ, Rza };
