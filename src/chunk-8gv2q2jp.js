// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _u, ET, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Xo, Yd } from "/$bunfs/root/chunk-3e8h0aht.js";
import { an, _Oe } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ar } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { i7 } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { mD } from "/$bunfs/root/chunk-br9k2f97.js";
import { l9 } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { lhe, f3e, ibe, kRe, Avn, Cvn, Rot, d7n } from "/$bunfs/root/chunk-nmxv13n0.js";
import { M_r } from "/$bunfs/root/chunk-sryq76q3.js";
import { L_r } from "/$bunfs/root/chunk-zs6bhnej.js";
import { Do } from "/$bunfs/root/chunk-h56r03bj.js";
function aLi(t, n = !1) {
  return `${Avn(t)} Run ${Cvn(t)}${n ? " in an interactive terminal session" : ""} to review and enable, then set it as the advisor.`;
}
function Rmn(t, n, s, u, o, f = !0, d = !1, m = []) {
  let a = Yd(),
    e = n === "off" ? void 0 : Do(n),
    c = e === void 0 || f3e(e);
  if (
    (l("tengu_advisor_command", {
      advisor: e === void 0 ? w("off") : c ? an(n) : kRe(e) ? w("consent_pending") : w("invalid"),
      remote: a,
    }),
    !a && Xo())
  )
    return "The advisor can't be changed from this client \u2014 this connection is view-only or has no control channel";
  let v = a
    ? " (this session only)"
    : f
      ? ""
      : " for this session \u2014 run /advisor in the terminal to change your default";
  if (e === void 0) {
    if ((u((r) => (r.advisorModel === void 0 ? r : { ...r, advisorModel: void 0 })), a))
      Xo()
        ?.sendControlRequest({ subtype: "apply_flag_settings", settings: { advisorModel: null } })
        .catch(i);
    else if ((S(t, ""), f)) pr("userSettings", { advisorModel: void 0 }, void 0, o).then(mD);
    return `Advisor disabled${v}${y(m, void 0, s)}`;
  }
  if (!c) {
    if (kRe(e)) return aLi(e, d);
    let r = [...ibe(), "off"].join(", ");
    return `${ar(_Oe(e))} can't be used as an advisor. Options: ${r}`;
  }
  if ((u((r) => (r.advisorModel === e ? r : { ...r, advisorModel: e })), a))
    Xo()
      ?.sendControlRequest({ subtype: "apply_flag_settings", settings: { advisorModel: e } })
      .catch(i);
  else if ((S(t, e), f)) pr("userSettings", { advisorModel: e }, void 0, o).then(mD);
  let g = ar(_Oe(e)),
    h = ar(_Oe(s)),
    p = `Advisor set to ${g}${v}`;
  if (!lhe(s))
    p += `
Note: the current main model (${h}) doesn't support the advisor. It turns on when you switch to a supported main model.`;
  else if (!Rot(s, e))
    p += `
Note: ${g} is less capable than the current main model (${h}), so the advisor will not activate. Choose a more capable advisor, or switch to a smaller main model.`;
  return p + y(m, e, s);
}
function y(t, n, s) {
  let u = er(),
    o = u.advisorHeld ?? L_r(d7n(t));
  if (o === void 0) return "";
  if (o.refused)
    return n === void 0
      ? ""
      : `
The API refused the advisor for the current conversation, so it runs without one until /clear or /compact; the setting applies from there and in new conversations.`;
  let f = l9(u, s);
  if (o.model === void 0 && f) return "";
  if (o.viaToolChange && (f || (o.inFallback !== !0 && o.model !== void 0)))
    return o.model !== void 0 && n !== void 0 && !i7(n, o.model)
      ? `
The current conversation keeps ${ar(_Oe(o.model))} as its advisor model until /clear or /compact, so the tool it has already declared stays unchanged; turning the advisor on or off applies right away.`
      : "";
  let d = d7n(t),
    m = d !== void 0 && !d.available && d.toolChange && !d.byBase,
    a = o.standby === !0 && d === void 0,
    e = m || a ? void 0 : o.model;
  if (e === n || (e !== void 0 && n !== void 0 && i7(n, e))) return "";
  return `
The current conversation ${e === void 0 ? "runs without the advisor" : `keeps ${ar(_Oe(e))} as its advisor`} until /clear or /compact, so the prompt it has already sent stays unchanged; the new setting applies from there and in new conversations.`;
}
function S(t, n) {
  ET({ ...(_u() ?? {}), advisorModel: n }), M_r(t, n);
}
export { aLi, Rmn };
