// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Nf, Ias, v0 } from "/$bunfs/root/chunk-8e8ebty4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P, Xa, qe, Co, Cc } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { lo } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Ho, dA, Oxd, Ixd, wUe, lut } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { zn, eS, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Fp, oU, oct } from "/$bunfs/root/chunk-y3ygk339.js";
import { Aa, vf } from "/$bunfs/root/chunk-km97xqf9.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { ge, vd } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { ujt } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { yXs } from "/$bunfs/root/chunk-abj28dzx.js";
import { bWo, Kk, lNt, Gua, bqs, xXl, JGr } from "/$bunfs/root/chunk-2ak4x2h9.js";
import { Xq, Gla, U1o, Ex, Cbe, mKs, Rbe, mXt, Xla, IAn } from "/$bunfs/root/chunk-vxqrhcwk.js";
import { Fce } from "/$bunfs/root/chunk-rm6a714h.js";
import { SPn } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { r7t, Bql, YEn, eBo, Dde, uSt, M3e, kte } from "/$bunfs/root/chunk-k5rps2cy.js";
import { Zrt, rWr, sWr, PKs, iWr, aWr, OKs, C9, lWr } from "/$bunfs/root/chunk-ng8177a5.js";
import {
  xql,
  O3e,
  _ra,
  gv,
  jGs,
  xXn,
  PXn,
  WUo,
  Pql,
  WGs,
  UUr,
  Oql,
  iSt,
  GUo,
  zUo,
  jUr,
  Mql,
  Sra,
  aSt,
  lSt,
  Dql,
  Lql,
  o3,
  nGe,
  Hql,
  GEn,
  KGs,
  zEn,
  KUo,
  VGs,
  WUr,
  GUr,
  Nql,
  VUo,
  wra,
  qUo,
  KEn,
  bra,
  kra,
  oGe,
  zUr,
  vra,
  Era,
  vhe,
  IXn,
  Fql,
  t7t,
  I3e,
  MXn,
  H0t,
  Ehe,
  n7t,
  Ara,
} from "/$bunfs/root/chunk-w1xvdp8r.js";
import { ORo, kbl } from "/$bunfs/root/chunk-jmbshynj.js";
import { YKn, XKn, cbl, ubl, fbl } from "/$bunfs/root/chunk-z2qxwc7y.js";
import { Rea, AGl, HFr } from "/$bunfs/root/chunk-nmxv13n0.js";
import { V0e } from "/$bunfs/root/chunk-vge397dc.js";
import { J3l } from "/$bunfs/root/chunk-aamye81m.js";
import { Uid } from "/$bunfs/root/chunk-jevfesmq.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { ei } from "/$bunfs/root/chunk-mm5hvx9m.js";
import { wn } from "/$bunfs/root/chunk-zvbjp9s9.js";
import { Hs } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { lstat as At, open as ad, realpath as dd, stat as Yi, unlink as On } from "fs/promises";
import { basename as Xi, dirname as Ze, isAbsolute as ld, join as lt, resolve as wo } from "path";
import { mkdtemp as zo, open as Ko, realpath as Yo, rm as Xo } from "fs/promises";
import { dirname as qo, join as Ur } from "path";
async function Wr(e, n = Fp()) {
  let r = await zo(Ur(n, `${e}-`));
  return {
    path: Ur(r, "out.bundle"),
    dispose: () => Xo(r, { recursive: !0, force: !0 }).catch(() => {}),
  };
}
async function zr(e) {
  try {
    let n = Fce();
    if (qo(n) !== (await Yo(e))) return e;
    return (await SPn(), oU(n), n);
  } catch (n) {
    return (t(`[gitBundle] staging under the temp root: ${d(n)}`), e);
  }
}
async function Kr(e, n) {
  let r;
  try {
    r = await Ko(e, vf());
  } catch (i) {
    return { kind: "unreadable", detail: String(i) };
  }
  try {
    let i = await r.stat();
    if (!i.isFile() || i.nlink !== 1)
      return { kind: "unreadable", detail: "not a single regular file" };
    if (i.size > n) return { kind: "too_large", sizeBytes: i.size };
    let o = Buffer.alloc(i.size),
      u = 0;
    while (u < i.size) {
      let { bytesRead: f } = await r.read(o, u, i.size - u, u);
      if (f === 0) break;
      u += f;
    }
    return u === i.size
      ? { kind: "read", content: o }
      : { kind: "unreadable", detail: "changed while being read" };
  } catch (i) {
    return { kind: "unreadable", detail: String(i) };
  } finally {
    await r.close();
  }
}
import {
  chmod as Vo,
  mkdir as on,
  open as Jo,
  readdir as Zo,
  readFile as Qo,
  rm as ts,
  stat as ns,
  writeFile as Yr,
} from "fs/promises";
import { join as Ge } from "path";
var rs = "bot_protected_tengu_proud_blossom";
function dn() {
  return X(rs, { safe: !0 });
}
var is = new Map([
    ["# v2 git bundle", "sha1"],
    [
      `# v3 git bundle
@object-format=sha1`,
      "sha1",
    ],
    [
      `# v3 git bundle
@object-format=sha256`,
      "sha256",
    ],
  ]),
  os = { sha1: /^([0-9a-f]{40}) ([^\0-\x20\x7f]+)$/, sha256: /^([0-9a-f]{64}) ([^\0-\x20\x7f]+)$/ },
  ss =
    /unable to read [0-9a-f]{40}|missing (?:blob|tree|commit|tag) object|bad (?:tree )?object [0-9a-f]{40}|[Cc]ould not read [0-9a-f]{40}|Failed to traverse parents|bogus commit object|too-short tree (?:object|file)|malformed mode in tree entry|empty filename in tree entry|[Oo]bject [0-9a-f]{40,64} (?:is a \w+, )?not a (?:tree|commit|blob|tag)|mode, but is not a (?:tree|blob)|exceeded maximum allowed tree depth/,
  as = /^(?:error|fatal):/m,
  ds = Buffer.from("PACK\x00\x00\x00\x02", "latin1"),
  ls = ds.length;
var us = {
    sha1: "4b825dc642cb6eb9a060e54bf8d69288fbee4904",
    sha256: "6ef19b41225c5369f1c104d45d8d85efa9b057b53b14b4b9b939dd74decc5321",
  },
  an = Buffer.from("\xFFtOc\x00\x00\x00\x02", "latin1"),
  sn = an.length + 1024;
function cs(e) {
  let n = e.indexOf(`

`),
    r = e.toString("latin1", 0, Math.max(n, 0)).split(`
`),
    i = r.findIndex((f, h) => h > 0 && !f.startsWith("@")),
    o = is.get(
      r.slice(0, i).join(`
`),
    );
  if (i < 0 || o === void 0) return null;
  let u = r.slice(i).flatMap((f) => {
    let [, h, g] = os[o].exec(f) ?? [];
    return h === void 0 || g === void 0 ? [] : [{ id: h, name: g }];
  });
  return u.length === r.length - i && C(u.map((f) => f.name)).length === u.length
    ? { objectFormat: o, refs: u, packOffset: n + 2 }
    : null;
}
async function fs(e, n) {
  let r = await Qo(e).catch(() => null);
  if (r === null || r.length < sn || !r.subarray(0, an.length).equals(an)) return null;
  let i = Buffer.from(n, "hex"),
    o = (h) => (h < 0 ? 0 : r.readUInt32BE(an.length + h * 4)),
    [u, f] = [o(i[0] - 1), o(i[0])];
  if (sn + f * i.length > r.length) return null;
  return Array.from({ length: f - u }, (h, g) => u + g).some((h) =>
    r.subarray(sn + h * i.length, sn + (h + 1) * i.length).equals(i),
  );
}
function hs(e) {
  return {
    GIT_DIR: e,
    GIT_COMMON_DIR: e,
    GIT_WORK_TREE: e,
    GIT_OBJECT_DIRECTORY: Ge(e, "objects"),
    GIT_ALTERNATE_OBJECT_DIRECTORIES: "",
    GIT_NO_LAZY_FETCH: "1",
    GIT_GRAFT_FILE: Ge(e, "info", "grafts"),
    GIT_SHALLOW_FILE: Ge(e, "shallow"),
    GIT_NO_REPLACE_OBJECTS: "1",
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: Ge(e, "no-global-config"),
    GIT_CONFIG_COUNT: "0",
    GIT_CONFIG_PARAMETERS: "",
    GIT_ATTR_NOSYSTEM: "1",
    XDG_CONFIG_HOME: e,
    GIT_TEST_PACK_PATH_WALK: "0",
    LC_ALL: "C",
    LANGUAGE: "C",
  };
}
async function qr(e, { scratchRoot: n }, r) {
  let i = cs(e);
  if (i === null) return { ok: !1, kind: "header", detail: "not a whole bundle" };
  let o = e.subarray(i.packOffset),
    u = Ge(n, "check"),
    f = await gs(u, i.objectFormat);
  if (f !== null) return { ok: !1, kind: "scratch", detail: f };
  try {
    let h = hs(u),
      g = await r(["-C", u, "index-pack", "--index-version=2", "--stdin"], { env: h, input: o });
    if (g.code !== 0)
      return { ok: !1, kind: g.exitCode === void 0 ? "unfinished" : "index", detail: Xr(g) };
    let [, y] = /^pack\t([0-9a-f]+)$/m.exec(g.stdout) ?? [],
      _ = Ge(u, "objects", "pack", `pack-${y}`),
      k = await ns(`${_}.pack`).catch(() => null);
    if (k === null) return { ok: !1, kind: "index", detail: "no indexed pack to read" };
    if (k.size !== o.length)
      return { ok: !1, kind: "trailing", detail: `${o.length - k.size} bytes follow the pack` };
    let R = us[i.objectFormat],
      O = await fs(`${_}.idx`, R);
    if (O === null) return { ok: !1, kind: "index", detail: "no pack index to read" };
    let I = await r(["-C", u, "rev-list", "--objects", "--count", "--stdin"], {
      env: h,
      input: `${[...C(i.refs.map((v) => v.id)), `^${R}`].join(`
`)}
`,
    });
    if (I.code !== 0 || as.test(O3e(I)))
      return {
        ok: !1,
        kind: I.exitCode === void 0 ? "unfinished" : ss.test(O3e(I)) ? "objects" : "walk",
        detail: Xr(I),
      };
    let x = o.readUInt32BE(ls) - (O ? 1 : 0),
      A = I.stdout.trim();
    if (!/^\d+$/.test(A)) return { ok: !1, kind: "walk", detail: "git printed no object count" };
    return A === String(x)
      ? { ok: !0 }
      : {
          ok: !1,
          kind: "unlisted",
          detail: `${x} objects packed, its refs lead to ${A}, the empty tree not counted`,
        };
  } catch (h) {
    return { ok: !1, kind: "unfinished", detail: String(h) };
  } finally {
    await Jr(u);
  }
}
async function Vr(e, n) {
  let r = await Jo(e, aWr, 384).catch(() => null);
  if (r === null) return null;
  try {
    return { result: await n(r.fd), bytes: (await r.stat()).size };
  } finally {
    await r.close().catch(() => {});
  }
}
async function Jr(e) {
  if (E() === "windows" || !dn()) {
    let n = Ge(e, "objects", "pack"),
      r = await Zo(n).catch(() => []);
    await Promise.all(r.map((i) => Vo(Ge(n, i), 420).catch(() => {})));
  }
  await ts(e, { recursive: !0, force: !0 }).catch(() => {});
}
async function gs(e, n) {
  try {
    await on(e);
  } catch (r) {
    return String(r);
  }
  try {
    let r = dn();
    if (r) await on(Ge(e, "objects"));
    await on(Ge(e, "objects", "pack"), { recursive: !r }), await on(Ge(e, "refs"));
    let i = r ? "wx" : "w";
    if (
      (await Yr(
        Ge(e, "HEAD"),
        `ref: refs/heads/rebuild
`,
        { flag: i },
      ),
      n === "sha256")
    )
      await Yr(
        Ge(e, "config"),
        `[core]
	repositoryformatversion = 1
[extensions]
	objectformat = sha256
`,
        { flag: i },
      );
    return null;
  } catch (r) {
    return (await Jr(e), String(r));
  }
}
function Xr(e) {
  return Co(e.stderr.trim()) || (e.exitCode === void 0 ? "git did not finish" : `exit ${e.code}`);
}
function Zr(e) {
  if (e?.checkout === void 0) return "layout_not_read";
  if (e.checkout === "main") return "main_checkout";
  let n = zEn(e.commonDir),
    r = Kk(n, e.workTree);
  if (n === e.commonDir) return r ? "beneath_git_directory" : "outside_git_directory";
  return r ? "beneath_repository" : "outside_repository";
}
function Qr(e) {
  switch (e) {
    case "main_checkout":
      return c("teleport_git_bundle_from_main_checkout");
    case "beneath_repository":
      return c("teleport_git_bundle_from_beneath_repository");
    case "outside_repository":
      return c("teleport_git_bundle_from_outside_repository");
    case "beneath_git_directory":
      return c("teleport_git_bundle_from_beneath_git_directory");
    case "outside_git_directory":
      return c("teleport_git_bundle_from_outside_git_directory");
    case "layout_not_read":
      return c("teleport_git_bundle_from_layout_not_read");
  }
}
var ti = "Do not run git in this folder: git may act on what was put there.",
  ni =
    "a fresh clone from the remote (with no remote: a new folder and git init), copy your files over by hand, but not the .git folder, then",
  ri =
    "Keep this folder: commits that you have not pushed, other branches and stashes exist only here.";
import { createHash as Tn, randomBytes as pi } from "crypto";
import {
  lstat as dt,
  stat as fa,
  mkdir as wi,
  mkdtemp as Wt,
  open as vt,
  readdir as Fi,
  readFile as ha,
  readlink as ga,
  rm as Ct,
  unlink as Rn,
  writeFile as ar,
} from "fs/promises";
import { dirname as mr, isAbsolute as ma, join as ce } from "path";
import { constants as ms } from "fs";
import { open as ps, realpath as ws } from "fs/promises";
import { release as ys } from "os";
var _s = [".git", "git~1"];
function je(e, n) {
  return !bs(e) && !(E() === "wsl" && e.includes("\\")) && !ks(e, n);
}
function bs(e) {
  return (
    e.includes("\x00") ||
    !ORo(Kn(e)) ||
    Kn(e)
      .split("/")
      .some((n) => _s.includes(Aa(n))) ||
    kbl(Kn(e))
  );
}
function ks(e, n) {
  return (
    n &&
    e
      .replaceAll("\\", "/")
      .split("/")
      .some((r) => r.includes(":") || /[. ]$/.test(r))
  );
}
var Es = /^[^~.]{1,6}~[0-9]+(?:\.[^.]{1,3})?$/;
function tt(e) {
  let n = E();
  return (
    (n === "windows" || n === "wsl") &&
    e
      .replaceAll("\\", "/")
      .split("/")
      .some((r) => Es.test(qe(r, ":").replace(/[. ]+$/, "")))
  );
}
async function Dt(e) {
  return (await Ss(e)) !== "no";
}
async function Ss(e) {
  let n = E();
  if (n === "windows") return "yes";
  if (n !== "wsl") return "no";
  let r = e.split("/").includes("..") || Nf(e) ? null : await ws(e).catch(() => null);
  if (r === null) return "unsure";
  let i = await oi(),
    o = i === null ? null : await oi();
  if (i === null || o === null || !i.equals(o)) return "unsure";
  let f = i
      .toString("utf8")
      .split(`
`)
      .filter((y) => y !== ""),
    h = f.flatMap((y) => {
      let _ = y.split(" "),
        k = _.indexOf("-"),
        [R, O, , , I] = _,
        x = k >= 0 ? _[k + 1] : void 0;
      if (R === void 0 || O === void 0 || I === void 0 || x === void 0) return [];
      let A = [_[5], _[k + 3]].filter(Boolean).join(",");
      return [
        {
          id: R,
          parent: O,
          point: wUe(I),
          windowsSide: Oxd({ fstype: x, source: _[k + 2], options: A }),
          windowsDrive: Ixd(x, A),
        },
      ];
    });
  if (h.length !== f.length) return "unsure";
  if (h.some((y) => y.windowsSide && y.point !== r && lut(y.point, r))) return "unsure";
  let g = Rs(r, h);
  return g === null || g === "unsure"
    ? "unsure"
    : g.windowsDrive
      ? "yes"
      : g.windowsSide
        ? "unsure"
        : "no";
}
function Rs(e, n) {
  if (U(n, (h) => h.point === "/") > 1) return "unsure";
  let r = new Set(n.map((h) => h.id)),
    i = (h) => {
      let g = h.filter((R) => lut(e, R.point)),
        y = Math.min(...g.map((R) => R.point.length)),
        [_, k] = g.filter((R) => R.point.length === y);
      return _ === void 0 ? null : k === void 0 ? _ : "unsure";
    },
    o = (h, g) => {
      if (g === 0) return null;
      let y = i(n.filter((_) => _.parent === h.id && _ !== h));
      return y === null ? h : y === "unsure" ? y : o(y, g - 1);
    },
    [u, f] = n.filter((h) => (!r.has(h.parent) || h.parent === h.id) && lut(e, h.point));
  return u === void 0 ? null : f !== void 0 ? "unsure" : o(u, n.length);
}
function Kn(e) {
  return E() === "windows" ? e.replaceAll("\\", "/") : e;
}
var ii = 4194304;
async function oi() {
  let [, e, n] = /^(\d+)\.(\d+)/.exec(ys()) ?? [];
  if (!(Number(e) > 5 || (Number(e) === 5 && Number(n) >= 8))) return null;
  let r = await xs("/proc/self/mountinfo", ii).catch(() => null);
  return r === null || r.length >= ii ? null : r;
}
async function xs(e, n) {
  let r = await ps(e, ms.O_RDONLY | Ho);
  try {
    let i = [],
      o = 0;
    while (o < n) {
      let u = Buffer.allocUnsafe(65536),
        { bytesRead: f } = await r.read(u, 0, u.length, null);
      if (f === 0) break;
      i.push(u.subarray(0, f)), (o += f);
    }
    return Buffer.concat(i);
  } finally {
    await r.close();
  }
}
import { createHash as Pt } from "crypto";
import { constants as st } from "fs";
import { lstat as mt, mkdir as Ts, open as Vn, readlink as ln, unlink as Yn } from "fs/promises";
import { basename as vs, dirname as Rt, join as at } from "path";
var Cs = 8,
  un = 1048576,
  As = 536870912;
async function Jn(e, n, r, i, o) {
  let u = r.find((x) => !ORo(x));
  if (u !== void 0) return { refused: `${u}: not a path git writes`, tooLarge: !1, momentary: !1 };
  let f = 0,
    h = null,
    g = Lt(r),
    y = new Set(r),
    _ = Hl(Cs, async (x) => {
      await o.beforeOpen?.(x);
      let A = !1,
        v = await nt(e, x);
      if (v === "symlink") return { kind: "absent", path: x };
      if (v === "unreadable")
        return {
          refused: `${x}: a directory above it could not be inspected`,
          tooLarge: !1,
          momentary: !0,
        };
      await o.beforeRead?.(x);
      let T = await cn(e, x, o.ntfsRules),
        z = (K) => Bs(e, x, K);
      switch (T.kind) {
        case "absent":
          return { kind: "absent", path: x };
        case "refused":
          return y.has(x)
            ? { refused: `${x}: ${T.why}`, tooLarge: !1, momentary: T.momentary }
            : { kind: "absent", path: x };
        case "hardlinked":
          return { kind: "hardlinked", path: x };
        case "moved":
          return { kind: "changed", path: x };
        case "not_read":
          return (T.why === "name_not_plain" || T.why === "beyond_a_link") && !y.has(x)
            ? { kind: "absent", path: x }
            : { kind: "not_read", path: x, why: T.why };
        case "symlink":
          return { kind: "symlink", path: x, target: T.target };
        case "file":
          try {
            if (((f += T.size), h === null || T.size > h.size)) h = { path: x, size: T.size };
            if (f > i)
              return {
                refused: `${h.path} (largest, ${h.size} bytes): ${f} bytes of changed files exceed the ${i}-byte cap`,
                tooLarge: !0,
                momentary: !1,
              };
            let q = at(n, x);
            await Ts(Rt(q), { recursive: !0 });
            let F;
            try {
              F = await Vn(q, st.O_WRONLY | st.O_CREAT | st.O_EXCL | Ho, T.executable ? 493 : 420);
            } catch (N) {
              if (b(N) === "EEXIST")
                return {
                  refused: `${x}: collides with another changed path that differs only in case or normalization`,
                  tooLarge: !1,
                  momentary: !1,
                };
              throw N;
            }
            try {
              let N = await T.handle.stat({ bigint: !0 });
              if (
                o.notOlderThanNs !== void 0 &&
                N.ctimeNs >= o.notOlderThanNs &&
                N.ctimeNs < (BigInt(Date.now()) + 1n) * 1000000n
              )
                return (
                  await F.close(),
                  await Yn(q).catch(() => {}),
                  { kind: "changed", path: x, sincePassStart: !0 }
                );
              let de = Pt("sha256"),
                Te =
                  o.objectFormat === void 0
                    ? null
                    : Pt(o.objectFormat).update(`blob ${N.size}\x00`),
                Z = 0,
                he = !1,
                Se = Buffer.allocUnsafe(Math.min(T.size, un)),
                oe = 0;
              while (oe < T.size) {
                let { bytesRead: _e } = await T.handle.read(
                  Se,
                  0,
                  Math.min(Se.length, T.size - oe),
                  oe,
                );
                if (_e === 0) break;
                if ((de.update(Se.subarray(0, _e)), Te !== null)) {
                  let $e = Se.subarray(0, _e);
                  Te.update($e), (Z += ui($e, he)), (he = $e.at(-1) === 13);
                }
                let Ne = 0;
                while (Ne < _e) {
                  let { bytesWritten: $e } = await F.write(Se, Ne, _e - Ne);
                  Ne += $e;
                }
                oe += _e;
              }
              await o.afterRead?.(x);
              let V = await T.handle.stat({ bigint: !0 }),
                pe = o.objectFormat !== void 0 && Z > 0 ? di(o.objectFormat, oe, Z) : null;
              if (
                BigInt(oe) !== N.size ||
                V.size !== N.size ||
                V.mtimeNs !== N.mtimeNs ||
                V.ctimeNs !== N.ctimeNs ||
                !(await Is(T.handle, oe, de.digest(), pe?.update))
              )
                return (await F.close(), await Yn(q).catch(() => {}), { kind: "changed", path: x });
              let Re = await z(T);
              if (Re !== "same")
                return (await F.close(), await Yn(q).catch(() => {}), { kind: Re, path: x });
              await F.utimes(T.atime, T.mtime);
              let ye = await F.stat({ bigint: !0 });
              return {
                kind: "file",
                path: x,
                bytes: oe,
                copy: {
                  ino: Number(ye.ino),
                  dev: Number(ye.dev),
                  ctimeNs: ye.ctimeNs,
                  size: Number(ye.size),
                  identity: ai(ye),
                  ...(Te !== null && {
                    blobId: Te.digest("hex"),
                    ...(pe !== null && { lfBlobId: pe.digest() }),
                  }),
                },
              };
            } finally {
              await F.close().catch(() => {});
            }
          } catch (K) {
            let q = b(K);
            return {
              refused: `${x}: could not be staged (${q ?? d(K)})`,
              tooLarge: !1,
              momentary: q === void 0 || !qn.has(q),
            };
          } finally {
            await T.handle.close();
          }
      }
    }),
    k = await Promise.all([...r, ...g].map(_)),
    R = k.find((x) => "refused" in x);
  if (R !== void 0) return R.tooLarge ? { ...R, claimedBytes: f } : R;
  let O = k.filter((x) => !("refused" in x)),
    I = O.flatMap((x) => (x.kind === "not_read" ? [x.why] : []));
  return {
    entries: O.filter(
      (x) =>
        y.has(x.path) || x.kind === "hardlinked" || x.kind === "changed" || x.kind === "not_read",
    ),
    copies: O.flatMap((x) =>
      x.kind === "file" ? [x] : Zn(x.path) ? [{ kind: "absent", path: x.path }] : [],
    ),
  };
}
async function si(e, n) {
  return (
    await Promise.all(
      n.map(async (i) => {
        if (i.kind === "absent")
          return mt(at(e, i.path)).then(
            () => !1,
            (o) => {
              let u = b(o);
              return u === "ENOENT" || u === "ENOTDIR";
            },
          );
        if (i.kind !== "file") return !0;
        try {
          let o = await mt(at(e, i.path), { bigint: !0 });
          return (
            o.isFile() &&
            o.nlink === 1n &&
            Number(o.ino) === i.copy.ino &&
            Number(o.dev) === i.copy.dev &&
            ai(o) === i.copy.identity &&
            o.ctimeNs === i.copy.ctimeNs &&
            Number(o.size) === i.copy.size
          );
        } catch {
          return !1;
        }
      }),
    )
  ).every(Boolean);
}
function ai(e) {
  return e.dev === 0n || e.ino === 0n ? null : `${e.dev}:${e.ino}`;
}
async function Bs(e, n, r) {
  let i = await mt(at(e, n), { bigint: !0 }).catch(() => null);
  if (i !== null && i.isFile() && i.nlink > 1n) return "hardlinked";
  return i === null || !i.isFile() || i.ino !== r.ino || i.dev !== r.dev ? "changed" : "same";
}
async function Is(e, n, r, i) {
  let o = Pt("sha256"),
    u = Buffer.allocUnsafe(Math.min(n + 1, un)),
    f = 0;
  for (;;) {
    let { bytesRead: h } = await e.read(u, 0, u.length, f);
    if (h === 0) break;
    if ((o.update(u.subarray(0, h)), i?.(u.subarray(0, h)), (f += h), f > n)) return !1;
  }
  return f === n && o.digest().equals(r);
}
function di(e, n, r) {
  let i = Pt(e).update(`blob ${n - r}\x00`),
    o = !1;
  return {
    update(u) {
      if (u.length === 0) return;
      if (o && u[0] !== 10) i.update(Buffer.from([13]));
      o = u.at(-1) === 13;
      let f = o ? u.subarray(0, u.length - 1) : u;
      i.update(
        f.toString("latin1").replaceAll(
          `\r
`,
          `
`,
        ),
        "latin1",
      );
    },
    digest() {
      if (o) i.update(Buffer.from([13]));
      return i.digest("hex");
    },
  };
}
function Zn(e) {
  let n = E(),
    r = li(e).at(-1) ?? "";
  return n === "macos" || n === "windows" || n === "wsl"
    ? r.toLowerCase() === ".gitattributes"
    : r === ".gitattributes";
}
function Lt(e) {
  let n = new Set(e);
  return (
    e.length === 0 ? [] : [".gitattributes", ...AGl(e).map((r) => `${r}/.gitattributes`)]
  ).filter((r) => !n.has(r));
}
var qn = new Set(["ENAMETOOLONG", "ENOTDIR", "EISDIR", "EINVAL", "ELOOP"]);
var Os = 92,
  Ns = 47;
function $s(e, n = E()) {
  return n === "windows" ? Buffer.from(e.map((r) => (r === Os ? Ns : r))) : e;
}
async function Ds(e, n) {
  if (n !== "linux") return ln(e, { encoding: "buffer" });
  let r = await Vn(Rt(e), dA | st.O_DIRECTORY | Ho);
  try {
    let i = `/proc/self/fd/${r.fd}`,
      o = await ln(i);
    return o === Rt(e)
      ? await ln(at(i, vs(e)), { encoding: "buffer" })
      : o === `${Rt(e)} (deleted)`
        ? "moved"
        : "elsewhere";
  } finally {
    await r.close();
  }
}
async function cn(e, n, r) {
  if (!je(n, r)) return { kind: "refused", why: "not a path git writes", momentary: !1 };
  let i = at(e, n),
    o = "linux",
    u =
      st.O_RDONLY |
      (o === "darwin" ? As : st.O_NOFOLLOW) |
      (st.O_NONBLOCK ?? 0) |
      (st.O_NOCTTY ?? 0),
    f;
  try {
    if (o === "win32") {
      let h = await mt(i);
      if (h.isSymbolicLink()) throw Object.assign(Error("symbolic link"), { code: "ELOOP" });
      if (!h.isFile()) return { kind: "refused", why: "not a regular file", momentary: !1 };
    }
    f = await Vn(i, o === "win32" ? "r" : u);
  } catch (h) {
    let g = b(h);
    if (g === "ENOENT" || g === "ENOTDIR") return { kind: "absent" };
    if (g === "ELOOP" || g === "EMLINK" || g === "EFTYPE")
      try {
        let k = await Ds(i, o);
        if (k === "moved") return { kind: "moved" };
        let R = await nt(e, n);
        if (R === "symlink") return { kind: "absent" };
        if (R === "unreadable")
          return {
            kind: "refused",
            why: "a directory above it could not be inspected",
            momentary: !0,
          };
        if (k !== "elsewhere") return { kind: "symlink", target: $s(k) };
        return (
          l("tengu_upload_stage_link_read_elsewhere", {}),
          { kind: "refused", why: "resolved outside its directory", momentary: !1 }
        );
      } catch {
        return { kind: "refused", why: "changed while being read", momentary: !0 };
      }
    let y = o === "win32" ? null : await mt(i).catch(() => null),
      _ = y !== null && !y.isFile() && !y.isSymbolicLink();
    return {
      kind: "refused",
      why: `could not be opened (${g ?? "unknown"})`,
      momentary: !_ && (g === void 0 || !qn.has(g)),
    };
  }
  try {
    let h = await f.stat({ bigint: !0 });
    if (!h.isFile())
      return (await f.close(), { kind: "refused", why: "not a regular file", momentary: !1 });
    if (h.nlink > 1n) return (await f.close(), { kind: "hardlinked" });
    if (o === "linux") {
      let g = await ln(`/proc/self/fd/${f.fd}`);
      if (g !== i)
        return (
          await f.close(),
          g === `${i} (deleted)` || Rt(g) === Rt(i)
            ? { kind: "moved" }
            : { kind: "refused", why: "resolved outside its directory", momentary: !1 }
        );
    }
    return {
      kind: "file",
      handle: f,
      size: Number(h.size),
      ino: h.ino,
      dev: h.dev,
      executable: (h.mode & 0o111n) !== 0n,
      atime: h.atime,
      mtime: h.mtime,
    };
  } catch (h) {
    await f.close().catch(() => {});
    let g = b(h);
    return { kind: "refused", why: d(h), momentary: g === void 0 || !qn.has(g) };
  }
}
function li(e) {
  return (E() === "windows" ? e.replaceAll("\\", "/") : e).split("/");
}
async function nt(e, n) {
  let r = e;
  for (let i of li(n).slice(0, -1)) {
    r = at(r, i);
    try {
      if ((await mt(r)).isSymbolicLink()) return "symlink";
    } catch (o) {
      let u = b(o);
      if (u === "ENOENT" || u === "ENOTDIR") return "clear";
      return "unreadable";
    }
  }
  return "clear";
}
async function Qn(e, n, r, i, o) {
  if ((await nt(e, n)) !== "clear") return null;
  let u = await cn(e, n, o);
  if (u.kind !== "file") return null;
  try {
    if (u.size > i) return null;
    let f = Buffer.alloc(u.size + 1),
      h = 0;
    while (h < f.length) {
      let { bytesRead: y } = await u.handle.read(f, h, f.length - h, h);
      if (y === 0) break;
      h += y;
    }
    if (h !== u.size) return null;
    let g = await mt(at(e, n), { bigint: !0 }).catch(() => null);
    if (g === null || !g.isFile() || g.nlink > 1n || g.ino !== u.ino || g.dev !== u.dev)
      return null;
    return Fs(f.subarray(0, u.size), r);
  } catch {
    return null;
  } finally {
    await u.handle.close().catch(() => {});
  }
}
function Fs(e, n) {
  let r = n === 64 ? "sha256" : "sha1",
    i = Ms(e);
  return [e, ...(i === null ? [] : [i])].flatMap((o) => Ps(o, r));
}
function Ps(e, n) {
  let r = Pt(n).update(`blob ${e.length}\x00`).update(e).digest("hex"),
    i = ui(e, !1);
  if (i === 0) return [r];
  let o = di(n, e.length, i);
  for (let u = 0; u < e.length; u += un) o.update(e.subarray(u, u + un));
  return [r, o.digest()];
}
var Xn = 36,
  Ft = Buffer.from("$Id:"),
  Ls = Buffer.from("$Id$");
function Ms(e) {
  let n = e.indexOf(Ft);
  if (n === -1) return null;
  let r = Buffer.allocUnsafe(e.length),
    i = e.copy(r, 0, 0, n),
    o = n;
  while (o < e.length) {
    let u = -1;
    if (e[o] === Xn && e[o + 1] === Ft[1] && e[o + 2] === Ft[2] && e[o + 3] === Ft[3]) {
      let f = o + Ft.length;
      while (f < e.length && e[f] !== Xn && e[f] !== 10) f++;
      u = e[f] === Xn ? f : -1;
    }
    if (u === -1) r[i++] = e[o++];
    else (i += Ls.copy(r, i)), (o = u + 1);
  }
  return i === e.length ? null : r.subarray(0, i);
}
function ui(e, n) {
  let r = n && e[0] === 10 ? 1 : 0;
  if (!e.includes(13)) return r;
  for (let i = 1; i < e.length; i++) if (e[i] === 10 && e[i - 1] === 13) r++;
  return r;
}
import { createHash as or, randomBytes as lu } from "crypto";
import {
  access as cu,
  copyFile as fu,
  mkdir as Zs,
  readdir as hu,
  rename as gu,
  rm as mu,
  writeFile as pu,
} from "fs/promises";
import { dirname as Qs, join as yu } from "path";
import { deflate as ea } from "zlib";
import { promisify as ta } from "util";
import { createHash as Gs } from "crypto";
import { constants as er } from "fs";
import { mkdtemp as js, open as Us, rm as Ws } from "fs/promises";
import { join as ci } from "path";
var fn = { failed: "unreadable" },
  Mt = { failed: "tampered" },
  zs = { failed: "missing" },
  Ks = 67108864,
  Ys = 4000000,
  Xs = new Set(["100644", "100755", "120000", "40000", "160000"]);
function Ae(e) {
  return (
    typeof e === "object" &&
    e !== null &&
    !Array.isArray(e) &&
    !(e instanceof Map) &&
    "failed" in e &&
    typeof e.failed === "string"
  );
}
var Gt = "40000",
  gi = "160000",
  qs = "120000",
  fi = (e) => e.padStart(6, "0"),
  hi = (e) => (e === gi ? "gitlink" : e === qs ? "link" : "file");
function tr(e, n) {
  return async (r) => {
    let i = null;
    try {
      i = await js(ci(n, "claude-seed-reads-"));
      let o = await Us(ci(i, "batch"), er.O_RDWR | er.O_CREAT | er.O_EXCL | Ho, 384);
      try {
        let u = await e(["cat-file", "--batch"], void 0, r, void 0, o.fd),
          { size: f } = await o.stat();
        if (u.code !== 0 || f > Ks) return null;
        let h = Buffer.alloc(f);
        for (let g = 0; g < f; ) {
          let { bytesRead: y } = await o.read(h, g, f - g, g);
          if (y === 0) return null;
          g += y;
        }
        return h;
      } finally {
        await o.close().catch(() => {});
      }
    } catch {
      return null;
    } finally {
      if (i !== null) await Ws(i, { recursive: !0, force: !0 }).catch(() => {});
    }
  };
}
class nr {
  fetch;
  listings = new Map();
  bodies = new Map();
  algorithm;
  idLength;
  constructor(e, n) {
    this.fetch = e;
    (this.algorithm = n.length === 64 ? "sha256" : "sha1"), (this.idLength = n.length);
  }
  hashes(e, n, r) {
    return Gs(this.algorithm).update(`${e} ${n.length}\x00`).update(n).digest("hex") === r;
  }
  async trees(e) {
    let n = C(e.filter((i) => !this.listings.has(i)));
    if (n.length === 0) return !0;
    let r = await this.read("tree", n);
    if (Ae(r)) return r;
    for (let [i, o] of r) {
      let u = Vs(o, this.idLength / 2);
      if (u === null) return Mt;
      if (u === "malformed") return { failed: "malformed", tree: i };
      this.listings.set(i, u);
    }
    return !0;
  }
  listing(e) {
    return this.listings.get(e);
  }
  async commit(e) {
    let n = await this.commits([e]);
    return Ae(n) ? n : n.get(e);
  }
  async commits(e) {
    let n = C([...e]),
      r = n.length === 0 ? new Map() : await this.read("commit", n);
    if (Ae(r)) return r;
    let i = new Map();
    for (let [o, u] of r) {
      let f = u
          .subarray(
            0,
            Math.max(
              0,
              u.indexOf(`

`),
            ),
          )
          .toString("latin1")
          .split(`
`),
        h = /^tree ([0-9a-f]{40,64})$/.exec(f[0] ?? "")?.[1],
        g = [];
      for (let y of f.slice(1)) {
        let _ = /^parent ([0-9a-f]{40,64})$/.exec(y)?.[1];
        if (_ === void 0) break;
        g.push(_);
      }
      if (h === void 0 || [h, ...g].some((y) => y.length !== this.idLength)) return Mt;
      i.set(o, { tree: h, parents: g });
    }
    return i;
  }
  async blobs(e) {
    return e.length === 0 ? new Map() : this.read("blob", C([...e]));
  }
  async read(e, n) {
    let r = await this.fetch(
      n
        .map(
          (u) => `${u}
`,
        )
        .join(""),
    );
    if (r === null) return fn;
    if (Ae(r)) return r;
    let i = new Map(),
      o = 0;
    for (let u of n) {
      let f = r.indexOf(10, o);
      if (f === -1) return fn;
      let h = r.subarray(o, f).toString("latin1");
      if (h === `${u} missing`) return zs;
      let g = /^([0-9a-f]{40,64}) (\w+) (\d+)$/.exec(h);
      if (g === null || g[1] !== u) return fn;
      if (g[2] !== e) return Mt;
      let y = Number(g[3]),
        _ = Buffer.from(r.subarray(f + 1, f + 1 + y));
      if (_.length !== y) return fn;
      if (!this.hashes(e, _, u)) return Mt;
      if (e !== "blob") this.bodies.set(u, _);
      i.set(u, _), (o = f + 1 + y + 1);
    }
    return i;
  }
}
function Vs(e, n) {
  let r = new Map(),
    i = 0,
    o = null,
    u = !1;
  while (i < e.length) {
    let f = e.indexOf(32, i),
      h = f === -1 ? -1 : e.indexOf(0, f + 1);
    if (f === -1 || h === -1 || h + 1 + n > e.length) return null;
    let g = e.subarray(f + 1, h),
      y = e.subarray(i, f).toString("latin1");
    if (!hn(y)) return null;
    let _ = gn(y),
      k = { name: g, isTree: _ === Gt },
      R = g.toString("latin1");
    if (!rr(g) || r.has(R)) return null;
    if (!Xs.has(_) || (o !== null && Js(o, k) >= 0)) u = !0;
    (o = k),
      r.set(R, { mode: _, id: e.subarray(h + 1, h + 1 + n).toString("hex") }),
      (i = h + 1 + n);
  }
  return u ? "malformed" : r;
}
function rr(e) {
  return (
    e.length > 0 &&
    !e.includes(47) &&
    !(e.length === 1 && e[0] === 46) &&
    !(e.length === 2 && e[0] === 46 && e[1] === 46)
  );
}
function Js(e, n) {
  let r = Math.min(e.name.length, n.name.length),
    i = e.name.subarray(0, r).compare(n.name.subarray(0, r));
  if (i !== 0) return i;
  let o = (u) => (u.name.length > r ? u.name[r] : u.isTree ? 47 : 0);
  return o(e) - o(n);
}
function hn(e) {
  return /^[0-7]+$/.test(e);
}
function gn(e) {
  let n = hn(e) ? Array.from(e.slice(-11)).reduce((r, i) => ((r << 3) | Number(i)) >>> 0, 0) : 0;
  switch (n & 61440) {
    case 32768:
      return n & 64 ? "100755" : "100644";
    case 40960:
      return "120000";
    case 16384:
      return Gt;
    case 57344:
      return gi;
    default:
      return e.replace(/^0+/, "");
  }
}
async function jt(e, n, r) {
  let i = "0".repeat(e.idLength),
    o = [],
    u = n === r ? [] : [{ prefix: Buffer.alloc(0), base: n, other: r }],
    f = 0;
  while (u.length > 0) {
    let h = u.flatMap(({ base: _, other: k }) => [_, k]).filter((_) => _ !== null),
      g = await e.trees(h);
    if (g !== !0) {
      if (g.failed !== "malformed") return g;
      let _ = u.find(({ base: k, other: R }) => k === g.tree || R === g.tree);
      return _ === void 0 ? g : { ...g, dir: _.prefix.toString("utf8").replace(/\/$/, "") };
    }
    let y = [];
    for (let { prefix: _, base: k, other: R } of u) {
      let O = k === null ? new Map() : e.listing(k),
        I = R === null ? new Map() : e.listing(R),
        x = C([...O.keys(), ...I.keys()]).sort();
      if (((f += x.length), f > Ys)) return Mt;
      for (let A of x) {
        let v = O.get(A),
          T = I.get(A);
        if (v !== void 0 && T !== void 0 && v.id === T.id && v.mode === T.mode) continue;
        let z = Buffer.concat([_, Buffer.from(A, "latin1")]),
          K = v?.mode === Gt,
          q = T?.mode === Gt;
        if (K || q)
          y.push({
            prefix: Buffer.concat([z, Buffer.from("/")]),
            base: K ? v.id : null,
            other: q ? T.id : null,
          });
        let F = v !== void 0 && !K ? v : void 0,
          N = T !== void 0 && !q ? T : void 0;
        if (F === void 0 && N === void 0) continue;
        o.push({
          path: z.toString("utf8"),
          pathBytes: z,
          status: F === void 0 ? "A" : N === void 0 ? "D" : hi(F.mode) !== hi(N.mode) ? "T" : "M",
          oldMode: F === void 0 ? "000000" : fi(F.mode),
          newMode: N === void 0 ? "000000" : fi(N.mode),
          oldId: F?.id ?? i,
          newId: N?.id ?? i,
        });
      }
    }
    u = y;
  }
  return o;
}
async function xt(e, n, r) {
  let i = new Map(),
    o = await e.trees([n]);
  if (o !== !0) return o;
  let u = r.map((f) => ({ name: f, segments: f.split("/"), at: 0, tree: n }));
  while (u.length > 0) {
    let f = await e.trees(u.map(({ tree: y }) => y));
    if (f !== !0) return f;
    let h = [],
      g = [];
    for (let y of u) {
      let _ = e.listing(y.tree)?.get(Buffer.from(y.segments[y.at], "utf8").toString("latin1"));
      if (_ === void 0) continue;
      let k = y.at === y.segments.length - 1;
      if (_.mode === Gt)
        if (k) g.push(_.id);
        else h.push({ ...y, at: y.at + 1, tree: _.id });
      else if (k) i.set(y.name, { id: _.id, mode: _.mode });
    }
    if (g.length > 0) {
      let y = await e.trees(g);
      if (y !== !0) return y;
    }
    u = h;
  }
  return i;
}
var mn = { latin1: "\xEF\xBB\xBF", utf8: "\uFEFF" },
  ir;
function sr(e, n) {
  let r = (ir ??= (async () => {
    let i = Buffer.from([65, 233, 128, 255, 195, 40, 66]),
      o = await e(["hash-object", "-w", "--stdin"], n, i);
    if (o.code !== 0) throw Error("probe blob not written");
    let u = await e(
      ["cat-file", "--batch"],
      n,
      `${o.stdout.trim()}
`,
      "latin1",
    );
    if (u.code !== 0) throw Error("probe blob not read");
    let f = u.stdout.slice(
      u.stdout.indexOf(`
`) + 1,
    );
    return Buffer.from(f, "latin1").equals(i) ? "latin1" : "utf8";
  })());
  return r.catch(() => {
    if (ir === r) ir = void 0;
    return "utf8";
  });
}
var Ou = ta(ea);
var na = ["filter", "working-tree-encoding", "ident"];
async function pn(e, n, r, i, o) {
  if (n.length === 0) return [];
  let u = new Set(n.filter((R) => r.get(R) === null)),
    f = (R) => [R, ...(r.get(R) ?? [])],
    h = (R) =>
      f(R).flatMap((O) =>
        o.normalizationBlind ? C([O, O.normalize("NFC"), O.normalize("NFD")]) : [O],
      ),
    g = C(n.flatMap(h));
  if (i?.prepareIndexAndStore !== void 0) {
    let R = await i.prepareIndexAndStore(g, i);
    if (R !== !0) return R;
  } else if (i !== null) {
    if (
      (
        await e(["-c", "core.splitIndex=false", "read-tree", i.commit ?? i.tree], {
          GIT_INDEX_FILE: i.indexPath,
        })
      ).code !== 0
    )
      return null;
    await Zs(i.objectsDir, { recursive: !0, mode: 448 });
    let O = {
        GIT_INDEX_FILE: i.indexPath,
        GIT_OBJECT_DIRECTORY: i.objectsDir,
        GIT_ALTERNATE_OBJECT_DIRECTORIES: "",
      },
      I = await sr(e, O),
      x = await ra(e, i, i.indexPath, g, I, i.refusesGitlinkedRules === !0);
    if (x === null || x === "old_git" || x === "tampered") return x;
    for (let { name: A, id: v, text: T, markStripped: z } of x.blobs) {
      let K = await e(["hash-object", "-w", "--stdin"], O, Buffer.from(T, I)),
        q = K.stdout.trim();
      if (K.code !== 0 || (q !== v && !z)) return null;
      if (q !== v) {
        let F = await e(["hash-object", "-w", "--stdin"], O, Buffer.from(mn[I] + T, I));
        if (F.code !== 0 || F.stdout.trim() !== v) return null;
        if (
          (
            await e(
              ["-c", "core.splitIndex=false", "update-index", "--cacheinfo", `100644,${q},${A}`],
              O,
            )
          ).code !== 0
        )
          return null;
      }
    }
  }
  let y = await e(
    [
      ...(o.caseBlind ? ["-c", "core.ignorecase=true"] : []),
      "-c",
      "core.sparseCheckout=false",
      "check-attr",
      ...(i === null ? [] : ["--cached"]),
      "-z",
      "--stdin",
      ...na,
    ],
    i === null
      ? void 0
      : {
          GIT_INDEX_FILE: i.indexPath,
          GIT_OBJECT_DIRECTORY: i.objectsDir,
          GIT_ALTERNATE_OBJECT_DIRECTORIES: "",
        },
    g.map((R) => `${R}\x00`).join(""),
  );
  if (y.maxBufferExceeded) return "overflow";
  if (y.code !== 0) return null;
  let _ = y.stdout.split("\x00"),
    k = new Set();
  for (let R = 0; R + 2 < _.length; R += 3) {
    let [O, I] = [L(_, R + 1), L(_, R + 2)];
    if (!(I === "unspecified" || I === "unset" || (O === "ident" && I === "false"))) k.add(L(_, R));
  }
  return n.filter((R) => u.has(R) || h(R).some((O) => k.has(O)));
}
async function ra(e, n, r, i, o, u) {
  let f = C([...Lt(i), ...i.filter((A) => A.split("/").at(-1) === ".gitattributes")]),
    h = await OKs(e, r, new Set(f), Qs(r));
  if (h === null) return null;
  let g = n.commit !== void 0 ? await da(e, n.commit, f, o) : await mi(e, n.tree, f);
  if (g === null || g === "tampered") return g;
  if (u && [...g.values()].some(({ mode: A }) => A === "160000")) return null;
  let y = (A) => {
    let v = g.get(A),
      T = h.get(A);
    return v === void 0
      ? T === void 0
      : T !== void 0 && PKs(T) && T.id === v.id && gn(T.mode) === v.mode;
  };
  if (f.some((A) => !y(A))) return "tampered";
  let _ = [...g],
    k = await rWr(_.map(([A]) => `:0:${A}`)).reduce(async (A, v) => {
      let T = await A;
      if (T === "tampered" || T === null) return T;
      let z = await e(["-c", "core.precomposeUnicode=false", "rev-parse", ...v], {
        GIT_INDEX_FILE: r,
      });
      return z.code === 0
        ? [
            ...T,
            ...z.stdout
              .split(`
`)
              .filter((K) => K !== ""),
          ]
        : z.exitCode === 128
          ? "tampered"
          : null;
    }, Promise.resolve([]));
  if (k === null) return null;
  if (k === "tampered" || k.length !== _.length || _.some(([, A], v) => k[v] !== A.id))
    return "tampered";
  let R,
    O = new Map(),
    I = async (A) => {
      let v = O.get(A);
      if (v !== void 0) return v;
      let T = await e(
          ["cat-file", "--batch"],
          void 0,
          `${A}
`,
          o === "latin1" ? "latin1" : void 0,
        ),
        z = T.stdout.indexOf(`
`),
        K = z === -1 ? T.stdout : T.stdout.slice(0, z),
        q = z === -1 ? "" : T.stdout.slice(z + 1),
        F = A.length === 64 ? "sha256" : "sha1",
        N =
          T.code !== 0
            ? null
            : !new RegExp(`^${A} blob [0-9]+$`).test(K)
              ? /^[0-9a-f]{40,64} [a-z]+ [0-9]+$/.test(K)
                ? "tampered"
                : null
              : ([q, `${q}\r`].find((de) => {
                  let Te = Buffer.from(de, o);
                  return or(F).update(`blob ${Te.length}\x00`).update(Te).digest("hex") === A;
                }) ?? (o === "latin1" ? "tampered" : null));
      return (O.set(A, N), N);
    },
    x = [];
  for (let [A, { id: v, mode: T }] of g) {
    let z = await I(v);
    if (z === "tampered") return "tampered";
    let K = z === null ? null : ia(z, T, o);
    if (K === null) return null;
    if (K.isLink) {
      if (((R ??= sa(e)), !(await R))) return "old_git";
    }
    if (K.text === null) return null;
    x.push({ name: A, id: v, text: K.text, markStripped: K.markStripped });
  }
  return { blobs: x };
}
function ia(e, n, r) {
  if (e.includes("\x00")) return null;
  if (n !== "100644" && n !== "100755" && n !== "120000") return null;
  let i = e.startsWith(mn[r]);
  if (n === "120000") return { isLink: !0, text: i ? null : e, markStripped: !1 };
  if (!i) return { isLink: !1, text: e, markStripped: !1 };
  let o = e.slice(mn[r].length);
  return o.startsWith(mn[r]) ? null : { isLink: !1, text: o, markStripped: !0 };
}
function oa(e) {
  if (!(e.startsWith('"') && e.endsWith('"'))) return Buffer.from(e, "utf8");
  let n = { a: 7, b: 8, t: 9, n: 10, v: 11, f: 12, r: 13, "\\": 92, '"': 34 },
    r = e.slice(1, -1),
    i = [];
  for (let o = 0; o < r.length; o += 1) {
    let u = r[o] ?? "";
    if (u !== "\\") {
      i.push(...Buffer.from(u, "utf8"));
      continue;
    }
    let f = r[o + 1] ?? "";
    if (/^[0-3][0-7]{2}$/.test(r.slice(o + 1, o + 4)))
      i.push(parseInt(r.slice(o + 1, o + 4), 8)), (o += 3);
    else i.push(n[f] ?? f.charCodeAt(0)), (o += 1);
  }
  return Buffer.from(i);
}
async function sa(e) {
  let n = await e(["version"]),
    r = n.code === 0 ? V0e(n.stdout) : null;
  return r !== null && (r.major > 2 || (r.major === 2 && r.minor >= 32));
}
async function aa(e, n, r) {
  let i = r ?? (await sr(e, {})),
    o = n.length === 64 ? "sha256" : "sha1",
    u = (_, k, R) => or(o).update(`${_} ${k.length}\x00`).update(k).digest("hex") === R,
    f = await e(
      ["cat-file", "--batch"],
      void 0,
      `${n}
`,
      i === "latin1" ? "latin1" : void 0,
    );
  if (f.code !== 0) return null;
  let h = f.stdout.indexOf(`
`),
    g = h === -1 ? "" : f.stdout.slice(h + 1);
  if (!f.stdout.startsWith(`${n} commit `))
    return /^[0-9a-f]{40,64} [a-z]+ /.test(f.stdout) ? "tampered" : null;
  if (![g, `${g}\r`].some((_) => u("commit", Buffer.from(_, i), n)))
    return i === "latin1" ? "tampered" : null;
  let y = /^tree ([0-9a-f]{40,64})\n/.exec(g)?.[1];
  if (y === void 0) return "tampered";
  return y;
}
async function da(e, n, r, i = "utf8") {
  let o = await aa(e, n, i);
  if (o === null || o === "tampered") return o;
  return mi(e, o, r);
}
var la = 512,
  ua = 262144;
async function ca(e, n) {
  let r = n.length === 64 ? "sha256" : "sha1",
    i = (y, _, k) => or(r).update(`${y} ${_.length}\x00`).update(_).digest("hex") === k,
    o = new Map(),
    u = (y) => {
      if (!y.every(({ nameBytes: k }) => rr(k))) return null;
      let _ = new Map(
        y.map(({ nameBytes: k, mode: R, id: O }) => [k.toString("latin1"), { mode: R, id: O }]),
      );
      return _.size === y.length ? _ : null;
    },
    f = (await sr(e, {})) === "latin1",
    h = async (y) => {
      let _ = C(y.filter((A) => !o.has(A)));
      if (_.length === 0) return !0;
      if (!f) {
        for (let A of _) {
          let v = await g(A);
          if (v === null || v === "tampered") return v;
        }
        return !0;
      }
      let k = await e(
        ["cat-file", "--batch"],
        void 0,
        [..._, L(_, 0)]
          .map(
            (A) => `${A}
`,
          )
          .join(""),
        "latin1",
      );
      if (k.code !== 0) return null;
      let R = Buffer.from(k.stdout, "latin1"),
        O = n.length / 2,
        I = 0,
        x = 0;
      for (let [A, v] of _.entries()) {
        if ((A > 0 && A % la === 0) || x >= ua) await ei(), (x = 0);
        let T = R.indexOf(10, I);
        if (T === -1) return null;
        let z = R.subarray(I, T).toString("latin1"),
          K = /^([0-9a-f]{40,64}) tree (\d+)$/.exec(z);
        if (K === null || K[1] !== v)
          return /^[0-9a-f]{40,64} [a-z]+ \d+$/.test(z) ? "tampered" : null;
        let q = Number(K[2]);
        x += q;
        let F = R.subarray(T + 1, T + 1 + q);
        if (F.length !== q) return null;
        if (!i("tree", F, v)) return "tampered";
        I = T + 1 + q + 1;
        let N = [],
          de = 0;
        while (de < F.length) {
          let Z = F.indexOf(32, de),
            he = F.indexOf(0, Z + 1);
          if (Z === -1 || he === -1 || he + 1 + O > F.length) return "tampered";
          let Se = F.subarray(de, Z).toString("latin1");
          if (!hn(Se)) return "tampered";
          N.push({
            mode: gn(Se),
            nameBytes: Buffer.from(F.subarray(Z + 1, he)),
            id: F.subarray(he + 1, he + 1 + O).toString("hex"),
          }),
            (de = he + 1 + O);
        }
        let Te = u(N);
        if (Te === null) return "tampered";
        o.set(v, Te);
      }
      return !0;
    },
    g = async (y) => {
      let _ = o.get(y);
      if (_ !== void 0) return _;
      let k = await e(["-c", "core.quotePath=true", "ls-tree", y]);
      if (k.code !== 0) return null;
      let R = k.stdout
          .split(`
`)
          .filter((x) => x !== "")
          .map((x) => {
            let A = x.indexOf("\t"),
              [v, , T] = x.slice(0, A).split(" "),
              z = oa(x.slice(A + 1));
            return { mode: (v ?? "").replace(/^0+/, ""), id: T ?? "", nameBytes: z };
          }),
        O = Buffer.concat(
          R.map(({ mode: x, id: A, nameBytes: v }) =>
            Buffer.concat([
              Buffer.from(`${x} `, "utf8"),
              v,
              Buffer.from([0]),
              Buffer.from(A, "hex"),
            ]),
          ),
        );
      if (!i("tree", O, y)) return null;
      let I = u(R);
      if (I === null) return "tampered";
      return (o.set(y, I), I);
    };
  return { listingsOf: h, listing: (y) => o.get(y), readsManyTreesInOneRun: f };
}
async function mi(e, n, r) {
  let { listingsOf: i, listing: o } = await ca(e, n),
    u = new Map(),
    f = await i([n]);
  if (f !== !0) return f;
  let h = r.map((g) => ({ name: g, segments: g.split("/"), at: 0, tree: n }));
  while (h.length > 0) {
    let g = await i(h.map(({ tree: k }) => k));
    if (g !== !0) return g;
    let y = [],
      _ = [];
    for (let k of h) {
      let R = o(k.tree);
      if (R === void 0) return null;
      let O = k.segments[k.at],
        I = R.get(Buffer.from(O, "utf8").toString("latin1"));
      if (I === void 0) continue;
      let x = k.at === k.segments.length - 1;
      if (x && I.mode !== "40000") u.set(k.name, { id: I.id, mode: I.mode });
      else if (I.mode === "40000")
        if (!x) y.push({ ...k, at: k.at + 1, tree: I.id });
        else _.push(I.id);
    }
    if (_.length > 0) {
      let k = await i(_);
      if (k !== !0) return k;
    }
    h = y;
  }
  return u;
}
var pa =
    /^:([0-7]{6}) ([0-7]{6}) ([0-9a-f]{40}(?:[0-9a-f]{24})?) ([0-9a-f]{40}(?:[0-9a-f]{24})?) ([A-Z])[0-9]*$/,
  Pi = ["100644", "100755"],
  dr = "160000",
  zt = "120000",
  yn = {
    sha1: "e69de29bb2d1d6434b8b29ae775ad8c2e48c5391",
    sha256: "473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
  },
  Li = /^0+$/,
  wa = 65536,
  Tt = 8,
  vn = 129,
  Ht = "the trees just built could not be read back as what their ids name",
  yi = "a commit just made could not be read back as what its id names";
function _i(e) {
  return Tn("sha1").update(`blob ${e.length}\x00`).update(e).digest("hex");
}
var hr = 1048576,
  ya = 67108864,
  bi = 536870912,
  xn = {
    GIT_AUTHOR_NAME: "git stash",
    GIT_AUTHOR_EMAIL: "git@stash",
    GIT_COMMITTER_NAME: "git stash",
    GIT_COMMITTER_EMAIL: "git@stash",
  },
  ki =
    (e) =>
    (n, ...r) =>
      e(["-c", "core.longpaths=true", ...n], ...r);
async function Mi(e, n, r = {}) {
  let i = r.probes ?? oGe(),
    o = bn(e, n, r.signal, void 0, i),
    u = (ne, ve, Ve, ue, bt) =>
      o(
        ve?.GIT_INDEX_FILE === void 0 ? [...ne] : ["-c", "core.splitIndex=false", ...ne],
        ve,
        Ve,
        ue,
        bt,
      ),
    f = (ne) => (r.neverRead ?? r.alsoLeaveOut)?.(ne) ?? !1,
    h = C([t7t(e), n.workTree]).filter((ne) => mXt.some(([, ve]) => Xla(`${ne}/${ve}`))),
    g = (ne) => h.some((ve) => Xla(`${ve}/${ne}`)),
    y = (ne) => Ex(ne) || g(ne) || (r.alsoLeaveOut?.(ne) ?? !1),
    _ = await xa(u, n.adminDir ?? nGe());
  if (_.kind !== "inspected") return _;
  let { gitDir: k, workTree: R } = n,
    { base: O, baseTree: I, iTree: x, reader: A, namesWindowsCannotHold: v } = _.inspection;
  if (v > 0)
    t(`[wipStash] tracked names that Windows cannot hold, listed as deleted and passed over: ${v}`),
      r.onNamesWindowsCannotHold?.(v);
  let T = (n.bound === !0 && E() === "wsl") || (await Dt(R)) || (await Dt(n.adminDir ?? nGe())),
    z = Ta(_.inspection, T);
  if (z.length > 0) return { kind: "refused", refused: z, decidedOn: "listing" };
  let K = r.leaveOutUncommittedCredentialFiles ? await va(R, _.inspection, y, T, f) : [],
    q = new Set(K.map(({ path: ne }) => ne)),
    F = new Set(_.inspection.staged.map(({ path: ne }) => ne)),
    N = new Set(
      _.inspection.staged.flatMap(({ path: ne, status: ve }) => (ve === "D" ? [ne] : [])),
    ),
    de = Date.now(),
    Te = Hl(Tt, (ne) =>
      r.signal?.aborted === !0 || q.has(ne.path) || F.has(ne.path)
        ? Promise.resolve("changed")
        : Hi(R, ne, T, ya, r.signal),
    ),
    Z = await Promise.all(_.inspection.working.map(Te)),
    he = _.inspection.working.filter((ne, ve) => Z[ve] !== "unchanged"),
    Se = U(Z, (ne) => ne === "open_refused");
  if (Se > 0) r.onOpenRefusedAtTheLook?.(Se);
  let oe = _.inspection.working.length - he.length;
  if (oe > 0)
    t(
      `[wipStash] ${oe} of ${_.inspection.working.length} stat-dirty tracked files were unchanged (${Date.now() - de}ms)`,
    );
  if (he.length === 0 && x === I) return { kind: "none", leftOut: K };
  if ((await td(k), n.adminDir === void 0)) await ed(nGe());
  let V = ce(n.adminDir ?? k, `ccr-seed-${process.pid}-${pi(6).toString("hex")}.index`),
    pe = null,
    Re = null,
    ye = null,
    _e = [],
    Ne = new Set(),
    $e = [],
    J = new Map(),
    rt = [],
    _t = new Map(),
    Fe = null;
  try {
    let ne = await u(["read-tree", "--no-recurse-submodules", `--index-output=${V}`, "-m", x]);
    if (ne.code !== 0) return H("read-tree", ne.stderr, ne);
    if (n.adminDir === void 0) {
      pe = await Wt(ce(nGe(), `claude-seed-index-${process.pid}-`));
      let D = ce(pe, "index"),
        W = await Oi(V, D);
      if (W !== null)
        return (
          await Rn(V).catch(() => {}),
          H(W.kind === "disk" ? "scratch-index" : "rewritten", W.detail)
        );
      let Y = await Qa(V);
      if (Y !== null)
        t(
          `[wipStash] the scratch index read-tree wrote could not be removed after it was carried off (${Y}); left for the sweep`,
        );
      V = D;
    }
    let ve = await Ea(u, V, n.adminDir ?? nGe(), A, x, T);
    if (ve.kind === "failed") return ve;
    if (ve.kind === "differ")
      return H(
        "read-tree",
        "the index changed while it was read, or its trees do not list what it holds (an object is not what its id names) \u2014 retry",
      );
    let Ve = await u(["write-tree", "--ignore-cache-tree"]);
    if (Ve.code !== 0) return H("write-tree", Ve.stderr || Ve.stdout, Ve);
    if (Ve.stdout.trim() !== x)
      return H(
        "read-tree",
        "the index changed while the uncommitted changes were being read \u2014 retry",
      );
    let ue = x;
    if (q.size > 0) {
      let D = await _n(u, A, V, I, [...q]);
      if (D !== null) return { kind: "failed", ...D };
      let W = await u(["write-tree", "--ignore-cache-tree"], { GIT_INDEX_FILE: V });
      if (W.code !== 0) return H("write-tree", W.stderr || W.stdout, W);
      ue = W.stdout.trim();
    }
    let bt = r.leaveOutUncommittedCredentialFiles
        ? he
            .filter(({ status: D, path: W }) => D === "D" && !q.has(W) && y(W))
            .map(({ path: D }) => D)
        : [],
      Qe = (D) => !q.has(D) && (!r.leaveOutUncommittedCredentialFiles || !y(D)),
      Bt = C(
        he.flatMap(({ path: D, status: W, newMode: Y, newId: le }) =>
          W === "D" || Y === dr || !Li.test(le) ? [D] : [],
        ),
      ),
      kt = new Set(await Ni(R, Bt)),
      It = new Set(Bt.filter((D) => !kt.has(D))),
      Vt = C(he.map(({ path: D }) => D)).filter((D) => !It.has(D) && Qe(D)),
      Jt = [...F].filter(Qe),
      He = _.inspection.staged.filter(({ status: D }) => D !== "D"),
      Ue = qa(),
      ze =
        He.length === 0 && !r.leaveOutUncommittedCredentialFiles
          ? { elsewhere: [], withheldTracked: new Map() }
          : await Sa(
              u,
              V,
              new Map(He.map(({ newId: D, path: W }) => [D, W])),
              r.leaveOutUncommittedCredentialFiles ? (D) => Ue(D) || g(D) : () => !1,
              n.adminDir ?? nGe(),
              T,
              r.signal,
            );
    if (ze === null)
      return H(
        "ls-files",
        r.signal?.aborted
          ? "cancelled, or out of time, before the index was listed and its names judged"
          : "could not list the index",
      );
    let { elsewhere: j, withheldTracked: Ee } = ze,
      Ke = C([...he.map(({ path: D }) => D), ...F, ...j]),
      Pe = new Set(),
      Zt = new Set(),
      et;
    if (Ke.length > 0) {
      (ye = await Wt(ce(n.adminDir ?? nGe(), "claude-seed-attrs-"))), (et = await Ga(u, R));
      let D = await Ha(ye, {
        caseBlind: et.caseBlind,
        objectFormat: O.length === 64 ? "sha256" : "sha1",
        objectsDir: ce(n.commonDir, "objects"),
      });
      if (D !== null) return H("check-attr", D);
      let W = bn(
          e,
          { gitDir: ye, commonDir: ye, workTree: R, configPins: n.configPins },
          r.signal,
          GEn(n),
          i,
        ),
        Y = await pn(
          W,
          Ke,
          new Map(Ke.map((ee) => [ee, Rbe(ee)])),
          { commit: O, indexPath: ce(ye, "head.index"), objectsDir: ce(ye, "verified") },
          et,
        );
      if (Y === "overflow")
        return H("check-attr", "too many changed files to read the attributes of");
      if (Y === "old_git")
        return H(
          "check-attr",
          "a committed .gitattributes is a symbolic link, which the installed git (older than 2.32, or of a version this build cannot read) follows on disk: update git, then retry",
        );
      if (Y === "tampered")
        return H(
          "verify",
          "HEAD's commit, a tree on the way to a committed .gitattributes, or that file's blob is not the object its id names",
        );
      if (Y === null) return H("check-attr", pr);
      Pe = new Set(Y);
      let le = C([...Ke.filter((ee) => Pe.has(ee)), ...q]);
      if (le.length > 0 || Ee.size > 0) {
        let ee = await xt(A, I, le);
        if (Ae(ee))
          return We(
            ee,
            "cat-file",
            "HEAD's trees to the changed files could not be read back as what their ids name",
          );
        Zt = new Set(Pe);
        let we = new Set([...Pe, ...q]),
          Me = Hl(Tt, async (xe) => {
            let ot = await Qn(R, xe, I.length, hr, T),
              St = Ee.get(xe);
            return ot !== null && (we.has(xe) || !ot.includes(St ?? "")) ? ot : [];
          }),
          Qt = (
            await Promise.all(
              C([...we, ...Ee.keys()])
                .filter((xe) => !f(xe))
                .map(Me),
            )
          ).flat(),
          ct = (xe) => xe !== yn.sha1 && xe !== yn.sha256,
          ft = new Set([
            ...[...ee.values()].map(({ id: xe }) => xe).filter(ct),
            ...He.filter(({ path: xe }) => we.has(xe))
              .map(({ newId: xe }) => xe)
              .filter(ct),
            ...Qt.filter(ct),
          ]);
        (Ne = ft),
          He.filter(({ path: xe, newId: ot }) => ft.has(ot) && Qe(xe)).forEach(({ path: xe }) =>
            Pe.add(xe),
          );
      }
      let ie = Jt.filter((ee) => Pe.has(ee));
      if (ie.length > 0) {
        let ee = await _n(u, A, V, I, ie);
        if (ee !== null) return { kind: "failed", ...ee };
        let we = await u(["write-tree", "--ignore-cache-tree"], { GIT_INDEX_FILE: V });
        if (we.code !== 0) return H("write-tree", we.stderr || we.stdout, we);
        (ue = we.stdout.trim()), K.push(...ie.map((Me) => ({ path: Me, why: "filtered" })));
      }
    }
    let Ot = new Set(K.flatMap(({ path: D, why: W }) => (W === "filtered" ? [D] : []))),
      Et = new Set(Vt),
      Ye = He.flatMap(({ path: D, newMode: W }) => (W !== dr && Qe(D) && !Et.has(D) ? [D] : [])),
      M = [...Vt, ...(await Ni(R, Ye))];
    if (M.length > 0 || Ye.length > 0) {
      let D = await Wt(ce(n.adminDir ?? nGe(), "claude-seed-stage-"));
      Re = D;
      let W = I.length === 64 ? "sha256" : "sha1",
        Y = await Jn(R, D, M, r.maxStagedBytes ?? bi, {
          ...r.stageHooks,
          objectFormat: W,
          ntfsRules: T,
        });
      if ("refused" in Y) return H("stage", Y.refused);
      let le = await Ut(
        u,
        { GIT_INDEX_FILE: V },
        Y.entries.flatMap((B) => (B.kind === "absent" ? [B.path] : [])),
      );
      if (le === null) return H("ls-files", "could not list the index entries");
      let ie = await sd(
        Y,
        new Set(M),
        new Set(
          he.flatMap(({ path: B, status: be }) => (be === "D" || le.unseen.has(B) ? [] : [B])),
        ),
        D,
        (B) =>
          Jn(R, D, B, r.maxStagedBytes ?? bi, { ...r.stageHooks, objectFormat: W, ntfsRules: T }),
      );
      if ("refused" in ie) return H("stage", ie.refused);
      let ee = ie.entries.find((B) => B.kind === "changed" && (!M.includes(B.path) || Zn(B.path)));
      if (ee !== void 0) return H("stage", `${ee.path} changed while it was being read`);
      let we = ki(bn(e, { ...n, workTree: Re }, r.signal, GEn(n), i)),
        Me = (B, be, gt, nn, Nt) =>
          we(
            be?.GIT_INDEX_FILE === void 0 ? [...B] : ["-c", "core.splitIndex=false", ...B],
            be,
            gt,
            nn,
            Nt,
          ),
        Qt = new Set(M),
        ct = C([
          ...ie.entries.flatMap((B) => (B.kind !== "absent" && Qt.has(B.path) ? [B.path] : [])),
          ...He.flatMap(({ path: B, newMode: be }) => (be !== dr && Qe(B) ? [B] : [])),
        ]),
        ft = await cr(n.commonDir);
      if (ft.kind !== "none")
        return H(
          "check-attr",
          ft.kind === "touches"
            ? ".git/info/attributes sets or unsets filter attributes (or defines a macro, quotes a pattern, or holds a line of 2,048 bytes or more)"
            : ".git/info/attributes could not be read as a plain file",
        );
      let xe = ki(
          bn(
            e,
            { gitDir: ye, commonDir: ye, workTree: Re, configPins: n.configPins },
            r.signal,
            GEn(n),
            i,
          ),
        ),
        ot = new Map(ct.map((B) => [B, Rbe(B)])),
        [St, en] = await Promise.all([pn(Me, ct, ot, null, et), pn(xe, ct, ot, null, et)]);
      if (St === "overflow" || en === "overflow")
        return H("check-attr", "too many changed files to read the attributes of");
      if (St === null || !Array.isArray(St))
        return H("check-attr", "could not read the attributes in force");
      if (en === null || !Array.isArray(en))
        return H("check-attr", "could not read the staged .gitattributes on their own");
      let Or = St,
        Nr = en,
        tn = new Set([...Or, ...Nr].filter((B) => !Zt.has(B))),
        Do = (B) => B !== yn.sha1 && B !== yn.sha256,
        Fo = Hl(Tt, (B) => Qn(R, B, I.length, hr, T)),
        Po = (await Promise.all([...tn].filter((B) => !f(B)).map(Fo))).flatMap((B) => B ?? []),
        $r = new Set(
          [...He.filter(({ path: B }) => tn.has(B)).map(({ newId: B }) => B), ...Po].filter(Do),
        ),
        Dr = He.filter(
          ({ path: B, newId: be }) => $r.has(be) && Qe(B) && !tn.has(B) && !Pe.has(B),
        ).map(({ path: B }) => B);
      Ne = new Set([...Ne, ...$r]);
      let Fr = C([
          ...Or,
          ...Nr,
          ...ie.entries.flatMap((B) => (Pe.has(B.path) ? [B.path] : [])),
          ...Dr,
        ]),
        Lo = await cr(n.commonDir);
      if (!vi(ft, Lo))
        return H("check-attr", ".git/info/attributes changed while the attributes were read");
      let Pr = C([...Jt.filter((B) => tn.has(B)), ...Dr]);
      if (Pr.length > 0) {
        let B = await _n(u, A, V, I, Pr);
        if (B !== null) return { kind: "failed", ...B };
        let be = await u(["write-tree", "--ignore-cache-tree"], { GIT_INDEX_FILE: V });
        if (be.code !== 0) return H("write-tree", be.stderr || be.stdout, be);
        ue = be.stdout.trim();
      }
      let Lr = ie.entries.flatMap((B) =>
          (B.kind === "hardlinked" || B.kind === "changed") && Qt.has(B.path) && !Ot.has(B.path)
            ? [{ path: B.path, why: B.kind === "hardlinked" ? "hardlinked" : "unstable" }]
            : [],
        ),
        Mo = new Set([...Ot, ...Lr.map(({ path: B }) => B)]),
        Mr = [...Lr, ...Fr.filter((B) => !Mo.has(B)).map((B) => ({ path: B, why: "filtered" }))],
        Mn = new Set([...Mr.map(({ path: B }) => B), ...Fr]);
      K.push(...Mr);
      let Gn = ie.entries.flatMap((B) =>
          B.kind === "file" || B.kind === "symlink" ? [B.path] : [],
        ),
        jn = await Ut(u, void 0, Gn);
      if (jn === null) return H("ls-files", "could not list the index entries");
      let Gr = Gn.filter((B) => !Mn.has(B)),
        jr = await Ut(u, { GIT_INDEX_FILE: V }, Gr);
      if (jr === null) return H("ls-files", "could not list the index entries");
      if (Gr.some((B) => jn.unseen.has(B) !== jr.unseen.has(B)))
        return H(
          "rewritten",
          "an entry this upload read was marked assume-unchanged or skip-worktree in one copy of the index and not the other since the build began",
        );
      _t = new Map(He.map(({ path: B, newId: be, newMode: gt }) => [B, { id: be, mode: gt }]));
      let Go = new Set(he.flatMap(({ path: B, newId: be }) => (/^0+$/.test(be) ? [B] : [])));
      rt = Gn.filter((B) => jn.unseen.has(B) && _t.has(B) && !Go.has(B) && !Mn.has(B));
      let Hn = new Set([...Mn, ...rt]),
        Un = await Ua(
          u,
          V,
          ie.entries.filter((B) => !Hn.has(B.path)),
        );
      if (Un.kind === "failed") return Un;
      let Hr = ie.entries.flatMap((B) =>
        B.kind === "absent" && Et.has(B.path) && !le.skipWorktree.has(B.path) ? [B.path] : [],
      );
      _e = Hr.filter((B) => !N.has(B));
      let Wn = await $i(u, { GIT_INDEX_FILE: V }, I, Hr);
      if (Wn.code !== 0) return H("update-index", Wn.stderr, Wn);
      let ht = ie.entries.flatMap((B) => (B.kind === "file" && !Hn.has(B.path) ? [B.path] : []));
      if (
        (($e = ie.entries.flatMap((B) =>
          (B.kind === "file" || B.kind === "symlink") && !Hn.has(B.path) ? [B.path] : [],
        )),
        (J = new Map([...Un.ids].map(([B, be]) => [B, { mode: zt, id: be }]))),
        ht.length > 0)
      ) {
        Fe = ce(mr(V), `replay-${pi(6).toString("hex")}.index`);
        let B = await Oi(V, Fe);
        if (B !== null) return H(B.kind === "disk" ? "scratch-index" : "rewritten", B.detail);
        let be = await Ut(Me, { GIT_INDEX_FILE: Fe }, ht);
        if (be === null) return H("update-index", "the laid paths could not be listed");
        if (be.unseen.size > 0)
          return H(
            "rewritten",
            "an entry this upload is about to lay was marked assume-unchanged or skip-worktree in the scratch index since it was written",
          );
        let gt = (Ce, Be = V) =>
            Me(
              [
                "-c",
                "core.bigFileThreshold=512m",
                "-c",
                "core.checkStat=default",
                "-c",
                "core.trustctime=true",
                "update-index",
                ...Ce,
                "-z",
                "--add",
                "--stdin",
              ],
              { GIT_INDEX_FILE: Be },
              ht.map(($t) => `${$t}\x00`).join(""),
            ),
          nn = await gt(["--ignore-skip-worktree-entries"]),
          Nt = nn.exitCode === vn ? await gt([]) : nn;
        if (Nt.code !== 0) return H("update-index", Nt.stderr, Nt);
        let rn = await Wa(Me, Fe, gt, ht);
        if (rn === null)
          return H("update-index", "the lay could not be replayed to learn the laid entries");
        let jo = new Map(
            ie.entries.flatMap((Ce) => (Ce.kind === "file" ? [[Ce.path, Ce.copy]] : [])),
          ),
          Wo = new Map([
            ...he.map(({ path: Ce, oldMode: Be }) => [Ce, Be]),
            ..._.inspection.staged.map(({ path: Ce, newMode: Be }) => [Ce, Be]),
          ]);
        if (
          ht.find((Ce) => {
            let Be = rn.get(Ce)?.mode;
            return !(Be !== void 0 && (Pi.includes(Be) || (Be === zt && Wo.get(Ce) === zt)));
          }) !== void 0
        )
          return H(
            "rewritten",
            "an entry this upload laid as a file is recorded as something else in the scratch index",
          );
        if (
          ht.find((Ce) => {
            let Be = rn.get(Ce)?.id,
              $t = jo.get(Ce);
            return $t === void 0 || (Be !== $t.blobId && Be !== $t.lfBlobId);
          }) !== void 0
        )
          return H("rewritten", "an entry this upload laid does not hold the bytes staged for it");
        for (let Ce of [V, Fe]) {
          let Be = await Ut(Me, { GIT_INDEX_FILE: Ce }, ht);
          if (Be === null) return H("update-index", "the laid paths could not be listed");
          if (Be.unseen.size > 0 || Be.absent.size > 0)
            return H(
              "rewritten",
              "an entry this upload laid is marked assume-unchanged or skip-worktree in the scratch index, or is no longer there by its name",
            );
        }
        if (!(await si(Re, ie.copies)))
          return H("stage", "the staged copies changed while git read them");
        if (!vi(ft, await cr(n.commonDir)))
          return H("check-attr", ".git/info/attributes changed while the changes were hashed");
        rn.forEach((Ce, Be) => J.set(Be, Ce));
      }
    }
    let te = await $i(u, { GIT_INDEX_FILE: V }, I, bt);
    if (te.code !== 0) return H("update-index", te.stderr, te);
    let re = await u(["write-tree", "--ignore-cache-tree"], { GIT_INDEX_FILE: V });
    if (re.code !== 0) return H("write-tree", re.stderr || re.stdout, re);
    let ae = re.stdout.trim();
    if (r.leaveOutUncommittedCredentialFiles) {
      let D = await xi(A, I, ae, y, T);
      if (Ae(D)) return We(D, "cat-file", Ht);
      let W = D.filter(({ why: ee }) => ee !== "forged" && ee !== "alias");
      if (W.length > 0) {
        let ee = await _n(
          u,
          A,
          V,
          I,
          W.map(({ path: Me }) => Me),
        );
        if (ee !== null) return { kind: "failed", ...ee };
        let we = await u(["write-tree", "--ignore-cache-tree"], { GIT_INDEX_FILE: V });
        if (we.code !== 0) return H("write-tree", we.stderr || we.stdout, we);
        (ae = we.stdout.trim()), K.push(...W);
      }
      let Y = await Promise.all(C([ae, ue]).map((ee) => xi(A, I, ee, y, T))),
        le = Y.find(Ae);
      if (le !== void 0) return We(le, "cat-file", Ht);
      let ie = [
        ...new Map(Y.flatMap((ee) => (Ae(ee) ? [] : ee)).map((ee) => [ee.path, ee])).values(),
      ];
      if (ie.length > 0) return { kind: "refused", refused: ie, decidedOn: "tree" };
    }
    let Q = await jt(A, I, ue);
    if (Ae(Q)) return We(Q, "cat-file", Ht);
    let De = Q.filter(({ status: D, newId: W }) => D !== "D" && Ne.has(W));
    if (De.length > 0) return Ti(De);
    let se = ae === ue ? Q : await jt(A, I, ae);
    if (Ae(se)) return We(se, "cat-file", Ht);
    if (ae !== ue) {
      let D = new Set($e),
        W = se.filter(
          ({ path: Y, status: le, newId: ie }) => le !== "D" && !D.has(Y) && Ne.has(ie),
        );
      if (W.length > 0) return Ti(W);
    }
    if (rt.length > 0) {
      let D = [Q, se].map(
        (Y) =>
          new Map(
            Y.map(({ path: le, status: ie, newId: ee, newMode: we }) => [
              le,
              ie === "D" ? null : { mode: we, id: ee },
            ]),
          ),
      );
      if (
        rt.find((Y) =>
          D.some((le) => {
            let ie = le.get(Y),
              ee = _t.get(Y);
            return (
              ie === void 0 ||
              ie === null ||
              ee === void 0 ||
              ie.id !== ee.id ||
              ie.mode !== ee.mode
            );
          }),
        ) !== void 0
      )
        return H(
          "rewritten",
          "a staged entry this upload left as the index had it was replaced in the scratch index before the trees were written",
        );
    }
    if ($e.length > 0) {
      let D = new Map(
          se.map(({ path: ie, status: ee, newId: we, newMode: Me }) => [
            ie,
            ee === "D" ? null : { mode: Me, id: we },
          ]),
        ),
        W = $e.filter((ie) => !D.has(ie)),
        Y = W.length > 0 ? await xt(A, I, W) : new Map();
      if (Ae(Y)) return We(Y, "cat-file", Ht);
      if (
        $e.find((ie) => {
          let ee = D.has(ie) ? D.get(ie) : Y.get(ie),
            we = J.get(ie);
          return (
            ee === null || ee === void 0 || we === void 0 || ee.id !== we.id || ee.mode !== we.mode
          );
        }) !== void 0
      )
        return H(
          "rewritten",
          "an entry this upload laid was replaced in the scratch index before the work tree was written",
        );
    }
    if (ae === I && ue === I) return { kind: "none", leftOut: K };
    let it = await id(u, O),
      Xe = await u(["commit-tree", ue, "-p", O, "-m", `index on ${it}`], xn);
    if (Xe.code !== 0) return H("commit-tree", Xe.stderr, Xe);
    let Ie = await u(
      ["commit-tree", ae, "-p", O, "-p", Xe.stdout.trim(), "-m", `WIP on ${it}`],
      xn,
    );
    if (Ie.code !== 0) return H("commit-tree", Ie.stderr, Ie);
    let ut = [
      { id: Xe.stdout.trim(), tree: ue, parents: [O] },
      { id: Ie.stdout.trim(), tree: ae, parents: [O, Xe.stdout.trim()] },
    ];
    for (let { id: D, tree: W, parents: Y } of ut) {
      let le = await A.commit(D);
      if (Ae(le)) return We(le, "commit-tree", yi);
      if (
        le.tree !== W ||
        le.parents.length !== Y.length ||
        le.parents.some((ie, ee) => ie !== Y[ee])
      )
        return H("verify", yi);
    }
    return { kind: "created", commit: Ie.stdout.trim(), leftOut: K, deletedUnstaged: [..._e] };
  } catch (ne) {
    return H("scratch-index", d(ne));
  } finally {
    await Promise.all([
      ...[V, `${V}.lock`, ...(Fe === null ? [] : [Fe, `${Fe}.lock`])].map((ne) =>
        Rn(ne).catch(() => {}),
      ),
      ...[
        ...(pe === null ? [] : [pe]),
        ...(Re === null ? [] : [Re]),
        ...(ye === null ? [] : [ye]),
      ].map((ne) => Ct(ne, { recursive: !0, force: !0 }).catch(() => {})),
    ]);
  }
}
var _a = "tengu_mellow_thimble",
  ba = 30000;
async function Cn(e, n, r = PXn()) {
  if ((E() === "windows" && !C9() && !lWr()) || !X(_a, { safe: !0 }))
    return { ok: !0, off: [], drivers: new Set() };
  let i = [],
    o = await kte(e, {
      repository: [...zn, ...Ehe],
      movesNoLfsObjects: !0,
      timeoutMs: ba,
      run: async (h, { cwd: g, timeout: y, maxBuffer: _ }) => {
        let k = await xXn(h, {
          cwd: g,
          abortSignal: n,
          env: { ...r, ...MXn, ...YEn, GIT_CONFIG: void 0 },
          extendEnv: !1,
          timeout: y,
          maxBuffer: _,
        });
        if (k.code !== 0 && k.maxBufferExceeded !== !0) i.push(k);
        return { ...k, stderr: O3e(k) };
      },
    });
  if (!o.ok) {
    let h = o.reason === "config_unreadable" ? i.at(-1) : void 0;
    return { ok: !1, detail: Dde(o), ...(h !== void 0 && { listing: h }) };
  }
  let u = o.entries.find(([h]) => Bql(h));
  if (u !== void 0)
    return {
      ok: !1,
      detail: `the repository's own git config sets ${uSt(u[0])}, which can run a program or lift the settings that keep its filters off (${eBo})`,
    };
  let f = M3e(o.entries);
  if (!f.ok)
    return {
      ok: !1,
      detail:
        f.reason === "filter_name_unrepresentable"
          ? "the repository's own git config names a filter with = or a line break in its name, so it cannot be switched off"
          : Dde(f),
    };
  return {
    ok: !0,
    off: [...f.args, "-c", "commit.gpgsign=false"],
    drivers: new Set(r7t(o.entries.map(([h]) => h))),
  };
}
async function Gi(e, n, r, i) {
  let o = await Cn(e, r);
  if (!o.ok)
    return o.listing !== void 0
      ? Ei(o.listing, n)
      : { ...H("stash create", o.detail), said: "own_config_refused" };
  let u = await gv(e, [...Ehe, ...lSt(i), ...o.off, ...Ara, "stash", "create"], {
    hardened: !1,
    signal: r,
    env: { ...H0t, ...aSt(i) },
  });
  if (u.code === 0) {
    let f = u.stdout.trim();
    if (f === "") return { kind: "none", leftOut: [] };
    if (o.drivers.size === 0)
      return { kind: "created", commit: f, leftOut: [], deletedUnstaged: [] };
    let h = { hardened: !1, signal: r, env: { ...H0t, ...aSt(i) } },
      g = await gv(
        e,
        [
          ...Ehe,
          "diff-tree",
          "-r",
          "-z",
          "--name-only",
          "--no-renames",
          "--ignore-submodules=none",
          "--diff-filter=d",
          `${f}^2`,
          f,
          "--",
        ],
        h,
      );
    if (g.stdout.includes("\uFFFD")) return H("path-encoding", "a changed path is not valid UTF-8");
    let y = await gv(e, [...Ehe, "rev-parse", "--show-cdup"], h),
      _ =
        g.code === 0 && y.code === 0
          ? await gv(e, [...Ehe, ...lSt(i), "check-attr", "-z", "--stdin", "filter"], {
              ...h,
              input: g.stdout
                .split("\x00")
                .slice(0, -1)
                .map((A) => `${y.stdout.trim()}${A}\x00`)
                .join(""),
            })
          : { code: 1, stdout: "" };
    if (_.code !== 0)
      return H("check-attr", "git could not say which files use the repository's own filters");
    let k = _.stdout.split("\x00").slice(0, -1),
      R = k.flatMap((A, v) => {
        let T = k[v + 2];
        return v % 3 === 0 && T !== void 0 && o.drivers.has(T) ? [{ path: A, driver: T }] : [];
      });
    if (R.length === 0) return { kind: "created", commit: f, leftOut: [], deletedUnstaged: [] };
    let O = C(R.map(({ driver: A }) => A)).join(", "),
      I = R.slice(0, 3).map(({ path: A }) => A),
      x = R.length - I.length;
    return {
      ...H(
        "stash create",
        `${R.length} ${P(R.length, "file uses", "files use")} a filter from this repository's git config (${od(O)}): ${od(I.join(", "))}${x > 0 ? ` and ${x} more` : ""}. Uploads don't run such filters, so ${P(R.length, "it", "they")} would go up unfiltered.`,
      ),
      said: "own_filter_file",
    };
  }
  return Ei(u, n);
}
function Ei(e, n) {
  let r = O3e(e).trim() === "";
  if (e.exitCode === 1 && r)
    return (
      t(
        `[gitBundle] git stash create exited ${e.code} with no output \u2014 treating as no uncommitted changes`,
      ),
      { kind: "none", leftOut: [] }
    );
  return !n
    ? { kind: "none", leftOut: [] }
    : r
      ? {
          ...H(
            "stash create",
            e.exitCode === void 0
              ? "it was stopped, ran out of time or could not start, and left no message"
              : `it ended with exit status ${e.exitCode} and left no message`,
          ),
          silent: r,
        }
      : H("stash create", e.stderr, e);
}
async function _n(e, n, r, i, o) {
  let u = await xt(n, i, o);
  if (Ae(u))
    return We(
      u,
      "cat-file",
      "the trees holding the entries to restore could not be read back as what their ids name",
    );
  let f = `0 ${"0".repeat(i.length)}`,
    h = await e(
      ["update-index", "-z", "--index-info"],
      { GIT_INDEX_FILE: r },
      o
        .map((_) => {
          let k = u.get(_);
          return `${k === void 0 ? f : `${k.mode.padStart(6, "0")} ${k.id}`}	${_}\x00`;
        })
        .join(""),
    );
  if (h.code !== 0) return H("update-index", h.stderr, h);
  let g = Oa(O3e(h), o);
  if (g.length > 0)
    return {
      step: "refused-name",
      detail: `git refuses a name it was asked to restore: ${g.slice(0, 3).join(", ")}`,
    };
  let y = await OKs(e, r, new Set(o), mr(r));
  if (y === null) return { step: "ls-files", detail: "could not list the index entries" };
  return o.some((_) => {
    let k = y.get(_);
    return (
      (k !== void 0 && !PKs(k)) ||
      k?.id !== u.get(_)?.id ||
      k?.mode !== u.get(_)?.mode.padStart(6, "0")
    );
  })
    ? {
        step: "verify",
        detail: "the entries just restored are not the ones the verified trees hold",
      }
    : null;
}
async function ka(e) {
  let n = Tn("sha256");
  return (
    await sWr(e, (r) => {
      n.update(r);
    }),
    n.digest("hex")
  );
}
function lr({ detail: e, run: n }) {
  return H("read-tree", e, n);
}
async function Ea(e, n, r, i, o, u) {
  let f = await Wt(ce(r, "claude-seed-listings-"));
  try {
    let h = 0,
      g = async (A, v, T) => {
        let z = T.length === 0 ? [] : ["--", ".", ...T.map((K) => `:(exclude,literal)${K}`)];
        for (let K of [["--sparse"], []]) {
          let q = await vt(ce(f, `${A}.${h++}`), iWr, 384);
          try {
            let F = await e(
              ["ls-files", ...K, "-s", "-z", ...z],
              { GIT_GLOB_PATHSPECS: "0", GIT_ICASE_PATHSPECS: "0", ...v },
              void 0,
              void 0,
              q.fd,
            );
            if (F.code === 0) return await ka(q);
            if (F.exitCode !== vn || K.length === 0)
              return { detail: F.stderr || "could not list the index", run: F };
          } finally {
            await q.close();
          }
        }
        return { detail: "could not list the index" };
      },
      y = async (A) => {
        let [v, T] = await Promise.all([
          g("trees", { GIT_INDEX_FILE: n }, []),
          g("index", void 0, A),
        ]);
        if (typeof v !== "string") return v;
        if (typeof T !== "string") return T;
        return v === T ? "agree" : "differ";
      },
      _ = await y([]);
    if (_ !== "differ") return _ === "agree" ? { kind: "agree" } : lr(_);
    let k = await e(
      ["diff-files", "-z", "--name-only", "--diff-filter=AD", "--ignore-submodules=dirty"],
      Zrt,
    );
    if (k.code !== 0) return lr({ detail: k.stderr, run: k });
    let R = k.stdout.split("\x00").filter((A) => A !== ""),
      O = await xt(i, o, R);
    if (Ae(O))
      return We(O, "cat-file", "the index's trees could not be read back as what their ids name");
    let I = R.filter((A) => !O.has(A));
    if (I.length === 0 || I.some((A) => !je(A, u))) return { kind: "differ" };
    let x = await y(I);
    return x === "agree" ? { kind: "agree" } : x === "differ" ? { kind: "differ" } : lr(x);
  } finally {
    await Ct(f, { recursive: !0, force: !0 }).catch(() => {});
  }
}
async function Sa(e, n, r, i, o, u, f) {
  let h = await Wt(ce(o, "claude-seed-ids-"));
  try {
    let g = 0;
    for (let y of [["--sparse"], []]) {
      let _ = await vt(ce(h, `index.${g++}`), iWr, 384);
      try {
        let k = await e(
          ["ls-files", ...y, "-s", "-z"],
          { GIT_INDEX_FILE: n },
          void 0,
          void 0,
          _.fd,
        );
        if (k.code === 0) {
          let R = [],
            O = new Map(),
            I = "";
          if (
            (await sWr(_, (x) => {
              if (f?.aborted) return;
              let A = (I + x.toString("latin1")).split("\x00");
              I = A.pop() ?? "";
              for (let v of A) {
                let T = v.indexOf("\t"),
                  [, z = "", K = ""] = v.slice(0, T).split(" "),
                  q = Buffer.from(v.slice(T + 1), "latin1").toString("utf8");
                if (!je(q, u) || tt(q)) continue;
                if (K === "0" && i(q)) O.set(q, z);
                let F = r.get(z);
                if (F !== void 0 && q !== F) R.push(q);
              }
            }),
            f?.aborted)
          )
            return null;
          return I === "" ? { elsewhere: R, withheldTracked: O } : null;
        }
        if (k.exitCode !== vn) return null;
      } finally {
        await _.close();
      }
    }
    return null;
  } finally {
    await Ct(h, { recursive: !0, force: !0 }).catch(() => {});
  }
}
var pr = "HEAD's commit or its .gitattributes could not be read to be verified",
  Ra = "internal error: no git directory was chosen for this linked worktree, so git was not run";
function bn(e, n, r, i, o = oGe(), { hardenedMaxBuffer: u } = {}) {
  if (n.checkout === "linked" && n.adminDir === void 0 && n.runsInOwnDirectories !== !0)
    return () => Promise.resolve({ stdout: "", stderr: Ra, code: 126 });
  let f = i ?? GEn(n),
    h = o.screenMemo ?? KGs();
  return (g, y, _, k, R) =>
    gv(e, g, {
      hardened: !0,
      layout: n,
      signal: r,
      probes: o,
      env: y,
      input: _,
      ...(k !== void 0 && { encoding: k }),
      ...(R !== void 0 && { stdoutFd: R }),
      ...(f !== void 0 && { reachRoots: f, screenMemo: h }),
      ...(u !== void 0 && { hardenedMaxBuffer: u }),
    });
}
async function xa(e, n) {
  let r = await e(["rev-parse", "-q", "--verify", "HEAD"]);
  if (r.code !== 0)
    return r.exitCode === 1 ? { kind: "none", leftOut: [] } : H("rev-parse", r.stderr, r);
  let i = await e(["rev-parse", "-q", "--verify", `${r.stdout.trim()}^{commit}`]);
  if (i.code !== 0) {
    let T = await e(["cat-file", "-t", r.stdout.trim()]);
    return T.code === 0 && ["tree", "blob"].includes(T.stdout.trim())
      ? H("verify", "HEAD names a tree or blob, not a commit")
      : H("rev-parse", i.stderr || "HEAD is not a commit");
  }
  let o = i.stdout.trim(),
    u = new nr(tr(e, n), o),
    [f, h] = await Promise.all([u.commit(o), e(["write-tree", "--ignore-cache-tree"])]);
  if (Ae(f)) return We(f, "rev-parse", "HEAD could not be read back as the commit its id names");
  if (h.code !== 0) return H("write-tree", h.stderr || h.stdout, h);
  let g = f.tree,
    y = h.stdout.trim(),
    _ = await jt(u, g, y);
  if (Ae(_))
    return We(
      _,
      "cat-file",
      "HEAD's or the index's trees could not be read back as what their ids name",
    );
  let k = _,
    R = await e([
      "--no-optional-locks",
      "diff-files",
      "-z",
      "--no-renames",
      "--ignore-submodules=dirty",
    ]),
    O = R.code === 0 ? Na(R.stdout) : null;
  if (O === null) return H("diff-files", R.stderr, R);
  if ([...O, ...k].some(({ path: T }) => T.includes("\uFFFD")))
    return H("path-encoding", "a changed path is not valid UTF-8");
  let I = await xt(
    u,
    g,
    O.map(({ path: T }) => T),
  );
  if (Ae(I))
    return We(
      I,
      "cat-file",
      "HEAD's trees to the changed files could not be read back as what their ids name",
    );
  let x = "0".repeat(g.length),
    A = new Set(O.map(({ path: T }) => T)),
    v = [
      ...k.filter(({ path: T }) => !A.has(T)),
      ...O.flatMap((T) => {
        let z = I.get(T.path);
        if (T.status === "D")
          return z === void 0 || Ri(T, I)
            ? []
            : [
                {
                  path: T.path,
                  status: "D",
                  oldMode: z.mode.padStart(6, "0"),
                  newMode: "000000",
                  oldId: z.id,
                  newId: x,
                },
              ];
        return [
          {
            path: T.path,
            status: z === void 0 ? "A" : "M",
            oldMode: z === void 0 ? "000000" : z.mode.padStart(6, "0"),
            newMode: T.newMode,
            oldId: z?.id ?? x,
            newId: x,
          },
        ];
      }),
    ];
  return {
    kind: "inspected",
    inspection: {
      base: o,
      baseTree: g,
      iTree: y,
      staged: k,
      working: v,
      reader: u,
      namesWindowsCannotHold: U(O, (T) => Ri(T, I)),
    },
  };
}
function Ri(e, n) {
  return (
    E() === "windows" &&
    e.status === "D" &&
    n.has(e.path) &&
    Uid(e.path) &&
    !e.path.includes("\\") &&
    je(e.path, !0) &&
    !tt(e.path)
  );
}
function Ta({ staged: e, working: n }, r) {
  return C([...e, ...n].map(({ path: o }) => o))
    .sort()
    .flatMap((o) =>
      !je(o, r) ? [{ path: o, why: "forged" }] : tt(o) ? [{ path: o, why: "alias" }] : [],
    );
}
async function va(e, { staged: n, working: r }, i, o, u = () => !1) {
  let f = C([...n, ...r].map(({ path: N }) => N)),
    h = f.filter((N) => !je(N, o)),
    g = f.filter((N) => je(N, o) && tt(N)),
    y = new Set([...h, ...g]),
    _ = ({ path: N }) => !y.has(N) && i(N),
    k = n.filter(_),
    R = new Set(k.map(({ path: N }) => N)),
    O = Hl(Tt, async (N) =>
      !R.has(N.path) && !u(N.path) && (await Hi(e, N, o)) === "unchanged" ? [] : [N],
    ),
    I = (await Promise.all(r.filter(_).map(O))).flat(),
    x = C([...k, ...I].filter(({ status: N }) => N === "A").map(({ path: N }) => N)),
    A = new Set(x),
    v = C(
      [...k, ...I]
        .filter(({ path: N, status: de }) => de !== "D" && !A.has(N))
        .map(({ path: N }) => N),
    ),
    T = new Set([...x, ...v]),
    z = C([...k, ...I].map(({ path: N }) => N).filter((N) => !T.has(N))),
    K = Hl(Tt, async (N) => ((await wr(e, N)) ? [N] : [])),
    q = (await Promise.all(z.map(K))).flat();
  return [
    ...h.map((N) => ({ path: N, why: "forged" })),
    ...g.map((N) => ({ path: N, why: "alias" })),
    ...x.map((N) => ({ path: N, why: "added" })),
    ...v.map((N) => ({ path: N, why: "changed" })),
    ...q.map((N) => ({ path: N, why: "resurrected" })),
  ].sort((N, de) => (N.path < de.path ? -1 : N.path > de.path ? 1 : 0));
}
async function xi(e, n, r, i, o) {
  let u = await jt(e, n, r);
  if (Ae(u)) return u;
  let f = u.filter(({ path: g, status: y }) => y !== "D" && (!je(g, o) || tt(g) || i(g))),
    h = new Map(f.map(({ path: g, status: y }) => [g, y]));
  return C(f.map(({ path: g }) => g))
    .sort()
    .map((g) => ({
      path: g,
      why: !je(g, o) ? "forged" : tt(g) ? "alias" : h.get(g) === "A" ? "added" : "changed",
    }));
}
var Ca =
    /invalid object \d+ [0-9a-f]+ for|could not fetch [0-9a-f]+ from promisor remote|lazy fetching disabled|missing blob/,
  Ba = /needs merge|you need to resolve your current index first|unmerged/i;
function Ia(e) {
  let n = Co(O3e(e).trim());
  return Ca.test(n)
    ? "object_missing"
    : Ba.test(n)
      ? "unmerged"
      : n.includes("index.lock")
        ? "index_locked"
        : void 0;
}
function H(e, n, r) {
  let i = r && Ia(r);
  return { kind: "failed", step: e, detail: Co(n.trim()), ...(i !== void 0 && { said: i }) };
}
function Ti(e) {
  return {
    kind: "refused",
    refused: e.map(({ path: n }) => ({ path: n, why: "same-bytes" })),
    decidedOn: "tree",
  };
}
function Oa(e, n) {
  let r = new Set(
    e.split(`
`),
  );
  return n.filter((i) => r.has(`Ignoring path ${i}`));
}
function We(e, n, r) {
  return e.failed === "tampered"
    ? H("verify", r)
    : e.failed === "malformed"
      ? H("malformed-tree", e.dir ?? "")
      : H(n, r);
}
function ji(e) {
  return e === void 0 || e === ""
    ? "the top of the checkout"
    : `directory '${Xa(e.replace(/[\p{Cc}\p{Cf}']/gu, "?"), 120)}'`;
}
function Na(e) {
  let n = e.split("\x00");
  if (n.pop() !== "" || n.length % 2 !== 0) return null;
  let r = Array.from({ length: n.length / 2 }, (i, o) => {
    let u = pa.exec(n[2 * o]);
    return u
      ? { path: n[2 * o + 1], oldMode: u[1], newMode: u[2], oldId: u[3], newId: u[4], status: u[5] }
      : null;
  });
  return r.every((i) => i !== null) ? r : null;
}
function vi(e, n) {
  return (
    e.kind !== "unreadable" &&
    n.kind === "none" &&
    (e.bytes === null ? n.bytes === null : n.bytes !== null && e.bytes.equals(n.bytes)) &&
    $a(e.stamp, n.stamp)
  );
}
function $a(e, n) {
  return e === null || n === null
    ? e === n
    : e.ino === n.ino && e.size === n.size && e.mtimeMs === n.mtimeMs && e.ctimeMs === n.ctimeMs;
}
function En(e) {
  return {
    size: Number(e.size),
    mtimeMs: Number(e.mtimeNs) / 1e6,
    ctimeMs: Number(e.ctimeNs) / 1e6,
    ino: e.ino,
  };
}
async function ur(e, n = dt) {
  try {
    return await n(e, { bigint: !0 });
  } catch (r) {
    if (b(r) === "ENOENT" || b(r) === "ENOTDIR") return null;
    throw r;
  }
}
var Da = /(?:^|\s|")[-!]?(?:filter|working-tree-encoding|ident)(?:=|\s|$)/,
  Fa = /^[ \t\r]*(?:\[attr\]|")/,
  Pa = 2048;
function La(e) {
  return e
    .split(`
`)
    .some((n) => Buffer.byteLength(n) >= Pa);
}
function Ma(e) {
  return e
    .replace(/^\uFEFF/, "")
    .split(`
`)
    .map((n) => qe(n, "\x00"))
    .filter((n) => !/^[ \t\r]*#/.test(n));
}
async function Ga(e, n) {
  let r = E(),
    [i, o] = await Promise.all([
      dt(ce(n, ".git"), { bigint: !0 }).catch(() => null),
      dt(ce(n, ".GIT"), { bigint: !0 }).catch(() => null),
    ]),
    u = i !== null && o !== null && i.ino === o.ino && i.dev === o.dev,
    f = await e(["config", "--bool", "core.ignorecase"]);
  return {
    caseBlind:
      r === "macos" || r === "windows" || u || (f.code === 0 && f.stdout.trim() === "true"),
    normalizationBlind: r === "macos",
  };
}
async function cr(e, { shouldStampAbove: n = !1, shouldStopAtLink: r = !1 } = {}) {
  let i = ce(e, "info"),
    o = ce(i, "attributes"),
    u = await ja(i, n, r).catch(() => {
      return;
    });
  if (u === void 0) return { kind: "unreadable", bytes: null, stamp: null };
  if (r && u.link) return { kind: "none", bytes: null, stamp: null, dir: u };
  try {
    if (E() === "windows" && !(await dt(o)).isFile())
      return { kind: "unreadable", bytes: null, stamp: null };
    let f = await vt(o, vf());
    try {
      let h = await f.stat({ bigint: !0 });
      if (!h.isFile() || h.size > wa) return { kind: "unreadable", bytes: null, stamp: null };
      let g = En(h),
        y = Number(h.size);
      if (y === 0) return { kind: "none", bytes: Buffer.alloc(0), stamp: g, dir: u };
      let _ = Buffer.alloc(y),
        { bytesRead: k } = await f.read(_, 0, y, 0);
      if (k !== y) return { kind: "unreadable", bytes: null, stamp: null };
      let R = _.toString("utf8"),
        O = Ma(R),
        I = La(R)
          ? "overlong_line"
          : O.some((x) => Fa.test(x))
            ? "macro_or_quoted"
            : O.some((x) => Da.test(x))
              ? "rule"
              : void 0;
      return I === void 0
        ? { kind: "none", bytes: _, stamp: g, dir: u }
        : { kind: "touches", by: I, bytes: _, stamp: g, dir: u };
    } finally {
      await f.close();
    }
  } catch (f) {
    return b(f) === "ENOENT" || b(f) === "ENOTDIR"
      ? { kind: "none", bytes: null, stamp: null, dir: u }
      : { kind: "unreadable", bytes: null, stamp: null };
  }
}
async function ja(e, n, r) {
  let i = await ur(e),
    o = n && i === null ? await ur(mr(e)) : null,
    u = !i?.isSymbolicLink() ? i : r ? null : await ur(e, fa),
    f = E() === "windows" && i?.isDirectory() === !0 ? await v0(e) : null,
    h = f !== null && f.kind !== "directory" && !(f.kind === "error" && f.code === "EISDIR");
  return {
    node: i && En(i),
    link: (i?.isSymbolicLink() ?? !1) || h,
    target: u && En(u),
    ...(o && { above: En(o) }),
  };
}
async function Ha(e, n) {
  if (!ma(n.objectsDir) || /[\r\n]/.test(n.objectsDir) || /^["#]/.test(n.objectsDir))
    return "the objects directory cannot be named in an alternates file";
  let r = { flag: aWr, mode: 384 };
  return (
    await wi(ce(e, "objects", "info"), { recursive: !0, mode: 448 }),
    await Promise.all([
      wi(ce(e, "refs"), { mode: 448 }),
      ar(
        ce(e, "HEAD"),
        `ref: refs/heads/attributes-view
`,
        r,
      ),
      ar(
        ce(e, "config"),
        [
          "[core]",
          `	repositoryformatversion = ${n.objectFormat === "sha256" ? 1 : 0}`,
          `	ignorecase = ${n.caseBlind}`,
          ...(n.objectFormat === "sha256" ? ["[extensions]", "\tobjectformat = sha256"] : []),
          "",
        ].join(`
`),
        r,
      ),
      ar(
        ce(e, "objects", "info", "alternates"),
        `${n.objectsDir}
`,
        r,
      ),
    ]),
    null
  );
}
async function Ua(e, n, r) {
  let i = r.filter((h) => h.kind === "symlink"),
    o = [],
    u = new Map();
  for (let h of i) {
    let g = h.target.toString("utf8");
    if (!Buffer.from(g, "utf8").equals(h.target))
      return H("path-encoding", `${h.path}: link target is not valid UTF-8`);
    let y = await e(["hash-object", "-w", "--stdin"], void 0, g);
    if (y.code !== 0) return H("hash-object", y.stderr, y);
    o.push(`${zt} ${y.stdout.trim()}	${h.path}`), u.set(h.path, y.stdout.trim().toLowerCase());
  }
  if (o.length === 0) return { kind: "laid", ids: u };
  let f = await e(
    ["update-index", "-z", "--index-info"],
    { GIT_INDEX_FILE: n },
    o.map((h) => `${h}\x00`).join(""),
  );
  return f.code === 0 ? { kind: "laid", ids: u } : H("update-index", f.stderr, f);
}
async function Wa(e, n, r, i) {
  let o = await r(["--ignore-skip-worktree-entries"], n);
  if ((o.exitCode === vn ? await r([], n) : o).code !== 0) return null;
  let f = new Set(i),
    h = new Map(),
    g = await vt(`${n}.listing`, iWr, 384);
  try {
    if ((await e(["ls-files", "-s", "-z"], { GIT_INDEX_FILE: n }, void 0, void 0, g.fd)).code !== 0)
      return null;
    let _ = "";
    await sWr(g, (k) => {
      let R = (_ + k.toString("latin1")).split("\x00");
      _ = R.pop() ?? "";
      for (let O of R) {
        let I = O.indexOf("\t"),
          [x, A, v] = I === -1 ? [] : O.slice(0, I).split(" "),
          T = Buffer.from(O.slice(I + 1), "latin1").toString("utf8");
        if (x !== void 0 && A !== void 0 && v === "0" && f.has(T))
          h.set(T, { mode: x, id: A.toLowerCase() });
      }
    });
  } finally {
    await g.close().catch(() => {}), await Ct(`${n}.listing`, { force: !0 }).catch(() => {});
  }
  return i.every((y) => h.has(y)) ? h : null;
}
async function wr(e, n) {
  if (n.includes("\uFFFD") || (await nt(e, n)) !== "clear") return !0;
  try {
    return !(await dt(ce(e, n))).isDirectory();
  } catch (r) {
    let i = b(r);
    return i !== "ENOENT" && i !== "ENOTDIR";
  }
}
async function Hi(
  e,
  { path: n, status: r, oldMode: i, newMode: o, oldId: u, newId: f },
  h,
  g = hr,
  y,
) {
  if (r !== "M" || i !== o || !Li.test(f) || u.length !== 40 || n.includes("\uFFFD"))
    return "changed";
  if ((await nt(e, n)) !== "clear") return "changed";
  try {
    let _ = await cn(e, n, h);
    if (_.kind === "symlink")
      return o === zt &&
        (_i(_.target) === u ||
          (E() === "windows" && _i(await ga(ce(e, n), { encoding: "buffer" })) === u))
        ? "unchanged"
        : "changed";
    if (_.kind !== "file") return _.kind === "refused" ? "open_refused" : "changed";
    let { handle: k, size: R } = _;
    try {
      if (!Pi.includes(o) || R > g) return "changed";
      let O = await k.stat({ bigint: !0 }),
        I = Tn("sha1").update(`blob ${R}\x00`),
        x = Buffer.allocUnsafe(Math.min(R, 1048576)),
        A = 0;
      while (A < R) {
        if (y?.aborted) return "changed";
        let { bytesRead: T } = await k.read(x, 0, Math.min(x.length, R - A), A);
        if (T === 0) return "changed";
        I.update(x.subarray(0, T)), (A += T);
      }
      if (I.digest("hex") !== u) return "changed";
      let v = await k.stat({ bigint: !0 });
      return O.size === BigInt(R) &&
        v.size === O.size &&
        v.mtimeNs === O.mtimeNs &&
        v.ctimeNs === O.ctimeNs &&
        v.nlink === 1n
        ? "unchanged"
        : "changed";
    } finally {
      await k.close();
    }
  } catch {
    return "changed";
  }
}
var za = /^ccr-seed-([0-9]+)-[0-9a-f]{12}\.index(?:\.lock)?$/,
  kn =
    /env|netrc|npmrc|yarnrc|pypirc|pgpass|\.cnf|terraform|tfvars|tfstate|boto|s3cfg|credential|gitconfig|mcp|claude|config|bash|profile|zsh|zlog|fish|history|consolehost|\.(?:pem|key|p12|pfx|keystore|jks|kdbx|ovpn|vars|ssh|aws|azure|gnupg|kube|docker|git)|_(?:rsa|dsa|ecdsa|ed25519)|secret|settings|gradle\.properties|device-keys|service.?account|deploy_key|htpasswd|htdigest|vault[-_](?:token|pass)|dockercfg|msmtprc|fetchmailrc|sentryclirc|clasprc|transifexrc|databrickscfg|remote-sync|wakatime/i,
  Ui = `[${mKs.replace(/[\\\]^-]/g, "\\$&")}]|_${Gla}_`,
  Ka = C(mXt.map(([e]) => e)),
  Ci = new RegExp(
    `(?:^|/)(?:(?:${Ui})[^/]*)?(?:\\.(?:ssh|aws|azure|gnupg|kube|docker|config|cargo|gem|m2|gradle|claude)|documents|appdata|library|(?:${Ka.join("|")})(?![a-z0-9-]))|\\.git`,
    "i",
  ),
  Ai = mKs.replace(/[\\\]^-]/g, "\\$&"),
  fr = new RegExp(`(?:[${Ai}][^/${Ai}]*){4}|${U1o}`, "i"),
  Ya = new RegExp(`(?:^|/)[^/]{${Xq + 1}}`);
function qa() {
  let e = new Map(),
    n = new Map(),
    r = new Map();
  return (i) => {
    if (!ORo(i) || i.includes("\\") || (i.includes(":") && E() === "windows")) return Ex(i);
    let o = Ja.test(i)
        ? i
        : i
            .replaceAll("\u0131", "i")
            .replaceAll("\u017F", "s")
            .replaceAll("\u212A", "k")
            .replace(Va, ""),
      u = o.lastIndexOf("/"),
      f = u === -1 ? "" : o.slice(0, u),
      h = i.lastIndexOf("/"),
      g = h === -1 ? "" : i.slice(0, h),
      y = e.get(g);
    if (y === void 0) {
      let O = u !== -1 && gr(g, f),
        I = O ? f.split("/") : [],
        x = O
          ? g.split("/").map((A, v) => {
              let T = I[v];
              if (T !== void 0 && !gr(A, T)) return "passed";
              let z =
                n.get(A) ??
                ((T !== void 0 && !Bi(A, T)) || !Ex(`${A}/.bak`)
                  ? "passed"
                  : Ex(`${A}/x`)
                    ? "withheld"
                    : "asked");
              return (n.set(A, z), z);
            })
          : [];
      (y = x.includes("withheld")
        ? "withheld"
        : x.includes("asked") || (u !== -1 && (Ci.test(f) || Sn(Ci, g)))
          ? "asked"
          : "passed"),
        e.set(g, y);
    }
    if (y !== "passed") return y === "withheld" || Ex(i);
    let _ = o.slice(u + 1),
      k = i.slice(h + 1);
    if (u !== -1 && (Ii.test(_) || Ii.test(k)) && (kn.test(f) || Sn(kn, g))) return Ex(i);
    if (!kn.test(_) && !Bi(k, _) && !Sn(kn, k)) return !1;
    let R = r.get(k);
    if (R === void 0) (R = Ex(k)), r.set(k, R);
    return R;
  };
}
function Sn(e, n) {
  return (
    n.includes(":") &&
    n
      .split("/")
      .filter((r) => r.includes(":"))
      .some((r) => {
        let i = Cbe(r);
        return IAn(r).some((o) => i.some((u) => e.test(o(u))));
      })
  );
}
function gr(e, n) {
  return (e.length > Xq && Ya.test(e)) || fr.test(e) || (n !== e && fr.test(n)) || Sn(fr, e);
}
function Bi(e, n) {
  return (
    gr(e, n) && (e.length > Xq || Cbe(e).length > 1 || IAn(e).some((r) => Cbe(r(e)).length > 1))
  );
}
var Va = /[^\x20-\x7e]/gu,
  Ja = /^[\x20-\x7e]*$/,
  Ii = new RegExp(`^(?:${Ui})`, "i");
async function Oi(e, n) {
  let r;
  try {
    r = await vt(e, vf());
  } catch (i) {
    let o = b(i);
    return o === "ELOOP" || o === "ENOENT" || o === "ENOTDIR"
      ? {
          kind: "tamper",
          detail: `something other than the scratch index this build wrote stands at its name (${o})`,
        }
      : { kind: "disk", detail: `the scratch index could not be opened (${o ?? "an error"})` };
  }
  try {
    let i = await r.stat();
    if (!i.isFile() || i.nlink !== 1)
      return {
        kind: "tamper",
        detail: "something other than the scratch index this build wrote stands at its name",
      };
    let o = await vt(n, aWr, 384);
    try {
      let u = Buffer.allocUnsafe(1048576);
      for (let f = 0; f < i.size; ) {
        let { bytesRead: h } = await r.read(u, 0, Math.min(u.length, i.size - f), f);
        if (h === 0)
          return { kind: "tamper", detail: "the scratch index changed while it was carried off" };
        await o.write(u, 0, h), (f += h);
      }
      await o.utimes(i.atime, i.mtime);
    } finally {
      await o.close().catch(() => {});
    }
    return null;
  } catch (i) {
    return { kind: "disk", detail: `the scratch index could not be carried off (${b(i) ?? d(i)})` };
  } finally {
    await r.close().catch(() => {});
  }
}
var Wi = 600000,
  Za = /^claude-seed-index-([0-9]+)-/;
async function Qa(e) {
  for (let n = 0; ; n++)
    try {
      return (await Rn(e), null);
    } catch (r) {
      let i = b(r);
      if (i === "ENOENT") return null;
      if (n >= 3 || (i !== "EBUSY" && i !== "EPERM" && i !== "EACCES")) return i ?? d(r);
      await G(50);
    }
}
async function ed(e) {
  try {
    await Promise.all(
      (await Fi(e)).map(async (n) => {
        let r = Za.exec(n)?.[1];
        if (r === void 0) return;
        let i = ce(e, n),
          o = await dt(i);
        if (o.isDirectory() && Date.now() - o.mtimeMs > Wi && !zi(Number(r)))
          await Ct(i, { recursive: !0, force: !0 });
      }),
    );
  } catch {}
}
async function td(e) {
  try {
    await Promise.all(
      (await Fi(e)).map(async (n) => {
        let r = za.exec(n)?.[1];
        if (r === void 0) return;
        let i = ce(e, n);
        if (Date.now() - (await dt(i)).mtimeMs > Wi && !zi(Number(r))) await Ct(i, { force: !0 });
      }),
    );
  } catch {}
}
function zi(e) {
  try {
    return (process.kill(e, 0), !0);
  } catch (n) {
    return b(n) === "EPERM";
  }
}
async function Ni(e, n) {
  return (await nd(e, n)).notDirectories;
}
async function nd(e, n) {
  let r = Hl(Tt, async (o) => ((await nt(e, o)) === "clear" ? rd(ce(e, o)) : "other")),
    i = await Promise.all(n.map(r));
  return {
    notDirectories: n.filter((o, u) => i[u] !== "directory"),
    special: n.filter((o, u) => i[u] === "special"),
  };
}
async function rd(e) {
  try {
    let n = await dt(e);
    return n.isDirectory() ? "directory" : n.isFile() || n.isSymbolicLink() ? "other" : "special";
  } catch {
    return "other";
  }
}
async function id(e, n) {
  let [r, i] = await Promise.all([
      e(["symbolic-ref", "-q", "HEAD"]),
      e(["rev-list", "--max-count=1", "--format=%h %s", n, "--"]),
    ]),
    o = r.code === 0 ? r.stdout.trim().replace(/^refs\/heads\//, "") : "(no branch)",
    u =
      i.code === 0
        ? (i.stdout
            .trim()
            .split(`
`)
            .at(-1) ?? "")
        : "";
  return `${o}: ${u}`;
}
async function sd(e, n, r, i, o) {
  let u = e.entries
    .filter((v) => (v.kind === "changed" || v.kind === "absent") && n.has(v.path))
    .map(({ path: v }) => v);
  if (u.length === 0) return e;
  let f = new Set(e.entries.flatMap((v) => (v.kind === "absent" && n.has(v.path) ? [v.path] : []))),
    h = Lt(u),
    g = [...u, ...h.filter((v) => n.has(v))],
    y = new Set(e.entries.flatMap((v) => (v.kind === "changed" ? [v.path] : []))),
    _ = await Promise.all(h.map((v) => Di(ce(i, v))));
  await Promise.all(h.map((v) => Rn(ce(i, v)).catch(() => {})));
  let k = await o(g);
  if ("refused" in k) return k;
  let R = await Promise.all(h.map((v) => Di(ce(i, v)))),
    O = new Set(k.copies.flatMap((v) => (v.kind === "file" ? [v.path] : []))),
    I = h.find((v, T) => (y.has(v) ? !O.has(v) : _[T] === null || _[T] !== R[T]));
  if (I !== void 0)
    return { refused: `${I}: changed while it was being read`, tooLarge: !1, momentary: !0 };
  let x = new Set([...u, ...h]),
    A = new Set(u);
  return {
    entries: [
      ...e.entries.filter((v) => !x.has(v.path)),
      ...k.entries
        .filter((v) => x.has(v.path))
        .map((v) =>
          v.kind === "absent" && A.has(v.path) && (!f.has(v.path) || r.has(v.path))
            ? { kind: "changed", path: v.path }
            : v,
        ),
    ],
    copies: [...e.copies.filter((v) => !x.has(v.path)), ...k.copies],
  };
}
async function $i(e, n, r, i) {
  return i.length === 0
    ? { code: 0, stderr: "" }
    : e(
        ["update-index", "-z", "--index-info"],
        n,
        i.map((o) => `0 ${"0".repeat(r.length)}	${o}\x00`).join(""),
      );
}
async function Ut(e, n, r) {
  let i = await Promise.all(
    rWr(r).map((h) =>
      e(["-c", "core.precomposeUnicode=false", "ls-files", "-z", "-v", "--", ...h], {
        ...Zrt,
        ...n,
      }),
    ),
  );
  if (i.some((h) => h.code !== 0)) return null;
  let o = i
      .flatMap((h) => h.stdout.split("\x00"))
      .flatMap((h) => (h.length > 2 ? [{ tag: h.charAt(0), path: h.slice(2) }] : [])),
    u = new Set(o.flatMap(({ tag: h, path: g }) => (h === "S" || h === "s" ? [g] : []))),
    f = new Set(o.map(({ path: h }) => h));
  return {
    skipWorktree: u,
    unseen: new Set([
      ...u,
      ...o.flatMap(({ tag: h, path: g }) => (h !== h.toUpperCase() ? [g] : [])),
    ]),
    absent: new Set(r.filter((h) => !f.has(h))),
  };
}
async function Di(e) {
  try {
    return Tn("sha1")
      .update(await ha(e))
      .digest("hex");
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? "absent" : null;
  }
}
var ud = 104857600,
  cd = 3600,
  fd = 10,
  yo = 120,
  qt = 300,
  hd = 180000,
  _o =
    "This partial clone does not hold every file of its working tree locally (a sparse checkout, or blobs never downloaded), so it cannot be uploaded without fetching from its remote, which the upload does not do \u2014 a full clone, made without --filter, would upload. If no file is missing from the working tree, the index names an object that this repository has lost: `git fsck --name-objects` prints it as \u201Cmissing blob <id> (:<path>)\u201D, and `git rm --cached <path>` then `git add <path>` stores it again",
  yr = 32,
  gd = ["rev-parse", "cat-file", "diff-files"];
function Er() {
  return S("tengu_ccr_bundle_max_bytes", null) ?? ud;
}
var Dn = { ...H0t, ...MXn },
  bo = 64,
  md = 65536,
  pd = (bo + 1) * 65;
async function wd(e) {
  try {
    if (!(await At(e)).isFile()) return null;
    let n = await ad(e, vf());
    try {
      let r = await n.stat();
      if (!r.isFile() || r.size > pd) return null;
      let i = Buffer.allocUnsafe(r.size),
        { bytesRead: o } = await n.read(i, 0, r.size, 0);
      if (o !== r.size) return null;
      let u = i
        .toString("utf8")
        .split(/\r?\n/)
        .filter((f) => f !== "");
      return u.length > bo || u.some((f) => !/^[0-9a-f]{40,64}$/.test(f)) ? null : u;
    } finally {
      await n.close();
    }
  } catch {
    return null;
  }
}
var yd = (e) =>
    qe(
      e,
      `

`,
    )
      .split(`
`)
      .some((n) => n.startsWith("parent ")),
  _d = {
    complete: "HEAD's history is complete \u2014 bundling it as usual, without the widest tier",
    cut: "HEAD's history crosses the boundary \u2014 bundling a snapshot of the working tree, without history",
    unborn:
      "HEAD is unborn and no local branch or tag is cut \u2014 trying the widest tier (branches and tags), the only one that can carry it",
    unborn_cut: "HEAD is unborn and a local branch or tag is cut \u2014 nothing can be bundled",
  };
async function bd(e, n, r = null, i = oGe()) {
  let o = ["rev-parse", "--is-shallow-repository", "--git-path", "shallow"],
    u = r
      ? await gv(e, o, { hardened: !0, layout: r.layout, signal: n, probes: i })
      : await xXn([...zn, ...Ehe, ...o], { cwd: e, abortSignal: n, ...jGs() }),
    [f, h] = u.stdout.split(/\r?\n/);
  if (u.code !== 0 || f !== "true") return "not_shallow";
  let g = (O) =>
      r
        ? gv(e, O, { hardened: !0, layout: r.layout, signal: n, probes: i, env: Dn })
        : xXn([...zn, ...Ehe, ...O], { cwd: e, ...jGs(Dn), abortSignal: n, maxBuffer: md }),
    _ = (await g(["rev-parse", "--verify", "--quiet", "HEAD^{commit}"])).exitCode === 1,
    k = _ ? "unborn_cut" : "cut",
    R = await wd(wo(e, h ?? lt(".git", "shallow")));
  if (R === null) return k;
  for (let O of R) {
    if (_) {
      let x = await g([
        "for-each-ref",
        "--count=1",
        "--format=%(refname)",
        `--contains=${O}`,
        "refs/heads/",
        "refs/tags/",
      ]);
      if (x.exitCode === 0 && x.stdout.trim() === "") continue;
    } else {
      let x = await g(["merge-base", "--is-ancestor", O, "HEAD"]);
      if (x.exitCode === 1) continue;
      if (x.exitCode !== 0) return k;
    }
    let I = await g(["cat-file", "commit", O]);
    if (I.exitCode !== 0 || yd(I.stdout)) return k;
  }
  return _ ? "unborn" : "complete";
}
var qi = 5000,
  Tr = 100,
  vr = 5000000;
async function ko(e, n, r, i, o, u) {
  let f = await gv(e, ["count-objects", "-v"], {
      hardened: n,
      layout: r,
      signal: i,
      probes: u,
      ...(r?.borrowedObjects !== void 0 && { env: { GIT_OBJECT_DIRECTORY: r.borrowedObjects } }),
    }),
    { sizeBytes: h, inPackCount: g } = Eo(f);
  if (h === null || o === null || h <= o || h > Tr * o || (g !== null && g > vr))
    return { sizeBytes: h, inPackCount: g };
  let y = await gv(e, ["config", "-z", "--list"], { hardened: n, layout: r, signal: i, probes: u });
  if (y.code !== 0 || Ir(y.stdout)) return { sizeBytes: h, inPackCount: g };
  let _ = i === void 0 ? AbortSignal.timeout(qi) : AbortSignal.any([i, AbortSignal.timeout(qi)]),
    k = await gv(e, ["rev-list", "--disk-usage", "--objects", "--missing=allow-any", "--all"], {
      hardened: n,
      layout: r,
      signal: _,
      probes: u,
      ...(!n && { env: { GIT_NO_LAZY_FETCH: "1" } }),
    }),
    R = k.code === 0 && /^\d+\s*$/.test(k.stdout) ? Number(k.stdout.trim()) : null;
  if (R !== null && R < h)
    t(
      `[gitBundle] packs hold ${h} bytes but only ${R} are reachable: sizing the tiers by the reachable figure`,
    );
  return { sizeBytes: R !== null && R < h ? R : h, inPackCount: g };
}
function Eo({ code: e, stdout: n }) {
  if (e !== 0) return { sizeBytes: null, inPackCount: null };
  let r = n.match(/^size-pack:\s*(\d+)/m),
    i = n.match(/^in-pack:\s*(\d+)/m);
  return { sizeBytes: r ? Number(r[1]) * 1024 : null, inPackCount: i ? Number(i[1]) : null };
}
async function DUi(e) {
  let n = e?.gitRoot ?? lo(fe());
  if (!n) return { tooLarge: !1, sizeBytes: null, inPackCount: null };
  let { sizeBytes: r, inPackCount: i } =
    e === void 0
      ? await ko(n, !1, void 0, void 0, null, oGe())
      : Eo(
          await ujt(e.spawn([...zn, "count-objects", "-v"]), {
            abortSignal: e.signal,
            preserveOutputOnError: !1,
            stdin: "ignore",
          }),
        );
  if (r === null) return { tooLarge: !1, sizeBytes: null, inPackCount: i };
  let o = Er();
  return {
    tooLarge: r > 3 * o && (r > Tr * o || (i !== null && i > vr)),
    sizeBytes: r,
    inPackCount: i,
  };
}
async function So(e, n, r) {
  let { hardened: i, layout: o, signal: u, probes: f } = r,
    h = [r.seedRefs.stash, r.seedRefs.root],
    g = r.hasStash ? [r.seedRefs.stash] : [],
    y = ["--glob=refs/heads/*", "--glob=refs/tags/*", ...(r.headResolves ? ["HEAD"] : [])],
    _ = async (oe, V) => {
      let pe = o === void 0 ? void 0 : await Yd(e, o, h, u, f);
      if (pe === null) return { ok: !1, ...pt() };
      let Re = await Vi(e, n, [...V, ...g], {
        onStdout: r.onStdout,
        hardened: i,
        layout: o,
        signal: u,
        probes: f,
        ...(!i && { env: Dn }),
      });
      if (Re === null) return Ji;
      if (o && !(await iSt(o, h))) return { ok: !1, ...pt() };
      if (Re.code !== 0) {
        if (!i && !u?.aborted) {
          let _e = await gv(e, ["config", "-z", "--list"], {
            hardened: i,
            layout: o,
            signal: u,
            probes: f,
          });
          if (_e.code === 0 && Ir(_e.stdout))
            return (
              t(
                `[gitBundle] partial clone: git bundle create ${V.join(" ")} failed (${Re.code}), bundling a snapshot of the working tree instead: ${wt(Re.stderr, i)}`,
              ),
              {
                ...(await So(e, n, { ...r, forceScope: "squashed", partialClone: !0 })),
                promisorFallback: !0,
              }
            );
        }
        return Bn(`git bundle create ${i ? wt(V.join(" "), !0) : V.join(" ")}`, Re, i);
      }
      let { size: ye } = await Yi(n);
      if (ye <= r.maxBytes) {
        let _e = r.hasStash
          ? await Zi(e, n, r.relabelledPath, new Map([[r.seedRefs.stash, YKn]]), {
              hardened: i,
              layout: o,
              signal: u,
              probes: f,
            })
          : null;
        if (_e !== null && !_e.ok) return Qi(_e.error);
        let Ne = _e === null ? n : r.relabelledPath,
          $e = i
            ? await ao(e, Ne, [...V, ...(r.hasStash ? [YKn] : [])], {
                layout: o,
                signal: u,
                probes: f,
                expected: r.stashCommit === void 0 ? {} : { [YKn]: r.stashCommit },
                shown: pe,
              })
            : r.bindJudgedStash === !0 && r.hasStash && r.stashCommit !== void 0
              ? await so(e, Ne, YKn, r.stashCommit, u)
              : Rr;
        if (o && !(await iSt(o, h))) return { ok: !1, ...pt() };
        return uo($e, i) ?? { ok: !0, path: Ne, size: _e === null ? ye : _e.sizeBytes, scope: oe };
      }
      return (
        t(
          `[gitBundle] ${oe} bundle is ${(ye / 1024 / 1024).toFixed(1)}MB (> ${(r.maxBytes / 1024 / 1024).toFixed(0)}MB cap), trying the next tier`,
        ),
        null
      );
    },
    { sizeBytes: k, inPackCount: R } = await ko(
      e,
      i,
      o,
      u,
      r.forceScope === void 0 ? r.maxBytes : null,
      f,
    ),
    O = r.forceScope === "squashed",
    I = k !== null && k > r.maxBytes,
    x = O || r.skipAllRefs || I,
    A = k !== null && k > 3 * r.maxBytes,
    v = O || A,
    T = A && ((k !== null && k > Tr * r.maxBytes) || (R !== null && R > vr));
  if (O) t("[gitBundle] forceScope=squashed \u2014 skipping the all-branches and HEAD tiers");
  else if (I)
    t(
      r.currentBranchOnly
        ? `[gitBundle] size-pack ${(k / 1024 / 1024).toFixed(0)}MB vs ${(r.maxBytes / 1024 / 1024).toFixed(0)}MB cap; ${v ? "skipping the branch tier" : "trying the branch tier"}${T ? ", skipping squashed" : ""}`
        : `[gitBundle] size-pack ${(k / 1024 / 1024).toFixed(0)}MB > ${(r.maxBytes / 1024 / 1024).toFixed(0)}MB cap; skipping all-branches${v ? " and HEAD" : ""}${T ? " and squashed" : ""}`,
    );
  if (r.currentBranchOnly) {
    let oe = await gv(e, ["rev-parse", "--verify", "--quiet", "--symbolic-full-name", "HEAD"], {
      hardened: i,
      layout: o,
      signal: u,
      probes: f,
    });
    if (oe.exitCode === 1)
      return { ok: !1, error: "The current branch has no commits yet", failReason: "empty_repo" };
    if (oe.code !== 0) return Bn("git rev-parse HEAD", oe, i);
    if (!v) {
      let V = oe.stdout.trim(),
        pe =
          V === "HEAD" || V.startsWith("-")
            ? await _("head", ["HEAD"])
            : await _("current_branch", [V, "HEAD"]);
      if (pe !== null) return pe;
    }
  } else {
    if (!x) {
      let oe = await _("all", y);
      if (oe !== null) return oe;
    }
    if (!v) {
      let oe = await _("head", ["HEAD"]);
      if (oe !== null) return oe;
    }
  }
  if (T)
    return {
      ok: !1,
      error: `This repository is too large to upload: its git history is ${In(k)}, and an upload can be at most ${In(r.maxBytes)}`,
      failReason: "too_large",
      sizeBytes: k ?? void 0,
    };
  let z = i && !r.hasStash ? await Kd(e, o, h, u, f) : void 0;
  if (z === null) return { ok: !1, ...pt() };
  if (i && !r.hasStash && z === void 0)
    return {
      ok: !1,
      error: "git rev-parse HEAD^{tree} failed: HEAD names no commit",
      failReason: "git_error",
    };
  let K = { ...Dn, GIT_NO_LAZY_FETCH: "1" },
    q = { ...(i ? {} : K), ...xn },
    F = r.hasStash ? `${r.stashCommit ?? r.seedRefs.stash}^{tree}` : (z ?? "HEAD^{tree}"),
    N = [];
  if (r.baseRef) {
    let [oe, V] = await Promise.all(
      [F, `${r.baseRef}^{tree}`].map((Re) =>
        gv(e, [...(i ? [] : n7t), "rev-parse", Re], {
          hardened: i,
          layout: o,
          signal: u,
          probes: f,
          ...(!i && { env: K }),
        }),
      ),
    );
    if (oe?.code === 0 && oe.stdout.trim() === V?.stdout.trim())
      return {
        ok: !1,
        error:
          r.leftOutCount > 0
            ? `It doesn't look like you have any new commits or changes to review: the only uncommitted changes here are to ${r.leftOutCount} ${P(r.leftOutCount, "file")} that ${P(r.leftOutCount, "stays", "stay")} on this machine (named like credentials or keys, ${r.withheldByRules ? "covered by a Read rule or a sandbox read-deny setting of yours, linked from your Claude Code configuration, " : ""}hard-linked to another file, kept by a git filter such as LFS, or still being written while read) and ${P(r.leftOutCount, "is", "are")} not uploaded. Stage or commit any other work first.`
            : "It doesn't look like you have any new commits or changes to review. Stage or commit them first?",
        failReason: "no_changes",
      };
    let pe = await gv(
      e,
      [...(i ? [] : n7t), "commit-tree", `${r.baseRef}^{tree}`, "-m", "seed-base"],
      { hardened: i, layout: o, signal: u, probes: f, env: q },
    );
    if (pe.code === 0) N = ["-p", pe.stdout.trim()];
    else
      t(
        `[gitBundle] baseRef commit-tree failed (${pe.code}), squashing without parent: ${wt(pe.stderr, i)}`,
      );
  }
  let de = await gv(e, [...(i ? [] : n7t), "commit-tree", F, ...N, "-m", "seed"], {
    hardened: i,
    layout: o,
    signal: u,
    probes: f,
    env: q,
  });
  if (de.code !== 0) return Bn("git commit-tree", de, i);
  let Te = de.stdout.trim();
  if (o && !(await iSt(o, h))) return { ok: !1, ...pt() };
  let Z = await Nn(e, [r.seedRefs.root, Te], {
    hardened: i,
    layout: o,
    probes: f,
    ...(i && { signal: u }),
  });
  if (i && u?.aborted) return { ok: !1, error: "Bundle upload aborted", failReason: "git_error" };
  if (Z.code !== 0)
    return { ok: !1, ...Oo(Z.stderr, o?.adminDir), heldSeedRef: { exitCode: Z.code } };
  let he = await Vi(e, n, [r.seedRefs.root], {
    onStdout: r.onStdout,
    hardened: i,
    layout: o,
    signal: u,
    probes: f,
    ...(!i && { env: K }),
  });
  if (he === null) return Ji;
  if (o && !(await iSt(o, h))) return { ok: !1, ...pt() };
  if (he.code !== 0)
    return {
      ok: !1,
      ...(r.partialClone
        ? { error: _o, failReason: "git_error" }
        : Bn("git bundle create for the squashed root", he, i)),
    };
  let { size: Se } = await Yi(n);
  if (Se <= r.maxBytes) {
    let oe = await Zi(e, n, r.relabelledPath, new Map([[r.seedRefs.root, XKn]]), {
      hardened: i,
      layout: o,
      signal: u,
      probes: f,
    });
    if (!oe.ok) return Qi(oe.error);
    let V = i
      ? await ao(e, r.relabelledPath, [XKn], {
          layout: o,
          signal: u,
          probes: f,
          expected: { [XKn]: Te },
          shown: new Map(),
        })
      : r.bindJudgedStash === !0
        ? await so(e, r.relabelledPath, XKn, Te, u)
        : Rr;
    if (o && !(await iSt(o, h))) return { ok: !1, ...pt() };
    return uo(V, i) ?? { ok: !0, path: r.relabelledPath, size: oe.sizeBytes, scope: "squashed" };
  }
  return {
    ok: !1,
    error: `This repository is too large to upload: even without its history it is ${In(Se)}, and an upload can be at most ${In(r.maxBytes)}`,
    failReason: "too_large",
    sizeBytes: Se,
  };
}
async function Vi(e, n, r, { onStdout: i, ...o }) {
  let u = [...(o.hardened ? [] : Ehe), "bundle", "create"],
    f = [...r, "--"];
  if (!i) return gv(e, [...u, n, ...f], o);
  return (
    await On(n).catch(() => {}),
    (await Vr(n, (g) => gv(e, [...u, "-", ...f], { ...o, stdoutFd: g, env: kd })))?.result ?? null
  );
}
var kd = Hs(YEn, (e, n) => n.startsWith("GIT_TRACE2")),
  Ji = {
    ok: !1,
    error:
      "Could not create the bundle file in the temporary directory. Retry; if it keeps failing, check that the directory has room and that nothing else is writing there.",
    failReason: "git_error",
  };
async function Zi(e, n, r, i, o) {
  let u = await fbl(n, r, i, o.signal);
  if (!u.ok) return u;
  let f = await gv(e, ["bundle", "list-heads", r], o);
  return f.code === 0
    ? u
    : { ok: !1, error: `git bundle list-heads exited ${f.code}: ${wt(f.stderr, o.hardened)}` };
}
function Qi(e) {
  return {
    ok: !1,
    error: `Could not prepare the upload of this working tree (${e}). Retry; if it keeps failing, check that the temporary directory has room for a second copy of the bundle and that nothing else is writing to this checkout.`,
    failReason: "git_error",
  };
}
function Cr(e) {
  return e.detail === "git_file" && e.gitDir === "";
}
function Ro(e) {
  return e.misplaced === "linked_worktree" || To[e.misplaced] !== void 0 || Cr(e);
}
async function Ed(e, n, r, i) {
  let o = (R, O = n) => ({ handedBack: !1, refusedAs: O, notThePreviousWay: R });
  if (r !== null) return o(r);
  let u = (R) => {
    let O = R === null ? null : VGs(R),
      I =
        i ??
        (R === null || O === null
          ? null
          : `${Ar(O, R)} and this checkout\u2019s git directory (${ke(R)}) is inside it, so a Claude Code session started there can write that directory\u2019s configuration${n.misplaced === "git_file" ? " \u2014 start from an ordinary clone instead" : ""}`);
    return I === null ? { handedBack: !0 } : { ...o(I), belowHomeCheckout: !0 };
  };
  if (Cr(n)) {
    let R = await Io(e);
    return o(
      R === "link"
        ? "its .git entry is a symbolic link, which this checkout\u2019s own session can re-point and nothing pins in place, so where it leads when that capture runs cannot be bound to this tree \u2014 start from an ordinary clone instead"
        : R === "second_name"
          ? "its .git pointer file has a second name (a hard link), so what it names cannot be trusted between this read and git\u2019s \u2014 remove the other name, or start from an ordinary clone"
          : "its .git entry is a pointer file this upload could not follow (not the one gitdir line git writes), so where it leads cannot be judged \u2014 start from an ordinary clone instead",
    );
  }
  if (n.gitDir !== "" && (n.misplaced === "linked_worktree" || n.detail === "git_file")) {
    if ((await zUr(e)).some((O) => Kk(O, n.gitDir)))
      return o(
        n.misplaced === "linked_worktree"
          ? `its .git file names a worktree entry under a temporary directory (${ke(n.gitDir)}), where sessions write \u2014 run git worktree repair if this tree was moved, or start from the repository\u2019s main checkout`
          : `its .git file names a git directory under a temporary directory (${ke(n.gitDir)}), where sessions write \u2014 start from an ordinary clone of the repository`,
      );
  }
  if (n.detail === "git_file" && n.gitDir !== "") {
    let R = KUo(n.gitDir)[0];
    if (R !== void 0)
      return o(
        `its git directory (${ke(n.gitDir)}) lies inside another checkout (${ke(R)}), whose Claude Code sessions can write its configuration \u2014 start from an ordinary clone instead`,
      );
  }
  if (Ro(n)) return o(To[n.misplaced] ?? eo[n.detail ?? "admin_dir"]);
  let f =
    n.gitDir === ""
      ? null
      : n.misplaced === "old_git"
        ? Fn(n.gitDir)
          ? { entry: n.gitDir, repository: Ze(Ze(n.gitDir)) }
          : { entry: null, repository: n.gitDir }
        : n.misplaced === "git_file"
          ? { entry: null, repository: n.gitDir }
          : null;
  if (f === null) return u(null);
  let { entry: h, repository: g } = f,
    y = (h === null ? null : await jUr(h)) ?? (await jUr(g));
  if (y !== null) return o(xo[y], { ...n, misplaced: y, commonDir: g });
  if (h === null && (await vo(g)))
    return o(
      "its git directory holds a commondir file, which git writes only in a linked working tree\u2019s entry and which would send that capture to another repository\u2019s configuration \u2014 start from an ordinary clone",
      { ...n, detail: "common_dir" },
    );
  if (h !== null && (await vra(h)) !== "absent")
    return o(eo.worktree_config, { ...n, misplaced: "linked_worktree", detail: "worktree_config" });
  let _ = u(g);
  if (!_.handedBack) return _;
  let k = await Nql(g, e, h !== null);
  if (k.kind === "clear") return { handedBack: !0 };
  return {
    ...o(
      Sd(
        k,
        n.misplaced === "old_git" ? "update git (2.31 or newer), or " : "",
        n.misplaced !== "old_git",
      ),
      k.kind === "work_tree"
        ? { ...n, misplaced: "work_tree" }
        : k.kind === "worktree_config"
          ? { ...n, misplaced: "linked_worktree", detail: "worktree_config" }
          : n,
    ),
    screened: k.kind,
  };
}
var eo = {
    worktree_config:
      "its administrative entry carries a per-worktree configuration file, one a Claude Code session of this repository could have written there \u2014 delete that file only if nothing in it matters (`git rev-parse --git-path config.worktree` names it; git sparse-checkout writes one, and a sparse tree needs it to stay sparse), or start from the repository\u2019s main checkout",
    common_dir:
      "the commondir file in its administrative directory, which does not read as git writes it, would decide which repository that way takes its configuration from",
    keyed_elsewhere:
      "its .git file leads git to another repository than the one under which Claude Code keeps this folder\u2019s trust and settings, and that way would run under the other\u2019s configuration \u2014 start from the repository\u2019s main checkout",
    placement:
      "its repository is placed or named as git does not place one this upload takes a repository from (not <name>.git or .git, inside the working tree, or under another git directory) \u2014 rename a bare repository\u2019s directory to <name>.git and run git worktree repair from it, or start from an ordinary clone",
    back_link:
      "its administrative entry does not point back at this tree (a moved tree, or a back link something rewrote) \u2014 run git worktree repair, or start from the repository\u2019s main checkout",
    admin_dir:
      "its .git file names a worktree entry that does not exist or is not one git made, so where it would lead that capture cannot be judged \u2014 run git worktree repair if this tree was moved, or start from the repository\u2019s main checkout",
    foreign_mount:
      "something is mounted over its administrative entry in the repository (.git/worktrees/<name>), so what stands there is not the repository\u2019s own \u2014 unmount it, or start from the repository\u2019s main checkout",
    git_file:
      "its .git entry is a pointer file this upload could not follow, so where it leads cannot be judged \u2014 start from an ordinary clone instead",
  },
  xo = {
    reftable:
      "this repository keeps (or appears to keep) its refs in reftable storage \u2014 a state a Claude Code session can bring about without the user, under which that capture would run git; start from an ordinary clone of the repository",
    borrowed_objects:
      "this repository borrows objects from another through an alternates file \u2014 a state a Claude Code session can bring about without the user, under which that capture would run git; start from an ordinary clone of the repository",
  },
  Sr =
    "its git configuration points the work tree somewhere else (core.worktree), so that capture would read the directory it names rather than this one; remove core.worktree or start from an ordinary clone",
  To = {
    ...xo,
    included_config:
      "a cloud session could change a file that git reads this checkout\u2019s configuration from, so that capture would run under whatever is put there",
    many_includes:
      "its git configuration pulls in more include files than are followed, so that capture would run every program those files name and enter any nested repository registered here; trim the include chain",
    work_tree: Sr,
  };
function Sd(e, n, r) {
  if (e.file === VUo)
    switch (e.kind) {
      case "includes":
        return `its launch environment\u2019s git configuration (GIT_CONFIG_PARAMETERS / GIT_CONFIG_COUNT) includes a file inside this working tree, its repository or a directory your settings open to Claude Code sessions \u2014 configuration this upload could not have git list here, where a file a session may write could say what that capture runs; ${n}drop that include from the environment, or start from an ordinary clone`;
      case "work_tree":
        return Sr;
      case "worktree_config":
        return `its launch environment\u2019s git configuration switches per-worktree configuration on (extensions.worktreeConfig), under which that capture would also read a configuration file a session of the repository can plant in this tree\u2019s administrative entry; ${n}start from the repository\u2019s main checkout`;
      case "second_name":
        return `its launch environment\u2019s git configuration (GIT_CONFIG_PARAMETERS / GIT_CONFIG_COUNT) includes a file that has a second name \u2014 a hard link \u2014 so a session that can reach the other name could change what that capture runs under; ${n}give that file a single name again (copy it aside and move the copy back over it), drop that include from the environment, or start from an ordinary clone`;
      case "unread":
        return "the git configuration its launch environment carries (GIT_CONFIG_PARAMETERS / GIT_CONFIG_COUNT) does not parse as git would parse it, or includes a file that cannot be read or followed here, so what that capture would run under cannot be judged; check those variables, or start from an ordinary clone";
      case "home_checkout":
        return no(e, n, r);
      case "settings_unreadable":
        return to(e.file, n);
      case "config_in_checkout":
        return `its launch environment\u2019s git configuration (GIT_CONFIG_PARAMETERS / GIT_CONFIG_COUNT) includes a file that lies inside \u2014 or links into \u2014 a git checkout (${ke(e.checkout)}), which a Claude Code session started there can write; ${n}drop that include from the environment, keep the file outside any checkout, or start from an ordinary clone`;
    }
  let i = ke(e.file);
  switch (e.kind) {
    case "includes":
      return `its git configuration (${i}) pulls in include files, lies inside this working tree, its repository or a directory your settings open to Claude Code sessions, or includes a file there \u2014 configuration this upload could not have git list here, where a file a session may write could say what that capture runs; ${n}move what the includes hold into the configuration file itself, stop granting sessions the directory that holds it (permissions.additionalDirectories, sandbox.filesystem.allowWrite, an Edit rule or --add-dir), or start from an ordinary clone`;
    case "second_name":
      return `its git configuration file ${i} (or a file it includes) has a second name \u2014 a hard link \u2014 so a session that can reach the other name could change what that capture runs under; ${n}give the file a single name again (copy it aside and move the copy back over it), or start from an ordinary clone`;
    case "work_tree":
      return Sr;
    case "worktree_config":
      return `its git configuration (${i}) switches per-worktree configuration on (extensions.worktreeConfig), under which that capture would also read a configuration file a session of the repository can plant in this tree\u2019s administrative entry; ${n}start from the repository\u2019s main checkout`;
    case "unread":
      return `its git configuration file ${i} could not be read as a plain file git would parse, or is reached through a link that cannot be followed here, so what that capture would run under cannot be judged; ${n}check that file, or start from an ordinary clone`;
    case "settings_unreadable":
      return to(e.file, n);
    case "home_checkout":
      return no(e, n, r);
    case "config_in_checkout":
      return `the user-level git configuration file ${i}, or a file it includes, lies inside \u2014 or links into \u2014 a git checkout (${ke(e.checkout)}), so a Claude Code session started there can write what that capture would run under, whether or not the file exists yet; ${n}${r ? "start from an ordinary clone, or " : ""}keep user-level git configuration outside any checkout`;
  }
}
function to(e, n) {
  return `a Claude Code settings file inside this working tree (${ke(lt(e, "settings.json"))} or settings.local.json) stands but cannot be read, so which directories it opens to sessions \u2014 and so whether a session could write the configuration that capture would run under \u2014 cannot be told; ${n}fix or remove that settings file, then retry`;
}
function no({ file: e, checkout: n }, r, i) {
  let o = i ? "start from an ordinary clone, or " : "";
  switch (GUr(n, Ze(e))) {
    case "home":
      return `your home directory is itself a git checkout, so a Claude Code session started there can write the user-level git configuration that capture would run under (${ke(e)}, whether or not that file exists yet); ${r}${o}keep the dotfiles repository\u2019s git directory outside your home (a bare repository used with --git-dir)`;
    case "above_home":
    case "elsewhere":
      return `your home directory lies inside a git checkout (${ke(n)}), so a Claude Code session started there can write the user-level git configuration that capture would run under (${ke(e)}, whether or not that file exists yet); ${r}${o}move your home directory out of that checkout, or remove the stray git entry that makes it one`;
  }
}
function Rd(e) {
  let n = WUr(e);
  return n === null
    ? ""
    : GUr(n, e) === "home"
      ? ` (yours is itself a git checkout: ${ke(n)})`
      : ` (yours lies inside the git checkout at ${ke(n)})`;
}
function Ar(e, n) {
  return GUr(e, n) === "home"
    ? `your home directory (${ke(e)}) is itself a git checkout`
    : `your home directory lies inside a git checkout (${ke(e)})`;
}
var ke = (e) => Cc(ho(e), yo);
function xd(e) {
  return `this checkout sits inside another checkout (${ke(e)}), whose Claude Code sessions can write this one\u2019s git files \u2014 start from a checkout of this repository that stands inside no other`;
}
function Td(e) {
  let n = VGs(e);
  return n === null
    ? null
    : `${Ar(n, e)} and this working tree\u2019s repository (${ke(e)}) is inside it, so a Claude Code session started there can write the repository\u2019s git files`;
}
function Cd(e) {
  return `this working tree\u2019s repository sits inside another checkout (${ke(e)}), whose Claude Code sessions can write its git files \u2014 start from a working tree of a repository that stands inside no other checkout`;
}
async function Ad(e) {
  let n = lt(e, ".git"),
    r;
  try {
    r = await At(n);
  } catch (o) {
    let u = b(o);
    return u === "ENOENT" || u === "ENOTDIR" ? null : "unreadable";
  }
  let i;
  if (r.isDirectory()) i = [n];
  else {
    if (!r.isFile()) return "unreadable";
    let o = bWo(
      await I3e(n, { oneName: !0 }).catch(() => {
        return;
      }),
    );
    if (o === void 0 || qUo(o, e)) return "unreadable";
    let u = ld(o) ? o : wo(e, o);
    i = Fn(u) ? [u, Ze(Ze(u))] : [u];
  }
  for (let o of i) {
    let u = await jUr(o);
    if (u !== null) return u;
    if (!Fn(o) && (await vo(o))) return "common_dir";
  }
  return null;
}
async function vo(e) {
  return At(lt(e, "commondir")).then(
    () => !0,
    (n) => {
      let r = b(n);
      return !(r === "ENOENT" || r === "ENOTDIR");
    },
  );
}
function Fn(e) {
  return e !== "" && Xi(e) !== ".git" && Xi(Ze(e)) === "worktrees";
}
var Pn = `${ni} retry there. ${ri}`,
  yt = `${ti} Use ${Pn}`,
  ro =
    "`git reset` then rebuilds the index from HEAD (what was staged becomes unstaged; your files are untouched)",
  An = `look at the file named index in this checkout\u2019s git directory (in an ordinary checkout: ls -l .git/index; a link shows an arrow, ->). If it is a link, do not run git in this folder, since git would write through it to whatever it points at: use ${Pn} If it is not a link,`,
  io = {
    index_link: ` Git never makes it a link: if you did not, something else did, and git would write through it. ${yt}`,
    index_second_name: ` Git never gives it a second name, and through that name something else can change the file under git. Look at it (ls -l). Remove the other name if you can find it (\`find . -samefile\` with the file named above, run in this directory), or remove that file itself: ${ro}. Then retry.`,
    index_too_large: " This upload has no way round that limit.",
    index_other: ` Look at it first (ls -l) and remove it if it is not an index git wrote; ${ro}. Then retry.`,
    shallow_link: ` Git never makes it a link: if you did not, something else did. ${yt}`,
    shallow_second_name:
      " Git never gives it a second name. Look at it (ls -l) and remove the other name if you can find it (`find . -samefile` with the file named above, run in this directory); or copy the file named above to a new name and move the copy over it. Then retry.",
    shallow_other:
      " Look at it (ls -l): git keeps the list of this clone\u2019s shallow commits there, as a small plain file \u2014 if this clone was not made with --depth, nothing should stand there and it can be removed. Then retry.",
    shared_index: ` Look at the split-index files (sharedindex.*) first (ls -l; a link shows an arrow, ->). If one is a link, git did not make it so, and git reads the index through it: do not run git in this folder, and use ${Pn} If none is a link, do not delete any of these files by hand: the index may need one of them, and which one can change whenever git writes the index. Use a fresh clone in this case too, by the same steps.`,
    shared_index_too_large: ` Do not delete that split-index file by hand: the index may need it. If this project has so many files that a fresh clone\u2019s index would be over that limit too, this upload has no way round it. If not, use ${Pn}`,
    head: ` First ${An} check out a branch or a commit (\`git switch\`), and retry.`,
    symbolic_head: ` First ${An} check out a branch by its own name (\`git switch\`; if it is the one that \`git status\` already shows, git answers \u201CAlready on\u201D, and your uncommitted work stays), and retry.`,
    refs: " `git for-each-ref` shows what git makes of them: rename or repair that branch or tag, then retry.",
    config: ` First ${An} check \`git status\` here, and retry.`,
    other: ` Retry; if it keeps happening, first ${An} \`git status\` here shows whether git itself still reads this checkout.`,
  };
function Bd({ kind: e, setting: n, where: r = "", relative: i }) {
  let o = ho(r),
    u = "Claude Code\u2019s environment (set by your shell or your Claude Code settings)",
    f = `Move the attribute rules it points to into a .gitattributes file committed with the project first, then remove the setting from ${o} and retry.`,
    h = `Remove ${n} from your shell or your Claude Code settings, then start Claude Code again.`,
    [g, y] = {
      attributes_file: i
        ? [
            `${n} in ${o} is not a full path, which the git this upload runs may read as a different file than yours does`,
            "Set it to a full path (on Windows, one that starts with a drive letter) or a ~/ path, then retry.",
          ]
        : [
            `${n} is set in ${o}`,
            `Move the attribute rules it points to into a .gitattributes file committed with the project, or set core.attributesFile directly in your user or system git config file to an absolute or ~/ path; then remove the setting from ${o} and retry.`,
          ],
      attr_tree: [`${n} is set in ${o}`, f],
      ignore_case: [
        `${n} (which decides whether .gitattributes patterns match file names regardless of letter case) is set in ${o}`,
        "Move the core.ignoreCase line into this repository\u2019s .git/config or directly into your ~/.gitconfig, then retry.",
      ],
      config_location: [
        `${n} is a relative path in ${"Claude Code\u2019s environment (set by your shell or your Claude Code settings)"}, which git resolves from whatever directory it runs in`,
        `Set ${n === "HOMEPATH" || n === "USERPROFILE" ? "HOME" : n} to a full path (on Windows, one that starts with a drive letter), then start Claude Code again.`,
      ],
      env_config: [
        `${n} in ${"Claude Code\u2019s environment (set by your shell or your Claude Code settings)"} carries an include, core.attributesFile, attr.tree or core.ignoreCase, or does not parse`,
        h,
      ],
      attr_source_env: [
        `${n} is set in ${"Claude Code\u2019s environment (set by your shell or your Claude Code settings)"}`,
        h,
      ],
    }[e];
  return `Not uploading this working tree: ${g}, and the upload cannot follow that setting, so a file git would change before storing it (to encrypt it, for example) could be uploaded as it is on disk. ${y}`;
}
function Kt(e) {
  return ` It is not uploaded the previous way either: ${e}.`;
}
function Id(e) {
  switch (e) {
    case "git_file":
    case "linked_worktree":
    case "work_tree":
    case "included_config":
    case "many_includes":
    case "old_git":
    case "borrowed_objects":
    case "reftable":
      return e;
    default:
      return null;
  }
}
function oo(e, n) {
  let r = Gua;
  try {
    let i = xXl(e, n);
    if (i === null) return { kind: "unreadable" };
    let o = [...i, ...bqs().flatMap((f) => Object.keys(vd(f)?.env ?? {}))].find((f) =>
      r.includes(f.toUpperCase()),
    );
    if (o !== void 0) return { kind: "names", name: o };
    let u = JGr(r);
    return u === void 0 ? null : { kind: "moved", name: u };
  } catch (i) {
    return (
      t(`[gitBundle] could not read the repository's settings: ${d(i)}`), { kind: "unreadable" }
    );
  }
}
function xzd() {
  try {
    let e = ["projectSettings", "localSettings"].flatMap((n) =>
      Object.keys(ge(n)?.env ?? {}).filter((r) => {
        let i = r.toUpperCase();
        return Od.includes(i) && yXs.has(i);
      }),
    );
    return e.filter((n, r) => e.findIndex((i) => i.toUpperCase() === n.toUpperCase()) === r);
  } catch {
    return [];
  }
}
var Od = ["CCR_ENABLE_BUNDLE", "CCR_FORCE_BUNDLE"];
function _r(e) {
  if (e.kind === "unreadable")
    return `Not uploading this working tree this way: ${"a settings file a cloud session could reach (this repository\u2019s .claude/settings.json or .claude/settings.local.json, or a --settings file)"} could not be parsed, so what it sets cannot be checked. Fix or remove it (see /status), then restart Claude Code.`;
  let o = lNt.includes(e.name.toUpperCase());
  if (e.kind === "names")
    return o
      ? `Not uploading this working tree this way: ${"a settings file a cloud session could reach (this repository\u2019s .claude/settings.json or .claude/settings.local.json, or a --settings file)"} names ${e.name}, which decides where your own settings are found. Remove it there; if you put it there yourself and need it, set it in your shell instead. Then restart Claude Code.`
      : `Not uploading this working tree this way: ${"a settings file a cloud session could reach (this repository\u2019s .claude/settings.json or .claude/settings.local.json, or a --settings file)"} names ${e.name}, and the upload's own git runs would have to trust what it names. If you did not put it there yourself, remove it. If you did, move it to your user settings (~/.claude/settings.json), managed settings or your shell (or pass the settings inline). Then restart Claude Code.`;
  return o
    ? `Not uploading this working tree this way: ${e.name} was changed by a settings file after Claude Code started; it decides where your own settings are found, so the upload only trusts the value the process was started with. Set it in the shell rather than in a settings file, then restart Claude Code.`
    : `Not uploading this working tree this way: ${e.name} was set by ${"a settings file a cloud session could reach (this repository\u2019s .claude/settings.json or .claude/settings.local.json, or a --settings file)"} that no longer names it, and the upload's own git runs would still have to trust it. Keep it out of those files and restart Claude Code.`;
}
function jkr() {
  return E() === "windows";
}
function Pzd(e) {
  switch (e?.kind) {
    case void 0:
      return "An older upload method, which took more layouts, is retired on macOS and Linux. To start without an upload, push your work and connect GitHub at https://claude.ai/code; /ultrareview also takes a pull request number.";
    case "forced_bundle":
      return "An older upload method, which took more layouts, is retired on macOS and Linux. To start without an upload, unset CCR_FORCE_BUNDLE, push your work and connect GitHub at https://claude.ai/code.";
    case "other_forge":
      return `An older upload method, which took more layouts, is retired on macOS and Linux. Cloud sessions can't clone from ${e.forge} yet, so an upload is the only way to start one from this repository.`;
  }
}
function Nd(e, n) {
  return { success: !1, error: n, failReason: "unsupported_layout", layoutKind: e };
}
var $d = {
    folder_is_home:
      "Not uploading this working tree: this checkout\u2019s git root is your home directory, or a folder above it (a repository rooted there makes every folder under it part of it, so the upload would carry your tracked home files). Start from a project folder that is its own repository, or work on these files from a separate clone.",
    folder_is_root:
      "Not uploading this working tree: this checkout\u2019s git root is the filesystem root. Start from a project folder that is its own repository.",
    folder_holds_config:
      "Not uploading this working tree: this checkout\u2019s git root holds (or sits inside) Claude Code\u2019s own configuration directory. Start from a project folder that is its own repository.",
  },
  Br = 268435456;
async function Dd(e, n, r) {
  let i = lo(e ?? fe());
  if (!i)
    return {
      gitRoot: "",
      paths: [],
      added: new Set(),
      deleted: [],
      gitlinks: [],
      unwrittenModes: [],
    };
  let o = (_) =>
      xXn([...zn, ...Ehe, ...lSt(r), ..._], {
        cwd: i,
        abortSignal: n,
        env: { ...es({ ...H0t, ...aSt(r) }, { base: PXn(), userLocale: !0 }), ...WUo },
        maxBuffer: Br,
      }),
    [u, f] = await Promise.all([
      o(["rev-parse", "--verify", "--quiet", "HEAD^{commit}"]),
      Gd(i, n, r),
    ]);
  if (f === null) return null;
  if (f.unwrittenModes.length > 0)
    return { gitRoot: i, paths: [], added: new Set(), deleted: [], ...f };
  if (u.exitCode === 1) return { gitRoot: i, paths: [], added: new Set(), deleted: [], ...f };
  let h = await Cn(i, n, es({}, { base: PXn(), userLocale: !0 }));
  if (!h.ok) return null;
  let [g, y] = await Promise.all([
    o([...h.off, "diff", "--name-status", "-z", "--no-renames", eS, "HEAD", "--"]),
    o(["diff", "--cached", "--name-status", "-z", "--no-renames", eS, "HEAD", "--"]),
  ]);
  if (u.code !== 0 || g.code !== 0 || y.code !== 0) return null;
  return { ...Ao(Ln(g.stdout), Ln(y.stdout), i), ...f };
}
function Ao(e, n, r) {
  let i = (f, h) => f.filter(({ status: g, path: y }) => h(g) && y !== "").map(({ path: g }) => g),
    o = C([...i(e, (f) => f !== "D"), ...i(n, (f) => f !== "D")]),
    u = new Set(o);
  return {
    gitRoot: r,
    paths: o,
    added: new Set(i(n, (f) => f === "A")),
    deleted: C([...i(e, (f) => f === "D"), ...i(n, (f) => f === "D")]).filter((f) => !u.has(f)),
  };
}
function Ln(e) {
  let n = e.split("\x00");
  return Array.from({ length: Math.floor(n.length / 2) }, (r, i) => ({
    status: n[2 * i],
    path: n[2 * i + 1],
  }));
}
var Fd = new Set([33188, 33261, 40960, 57344]),
  Pd = 61440,
  Ld = 57344;
function Md(e) {
  let n = /^([0-7]{1,11}) [0-9a-f]+ \d\t(.*)$/s.exec(e);
  if (n === null) return { kind: "unwritten_mode", path: e.slice(e.indexOf("\t") + 1) };
  let r = Number.parseInt(L(n, 1), 8),
    i = L(n, 2);
  return (r & Pd) === Ld
    ? { kind: "gitlink", path: i }
    : { kind: Fd.has(r) ? "ordinary" : "unwritten_mode", path: i };
}
async function Gd(e, n, r) {
  let i = await gv(e, [...Ehe, ...lSt(r), "ls-files", "-s", "-z"], {
    hardened: !1,
    signal: n,
    env: { ...H0t, ...aSt(r) },
    maxBuffer: Br,
  });
  if (i.code !== 0) return null;
  let o = i.stdout
      .split("\x00")
      .filter((f) => f !== "")
      .map(Md),
    u = (f) => C(o.filter((h) => h.kind === f).map(({ path: h }) => h));
  return { gitlinks: u("gitlink"), unwrittenModes: u("unwritten_mode") };
}
async function Bo(e, n, r, i, o = []) {
  let u = (y) => Ex(y) || i?.(y) === !0,
    f = await Dt(e),
    h = async (y, _) => {
      if (!je(y, f)) return { path: y, why: "forged" };
      if (tt(y)) return { path: y, why: "alias" };
      let k = await jd(e, y);
      if (k === "linked") return { path: y, why: "hardlinked" };
      if (u(y)) {
        if (_ === "changed") return { path: y, why: r.has(y) ? "added" : "changed" };
        if (await wr(e, y)) return { path: y, why: "resurrected" };
      }
      return k === "unexamined" ? { path: y, why: "unexamined" } : null;
    };
  return (await Promise.all([...o.map((y) => h(y, "deleted")), ...n.map((y) => h(y, "changed"))]))
    .filter((y) => y !== null)
    .sort((y, _) => y.path.localeCompare(_.path));
}
async function jd(e, n) {
  if (n.includes("\uFFFD")) return "unexamined";
  let r = await nt(e, n);
  if (r !== "clear") return r === "symlink" ? "single" : "unexamined";
  try {
    let i = await At(lt(e, n));
    return i.isFile() && i.nlink > 1 ? "linked" : "single";
  } catch (i) {
    let o = b(i);
    return o === "ENOENT" || o === "ENOTDIR" ? "single" : "unexamined";
  }
}
async function Hd(e, n, r, i) {
  let o = (g) => gv(e, [...Ehe, ...g], { hardened: !1, signal: r, env: H0t, maxBuffer: Br }),
    [u, f] = await Promise.all([
      o(["diff", "--name-status", "-z", "--no-renames", eS, `${n}^1`, n, "--"]),
      o(["diff", "--name-status", "-z", "--no-renames", eS, `${n}^1`, `${n}^2`, "--"]),
    ]);
  if (u.code !== 0 || f.code !== 0) return null;
  let h = Ao(Ln(u.stdout), Ln(f.stdout), e);
  return Bo(e, h.paths, h.added, i, h.deleted);
}
async function Ozd(e, n, r) {
  let i = lo(e ?? fe()),
    o = i ? await Dql(i, n) : null;
  if (o?.kind === "failed")
    return {
      kind: "refused",
      sentence: `It is not uploaded the previous way either: a private copy of this checkout's index could not be made (${Cc(ho(o.detail), qt)}), and that way runs only over such a copy. Nothing was uploaded; once that is put right, retry, or start from an ordinary clone.`,
      named: 0,
      added: 0,
      unexamined: 0,
      gitlinks: 0,
      indexCopied: !1,
      indexCopyCause: o.cause,
    };
  let u;
  try {
    u = await Ud(e, n, r, o?.indexFile);
  } catch (h) {
    throw (await o?.dispose(), h);
  }
  if (u.kind === "refused") return (await o?.dispose(), u);
  let f = null;
  try {
    f = o === null ? null : await Lql(i, o.indexFile, n);
  } catch (h) {
    throw (await o?.dispose(), h);
  }
  if (f?.kind === "failed")
    return (
      await o?.dispose(),
      {
        kind: "refused",
        sentence: `It is not uploaded the previous way either: that way runs only over a private copy of this checkout's index, and ${Cc(ho(f.detail), qt)}. Nothing was uploaded; once that is put right, retry, or start from an ordinary clone.`,
        named: 0,
        added: 0,
        unexamined: 0,
        gitlinks: 0,
        indexCopied: !1,
        indexCopyCause: "index_tree",
      }
    );
  return {
    kind: "proceed",
    pinnedIndex: o === null ? null : { path: o.indexFile, dispose: o.dispose },
  };
}
async function Ud(e, n, r, i) {
  let o = await Dd(e, n, i);
  if (o === null)
    return {
      kind: "refused",
      sentence:
        "It is not uploaded the previous way either: its uncommitted changes could not be listed, so they cannot be checked for files that must stay on this machine \u2014 retry; if it keeps happening, git status in this checkout will show what git cannot list.",
      named: 0,
      added: 0,
      unexamined: 0,
      gitlinks: 0,
      indexCopied: !0,
    };
  let { gitlinks: u } = o;
  if (u.length > 0)
    return {
      kind: "refused",
      sentence: `It is not uploaded the previous way either: this checkout's index registers ${u.length} nested ${P(u.length, "repository", "repositories")} (a submodule or gitlink: ${Oe(u, 3)}), which that way would enter, running git under the nested repository\u2019s own configuration \u2014 one a session of this checkout can write. If the entry is not meant, remove it from the index with \`git update-index --force-remove -- <path>\` (not \`git rm\`, which first runs git inside the nested repository); otherwise update git (2.31 or newer) if it is older, or start from an ordinary clone.`,
      named: 0,
      added: 0,
      unexamined: 0,
      gitlinks: u.length,
      indexCopied: !0,
    };
  let { unwrittenModes: f } = o;
  if (f.length > 0)
    return {
      kind: "refused",
      sentence: `It is not uploaded the previous way either: this checkout's index lists ${f.length} ${P(f.length, "entry", "entries")} under a file mode git itself never writes (${Oe(f, 3)}), so something other than git wrote the index and what the previous way would carry cannot be checked. Remove each such entry with \`git update-index --force-remove -- <path>\` (the file itself stays on disk), then \`git add -- <path>\` if it should be tracked; or start from an ordinary clone.`,
      named: 0,
      added: 0,
      unexamined: f.length,
      gitlinks: 0,
      indexCopied: !0,
    };
  let h = o.gitRoot === "" ? void 0 : await r?.(o.gitRoot),
    g = await Bo(o.gitRoot, o.paths, o.added, h, o.deleted);
  return g.length === 0
    ? { kind: "proceed" }
    : {
        kind: "refused",
        sentence: `It is not uploaded the previous way either (that way keeps nothing back): ${xr(g, r !== void 0).replace(/^Not uploading this working tree: /, "")}`,
        named: g.length,
        added: U(g, ({ why: y }) => y === "added"),
        unexamined: U(g, ({ why: y }) => y === "unexamined"),
        gitlinks: 0,
        indexCopied: !0,
      };
}
async function Io(e) {
  let n = await At(lt(e, ".git")).catch(() => null);
  return n?.isSymbolicLink() === !0
    ? "link"
    : n?.isFile() === !0 && n.nlink !== 1
      ? "second_name"
      : "other";
}
async function Wd(e) {
  let n = lt(e, ".git"),
    r = await At(n).catch(() => null);
  if (r?.isSymbolicLink()) return "symlink";
  if (!r?.isFile()) return "other";
  let i = await I3e(n).catch(() => {
      return;
    }),
    o = bWo(i)?.replaceAll("\\", "/");
  if (o === void 0) return "other";
  return /\/worktrees\/[^/]+\/?$/.test(o)
    ? "linked_worktree"
    : /\/modules\//.test(o)
      ? "submodule"
      : "separate_git_dir";
}
function Izd(e) {
  return `This checkout ${{ git_file: "is a submodule, a checkout with a separate git directory, or one whose .git pointer could not be followed", linked_worktree: "is a linked working tree whose pointer files could not be verified (try git worktree repair), which uses per-worktree configuration, or whose repository sits somewhere this upload does not trust", work_tree: "has core.worktree set", included_config: "reads git configuration from a file inside the working tree", many_includes: `is used with a git configuration that includes more files, or a longer chain of nested includes, than the new upload path follows (over ${UUr} include files or 8 levels deep)`, old_git: "is used with a git older than 2.31", borrowed_objects: "borrows objects from another repository", reftable: "keeps its refs in the reftable format" }[e]}; the new upload path does not support that yet, so the working tree is being uploaded the previous way for this session.`;
}
function zd() {
  let e = o3(void 0),
    n = Le(Si(e, "CLAUDE_CODE_LEGACY_BUNDLE")),
    r = s.CLAUDE_CODE_LEGACY_BUNDLE === !0,
    i = r && !n;
  if (i) {
    let o = lNt.some((u) => Si(process.env, u) !== Si(e, u));
    t(
      o
        ? "[gitBundle] CLAUDE_CODE_LEGACY_BUNDLE is set, but a settings tier also moves where settings are read from (HOME, CLAUDE_CONFIG_DIR, ...): no settings tier counts as the owner's word then, so it is ignored and the default upload method runs"
        : "[gitBundle] CLAUDE_CODE_LEGACY_BUNDLE is set by a settings file, not by the environment claude was started with or the owner's own settings: ignored, the default upload method runs",
      { level: "warn" },
    );
  }
  return { requested: n && r, ignored: i };
}
var Rr = { missing: [], foreign: [] };
async function so(e, n, r, i, o) {
  let u = await gv(e, [...Ehe, "bundle", "list-heads", n], { hardened: !1, signal: o, env: H0t });
  if (u.code !== 0)
    return { missing: [r], foreign: [], unlisted: Co(u.stderr.trim()) || `exit ${u.code}` };
  return u.stdout
    .split(`
`)
    .some((h) => h === `${i} ${r}`)
    ? Rr
    : { missing: [r], foreign: [] };
}
async function ao(e, n, r, i) {
  let o = r.filter((k) => !k.startsWith("-")),
    u = await gv(e, ["bundle", "list-heads", n], {
      hardened: !0,
      layout: i.layout,
      signal: i.signal,
      probes: i.probes,
    });
  if (u.code !== 0)
    return { missing: o, foreign: [], unlisted: Co(u.stderr.trim()) || `exit ${u.code}` };
  let f = new Map(
      u.stdout
        .split(`
`)
        .flatMap((k) => {
          let [R, O] = k.split(" ");
          return R === void 0 || O === void 0 ? [] : [[O, R]];
        }),
    ),
    h = o.filter((k) => {
      let R = f.get(k),
        O = i.expected[k];
      return R === void 0 || (O !== void 0 && R !== O);
    }),
    g =
      i.shown === void 0
        ? []
        : [...f].flatMap(([k, R]) =>
            Object.hasOwn(i.expected, k) || i.shown?.get(k) === R ? [] : [k],
          );
  if (i.shown === void 0 || h.length > 0 || g.length > 0) return { missing: h, foreign: g };
  let y = await gv(e, ["cat-file", "--batch-check"], {
      hardened: !0,
      layout: i.layout,
      signal: i.signal,
      probes: i.probes,
      input: [...f.values()]
        .map(
          (k) => `${k}
`,
        )
        .join(""),
    }),
    _ =
      y.code === 0
        ? [...f].flatMap(([k, R]) => (y.stdout.includes(`${R} missing`) ? [k] : []))
        : [...f.keys()];
  return { missing: h, foreign: g, notHeld: _ };
}
async function Kd(e, n, r, i, o) {
  if (n === void 0 || !(await iSt(n, r))) return null;
  let u = await gv(e, ["rev-parse", "-q", "--verify", "HEAD^{tree}"], {
      hardened: !0,
      layout: n,
      signal: i,
      probes: o,
    }),
    f = u.stdout.trim();
  if (!(await iSt(n, r))) return null;
  return u.code === 0 && /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(f) ? f : void 0;
}
async function Yd(e, n, r, i, o) {
  if (!(await iSt(n, r))) return null;
  let [u, f] = await Promise.all([
    gv(e, ["for-each-ref", "--format=%(objectname) %(refname)", "refs/heads/", "refs/tags/"], {
      hardened: !0,
      layout: n,
      signal: i,
      probes: o,
    }),
    gv(e, ["rev-parse", "-q", "--verify", "HEAD"], {
      hardened: !0,
      layout: n,
      signal: i,
      probes: o,
    }),
  ]);
  if (u.code !== 0 || (f.code !== 0 && f.exitCode !== 1) || !(await iSt(n, r))) return null;
  let h = f.code === 0 ? [["HEAD", f.stdout.trim()]] : [];
  return new Map([
    ...u.stdout
      .split(`
`)
      .flatMap((g) => {
        let [y, _] = g.split(" ");
        return y === void 0 || _ === void 0 ? [] : [[_, y]];
      }),
    ...h,
  ]);
}
function uo(e, n) {
  if (e.unlisted !== void 0)
    return {
      ok: !1,
      error: `git bundle list-heads failed: ${wt(e.unlisted, n)}`,
      failReason: "git_error",
    };
  if (e.missing.length > 0) return Xd(e.missing);
  if (e.foreign.length > 0) return co(e.foreign);
  return (e.notHeld?.length ?? 0) > 0 ? co(e.notHeld ?? [], "not_held") : null;
}
function co(e, n = "changed") {
  return {
    ok: !1,
    error:
      n === "changed"
        ? `git bundle create packed ${Oe(e)}, which this checkout did not show when the upload read its refs: its refs changed, or were redirected elsewhere, while the bundle was made. Make sure nothing else is writing to this checkout, inspect its git directory (a commondir file there was not written by git), then retry.`
        : `git bundle create packed ${Oe(e)} at commits this checkout's own object store does not hold: another object store stood in while the bundle was made. Make sure nothing else is writing to this checkout's git directory (objects/info in particular), then retry.`,
    failReason: "git_dir_tampered",
    refsChanged: !0,
  };
}
function Xd(e) {
  return {
    ok: !1,
    error: `git bundle create left out or altered ${Oe(e)}: another ref in this repository (a branch or tag spelled like it) makes the name ambiguous, or the temporary ref was rewritten while the bundle was made, so the upload would not carry your changes as captured. Make sure nothing else is writing to this checkout, rename or delete such a branch or tag (see \`git for-each-ref\`), then retry.`,
    failReason: "git_error",
  };
}
function Oe(e, n = fd) {
  let r = e
      .slice(0, n)
      .map((o) => Cc(ho(o), yo))
      .join(", "),
    i = e.length - n;
  return i > 0 ? `${r} and ${i} more` : r;
}
function qd(e, n) {
  switch (e) {
    case "objects":
      return {
        outcome: "bundle_objects_missing",
        error: `Not uploading this working tree: git could not read a complete history back out of the bundle it just made (${n}), so an object in this repository's .git/objects is most likely damaged. Run \`git fsck\` in this checkout, repair or re-clone the repository, then retry.`,
        failReason: "git_dir_tampered",
      };
    case "unlisted":
      return {
        outcome: "bundle_objects_unlisted",
        error: `Not uploading this working tree: the bundle git just made carries objects that none of the branches and tags it lists lead to (${n}). In \`git for-each-ref\`, look for a name that holds refs/ twice (such as refs/tags/refs/heads/x), rename or delete that branch or tag (on the remote too, or the next fetch brings it back), then retry.`,
        failReason: "refused",
      };
    case "trailing":
      return {
        outcome: "bundle_trailing_bytes",
        error: `Not uploading this working tree: the bundle git just made does not end with its pack (${n}). git does not write that on its own, so a pack file in this repository's .git/objects is most likely damaged or was not written by git. Clone the repository anew, then retry.`,
        failReason: "git_dir_tampered",
      };
    case "header":
    case "scratch":
    case "index":
    case "walk":
    case "unfinished":
      return {
        outcome: "git_error",
        error: `Could not check the bundle before upload, so nothing was uploaded (${n}). Retry; if it happens again, run \`git fsck\` in this checkout.`,
        failReason: "git_error",
      };
  }
}
function Bn(e, n, r) {
  let i = r ? void 0 : _ra(O3e(n)),
    o = wt(n.stderr, r),
    u = n.stderr === xql;
  return {
    ok: !1,
    error:
      i !== void 0
        ? $o[i]
        : `${e} failed (${n.code})${o && `: ${o}`}${u ? "; `git fsck` in this checkout may show why" : ""}`,
    failReason: "git_error",
    ...(i !== void 0 && { gitRefused: i }),
  };
}
function wt(e, n) {
  return n ? Cc(ho(e), 200) : e.slice(0, 200);
}
var br = {
  git_file: "whose .git file does not hold the single pointer git writes there.",
  admin_dir:
    "whose .git file does not name the administrative directory git uses for it (or that directory is not where git keeps one, under the repository\u2019s .git/worktrees).",
  foreign_mount:
    "whose administrative directory under the repository\u2019s .git/worktrees has something mounted over it (another device or, on Linux, another mount) \u2014 unmount it first.",
  back_link:
    "whose administrative directory does not point back at it \u2014 usually a working tree that was moved; git worktree repair (run here) rewrites the pointer.",
  common_dir:
    "whose administrative directory names a different repository than git resolves for it.",
  keyed_elsewhere:
    "whose .git file leads git to a different repository from the one under which Claude Code keeps this folder\u2019s trust and settings. The usual cause is a symbolic link on the path in that file, or on the path to this folder.",
  placement:
    "whose repository sits inside this working tree (or the tree inside it), inside another git directory or under a temporary directory, or is not named the way git names one (.git, or name.git for a bare repository) \u2014 places and shapes this upload does not take a repository from.",
  worktree_config:
    "that uses per-worktree configuration (extensions.worktreeConfig, or a config.worktree file), which this upload does not support yet.",
};
function Vd(e) {
  let n = e.startsWith("included"),
    r = n
      ? "a file that your git configuration includes"
      : e.startsWith("repository")
        ? "this repository\u2019s own git configuration file"
        : "your own or the system-wide git configuration file",
    i = n
      ? " `git config --show-origin --get-regexp include` lists each include line and its file."
      : e.startsWith("repository")
        ? ""
        : " `git config --list --show-origin --name-only` shows the files in use.",
    o = "then retry; if the line is not yours to change, this checkout cannot be uploaded.",
    [u, f] = e.endsWith("_inside")
      ? [
          "lies inside this checkout or its git directory (even if it does not exist yet), where a cloud session could change it",
          n
            ? "Remove that line or point it outside this checkout, then retry; if the line is not yours to change, this checkout cannot be uploaded."
            : "Keep that file outside this checkout, or start from a checkout that does not hold it.",
        ]
      : e.endsWith("_not_text")
        ? [
            "has a name that is not valid text, so it cannot be checked",
            `Give the file and every folder in its path a name that is valid text, ${n ? "update the include line to match, " : ""}${e.startsWith("repository") ? "" : "keep the file outside this checkout, "}then retry.`,
          ]
        : [
            "can be reached from this checkout (through a link, a hard link or another spelling of its path) or is on a network path, so a cloud session could change it or it cannot be checked",
            n
              ? "Remove that line, or point it by its plain path at an ordinary local file outside this checkout, then retry; if the line is not yours to change, this checkout cannot be uploaded."
              : "Put an ordinary local file (no link, no hard link) in its place, then retry.",
          ];
  return `Not uploading this working tree: ${r} ${u}.${i} ${f}`;
}
function fo(e) {
  switch (e.misplaced) {
    case "git_file":
      return `Not uploading this working tree: ${e.pointerFollowed ? "this checkout\u2019s .git is a pointer file (a submodule, a checkout with a separate git directory), which this upload does not support yet. Before running any git command here, look at the directory that it leads to (the .git file names it), unless you know it. Start" : e.dotGitEntry === "link" ? "this checkout\u2019s .git is a symbolic link, which this upload does not follow. Start" : e.dotGitEntry === "second_name" ? "this checkout\u2019s .git pointer file has a second name (a hard link), so what it names cannot be trusted. Remove the other name and retry, or start" : "this checkout\u2019s .git is something this upload could not follow (it could not be read, is not the one gitdir line git writes, or names another host). Start"} from an ordinary clone of the repository \u2014 its main checkout \u2014 instead.`;
    case "linked_worktree":
      return e.detail === "worktree_config"
        ? `Not uploading this working tree: this checkout is a linked working tree ${br.worktree_config} Start from the repository\u2019s main checkout instead (a new worktree made from this one would be refused too: a current git copies this file into it).`
        : e.detail === "placement"
          ? `Not uploading this working tree: this checkout is a linked working tree ${br.placement} Start from the repository\u2019s main checkout, or from a working tree made with git worktree add in an ordinary location, instead; where neither serves, from an ordinary clone of the repository.`
          : `Not uploading this working tree: this checkout is a linked working tree ${br[e.detail ?? "admin_dir"]} Start from the repository\u2019s main checkout, or from a working tree made with git worktree add in an ordinary location, instead.`;
    case "work_tree":
      return e.unexamined
        ? "Not uploading this working tree: this checkout\u2019s own folder could not be examined just now, so it could not be checked that git\u2019s working tree is this folder. Retry; if it goes on, check that you can still open this folder."
        : "Not uploading this working tree: git resolves this checkout\u2019s working tree to another directory (core.worktree is set), which this upload does not support yet. Start from an ordinary clone of the repository instead, or unset core.worktree if nothing here relies on it.";
    case "included_config":
      return Vd(e.writable ?? "included_indirect");
    case "many_includes":
      return `Not uploading this working tree: the git configuration in force for this checkout (~/.gitconfig, .git/config and the files they include) pulls in more include files, or a longer chain of nested includes, than this upload follows (over ${UUr} files or 8 levels deep), so the programs that configuration names cannot all be switched off while the upload is prepared. Trim the include chain (directives naming files that do not exist do not count), then retry.`;
    case "old_git":
      return "Not uploading this working tree: the installed git is older than 2.31, which cannot be kept from running programs this checkout\u2019s configuration names while the upload is prepared. Update git (2.31 or newer), then retry.";
    case "borrowed_objects":
      return `Not uploading this working tree: this checkout borrows objects from another repository (an objects/info/alternates or http-alternates file \u2014 a clone made with --shared or --reference, or a file something else put there), so an upload could carry that repository\u2019s history too, which this upload does not support. Start from an ordinary clone of the repository instead.${e.sharedDirectoryElsewhere ? " (This checkout is a linked working tree: that file is in its repository\u2019s git directory, which this checkout\u2019s .git file points into.)" : ""}`;
    case "reftable":
      return "Not uploading this working tree: this repository keeps its refs in the reftable format, whose tables the upload cannot yet vouch for one by one. Start from a clone made with the default (files) ref format instead.";
    case "ref_storage":
      return `Not uploading this working tree: ${Pql(e.keptBy ?? "setting")}. Nothing was uploaded.`;
    case "temp_root":
      return "Not uploading this working tree: this checkout stands \u2014 or a link on the way to it leads \u2014 under a directory cloud sessions on this machine use as scratch space, so nothing in it can be told apart from what such a session put there. Start from the checkout at its ordinary location instead.";
    case "git_dir":
      return "Not uploading this working tree: git does not use this checkout\u2019s own .git directory, which happens only when something in .git (usually HEAD) was emptied or overwritten by something other than git. Look at .git and put back what was changed before retrying, or start from an ordinary clone of the repository instead.";
    case "common_dir":
      return `Not uploading this working tree: the commondir file in this checkout\u2019s .git directory was written by something other than git, and it sends git to a directory where git itself would not keep this checkout\u2019s shared files. ${yt}`;
  }
}
function go(e) {
  return {
    misplaced: e.misplaced,
    unexamined: e.unexamined,
    keptBy: e.keptBy,
    writable: e.writable,
    detail: e.detail,
    pointerFollowed: e.gitDir !== "",
    sharedDirectoryElsewhere: e.commonDir !== e.gitDir,
  };
}
function Mzd(e) {
  return `${e.length} tracked ${P(e.length, "file")} ${P(e.length, "was", "were")} missing when read and ${P(e.length, "is", "are")} uploaded as deleted (${Oe(e, 3)}) \u2014 if a build was rewriting ${P(e.length, "it", "them")} just then, start the session again once it settles.`;
}
function Dzd(e, { readRules: n = !1, ofThisUploadOnly: r = !1 } = {}) {
  return `${r ? "Left out of this upload" : "Left on this machine"}: ${e.length} uncommitted ${P(e.length, "file")} named like credentials or keys, ${n ? "covered by a Read rule or a sandbox read-deny setting of yours, linked from your Claude Code configuration, " : ""}hard-linked to another file, kept by a git filter such as LFS, or still being written by another program while ${P(e.length, "it was", "they were")} read (${Oe(e)})${r ? "" : `, ${P(e.length, "was", "were")} not uploaded`} \u2014 the cloud session starts with the version git already holds for ${P(e.length, "it", "them")} (committed or staged), or without ${P(e.length, "it", "them")}.`;
}
function xr(e, n = !1) {
  let r = (k) => e.filter((R) => R.why === k).map(({ path: R }) => R),
    i = r("forged");
  if (i.length > 0)
    return `Not uploading this working tree: git reports changed paths spelled in a way git itself never writes (${Oe(i)}), so this checkout's index or HEAD was edited by something other than git. Inspect it (git status, git log) before retrying.`;
  let o = r("same-bytes");
  if (o.length > 0)
    return `Not uploading this working tree: while it was read, an index entry appeared (${Oe(o)}) holding, byte for byte, the content of a file that stays on this machine (named like credentials or keys${n ? ", covered by a Read rule or a sandbox read-deny setting of yours, linked from your Claude Code configuration" : ""}, or kept by a git filter) \u2014 at a name no step of this upload put it under, so something else wrote into the index copy this upload works in while it ran. Retry; if it recurs, check what else is running in this checkout.`;
  let u = r("alias");
  if (u.length > 0)
    return `Not uploading this working tree: its uncommitted changes include paths shaped like Windows 8.3 short names (${Oe(u)}), which can open a different file than they name. Rename or remove them \u2014 committing them as they stand would put whatever they open into git \u2014 then retry.`;
  let f = r("hardlinked");
  if (f.length > 0)
    return `Not uploading this working tree: ${f.length} changed ${P(f.length, "file has", "files have")} a second hard link (${Oe(f)}) \u2014 another name for what may be a file outside this tree, linked in without reading it \u2014 so ${P(f.length, "it is", "they are")} never read for an upload. Remove the extra link (or commit the file if it is yours), then retry.`;
  let h = r("unexamined");
  if (h.length > 0)
    return `Not uploading this working tree: ${h.length} changed ${P(h.length, "file")} could not be examined where ${P(h.length, "it stands", "they stand")} (${Oe(h)}) \u2014 a directory above could not be inspected, the name is not valid UTF-8, or the entry could not be read \u2014 so whether another name leads outside this tree cannot be told. Check the path (ls -la along it), or commit the change if it is yours, then retry.`;
  let g = r("added"),
    y = r("changed"),
    _ = r("resurrected");
  return [
    `Not uploading this working tree: its uncommitted changes include ${e.length} ${P(e.length, "file")} named like credentials or keys${n ? ", covered by a Read rule or a sandbox read-deny setting of yours, or linked from your Claude Code configuration" : ""} (${Oe(e.map(({ path: k }) => k))}).`,
    ...(g.length > 0
      ? [
          `${Oe(g)} ${P(g.length, "was", "were")} added to git's index but never committed: unless you meant to start tracking ${P(g.length, "it", "them")}, take ${P(g.length, "it", "them")} back out with ` +
            "`git rm --cached -- <file>` (the file itself stays on disk) \u2014 if you did not add " +
            `${P(g.length, "it", "them")} yourself, something else did.`,
        ]
      : []),
    ...(y.length > 0
      ? [
          `${Oe(y)} ${P(y.length, "differs", "differ")} from what is committed: commit the change if it belongs in git; if ` +
            "`git status` shows no change there, running it once settled the difference \u2014 retry; if git should not be tracking " +
            `${P(y.length, "that file", "those files")} at all, this checkout's history was rewritten \u2014 see ` +
            "`git log -- <file>`.",
        ]
      : []),
    ...(_.length > 0
      ? [
          `${Oe(_)} ${P(_.length, "is", "are")} committed but removed from the index while the file is, or may still be, on disk: commit the removal, or if you never committed ${P(_.length, "it", "them")}, see \`git log -- <file>\` for who did.`,
        ]
      : []),
    "Then retry.",
  ].join(" ");
}
function In(e) {
  return e === null ? "?" : wn(e);
}
async function Lzd(e, n) {
  let r = Uo("hipaa") ? "refused_hipaa" : Uo("ldr") ? "refused_ldr" : void 0;
  if (r !== void 0)
    return (
      l("tengu_ccr_bundle_upload", { outcome: w(r) }),
      m("teleport_git_bundle_upload", r),
      {
        success: !1,
        error:
          "Cloud sessions started from an uploaded copy of this working tree are disabled by your organization's policy. Start the session from a GitHub repository source instead.",
        failReason: "refused",
      }
    );
  let i = n?.cwd ?? fe(),
    o = n?.currentBranchOnly === !0,
    u = lo(i);
  if (!u)
    return (
      l("tengu_ccr_bundle_upload", { outcome: w("not_a_repo") }),
      m("teleport_git_bundle_upload", "not_a_repo"),
      { success: !1, error: "Not in a git repository", failReason: "not_a_repo" }
    );
  let f = n?.hardenForDeviceSessions === !0,
    h =
      n?.hardenForDeviceSessions === void 0 && E() !== "windows"
        ? zd()
        : { requested: !1, ignored: !1 },
    g = n?.hardenForDeviceSessions ?? !jkr(),
    y = !f && (n?.previousCaptureServes ?? jkr());
  if (h.requested)
    t(
      "[gitBundle] CLAUDE_CODE_LEGACY_BUNDLE is not honoured on macOS and Linux: the default upload method runs",
      { level: "warn" },
    );
  let _ = g
      ? {
          hardened: !0,
          ...HFr(),
          ...(h.ignored && { legacy_switch_ignored: !0 }),
          ...(h.requested && { legacy_switch_retired: !0 }),
        }
      : { legacy_bundle: !0 },
    k = () => (
      l("tengu_ccr_bundle_upload", {
        outcome: w("admin_dir_failed"),
        admin_dir_reason: w("path_misread"),
        ..._,
      }),
      m("teleport_git_bundle_upload", "admin_dir_failed"),
      {
        success: !1,
        error:
          "Not uploading this working tree: a folder with a backslash (\\) in its name is in its path (as written or with links followed) or in the path of the folder Claude Code was started in. Claude Code would read the backslash as a folder separator and check a different folder. Rename that folder, then start Claude Code again.",
        failReason: "refused",
      }
    );
  if (Nf(u) || Ias()) return k();
  let R = g ? await dd(u).catch(() => null) : u;
  if (R === null)
    return (
      l("tengu_ccr_bundle_upload", {
        outcome: w("admin_dir_failed"),
        admin_dir_reason: w("unresolved_root"),
        ..._,
      }),
      m("teleport_git_bundle_upload", "admin_dir_failed"),
      {
        success: !1,
        error:
          "Not uploading this working tree: its own path could not be resolved just now (a link on the way to it changed or could not be read), so nothing was uploaded this way; retry from the directory itself.",
        failReason: "refused",
      }
    );
  if (Nf(R)) return k();
  await using O = Era();
  let I = g ? await Qd(O, R) : null;
  if (I !== null && IXn(I) === "none")
    l("tengu_ccr_bundle_root_names_no_object", { device_zero: I.startsWith("0:") });
  let x = g ? KUo(R) : [],
    A = Rea(u, n?.rootAnchors);
  if (A !== null)
    return (
      l("tengu_ccr_bundle_upload", { outcome: w("refused_home_root"), root_kind: p(A), ..._ }),
      m("teleport_git_bundle_upload", "refused_home_root"),
      { success: !1, error: $d[A], failReason: "git_dir_tampered" }
    );
  let v = cbl(),
    T = [v.stash, v.root],
    z = n?.signal,
    K = g ? AbortSignal.timeout(hd) : void 0,
    q = Date.now(),
    F = K === void 0 ? z : z === void 0 ? K : AbortSignal.any([z, K]),
    N = new KEn("operation"),
    de = (M) => {
      let te = { phase: p(M), elapsed_ms: Date.now() - q };
      if (z?.aborted === !0 || K?.aborted !== !0)
        return (
          l("tengu_ccr_bundle_upload", {
            ..._,
            outcome: w("aborted"),
            current_branch_only: o,
            ...te,
          }),
          { success: !1, error: "Bundle cancelled" }
        );
      return (
        l("tengu_ccr_bundle_upload", {
          ..._,
          outcome: w("build_budget_expired"),
          current_branch_only: o,
          ...te,
        }),
        m("teleport_git_bundle_upload", "build_budget_expired"),
        {
          success: !1,
          error:
            "Preparing the upload took too long and was stopped (a file in this checkout that git reads, such as a .gitattributes, may be a pipe or otherwise blocking). Check the checkout, then retry.",
          failReason: "git_error",
        }
      );
    };
  await using Te = Era();
  let Z = g
    ? await WGs(u, F, {
        linkedTrees: !0,
        bound: f,
        startsInProject: n?.startsInProject,
        perWorktreeConfig: "serve",
        probes: N,
        holder: Te,
      })
    : void 0;
  if (g && F?.aborted) return de("layout_read");
  let he = Z?.kind === "read" ? Fql(Z.layout, R, I) : "the_same";
  if (he !== "the_same") return Yt({ on: "root_at_layout_read", folderRead: he });
  let Se =
      Z?.kind === "read" && Z.layout.checkout === "linked"
        ? zEn(Z.layout.commonDir)
        : Z?.kind === "tampered" && Fn(Z.gitDir)
          ? zEn(Ze(Ze(Z.gitDir)))
          : null,
    oe = Se === null ? [] : KUo(Se),
    V = C([...x, ...oe]),
    pe = x[0] !== void 0 ? xd(x[0]) : oe[0] !== void 0 ? Cd(oe[0]) : null,
    Re = g && pe === null ? VGs(R) : null,
    ye =
      Re !== null
        ? `${Ar(Re, R)} and this checkout is inside it, so a Claude Code session started there can write this checkout\u2019s git files`
        : g && pe === null && Se !== null
          ? Td(Se)
          : null,
    _e = Z?.kind === "read" ? Z.layout.worktreeConfig : void 0,
    $e = f || pe !== null || ye !== null || _e !== void 0;
  if (Z?.kind === "tampered") {
    t(`[gitBundle] Refusing to bundle: misplaced ${Z.misplaced}`);
    let M = Id(Z.misplaced),
      te = M === null ? "git_dir_tampered" : `unsupported_${M}`,
      re = Z.misplaced === "git_file" ? await Wd(u) : null,
      ae =
        M === null || f || (!y && Ro(Z))
          ? { handedBack: !1, refusedAs: Z, notThePreviousWay: "" }
          : y
            ? await Ed(R, Z, pe, ye)
            : { handedBack: !0 },
      Q = ae.handedBack,
      De = Q && y ? oo({ workTree: u }) : null;
    if (De !== null)
      return (
        l("tengu_ccr_bundle_upload", {
          ..._,
          outcome: w("admin_dir_failed"),
          steering: p(De.kind),
          enclosed: V.length > 0,
        }),
        m("teleport_git_bundle_upload", "admin_dir_failed"),
        { success: !1, error: _r(De), failReason: "refused" }
      );
    let se = ae.handedBack ? Z : ae.refusedAs;
    if (
      (l("tengu_ccr_bundle_upload", {
        ..._,
        outcome: p(te),
        tampered_on: p(se.misplaced),
        ...(se.unexamined && { unexamined: !0 }),
        ...(se.keptBy !== void 0 && { refs_kept_by: p(se.keptBy) }),
        ...(se.writable !== void 0 && { writable_config: p(se.writable) }),
        ...(se.includedBy !== void 0 && { included_by: p(se.includedBy) }),
        ...(se.detail !== void 0 && { worktree_check: p(se.detail) }),
        ...(!ae.handedBack && ae.screened !== void 0 && { unlisted_config: p(ae.screened) }),
        ...(!ae.handedBack && ae.belowHomeCheckout === !0 && { below_home_checkout: !0 }),
        ...(M !== null && { fallback_eligible: Q, ...(!f && { enclosed: V.length > 0 }) }),
        ...(re !== null && { git_file_kind: p(re) }),
      }),
      ae.handedBack && M !== null)
    )
      return { ...Nd(M, fo(go(Z))), ...(re !== null && { gitFileKind: re }) };
    return (
      m(
        "teleport_git_bundle_upload",
        se.misplaced === "included_config" && se.writable !== void 0
          ? `${te}_${se.writable}${se.includedBy === void 0 ? "" : `_by_${se.includedBy}`}`
          : se.misplaced === "linked_worktree" && se.detail !== void 0
            ? `${te}_${se.detail}`
            : te,
      ),
      {
        success: !1,
        error:
          fo({ ...go(se), ...(Cr(se) && { dotGitEntry: await Io(R) }) }) +
          (ae.handedBack || !y || M === null || se.unexamined ? "" : Kt(ae.notThePreviousWay)),
        failReason: "git_dir_tampered",
      }
    );
  }
  if (Z?.kind === "failed") {
    if (
      (t(`[gitBundle] could not read the checkout's git layout: ${Z.detail.slice(0, 200)}`),
      Z.why === "changed_under_hold")
    )
      return Yt({ on: "changed_under_hold", unopened: Z.unopened });
    if (Z.why === "settings_unreadable")
      return (
        l("tengu_ccr_bundle_upload", {
          ..._,
          outcome: w("admin_dir_failed"),
          steering: w("unreadable"),
        }),
        m("teleport_git_bundle_upload", "admin_dir_failed"),
        { success: !1, error: _r({ kind: "unreadable" }), failReason: "refused" }
      );
    let M = Z.why === "git_not_found",
      te = Z.why === "changed_under_read",
      re = M ? "git_not_on_path" : (Z.cause ?? "wip_unreadable");
    if (
      (l("tengu_ccr_bundle_upload", {
        ..._,
        outcome: p(re),
        ...(te && { changed_under_read: !0 }),
        ...(M && bra() && { git_script_wrapper_only: !0 }),
      }),
      m("teleport_git_bundle_upload", re),
      Z.cause !== void 0)
    )
      return { success: !1, error: $o[Z.cause], failReason: "git_error" };
    return M
      ? f
        ? {
            success: !1,
            error: `Not uploading this working tree: git was not found on the PATH this process was started with once the directories a cloud session can write here were left out (those inside this checkout or a checkout enclosing it, such as a worktree\u2019s main checkout; those below your home directory when it is, or lies inside, a git checkout${Rd(R)}; a session temp directory; or one whose git links into them). Install git outside those, or put that directory on PATH, then retry.${kra()} ${wra}`,
            failReason: "refused",
          }
        : {
            success: !1,
            error: `git was not found on the PATH this process was started with, so nothing was uploaded. Install git, or put its directory on PATH, then retry.${kra()}`,
            failReason: "git_error",
          }
      : te
        ? {
            success: !1,
            error:
              "This linked worktree\u2019s git files, in its repository\u2019s .git directory, changed while they were being read (removed, moved or replaced meanwhile), so nothing was uploaded. Retry; if it keeps happening, check what else is changing that .git directory.",
            failReason: "git_error",
          }
        : {
            success: !1,
            error:
              "Could not read where git keeps this checkout, so nothing was uploaded. Run `git rev-parse --git-dir --show-toplevel` here (it changes nothing) to see what git says, then retry.",
            failReason: "git_error",
          };
  }
  let J = Z?.layout;
  if (J !== void 0 && !Oql(J) && Sra(o3(void 0)) === null)
    return (
      l("tengu_ccr_bundle_upload", { ..._, outcome: w("ambiguous_filter_driver") }),
      m("teleport_git_bundle_upload", "ambiguous_filter_driver"),
      {
        success: !1,
        error:
          'Not uploading this working tree: your git configuration defines a filter driver named "unset" or "unspecified" (a file your configuration includes counts too, even one included only for other repositories), and git reports files that use such a driver as having no filter, so they would be uploaded as they are on disk, without the filter. Nothing was uploaded. Rename the driver in your git configuration, and in any attributes file that uses it, then retry.',
        failReason: "refused",
      }
    );
  let rt = J?.checkout === "linked",
    _t = J ? await GUo(J, T) : null;
  if (_t !== null) return Yt({ on: "mid_build", fault: _t });
  let Fe = J !== void 0 && (await Jd(u, J, F, N));
  if (g && F?.aborted) return de("promisor_probe");
  if (Fe)
    t("[gitBundle] partial clone \u2014 bundling a snapshot of the working tree, without history");
  let ne = $e && J !== void 0 ? oo(J) : null;
  if (ne !== null)
    return (
      l("tengu_ccr_bundle_upload", {
        ..._,
        outcome: w("admin_dir_failed"),
        steering: p(ne.kind),
        steered_by: me(
          ne.kind === "unreadable" ? void 0 : Gua.find((M) => M === ne.name.toUpperCase()),
        ),
      }),
      m("teleport_git_bundle_upload", "admin_dir_failed"),
      { success: !1, error: _r(ne), failReason: "refused" }
    );
  let ve = g || n?.refuseCredentialNamedInStash === !0,
    Ve = ve ? nGe() : Fp();
  await using ue = J !== void 0 ? await Mql(u, J, F, N, "own") : void 0;
  if (ue?.kind === "failed") {
    if (F?.aborted) return de("admin_dir");
    if (
      (t(`[gitBundle] could not set up the private git dir: ${ue.detail.slice(0, 200)}`),
      ue.cause === "attribute_source")
    ) {
      let { kind: ae } = ue.source;
      return (
        l("tengu_ccr_bundle_upload", {
          ..._,
          outcome: w("attribute_source_unread"),
          attribute_source: p(ae),
          linked_worktree: rt,
        }),
        m("teleport_git_bundle_upload", "attribute_source_unread"),
        { success: !1, error: Bd(ue.source), failReason: "refused" }
      );
    }
    l("tengu_ccr_bundle_upload", {
      ..._,
      outcome: w("admin_dir_failed"),
      linked_worktree: rt,
      admin_dir_reason: p(ue.reason),
      admin_dir_cause: p(ue.cause),
      ...(!f && { enclosed: V.length > 0 }),
    }),
      m("teleport_git_bundle_upload", "admin_dir_failed");
    let M = Cc(ho(ue.detail), qt),
      te = !y
        ? ""
        : pe !== null
          ? Kt(pe)
          : _e === "extension"
            ? Kt(
                "its repository has per-worktree configuration switched on (extensions.worktreeConfig, which git sparse-checkout sets)",
              )
            : _e === "inert"
              ? Kt(
                  "a per-worktree configuration file (config.worktree) stands in its administrative entry",
                )
              : rt
                ? Kt("a linked working tree is uploaded under that private directory only")
                : "";
    return {
      success: !1,
      error:
        ue.cause === "symbolic_head"
          ? `Not uploading this working tree: ${M}. Nothing was uploaded.${io.symbolic_head}`
          : ue.cause === "placement"
            ? `Not uploading this working tree this way: the private git directory the upload must trust would stand where a cloud session can write \u2014 ${M}. Nothing was uploaded; retry once that is changed.`
            : ue.cause === "home"
              ? `Could not prepare a private git directory for the upload (${M}), so nothing was uploaded. It is kept under your configuration home: check that ${ke(ue.home)} is a writable directory of yours, and that ${ke(lt(ue.home, "seed-admin"))}, if it exists, is a directory only you can write. Look at it first: ls -ld, with no / after the name (tab completion adds one, and with it a link to a folder shows as a plain folder). A directory there holds scratch only and can be removed (rm -r, again with no /). A link or a file there is removed by its name (rm, with no -r and no / after the name). Then retry.${te}`
              : `Could not prepare a private git directory for the upload (${M}), so nothing was uploaded. The upload builds from private copies of this checkout\u2019s HEAD, index and refs, and copies them only when they are ordinary files (no links, one name each).${io[ue.cause]}${te}`,
      failReason: "refused",
    };
  }
  let bt = (M) => {
      let te = J === void 0 ? void 0 : Hql(J, N.screenMemo);
      if (te === void 0) return null;
      return (
        l("tengu_ccr_bundle_upload", {
          ..._,
          outcome: w("config_level_not_read"),
          config_level: p(te),
          config_level_asked: p(M),
        }),
        m("teleport_git_bundle_upload", "config_level_not_read"),
        {
          success: !1,
          error: `Not uploading this working tree: ${te} names a git configuration file that a Claude Code session could change, so the git that this upload runs does not read it, and a file git would change before storing it (to encrypt it, for example) could be uploaded as it is on disk. Move its settings into ${te === "GIT_CONFIG_GLOBAL" ? "~/.gitconfig" : "git\u2019s default system file"} and remove ${te} from your shell or your Claude Code settings; or keep the file outside this checkout, any checkout around it or around your home directory, Claude Code\u2019s temp folder, and any folder that settings open to sessions. Then start Claude Code again.`,
          failReason: "refused",
        }
      );
    },
    Qe = bt("before_build");
  if (Qe !== null) return Qe;
  if (J !== void 0 && ue?.kind === "made")
    J = { ...J, adminDir: ue.path, borrowedObjects: ue.borrowedObjects };
  let Bt = J ? await GUo(J, T) : null;
  if (Bt !== null) return Yt({ on: "mid_build", fault: Bt });
  if (!g) {
    let M = await gv(u, ["for-each-ref", "--format=%(refname)", "refs/seed/"], {
      hardened: g,
      probes: N,
    });
    if (M.code !== 0)
      t(
        `[gitBundle] could not list refs/seed/ (${M.code}), so private refs a killed build left are not swept this run (the two fixed names still are): ${wt(M.stderr, g)}`,
      );
    let te = C([
      YKn,
      XKn,
      ...ubl(
        M.code === 0
          ? M.stdout
              .split(`
`)
              .filter((re) => re !== "")
          : [],
      ),
    ]);
    for (let re of te) {
      let ae = await Nn(u, ["-d", re], { hardened: g, layout: void 0, probes: N });
      if (ae.code !== 0)
        t(`[gitBundle] could not sweep a stale seed ref: ${ae.stderr.slice(0, 200)}`);
    }
  }
  let kt = await gv(u, ["rev-parse", "--verify", "--quiet", "HEAD"], {
      hardened: g,
      layout: J,
      probes: N,
      ...(g && { signal: F }),
    }),
    It = kt.code === 0,
    Vt = kt.exitCode === 1,
    Jt = kt.exitCode === void 0 && kt.stderr === "",
    He = await gv(u, ["for-each-ref", "--count=1", "refs/heads/", "refs/tags/"], {
      hardened: g,
      layout: J,
      probes: N,
      ...(g && { signal: F }),
    });
  if (g && F?.aborted) return de("ref_probe");
  if (He.code === 0 && He.stdout.trim() === "" && !It)
    return (
      l("tengu_ccr_bundle_upload", { ..._, outcome: w("empty_repo"), current_branch_only: o }),
      m("teleport_git_bundle_upload", "empty_repo"),
      {
        success: !1,
        error: "Repository has no local branch, tag, or checkout to seed from yet",
        advice: Zd,
        failReason: "empty_repo",
      }
    );
  let Ue =
    Vt && !o
      ? await (async () => {
          let M = {
              hardened: g,
              layout: J,
              probes: N,
              signal: F,
              ...(!g && { env: { ...H0t, GIT_NO_LAZY_FETCH: "1", ...aSt(n?.pinnedIndexFile) } }),
            },
            te = g ? [] : Ehe,
            re = await gv(u, [...te, "hash-object", "-t", "tree", "--stdin"], { ...M, input: "" }),
            ae = await gv(
              u,
              [
                ...te,
                "for-each-ref",
                `--count=${yr + 1}`,
                "--sort=-creatordate",
                "--format=%(if)%(*objecttype)%(then)%(*objecttype)%(else)%(objecttype)%(end) %(objectname)",
                "refs/heads/",
                "refs/tags/",
              ],
              M,
            ),
            Q = async (W) => {
              let Y = await gv(u, [...te, ...W], M);
              return Y.exitCode === 1 ? !0 : Y.exitCode === 0 || Y.code === 0 ? !1 : null;
            },
            De = (W) =>
              Q(["diff-index", "--cached", "--quiet", "--ita-invisible-in-index", W, "--"]),
            se =
              ae.code === 0
                ? ae.stdout
                    .split(`
`)
                    .flatMap((W) => {
                      let [Y, le] = W.split(" ");
                      return Y === "commit" && le !== void 0 ? [le] : [];
                    })
                : null,
            it = re.code === 0 ? await De(re.stdout.trim()) : null,
            Xe = async (W) => {
              if (W.length === 0) return !1;
              let Y = await De(`${W[0]}^{tree}`);
              return Y === null ? null : Y ? Xe(W.slice(1)) : !0;
            };
          if (it === !1) return "empty";
          if (it === null || se === null) return "unread";
          let Ie = await Xe(se.slice(0, yr));
          if (!Ie) return Ie === null ? "unread" : se.length > yr ? "over_cap" : "off_branch";
          let ut = g ? null : await Cn(u, F),
            D =
              ut?.ok === !1
                ? null
                : await Q([...(ut?.off ?? []), "--no-optional-locks", "diff-files", "--quiet", eS]);
          return D === null ? "worktree_unread" : D ? "unstaged" : "on_branch";
        })()
      : void 0;
  if (F?.aborted) return de("ref_probe");
  if (
    Ue === "off_branch" ||
    Ue === "over_cap" ||
    Ue === "unstaged" ||
    Ue === "unread" ||
    Ue === "worktree_unread"
  )
    return (
      l("tengu_ccr_bundle_upload", {
        ..._,
        outcome: w("empty_repo"),
        current_branch_only: o,
        unborn_staged: Ue !== "unstaged" && Ue !== "worktree_unread",
        unborn_index: p(Ue),
      }),
      m("teleport_git_bundle_upload", "empty_repo"),
      {
        success: !1,
        error: "The current branch has no commits yet",
        advice: Xt,
        failReason: "empty_repo",
      }
    );
  let ze = 0,
    j = J
      ? await Mi(u, J, {
          signal: F,
          probes: N,
          onNamesWindowsCannotHold: (M) => {
            ze = M;
          },
          onOpenRefusedAtTheLook: (M) => {
            l("tengu_ccr_bundle_look_open_refused", { files: M });
          },
          leaveOutUncommittedCredentialFiles: !0,
          alsoLeaveOut: await po(n?.withholdFor, u, J.workTree),
          neverRead: await po(n?.neverReadFor, u, J.workTree),
          maxStagedBytes: 2 * Er(),
        })
      : await Gi(u, It || Jt, F, n?.pinnedIndexFile),
    Ee = ze > 0 ? { ..._, names_windows_cannot_hold: ze } : _;
  if (F?.aborted) return de("wip_stash");
  if (j.kind === "created" && J === void 0 && n?.refuseCredentialNamedInStash === !0) {
    let M = await Hd(u, j.commit, F, await n?.withholdFor?.(u));
    if (F?.aborted) return de("wip_stash");
    if (M === null || M.length > 0)
      return (
        l("tengu_ccr_bundle_upload", {
          ...Ee,
          outcome: w("uncommitted_credentials"),
          refused_paths: M?.length ?? 0,
          refused_unexamined: U(M ?? [], ({ why: te }) => te === "unexamined"),
          refused_on: w("stash_trees"),
        }),
        m("teleport_git_bundle_upload", "uncommitted_credentials"),
        {
          success: !1,
          error:
            M === null
              ? "Not uploading this working tree: the uncommitted changes just captured could not be listed back, so they cannot be checked for files that must stay on this machine \u2014 retry."
              : xr(M, n?.withholdFor !== void 0),
          failReason: "uncommitted_credentials",
        }
      );
  }
  if (j.kind === "refused")
    return (
      t(
        `[gitBundle] Refusing to stash: ${j.refused.length} forged path(s), or credential-named path(s) that reached a built tree`,
      ),
      l("tengu_ccr_bundle_upload", {
        ...Ee,
        outcome: w("uncommitted_credentials"),
        credential_paths: j.refused.length,
        refused_on: p(j.decidedOn),
      }),
      m("teleport_git_bundle_upload", "uncommitted_credentials"),
      {
        success: !1,
        error: xr(j.refused, n?.withholdFor !== void 0),
        failReason: "uncommitted_credentials",
      }
    );
  if (j.kind === "failed" && j.step === "path-encoding") {
    l("tengu_ccr_bundle_upload", { ...Ee, outcome: w("wip_path_encoding") }),
      m("teleport_git_bundle_upload", "wip_path_encoding");
    let M =
      "A changed file in this checkout has a name \u2014 or a changed symbolic link a target \u2014 that is not valid UTF-8, which this upload cannot carry yet. Commit or rename it, then retry.";
    return { success: !1, error: M, advice: M, failReason: "stash_failed" };
  }
  if (
    j.kind === "failed" &&
    (j.step === "verify" || j.step === "refused-name" || j.step === "rewritten")
  )
    return (
      t(
        `[gitBundle] the checkout's git directory holds what git never wrote (${j.step}): ${j.detail.slice(0, 200)}`,
      ),
      l("tengu_ccr_bundle_upload", { ...Ee, outcome: w("wip_tampered"), wip_step: p(j.step) }),
      m("teleport_git_bundle_upload", "wip_tampered"),
      {
        success: !1,
        error:
          j.step === "verify"
            ? "Not uploading this working tree: its git directory holds an object that is not what its id names \u2014 something other than git wrote it there (`git fsck` usually names it). Nothing was uploaded; repair or re-clone the repository, then retry."
            : j.step === "rewritten"
              ? "Not uploading this working tree: the scratch copy of the index this upload works in was changed by another process while the upload ran. Nothing was uploaded; retry, and if it recurs check what else is running in this checkout."
              : `Not uploading this working tree: its git index names a path git itself refuses to write (a ".git"-like or "git~1" name) \u2014 something other than git put it there. ${yt}`,
        failReason: "git_dir_tampered",
      }
    );
  if (j.kind === "failed" && j.step === "malformed-tree") {
    t(
      `[gitBundle] a committed tree is stored in a form git no longer writes: ${j.detail.slice(0, 200)}`,
    ),
      l("tengu_ccr_bundle_upload", { ...Ee, outcome: w("wip_legacy_tree") }),
      m("teleport_git_bundle_upload", "wip_legacy_tree");
    let M = `the committed tree for ${ji(j.detail)} is stored in a form git reads but does not itself write (some old tools wrote trees this way: entries out of order, or an unknown file mode). Commit a change to any file ${j.detail === "" ? "at the top of the checkout" : "in that directory"} so git rewrites the tree, then retry.`;
    return {
      success: !1,
      error: `Not uploading this working tree: ${M}`,
      advice: M,
      failReason: "stash_failed",
    };
  }
  if (j.kind === "failed" && gd.includes(j.step))
    return (
      t(
        `[gitBundle] could not read the checkout's uncommitted state (git ${j.step}): ${j.detail.slice(0, 200)}`,
      ),
      l("tengu_ccr_bundle_upload", { ...Ee, outcome: w("wip_unreadable") }),
      m("teleport_git_bundle_upload", "wip_unreadable"),
      {
        success: !1,
        error:
          "Could not read the uncommitted changes of this checkout with git before uploading them (HEAD or the index is not in a state git reports on cleanly), so nothing was uploaded. Check `git status` here, then retry.",
        failReason: "git_error",
      }
    );
  if (
    j.kind === "failed" &&
    (j.step === "write-tree" || j.step === "read-tree") &&
    Fe &&
    j.said === "object_missing"
  )
    return (
      l("tengu_ccr_bundle_upload", {
        ...Ee,
        outcome: w("stash_failed"),
        wip_step: p(j.step),
        current_branch_only: o,
        partial_clone: !0,
      }),
      m("teleport_git_bundle_upload", "stash_failed"),
      { success: !1, error: _o, failReason: "git_error" }
    );
  if (j.kind === "failed") {
    t(
      `[gitBundle] could not capture uncommitted changes (git ${j.step}): ${j.detail.slice(0, 200)}`,
    ),
      l("tengu_ccr_bundle_upload", {
        ...Ee,
        outcome: w("stash_failed"),
        wip_step: p(j.step),
        ...(j.silent && { wip_silent: !0 }),
        ...(j.said !== void 0 && { git_said: p(j.said) }),
        current_branch_only: o,
      }),
      m("teleport_git_bundle_upload", "stash_failed");
    let M = g ? Cc(ho(j.detail), qt) : j.detail,
      te =
        j.said === "unmerged"
          ? "This checkout has an unfinished merge or rebase (git status lists the conflicted files): resolve or abort it here first, or start the session from a branch with --ref."
          : j.said === "index_locked"
            ? "Another git process is running in this checkout; retry in a moment."
            : j.said === "object_missing"
              ? "Retry; if it stops here again, run `git fsck` in this checkout."
              : j.said === "own_filter_file"
                ? "git status and git add run that filter with your access, so if you don't recognize it, look at the repository's git config first. Then run git status, commit the files you really changed (git add <file>, then git commit), and retry. Don't remove a filter that encrypts these files: they would upload unencrypted."
                : j.said === "own_config_refused"
                  ? "Check the repository's git config, then retry. If you don't recognize that setting, remove it: a tool or checkout you don't trust may have written it."
                  : void 0,
      re = !g
        ? j.silent
          ? "Retry; if it stops here again, run `git --version` here to see whether git starts."
          : (te ?? Xt)
        : j.step === "scratch-index"
          ? "A scratch copy of the index could not be written (next to .git/index, under ~/.claude/seed-admin, or under the temporary directory); check the disk and permissions there, then retry."
          : j.step === "stage"
            ? "A changed file could not be copied for upload as it stands (too large in total, still being written, or not a plain file); commit or stash such files, then retry. If nothing here is really uncommitted (a copied or restored checkout), run git status once so git refreshes its index, then retry."
            : j.step === "check-attr"
              ? j.detail === pr
                ? ze > 0
                  ? mo(ze)
                  : "HEAD's .gitattributes rules could not be read reliably: retry first. If it stops here again, save each committed .gitattributes above a changed file as plain UTF-8 text with no byte-order mark (one saved as UTF-16 stops it, for example, and so does one that git lists as a submodule) and commit that; or commit all your changes; or check the repository's objects (git fsck)."
                : "The attributes in force could not be vouched for: in .git/info/attributes, move any filter rules, attribute macros or quoted patterns into a .gitattributes file and shorten any line of 2,048 bytes or more (or remove .git/info/attributes), or commit your changes first, then retry."
              : (te ?? (ze > 0 ? mo(ze) : Xt));
    return {
      success: !1,
      error: `Could not capture uncommitted changes (git ${j.step}: ${M}). ${re}`,
      advice: re,
      failReason: "stash_failed",
    };
  }
  let Ke = j.kind === "created",
    Pe = j.kind === "created" || j.kind === "none" ? j.leftOut.map(({ path: M }) => M).sort() : [],
    Zt =
      j.kind === "created" || j.kind === "none"
        ? U(j.leftOut, ({ why: M }) => M === "unstable")
        : 0,
    et = j.kind === "created" ? [...j.deletedUnstaged].sort() : [];
  if (Pe.length > 0)
    t(
      `[gitBundle] ${Pe.length} uncommitted path(s) kept out of the WIP commit (credential-named, hard-linked, filtered, or changed while read)`,
    );
  if (Ke) {
    t(`[gitBundle] Captured WIP as stash ${j.commit}`);
    let M = J ? await GUo(J, T) : null;
    if (M !== null) return Yt({ on: "mid_build", fault: M });
    let te = await Nn(u, [v.stash, j.commit], {
      hardened: g,
      layout: J,
      probes: N,
      ...(g && { signal: F }),
    });
    if (te.code !== 0)
      return F?.aborted
        ? de("seed_refs")
        : el(te.stderr, J?.adminDir, Ee, { held_ref: w("stash"), git_exit_code: te.code });
  }
  let Ot = g && E() !== "windows" && dn(),
    Et = null,
    Ye = ve ? "" : oct("ccr-seed", ".bundle");
  try {
    if (ve) {
      try {
        Et = await Wr("claude-seed", Ot ? await zr(Ve) : Ve);
      } catch (D) {
        return (
          t(`[gitBundle] no private bundle directory: ${d(D)}`),
          l("tengu_ccr_bundle_upload", { ...Ee, outcome: w("git_error"), current_branch_only: o }),
          m("teleport_git_bundle_upload", "git_error"),
          {
            success: !1,
            error: "Could not create a private directory for the bundle.",
            failReason: "git_error",
          }
        );
      }
      Ye = Et.path;
    }
    let M = `${Ye}.relabelled`,
      te = Er(),
      re = await bd(u, F, J ? { layout: J } : null, N);
    if (re !== "not_shallow") t(`[gitBundle] shallow repository: ${_d[re]}`);
    let ae = Date.now(),
      Q =
        re === "unborn_cut"
          ? {
              ok: !1,
              error:
                "The current branch has no commits yet, and the other branches of this shallow clone are cut short, so nothing here can be bundled; commit first, or deepen the clone (git fetch --unshallow)",
              failReason: "empty_repo",
            }
          : await So(u, Ye, {
              maxBytes: te,
              seedRefs: v,
              relabelledPath: M,
              hasStash: Ke,
              ...(j.kind === "created" && { stashCommit: j.commit }),
              leftOutCount: Pe.length,
              withheldByRules: n?.withholdFor !== void 0,
              currentBranchOnly: o,
              headResolves: It,
              hardened: g,
              onStdout: Ot,
              layout: J,
              signal: F,
              probes: N,
              baseRef: n?.baseRef,
              forceScope: Fe || re === "cut" ? "squashed" : n?.forceScope,
              partialClone: Fe,
              skipAllRefs: re === "complete" || re === "cut",
              bindJudgedStash: n?.refuseCredentialNamedInStash === !0,
            });
    if (!Q.ok) {
      if (g && F?.aborted) return de("bundle_create");
      t(`[gitBundle] ${Q.error}`);
      let D = z?.aborted === !0,
        W = Q.heldSeedRef
          ? "seed_ref_held"
          : Q.refsChanged
            ? "bundle_refs_changed"
            : (Q.gitRefused ?? Q.failReason),
        Y = W === "git_dir_tampered" && J !== void 0 ? await GUo(J, T) : null,
        le = Y ?? W;
      if (
        (l("tengu_ccr_bundle_upload", {
          ...Ee,
          outcome: D ? w("aborted") : p(le),
          max_bytes: te,
          size_bytes: Q.sizeBytes,
          current_branch_only: o,
          ...(Q.failReason === "git_dir_tampered" && { tampered_on: w("mid_build") }),
          ...(Q.heldSeedRef !== void 0 && {
            held_ref: w("root"),
            git_exit_code: Q.heldSeedRef.exitCode,
          }),
          ...(Q.promisorFallback && { promisor_fallback: !0 }),
          ...(Q.failReason === "git_error" && bra() && { git_script_wrapper_only: !0 }),
          shallow_repository: re !== "not_shallow",
          shallow_head: re === "cut",
          build_ms: Date.now() - ae,
        }),
        !D)
      )
        m("teleport_git_bundle_upload", le);
      return {
        success: !1,
        error: Y === null ? Q.error : No[Y],
        ...(Q.failReason === "empty_repo" && re !== "unborn_cut" && { advice: Xt }),
        failReason: Q.failReason,
      };
    }
    if (n?.signal?.aborted)
      return (
        l("tengu_ccr_bundle_upload", {
          ...Ee,
          outcome: w("aborted"),
          max_bytes: te,
          current_branch_only: o,
          build_ms: Date.now() - ae,
        }),
        { success: !1, error: "Bundle cancelled" }
      );
    l("tengu_ccr_bundle_built", {
      scope: p(Q.scope),
      size_bytes: Q.size,
      has_wip: Ke,
      current_branch_only: o,
      build_ms: Date.now() - ae,
    }),
      n?.onBundled?.({ sizeBytes: Q.size, scope: Q.scope });
    let De, se;
    if (ve) {
      let D = await Kr(Q.path, te);
      if (D.kind !== "read") {
        let W = D.kind === "too_large" ? `bundle grew to ${D.sizeBytes} bytes` : D.detail;
        return (
          t(`[gitBundle] bundle unreadable after create: ${W}`),
          l("tengu_ccr_bundle_upload", {
            ...Ee,
            outcome: w("git_error"),
            max_bytes: te,
            current_branch_only: o,
          }),
          m("teleport_git_bundle_upload", "git_error"),
          {
            success: !1,
            error: `The bundle could not be read back for upload (${Cc(ho(W), 200)}).`,
            failReason: "git_error",
          }
        );
      }
      De = D.content;
    }
    let it = bt("before_upload");
    if (it !== null) return it;
    if (De !== void 0) {
      let D = Date.now(),
        W = await qr(De, { scratchRoot: Ze(Q.path) }, (Y, le) =>
          gv(u, Y, { hardened: g, layout: J, probes: N, signal: z, ...le }),
        );
      if (((se = Date.now() - D), !W.ok)) {
        if (z?.aborted) return de("bundle_check");
        t(`[gitBundle] the bundle failed its check (${W.kind}): ${W.detail}`);
        let Y = qd(W.kind, Cc(ho(W.detail), 200));
        return (
          l("tengu_ccr_bundle_upload", {
            ...Ee,
            outcome: p(Y.outcome),
            check_failure: p(W.kind),
            check_ms: se,
            size_bytes: Q.size,
            scope: p(Q.scope),
            current_branch_only: o,
            has_wip: Ke,
            ...(Q.promisorFallback && { promisor_fallback: !0 }),
            shallow_repository: re !== "not_shallow",
            shallow_head: re === "cut",
          }),
          m("teleport_git_bundle_upload", Y.outcome),
          { success: !1, error: Y.error, failReason: Y.failReason }
        );
      }
    }
    if (!g && n?.refuseCredentialNamedInStash === !0) {
      let D = await Ad(u);
      if (D !== null)
        return (
          l("tengu_ccr_bundle_upload", {
            ...Ee,
            outcome: w("hand_back_store_planted"),
            tampered_on: p(D),
          }),
          m("teleport_git_bundle_upload", "hand_back_store_planted"),
          {
            success: !1,
            error:
              D === "unreadable"
                ? "Not uploading this working tree: its git directory could not be re-read after the capture ran, so what was packed cannot be vouched for. Inspect the checkout\u2019s .git, then retry."
                : D === "common_dir"
                  ? "Not uploading this working tree: a commondir file appeared in its git directory while the upload was prepared \u2014 git writes one only in a linked working tree\u2019s entry \u2014 so what was packed cannot be vouched for. Inspect the git directory, then retry."
                  : `Not uploading this working tree: ${D === "borrowed_objects" ? "an objects/info/alternates file" : "a reftable directory"} appeared in its git directory while the upload was prepared, so what was packed may hold another repository\u2019s history. ${yt}`,
            failReason: "git_dir_tampered",
          }
        );
    }
    let Xe = Date.now(),
      Ie = await J3l(Q.path, "_source_seed.bundle", e, {
        signal: z,
        ...(De !== void 0 && { content: De }),
        expiresInSeconds: cd,
      }),
      ut = Date.now() - Xe;
    if (!Ie.success) {
      let D = n?.signal?.aborted === !0;
      if (
        (l("tengu_ccr_bundle_upload", {
          ...Ee,
          outcome: D ? w("aborted") : w("failed"),
          upload_error_type: p(Ie.reason),
          size_bytes: Q.size,
          scope: p(Q.scope),
          current_branch_only: o,
          ...(Q.promisorFallback && { promisor_fallback: !0 }),
          shallow_repository: re !== "not_shallow",
          shallow_head: re === "cut",
          upload_ms: ut,
        }),
        !D)
      )
        m("teleport_git_bundle_upload", "upload_failed");
      return { success: !1, error: Ie.error, failReason: "upload_failed" };
    }
    if (
      (t(`[gitBundle] Uploaded ${Ie.size} bytes`),
      l("tengu_ccr_bundle_upload", {
        ...Ee,
        outcome: w("success"),
        size_bytes: Ie.size,
        scope: p(Q.scope),
        has_wip: Ke,
        current_branch_only: o,
        ...(Ue !== void 0 && { unborn_index: p(Ue) }),
        ...(g && {
          credential_paths_left_out: Pe.length,
          left_out_unstable: Zt,
          deleted_unstaged: et.length,
          partial_clone: Fe,
          withhold_rules: n?.withholdFor !== void 0,
          linked_worktree: J?.checkout === "linked",
          ...(J?.workTreeRespelled && { work_tree_respelled: !0 }),
          ...(J?.worktreeConfig === "inert" && { worktree_check: w("inert_config") }),
          private_admin_dir: J?.adminDir !== void 0,
        }),
        ...(Q.promisorFallback && { promisor_fallback: !0 }),
        shallow_repository: re !== "not_shallow",
        shallow_head: re === "cut",
        upload_ms: ut,
        ...(se !== void 0 && { check_ms: se }),
        ...!1,
      }),
      Q.scope === "head" && !o)
    )
      a("teleport_git_bundle_upload", "fallback_head");
    else if (Q.scope === "squashed") a("teleport_git_bundle_upload", "fallback_squashed");
    else c("teleport_git_bundle_upload");
    return (
      Qr(Zr(J)),
      {
        success: !0,
        fileId: Ie.fileId,
        bundleSizeBytes: Ie.size,
        scope: Q.scope,
        hasWip: Ke,
        ...(g && { leftOut: Pe, ...(et.length > 0 && { deletedHere: et }) }),
      }
    );
  } finally {
    if (Ye !== "") {
      try {
        await On(Ye);
      } catch {
        t(`[gitBundle] Could not delete ${Ye} (non-fatal)`);
      }
      await On(`${Ye}.lock`).catch(() => {}), await On(`${Ye}.relabelled`).catch(() => {});
    }
    if ((await Et?.dispose(), !J || (await iSt(J, T))))
      for (let M of T) await Nn(u, ["-d", M], { hardened: g, layout: J, probes: N });
  }
}
async function Jd(e, n, r, i) {
  let o = await gv(e, ["config", "-z", "--list"], {
    hardened: !0,
    layout: n,
    signal: r,
    probes: i,
  });
  if (o.code !== 0) return !0;
  return Ir(o.stdout);
}
function Ir(e) {
  return e.split("\x00").some((n) => {
    let r = n.indexOf(`
`),
      i = r === -1 ? n : n.slice(0, r),
      o = r === -1 ? "true" : n.slice(r + 1);
    return (
      i === "extensions.partialclone" ||
      /^remote\..*\.partialclonefilter$/s.test(i) ||
      (/^remote\..*\.promisor$/s.test(i) &&
        !["false", "no", "off", "0", ""].includes(o.toLowerCase()))
    );
  });
}
function Nn(e, n, r) {
  return gv(e, ["update-ref", "--no-deref", ...n], r);
}
var Zd =
    'Commit the files that you want the cloud session to see (git add <file>, then git commit -m "initial"), then retry.',
  Xt = "Commit the files that you changed by name (git add <file>, then git commit), then retry.";
function mo(e) {
  return `${Xt} Do not run \`git add .\` or \`git commit -a\` here: this checkout tracks ${e} file ${e === 1 ? "name" : "names"} that Windows cannot hold, which git lists as deleted, and either command would record the ${e === 1 ? "deletion" : "deletions"}.`;
}
async function Qd(e, n) {
  let r = await e.hold(n);
  return r === "not_held" ? vhe(n) : r === "gone" ? null : r.id;
}
async function po(e, n, r) {
  if (e === void 0) return;
  let i = await Promise.all((t7t(n) === r ? [n] : [n, r]).map((o) => e(o)));
  return (o) => i.some((u) => u(o));
}
function Yt(e) {
  let n =
      e.on === "mid_build"
        ? e.fault
        : e.on === "root_at_layout_read"
          ? "work_tree_replaced"
          : "git_dir_tampered",
    r = No[n];
  return (
    t(`[gitBundle] ${r}`),
    l("tengu_ccr_bundle_upload", {
      hardened: !0,
      outcome: p(n),
      tampered_on: p(e.on),
      ...(e.on === "changed_under_hold" && { hold_unopened: e.unopened }),
      ...(e.on === "root_at_layout_read" && { folder_read: p(e.folderRead) }),
    }),
    m("teleport_git_bundle_upload", n),
    { success: !1, error: r, failReason: "git_dir_tampered" }
  );
}
function el(e, n, r, i) {
  let o = Oo(e, n);
  return (
    l("tengu_ccr_bundle_upload", { ...r, outcome: w("seed_ref_held"), ...i }),
    m("teleport_git_bundle_upload", "seed_ref_held"),
    { success: !1, ...o }
  );
}
function Oo(e, n) {
  t(`[gitBundle] could not update a temporary seed ref: ${e.slice(0, 200)}`);
  let r = Cc(ho(Co(e.trim())), qt);
  return {
    error:
      n !== void 0
        ? `Could not write a temporary ref in the private git directory that this upload builds in (${r}). Retry; if it keeps failing, check that ${ke(Ze(n))} is writable and its disk has room.`
        : `Could not write the temporary ref this upload uses under .git/refs/seed (${r}). If another git process is running here, let it finish, then retry; if it keeps failing, check that this checkout\u2019s git directory is writable and its disk has room. If it fails even so, something that git did not put there may be in the way at .git/refs/seed. ${yt}`,
    failReason: "git_error",
  };
}
var $n =
  "Not uploading this working tree: its git directory changed while the upload was being prepared, holds something git itself never puts there, or could not be inspected \u2014 another git process (a background fetch or gc) may have written packs meanwhile, in which case let it finish and retry; otherwise look for a commondir or objects/info/alternates file, or a link, special or unreadable entry where its branches, tags, HEAD, the temporary refs/seed entries, their logs, or objects go (commondir, refs/heads, refs/tags, refs/seed, logs/refs/seed, logs/HEAD, objects/info, objects/pack) before retrying.";
function pt() {
  return { error: $n, failReason: "git_dir_tampered" };
}
var kr =
    "is not one plain file: it is a link, has a second name (a hard link, as tools that merge identical files make), is a folder or a special file, is missing where git needs it, or could not be examined. Git normally writes a plain file with one name there. Check with ls -l: a link shows an arrow (->), and the number after the permissions counts the names. If it is a plain file and that number is above 1, copy the file, move the copy over it (cp, then mv; git reads the copy the same), and retry. If it is anything else, start from a fresh clone of the repository instead (your uncommitted changes stay in this folder); where git itself writes links there (its core.preferSymlinkRefs setting), switch that setting off first.",
  No = {
    work_tree_replaced:
      "Not uploading this working tree: this folder was moved, removed or replaced while the upload was being prepared, or could not be examined. Try again; if it happens again, look for another program that moves or recreates this folder.",
    git_dir_replaced: $n,
    git_dir_head_not_plain: `Not uploading this working tree: HEAD in its git directory (usually .git/HEAD) ${kr}`,
    git_dir_packed_refs_not_plain: `Not uploading this working tree: packed-refs in its git directory (usually .git/packed-refs) ${kr}`,
    git_dir_refs_not_plain: `Not uploading this working tree: an entry at or under refs/heads, refs/tags or refs/remotes in its git directory (in an ordinary checkout, find .git/refs -type l -o -type f -links +1 lists such entries) ${kr}`,
    git_dir_logs_not_plain: $n,
    git_dir_tampered: $n,
    git_dir_objects_not_plain: `Not uploading this working tree: the objects folder in its git directory (usually .git/objects) holds a link, a special file, a file directly in it that has a second name (a hard link), a folder where git keeps only files (in objects/pack or in objects/00 to objects/ff), an entry whose name is not valid UTF-8, more than ${zUo.toLocaleString("en-US")} folders directly in it, or something that could not be examined (ls -lR .git/objects shows which). ${yt}`,
    git_dir_objects_changed:
      "Not uploading this working tree: something wrote to objects/pack or objects/info in its git directory (usually .git) while the upload was being prepared. Usually that is another git process, such as a fetch, gc or maintenance run that an editor started. Let it finish, then retry. If it keeps happening with no git running, find out what else writes there.",
  },
  $o = {
    git_refused_dubious_ownership:
      "Git will not work in this checkout because its folder, or the .git in it, belongs to another user (\u201Cdetected dubious ownership\u201D), so nothing was uploaded. That is common in containers and on mounted folders. Whether to go on is a question of whether you trust that user: git\u2019s safe.directory setting grants a folder. Run `git rev-parse --git-dir` here (it changes nothing): git\u2019s answer shows how. If that command works for you, your grant is given only through git\u2019s environment variables (GIT_CONFIG_PARAMETERS, or GIT_CONFIG_COUNT and its keys), which do not reach this upload\u2019s git: the grant has to stand in a file that git reads.",
    git_refused_not_a_repository:
      "Git does not recognise the .git here as a repository (\u201Cnot a git repository\u201D), so nothing was uploaded. Its HEAD, objects or refs may be missing, empty or unreadable, as after an interrupted copy. Start from a fresh clone, or from the folder that holds the real repository.",
    git_refused_bad_config:
      "Git cannot parse one of its configuration files (\u201Cbad config\u201D), so nothing was uploaded. Run `git rev-parse --git-dir` here (it changes nothing): its error names the file and the line, or the setting at fault. Fix that, then retry.",
    git_refused_config_unreadable:
      "Git cannot open one of its configuration files (\u201Cunable to access\u201D), so nothing was uploaded. Run `git rev-parse --git-dir` here (it changes nothing): its error names the file. Make that file readable for your user, or remove the include that points to it, then retry.",
    git_refused_unknown_extension:
      "This repository uses a git feature that the git on your PATH does not know (\u201Cunknown repository extension\u201D), so nothing was uploaded. Update git, or put a newer git first on the PATH that Claude Code is started with, then retry.",
    git_did_not_run:
      "The program that runs as git on your PATH started and ran no git, so nothing was uploaded. A version manager\u2019s shim (asdf\u2019s, for one) does that where no git version is set for the folder. Run `git --version` here to see what it says. Set a version, or put a real git first on the PATH that Claude Code is started with, then retry.",
    git_did_not_run_from_outside: "",
    git_dir_objects_folder_missing:
      "This checkout\u2019s git directory lacks objects/info or objects/pack, so nothing was uploaded. Git makes both in every repository and works without them; a copy that skips empty folders loses them. To make them again, in an ordinary checkout, at its top level, where .git is: first look with ls -ld .git .git/objects (a link shows an arrow, ->). If either is a link, stop, since the folders would be made wherever it points, and start from a fresh clone instead. Otherwise run mkdir .git/objects/info .git/objects/pack (an error that one of them exists does no harm), then retry.",
    launch_folder_unresolved:
      "This folder\u2019s own path could not be resolved just now: a link on the way to it changed, or a folder above it cannot be entered. So nothing was uploaded. Retry from the folder itself, by its real path.",
    keyed_folder_unresolved:
      "The folder under which Claude Code keeps this worktree\u2019s trust and settings could not be resolved just now: too many files may be open, or a folder on the way to it changed. So nothing was uploaded. Retry.",
  };
export { DUi, xzd, jkr, Pzd, Ozd, Izd, Mzd, Dzd, Lzd };
