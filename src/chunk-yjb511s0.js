// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Zan } from "/$bunfs/root/chunk-16659z4r.js";
import { lu, ess } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
class a {
  active = void 0;
  transportPersists = void 0;
  hostedWorker = !1;
  transportHasStored = !1;
  hostOwnedLocalStdin = !1;
  setActive(e) {
    (this.active = e),
      (this.transportPersists = e?.persistsOutboundFrames),
      (this.hostedWorker = e?.isHostedWorker === !0),
      (this.transportHasStored ||= e?.persistsOutboundFrames === !0),
      (this.hostOwnedLocalStdin = !1);
  }
  remoteBridgeLive = null;
  bridgeMayBeLive() {
    return this.remoteBridgeLive === null || this.remoteBridgeLive();
  }
  markLocalTransport() {
    this.transportPersists = !1;
  }
  markHeadlessStart(e) {
    this.hostOwnedLocalStdin = !e.sdkUrl && e.readsProcessStdin && !Zan();
  }
}
var Cg = new Ue(() => new a());
function vh(e) {
  return ess({ hostedWorker: N8t(e), transportPersists: Cg.of(e).transportPersists });
}
function f0e(e) {
  return N8t(e) || Cg.of(e).transportPersists !== !1;
}
function H8t(e) {
  let r = Cg.of(e);
  return r.hostOwnedLocalStdin && r.transportPersists === !1 && !N8t(e) && !Zan();
}
function uNr(e) {
  return lu() && Cg.of(e).transportPersists === !0;
}
function N8t(e) {
  return e.host.launchOptions.diskless() || Cg.of(e).hostedWorker;
}
function QQi(e) {
  let r = Cg.of(e);
  return (
    s.CLAUDE_CODE_REMOTE === !0 || r.transportHasStored || vh(e) || r.remoteBridgeLive?.() === !0
  );
}
function Vs(e) {
  return vh(e) || Cg.of(e).bridgeMayBeLive();
}
function vot(e) {
  return Cg.of(e).transportPersists !== !1;
}
function fNr(e) {
  return f0e(e);
}
function k_t(e) {
  return e.redactsPersistedLane() || vot(e.session);
}
function ZQi(e, r) {
  return vh(e) ? [] : r;
}
function pNr(e, r, o, d = "last") {
  try {
    if (!vh(e)) return d === "first" ? [r, ...o] : [...o, r];
    for (let n of o) t(`error_during_execution detail: ${n}`, { level: "error" });
    return [r];
  } catch (n) {
    return (i(H(n)), [r]);
  }
}
function p0e(e, r, o) {
  return vh(e) ? o : r;
}
export { Cg, vh, f0e, H8t, uNr, N8t, QQi, Vs, vot, fNr, k_t, ZQi, pNr, p0e };
