// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ht, wMn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { __, nH } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { HTs, MOt, get } from "/$bunfs/root/chunk-1kxjqdhe.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
class x {
  #e = !1;
  #o = !1;
  get autoModeCheckRan() {
    return this.#e;
  }
  get isLaunchRun() {
    return !this.#o;
  }
  claimAutoModeCheck() {
    if (this.#e) return !1;
    return ((this.#e = !0), !0);
  }
  rearmAutoModeCheck() {
    (this.#e = !1), (this.#o = !0);
  }
  reset() {
    (this.#e = !1), (this.#o = !1);
  }
}
var C = new W(() => new x());
function zWn(e) {
  return {
    key: "auto-mode-gate-notification",
    kind: "warning",
    text: e,
    color: "warning",
    priority: "high",
  };
}
async function KWn(e, n, t, s, a) {
  let d = C.of(e);
  if (!d.claimAutoModeCheck()) return;
  let { updateContext: l, notification: r } = await MOt(n, s, d.isLaunchRun);
  if (
    (t((u) => {
      let f = l(u.toolPermissionContext),
        o = f === u.toolPermissionContext ? u : { ...u, toolPermissionContext: f };
      if (!r || a) return o;
      return {
        ...o,
        notifications: { ...o.notifications, queue: [...o.notifications.queue, zWn(r)] },
      };
    }),
    r && a)
  )
    a(zWn(r));
}
function Ffr(e) {
  C.of(e).rearmAutoModeCheck();
}
function Ubo(e, n) {
  return (e.isAutoModeAvailable === !1 || Boolean(n) || wMn(ht())) && __();
}
function BAi(e, n, t, s) {
  return M(e, n, t, s, !1);
}
function Wfn(e, n, t, s) {
  return M(e, n, t, s, !0);
}
async function gsl(e, n, t, s) {
  switch (await BAi(e, n, t, s)) {
    case "not-due":
    case "allowed":
      return;
    case "refused":
      return HTs(nH());
    case "unanswered":
      return {
        ok: !1,
        error:
          "Cannot set permission mode to auto: auto mode availability is not known yet \xB7 ask again",
        code: "auto_mode_unavailable",
      };
  }
}
async function M(e, n, t, s, a) {
  if (!Ubo(e, t) || (a && get(e))) return "not-due";
  let d = MOt(e, t)
    .then(({ updateContext: l, canEnterAuto: r, refusedForSettingsAlone: u }) => {
      let f = !1;
      if (!u)
        n((o) => {
          let c = o.toolPermissionContext;
          if (!r) {
            if (a && get(c)) return o;
            let m = l(c);
            return m === c ? o : { ...o, toolPermissionContext: m };
          }
          if (
            ((f = Boolean(o.fastMode) && !t),
            c.isAutoModeAvailable !== !1 || !__() || Boolean(o.fastMode) !== Boolean(t))
          )
            return o;
          return {
            ...o,
            toolPermissionContext: { ...c, isAutoModeAvailable: r, canAutoClassifierRun: r },
          };
        });
      if (!r) return "refused";
      return f ? "unanswered" : "allowed";
    })
    .catch((l) => (i(H(l)), "unanswered"));
  return (await (s === void 0 ? d : ue(d, s))) ?? "unanswered";
}
export { zWn, KWn, Ffr, Ubo, BAi, Wfn, gsl };
