// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, Go, b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Em } from "/$bunfs/root/chunk-cvwep0y9.js";
import { nr, Zae, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { cn, Xmo } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { CDn, Mv, alo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xn } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { t, Eut, gy, TCt, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { JQ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { jp, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Ho, dA } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Dt, A_e, wT, Wae } from "/$bunfs/root/chunk-h74qjyr6.js";
import { Zw } from "/$bunfs/root/chunk-dbp7h2th.js";
import { lE, jit, Ma, vl, y4, yPe } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { fka, ly } from "/$bunfs/root/chunk-7hpxhn2g.js";
import { jPt, Abs, Ozn, Izn, eqt } from "/$bunfs/root/chunk-nmyzzda7.js";
import { YJt } from "/$bunfs/root/chunk-xej8keg9.js";
import { kXt } from "/$bunfs/root/chunk-hcqt3bna.js";
import { _He, Pbe } from "/$bunfs/root/chunk-p2nm2wdf.js";
import { Q8, CHr, n$ } from "/$bunfs/root/chunk-eeesbz4w.js";
import { XC } from "/$bunfs/root/chunk-r9drsp56.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { isUtf8 as Ft } from "buffer";
import { constants as me } from "fs";
import { lstat as Rt, open as St, readlink as bt, realpath as je } from "fs/promises";
import { basename as Et, normalize as kt } from "path";
import { normalize as Ve, parse as Je, sep as ie } from "path";
var Ze = 512,
  qe = 4096;
function Se(e) {
  return Array.isArray(e) && e.length > 0 && e.length <= Ze && e.every(et) ? e : void 0;
}
function et(e) {
  return typeof e === "string" && e.length <= qe && !e.includes("\x00") && Wae(e) && Ve(e) === e;
}
function be(e, n) {
  return e.some((i) => {
    let o = i.endsWith(ie) && Je(i).root !== i ? i.slice(0, -ie.length) : i;
    return n === o || n.startsWith(o + ie);
  });
}
import { dirname as Oe, join as pt, resolve as Ne } from "path";
import { constants as it } from "fs";
import { lstat as Ae, open as ot, readdir as rt, readlink as st } from "fs/promises";
import { join as We, normalize as lt, sep as z } from "path";
import { isAbsolute as Ee, normalize as ke, parse as tt, sep as U } from "path";
var V = 32,
  nt = 4096;
async function Te(
  e,
  { directories: n, unprobedDirectories: i = [], gate: o, heldFiles: r, filesEndingIn: f },
) {
  try {
    if (
      e === "" ||
      e !== e.trim() ||
      e.length > nt ||
      e.includes("\x00") ||
      /^~(?:\/|$)/.test(e) ||
      (tt(e).root !== "" && !Wae(e))
    )
      return { path: null, why: "unfit_text" };
    let u = n.filter((h) => Wae(h)),
      d = i.filter((h) => Wae(h)),
      m = new Set((Ee(e) ? [e] : u).map((h) => wT(e, h))),
      s = await oe([...m], e, o);
    if (s === null) return { path: null, why: "too_many" };
    let _ = new Set(r()),
      y = new Set(s.flat());
    if ([...m, ...d.map((h) => wT(e, h))].some((h) => _.has(h) && !y.has(h)))
      return { path: null, why: "held_file_unreadable" };
    let w = s.filter((h) => h.some((R) => _.has(R)));
    if (s.length > 0) return se(w.length > 0 ? w : s, "directories");
    let g = ke(e);
    if (
      u.length === 0 ||
      Ee(e) ||
      g.length !== e.length ||
      g.split(U).some((h) => ["", ".", ".."].includes(h))
    )
      return { path: null, why: "no_file" };
    let S = le(U + g, _, u),
      F = new Set(S);
    if (le(U + g, _, d).some((h) => !F.has(h))) return { path: null, why: "held_file_unreadable" };
    if (S.length === 0) {
      if (f === void 0) return { path: null, why: "needs_file_search" };
      if ([..._].some((R) => R.endsWith(U + g))) return { path: null, why: "held_file_unreadable" };
      let h = await f(g);
      if (h === null) return { path: null, why: "search_incomplete" };
      return h.length > V
        ? { path: null, why: "too_many" }
        : se(await oe(le(U + g, h, u), e, o), "file_search");
    }
    let P = await oe(S, e, o);
    return P !== null && P.flat().length < S.length
      ? { path: null, why: "held_file_unreadable" }
      : se(P, "file_state");
  } catch (u) {
    if (u instanceof A_e) return { path: null, why: "unfit_text" };
    try {
      let d = b(u),
        m = u instanceof Error ? u.name : typeof u;
      t(`resolveAsWrittenPath failed: ${d === void 0 ? m : `${m}/${d}`}`, { level: "error" });
    } catch {}
    return { path: null, why: "fault" };
  }
}
async function oe(e, n, i) {
  if (e.length > V) return null;
  let o = new Map();
  for (let r of e) {
    let f = await i(r, n);
    if (f !== null) o.set(f, [...(o.get(f) ?? []), r]);
  }
  return [...o.values()];
}
function se(e, n) {
  if (e === null) return { path: null, why: "too_many" };
  let i = e[0]?.[0];
  return i === void 0
    ? { path: null, why: "no_file" }
    : e.length > 1
      ? { path: null, why: "tie" }
      : { path: i, step: n };
}
function le(e, n, i) {
  let o = new Set();
  for (let r of n)
    if (r.endsWith(e) && Wae(r) && ke(r) === r && i.some((f) => Bs(f, r, !1))) o.add(r);
  return [...o];
}
var at = 20000,
  dt = 64,
  ut = 1024,
  ft = 4096,
  Pe = 16,
  ct = new Set([".git", "node_modules"]),
  mt = dA | it.O_NOFOLLOW | Ho;
class J extends Error {
  constructor() {
    super("searchFilesEndingIn: its time ran out before the search ended");
    this.name = "SearchCutShort";
  }
}
function M(e, n) {
  if (e.isOver()) throw new J();
  return e.counted(n());
}
async function ae(e, n) {
  if (((e.work += n), e.work >= ft)) {
    if (((e.work = 0), await ei(), e.isOver())) throw new J();
  }
}
function de(e, n, i) {
  return (
    e.length > ut ||
    n$(e, n.trustedNetworkDirectories) !== void 0 ||
    !Pbe(e, n, "read", TCt(e)).allowed ||
    (i ? Izn(e, n) : eqt(e, n, !1))
  );
}
async function ve(e, n, i, o) {
  if (e.directoriesRead.size >= e.maxDirectories) return ((e.isWhole = !1), !1);
  e.directoriesRead.add(i);
  let r = `/proc/self/fd/${n.fd}`,
    f = await M(e, () => rt(r, { withFileTypes: !0 })).catch((d) => {
      if (_n(d)) return [];
      throw d;
    }),
    u = [];
  for (let d of f) {
    await ae(e, 1);
    let { name: m } = d;
    if (["", ".", ".."].includes(m) || /[/\0]/.test(m)) continue;
    if (d.isDirectory()) {
      u.push(m);
      continue;
    }
    let s = d.isFile();
    if (
      d.isFIFO() ||
      d.isSocket() ||
      d.isBlockDevice() ||
      d.isCharacterDevice() ||
      ((s || d.isSymbolicLink()) && !e.names.has(m))
    )
      continue;
    await ae(e, Pe);
    let _ = We(i, m);
    if (de(_, e.rules, !s)) continue;
    let y = d;
    if (!s && !d.isSymbolicLink()) {
      if (m.includes("\uFFFD")) return ((e.isWhole = !1), !1);
      try {
        y = await M(e, () => Ae(`${r}/${m}`));
      } catch (w) {
        if (_n(w)) continue;
        throw w;
      }
    }
    if (y.isDirectory()) u.push(m);
    else if (y.isFile() && _.endsWith(e.suffix)) {
      if ((e.found.add(_), e.found.size > V)) return !1;
    } else if (y.isSymbolicLink() && e.leadingRuns.some((w) => _.endsWith(w)))
      return ((e.isWhole = !1), !1);
  }
  f.length = 0;
  for (let d of u) {
    await ae(e, Pe);
    let m = We(i, d);
    if (ct.has(d) || o >= dt || e.directoriesRead.has(m) || de(m, e.rules, !0)) continue;
    if (d.includes("\uFFFD")) return ((e.isWhole = !1), !1);
    let s;
    try {
      s = await M(e, () => ot(`${r}/${d}`, mt));
    } catch (w) {
      if (b(w) === "ENOENT") await M(e, () => Ae(r));
      if (_n(w)) continue;
      throw w;
    }
    await using _ = s;
    let y = await M(e, () => _.stat({ bigint: !0 }));
    if (y.isDirectory() && y.dev === e.device && !(await ve(e, _, m, o + 1))) return !1;
  }
  return !0;
}
async function xe(e, { roots: n, rules: i, counted: o, isOver: r, maxDirectories: f = at }) {
  if (Ozn(i)) return [];
  if (e.includes("\uFFFD")) return null;
  let u = e.split(z),
    d = {
      rules: i,
      counted: o,
      isOver: r,
      maxDirectories: f,
      suffix: z + e,
      leadingRuns: u.map((m, s) => z + u.slice(0, s + 1).join(z)),
      names: new Set(u),
      found: new Set(),
      directoriesRead: new Set(),
      device: 0n,
      isWhole: !0,
      work: 0,
    };
  try {
    for (let m of n) {
      let s = m.replace(/\/+$/, "") || z;
      if (!Wae(m) || s !== lt(s) || d.directoriesRead.has(s) || de(s, i, !0)) continue;
      let _;
      try {
        _ = await M(d, () => Abs(s, s));
      } catch (g) {
        let S = jPt(g);
        if (S === "symlink_in_path" || S === "path_not_canonical" || (S === void 0 && _n(g)))
          continue;
        throw g;
      }
      await using y = _;
      if (
        !(await M(d, () => st(`/proc/self/fd/${y.fd}`, { encoding: "buffer" }))).equals(
          Buffer.from(s),
        )
      )
        continue;
      if (((d.device = (await M(d, () => y.stat({ bigint: !0 }))).dev), !(await ve(d, y, s, 0))))
        break;
    }
  } catch (m) {
    if (m instanceof J) return null;
    throw m;
  }
  return d.isWhole ? [...d.found] : null;
}
var ht = 1000;
async function _t(e, n, i) {
  if (K()) return null;
  let o = Ne(e);
  if (n.unresolved || n.landing !== cn(o)) return null;
  let r = re();
  for (let f = o; !i(); f = Oe(f)) {
    let u = await r.lstat(pt(f, ".git")).catch(() => {
      return;
    });
    if (u?.isDirectory() === !0 || u?.isFile() === !0 || u?.isSymbolicLink() === !0) return cn(f);
    if (Oe(f) === f) return null;
  }
  return null;
}
async function De(
  e,
  { heldFiles: n, search: i, timeLimitMs: o, stranded: r, whyNotBegin: f },
  u,
  d,
) {
  if (r.probes > 0) return { path: null, why: "stranded" };
  let m = f();
  if (m !== void 0) return { path: null, why: m };
  let s = fe(),
    _ = (R) => n$(R, u.trustedNetworkDirectories) === void 0,
    y = performance.now() + o,
    w = !1,
    g = () => w || performance.now() >= y,
    S = 0,
    F = (R) => (
      S++,
      R.finally(() => {
        S--, (r.probes -= w ? 1 : 0);
      })
    ),
    P = { path: null, why: "no_file" },
    h = async () => {
      let R = null;
      if (_(s)) {
        let T = await F(gy(Ne(s)));
        if (g()) return P;
        R = await F(_t(s, T, g));
      }
      if (g()) return P;
      let H = [...lE(u)],
        L = C([s, R ?? s, ...H]),
        O = L.filter(_);
      for (let T of O) {
        if (g()) return P;
        if (T !== s) await F(gy(T));
      }
      if (g()) return P;
      return Te(e, {
        directories: O,
        unprobedDirectories: L.filter((T) => !_(T)),
        gate: (T, N) => (g() ? Promise.resolve(null) : F(d(T, N, u))),
        heldFiles: n,
        ...(i?.isOn() === !0 &&
          E() === "linux" &&
          !K() && {
            filesEndingIn: (T) => {
              let N = Math.min(performance.now() + i.limitMs, y - ht);
              return xe(T, {
                roots: H.filter(_),
                rules: u,
                counted: F,
                isOver: () => g() || performance.now() >= N,
              });
            },
          }),
      });
    };
  try {
    let R = await ue(jp(s, h), o);
    return R === void 0 || g() ? { path: null, why: "time_limit" } : R;
  } finally {
    (w = !0), (r.probes += S);
  }
}
import { isAbsolute as gt, join as ce, relative as yt, sep as wt } from "path";
function Z(e, n) {
  return X(e.spelled, n) !== void 0 || X(e.resolved, n) !== void 0;
}
function Ce(e, n) {
  let [i, o] = X(e.spelled, n) !== void 0 ? [e.spelled, e.resolved] : [e.resolved, e.spelled],
    r = X(i, n);
  return r === void 0 || i === o ? void 0 : ce(o, r);
}
function Le(e, n, i) {
  let o = X(e.resolved, i);
  return o !== void 0 && (n === ce(e.spelled, o) || n === ce(e.resolved, o));
}
function X(e, n) {
  let i = yt(e, n),
    o = i.split(wt);
  return o.length >= 2 && !gt(i) && o.every((r) => r !== "" && !r.startsWith(".")) ? i : void 0;
}
var Ie = 1e6,
  Tt = new Set([40864, 1650812274, 1684170528]),
  Ebs = me.O_RDONLY | (me.O_NONBLOCK ?? 0) | (me.O_NOCTTY ?? 0) | Ho,
  Be = { realpath: je, lstat: Rt, readlink: bt },
  Tbs = 1e7,
  At = new W(() => ({ promise: void 0 }));
function Wt() {
  let e = nr(At);
  return (
    (e.promise ??= Promise.all([
      import("/$bunfs/root/chunk-f5awd8dx.js"),
      import("/$bunfs/root/chunk-5b8gefa4.js"),
    ])
      .then(([n, i]) => [...n.FIXED_USER_DATA_ROOTS, i.SYNCED_FILE_ROOT])
      .catch((n) => {
        throw ((e.promise = void 0), n);
      })),
    e.promise
  );
}
function Pt(e, n) {
  if (!n || n.size === 0) return !1;
  for (let i of n.values()) if (i.includes(e)) return !0;
  return !1;
}
async function Tyr(e, n) {
  let i = [];
  try {
    i = await Wt();
  } catch {}
  for (let o of lE(n)) {
    if (
      n.additionalWorkingDirectories.has(o) &&
      !Pt(o, n.trustedNetworkDirectories) &&
      (await Eut(o, Zae()))
    )
      continue;
    let r;
    try {
      r = jit(o) ? o : await je(o);
    } catch {
      continue;
    }
    if (Xmo(o, r, Zae())) continue;
    if (Ma(e, r, { caseFold: !1, skipPrivateAlias: !0, uncShapeParity: !0 })) return !0;
  }
  for (let o of i)
    if (Ma(e, o, { caseFold: !1, skipPrivateAlias: !0, uncShapeParity: !0 })) return !0;
  return yPe(e, {}, [e], { remoteSurface: !0 }).behavior === "allow";
}
var vt = {
  nt_namespace: "read_file: NT-namespace path rejected before filesystem access",
  untrusted_unc: "read_file: untrusted UNC path rejected before filesystem access",
  untrusted_automount: "read_file: automount path rejected before filesystem access",
  unvettable_chain: "read_file: unvettable path ancestry rejected before filesystem access",
  link_text_climbs:
    'read_file: path through a symlink whose target has ".." past its leading "../" segments rejected',
  suspicious_windows_spelling_nt_device_namespace:
    "read_file: suspicious Windows path spelling rejected (NT device namespace)",
  suspicious_windows_spelling_colon_past_drive_position:
    "read_file: suspicious Windows path spelling rejected (colon past the drive-letter position)",
  suspicious_windows_spelling_tilde_digit:
    "read_file: suspicious Windows path spelling rejected (tilde followed by a digit)",
  suspicious_windows_spelling_device_path_prefix:
    "read_file: suspicious Windows path spelling rejected (device-path prefix)",
  suspicious_windows_spelling_trailing_dot_or_whitespace:
    "read_file: suspicious Windows path spelling rejected (trailing dot or whitespace in a segment)",
  suspicious_windows_spelling_dos_device_suffix:
    "read_file: suspicious Windows path spelling rejected (DOS device-name suffix)",
  suspicious_windows_spelling_dot_run_segment:
    "read_file: suspicious Windows path spelling rejected (dot-run segment)",
  suspicious_windows_spelling_unc_or_webdav_form:
    "read_file: suspicious Windows path spelling rejected (UNC-like form: doubled or mixed separators, embedded NT root, or WebDAV marker)",
};
function v(e, n = "remote read denied", i) {
  let o = `read denied: ${xn(e)}`;
  return i === void 0 ? new Go(o, n) : new XC(o, n, i);
}
var D = { refused: !0, telemetryMessage: void 0, unsettled: !1, openFailure: void 0 },
  Me = { ...D, unsettled: !0 };
async function pe(e, n, i, o, r, f, u) {
  let d = f ? await CHr(e, n, i.trustedNetworkDirectories) : Q8(e, n, i.trustedNetworkDirectories);
  if (!d.ok) {
    let s =
      d.reason === "suspicious_windows_spelling"
        ? `suspicious_windows_spelling_${d.spelling}`
        : d.reason;
    return { ...D, telemetryMessage: vt[s] };
  }
  for (let s of d.pathsToCheck) if (He(s, i, u)) return D;
  let m;
  try {
    m = await St(n, Ebs);
  } catch (s) {
    return { ...D, openFailure: { error: s } };
  }
  try {
    let s = await m.stat({ bigint: !0 });
    if (!s.isFile()) return D;
    let _;
    try {
      _ = await o.realpath(n);
    } catch {
      return Me;
    }
    let y = await alo(m, s, _, o);
    if (y === void 0) return Me;
    if (((_ = y), He(_, i, u))) return D;
    if (n$(_, i.trustedNetworkDirectories) !== void 0) return D;
    if (u !== void 0 && Z(u, n) ? !Le(u, n, _) : !(await Tyr(_, i))) return D;
    let w = s.size === 0n && n.endsWith(".output") ? Em(Et(n, ".output")) : null;
    if (w !== null && YJt(n)) {
      let g = await pe(e, ly(w), i, o, r, f, u).catch(() => D);
      if (!g.refused) return g;
    }
    return { refused: !1, value: await r({ handle: m, openedStat: s, canonicalPath: _ }) };
  } finally {
    await m.close();
  }
}
function He(e, n, i) {
  let o = Pbe(e, n, "read"),
    r = o.allowed || (i !== void 0 && n.restricted !== !0 && !Zw(n) && _He(o) && Z(i, e)),
    f = i && Ce(i, e);
  return (
    !r ||
    CDn(e, e) !== void 0 ||
    vl(e, n, "read", "ask") !== null ||
    (f !== void 0 && ["deny", "ask"].some((u) => vl(f, n, "read", u) !== null))
  );
}
function $e(e) {
  return e === void 0 ? void 0 : p(e);
}
async function cmt(
  e,
  n,
  i,
  {
    encoding: o = "utf-8",
    anchor: r,
    offset: f,
    telemetrySource: u,
    containmentFs: d = Be,
    asWrittenSources: m,
    syncedSkillsFolder: s,
    forUpload: _,
    uploader: y,
    uploadIfLarger: w,
  } = {},
) {
  let g = Math.min(n && n > 0 ? n : Ie, Tbs),
    S = r?.kind === "as_written",
    F = S ? "not_served" : void 0,
    P = !1;
  try {
    if (f !== void 0 && !Number.isSafeInteger(f)) throw v(e);
    let h =
      r === void 0 || S
        ? void 0
        : await (await import("/$bunfs/root/chunk-578kj9bn.js")).resolveAnchoredReadPath(e, r);
    if (h === null) throw v(e);
    if (h === "stale_root_id") throw v(e, void 0, "stale_root_id");
    let R = () => {
        let x = m?.whyNotServed();
        if (x !== void 0) throw ((F = x), v(e));
      },
      H;
    if (S) {
      if (m === void 0) throw v(e);
      R();
      let x = Se(r.within);
      if (x === void 0) throw ((F = "unfit_within"), v(e));
      F = "fault";
      let k = await De(e, m, typeof i === "function" ? i() : i, (Q, I, B) => oDd(Q, I, B, d));
      if (((F = k.path === null ? k.why : k.step), k.path === null)) throw v(e);
      if (!be(x, k.path)) throw ((F = "outside"), v(e));
      H = k.path;
    }
    let L = h?.absPath ?? H ?? Dt(e),
      O = r === void 0 ? fka(L) : L,
      T = O === L ? void 0 : await gy(L),
      N = typeof i === "function" ? i() : i;
    if (
      T !== void 0 &&
      (T.unresolved ||
        T.spellings.some((x) => ["deny", "ask"].some((k) => vl(x, N, "read", k) !== null)))
    )
      throw v(e);
    let he = r === void 0 ? s?.() : void 0,
      q = he !== void 0 && y4(N) ? void 0 : he;
    P = q !== void 0 && Z(q, O);
    let j = await pe(
      e,
      O,
      N,
      d,
      async ({ handle: x, openedStat: k, canonicalPath: Q }) => {
        if (_ === !0) {
          let { takenByPathRefusal: Ge } = await import("/$bunfs/root/chunk-m3yqgqjx.js"),
            ne = await Ge(O, Q);
          if (ne !== void 0) throw v(e, void 0, ne === "credential_name" ? ne : void 0);
        }
        let I = Number(k.size),
          B = typeof f === "number" ? f : 0,
          Fe = B < 0 ? Math.max(I + B, 0) : Math.min(B, I),
          te =
            Fe !== 0 && ["linux", "wsl"].includes(E()) && Tt.has(await kXt(`/proc/self/fd/${x.fd}`))
              ? 0
              : Fe,
          Re = w === !0 && r === void 0 && I > Math.max(g, Ie);
        return {
          size: I,
          goesWhole: Re,
          canonicalPath: Q,
          identity: { dev: k.dev, ino: k.ino },
          etag: Qe(`${k.dev}:${k.ino}:${I}:${k.mtimeNs}:${k.ctimeNs}`),
          start: te,
          ...(Re ? { bytes: Buffer.alloc(0), overLimit: !0 } : await Mv(x, g, I - te, te)),
        };
      },
      S,
      q,
    );
    if (j.refused) throw j.openFailure === void 0 ? v(e, j.telemetryMessage) : j.openFailure.error;
    let {
      bytes: Y,
      overLimit: G,
      size: _e,
      start: ze,
      etag: ge,
      goesWhole: Ke,
      canonicalPath: Xe,
      identity: Ye,
    } = j.value;
    if (H !== void 0) R();
    if (P && s?.() === void 0) throw v(e);
    let ee = G && y?.isAllowed(N) === !0,
      { fileUuid: ye, tooLarge: we } =
        ee && Ke
          ? await y.upload({ path: O, canonicalPath: Xe, identity: Ye, etag: ge, permissions: N })
          : {};
    if (u)
      l("tengu_bridge_read_file_served", {
        success: !0,
        source: p(u),
        size_bytes: Y.length,
        requested_max_bytes: g,
        truncated: G,
        ext: JQ(O),
        as_written_lookup: $e(F),
      });
    if (P) c("remote_read_synced_skills");
    return {
      contents: Y.toString(o === "base64" ? "base64" : "utf-8"),
      absPath: L,
      ...(G && { truncated: G }),
      ...(o === "base64" ? { encoding: o } : { lossy: !Ft(Y) }),
      ...(h !== void 0 && { anchor: h.kind }),
      ...(H !== void 0 && { anchor: "as_written" }),
      ...(f !== void 0 && { offset: ze, read_bytes: Y.length, total_bytes: _e, etag: ge }),
      ...(_ === !0 && { upload_screened: _ }),
      ...(ee && { can_upload: ee }),
      ...(ye !== void 0 && { file_uuid: ye, total_bytes: _e }),
      ...(we === !0 && { upload_too_large: we }),
    };
  } catch (h) {
    try {
      let R =
        h instanceof Error
          ? "code" in h && typeof h.code === "string"
            ? `${h.name}/${h.code}`
            : h.name
          : typeof h;
      t(
        `readFileForRemote failed pre-deny: ${R}${F === void 0 ? "" : `, as_written look-up: ${F}`}`,
        { level: "error" },
      );
    } catch {}
    try {
      if (u)
        l("tengu_bridge_read_file_served", { success: !1, source: p(u), as_written_lookup: $e(F) });
      if (P) a("remote_read_synced_skills", "not_served");
    } catch {}
    try {
      if (F !== void 0) m?.onRefusal(F);
    } catch {}
    if (h instanceof A && h.message.startsWith("read denied: ")) throw h;
    throw v(e);
  }
}
class Ue extends Error {
  constructor() {
    super("probeFileForRemote: cannot tell whether the path names a file");
    this.name = "UnsettledRemoteFileError";
  }
}
async function oDd(e, n, i, o = Be) {
  if (!Wae(e) || kt(e) !== e) return null;
  let r = await pe(n, e, i, o, ({ canonicalPath: f }) => Promise.resolve(f), !0, void 0);
  if (!r.refused) return r.value;
  if (r.openFailure !== void 0) {
    let { error: f } = r.openFailure;
    if (_n(f) || ["EISDIR", "ENXIO", "ENOTSUP", "EOPNOTSUPP"].includes(b(f) ?? "")) return null;
    throw f;
  }
  if (r.unsettled) throw new Ue();
  return null;
}
export { Ebs, Tbs, Tyr, cmt, oDd };
