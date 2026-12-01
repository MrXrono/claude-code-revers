// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zpo, T2a, R2a } from "/$bunfs/root/chunk-z5temhpa.js";
import {
  ht,
  In,
  S,
  oOa,
  Bnn,
  FOa,
  LBt,
  uti,
  UOa,
  Qao,
  bye,
  Zao,
  U$,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Jso } from "/$bunfs/root/chunk-f8710gh2.js";
import { pNo } from "/$bunfs/root/chunk-8dgdhfgj.js";
var k = "tengu_log_datadog_events",
  c = "tengu_quizzical_giraffe",
  y = new Set([
    "tengu_started",
    "tengu_oauth_success",
    "tengu_oauth_token_refresh_lock_acquiring",
    "tengu_oauth_token_refresh_starting",
    "tengu_oauth_token_refresh_success",
    "tengu_oauth_token_refresh_failure",
    "tengu_oauth_token_refresh_race_recovered",
    "tengu_oauth_refresh_token_cleared_on_disk",
    "tengu_api_error",
    "tengu_feature_bad",
    "tengu_feature_sad",
  ]);
function R() {
  if (LBt("datadog")) return !1;
  try {
    return S(k, !1);
  } catch {
    return !1;
  }
}
function g(e, n) {
  if (!y.has(e)) return n;
  try {
    let { value: o, source: r } = In(c, !1),
      a = r === "fallback" || r === "disabled";
    return { ...n, [c]: p(a ? "unset" : o === !0 ? "on" : "off") };
  } catch {
    return n;
  }
}
function _(e, n, o) {
  return n;
}
function m(e, n) {
  let o = UOa(e);
  if (o === 0 || e !== "tengu_feature_ok" || n.feature_name === void 0) return o;
  let r = Qao(uti()[`${e}:${n.feature_name}`]?.sample_rate);
  if (r === null) return o;
  return o === null ? r : o * r;
}
function E(e) {
  return e || bye();
}
function h(e, n) {
  if (n === null) return e;
  let o = e.sample_rate;
  return { ...e, sample_rate: typeof o === "number" && o > 0 && o < 1 ? o * n : n };
}
function v(e, n) {}
function M() {
  try {
    let e = R2a();
    return e === void 0 ? ht() : (e.runningModel ??= ht());
  } catch {
    return;
  }
}
function f(e, n, o, r) {
  let a = r();
  if (!E(a)) return;
  let i = M(),
    l = g(e, _(e, pNo(n, i), i)),
    u = h(l, o);
  FOa(i, () => {
    if (a) Jso(e, zpo(u));
    Zao(e, u), v(e, u);
  });
}
var s = !1;
function L(e, n, o) {
  if (s) {
    t(
      `logEvent reentered while collecting metadata \u2014 dropped ${e}. A getEventMetadata dependency (model/betas/auth) called logEvent synchronously; defer it (queueMicrotask) or move it out of the metadata path.`,
      { level: "error" },
    );
    return;
  }
  s = !0;
  try {
    let r = m(e, n);
    if (r === 0) return;
    if (oOa()) {
      f(e, n, r, o);
      return;
    }
    let a = () => {
      s = !0;
      try {
        f(e, n, r, o);
      } finally {
        s = !1;
      }
    };
    Bnn().then(a, a);
  } finally {
    s = !1;
  }
}
async function A(e, n, o) {
  let r = m(e, n);
  if (r === 0) return;
  if (!oOa()) await Bnn();
  let a = o();
  if (!E(a)) return;
  let i = M(),
    l = g(e, _(e, pNo(n, i), i)),
    u = h(l, r),
    d = [];
  FOa(i, () => {
    if (a) d.push(Jso(e, zpo(u)));
    d.push(U$(e, u)), v(e, u);
  }),
    await Promise.all(d);
}
function ADe() {
  T2a(b(R));
}
function b(e) {
  return { logEvent: (n, o) => L(n, o, e), logEventAsync: (n, o) => A(n, o, e) };
}
export { ADe };
