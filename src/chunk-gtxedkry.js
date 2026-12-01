// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { $b, Bne } from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { J2o, T_a, xnd, d3s, _it, A_a, cze } from "/$bunfs/root/chunk-vdhp21md.js";
var WDd = 1500,
  GDd = 86400000,
  zDd = 14400000;
function Wzd() {
  return J2o() !== void 0;
}
function Avr() {
  let r = d3s();
  if (r !== void 0) return { capabilities: r.roster.capabilities, source: r.source };
  return { capabilities: void 0, source: J2o() === void 0 ? "cold_no_identity" : "cold" };
}
function VBi() {
  return Avr().capabilities === void 0;
}
function Gzd(r = WDd) {
  let e = le();
  if (e.frozenAssets !== void 0 || e.rosterHeard === void 0 || e.rosterWaitOver || !VBi()) return;
  if (e.rosterWait !== void 0) return e.rosterWait;
  let o = Date.now(),
    n = e.accountEpoch;
  return (
    (e.rosterWait = rn(e.rosterHeard, r, "artifact-roster")
      .then(
        (s) => {
          c("artifact_roster_wait", { wait_ms: Date.now() - o, heard: s, cold: VBi() });
        },
        () => {
          a("artifact_roster_wait", "timeout", { wait_ms: Date.now() - o, cold: VBi() });
        },
      )
      .catch((s) => {
        t(`Artifact roster wait: recording its outcome failed: ${d(s)}`);
      })
      .finally(() => {
        if (e.accountEpoch === n) e.rosterWaitOver = !0;
      })),
    e.rosterWait
  );
}
async function zzd(r) {
  let e = Date.now() + r;
  for (;;) {
    let o = le(),
      n = o.rosterHeard;
    if (o.frozenAssets !== void 0 || n === void 0 || o.rosterWaitOver) return !0;
    let s = new AbortController(),
      f = await Promise.race([
        n.then(
          () => !0,
          () => !0,
        ),
        G(Math.max(0, e - Date.now()), s.signal, { unref: !0 }).then(() => !1),
      ]);
    if ((s.abort(), !f)) return !1;
    if (le().rosterHeard === n) return !0;
  }
}
function Kzd(r = Date.now()) {
  let e = T_a();
  if (e === void 0) return !1;
  let o = r - e.fetchedAt;
  return o >= 0 && o < GDd;
}
function Vzd(r = Date.now()) {
  let e = xnd();
  if (e === void 0) return !1;
  let o = r - e.deniedAt;
  return o >= 0 && o < zDd && Bne() === e.tokenExpiresAt && !$b(e.tokenExpiresAt, r);
}
function qBi(r) {
  let e = le(),
    o;
  return (
    (e.rosterHeard = new Promise((n) => {
      o = n;
    })),
    w(e, r, o)
  );
}
async function w(r, e, o) {
  try {
    let n = r.accountEpoch,
      s = Bne(),
      f = Date.now(),
      i = await cze({ ...e, recoverOAuth401: !0 }),
      p = Date.now() - f;
    if ("err" in i) {
      a("artifact_roster_refresh", i.cause, {
        duration_ms: p,
        ...(i.status !== void 0 && { status: i.status }),
      }),
        t(`Artifact roster refresh failed (${i.cause}): ${i.err}`);
      let u = Bne(),
        { cause: h, status: l } = i;
      if (
        (o(!1),
        h === "http_4xx" && (l === 403 || (l === 401 && u !== s)) && u !== null && le() === r)
      )
        await A_a(r, n, e.storageV5, (R) => ({
          artifactRosterDenied: { ...R, status: l, deniedAt: Date.now(), tokenExpiresAt: u },
        }));
      return !1;
    }
    c("artifact_roster_refresh", { duration_ms: p, schema_frozen: r.frozenAssets !== void 0 });
    let { adopted: m, persisted: A } = _it({
      session: r,
      epoch: n,
      roster: i,
      storageV5: e.storageV5,
    });
    if (m) o(!0), await A;
    return !0;
  } catch (n) {
    return (t(`Artifact roster refresh: ${d(n)}`), !1);
  } finally {
    o(!1);
  }
}
export { WDd, GDd, zDd, Wzd, Avr, VBi, Gzd, zzd, Kzd, Vzd, qBi };
