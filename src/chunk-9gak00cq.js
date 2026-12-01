// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Zp, lt, OEt } from "/$bunfs/root/chunk-jw4k3cmf.js";
var s = 5000;
function y1i(e, t) {
  let o = {
    sentAhead: !1,
    negotiationDenylisted: t,
    listChangedBeforeHandler: !1,
    handlerRegistered: !1,
  };
  return (lt().toolsListAhead.set(e, o), o);
}
function xkl(e, t, o) {
  (e.page = t), (e.pageSentAtMs = o);
}
function Pkl(e) {
  if (e.page !== void 0) (e.expiry = setTimeout(n, s, e)), e.expiry.unref?.();
}
function _1i(e) {
  n(e);
}
function Okl(e) {
  let t = lt().toolsListAhead.get(e);
  if (t?.page === void 0 || t.pageSentAtMs === void 0) return;
  let o = { page: t.page, sentAtMs: t.pageSentAtMs };
  return (n(t), o);
}
function Ikl(e, t) {
  try {
    let o = lt().toolsListAhead.get(e);
    if (o !== void 0 && o.firstPageMark === void 0) o.firstPageMark = OEt(t) ?? "unmarked";
  } catch {}
}
function Mkl(e, t) {
  let o = lt().toolsListAhead.get(e);
  if (o !== void 0) o.earlyAnswer = t;
}
function S1i(e) {
  let t = lt().toolsListAhead.get(e);
  if (t === void 0) return;
  if ((n(t), t.sentAhead && !t.handlerRegistered)) t.listChangedBeforeHandler = !0;
}
function Dkl(e) {
  let t = lt().toolsListAhead.get(e);
  if (t === void 0) return !1;
  t.handlerRegistered = !0;
  let o = t.listChangedBeforeHandler;
  return ((t.listChangedBeforeHandler = !1), o);
}
function LVn(e) {
  if (e === void 0) return {};
  return {
    toolsListAhead: e.sentAhead,
    ...(e.earlyAnswer !== void 0 && { toolsListAheadEarlyAnswer: p(e.earlyAnswer) }),
    ...(e.firstPageMark !== void 0 && { toolsListFirstPageMark: p(e.firstPageMark) }),
  };
}
function Lkl(e) {
  let t = lt().toolsListAhead.get(Zp(e.client));
  return t === void 0 ? {} : { ...LVn(t), negotiationDenylisted: t.negotiationDenylisted };
}
function n(e) {
  clearTimeout(e.expiry), (e.page = void 0), (e.pageSentAtMs = void 0), (e.expiry = void 0);
}
export { y1i, xkl, Pkl, _1i, Okl, Ikl, Mkl, S1i, Dkl, LVn, Lkl };
