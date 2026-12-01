// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { setMaxListeners as p } from "events";
var aNn = 1000;
function Quo(e, r, o, { unref: t } = { unref: !0 }) {
  let n = { onExpire: e, clock: o, expiresAt: o.monotonicNow() + r, unref: t, cancel: void 0 };
  return (d(n, r), { clear: w.bind(void 0, n) });
}
function d(e, r) {
  e.cancel = e.clock.setTimeout(R.bind(void 0, e), Math.min(Math.max(0, r || 0), 2147483647), {
    unref: e.unref,
  });
}
function R(e) {
  e.cancel = void 0;
  let r = e.expiresAt - e.clock.monotonicNow();
  if (!(r > 1000)) {
    e.onExpire();
    return;
  }
  d(e, r);
}
function w(e) {
  e.cancel?.(), (e.cancel = void 0);
}
var E = 50;
function xo(e = E) {
  let r = new AbortController();
  return (p(e, r.signal), r);
}
function k(e) {
  let r = this.deref();
  e.deref()?.abort(r?.signal.reason);
}
function S(e) {
  let r = this.deref(),
    o = e.deref();
  if (r && o) r.signal.removeEventListener("abort", o);
}
var _ = new FinalizationRegistry(({ parentSignalRef: e, handler: r }) => {
    e.deref()?.removeEventListener("abort", r);
  }),
  i = new WeakMap(),
  l = new WeakMap();
function g() {
  i.delete(this), l.delete(this);
}
function c(e, r, o) {
  i.set(r.signal, r), r.signal.addEventListener("abort", g, { once: !0 });
  let t = new WeakRef(r),
    n = new WeakRef(e);
  if (e.signal.aborted) {
    o.call(n, t);
    return;
  }
  if (i.has(e.signal)) l.set(r.signal, e);
  let a = o.bind(n, t);
  e.signal.addEventListener("abort", a, { once: !0 }),
    _.register(r, { parentSignalRef: new WeakRef(e.signal), handler: a }),
    r.signal.addEventListener("abort", S.bind(n, new WeakRef(a)), { once: !0 });
}
var x = new W(() => new Set());
function Mae(e, r, o) {
  if (r === void 0) return o;
  let t = x.of(e),
    n = { controller: r };
  return (
    t.add(n),
    o.finally(() => {
      t.delete(n);
    })
  );
}
function Pd(e, r) {
  let o = xo(r);
  return (c(e, o, k), o);
}
class b6 extends AbortController {
  turnController;
  constructor(e) {
    super();
    this.turnController = e;
    p(E, this.signal), c(e, this, k);
  }
}
var m = "ask-withdrawn-by-asker",
  s = new DOMException(m, "AbortError");
function UAd(e) {
  e.abort(s);
}
function AQo(e) {
  return e.aborted && ji(e.reason) === m;
}
var u = "call-cut-by-plugin",
  C = new DOMException(u, "AbortError");
function lNn() {
  return C;
}
function dR(e) {
  let r = e.reason;
  return r instanceof Error && r.message === u;
}
function BAd(e, r) {
  let o = new b6(e);
  if (
    (o.signal.addEventListener(
      "abort",
      () => {
        if (!r.aborted && !e.signal.aborted) e.abort(o.signal.reason);
      },
      { once: !0 },
    ),
    r.aborted)
  )
    o.abort(s);
  else r.addEventListener("abort", () => o.abort(s), { once: !0 });
  return o;
}
function JR(e) {
  let r = e;
  while (r instanceof b6) r = r.turnController;
  return r;
}
function voe(e, r) {
  if (e.signal.aborted) return (r.abort(e.signal.reason), () => {});
  let o = () => r.abort(e.signal.reason);
  return (
    e.signal.addEventListener("abort", o, { once: !0 }),
    () => e.signal.removeEventListener("abort", o)
  );
}
function Zuo(e, r, o) {
  e.signal.addEventListener(
    "abort",
    () => {
      if (!o.aborted && !r.signal.aborted) r.abort(e.signal.reason);
    },
    { once: !0 },
  );
}
var v = {
  "user-cancel": new DOMException("user-cancel", "AbortError"),
  "remote-cancel": new DOMException("remote-cancel", "AbortError"),
  shutdown: new DOMException("shutdown", "AbortError"),
  interrupt: new DOMException("interrupt", "AbortError"),
  "turn-abort": new DOMException("turn-abort", "AbortError"),
  background: new DOMException("background", "AbortError"),
  "refusal-fallback-edit": new DOMException("refusal-fallback-edit", "AbortError"),
  "recovery-timeout": new DOMException("recovery-timeout", "AbortError"),
  "permission-stop": new DOMException("permission-stop", "AbortError"),
  "safety-monitor-block": new DOMException("safety-monitor-block", "AbortError"),
};
function Ml(e) {
  return v[e];
}
function ji(e) {
  return e instanceof DOMException && e.name === "AbortError" ? e.message : e;
}
async function jAd(e, r, o) {
  let t = uin(r, (n) => ji(n) !== "interrupt");
  try {
    return await gn(e, t.signal, o);
  } finally {
    t.release();
  }
}
function uin(e, r) {
  let o = new AbortController();
  function t() {
    if (r(e.reason)) o.abort();
  }
  if (e.aborted) t();
  else e.addEventListener("abort", t, { once: !0 });
  return { signal: o.signal, release: () => e.removeEventListener("abort", t) };
}
var y = new Set([
  "user-cancel",
  "remote-cancel",
  "shutdown",
  "interrupt",
  "turn-abort",
  "safety-monitor-block",
]);
function CQo(e) {
  return y.has(ji(e));
}
var O = new Set(["user-cancel", "remote-cancel"]);
function NIe(e) {
  return O.has(ji(e));
}
var T = new Set(["remote-cancel", "interrupt"]);
function WAd(e) {
  return T.has(ji(e));
}
var h = new Set([
  "interrupt",
  "turn-abort",
  "refusal-fallback-edit",
  "permission-stop",
  "safety-monitor-block",
  u,
]);
function eUe(e) {
  return h.has(ji(e));
}
function uO(e) {
  return ji(e.reason) === "shutdown" ? !0 : void 0;
}
var b = "server-fallback-tombstone";
function mV(e) {
  return e.aborted && ji(e.reason) === b;
}
var M = new DOMException(b, "AbortError");
function dNn() {
  return M;
}
var A = "subagent-park",
  D = new DOMException(A, "AbortError");
function GAd() {
  return D;
}
function a1a(e) {
  return e.aborted && ji(e.reason) === A;
}
function UEe(e) {
  switch (ji(e)) {
    case "user-cancel":
      return "user_cancel";
    case "remote-cancel":
      return "remote_cancel";
    case "shutdown":
      return "shutdown";
    case "interrupt":
      return "interrupt";
    case "turn-abort":
      return "interrupt";
    case "background":
      return "background";
    case "recovery-timeout":
      return "recovery_timeout";
    case "permission-stop":
      return "turn_teardown";
    case b:
      return "server_fallback_tombstone";
    case A:
      return "subagent_park";
    default:
      return "turn_teardown";
  }
}
function zAd(e) {
  switch (e) {
    case "user_cancel":
    case "remote_cancel":
    case "shutdown":
    case "interrupt":
    case "background":
    case "subagent_park":
      return !0;
    case "turn_teardown":
    case "recovery_timeout":
    case "server_fallback_tombstone":
      return !1;
  }
}
function L(e) {
  let r = this.deref(),
    o = e.deref();
  if (!r || !o) return;
  if ((l.delete(o.signal), CQo(r.signal.reason))) o.abort(r.signal.reason);
}
var f = 600000;
function ndi(e) {
  if (Number.isNaN(e)) return f;
  return Math.min(3600000, Math.max(f, Math.round(e * 1.5)));
}
function N(e) {
  e.deref()?.abort(Ml("recovery-timeout"));
}
function Dns(e, r, o) {
  return Quo(N.bind(void 0, new WeakRef(e)), r, o);
}
function KAd(e, r, o) {
  let t = xo();
  if ((c(e, t, L), t.signal.aborted)) return t;
  return (t.signal.addEventListener("abort", Dns(t, r, o).clear, { once: !0 }), t);
}
export {
  aNn,
  Quo,
  xo,
  Mae,
  Pd,
  b6,
  UAd,
  AQo,
  lNn,
  dR,
  BAd,
  JR,
  voe,
  Zuo,
  Ml,
  ji,
  jAd,
  uin,
  CQo,
  NIe,
  WAd,
  eUe,
  uO,
  mV,
  dNn,
  GAd,
  a1a,
  UEe,
  zAd,
  ndi,
  Dns,
  KAd,
};
