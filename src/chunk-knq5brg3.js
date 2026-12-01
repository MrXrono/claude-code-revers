// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { cd, s8, zln, _Me, vnr, K, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, H, b, i_, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bp, dCt, cP, kS } from "/$bunfs/root/chunk-16659z4r.js";
import { o, T, ce, lC, I, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { S, Vt, MOa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { I6, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Fp } from "/$bunfs/root/chunk-y3ygk339.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { KR, Qp } from "/$bunfs/root/chunk-1qref4py.js";
import {
  I6t,
  M6t,
  Lxs,
  JAr,
  uwe,
  Hxs,
  Nxs,
  p6e,
  m6e,
  D6t,
  Fqn,
  GPo,
  G6t,
  DOo,
  rOs,
  iOs,
  R_n,
  LOo,
  HOo,
  JCr,
  aOs,
  lje,
  QCr,
  ZCr,
  JRl,
  wtt,
  eRr,
  txl,
  nxl,
  oxl,
  rxl,
  ixl,
  lOs,
  dOs,
  uxl,
  L8,
  Ag,
  dL,
  bYt,
  wJ,
  Q9i,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import {
  j3,
  cXs,
  uIn,
  etn,
  eve,
  B$t,
  Vu,
  tve,
  $ge,
  pIn,
  RK,
  j$t,
} from "/$bunfs/root/chunk-mp3zqwvz.js";
import { JG, Aro } from "/$bunfs/root/chunk-gtkb116k.js";
import { jd } from "/$bunfs/root/chunk-e0svg5hw.js";
import { d$ } from "/$bunfs/root/chunk-vgpkfc7e.js";
import { E6o } from "/$bunfs/root/chunk-s0722ngg.js";
import { K3, kIn } from "/$bunfs/root/chunk-n0pkg9j9.js";
import { nAn } from "/$bunfs/root/chunk-9j2kfwaf.js";
import { Naa, gjr, S3l, w3l, fK } from "/$bunfs/root/chunk-hjy5w72d.js";
import { zRe, Ozs } from "/$bunfs/root/chunk-xw9sc4q9.js";
import { hFo } from "/$bunfs/root/chunk-t3atjfcq.js";
import { wJt, kJt } from "/$bunfs/root/chunk-bky4p69x.js";
import { q6l } from "/$bunfs/root/chunk-7abzfzba.js";
import {
  _rt,
  Che,
  jJ,
  Nsa,
  sGe,
  kBr,
  vBr,
  EBr,
  t6l,
  pTn,
  oJn,
  TBr,
  Fsa,
  IBo,
  rJn,
  sJn,
  n6l,
  o6l,
  SSt,
  wSt,
  ABr,
  mTn,
  gbe,
  X0t,
  J0t,
} from "/$bunfs/root/chunk-jgkena3t.js";
import { fmr } from "/$bunfs/root/chunk-69kqf7s6.js";
import { o1i, fxo, wkl } from "/$bunfs/root/chunk-er145vgx.js";
import { E6l, hJn, fj, ASt, T6l, A6l, cia, CSt, uia, Q0t } from "/$bunfs/root/chunk-rhesfy3k.js";
import { lb } from "/$bunfs/root/chunk-c7yrpf76.js";
import { Ij } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { Dj } from "/$bunfs/root/chunk-hk9vg122.js";
import { Hl, Gid } from "/$bunfs/root/chunk-va8axssx.js";
import { oie } from "/$bunfs/root/chunk-z69z4cas.js";
import { Oc } from "/$bunfs/root/chunk-d939eqp9.js";
import { CE } from "/$bunfs/root/chunk-7jg200t7.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import {
  lstat as qe,
  lutimes as ci,
  mkdir as ui,
  readdir as vt,
  readFile as fi,
  rename as mi,
  rm as Se,
  rmdir as hn,
  stat as Re,
  writeFile as ki,
} from "fs/promises";
import { basename as se, dirname as _i, join as Z, relative as bt, sep as pi } from "path";
import { lstat as Yt } from "fs/promises";
async function Vn(e, n, r) {
  let d = zln()?.bucket === r,
    u = new Set(n.map((w) => w.skillId)),
    h = e.filter(
      (w) =>
        w.backingPluginId !== void 0 &&
        w.updatedAt !== zRe &&
        !u.has(w.skillId) &&
        uia(r, w.backingPluginId),
    );
  if (h.length === 0) return { kept: [], undecided: !1 };
  let M = h,
    _ = "another_session",
    v = !1;
  try {
    if (
      (await kJt(
        (D) =>
          D.pid !== process.pid &&
          D.kind !== "daemon" &&
          D.asksForConvertedSkills !== !0 &&
          D.asksForConvertedSkills !== null,
      )) === void 0
    ) {
      let D = await uxl(r, new Set(h.flatMap((g) => g.backingPluginId ?? [])));
      if (D === null) (_ = "plugins_bucket_unread"), (v = !0);
      else
        (_ = "no_plugin_folder"),
          (M = h.filter((g) => g.backingPluginId !== void 0 && !D.has(g.backingPluginId))),
          (v = M.length > 0 && !d);
    }
  } catch (w) {
    if (((_ = "registry_unreadable"), (v = !0), !(w instanceof wJt))) (_ = "read_failed"), i(H(w));
  }
  if (M.length > 0) J("info", "skills_sync_converted_copies_kept", { count: M.length, reason: _ });
  return { kept: M, undecided: v };
}
async function fn(e) {
  let n = CSt(),
    r = (_Me() ?? []).filter(({ pluginId: g }) => g !== void 0 && n.get(g)?.heldBack === !1),
    d = await Promise.all(
      r.map(({ folder: g }) =>
        Yt(g).then(
          () => !0,
          (R) => !q(R),
        ),
      ),
    ),
    u = r.filter((g, R) => !d[R]),
    h = jd(),
    M = u.filter(({ folder: g }) => h.hidingFoldersGone.has(g)),
    _ = u.filter(({ folder: g }) => !h.hidingFoldersGone.has(g)),
    v = _.length > 0 ? await e() : [],
    w = new Set(v.flatMap((g) => (g.updatedAt === zRe ? [] : (g.backingPluginId ?? [])))),
    D = _.filter(({ pluginId: g }) => g !== void 0 && w.has(g));
  if (((h.hidingFoldersGone = new Set([...M, ...D].map(({ folder: g }) => g))), D.length === 0))
    return !1;
  return (J("info", "skills_sync_hiding_plugin_folder_gone", { count: D.length }), !0);
}
var it = 10,
  jt = it * 60000,
  Xt = 4,
  $t = "tengu_claudeai_skills_sync_interval_minutes",
  qt = 5,
  Zt = 1440,
  Qt = "tengu_claudeai_skills_sync_idle_intervals",
  et = 4,
  Jt = 4,
  ei = 3600000,
  ni = 30000,
  ti = 60000,
  nt = 180000,
  Ke = 45000;
function de() {
  let e = S($t, it);
  if (typeof e !== "number" || Number.isNaN(e) || e <= 0) return jt;
  return Math.min(Math.max(e, qt), Zt) * 60000;
}
function st() {
  let e = de();
  return We() > e && E6o(e) && !K3();
}
function We() {
  let e = S(Qt, et),
    n = typeof e === "number" && !Number.isNaN(e) ? Math.min(Math.max(e, 1), Jt) : et,
    r = de();
  return Math.max(r, Math.min(r * n, ei));
}
function rt() {
  return ni + Math.floor(Math.random() * ti);
}
function Ge(e) {
  let n = de();
  return Math.min(n * 2 ** Math.max(0, e - 1), n * Xt);
}
function at(e) {
  let n = jd();
  if (n.resyncTimer) return;
  (n.resyncRunRound = e), Ce(n, e, Ge(n.consecutiveFailedRounds), "resync", !1);
}
function mn(e) {
  let n = jd();
  if (!n.resyncTimer || !n.resyncRunRound) return;
  clearTimeout(n.resyncTimer), Ce(n, n.resyncRunRound, e, "resync", !1);
}
function lt() {
  let e = jd();
  if (e.stopAwaitingActivity) return;
  let n = [s8, kIn].map((r) =>
    r(() => {
      if ((e.stopAwaitingActivity?.(), e.syncPromise))
        e.syncPromise.catch(() => {}).then(() => tt(e));
      else tt(e);
    }),
  );
  e.stopAwaitingActivity = () => {
    e.stopAwaitingActivity = null;
    for (let r of n) r();
  };
}
function dt() {
  return jd().stopAwaitingActivity !== null;
}
function kn() {
  jd().stopAwaitingActivity?.();
}
function tt(e) {
  try {
    let n = e.resyncArmed;
    if (!e.resyncTimer || !e.resyncRunRound || !n || n.trigger === "wake_settle") return;
    let r = Math.round(Date.now() - n.wallMs - (performance.now() - n.monotonicMs));
    if (r > Ke && e.consecutiveFailedRounds === 0) {
      clearTimeout(e.resyncTimer), ft(e, e.resyncRunRound, n.trigger, r, !0);
      return;
    }
    let d = e.consecutiveFailedRounds > 0 ? Ge(e.consecutiveFailedRounds) : 0;
    if (n.wallMs + n.delayMs - Date.now() > d)
      clearTimeout(e.resyncTimer), Ce(e, e.resyncRunRound, d, "resync", !0);
  } catch (n) {
    i(n);
  }
}
function ct() {
  mn(Ge(jd().consecutiveFailedRounds));
}
function Ce(e, n, r, d, u) {
  let h = Date.now() + r;
  (e.resyncArmed = { trigger: d, delayMs: r, wallMs: Date.now(), monotonicMs: performance.now() }),
    (e.resyncTimer = setTimeout(ii, r, e, n, h, d, u)),
    e.resyncTimer.unref?.();
}
function ii(e, n, r, d, u) {
  let h = e.resyncTimer,
    M = Math.max(0, Date.now() - r);
  if (M > Ke) {
    ft(e, n, d, M, !1);
    return;
  }
  n({ trigger: d, tickLateMs: M, ...(u && { woken: u }) })
    .catch(() => {})
    .then(() => {
      if (e.resyncTimer !== h) return;
      Ce(e, n, Ge(e.consecutiveFailedRounds), "resync", !1);
    });
}
function ft(e, n, r, d, u) {
  J("info", "skills_sync_resync_skipped_after_sleep", { late_ms: d, woken: u }),
    Ce(e, n, nt, "wake_settle", u);
  try {
    if (!K() && (u || fmr()))
      l("tengu_skills_sync_resync_skipped", {
        trigger: p(r),
        tick_late_ms: d,
        settle_ms: nt,
        woken: u,
      });
  } catch (h) {
    i(h);
  }
}
var si = 60000;
function Me(e) {
  let n = Bp() ?? "none";
  return e ? `${n}${_n}` : n;
}
var _n = ".converted-skills";
function mt(e) {
  return { ...e, listedFor: e.listedFor.filter((n) => n.endsWith(_n)) };
}
async function kt({
  syncedRoot: e,
  bucket: n,
  root: r,
  trigger: d,
  pinned: u,
  lastGeneration: h,
  holdsPlaceholders: M,
  idle: _,
  convertedSkillsAsPlugins: v,
}) {
  let w = !u && n === Aro(),
    D = u ? void 0 : oi(d, w, _);
  if (D === void 0) return { list: !0, shared: w };
  if (w && _) lt();
  let g = await aOs(r, D);
  if (!g.reuse || !(await SSt(e, n))) return (kn(), { list: !0, shared: w });
  let R = await LOo(r),
    O = !1;
  if (w) {
    if (R === null || M || !R.listedFor.includes(Me(v))) return (kn(), { list: !0, shared: w });
    let z = _ && dt();
    if (_ && !z && g.ageMs >= de()) return { list: !0, shared: w };
    O = R.token !== h && d !== "startup";
    let V = z ? We() : de();
    if (g.ageMs < V) mn(V - g.ageMs + rt());
  } else {
    let z = R?.listedFor ?? [];
    if (!(v ? z.includes(Me(!0)) : z.includes(Me(!1)) || !z.some((j) => j.endsWith(_n))))
      return { list: !0, shared: w };
  }
  return (
    J("info", "skills_sync_round_reused", { age_ms: g.ageMs, within_ms: g.withinMs }),
    { list: !1, generation: R?.token ?? null, reload: O }
  );
}
function oi(e, n, r) {
  let d = e === "startup" ? iOs() : void 0;
  if (!n || e === "reload") return d;
  if (r) return We();
  let u = e === "startup" && (!kS() || (dCt() && cP())) ? Math.min(si, de()) : de();
  return Math.max(u, d ?? 0);
}
var ri = "tengu_placid_noether",
  ai = 21600000,
  _t = 3600000;
function pt(e) {
  return y([e.updatedAt, e.requestedVersion, e.name]);
}
function gt(e, n) {
  let r = pt(n),
    d = e.get(n.skillId);
  e.set(n.skillId, {
    version: r,
    failures: d?.version === r ? d.failures + 1 : 1,
    failedAtMs: Date.now(),
  });
}
async function yt(e, n, r) {
  let d = new Map(n.map(({ item: _ }) => [_.skillId, pt(_)]));
  for (let [_, { version: v }] of e) if (d.get(_) !== v) e.delete(_);
  let u = S(ri, !0) !== !1,
    h = [],
    M = [];
  for (let _ of n) {
    let v = e.get(_.item.skillId);
    if (!u || v === void 0) {
      h.push(_);
      continue;
    }
    let w = de() * 2 ** (v.failures - 1);
    if (w > _t) w = (await r(_)) ? Math.min(w, ai) : _t;
    if (Ij(v.failedAtMs, w)) M.push(_);
    else h.push(_);
  }
  return { due: h, heldBack: M };
}
var li = "tengu_jaunty_alpaca";
function St() {
  return Vt(li, !0) !== !1;
}
var di = "tengu_quizzical_wirth";
function Ye() {
  return S(di, !0) !== !1;
}
var pn = 15,
  gi = o1i + 60000;
function yi() {
  let e = s.CLAUDE_CODE_SYNC_SKILLS_WAIT_TIMEOUT_MS;
  return e && e > 0 ? e : 5000;
}
function Onl() {
  let e = s.CLAUDE_CODE_SYNC_SKILLS_INSTALL_TIMEOUT_MS;
  return e && e > 0 ? e : 30000;
}
function Mn() {
  let e = jd();
  if (!e.firstListDeferred) {
    let n,
      r = new Promise((d) => {
        n = d;
      });
    e.firstListDeferred = { promise: r, resolve: n };
  }
  return e.firstListDeferred;
}
function NBe(e, n, r) {
  (jd().firstSyncPromise ??= Dt(e, n, r)), at((d) => Ln(e, n, r, d));
}
function Inl(e, n, r, d) {
  if (
    !s.CLAUDE_CODE_CCR_EARLY_SKILLS_SYNC ||
    e.host.launchOptions.isInteractive() ||
    !QCr(e) ||
    d()
  )
    return !1;
  if ((fj(), !ZCr(e) || !ASt() || A6l())) return !1;
  return (NBe(e, n, r), !0);
}
function Mnl(e) {
  return (
    s.CLAUDE_CODE_SYNC_SKILLS &&
    e.host.launchOptions.isInteractive() &&
    !s.ANTHROPIC_UNIX_SOCKET &&
    !jn() &&
    lje(e) &&
    ASt()
  );
}
function Dnl(e, n, r) {
  let d = Mn();
  return ((jd().firstSyncPromise ??= Dt(e, n, r)), d.promise);
}
async function Lnl(e, n) {
  let r = yi() - (performance.now() - n),
    d = await Promise.race([e.then(() => "listed"), G(Math.max(0, r)).then(() => "timed_out")]);
  if (d === "timed_out") l("tengu_skills_sync_wait_timeout", {});
  return d;
}
async function mfn(e, n, r, { keepLandingWaits: d = !1 } = {}) {
  if ((J0t.of(e).discardInflight(), await jd().syncPromise?.catch(() => {}), !d))
    jd().failedLandings.clear();
  return Ln(e, n, r, { trigger: "reload" });
}
function Dt(e, n, r) {
  let d = jd();
  return Ln(e, n, r, { trigger: "startup" }).finally(() => {
    d.firstRoundSettled = !0;
  });
}
function Rn() {
  let e = jd();
  if (!e.firstRoundSettled) e.firstRoundEmitted = !0;
}
function CAe() {
  Rn(), wJ(), L8.emit();
}
function wt(e, n) {
  if (e === null) return;
  if (n !== null && e.token !== n.token) {
    CAe();
    return;
  }
  jd().bucketGeneration = e.token;
}
function ue() {
  return Z(ot(), RK);
}
function Lt(e) {
  return Z(ue(), e);
}
function It(e) {
  return ut.userConfigDir("skills", bt(Z(ot(), "skills"), e).split(pi));
}
async function Et(e) {
  let n = ue();
  if (
    (await jJ(
      n,
      ot(),
      { event: "skills_sync_root_refused", phase: "prune", rootLabel: RK },
      { storageV5: e },
    ).catch(() => null)) !== "real"
  )
    return null;
  let d;
  try {
    d = await vt(n, { withFileTypes: !0 });
  } catch {
    return null;
  }
  let u = [],
    h = [],
    M = [];
  for (let _ of d) {
    let v = _.isDirectory() && B$t(_.name) ? await wSt(n, _.name) : "unmarked";
    if (v === "marked") u.push(_.name);
    else if (typeof v === "object")
      M.push(_.name), J("warn", "skills_sync_bucket_marker_unreadable", { code: v.unreadable });
    else if (!tve(_.name)) h.push(_.name);
  }
  return { buckets: u, strays: h, unreadable: M };
}
async function Ct(e, n) {
  let r = 0;
  for (let d of e) if (await bn(Z(ue(), d), n)) r++;
  if (r > 0) J("info", "skills_sync_stray_entry_trashed", { count: r });
  return r;
}
async function Si(e) {
  let n = await Et(e);
  if (n === null || n.strays.length === 0) return !1;
  return (await Ct(n.strays, e)) > 0;
}
function bn(e, n) {
  return sGe(At(e, n));
}
function At(e, n) {
  return {
    dir: e,
    trashRoot: Ze(),
    configHome: ot(),
    failureEvent: "skills_sync_trash_move_failed",
    storageV5: n,
  };
}
async function sur(e) {
  if (!cia()) return !1;
  let n = await jJ(
    ue(),
    ot(),
    { event: "skills_sync_root_refused", phase: "prune", rootLabel: RK },
    { storageV5: e },
  );
  if (n !== "real" && n !== "absent") return !1;
  let r = null,
    d = n === "real" ? await Et(e) : null;
  if (d !== null) {
    r = 0;
    for (let h of d.buckets) {
      let M = Lt(h);
      await Se(R_n(M), { force: !0 }).catch(() => {});
      let _ = await Ni(M, e).catch(() => null);
      if (_ !== null)
        (r += _),
          await hn(M).then(
            () => mTn(ue(), h),
            () => {},
          );
    }
    (r += await Ct([...d.strays, ...d.unreadable], e)), await hn(ue()).catch(() => {});
  }
  J("info", "skills_sync_pruned_for_closed_gate", { moved: r ?? 0 });
  let u = r !== null && r > 0;
  if (u) dL(), wJ(), L8.emit();
  return u;
}
function Ze() {
  return Z(ot(), j$t);
}
function Qe(e) {
  return Z(e, j3);
}
var ht = new Set(),
  Mt = [],
  wi = f(() =>
    Fn({
      lastUpdated: T().catch(0),
      skills: I(ce()),
      staleDirs: ce().optional(),
      pendingClaims: ce().optional(),
    }),
  ),
  hi = f(() =>
    Fn({
      name: o(),
      skillId: o().catch(""),
      description: o().catch(""),
      source: o().catch(""),
      updatedAt: o().nullable().catch(null),
      userInvocable: lC().catch(void 0),
      disableModelInvocation: lC().catch(void 0),
    }),
  );
function Tt(e) {
  return It(Qe(e));
}
async function fe(e, n) {
  let r = !n.manifestRead;
  n.manifestRead = !0;
  let d;
  if (e)
    try {
      let w = await e.read([{ key: Tt(n.root), offset: 0, length: I6t + 1 }]);
      if (!w.ok) {
        if (r) J("warn", "skills_sync_manifest_unreadable", { code: "backend_read_failed" });
        return null;
      }
      let D = w.value.items[0];
      if (!D.found) return null;
      if (D.totalBytes > I6t || D.value.byteLength > I6t) {
        if (r) J("warn", "skills_sync_manifest_unreadable", { code: "parse_or_size" });
        return null;
      }
      d = Buffer.from(D.value).toString("utf8");
    } catch (w) {
      if (r) J("warn", "skills_sync_manifest_unreadable", { code: b(w) ?? "backend_read_failed" });
      return null;
    }
  else if (((d = await p6e(Qe(n.root), r ? "skills_sync_manifest_unreadable" : null)), d === null))
    return null;
  let u = m6e(d, Fqn(), r ? "skills_sync_manifest_unreadable" : null);
  if (u === null) return null;
  let { skills: h, staleDirs: M, pendingClaims: _, ...v } = u;
  return { ...v, skills: uwe(D6t(), h), staleDirs: M6t(M), pendingClaims: M6t(_) };
}
async function yn(e, n, r, d) {
  let u = d.guard.refusedReason();
  if (u !== null) throw vBr(u);
  await Nt(r, d.root);
  let h = await fe(r, d);
  if (h === null && n.onlyOverReadable) return;
  let M = Lxs(
      uwe(D6t(), e.skills),
      h?.skills,
      (v) => v.skillId,
      n.removedSkillIds,
      uwe(D6t(), n.deferredRows),
    ),
    _ = y(
      {
        ...Nxs(h, ["lastUpdated", "skills", "staleDirs", "pendingClaims"]),
        ...e,
        skills: M,
        staleDirs: JAr(e.staleDirs, h?.staleDirs, n.staleDirs),
        pendingClaims: JAr(e.pendingClaims, h?.pendingClaims, n.pendingClaims),
      },
      null,
      2,
    );
  if (r) {
    let v = await r.write(Tt(d.root), _, {
      mode: 438 & ~process.umask(),
      publishDiscipline: "atomic",
    });
    if (!v.ok)
      throw (
        J("error", "skills_sync_manifest_write_failed", { code: v.error.code }),
        Error("skillsSync: manifest write failed")
      );
    return;
  }
  await Po(Qe(d.root), _);
}
function Ae(e) {
  return Z(e, eve, String(process.pid));
}
function ee(e, n) {
  return $ge(n, e);
}
async function Mi(e, n, r) {
  try {
    let d = ee(e, n);
    if (r) {
      let M = await r.read([{ key: Dn(d), offset: 0, length: lb + 1 }]),
        _ = M.ok ? M.value.items[0] : void 0;
      if (!_?.found || _.totalBytes > lb || _.value.byteLength > lb) return null;
      return Buffer.from(_.value).toString("utf8");
    }
    let u = Z(d, "SKILL.md"),
      h = await Re(u);
    if (!h.isFile() || h.size > lb) return null;
    return await fi(u, "utf8");
  } catch {
    return null;
  }
}
function Dn(e) {
  return It(Z(e, "SKILL.md"));
}
async function Sn(e, n, r) {
  try {
    let d = ee(e, n);
    if (r) return (await r.statMeta(Dn(d))).ok;
    return (await Re(Z(d, "SKILL.md"))).isFile();
  } catch {
    return !1;
  }
}
async function Ri(e, n) {
  try {
    if (n) {
      let r = await n.statMeta(Dn(e));
      return !r.ok && r.error.code === "NotFound";
    }
    return (await Re(Z(e, "SKILL.md")), !1);
  } catch (r) {
    return q(r) || b(r) === "ENOTDIR";
  }
}
function vi(e) {
  return {
    skillId: e.id,
    name: e.directory || e.name || e.id,
    description: e.description,
    source: "session-refs",
    updatedAt: null,
    requestedVersion: e.version || void 0,
  };
}
function Ft(e, n) {
  return { ...e, backingPluginId: n.backingPluginId };
}
var bi = {
  idOf: (e) => e.skillId,
  invalidNameTag: "skills_sync_invalid_name",
  collisionTag: "skills_sync_name_collision",
};
function Di(e, n, r) {
  return dOs(n, r, {
    ...bi,
    dirFor: (d) => ee(e, d),
    carry: Ft,
    ...(St() && { markCollisionLoser: Li }),
  });
}
function Li(e) {
  return { ...e, updatedAt: zRe };
}
function Ii(e, n, r) {
  let d = bYt({
    skillName: e,
    displayName: void 0,
    description: oie(n.description),
    hasUserSpecifiedDescription: !0,
    markdownContent: "",
    allowedTools: [],
    argumentHint: void 0,
    argumentNames: [],
    whenToUse: void 0,
    version: void 0,
    model: void 0,
    disableModelInvocation: n.disableModelInvocation ?? !1,
    userInvocable: n.userInvocable ?? !0,
    source: "userSettings",
    baseDir: r,
    serverAttribution: nAn(n.skillId, n.backingPluginId),
    loadedFrom: "syncedSkills",
    hooks: void 0,
    executionContext: void 0,
    agent: void 0,
    paths: void 0,
    effort: void 0,
    shell: void 0,
    skillFile: q6l("was not read: this command was listed before its file was downloaded"),
  });
  if (d?.type === "prompt")
    d.getPromptForCommand = async (u, h) => {
      let M = await gn(wtt(e), h.abortController.signal, () => new Ie());
      if (M.ok) {
        let w = (await Ag(cd(), h.storageV5)).find(
            (g) =>
              g.loadedFrom === "syncedSkills" &&
              fK(g) === fK(d) &&
              g.name === d.name &&
              g.type === "prompt" &&
              g.getPromptForCommand !== d.getPromptForCommand,
          ),
          D = w && Q0t(w);
        if (D !== void 0) return [{ type: "text", text: D }];
        if (w && w.type === "prompt")
          return (
            (d.source = w.source),
            (d.skillRoot = w.skillRoot),
            (d.skillFile = w.skillFile),
            (d.contentLength = w.contentLength),
            (d.progressMessage = w.progressMessage),
            (d.userInvocable = w.userInvocable),
            w.getPromptForCommand(u, h)
          );
      }
      let _ = M.ok ? "skill not found after download" : M.reason;
      return [
        {
          type: "text",
          text:
            !M.ok && M.withheld
              ? `${eRr(d.name)} Proceed without it.`
              : `Skill ${e} could not be downloaded (${_}). Proceed without it.`,
        },
      ];
    };
  return d;
}
var Ei = {
  landed: "landed",
  anotherSkills: "another_skills",
  claimLapsed: "claim_lapsed",
  unattributed: "unattributed",
};
function Ci(e, n) {
  return EBr({
    root: () => n,
    configHome: ot,
    rootLabel: RK,
    event: "skills_sync_root_refused",
    storageV5: e,
  });
}
var Pt = TBr("zip fetch failed"),
  wn = oJn("skill archive holds no usable skill", "validate"),
  Ai = oJn("skill archive could not be unpacked", "unpack"),
  Rt = new Set(["ENOSPC", "EDQUOT", "EIO", "EROFS", "EACCES", "EPERM"]);
function je(e, n) {
  let r = b(n) ?? "unknown";
  return (
    J("warn", "skills_sync_local_disk_failed", { step: e, code: r }),
    { ok: !1, cause: "local", reason: "the skill could not be saved or unpacked", step: e, code: r }
  );
}
async function Xe(e, n) {
  try {
    return (await mi(e, n), null);
  } catch (r) {
    return b(r) ?? "unknown";
  }
}
async function vn(
  e,
  {
    round: n,
    credentials: r,
    storageV5: d,
    replacesAttributedCopy: u,
    targetHeldSkillFile: h,
    classifyOccupant: M,
    markTargetDestroyed: _,
    noteDownloadedBytes: v,
  },
  w,
) {
  let D = n.root,
    g = ee(D, e.name),
    R = Z(Ae(D), bt(D, g)),
    O = Z(Fp(), `claude-skill-${process.pid}-${Math.random().toString(36).slice(2)}.zip`);
  try {
    if (n.guard.refused()) return pTn;
    if (w !== void 0) await ki(O, w);
    else {
      if (!u && h && (await M(se(g))) === "inFlight")
        return (J("info", "skills_sync_target_in_flight_elsewhere"), Fsa);
      let { relay: L } = jd(),
        F;
      try {
        F = await wkl(e.skillId, O, e.requestedVersion, {
          isBackground: !0,
          credentials: r,
          ...(L && { relay: L }),
        });
      } catch (W) {
        return je("save_zip", W);
      }
      if (!F) return Pt;
      v((await qe(O).catch(() => null))?.size ?? 0);
    }
    if (!(await n.guard.verify())) return pTn;
    try {
      await Se(R, { recursive: !0, force: !0 }), await ui(Ae(D), { recursive: !0 });
    } catch (L) {
      return je("staging", L);
    }
    let z;
    try {
      await hFo(O, R, { skipEntry: (L) => L.split(/[\\/]/).some((F) => tve(F)) }),
        (z = await vt(R, { withFileTypes: !0 }));
    } catch (L) {
      if (!Rt.has(b(L) ?? "")) throw L;
      return je("unpack", L);
    }
    let V = R;
    if (
      !z.some((L) => L.name === "SKILL.md") &&
      z.length === 1 &&
      z[0] !== void 0 &&
      z[0].isDirectory()
    )
      V = Z(R, z[0].name);
    try {
      if (!(await Re(Z(V, "SKILL.md"))).isFile())
        return (J("warn", "skills_sync_extracted_zip_unusable"), wn);
    } catch (L) {
      if (Rt.has(b(L) ?? "")) return je("unpack", L);
      return (J("warn", "skills_sync_extracted_zip_unusable"), wn);
    }
    if (await rOs(V)) return (J("warn", "skills_sync_extracted_zip_unusable"), wn);
    if (!(await n.guard.verify())) return pTn;
    let j = u ? "own" : void 0,
      A = null;
    if (!u) {
      if (((A = await Xe(V, g)), A !== null && IBo(A))) {
        let L = await M(se(g));
        if (L === "inFlight") return (J("info", "skills_sync_target_in_flight_elsewhere"), Fsa);
        j = Ei[L];
      }
    }
    let X = null,
      _e = !1,
      ve = j === "claim_lapsed" || j === "unattributed";
    if (j !== void 0) {
      let L;
      if (ve) {
        let F = await Nsa(At(g, d));
        (L = F.moved ? null : F.code), (X = F.moved ? F.to : null);
      } else {
        let F = Z(Ae(D), `.replaced-${process.pid}-${Math.random().toString(36).slice(2)}`);
        L = await Xe(g, F);
        let W =
          L === "EXDEV"
            ? await Promise.all([Re(D), Re(Ae(D))]).then(
                ([N, Te]) => N.dev === Te.dev,
                () => !1,
              )
            : E() === "windows" && L !== null && I6.has(L);
        if (L === null) X = F;
        else if (L === "ENOENT") L = null;
        else if (W)
          (_e = !0),
            _(),
            (L = await Se(g, { recursive: !0, force: !0 }).then(
              () => null,
              (N) => b(N) ?? "unknown",
            ));
        if (L !== null) J("warn", "skills_sync_occupant_displace_failed", { code: L });
      }
      if (L !== null) return { ...rJn, code: L, occupant: j };
      A = await Xe(V, g);
    }
    if (A !== null) {
      let L = X !== null && j !== "another_skills" && (await Xe(X, g)) === null;
      if (L) wJ(), dL();
      else if (X !== null) _();
      if (L && ve && X !== null) await hn(_i(X)).catch(() => {});
      let F = X !== null || _e;
      return (
        J("warn", "skills_sync_promotion_failed", { code: A, ...(F && { restored: L }) }),
        { ...sJn(A), occupant: F ? j : void 0 }
      );
    }
    return t6l;
  } finally {
    if (
      (await Se(O, { force: !0 }).catch(() => {}),
      !n.guard.refused() &&
        (await jJ(
          D,
          ot(),
          { event: "skills_sync_root_refused", phase: "sweep", rootLabel: RK },
          { checkStagingLeaf: !0, storageV5: d },
        ).catch(() => null)) === "real")
    )
      await Se(R, { recursive: !0, force: !0 }).catch(() => {});
  }
}
var Ti = 500;
async function Fi(e, n) {
  try {
    return await vn(e, n, void 0);
  } catch {
    return (J("warn", "skills_sync_extract_retry"), await G(Ti), vn(e, n, void 0));
  }
}
async function Pi(e, n) {
  let { fromHostMount: r } = n;
  if (r !== void 0) {
    let d = await vn(e, n, r.zip).catch(() => null);
    if (d?.ok) n.markLandedFromHostMount();
    if (d !== null && (d.ok || d.cause !== "extract")) return d;
    Naa(r.kind, { reason: d === null ? "landing_threw" : "zip_unusable" }, n.hostMountMissCounts);
  }
  return Fi(e, n);
}
async function Ln(e, n, r, d) {
  let u = jd();
  if (u.syncPromise) return u.syncPromise;
  return (
    (u.syncPromise = Oi(e, n, r, d).finally(() => {
      u.syncPromise = null;
    })),
    u.syncPromise
  );
}
async function Ni(e, n) {
  let r = Z(e, j3),
    d,
    u,
    h;
  try {
    (u = (await CE(r, I6t)).content), (h = te(u));
  } catch {
    return null;
  }
  let M = wi().safeParse(h);
  if (M.success) {
    let { lastUpdated: R, skills: O, staleDirs: z, pendingClaims: V, ...j } = M.data;
    d = { ...j, lastUpdated: R, skills: uwe(hi(), O), staleDirs: M6t(z), pendingClaims: M6t(V) };
  } else return null;
  let _ = [
      ...d.skills.map((R) => ({ row: R, syntheticListName: null })),
      ...["staleDirs", "pendingClaims"].flatMap((R) =>
        (d[R] ?? []).map((O) => ({
          row: { name: R === "pendingClaims" ? uIn(O).name : O },
          syntheticListName: R,
          entry: O,
        })),
      ),
    ],
    v = 0,
    w = [],
    D = [],
    g = [];
  for (let R of _) {
    let O = R.row;
    if (R.syntheticListName === "pendingClaims" && (await In(R.entry))) {
      g.push(R.entry);
      continue;
    }
    try {
      let z = pIn(O.name, e);
      if (await G6t(z, ue())) {
        J("info", "skills_sync_sibling_root_row_skipped");
        continue;
      }
      if (await G6t(z, Ze())) {
        J("info", "skills_sync_trash_root_row_skipped");
        continue;
      }
      if (await bn(z, n)) v++;
      else if (R.syntheticListName === "staleDirs") D.push(R.entry);
      else if (R.syntheticListName === "pendingClaims") g.push(R.entry);
      else w.push(R.row);
    } catch (z) {
      if (z instanceof etn) {
        if (R.syntheticListName === "staleDirs") D.push(R.entry);
        else if (R.syntheticListName === "pendingClaims") g.push(R.entry);
        else w.push(R.row);
        continue;
      }
    }
  }
  if (w.length > 0 || D.length > 0 || g.length > 0) {
    let R = y(
      {
        ...d,
        skills: w,
        staleDirs: D.length > 0 ? D : void 0,
        pendingClaims: g.length > 0 ? g : void 0,
      },
      null,
      2,
    );
    if (R !== u) await Po(r, R).catch(() => {});
  } else await Se(r, { force: !0 }).catch(() => {});
  return v;
}
async function Oi(e, n, r, d) {
  let u = Date.now(),
    h = performance.now(),
    M = !1,
    _ = !1,
    v = !1,
    w = !1,
    D = 0,
    g = 0,
    R = 0,
    O = () => {
      let F = Date.now() - u;
      return {
        account_opt_in: v,
        idle: w,
        woken: "woken" in d,
        trigger: p(d.trigger),
        ...("tickLateMs" in d && { tick_late_ms: d.tickLateMs }),
        ...(D > 0 && { kept: D }),
        ...(R > 0 && { held_back: R }),
        ...(g > 0 && { approx_downloaded_bytes: Number(g.toPrecision(2)) }),
        duration_ms: F,
        suspended_ms: Math.max(0, Math.round(F - (performance.now() - h))),
      };
    },
    z = new Map(),
    V = !1,
    j = null,
    A = jd();
  A.lastRoundNoChanges = void 0;
  let X = !1,
    _e = null,
    ve = new Set(),
    L = !1;
  try {
    if (((v = vnr()), hJn())) v = !0;
    if (!lje(e) || !ASt()) {
      J("info", "skills_sync_gate_closed");
      let { placeholders: t, listedOwnerships: k, failedLandings: P } = jd();
      if ((k.clear(), Ozs([]), P.clear(), t.size > 0)) t.clear(), CAe();
      a("skills_sync_round", "gate_closed", O());
      return;
    }
    if (T6l()) {
      J("info", "skills_sync_policy_verdict_pending"),
        a("skills_sync_round", "policy_verdict_pending", O());
      return;
    }
    let F = await JG(r);
    if (F === null) {
      J("info", "skills_sync_bucket_unresolved"), a("skills_sync_round", "bucket_unresolved", O());
      return;
    }
    let W = Ci(n, Lt(F));
    j = W;
    let N = W.root;
    w =
      d.trigger === "resync" &&
      !("woken" in d) &&
      A.consecutiveFailedRounds === 0 &&
      !QCr(e) &&
      st();
    let Te = ixl(e);
    if (Te !== void 0) await Te;
    let me = rxl(e);
    MOa(me, n);
    let be = await kt({
      syncedRoot: ue(),
      bucket: F,
      root: N,
      trigger: d.trigger,
      pinned: d$(e),
      lastGeneration: A.bucketGeneration,
      holdsPlaceholders: A.placeholders.size > 0,
      idle: w,
      convertedSkillsAsPlugins: me,
    });
    if (!be.list) {
      (A.bucketGeneration = be.generation), Ozs((await fe(n, W))?.skills ?? []);
      let t = await fn(async () => (await fe(n, W))?.skills ?? []);
      if (be.reload) {
        let k = await fe(n, W);
        if (k) {
          let P = new Set();
          for (let x of k.skills)
            try {
              P.add(se(ee(N, x.name)));
            } catch {}
          Q9i(P);
        }
        (_e = new Set()), CAe();
      } else if (t) CAe();
      c("skills_sync_round", { ...O(), reused: !0, reloaded: be.reload || t });
      return;
    }
    (L = !0), Ozs([]), J("info", "skills_sync_starting");
    let Q,
      Fe = [],
      Ot = performance.now();
    if (d$(e)) {
      let [t, k] = await Promise.all([
        J0t.of(e).listEntries("skills", { startup: d.trigger === "startup" }),
        s.CLAUDE_CODE_SYNC_SKILLS
          ? fxo({ isBackground: !0, credentials: r, ...(me && { convertedSkillsAsPlugins: !0 }) })
          : null,
      ]);
      if (!t.success) Q = t;
      else if (((Fe = t.entries.map(vi)), k === null)) Q = { success: !0, skills: Fe };
      else if (!k.success) Q = k;
      else
        Q = {
          success: !0,
          skills: lOs(
            Fe,
            k.skills,
            (P) => P.skillId,
            (P, x) => ({
              ...Ft(P, x),
              userInvocable: x.userInvocable,
              disableModelInvocation: x.disableModelInvocation,
            }),
          ),
        };
    } else
      Q = await fxo({
        isBackground: !0,
        credentials: r,
        ...(A.relay && { relay: A.relay }),
        ...(me && { convertedSkillsAsPlugins: !0 }),
      });
    let En = Math.round(performance.now() - Ot);
    if (((X = !Q.success && gbe(Q)), X))
      J("warn", "skills_sync_list_refused"),
        A.listedOwnerships.clear(),
        (Q = { success: !0, skills: Fe });
    if (!Q.success) {
      A.consecutiveFailedRounds++;
      let t = X0t(Q),
        k = { ...O(), ...t };
      if (
        (J("warn", "skills_sync_list_failed", k),
        l("tengu_skills_sync_list_failed", k),
        (Q.kind === "timeout" || Q.kind === "network" || Q.kind === "http") && k.suspended_ms > Ke)
      )
        a("skills_sync_round", "suspended", k);
      else m("skills_sync_round", "list_failed", k);
      return;
    }
    if (((A.consecutiveFailedRounds = X ? A.consecutiveFailedRounds + 1 : 0), !X)) A.listedAt = u;
    let Pe = await wSt(ue(), F);
    if (
      Pe === "unmarked" &&
      (await qe(N).then(
        (t) => t.isDirectory(),
        () => !1,
      )) &&
      (await sGe({
        dir: N,
        trashRoot: Ze(),
        configHome: ot(),
        failureEvent: "skills_sync_trash_move_failed",
        storageV5: n,
      }).catch(() => !1))
    )
      J("info", "skills_sync_unmarked_bucket_quarantined");
    if ((await Nt(n, N), typeof Pe === "object"))
      throw (
        J("warn", "skills_sync_root_refused", {
          phase: "round_head",
          root: _rt(Z(RK, F)),
          component: "marker",
          reason: "unverified",
          code: Pe.unreadable,
        }),
        new Che("unverified", { code: Pe.unreadable })
      );
    await ABr(ue(), F), (V = !0);
    let De = await JCr(N);
    if (
      (!X && (await fn(async () => (await fe(n, W))?.skills ?? []))) ||
      (be.shared && De !== null && A.bucketGeneration !== null && De.token !== A.bucketGeneration)
    )
      CAe();
    await Si(n);
    let oe = await fe(n, W),
      { kept: Cn, undecided: An } =
        me && !X ? await Vn(oe?.skills ?? [], Q.skills, F) : { kept: [], undecided: !1 };
    D = Cn.length;
    let Tn = De !== null && me ? mt(De) : De,
      {
        toDownload: Ne,
        toRemove: Le,
        carryover: we,
        liveDirs: Je,
        carryoverOwningLiveDir: Pn,
      } = Di(N, [...Q.skills, ...Cn], oe?.skills ?? []),
      xt = DOo(Je),
      Bt = new Map(
        [...Ne.map(({ item: t }) => t), ...we.filter((t) => Pn.has(t.skillId))].map((t) => [
          Vu(ee(N, t.name)),
          t,
        ]),
      ),
      Nn = new Set(),
      Ve = new Set(),
      en = new Map(),
      Oe = async (t) => {
        let k;
        try {
          k = pIn(t, N);
        } catch (C) {
          if (C instanceof etn) return !1;
          return !0;
        }
        let P = await xt(k);
        if (P === "live") {
          let C = Bt.get(Vu(k));
          if (C !== void 0) {
            if (Nn.has(C.skillId)) return !0;
            let ie = (await fe(n, W))?.skills.find(({ skillId: le }) => le === C.skillId);
            if (ie !== void 0 && ie.updatedAt !== zRe && (await $e(N, ie.name, C.name))) return !0;
          }
          return (Ve.add(t), !1);
        }
        if (P === "indeterminate") return !1;
        ve.add(k);
        let x = en.get(k);
        if (x !== void 0) return x;
        let B = bn(k, n).finally(() => en.delete(k));
        return (en.set(k, B), B);
      },
      nn = new Set(Array.from(Je, (t) => se(t))),
      Ut = Q9i(nn);
    if (oxl(nn) + Ut > 0) dL(), Rn(), L8.emit();
    _e = Je;
    let zt = await Promise.all(we.map((t) => (Pn.has(t.skillId) ? Sn(N, t.name, n) : null))),
      tn = new Set();
    for (let [t, k] of we.entries()) {
      let P = zt[t];
      if (P === null) continue;
      if (!P) {
        let B = Q.skills.find((C) => C.skillId === k.skillId);
        if (B) tn.add(k.skillId), Ne.push({ item: B });
        continue;
      }
      let x = se(ee(N, k.name));
      if (A.placeholders.delete(x))
        A.pendingDownloads.get(x)?.resolve({ ok: !0 }),
          A.pendingDownloads.delete(x),
          wJ(),
          dL(),
          (_ = !0),
          J("info", "skills_sync_materialized_elsewhere");
    }
    let Ht = we.filter((t) => !tn.has(t.skillId)),
      xe = new Map(we.filter((t) => tn.has(t.skillId)).map((t) => [t.skillId, t])),
      ne = new Set(oe?.staleDirs ?? []),
      ke = new Set(),
      re = new Set(),
      sn = { pid: process.pid, procStart: await Qp(process.pid) },
      on = [];
    if (oe?.pendingClaims) {
      let t = oe.pendingClaims,
        k = new Set();
      for (let P of t)
        if (await In(P)) k.add(uIn(P).name);
        else on.push(P);
      for (let P of on) {
        let { name: x } = uIn(P);
        if (k.has(x) || nn.has(x)) continue;
        ne.add(x), re.add(P);
      }
    }
    for (let t of ne) if (await Oe(t)) ne.delete(t), ke.add(t);
    if (ke.size > 0 || re.size > 0) _ = !0;
    let Be = Hxs(
        oe?.skills ?? [],
        [...we, ...Ne.flatMap(({ prev: t }) => t ?? [])],
        (t) => t.skillId,
        (t, k) =>
          t.backingPluginId === k.backingPluginId &&
          (t.updatedAt === zRe) === (k.updatedAt === zRe),
      ),
      { due: pe, heldBack: ge } = await yt(
        A.failedLandings,
        Ne,
        async ({ prev: t }) => t !== void 0 && (await Sn(N, t.name, n)),
      );
    if (((R = ge.length), pe.length === 0 && Le.length === 0)) {
      if (_) CAe();
      if ((ke.size > 0 || re.size > 0 || Be.attributionMoved) && oe)
        await yn(
          {
            lastUpdated: oe.lastUpdated,
            skills: Be.rows,
            staleDirs: ne.size > 0 ? Array.from(ne) : void 0,
            pendingClaims: void 0,
          },
          { staleDirs: ke, pendingClaims: re, removedSkillIds: ht, deferredRows: Mt },
          n,
          W,
        );
      if (oe) {
        let P = new Date();
        await ci(Qe(N), P, P).catch(() => {});
      }
      let t = _ ? null : Tn;
      wt(
        await HOo(N, "skills", ne.size === 0 && ge.length === 0 && !An && !X && !d$(e), t, Me(me)),
        t,
      ),
        (A.lastRoundNoChanges = !0),
        J("info", "skills_sync_no_changes", {
          duration_ms: Date.now() - u,
          list_ms: En,
          held_back: ge.length,
          ...(d.trigger === "startup" && {
            first_message_gate_open_ms: Math.round(performance.now() - h),
          }),
        });
      let k = { ...O(), no_changes: !0 };
      if (X) a("skills_sync_round", "not_entitled", k);
      else if (ge.length > 0) a("skills_sync_round", "landing_held_back", k);
      else c("skills_sync_round", k);
      return;
    }
    A.lastRoundNoChanges = !1;
    let On = 0;
    for (let { item: t, prev: k } of pe)
      if (!k) {
        let P = ee(N, t.name),
          x = GPo(P),
          B = A.idsAwaitingARow.get(x);
        if (B?.skillId === t.skillId && Dj() && (await Sn(N, t.name, n))) {
          let Y = nAn(t.skillId, t.backingPluginId);
          if (Y !== void 0 && Y.pluginId !== B.pluginId) A.idsAwaitingARow.set(x, Y), dL(), CAe();
          continue;
        }
        let C = Ii(se(P), t, P);
        if (C === void 0) continue;
        txl(C), On++, z.set(t.skillId, JRl(se(ee(N, t.name))));
      }
    if (On > 0) dL(), Rn(), L8.emit();
    let xn = !0;
    try {
      let t = [];
      for (let { item: k } of pe)
        try {
          t.push(cXs(se(ee(N, k.name)), sn));
        } catch {}
      if (t.length > 0)
        await yn(
          {
            lastUpdated: oe?.lastUpdated ?? 0,
            skills: Be.rows,
            staleDirs: ne.size > 0 ? Array.from(ne) : void 0,
            pendingClaims: t,
          },
          { staleDirs: ke, pendingClaims: re, removedSkillIds: ht, deferredRows: Mt },
          n,
          W,
        );
    } catch (t) {
      if (t instanceof Che) throw t;
      (xn = !1), J("warn", "skills_sync_pending_claims_write_failed");
    }
    Mn().resolve();
    let Kt = Math.round(performance.now() - h);
    if (!xn) {
      if ((m("skills_sync_round", "pending_claims_write_failed", O()), _)) CAe();
      return;
    }
    let ae = [],
      Bn = ge.flatMap(({ item: t, prev: k }) => k ?? xe.get(t.skillId) ?? []),
      rn = [],
      Ue = 0,
      Un = 0,
      he = {},
      zn = ({ item: t, prev: k }) => (k === void 0 && !xe.has(t.skillId) ? S3l(t) : void 0),
      Hn = pe.flatMap((t) => zn(t) ?? []),
      Kn = new Set(Hn),
      an = new Map(),
      Wn = (t) => (J("warn", "skills_sync_host_mount_threw"), i(H(t)), null),
      Gn = Kn.size > 0 ? w3l(Kn, an).catch(Wn) : null,
      ze = new Set(),
      Yn = new Map();
    await Promise.all(
      pe.map(
        Hl(pn, async ({ item: t }) => {
          Yn.set(t, await Mi(N, t.name, n));
        }),
      ),
    ),
      await Promise.all(
        pe.map(
          Gid(
            pn,
            async (t) => {
              let k = zn(t);
              if (k === void 0) return;
              let x = await (await Gn)?.readZip(k, t.item).catch(Wn);
              return x ? { kind: k, zip: x } : void 0;
            },
            async ({ item: t, prev: k }, P) => {
              let x = Yn.get(t) ?? null,
                B = Pt;
              try {
                B = await Pi(t, {
                  round: W,
                  credentials: r,
                  storageV5: n,
                  classifyOccupant: (C) => xi(C, n, W, t.skillId),
                  markTargetDestroyed: () => {
                    M = !0;
                  },
                  replacesAttributedCopy:
                    (k !== void 0 && k.updatedAt !== zRe && (await $e(N, k.name, t.name))) ||
                    xe.has(t.skillId),
                  targetHeldSkillFile: Ye() && x !== null,
                  fromHostMount: P,
                  markLandedFromHostMount: () => {
                    ze.add(t.skillId);
                  },
                  hostMountMissCounts: an,
                  noteDownloadedBytes: (C) => {
                    g += C;
                  },
                });
              } catch {
                (B = Ai), J("warn", "skills_sync_extract_failed");
              }
              if (B.ok) {
                let C = GPo(ee(N, t.name)),
                  Y = Dj() ? nAn(t.skillId, t.backingPluginId) : void 0;
                if (Y === void 0) A.idsAwaitingARow.delete(C);
                else A.idsAwaitingARow.set(C, Y);
                if (
                  (ae.push(t),
                  Nn.add(t.skillId),
                  A.failedLandings.delete(t.skillId),
                  k && k.name !== t.name)
                ) {
                  if (!(await Oe(k.name))) ne.add(k.name);
                }
                nxl(se(ee(N, t.name))),
                  wJ(),
                  dL(),
                  c("skills_sync_download", { landed_from_mount: ze.has(t.skillId) });
              } else {
                let C = n6l(B.cause);
                if (C === null) Ue++, J("info", "skills_sync_landing_deferred");
                else {
                  he[C] = (he[C] ?? 0) + 1;
                  let ie = i_(B.code);
                  m("skills_sync_download", C, {
                    ...(B.step !== void 0 && { step: p(B.step) }),
                    ...(ie !== void 0 && { errno: ie }),
                    ...(B.occupant !== void 0 && { occupant: p(B.occupant) }),
                  });
                }
                if (B.cause === "extract" || B.cause === "local") gt(A.failedLandings, t);
                let Y = k ?? xe.get(t.skillId);
                if (Y && B.cause === "deferred") {
                  if ((rn.push(Y), k && k.name !== t.name)) ne.add(k.name), Un++;
                } else if (Y) Bn.push(Y);
                else
                  try {
                    let ie = ee(N, t.name);
                    if (
                      await qe(ie).then(
                        () => !1,
                        (Gt) => q(Gt),
                      )
                    )
                      re.add(cXs(se(ie), sn));
                  } catch {}
              }
              z.get(t.skillId)?.(B.ok ? { ok: !0 } : { ok: !1, reason: o6l(B.cause) });
            },
          ),
        ),
      );
    for (let t of Ve) if (ne.has(t) && (await Oe(t))) ne.delete(t), ke.add(t);
    let ye = [];
    await Promise.all(
      Le.map(
        Hl(pn, async (t) => {
          if (!(await Oe(t.name))) ye.push(t);
        }),
      ),
    );
    let ln = new Set(Le.map((t) => t.skillId));
    for (let t of ye) ln.delete(t.skillId);
    let Xn = M || ye.length < Le.length || ke.size > 0 || re.size > 0,
      $n = ae.length > 0 || Xn,
      Wt = $n || Un > 0 || Be.attributionMoved;
    if (ln.size > 0) dL();
    if (Xn || _) CAe();
    let He = !1;
    if (Wt) {
      let t = [...Ht, ...ae, ...Bn, ...ye],
        k = new Set();
      for (let C of [...t, ...rn])
        try {
          k.add(se(ee(N, C.name)));
        } catch {}
      for (let C of k) re.add(cXs(C, sn));
      for (let C of on) if (k.has(uIn(C).name)) re.add(C);
      let P = (C, Y) =>
        yn(
          { lastUpdated: Date.now(), skills: C, staleDirs: ne.size > 0 ? Array.from(ne) : void 0 },
          {
            staleDirs: ke,
            pendingClaims: re,
            removedSkillIds: ln,
            deferredRows: rn,
            onlyOverReadable: Y,
          },
          n,
          W,
        );
      try {
        await P(t, !1);
      } finally {
        if (ae.length > 0) dL(), CAe();
      }
      let x = ae.length > 0 && Ye() ? 2 : 0,
        B = null;
      for (let C = 0; C < x; C++) {
        await G(A.lostRowsRecheckMs * (1 + Math.random()));
        let Y = await fe(n, W);
        B = Y;
        let ie = new Set(Y?.skills.map((le) => le.skillId));
        if (((He = !ae.every((le) => ie.has(le.skillId))), !He)) break;
        if (Y === null) continue;
        J("info", "skills_sync_manifest_rows_lost");
        try {
          await P(ae, !0);
        } catch (le) {
          if (le instanceof Che) throw le;
          i(H(le));
          break;
        }
      }
      if (He) J("warn", "skills_sync_manifest_rows_unconfirmed");
      else
        for (let C of ae) {
          let Y = B?.skills.find(({ skillId: ie }) => ie === C.skillId);
          if (Y === void 0 || (await $e(N, Y.name, C.name)))
            A.idsAwaitingARow.delete(GPo(ee(N, C.name)));
        }
    }
    let dn = pe.length - ae.length - Ue,
      qn = await Gn,
      cn = {
        downloaded: ae.length - ze.size,
        from_mount: ze.size,
        mount_eligible: Hn.length,
        mount_read_ms: qn?.spentMs() ?? 0,
        mount_wait_ms: qn?.waitedMs() ?? 0,
        ...gjr(an),
      },
      un = Le.length - ye.length;
    J("info", "skills_sync_complete", {
      ...cn,
      removed: un,
      duration_ms: Date.now() - u,
      list_ms: En,
      ...(d.trigger === "startup" && { first_message_gate_open_ms: Kt }),
    });
    let Zn = O();
    l("tengu_skills_sync_success", { ...Zn, ...cn, removed: un, total: Q.skills.length });
    let Qn = $n || _ ? null : Tn;
    wt(
      await HOo(
        N,
        "skills",
        !X &&
          dn === 0 &&
          ge.length === 0 &&
          Ue === 0 &&
          !He &&
          ye.length === 0 &&
          !An &&
          ne.size === 0 &&
          !d$(e),
        Qn,
        Me(me),
      ),
      Qn,
    );
    let Jn = U(ye, (t) => !Ve.has(t.name)),
      Ee = { ...Zn, ...cn, deferred: Ue, removed: un, total: Q.skills.length };
    if (dn > 0)
      a("skills_sync_round", "download_failed", {
        ...Ee,
        failed: dn,
        download_failed: he.download_failed ?? 0,
        extract_failed: he.extract_failed ?? 0,
        root_refused: he.root_refused ?? 0,
        local_failed: he.local_failed ?? 0,
      });
    else if (X) a("skills_sync_round", "not_entitled", Ee);
    else if (ge.length > 0) a("skills_sync_round", "landing_held_back", Ee);
    else if (Jn > 0) a("skills_sync_round", "remove_failed", { ...Ee, count: Jn });
    else c("skills_sync_round", Ee);
  } catch (F) {
    if (_ || M) CAe();
    if (F instanceof Che && V)
      J("warn", "skills_sync_late_root_refusal", { reason: F.reason, duration_ms: Date.now() - u }),
        a("skills_sync_round", "root_refused", O()),
        (V = !1);
    else if (F instanceof Che)
      J("warn", "skills_sync_root_refused_round", {
        reason: F.reason,
        duration_ms: Date.now() - u,
      }),
        a("skills_sync_round", "root_refused", O());
    else {
      if (!X) A.consecutiveFailedRounds++;
      J("error", "skills_sync_unexpected_error", { duration_ms: Date.now() - u });
      let W = O();
      l("tengu_skills_sync_error", W), m("skills_sync_round", "unexpected_error", W);
    }
  } finally {
    if (L) ct();
    for (let F of z.values()) F({ ok: !1, reason: "skills sync failed" });
    if ((Mn().resolve(), _e !== null && j !== null))
      await E6l({
        bucketRoot: j.root,
        listedDirs: _e,
        removalTriedDirs: ve,
        isSkillFileGone: (F) => Ri(F, n),
      }).catch(() => {
        J("warn", "skills_sync_hooks_removal_failed");
      });
    if (j === null || j.guard.refused()) V = !1;
    if (V && j !== null) {
      if (
        (await jJ(
          j.root,
          ot(),
          { event: "skills_sync_root_refused", phase: "sweep", rootLabel: RK },
          { checkStagingLeaf: !0, storageV5: n },
        ).catch(() => null)) === "real"
      )
        await Se(Ae(j.root), { recursive: !0, force: !0 }).catch(() => {});
    }
  }
}
async function In(e) {
  let { ownerPid: n, ownerProcStart: r } = uIn(e);
  return n !== void 0 && n !== process.pid && Oc(n) && (await KR(n, r));
}
async function xi(e, n, r, d) {
  let u = await fe(n, r);
  if (!u) return "unattributed";
  let h = !1;
  for (let M of u.skills)
    if (await $e(r.root, M.name, e)) {
      if (d === void 0 || (M.skillId === d && M.updatedAt !== zRe)) return "landed";
      h = !0;
    }
  if (h) return "anotherSkills";
  for (let M of u.pendingClaims ?? [])
    if (uIn(M).name === e && (await In(M))) {
      if (!Ye()) return "inFlight";
      let _ = await qe(Z(r.root, e)).then(
        (v) => Math.floor(v.ctimeMs),
        (v) => {
          if (q(v)) return -1 / 0;
          return (J("warn", "skills_sync_occupant_unreadable", { code: b(v) ?? "unknown" }), 1 / 0);
        },
      );
      if (!(Date.now() - _ >= gi)) return "inFlight";
      return (J("info", "skills_sync_live_claim_timed_out"), "claimLapsed");
    }
  return "unattributed";
}
async function $e(e, n, r) {
  try {
    let d = ee(e, n),
      u = ee(e, r);
    return se(d) === se(u) || (await G6t(d, u));
  } catch {
    return !1;
  }
}
function Nt(e, n) {
  return kBr({
    root: n,
    trashRoot: Ze(),
    configHome: ot(),
    events: { refused: "skills_sync_root_refused" },
    storageV5: e,
  });
}
export { Onl, NBe, Inl, Mnl, Dnl, Lnl, mfn, CAe, sur };
