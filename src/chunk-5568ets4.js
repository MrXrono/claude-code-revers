// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { A, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import {
  Nf,
  vF,
  nc,
  CM,
  rmi,
  Hc,
  wqe,
  VD,
  Xnr,
  XJe,
  wu,
  Oa,
  C1,
} from "/$bunfs/root/chunk-8e8ebty4.js";
import { t, y, te, Tl } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { o, T, x, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { c_e, KCd, T6, hO, VEe, lci, Aa } from "/$bunfs/root/chunk-km97xqf9.js";
import { dC, uP, cl } from "/$bunfs/root/chunk-0y35wvft.js";
import { sP } from "/$bunfs/root/chunk-h74qjyr6.js";
import { C_e, CV, YZ, gU, gI, jD, Pa } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { Qg, EW, qjt, lM, Sct, RIe } from "/$bunfs/root/chunk-gw60eh8h.js";
import { MZn } from "/$bunfs/root/chunk-k84msqs0.js";
import { qsn, xXe } from "/$bunfs/root/chunk-8em4d3fw.js";
import { Uxe, xNt } from "/$bunfs/root/chunk-pevtexd8.js";
import { Dce } from "/$bunfs/root/chunk-5nd7pmj7.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Bs } from "/$bunfs/root/chunk-xh98m9px.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var yt = new Set([
  "$schema",
  "displayName",
  "description",
  "author",
  "homepage",
  "repository",
  "license",
  "keywords",
]);
function qte(e, n, i) {
  let s = Et(n, i);
  if (!k(e))
    return {
      ok: !1,
      unloadableGuard: !1,
      firstErrorKind: "other",
      error: `${s}

Validation errors: manifest must be an object`,
      errors: [{ path: "", message: "manifest must be an object" }],
      rawCandidate: null,
    };
  let r = { ...e };
  if (n === "marketplace-entry") delete r.id, delete r.source, delete r.strict;
  let l = new Set(),
    c = [],
    a = [],
    p = {};
  if (k(r.experimental)) {
    for (let [M, z] of Object.entries(r.experimental)) if (!l.has(M)) p[M] = z;
  }
  for (let [M, z] of [
    [r, "top level"],
    [{ unlifted: p }, "`experimental`"],
  ])
    if (c_e(M, KCd))
      a.push({
        path: "hooks",
        message: `PreToolUse/PermissionRequest hooks are declared at the ${z} outside "hooks" (or under an unrecognized key) \u2014 ${hO}`,
      });
  if (Array.isArray(r.hooks) && r.hooks.some((M) => Array.isArray(M) && T6(M)))
    a.push({
      path: "hooks",
      message: `a nested array holds PreToolUse/PermissionRequest hooks this build cannot load \u2014 ${hO}`,
    });
  if (r.hooks !== void 0 && typeof r.hooks === "object") r.hooks = Tl(r.hooks);
  let L = k(r.hooks)
      ? [[r.hooks, "hooks"]]
      : Array.isArray(r.hooks)
        ? r.hooks.flatMap((M, z) => (k(M) ? [[M, `hooks.${z}`]] : []))
        : [],
    g = [];
  for (let [M, z] of L) {
    let H = VEe(M);
    g.push(...H.notes.map((B) => B.replace(/^hooks/, z))),
      a.push(
        ...H.unloadableGuards.map((B) => ({
          path: z,
          message: `${B.replace(/^hooks/, z)} \u2014 ${hO}`,
        })),
      );
  }
  let h = lci(r).safeParse(r),
    O = h.success || n !== "plugin-json" ? [] : h.error.issues.filter((M) => yt.has(M.path[0])),
    _ = O.map((M) => ({ path: M.path.join("."), message: M.message }));
  if (O.length > 0) {
    for (let M of O) delete r[String(M.path[0])];
    h = lci(r).safeParse(r);
  }
  if (h.success && c.length === 0 && a.length === 0)
    return { ok: !0, manifest: h.data, rawCandidate: r, hookNotes: g, displayNotes: _ };
  let I = h.success
      ? []
      : h.error.issues.map((M) => {
          let z = M.path.length > 0 ? String(M.path[0]) : "",
            H = M.path.join(".");
          return { path: l.has(z) ? `experimental.${H}` : H, message: M.message };
        }),
    U = [...a, ...c, ...I, ..._],
    Y = U.map((M) => (M.path ? `${M.path}: ${M.message}` : M.message)).join(", "),
    R = h.success || U[0] !== I[0] ? void 0 : h.error.issues[0]?.path[0],
    W = "other";
  if (R !== void 0) {
    let M = r[String(R)];
    if (M === null) W = "null";
    else {
      let z = { ...r, [R]: _e(M, 2) };
      if (
        !lci(z)
          .safeParse(z)
          .error?.issues.some((B) => B.path[0] === R)
      )
        W = "no_dot_slash";
    }
  }
  return {
    ok: !1,
    unloadableGuard: a.length > 0,
    firstErrorKind: W,
    error: `${s}

Validation errors: ${Y}`,
    errors: U,
    rawCandidate: r,
    manifest: h.success && _.length === 0 ? h.data : void 0,
  };
}
var kt = /^(?![/~\s])[^:\\*?$\p{Cc}]+$/u;
function _e(e, n) {
  if (typeof e === "string") return kt.test(e) && !sP(e) ? `./${e}` : e;
  if (n === 0) return e;
  if (Array.isArray(e)) return e.map((i) => _e(i, n - 1));
  return k(e) ? qn(e, (i) => _e(i, n - 1)) : e;
}
function Et(e, n) {
  switch (e) {
    case "plugin-json":
      return `Plugin ${n.pluginName} has an invalid manifest file at ${n.manifestPath}.`;
    case "skill-md":
      return `Skill ${n.pluginName} has invalid plugin-manifest frontmatter at ${n.manifestPath}.`;
    case "marketplace-entry":
      return `Marketplace entry ${n.pluginName} has an invalid manifest.`;
  }
}
import { dirname as St, join as bt, relative as vt, resolve as Lt } from "path";
function DYe(e, n, i) {
  return Lt(e, bt(vt(e, St(n)), i));
}
import { constants as Oe } from "fs";
import {
  lstat as P,
  mkdir as _t,
  readdir as fe,
  open as Ot,
  readlink as ke,
  realpath as se,
  lutimes as Tt,
  rm as ue,
  rmdir as Mt,
  stat as Ee,
  writeFile as Se,
} from "fs/promises";
import {
  basename as Dt,
  dirname as ge,
  isAbsolute as Ae,
  join as C,
  parse as he,
  relative as J,
  resolve as He,
  sep as le,
} from "path";
var Nt = "tengu_polished_teacup";
function Dst() {
  return X(Nt, { safe: !0 });
}
function Fxe(e) {
  return e.split(/[\\/]/).some($t) && Dst();
}
function $t(e) {
  let n = Aa(e);
  return n === ".git" || /^git~\d+$/.test(n);
}
var zt = new Set(["node_modules", ...qjt, EW, Uxe]);
function sRn(e) {
  return Sct(e, zt);
}
function Cse(e, n) {
  if (e === n) return !0;
  let i = n.endsWith(le) ? n : n + le;
  return e.startsWith(i);
}
function Ve(e) {
  return Nf(e);
}
async function je(e, n) {
  if (E() === "windows") return "same";
  let [i, s] = await Promise.allSettled([Ee(e, { bigint: !0 }), Ee(n, { bigint: !0 })]),
    r = [i, s].filter((l) => l.status === "rejected");
  if (
    r.some((l) => {
      let c = b(l.reason);
      return c !== "ENOENT" && c !== "ENOTDIR";
    })
  )
    return "unknown";
  if (r.length > 0 || i.status === "rejected" || s.status === "rejected") return "absent";
  if (i.value.ino === 0n || s.value.ino === 0n) return "unknown";
  return i.value.dev === s.value.dev && i.value.ino === s.value.ino ? "same" : "different";
}
async function xt(e, n) {
  let i = await se(e);
  if (!Cse(i, n)) return "outside";
  if (E() === "windows") return "inside";
  let s;
  try {
    s = await Promise.all([Ee(e, { bigint: !0 }), Ee(i, { bigint: !0 })]);
  } catch {
    return "unknown";
  }
  let [r, l] = s;
  if (r.ino === 0n || l.ino === 0n) return "unknown";
  return r.dev === l.dev && r.ino === l.ino ? "inside" : "outside";
}
var It = { entries: 20000, bytes: 536870912 };
function Bzr() {
  return { ...It };
}
class be extends A {
  constructor() {
    super(
      "Plugin materializes more files through symlinks than the copy budget allows",
      "plugin symlink copy budget exceeded",
    );
  }
}
function OZn(e, n, i) {
  if (((e.entries -= n), (e.bytes -= i), e.entries < 0 || e.bytes < 0)) throw new be();
}
function Apa(e) {
  return e.split(le).some(RIe);
}
var re = new Set(["EROFS", "EACCES", "EPERM"]),
  De = 600000;
function Ne(e) {
  let n = Date.now() - e;
  return n > -De && n < De;
}
var At = 600000,
  ve = 4096,
  pe = ".parked",
  Le = ".origin",
  Pt = 4096,
  We = 4096,
  qe = 2,
  Ft = f(() =>
    u({ at: o(), cli: o(), screen: x(qe), materialized: T(), removed: T(), failed: T() }),
  ),
  Rt = new Set([
    "EBUSY",
    "EAGAIN",
    "EMFILE",
    "ENFILE",
    "EIO",
    "EINTR",
    "ENOTEMPTY",
    "EPERM",
    "EACCES",
  ]);
function Ct(e) {
  let n = new Date();
  Tt(e, n, n).catch(() => {});
}
function EJt(e) {
  let n = (a) => {
      let p = wqe(a);
      return p === null ? null : Xnr(p);
    },
    i = n(e),
    s = vF(e),
    r = (a) => XJe(a).some((p) => p !== i),
    l = (a) => {
      if (!VD(a) && !wu(a)) return !1;
      if (CM(a) || C1(a) || rmi(a)) return !0;
      if (Oa(a) || wu(a)) {
        let p = vF(a);
        return p === null || p !== s;
      }
      if (Hc(a)) return nc(a) || n(a) !== i;
      return !0;
    };
  return { spelling: l, target: (a, p) => l(a) || l(He(p, a)) || r(p + le + a) };
}
var Ke = 40,
  Ut = /^[a-zA-Z]:(?![\\/])/,
  ye = (e) =>
    e
      .slice(he(e).root.length)
      .split(le === "\\" ? /[\\/]+/ : /\/+/)
      .filter(Boolean);
async function TJt(e, n, i, s = {}) {
  return Je(ge(e), [], n, s, i ?? (await ke(e)));
}
async function Cpa(e, n, i, s = {}) {
  return Je(e, ye(n), i, s);
}
async function Je(e, n, i, s, r) {
  let l = (s.platform ?? (E() === "windows" ? "win32" : "posix")) === "win32",
    c = e,
    a = n.slice(),
    p = r === void 0 ? 0 : 1,
    L = (g, h) => {
      if (i.target(g, h)) return "network";
      if (l) {
        if (Ut.test(g)) return "unsupported";
        let O = He(h, g, ...a);
        if (i.spelling(O)) return "network";
        a.length = 0;
        let _ = s.trustedRoot;
        if (_ !== void 0 && (O === _ || Cse(O, _))) (c = _), a.push(...ye(J(_, O)));
        else {
          if (((c = he(O).root), _ !== void 0 && c.toLowerCase() !== he(_).root.toLowerCase()))
            return "unsupported";
          a.push(...ye(O));
        }
        return null;
      }
      if (Ae(g)) c = he(g).root;
      else c = h;
      return (a.unshift(...ye(g)), null);
    };
  if (r !== void 0) {
    let g = L(r, e);
    if (g !== null) return g;
  }
  for (let g = a.shift(); g !== void 0; g = a.shift()) {
    if (g === ".") continue;
    if (g === "..") {
      c = ge(c);
      continue;
    }
    let h = C(c, g);
    if (i.spelling(h)) return "network";
    let O;
    try {
      O = await P(h);
    } catch (_) {
      let I = b(_);
      if (I === "ENOENT" || I === "ENOTDIR") return "dangling";
      throw _;
    }
    if (O.isSymbolicLink()) {
      if (++p > Ke) return "loop";
      let _ = L(await ke(h), c);
      if (_ !== null) return _;
      continue;
    }
    if (a.length > 0 && !O.isDirectory()) return "dangling";
    if (l && O.isDirectory()) {
      let _;
      try {
        _ = await ke(h);
      } catch (I) {
        let U = b(I);
        if (U === "ENOENT" || U === "ENOTDIR") return "dangling";
        if (U !== "EINVAL" && !s.unconfirmedJunctionIsFolder) throw I;
        _ = null;
      }
      if (_ !== null) {
        if (++p > Ke) return "loop";
        let I = L(_, c);
        if (I !== null) return I;
        continue;
      }
    }
    c = h;
  }
  return (s.onCleanEnd?.(c), "clean");
}
function Te(e) {
  return new A(
    `Refusing to swap in a staged copy: it is no longer the ${e} this pass made (replaced during the conversion).`,
    "plugin cache staged copy replaced before the swap",
  );
}
async function wGo(e, n, i = {}) {
  let s = performance.now(),
    r = i.budget ?? Bzr(),
    l = i.mode ?? "install",
    c = { vouched: !1, materialized: 0, removed: 0, failed: 0, readOnly: !1 };
  if (!(await P(e)).isDirectory())
    throw new A(`Plugin path is not a directory: ${e}`, "plugin path is not a directory");
  let a = await se(e),
    p,
    L;
  try {
    (p = await Bt(e, a, l, i.sharedPath)), (L = gI(C(a, EW))), await _t(L);
  } catch (m) {
    let N = b(m);
    if (N !== void 0 && re.has(N))
      return (
        t(`materializeLinks: ${e}: cannot write (${N}), leaving links in place`),
        { ...c, readOnly: !0 }
      );
    throw m;
  }
  let g = await P(L, { bigint: !0 }),
    h = async () => {
      let m = await P(L, { bigint: !0 }).catch(() => null);
      return m !== null && m.isDirectory() && m.ino === g.ino && m.dev === g.dev;
    },
    O = async () => {
      if (!(await h())) throw Error("the scratch directory is no longer the one this pass created");
    },
    _ = 0,
    I = async () => (await O(), C(L, String(_++))),
    U = async (m) => {
      if (await h()) await ue(m, { recursive: !0, force: !0 }).catch(() => {});
    },
    Y = !1,
    R = 0,
    W = !0,
    M = EJt(a),
    z = (m, N) => {
      c.failed++, t(`materializeLinks: failed ${m}: ${d(N)}`, { level: "warn" });
    },
    H = async (m) => {
      let N = await P(m).catch(() => null);
      return N !== null && !N.isSymbolicLink();
    },
    B = async (m, N, j, w) => {
      try {
        if (!(await P(m)).isSymbolicLink()) return;
        await Pa(m, await I()), c.removed++, t(`materializeLinks: removed ${N} -> ${j} (${w})`);
      } catch (S) {
        if (b(S) !== "ENOENT" || (await P(m).catch(() => null))?.isSymbolicLink() === !0) z(N, S);
      }
    },
    Q = async (m, N, j, w = "dangling") => {
      if (!p || (await Xe(a, L))) {
        if (l === "install") {
          z(
            N,
            Error(
              "link does not resolve and the tree could not be settled this time (a sweep step the OS refused, or another pass is live)",
            ),
          );
          return;
        }
        t(
          `materializeLinks: left ${N} -> ${j}: does not resolve while another pass may be converting this tree; judged on a later load`,
        ),
          R++,
          (W = !1);
        return;
      }
      return B(m, N, j, w);
    },
    Fe = (m, N, j, w) => {
      if (l === "migrate") return B(m, N, j, "over copy budget");
      throw w;
    },
    me = (m) => {
      (r.entries = m.entries), (r.bytes = m.bytes);
    },
    dt = async (m, N, j, w, S) => {
      let v = { ...r };
      try {
        OZn(r, 1, S);
      } catch (F) {
        if ((me(v), F instanceof be)) return Fe(m, N, j, F);
        throw F;
      }
      let D = await I();
      try {
        await C_e(w, D, { exclusive: !0, exactMode: !0, nonBlocking: !0 }),
          await mt(D, m, N),
          c.materialized++,
          t(`materializeLinks: copied ${N} (was symlink -> ${j})`);
      } catch (F) {
        if ((await U(D), me(v), !(await H(m)))) z(N, F);
      }
    },
    mt = async (m, N, j) => {
      try {
        if ((await O(), !(await P(m)).isFile())) throw Te("file");
        await Pa(m, N);
      } catch (w) {
        let S = b(w);
        if (S === void 0 || !gU.has(S)) throw w;
        let v = await P(N).catch(() => null);
        if (v === null || !v.isSymbolicLink()) throw w;
        let D = await I();
        await Se(D + Le, j, { flag: "wx" });
        let F = await P(N).catch(() => null);
        if (F === null || !F.isSymbolicLink()) throw w;
        await O(), await Pa(N, D + pe);
        try {
          if ((await O(), !(await P(m)).isFile())) throw Te("file");
          await Pa(m, N);
        } catch (Z) {
          if (!(await H(N)) && (await h()))
            await Pa(D + pe, N).catch(() => {
              Y = !0;
            });
          throw Z;
        }
      }
    },
    pt = async (m, N, j, w) => {
      let S = await I(),
        v = { ...r };
      try {
        OZn(r, 1, 0), await n(w, S, w, S, a, !0, new Set([w]), r, !0);
      } catch (D) {
        if ((await U(S), me(v), D instanceof be)) return Fe(m, N, j, D);
        return z(N, D);
      }
      try {
        let D = await I();
        await Se(D + Le, N, { flag: "wx" });
        let F = await P(m).catch(() => null);
        if (F === null || !F.isSymbolicLink()) {
          await U(S), me(v);
          return;
        }
        await O(), await Pa(m, D + pe);
        try {
          if ((await O(), !(await P(S)).isDirectory())) throw Te("directory");
          await Pa(S, m);
        } catch (Z) {
          if (!(await H(m)) && (await h()))
            await Pa(D + pe, m).catch(() => {
              Y = !0;
            });
          throw Z;
        }
        c.materialized++, t(`materializeLinks: copied ${N} (was symlink -> ${j})`);
      } catch (D) {
        if ((await U(S), me(v), !(await H(m)))) z(N, D);
      }
    },
    Re = async (m, N, j) => {
      let w = C(m, N),
        S = J(a, w),
        v;
      try {
        v = await ke(w);
      } catch (V) {
        let ne = b(V);
        if (ne !== "EINVAL" && ne !== "ENOENT") z(S, V);
        return;
      }
      if (j === 0 && !RIe(N) && sRn(N)) return B(w, S, v, "reserved name");
      if (Ve(S)) return B(w, S, v, "backslash in name");
      let D;
      try {
        D = await TJt(w, M, v, { trustedRoot: a });
      } catch (V) {
        z(S, V);
        return;
      }
      if (D === "network") return B(w, S, v, "network target");
      if (D === "unsupported") return B(w, S, v, "unsupported target spelling");
      if (D !== "clean") return Q(w, S, v);
      let F;
      try {
        F = await se(w);
      } catch (V) {
        let ne = b(V);
        if (ne === "ENOENT" || ne === "ENOTDIR") return Q(w, S, v);
        z(S, V);
        return;
      }
      if (!Cse(F, a)) return B(w, S, v, "escapes plugin root");
      if (Fxe(J(a, F))) return B(w, S, v, "leads into a .git folder");
      if (wt(S)) {
        let V = await je(w, F);
        if (V === "different") return B(w, S, v, "opens a different file than it resolves to");
        if (V === "absent") return Q(w, S, v);
        if (V === "unknown") {
          z(S, Error("kept link identity could not be proven (stat failed or no inode number)"));
          return;
        }
        $e.push({ linkPath: w, rel: S, target: v });
        return;
      }
      if (Cse(m, F)) return B(w, S, v, "ancestor cycle");
      let Z;
      try {
        Z = await P(F);
      } catch (V) {
        let ne = b(V);
        if (ne === "ENOENT" || ne === "ENOTDIR") return Q(w, S, v);
        z(S, V);
        return;
      }
      if (Z.isSymbolicLink()) {
        z(S, Error("target swapped for a link since it was resolved"));
        return;
      }
      if (!Z.isFile() && !Z.isDirectory()) return B(w, S, v, "non-regular target");
      if (Z.isFile()) return dt(w, S, v, F, Z.size);
      return pt(w, S, v, F);
    },
    gt = (m) => jD(lM(m), EW),
    wt = Apa,
    $e = [],
    ht = async () => {
      let m = $e.slice();
      for (let N = 0; N <= $e.length; N++) {
        let j = await Promise.all(
          m.map(async (S) => {
            try {
              let v = await TJt(S.linkPath, M, void 0, { trustedRoot: a });
              if (v === "network") return "network target after conversion";
              if (v === "unsupported") return "unsupported target spelling";
              if (v !== "clean") return "dangling after conversion";
              let D = await se(S.linkPath);
              if (!Cse(D, a)) return "escapes plugin root after conversion";
              let F = await je(S.linkPath, D);
              if (F === "unknown") return "unexamined";
              if (F === "absent") return "dangling after conversion";
              return F === "same"
                ? null
                : "opens a different file than it resolves to after conversion";
            } catch (v) {
              let D = b(v);
              return D === "ENOENT" || D === "ENOTDIR" ? "dangling after conversion" : "unexamined";
            }
          }),
        );
        if (j.every((S) => S === null)) return;
        let w = [];
        for (let [S, v] of m.entries()) {
          let D = j[S];
          if (D === null || D === void 0) w.push(v);
          else if (D === "unexamined")
            if (l === "install")
              z(v.rel, Error("kept link could not be re-checked after conversion"));
            else
              t(
                `materializeLinks: left ${v.rel} -> ${v.target}: could not be re-checked after the conversion; judged on a later load`,
              ),
                R++,
                (W = !1);
          else if (D === "dangling after conversion") await Q(v.linkPath, v.rel, v.target, D);
          else await B(v.linkPath, v.rel, v.target, D);
        }
        m = w;
      }
    },
    Ce = async (m, N) => {
      let j;
      try {
        j = await fe(m, { withFileTypes: !0 });
      } catch (w) {
        z(J(a, m) || ".", w);
        return;
      }
      for (let w of j) {
        let S;
        try {
          S = await uP(m, w);
        } catch (v) {
          if (b(v) !== "ENOENT") z(J(a, C(m, w.name)), v);
          continue;
        }
        if (S.isDirectory) {
          if (N === 0 && gt(w.name)) continue;
          let v;
          try {
            v = await P(C(m, w.name));
          } catch (D) {
            if (b(D) !== "ENOENT") z(J(a, C(m, w.name)), D);
            continue;
          }
          if (v.isSymbolicLink()) await Re(m, w.name, N);
          else if (v.isDirectory()) {
            let D =
              E() !== "windows"
                ? !0
                : await YZ(m, w.name).catch((F) => {
                    if (b(F) !== "ENOENT") z(J(a, C(m, w.name)), F);
                    return null;
                  });
            if (D === null) continue;
            if (!D) {
              z(J(a, C(m, w.name)), Error("directory resolves elsewhere (reparse point)"));
              continue;
            }
            await Ce(C(m, w.name), N + 1);
          }
        } else if (S.isSymbolicLink) await Re(m, w.name, N);
      }
    },
    Ue = setInterval(Ct, De / 4, L);
  Ue.unref();
  let Be = !1;
  try {
    await Ce(a, 0), await ht();
  } finally {
    clearInterval(Ue);
    let m = await h().catch(() => !1);
    if (!Y && !m)
      t(
        `materializeLinks: ${e}: ${L} is no longer the folder this pass made; left in place, tree not vouched for`,
        { level: "warn" },
      );
    Be =
      !Y &&
      m &&
      (await ue(L, { recursive: !0, force: !0 }).then(
        () => !0,
        (N) => (t(`materializeLinks: ${e}: cannot remove ${L}: ${d(N)}`, { level: "warn" }), !1),
      ));
  }
  if (c.failed === 0 && p && W && Be && !(l === "migrate" && (await Xe(a, L))))
    if (l === "migrate" && !(await jt(a))) {
      if (R === 0) c.settledUnvouched = !0;
    } else c.vouched = await Kt(e, a, c);
  return (
    t(
      `materializeLinks: ${e}: materialized=${c.materialized} removed=${c.removed} failed=${c.failed}${R > 0 ? ` left-for-later=${R}` : ""} in ${Math.round(performance.now() - s)}ms`,
    ),
    c
  );
}
var ee = Symbol("refused");
async function ie(e) {
  try {
    return await e;
  } catch (n) {
    let i = b(n);
    if (i !== void 0 && re.has(i)) return ee;
    throw n;
  }
}
async function Bt(e, n, i, s = !1) {
  let r = !0;
  if (i === "install") {
    if (!(await Ie(n, EW))) r = !1;
    if (s) {
      if ((await ie(dC(C(n, Qg)))) === ee) r = !1;
    } else if (!(await Ie(n, Qg))) r = !1;
  }
  let l = await ie(fe(n));
  if (l === ee)
    return (t(`materializeLinks: ${e}: cannot list the tree this time; not stamping`), !1);
  for (let c of l) {
    if (!jD(lM(c), EW)) continue;
    let a = C(n, c);
    if (i === "migrate") {
      let g = await ie(
        P(a).catch((O) => {
          if (b(O) === "ENOENT") return null;
          throw O;
        }),
      );
      if (g === null) continue;
      if (g === ee) {
        r = !1;
        continue;
      }
      if (!g.isDirectory()) {
        if ((await ie(ue(a, { force: !0 }))) === ee) r = !1;
        continue;
      }
      if (Ne(g.mtimeMs)) {
        (r = !1),
          t(
            `materializeLinks: ${e}: ${c} may belong to a pass in progress; not stamping this time`,
          );
        continue;
      }
      let h = await xe(n, c);
      if (h === null) continue;
      if (h) {
        if ((await ze(a)) !== !0) r = !1;
        continue;
      }
      if (!(await Wt(e, n, a))) {
        r = !1;
        continue;
      }
    }
    let p = await xe(n, c);
    if (p === null) continue;
    if (p) {
      if ((await ze(a)) !== !0) r = !1;
      continue;
    }
    if ((await ie(ue(a, { recursive: !0, force: !0 }))) === ee) r = !1;
  }
  return r;
}
async function ze(e) {
  let n = await ie(dC(e));
  return n !== ee && n !== "directory";
}
async function xe(e, n) {
  if (E() !== "windows") return !1;
  let i = await YZ(e, n).catch((s) => {
    let r = b(s);
    if (r === "ENOENT") return null;
    if (r !== void 0 && re.has(r)) return !1;
    throw s;
  });
  return i === null ? null : !i;
}
async function Ie(e, n) {
  let i = await xe(e, n);
  if (i === null) return !0;
  if (i) return ze(C(e, n));
  return (await ie(ue(C(e, n), { recursive: !0, force: !0 }))) !== ee;
}
async function jt(e) {
  return (await fe(e).catch(() => [])).some((i) => !sRn(i));
}
async function Xe(e, n) {
  let i = await fe(e).catch((s) => (b(s) === "ENOENT" ? [] : null));
  if (i === null) return !0;
  return i.some((s) => jD(lM(s), EW) && C(e, s) !== n);
}
async function Wt(e, n, i) {
  let s = !0,
    r = EJt(n),
    l = await ie(
      fe(i).catch((c) => {
        if (b(c) === "ENOENT") return [];
        throw c;
      }),
    );
  if (l === ee) return !1;
  for (let c of l) {
    if (!c.endsWith(Le)) continue;
    let a = C(i, c.slice(0, -Le.length) + pe);
    try {
      let p = C(i, c),
        L = await CV(p, Pt, { throwTransient: !0 });
      if (L === null) continue;
      if (Ve(L)) continue;
      let g = C(n, L),
        h = J(n, g).split(le)[0] ?? "";
      if (
        Ae(L) ||
        g === n ||
        !Cse(g, n) ||
        RIe(h) ||
        jD(lM(h), EW) ||
        !(await P(a)).isSymbolicLink() ||
        (await Cpa(n, J(n, ge(g)), r, { trustedRoot: n })) !== "clean"
      )
        continue;
      let O = await xt(ge(g), n);
      if (O === "outside") continue;
      if (O === "unknown") {
        s = !1;
        continue;
      }
      let _ = await P(g).then(
        () => "present",
        (I) => (b(I) === "ENOENT" ? "vacant" : "unknown"),
      );
      if (_ === "present") continue;
      if (_ === "unknown") {
        s = !1;
        continue;
      }
      await Pa(a, g), t(`materializeLinks: ${e}: restored ${L} from an interrupted pass`);
    } catch (p) {
      let L = b(p);
      if (L === "ENOENT") continue;
      if (
        (t(`materializeLinks: ${e}: cannot restore a parked entry from ${i}: ${d(p)}`, {
          level: "warn",
        }),
        L !== "ENAMETOOLONG" && L !== "EINVAL" && !(p instanceof TypeError))
      )
        s = !1;
    }
  }
  return s;
}
async function m4s(e) {
  let n = C(e, EW),
    i = [
      () => ue(n, { force: !0 }),
      () => Pa(n, gI(n)),
      async () => {
        let s = Oe.O_NOFOLLOW;
        if (E() === "windows" || s === void 0)
          throw Error("in-place invalidation needs O_NOFOLLOW");
        let r = await P(n, { bigint: !0 });
        if (!r.isFile()) throw Error("marker name is not a regular file");
        let l = await Ot(n, Oe.O_WRONLY | s | (Oe.O_NONBLOCK ?? 0));
        try {
          let c = await l.stat({ bigint: !0 });
          if (!c.isFile() || c.nlink !== 1n || c.ino !== r.ino || c.dev !== r.dev)
            throw Error("marker is not the single-named regular file seen");
          await l.truncate(0),
            await l.write(
              `withdrawn
`,
              0,
            );
        } finally {
          await l.close();
        }
      },
    ];
  for (let s of i)
    try {
      return (await s(), !0);
    } catch (r) {
      t(`materializeLinks: ${e}: cannot withdraw ${EW}: ${d(r)}`, { level: "warn" });
    }
  return !1;
}
async function Kt(e, n, i) {
  let s = C(n, EW),
    r = {
      at: new Date().toISOString(),
      cli: {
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
      screen: qe,
      materialized: i.materialized,
      removed: i.removed,
      failed: i.failed,
    },
    l =
      y(r) +
      `
`;
  try {
    return (await Se(s, l, { flag: "wx" }), !0);
  } catch (c) {
    if (b(c) !== "EEXIST")
      return (t(`materializeLinks: ${e}: cannot write ${EW}: ${d(c)}`, { level: "warn" }), !1);
  }
  try {
    if (await Ze(n)) return !0;
    return (await Ie(n, EW), await Se(s, l, { flag: "wx" }), !0);
  } catch (c) {
    return (t(`materializeLinks: ${e}: cannot write ${EW}: ${d(c)}`, { level: "warn" }), !1);
  }
}
var Ge = new WeakMap();
function FJl(e, n, i, s, r) {
  if (!ae() || s === void 0 || K()) return Promise.resolve();
  let l = Ge.get(s);
  if (l === void 0) (l = { attempts: new Map(), deferrals: new Map() }), Ge.set(s, l);
  let c = l.attempts,
    a = c.get(e);
  if (a === void 0)
    (a = Jt(e, n, i, l.deferrals, r).then((p) => {
      if (!p) c.delete(e);
    })),
      c.set(e, a);
  return a;
}
async function Ze(e) {
  let n = C(e, EW),
    i = await P(n).catch((r) => {
      if (b(r) === "ENOENT") return null;
      throw r;
    });
  if (i === null || !i.isFile() || i.size > We) return !1;
  let s = await CV(n, We);
  if (s === null) return !1;
  try {
    return Ft().safeParse(te(s)).success;
  } catch {
    return !1;
  }
}
async function Xt(e) {
  let n = C(e, Qg);
  try {
    let i = await dC(n);
    if (i === "removed") t(`materializeLinks: ${e}: removed ${Qg}: not a directory of markers`);
    return i;
  } catch (i) {
    let s = b(i);
    if (s === void 0 || !re.has(s)) throw i;
    let r;
    try {
      r = await P(n);
    } catch (l) {
      if (b(l) === "ENOENT") return "absent";
      throw l;
    }
    if (r.isDirectory())
      return (
        t(
          `materializeLinks: ${e}: cannot remove from ${Qg} (${s}): a directory of markers this process cannot write in is not listed, probed or converted in this process`,
        ),
        "directory-unproven"
      );
    if (r.isFile() || r.isFIFO() || r.isSocket())
      return (
        t(
          `materializeLinks: ${e}: cannot remove ${Qg} (${s}): not a directory of markers, nothing reads through it; proceeding`,
        ),
        "junk"
      );
    return (
      t(`materializeLinks: ${e}: cannot remove ${Qg} (${s}); leaving the tree as it is`, {
        level: "warn",
      }),
      "unremovable"
    );
  }
}
async function Gt(e) {
  let n = C(e, Qg),
    i = await qt(e, n);
  if (i === null) return;
  let s = await fe(n, { withFileTypes: !0 }).catch((r) => {
    let l = b(r);
    if (l === "ENOENT" || l === "ENOTDIR") return [];
    if (l === void 0 || !re.has(l)) throw r;
    return (
      t(`materializeLinks: ${e}: cannot list ${Qg} (${l}); left for the probe to judge`, {
        level: "warn",
      }),
      []
    );
  });
  for (let r of s) {
    let l = C(n, r.name);
    if (!(await Ye(n, i))) {
      t(
        `materializeLinks: ${e}: ${Qg} was replaced while its children were screened; left for the probe to judge`,
        { level: "warn" },
      );
      return;
    }
    let c = Rpa(r.name),
      a = "nonRegular",
      p = "not a regular file";
    if (r.isDirectory()) {
      if (!c) {
        Me(e, r.name);
        continue;
      }
      (a = "directory"), (p = "wears a directory's type");
    } else if (!r.isSymbolicLink()) {
      let g;
      try {
        g = await P(l);
      } catch (h) {
        let O = b(h);
        if (O === "ENOENT" || O === "ENOTDIR") g = null;
        else if (O !== void 0 && re.has(O)) {
          t(
            `materializeLinks: ${e}: cannot examine ${Qg}/${r.name} (${O}); left for the probe to judge`,
            { level: "warn" },
          );
          continue;
        } else throw h;
      }
      if (g === null) continue;
      if (g.isDirectory()) {
        if (!c) {
          Me(e, r.name);
          continue;
        }
        (a = "directory"), (p = "wears a directory's type");
      } else if (g.isFile()) {
        if (!c) {
          Me(e, r.name);
          continue;
        }
        if (g.size > ve) (a = "oversized"), (p = "larger than any marker");
        else if (g.size > 0 && !MZn(r.name)) continue;
        else {
          if (Ne(g.mtimeMs)) continue;
          (a = "staleLeftover"),
            (p = MZn(r.name)
              ? "in-flight marker outside the live window"
              : "empty file outside the live window");
        }
      }
    }
    if (!(await Ye(n, i))) {
      t(
        `materializeLinks: ${e}: ${Qg} was replaced while its children were screened; left for the probe to judge`,
        { level: "warn" },
      );
      return;
    }
    if (!(await Ht(l, r.name, a))) continue;
    let L;
    try {
      L = a === "directory" ? await Yt(l) : await dC(l);
    } catch (g) {
      let h = b(g);
      if (h === "ENOTDIR") return;
      if (h === void 0 || !re.has(h)) throw g;
      t(
        `materializeLinks: ${e}: cannot remove ${Qg}/${r.name} (${h}); left for the probe to judge`,
        { level: "warn" },
      );
      continue;
    }
    if (L === "removed") t(`materializeLinks: ${e}: removed ${Qg}/${r.name}: ${p}`);
    else if (L === "directory")
      t(`materializeLinks: ${e}: left ${Qg}/${r.name}: a directory, not a session's marker`);
  }
}
function Rpa(e) {
  return /^[0-9]+(\.tmp\.[0-9a-f]+)?$/i.test(e);
}
async function Yt(e) {
  try {
    return (await Mt(e), "removed");
  } catch (n) {
    let i = b(n);
    if (i === "ENOENT") return "absent";
    if (i === "ENOTEMPTY" || i === "EEXIST") return "directory";
    throw n;
  }
}
async function Ht(e, n, i) {
  let s = await P(e).catch(() => null);
  if (s === null || Vt(s, n)) return !1;
  switch (i) {
    case "nonRegular":
      return !s.isFile() && !s.isDirectory();
    case "directory":
      return s.isDirectory();
    case "oversized":
      return s.isFile() && s.size > ve;
    case "staleLeftover":
      return s.isFile() && s.size <= ve && (s.size === 0 || MZn(n)) && !Ne(s.mtimeMs);
  }
}
function Vt(e, n) {
  return /^[0-9]+$/.test(n) && e.isFile() && e.size <= ve && (e.size > 0 || Ne(e.mtimeMs));
}
function Me(e, n) {
  t(
    `materializeLinks: ${e}: left ${Qg}/${n}: not named like a session's marker; the probe judges it`,
  );
}
async function qt(e, n) {
  try {
    let i = await P(n, { bigint: !0 });
    if (!i.isSymbolicLink() && i.isDirectory() && (await YZ(e, Qg))) return i;
    let s = await dC(n);
    return (
      t(
        `materializeLinks: ${e}: ${Qg} re-screened before listing: no longer a real directory (${s === "directory" ? "left, a non-empty directory" : s})`,
      ),
      null
    );
  } catch (i) {
    let s = b(i);
    if (s === "ENOENT" || s === "ENOTDIR") return null;
    if (s === void 0 || !re.has(s)) throw i;
    return (
      t(`materializeLinks: ${e}: cannot re-examine ${Qg} (${s}); left for the probe to judge`, {
        level: "warn",
      }),
      null
    );
  }
}
async function Ye(e, n) {
  let i = await P(e, { bigint: !0 }).catch(() => null);
  return i !== null && !i.isSymbolicLink() && i.isDirectory() && i.dev === n.dev && i.ino === n.ino;
}
async function Jt(e, n, i, s, r) {
  let l = J(n, e),
    c = l.split(le);
  if (!l || Ae(l) || c.length !== 3 || c.some((a) => a === "" || a === "." || a === ".."))
    return !0;
  try {
    if (e.endsWith(".zip")) {
      let O = await P(e).catch((_) => {
        let I = b(_);
        if (I === "ENOENT" || I === "ENOTDIR") return null;
        throw _;
      });
      if (O === null || !O.isDirectory()) return !0;
    }
    let a = await P(e);
    if (a.isSymbolicLink() || (E() === "windows" && !(await YZ(ge(e), Dt(e)))))
      return (
        t(`materializeLinks: skipping ${e}: version dir is a symlink (or can be read as a link)`),
        !0
      );
    if (!a.isDirectory()) return !0;
    let [p, L] = await Promise.all([se(e), se(n)]);
    if (p === L || !Cse(p, L))
      return (t(`materializeLinks: skipping ${e}: resolves outside the plugin cache`), !0);
    let g = await Xt(p);
    if (g === "unremovable" || g === "directory-unproven" || (await Ze(e))) return !0;
    if (g === "directory") await Gt(p);
    if (r !== void 0 && (await r())) {
      let O = await P(e, { bigint: !0 }),
        _ = s.get(p);
      if (
        _ !== void 0 &&
        (_.ino !== O.ino ||
          (_.birthtimeNs !== 0n && O.birthtimeNs !== 0n && _.birthtimeNs !== O.birthtimeNs))
      )
        _ = void 0;
      let I = Date.now();
      if (_ === void 0)
        s.set(p, {
          since: I,
          announced: !1,
          versionPath: e,
          ino: O.ino,
          birthtimeNs: O.birthtimeNs,
        });
      if (_ === void 0 || I - _.since < At)
        return (
          t(
            `materializeLinks: deferring ${p}: in use (possibly by this session), or liveness could not be determined`,
          ),
          !1
        );
      if (!_.announced)
        (_.announced = !0),
          t(
            `materializeLinks: ${p}: deferred since ${new Date(_.since).toISOString()} to in-use markers that still read live, or a liveness probe that kept failing; converting now`,
            { level: "warn" },
          );
    } else s.delete(p);
    if ((await se(e)) !== p)
      return (
        t(`materializeLinks: ${e}: moved while its liveness was probed; judged on a later load`), !1
      );
    let h = await wGo(e, i, { mode: "migrate" });
    return (s.delete(p), h.vouched || h.readOnly || h.settledUnvouched === !0);
  } catch (a) {
    let p = b(a);
    if (p === "ENOENT") {
      for (let [L, g] of s) if (g.versionPath === e) s.delete(L);
      return !1;
    }
    return (t(`materializeLinks: ${e}: ${d(a)}`, { level: "warn" }), p === void 0 || !Rt.has(p));
  }
}
var Lst = 33554432,
  ce = 536870912;
var IZn = 4096,
  we = 64000;
import { readdir as en, realpath as Qe } from "fs/promises";
import { join as et } from "path";
async function Hst(e, n) {
  try {
    let i = await Qe(e);
    if (n === void 0 && !Bs(await Qe(Dce()), i, !1)) return;
    let s = [i],
      r = IZn + we;
    for (let l = s.pop(); l !== void 0 && r >= 0; l = s.pop())
      for (let c of await en(l, { withFileTypes: !0 })) {
        if (l === i && xNt.has(c.name)) continue;
        if (!(await uP(l, c)).isDirectory) r -= 1;
        else if (c.name === "__pycache__") await cl(et(l, c.name));
        else s.push(et(l, c.name));
      }
  } catch (i) {
    t(`__pycache__ not removed: ${d(i)}`);
  }
}
import { createHash as ut } from "crypto";
var tt = "sha256-";
var de = (e) => e.startsWith("node_modules/");
import { lstat as sn, readdir as an } from "fs/promises";
import { join as nt } from "path";
class G extends Error {}
class oe extends G {}
async function it(e, n = !1) {
  let i = [],
    s = [],
    r = [""],
    l = 0,
    c = 0,
    a = 0,
    p = 0;
  for (let L = r.pop(); L !== void 0; L = r.pop()) {
    for (let g of await an(nt(e, L), { encoding: "buffer" })) {
      let h = g.toString("utf8");
      if (!Buffer.from(h, "utf8").equals(g))
        throw new G(`a name under ${L || "its root"} is not UTF-8`);
      if ((L !== "" || !xNt.has(h)) && !(n && h === ".git")) {
        let I = L === "" ? h : `${L}/${h}`,
          U = await sn(nt(e, I)),
          Y = U.isFile() || U.isSymbolicLink();
        if (U.isDirectory()) r.push(I);
        else if (U.isFile()) i.push(I);
        else if (n) continue;
        else if (U.isSymbolicLink() && de(I)) s.push(I);
        else throw new G(`${I} is not a regular file`);
        if (Y && de(I)) (c += 1), (p += U.size);
        else if (Y) (l += 1), (a += U.size);
      }
    }
    if (l > IZn) throw new oe(`it holds more than ${IZn} files`);
    if (c > we) throw new oe(`its node_modules holds more than ${we} files`);
    if (a > Lst) throw new oe(`it holds more than ${Lst} bytes`);
    if (p > ce) throw new oe(`its node_modules holds more than ${ce} bytes`);
  }
  return { files: i, links: s };
}
import { constants as rt } from "fs";
import { lstat as cn, open as un } from "fs/promises";
import { join as fn } from "path";
async function ot(e, n, i = Lst) {
  if (E() !== "windows" && rt.O_NOFOLLOW === void 0)
    throw new G("this platform cannot open a file without following it");
  let r = fn(e, n),
    l = await cn(r);
  await using c = await un(r, rt.O_RDONLY | Lr);
  let a = await c.stat();
  if (!(a.isFile() && a.dev === l.dev && a.ino === l.ino && a.size === l.size))
    throw new G(`${n} changed while it was read`);
  if (a.size > i) throw new G(`${n} is over the size a folder may hold`);
  let L = await c.readFile();
  if (L.length !== a.size) throw new G(`${n} changed while it was read`);
  return L;
}
import { readlink as mn, realpath as st } from "fs/promises";
import {
  dirname as pn,
  isAbsolute as gn,
  join as Pe,
  relative as lt,
  resolve as wn,
  sep as hn,
} from "path";
function at(e, n) {
  let i = lt(e, n);
  return i !== "" && i !== ".." && !i.startsWith(`..${hn}`) && !gn(i);
}
async function ct(e, n) {
  let i = Pe(e, n),
    s = Pe(e, "node_modules"),
    r = await mn(i);
  if (!at(s, wn(pn(i), r))) throw new G(`${n} links outside node_modules`);
  let l = await st(s),
    c = await TJt(Pe(l, lt(s, i)), EJt(l), r, { trustedRoot: l });
  if (c === "dangling") return r;
  if (c !== "clean") throw new G(`${n} links outside node_modules`);
  let a;
  try {
    a = await st(i);
  } catch (p) {
    if (q(p)) return r;
    throw p;
  }
  if (!at(l, a)) throw new G(`${n} links outside node_modules`);
  return r;
}
var ft = 32;
async function Nst(e, n = !1, i) {
  try {
    let s = ut("sha256"),
      r = new Map(),
      l = new Map(),
      { files: c, links: a } = await it(e, n),
      p = new Set(a),
      L = [...c, ...a].toSorted(),
      g = 0,
      h = 0,
      O = 0;
    for (let _ = 0; _ < L.length; _ += ft) {
      let I = L.slice(_, _ + ft),
        U = await Promise.all(
          I.map((Y) =>
            p.has(Y) ? ct(e, Y).then((R) => Buffer.from(R, "utf8")) : ot(e, Y, de(Y) ? ce : Lst),
          ),
        );
      for (let [Y, R] of I.entries()) {
        let W = U[Y];
        if (W === void 0) throw new G(`${R} was not read`);
        let M = p.has(R),
          z = de(R);
        if (z) h += W.length;
        else g += W.length;
        if (g > Lst) throw new G(`it holds more than ${Lst} bytes`);
        if (h > ce) throw new G(`its node_modules holds more than ${ce} bytes`);
        if ((s.update(`${M ? "l" : "f"} ${R}\x00${W.length}\x00`), s.update(W), !M && xXe(R)))
          l.set(R, ut("sha256").update(W).digest("hex"));
        if (i && !M && !z && R.endsWith(".json")) i.set(R, W);
        let H = !M && qsn(R) && (!z || O + W.length <= Lst);
        if ((r.set(R, void 0), H)) {
          let B = W.toString("utf8"),
            Q = Buffer.from(B, "utf8").equals(W);
          if (!Q && !z) throw new G(`${R} is not UTF-8`);
          if (Q) r.set(R, B);
          if (Q && z) O += W.length;
        }
      }
    }
    return { digest: `${tt}${s.digest("base64")}`, texts: r, wasmDigests: l };
  } catch (s) {
    return { refused: d(s), ...(s instanceof oe && { isOverLimit: !0 }) };
  }
}
export {
  qte,
  DYe,
  Dst,
  Fxe,
  sRn,
  Cse,
  Bzr,
  OZn,
  Apa,
  EJt,
  TJt,
  Cpa,
  wGo,
  m4s,
  FJl,
  Rpa,
  Lst,
  IZn,
  Hst,
  Nst,
};
