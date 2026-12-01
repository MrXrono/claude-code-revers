// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Pm, I_ } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ba, iz, Y3 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Txe } from "/$bunfs/root/chunk-g0dsy2b0.js";
function dSo(e) {
  return Pm((d, i, o) => {
    if (!o) return;
    s(o, e),
      l("tengu_refusal_fallback_latch_reset", {
        source: p(i),
        restored_to_explicit_override: o.restoredToExplicitOverride,
        model_scope: p(Txe(o.fallbackModel)),
      });
  });
}
function lZa(e) {
  return Pm((d, i, o) => {
    if (o) e();
  });
}
function s(e, d) {
  let i, o;
  if (
    (d((t) => {
      let r = e.overrideValue ?? e.forSessionValue ?? e.appStateModel,
        a = Ba() ? iz(r, t.fastMode) : !!t.fastMode;
      return (
        (i = t.fastMode),
        (o = a),
        t.mainLoopModel === e.appStateModel &&
        t.mainLoopModelForSession === e.forSessionValue &&
        a === !!t.fastMode
          ? t
          : {
              ...t,
              mainLoopModel: e.appStateModel,
              mainLoopModelForSession: e.forSessionValue,
              fastMode: a,
            }
      );
    }),
    o !== void 0)
  )
    Y3(i, o);
  I_(e.overrideValue);
}
export { dSo, lZa };
