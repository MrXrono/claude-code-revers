// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { I_, hMe, ymo, qtr, Inr, I6a, $pi, Vut } from "/$bunfs/root/chunk-j1694q4f.js";
import { bD, J3, C2e, sao, ZP } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { UFa, Jn, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { cCd } from "/$bunfs/root/chunk-hwwp0pj5.js";
import { FZr } from "/$bunfs/root/chunk-q25ar9dv.js";
import { XCa } from "/$bunfs/root/chunk-f8710gh2.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
function bLd() {
  return [ve(), ...cCd.map((e) => FZr(e) ?? process.env[e])];
}
function uKd(e) {
  if (!Lt(bLd(), e)) Mqn(ve());
}
function Mqn(e) {
  if (
    (qtr(),
    J3(),
    (Jn().providerCache = UFa()),
    I6a(),
    $pi(),
    Vut().clear(),
    C2e(),
    sao(),
    XCa(),
    e === "firstParty")
  )
    ZP();
}
async function fKd({ newModel: e, permissions: o }) {
  if (!o) return null;
  if (bD(e)) return null;
  let r = await import("/$bunfs/root/chunk-7gh0he15.js"),
    i = Y(o).mode;
  if (!r.isAutoModeActive() && i !== "auto") return null;
  r.setAutoModeActive(!1),
    Inr(i, "default"),
    o.setToolPermissionContext((s) => ({ ...s, mode: "default", prePlanMode: void 0 }));
  let n = "Auto mode is unavailable for this model; reverted to default permissions.";
  return (t(`[3p-switch] ${n}`), n);
}
function pKd(e, o) {
  hMe(), I_(e), ymo(e), o?.(e);
}
export { bLd, uKd, Mqn, fKd, pKd };
