// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ua } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zn, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Ho, iP } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { lI, Sae, py, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { ejt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { x9, bHe } from "/$bunfs/root/chunk-45p3c4ek.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { Np, Ndo, $m, D7, Fdo, $do, L7, k7o, pHa } from "/$bunfs/root/chunk-z48wzrc7.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { randomBytes as an } from "crypto";
import { constants as V } from "fs";
import {
  access as ln,
  lstat as H,
  readdir as cn,
  readlink as un,
  realpath as W,
  rm as dn,
} from "fs/promises";
import {
  basename as pt,
  dirname as z,
  isAbsolute as Re,
  join as O,
  normalize as j,
  parse as ne,
  resolve as fn,
  sep as N,
} from "path";
import { randomBytes as Mt } from "crypto";
import { constants as Y } from "fs";
import { lstat as Ke, open as me, realpath as ae, stat as Ht } from "fs/promises";
import {
  basename as ve,
  dirname as M,
  isAbsolute as jt,
  join as x,
  normalize as le,
  parse as ke,
  relative as Be,
  resolve as Ye,
  sep as Ce,
} from "path";
var Rt = 2048,
  Ot = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/;
function MUl(e) {
  return e.length >= 1 && e.length <= Rt && gBs(e);
}
function gBs(e) {
  return !Ot.test(e);
}
import { lstat as D, readdir as xe, readlink as Ge, realpath as fe, stat as de } from "fs/promises";
import {
  dirname as Nt,
  isAbsolute as he,
  join as F,
  normalize as re,
  relative as Lt,
  resolve as oe,
  sep as Q,
} from "path";
var Fe = 65536,
  Ft = 4096,
  xt = (e, n) => dt(Wt(), e, n);
async function ukn(e, { dotGitLink: n = "refuse", run: o = xt } = {}) {
  let r = (g, T) => (
      t(`Could not vet the worktree registrations of ${e}: ${T}`, { level: "warn" }),
      { skipped: g, why: T }
    ),
    i = E() === "windows",
    a = async (g) => {
      let T = await Ge(g).then(
        () => "link",
        (_) => (b(_) === "EINVAL" ? "clear" : q(_) ? "missing" : "unknown"),
      );
      if (T !== "missing") return T;
      return (await pHa(g)) ? "missing" : "unknown";
    },
    l = F(e, ".git"),
    c = await L7(l, e),
    u,
    h;
  if (c === "clear") {
    let [g, T] = await Promise.all([
      D(l).catch(() => null),
      de(e).then(
        (_) => _,
        (_) => (q(_) ? null : void 0),
      ),
    ]);
    if (T === null) return r("gone", "the repository root is gone");
    if (T === void 0) return r("unvettable", "the repository root cannot be stat'd");
    if (g === null) return r("unvettable", ".git vanished");
    if (!g.isDirectory()) return r("pointer", ".git is not a real directory (a pointer file)");
    (u = l), (h = [g.uid, T.uid]);
  } else if (c === "missing") {
    let [g, T, _] = await Promise.all([
      D(F(e, "HEAD")).catch(() => null),
      D(F(e, "objects")).catch(() => null),
      de(e).then(
        (v) => v,
        (v) => (q(v) ? null : void 0),
      ),
    ]);
    if (_ === null) return r("gone", "the repository root is gone");
    if (_ === void 0) return r("unvettable", "the repository root cannot be stat'd");
    if (g === null || !g.isFile() || T === null || !T.isDirectory())
      return r("not-a-repository", "no .git, and the root is not a bare git directory");
    (u = e), (h = [_.uid]);
  } else if (c === "link" && n === "vet") {
    let g = await we(l, e);
    if ("refused" in g) return r("unvettable", `.git is a link whose text ${g.refused}`);
    let T = g.text,
      _ = $m(oe(e, T)),
      v = $m(re(e));
    if ((await L7(_, _.startsWith(v + Q) ? v : void 0)) !== "clear")
      return r(
        "unvettable",
        ".git is a link whose target is missing, goes through another link, or cannot be probed",
      );
    let [P, B, Z, K] = await Promise.all([
      D(_).catch(() => null),
      D(F(_, "HEAD")).catch(() => null),
      D(F(_, "objects")).catch(() => null),
      de(e).then(
        (C) => C,
        (C) => (q(C) ? null : void 0),
      ),
    ]);
    if (K === null) return r("gone", "the repository root is gone");
    if (K === void 0) return r("unvettable", "the repository root cannot be stat'd");
    if (
      P === null ||
      !P.isDirectory() ||
      B === null ||
      !B.isFile() ||
      Z === null ||
      !Z.isDirectory()
    )
      return r("unvettable", ".git is a link to something other than a git directory");
    (u = _), (h = [P.uid, K.uid]);
  } else return r("unvettable", ".git is a link, a mount point, or cannot be probed");
  if ((await a(F(u, "commondir"))) !== "missing")
    return r("unvettable", `${u}/commondir exists, which git never writes into a main git dir`);
  let f = i || !h.every(Bt) ? await Dt(e, u, o) : null;
  if (f !== null) return r("unvettable", f);
  let w = F(u, "worktrees"),
    p = await L7(w, e),
    y = new Map(),
    m = new Map();
  if (p === "missing") return { gitDir: u, vetted: y, refused: m };
  let k = p === "clear" ? await xe(w, { encoding: "buffer" }).catch(() => null) : null;
  if (k === null) return r("unvettable", `${w} is a link or cannot be read`);
  for (let g of k) {
    let T = De(g);
    if (T === null) {
      let S = F(w, `<${g.toString("hex")}>`),
        P = "has a name this check and git would read differently";
      m.set(S, "has a name this check and git would read differently"),
        t(
          `Refused worktree admin entry ${S}: has a name this check and git would read differently`,
          { level: "warn" },
        );
      continue;
    }
    let _ = F(w, T),
      v = await Gt(_, e, a, i);
    if (v === "missing") continue;
    if (v === null) continue;
    if (typeof v === "object") y.set(_, v.worktree);
    else m.set(_, v), t(`Refused worktree admin entry ${_}: ${v}`, { level: "warn" });
  }
  return { gitDir: u, vetted: y, refused: m };
}
async function ie(e) {
  for (let n of ["objects", "config", "packed-refs", "hooks", "worktrees"])
    if ((await e(n).catch(() => "unchecked")) !== null) return !0;
  return !1;
}
async function Gt(e, n, o, r) {
  let i = await L7(e, n);
  if (i === "missing") return "missing";
  if (i !== "clear") return "is a link, a mount point, or cannot be probed";
  let a = await D(e).then(
    (m) => m,
    (m) => (q(m) ? null : void 0),
  );
  if (a === void 0) return "cannot be probed";
  if (a === null) return "missing";
  if (a.isSymbolicLink()) return "became a link";
  if (!a.isDirectory()) return r ? "is not a directory" : null;
  let l = await Ct(e, o, r ? 1 / 0 : 1);
  if (l !== null) return l;
  if (
    await ie((m) =>
      D(F(e, m)).catch((k) => {
        if (q(k)) return null;
        throw k;
      }),
    )
  )
    return "holds a git directory's own files (objects, config, packed-refs, hooks or worktrees), or could not be checked for them";
  let c = F(e, "gitdir"),
    u = await D(c).then(
      (m) => m,
      (m) => (q(m) ? null : void 0),
    );
  if (u === void 0) return "gitdir cannot be probed";
  if (u === null)
    return (await o(c)) === "missing"
      ? { worktree: null }
      : "gitdir is absent to lstat but not to the probe (a shortcut beside it, or a race)";
  if (!u.isFile()) return "gitdir is not a regular file";
  if (u.size > Fe) return "gitdir is larger than any git writes";
  let h = await lI(c, Fe, { noFollow: !0 }).catch(() => null);
  if (h === null) return "gitdir cannot be read";
  let f = h.replace(/[\r\n]+$/, "");
  if (f === "") return { worktree: null };
  let w = ge(f, n, r);
  if (w !== null) return w;
  let p, y;
  if (he(f)) {
    let m = re(f),
      k = $m(re(n));
    p = [m];
    let g = (v, S) => (r && S === 0 ? v.toLowerCase() : v),
      T = m.split(Q),
      _ = k.split(Q);
    y =
      T.length > _.length && _.every((v, S) => g(v, S) === g(T[S] ?? "", S))
        ? T.slice(0, _.length).join(Q)
        : void 0;
  } else {
    let m = await fe(n).catch(() => null);
    if (m === null) return "the repository root does not resolve";
    y = m;
    let k = $m(re(n)),
      g = e.startsWith(k + Q) ? F(m, Lt(n, e)) : e;
    p = [oe(g, f), oe(m, f)];
  }
  for (let m of p) {
    if (Ua(m, y ?? n)) return "gitdir names another host";
    let k = await L7(Nt(m), y);
    if (k === "link" || k === "unknown")
      return "gitdir walks through a link, or a component cannot be probed";
    if (k === "clear") {
      let g = await o(m);
      if (g === "link" || g === "unknown")
        return "gitdir names a link, or one that cannot be probed";
    }
  }
  return { worktree: p[0] ?? null };
}
async function Dt(e, n, o) {
  let r = {};
  for (let u of ["GIT_CONFIG_GLOBAL", "GIT_CONFIG_SYSTEM"]) {
    let h = process.env[u];
    if (h !== void 0) r[u] = h;
  }
  let i = await o([...zn, "-C", e, "rev-parse", "--git-dir"], {
    cwd: e,
    env: es({ ...r, ...ejt() }),
    timeout: 1e4,
  }).catch(
    (u) => (
      t(`Could not run git to check the ownership of ${n}: ${d(u)}`, { level: "error" }), null
    ),
  );
  if (i === null) return `git could not be run to check the ownership of ${n}`;
  if (i.code !== 0)
    return `git's ownership check for ${n} failed (exit ${i.code}); if another user owns it, it needs a safe.directory entry`;
  let a = i.stdout.trim();
  if (a === "") return `git gave no answer when checking the ownership of ${n}`;
  let [l, c] = await Promise.all([fe(oe(e, a)).catch(() => null), fe(n).catch(() => null)]);
  return l !== null && c !== null && $m(l) === $m(c)
    ? null
    : `git's ownership check did not name ${n}`;
}
function Bt(e) {
  let n = process.geteuid?.();
  if (n === void 0 || e === n) return !0;
  if (n !== 0) return !1;
  let o = s.SUDO_UID;
  return e === 0 || (o !== void 0 && e === o);
}
function ge(e, n, o) {
  if (e.includes("\uFFFD") || /\p{Cc}/u.test(e) || /^[A-Za-z]:(?![\\/])/.test(e))
    return "gitdir holds bytes git would read differently";
  let r = o ? /[\\/]+/ : /\/+/;
  if (o && e.split(r).some((i) => i !== "." && i !== ".." && /[. ]$/.test(i)))
    return "gitdir holds a component ending in a dot or space";
  if (!he(e)) {
    let i = e.split(r),
      a = i.findIndex((c) => c !== "..");
    return (a < 0 ? [] : i.slice(a)).some((c) => c === "" || c === "." || c === "..")
      ? "gitdir is a relative value git would not write"
      : null;
  }
  if (e.split(r).some((i) => i === "." || i === ".."))
    return "gitdir holds a dot segment git would not write";
  if (!$do(e)) return "gitdir is rooted without a drive or a host";
  if (Ua(e, n)) return "gitdir names another host";
  return r.test(e.slice(-1)) ? "gitdir ends in a separator git would not write" : null;
}
async function we(e, n) {
  let o = await Ge(e, { encoding: "buffer" }).then(
    (a) => {
      let l = a.toString("utf-8");
      return l.includes("\x00") || !Buffer.from(l, "utf-8").equals(a) ? null : l;
    },
    () => null,
  );
  if (o === null) return { refused: "cannot be read" };
  if (/[\p{Cc}\uFFFD]/u.test(o)) return { refused: "holds a control character or U+FFFD" };
  if (Ua(o, n)) return { refused: "names another host" };
  let r = E() === "windows",
    i = r ? /[\\/]+/ : /\/+/;
  if (
    o === "" ||
    i.test(o.slice(-1)) ||
    o.split(i).some((a) => a === "." || a === "..") ||
    (he(o) && !$do(o)) ||
    (r && /^[A-Za-z]:(?![\\/])/.test(o))
  )
    return {
      refused:
        "is empty, ends in a separator, holds a dot segment, or is rooted or drive-relative in a way git would read differently",
    };
  return { text: o };
}
function De(e) {
  let n = e.toString("utf8");
  return !n.includes("\uFFFD") &&
    !/\p{Cc}/u.test(n) &&
    !(E() === "windows" && /[. ]$/.test(n)) &&
    Buffer.from(n, "utf8").equals(e)
    ? n
    : null;
}
async function Ct(e, n, o) {
  let r = E() === "windows",
    i = Ft,
    a = async (l, c) => {
      let u = await xe(l, { encoding: "buffer" }).catch(() => null);
      if (u === null) return `${l} cannot be read`;
      for (let h of u) {
        if (--i < 0) return "holds more files than any entry git writes";
        let f = De(h);
        if (f === null) return `${l} holds a name that is not valid UTF-8`;
        if (r && f.toLowerCase().endsWith(".lnk"))
          return `${F(l, f)} is named as a shortcut, which git never writes here`;
        let w = F(l, f),
          p = await D(w).catch(() => null);
        if (p === null) return `${w} cannot be probed`;
        let y = r && p.isDirectory() ? await L7(w, l) : await n(w);
        if (y === "link" || y === "unknown") return `${w} is a link or cannot be probed`;
        if (p.isDirectory() && c > 1) {
          let m = await a(w, c - 1);
          if (m !== null) return m;
        }
      }
      return null;
    };
  return a(e, o);
}
var Ve = 65536,
  Xe = 65536,
  Ut = "bot_protected_tengu_drifting_zephyr",
  Kt = "bot_protected_tengu_woolly_sutton",
  ye = se({ afterMatch: null, beforeMutation: null }, (e) => {
    (e.afterMatch = null), (e.beforeMutation = null);
  });
async function oJi(e) {
  let n = await ukn(e, { dotGitLink: "vet" });
  if ("skipped" in n) return null;
  let o = await TLt(e, n.gitDir);
  if ("refused" in o)
    return (
      t(`Could not vet the worktree registrations of ${e}: ${o.refused}`, { level: "warn" }), null
    );
  return o.gitDir;
}
async function TLt(e, n) {
  let o = ee(e),
    r = ee(n);
  if (r === o)
    return (await Ke(x(o, ".git")).then(
      () => !0,
      (l) => !q(l),
    ))
      ? {
          refused: `the repository's .git is a link to its own root, ${o}, which cannot be used as a git directory safely`,
        }
      : Me(o, "");
  if (r === ee(x(e, ".git"))) return Me(o, ".git");
  let i = await Yt(r, o);
  return i === "elsewhere"
    ? { gitDir: r }
    : {
        refused:
          i === "inside"
            ? `the repository's .git is a link to ${r}, inside its own working tree, which cannot be opened safely`
            : `the repository's .git is a link to ${r}, which could not be checked against the working tree`,
      };
}
async function Me(e, n) {
  let o = await ae(e).catch(() => null);
  return o === null ? { refused: `${e} could not be resolved` } : { gitDir: x(o, n) };
}
function ee(e) {
  let n = le(e);
  return ke(n).root === n ? n : $m(n);
}
async function Yt(e, n) {
  if (Te(D7(e), D7(n))) return "inside";
  let o = await Ht(n, { bigint: !0 }).catch(() => null);
  if (o === null) return "unknown";
  for (let r = e; ; r = M(r)) {
    let i = await Ke(r, { bigint: !0 }).catch(() => null);
    if (i === null) return "unknown";
    if (i.dev === o.dev && i.ino === o.ino) return "inside";
    if (M(r) === r) return "elsewhere";
  }
}
async function ze(e) {
  let n = ee(e),
    o = await ae(n).catch(() => null);
  return { root: n, tops: [n, o].filter((r) => r !== null) };
}
async function Vt(e, n) {
  let o = new Set(),
    r = [],
    { root: i, tops: a } = await ze(n);
  for (let l of e) {
    let c = $m(le(l));
    if ((o.add(x(c, ".git")), Ua(c, i))) continue;
    let u = M(c),
      h = await Xt(u, qe(u, a));
    if ("refused" in h) {
      r.push(`${c}: ${h.refused}`);
      continue;
    }
    o.add(x(h.resolved, ve(c), ".git"));
  }
  return { gitdirs: o, unresolved: r, tops: a };
}
var He = 16;
async function Xt(e, n) {
  let o = e,
    r = n;
  for (let i = 0; i <= He; i++) {
    let a = o === r ? { verdict: "clear", at: void 0 } : await k7o(o, r);
    if (a.verdict === "clear" || a.verdict === "missing") {
      if (r === void 0) return { resolved: o };
      let u = await ae(r).catch(() => null);
      return u === null ? { refused: `${r} could not be resolved` } : { resolved: x(u, Be(r, o)) };
    }
    if (a.verdict !== "link" || a.at === void 0)
      return { refused: `a component of ${o} cannot be probed` };
    let l = await we(a.at, M(a.at));
    if ("refused" in l) return { refused: `the text of the link ${a.at} ${l.refused}` };
    let c = Ye(M(a.at), l.text);
    if (((o = x(c, Be(a.at, o))), r !== void 0 && !Te(c, r))) r = void 0;
  }
  return { refused: `more than ${He} links lead to ${e}` };
}
function Te(e, n) {
  return e === n || e.startsWith(n.endsWith(Ce) ? n : n + Ce);
}
function Ze(e, n) {
  let o = e.replace(/[\r\n]+$/, "");
  if (o === "" || ge(o, n, E() === "windows") !== null || Ua(o, n)) return null;
  let r = le(jt(o) ? o : Ye(n, o));
  return ve(r) === ".git" && $do(r) ? r : null;
}
function qe(e, n) {
  let o;
  for (let r of n)
    for (let i = r; ; i = M(i)) {
      if (Te(e, i)) {
        if (o === void 0 || i.length > o.length) o = i;
        break;
      }
      if (M(i) === i) break;
    }
  return o;
}
async function Je(e, n, o) {
  let r = o?.tops ?? (await ze(n.repoSpelled)).tops;
  return (await L7(e, qe(M(e), r))) === "missing";
}
function Qe(e) {
  return e !== "" && e !== "." && e !== ".." && !/[\\/\p{Cc}\uFFFD]/u.test(e);
}
function et(e) {
  let n = new Set();
  for (let o of e) {
    let r = ve($m(le(o)));
    for (let i of [zt(r), r]) {
      if (i === "") continue;
      n.add(i);
      for (let a = 1; a <= 99; a++) n.add(`${i}${a}`);
    }
  }
  return [...n];
}
function zt(e) {
  let n = "";
  for (let o = 0; o < e.length; o++) {
    let r = e.charAt(o),
      i = r.charCodeAt(0);
    if (r === "." && (o === 0 || e[o - 1] === ".")) n += o === 0 ? "-" : "";
    else if (r === "{" && e[o - 1] === "@") n += "-";
    else if (i < 32 || i === 127 || " :?[\\^~*".includes(r)) n += "-";
    else n += r;
  }
  while (n.endsWith(".lock")) n = n.slice(0, -5);
  return n;
}
async function Zt() {
  let [e, n] = await Promise.all([
    import("/$bunfs/root/chunk-ymf4g0pg.js"),
    import("/$bunfs/root/chunk-xycqngtv.js"),
  ]);
  return { ...e, host: n.createDeviceTreeHost() };
}
async function tt(e, n) {
  let o = await Zt().catch((c) => ({ failed: d(c) }));
  if ("failed" in o) return { unavailable: `its module did not load: ${o.failed}`, modules: null };
  let r = await ae(ee(n)).catch(() => null),
    i = r !== null && ke(r).root !== r && e === x(r, ".git"),
    a = i ? r : e,
    l = await (i || ke(e).root === e
      ? o.openTreeAnchor(o.host, { gitRoot: a, realRoot: a })
      : o.openTreeAnchorAtName(o.host, e)
    ).catch((c) => ({ unavailable: d(c) }));
  if ("unavailable" in l) return { unavailable: l.unavailable, modules: o };
  if (!i) return l;
  try {
    let c = await l.anchorBeneath(".git"),
      u = await c.lstat("").catch(() => null);
    if (u === null || u.ino === 0n)
      return (
        await c.close().catch(() => {}),
        {
          refused:
            u === null
              ? `${e}: its file id could not be read once it was opened`
              : `${e} is on a volume that reports no file ids`,
        }
      );
    return c;
  } catch (c) {
    return { refused: `could not open ${e} from ${a} without following a link: ${d(c)}` };
  } finally {
    await l.close().catch(() => {});
  }
}
async function nt(e, n, o) {
  let r = await e.open(n, Y.O_RDONLY | Y.O_NONBLOCK).catch((i) => b(i) ?? "EIO");
  if (typeof r === "string") {
    if (r !== "ENOENT") return { unread: Ee(r) };
    let i = await e.lstat(n).then(
      () => "present",
      (a) => b(a) ?? "EIO",
    );
    return i === "ENOENT"
      ? "absent"
      : { unread: i === "present" ? "could not be opened where the held folder has it" : Ee(i) };
  }
  try {
    let i = await r.stat({ bigint: !0 });
    if (e.backend === "darwin_at") {
      let l = await e.lstat(n);
      if (i.dev !== l.dev || i.ino !== l.ino) return { unread: "was replaced as it was opened" };
    }
    if (!i.isFile()) return { unread: "is not a regular file" };
    let a = await be(r, o);
    return a === null ? { unread: "is larger than git writes" } : { text: a };
  } catch {
    return { unread: "could not be read" };
  } finally {
    await r.close().catch(() => {});
  }
}
async function be(e, n) {
  let o = Buffer.alloc(n + 1),
    r = 0;
  for (;;) {
    let { bytesRead: i } = await e.read(o, r, o.length - r, r);
    if (i === 0) break;
    if (((r += i), r > n)) return null;
  }
  return o.subarray(0, r).toString("utf-8");
}
function _e(e) {
  return typeof e.worktreePath === "string" ? [e.worktreePath] : e.worktreePath;
}
async function $e(e) {
  return "worktreePath" in e ? Vt(_e(e), e.repoSpelled) : null;
}
function G(e, n) {
  e.unchecked++, e.kinds.add(n);
}
function Ee(e) {
  return e === "ELOOP"
    ? "is a link"
    : e === "EISDIR"
      ? "is not a regular file"
      : "could not be opened";
}
function rt(e) {
  return e.replace(/[\r\n]+$/, "") === "";
}
function Ae(e, n, o) {
  let r = x(e, "worktrees"),
    { unchecked: i, kinds: a } = o,
    l = [
      ...(n === null || n.unresolved.length === 0
        ? []
        : [
            `a folder on the way to the worktree could not be resolved safely (${n.unresolved.join("; ")}), so a registration recorded under its resolved path could not be matched`,
          ]),
      ...(o.guessed
        ? [
            `${r} cannot be listed here without following links, so only the names git would have given this worktree were checked, and a registration under another name may remain`,
          ]
        : []),
      ...(i === 0
        ? []
        : [
            o.guessed
              ? `some of the names tried in ${r} could not be checked (${[...a].join(", ")}), so one of them may still register this worktree`
              : `${i === 1 ? "one entry" : `${i} entries`} in ${r} could not be checked (${[...a].join(", ")}), so ${i === 1 ? "it" : "one of them"} may still register this worktree`,
          ]),
    ];
  return l.length === 0 ? { outcome: "none" } : { unmatched: l.join("; ") };
}
function ot(e, n) {
  return n === null || Fdo(We(e), [...n.gitdirs].map(We));
}
function We(e) {
  return E() === "windows" ? e.replace(/^[a-z](?=:)/, (n) => n.toUpperCase()) : e;
}
async function it(e, n, o, r) {
  let i = { guessed: !1, unchecked: 0, kinds: new Set() },
    a =
      "entryId" in o
        ? [o.entryId]
        : await e.list("worktrees").catch((l) => {
            if (q(l)) return [];
            if (b(l) === "WORKING_LIST_UNSUPPORTED") return ((i.guessed = !0), et(_e(o)));
            throw l;
          });
  for (let l of a) {
    if (!Qe(l)) {
      if (!i.guessed) G(i, "an entry name this check cannot read exactly");
      continue;
    }
    let c = `worktrees/${l}`,
      u = await e.lstat(c).catch((p) => (q(p) ? null : void 0));
    if (u === void 0) {
      G(i, "an entry that could not be inspected");
      continue;
    }
    if (u === null || !u.isDirectory()) {
      if (u?.isSymbolicLink()) G(i, "an entry that is a link");
      else if (u !== null && E() === "windows") G(i, "an entry that is not a folder");
      continue;
    }
    let h = await nt(e, `${c}/gitdir`, Ve);
    if (h === "absent") continue;
    if ("unread" in h) {
      G(i, `a gitdir file that ${h.unread}`);
      continue;
    }
    let f = Ze(h.text, x(n, "worktrees", l));
    if (f === null && !rt(h.text)) G(i, "a gitdir file whose path could not be checked safely");
    if (f === null || !ot(f, r)) continue;
    let w = await e.lstat(`${c}/locked`).then(
      () => !0,
      (p) => !q(p),
    );
    return {
      entryId: l,
      locked: w,
      recordedGitdir: f,
      rel: c,
      identity: { dev: u.dev, ino: u.ino },
    };
  }
  return i;
}
async function Ie(e, n) {
  return qt(e, n).catch((o) => ({ unavailable: d(o) }));
}
async function qt(e, n) {
  let o = await tt(e, n.repoSpelled);
  if ("refused" in o) return { unavailable: o.refused };
  if ("unavailable" in o) return { unavailable: o.unavailable };
  try {
    let r = await $e(n),
      i = await it(o, e, n, r);
    if ("unchecked" in i) {
      let a = Ae(e, r, i);
      return "unmatched" in a ? { unavailable: a.unmatched } : null;
    }
    return { entryId: i.entryId, locked: i.locked, recordedGitdir: i.recordedGitdir };
  } finally {
    await o.close().catch(() => {});
  }
}
async function Qnt(e, n, o) {
  return Jt(e, n, o).catch((r) => R(e, d(r)));
}
async function Jt(e, n, o) {
  let r = await tt(e, n.repoSpelled);
  if ("refused" in r) return R(e, r.refused);
  if ("unavailable" in r) {
    let { modules: i } = r;
    return r.unavailable === "no_ffi" && i !== null && i.host.platform() === "macos"
      ? sn(e, n, o, await i.darwinNoFollowAnyEnforced(i.host))
      : R(e, `this build cannot open files here without following links (${r.unavailable})`);
  }
  try {
    let i = await $e(n),
      a = await it(r, e, n, i);
    if ("unchecked" in a) {
      let h = Ae(e, i, a);
      return "unmatched" in h ? R(e, h.unmatched) : h;
    }
    if (!(await Je(a.recordedGitdir, n, i)))
      return R(
        e,
        `could not confirm the worktree is gone: ${a.recordedGitdir} exists, or a link or unreadable folder is on the way to it`,
      );
    await ye.afterMatch?.(a.entryId);
    let l = async () => {
      let h = await r.lstat(a.rel).catch(() => null);
      return h !== null && te(h, a.identity);
    };
    if (!(await l()))
      return R(
        e,
        `worktrees/${a.entryId} changed since it was read, or this volume cannot show it is the same folder`,
      );
    if (await Ue(r, a.rel)) return R(e, `${lt(a.entryId)}, so nothing in it was removed`);
    if (a.locked) {
      if (!(await on(r, a.rel, o.locked))) return R(e, `worktrees/${a.entryId} is locked`);
    }
    await ye.beforeMutation?.(a.entryId);
    let c = await Pe(r, a.rel, a.identity, e);
    if (c !== null)
      return (await je(r), { outcome: "dropped", entryId: a.entryId, adminRemoved: c });
    if ((await r.unlink(`${a.rel}/gitdir`), !(await l())))
      return { outcome: "dropped", entryId: a.entryId, adminRemoved: !1 };
    if (await Ue(r, a.rel))
      return (
        t(
          `Dropped the registration worktrees/${a.entryId} in ${e} (git no longer lists it) but left its folder, which now has a git directory's own files (objects, config, packed-refs, hooks or worktrees) in it, or could not be checked for them. git's next \`git worktree prune\` or \`git gc\` deletes that folder whole; move out anything you need first.`,
          { level: "warn" },
        ),
        { outcome: "dropped", entryId: a.entryId, adminRemoved: !1 }
      );
    let u = await Qt(r, a.rel, a.identity);
    return (await je(r), { outcome: "dropped", entryId: a.entryId, adminRemoved: u });
  } catch (i) {
    return R(e, d(i));
  } finally {
    await r.close().catch(() => {});
  }
}
async function je(e) {
  if (!X(Ut, { safe: !0 })) await e.rmdir("worktrees").catch(() => {});
}
async function VYt(e, n, o = { locked: "keep" }) {
  let r = await oJi(e);
  return r === null
    ? R(
        e,
        'the repository could not be vetted (see the "Could not vet the worktree registrations" line above)',
      )
    : Qnt(r, { worktreePath: n, repoSpelled: e }, o);
}
function R(e, n) {
  return (
    t(`Left a git worktree registration in ${e} in place: ${n}`, { level: "warn" }),
    { outcome: "kept", reason: n }
  );
}
var st = [
    "logs/HEAD",
    "HEAD",
    "ORIG_HEAD",
    "FETCH_HEAD",
    "AUTO_MERGE",
    "MERGE_HEAD",
    "MERGE_MSG",
    "MERGE_RR",
    "MERGE_AUTOSTASH",
    "MERGE_MODE",
    "SQUASH_MSG",
    "COMMIT_EDITMSG",
    "REBASE_HEAD",
    "CHERRY_PICK_HEAD",
    "REVERT_HEAD",
    "BISECT_LOG",
    "BISECT_START",
    "BISECT_TERMS",
    "BISECT_NAMES",
    "BISECT_EXPECTED_REV",
    "BISECT_ANCESTORS_OK",
    "BISECT_RUN",
    "BISECT_FIRST_PARENT",
    "BISECT_HEAD",
    "index",
    "index.lock",
    "commondir",
    "locked",
    "config.worktree",
    "info/sparse-checkout",
    "CLAUDE_BASE",
  ],
  at = ["refs/bisect", "refs/worktree", "refs/rewritten", "refs", "logs", "info", x9, bHe];
function Ue(e, n) {
  return ie((o) =>
    e.lstat(`${n}/${o}`).catch((r) => {
      if (q(r)) return null;
      throw r;
    }),
  );
}
function lt(e) {
  return `worktrees/${e} has a git directory's own files (objects, config, packed-refs, hooks or worktrees) in it, or could not be checked for them`;
}
async function Qt(e, n, o) {
  return (
    await Se(e, n, o),
    e.rmdir(n).then(
      () => !0,
      (r) => (
        t(`Dropped the registration ${n} but left its folder: ${d(r)}`, { level: "warn" }), !1
      ),
    )
  );
}
async function Pe(e, n, o, r) {
  let i = E();
  if ((i !== "linux" && i !== "wsl") || !X(Kt, { safe: !0 })) return null;
  let a = `worktrees/claude-dropped-${Mt(4).toString("hex")}`,
    l = `${a}/entry`;
  try {
    await e.mkdirp(a), await e.rename(n, l);
  } catch (h) {
    await e.rmdir(a).catch(() => {});
    let f = b(h);
    if (f === "ENOENT" && (await e.lstat(n).then(() => !1, q))) return null;
    if (f === "EXDEV")
      return (
        t(
          `Could not move ${n} in ${r} out of the worktrees git lists (EXDEV), so it is emptied where it is; a sandboxed command still running can then rewrite the files in it`,
          { level: "warn" },
        ),
        null
      );
    throw new A(
      `${n} was left in place: it could not be moved out of the worktrees git lists (${d(h)}). Try git worktree prune once no command is using it; if git cannot delete it, check the folder's permissions.`,
      "the registration entry could not be moved out of the worktrees git lists",
    );
  }
  let c = await e.anchorBeneath(l).catch(() => null),
    u = await c?.lstat("").catch(() => null);
  if (c === null || u == null || !te(u, o)) {
    if (
      (await c?.close().catch(() => {}),
      await e.rename(l, n).then(
        () => !0,
        () => !1,
      ))
    )
      throw (
        await e.rmdir(a).catch(() => {}),
        new A(
          `${n} changed since it was read, or this volume cannot show it is the same folder`,
          "the registration entry changed since it was read",
        )
      );
    return (
      t(
        `Dropped the registration ${n} in ${r} (git no longer lists it) but left what was moved to ${l}: it is not the folder that was matched, or this volume cannot show that it is. git's next \`git worktree prune\` or \`git gc\` deletes it whole; move out anything you need first.`,
        { level: "warn" },
      ),
      !1
    );
  }
  try {
    for (let h of ["gitdir", ...st]) await c.unlink(h).catch(() => {});
    await ct(e, l, o);
    for (let h of at) await c.rmdir(h).catch(() => {});
  } finally {
    await c.close().catch(() => {});
  }
  try {
    return (await e.rmdir(l), await e.rmdir(a), !0);
  } catch (h) {
    return (
      t(
        `Dropped the registration ${n} in ${r} but left ${a}: ${d(h)}; git worktree prune removes it`,
        { level: "warn" },
      ),
      !1
    );
  }
}
function te(e, n) {
  return e.isDirectory() && e.dev !== 0n && !Ni(e.ino) && e.dev === n.dev && e.ino === n.ino;
}
async function Se(e, n, o) {
  for (let r of st) await e.unlink(`${n}/${r}`).catch(() => {});
  await ct(e, n, o);
  for (let r of at) await e.rmdir(`${n}/${r}`).catch(() => {});
}
var en =
    /^(?:tables\.list(?:\.lock)?|0x[0-9a-f]{12,16}-0x[0-9a-f]{12,16}-[0-9a-f]{8}\.(?:(?:ref|log)(?:\.lock)?|temp\.[A-Za-z0-9]{6}))$/,
  tn = 1024,
  nn = "refs/heads",
  pe = "reftable";
function rn(e) {
  return e
    .list("", tn)
    .catch((n) => (b(n) === "WORKING_LIST_UNSUPPORTED" ? e.list("").catch(() => null) : null));
}
async function ct(e, n, o) {
  let r = await Promise.resolve()
    .then(() => e.anchorBeneath(n))
    .catch(() => null);
  if (r === null) return;
  try {
    let i = await r.lstat("").catch(() => null);
    if (i === null || !te(i, o)) return;
    let a = await r.anchorBeneath(pe).catch(() => null);
    if (a === null) return;
    try {
      let [l, c] = await Promise.all([
        a.lstat("").catch(() => null),
        e.lstat(pe).catch(() => null),
      ]);
      if (
        l === null ||
        c === null ||
        !l.isDirectory() ||
        !c.isDirectory() ||
        (l.dev === c.dev && l.ino === c.ino)
      )
        return;
      let u = await rn(a);
      if (u === null) return;
      for (let h of u) if (en.test(h)) await a.unlink(h).catch(() => {});
    } finally {
      await a.close().catch(() => {});
    }
    await r.unlink(nn).catch(() => {}), await r.rmdir(pe).catch(() => {});
  } finally {
    await r.close().catch(() => {});
  }
}
async function on(e, n, o) {
  if (o === "drop") return !0;
  if (o === "keep") return !1;
  let r = await nt(e, `${n}/locked`, Xe);
  if (r === "absent" || "unread" in r || !o.unlockIf(r.text.replace(/[\r\n]+$/, ""))) return !1;
  return (await e.unlink(`${n}/locked`), !0);
}
async function sn(e, n, o, r) {
  if (!r)
    return R(e, "this macOS version does not enforce O_NOFOLLOW_ANY, so links cannot be refused");
  let i = await $e(n),
    a = "entryId" in n ? [n.entryId] : et(_e(n)),
    l = { guessed: !("entryId" in n), unchecked: 0, kinds: new Set() },
    c = Y.O_NONBLOCK | iP | Ho;
  for (let h of a) {
    if (!Qe(h)) {
      if (!l.guessed) G(l, "an entry name this check cannot read exactly");
      continue;
    }
    let f = x(e, "worktrees", h),
      w = await me(x(f, "gitdir"), Y.O_RDWR | c).catch((p) => b(p) ?? "EIO");
    if (typeof w === "string") {
      if (w !== "ENOENT" && w !== "ENOTDIR")
        G(
          l,
          w === "ELOOP"
            ? "a gitdir file that is a link, or a link on the way to it"
            : `a gitdir file that ${Ee(w)}`,
        );
      continue;
    }
    try {
      let p = await w.stat();
      if (!p.isFile() || p.nlink !== 1) {
        G(
          l,
          !p.isFile()
            ? "a gitdir file that is not a regular file"
            : p.nlink > 1
              ? "a gitdir file with more than one name"
              : "a gitdir file that was removed after it was opened",
        );
        continue;
      }
      let y = await be(w, Ve),
        m = y === null ? null : Ze(y, f);
      if (y === null) G(l, "a gitdir file that is larger than git writes");
      else if (m === null && !rt(y)) G(l, "a gitdir file whose path could not be checked safely");
      if (m === null || !ot(m, i)) continue;
      let k = await me(x(f, "locked"), Y.O_RDONLY | c).catch((g) => (q(g) ? null : void 0));
      if (k !== null) {
        let g = await k?.stat().catch(() => null),
          T = k !== void 0 && g?.isFile() === !0 ? await be(k, Xe).catch(() => null) : null;
        if (
          (await k?.close().catch(() => {}),
          T === null ||
            o.locked === "keep" ||
            (o.locked !== "drop" && !o.locked.unlockIf(T.replace(/[\r\n]+$/, ""))))
        )
          return R(e, `worktrees/${h} is locked`);
      }
      if (!(await Je(m, n, i)))
        return R(
          e,
          `could not confirm the worktree is gone: ${m} exists, or a link or unreadable folder is on the way to it`,
        );
      if (
        await ie(async (g) => {
          let T = await me(x(f, g), Y.O_RDONLY | c).catch((_) => {
            if (q(_)) return null;
            throw _;
          });
          if (T === null) return null;
          try {
            return await T.stat();
          } finally {
            await T.close().catch(() => {});
          }
        })
      )
        return R(e, `${lt(h)}, so nothing in it was changed`);
      return (
        await ye.beforeMutation?.(h),
        await w.truncate(0),
        { outcome: "dropped", entryId: h, adminRemoved: !1 }
      );
    } catch (p) {
      return R(e, d(p));
    } finally {
      await w.close().catch(() => {});
    }
  }
  let u = Ae(e, i, l);
  return "unmatched" in u ? R(e, u.unmatched) : u;
}
var hn = 65536,
  kt = 3,
  ut = null;
function gn() {
  return (ut ??= Promise.all([
    import("/$bunfs/root/chunk-ymf4g0pg.js"),
    import("/$bunfs/root/chunk-xycqngtv.js"),
  ])
    .then(([e, n]) => ({ tree: e, host: n.createDeviceTreeHost() }))
    .catch((e) => {
      throw ((ut = null), e);
    }));
}
function wn() {
  return E() === "windows" ? V.O_RDONLY : V.O_RDONLY | V.O_NONBLOCK;
}
async function fkn(
  e,
  n,
  {
    forceTwice: o = !1,
    git: r,
    trustedRoot: i,
    resolveAboveParent: a = !1,
    deregisterIfStopped: l = !1,
    pointerFirst: c = !1,
  } = {},
) {
  let u = await $t(i === void 0 ? [e] : [e, i], n, { parentLinkToRoot: a });
  if (u === null) return { outcome: "refused", reason: `${n} has no parent directory` };
  if ("refused" in u) return { outcome: "refused", reason: u.refused };
  let { base: h, rel: f, underRoot: w } = u,
    p = r ?? (await Tn(e));
  if ("why" in p)
    return {
      outcome: "refused",
      reason: `the repository's git directory failed its safety checks (${p.why})`,
    };
  let y = p.dir,
    m = await U(h, w ? "root" : a ? "not_a_link" : "canonical");
  if (!("held" in m))
    return m.outcome === "unanchored" ? m : { outcome: "refused", reason: m.reason };
  let { held: k, realBase: g } = m;
  try {
    let T = await k.lstat(f).then(
      (I) => I.isDirectory(),
      () => !1,
    );
    if (
      T &&
      (await k.list(f).then(
        () => !1,
        (I) => Oe(I),
      ))
    )
      return { outcome: "unanchored", reason: "no_descriptor_listing" };
    let _ = w || a ? [n, O(g, ...f.split("/"))] : [n],
      v = await Ie(y, { worktreePath: _, repoSpelled: p.root });
    if (T && v !== null && !("unavailable" in v)) {
      let I = await Pn(k, f, [n, O(g, ...f.split("/"))], e, y);
      if (I !== null && I !== v.entryId) {
        let J = await Ie(y, { entryId: I, worktreePath: _, repoSpelled: p.root });
        if (J !== null && !("unavailable" in J)) v = J;
      }
    }
    if (v !== null && "unavailable" in v)
      return {
        outcome: "refused",
        reason: `git's records of worktrees in ${y} could not be checked safely (${v.unavailable})`,
      };
    if (v === null) return { outcome: "not_registered" };
    if (
      !w &&
      !Tt(
        v.recordedGitdir,
        [n, O(g, ...f.split("/"))].map((I) => O(j(I), ".git")),
      )
    )
      return {
        outcome: "refused",
        reason: `the folder holding ${n} resolved to a different place while it was being checked (a link may have been swapped in)`,
      };
    if (v.locked && !o) return { outcome: "locked" };
    let S = o ? "drop" : "keep",
      P = await k.lstat(f).then(
        (I) => I,
        (I) => ({ error: I }),
      );
    if (
      "error" in P &&
      q(P.error) &&
      (await k.lstat(mn(f)).then(
        (I) => I.isDirectory(),
        () => !1,
      ))
    )
      return wt(
        n,
        await Qnt(y, { entryId: v.entryId, repoSpelled: p.root }, { locked: S }),
        y,
        v.entryId,
      );
    if ("error" in P || !P.isDirectory())
      return {
        outcome: "refused",
        reason:
          "error" in P && q(P.error)
            ? `the directory holding ${n} is missing`
            : `${n} is not a directory reachable without a link (${"error" in P ? (b(P.error) ?? "unknown error") : "not a directory"})`,
      };
    let B = await Pt(k, `${f}/.git`);
    if ("error" in B)
      return { outcome: "refused", reason: `the .git file in ${n} could not be read (${B.error})` };
    if (B.value === null || !(await It(B.value, [n, O(g, ...f.split("/"))], e, y, v.entryId)))
      return { outcome: "not_pointing_back" };
    let Z = l ? await vt(y, v.entryId) : null,
      K = typeof Z === "object" ? Z : null,
      C = { deleted: !1 };
    try {
      await Rn(k, f, B.bytes, C, { pointerFirst: c });
    } catch (I) {
      if (!C.deleted && Oe(I)) return { outcome: "unanchored", reason: "no_descriptor_listing" };
      let J = $n(I);
      t(`Worktree checkout ${n} not fully deleted: ${d(I)}`, { level: "warn" });
      let St = K !== null && C.deleted && (await _n(y, v.entryId, K, S));
      return { outcome: "delete_failed", reason: J, started: C.deleted, deregistered: St };
    }
    return wt(
      n,
      await Qnt(y, { entryId: v.entryId, repoSpelled: p.root }, { locked: S }),
      y,
      v.entryId,
    );
  } finally {
    await k.close().catch(() => {});
  }
}
async function TJ(e, n, { rootIsCanonical: o = !1, fileOnly: r = !1, givesTurns: i = !1 } = {}) {
  let a = n === void 0 ? At(e) : await $t([n], e);
  if (a === null)
    throw new A(`${e} has no parent directory`, "the path to delete has no parent directory");
  if ("refused" in a)
    throw new A(
      a.refused,
      "the path to delete reaches its root by a spelling that cannot be checked safely",
    );
  let l = await U(a.base, n === void 0 || !a.underRoot ? "not_a_link" : o ? "canonical" : "root", {
    anyMachineLimit: r,
  });
  if (!("held" in l)) {
    if (l.outcome === "unanchored") return { unanchored: l.reason };
    if (l.absent === !0) return "absent";
    throw new A(
      `could not open the directory above ${e}: ${l.reason}`,
      "the directory above the path to delete could not be opened",
    );
  }
  try {
    if (r) return (await l.held.unlink(a.rel), "deleted");
    return (await Le(bt(l), a.rel, void 0, i)) ? "deleted" : "absent";
  } catch (c) {
    if (r && q(c)) return "absent";
    if (Oe(c)) return { unanchored: "no_descriptor_listing" };
    throw c;
  } finally {
    await l.held.close().catch(() => {});
  }
}
async function R0r(e) {
  let n = await U(e, "root", { holdBase: !0 }),
    o = "held" in n || n.outcome === "unanchored" ? n : await U(e, "root");
  if ("held" in o) return bt(o);
  if (o.outcome === "refused")
    throw new A(o.reason, "the folder could not be opened without following links");
  return { unanchored: o.reason };
}
async function DUl(e, n, o = {}) {
  if (typeof (await TJ(e, n, o)) === "object") await dn(e, { recursive: !0, force: !0 });
}
async function x0r(e, n, o) {
  let r = await U(e, "not_a_link", { holdBase: !0 });
  if (!("held" in r))
    throw new A(r.reason, "the folder could not be opened without following links");
  try {
    await r.held.rename(n, o);
  } finally {
    await r.held.close().catch(() => {});
  }
}
function jyt(e) {
  switch (e.outcome) {
    case "removed":
      return "removed";
    case "not_registered":
      return "git has no usable record of a worktree at this path; nothing was deleted";
    case "locked":
      return "the worktree is locked (by `git worktree lock`); nothing was deleted. `git worktree unlock <path>` unlocks it";
    case "not_pointing_back":
      return "the worktree's .git file is missing or does not point to git's record of it; nothing was deleted";
    case "refused":
      return `${e.reason}; nothing was deleted`;
    case "delete_failed":
      if (e.reason === ft) return `${ft}; try removing it again once nothing is writing to it`;
      if (e.reason === "WORKING_NAME_NOT_PLAIN")
        return "it holds a file name that Windows cannot delete this way; some of its other files may already be deleted";
      if (e.reason === "ENOTEMPTY")
        return "a folder in it could not be emptied: it may be unreadable, or something may still be writing to it; check its permissions and try removing it again";
      if (e.reason === "WORKING_FILE_HELD")
        return "a program has one of its files open; try removing it again once that program closes it";
      return e.reason === "EBUSY"
        ? "some of its files could not be deleted: EBUSY; a program may have them open, so try removing it again"
        : `some of its files could not be deleted: ${e.reason}`;
    case "registration_kept":
      return `its files were deleted, but git still lists it (${e.reason})`;
    case "unanchored":
      return e.reason === "no_descriptor_listing"
        ? "this machine cannot list a folder it holds open, so it cannot delete it without following links"
        : `this machine cannot open folders without following links (${e.reason})`;
  }
}
var ft = "files kept appearing in the worktree while it was being deleted";
function Oe(e) {
  return b(e) === "WORKING_LIST_UNSUPPORTED";
}
function mn(e) {
  return e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
}
async function U(e, n, { holdBase: o = !1, anyMachineLimit: r = !1 } = {}) {
  let i = (g, T = !1) => ({ outcome: "refused", reason: g, absent: T }),
    l = await (async () => {
      if (n === "root") return W(e);
      let g = O(await W(z(e)), pt(e));
      return n === "not_a_link" && E() !== "windows" && (await yn(g)) ? W(g) : g;
    })().catch((g) => (q(g) ? void 0 : b(g) === "ELOOP" ? "link" : null));
  if (l === "link") return i(`${e} is a link, or its spelling differs from the one on disk`);
  if (l === void 0 || l === null) return i(`${e} does not exist or cannot be read`, l === void 0);
  if (n === "canonical" && !ce(l, e))
    return i(
      `${e} is reached through a link, or its spelling differs from the one on disk (it resolves to ${l})`,
    );
  let c = ne(l).root,
    u = E() === "windows" || o ? l : await pn(l);
  if (u === null) return i(`a directory above ${e} cannot be read`);
  let h = await gn().catch((g) => ({ failed: d(g) }));
  if ("failed" in h) return i(`${e} could not be opened safely (${h.failed})`);
  let { tree: f, host: w } = h,
    p = await f
      .openTreeAnchor(w, { gitRoot: u, realRoot: u })
      .catch((g) => ({ failed: d(g), code: b(g) }));
  if ("failed" in p) {
    let g = u === l;
    return g && p.code === "ENOENT"
      ? i(`${e} does not exist`, !0)
      : g && (p.code === "ELOOP" || p.code === "ENOTDIR")
        ? i(`${e} is a link, or changed while it was being opened`)
        : g && p.code === "WORKING_ROOT_NOT_CANONICAL"
          ? i(`${e} is reached through a link, or its spelling differs from the one on disk`)
          : i(`${e} could not be opened safely (${p.failed})`);
  }
  if ("unavailable" in p) {
    let g = f.getUnavailableReason(await f.checkAnchoring(c, { host: w })),
      T =
        r || g === "no_ffi" || (g === "remote_volume" && (n !== "not_a_link" || (await kn(e, c))));
    return g !== null && (E() !== "windows" || T)
      ? { outcome: "unanchored", reason: g }
      : i(`${e} could not be opened safely (${p.unavailable})`);
  }
  let y = u === l ? "" : l.slice($m(u).length).split(N).filter(Boolean).join("/"),
    m = yt(p, y),
    k = await m.lstat("").then(
      (g) => g,
      (g) => ({ error: g }),
    );
  if ("error" in k || !k.isDirectory())
    return (
      await p.close().catch(() => {}),
      "error" in k && q(k.error)
        ? i(`${e} does not exist`, !0)
        : i(`${e} is a link, or changed while it was being opened`)
    );
  return { held: m, realBase: l };
}
async function pn(e) {
  let n = ne(e).root,
    o = e.slice(n.length).split(N).filter(Boolean),
    r = n,
    i = n,
    a = !1,
    l = [];
  for (let c of o) {
    let u = await Ne(i, V.R_OK),
      h = await Ne(i, V.W_OK);
    if (u === null || h === null) return null;
    if (!u) {
      let f = await H(i).catch(() => null);
      if (f === null || f.uid === process.getuid?.() || h) return null;
      if (a) {
        if (
          ![...(await Promise.all(l.map((y) => H(y.dir).catch(() => null)))), f].every(
            (y, m) => y?.uid === 0 && (l[m]?.writable ? (y.mode & 512) !== 0 : (y.mode & 18) === 0),
          )
        )
          return null;
      }
      r = O(i, c);
    }
    l.push({ dir: i, writable: h }), (a ||= h), (i = O(i, c));
  }
  return r;
}
async function kn(e, n) {
  let o = await W(ne(e).root).catch(() => null);
  return o !== null && Np($m(ne(o).root)) === Np($m(n));
}
async function Ne(e, n) {
  return ln(e, n).then(
    () => !0,
    (o) => (["EACCES", "EPERM", "EROFS"].includes(b(o) ?? "") ? !1 : null),
  );
}
async function yn(e) {
  let n = await H(e).catch(() => null);
  if (n === null || !n.isSymbolicLink()) return !1;
  for (let o = z(e); ; o = z(o)) {
    if (
      (await H(o).then(
        (i) => i.uid,
        () => null,
      )) !== 0 ||
      (await Ne(o, V.W_OK)) !== !1
    )
      return !1;
    if (z(o) === o) return !0;
  }
}
function yt(e, n) {
  let o = (r) => (n === "" ? r : r === "" ? n : `${n}/${r}`);
  return {
    lstat: (r) => e.lstat(o(r)),
    list: (r, i) => e.list(o(r), i),
    mkdirp: (r, i) => e.mkdirp(o(r), i),
    unlink: (r) => e.unlink(o(r)),
    rmdir: (r) => e.rmdir(o(r)),
    rename: (r, i) => e.rename(o(r), o(i)),
    removeTree: (r, i) => e.removeTree(o(r), i),
    open: (r, i) => e.open(o(r), i),
    create: (r, i, a) => e.create(o(r), i, a),
    close: () => e.close(),
    anchorBeneath: (r) => e.anchorBeneath(o(r)),
  };
}
var bn = 512,
  En = 1e7,
  vn = 16;
function bt({ held: e, realBase: n }) {
  return E() === "windows" ? Et(e, n, 0, { left: En, stretchBeganAt: performance.now() }) : e;
}
function Et(e, n, o, r) {
  let i = (l) => O(n, ...l.split("/")),
    a = () =>
      Object.assign(Error("not offered by the listing by path"), {
        code: "WORKING_LIST_UNSUPPORTED",
      });
  return {
    ...e,
    list: async (l, c) => {
      if (c !== void 0) throw a();
      let u = l === "" ? null : await e.anchorBeneath(l);
      try {
        return (await cn(i(l))).filter((f) => /^(?!\.{0,2}$)[^/\\\0]+$/.test(f));
      } finally {
        await u?.close().catch(() => {});
      }
    },
    removeTree: async (l, { keep: c, onDeleted: u, givesTurns: h = !1 } = {}) => {
      if (c !== void 0) throw a();
      if (o >= bn)
        throw Object.assign(Error("directory too deep to remove"), { code: "ENAMETOOLONG" });
      let f = (w) => (p) => {
        if (q(p)) return w;
        throw p;
      };
      for (let w = 0; ; w++) {
        let p = await e.anchorBeneath(l).catch(f(null));
        if (p === null) return;
        let y = Et(yt(p, ""), i(l), o + 1, r);
        try {
          let m = await y.list("").catch(f([]));
          if (((r.left -= m.length), r.left < 0))
            throw Object.assign(Error("directory too large to remove: too many entries"), {
              code: "E2BIG",
            });
          for (let k of m) {
            if (h && performance.now() - r.stretchBeganAt >= vn)
              await ei(), (r.stretchBeganAt = performance.now());
            if (await Le(y, k, void 0, h)) u?.();
          }
        } finally {
          await y.close().catch(() => {});
        }
        try {
          await e.rmdir(l), u?.();
          return;
        } catch (m) {
          if (q(m)) return;
          if (b(m) !== "ENOTEMPTY" || w === kt) throw m;
        }
      }
    },
  };
}
async function Tn(e) {
  let n = e,
    o = await ukn(e, { dotGitLink: "vet" });
  if ("skipped" in o && o.skipped === "pointer") {
    let i = py(e);
    if (i !== null && i !== e) (n = i), (o = await ukn(i, { dotGitLink: "vet" }));
    else {
      let a = await Sae(e);
      if (a === null) return { why: "its .git file names no usable git directory" };
      if ("refused" in (await TLt(e, a)))
        return {
          why: `its .git file names ${a}, which is inside the working tree, or could not be checked against it`,
        };
      let [l, c] = await Promise.all([a, e].map((h) => W(h).catch(() => null)));
      if (l == null || c == null)
        return {
          why:
            l == null
              ? `its .git file names ${a}, which does not exist or cannot be resolved`
              : "the repository root cannot be resolved",
        };
      if (_t(Ndo(l), Ndo(c)))
        return { why: `its .git file names ${a}, which resolves into the working tree` };
      return (await H(O(l, "commondir")).then(
        () => !1,
        (h) => q(h),
      ))
        ? { dir: l, root: e }
        : { why: "its .git file names another worktree" };
    }
  }
  if ("skipped" in o) return { why: o.why };
  let r = await TLt(n, o.gitDir);
  return "refused" in r ? { why: r.refused } : { dir: r.gitDir, root: n };
}
async function ht(e, n, o) {
  return e.lstat(n).then(
    (r) => te(r, o),
    () => !1,
  );
}
async function gt(e, n) {
  for (let o of ["objects", "config", "packed-refs", "hooks", "worktrees"])
    if (
      await e.lstat(`${n}/${o}`).then(
        () => !0,
        (i) => !q(i),
      )
    )
      return !0;
  return !1;
}
async function _n(e, n, o, r) {
  let i = await U(e, "canonical", { holdBase: !0 });
  if (!("held" in i))
    return (t(`Kept the registration ${n} in ${e}: ${i.reason}`, { level: "warn" }), !1);
  try {
    let a = `worktrees/${n}`;
    if (!(await ht(i.held, a, o)))
      throw Error(
        "its folder changed after it was checked, or this volume cannot show it is the same folder",
      );
    if (
      r === "keep" &&
      (await i.held.lstat(`worktrees/${n}/locked`).then(
        () => !0,
        (u) => !q(u),
      ))
    )
      throw Error("it was locked while the checkout was being deleted");
    let l = new A(
      `${a} has a git directory's own files (objects, config, packed-refs, hooks or worktrees) in it, or could not be checked for them, so nothing in it was removed`,
      "the registration entry has a git directory's own files in it, or could not be checked for them",
    );
    if (await gt(i.held, a)) throw l;
    if ((await Pe(i.held, a, o, e)) !== null) return !0;
    if (
      (await i.held.unlink(`${a}/gitdir`).catch((u) => {
        if (!q(u)) throw u;
      }),
      await gt(i.held, a))
    )
      return (
        t(
          `Dropped the registration ${a} in ${e} (git no longer lists it) but left its folder, which now has a git directory's own files (objects, config, packed-refs, hooks or worktrees) in it, or could not be checked for them. git's next \`git worktree prune\` or \`git gc\` deletes that folder whole; move out anything you need first.`,
          { level: "warn" },
        ),
        !1
      );
    if (
      (await Se(i.held, a, o),
      await i.held.rmdir(a).then(
        () => !0,
        (u) => q(u),
      ))
    )
      return !0;
    if (!(await ht(i.held, a, o)))
      return (
        t(
          `Dropped the registration ${a} in ${e} (git no longer lists it) but left its folder: it changed while it was being emptied`,
          { level: "warn" },
        ),
        !1
      );
    let c = `${a}.claude-dropped-${an(4).toString("hex")}`;
    return await i.held.rename(a, c).then(
      () => (
        t(
          `Dropped the registration ${a} in ${e}; its folder held files Claude Code does not delete (such as a submodule's git directory), so it was moved to ${c}; git worktree prune removes it`,
          { level: "warn" },
        ),
        !0
      ),
      (u) => (
        t(
          `Dropped the registration ${a} in ${e} (git no longer lists it) but could not move its folder aside (${d(u)}); git worktree prune removes it`,
          { level: "warn" },
        ),
        !1
      ),
    );
  } catch (a) {
    return (t(`Kept the registration ${n} in ${e}: ${d(a)}`, { level: "warn" }), !1);
  } finally {
    await i.held.close().catch(() => {});
  }
}
async function wt(e, n, o, r) {
  let i = O(o, "worktrees", r);
  if (n.outcome === "dropped" || (n.outcome === "none" && (await vt(o, r)) === "absent"))
    return { outcome: "removed" };
  let a = n.outcome === "kept" ? n.reason : `git's record of it at ${i} could not be read`;
  return (
    t(`Worktree ${e} is gone but git still lists it: ${a}`, { level: "warn" }),
    { outcome: "registration_kept", reason: a }
  );
}
async function vt(e, n) {
  let o = await U(e, "canonical", { holdBase: !0 });
  if (!("held" in o)) return null;
  try {
    return await o.held.lstat(`worktrees/${n}`).then(
      (r) => ({ dev: r.dev, ino: r.ino }),
      (r) => (q(r) ? "absent" : null),
    );
  } finally {
    await o.held.close().catch(() => {});
  }
}
function $n(e) {
  return b(e) === "ENOTEMPTY" && !("syscall" in Object(e)) ? d(e) : (b(e) ?? "an unknown error");
}
function ce(e, n) {
  return ue(e) === ue(n);
}
function Tt(e, n) {
  return Fdo(ue(e), n.map(ue));
}
function ue(e) {
  return E() === "windows" ? e.replace(/^[a-z](?=:)/, (n) => n.toUpperCase()) : e;
}
function mt(e, n) {
  return e.length > n.length + 1 && ce(e.slice(0, n.length + 1), n + N);
}
function _t(e, n) {
  return e === n || e.startsWith(n.endsWith(N) ? n : n + N);
}
async function An(e, n) {
  let [o, r, i] = await Promise.all([
    H(e, { bigint: !0 }).catch(() => null),
    H(n, { bigint: !0 }).catch(() => null),
    H(z(n), { bigint: !0 }).catch(() => null),
  ]);
  return (
    o !== null &&
    r !== null &&
    i !== null &&
    o.dev !== 0n &&
    !Ni(o.ino) &&
    o.dev === r.dev &&
    o.ino === r.ino &&
    !(i.dev === r.dev && i.ino === r.ino)
  );
}
async function $t(e, n, { parentLinkToRoot: o = !1 } = {}) {
  let r = $m(j(n)),
    i = (f, w) =>
      f
        .slice(w.length + 1)
        .split(N)
        .join("/"),
    a = [],
    l = [];
  for (let f of e) {
    let w = await W(f).catch(() => null);
    if ((a.push(f, ...(w === null ? [] : [w])), w !== null)) l.push($m(w));
  }
  let c = a.map((f) => $m(j(f)));
  for (let f of c)
    if (mt(r, f)) {
      let w = r.slice(0, f.length);
      return { base: w.endsWith(":") ? w + N : w, rel: i(r, f), underRoot: !0 };
    }
  let u = (f) => Np(f.normalize("NFC")),
    h = c.find((f) => mt(u(r), u(f)));
  if (h !== void 0) {
    let f = r.split(N),
      w = h.split(N).length;
    if (E() !== "windows" && (await An(f.slice(0, w).join(N), h)))
      return { base: h, rel: f.slice(w).join("/"), underRoot: !0 };
    return {
      refused: `${n} spells the repository folder ${h} in another letter case or Unicode form (use the path as git records it)`,
    };
  }
  if (l.length > 0) {
    let f = r.split(N),
      w = null;
    for (let k = 1; k < f.length - 1; k++) {
      let g = f.slice(0, k).join(N),
        T = g === "" || g.endsWith(":") ? g + N : g,
        _ = await W(T).catch(() => null);
      w = _;
      let v = _ === null ? null : $m(_),
        S = v === null ? void 0 : l.find((P) => ce(v, P));
      if (S !== void 0) return { base: S, rel: f.slice(k).join("/"), underRoot: !0 };
      if (v !== null && l.some((P) => _t(v, P)))
        return { refused: `${n} is reached through a link into the repository at ${T}` };
    }
    let p = w === null ? null : O(w, f.at(-2)),
      y = p === null || !o ? null : await In(p),
      m = [p, y]
        .flatMap((k) => (k === null ? [] : [k]))
        .map((k) => l.find((g) => ce(k, g)))
        .find((k) => k !== void 0);
    if (m !== void 0) return { base: m, rel: f.at(-1), underRoot: !0 };
  }
  return At(r);
}
async function In(e) {
  let n = await un(e).catch(() => null);
  if (n === null) return null;
  let o = E() === "windows" && /^\\\\\?\\[A-Za-z]:\\/.test(n);
  if (o && n.includes("/")) return null;
  let r = o ? n.slice(4) : n,
    i = r.split(N === "\\" ? /[\\/]/ : /\//);
  if (
    (Re(r)
      ? i
      : i.slice(
          Math.max(
            0,
            i.findIndex((l) => l !== ".."),
          ),
        )
    ).some((l) => l === "." || l === "..")
  )
    return null;
  return $m(j(Re(r) ? r : O(z(e), r)));
}
function At(e) {
  let n = $m(j(e)),
    o = ne(n).root,
    r = n.lastIndexOf(N);
  if (n === o || r === n.length - 1 || r < 0) return null;
  return { base: r < o.length ? o : n.slice(0, r), rel: n.slice(r + 1), underRoot: !1 };
}
async function It(e, n, o, r, i) {
  let a = Re(e) ? [j(e)] : n.map((u) => j(fn(u, e))),
    l = await W(o).catch(() => null),
    c = [r, O(o, ".git")].concat(l === null ? [] : [O(l, ".git")]).map((u) => O(u, "worktrees", i));
  return a.some((u) => Tt(u, c));
}
async function Pn(e, n, o, r, i) {
  let a = await Pt(e, `${n}/.git`);
  if ("error" in a || a.value === null) return null;
  let l = pt(j(a.value));
  return (await It(a.value, o, r, i, l)) ? l : null;
}
async function Sn(e, n) {
  let o = Buffer.alloc(n + 1),
    r = 0;
  for (;;) {
    let { bytesRead: i } = await e.read(o, r, o.length - r, r);
    if (i === 0) return o.subarray(0, r);
    if (((r += i), r > n)) return null;
  }
}
async function Pt(e, n) {
  let o = { value: null, bytes: Buffer.alloc(0) },
    r;
  try {
    r = await e.open(n, wn());
  } catch (i) {
    let a = b(i);
    return a === "ENOENT" || a === "ELOOP" || a === "EISDIR" ? o : { error: a ?? d(i) };
  }
  try {
    if (!(await r.stat()).isFile()) return o;
    let i = await Sn(r, hn);
    if (i === null) return o;
    let a = /^gitdir: ([^\r\n]+)[\r\n]*$/.exec(i.toString("utf8"));
    return { value: a ? L(a, 1) : null, bytes: i };
  } catch (i) {
    return { error: b(i) ?? d(i) };
  } finally {
    await r.close().catch(() => {});
  }
}
async function Le(e, n, o = { deleted: !1 }, r = !1) {
  try {
    return (await e.unlink(n), (o.deleted = !0), !0);
  } catch (i) {
    let a = b(i);
    if (a === "ENOENT") return !1;
    if (a !== "EISDIR" && a !== "EPERM" && a !== "EACCES") throw i;
    let l = await e.lstat(n).catch(() => null);
    if (l === null || !l.isDirectory()) throw i;
    return (
      await e.removeTree(n, {
        onDeleted: () => {
          o.deleted = !0;
        },
        givesTurns: r,
      }),
      !0
    );
  }
}
async function Rn(e, n, o, r = { deleted: !1 }, { pointerFirst: i = !1 } = {}) {
  if (i) await e.unlink(`${n}/.git`), (r.deleted = !0);
  for (let a = 0; ; a++) {
    let l = (await e.list(n)).filter((c) => c !== ".git");
    if (l.length === 0) break;
    if (a === kt) {
      let c = Error("files kept appearing in the worktree while it was being deleted");
      throw ((c.code = "ENOTEMPTY"), c);
    }
    if (l.some((c) => c.includes("\uFFFD"))) {
      await e.removeTree(n, {
        keep: ".git",
        onDeleted: () => {
          r.deleted = !0;
        },
      });
      continue;
    }
    for (let c of l) await Le(e, `${n}/${c}`, r);
  }
  if (!i) await e.unlink(`${n}/.git`), (r.deleted = !0);
  try {
    await e.removeTree(n);
  } catch (a) {
    if (!i) await e.create(`${n}/.git`, o, 420).catch(() => {});
    throw a;
  }
}
export { MUl, gBs, ukn, oJi, TLt, Qnt, VYt, fkn, TJ, R0r, DUl, x0r, jyt };
