// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { $ye } from "/$bunfs/root/chunk-we8hdwty.js";
import { Wn } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { MQl, DQl } from "/$bunfs/root/chunk-j4fjspf9.js";
import { nyn } from "/$bunfs/root/chunk-3n8x7271.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
var o = /^ht1_[0-9a-f]{32}$/,
  dWi = "linked-computer/",
  cWi = "desktop-app";
function Xxo(e) {
  let t = nyn + dWi,
    [s, n] =
      e.serverName === Wn && e.transportFingerprint?.startsWith(t)
        ? e.transportFingerprint.slice(t.length).split(/\/(.*)/s)
        : [];
  return s && n ? { hostName: s, server: n } : void 0;
}
function _Tr(e) {
  return e.serverName === Wn && e.transportFingerprint === nyn + cWi;
}
function aTl(e) {
  return Xxo(e) !== void 0 || _Tr(e);
}
function B1e(e) {
  return (e.serverName === Wn && o.test(e.mcpTaskId)) || Xxo(e) !== void 0;
}
function lTl(e) {
  return We() && e.transportFingerprint === nyn + e.serverName;
}
function STr(e, t) {
  return Object.values(e.all()).find((s) => {
    if (s.type !== "mcp_task" || s.status !== "running" || s.mcpTaskId !== t.mcpTaskId) return !1;
    let n = Xxo(s);
    return t.server === void 0 ? _Tr(s) : n?.hostName === t.hostName && n.server === t.server;
  });
}
function uWi(e) {
  for (let t of Object.values(e)) if (t.type === "mcp_task" && B1e(t)) t.pollerWait?.look();
}
function Qgn(e) {
  return (e === "linked_computer" ? DQl() : MQl()) && $ye("allow_mcp_task_worker_wake");
}
var fWi = {
  open: `

This call offered no background task, because as many tasks are open or starting as this conversation allows. If the tool runs only as a background task, call it again after some of them have ended.`,
  since_person: `

This call offered no background task, because as many tasks have started since the user last wrote, or are starting, as this conversation allows. If the tool runs only as a background task, tell the user where things stand; it can run after their next message.`,
};
class r {
  #e;
  #n = 0;
  #s = 0;
  #h = 0;
  #t = 0;
  #r = 0;
  #o = () => !0;
  #i = !1;
  #a = !1;
  #d = new Set();
  #c = () => {};
  set(e, t, s, n = e) {
    (this.#e = e),
      (this.#n = 0),
      (this.#h = this.#t = Math.max(e - n, 0)),
      (this.#s = Math.min(s ?? this.#t, e)),
      (this.#i = this.#a = !1),
      this.#d.clear(),
      (this.#c = t),
      (this.#o = () => !0);
  }
  keepsRecords(e) {
    this.#o = e;
  }
  callsUnderWay() {
    return this.#r;
  }
  sinceAPersonWrote() {
    return Math.min(this.#n + (this.#i || !this.#a ? this.#s : this.#t), this.#e ?? 0);
  }
  personWrote() {
    let e = this.sinceAPersonWrote();
    (this.#t = Math.min(this.#u(), this.#h)),
      (this.#s = Math.min(e, this.#t)),
      (this.#n = 0),
      this.#d.clear();
  }
  personsOwnMessage() {
    this.#s = this.#t = 0;
  }
  toldOfAFinishedTask() {
    if (this.#a && !this.#i) this.#s = Math.max(this.#s, this.#t);
    this.#i = !0;
  }
  take() {
    if (this.#e === void 0) return;
    if (((this.#a = !0), this.usedUpAt() === void 0)) {
      this.#n++;
      return;
    }
    return (this.#p("since_person"), this.#e);
  }
  offer() {
    let e =
      this.#e !== void 0 && this.#u() + this.#r >= this.#e
        ? "since_person"
        : this.#o(!1)
          ? void 0
          : "open";
    if (e !== void 0) return (this.#p(e), e);
    return (this.#r++, () => void this.#r--);
  }
  hasRoom(e) {
    let t = this.#o(e);
    if (!t && !e) this.#p("open");
    return t;
  }
  mayOffer() {
    if (this.usedUpAt() === void 0) return !0;
    return (this.#p("since_person"), !1);
  }
  usedUpAt() {
    return this.#e !== void 0 && this.#u() >= this.#e ? this.#e : void 0;
  }
  #u() {
    return this.#n + (this.#i ? this.#s : this.#t);
  }
  #p(e) {
    if (!this.#d.has(e)) this.#d.add(e), this.#c(e);
  }
}
var i = new Ue(() => new r());
function dTl(e = !1) {
  let t = i.peek(F());
  return (
    t === void 0 || (e ? t.usedUpAt() !== void 0 || t.hasRoom(!0) : t.mayOffer() && t.hasRoom(!1))
  );
}
function cTl() {
  return i.peek(F())?.offer();
}
function pWi() {
  return i.peek(F())?.take();
}
export { dWi, cWi, Xxo, _Tr, aTl, B1e, lTl, STr, uWi, Qgn, fWi, dTl, cTl, pWi };
