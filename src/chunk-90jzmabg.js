// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { fn, Se, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
V();
function y() {
  let u = Br(p);
  let b = new l();
  return (
    u.subscribe(() => {
      if (u.getState().voiceState !== "recording") b.reset();
    }),
    { store: u, levelSmoother: b }
  );
}
var p = {
  voiceState: "idle",
  voiceError: null,
  voiceInterimTranscript: "",
  voiceAudioLevels: [],
  voiceWarmingUp: !1,
  awaitingVoiceSubmitDoubleTap: !1,
};
class l {
  #e = 0;
  #o;
  #t = -1;
  next(o, t, r, i) {
    if (r !== this.#o || i > this.#t)
      (this.#o = r), (this.#t = Math.max(this.#t, i)), (this.#e = this.#e * t + o * (1 - t));
    return this.#e;
  }
  reset() {
    (this.#e = 0), (this.#o = void 0), (this.#t = -1);
  }
}
var c = fn(null);
function Qps(o) {
  let i = v(3),
    { children: t } = o,
    [r] = _(y),
    a;
  if (i[0] !== t || i[1] !== r)
    (a = e(c.Provider, { value: r, children: t })), (i[0] = t), (i[1] = r), (i[2] = a);
  else a = i[2];
  return a;
}
function n() {
  let o = Se(c);
  if (!o) {
    throw Error("useVoiceState must be used within a VoiceProvider");
  }
  return o;
}
function aKt() {
  return n().store;
}
function Eki() {
  return n().levelSmoother;
}
function qv(o) {
  let r = v(3),
    t = aKt(),
    i;
  if (r[0] !== o || r[1] !== t) (i = () => o(t.getState())), (r[0] = o), (r[1] = t), (r[2] = i);
  else i = r[2];
  let a = i;
  return Pt(t.subscribe, a, a);
}
function Rdr() {
  return aKt().setState;
}
function Uqe() {
  return aKt().getState;
}
export { Qps, aKt, Eki, qv, Rdr, Uqe };
