// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
function p() {
  return Br({
    value: "",
    active: !1,
    launchWarning: null,
    linkSuppliedTexts: new Set(),
    submittedLinkPrefill: null,
    slashLinesUnderLinkWarning: new Set(),
    submittedUnderLinkWarning: !1,
    vimMode: "INSERT",
    stash: null,
    cameBack: !1,
    isShellMode: !1,
    requestedMode: null,
  });
}
var a = new Ue(() => p());
function jy(t) {
  return a.of(t);
}
function JX(t) {
  return jy(t).getState().value;
}
function pIt(t, n) {
  t.setState((e) => {
    if (e.value === n) return e;
    if (e.value !== "" && n === "") {
      let o = e.value.trim(),
        r =
          e.launchWarning?.type === "deep-link" && e.launchWarning.text === void 0
            ? new Set(e.linkSuppliedTexts).add(o)
            : e.linkSuppliedTexts,
        i =
          e.launchWarning?.type === "deep-link" && o.startsWith("/")
            ? new Set(e.slashLinesUnderLinkWarning).add(o)
            : e.slashLinesUnderLinkWarning;
      return {
        ...e,
        value: n,
        launchWarning: null,
        linkSuppliedTexts: r,
        submittedLinkPrefill: r.has(o) ? e.value : null,
        slashLinesUnderLinkWarning: i,
        submittedUnderLinkWarning: i.has(o),
        cameBack: !1,
      };
    }
    return { ...e, value: n };
  });
}
function xPo(t) {
  return jy(t).getState().launchWarning?.type === "continued";
}
function fxs(t) {
  return jy(t).getState().submittedLinkPrefill;
}
function wzi(t) {
  return jy(t).getState().submittedUnderLinkWarning;
}
function bzi(t) {
  return jy(t).getState().linkSuppliedTexts.size > 0;
}
function PPo({ session: t, promptSource: n }) {
  return n === "suggestion_accepted" || fxs(t) !== null;
}
function kzi(t, n, e) {
  jy(t).setState((o) => {
    let r = e.trim();
    if (r === "" || o.linkSuppliedTexts.has(r) || !o.linkSuppliedTexts.has(n.trim())) return o;
    return { ...o, linkSuppliedTexts: new Set(o.linkSuppliedTexts).add(r) };
  });
}
function lwe(t, n) {
  pIt(jy(t), n);
}
function Eyn(t, n) {
  jy(t).setState((e) => ({ ...e, requestedMode: n }));
}
function vzi(t, n) {
  t.setState((e) => (e.stash === n ? e : { ...e, stash: n }));
}
function Ezi(t, n) {
  t.setState((e) => (e.isShellMode === n ? e : { ...e, isShellMode: n }));
}
function y6t(t) {
  let { isShellMode: n, vimMode: e } = t.getState();
  return !n && e === "INSERT";
}
function OPo(t, n, e) {
  t.setState((o) => (o.active === n && !e ? o : { ...o, active: n, tookKey: n ? e : o.tookKey }));
}
function pxs(t, n) {
  OPo(jy(t), n);
}
function EAl(t, n) {
  t.setState((e) => {
    let o = n && e.value !== "";
    return e.cameBack === o ? e : { ...e, cameBack: o };
  });
}
function IPo(t, n) {
  jy(t).setState((e) => (e.vimMode === n ? e : { ...e, vimMode: n }));
}
function mxs(t, n) {
  t.setState((e) => {
    let o = n.type === "deep-link" ? n.text?.trim() : void 0,
      r =
        o === void 0 || e.linkSuppliedTexts.has(o)
          ? e.linkSuppliedTexts
          : new Set(e.linkSuppliedTexts).add(o),
      i =
        e.launchWarning?.type === n.type && e.launchWarning.prefillLength === n.prefillLength
          ? e.launchWarning
          : n;
    return i === e.launchWarning && r === e.linkSuppliedTexts
      ? e
      : { ...e, launchWarning: i, linkSuppliedTexts: r };
  });
}
function Tzi(t, n) {
  mxs(jy(t), n);
}
export {
  jy,
  JX,
  pIt,
  xPo,
  fxs,
  wzi,
  bzi,
  PPo,
  kzi,
  lwe,
  Eyn,
  vzi,
  Ezi,
  y6t,
  OPo,
  pxs,
  EAl,
  IPo,
  mxs,
  Tzi,
};
