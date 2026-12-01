// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sj, KJ, tca, swt, ica, aca, OVs } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, Pm } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me, Gl } from "/$bunfs/root/chunk-8q86f8bc.js";
import { H, zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Qc, iye, dH, Dp, kn, _o, QI, S, Qt, Zt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { _h } from "/$bunfs/root/chunk-09sg9z2y.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { o, M, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { cR, pM, PW, ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { K$ } from "/$bunfs/root/chunk-1fvrae1a.js";
import { uw } from "/$bunfs/root/chunk-bsm28qf6.js";
import {
  Yre,
  g8n,
  Ra,
  L5e,
  MI,
  _We,
  zwe,
  TLr,
  $i,
  N_,
  xLr,
  wWe,
  Cyt,
  aLt,
  Lbn,
  m$l,
  THo,
} from "/$bunfs/root/chunk-nabj303b.js";
import { Pn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import {
  TC,
  gMt,
  BCe,
  aJ,
  FLe,
  E3t,
  QLl,
  P5,
  Jv,
  p5e,
  wIr,
  ZLl,
  m5e,
  $0s,
  Mt,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { D1, wpe, FM } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, Rn, Ro, wd } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Oi } from "/$bunfs/root/chunk-9pb1vy5f.js";
import { Xe, s5 } from "/$bunfs/root/chunk-e02svrb3.js";
import { ket, Mee, LKn, cRo, b4t, k5, H$i, $$i, Qmt } from "/$bunfs/root/chunk-m1cbc0k6.js";
import {
  fBe,
  Kus,
  Vus,
  Jar,
  mwi,
  _1n,
  Koe,
  iSe,
  S1n,
  gwi,
  NMe,
  A2t,
  pBe,
  R2t,
  kwi,
} from "/$bunfs/root/chunk-y6j9mdr9.js";
import { Dr } from "/$bunfs/root/chunk-cfbf51xx.js";
import { Ke } from "/$bunfs/root/chunk-mn7esqyv.js";
import { SAe } from "/$bunfs/root/chunk-2rdpzns2.js";
import { Pu } from "/$bunfs/root/chunk-xyd3tbp7.js";
import { no } from "/$bunfs/root/chunk-djkba0fa.js";
import { IX } from "/$bunfs/root/chunk-mpf0n995.js";
import { Nt } from "/$bunfs/root/chunk-mqdb1wcd.js";
import { Qi } from "/$bunfs/root/chunk-qzd5b4n4.js";
import { sG } from "/$bunfs/root/chunk-xe37p8r6.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { OSe, iqt, JEo, WZe, GZe } from "/$bunfs/root/chunk-wxkgxt0j.js";
import { ha } from "/$bunfs/root/chunk-93t1y333.js";
import { fn, be, Se, D, oe, Ky, _, Pt, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { GC } from "/$bunfs/root/chunk-y600pnpd.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { xp } from "/$bunfs/root/chunk-b2bdezrg.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { R, to } from "/$bunfs/root/chunk-wk2fs3n6.js";
function QRt(s) {
  return BCe.isEnabled() && TLr(s);
}
function jt(s) {
  let d = _o(),
    m = d === "team" || d === "enterprise";
  return QRt(s) && !m && !gt() && iye(Qc()) === null;
}
var d_o = "tengu_pewter_summit";
V();
function oG() {
  let [s, d] = _({ ...$i() });
  return (
    D(
      () =>
        wWe((m) => {
          d({ ...m });
        }),
      [],
    ),
    s
  );
}
function nwi() {
  return Pt(m$l, THo);
}
var zt = new W(() => ({ messageKeys: new Set(), footerOfferKeys: new Set() }));
function Yar(s) {
  let d = s.rateLimitType,
    m = Yre();
  return {
    limit_type: !m && d !== void 0 && Object.hasOwn(_We, d) ? p(d) : void 0,
    tier: p(WZe()),
    resets_at: m ? void 0 : s.resetsAt,
  };
}
function MJa(s, d, m) {
  if (d.resetsAt === void 0) return;
  let b = zt.of(s).messageKeys,
    y = `${d.resetsAt}:${m.shown}`;
  if (b.has(y)) return;
  b.add(y),
    l("tengu_rate_limit_message_shown", {
      ...Yar(d),
      hint: p(m.kind),
      hint_shown: m.shown,
      wait_live: m.waitLive,
    });
}
function owi(s, d, m) {
  if (d.resetsAt === void 0) return;
  let b = zt.of(s).footerOfferKeys,
    y = `${d.resetsAt}:${m}`;
  if (b.has(y)) return;
  b.add(y), l("tengu_limit_footer_offer_shown", { ...Yar(d), offer: p(m) });
}
V();
V();
var Cr = 30000;
function rwi(s, d, m) {
  let b = !1,
    y = () => {};
  if (Number.isNaN(s)) return y;
  let h = () => {
    if (b) return;
    let E = s - Date.now();
    if (E <= 0) {
      m();
      return;
    }
    y = d(h, Math.min(E, Cr));
  };
  return (
    h(),
    () => {
      (b = !0), y();
    }
  );
}
function zoe(s) {
  let m = Se(FM)?.setTimeout ?? D1,
    [, b] = Ky(Ar, 0),
    y = oe(() => {
      if (s === null) return wpe;
      return (h) =>
        rwi(s, m, () => {
          b(), h();
        });
    }, [s, m]);
  return Pt(y, () => s !== null && Date.now() >= s);
}
function Ar(s) {
  return s + 1;
}
var Bt = 30000,
  xe = "quota-auto-resume-cap",
  Gus = "quota-auto-resume-cancelled";
function TQe() {
  return Pt(cRo, ket, ket);
}
var vr = "tengu_functional_llama",
  qt = {
    waiting: "Continuing automatically {when} \xB7 Esc to cancel",
    started: "Usage limit reached \xB7 set to continue automatically {when}",
    rearmed: "Usage limit reached again \xB7 set to continue automatically {when}",
    credits: "/usage-credits to continue now",
  },
  mn = 120,
  kr = f(() =>
    u({
      waiting: o()
        .optional()
        .catch(void 0),
      started: o()
        .optional()
        .catch(void 0),
      rearmed: o()
        .optional()
        .catch(void 0),
      credits: o()
        .optional()
        .catch(void 0),
    }),
  );
function Ie(s, d) {
  let m = Ra(d);
  if (m === void 0) return qt[s];
  if (s === "credits") return Ot(m, mn);
  return m.includes("{when}") ? m : qt[s];
}
function Tr(s) {
  let d = kr().safeParse(s),
    m = d.success ? d.data : {};
  return {
    waiting: Ie("waiting", m.waiting),
    started: Ie("started", m.started),
    rearmed: Ie("rearmed", m.rearmed),
    credits: Ie("credits", m.credits),
  };
}
function se() {
  return Tr(S(vr, null));
}
function ct(s, d) {
  return Ot(s.replace("{when}", d), mn);
}
function pn(s, d) {
  let m = s.phase === "armed" ? s.resetsAtSeconds : 0,
    b = m * 1000 > d ? K$(m) : void 0;
  return b ? `at ${b}` : "shortly";
}
function Xt(s, d) {
  return ct(se().started, pn(s, d));
}
function Yt(s, d) {
  return ct(se().rearmed, pn(s, d));
}
var We = "Usage limit reached",
  Oe = "Automatic continue stopped \xB7 your login changed or ended \xB7 send a prompt to continue",
  Ue =
    "Workflow paused \xB7 your login changed or ended \xB7 a prompt continues it on the current login \xB7 /workflows to stop it";
function swi(s) {
  let d = K$(s);
  return d ? `${We} \xB7 limit resets ${d}` : We;
}
function Vt(s, d) {
  if (s.phase === "stale")
    return { status: "Your usage limit has reset", next: "Press enter to continue" };
  if (s.phase !== "armed") return null;
  let m = K$(s.resetsAtSeconds),
    b = swi(s.resetsAtSeconds);
  if (d) return { status: b, next: "Continuing shortly \xB7 Esc to cancel" };
  let y = ct(se().waiting, m ? "at " + m : "when it resets");
  if (y.startsWith(`${We} \xB7 `))
    y = y.slice(We.length + 3).replace(/^./u, (h) => h.toUpperCase());
  return { status: b, next: y };
}
function en(s, d, m) {
  return s.phase === "armed" && !d && m;
}
function tn() {
  return jt($i().upgradePaths);
}
function Pe() {
  return;
}
function dt(s) {
  return zoe(s.phase === "armed" ? Math.min(s.fireAtMs, s.resetsAtSeconds * 1000) : null);
}
function iwi(s) {
  let I = v(39),
    { isLoading: d, transcript: m } = s,
    { addNotification: b, removeNotification: y } = Oi(),
    { storageV5: h, credentials: E } = Xe(),
    { host: C } = Dr(),
    w = s5(),
    A = TQe(),
    L = dt(A),
    x = Pt(wWe, A.phase === "armed" ? tn : Pe),
    k = Pt(NMe, A.phase === "armed" ? A2t : Pe),
    T,
    O;
  if (I[0] !== h)
    (T = () => {
      $$i(h);
    }),
      (O = [h]),
      (I[0] = h),
      (I[1] = T),
      (I[2] = O);
  else (T = I[1]), (O = I[2]);
  D(T, O);
  let B;
  if (I[3] !== m)
    (B = (Y, P) => m.apply({ type: "append", messages: [Mt(Y, P)] })), (I[3] = m), (I[4] = B);
  else B = I[4];
  let U = B,
    ce;
  if (I[5] !== E || I[6] !== h || I[7] !== w)
    (ce = (ve, ke) =>
      void IX({ message: ve, notificationType: ke }, w, { storageV5: h, credentials: E })),
      (I[5] = E),
      (I[6] = h),
      (I[7] = w),
      (I[8] = ce);
  else ce = I[8];
  let N = ce,
    Te,
    Re;
  if (I[9] !== b || I[10] !== U || I[11] !== N || I[12] !== y)
    (Te = () =>
      LKn((Ht) => {
        switch (Ht) {
          case "armed":
          case "rearmed": {
            y(xe), y(Gus);
            return;
          }
          case "taken-over": {
            U(Yt(ket(), Date.now()), "notice");
            return;
          }
          case "cancelled": {
            U("Automatic continue cancelled \xB7 /rate-limit-options to wait again", "notice");
            return;
          }
          case "auto-armed": {
            U(Xt(ket(), Date.now()), "notice");
            return;
          }
          case "fired-now": {
            U("Usage limit available again \xB7 continuing now", "notice"),
              N(
                "Usage limit available \u2014 Claude is continuing your task",
                "quota_auto_resume_fired",
              );
            return;
          }
          case "stale": {
            U("Usage limit has reset \xB7 Press enter to continue", "notice"),
              N("Usage limit reset \u2014 press enter to continue", "quota_auto_resume_stale");
            return;
          }
          case "disabled": {
            U(
              `Automatic continue was turned off \xB7 this task will not resume on its own${gMt() ? " (/rate-limit-options to wait anyway)" : ""}`,
              "warning",
            ),
              N(
                "Automatic continue was turned off \u2014 the task will not resume on its own",
                "quota_auto_resume_disabled",
              );
            return;
          }
          case "login-changed": {
            U(Oe, "warning"), N(Oe, "quota_auto_resume_disabled");
            return;
          }
          case "workflow-held": {
            U(Ue, "warning"), N(Ue, "quota_auto_resume_disabled");
            return;
          }
          case "horizon-exceeded": {
            U(
              "Automatic continue stopped \xB7 the usage limit now resets more than 24 hours out, so this task will not resume on its own (/rate-limit-options to wait anyway)",
              "warning",
            ),
              N(
                "Automatic continue stopped \u2014 the usage limit now resets more than 24 hours out; the task will not resume on its own",
                "quota_auto_resume_disabled",
              );
            return;
          }
          case "continuation-dropped": {
            U(
              "Automatic continue did not run \xB7 the continuation was blocked before it reached the model, so this task did not resume on its own \xB7 send a prompt to continue",
              "warning",
            ),
              N(
                "Automatic continue did not run \u2014 the continuation was blocked before it reached the model; send a prompt to continue",
                "quota_auto_resume_disabled",
              );
            return;
          }
          case "cap-exhausted": {
            U(
              "Automatic continue stopped after repeated usage limit hits \xB7 This task will not resume on its own (/rate-limit-options to try again)",
              "warning",
            ),
              N(
                "Automatic continue stopped after repeated usage-limit hits \u2014 the task will not resume on its own",
                "quota_auto_resume_disabled",
              ),
              b({
                key: xe,
                kind: "warning",
                text: "Automatic continue stopped after repeated usage-limit hits \xB7 /rate-limit-options to try again",
                color: "warning",
                priority: "high",
                timeoutMs: 20000,
              });
            return;
          }
          default:
        }
      })),
      (Re = [b, y, U, N]),
      (I[9] = b),
      (I[10] = U),
      (I[11] = N),
      (I[12] = y),
      (I[13] = Te),
      (I[14] = Re);
  else (Te = I[13]), (Re = I[14]);
  D(Te, Re);
  let _r;
  if (
    I[15] !== U ||
    I[16] !== A.fireAtMs ||
    I[17] !== A.phase ||
    I[18] !== E ||
    I[19] !== C ||
    I[20] !== d ||
    I[21] !== N
  )
    (_r = async () => {
      if (A.phase === "armed" && !d && Date.now() >= A.fireAtMs) await dH(C, E).catch(i);
      if (H$i(Date.now(), d) === "fired")
        U("Usage limit reset \xB7 Continuing automatically", "notice"),
          N("Usage limit reset \u2014 Claude is continuing your task", "quota_auto_resume_fired");
    }),
      (I[15] = U),
      (I[16] = A.fireAtMs),
      (I[17] = A.phase),
      (I[18] = E),
      (I[19] = C),
      (I[20] = d),
      (I[21] = N),
      (I[22] = _r);
  else _r = I[22];
  wd(_r, A.phase === "armed" ? Bt : null);
  const Gt = x === !0;
  let gr;
  if (I[23] !== A || I[24] !== L || I[25] !== Gt)
    (gr = en(A, L, Gt)), (I[23] = A), (I[24] = L), (I[25] = Gt), (I[26] = gr);
  else gr = I[26];
  let nt = gr,
    rt = nt && k !== void 0 && A.phase === "armed" ? A.resetsAtSeconds : null,
    yr,
    hr;
  if (I[27] !== rt)
    (yr = () => {
      if (rt !== null) pBe("cli_wait_footer");
    }),
      (hr = [rt]),
      (I[27] = rt),
      (I[28] = yr),
      (I[29] = hr);
  else (yr = I[28]), (hr = I[29]);
  D(yr, hr);
  let Er;
  if (I[30] !== A || I[31] !== L) (Er = Vt(A, L)), (I[30] = A), (I[31] = L), (I[32] = Er);
  else Er = I[32];
  let it = Er;
  if (it === null) {
    return null;
  }
  let at;
  if (I[33] !== nt || I[34] !== k)
    (at = nt ? (k !== void 0 ? `${se().credits} \xB7 ${k}` : se().credits) : null),
      (I[33] = nt),
      (I[34] = k),
      (I[35] = at);
  else at = I[35];
  let wr;
  if (I[36] !== it || I[37] !== at)
    (wr = { ...it, credits: at }), (I[36] = it), (I[37] = at), (I[38] = wr);
  else wr = I[38];
  return wr;
}
import { randomUUID as Mr } from "crypto";
var ZRt = ["session", "weekly", "fable", "full"];
function mt(s) {
  if (s.givesBackWeekly) return "fable";
  if (s.type !== null) return s.type;
  let d = s.clears.includes("five_hour"),
    m = s.clears.some((b) => b !== "five_hour");
  return d && !m ? "session" : m && !d ? "weekly" : "full";
}
function bn(s) {
  return !s.paused && (s.resetsLeft > 0 || s.usableNow);
}
function ge(s, d) {
  return s.clears.some((m) => m === d);
}
function ne(s, d) {
  return ge(s, d) || (d === "seven_day" && s.givesBackWeekly);
}
var Pr = {
  five_hour: "session",
  seven_day: "weekly",
  seven_day_overage_included: "fable",
  seven_day_opus: null,
  seven_day_sonnet: null,
  overage: null,
};
function ft(s, d) {
  if (d !== null && Pr[d] === s) return -1;
  if (d === "seven_day" && s === "fable") return ZRt.length;
  return ZRt.indexOf(s);
}
function Q(s) {
  switch (s) {
    case "session":
      return "5-hour reset";
    case "fable":
      return "Fable reset";
    case "full":
      return "full reset";
    case "weekly":
      return "weekly reset";
  }
}
function ye(s, d) {
  let m = s === "session" ? "five-hour reset" : Q(s);
  return d === 0 ? `no ${m}s` : d === 1 ? `1 ${m}` : `${d} ${m}s`;
}
function DJa(s) {
  return `${s.map(({ kind: d, count: m }) => `${m} ${ye(d, 1).replace(/^1 | reset$/g, "")}`).join(", ")} resets`;
}
function _n(s) {
  return s === "fable" ? "returns what Fable used to your weekly limit" : void 0;
}
function gn(s) {
  switch (s) {
    case "session":
      return "5-hour limit reset";
    case "fable":
      return "Fable reset used \xB7 what Fable used is back in your weekly limit";
    case "full":
      return "Limits reset";
    case "weekly":
      return "Weekly limits reset";
  }
}
var Wr = 3,
  ht = 12000,
  An = 35000,
  Nr = 600000,
  Fr = 20000;
function Et(s) {
  if (!JEo(s) || s.rateLimitType === void 0 || s.resetsAt === void 0) return null;
  return { rateLimitType: s.rateLimitType, wallResetsAt: s.resetsAt, accountEpoch: N_() };
}
function he(s, d) {
  return (
    d.rateLimitType === s.rateLimitType && d.resetsAt === s.wallResetsAt && s.accountEpoch === N_()
  );
}
function ae(s) {
  let d = iSe();
  return d.phase === "answered" && he(d.wall, s) ? d.status : void 0;
}
function wt(s) {
  let d = iSe();
  return d.phase === "failed" && he(d.wall, s);
}
function z() {
  return Date.now();
}
function Ln(s, d, m, b) {
  if (s.final) return !1;
  let y = b - s.answeredAtMs,
    h = (w) => y < 0 || y >= w;
  if (vn(d, b) !== void 0) return !1;
  let E = _1n(s.status?.cooldownUntil ?? null),
    C = y < 0 || (y >= Fr && (E === void 0 || b >= Math.min(E, s.answeredAtMs + 150000)));
  switch (m) {
    case "wall":
      return h(Nr);
    case "command":
      return C;
    case "dialog":
      return C && (s.status === null || Gr(d));
  }
}
function He(s, d, m) {
  let b = new Map();
  for (let y of s.grants) {
    if (!bn(y)) continue;
    let h = mt(y),
      E = b.get(h) ?? { kind: h, grants: [], resetsLeft: 0, target: void 0 };
    b.set(h, E), E.grants.push(y), (E.resetsLeft += y.resetsLeft);
    let C = _1n(y.endsAt) ?? null;
    if (
      E.target === void 0 &&
      y.usableNow &&
      (C === null || C > m) &&
      (d === null || (ne(y, d) && !xn(y, s)))
    )
      E.target = { grant: y, endsAtMs: C };
  }
  return [...b.values()].sort((y, h) => ft(y.kind, d) - ft(h.kind, d));
}
function ext(s, d = Date.now()) {
  let m = ae(s);
  if (
    !JEo(s) ||
    m === void 0 ||
    m === null ||
    s.rateLimitType === void 0 ||
    s.resetsAt === void 0 ||
    s.resetsAt * 1000 <= d ||
    Sj() ||
    !FLe()
  )
    return [];
  let b = s.rateLimitType,
    y = Ge(m),
    h = [];
  for (let E of He(m, b, d))
    if (E.target !== void 0)
      h.push({
        origin: "wall",
        kind: E.kind,
        grant: E.target.grant,
        resetsLeft: Math.max(1, E.resetsLeft),
        totalResetsLeft: Math.max(1, y),
        weeklyResetsAt: m.weeklyResetsAt,
        endsAtMs: E.target.endsAtMs,
        rateLimitType: b,
      });
  return h;
}
function vn(s, d = Date.now()) {
  return ext(s, d)[0];
}
function Kr(s, d = Date.now()) {
  let m = ae(s);
  if (m === void 0 || m === null || s.rateLimitType === void 0) return [];
  return Tn(m, s.rateLimitType, d);
}
function Tn(s, d, m) {
  let b = [];
  for (let y of He(s, d, m)) {
    let h = y.grants[0];
    if (y.target !== void 0 || y.resetsLeft === 0 || !h) continue;
    let E =
        d !== null && !y.grants.some((w) => ne(w, d)) ? `doesn't refill your ${zwe(d)}` : Jr(h, s),
      C = Q(y.kind);
    b.push({
      kind: y.kind,
      resetsLeft: y.resetsLeft,
      reason: E,
      text: `${C.charAt(0).toUpperCase()}${C.slice(1)} \xB7 ${E}`,
    });
  }
  return b;
}
function $r(s, d) {
  if (s.unavailableReason !== null) return s.unavailableReason;
  if (d.cooldownUntil !== null) return "cooldown";
  for (let m of s.blocking)
    switch (m) {
      case "five_hour":
        return "blocked_five_hour";
      case "seven_day":
        return "blocked_seven_day";
      case "seven_day_opus":
        return "blocked_opus";
      case "seven_day_sonnet":
        return "blocked_sonnet";
      case "seven_day_overage_included":
      case "seven_day_cowork":
      case "seven_day_omelette":
      case "seven_day_oauth_apps":
        break;
    }
  if (s.blocking.length > 0) return "blocked_other";
  if (d.atLimit && !d.exhausted.some((m) => ne(s, m))) return "cannot_clear";
  return s.useRequiresLimit ? "needs_limit" : "unavailable";
}
function Jr(s, d) {
  switch ($r(s, d)) {
    case "cooldown":
      return "try again in a minute";
    case "blocked_five_hour":
      return `can't be used while you're at your ${zwe("five_hour")}`;
    case "blocked_seven_day":
      return s.givesBackWeekly ? zn : `can't be used while you're at your ${zwe("seven_day")}`;
    case "blocked_opus":
      return `can't be used while you're at your ${zwe("seven_day_opus")}`;
    case "blocked_sonnet":
      return `can't be used while you're at your ${zwe("seven_day_sonnet")}`;
    case "blocked_other":
      return "can't be used while you're at another limit it doesn't refill";
    case "cannot_clear":
      return "doesn't refill the limit you've reached";
    case "needs_limit":
      return "usable once you reach a limit it refills";
    case "unavailable":
      return "can't be used right now";
  }
}
function g1n(s) {
  let d = P5(),
    m = Jv(d.label, cBe(s));
  return s.kind === "fable" && s.origin === "wall" && s.rateLimitType === "seven_day"
    ? `${m} \xB7 ${d.fableAtWeeklySuffix}`
    : m;
}
function Ge(s) {
  return s.grants.reduce((d, m) => d + m.resetsLeft, 0);
}
function xn(s, d) {
  return !s.useRequiresLimit && !d.exhausted.some((m) => ne(s, m));
}
function Hr(s, d) {
  if (!xn(s, d)) return null;
  let m = null;
  for (let y of Kus) {
    let h = s.percentUsed[y];
    if (ge(s, y) && h !== void 0 && (m === null || h > m.percentUsed))
      m = { claimType: y, percentUsed: h };
  }
  if (m === null) return { kind: "unnumbered", percentUsedMax: null };
  let b = Ct(m.claimType);
  if (b === null || m.percentUsed >= 100)
    return { kind: "unnumbered", percentUsedMax: m.percentUsed };
  return {
    kind: "numbered",
    percentLeft: 100 - m.percentUsed,
    limitName: b,
    percentUsedMax: m.percentUsed,
  };
}
function Ct(s) {
  switch (s) {
    case "five_hour":
    case "seven_day":
    case "seven_day_opus":
    case "seven_day_overage_included":
    case "seven_day_sonnet":
      return zwe(s);
    case "seven_day_cowork":
    case "seven_day_omelette":
    case "seven_day_oauth_apps":
      return null;
  }
}
function awi(s) {
  if (s.origin === "wall" || s.earlyUse === null) return;
  let d = P5();
  switch (s.earlyUse.kind) {
    case "numbered":
      return Jv(d.earlyLine, cBe(s));
    case "unnumbered":
      return Jv(d.earlyNoNumberLine, cBe(s));
  }
}
function AQe() {
  let s = Koe();
  return (
    s.claiming || (s.unsettledClaimGrantId !== null && s.unsettledClaimEpoch === N_() && Mn(s))
  );
}
function c_o(s, d = Date.now()) {
  return vn(s, d) !== void 0;
}
function txt(s, d = Date.now()) {
  let m = ae(s);
  if (
    !JEo(s) ||
    m === void 0 ||
    m === null ||
    !m.eligible ||
    m.grants.length === 0 ||
    m.grants.some((b) => b.resetsLeft > 0 || b.usableNow) ||
    s.resetsAt === void 0 ||
    s.resetsAt * 1000 <= d ||
    !FLe()
  )
    return;
  return Jv(P5().spentLine, { left: 0 });
}
function lwi(s, d = Date.now()) {
  let m = ae(s),
    { rateLimitType: b } = s;
  return (
    b !== void 0 &&
    Vus(m && { ...m, grants: m.grants.filter((y) => y.usableNow && ge(y, b)) }, d) !== void 0 &&
    Pn(fBe)
  );
}
function Gr(s) {
  let d = ae(s);
  return (
    d !== void 0 &&
    d !== null &&
    d.eligible &&
    !d.grants.some((m) => m.usableNow) &&
    d.grants.some((m) => m.resetsLeft > 0)
  );
}
function cBe(s) {
  return {
    kind: Q(s.kind),
    left: s.resetsLeft,
    kindResets: ye(s.kind, s.resetsLeft),
    date: Sn(s.grant.endsAt),
    deadline: Ne(s.grant.endsAt),
    week: Ne(s.weeklyResetsAt),
    limits: jr(s.grant),
    returns: _n(s.kind),
    done: gn(s.kind),
    ...(s.origin === "anytime" &&
      s.earlyUse?.kind === "numbered" && {
        percent: s.earlyUse.percentLeft,
        limit: s.earlyUse.limitName,
      }),
  };
}
function jr(s) {
  let d = new Set();
  if (s.givesBackWeekly) d.add("Fable");
  for (let y of s.clears)
    switch (y) {
      case "seven_day_overage_included":
        d.add(s.givesBackWeekly ? "Fable" : "weekly");
        break;
      case "five_hour":
      case "seven_day":
      case "seven_day_opus":
      case "seven_day_sonnet":
        d.add(_h(zwe(y), " limit"));
        break;
      case "seven_day_cowork":
      case "seven_day_omelette":
      case "seven_day_oauth_apps":
        break;
    }
  let m = [...d],
    b = m.pop();
  if (b === void 0) return "limits";
  return m.length === 0 ? `${b} limit` : `${m.join(", ")} and ${b} limits`;
}
function Sn(s) {
  let d = _1n(s);
  return d === void 0 ? void 0 : GC(Math.floor(d / 1000), !1, !1, !0);
}
function Ne(s) {
  let d = _1n(s);
  return d === void 0 ? void 0 : GC(Math.floor(d / 1000), !1, !0, !0);
}
function In() {
  return FLe() || (kwi(S(R2t, null)) && Pn(fBe));
}
function LJa(s, d) {
  if (!In() || !JEo(s)) return;
  On(s, d, "cli_menu");
}
function HJa(s) {
  let d = $i();
  if (!FLe() || d.rateLimitType !== "seven_day_overage_included" || !JEo(d)) return;
  On(d, s, "cli_credits_required");
}
function On(s, d, m) {
  let b = Koe();
  if ((pi(b), (b.continuableWallResetsAt = s.resetsAt ?? null), b.unsettledClaimEpoch !== N_()))
    G(b);
  re(s, d, "wall", m);
}
function re(s, d, m, b) {
  if (m === "wall" ? !In() : !FLe()) return Promise.resolve();
  let y = Et(s);
  if (y === null) return Promise.resolve();
  let h = Koe();
  if (b !== void 0) h.wallSurface = { wall: y, surface: b };
  let E = h.state,
    C = 0,
    w = null;
  if (E.phase !== "idle" && he(E.wall, s))
    switch (E.phase) {
      case "answered":
        if (!Ln(E, s, m, z())) return Promise.resolve();
        w = E;
        break;
      case "asking":
        return h.pendingAsk ?? Promise.resolve();
      case "failed":
        if (m === "wall" && E.failures >= Wr) return Promise.resolve();
        C = E.failures;
    }
  S1n({ phase: "asking", wall: y });
  let A = Mee(),
    L =
      b ??
      (h.wallSurface !== null && he(h.wallSurface.wall, s) ? h.wallSurface.surface : "cli_menu"),
    x = ue(Jar(d, { surface: L }), ht)
      .then((k) => {
        if (
          (yn({ wall: y, failures: C, previous: w, result: k ?? { kind: "failed" }, autoArmed: A }),
          k !== void 0 && k.kind === "answered" && k.status?.ineligibleReason !== "unavailable")
        )
          Un(h, k.status, d);
      })
      .catch((k) => {
        i(H(k));
        try {
          yn({ wall: y, failures: C, previous: w, result: { kind: "failed" }, autoArmed: A });
        } catch (I) {
          i(H(I));
        }
      })
      .finally(() => {
        if (h.pendingAsk === x) h.pendingAsk = null;
      });
  return ((h.pendingAsk = x), x);
}
function yn({ wall: s, failures: d, previous: m, result: b, autoArmed: y }) {
  let h = iSe();
  if (
    h.phase !== "asking" ||
    h.wall.rateLimitType !== s.rateLimitType ||
    h.wall.wallResetsAt !== s.wallResetsAt ||
    h.wall.accountEpoch !== s.accountEpoch
  )
    return;
  let E = b.kind === "answered" ? b.status : null,
    C = b.kind === "failed" || E?.ineligibleReason === "unavailable";
  if (C && m !== null) S1n({ ...m, answeredAtMs: z() });
  else if (C) S1n({ phase: "failed", wall: s, failures: d + 1 });
  else {
    let I = b.kind === "no_profile_scope" || b.kind === "not_authorized";
    S1n(
      I
        ? { phase: "answered", wall: s, status: E, answeredAtMs: z(), final: I }
        : { phase: "answered", wall: s, status: E, answeredAtMs: z() },
    );
  }
  if (!FLe()) return;
  let w = E3t();
  if (
    (l("tengu_cedar_ember_asked", {
      outcome: p(Wn(b)),
      at_wall: !0,
      attempt: d + 1,
      eligible: E?.eligible ?? !1,
      ineligible_reason: me(E?.ineligibleReason),
      limit_type: p(s.rateLimitType),
      config_version: w,
    }),
    C || E === null || !E.eligible)
  )
    return;
  let A = Koe(),
    L = `${s.accountEpoch}:${s.rateLimitType}:${s.wallResetsAt}:${E.eligible}:${E.nextGrantId}`;
  if (A.wallRecordKey === L) return;
  A.wallRecordKey = L;
  let x = He(E, s.rateLimitType, z()).filter((I) => I.target !== void 0),
    k = x[0]?.target?.grant;
  l("tengu_cedar_ember_wall", {
    eligible: E.eligible,
    at_limit: E.atLimit,
    usable: k !== void 0,
    grant_id: Ce(k?.id ?? E.nextGrantId),
    kind: me(k && mt(k)),
    kinds_offered: Gl(x.map((I) => I.kind)),
    resets_left: k?.resetsLeft ?? 0,
    resets_left_total: Ge(E),
    grants: E.grants.length,
    limit_type: p(s.rateLimitType),
    limit_types: Gl(E.exhausted),
    tier: p(WZe()),
    auto_armed: y,
    low_priority_active: Sj(),
    config_version: w,
    surface: me(E.eventProps?.surface),
    server_tier: me(E.eventProps?.tier),
    tenure_bucket: me(E.eventProps?.tenureBucket),
    billing_path: me(E.eventProps?.billingPath),
    billing_period: me(E.eventProps?.billingPeriod),
    extra_usage_state: me(E.eventProps?.extraUsageState),
  });
}
function Un(s, d, m) {
  if (s.unsettledClaimGrantId === null) return;
  if (s.unsettledClaimEpoch !== N_()) {
    G(s);
    return;
  }
  if (d?.grants.some((b) => b.id === s.unsettledClaimGrantId && b.usableNow)) return;
  if ((K(m), d !== null && !je(d))) G(s);
}
var zr = 600000;
function Mn(s) {
  return s.unsettledClaimAtMs !== null && z() - s.unsettledClaimAtMs < zr;
}
function Wn(s) {
  return s.kind === "answered" ? (s.status === null ? "absent" : "block") : s.kind;
}
function At(s, d) {
  return s.unsettledClaimGrantId === d && s.unsettledClaimEpoch === N_() && Mn(s);
}
function G(s) {
  (s.unsettledClaimGrantId = null),
    (s.unsettledClaimRequestId = null),
    (s.unsettledClaimEpoch = null),
    (s.unsettledClaimAtMs = null);
}
function Nn(s, d, m, b) {
  if (s.unsettledClaimRequestId !== m) s.unsettledClaimAtMs = z();
  (s.unsettledClaimGrantId = d), (s.unsettledClaimRequestId = m), (s.unsettledClaimEpoch = b);
}
function Fn(s, d) {
  return At(s, d) && s.unsettledClaimRequestId !== null ? s.unsettledClaimRequestId : Mr();
}
function u_o(s, d) {
  let m = ext(s),
    [b] = m;
  if (b === void 0 || s.resetsAt === void 0) return;
  let y = `${b.rateLimitType}:${s.resetsAt}:${m.map((E) => E.grant.id).join(",")}`,
    h = Koe();
  if (h.shownOfferKey === y) return;
  (h.shownOfferKey = y),
    l("tengu_cedar_ember_shown", {
      surface: p(d),
      grant_id: Ce(b.grant.id),
      kind: p(b.kind),
      kinds_offered: Gl(m.map((E) => E.kind)),
      resets_left: b.grant.resetsLeft,
      resets_left_total: b.totalResetsLeft,
      limit_type: p(b.rateLimitType),
      config_version: E3t(),
    });
}
function Xar(s, d) {
  let m = iSe();
  if (wt(s) || (m.phase === "answered" && he(m.wall, s) && Ln(m, s, "dialog", z())))
    re(s, d, "dialog");
}
async function y1n(s, d, m) {
  try {
    return await Br(s, d, m);
  } catch (b) {
    return (i(H(b)), { kind: "answer", result: { outcome: "unavailable", text: nxt } });
  }
}
async function Kn(s, d) {
  let b = Koe().pendingAsk !== null;
  if ((await re($i(), d, s), b && wt($i()))) await re($i(), d, s);
}
async function Br(s, d, m) {
  if (Koe().claiming) return { kind: "answer", result: { outcome: "unavailable", text: Qn } };
  if ($i().status !== "rejected" && OSe() && FLe()) {
    if (Sj()) return { kind: "answer", result: { outcome: "not_offered", text: ii } };
    return qr(s, d, m);
  }
  await Kn(s, d);
  let y = $i(),
    h = ext(y);
  if (h.length === 0) {
    let E = ae(y);
    if (E !== void 0 && E !== null && (je(E) || Hn(E, y))) K(d);
    return { kind: "answer", result: Jn(y) };
  }
  return $n(s, h, Kr(y), m);
}
function $n(s, d, m, b) {
  let [y, ...h] = d,
    E = b !== void 0 ? d.find((A) => A.kind === b) : y !== void 0 && h.length === 0 ? y : void 0;
  if (E !== void 0) return (zus(s, E), { kind: "confirm", offer: E });
  if (b === void 0) return { kind: "choose", offers: d, unusable: m };
  let C = m.find((A) => A.kind === b);
  return {
    kind: "answer",
    result: {
      outcome: "not_offered",
      text: `${C === void 0 ? Jv(P5().noKindLine, { kind: Q(b) }) : C.reason.startsWith("can't be used") ? `Your ${Q(b)} ${C.reason}` : `Your ${Q(b)} can't be used right now \xB7 ${C.reason}`} \xB7 you can use ${Dn(d.map((A) => A.kind))}`,
    },
  };
}
function Dn(s) {
  let d = s.map((b) => `a ${Q(b)}`),
    m = d.pop();
  return m === void 0 ? "nothing here" : d.length === 0 ? m : `${d.join(", ")} or ${m}`;
}
function zus(s, d) {
  l("tengu_cedar_ember_selected", {
    entry: p(s),
    grant_id: Ce(d.grant.id),
    kind: p(d.kind),
    resets_left: d.grant.resetsLeft,
    resets_left_total: d.totalResetsLeft,
    limit_type: me(d.origin === "wall" ? d.rateLimitType : void 0),
    at_limit: d.origin === "wall" || d.atLimit,
    early_use: Fe(d),
    auto_armed: Mee(),
    config_version: E3t(),
  });
}
async function qr(s, d, m) {
  let b = Koe(),
    y = await ue(Jar(d, { read: "cedar_ember" }), ht),
    h = y?.kind === "answered" ? y.status : null,
    E = y === void 0 || y.kind === "failed" || h?.ineligibleReason === "unavailable";
  if (
    (l("tengu_cedar_ember_asked", {
      outcome: p(Wn(y ?? { kind: "failed" })),
      at_wall: !1,
      asker: p(s),
      eligible: h?.eligible ?? !1,
      ineligible_reason: me(h?.ineligibleReason),
      at_limit: h?.atLimit ?? !1,
      grants: h?.grants.length ?? 0,
      grant_id: Ce(h?.nextGrantId ?? null),
      config_version: E3t(),
    }),
    E)
  )
    return {
      kind: "answer",
      result: { outcome: "unavailable", text: AQe() ? Jv(P5().unconfirmedAnytimeLine, {}) : nxt },
    };
  if ((Un(b, h, d), h === null)) return { kind: "answer", result: hn(h) };
  let C = z(),
    w = Xr(h, C);
  if (w.length === 0) return { kind: "answer", result: hn(h) };
  return $n(s, w, Tn(h, null, C), m);
}
function Xr(s, d) {
  let m = Ge(s),
    b = [];
  for (let y of He(s, null, d))
    if (y.target !== void 0)
      b.push({
        origin: "anytime",
        kind: y.kind,
        grant: y.target.grant,
        resetsLeft: Math.max(1, y.resetsLeft),
        totalResetsLeft: Math.max(1, m),
        weeklyResetsAt: s.weeklyResetsAt,
        endsAtMs: y.target.endsAtMs,
        earlyUse: Hr(y.target.grant, s),
        atLimit: s.atLimit,
      });
  return b;
}
function hn(s) {
  if (s === null || !s.eligible || s.grants.length === 0)
    return { outcome: "not_offered", text: `${$e} \xB7 ${jn}` };
  let d = s.grants.filter((h) => h.resetsLeft > 0),
    m = { left: Ge(s), date: Sn(d[0]?.endsAt ?? null) };
  if (d.length === 0) return { outcome: "spent", text: Jv(P5().spentLine, m) };
  let b =
      d
        .flatMap((h) => h.blocking)
        .map(Ct)
        .find((h) => h !== null) ?? null,
    y =
      b !== null
        ? Bn(b)
        : d.every((h) => h.paused)
          ? `${bt} \xB7 it is paused`
          : je(s)
            ? `${bt} \xB7 try again in a minute`
            : d.every((h) => h.useRequiresLimit)
              ? ri
              : `${bt} \xB7 try again later`;
  return { outcome: "not_offered", text: Jv(`${y} \xB7 {resets} left \xB7 use by {date}`, m) };
}
function Jn(s) {
  let d = txt(s);
  if (d !== void 0) return { outcome: "spent", text: d };
  if (wt(s)) return { outcome: "unavailable", text: AQe() ? Jv(P5().unconfirmedLine, {}) : nxt };
  let m = ae(s);
  if (m !== void 0 && m !== null && Hn(m, s)) return { outcome: "not_offered", text: ni };
  return { outcome: "not_offered", text: Gn(Yr(s), s) };
}
function Hn(s, d) {
  let m = d.rateLimitType;
  return (
    m !== void 0 &&
    !s.exhausted.some((b) => b === m) &&
    s.grants.some((b) => b.usableNow && !b.paused && ne(b, m))
  );
}
function je(s) {
  let d = _1n(s.cooldownUntil);
  return d !== void 0 && d > z();
}
function Yr(s) {
  let d = ae(s);
  if (d === void 0 || d === null || s.rateLimitType === void 0) return $e;
  let m = s.rateLimitType,
    b = d.grants.filter((h) => h.resetsLeft > 0);
  if (b.length === 0) return $e;
  if (!b.some((h) => ne(h, m))) return `${Zr} ${zwe(m)}`;
  if (m === "seven_day" && b.every((h) => h.givesBackWeekly && h.blocking.includes("seven_day")))
    return `Your Fable reset can't be used right now \xB7 ${zn}`;
  let y =
    b
      .filter((h) => ne(h, m))
      .flatMap((h) => h.blocking)
      .map(Ct)
      .find((h) => h !== null) ?? null;
  if (y !== null) return Bn(y);
  if (b.every((h) => h.paused)) return `${pt} \xB7 it is paused`;
  if (je(d)) return `${pt} \xB7 try again in a minute`;
  return pt;
}
function Gn(s, d) {
  let m = TC(d) ? GC(d.resetsAt) : void 0;
  return m !== void 0 ? `${s} \xB7 this limit resets ${m}` : `${s} \xB7 ${jn}`;
}
function dwi(s, d) {
  l("tengu_cedar_ember_confirmed", {
    confirmed: !1,
    entry: p(s),
    grant_id: Ce(d.grant.id),
    kind: p(d.kind),
    limit_type: me(d.origin === "wall" ? d.rateLimitType : void 0),
    at_limit: d.origin === "wall" || d.atLimit,
    early_use: Fe(d),
    percent_used_max: _t(d),
    config_version: E3t(),
  });
  let m = P5();
  return {
    outcome: "kept",
    text: Jv(d.grant.useRequiresLimit ? m.keptLine : m.keptAnytimeLine, cBe(d)),
  };
}
function cwi(s, d) {
  let [m, ...b] = d;
  if (m === void 0) return { outcome: "kept", text: $e };
  let y = b.reduce(
    (h, E) => (E.endsAtMs !== null && (h.endsAtMs === null || E.endsAtMs < h.endsAtMs) ? E : h),
    m,
  );
  return (
    l("tengu_cedar_ember_confirmed", {
      confirmed: !1,
      chose_none: !0,
      entry: p(s),
      kinds_offered: Gl(d.map((h) => h.kind)),
      limit_type: me(y.origin === "wall" ? y.rateLimitType : void 0),
      at_limit: y.origin === "wall" || y.atLimit,
      config_version: E3t(),
    }),
    { outcome: "kept", text: Jv(P5().keptChoiceLine, cBe(y)) }
  );
}
async function uwi(s, d, m) {
  let b = Koe();
  if (b.claiming) return { outcome: "unavailable", text: Qn };
  b.claiming = !0;
  try {
    return m.origin === "wall" || Et($i()) !== null ? await Vr(s, d, m) : await Qr(s, d, m);
  } catch (y) {
    i(H(y));
    let h = P5();
    return {
      outcome: "unavailable",
      text: Jv(m.origin === "wall" ? h.unconfirmedLine : h.unconfirmedAnytimeLine, {}),
    };
  } finally {
    b.claiming = !1;
  }
}
async function Vr(s, d, m) {
  let b = Koe(),
    y = P5(),
    h = E3t(),
    E = m.grant.id;
  await Kn(s, d);
  let C = $i(),
    w = Et(C),
    A = ext(C),
    L = A.find((P) => P.kind === m.kind);
  if (
    (l("tengu_cedar_ember_confirmed", {
      confirmed: !0,
      entry: p(s),
      grant_id: Ce(E),
      kind: p(m.kind),
      limit_type: me(C.rateLimitType),
      still_offered: L !== void 0 && L.grant.id === E,
      at_limit: !0,
      early_use: !1,
      config_version: h,
    }),
    w === null || A.length === 0)
  )
    return Jn(C);
  if (L === void 0)
    return {
      outcome: "not_offered",
      text: `${Jv(ti, { kind: Q(m.kind) })} \xB7 you can use ${Dn(A.map((P) => P.kind))}`,
    };
  if (L.grant.id !== E) return { outcome: "not_offered", text: oi };
  let x = Date.now(),
    k = At(b, E),
    I = Fn(b, E),
    T = (await ue(mwi(d, E, I), An)) ?? {
      result: "error",
      reason: null,
      resetsLeft: null,
      cleared: [],
      weeklyResetsAt: null,
    };
  switch (
    (l("tengu_cedar_ember_result", {
      result: p(T.result),
      reason: me(T.reason),
      entry: p(s),
      grant_id: Ce(E),
      kind: p(L.kind),
      resets_left: T.resetsLeft ?? void 0,
      cleared: Gl(T.cleared),
      limit_type: p(w.rateLimitType),
      at_limit: !0,
      early_use: !1,
      latency_ms: Date.now() - x,
      config_version: h,
    }),
    T.result)
  ) {
    case "reset":
    case "not_limited":
    case "cooldown":
    case "already_used":
    case "ineligible":
      c("cedar_ember");
      break;
    case "unavailable":
    case "rate_limited":
    case "auth_error":
    case "error":
      a("cedar_ember", T.result);
      break;
  }
  let O = L.resetsLeft - L.grant.resetsLeft,
    B = T.resetsLeft ?? (T.result === "already_used" ? 0 : Math.max(0, L.grant.resetsLeft - 1)),
    Y = {
      ...cBe(L),
      left: O + B,
      kindResets: ye(L.kind, O + B),
      week: Ne(T.weeklyResetsAt ?? L.weeklyResetsAt),
    };
  switch (T.result) {
    case "reset": {
      G(b), gwi();
      let P = [w.rateLimitType, ...Je(T.cleared).filter((ve) => ve !== w.rateLimitType)];
      if (!ge(L.grant, w.rateLimitType)) {
        Cyt(P);
        let ve = z();
        await ue(
          Lbn(d, void 0).catch((Ht) => {
            i(H(Ht));
          }),
          ht,
        );
        let ke = xLr() > ve,
          N = $i(),
          Te = ke && TC(N),
          Re = Te && N.rateLimitType === w.rateLimitType;
        if (
          (l("tengu_cedar_ember_give_back", {
            outcome: p(Re ? "binds" : Te ? "elsewhere" : ke ? "lifted" : "unread"),
            entry: p(s),
            grant_id: Ce(E),
            config_version: h,
          }),
          Re)
        )
          return (
            fe(w),
            re(N, d, s),
            {
              outcome: "reset",
              text: Jv(ei, { ...Y, limit: zwe(w.rateLimitType), date: GC(N.resetsAt, !1, !0, !0) }),
            }
          );
        P = ke ? [] : P;
      }
      let U = wn(b, w);
      Cn(b, w, P, U);
      let ce = Jv(y.successLine, Y);
      return { outcome: "reset", text: U ? ce : En(ce) };
    }
    case "not_limited": {
      G(b);
      let P = wn(b, w);
      Cn(b, w, [w.rateLimitType], P);
      let U = k ? ui : si;
      return { outcome: "reset", text: P ? U : En(U) };
    }
    case "cooldown": {
      if (!k) G(b);
      return (K(d), { outcome: "unavailable", text: k ? Yn : li });
    }
    case "already_used": {
      if (k) return (G(b), fe(w), K(d), { outcome: "spent", text: Vn });
      if (L.totalResetsLeft - L.grant.resetsLeft > 0)
        return (fe(w), re($i(), d, s), K(d), { outcome: "spent", text: Jv(`${De} \xB7 ${qn}`, Y) });
      return (fi(w, E), K(d), { outcome: "spent", text: Jv(De, Y) });
    }
    case "ineligible": {
      if ((fe(w), re($i(), d, s), k)) return (G(b), K(d), { outcome: "not_offered", text: yt });
      return { outcome: "not_offered", text: Gn(Xn, C) };
    }
    case "auth_error":
      return { outcome: "unavailable", text: Zn };
    case "rate_limited":
      return { outcome: "unavailable", text: Jv(k ? y.unconfirmedLine : y.unavailableLine, Y) };
    case "unavailable":
    case "error": {
      Nn(b, E, I, w.accountEpoch);
      let P = Je(T.cleared);
      if (P.length > 0) {
        if ((Cyt(P), P.includes(w.rateLimitType))) K(d);
      }
      return (
        fe(w),
        re($i(), d, s),
        { outcome: "unavailable", text: Jv(k ? y.stillUnconfirmedLine : y.unconfirmedLine, Y) }
      );
    }
  }
}
function _t(s) {
  return s.origin === "anytime" ? (s.earlyUse?.percentUsedMax ?? void 0) : void 0;
}
function Fe(s) {
  return s.origin === "anytime" && s.earlyUse !== null;
}
async function Qr(s, d, m) {
  let b = Koe(),
    y = P5(),
    h = E3t(),
    E = m.grant.id,
    C = N_();
  l("tengu_cedar_ember_confirmed", {
    confirmed: !0,
    entry: p(s),
    grant_id: Ce(E),
    kind: p(m.kind),
    at_limit: m.atLimit,
    early_use: Fe(m),
    percent_used_max: _t(m),
    config_version: h,
  });
  let w = Date.now(),
    A = At(b, E),
    L = Fn(b, E),
    x = (await ue(mwi(d, E, L), An)) ?? {
      result: "error",
      reason: null,
      resetsLeft: null,
      cleared: [],
      weeklyResetsAt: null,
    };
  switch (
    (l("tengu_cedar_ember_result", {
      result: p(x.result),
      reason: me(x.reason),
      entry: p(s),
      grant_id: Ce(E),
      kind: p(m.kind),
      resets_left: x.resetsLeft ?? void 0,
      cleared: Gl(x.cleared),
      at_limit: m.atLimit,
      early_use: Fe(m),
      percent_used_max: _t(m),
      latency_ms: Date.now() - w,
      config_version: h,
    }),
    x.result)
  ) {
    case "reset":
    case "not_limited":
    case "cooldown":
    case "already_used":
    case "ineligible":
      c("cedar_ember");
      break;
    case "unavailable":
    case "rate_limited":
    case "auth_error":
    case "error":
      a("cedar_ember", x.result);
      break;
  }
  let k = m.resetsLeft - m.grant.resetsLeft,
    I = x.resetsLeft ?? (x.result === "already_used" ? 0 : Math.max(0, m.grant.resetsLeft - 1)),
    T = {
      ...cBe(m),
      left: k + I,
      kindResets: ye(m.kind, k + I),
      week: Ne(x.weeklyResetsAt ?? m.weeklyResetsAt),
    };
  switch (x.result) {
    case "reset": {
      G(b), gwi();
      let O = Je(x.cleared);
      if (O.length > 0) Cyt(O);
      return (K(d), { outcome: "reset", text: Jv(y.successLine, T) });
    }
    case "not_limited":
      if ((G(b), A)) return (K(d), { outcome: "not_offered", text: yt });
      return { outcome: "not_offered", text: ai };
    case "cooldown":
      if (!A) G(b);
      return (K(d), { outcome: "unavailable", text: A ? Yn : di });
    case "already_used":
      if (A) return (G(b), K(d), { outcome: "spent", text: Vn });
      return {
        outcome: "spent",
        text: Jv(m.totalResetsLeft - m.grant.resetsLeft > 0 ? `${De} \xB7 ${qn}` : De, T),
      };
    case "ineligible":
      if (A) return (G(b), K(d), { outcome: "not_offered", text: yt });
      return { outcome: "not_offered", text: Xn };
    case "auth_error":
      return { outcome: "unavailable", text: Zn };
    case "rate_limited":
      return {
        outcome: "unavailable",
        text: Jv(A ? y.unconfirmedAnytimeLine : y.unavailableLine, T),
      };
    case "unavailable":
    case "error": {
      Nn(b, E, L, C);
      let O = Je(x.cleared);
      if (O.length > 0) Cyt(O);
      if (O.length > 0 || A) K(d);
      return {
        outcome: "unavailable",
        text: Jv(A ? y.stillUnconfirmedLine : y.unconfirmedAnytimeLine, T),
      };
    }
  }
}
var $e = "No reset to use",
  jn = "you're not at a usage limit right now",
  pt = "Your reset can't be used for this limit right now",
  Zr = "None of your resets refill your",
  zn = "no Fable usage this week to give back",
  ei = "{Kind} used \xB7 you're still at your {limit} until {date} \xB7 {kindResets} left",
  ti = "Your {kind} is no longer on offer \xB7 nothing was used",
  ni = `This limit may have lifted already \xB7 checking your limits now \xB7 run /${aJ} again in a moment to use your reset anyway`,
  ri = `You have a reset saved for when you reach a usage limit \xB7 run /${aJ} when you do`,
  bt = "Your reset can't be used right now",
  ii = `Resets can't be used while you continue at lower priority \xB7 run /${aJ} after that ends`,
  ai = "Your reset only works at a usage limit, and you're not at one now \xB7 nothing was used";
function Bn(s) {
  return `Your reset doesn't refill your ${s}, so it can't be used until that resets`;
}
var nxt = "Couldn't check for a reset right now \xB7 try again in a moment",
  T2t = "Checking for a reset\u2026",
  De = "That reset was already used \xB7 nothing changed just now \xB7 {kindResets} left",
  qn = `run /${aJ} again to use one`,
  Xn = "This reset isn't available any more \xB7 nothing was used",
  oi = `A different reset is on offer now \xB7 nothing was used \xB7 run /${aJ} again to see it`,
  si = "Your limit had already reset on its own \xB7 nothing was used",
  ui = "Your limits are clear",
  li =
    "Another reset was just started on your account \xB7 checking your limits now \xB7 if you're still at the limit in a minute, try again",
  Yn =
    "Your earlier reset may still be going through \xB7 checking your limits now \xB7 try again in a minute if they aren't refilled",
  di =
    "Another reset was just started on your account \xB7 this one wasn't used \xB7 try again in a minute",
  Vn = "Your earlier reset went through after all \xB7 checking your limits now",
  yt =
    "This reset isn't available any more \xB7 your earlier try may have gone through \xB7 checking your limits now",
  ci = "send a message to continue",
  Qn = "Your limits are already being reset \xB7 one moment",
  Zn = "Couldn't reset your limits with this login \xB7 run /login, then try again";
function En(s) {
  return `${s} \xB7 ${ci}`;
}
function wn(s, d) {
  let m = QLl() && s.continuableWallResetsAt === d.wallResetsAt;
  return ((s.continuableWallResetsAt = null), m);
}
function Je(s) {
  let d = [];
  for (let m of s)
    switch (m) {
      case "five_hour":
      case "seven_day":
      case "seven_day_overage_included":
      case "seven_day_opus":
      case "seven_day_sonnet":
        d.push(m);
        break;
      case "seven_day_cowork":
      case "seven_day_omelette":
      case "seven_day_oauth_apps":
        break;
    }
  return d;
}
function Cn(s, d, m, b) {
  let y = [
    () => k5("cedar_ember"),
    () => {
      KJ("reset");
    },
    () => mi(m),
    () => {
      fe(d), (s.wallRecordKey = null), (s.shownOfferKey = null);
    },
    () => {
      if (b) GZe();
    },
    () => s.events.emit({ type: "reset" }),
  ];
  for (let h of y)
    try {
      h();
    } catch (E) {
      i(H(E));
    }
}
function mi(s) {
  if (s.length > 0) Cyt(s);
  let d = $i();
  if (d.status !== "rejected" || d.rateLimitType === void 0 || !s.includes(d.rateLimitType)) return;
  aLt({ ...d, status: "allowed", rateLimitType: void 0, resetsAt: void 0 });
}
function K(s) {
  if (Mee()) {
    b4t();
    return;
  }
  Lbn(s, void 0).catch((d) => {
    i(H(d));
  });
}
function fe(s) {
  let d = iSe();
  if (
    d.phase !== "idle" &&
    d.wall.wallResetsAt === s.wallResetsAt &&
    d.wall.rateLimitType === s.rateLimitType
  )
    S1n({ phase: "idle" });
}
function fi(s, d) {
  let m = iSe();
  if (
    m.phase !== "answered" ||
    m.wall.wallResetsAt !== s.wallResetsAt ||
    m.wall.rateLimitType !== s.rateLimitType ||
    m.status === null
  )
    return;
  S1n({
    ...m,
    answeredAtMs: z(),
    status: {
      ...m.status,
      nextGrantId: m.status.nextGrantId === d ? null : m.status.nextGrantId,
      grants: m.status.grants.map((b) => (b.id === d ? { ...b, resetsLeft: 0, usableNow: !1 } : b)),
    },
  });
}
function pi(s) {
  if (s.sessionSwitchSubscribed) return;
  (s.sessionSwitchSubscribed = !0),
    Pm((d, m) => {
      if (Qmt(m)) s.continuableWallResetsAt = null;
    });
}
var bi = "juniper_tide",
  _i = 25000,
  gi = f(() =>
    u({
      surface: j(["claude_ai", "claude_code_cli", "unknown"]).catch("unknown"),
      tier: j(["claude_pro", "claude_max_5x", "claude_max_20x", "unknown"]).catch("unknown"),
      tenure_bucket: j(["under_14", "14-29", "30-89", "90-364", "365+", "unknown"]).catch(
        "unknown",
      ),
      billing_path: j(["stripe", "apple", "google_play", "other", "unknown"]).catch("unknown"),
      billing_period: j(["monthly", "annual", "unknown"]).catch("unknown"),
      extra_usage_state: j(["not_configured", "disabled", "enabled", "unknown"]).catch("unknown"),
    }),
  ),
  yi = f(() =>
    u({
      eligible: M(),
      ineligible_reason: j([
        "tier",
        "tenure",
        "surface",
        "mobile",
        "cli_version",
        "not_at_wall",
        "weekly_limit",
        "no_weekly_limit",
        "other_experiment",
        "extra_usage",
        "unavailable",
        "unknown",
      ])
        .catch("unknown")
        .nullable()
        .optional(),
      in_experiment: M().optional(),
      arm: j(["control", "reset"]).nullable().optional().catch(null),
      available: M().optional(),
      next_available_at: o().nullable().optional().catch(null),
      event_props: gi().nullable().optional().catch(null),
    }),
  ),
  hi = f(() =>
    u({
      result: j(["reset", "already_used", "not_limited", "ineligible", "unavailable"]).catch(
        "unavailable",
      ),
      next_available_at: o().nullable().optional().catch(null),
    }),
  );
function Ei(s) {
  if (s === void 0 || s === null) return null;
  let d = yi().safeParse(s);
  if (!d.success)
    return (t(`[juniper-tide] ignoring a malformed status block: ${d.error.message}`), null);
  let m = d.data,
    b = m.event_props;
  return {
    eligible: m.eligible,
    ineligibleReason: m.ineligible_reason ?? null,
    inExperiment: m.in_experiment ?? !1,
    arm: m.arm ?? null,
    available: m.available ?? !1,
    nextAvailableAt: m.next_available_at ?? null,
    eventProps: b
      ? {
          surface: b.surface,
          tier: b.tier,
          tenureBucket: b.tenure_bucket,
          billingPath: b.billing_path,
          billingPeriod: b.billing_period,
          extraUsageState: b.extra_usage_state,
        }
      : null,
  };
}
async function er(s) {
  try {
    if (!Dp()) return { kind: "no_profile_scope" };
    let d = await MI(s, { read: "at_wall" });
    if (!L5e(d))
      return (
        t("[juniper-tide] status fetch returned a fieldless or non-object body (in-band error)", {
          level: "warn",
        }),
        { kind: "failed" }
      );
    return { kind: "answered", status: Ei(d?.juniper_tide) };
  } catch (d) {
    if ((t(`[juniper-tide] status fetch failed: ${H(d).message}`, { level: "warn" }), g8n(d)))
      return { kind: "answered", status: null };
    return { kind: "failed" };
  }
}
async function tr(s) {
  let d = kn()?.organizationUuid;
  if (!d)
    return (
      t("[juniper-tide] no OAuth organization; cannot claim"),
      { result: "auth_error", nextAvailableAt: null }
    );
  try {
    let m = await QI(
      () =>
        Qt.post(
          `/api/organizations/${d}/reset_rate_limits`,
          { program: bi },
          {
            auth: "async",
            headers: { "Content-Type": "application/json" },
            timeout: _i,
            refreshOAuth: !0,
            credentials: s,
          },
        ),
      { credentials: s },
    );
    if (!m.ok)
      return (
        t(`[juniper-tide] claim not sent: ${m.reason === "no-auth" ? m.detail : m.reason}`, {
          level: "warn",
        }),
        { result: m.reason === "no-auth" ? "auth_error" : "error", nextAvailableAt: null }
      );
    let b = hi().safeParse(m.data);
    if (!b.success)
      return (
        t(`[juniper-tide] unreadable claim response: ${b.error.message}`, { level: "error" }),
        i(Error("[juniper-tide] unreadable claim response")),
        { result: "error", nextAvailableAt: null }
      );
    return { result: b.data.result, nextAvailableAt: b.data.next_available_at ?? null };
  } catch (m) {
    if (zS(m)) t(`[juniper-tide] claim failed: ${H(m).message}`, { level: "warn" });
    else i(H(m));
    if (Sd(m))
      switch (m.response?.status) {
        case 429:
          return { result: "rate_limited", nextAvailableAt: null };
        case 401:
        case 403:
          return { result: "auth_error", nextAvailableAt: null };
        default:
          break;
      }
    return { result: "error", nextAvailableAt: null };
  }
}
function wi() {
  return {
    state: { phase: "idle" },
    shownWallResetsAt: null,
    pendingAsk: null,
    claiming: !1,
    continuableWallResetsAt: null,
    unsettledClaimWallResetsAt: null,
    sessionSwitchSubscribed: !1,
    changed: ze(),
    events: ze(),
  };
}
var Ci = new W(wi);
function Z() {
  return Ci.of(F().host);
}
function aAe() {
  return Z().state;
}
function le(s) {
  let d = Z();
  (d.state = s), d.changed.emit();
}
function uBe(s) {
  return Z().changed.subscribe(s);
}
function fwi(s) {
  return Z().events.subscribe(s);
}
var Ai = 3,
  Li = 12000,
  vi = 35000;
function kt(s, d) {
  return d.resetsAt === s.wallResetsAt && s.accountEpoch === N_();
}
function qe(s) {
  let d = aAe();
  return d.phase === "answered" && kt(d, s) ? d.status : void 0;
}
function Lt(s) {
  let d = aAe();
  return d.phase === "failed" && kt(d, s);
}
function lAe(s, d = Date.now()) {
  let m = qe(s);
  return (
    iqt(s) &&
    m !== void 0 &&
    m !== null &&
    m.arm === "reset" &&
    m.available &&
    s.resetsAt !== void 0 &&
    s.resetsAt * 1000 > d &&
    !Sj() &&
    p5e()
  );
}
function oxt(s, d = Date.now()) {
  let m = qe(s);
  if (
    !iqt(s) ||
    m === void 0 ||
    m === null ||
    m.arm !== "reset" ||
    m.available ||
    m.nextAvailableAt === null ||
    s.resetsAt === void 0 ||
    s.resetsAt * 1000 <= d ||
    !p5e()
  )
    return;
  return $0s(m5e().spentLine, vt(m.nextAvailableAt));
}
function vt(s) {
  if (s === null) return;
  let d = Date.parse(s);
  return Number.isFinite(d) ? GC(Math.floor(d / 1000), !1, !0, !0) : void 0;
}
function NJa(s, d) {
  if (!p5e() || !iqt(s)) return;
  let m = Z();
  Mi(m), (m.continuableWallResetsAt = s.resetsAt ?? null), Be(s, d, "wall");
}
function Be(s, d, m) {
  if (!p5e() || !iqt(s)) return Promise.resolve();
  let b = s.resetsAt;
  if (b === void 0) return Promise.resolve();
  let y = Z(),
    h = N_(),
    E = y.state,
    C = 0;
  if (E.phase !== "idle" && kt(E, s))
    switch (E.phase) {
      case "answered":
        return Promise.resolve();
      case "asking":
        return y.pendingAsk ?? Promise.resolve();
      case "failed":
        if (m === "wall" && E.failures >= Ai) return Promise.resolve();
        C = E.failures;
    }
  le({ phase: "asking", wallResetsAt: b, accountEpoch: h });
  let w = Mee(),
    A = ue(er(d), Li)
      .then((L) => {
        nr({
          wallResetsAt: b,
          accountEpoch: h,
          failures: C,
          result: L ?? { kind: "failed" },
          autoArmed: w,
        });
      })
      .catch((L) => {
        i(H(L));
        try {
          nr({
            wallResetsAt: b,
            accountEpoch: h,
            failures: C,
            result: { kind: "failed" },
            autoArmed: w,
          });
        } catch (x) {
          i(H(x));
        }
      })
      .finally(() => {
        if (y.pendingAsk === A) y.pendingAsk = null;
      });
  return ((y.pendingAsk = A), A);
}
function nr({ wallResetsAt: s, accountEpoch: d, failures: m, result: b, autoArmed: y }) {
  let h = aAe();
  if (h.phase !== "asking" || h.wallResetsAt !== s || h.accountEpoch !== d) return;
  let E = b.kind === "answered" ? b.status : null;
  if (b.kind === "failed")
    le({ phase: "failed", wallResetsAt: s, accountEpoch: d, failures: m + 1 });
  else le({ phase: "answered", wallResetsAt: s, accountEpoch: d, status: E });
  if (
    (l("tengu_juniper_tide_asked", {
      outcome: p(b.kind === "answered" ? (E === null ? "absent" : "block") : b.kind),
      attempt: m + 1,
      eligible: E?.eligible ?? !1,
      ineligible_reason: me(E?.ineligibleReason) ?? void 0,
      config_version: wIr(),
    }),
    E === null || !E.eligible)
  )
    return;
  l("tengu_juniper_tide_wall", {
    in_experiment: E.inExperiment,
    arm: me(E.arm) ?? void 0,
    available: E.available,
    tier: p(WZe()),
    auto_armed: y,
    low_priority_active: Sj(),
    config_version: wIr(),
    surface: me(E.eventProps?.surface) ?? void 0,
    server_tier: me(E.eventProps?.tier) ?? void 0,
    tenure_bucket: me(E.eventProps?.tenureBucket) ?? void 0,
    billing_path: me(E.eventProps?.billingPath) ?? void 0,
    billing_period: me(E.eventProps?.billingPeriod) ?? void 0,
    extra_usage_state: me(E.eventProps?.extraUsageState) ?? void 0,
  });
}
function f_o(s, d) {
  let m = s.resetsAt ?? null,
    b = Z();
  if (m === null || b.shownWallResetsAt === m) return;
  b.shownWallResetsAt = m;
  let y = qe(s);
  l("tengu_juniper_tide_shown", {
    arm: me(y?.arm) ?? void 0,
    surface: p(d),
    config_version: wIr(),
  });
}
function pwi(s, d) {
  if (Lt(s)) Be(s, d, "dialog");
}
async function Fcn(s, d) {
  try {
    return await ki(s, d);
  } catch (m) {
    return (i(H(m)), { outcome: "unavailable", text: m5e().unavailableLine });
  }
}
async function ki(s, d) {
  let m = Z(),
    b = m5e();
  if (qe($i()) === void 0) {
    let A = m.pendingAsk !== null;
    if ((await Be($i(), d, s), A && Lt($i()))) await Be($i(), d, s);
  }
  let y = $i();
  if (!lAe(y) || y.resetsAt === void 0) {
    let A = oxt(y);
    if (A !== void 0) return { outcome: "spent", text: A };
    return Lt(y)
      ? { outcome: "unavailable", text: b.unavailableLine }
      : { outcome: "not_offered", text: rr };
  }
  if (m.claiming) return { outcome: "unavailable", text: Ti };
  let h = y.resetsAt,
    E = wIr();
  l("tengu_juniper_tide_selected", { entry: p(s), auto_armed: Mee(), config_version: E });
  let C = Date.now(),
    w;
  m.claiming = !0;
  try {
    w = (await ue(tr(d), vi)) ?? { result: "error", nextAvailableAt: null };
  } finally {
    m.claiming = !1;
  }
  switch (
    (l("tengu_juniper_tide_result", {
      result: p(w.result),
      entry: p(s),
      latency_ms: Date.now() - C,
      config_version: E,
    }),
    w.result)
  ) {
    case "reset":
    case "not_limited":
    case "already_used":
    case "ineligible":
      c("juniper_tide");
      break;
    case "unavailable":
    case "rate_limited":
    case "auth_error":
    case "error":
      a("juniper_tide", w.result);
      break;
  }
  switch (w.result) {
    case "reset":
    case "not_limited": {
      m.unsettledClaimWallResetsAt = null;
      let A = ZLl() && m.continuableWallResetsAt === h;
      (m.continuableWallResetsAt = null), xi(m, h, A);
      let L = $0s(b.successLine, w.result === "reset" ? vt(w.nextAvailableAt) : void 0);
      return { outcome: "reset", text: A ? L : `${L} \xB7 send a message to continue` };
    }
    case "already_used": {
      if ((Ui(h, w.nextAvailableAt), m.unsettledClaimWallResetsAt === h))
        (m.unsettledClaimWallResetsAt = null), Ii(d);
      return { outcome: "spent", text: $0s(b.spentLine, vt(w.nextAvailableAt)) };
    }
    case "ineligible":
      return (Pi(h), { outcome: "not_offered", text: rr });
    case "auth_error":
      return { outcome: "unavailable", text: Ri };
    case "unavailable":
    case "rate_limited":
    case "error":
      if (w.result === "error") m.unsettledClaimWallResetsAt = h;
      return { outcome: "unavailable", text: b.unavailableLine };
  }
}
var rr = "A 5-hour limit reset isn't available right now.",
  Ti = "Your 5-hour limit is already being reset \xB7 one moment",
  Ri = "Couldn't reset your 5-hour limit with this login \xB7 run /login, then try again";
function xi(s, d, m) {
  let b = [
    () => k5("juniper_tide"),
    () => {
      KJ("reset");
    },
    () => Si(d),
    () => {
      let y = aAe();
      if (y.phase !== "idle" && y.wallResetsAt === d) le({ phase: "idle" });
    },
    () => {
      if (m) GZe();
    },
    () => s.events.emit({ type: "reset" }),
  ];
  for (let y of b)
    try {
      y();
    } catch (h) {
      i(H(h));
    }
}
function Si(s) {
  Cyt(["five_hour"]);
  let d = $i();
  if (d.status !== "rejected" || d.rateLimitType !== "five_hour" || d.resetsAt !== s) return;
  aLt({ ...d, status: "allowed", rateLimitType: void 0, resetsAt: void 0 });
}
function Ii(s) {
  if (Mee()) {
    b4t();
    return;
  }
  Lbn(s, void 0).catch((d) => {
    i(H(d));
  });
}
function Ui(s, d) {
  let m = aAe();
  if (m.phase !== "answered" || m.wallResetsAt !== s || m.status === null) return;
  le({
    ...m,
    status: { ...m.status, available: !1, nextAvailableAt: d ?? m.status.nextAvailableAt },
  });
}
function Pi(s) {
  let d = aAe();
  if (d.phase !== "answered" || d.wallResetsAt !== s || d.status === null) return;
  le({ ...d, status: { ...d.status, eligible: !1, available: !1 } });
}
function Mi(s) {
  if (s.sessionSwitchSubscribed) return;
  (s.sessionSwitchSubscribed = !0),
    Pm((d, m) => {
      if (Qmt(m)) s.continuableWallResetsAt = null;
    });
}
var Var = "session running",
  l_o = "session waiting for a prompt",
  Wi = "session waiting",
  Ee = " \xB7 ",
  Ni = /^[0-9a-f]{8}$/,
  ir = 20;
function twi(s) {
  let d = s
    .split(cR)
    .map((y) => y.trim())
    .filter(Boolean);
  if (d.length === 0) return;
  let [m, ...b] = d;
  return b.length === 0 ? m : `${m} ${cR} ${b.join(Ee)}`;
}
function qar(s) {
  if (!s.startsWith(Var) && !s.startsWith(l_o)) return null;
  if (
    s.includes(`
`)
  )
    return null;
  let d = s.split(Ee),
    m = d[0];
  if (m !== Var && m !== l_o) return null;
  let b = d.findLastIndex((A) => Ni.test(A)),
    y = b === -1 ? void 0 : d[b],
    h = b === -1 ? d.length : b,
    E = d.slice(1, h),
    C = E.length > 0 ? E.join(Ee) : void 0,
    w = b === -1 ? [] : d.slice(b + 1);
  return { state: m, name: C, id: y, chips: w };
}
function Tt(s, d, m = !0) {
  let b = (h) => ie(Bus(h)),
    y = { ...s, chips: [...s.chips] };
  if (b(y) <= d) return y;
  if (y.state === l_o) {
    if (((y = { ...y, state: Wi }), b(y) <= d)) return y;
  }
  if (y.id !== void 0 && y.name !== void 0 && m) {
    if (((y = { ...y, id: void 0 }), b(y) <= d)) return y;
  }
  if (y.name !== void 0) {
    let h = b({ ...y, name: void 0 }),
      E = d - h - ie(Ee),
      C = ie(y.name),
      w = C > ir ? Math.max(E, ir) : E;
    if (w >= 1 && w < C) y = { ...y, name: Ot(y.name, w) };
  }
  return y;
}
function Bus(s) {
  return [s.state, ...(s.name ? [s.name] : []), ...(s.id ? [s.id] : []), ...s.chips].join(Ee);
}
V();
V();
var Uus = fn(null);
function Rt() {
  return Se(Uus);
}
function jus(s) {
  let b = v(3),
    { content: d, capProseWidth: m } = s,
    y;
  if (b[0] !== m || b[1] !== d) {
    let h = ha(d, "local-command-stdout");
    let E = ha(d, "local-command-stderr");
    let C = h === null ? null : uw(h);
    let w = E === null ? null : uw(E);
    y = [];
    if (C?.trim() && C.trim() !== xp)
      y.push(e(Le, { capProseWidth: m, children: C.trim() }, "stdout"));
    if (w?.trim()) y.push(e(Le, { isError: !0, children: w.trim() }, "stderr"));
    (b[0] = m), (b[1] = d), (b[2] = y);
  } else y = b[2];
  if (y.length === 0) {
    return null;
  }
  return y;
}
function Le(s) {
  let h = v(10),
    { children: d, isError: m, capProseWidth: b } = s,
    y = m === void 0 ? !1 : m,
    E;
  if (h[0] !== d) (E = qar(d)), (h[0] = d), (h[1] = E);
  else E = h[1];
  let C = E;
  if (C !== null) {
    let w;
    if (h[2] !== C) (w = e(Kt, { fields: C })), (h[2] = C), (h[3] = w);
    else w = h[3];
    return w;
  }
  if (d.startsWith(`${pM} `) || d.startsWith(`${PW} `)) {
    let w;
    if (h[4] !== d) (w = e($t, { children: d })), (h[4] = d), (h[5] = w);
    else w = h[5];
    return w;
  }
  let w;
  if (h[6] !== b || h[7] !== d || h[8] !== y)
    (w = e(no, {
      settled: !0,
      children: e(g, {
        flexDirection: "column",
        flexGrow: 1,
        children: y
          ? e(n, { color: "error", wrap: "wrap", children: e(Ro, { children: d }) })
          : e(Pu, { ansi: !0, stripPromptTags: !1, capProseWidth: b, children: d }),
      }),
    })),
      (h[6] = b),
      (h[7] = d),
      (h[8] = y),
      (h[9] = w);
  else w = h[9];
  return w;
}
function Wt(s) {
  let m = v(11),
    { children: d } = s,
    b,
    y,
    h;
  if (m[0] !== d) {
    h = to;
    E: {
      b = d.indexOf(cR);
      if (b === -1) {
        h = d;
        break E;
      }
      y = d.slice(0, b);
    }
    (m[0] = d), (m[1] = b), (m[2] = y), (m[3] = h);
  } else (b = m[1]), (y = m[2]), (h = m[3]);
  if (h !== to) return h;
  let C;
  if (m[4] === R) (C = e(n, { "aria-label": "of", children: cR })), (m[4] = C);
  else C = m[4];
  let w;
  if (m[5] !== b || m[6] !== d) (w = d.slice(b + cR.length)), (m[5] = b), (m[6] = d), (m[7] = w);
  else w = m[7];
  let A;
  if (m[8] !== y || m[9] !== w)
    (A = r(de, { children: [y, C, w] })), (m[8] = y), (m[9] = w), (m[10] = A);
  else A = m[10];
  return A;
}
var Ft = "  \u23BF  ",
  Wus = ie(Ft);
function Kt(s) {
  let C = v(25),
    { fields: d } = s,
    m = Rt(),
    [b, y] = _(!1),
    { columns: h } = Ke(),
    E = d.id !== void 0 && !Zt() ? d.id : void 0,
    w,
    A,
    L,
    x,
    k,
    I;
  if (C[0] !== m || C[1] !== h || C[2] !== d || C[3] !== b || C[4] !== E) {
    let T = Tt(d, h - Wus, E !== void 0);
    let O;
    if (C[11] !== m || C[12] !== E)
      (O = () => {
        if (E !== void 0) m?.requestAttach(E);
      }),
        (C[11] = m),
        (C[12] = E),
        (C[13] = O);
    else O = C[13];
    A = O;
    let B = T.name ?? T.id;
    let Y = T.name !== void 0 && T.id !== void 0;
    w = n;
    L = r(n, {
      dimColor: !0,
      children: [T.state, (B !== void 0 || Y || T.chips.length > 0) && " \xB7 "],
    });
    x =
      B !== void 0 &&
      e(n, { bold: !0, underline: E !== void 0 && b, children: e(Wt, { children: B }) });
    k = Y && e(n, { dimColor: !0, children: " \xB7 " + T.id });
    I = T.chips.length > 0 && e(n, { dimColor: !0, children: " \xB7 " + T.chips.join(" \xB7 ") });
    (C[0] = m),
      (C[1] = h),
      (C[2] = d),
      (C[3] = b),
      (C[4] = E),
      (C[5] = w),
      (C[6] = A),
      (C[7] = L),
      (C[8] = x),
      (C[9] = k),
      (C[10] = I);
  } else (w = C[5]), (A = C[6]), (L = C[7]), (x = C[8]), (k = C[9]), (I = C[10]);
  let O;
  if (C[14] !== w || C[15] !== L || C[16] !== x || C[17] !== k || C[18] !== I)
    (O = r(w, { children: [L, x, k, I] })),
      (C[14] = w),
      (C[15] = L),
      (C[16] = x),
      (C[17] = k),
      (C[18] = I),
      (C[19] = O);
  else O = C[19];
  let P = O,
    U;
  if (C[20] === R) (U = e(n, { "aria-label": "fork:", dimColor: !0, children: Ft })), (C[20] = U);
  else U = C[20];
  let ce;
  if (C[21] !== A || C[22] !== P || C[23] !== E)
    (ce = r(g, {
      flexDirection: "row",
      children: [
        U,
        E
          ? e(g, { onClick: A, onMouseEnter: () => y(!0), onMouseLeave: () => y(!1), children: P })
          : P,
      ],
    })),
      (C[21] = A),
      (C[22] = P),
      (C[23] = E),
      (C[24] = ce);
  else ce = C[24];
  return ce;
}
function $t(s) {
  let b = v(19),
    { children: d } = s,
    m = d[0],
    y,
    h,
    E;
  if (b[0] !== d) {
    let C = d.indexOf(`
`);
    let w = C === -1 ? d.slice(2) : d.slice(2, C);
    h = C === -1 ? "" : d.slice(C + 1).trim();
    let A = w.indexOf(" \xB7 ");
    y = A === -1 ? w : w.slice(0, A);
    E = A === -1 ? "" : w.slice(A);
    (b[0] = d), (b[1] = y), (b[2] = h), (b[3] = E);
  } else (y = b[1]), (h = b[2]), (E = b[3]);
  let L = E,
    x;
  if (b[4] !== y) (x = e(n, { bold: !0, children: y })), (b[4] = y), (b[5] = x);
  else x = b[5];
  let k;
  if (b[6] !== L) (k = L && e(n, { dimColor: !0, children: L })), (b[6] = L), (b[7] = k);
  else k = b[7];
  let I;
  if (b[8] !== x || b[9] !== k)
    (I = r(n, { children: [x, k] })), (b[8] = x), (b[9] = k), (b[10] = I);
  else I = b[10];
  let T;
  if (b[11] !== m || b[12] !== I)
    (T = e(Qi, { glyph: m, color: "background", children: I })),
      (b[11] = m),
      (b[12] = I),
      (b[13] = T);
  else T = b[13];
  let O;
  if (b[14] !== h) (O = h && e(Nt, { settled: !0, children: h })), (b[14] = h), (b[15] = O);
  else O = b[15];
  let B;
  if (b[16] !== T || b[17] !== O)
    (B = r(ee, { compact: !0, children: [T, O] })), (b[16] = T), (b[17] = O), (b[18] = B);
  else B = b[18];
  return B;
}
var br = [aca, OVs, ica];
function EQe(s) {
  let h = v(31),
    { children: d, color: m, bold: b } = s,
    y = SAe(),
    E,
    C,
    w,
    A,
    L,
    x;
  if (h[0] !== b || h[1] !== d || h[2] !== m || h[3] !== y) {
    x = to;
    I: {
      C = tca(d);
      if (!y || C === void 0 || !(br.includes(C.url) || swt())) {
        let k;
        if (h[10] !== b || h[11] !== d || h[12] !== m)
          (k = e(sG, { color: m, bold: b, children: d })),
            (h[10] = b),
            (h[11] = d),
            (h[12] = m),
            (h[13] = k);
        else k = h[13];
        x = k;
        break I;
      }
      E = n;
      w = m;
      A = b;
      L = d.slice(0, C.index);
    }
    (h[0] = b),
      (h[1] = d),
      (h[2] = m),
      (h[3] = y),
      (h[4] = E),
      (h[5] = C),
      (h[6] = w),
      (h[7] = A),
      (h[8] = L),
      (h[9] = x);
  } else (E = h[4]), (C = h[5]), (w = h[6]), (A = h[7]), (L = h[8]), (x = h[9]);
  if (x !== to) return x;
  let k;
  if (h[14] !== b || h[15] !== m)
    (k = e(n, { color: m, bold: b, underline: !0, children: "learn more" })),
      (h[14] = b),
      (h[15] = m),
      (h[16] = k);
  else k = h[16];
  let T;
  if (h[17] !== C.url || h[18] !== k)
    (T = e(Rn, { url: C.url, children: k })), (h[17] = C.url), (h[18] = k), (h[19] = T);
  else T = h[19];
  let O;
  if (h[20] !== d || h[21] !== C.index || h[22] !== C.length)
    (O = d.slice(C.index + C.length)),
      (h[20] = d),
      (h[21] = C.index),
      (h[22] = C.length),
      (h[23] = O);
  else O = h[23];
  let B;
  if (h[24] !== E || h[25] !== w || h[26] !== A || h[27] !== L || h[28] !== T || h[29] !== O)
    (B = r(E, { color: w, bold: A, children: [L, T, O] })),
      (h[24] = E),
      (h[25] = w),
      (h[26] = A),
      (h[27] = L),
      (h[28] = T),
      (h[29] = O),
      (h[30] = B);
  else B = h[30];
  return B;
}
export {
  EQe,
  Uus,
  Var,
  l_o,
  twi,
  qar,
  Bus,
  jus,
  Wus,
  QRt,
  d_o,
  oG,
  nwi,
  Yar,
  MJa,
  owi,
  rwi,
  zoe,
  Gus,
  TQe,
  swi,
  iwi,
  ZRt,
  DJa,
  ext,
  g1n,
  awi,
  AQe,
  c_o,
  txt,
  lwi,
  cBe,
  LJa,
  HJa,
  u_o,
  Xar,
  y1n,
  zus,
  dwi,
  cwi,
  uwi,
  nxt,
  T2t,
  aAe,
  uBe,
  fwi,
  lAe,
  oxt,
  NJa,
  f_o,
  pwi,
  Fcn,
};
