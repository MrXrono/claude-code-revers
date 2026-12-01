// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Uw, ZU, OC, XE, ou, mRe } from "/$bunfs/root/chunk-cqfv5tqt.js";
import { fn, Se, V } from "/$bunfs/root/chunk-t4sejt9g.js";
V();
async function V1n(e) {
  let s = !1,
    i = await ZU(void 0, e, () => {
      s = !0;
    });
  return s ? null : i;
}
var f = 120000,
  p = 1800000,
  g = 1e4,
  m = 3;
function S(e) {
  return !hun(e) && e.tempo === "blocked" && e.needs !== OC;
}
function hun(e) {
  return ou(e) && !(XE(e.state) === "success" && mRe(e));
}
class q2t {
  #p;
  #g;
  #s = void 0;
  #m = ze();
  #h = 0;
  #n = !1;
  #u = !0;
  #o = null;
  #e = null;
  #d = !1;
  #t = 0;
  #i = null;
  #l = 0;
  #S;
  constructor(e) {
    (this.#p = e?.sweepMs ?? g), (this.#g = e?.ignoredAfterMs ?? p);
    let s = e?.storageV5;
    this.#S = () => V1n(s);
  }
  getSnapshot = () => this.#s;
  subscribe = (e) => {
    let s = this.#m.subscribe(e);
    if ((this.#h++, !this.#n))
      if (((this.#n = !0), this.#s === void 0)) this.#r();
      else this.#f();
    let i = !1;
    return () => {
      if (i) return;
      if (((i = !0), s(), this.#h--, this.#h === 0)) this.#N();
    };
  };
  refetch = () => this.#r();
  async quiesce() {
    while (this.#e) await this.#e;
  }
  setFocused(e) {
    if (e === this.#u) return;
    if (((this.#u = e), !this.#n)) return;
    if (e) (this.#l = 0), this.#r();
    else this.#a();
  }
  recordOpenViaLeft() {
    if ((this.#c(), this.#t > 0 && Date.now() - this.#t <= f))
      c("fleet_needs_input_nudge"), (this.#t = 0);
    return this.#s;
  }
  #r() {
    if ((this.#a(), this.#e)) return ((this.#d = !0), this.#e);
    return (
      (this.#e = this.#b().finally(() => {
        if (((this.#e = null), this.#d)) (this.#d = !1), this.#r();
      })),
      this.#e
    );
  }
  async #b() {
    let e;
    try {
      e = await this.#S();
    } catch {
      e = [];
    }
    if (!this.#n) return;
    if (e !== null) this.#l = 0;
    else if (++this.#l <= m) {
      if (this.#l === 1)
        t("[fleet nudge] listing sessions failed for a reason that may pass; keeping the counts", {
          level: "warn",
        });
      if (this.#u) this.#f();
      return;
    }
    let s = e ?? [],
      i = 0,
      r = 0,
      u = 0,
      d = 0,
      h = Uw();
    for (let n of s) {
      if (n.id === h) continue;
      if (hun(n.state)) {
        if ((r++, XE(n.state.state) === "success")) u++;
        continue;
      }
      if ((d++, S(n.state))) i++;
    }
    if (i === 0) this.#c(), (this.#t = 0);
    let o = this.#s;
    if (o?.needsInput !== i || o?.done !== r || o?.succeeded !== u) {
      let n = o !== void 0 && i > o.needsInput;
      if (
        ((this.#s = { needsInput: i, done: r, succeeded: u }),
        l("tengu_fleet_nudge_state", {
          needs_input_count: i,
          done_count: r,
          succeeded_count: u,
          increased: n,
        }),
        n)
      )
        (this.#t = Date.now()), this.#_();
      this.#m.emit();
    }
    if (d > 0 && this.#u) this.#f();
  }
  #f() {
    this.#a(), (this.#o = setTimeout(() => void this.#r(), this.#p)), this.#o.unref();
  }
  #_() {
    this.#c(),
      (this.#i = setTimeout(() => {
        (this.#i = null), a("fleet_needs_input_nudge", "ignored"), (this.#t = 0);
      }, this.#g)),
      this.#i.unref();
  }
  #a() {
    if (this.#o) clearTimeout(this.#o), (this.#o = null);
  }
  #c() {
    if (this.#i) clearTimeout(this.#i), (this.#i = null);
  }
  #N() {
    this.#a(), (this.#d = !1), (this.#n = !1);
  }
}
function bjd(e, s) {
  return ((e.fleetNudgeStore ??= new q2t({ storageV5: s })), e.fleetNudgeStore);
}
var Xlr = fn(null);
function q1n() {
  let e = Se(Xlr);
  if (!e)
    throw ReferenceError(
      "useFleetNudgeStore cannot be called outside of a FleetNudgeStoreContext provider (mounted by <AppStateProvider />)",
    );
  return e;
}
export { V1n, hun, q2t, bjd, Xlr, q1n };
