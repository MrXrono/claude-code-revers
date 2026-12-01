// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { uHr, qJi } from "/$bunfs/root/chunk-eb1tn1z8.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { bJe, cP } from "/$bunfs/root/chunk-16659z4r.js";
function Kgr(e) {
  let o = e.trim();
  return o !== "" && !o.startsWith("/");
}
var kIi = () => !1;
var vIi = () => cP() && !bJe() && Vt("tengu_quiet_ember", kIi());
var Vgr = {
  name: "cc-plugin-responsive-mode",
  displayName: "Responsive mode",
  summary: "A short reply before Claude works",
  category: "model-input",
  description:
    "Responsive mode: Claude replies to you in a sentence before thinking or using tools, on every prompt",
  isAvailable: vIi,
  defaultEnabled: !1,
};
function sbs({ text: e, pastedContents: o, isSentByPerson: r, wait: t }) {
  if (!r || t || !Kgr(e)) return !1;
  try {
    return qJi(e, o).length === 0 && uHr(Vgr.name);
  } catch (n) {
    return (i(H(n)), !1);
  }
}
export { Kgr, kIi, vIi, Vgr, sbs };
