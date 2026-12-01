// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { Rt, S, Ve, _e, qu, Iv, Da } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { VAe } from "/$bunfs/root/chunk-swgybkkn.js";
import { v_t } from "/$bunfs/root/chunk-cnwv1q22.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var a = "tengu_reflective_bee",
  d = ["off", "survey"],
  _ = 3,
  h = 86400000,
  f = "tengu_web_setup_push_offer",
  kTi =
    "Pushed to GitHub. Connect GitHub to claude.ai so you can work on this repo even when this machine is offline?",
  vTi = 1000,
  Vxt = new W(() => Br({ status: "none" }));
function uol({ trigger: t, host: o, storageV5: s }) {
  let r = Vxt.of(o);
  if (r.getState().status !== "none") return;
  if (Da()) return;
  if (ve() !== "firstParty" || !Rt() || !v_t()) return;
  if (vt()) return;
  if (u()) return;
  if (VAe.of(o).peek(void 0, s) !== "not_connected") return;
  l(f, { event: w("eligible"), trigger: p(t) });
  let n = S(a, "off"),
    e = d.find((i) => i === n);
  r.setState(() =>
    e === void 0 || e === "off"
      ? { status: "resolved" }
      : { status: "pending", variant: e, trigger: t },
  );
}
function u() {
  let t = _e().webSetupPushOffer;
  if (t?.dismissedForever) return !0;
  if (qu().webSetupPushOfferShown) return !0;
  if (t?.lastShownAt !== void 0 && Date.now() - t.lastShownAt < h) return !0;
  return (t?.shownCount ?? 0) >= _;
}
function ETi(t, o) {
  let s = Vxt.of(t);
  if (s.getState().status !== "pending") return !1;
  if (!u() && VAe.of(t).peek(void 0, o) === "not_connected") return !1;
  return (s.setState(() => ({ status: "resolved" })), !0);
}
function TTi(t, o) {
  let s = Vxt.of(t),
    r = s.getState();
  if (r.status !== "pending") return;
  s.setState(() => ({ ...r, status: "shown" })),
    l(f, { event: w("shown"), variant: p(r.variant), trigger: p(r.trigger) }),
    c("remote_setup_push_offer");
  let n = Date.now();
  Ve(
    (e) =>
      e.webSetupPushOffer?.lastShownAt === n
        ? e
        : {
            ...e,
            webSetupPushOffer: {
              ...e.webSetupPushOffer,
              lastShownAt: n,
              shownCount: (e.webSetupPushOffer?.shownCount ?? 0) + 1,
            },
          },
    o,
  ),
    Iv((e) => (e.webSetupPushOfferShown ? e : { ...e, webSetupPushOfferShown: !0 }), o);
}
function FKt(t, o, s) {
  let r = Vxt.of(t),
    n = r.getState();
  if (n.status !== "shown") return;
  if (
    (r.setState(() => ({ status: "resolved" })),
    l(f, { event: p(o), variant: p(n.variant), trigger: p(n.trigger) }),
    o === "dont_ask_again")
  )
    Ve(
      (e) =>
        e.webSetupPushOffer?.dismissedForever
          ? e
          : { ...e, webSetupPushOffer: { ...e.webSetupPushOffer, dismissedForever: !0 } },
      s,
    );
}
export { kTi, vTi, Vxt, uol, ETi, TTi, FKt };
