// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { NCt, Ttr, His, F, lr, ye, _u, ET, K, We, GGt, TU } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ze, H, d, b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn, nc, hl } from "/$bunfs/root/chunk-8e8ebty4.js";
import { rio, tQs, nQs, Rgd, xgd, hBt, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Dsi } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { Ut, t, y, Ao, GD, _U, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { TMe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { sut, Oan } from "/$bunfs/root/chunk-fec5znh0.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wae, Ca, sP } from "/$bunfs/root/chunk-h74qjyr6.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Aa, Uct, RH } from "/$bunfs/root/chunk-km97xqf9.js";
import { ir, Bo } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { min, jm, QR, Fz, fI } from "/$bunfs/root/chunk-92yg74mg.js";
import { Es, rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import {
  o6,
  mNa,
  kvd,
  Evd,
  wZr,
  Tvd,
  Avd,
  Cvd,
  s6,
  Udt,
  Bdt,
  kZr,
  Az,
  fEe,
  vZr,
  njt,
  jdt,
  Hue,
  hNa,
  Hrn,
  lsi,
  En,
  HS,
  ge,
  zdt,
  xt,
} from "/$bunfs/root/chunk-xs6bnakv.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { tf, NR, fro } from "/$bunfs/root/chunk-kbbmkpst.js";
import { PL } from "/$bunfs/root/chunk-a324zahr.js";
import { Zze, kYr } from "/$bunfs/root/chunk-2npg8zf5.js";
import { lIe } from "/$bunfs/root/chunk-r06tnnca.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { AV } from "/$bunfs/root/chunk-7jg200t7.js";
import { bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { Pp, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { dirname as on, resolve as Dt } from "path";
import { readdirSync as Kt } from "fs";
import { realpath as Ke, stat as ee } from "fs/promises";
import * as h from "path";
function ft(n, l) {
  let g = new Set();
  for (let m of n) if (!l.has(m)) g.add(m);
  return g;
}
function aro(n, l) {
  for (let g of n) if (!l.has(g)) return !1;
  return !0;
}
var pt = 1000,
  St = 500,
  Yt = 1800000,
  Jt = pt + St + 200,
  Xt = 2000,
  qt = 2000,
  Qt = 2000;
function Zt({ machineServesSession: n = !1 } = {}) {
  return !K() && (!vt() || n);
}
function AEa(n) {
  let l = n?.stabilityThreshold ?? pt,
    g = n?.pollInterval ?? St,
    m = n?.mdmPollInterval ?? Yt,
    D = n?.deletionGrace ?? Jt,
    N = n?.subscribedObservationLag ?? Xt,
    Y = n?.bridgeStore ?? !0,
    O = n?.watchPollInterval ?? qt,
    te = (e) => Math.max(D, e + l + 200),
    fe = te(N),
    ne = ze(),
    B = null,
    z = !1,
    J = !1,
    Se = !1,
    oe = null,
    v = null,
    p = 0,
    R = new Map(),
    U = new Map(),
    I = 0,
    V = null,
    j = null,
    Ce = null,
    Pe = !1,
    w = !1,
    Ae = null,
    De = null,
    _ = new Map(),
    Re = null,
    $e,
    x,
    X,
    q = null,
    ie = !1,
    Ie = !1,
    Je = !1,
    me,
    le = new Map(),
    he = null,
    ce = new Set(),
    Q = new Map(),
    de = new Set(),
    ve = null;
  async function Ft(e, r, { machineServesSession: o = !1 } = {}) {
    if (!Zt({ machineServesSession: o })) return;
    if (Pe || w) return;
    if (((Pe = !0), ($e = e), Avd(Te), (x = r), await zt(), w)) return;
    Re = Ut(Ge);
    let u = ++I,
      f = await gt(r);
    if (w) return;
    if (((X = f.servedByV5), ae() && r !== void 0 && X !== void 0)) {
      if ((await nt(r, X), w)) return;
    }
    qe(f, u);
  }
  function Mt() {
    return z ? "polling" : "native";
  }
  function Et() {
    if (Se || z || w) return;
    (Se = !0),
      (n?.fsWatchProbe ?? Dsi)().then((e) => {
        if (((Se = !1), w || z)) return;
        if (e === "silent" || e === "refused") {
          Xe(J ? `fs_watch_${e}_late` : `fs_watch_${e}`);
          return;
        }
        if (!J) (J = !0), c("settings_watcher_start");
      });
  }
  function Xe(e) {
    if (z || w) return;
    (z = !0),
      (v = (oe ?? Date.now()) - Qt),
      t(
        `[settings] native file watching is not delivering events on this host (${e}); polling settings files every ${O}ms instead`,
        { level: "warn" },
      ),
      a("settings_watcher_start", e),
      Fe();
  }
  function Ne(e) {
    let r = b(e),
      o = e instanceof Error && "syscall" in e ? e.syscall : void 0;
    if ((r === "EMFILE" || r === "ENFILE" || r === "ENOSPC") && (o === void 0 || o === "watch"))
      Xe(`fs_watch_refused_late_${r.toLowerCase()}`);
  }
  function qe(e, r) {
    if (r !== I) return;
    let o = Mt(),
      { dirs: u, settingsFiles: f, dropInDir: k } = e;
    le = e.realpathToCanonical;
    let P = new Set();
    for (let S of ft(ce, e.pendingDirs)) de.add(S);
    (ce = new Set(e.pendingDirs)), (oe ??= Date.now());
    let T = ++p;
    R.clear();
    let L = B;
    if (((B = null), L)) L.close().catch(() => {});
    ve?.(), (ve = null);
    for (let S of Q.values()) S.close();
    Q.clear();
    for (let S of ce) Tt(S, o);
    if (u.length === 0) {
      et(f, Promise.resolve(), P, T);
      return;
    }
    t(
      `Watching for changes in setting files ${[...f].join(", ")}...${k ? ` and drop-in directory ${k}` : ""}${o === "polling" ? ` (polling every ${O}ms)` : ""}`,
    );
    for (let [S, A] of le)
      t(
        `Settings file ${A} is a symlink to ${S}; also watching ${h.dirname(S)} so atomic-save edits to the target are detected`,
      );
    let Z = new Map();
    for (let S of le.keys()) Z.set(h.dirname(S), []);
    for (let S of [...f, ...u]) Z.get(h.dirname(S))?.push(h.basename(S));
    for (let S of f) if (!le.has(S)) Z.delete(h.dirname(S));
    let M = PL.watch(u, {
      persistent: !0,
      ignoreInitial: !0,
      depth: 0,
      awaitWriteFinish: { stabilityThreshold: l, pollInterval: g },
      ignored: (S, A) => {
        if (A && !A.isFile() && !A.isDirectory()) return !0;
        if (S.split(/[/\\]/).some((jt) => jt === ".git")) return !0;
        if (!A || A.isDirectory()) return !1;
        let Oe = h.normalize(S);
        if (f.has(Oe)) return P.has(Oe) && ht(A);
        if (k && Oe.startsWith(k + h.sep) && Oe.endsWith(".json")) return !1;
        return !0;
      },
      namesToWatch: (S) => Z.get(h.normalize(S)),
      ignorePermissionErrors: !0,
      ...(o === "polling" ? { usePolling: !0, interval: O } : { usePolling: !1 }),
      atomic: !0,
    });
    if (((B = M), M.options?.usePolling === !1 && (E() === "linux" || E() === "wsl")))
      P = e.projectScoped;
    let ue = new Promise((S) => {
      (ve = S), M.once("ready", S);
    });
    if (
      (M.on("change", tt(Ee)),
      M.on("unlink", Ue),
      M.on("add", tt(at)),
      M.on("unlinkDir", (S) => {
        if (f.has(h.normalize(S))) Ue(S);
      }),
      M.on("error", (S) => {
        if ((t(`[settings] watcher error: ${d(S)}`, { level: "warn" }), o === "native")) Ne(S);
      }),
      et(f, ue, P, T),
      Ot(),
      o === "native")
    )
      Et();
  }
  async function et(e, r, o, u) {
    let f = ir();
    if (de.size === 0 && v === null && f.firstReadsChecked) return;
    let k = new Set(de);
    de.clear();
    let P = v;
    if (((v = null), await r, w)) return;
    let T = !f.firstReadsChecked && u === p;
    if (T) f.firstReadsChecked = !0;
    if (
      (await Promise.all(
        [...e].map(async (L) => {
          let Z = k.has(h.dirname(L)),
            M = T ? await At(L, f) : null;
          if (!Z && P === null && !M) return;
          let ue = await $t(L, M);
          if (w || ue === null) return;
          let S = R.get(L);
          if (M !== null && !Z && P === null && S !== void 0 && je(S, ue)) return;
          let A = o.has(L) && ht(ue);
          if (M && !A) t(`Settings file ${L} changed before its watch was live`), U.set(L, ue);
          if (((Z || M) && !A) || (P !== null && ue.mtimeMs >= P)) Ee(L);
        }),
      ),
      T)
    )
      f.forgetFirstReads();
  }
  function Tt(e, r) {
    let o = h.dirname(e);
    if (r === "polling") {
      if (!Q.has(e)) {
        let u = setInterval((f, k) => void f(k), O, Be, e);
        u.unref(),
          Q.set(e, { close: () => clearInterval(u) }),
          t(`Polling for ${e} to appear every ${O}ms`);
      }
    } else if (!Q.has(o))
      try {
        let u = lIe(o, (f, k) => {
          for (let P of ce) if (h.dirname(P) === o && (k === null || k === h.basename(P))) Be(P);
        });
        u.on("error", (f) => {
          t(`[settings] creation watcher error on ${o}: ${d(f)}`, { level: "warn" }), Ne(f);
        }),
          Q.set(o, u),
          t(`Watching ${o} for ${e} to appear`);
      } catch (u) {
        t(`[settings] cannot watch ${o} for ${e} to appear: ${d(u)}`, { level: "warn" }), Ne(u);
      }
    Be(e);
  }
  async function Be(e) {
    if (!ce.has(e)) return;
    try {
      if (!(await ee(e)).isDirectory()) return;
    } catch {
      return;
    }
    Lt(e);
  }
  function Ge() {
    if (((w = !0), Re)) Re(), (Re = null);
    if (V) clearInterval(V), (V = null);
    if (he) clearInterval(he), (he = null);
    for (let r of _.values()) clearTimeout(r);
    _.clear(),
      ot(),
      (X = void 0),
      (me = void 0),
      (le = new Map()),
      (j = null),
      (Ce = null),
      Evd(),
      Cvd(Te),
      De?.(),
      (De = null),
      (Ae = null),
      ne.clear();
    for (let r of Q.values()) r.close();
    Q.clear(), ce.clear(), de.clear(), ve?.(), (ve = null);
    let e = B;
    return ((B = null), e ? e.close() : Promise.resolve());
  }
  function Ot() {
    let e = En("policySettings"),
      [r] = [...le].find(([, f]) => f === e) ?? [];
    if (he || e === void 0 || r === void 0) return;
    let o = !1,
      u = async () => {
        let f = await Ke(e).catch((k) => (dn(k) ? void 0 : r));
        if (w || f === r) return;
        if (((r = f), RH(), f === void 0)) Ue(e);
        de.add(h.dirname(e)), await Fe();
      };
    (he = setInterval(() => {
      if (!o)
        (o = !0),
          u()
            .catch(i)
            .finally(() => {
              o = !1;
            });
    }, O)),
      he.unref();
  }
  async function Wt() {
    if (!Pe || w || vt()) return;
    for (let [e, r] of _) if (be(e) === void 0) clearTimeout(r), _.delete(e);
    await Fe();
  }
  async function Fe() {
    let e = ++I,
      r = await gt(x);
    if (w) return;
    qe(r, e);
  }
  function Lt(e) {
    if (!ce.delete(e)) return;
    t(`Settings directory ${e} appeared; watching it`), de.add(e), Fe();
  }
  function tt(e) {
    return (r, o) => {
      let u = Me(r);
      R.set(u, o);
      let f = U.get(u);
      if ((U.delete(u), f && o && je(o, f))) {
        t(`Ignored a watch report of ${u}: the first-read check already dealt with this version`);
        return;
      }
      e(r);
    };
  }
  async function At(e, r) {
    if (!r.firstReads.has(e)) return null;
    let o = r.ownWritesBeforeFirstCheck.get(e);
    try {
      let u = await ee(e),
        f = r.firstReads.get(e);
      if (f === void 0 || (f !== null && je(u, f))) return null;
      return o !== void 0 && (await it(e)) === o.contentHash ? null : u;
    } catch (u) {
      let f = b(u);
      if (f !== "ENOENT" && f !== "ENOTDIR")
        t(
          `Could not check whether settings file ${e} changed before its watch was live: ${f ?? d(u)}`,
        );
      return null;
    }
  }
  async function $t(e, r = null) {
    try {
      let o = r ?? (await ee(e));
      while (!0) {
        if ((await G(l), w)) return null;
        let u = await ee(e);
        if (u.size === o.size && u.mtimeMs === o.mtimeMs) return u.isFile() ? u : null;
        o = u;
      }
    } catch {}
    return null;
  }
  async function nt(e, r) {
    let o = await e.subscribe({ target: "key", key: ut.userSettings() }, Nt, {
      maxObservationLagMs: N,
    });
    if (!o.ok) {
      t(`[settings] watching ${r} through the storage interface failed: ${bn(o.error)}`, {
        level: "warn",
      });
      return;
    }
    if (n?.subscribedObservationLag === void 0) fe = Math.max(fe, te(o.value.observationLagMs));
    t(`Watching for changes in ${r} through the storage interface`);
  }
  function Nt(e) {
    let r = X;
    if (w || r === void 0) return;
    if (!e.ok) {
      if (
        (t(`[settings] watching ${r} through the storage interface ended: ${bn(e.error)}`, {
          level: "warn",
        }),
        !Je && ae() && x !== void 0)
      )
        (Je = !0), nt(x, r);
      return;
    }
    switch (e.value.kind) {
      case "snapshot": {
        let o = me,
          u = "absent" in e.value ? { present: !1 } : { present: !0, version: e.value.version };
        if (((me = u), o === void 0)) return;
        if (u.present) {
          let f = !o.present || _.has(r);
          if (f || o.version !== u.version) {
            if (f) ie = !0;
            He(r);
          }
          return;
        }
        if (o.present && !_.has(r)) rt(r, " (while unwatched)");
        return;
      }
      case "appended":
      case "tombstoned":
        return;
      case "created":
        (me = { present: !0, version: e.value.version }), (ie = !0), He(r);
        return;
      case "updated":
        (me = { present: !0, version: e.value.version }), He(r);
        return;
      case "deleted":
        (me = { present: !1 }), rt(r, "");
        return;
    }
  }
  function rt(e, r) {
    let o = q !== null && ie && !Ie;
    if ((ot(), o)) return;
    t(`Detected deletion of ${e}${r}`), Ve(e, "userSettings", fe);
  }
  function He(e) {
    let r = _.get(e);
    if (r)
      clearTimeout(r),
        _.delete(e),
        (Ie = !0),
        (ie = !0),
        t(`Cancelled pending deletion of ${e} \u2014 file was recreated`);
    if (q) clearTimeout(q);
    q = setTimeout(Bt, l);
  }
  function ot() {
    if (q) clearTimeout(q), (q = null);
    (ie = !1), (Ie = !1);
  }
  function Bt() {
    q = null;
    let e = ie;
    (ie = !1), (Ie = !1);
    let r = X;
    if (w || r === void 0) return;
    if (e) at(r);
    else Ee(r);
  }
  function Me(e) {
    return le.get(h.normalize(e)) ?? e;
  }
  function Ee(e) {
    if (w) return;
    let r = Me(e),
      o = be(r);
    if (!o) return;
    let u = _.get(r);
    if (u)
      clearTimeout(u),
        _.delete(r),
        t(`Cancelled pending deletion of ${r} \u2014 file was recreated`);
    let f = kvd(r, mNa);
    if (f === void 0) {
      st(e, r, o);
      return;
    }
    it(r).then((k) => {
      if (w) return;
      if (k === f) {
        t(`Suppressed change to ${r} \u2014 echo of our own write within the last ${mNa}ms`);
        return;
      }
      if (k === "absent") {
        Ve(r, o);
        return;
      }
      t(
        `Treating the change to ${r} as somebody else's: the file no longer holds what we wrote, or could not be read`,
      ),
        st(e, r, o);
    });
  }
  async function it(e) {
    try {
      if (ae() && x !== void 0 && e === X) {
        let T = await Hrn(x, e);
        return T.kind === "seeded" ? T.contentHash : void 0;
      }
      let r = re();
      if (QR(e)) {
        let T = await r.readFileBytes(e, jm + 1);
        return T.length > jm ? void 0 : Qe(AV(T));
      }
      let o = await _U(r, e, { fileIdentity: !0 });
      GD(r, e);
      let { resolvedPath: u, isSymlink: f, isCanonical: k } = Ao(r, e);
      if (f && (!k || sut(u))) return;
      let P = Oan(u, k, jm, f, o.identity);
      return P === null || o.noFileSeen === !0 ? void 0 : Qe(P);
    } catch (r) {
      let o = b(r);
      if (o === "ENOENT" || o === "ENOTDIR") return "absent";
      if (
        (t(
          `Could not read settings file ${e} to compare it with what we wrote, so treating it as changed: ${o ?? d(r)}`,
        ),
        o === void 0)
      )
        i(H(r));
      return;
    }
  }
  function st(e, r, o) {
    t(`Detected change to ${r}${e !== r ? ` (via symlink target ${e})` : ""}`),
      Te(o, r).then((u) => {
        if (u) {
          t(`ConfigChange hook blocked change to ${r}`);
          return;
        }
        if (ae() && x !== void 0 && r === X) {
          lsi(x, ir(), r).then((f) => {
            try {
              we(o, f !== void 0 && !w ? { userLayer: "retain" } : void 0);
            } finally {
              f?.();
            }
          });
          return;
        }
        we(o);
      });
  }
  function at(e) {
    let r = Me(e);
    if (!be(r)) return;
    let u = _.get(r);
    if (u)
      clearTimeout(u),
        _.delete(r),
        t(`Cancelled pending deletion of ${r} \u2014 file was re-added`);
    Ee(e);
  }
  function Ue(e) {
    let r = Me(e),
      o = be(r);
    if (!o) return;
    if ((t(`Detected deletion of ${r}`), E() === "macos")) B?.add(h.dirname(e));
    Ve(r, o);
  }
  function Ve(e, r, o = z ? te(O) : D) {
    if (_.has(e)) return;
    let u = setTimeout(Gt, o, e, r);
    _.set(e, u);
  }
  function Gt(e, r) {
    _.delete(e),
      Te(r, e).then((o) => {
        if (o) {
          t(`ConfigChange hook blocked deletion of ${e}`);
          return;
        }
        we(r);
      });
  }
  function Te(e, r) {
    let o = wZr(r, !0);
    if (!$e)
      return (
        i(Error("settingsChangeDetector: ConfigChange hook gate not wired")), Promise.resolve(!0)
      );
    return $e(s3r(e), r).then((u) => (Tvd(r, o, u), u));
  }
  function lt(e, r, o, u) {
    return y({
      mdm: e.settings,
      mdmErrors: e.errors,
      mdmUserWritable: e.userWritable === !0,
      mdmDocumentHasPolicyContent: e.documentHasPolicyContent === !0,
      mdmLoadState: e.loadState,
      mdmHeldDocuments: e.heldDocuments ?? [],
      mdmLastAnswerHeld: njt() !== null,
      hkcu: r.settings,
      hkcuErrors: r.errors,
      wslInherits: o,
      wslWindowsFile: u,
    });
  }
  async function zt() {
    if ((await ct(), w)) return;
    (V = setInterval(() => {
      if (w) return;
      (async () => {
        let e = !1;
        try {
          let r = await Hue(x);
          if (w) return;
          if (jdt().mdm !== Ce) {
            if ((await ct(), w)) return;
          }
          let { mdm: o, hkcu: u, wslInherits: f } = Udt(r);
          Bdt(void 0),
            fEe(r.mdm, r.hkcu, r.wslInherits, r.whereAsked, r.readOutcomes),
            (Ce = r.mdm),
            (e = !0);
          let k = await hNa(x);
          if (w) return;
          let P = lt(o, u, f, k);
          if (P !== j) (j = P), t("Detected MDM settings change via poll"), we("policySettings");
          Bdt(r.readOutcomes);
        } catch (r) {
          if (!e && !w) vZr();
          t(`MDM poll error: ${d(r)}`);
        }
      })();
    }, m)),
      V.unref();
  }
  async function ct() {
    (Ce = jdt().mdm), (j = lt(s6(), kZr(), Az(), await hNa(x)));
  }
  function Ht() {
    if (w || !Y) return;
    let e = ir();
    if (e === Ae) return;
    De?.(), (Ae = e), (De = e.changed.subscribe((r) => dt(r)));
  }
  function we(e, r, o) {
    Bo(r);
    try {
      dt(e, o);
    } catch (u) {
      for (let f of u instanceof AggregateError ? u.errors : [u])
        i(Ze(H(f), "settingsChangeDetector: subscriber threw during fanOut"));
    }
  }
  function dt(e, r) {
    let o = Eo();
    (o.settingsChangesUnfinished = (o.settingsChangesUnfinished ?? 0) + 1),
      ne.emit(e, r),
      o.settingsChangesUnfinished--;
  }
  function Vt(e, r) {
    t(`Programmatic settings change notification for ${e}`), we(e, void 0, r);
  }
  return {
    initialize: Ft,
    dispose: Ge,
    rehome: Wt,
    [Symbol.asyncDispose]: Ge,
    subscribe: (e) => (Ht(), ne.subscribe(e)),
    notifyChange: Vt,
    isWatching: () => Pe && !w,
  };
}
var vi = AEa();
function en(n) {
  if (!ae() || n === void 0) return;
  let l = En("userSettings");
  return l !== void 0 && h.basename(l) === fI.default ? l : void 0;
}
async function gt(n) {
  let l = new Map(),
    g = new Set(),
    m = new Map(),
    D = new Set(),
    N = [],
    Y = new Set(),
    O = en(n);
  for (let v of Es) {
    if (v === "flagSettings") continue;
    let p = En(v);
    if (O !== void 0 && p === O) continue;
    if (p) {
      if ((N.push(p), v === "projectSettings" || v === "localSettings")) Y.add(p);
    }
  }
  let te = HS();
  if (te) N.push(te), Y.add(te);
  let fe = new Set();
  for (let v of new Set(N.filter((p) => Y.has(p) && !QR(p)).map((p) => h.dirname(p))))
    if (!mt(v))
      fe.add(v),
        t(
          `Not watching settings directory ${v}: it or an entry in it leads onto a network path or could not be vetted (its settings files are unwatched this session)`,
        );
  let ne = new Set();
  for (let v of N) {
    let p = h.dirname(v);
    if (fe.has(p)) continue;
    if (!l.has(p)) l.set(p, new Set());
    if ((na(l, p).add(v), !g.has(p) && !ne.has(p)))
      try {
        if ((await ee(p)).isDirectory()) g.add(p);
      } catch {
        if (Y.has(v))
          try {
            if ((await ee(h.dirname(p))).isDirectory()) ne.add(p);
          } catch {}
      }
    try {
      let R = await Ke(v);
      if (R === v) continue;
      let U = await Ke(p),
        I = h.dirname(R);
      if (h.join(U, h.basename(v)) === R) continue;
      let V = I === U,
        j = V ? h.join(p, h.basename(R)) : R;
      if (be(j) !== void 0) continue;
      if (!V && Y.has(v) && !QR(v) && !TMe(I) && !mt(I)) {
        t(
          `Not watching ${I} (the resolved directory of settings file ${v}): an entry in it leads onto a network path or could not be vetted`,
        );
        continue;
      }
      if ((m.set(j, v), D.add(p), V)) na(l, p).add(j);
      else {
        if (!l.has(I)) l.set(I, new Set());
        na(l, I).add(j), g.add(I), D.add(I);
      }
    } catch {}
  }
  let B = new Set();
  for (let v of g) {
    let p = l.get(v);
    if (p) for (let R of p) B.add(R);
  }
  let z = null,
    J = min();
  try {
    if ((await ee(J)).isDirectory()) g.add(J), (z = J), D.add(J);
  } catch {}
  let Se = E() === "macos",
    oe = new Set();
  for (let v of g) {
    let p = l.get(v);
    if (!p || !Se || D.has(v)) {
      oe.add(v);
      continue;
    }
    let R = !1;
    for (let U of p)
      try {
        if ((await ee(U)).isFile()) oe.add(U);
        else R = !0;
      } catch {
        R = !0;
      }
    if (R) oe.add(v);
  }
  return {
    dirs: [...oe],
    settingsFiles: B,
    projectScoped: Y,
    dropInDir: z,
    realpathToCanonical: m,
    servedByV5: O,
    pendingDirs: ne,
  };
}
function mt(n) {
  try {
    GD(re(), n, { failClosed: !0 });
  } catch {
    return !1;
  }
  let l;
  try {
    l = Kt(n);
  } catch (g) {
    let m = b(g);
    return m === "ENOENT" || m === "ENOTDIR";
  }
  for (let g of l) {
    let m = h.join(n, g),
      D = !0;
    if (!nc(g))
      try {
        D = re().lstatSync(m).isSymbolicLink();
      } catch {}
    if (!D) continue;
    try {
      GD(re(), m, { failClosed: !0 });
    } catch {
      return !1;
    }
  }
  return !0;
}
function s3r(n) {
  switch (n) {
    case "userSettings":
      return "user_settings";
    case "projectSettings":
      return "project_settings";
    case "localSettings":
      return "local_settings";
    case "flagSettings":
    case "policySettings":
      return "policy_settings";
  }
}
function be(n) {
  let l = h.normalize(n),
    g = min();
  if (l.startsWith(g + h.sep)) return "policySettings";
  let m = Es.find((N) => En(N) === l);
  if (m) return m;
  let D = HS();
  if (D && h.normalize(D) === l) return "localSettings";
  return;
}
function je(n, l) {
  return n.ino === l.ino && n.size === l.size && n.mtimeMs === l.mtimeMs && n.ctimeMs === l.ctimeMs;
}
function ht(n) {
  return n.isFile() && n.size === 0 && n.nlink === 1 && (n.mode & 511) === 292;
}
var tn = new W(() => ze());
function wt() {
  return tn.of(F().host);
}
function Skt() {
  let n = xt().viewMode;
  return n ? n === "focus" : (_e().briefTranscript ?? !1);
}
function R$t() {
  if (ye()) return ge("flagSettings")?.viewMode === "focus";
  return Skt();
}
function wkt() {
  return R$t() ? "focus" : "default";
}
function i3r(n) {
  let { viewMode: l = null, ...g } = _u() ?? {};
  if (l === n) return;
  ET(n ? { ...g, viewMode: n } : g), CEa(), lro();
}
function CEa() {
  if (ye() && !tf()) ir().invalidateFlagSource();
  else vi.notifyChange("flagSettings");
}
function a3r(n) {
  return wt().subscribe(n);
}
var yt = ["", ":L"];
function lro() {
  for (let n of yt) GGt().delete(`focus_mode${n}`);
  TU("focus_mode"), wt().emit();
}
function Den(n = "focus_mode") {
  for (let l of yt) GGt().delete(`memory${l}`);
  TU(n);
}
import { posix as nn, win32 as rn } from "path";
function REa(n, l) {
  return n
    .replace(l ? /^\/private\/var\//i : /^\/private\/var\//, "/var/")
    .replace(l ? /^\/private\/tmp(\/|$)/i : /^\/private\/tmp(\/|$)/, "/tmp$1");
}
function b4o(n) {
  let l = n.normalize("NFC");
  if (E() !== "windows") return REa(nn.normalize(l), !0).split("/").map(Uct).join("/");
  return rn
    .normalize(l.replace(/^[\\/]{2}[?.][\\/](UNC[\\/])?/i, (g, m) => (m ? "\\\\" : "")))
    .split("\\")
    .map(Aa)
    .join("\\");
}
function Rt(n) {
  return rs().some((l) => ge(l)?.permissions?.[n] === !0);
}
function JNe() {
  return Rt("blockReadsOutsideWorkingDirectories");
}
var bt = se({ value: !1 }, (n) => {
  n.value = !1;
});
function HOn() {
  return xEa() && !We();
}
function xEa() {
  return ((bt.value ||= Rt("blockWritesOutsideWorkingDirectories")), bt.value);
}
function RQ() {
  if (We()) return !1;
  if (!NCt.value && zdt()) (NCt.value = !0), c("permission_block_outside_file_tool_reads");
  return NCt.value;
}
function dro() {
  return s.CLAUDE_CODE_SESSION_KIND === "bg";
}
function Le() {
  return dro() ? null : ge("flagSettings");
}
var Ye = se(new Set(), (n) => {
  n.clear();
});
function PEa(n) {
  Ye.add(n);
}
function Fdd(n) {
  if (Zze(["PWD"])?.("PWD") === n) Ye.add(n);
}
var kt = se(new Set(), (n) => {
  n.clear();
});
function Len(n, l = Le()) {
  return (
    !cro() &&
    (Ye.has(n) ||
      l?.permissions?.additionalDirectories?.some((g) => {
        if (!Wae(g) && !(RQ() && (g === "~" || g.startsWith("~/")))) {
          if (!kt.has(g))
            kt.add(g),
              t(
                `permissions.additionalDirectories: "${g}" is ignored under permissions.blockFileToolReadsOutsideWorkingDirectories and for a call forwarded to a linked computer: an entry must be a full path (on Windows with its drive) or, under that setting, ~ or ~/\u2026`,
                { level: "warn" },
              );
          return !1;
        }
        let m = Ca(g);
        return m !== null && Dt(m) === n;
      }) === !0)
  );
}
function $dd() {
  if (Ttr.value !== void 0) return;
  let n = lr();
  if (((Ttr.value = n), n !== null && RQ()))
    His.value = { localSettingsStoreRoot: Fz(n, o6), projectIdentityRoot: o6(n) };
}
function d9e() {
  return Ttr.value;
}
function Udd() {
  let n = Zze([...rio, "CLAUDE_CODE_PROJECT_DIR_NAME"]);
  return (
    n !== null &&
    !cro() &&
    !n("CLAUDE_COWORK_MEMORY_PATH_OVERRIDE") &&
    !n("CLAUDE_CODE_REMOTE_MEMORY_DIR") &&
    !n("CLAUDE_CODE_PROJECT_DIR_NAME") &&
    n("CLAUDE_CONFIG_DIR") === void 0
  );
}
var ke = se({ value: !1, names: [] }, (n) => {
  (n.value = !1), (n.names = []);
});
function _t(n, l) {
  return n.every(({ name: g, value: m }) => {
    let D = l?.env?.[g];
    return D !== void 0 && tQs(g, D) === m;
  });
}
function It(n) {
  let l = Zze(rio);
  return l === null ? [] : n.filter(({ name: g, value: m }) => m !== tQs(g, l(g)));
}
function cro() {
  if (ke.value) return !0;
  let n = It(nQs());
  if (n.length === 0 || !RQ() || _t(n, Le())) return !1;
  return (
    (ke.value = !0),
    (ke.names = n.map(({ name: l }) => l)),
    Den(),
    a("permission_block_outside_file_tool_reads", "own_files_moved"),
    t(
      `permissions.blockFileToolReadsOutsideWorkingDirectories: ${ke.names.join(", ")} was changed by neither the launch nor --settings, so for the rest of this process the file tools are refused Claude Code's own files and every added folder`,
      { level: "warn" },
    ),
    !0
  );
}
function Bdd() {
  return cro() ? ke.names : [];
}
kYr(() => {
  cro();
});
function l3r(n) {
  if (!Wae(n) || sP(n) || n.trim() !== n) return null;
  let l = Ca(n);
  return l === null || Ca(l) !== l ? null : l;
}
var Ct = se({ value: [] }, (n) => {
  n.value = [];
});
function d3r() {
  if (We() || NR() || dro()) return [];
  let n = ge("flagSettings")?.permissions?.blockReadsExemptPaths ?? [],
    l = n.flatMap((g) => {
      let m = hl(g) ? null : l3r(g);
      return m === null || on(m) === m ? [] : [m];
    });
  if (!Pp(n, Ct.value)) {
    if (((Ct.value = n), l.length > 0)) c("permission_block_outside_reads_exempt_paths");
    if (l.length < n.length)
      a("permission_block_outside_reads_exempt_paths", "entry_ignored"),
        t(
          `permissions.blockReadsExemptPaths: ignored ${n.length - l.length} of ${n.length} entries; each must be an absolute local path, not a filesystem root, with no ".." segment and no white space at either end, as written and once normalized`,
          { level: "warn" },
        );
  }
  return C(l);
}
var pe = se({ listed: [], taken: [] }, (n) => {
    (n.listed = []), (n.taken = []);
  }),
  Pt = se({ value: [] }, (n) => {
    n.value = [];
  });
function jdd() {
  if (We()) return [];
  let n = ge("flagSettings")?.permissions?.workingDirectoriesAsGiven ?? [],
    l = n.flatMap((g) => {
      let m = l3r(g);
      return m !== null && Dt(m) === cn(g) ? [m] : [];
    });
  if (l.length < n.length && !Pp(n, Pt.value))
    t(
      `permissions.workingDirectoriesAsGiven: ignored ${n.length - l.length} of ${n.length} entries; each must be an absolute path spelled exactly as the working directory is passed, normalized, with no ".." segment and, unless it is a root, no separator at its end`,
      { level: "warn" },
    );
  return ((Pt.value = n), C(l));
}
function OEa() {
  if (We()) return [];
  let n = ge("flagSettings")?.permissions?.workingDirectoriesExclude ?? [];
  if (!Pp(n, pe.listed)) {
    let l = n.flatMap((m) => l3r(m) ?? []),
      g = new Set(pe.taken.map(({ path: m }) => m));
    if (
      ((pe.listed = n),
      (pe.taken = [
        ...pe.taken,
        ...C(l)
          .filter((m) => !g.has(m))
          .map((m) => ({ path: m, key: b4o(m) })),
      ]),
      l.length > 0)
    )
      c("permission_working_directories_exclude");
    if (l.length < n.length)
      a("permission_working_directories_exclude", "entry_ignored"),
        t(
          `permissions.workingDirectoriesExclude: ignored ${n.length - l.length} of ${n.length} entries, so those paths are not kept out; each must be an absolute path with no ".." segment and no white space at either end`,
          { level: "warn" },
        );
  }
  return pe.taken;
}
function NOn() {
  let n = Rgd();
  return cro() || (n !== void 0 && fro().includes(n)) || (RQ() && !sn());
}
function sn() {
  let { dir: n, rootValues: l } = xgd(),
    g = It(l);
  return (g.length === 0 || _t(g, Le())) && (n === void 0 || Le()?.autoMemoryDirectory === n);
}
var xe = se({ value: !1 }, (n) => {
  n.value = !1;
});
function c3r() {
  (xe.value = !0), Den();
}
function c9e() {
  if (!xe.value && JNe()) xe.value = !0;
  return xe.value;
}
function $Pe() {
  return (c9e() || RQ()) && (hBt() || NOn());
}
export {
  aro,
  AEa,
  vi,
  s3r,
  Skt,
  R$t,
  wkt,
  i3r,
  CEa,
  a3r,
  lro,
  Den,
  REa,
  b4o,
  JNe,
  HOn,
  xEa,
  RQ,
  dro,
  PEa,
  Fdd,
  Len,
  $dd,
  d9e,
  Udd,
  cro,
  Bdd,
  l3r,
  d3r,
  jdd,
  OEa,
  NOn,
  c3r,
  c9e,
  $Pe,
};
