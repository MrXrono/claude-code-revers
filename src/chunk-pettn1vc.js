// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { eZt, lne, wke, UT } from "/$bunfs/root/chunk-fnbapgj3.js";
import { fce } from "/$bunfs/root/chunk-x3pc8vx6.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { b, Zo, i_ } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { B, $Ka, Mfe, k0, SMe, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { G, OM } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import {
  $Ra,
  ht,
  ZO,
  Ann,
  rp,
  rBt,
  X3o,
  gao,
  Pvt,
  h7e,
  In,
  S,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { yI, US, ls } from "/$bunfs/root/chunk-16659z4r.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { bT, Pa, yU, Po } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Hae } from "/$bunfs/root/chunk-km97xqf9.js";
import { Hr, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Tn, yu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { o1 } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Un, Ls } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Due, BEt, Ddt, hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { oQr } from "/$bunfs/root/chunk-sbae8g7x.js";
import { GOe } from "/$bunfs/root/chunk-z2nt9qcx.js";
import {
  $0t,
  sBr,
  iBr,
  aBr,
  izs,
  G0e,
  azs,
  U0t,
  urt,
  B0t,
  sTn,
} from "/$bunfs/root/chunk-g2q6t19a.js";
import { Bte } from "/$bunfs/root/chunk-2ebcsb2r.js";
import { Mbe, w8l, Bw, vHe, Tx, _da, _jo } from "/$bunfs/root/chunk-y7e82nq1.js";
import { iTn, yBo, SBo, _sa, k4l } from "/$bunfs/root/chunk-zwb7rzez.js";
import { hbe, lTn, K0e } from "/$bunfs/root/chunk-gd4qmfay.js";
import { lB, w4l, z0e } from "/$bunfs/root/chunk-xmnesbqk.js";
import { HA, xHt, oQn, G1o, Qjr } from "/$bunfs/root/chunk-c2dzsrx2.js";
import { HI, h7t, u9, bN, oK } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { EN, Irt, m1o } from "/$bunfs/root/chunk-vkzw1vp9.js";
import { dia } from "/$bunfs/root/chunk-r5p0sfg8.js";
import { mBi, ggn } from "/$bunfs/root/chunk-kk861d5f.js";
import { Lbl } from "/$bunfs/root/chunk-75eafyks.js";
import { hgn } from "/$bunfs/root/chunk-ytsfchm2.js";
import { b4l } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { ska } from "/$bunfs/root/chunk-zj6ddnhh.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { B7e, wz } from "/$bunfs/root/chunk-8kv6a4h2.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { O_, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { randomUUID as Xn } from "crypto";
import {
  link as Lt,
  lstat as Zt,
  lutimes as wo,
  readdir as Co,
  realpath as Ao,
  rm as Mo,
  rmdir as Jn,
  unlink as Xt,
  utimes as ko,
} from "fs/promises";
import { basename as pt, dirname as bt, join as Ee } from "path";
var _n = { min: 300, max: 5000 };
function Bt() {
  if (!We()) return 0;
  let e = S("tengu_tranquil_locket", 0),
    o = typeof e === "number" ? Math.round(e) : 0;
  return o >= _n.min ? Math.min(o, _n.max) : 0;
}
function Ut() {
  return Bt() > 0 && S("tengu_reflective_goblet", !1) === !0;
}
function pn(e, o) {
  if (
    e.readHasEventsPool === !0 ||
    e.eventsPoolGaveServerError === !0 ||
    !Ut() ||
    Due(o) !== void 0
  )
    return;
  let r = hd({ url: o });
  if (r.proxy !== void 0 || r.keepalive !== void 0) return;
  let n = Ddt("analytics");
  if (n !== void 0) e.readHasEventsPool = !0;
  return n;
}
var co = 600,
  mo = 50;
function _o(e) {
  e.abort();
}
function po(e, o) {
  try {
    let r = S("tengu_jolly_bee", 0),
      n = typeof r === "number" ? Math.round(r) : 0;
    if (!(n > 0)) return !0;
    let s = Math.min(n, co) * 1000,
      f = performance.now(),
      d = e.secondRequestAt?.[o];
    if (d !== void 0 && f - d < s) return (ot(e).held++, !1);
    return ((e.secondRequestAt = { ...e.secondRequestAt, [o]: f }), !0);
  } catch {
    return !1;
  }
}
function ot(e) {
  return (e.secondAsksSinceRow ??= {
    reads: 0,
    throughEventsPool: 0,
    eventsPoolThrew: 0,
    eventsPoolAborted: 0,
    sentAgain: 0,
    served: 0,
    held: 0,
  });
}
function hn(e, o) {
  let r = !1;
  return (
    o.addEventListener(
      "abort",
      () => {
        if (!r) (r = !0), ot(e).eventsPoolAborted++, (e.eventsPoolAbortedAt = performance.now());
      },
      { once: !0 },
    ),
    () => {
      r = !0;
    }
  );
}
function gn(e, o, r, n, s) {
  let { promise: f, resolve: d, reject: y } = Promise.withResolvers(),
    l = [new AbortController(), new AbortController()],
    A = [void 0, void 0],
    M = 0,
    u = !1,
    h = !1,
    g = 0,
    T = (O) => {
      (h = !0), clearTimeout(W);
      let X = O === 0 ? 1 : 0,
        P = A[X];
      if (P !== void 0 && "response" in P) wz(P.response, { timeoutMs: B7e });
      else {
        let R = X === 1 ? g + mo - performance.now() : 0;
        if (u && !r.aborted && R > 0) setTimeout(_o, R, l[X]);
        else l[X].abort();
      }
      let _ = A[O];
      if (_ !== void 0 && "response" in _) {
        if (O === 1 && _.response.status === 200) ot(n).served++;
        d(_.response);
      } else y(_?.thrown);
    },
    E = (O) => {
      M++;
      let X = (P) => {
        if (s && O === 0 && "response" in P && BEt(P.response.status))
          n.eventsPoolGaveServerError = !0;
        if (h) return;
        if ((M--, (A[O] = P), "response" in P && (O === 0 || P.response.status === 200))) T(O);
        else if (s && !u && !r.aborted) clearTimeout(W), ot(n).eventsPoolThrew++, v();
        else if (M === 0) T(!r.aborted && A[1] !== void 0 && "response" in A[1] ? 1 : 0);
      };
      (async () => e(AbortSignal.any([r, l[O].signal]), O === 1))().then(
        (P) => X({ response: P }),
        (P) => X({ thrown: P }),
      );
    },
    v = () => {
      (u = !0), (g = performance.now()), ot(n).sentAgain++, E(1);
    },
    W = setTimeout(() => {
      if (!r.aborted && (s || po(n, "headers"))) v();
    }, o);
  if ((ot(n).reads++, s)) ot(n).throughEventsPool++;
  return (E(0), f);
}
import { symlink as ho } from "fs/promises";
import { join as go, sep as bo } from "path";
var yo = /^[\p{L}\p{N}_-]+(?:\.[\p{L}\p{N}_-]*)?$/u;
async function BAs(e) {
  if (e.length === 0) return;
  let o = SMe();
  if (o === null) return;
  let r = await lB(Hae(), 1).catch(() => "unknown");
  if (typeof r === "string") {
    a("bridge_attachment_project_folder_link", r);
    return;
  }
  let n = e.filter(({ name: d, path: y }) => yo.test(d) && y.startsWith(o + bo)),
    s = await wn(n, r.at);
  if (s.includes("EROFS") && (await yn("rw"))) {
    if (((s = await wn(n, r.at)), !(await yn("ro")))) s.push("left_writable");
  }
  let f = n.length < e.length ? "refused" : s[0];
  if ((await r.release().catch(() => {}), f === void 0)) c("bridge_attachment_project_folder_link");
  else a("bridge_attachment_project_folder_link", f);
}
function yn(e) {
  let o = Cr([Hae()]);
  return hgn(
    `[ "$(findmnt -n -o FSTYPE -M ${o} | tail -n 1)" = tmpfs ] && mount -o remount,${e} ${o}`,
  ).then((r) => r === 0);
}
async function wn(e, o) {
  let r = [];
  for (let { name: n, path: s } of e)
    await ho(s, go(o, n)).catch((f) => {
      if (b(f) !== "EEXIST") r.push(Zo(f) ?? "unknown");
    });
  return r;
}
function Cn(e) {
  return e !== void 0 && "takeFetchedAhead" in e;
}
function An(e) {
  return e !== void 0 && "fetchUpload" in e;
}
function $t(e) {
  return e !== void 0 && "keepsNoPictures" in e;
}
var Kn = 30000,
  dBi = 36700160,
  cBi = { startsTurn: 3, noTurn: 2 },
  Wt = 1e4,
  Ot = 250,
  vo = 1000,
  So = 8000,
  qn = 25000,
  Fo = 45000,
  To = 15000,
  Eo = 1e5;
function Jt(e) {
  if (!We() && !yu()) return;
  let o = S($Ra, 0);
  return typeof o === "number" && o > 0 ? e + Math.min(o, 3600) * 1000 : void 0;
}
function Qt(e) {
  return e !== void 0 && e - performance.now() < 50;
}
var Kt = 16,
  Io = 300000,
  Bo = 20,
  Oo = 64,
  Ro = 16;
function St() {
  return (We() ? 16 : 64) * 1024 * 1024;
}
var Vn = 300000,
  Do = 60000,
  Mn = { min: 15000, max: Vn },
  xo = 3,
  Lo = "x-served-file-page-count",
  Wo = "x-served-file-uploaded-by-caller",
  No = "x-served-file-from-connector",
  Uo = "x-served-file-original",
  $o = "x-served-file-picture-pages",
  kn = { name: "x-claudeai-chats-answered-by", value: "go" },
  Ho = "x-anthropic-attachment-prefetch",
  vn = { name: "x-anthropic-attachment-prefetch-seen", value: "1" },
  jo = 409,
  zo = 64,
  Yo = 300000,
  Zn = 32,
  Go = Zn / 2,
  Xo = 60000,
  Jo = {
    no_token: "failed_no_token_count",
    http_status: "failed_http_status_count",
    too_large: "failed_too_large_count",
    held_limit: "failed_held_limit_count",
    stalled: "failed_stalled_count",
    stopped: "failed_stopped_count",
    error: "failed_error_count",
  },
  Ko = { override: !0, payload: !0, disk: !0, disabled: !1, fallback: !1 },
  qo = {
    no_token: 1,
    http_status: 2,
    too_large: 3,
    held_limit: 4,
    stalled: 5,
    stopped: 6,
    error: 7,
  },
  Vo = 8,
  Qo = 9,
  en = 3000,
  ei = 262144,
  ti = 1568,
  Sn = { png: 150, other: 50 },
  ni = {
    copy_late: 1,
    copy_not_stored: 2,
    copy_failed: 3,
    copy_too_small: 4,
    copy_unusable: 5,
    copy_is_original: 6,
    copy_cut_short: 8,
  };
function D(e) {
  t(`[bridge:inbound-attach] ${e}`);
}
async function qe(e, o, r = !1) {
  try {
    let n = await Zt(e);
    if (n.isDirectory()) return "directory";
    if (!n.isFile()) return "other";
    if (!Buffer.isBuffer(o)) {
      if (n.size !== o.size) return "changed";
      if (!r) return "same";
    } else if (n.size !== o.length) return "changed";
  } catch (n) {
    let s = b(n);
    if (s === "ENOENT" || s === "ENOTDIR") return "absent";
    return (D(`could not look at ${e}: ${n}`), "unknown");
  }
  if (!Buffer.isBuffer(o)) return (await ggn(e, o.size)) === o.sha256 ? "same" : "changed";
  return (await G0e(e, o.length))?.equals(o) ? "same" : "changed";
}
var Fn = 3,
  En = 64;
async function Ht(e, o, r, n, s, f) {
  let d = Ee(o, r),
    y,
    l = 0,
    A = "; an entry moved from this path earlier is in a .kept- folder beside it";
  try {
    for (let M = 1; ; M++) {
      let u;
      try {
        u = await e();
      } catch (E) {
        throw (await Rt(y, o, r, s, f), E);
      }
      if (u === "published") return u;
      if (u === "failed") return (await Rt(y, o, r, s, f), u);
      let h = u === "taken" ? await qe(d, n, !0) : u;
      if (h === "same") {
        let E = new Date();
        return (
          await wo(d, E, E).catch((v) => D(`could not update the modification time of ${r}: ${v}`)),
          await ko(o, E, E).catch((v) =>
            D(`could not update the modification time of the uploads folder: ${v}`),
          ),
          "same"
        );
      }
      if (h === "directory")
        return {
          code: w("EISDIR"),
          why: `not saved: a folder is at this path, and it was left there${l === 0 ? "" : A}`,
        };
      if (h === "unknown")
        return (
          (l -= (await Rt(y, o, r, s, f)) ? 1 : 0),
          {
            code: w("look_failed"),
            why: `not saved: what is at this path could not be looked at, so it was left there${l === 0 ? "" : A}`,
          }
        );
      if (M === Fn)
        return (
          (l -= (await Rt(y, o, r, s, f)) ? 1 : 0),
          {
            code: w("EEXIST"),
            why: `not saved: the path was taken on each of ${Fn} tries; anything there now was left there${l === 0 ? "" : A}`,
          }
        );
      if (h === "absent") continue;
      let g = `.kept-${new Date().toISOString().replace(/[-:.]/g, "")}-${Xn().slice(0, 8)}`,
        T;
      try {
        let E = await Co(o);
        if (U(E, (v) => v.startsWith(".kept-")) >= En)
          return (
            s.moveAsideFailedCount++,
            {
              code: w("kept_cap"),
              why: `not saved: the uploads folder holds at least ${En} folders of kept copies (named .kept-...), so what was at this path was left there; removing old ones makes room${l === 0 ? "" : A}`,
              leavesADifferentFile: !0,
            }
          );
        (T = await w4l(o, g)),
          await Pa(d, Ee(T.at, r)),
          await y?.held.release().catch(() => {}),
          (y = { held: T, name: g }),
          (T = void 0),
          l++,
          f.push(g),
          s.movedAsideFileCount++;
      } catch (E) {
        await T?.release().catch(() => {}), await Jn(Ee(o, g)).catch(() => {});
        let v = b(E) === "ENOENT" ? await qe(d, n, !0) : void 0;
        if (v !== "absent" && v !== "same")
          return (
            s.moveAsideFailedCount++,
            {
              code: Zo(E) ?? w("unknown"),
              why: `not saved: what was at this path could not be moved into a folder of kept copies (${E}), and was left there${l === 0 ? "" : A}`,
              ...((v === void 0 || v === "changed" || v === "other") && {
                leavesADifferentFile: !0,
              }),
            }
          );
      }
    }
  } finally {
    await y?.held.release().catch(() => {});
  }
}
async function Rt(e, o, r, n, s) {
  if (e === void 0) return !1;
  let f = Ee(o, r),
    d = Ee(e.held.at, r);
  try {
    let l = !1;
    try {
      await Lt(d, f), (l = !0);
    } catch (A) {
      if (b(A) === "EEXIST") throw A;
    }
    if (l)
      await Xt(d).catch((A) =>
        D(`${r} is back at its path, but a second name for it stays in its .kept- folder: ${A}`),
      );
    else {
      if (
        !(await Zt(f).then(
          () => !1,
          (M) => b(M) === "ENOENT",
        ))
      )
        throw Error("the path is taken again, or could not be checked");
      await Pa(d, f);
    }
  } catch (l) {
    return (D(`could not move ${r} back out of its .kept- folder, where it stays: ${l}`), !1);
  }
  n.movedAsideFileCount--;
  let y = s.indexOf(e.name);
  if (y !== -1) s.splice(y, 1);
  return (await Jn(Ee(o, e.name)).catch(() => {}), !0);
}
async function Pn(e, o, r, n, s, f) {
  if (!f.renamesAfterALook)
    try {
      return (await Lt(e, o), s.linkedFileCount++, "published");
    } catch (y) {
      if (b(y) === "EEXIST") return "taken";
      D(
        `link(2) failed for ${r} (${y}); looking at the name, to rename into it only if it is free`,
      ),
        (f.renamesAfterALook = !0);
    }
  let d = await qe(o, n, !0);
  if (d !== "absent") return d;
  return (await Pa(e, o), s.renamedAfterLinkRefusedCount++, "published");
}
async function Bn(e, o, r) {
  let n = performance.now(),
    s = await qe(e, o, !0);
  if (
    ((r.slowestWouldMoveLookMs = Math.max(r.slowestWouldMoveLookMs, performance.now() - n)),
    s === "changed" || s === "other")
  )
    r.wouldMoveAsideFileCount++;
  else if (s === "same") r.wouldLeaveSameFileCount++;
}
function Qn() {
  return Tn() && k0() === null && !K();
}
var oi = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
function _t(e, o, r) {
  e.idsBySavedName.set(o, [...(e.idsBySavedName.get(o) ?? []), r.file_uuid.toLowerCase()]);
}
function eo(e, o) {
  return typeof o === "boolean" ? o : o.has(e.file_uuid);
}
function jt(e, o, r) {
  return xHt(
    eo(e, o)
      ? oQn(e.file_uuid)
      : (e.file_uuid.slice(0, 8) || Xn().slice(0, 8)).replace(/[^a-zA-Z0-9_-]/g, "_"),
    r ? G1o(e.file_name) : $0t(e.file_name),
  );
}
function qt(e) {
  let o = e.httpStatus ?? 0;
  return (
    e.failure === "stalled" ||
    (e.failure === "error" && e.final !== !0) ||
    (e.failure === "http_status" && (o >= 500 || o === 408 || o === 429))
  );
}
function Dt() {
  return !iTn() && Un() && !gt();
}
var ii = {
    no_token: !0,
    http_status: !1,
    too_large: !1,
    held_limit: !0,
    stalled: !0,
    stopped: !0,
    error: !0,
  },
  ri = new Set([404, 409]);
function tn(e) {
  return e > lne;
}
function zt(e, o) {
  return { mediaType: Bw(e), sides: Tx(e), wholeLength: o };
}
function to(e, o) {
  return e.sides !== void 0 && Math.max(e.sides.width, e.sides.height) > o;
}
function On(e) {
  return e.mediaType !== null && (to(e, eZt) || tn(e.wholeLength));
}
function Rn(e, o) {
  if (o.wholeLength > UT.targetRawSize) return;
  if (_da(e, eZt)) return "jpeg_side_too_long";
  if (to(o, eZt)) return;
  if (e.length >= o.wholeLength) return "jpeg_no_fewer_bytes";
  let r = o.sides,
    n = Tx(e);
  return r !== void 0 &&
    n !== void 0 &&
    Math.max(n.width, n.height) <= ti &&
    (Math.max(n.width, n.height) < Math.max(r.width, r.height) ||
      Math.min(n.width, n.height) < Math.min(r.width, r.height))
    ? "jpeg_shrinks_photo"
    : void 0;
}
function Dn(e, o, r, n) {
  if (o !== "image/png") return;
  if ((e.inlinedPngSourceCount++, r === void 0 || _jo(r)))
    e.inlinedPngSourceMaybeTransparentCount++;
  if (n.source.type === "base64" && n.source.media_type === "image/jpeg")
    e.inlinedPngSourceSentAsJpegCount++;
}
function xn(e, o) {
  return xHt(oQn(e.file_uuid), `image.${Mbe[o]}`);
}
function Yt() {
  return (Mfe().backgroundOriginalsSinceRow ??= {
    failed: 0,
    mostAtOnce: 0,
    mostBytesAtOnce: 0,
    longestMs: 0,
  });
}
function Ln(e, o, r, n, s, f) {
  return Tt({
    fileUuid: e,
    baseUrl: o,
    modelCopy: !0,
    forPrefetch: !1,
    maxBytes: UT.targetRawSize,
    spillTo: void 0,
    token: () => r,
    abort: n,
    quietLimitMs: en,
    endsAt: f,
    totals: s,
    admitBytes: () => !0,
  });
}
async function si(
  e,
  o,
  r,
  n,
  s,
  f,
  d,
  y,
  l,
  A,
  M,
  u,
  h = !1,
  g,
  T = !1,
  E = "off",
  v,
  V = !1,
  W = !1,
  O,
) {
  if (W && (e.sha256 !== void 0 || k0() !== null || K()))
    return (
      n.failedWriteCount++,
      (n.lastFailedWrite = { code: w("resend"), step: w("refused") }),
      { failure: "write" }
    );
  let X = Pvt(kt().recoveries);
  if (h7t()) await Bte();
  let P = M?.accessToken ?? (ae() && A !== void 0 ? await bN(A) : u9());
  if (!P) return (D("skip: no oauth token"), Pe(n, "no_token", 0));
  let _ = P,
    R = r && e.is_image === !0 && e.sha256 === void 0,
    j,
    ee,
    z = "message_sent_no_jpeg",
    N = new AbortController();
  using pe = {
    [Symbol.dispose]: () => {
      if ((N.abort(), ee !== void 0)) Ve(void 0, ee, z);
    },
  };
  let he = [],
    F,
    Be,
    Z = !1,
    ke,
    Xe,
    Je = !1,
    He = 0,
    Oe = s,
    Re = R ? v?.start : void 0,
    le;
  try {
    let I = e.sha256 === void 0 ? dBi : hbe,
      x = e.sha256 === void 0 && Qn() ? Ee(u ?? HA(), jt(e, T, V)) : void 0,
      Q = e.sha256 === void 0 && An(l) ? l : void 0;
    if (typeof e.file_size === "number" && e.file_size > (x === void 0 && Q === void 0 ? I : lTn))
      return Pe(n, "too_large", 0);
    let se = R && Dt() && d ? Mfe().byFileUuid.get(Le(e.file_uuid)) : void 0,
      fe = se?.modelCopy;
    if (se !== void 0 && fe !== void 0 && (fe.bearer === void 0 || fe.bearer === Qe(P)))
      (se.modelCopy = void 0), (ee = fe), (j = fe.outcome);
    else if (R && Dt() && (typeof e.file_size !== "number" || tn(e.file_size)))
      j = Ln(e.file_uuid, M?.baseUrl, P, N, n, y);
    let Ce = nn(M),
      Y = mgn(e.file_uuid, M);
    if (
      Ce !== void 0 &&
      Y !== void 0 &&
      Y.bearer === Qe(P) &&
      (Y.size <= I || Y.path === x) &&
      (e.sha256 === void 0 || e.sha256 === Y.sha256)
    ) {
      let oe = Y.size > I;
      if (oe && (await ggn(Y.path, Y.size)) === Y.sha256)
        return (
          _t(n, pt(Y.path), e),
          n.reusedFileCount++,
          { path: Y.path, sha256: Y.sha256, size: Y.size }
        );
      let Ge = oe ? null : await G0e(Y.path, Y.size);
      if (Ge !== null && Qe(Ge) === Y.sha256)
        (F = Ge), (ke = Y.sha256), (Xe = Y.path), n.reusedFileCount++;
      else if (Ce.get(Le(e.file_uuid)) === Y) Ce.delete(Le(e.file_uuid));
    }
    if (h && x !== void 0) {
      let oe = await Zt(x).catch(() => {
        return;
      });
      if (oe?.isFile() && oe.size > I) return (_t(n, pt(x), e), n.reusedFileCount++, { path: x });
    }
    let st =
      F === void 0 && M === void 0 && g === void 0 && e.sha256 === void 0 && Cn(l)
        ? l.takeFetchedAhead(e.file_uuid, Qe(P))
        : void 0;
    if (st !== void 0) {
      let oe = await st;
      if (oe !== null && oe.data.length <= I) (F = oe.data), (Be = oe.servedPageCount);
    }
    let at = Mfe(),
      dt = Le(e.file_uuid);
    at.refusedEarly?.delete(dt);
    let ne = F === void 0 && d ? at.byFileUuid.get(dt) : void 0;
    while (ne !== void 0) {
      let oe = performance.now(),
        Ge = gi(ne, oe, Qe(P));
      if (ne.modelCopy !== void 0)
        Ve(
          ne,
          ne.modelCopy,
          ne.modelCopy.bearer === void 0 || ne.modelCopy.bearer === Qe(P)
            ? "message_took_file_only"
            : "bearer_changed",
        );
      let Fe = ne.settledAt === void 0,
        tt = ne.startedBy === "prefetch";
      if (Fe) le ??= Re?.(() => _);
      let Ue = await ne.bytes,
        $e = performance.now() - oe;
      if (((He += $e), tt && Fe)) {
        if (
          (n.joinedInFlightCount++,
          (n.slowestJoinWaitMs = Math.max(n.slowestJoinWaitMs, $e)),
          ne.headersTimedOut)
        )
          Oe = Math.max(1, s - 1);
      }
      let de = ne.bearer === Qe(P),
        lt =
          Ue !== null &&
          de &&
          Ue.length <= I &&
          (typeof e.sha256 !== "string" || aBr(Ue, { sha256: e.sha256, file_size: e.file_size }));
      if (lt) {
        if (M === void 0) h7e(kt(), X);
        (F = Ue), (Be = ne.servedPageCount), (Z = ne.servedAsPersonsOwn), (Je = !0);
      } else if (
        Ue === null &&
        Fe &&
        de &&
        ao(ne, oe) &&
        !(ne.failure === "too_large" && Q !== void 0)
      )
        return "writeFailed" in ne
          ? jn(n, ne.writeFailed)
          : Pe(n, ne.failure ?? "error", ne.receivedBytes);
      if (tt && Ue !== null) {
        if (lt)
          n.prefetchedFileCount++,
            (n.shortestSincePrefetchMs = Math.min(
              n.shortestSincePrefetchMs ?? 1 / 0,
              oe - ne.startedAt,
            ));
        if (Ge) bi(ne, Ue, { inFlight: Fe, passes: lt, sameBearer: de, waitedMs: $e });
      }
      let nt = F === void 0 ? at.byFileUuid.get(dt) : void 0;
      ne = nt !== ne && nt?.startedBy === "message" && nt.bearer === Qe(P) ? nt : void 0;
    }
    if (F === void 0) {
      le ??= Re?.(() => _);
      let oe = new AbortController(),
        Ge = () => oe.abort();
      if ((g?.addEventListener("abort", Ge, { once: !0 }), g?.aborted)) Ge();
      let Fe,
        tt = 0,
        Ue,
        $e =
          j !== void 0 && ee === void 0 && !h && M === void 0 && g === void 0 && $t(l)
            ? Promise.withResolvers()
            : void 0,
        de =
          $e !== void 0 && typeof e.file_size === "number" && e.file_size > I
            ? "original_too_large"
            : void 0,
        lt = !1,
        nt = !1,
        Ct = $e === void 0 ? n : new Proxy(n, { set: (k, ie, Me) => nt || Reflect.set(k, ie, Me) }),
        an = {
          fileUuid: e.file_uuid,
          baseUrl: M?.baseUrl,
          modelCopy: !1,
          forPrefetch: !1,
          endsAt: y,
          maxBytes: Q !== void 0 && typeof e.file_size === "number" && e.file_size > I ? 0 : I,
          spillTo: x === void 0 ? void 0 : async () => mBi(await z0e(bt(x)), x, void 0, !W),
          token: () => _,
          onPart:
            $e &&
            ((k, ie) => {
              if (ie === void 0) de = "no_stated_length";
              else if (ie > I) de = "original_too_large";
              else if (Tx(k) !== void 0) $e.resolve({ bytes: k, statedLength: ie });
              else if (k.length < ei) return !0;
              else de = "no_dimensions_in_first_256_kib";
              return !1;
            }),
          admitBytes: (k) => {
            if (((tt = k), Fe !== void 0)) Fe.receivedBytes = k;
            return (Ue?.(k), !0);
          },
        },
        lo = performance.now(),
        Pt = pBi(Oe, He, oe, Ct, an, o && !h, O)
          .then(async (k) => {
            if (M !== void 0 || !("failure" in k) || k.httpStatus !== 401 || HI() !== void 0)
              return k;
            lt = !0;
            let ie = await yi(_, A, l, oe.signal, f, Ct);
            if (ie === void 0 || Qt(y)) return k;
            if (((_ = ie.bearer), (X = ie.stamp), Fe !== void 0)) Fe.bearer = Qe(ie.bearer);
            Ct.retriedAfter401Count++;
            let Me = await pBi(1, 0, oe, Ct, an);
            if (!("failure" in Me) && !("writeFailed" in Me)) Ct.recoveredFileCount++;
            return Me;
          })
          .catch((k) => (i(k), { failure: "error" }));
      if (d && io().value) (Fe = so("message", oe, Pt, Qe(P))), at.byFileUuid.set(dt, Fe);
      if ($e !== void 0 && j !== void 0) {
        let k = !1,
          ie = Pt.then(() => {
            k = !0;
            return;
          }),
          Me = Promise.withResolvers();
        if (S("tengu_eager_fiddle", !1) === !0)
          j.then((ue) => {
            if ("data" in ue && ue.originalFacts !== void 0) Me.resolve(ue.originalFacts);
          });
        let re = await Promise.race([
            $e.promise.then(({ bytes: ue, statedLength: xe }) => ({
              photo: zt(ue, xe),
              start: ue,
            })),
            Me.promise.then((ue) => ({ photo: ue, start: void 0 })),
            ie,
          ]),
          Ke = null,
          De = 0;
        if (re === void 0) de ??= "original_ended_first";
        else if (re.photo.wholeLength > I) de = "original_too_large";
        else if (!On(re.photo)) de = "jpeg_not_needed";
        else {
          let ue = await Promise.race([j, ie]);
          if (ue === void 0) de = "original_ended_first";
          else if (lt) de = "token_replaced_after_401";
          else if (!("data" in ue)) de = "jpeg_read_failed";
          else if (Rn(ue.data, re.photo) !== void 0) de = "jpeg_no_better";
          else
            (De = performance.now()),
              (Ke = await SBo(ue.data, UT).catch(() => null)),
              (de =
                Ke === null
                  ? "image_build_failed"
                  : k || tt >= re.photo.wholeLength
                    ? "original_ended_first"
                    : void 0);
        }
        let Ie = (Mfe().originalsStillDownloading ??= new Map());
        if (de === void 0 && Ie.size >= Kt) de = "too_many_originals_downloading";
        if (re !== void 0 && re.photo.mediaType !== null && Ke !== null && de === void 0) {
          if (Fe !== void 0 && at.byFileUuid.get(dt) === Fe) at.byFileUuid.delete(dt);
          let ue = $t(l) ? l.awaitsPicture(e.file_uuid) : void 0;
          nt = !0;
          let xe = performance.now(),
            ft = { receivedBytes: tt };
          Ie.set(oe, ft);
          let dn = Yt();
          dn.mostAtOnce = Math.max(dn.mostAtOnce, Ie.size);
          let un = () => Mfe().originalsStillDownloading === Ie,
            ln = () => {
              if (!un()) return;
              let Te = 0;
              for (let fo of Ie.values()) Te += fo.receivedBytes;
              let mt = Yt();
              mt.mostBytesAtOnce = Math.max(mt.mostBytesAtOnce, Te);
            };
          (Ue = (Te) => {
            if (((ft.receivedBytes = Te), Te > 0)) ln();
          }),
            ln();
          let fn = !1,
            cn = setTimeout(() => {
              (fn = !0), oe.abort();
            }, Io);
          if (
            (cn.unref(),
            Pt.then((Te) => {
              if ((clearTimeout(cn), "failure" in Te))
                D(
                  `the original of ${e.file_uuid}, whose stored JPEG has gone to Claude, did not arrive: ${fn ? "ended at its time limit" : Te.failure}, status ${Te.httpStatus ?? "none"}`,
                );
              if ((Ie.delete(oe), un())) {
                let mt = Yt();
                if (
                  ((mt.longestMs = Math.max(mt.longestMs, performance.now() - xe)), "failure" in Te)
                )
                  mt.failed++;
              }
              if ("data" in Te)
                ue?.({ bytes: Te.data, bearer: Qe(_), servedPageCount: Te.servedPageCount });
            }).catch(i),
            h7e(kt(), X),
            Ann(),
            (n.downloadedBytes += re.photo.wholeLength),
            (n.slowestDownloadMs = Math.max(n.slowestDownloadMs, De - lo)),
            (n.slowestInlineImageBuildMs = Math.max(
              n.slowestInlineImageBuildMs,
              performance.now() - De,
            )),
            n.modelCopyCount++,
            n.modelCopyAheadOfOriginalCount++,
            re.start === void 0)
          )
            n.modelCopyDecidedByHeaderCount++;
          Dn(n, re.photo.mediaType, re.start, Ke);
          let mn = xn(e, re.photo.mediaType);
          return (
            _t(n, mn, e),
            D(
              `inlined ${e.file_uuid} as its stored JPEG before its original (${re.photo.wholeLength} bytes, stated by ${re.start === void 0 ? "the JPEG's answer" : "the original's answer"}) had arrived`,
            ),
            { imageBlock: Ke, path: Ee(u ?? HA(), mn), size: re.photo.wholeLength }
          );
        }
      }
      if (de !== void 0) n.lastWaitedForOriginalCause = de;
      let Ae = await Pt;
      if (
        (g?.removeEventListener("abort", Ge),
        "failure" in Ae && Ae.failure === "too_large" && Q !== void 0 && !g?.aborted)
      ) {
        let k = jt(e, T, V),
          ie = await Q.fetchUpload(k, e.file_uuid);
        if (ie.ok) return (_t(n, k, e), n.overMemoryLimitFileCount++, { path: Ee(u ?? HA(), k) });
        if (!ie.tooLarge)
          return (
            D(`the machine with the uploads folder could not download ${e.file_uuid}: ${ie.error}`),
            n.failedWriteCount++,
            (n.lastFailedWrite = { code: w("unknown"), step: w("fetched_by_container") }),
            { failure: "write" }
          );
      }
      if ("failure" in Ae) {
        if (Ae.failure === "stalled" && Ae.outOfTime === !0) n.outOfTimeFileCount++;
        return Pe(n, Ae.failure, tt, Ae.httpStatus, qt(Ae));
      }
      if (M === void 0) h7e(kt(), X), Ann();
      if ("writeFailed" in Ae) return jn(n, Ae.writeFailed);
      if ("file" in Ae) {
        let { file: k } = Ae,
          ie = w("link"),
          Me = !h ? E : "off",
          re,
          Ke = !1;
        try {
          if (g?.aborted) return Pe(n, "stopped", 0);
          if ((_t(n, pt(k.placeAt), e), Me === "count")) {
            if ((await Bn(k.placeAt, k, n), g?.aborted)) return Pe(n, "stopped", 0);
          }
          let De = !h && !At(Me);
          if (At(Me)) {
            ie = w("write");
            let Ie = !1,
              ue = { renamesAfterALook: !1 },
              xe = pt(k.placeAt),
              ft = await Ht(
                async () => {
                  if (g?.aborted) return ((Ie = !0), "failed");
                  return Pn(k.path, k.placeAt, xe, k, n, ue);
                },
                bt(k.placeAt),
                xe,
                k,
                n,
                he,
              );
            if (Ie) return Pe(n, "stopped", 0);
            if (ft === "same") n.unchangedOnDiskCount++;
            else if (typeof ft === "object") re = ft;
          } else if (h)
            try {
              await Lt(k.path, k.placeAt), n.linkedFileCount++;
            } catch (Ie) {
              let ue = b(Ie) === "EEXIST",
                xe = await qe(k.placeAt, k);
              if (xe === "same") n.unchangedOnDiskCount++;
              else if (xe === "changed" || (xe === "unknown" && ue))
                n.keptChangedFileCount++, (Ke = !0);
              else if (xe === "absent" && !ue && !W) De = !0;
              else throw Ie;
            }
          if (De) {
            if (((ie = w("rename")), await Pa(k.path, k.placeAt), h))
              n.renamedAfterLinkRefusedCount++;
          }
        } catch (De) {
          return (
            D(`write ${k.target} failed: ${De}`),
            n.failedWriteCount++,
            (n.lastFailedWrite = { code: Zo(De) ?? w("unknown"), step: ie }),
            { failure: "write", ...Mt(Me, he, k.target, !1) }
          );
        } finally {
          await Mo(k.path, { force: !0 }).catch((De) => {
            D(`the staged name of ${k.target} could not be removed (${k.path}): ${De}`),
              n.stagedNameLeftCount++;
          }),
            await k.release();
        }
        if (re !== void 0)
          return (
            D(`write ${k.target} failed: ${re.why}`),
            n.failedWriteCount++,
            (n.lastFailedWrite = { code: re.code, step: w("move_aside") }),
            { failure: "write", ...Mt(Me, he, k.target, !1, re) }
          );
        return (
          n.overMemoryLimitFileCount++,
          Wn(e, { path: k.target, size: k.size, sha256: k.sha256, bearer: Qe(_) }, M),
          {
            path: k.target,
            sha256: k.sha256,
            size: k.size,
            ...Mt(Me, he, k.target, !0),
            ...(W && Ke ? Vt(k.target) : void 0),
          }
        );
      }
      (F = Ae.data), (Be = Ae.servedPageCount), (Z = Ae.servedAsPersonsOwn === !0);
    }
  } catch (I) {
    return (D(`fetch ${e.file_uuid} threw: ${I}`), Pe(n, "error", 0));
  }
  if (typeof e.sha256 === "string" && !Je && !aBr(F, { sha256: e.sha256, file_size: e.file_size }))
    return (
      D(`fetch ${e.file_uuid} failed integrity verification`), { failure: "digest_mismatch" }
    );
  let q = { resizeMs: 0, pngPaletteMs: 0, byteBudgetMs: 0 },
    ce = R && Dt() && On(zt(F, F.length)),
    ge,
    ve = "image_build_failed",
    be,
    it = !1;
  if (ce) {
    let I = _ === P ? await j : void 0;
    if (ee !== void 0) {
      let x = ee.bearer;
      if (I === void 0 || (x !== Qe(P) && (x !== void 0 || "data" in I)))
        (z = "bearer_changed"), (I = void 0);
      else if ("failure" in I) {
        if (((z = I.failure), ii[I.failure] || ri.has(I.httpStatus))) I = void 0;
      }
    }
    if (I === void 0 || ("failure" in I && qt(I)))
      I = await Ln(e.file_uuid, M?.baseUrl, _, new AbortController(), n, y);
    if ("data" in I) {
      let x = Rn(I.data, zt(F, F.length));
      if (x === void 0) (ge = I.data), (it = I === ee?.settled);
      else if (((ve = x), I === ee?.settled)) z = "jpeg_no_better";
    } else if ("failure" in I) (ve = I.failure), (be = I.httpStatus);
    else ve = "error";
  } else N.abort();
  let je;
  if (le !== void 0 && v !== void 0) {
    if (Bw(F) === null || !_da(F, UT.maxWidth)) n.modelCopyBesideUnneededCount++;
    else {
      let I = performance.now(),
        x = new AbortController(),
        Q = await Promise.race([
          le.outcome,
          G(Bw(F) === "image/png" ? Sn.png : Sn.other, x.signal).then(() => {
            return;
          }),
        ]);
      x.abort(),
        (n.slowestModelCopyBesideWaitMs = Math.max(
          n.slowestModelCopyBesideWaitMs,
          performance.now() - I,
        ));
      let se;
      if (Q === void 0) se = "copy_late";
      else if ("data" in Q) {
        let Ce = k4l(Q.data, F, v.limits, Q.statedLength);
        if (typeof Ce === "string") se = Ce;
        else {
          (je = Ce), n.modelCopyBesidePassedCount++;
          let Y = Tx(Q.data),
            st = Tx(F);
          if (Y !== void 0 && st !== void 0)
            n.modelCopyBesideExtraImageTokens +=
              wke(Y.width, Y.height) -
              wke(...yBo(st.width, st.height, { ...UT, maxImageTokens: v.limits.maxImageTokens }));
        }
      } else se = "failure" in Q && Q.httpStatus === 409 ? "copy_not_stored" : "copy_failed";
      if (se !== void 0) n.modelCopyBesideMissedCount++, (n.lastModelCopyBesideMiss = se);
      let { timing: fe } = le;
      if (
        ((n.slowestModelCopyBesideTimeToHeadersMs = Math.max(
          n.slowestModelCopyBesideTimeToHeadersMs,
          fe.slowestTimeToHeadersMs,
        )),
        Q !== void 0)
      )
        (n.slowestModelCopyBesideDownloadMs = Math.max(
          n.slowestModelCopyBesideDownloadMs,
          fe.slowestDownloadMs,
        )),
          (n.modelCopyBesideBytes += fe.downloadedBytes);
    }
    le.end();
  }
  let yt = performance.now(),
    wt = (I) =>
      SBo(I, UT, { timings: q }).catch((x) => (D(`inline ${e.file_uuid} threw: ${x}`), null)),
    Et = ge ? await wt(ge) : null,
    Se = je ?? Et ?? (R ? await wt(F) : null);
  if (
    ((n.slowestInlineImageBuildMs = Math.max(n.slowestInlineImageBuildMs, performance.now() - yt)),
    (n.slowestInlineImageResizeMs = Math.max(n.slowestInlineImageResizeMs, q.resizeMs)),
    (n.slowestInlineImagePngPaletteMs = Math.max(n.slowestInlineImagePngPaletteMs, q.pngPaletteMs)),
    (n.slowestInlineImageByteBudgetMs = Math.max(n.slowestInlineImageByteBudgetMs, q.byteBudgetMs)),
    Et)
  ) {
    if ((n.modelCopyCount++, it && ee !== void 0)) Ve(void 0, ee, "used");
  } else if (ce) {
    if (it) z = "image_build_failed";
    if (
      (n.modelCopyMissedCount++,
      (n.lastModelCopyMissedCause = ve),
      (n.lastModelCopyMissedHttpStatus = be),
      Se)
    )
      n.modelCopyMissedSentAsIsCount++;
  }
  if (Se && je === void 0) Dn(n, vHe(F), F, Se);
  let _e = Se ? xn(e, vHe(F)) : jt(e, T, V);
  _t(n, _e, e);
  let Ze = u ?? HA(),
    te = Ee(Ze, _e),
    ye = B(),
    It = k0() === null && !K(),
    ze = h && e.sha256 === void 0 && It,
    Ye = !h && It ? E : "off";
  if (Ye === "count") await Bn(te, F, n);
  let C =
    !h || e.sha256 !== void 0 ? "absent" : Xe === te ? "same" : ze ? await qe(te, F) : "absent";
  if (g?.aborted) return Pe(n, "stopped", 0);
  let me = performance.now(),
    H,
    we,
    Ne,
    et,
    rt = !1,
    rn = !1,
    Nt = !1;
  if (C === "same") n.unchangedOnDiskCount++;
  else if (C === "changed" || C === "unknown") n.keptChangedFileCount++, (Nt = !0);
  else if (
    !W &&
    ae() &&
    l !== void 0 &&
    Hr(ye) &&
    Hr(_e) &&
    (u === void 0 || u === HA()) &&
    (k0() !== null || SMe() === null)
  ) {
    let I = ut.userConfigDir("uploads", [ye, _e]),
      x,
      Q = At(Ye)
        ? await Ht(
            async () => {
              if (g?.aborted) return ((rt = !0), "failed");
              if (
                ((x = await Yn(
                  l,
                  _e,
                  {
                    servedPageCount: Be,
                    isServedAsPersonsOwn: Z,
                    fileUuid: e.file_uuid,
                    bearer: Qe(_),
                  },
                  I,
                  F,
                  { mode: 384, precondition: { type: "ifAbsent" } },
                )),
                x.ok)
              )
                return "published";
              let fe = O_(x.error);
              return x.error.code === "AlreadyExists" ||
                fe === "ELOOP" ||
                fe === "ENXIO" ||
                fe === "EISDIR"
                ? "taken"
                : "failed";
            },
            bt(te),
            _e,
            F,
            n,
            he,
          )
        : void 0;
    if (rt) return Pe(n, "stopped", 0);
    let se =
      x ??
      (await Yn(
        l,
        _e,
        { servedPageCount: Be, isServedAsPersonsOwn: Z, fileUuid: e.file_uuid, bearer: Qe(_) },
        I,
        F,
        ze ? { mode: 384, precondition: { type: "ifAbsent" } } : { mode: 384 },
      ));
    if (Q === "same") n.unchangedOnDiskCount++;
    else if (typeof Q === "object") et = Q;
    else if (ze && !se.ok && se.error.code === "AlreadyExists") we = w("storage_backend");
    else if (!se.ok)
      (H = bn(se.error)),
        (n.lastFailedWrite = {
          code: i_(O_(se.error)) ?? p(se.error.code),
          step: w("storage_backend"),
        });
  } else if (K())
    o1("inbound_attachment", te),
      (H = "refused: this session is diskless and writes no files to this machine's disk"),
      (n.lastFailedWrite = { code: w("diskless"), step: w("refused") });
  else {
    let I = w("mkdir");
    try {
      let x = await z0e(Ze);
      try {
        if (g?.aborted) return Pe(n, "stopped", 0);
        I = w("write");
        let Q = Ee(x.at, _e),
          se = !ze && !At(Ye);
        if (At(Ye)) {
          let fe = await yU(Q, F, 384),
            Ce = { renamesAfterALook: !1 };
          try {
            let Y = await Ht(
              async () => {
                if (g?.aborted) return ((rt = !0), "failed");
                return Pn(fe, Q, _e, F, n, Ce);
              },
              x.at,
              _e,
              F,
              n,
              he,
            );
            if (rt) return Pe(n, "stopped", 0);
            if (((rn = Y === "published"), Y === "same")) n.unchangedOnDiskCount++;
            else if (typeof Y === "object") et = Y;
          } finally {
            await bT(() => Xt(fe)).catch((Y) => {
              if (b(Y) !== "ENOENT")
                D(`the staged name of ${_e} could not be removed: ${Y}`), n.stagedNameLeftCount++;
            });
          }
        } else if (ze) {
          let fe = await yU(Q, F, 384);
          try {
            await Lt(fe, Q), n.linkedFileCount++;
          } catch (Ce) {
            if (b(Ce) === "EEXIST") we = w("link");
            else {
              if (
                (D(
                  `link(2) failed for ${_e} (${Ce}); looking at the name again${W ? "" : ", to rename into it only if it is free"}`,
                ),
                (Ne = await qe(Q, F)),
                Ne === "unknown" || (Ne === "absent" && W))
              )
                throw ((I = w("look_after_link")), Ce);
              (se = Ne === "absent"), (we = se ? void 0 : w("link"));
            }
          } finally {
            await bT(() => Xt(fe)).catch((Ce) => {
              D(`the staged name of ${_e} could not be removed: ${Ce}`), n.stagedNameLeftCount++;
            });
          }
        }
        if (se) {
          if ((await Po(Q, F, 384), ze)) n.renamedAfterLinkRefusedCount++;
        }
      } finally {
        await x.release();
      }
    } catch (x) {
      (H = `${x}`), (n.lastFailedWrite = { code: Zo(x) ?? w("unknown"), step: I });
    }
  }
  if (et !== void 0 && H === void 0)
    (H = et.why), (n.lastFailedWrite = { code: et.code, step: w("move_aside") });
  if (we !== void 0 && H === void 0)
    if (((Ne ??= await qe(te, F)), Ne === "same")) n.unchangedOnDiskCount++;
    else if (Ne === "changed" || Ne === "unknown") n.keptChangedFileCount++, (Nt = !0);
    else
      (H =
        "not saved: something that is not a regular file (a link, a pipe or a folder) has this name and was left as it is, or what had the name was gone when checked again"),
        (n.lastFailedWrite = { code: w("EEXIST"), step: we });
  if (((n.slowestWriteMs = Math.max(n.slowestWriteMs, performance.now() - me)), H !== void 0)) {
    if ((D(`write ${te} failed: ${H}`), n.failedWriteCount++, Se))
      return (n.inlinedImageNotSavedCount++, { imageBlock: Se });
    return { failure: "write", ...(rn ? void 0 : Mt(Ye, he, te, !1, et)) };
  }
  let uo = performance.now();
  if (
    ((ke ??= Qe(F)),
    (n.slowestHashAfterWriteMs = Math.max(n.slowestHashAfterWriteMs, performance.now() - uo)),
    o && e.sha256 === void 0 && k0() === null)
  )
    try {
      Qjr(await Ao(te), ke);
    } catch {
      D(`registration skipped for ${te}`);
    }
  if (
    (Wn(e, { path: te, size: F.length, sha256: ke, bearer: Qe(_) }, M),
    D(`resolved ${e.file_uuid} \u2192 ${te} (${F.length} bytes)`),
    Se)
  )
    return (
      D(`inlined ${e.file_uuid} (${F.length} bytes)`),
      { imageBlock: Se, path: te, sha256: ke, size: F.length }
    );
  let sn = W && Nt ? Vt(te) : Mt(Ye, he, te, !0);
  if (R)
    return (
      D(`inline ${e.file_uuid} fell back to @path ref`),
      { path: te, sha256: ke, size: F.length, inlineFellBack: !0, ...sn }
    );
  return { path: te, sha256: ke, size: F.length, ...sn };
}
function Wn(e, o, r) {
  let n = nn(r);
  if (n !== void 0) {
    if ((n.delete(Le(e.file_uuid)), n.size >= Oo)) {
      let s = n.keys().next().value;
      if (s !== void 0) n.delete(s);
    }
    n.set(Le(e.file_uuid), o);
  }
}
var ai = {
  download: "it could not be downloaded",
  digest_mismatch: "it failed integrity verification",
  write: "it could not be written to the uploads directory",
};
async function jAs(e, o, r, n, s, f, d, y, l, A, M = !0, u = !1, h = !1, g = !1, T = !0, E = !1) {
  if (e.length === 0)
    return { prefix: "", imageBlocks: [], inlinedImagePaths: [], deliveredCount: 0 };
  D(`resolving ${e.length} attachment(s)`);
  let v = Mfe().refusedEarly;
  if (v !== void 0 && v.size > 0) for (let C of e) v.delete(Le(C.file_uuid));
  let V = performance.now(),
    W = d !== !1 && !E && k0() === null && !K() && !0,
    O = !W ? void 0 : yI() ? "tell" : S("tengu_tidy_shelf", "tell"),
    X = !W
      ? void 0
      : O === "tell"
        ? f === void 0
          ? "tell"
          : "on"
        : O === "on" || O === "count"
          ? O
          : "off",
    P =
      yI() &&
      d !== !1 &&
      o &&
      r &&
      f === void 0 &&
      A === void 0 &&
      y === void 0 &&
      e.some((C) => C.is_image === !0 && C.sha256 === void 0) &&
      iTn() &&
      Un() &&
      Ls() &&
      !gt()
        ? b4l(ht())
        : void 0,
    _ = {
      slowestTimeToHeadersMs: 0,
      slowestDownloadMs: 0,
      slowestJoinWaitMs: 0,
      slowestInlineImageBuildMs: 0,
      slowestInlineImageResizeMs: 0,
      slowestInlineImagePngPaletteMs: 0,
      slowestInlineImageByteBudgetMs: 0,
      slowestWriteMs: 0,
      slowestHashAfterWriteMs: 0,
      downloadedBytes: 0,
      downloadTryCount: 0,
      answeredByGoCount: 0,
      recoveredFileCount: 0,
      recoveredLateFileCount: 0,
      lateTryCount: 0,
      failedDownloadCount: 0,
      outOfTimeFileCount: 0,
      slowestRetryAfterWaitMs: 0,
      retriedAfter401Count: 0,
      slowest401RefreshWaitMs: 0,
      failedWriteCount: 0,
      inlinedImageNotSavedCount: 0,
      unchangedOnDiskCount: 0,
      keptChangedFileCount: 0,
      linkedFileCount: 0,
      renamedAfterLinkRefusedCount: 0,
      stagedNameLeftCount: 0,
      overMemoryLimitFileCount: 0,
      idsBySavedName: new Map(),
      movedAsideFileCount: 0,
      wouldMoveAsideFileCount: 0,
      wouldLeaveSameFileCount: 0,
      slowestWouldMoveLookMs: 0,
      moveAsideFailedCount: 0,
      whatStandsAside: X,
      uploadsRootCode: k0() !== null ? 2 : bt(y ?? HA()) === SMe() ? 1 : 0,
      reusedFileCount: 0,
      prefetchedFileCount: 0,
      shortestSincePrefetchMs: void 0,
      joinedInFlightCount: 0,
      inlinedPngSourceCount: 0,
      inlinedPngSourceMaybeTransparentCount: 0,
      inlinedPngSourceSentAsJpegCount: 0,
      modelCopyCount: 0,
      modelCopyAheadOfOriginalCount: 0,
      modelCopyDecidedByHeaderCount: 0,
      lastWaitedForOriginalCause: void 0,
      modelCopyMissedCount: 0,
      modelCopyMissedSentAsIsCount: 0,
      lastModelCopyMissedCause: void 0,
      lastModelCopyMissedHttpStatus: void 0,
      modelCopyBesidePassedCount: 0,
      modelCopyBesideMissedCount: 0,
      lastModelCopyBesideMiss: void 0,
      modelCopyBesideUnneededCount: 0,
      slowestModelCopyBesideTimeToHeadersMs: 0,
      slowestModelCopyBesideDownloadMs: 0,
      modelCopyBesideBytes: 0,
      slowestModelCopyBesideWaitMs: 0,
      modelCopyBesideExtraImageTokens: 0,
      failedDownloads: {},
    },
    R = e.filter((C) => typeof C.sha256 === "string"),
    j = oo(e);
  if (h7t()) await Bte();
  if (!(f?.accessToken ?? (ae() && s !== void 0 ? await bN(s) : u9()))) {
    D("skip: no oauth token");
    let C = { ...Hn(e.slice(0, j), 0, 0, _, V), ...$n(l, y) };
    a("bridge_attachment_resolve", "no_token", C),
      J("warn", "bridge_attachment_download_timing", {
        outcome: "no_token",
        should_query: d,
        ...(E && { resends_a_prompt: 1 }),
        ...C,
      });
    let me = jOt(
      e.filter((H) => typeof H.sha256 !== "string"),
      "no_token",
    );
    if (R.length > 0) {
      let H = R.length - K0e,
        we = H > 0 ? R.slice(0, K0e) : R;
      izs("bridge", we.length, 0);
      let Ne = H > 0 ? " " + iBr(H) : "";
      return {
        prefix:
          we
            .map((rt) => sBr(rt.file_name, "it could not be downloaded (not signed in)"))
            .join(" ") +
          Ne +
          (me.length > 0 ? " " + Gt(me.length, me.length) : "") +
          " ",
        imageBlocks: [],
        inlinedImagePaths: [],
        deliveredCount: 0,
        ...(me.length > 0 && { missingFiles: me }),
      };
    }
    return {
      prefix: Gt(me.length, me.length) + " ",
      imageBlocks: [],
      inlinedImagePaths: [],
      deliveredCount: 0,
      missingFiles: me,
    };
  }
  let z = [],
    N = e,
    pe = N.length > j;
  if (pe) {
    if ((D(`dropping ${N.length - j} attachment(s) over the ${j} cap`), R.length > 0))
      z.push(iBr(N.length - j));
    N = N.slice(0, j);
  }
  let he = o && r,
    F = f === void 0 && A === void 0 && T,
    Be = F && N.length > Kt,
    Z =
      o && d !== !1 && !E && F && !Be && y === void 0
        ? () => {
            let C = Mfe().lateTries;
            return N.every((me) => C?.fileUuids.has(me.file_uuid)) ? C : void 0;
          }
        : void 0,
    ke = Jt(V),
    Xe = Hl(Kt, (C) => {
      let me = new AbortController();
      return si(
        C,
        o,
        he,
        _,
        d === !1 ? cBi.noTurn : cBi.startsTurn,
        M,
        F,
        ke,
        n,
        s,
        f,
        y,
        d === !1 || E,
        A,
        u,
        X,
        P !== void 0
          ? {
              limits: P,
              start: (H) => {
                let we = {
                  slowestTimeToHeadersMs: 0,
                  slowestDownloadMs: 0,
                  downloadedBytes: 0,
                  answeredByGoCount: 0,
                };
                return {
                  timing: we,
                  end: () => me.abort(),
                  outcome: Tt({
                    fileUuid: C.file_uuid,
                    baseUrl: void 0,
                    modelCopy: !0,
                    forPrefetch: !1,
                    maxBytes: _sa,
                    spillTo: void 0,
                    token: H,
                    abort: me,
                    quietLimitMs: en,
                    endsAt: ke,
                    totals: we,
                    admitBytes: () => !0,
                  }),
                };
              },
            }
          : void 0,
        g,
        E,
        Z,
      )
        .then(async (H) => {
          if ("path" in H) await Lbl(C.file_uuid, H.path);
          return H;
        })
        .finally(() => {
          if ((me.abort(), Be)) Nn(C);
        });
    }),
    Je;
  try {
    Je = await Promise.all(N.map((C) => Xe(C)));
  } finally {
    for (let C of F ? N : []) Nn(C);
  }
  let He = [],
    Oe = [],
    Re = [],
    le = [],
    q = 0,
    ce = 0,
    ge = 0,
    ve = !1,
    be = [],
    it = 0,
    je = [],
    yt = [],
    wt = [],
    Et = h && Je.some((C) => "imageBlock" in C) && S("tengu_plain_locket", !0) !== !1;
  Je.forEach((C, me) => {
    let H = L(N, me),
      we = typeof H.sha256 === "string";
    if (we) ce++;
    if ("path" in C) {
      if (
        (yt.push({
          file_uuid: H.file_uuid,
          path: C.path,
          inlined: "imageBlock" in C,
          ...("imageBlock" in C && Et && pt(H.file_name) !== "" && { name: $0t(H.file_name) }),
        }),
        he && H.sha256 === void 0 && H.project_folder_name)
      )
        wt.push({ name: H.project_folder_name, path: C.path });
    }
    if ("imageBlock" in C) {
      if ((Oe.push(C.imageBlock), le.push(H.file_uuid), "path" in C)) Re.push(C.path);
    } else if ("path" in C) {
      if ((He.push(`@"${C.path}"`), C.inlineFellBack)) q++;
      if (we) ge++;
      if (C.aside !== void 0) je.push(C.aside), z.push(fVn(C.aside));
    } else {
      if (C.failure === "digest_mismatch") ve = !0;
      if (we) {
        if ((z.push(sBr(H.file_name, ai[C.failure])), C.aside !== void 0))
          je.push(C.aside), z.push(fVn(C.aside));
      } else if (
        (be.push({
          file_uuid: H.file_uuid,
          reason: C.failure === "write" ? "write" : (C.cause ?? "download"),
          ...(C.tokenRefused && { tokenRefused: !0 }),
          ...(C.mayPass && { mayPass: !0 }),
        }),
        C.aside !== void 0)
      )
        it++, je.push(C.aside), z.push(fVn(C.aside));
    }
  }),
    await BAs(wt);
  let Se = R.length === 0 ? e.slice(j) : [];
  if (be.length > 0 || Se.length > 0) {
    be.push(...jOt(Se, "count_cap"));
    let C = be.length - it;
    if (C > 0) z.push(Gt(C, N.length - ce + Se.length));
  }
  if (Se.length > 0) z.push(`[a message takes at most ${j} attachments]`);
  let _e = _.lastFailedWrite?.code === "ENOSPC" && be.some((C) => C.reason === "write");
  if (_e) z.push(`[${GAs}]`), WAs(be);
  if (ce > 0) izs("bridge", ce, ge);
  let Ze = He.length + Oe.length,
    te = { ...Hn(N, Ze, Oe.length, _, V), ...$n(l, y) },
    ye;
  if (Ze === 0)
    (ye = ve ? "digest_mismatch" : "all_failed"), m("bridge_attachment_resolve", ye, te);
  else if (Ze < N.length)
    (ye = ve ? "digest_mismatch" : "partial_failed"), a("bridge_attachment_resolve", ye, te);
  else if (pe) (ye = "over_count_cap"), a("bridge_attachment_resolve", ye, te);
  else if (_.inlinedImageNotSavedCount > 0)
    (ye = "inlined_image_not_saved"), a("bridge_attachment_resolve", ye, te);
  else (ye = "ok"), c("bridge_attachment_resolve", te);
  let It = (ye !== "ok" && ye !== "over_count_cap") || _.failedWriteCount > 0;
  if (
    (J(It ? "warn" : "info", "bridge_attachment_download_timing", {
      outcome: ye,
      should_query: d,
      ...(E && { resends_a_prompt: 1 }),
      ...te,
    }),
    q > 0)
  )
    a("bridge_attachment_inline_image", "fallback_path_ref");
  else if (Oe.length > 0) c("bridge_attachment_inline_image");
  if (_.modelCopyMissedCount > 0)
    a(
      "bridge_attachment_model_copy",
      _.modelCopyMissedSentAsIsCount < _.modelCopyMissedCount
        ? "fallback_path_ref"
        : "fallback_original",
    );
  else if (_.modelCopyCount > 0) c("bridge_attachment_model_copy");
  let ze = {
    model_copy_beside_passed_count: _.modelCopyBesidePassedCount,
    model_copy_beside_missed_count: _.modelCopyBesideMissedCount,
    model_copy_beside_extra_image_tokens: _.modelCopyBesideExtraImageTokens,
    slowest_model_copy_beside_time_to_headers_ms: Math.round(
      _.slowestModelCopyBesideTimeToHeadersMs,
    ),
    slowest_model_copy_beside_download_ms: Math.round(_.slowestModelCopyBesideDownloadMs),
    approx_model_copy_beside_bytes: Number(_.modelCopyBesideBytes.toPrecision(2)),
    slowest_model_copy_beside_wait_ms: Math.round(_.slowestModelCopyBesideWaitMs),
  };
  if (_.lastModelCopyBesideMiss !== void 0)
    a("bridge_attachment_model_copy_beside", _.lastModelCopyBesideMiss, ze);
  else if (_.modelCopyBesidePassedCount > 0) c("bridge_attachment_model_copy_beside", ze);
  let Ye = [...He, ...z];
  return {
    prefix: Ye.length > 0 ? Ye.join(" ") + " " : "",
    imageBlocks: Oe,
    inlinedImagePaths: _.inlinedImageNotSavedCount > 0 ? [] : Re,
    ...(le.length > 0 && { imageFileUuids: le }),
    deliveredCount: Ze,
    ...(be.length > 0 && { missingFiles: be }),
    ...(je.length > 0 && { asideOutcomes: je }),
    ...(_e && { noSpace: _e }),
    ...(yt.length > 0 && { writtenFiles: yt }),
    timing: {
      timeToHeadersMs: Math.round(_.slowestTimeToHeadersMs),
      downloadMs: Math.round(_.slowestDownloadMs),
      joinWaitMs: Math.round(_.slowestJoinWaitMs),
      imageBuildMs: Math.round(_.slowestInlineImageBuildMs),
      approxDownloadedBytes: Number(_.downloadedBytes.toPrecision(2)),
      prefetchedFileCount: _.prefetchedFileCount,
      modelCopyCount: _.modelCopyCount,
      modelCopyAheadOfOriginalCount: _.modelCopyAheadOfOriginalCount,
      modelCopyDecidedByHeaderCount: _.modelCopyDecidedByHeaderCount,
      ...(_.lastWaitedForOriginalCause !== void 0 && {
        lastWaitedForOriginalCause: _.lastWaitedForOriginalCause,
      }),
      modelCopyMissedCount: _.modelCopyMissedCount,
      modelCopyMissedSentAsIsCount: _.modelCopyMissedSentAsIsCount,
      ...(_.lastModelCopyMissedCause !== void 0 && {
        lastModelCopyMissedCause: _.lastModelCopyMissedCause,
      }),
      ...(_.lastModelCopyMissedHttpStatus !== void 0 && {
        lastModelCopyMissedHttpStatus: _.lastModelCopyMissedHttpStatus,
      }),
      downloadTryCount: _.downloadTryCount,
      answeredByGoCount: _.answeredByGoCount,
      recoveredFileCount: _.recoveredFileCount,
      recoveredLateFileCount: _.recoveredLateFileCount,
      lateTryCount: _.lateTryCount,
      failedDownloadCount: _.failedDownloadCount,
      outOfTimeFileCount: _.outOfTimeFileCount,
      ...(_.failedDownloads.last_failed_http_status !== void 0 && {
        lastFailedHttpStatus: _.failedDownloads.last_failed_http_status,
      }),
      retryAfterWaitMs: Math.round(_.slowestRetryAfterWaitMs),
      secondAskFlagMs: Bt(),
      usesEventsPool: Ut(),
      ...(_.shortestSincePrefetchMs !== void 0 && {
        sincePrefetchMs: Math.round(_.shortestSincePrefetchMs),
      }),
    },
  };
}
function no(e, o) {
  if (!o) return e;
  if (typeof e === "string") return azs(e, o);
  let r = e.findLastIndex((n) => n.type === "text");
  if (r !== -1) {
    let n = L(e, r);
    if (n.type === "text")
      return [...e.slice(0, r), { ...n, text: azs(n.text, o) }, ...e.slice(r + 1)];
  }
  return [...e, { type: "text", text: o.trimEnd() }];
}
function di(e, o) {
  if (o.length === 0) return e;
  let r = typeof e === "string" ? (e.trim() === "" ? [] : [{ type: "text", text: e }]) : dia(e);
  return [...o, ...r];
}
function jOt(e, o) {
  return e.map((r) => ({ file_uuid: r.file_uuid, reason: o }));
}
function WAs(e) {
  for (let o of e) if (o.reason === "write") o.noSpace = !0;
}
function uVn(e, o, r, n = !1, s = !1) {
  let f = EN(e);
  if (f.length === 0 || f.length > oo(f)) return;
  let d = [];
  for (let l of f) {
    let A = eo(l, n) ? oQn(l.file_uuid) : l.file_uuid.slice(0, 8).replace(/[^a-zA-Z0-9_-]/g, "_");
    if (A === "") return;
    let M = xHt(A, s ? G1o(l.file_name) : $0t(l.file_name));
    d.push(Ee(r, M));
  }
  let y = d.map((l) => `@"${l}"`);
  return { content: no(o ?? "", y.join(" ") + " "), refs: y, paths: d };
}
async function BRo(e, o, r, n, s, f, d, y = !0, l = !1, A = !1, M = !0) {
  let u = o ?? "",
    h = EN(e),
    g = typeof e === "object" && e !== null && "inbound_origin" in e ? e.inbound_origin : void 0,
    T = h.length === 0 && r && (g === void 0 || g === null) ? Irt(e) : [],
    E = h.length > 0 ? h : T;
  if (E.length === 0) return { content: u, inlinedImagePaths: [] };
  let v = r && !(typeof u === "string" && fce(u)),
    {
      prefix: V,
      imageBlocks: W,
      deliveredCount: O,
      ...X
    } = await jAs(
      E,
      r,
      v,
      n,
      s,
      void 0,
      m1o(e),
      f,
      d,
      void 0,
      y,
      l,
      g === void 0 || g === null || (typeof g === "string" && !B0t(g)),
      A,
      M,
      T.length > 0,
    );
  if (O === 0 && typeof u === "string" && u.trim() === "") return { content: V.trimEnd(), ...X };
  return { content: di(no(u, V), W), ...X };
}
function Nn(e) {
  let o = Mfe(),
    r = Le(e.file_uuid),
    n = o.byFileUuid.get(r);
  if (n?.taken !== void 0 && n.settledAt !== void 0) o.byFileUuid.delete(r);
}
function oo(e) {
  return e.every((o) => o.sha256 === void 0) ? Bo : K0e;
}
var ui = { off: 0, count: 1, on: 2, tell: 3 };
function At(e) {
  return e === "on" || e === "tell";
}
function Mt(e, o, r, n, s) {
  if (e !== "tell") return;
  let [f, ...d] = o.map((y) => Ee(bt(r), y, pt(r)));
  if (f !== void 0) return { aside: { path: r, saved: n, keptAt: [f, ...d] } };
  return s?.leavesADifferentFile === !0 && !n ? Vt(r) : void 0;
}
function Vt(e) {
  return { aside: { path: e, saved: !1, keptAt: [] } };
}
function fVn({ path: e, saved: o, keptAt: [r, n] }, s = !1) {
  if (r === void 0) {
    let l = `: "${e}" holds something else (possibly a copy changed during this session), which was left in place`;
    return s ? `A file attached to a user message was not saved${l}` : `[attachment not saved${l}]`;
  }
  let d = `(possibly a copy changed during this session) was moved to "${r}"${n === void 0 ? "" : `, and what then stood there was moved to "${n}"`}`;
  if (o) {
    let l = ` "${e}"; what was at that path ${d}`;
    return s
      ? `A file attached to a user message was saved to${l}`
      : `[saved the attached file to${l}]`;
  }
  let y = `, so what was just sent is not available; what was at "${e}" until now ${d}`;
  return s ? `A file attached to a user message was not saved${y}` : `[attachment not saved${y}]`;
}
function uBi(e) {
  if (!e || !Un() || !(US() || ls() === "remote_cowork")) return "off";
  return S("tengu_slate_marten", !1) === !0 ? "on_with_pdfs" : "on";
}
function $n(e, o) {
  return e === void 0
    ? {}
    : {
        ahead_of_files_flag_on: e === "off" ? 0 : 1,
        ahead_of_files_on_with_pdfs: e === "on_with_pdfs" ? 1 : 0,
        queued_ahead_of_files: o === void 0 ? 0 : 1,
      };
}
function Hn(e, o, r, n, s) {
  let f = 0,
    d = 0,
    y = 0;
  for (let l of n.idsBySavedName.values())
    if (((y += U(l, (A) => oi.test(A))), l.length > 1))
      (f += l.length), (d += U(l, (A) => U(l, (M) => M === A) > 1));
  return {
    file_count: e.length,
    resolved_count: o,
    download_try_count: n.downloadTryCount,
    recovered_file_count: n.recoveredFileCount,
    recovered_late_file_count: n.recoveredLateFileCount,
    late_try_count: n.lateTryCount,
    out_of_time_file_count: n.outOfTimeFileCount,
    slowest_retry_after_wait_ms: Math.round(n.slowestRetryAfterWaitMs),
    reused_file_count: n.reusedFileCount,
    prefetched_file_count: n.prefetchedFileCount,
    joined_in_flight_count: n.joinedInFlightCount,
    inlined_image_count: r,
    ...sTn(e),
    inlined_png_source_count: n.inlinedPngSourceCount,
    inlined_png_source_maybe_transparent_count: n.inlinedPngSourceMaybeTransparentCount,
    inlined_png_source_sent_as_jpeg_count: n.inlinedPngSourceSentAsJpegCount,
    approx_downloaded_bytes: Number(n.downloadedBytes.toPrecision(2)),
    duration_ms: Math.round(performance.now() - s),
    slowest_time_to_headers_ms: Math.round(n.slowestTimeToHeadersMs),
    slowest_download_ms: Math.round(n.slowestDownloadMs),
    slowest_join_wait_ms: Math.round(n.slowestJoinWaitMs),
    slowest_inline_image_build_ms: Math.round(n.slowestInlineImageBuildMs),
    slowest_inline_image_resize_ms: Math.round(n.slowestInlineImageResizeMs),
    slowest_inline_image_png_palette_ms: Math.round(n.slowestInlineImagePngPaletteMs),
    slowest_inline_image_byte_budget_ms: Math.round(n.slowestInlineImageByteBudgetMs),
    slowest_write_ms: Math.round(n.slowestWriteMs),
    slowest_hash_after_write_ms: Math.round(n.slowestHashAfterWriteMs),
    ...n.failedDownloads,
    ...(n.retriedAfter401Count > 0 && { retried_after_401_count: n.retriedAfter401Count }),
    ...(n.slowest401RefreshWaitMs > 0 && {
      slowest_401_refresh_wait_ms: Math.round(n.slowest401RefreshWaitMs),
    }),
    ...(n.failedWriteCount > 0 && { failed_write_count: n.failedWriteCount }),
    ...(n.inlinedImageNotSavedCount > 0 && {
      inlined_image_not_saved_count: n.inlinedImageNotSavedCount,
    }),
    ...(n.lastFailedWrite !== void 0 && {
      last_failed_write_code: n.lastFailedWrite.code,
      last_failed_write_step: n.lastFailedWrite.step,
    }),
    ...(n.unchangedOnDiskCount > 0 && { unchanged_on_disk_count: n.unchangedOnDiskCount }),
    ...(n.keptChangedFileCount > 0 && { kept_changed_file_count: n.keptChangedFileCount }),
    ...(n.linkedFileCount > 0 && { linked_file_count: n.linkedFileCount }),
    ...(n.renamedAfterLinkRefusedCount > 0 && {
      renamed_after_link_refused_count: n.renamedAfterLinkRefusedCount,
    }),
    ...(n.stagedNameLeftCount > 0 && { staged_name_left_count: n.stagedNameLeftCount }),
    ...(n.overMemoryLimitFileCount > 0 && {
      over_memory_limit_file_count: n.overMemoryLimitFileCount,
    }),
    ...(n.movedAsideFileCount > 0 && { moved_aside_file_count: n.movedAsideFileCount }),
    ...(n.wouldMoveAsideFileCount > 0 && {
      would_move_aside_file_count: n.wouldMoveAsideFileCount,
    }),
    ...(n.wouldLeaveSameFileCount > 0 && {
      would_leave_same_file_count: n.wouldLeaveSameFileCount,
    }),
    ...(n.slowestWouldMoveLookMs > 0 && {
      slowest_would_move_look_ms: Math.round(n.slowestWouldMoveLookMs),
    }),
    ...(n.moveAsideFailedCount > 0 && { move_aside_failed_count: n.moveAsideFailedCount }),
    ...(f > 0 && { shared_saved_name_file_count: f, shared_saved_name_same_id_file_count: d }),
    ...(y > 0 && { time_ordered_id_file_count: y }),
    uploads_root_code: n.uploadsRootCode,
    ...(n.whatStandsAside !== void 0 && { move_aside_mode_code: ui[n.whatStandsAside] }),
    ...(n.modelCopyBesidePassedCount > 0 && {
      model_copy_beside_passed_count: n.modelCopyBesidePassedCount,
    }),
    ...(n.modelCopyBesideMissedCount > 0 && {
      model_copy_beside_missed_count: n.modelCopyBesideMissedCount,
    }),
    ...(n.lastModelCopyBesideMiss !== void 0 && {
      last_model_copy_beside_miss_code: ni[n.lastModelCopyBesideMiss],
    }),
    ...(n.modelCopyBesideUnneededCount > 0 && {
      model_copy_beside_unneeded_count: n.modelCopyBesideUnneededCount,
    }),
  };
}
function jn(e, o) {
  return (
    e.failedWriteCount++,
    (e.lastFailedWrite = { code: Zo(o) ?? w("unknown"), step: w("write_during_download") }),
    { failure: "write" }
  );
}
var li = new Set([404, 410]);
function Pe(e, o, r, n, s = !1) {
  e.failedDownloadCount++;
  let f = e.failedDownloads,
    d = Jo[o];
  if (((f[d] = (f[d] ?? 0) + 1), r > 0)) f.partway_failed_count = (f.partway_failed_count ?? 0) + 1;
  if (n !== void 0) f.last_failed_http_status = n;
  if (o === "too_large" || o === "no_token") return { failure: "download", cause: o };
  return {
    failure: "download",
    ...(o === "http_status" && li.has(n) && { cause: "not_found" }),
    ...(o === "http_status" && n === 401 && { tokenRefused: !0 }),
    ...(s && { mayPass: !0 }),
  };
}
function nn(e) {
  return e === void 0 && k0() === null ? $Ka() : void 0;
}
function mgn(e, o) {
  let r = nn(o)?.get(Le(e));
  return r !== void 0 && bt(r.path) === HA() ? r : void 0;
}
function Le(e) {
  return ct(e) === null ? e : e.toLowerCase();
}
function io() {
  return In("tengu_dapper_brooks", !1);
}
function ro() {
  return S("tengu_twinkling_hoare", !1) === !0;
}
function zn(e, o) {
  let r = !o && ro();
  if (r) e.earlyReadsStopped = !0;
  return r;
}
function fi() {
  let e = S("tengu_hazel_lantern", 0),
    o = We(),
    r = o ? Do : Mn.max;
  if (typeof e !== "number" || !(e > 0)) return { ms: r, repeatRenews: !1 };
  return { ms: Math.min(r, Math.max(Mn.min, Math.round(e * 1000))), repeatRenews: !o };
}
function fBi(e, { issuedAt: o, credentials: r, onlyThese: n = !1, isUnstoredFrame: s = !1 }) {
  if (gt()) return 0;
  let f = io();
  if (!f.value)
    return (
      lht("bridge_attachment_prefetch_flag_off", {
        file_count: e.length,
        flag_served: Ko[f.source],
      }),
      0
    );
  let d = Mfe(),
    y = fi(),
    l = {
      file_count: e.length,
      started_count: 0,
      already_present_count: 0,
      held_limit_count: 0,
      start_budget_count: 0,
      skipped_count: 0,
    },
    A = 0,
    M = 0,
    u = 0,
    h = 0;
  if (d.earlyReadsStopped === !0 && !ro())
    (d.earlyReadsStopped = void 0), (d.earlyReadsStopReported = void 0);
  let g = d.earlyReadsStopped === !0,
    T = new Set(),
    E = Date.now() - o,
    v = E > Math.max(xo * y.ms, Vn),
    V = v ? [] : e.slice(0, K0e);
  if (((l.skipped_count = e.length - V.length), n && !v)) {
    let _ = new Set(e.map((R) => Le(R.file_uuid)));
    for (let [R, j] of d.byFileUuid)
      if (!_.has(R) && j.release !== void 0 && !j.taken) j.release("dropped_unused"), M++;
  }
  for (let _ of V) {
    let R = Le(_.file_uuid);
    if (ct(_.file_uuid) === null || (_.file_size !== void 0 && _.file_size > dBi)) {
      l.skipped_count++;
      continue;
    }
    let j = d.refusedEarly?.get(R);
    if (j !== void 0) {
      if (performance.now() - j < Yo) {
        u++;
        continue;
      }
      d.refusedEarly?.delete(R);
    }
    let ee = d.byFileUuid.get(R);
    if (ee !== void 0 || mgn(_.file_uuid, void 0) !== void 0) {
      if (
        (l.already_present_count++,
        y.repeatRenews && ee?.release !== void 0 && !ee.taken && !T.has(R))
      )
        xt(ee, y.ms), T.add(R), A++;
      continue;
    }
    if (g) {
      h++;
      continue;
    }
    let z = ci(_.file_size),
      N = mi(d, z);
    if (N === "held_limit") l.held_limit_count++;
    else if (N === "start_budget") l.start_budget_count++;
    else
      hi(d, R, _.file_uuid, z, _.is_image === !0, r, y.ms, y.repeatRenews),
        T.add(R),
        l.started_count++;
  }
  let W = Ft(d),
    O = {
      ...l,
      age_ms: Math.round(E),
      held_file_count: W.count,
      approx_held_bytes: Number(W.bytes.toPrecision(2)),
      ...(y.repeatRenews && {
        hold_ms: y.ms,
        refreshed_count: A,
        renewed_since_last_report: d.renewalsNotYetReported ?? 0,
      }),
      ...(n && { only_these: !0, dropped_count: M }),
      ...(u > 0 && { refused_before_count: u }),
      ...(h > 0 && { early_reads_stopped_count: h }),
    },
    X = d.earlyReadsStopReported === !0 ? h : 0;
  if (A + u + X > 0 && A === l.already_present_count && l.file_count === A + u + X && M === 0)
    return ((d.renewalsNotYetReported = (d.renewalsNotYetReported ?? 0) + A), 0);
  if (((d.renewalsNotYetReported = 0), h > 0)) d.earlyReadsStopReported = !0;
  let P = s ? { ...O, lane: w("stream") } : O;
  if (v) a("bridge_attachment_prefetch", "stale", P);
  else if (h > 0) a("bridge_attachment_prefetch", "mark_unseen_stop", P);
  else if (l.held_limit_count > 0) a("bridge_attachment_prefetch", "held_limit", P);
  else if (l.start_budget_count > 0) a("bridge_attachment_prefetch", "start_budget", P);
  else c("bridge_attachment_prefetch", P);
  return (
    lht(
      l.started_count > 0
        ? "bridge_attachment_prefetch_started"
        : "bridge_attachment_prefetch_not_started",
      { ...O, stale: v },
    ),
    l.started_count
  );
}
function lht(e, o) {
  J("info", e, o);
}
function ci(e) {
  return e !== void 0 && e > 0 ? e : 0;
}
function mi(e, o) {
  let r = performance.now(),
    n = e.recentPrefetchStarts;
  while (n.length > 0 && r - n[0] >= Xo) n.shift();
  let s = Ft(e);
  if (s.count >= Ro || s.bytes + o > St()) return "held_limit";
  return n.length < Zn ? "ok" : "start_budget";
}
function Ft(e) {
  let o = 0,
    r = 0,
    n = 0;
  for (let s of e.byFileUuid.values())
    if (s.startedBy === "prefetch" && !s.taken)
      o++,
        (r += s.settledAt === void 0 ? Math.max(s.receivedBytes, s.statedBytes) : s.receivedBytes),
        (n += s.receivedBytes + (s.modelCopy?.receivedBytes ?? 0));
  return { count: o, bytes: r, inMemory: n };
}
function _i(e) {
  let o = [...e.byFileUuid.values()]
    .filter((r) => (r.modelCopy?.receivedBytes ?? 0) > 0)
    .sort((r, n) => (n.modelCopy?.startedAt ?? 0) - (r.modelCopy?.startedAt ?? 0));
  for (let r of o) {
    if (Ft(e).inMemory <= St()) return;
    if (r.modelCopy !== void 0) Ve(r, r.modelCopy, "held_limit");
  }
}
function Ve(e, o, r) {
  if (o.reported) return;
  if (((o.reported = !0), e?.modelCopy === o)) e.modelCopy = void 0;
  o.abort.abort();
  let n = o.settled;
  (o.settled = void 0), (o.outcome = Promise.resolve({ failure: "stopped" }));
  let s = n !== void 0 && "failure" in n ? n : null,
    f = {
      duration_ms: Math.round((o.settledAt ?? performance.now()) - o.startedAt),
      ...(s?.httpStatus !== void 0 && { http_status: s.httpStatus }),
      ...(o.markSeen !== void 0 && { mark_seen: o.markSeen }),
    };
  if (r === "used") {
    c("bridge_attachment_prefetch_model_copy", f);
    return;
  }
  a("bridge_attachment_prefetch_model_copy", s?.failure === r && on(s) ? "no_answer" : r, f);
}
function pi(e) {
  e.release?.("expired_unused");
}
function xt(e, o) {
  clearTimeout(e.expiry), (e.expiry = setTimeout(pi.bind(void 0, e), o)), e.expiry.unref();
}
function hi(e, o, r, n, s, f, d, y) {
  let l = new AbortController(),
    A = !1,
    M = Tt({
      fileUuid: r,
      baseUrl: void 0,
      modelCopy: !1,
      forPrefetch: !0,
      maxBytes: dBi,
      spillTo: void 0,
      quietLimitMs: Wt,
      endsAt: Jt(performance.now()),
      token: async () => {
        let h = await bN(f);
        if (h) u.bearer = Qe(h);
        return h;
      },
      abort: l,
      totals: void 0,
      onServed: (h) => {
        let g = zn(e, h);
        lht("bridge_attachment_prefetch_served", {
          mark_seen: h,
          ...(!h && { stops_early_reads: g }),
        });
      },
      admitBytes: (h) => {
        if (((u.receivedBytes = h), u.taken)) return !0;
        let g = Ft(e);
        if (g.bytes <= St()) {
          if (g.inMemory > St()) _i(e);
          return !0;
        }
        return ((u.receivedBytes = 0), (u.statedBytes = 0), !1);
      },
    }),
    u = so("prefetch", l, M, void 0);
  if (
    ((u.statedBytes = n),
    (u.release = (h) => {
      if (e.byFileUuid.get(o) !== u || u.taken) return;
      if (h === "expired_unused" && y && u.settledAt === void 0) {
        xt(u, d);
        return;
      }
      if (
        ((A = !0),
        clearTimeout(u.expiry),
        e.byFileUuid.delete(o),
        l.abort(),
        u.modelCopy !== void 0)
      )
        Ve(u, u.modelCopy, h);
      let g = {
        download_finished: u.settledAt !== void 0,
        approx_bytes: Number(u.receivedBytes.toPrecision(2)),
        ...(h === "dropped_unused" && { held_for_ms: Math.round(performance.now() - u.startedAt) }),
      };
      a("bridge_attachment_prefetch_download", h, g), lht(`bridge_attachment_prefetch_${h}`, g);
    }),
    xt(u, d),
    e.recentPrefetchStarts.push(u.startedAt),
    e.byFileUuid.set(o, u),
    M.then((h) => {
      if (!("failure" in h)) {
        if (y && e.byFileUuid.get(o) === u && !u.taken) xt(u, d);
        return;
      }
      if (e.byFileUuid.get(o) === u && !u.taken) {
        if ((e.byFileUuid.delete(o), clearTimeout(u.expiry), u.modelCopy !== void 0))
          Ve(u, u.modelCopy, "original_failed");
      }
      let g = h.failure === "http_status" && h.httpStatus === jo;
      if (g && !u.taken) {
        let O = (e.refusedEarly ??= new Map());
        if ((O.delete(o), O.size >= zo)) O.delete(O.keys().next().value ?? o);
        O.set(o, performance.now());
      }
      if (A) return;
      let T = {
          duration_ms: Math.round(performance.now() - u.startedAt),
          ...(h.httpStatus !== void 0 && { http_status: h.httpStatus }),
        },
        E = on(h),
        v = E ? "no_answer" : h.failure;
      if (g) {
        a("bridge_attachment_prefetch_download", "refused_early", T),
          lht("bridge_attachment_prefetch_failed", { ...T, failure_code: Vo });
        return;
      }
      let V = u.taken,
        W = V?.by === "joiner" && V.bearer === u.bearer && ao(u, V.at);
      if (W) m("bridge_attachment_prefetch_download", v, T);
      else a("bridge_attachment_prefetch_download", v, T);
      lht(W ? "bridge_attachment_prefetch_failed_file_lost" : "bridge_attachment_prefetch_failed", {
        ...T,
        failure_code: E ? Qo : qo[h.failure],
      });
    }).catch(i),
    Dt() && s && tn(n) && e.recentPrefetchStarts.length <= Go)
  ) {
    let h = new AbortController(),
      g = {
        outcome: Tt({
          fileUuid: r,
          baseUrl: void 0,
          modelCopy: !0,
          forPrefetch: !0,
          maxBytes: UT.targetRawSize,
          spillTo: void 0,
          quietLimitMs: en,
          endsAt: Jt(performance.now()),
          token: async () => {
            let T = await bN(f);
            if (T) g.bearer = Qe(T);
            return T;
          },
          abort: h,
          totals: void 0,
          onServed: (T) => {
            (g.markSeen = T), zn(e, T);
          },
          admitBytes: (T) => {
            if (u.modelCopy !== g) return !0;
            if (((g.receivedBytes = T), Ft(e).inMemory <= St())) return !0;
            return (Ve(u, g, "held_limit"), !1);
          },
        }),
        settled: void 0,
        settledAt: void 0,
        abort: h,
        bearer: void 0,
        markSeen: void 0,
        receivedBytes: 0,
        startedAt: performance.now(),
        reported: !1,
      };
    (u.modelCopy = g),
      g.outcome
        .then((T) => {
          if (((g.settledAt = performance.now()), g.reported)) return;
          if (((g.settled = T), "failure" in T && u.modelCopy === g)) Ve(u, g, T.failure);
        })
        .catch(i);
  }
}
function so(e, o, r, n) {
  let s = {
    startedBy: e,
    bytes: r.then((f) => {
      if (((s.settledAt = performance.now()), "failure" in f))
        return ((s.failure = f.failure), (s.headersTimedOut = on(f)), null);
      if ("writeFailed" in f) return ((s.failure = "error"), (s.writeFailed = f.writeFailed), null);
      if (!("data" in f)) return null;
      return (
        (s.servedPageCount = f.servedPageCount),
        (s.servedAsPersonsOwn = f.servedAsPersonsOwn === !0),
        f.data
      );
    }),
    startedAt: performance.now(),
    settledAt: void 0,
    failure: void 0,
    headersTimedOut: !1,
    receivedBytes: 0,
    statedBytes: 0,
    servedPageCount: void 0,
    servedAsPersonsOwn: !1,
    abort: o,
    taken: e === "message" ? { by: "starter" } : void 0,
    expiry: void 0,
    bearer: n,
  };
  return s;
}
function ao(e, o) {
  let r = (e.settledAt ?? performance.now()) - o;
  if (e.failure === void 0) return !1;
  if (e.startedBy === "prefetch" && e.failure === "too_large") return !Qn();
  return e.startedBy !== "prefetch" || (e.receivedBytes > 0 && e.failure !== "stalled" && r > qn);
}
function gi(e, o, r) {
  if (e.taken) return !1;
  return ((e.taken = { by: "joiner", at: o, bearer: r }), clearTimeout(e.expiry), !0);
}
function bi(e, o, { inFlight: r, passes: n, sameBearer: s, waitedMs: f }) {
  let d = {
    in_flight: r,
    waited_ms: Math.round(f),
    download_ms: Math.round((e.settledAt ?? performance.now()) - e.startedAt),
    approx_bytes: Number(o.length.toPrecision(2)),
  };
  if (n)
    c("bridge_attachment_prefetch_download", d),
      lht(
        r ? "bridge_attachment_prefetch_used_joined" : "bridge_attachment_prefetch_used_ready",
        d,
      );
  else
    a("bridge_attachment_prefetch_download", s ? "attestation_mismatch" : "bearer_changed", d),
      lht(
        s
          ? "bridge_attachment_prefetch_attestation_mismatch"
          : "bridge_attachment_prefetch_bearer_changed",
        d,
      );
}
async function pBi(e, o, r, n, s, f = !1, d) {
  let y = performance.now() - o + qn,
    l = 0,
    A = e,
    M;
  for (let u = 0; ; u++) {
    if (Qt(s.endsAt)) return vt(!1, !0);
    let h = new AbortController(),
      g = () => h.abort(),
      T = M?.ends ?? r.signal;
    if ((T.addEventListener("abort", g, { once: !0 }), T.aborted)) h.abort();
    if (n !== void 0) {
      if ((n.downloadTryCount++, M !== void 0)) n.lateTryCount++;
    }
    s.admitBytes(0);
    let E = u + 1 < A && performance.now() + Wt + Ot <= y,
      v = await Tt({ ...s, totals: n, abort: h, quietLimitMs: E || M !== void 0 ? Wt : Kn });
    if ((T.removeEventListener("abort", g), !("failure" in v))) {
      if (n !== void 0 && u > 0 && !("writeFailed" in v)) {
        if ((n.recoveredFileCount++, M !== void 0)) n.recoveredLateFileCount++;
      }
      return v;
    }
    let V = qt(v),
      W = performance.now(),
      O = y - W,
      X = OM({ baseMs: vo, attempt: u, floorMs: Ot }),
      P = f ? Math.min(v.retryAfterMs ?? 0, So) : 0,
      _ = u === 0 && P > 0;
    if (_) A++;
    let R = Math.min(Math.max(X, _ ? 0 : P), Math.max(Ot, O)),
      j = E && v.failure === "stalled";
    if (V && u + 1 < A && (j || O >= Ot) && (s.endsAt === void 0 || W + R < s.endsAt)) {
      if (n !== void 0 && R > X)
        (l += R - X), (n.slowestRetryAfterWaitMs = Math.max(n.slowestRetryAfterWaitMs, l));
      if ((await G(R, r.signal), !r.signal.aborted)) continue;
    }
    if (!V || v.asksForNoRetry === !0) return v;
    if (M === void 0) {
      let z = d?.();
      if (z === void 0 || z.isTurnUnderWay()) return v;
      let N = S("tengu_starry_breeze", 0);
      if (typeof N !== "number" || !(N > 0)) return v;
      let pe = z.startedAt + Math.min(N * 1000, Eo);
      M = {
        times: [pe - Fo, pe].map((he) => he - Math.random() * To),
        ends: AbortSignal.any([r.signal, z.stop]),
      };
    }
    let ee = M.times.find(
      (z) => z >= W + (v.retryAfterMs ?? 0) && (s.endsAt === void 0 || z < s.endsAt),
    );
    if (ee === void 0) return v;
    if (((M.times = M.times.filter((z) => z > ee)), await G(ee - W, M.ends), M.ends.aborted))
      return v;
  }
}
async function $zd(e, o, r, n, s) {
  if (!Un()) return { failure: "no_token" };
  let f = new AbortController(),
    d = () => f.abort();
  if ((r.addEventListener("abort", d, { once: !0 }), r.aborted)) d();
  try {
    return await pBi(cBi.startsTurn, 0, f, void 0, {
      fileUuid: e,
      baseUrl: void 0,
      modelCopy: !1,
      pageTexts: s,
      forPrefetch: !1,
      maxBytes: o,
      spillTo: void 0,
      token: () => bN(n),
      admitBytes: () => !0,
    });
  } finally {
    r.removeEventListener("abort", d);
  }
}
function kt() {
  let e = Mfe();
  return (
    (e.signInRefresh ??= { attempted: !1, recoveries: { begun: 0, running: 0 } }), e.signInRefresh
  );
}
async function yi(e, o, r, n, s, f) {
  let d = kt(),
    y = new AbortController(),
    l = G(Wt, AbortSignal.any([n, y.signal])).then(() => {
      return;
    });
  try {
    let A = await Promise.race([
      bN(o).catch(() => {
        return;
      }),
      l,
    ]);
    if (A === e) {
      let M = d.attempted && d.recoveries.running === 0;
      if (!d.attempted) {
        d.attempted = !0;
        let h = !1;
        d.run = gao(d, () =>
          ZO(e, o, r, {
            refusedCall: "other",
            onForcedRefreshOutcome: (g) => {
              if (X3o.has(g)) d.attempted = !1;
              else h = !0;
            },
          }),
        )
          .then(async () => {
            if (!h && (await bN(o)) !== e) d.attempted = !1;
          })
          .catch(i);
      }
      if (!s) {
        if (!(await Promise.race([rp(o).catch(() => null), l]))?.refreshToken) return;
      }
      let u = performance.now();
      (A = await Promise.race([
        (d.run ?? Promise.resolve())
          .then(() => (M ? rBt(o) : void 0))
          .then(() => bN(o))
          .catch(() => {
            return;
          }),
        l,
      ])),
        (f.slowest401RefreshWaitMs = Math.max(f.slowest401RefreshWaitMs, performance.now() - u));
    }
    return A && A !== e && !n.aborted ? { bearer: A, stamp: Pvt(d.recoveries) } : void 0;
  } finally {
    y.abort();
  }
}
async function Tt({
  fileUuid: e,
  baseUrl: o,
  modelCopy: r,
  pageTexts: n,
  forPrefetch: s,
  maxBytes: f,
  spillTo: d,
  token: y,
  abort: l,
  quietLimitMs: A,
  endsAt: M,
  totals: u,
  onServed: h,
  onPart: g,
  admitBytes: T,
}) {
  if (Qt(M)) return vt(!1, !0);
  let E = s ? "of a prefetched file" : e,
    v = !1,
    V = !1,
    W = () => {
      (v = !0), l.abort();
    },
    O = setTimeout(W, A),
    X = performance.now(),
    P = !1,
    R =
      M !== void 0
        ? setTimeout(() => {
            (P = !0), W();
          }, M - X)
        : void 0,
    j,
    ee,
    z;
  try {
    if (h7t()) await Promise.race([Bte(), Gn(l.signal)]);
    let N = await Promise.race([y(), Gn(l.signal)]);
    if (l.signal.aborted) return v ? vt(V, P) : { failure: "stopped" };
    if (!N) return { failure: "no_token" };
    let pe;
    try {
      let q = `/api/oauth/files/${encodeURIComponent(e)}/content`;
      if (
        ((pe = `${o ?? oK()}${q}${r ? "?model_copy=inference_highres" : n ? "?model_copy=page_texts" : ""}`),
        e === "" || !new URL(pe).pathname.endsWith(q))
      )
        return (
          D(`fetch ${E} refused: the id does not stay one segment of the files route`),
          { failure: "error", final: !0 }
        );
    } catch (q) {
      return (
        D(`fetch ${E} has no URL: ${s ? (q instanceof Error ? q.name : "a non-Error") : q}`),
        { failure: "error", final: !0 }
      );
    }
    if (h7t(pe, N))
      return (
        D(`fetch ${E} refused: the stored login may not go there`), { failure: "error", final: !0 }
      );
    let he = {
        Authorization: `Bearer ${N}`,
        "User-Agent": qi(),
        "anthropic-client-version": {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        ...(s && { [Ho]: "1" }),
      },
      F = (q, ce) => {
        GOe("file_read", he, () => pe);
        let ge = {
          ...U0t(he),
          ...(s && { cache: "no-store" }),
          signal: q,
          ...(We() && { redirect: "manual" }),
        };
        if (ce !== void 0) {
          oQr(ce, "GET", pe);
          let ve = hn(Mfe(), q);
          z = ve;
          try {
            return ce.fetch(pe, ge).catch((be) => {
              throw (ve(), be);
            });
          } catch (be) {
            throw (ve(), be);
          }
        }
        return fetch(pe, { ...ge, ...hd({ url: pe }), ...(We() && { keepalive: !1 }) });
      },
      Be = Bt(),
      Z;
    if (Be === 0) Z = await F(l.signal);
    else {
      let q = Mfe(),
        ce = pn(q, pe);
      if (ce !== void 0) ee = q;
      Z = await gn((ge, ve) => F(ge, ve ? void 0 : ce), Be, l.signal, q, ce !== void 0);
    }
    if (((V = !0), clearTimeout(O), (O = setTimeout(W, A)), u !== void 0)) {
      if (
        ((u.slowestTimeToHeadersMs = Math.max(u.slowestTimeToHeadersMs, performance.now() - X)),
        !r && Z.headers.get(kn.name)?.trim() === kn.value)
      )
        u.answeredByGoCount++;
    }
    if (Z.status !== 200)
      return (
        D(`fetch ${E} failed: status=${Z.status}`),
        await wz(Z),
        v
          ? vt(V, P)
          : {
              failure: "http_status",
              httpStatus: Z.status,
              ...((Z.status === 429 || Z.status === 503) && {
                retryAfterMs: ska({ "retry-after": Z.headers.get("retry-after") }),
              }),
              ...(Z.headers.get("x-should-retry") === "false" && { asksForNoRetry: !0 }),
            }
      );
    h?.(Z.headers.get(vn.name)?.trim() === vn.value);
    let ke = Z.headers.get("content-encoding") === null ? Z.headers.get("content-length") : null,
      Xe = ke !== null && /^\d+$/.test(ke) ? Number(ke) : void 0,
      Je = g !== void 0,
      He = d === void 0 ? f : lTn,
      Oe = urt(Z, He)?.getReader(),
      Re = [],
      le = 0;
    while (Oe !== void 0) {
      let { done: q, value: ce } = await Oe.read();
      if (q) break;
      if ((O.refresh(), (le += ce.byteLength), le > He))
        return (
          D(`fetch ${E} over size cap (${le} bytes so far)`), l.abort(), { failure: "too_large" }
        );
      if (!T(le))
        return (
          D(`fetch ${E} stopped: unused prefetched files would exceed their limit in memory`),
          l.abort(),
          { failure: "held_limit" }
        );
      if ((Re.push(ce), (Je &&= g?.(Buffer.concat(Re, le), Xe) === !0), d !== void 0 && le > f)) {
        clearTimeout(O);
        try {
          j ??= await d();
          for (let ge of Re) await j.write(ge);
        } catch (ge) {
          return (
            D(`download of ${E} stopped, no retry: write to disk failed: ${ge}`),
            l.abort(),
            { writeFailed: ge }
          );
        }
        (O = setTimeout(W, Kn)), (Re = []);
      }
    }
    if (u !== void 0) u.downloadedBytes += le;
    if (j !== void 0)
      return await j.finish().then(
        (q) => ({ file: q }),
        (q) => ({ writeFailed: q }),
      );
    return {
      data: Buffer.concat(Re, le),
      servedPageCount: Ci(Z.headers.get(Lo)),
      servedAsPersonsOwn: wi(Z.headers),
      ...(Xe !== void 0 && { statedLength: Xe }),
      ...(r && { originalFacts: Ai(Z.headers.get(Uo)) }),
      ...(n && { servedPicturePages: Z.headers.get($o) }),
    };
  } catch (N) {
    return (
      D(`fetch ${E} threw: ${s ? (N instanceof Error ? N.name : "a non-Error") : N}`),
      v ? vt(V, P) : { failure: l.signal.aborted ? "stopped" : "error" }
    );
  } finally {
    if ((clearTimeout(O), z?.(), clearTimeout(R), ee !== void 0)) ee.readHasEventsPool = void 0;
    if ((await j?.discard(), u !== void 0))
      u.slowestDownloadMs = Math.max(u.slowestDownloadMs, performance.now() - X);
  }
}
function wi(e) {
  return (
    e.get(Wo) === "true" &&
    e.get(No) === "false" &&
    e.get("content-type") === "text/plain; charset=utf-8"
  );
}
function Ci(e) {
  return e !== null && /^[1-9][0-9]{0,2}$/.test(e) ? Number(e) : void 0;
}
function Ai(e) {
  let [, o, r, n, s] =
    e?.match(
      /^(image\/[a-z]+); bytes=([1-9]\d{0,14}); width=([1-9]\d{0,8}); height=([1-9]\d{0,8})$/,
    ) ?? [];
  return o !== void 0 && w8l(o)
    ? { mediaType: o, sides: { width: Number(n), height: Number(s) }, wholeLength: Number(r) }
    : void 0;
}
async function Yn(e, o, r, ...n) {
  let s = (Mfe().pageCountsOfWrites ??= new Map());
  s.set(o, r);
  try {
    return await e.write(...n);
  } finally {
    if (s.get(o) === r) s.delete(o);
  }
}
function on(e) {
  return "failure" in e && e.failure === "stalled" && e.beforeHeaders;
}
function vt(e, o) {
  return { failure: "stalled", beforeHeaders: !e, ...(o && { outOfTime: !0 }) };
}
function Gn(e) {
  return new Promise((o) => {
    if (e.aborted) {
      o(void 0);
      return;
    }
    e.addEventListener("abort", () => o(void 0), { once: !0 });
  });
}
var GAs = "A file could not be saved: no space left on device";
function Gt(e, o) {
  return o === 1
    ? "[attachment did not arrive]"
    : e === o
      ? `[${o} attachments did not arrive]`
      : `[${e} of ${o} attachments did not arrive]`;
}
export { BAs, dBi, cBi, jAs, jOt, WAs, uVn, BRo, fVn, uBi, mgn, fBi, lht, pBi, $zd, GAs };
