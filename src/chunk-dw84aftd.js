// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { o9e, mkt, r9e } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { D0, MMl, _q } from "/$bunfs/root/chunk-80fdvzwc.js";
import { FF } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { val } from "/$bunfs/root/chunk-vb5g9jt4.js";
import { c5, GEo } from "/$bunfs/root/chunk-jkcq25s4.js";
function nRi(o, e, { trigger: n, offerBypass: i = !0 } = {}) {
  let t = oRi(o, e, { offerBypass: i });
  return { level: o, currentMode: e.mode, nextMode: t, context: FF(e.mode, t, e, n) };
}
function oRi(o, e, { offerBypass: n = !0 } = {}) {
  let i = e.mode === "plan" ? (e.prePlanMode ?? "plan") : e.mode,
    t = o9e(
      o,
      {
        isAutoModeAvailable: c5(e),
        isBypassPermissionsModeAvailable:
          n && GEo(e) && (i === "bypassPermissions" || r9e() === void 0),
      },
      e.proactivityBaseline?.mode,
    ),
    r = e.proactivityBaseline?.mode,
    a = r === "acceptEdits" ? r : _q(e) ? void 0 : i;
  return mkt(o, t, a) === void 0 ? t : "default";
}
function bal(o, e, n, { offerBypass: i = !0 } = {}) {
  let t;
  if (
    (e((r) => {
      if (r.proactivityLevel === o) return r;
      let a = nRi(o, r.toolPermissionContext, { offerBypass: i });
      return (
        (t = {
          from: r.proactivityLevel,
          toMode: a.nextMode,
          modeChanged: a.nextMode !== a.currentMode,
        }),
        {
          ...r,
          proactivityLevel: o,
          toolPermissionContext: {
            ...a.context,
            mode: a.nextMode,
            startupModeDecidedByProactivityLevel: void 0,
          },
        }
      );
    }),
    t === void 0)
  )
    return;
  if (
    (s(o, n, { source: "sdk_host", from: t.from, toMode: t.toMode }),
    t.modeChanged || MMl(t.from, o))
  )
    setImmediate(() => {
      D0.emit();
    });
}
function s(o, e, { source: n, from: i, toMode: t }) {
  val(o, e),
    l("tengu_proactivity_cycle", { level: p(o), from: p(i), to_mode: p(t), source: p(n) }),
    c("proactivity_cycle");
}
export { nRi, oRi, bal };
