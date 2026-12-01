// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v1, jn } from "/$bunfs/root/chunk-j1694q4f.js";
var t = {
  ccr: {
    controlChannel: !0,
    modelCatalog: !0,
    setPermissionMode: !0,
    sessionRecord: !0,
    fanout: !0,
    presence: !0,
    catchupReplay: !0,
    bashExec: !0,
    fileRead: !0,
    sendNow: !0,
    deliveryReports: !0,
  },
  ssh: {
    controlChannel: !0,
    modelCatalog: !0,
    setPermissionMode: !0,
    sessionRecord: !1,
    fanout: !1,
    presence: !1,
    catchupReplay: !1,
    bashExec: !1,
    fileRead: !0,
    sendNow: !1,
    deliveryReports: !1,
  },
  direct: {
    controlChannel: !1,
    modelCatalog: !1,
    setPermissionMode: !1,
    sessionRecord: !1,
    fanout: !1,
    presence: !1,
    catchupReplay: !1,
    bashExec: !1,
    fileRead: !1,
    sendNow: !1,
    deliveryReports: !1,
  },
};
var nis = { isRemoteMode: !1 };
function Xo() {
  return v1().remote;
}
var sln = "Stopped waiting for the session \u2014 the command may still finish there";
function vt() {
  return jn() || Xo() !== null;
}
function kJe(e, o) {
  return vt() ? o : e;
}
function Yd() {
  return itr(Xo());
}
function ZFn() {
  let e = Xo();
  return e ? m0("setPermissionMode") && !e.viewerOnly : !vt();
}
function itr(e) {
  return e?.caps?.controlChannel === !0 && !e.viewerOnly;
}
function mGt() {
  return !1;
}
function m0(e) {
  return Xo()?.caps?.[e] === !0;
}
function ois(e, o) {
  return o && !(e.isRemoteMode && e.viewerOnly);
}
function r(e) {
  return Promise.reject(Error(`sendControlRequest not yet wired for ${e} transport`));
}
function ris(e, o, s, a, n = !1) {
  if (!o.isRemoteMode) return nis;
  return {
    kind: e,
    isRemoteMode: !0,
    viewerOnly: s,
    caps: t[e],
    sessionId: a,
    ...(n && { consoleProfileBearer: n }),
    sendMessage: o.sendMessage,
    cancelRequest: o.cancelRequest,
    cancelHeldMessages: o.cancelHeldMessages ?? (() => !1),
    sendQueuedNow: o.sendQueuedNow ?? (() => Promise.resolve("failed")),
    workerSendsNow: o.workerSendsNow ?? (() => !1),
    takeBackSentMessage: o.takeBackSentMessage,
    noteSendDropped: o.noteSendDropped,
    serviceTimeMs:
      o.serviceTimeMs ??
      (() => {
        return;
      }),
    holdsSends: o.holdsSends ?? (() => !1),
    disconnect: o.disconnect,
    sendControlRequest: o.sendControlRequest ?? (() => r(e)),
    ...!1,
  };
}
export { nis, Xo, sln, vt, kJe, Yd, ZFn, itr, mGt, m0, ois, ris };
