// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zn, eS } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Ec, Rw, Wt, N$e } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { SZr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Ku } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { YGs, NJ, tBo, qUr } from "/$bunfs/root/chunk-k5rps2cy.js";
import { fRe, qYt } from "/$bunfs/root/chunk-g5z0r4bt.js";
import { V0e, L4l } from "/$bunfs/root/chunk-vge397dc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { lstat as k, open as S } from "fs/promises";
import { join as g, resolve as v } from "path";
var jil = 1e4,
  O = 500,
  T = "tengu_quirky_nautilus";
async function yys(e, i = jil) {
  let r = new AbortController();
  try {
    return await Promise.race([
      e,
      G(i, r.signal).then(() => {
        throw Error("worktree probe timed out");
      }),
    ]);
  } finally {
    r.abort();
  }
}
class ZWn extends Error {
  bit;
  constructor(e) {
    super("the index hides a file from git status");
    this.bit = e;
  }
}
async function SCi(e, i, r = jil) {
  if (YGs()) return (m("bridge_worktree_state", "launch_checkout_unvouched"), null);
  if (y()) return (m("bridge_worktree_state", "desktop_withheld_folder_settings"), null);
  let n = Rw(e);
  if (!n) return null;
  try {
    let s = await _ys(n, i, r, {});
    if (s.submodules_unverified) a("bridge_worktree_state", "submodules_unverifiable");
    else c("bridge_worktree_state");
    return s;
  } catch (s) {
    return (
      m("bridge_worktree_state", "collect_failed"),
      t(`[bridge:worktree] collectWorktreeState failed: ${d(s)}`),
      null
    );
  }
}
function _ys(e, i, r, n) {
  return yys(x(e, i, Date.now() + r, n), r);
}
function y() {
  return SZr() && Ir(T, !0);
}
async function x(e, i, r, n) {
  if (y()) throw Error("Desktop withheld this folder's settings, so no git runs");
  let s = await N$e(e);
  if (!s) Ec().gitDirByCwd.delete(v(e)), (s = await N$e(e));
  if (!s) throw Error("getGitDir returned null \u2014 cannot verify worktree state");
  let [f, l, o, u, h, p] = await Promise.all([
    n.readsHeadSha === !1 ? null : W(e, n),
    D(e, i, n),
    I(e, r, n),
    R(e, s, n),
    b(g(e, ".gitmodules")),
    M(e),
  ]);
  return {
    branch: i,
    head_sha: f,
    unpushed_count: l.count,
    is_dirty: o.dirty,
    upstream_exists: l.upstreamExists,
    mid_operation: u,
    has_submodules: h,
    submodules_unverified: o.submodulesUnverified,
    has_lfs: p,
    reported_at: new Date().toISOString(),
  };
}
var P = 4194304;
function zBe(e, i, r, { userLocale: n } = {}) {
  return dt(e.git ?? Wt(), [...zn, ...r], {
    cwd: i,
    env: { ...Ku(i, e.gitEnvPins, { userLocale: n }), ..._(e) },
    preserveOutputOnError: !1,
    maxBuffer: P,
    timeout: 1e4,
  });
}
var C = ["-c", "core.sparseCheckout=true", "-c", "sparse.expectFilesOutsideOfPatterns=false"],
  A = ["-c", "core.trustctime=true", "-c", "core.checkStat=default"];
function w({ statusLeavesOut: e = [] }) {
  return e.length === 0 ? [] : ["--", ".", ...e.map((i) => `:(exclude,literal)${i}`)];
}
function _({ unsetInGitChildren: e = [] }) {
  return Object.fromEntries(e.map((i) => [i, void 0]));
}
async function W(e, i) {
  let { code: r, stdout: n } = await zBe(i, e, ["rev-parse", "HEAD"]);
  return r === 0 ? n.trim() : null;
}
async function D(e, i, r) {
  if (!i) return { count: null, upstreamExists: !1 };
  let n = `refs/remotes/origin/${i}`,
    s = await zBe(r, e, ["rev-parse", "--verify", "--quiet", `${n}^{commit}`]);
  if (s.code !== 0 || !s.stdout.trim()) return { count: null, upstreamExists: !1 };
  let { code: f, stdout: l } = await zBe(r, e, ["rev-list", "--count", `${n}..HEAD`]);
  if (f !== 0) return { count: null, upstreamExists: !1 };
  let o = parseInt(l.trim(), 10);
  return { count: Number.isFinite(o) ? o : null, upstreamExists: !0 };
}
async function I(e, i, r) {
  let n = await NJ(e, {
    envPins: r.gitEnvPins,
    run: (u, h) => dt(r.git ?? Wt(), u, { ...h, env: { ...h.env, ..._(r) }, stdin: "ignore" }),
  });
  if (!n.ok) throw Error("repository config could not be vetted");
  let s = r.looksBehindIndexBits === !0 ? C : [],
    { code: f, stdout: l } = await zBe(
      r,
      e,
      [
        ...n.args,
        ...s,
        ...(r.looksBehindIndexBits === !0 ? A : []),
        "--no-optional-locks",
        "status",
        "--porcelain",
        "-unormal",
        eS,
        ...w(r),
      ],
      { userLocale: !0 },
    );
  if (f !== 0) throw Error("git status failed");
  if (l.trim().length > 0) return { dirty: !0, submodulesUnverified: !1 };
  if (r.ignoresByTheTreeAlone === !0) {
    let u = await zBe(r, e, [
      "ls-files",
      "--others",
      "--exclude-per-directory=.gitignore",
      "--directory",
      "--no-empty-directory",
      ...w(r),
    ]);
    if (u.code !== 0) throw Error("git ls-files failed");
    if (u.stdout.trim().length > 0) return { dirty: !0, submodulesUnverified: !1 };
  }
  if (r.entersSubmodules === !1) {
    let u = r.looksBehindIndexBits === !0 ? { assumeUnchanged: !1, skipWorktree: !1 } : void 0,
      h = await qYt(
        e,
        {
          git: r.git,
          repository: s,
          env: { ...Ku(e, r.gitEnvPins), ..._(r) },
          deadlineMs: Math.max(1, i - Date.now()),
        },
        u,
      );
    if (u?.assumeUnchanged === !0) throw new ZWn("assume_unchanged");
    if (u?.skipWorktree === !0 && !(await F(e, r))) throw new ZWn("skip_worktree");
    let p = typeof h === "string" || h.length > 0 || (await b(g(e, ".gitmodules")));
    return { dirty: p, submodulesUnverified: p };
  }
  let o = await fRe(e, { deadlineMs: Math.max(0, i - Date.now() - O) });
  if (o.kind === "verified")
    return {
      dirty: o.withTrackedChanges.length + o.withUntrackedFiles.length > 0,
      submodulesUnverified: !1,
    };
  switch (o.reason) {
    case "unreadable":
      throw Error("submodule state unreadable \u2014 cannot verify worktree is clean");
    case "nested_submodules":
    case "too_many":
    case "nested_repository":
    case "unconfigured_gitlink":
    case "gitdir_outside_modules":
    case "timeout":
      return (
        t(
          `[bridge:worktree] submodules could not be inspected (${o.reason}); reporting is_dirty=true, submodules_unverified=true`,
          { level: "warn" },
        ),
        { dirty: !0, submodulesUnverified: !0 }
      );
  }
}
async function F(e, i) {
  let [r, n] = await Promise.all([
    zBe(i, e, ["version"]),
    zBe(i, e, ["config", "--type=bool", "--get", "core.sparseCheckout"]),
  ]);
  return r.code === 0 && L4l(V0e(r.stdout)) && n.code === 0 && n.stdout.trim() === "true";
}
async function b(e) {
  try {
    let i = await k(e);
    return i.isFile() || i.isDirectory();
  } catch (i) {
    if (q(i)) return !1;
    throw i;
  }
}
var E = [
  ["rebase-merge", "rebase"],
  ["rebase-apply", "rebase"],
  ["MERGE_HEAD", "merge"],
  ["CHERRY_PICK_HEAD", "cherry-pick"],
  ["REVERT_HEAD", "revert"],
  ["BISECT_LOG", "bisect"],
  ["sequencer", "cherry-pick"],
];
async function R(e, i, r) {
  let s = (await Promise.all(E.map(([l]) => b(g(i, l))))).indexOf(!0);
  if (s !== -1) return L(E, s)[1];
  let f = await qUr(i, tBo, async (l) => (await zBe(r, e, l)).exitCode);
  if (f === null) throw Error("git could not say whether a cherry-pick or revert is in progress");
  return f.has("CHERRY_PICK_HEAD") ? "cherry-pick" : f.has("REVERT_HEAD") ? "revert" : null;
}
async function M(e) {
  let i = g(e, ".gitattributes");
  try {
    if (!(await k(i)).isFile()) return !1;
  } catch (n) {
    if (q(n)) return !1;
    throw n;
  }
  let r;
  try {
    r = await S(i, "r");
    let { buffer: n, bytesRead: s } = await r.read(Buffer.alloc(65536), 0, 65536, 0);
    return n.toString("utf8", 0, s).includes("filter=lfs");
  } catch (n) {
    if (q(n)) return !1;
    throw n;
  } finally {
    await r?.close();
  }
}
export { jil, yys, ZWn, SCi, _ys, zBe };
