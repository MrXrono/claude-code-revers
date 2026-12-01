// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { nr } from "/$bunfs/root/chunk-j1694q4f.js";
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { o, x, j, u } from "/$bunfs/root/chunk-43ad939j.js";
import { F9e } from "/$bunfs/root/chunk-x38cttzz.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { cPd } from "/$bunfs/root/chunk-16659z4r.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Tz, ge, vd, Cm, Cz } from "/$bunfs/root/chunk-xs6bnakv.js";
import { n$i } from "/$bunfs/root/chunk-q254hdrc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { homedir as A, hostname as p } from "os";
import { dirname as P, join as D } from "path";
function fre(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/(\.(local|lan|home|localdomain))+$/, "");
}
var Vbr = 1,
  qbr = "unattended-serving:v1:auto-arm-classifier",
  T = "unattended-serving-consent.json",
  _ = f(() =>
    u({
      version: x(Vbr),
      choice: j(["accepted", "declined"]),
      terms: o(),
      decidedAt: o(),
      hostname: o(),
    }),
  );
function m() {
  return D(A(), ".claude", "state", T);
}
function bKn(e = p()) {
  return F9e(fre(e));
}
function bTs() {
  return `change it in /config, or delete ${Ms(m())} to be asked again`;
}
function h() {
  return {
    readText: async () => {
      try {
        return await Xn().read(m());
      } catch (e) {
        if (q(e)) return;
        throw e;
      }
    },
    writeText: async (e) => {
      let n = m();
      await Xn().mkdir(P(n), 448), await Xn().atomicWrite(n, e, 384);
    },
    now: () => new Date(),
    hostname: p,
  };
}
async function xOt(e) {
  let n = e === void 0 ? i() : void 0,
    r = Date.now(),
    a = n?.writes,
    { choice: s, unreadable: v, staleYes: l } = await E(e ?? h()),
    g = n !== void 0 && Tz() && (await n$i(cPd())),
    S = g && (await TTs({ start: !0 })).confined;
  if (n !== void 0 && a === n.writes && (n.view === void 0 || !c(n) || r >= n.view.readAt)) {
    if (
      ((n.view = {
        choice: s,
        readAt: r,
        unreadable: v,
        staleYes: l === !0,
        hostAllows: S,
        grantOutsideSandbox: g && !S,
      }),
      c(n))
    )
      n.staleUnresolved = !1;
  }
  return s;
}
async function E(e) {
  let n;
  try {
    n = await e.readText();
  } catch (r) {
    return (
      t(`unattended-serving consent: store unreadable (${d(r)})`, { level: "warn" }),
      { choice: "unset", unreadable: !0 }
    );
  }
  if (n === void 0) return { choice: "unset", unreadable: !1 };
  try {
    let r = _().safeParse(te(n));
    if (!r.success) return { choice: "unset", unreadable: !0 };
    let a =
      r.data.choice === "declined" ||
      (fre(r.data.hostname) === fre(e.hostname()) && r.data.terms === qbr);
    return {
      choice: a ? r.data.choice : "unset",
      unreadable: !1,
      staleYes: !a && r.data.choice === "accepted",
    };
  } catch {
    return { choice: "unset", unreadable: !0 };
  }
}
async function POt(e, n) {
  if (e === "accepted" && Wpe())
    return (
      t(
        "unattended-serving consent: a Yes while settings turn unattended serving off is not stored",
        { level: "warn" },
      ),
      !1
    );
  let r = n === void 0 ? i() : void 0,
    a = n ?? h();
  try {
    if (
      (await a.writeText(
        y(
          {
            version: Vbr,
            choice: e,
            terms: qbr,
            decidedAt: a.now().toISOString(),
            hostname: fre(a.hostname()),
          },
          null,
          2,
        ) +
          `
`,
      ),
      r !== void 0)
    )
      (r.writes += 1),
        (r.view = {
          choice: e,
          readAt: Date.now(),
          unreadable: !1,
          staleYes: !1,
          hostAllows: r.view?.hostAllows === !0,
          grantOutsideSandbox: r.view?.grantOutsideSandbox === !0,
        }),
        (r.staleUnresolved = !1);
    return !0;
  } catch (s) {
    return (t(`unattended-serving consent: answer not saved (${d(s)})`, { level: "warn" }), !1);
  }
}
var N = 3000,
  M = new W(() => ({
    view: void 0,
    refresh: void 0,
    refreshStartedAt: void 0,
    abandoned: void 0,
    staleUnresolved: !1,
    writes: 0,
  }));
function i() {
  return nr(M);
}
function qAe() {
  let e = i();
  if (!c(e)) C(e);
  return e.view?.choice ?? "unset";
}
function c(e, n = Date.now()) {
  if (e.view === void 0) return !1;
  let r = n - e.view.readAt;
  return r >= 0 && r <= N;
}
function Nhn(e = Date.now()) {
  return c(i(), e);
}
var b = 1500;
async function kKn(e) {
  let n = i();
  if (c(n)) return;
  let r = C(n),
    a,
    s,
    v =
      e?.aborted === !0
        ? Promise.resolve("gave_up")
        : new Promise((l) => {
            (a = setTimeout((g) => g("gave_up"), b, l)),
              (s = () => l("gave_up")),
              e?.addEventListener("abort", s, { once: !0 });
          });
  if ((await Promise.race([r, v]), clearTimeout(a), s !== void 0))
    e?.removeEventListener("abort", s);
  if (!c(n)) (n.staleUnresolved = !0), w(n, r);
}
function w(e, n) {
  if (e.refresh !== n || e.abandoned !== void 0) return !1;
  return (
    (e.refresh = void 0),
    (e.refreshStartedAt = void 0),
    (e.abandoned = n),
    n.finally(() => {
      if (e.abandoned === n) e.abandoned = void 0;
    }),
    !0
  );
}
function C(e) {
  if (e.refresh !== void 0) {
    if (
      (e.refreshStartedAt !== void 0 && performance.now() - e.refreshStartedAt <= b) ||
      !w(e, e.refresh)
    )
      return e.refresh;
  }
  e.refreshStartedAt = performance.now();
  let n = xOt()
    .catch(() => {
      return;
    })
    .finally(() => {
      if (e.refresh === n) (e.refresh = void 0), (e.refreshStartedAt = void 0);
    });
  return ((e.refresh = n), n);
}
function kTs() {
  return qAe() === "accepted";
}
function Wpe() {
  return vTs() !== void 0;
}
function vTs() {
  let e = (n) => n?.remoteTools?.allowUnattendedServing === !1;
  return Cm().some(e) || Cz().some(e) || e(ge("policySettings"))
    ? "managed"
    : e(vd("userSettings"))
      ? "user"
      : void 0;
}
function UCo() {
  qAe();
}
function ETs() {
  let { view: e } = i();
  return e?.unreadable === !0 || e?.staleYes === !0;
}
function e$i() {
  return i().view?.unreadable === !0;
}
async function TTs({ start: e }) {
  try {
    let {
      classifyDeviceSandboxPosture: n,
      ensureDeviceSandboxPosture: r,
      readDeviceSandboxSnapshot: a,
    } = await import("/$bunfs/root/chunk-jnf3fdwe.js");
    return e ? await r() : n(a(), { requireStarted: !1 });
  } catch (n) {
    return (
      t(
        `unattended-serving consent: command sandbox could not be asked, taken as not confining (${d(n)})`,
        { level: "warn" },
      ),
      { confined: !1, reason: "sandbox_failed_to_start" }
    );
  }
}
function O() {
  return i().view?.hostAllows === !0;
}
function t$i() {
  let e = i();
  return !e.staleUnresolved && e.view?.grantOutsideSandbox === !0;
}
function U(e, n) {
  return n && e.view !== void 0 && e.view.choice === "unset" && !e.view.unreadable;
}
function m4t() {
  try {
    let e = i();
    return !Wpe() && !e.staleUnresolved && U(e, e.view?.hostAllows === !0);
  } catch {
    return !1;
  }
}
function vKn(e) {
  try {
    let n = kTs(),
      r = i();
    return Wpe() || r.staleUnresolved || (!n && !U(r, e ?? O()));
  } catch (n) {
    return (
      t(`unattended-serving consent: read failed, call treated as unconsented (${d(n)})`, {
        level: "warn",
      }),
      !0
    );
  }
}
export {
  fre,
  Vbr,
  qbr,
  bKn,
  bTs,
  xOt,
  POt,
  qAe,
  Nhn,
  kKn,
  kTs,
  Wpe,
  vTs,
  UCo,
  ETs,
  e$i,
  TTs,
  t$i,
  m4t,
  vKn,
};
