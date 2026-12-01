// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Ja } from "/$bunfs/root/chunk-8qtefhks.js";
import { JX } from "/$bunfs/root/chunk-4jy48ppr.js";
import { U1, Il, Yo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { nZ } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { tAt, R6, g_e, Yos, kWa } from "/$bunfs/root/chunk-km97xqf9.js";
import { fN } from "/$bunfs/root/chunk-fasvk0an.js";
import { xat, z$t, mtn, fAa, pAa } from "/$bunfs/root/chunk-91sf71kv.js";
import { dwe } from "/$bunfs/root/chunk-12kyqsrb.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var v = 5000;
function y(e, t) {
  return t !== void 0 && !e.hasOpenReview() && fIt() === null && t();
}
class R {
  updates = new fN();
  owner;
  constructor(e) {
    this.owner = e;
  }
  supersede(e, t, o) {
    let s = this.owner;
    (this.owner = o), this.updates.enqueue({ settings: e, baseline: t }), s("superseded");
  }
  settle(e) {
    this.updates.done(), this.owner(e);
  }
}
class w {
  replRequester = null;
  requesterWaiters = [];
  noConsentSurface = !1;
  stopsWhenApprovalCannotBeAsked = !1;
  standaloneDialogUnanswered = null;
  rootDrawnDialog = null;
  approvalAsks = 0;
  isApprovalWithheld = !1;
  approvalFinished = ze();
  pendingReview = null;
  registerRequester(e) {
    if (((this.replRequester = e), e && this.requesterWaiters.length > 0)) {
      let t = this.requesterWaiters;
      this.requesterWaiters = [];
      for (let o of t) o(e);
    }
  }
  addWaiter(e) {
    this.requesterWaiters.push(e);
  }
  dropWaiter(e) {
    this.requesterWaiters = this.requesterWaiters.filter((t) => t !== e);
  }
  review(e, t, o, s) {
    return new Promise((n) => {
      if (this.pendingReview) {
        this.pendingReview.supersede(t, o, n);
        return;
      }
      if (y(this, s)) {
        n("first_party_silent");
        return;
      }
      let i = new R(n);
      (this.pendingReview = i), l("tengu_managed_settings_security_dialog_shown", {});
      let d;
      try {
        d = e(t, o, i.updates);
      } catch {
        d = Promise.resolve("deferred_no_consent_surface");
      }
      d.then(
        (u) => this.close(i, u),
        () => this.close(i, "deferred_no_consent_surface"),
      );
    });
  }
  hasOpenReview() {
    return this.pendingReview !== null;
  }
  close(e, t) {
    if (((this.pendingReview = null), t === "approved"))
      l("tengu_managed_settings_security_dialog_accepted", {}),
        c("remote_managed_settings_security_check");
    else if (t === "rejected") l("tengu_managed_settings_security_dialog_rejected", {});
    e.settle(t);
  }
  startupConsentRelease = null;
  fireStartupConsentRelease() {
    let e = this.startupConsentRelease;
    if (e) (this.startupConsentRelease = null), e();
  }
  consentNeededRelease = null;
  async fireConsentNeededRelease() {
    let e = this.consentNeededRelease;
    if (e) (this.consentNeededRelease = null), await e();
  }
  consentHandoffHolds = new Set();
  consentHandoffSignal = ze();
  consentHandoffRevealActive = !1;
}
var C = new W(() => new w());
function r() {
  return C.of(F().host);
}
function uzi() {
  return Ja().pendingStandaloneRender !== null;
}
function uIt() {
  return r().standaloneDialogUnanswered;
}
function dxs() {
  let e = r();
  if (e.approvalAsks > 0) return "asking";
  return e.isApprovalWithheld ? "withheld" : "settled";
}
function fzi(e) {
  return r().approvalFinished.subscribe(e);
}
function D() {
  return r().rootDrawnDialog;
}
function fIt() {
  let e = Ja().pendingStandaloneRender;
  if (e !== null)
    return e.then(
      () => {},
      () => {},
    );
  return D();
}
function kyn(e) {
  r().registerRequester(e);
}
function pzi(e) {
  let t = r();
  return (
    (t.startupConsentRelease = e),
    () => {
      if (t.startupConsentRelease === e) t.startupConsentRelease = null;
    }
  );
}
function xAr() {
  let e = r(),
    t = Symbol("consent-handoff-hold");
  if ((e.consentHandoffHolds.add(t), e.consentHandoffHolds.size === 1))
    e.consentHandoffSignal.emit();
  return () => {
    if (e.consentHandoffHolds.delete(t) && e.consentHandoffHolds.size === 0)
      e.consentHandoffSignal.emit();
  };
}
function xqn() {
  return r().consentHandoffHolds.size > 0;
}
function cxs() {
  return r().consentHandoffRevealActive;
}
function mzi(e) {
  return r().consentHandoffSignal.subscribe(e);
}
function hzi(e) {
  let t = r();
  return (
    (t.consentNeededRelease = e),
    () => {
      if (t.consentNeededRelease === e) t.consentNeededRelease = null;
    }
  );
}
function Zet() {
  (r().noConsentSurface = !0), kWa();
}
function gzi() {
  r().stopsWhenApprovalCannotBeAsked = !0;
}
function yzi() {
  return r().noConsentSurface;
}
async function g() {
  let e = r(),
    t,
    o = new Promise((n) => {
      (t = n), e.addWaiter(n);
    }),
    s = await rn(o, v, "managed-settings security dialog requester wait timed out").catch(
      () => null,
    );
  if (s === null) e.dropWaiter(t);
  return s;
}
async function S(e, t, o) {
  let s = r(),
    n = xAr();
  try {
    for (;;) {
      if ((await pAa(), s.replRequester)) return await s.review(s.replRequester, e, t, o);
      if (!Ja().has(process.stdout) || (await g()) === null) return "deferred_no_consent_surface";
    }
  } finally {
    n();
  }
}
async function _zi(e, t, o, s) {
  let n = r();
  if (n.approvalAsks === 0) n.isApprovalWithheld = !1;
  if (!t || !g_e(R6(t))) return "no_check_needed";
  if (!Yos(e, t)) return "no_check_needed";
  if (!tAt())
    return n.noConsentSurface ? "deferred_no_consent_surface" : "deferred_non_interactive";
  n.approvalAsks += 1;
  let i = !0;
  try {
    let d = await H(n, e, t, o, s);
    return ((i = k(d)), d);
  } finally {
    (n.isApprovalWithheld = i), (n.approvalAsks -= 1), n.approvalFinished.emit();
  }
}
function k(e) {
  switch (e) {
    case "approved":
    case "first_party_silent":
    case "superseded":
    case "no_check_needed":
      return !1;
    case "rejected":
    case "deferred_no_consent_surface":
    case "deferred_non_interactive":
      return !0;
  }
}
async function H(e, t, o, s, n) {
  let i = t.source === "consented_payload" ? t.settings : t.consentedPayload;
  if (e.replRequester)
    if (e.consentNeededRelease) {
      let a = null;
      try {
        (a = xAr()), await e.fireConsentNeededRelease();
        let h = e.replRequester;
        if (h) return ((e.consentHandoffRevealActive = !0), await e.review(h, o, i, n));
        if (Ja().has(process.stdout)) {
          let _ = await g();
          if (_) return ((e.consentHandoffRevealActive = !0), await e.review(_, o, i, n));
        }
        return "deferred_no_consent_surface";
      } finally {
        (e.consentHandoffRevealActive = !1), a?.();
      }
    } else if (mtn()) return S(o, i, n);
    else return e.review(e.replRequester, o, i, n);
  if (e.noConsentSurface) return "deferred_no_consent_surface";
  let d = Ja();
  if (d.has(process.stdout)) {
    e.fireStartupConsentRelease();
    let a;
    do a = await g();
    while (a === null && (z$t() || fAa() < v));
    if (a) return mtn() ? S(o, i, n) : e.review(a, o, i, n);
    if (mtn()) return "deferred_no_consent_surface";
  }
  if (
    s === void 0 ||
    e.noConsentSurface ||
    (e.stopsWhenApprovalCannotBeAsked && dwe.get().kind === "unavailable")
  ) {
    if (!e.noConsentSurface) e.standaloneDialogUnanswered = "not_asked";
    return "deferred_no_consent_surface";
  }
  if (y(e, n)) return ((e.standaloneDialogUnanswered = null), "first_party_silent");
  l("tengu_managed_settings_security_dialog_shown", {});
  let u = d.has(process.stdout),
    f = s(o, u, i);
  if (!u) d.claimForStandaloneRender(f);
  else {
    let a = f.then(
      () => {},
      () => {},
    );
    (e.rootDrawnDialog = a),
      a.then(() => {
        if (e.rootDrawnDialog === a) e.rootDrawnDialog = null;
      });
  }
  let p;
  try {
    (p = await f), (e.standaloneDialogUnanswered = null);
  } catch (a) {
    throw (
      (e.standaloneDialogUnanswered = "closed_unanswered"),
      m("remote_managed_settings_security_check", "dialog_unavailable"),
      a
    );
  }
  if (
    (l(
      p === "approved"
        ? "tengu_managed_settings_security_dialog_accepted"
        : "tengu_managed_settings_security_dialog_rejected",
      {},
    ),
    p === "approved")
  )
    c("remote_managed_settings_security_check");
  return p;
}
var vyn = "Managed settings were not approved; exiting without applying them.",
  RPo =
    "Your organization's managed settings need your approval, which couldn't be asked for here. Run `claude` in a terminal and approve them, then run this command again.",
  uxs = ze();
function Szi(e) {
  switch (e) {
    case "rejected":
      if (process.stderr.isTTY && !Yo()) {
        nZ();
        let t = mtn() ? xat() || JX(F()).trim() : "";
        U1(
          t === ""
            ? vyn
            : `${vyn}

Your message was not sent:
${t}`,
        );
      }
      if (!Yo()) uxs.emit();
      return (Il(1), !1);
    case "deferred_no_consent_surface":
      return !1;
    case "superseded":
      return !1;
    case "approved":
    case "first_party_silent":
    case "no_check_needed":
    case "deferred_non_interactive":
      return !0;
  }
}
export {
  uzi,
  uIt,
  dxs,
  fzi,
  fIt,
  kyn,
  pzi,
  xAr,
  xqn,
  cxs,
  mzi,
  hzi,
  Zet,
  gzi,
  yzi,
  _zi,
  vyn,
  RPo,
  uxs,
  Szi,
};
