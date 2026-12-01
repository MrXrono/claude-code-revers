// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, oS } from "/$bunfs/root/chunk-j1694q4f.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { aRt } from "/$bunfs/root/chunk-2k2hej3w.js";
import { fp, Ji } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Sg } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { bis } from "/$bunfs/root/chunk-43b9tehq.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zn, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Kh, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Ec, dTt, _s, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { wE } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Zs } from "/$bunfs/root/chunk-1qref4py.js";
import { Sp, vx } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { join as I } from "path";
var S = "tengu_robust_newt",
  G = "tengu_virtual_harbor",
  v = "tengu_glimmering_toucan",
  F = "tengu_wise_peach";
function DXn() {
  return Boolean(s.CLAUDE_CODE_REMOTE) || lu() || Kh();
}
function o7t() {
  return ye() && oS() && !Sg();
}
function w() {
  return wE() || (o7t() && Ir(F, !0));
}
function dSt() {
  return w() && !DXn() && Ir(S, !0);
}
function QUo() {
  return w() && DXn() && Ir(v, !0);
}
function Pra() {
  let e = E();
  return e !== "macos" && e !== "windows";
}
function YGs() {
  return Pra() && dSt() && Ir(G, !0);
}
function cSt(e, t) {
  let n = Ec(),
    o = new Map((t && n.rootPins) || []),
    l = _s(e) ?? e;
  if (![...o.keys()].some((i) => Ji(i, e) && _s(i)) && t?.(e) !== !1) o.set(l, Sp(l));
  return (n.rootPins = o);
}
function LXn(e) {
  if (dSt()) return null;
  let t = [...(Ec().rootPins ?? cSt(e))],
    n = Zs(),
    o = t.every(([, r]) => !r) && n?.worktreePath,
    l = t.flatMap(([r, f]) => (!f?.workTree || f.gitDir === I(f.workTree, ".git") ? [r] : [])),
    u = fp(e);
  if ([...l, o].some((r) => r && fp(r) === u)) return {};
  let i = Sp(e),
    a = t.map(([r, f]) => (f ?? Sp(r))?.commonDir),
    c = n?.madeAs?.commonDir,
    d = c && !t.some(([r]) => Ji(r, c));
  return (a.push(d ? c : void 0), i && a.includes(i.commonDir) ? { repository: i } : null);
}
import { lstat as x, realpath as N } from "fs/promises";
import { isAbsolute as D, join as A, resolve as L } from "path";
var U = /^filter\.(.*)\.(?:clean|smudge|process|required)$/is;
function ort(e) {
  return aRt(e)
    .replace(/\p{M}+/gu, "")
    .toLowerCase();
}
function r7t(e) {
  return C(
    Array.from(e).flatMap((t) => {
      let n = U.exec(t)?.[1];
      return n === void 0 ? [] : [n];
    }),
  );
}
function Bql(e) {
  return /^(?:hook\..*|core\.unsetenvvars)$/s.test(e);
}
function rrt(e) {
  return ZUo(e).flatMap(([t, n]) => ["-c", `${t}=${n}`]);
}
function ZUo(e) {
  return e.flatMap((t) => [
    [`filter.${t}.clean`, ""],
    [`filter.${t}.smudge`, ""],
    [`filter.${t}.process`, ""],
    [`filter.${t}.required`, "false"],
  ]);
}
var qEn = 6000,
  O = 1048576,
  b = 5000,
  YEn = Object.fromEntries(
    [
      "GIT_TRACE",
      "GIT_TRACE_SETUP",
      "GIT_TRACE_PACKET",
      "GIT_TRACE_PACKFILE",
      "GIT_TRACE_PACK_ACCESS",
      "GIT_TRACE_PERFORMANCE",
      "GIT_TRACE_SHALLOW",
      "GIT_TRACE_CURL",
      "GIT_TRACE_REFS",
      "GIT_TRACE_FSMONITOR",
      "GIT_TRACE_WORKING_TREE_ENCODING",
      "GIT_TRACE2",
      "GIT_TRACE2_EVENT",
      "GIT_TRACE2_PERF",
    ].map((e) => [e, "0"]),
  ),
  eBo =
    "if that setting is yours, move it to your global git config; if you don't recognize it, remove it from the repository's config, since a tool or checkout you don't trust may have written it";
function Dde(e) {
  switch (e.reason) {
    case "config_unreadable":
      return "git's configuration for the repository could not be read in full";
    case "conditional_include":
      return "the repository's own git config has a conditional include (includeIf), so what a spawn there would load cannot be determined";
    case "unvouched_config_elsewhere":
      return "this folder isn't trusted here, and the repository's git config includes another file (include.path), isn't a plain file or couldn't be checked, so Claude Code can't tell what git would load (if you trust the folder, reload the window or use Review trust in the Claude Code panel if it shows, then start a new session; outside VS Code, start Claude Code without --ignore-persisted-trust or CLAUDE_CODE_IGNORE_PERSISTED_TRUST)";
    case "unsafe_key":
      return `the repository's own git config sets ${e.lfsKey === void 0 ? e.key : `${e.key}, an entry git-lfs reads as ${e.lfsKey}`}, which names a program git-lfs would run for any LFS path, on checkout and on status alike (${eBo})`;
  }
}
var K = /^includeif\..*\.path$/s,
  k = /^lfs\.extension\./su,
  B = new RegExp(
    `lfs.customtransfer..+?.path|^lfs\\.(?:.*\\.)?standalonetransferagent$|${k.source}`,
    "su",
  ),
  M = { head: 60, tail: 40 };
function uSt(e) {
  return od(bis(e), M);
}
async function NJ(e, t = {}) {
  let n = await kte(e, t);
  return n.ok ? M3e(n.entries) : n;
}
function M3e(e) {
  let t = r7t(e.map(([n]) => n));
  if (
    t.some(
      (n) =>
        n.includes("=") ||
        n.includes(`
`),
    )
  )
    return { ok: !1, reason: "filter_name_unrepresentable" };
  return { ok: !0, args: rrt(t) };
}
function Ora(e, t) {
  return dt(Wt(), e, { ...t, stdin: "ignore" });
}
async function kte(
  e,
  {
    repository: t = [],
    pin: n,
    envPins: o = {},
    base: l,
    run: u = Ora,
    timeoutMs: i = b,
    movesNoLfsObjects: a = !1,
    refusesUnvettable: c = !1,
    sideBySide: d = !1,
  } = {},
) {
  let r = {
      args: t,
      envPins: o,
      base: l,
      pin: t.length > 0 ? void 0 : (n ?? vx(e)),
      run: u,
      timeoutMs: i,
    },
    [f, p] = await Promise.all([h(e, "--local", r), d ? h(e, "--worktree", r) : void 0]);
  if (f === null) return { ok: !1, reason: "config_unreadable" };
  let g = p === void 0 ? await h(e, "--worktree", r) : p;
  if (g === null) return { ok: !1, reason: "config_unreadable" };
  let y = [...f, ...g],
    T = a ? k : B;
  for (let m of y) {
    let [R] = m;
    if (K.test(ort(R))) return { ok: !1, reason: "conditional_include" };
    for (let _ of C([R, ...W(m)]))
      if (T.test(_) || T.test(ort(_)))
        return {
          ok: !1,
          reason: "unsafe_key",
          key: uSt(R),
          ...(_ === R ? {} : { lfsKey: uSt(_) }),
        };
  }
  if ((c || YGs()) && (y.some(([m]) => ort(m) === "include.path") || !(await H(e, r))))
    return { ok: !1, reason: "unvouched_config_elsewhere" };
  return { ok: !0, entries: y };
}
async function H(e, t) {
  let { code: n, stdout: o } = await P(e, t, [
      "rev-parse",
      "--path-format=absolute",
      "--absolute-git-dir",
      "--git-common-dir",
      "--is-bare-repository",
    ]),
    [l, u, i, ...a] = o.replace(/^--path-format=absolute\n/, "").split(`
`);
  if (
    n !== 0 ||
    l === void 0 ||
    u === void 0 ||
    !D(l) ||
    (i !== "true" && i !== "false") ||
    a.join("") !== "" ||
    o.includes("\uFFFD")
  )
    return !1;
  let c = await N(e).catch(() => null);
  if (c === null) return !1;
  return !(
    await Promise.all([
      x(A(L(c, u), "config")).then(
        (r) => r.isFile(),
        () => !1,
      ),
      ...["config.worktree", "commondir"].map((r) => x(A(l, r)).then((f) => f.isFile(), q)),
    ])
  ).includes(!1);
}
async function fSt(
  e,
  t,
  {
    envPins: n,
    base: o,
    repository: l,
    buildInvocation: u = (i, { dir: a, env: c }) => ({ file: Wt(), args: [...i], cwd: a, env: c }),
  },
) {
  let i = u([...zn, "config", "--includes", "--null", "--show-scope", "--get-regexp", t], {
      dir: e,
      env: es(n, { base: o, repository: l }),
    }),
    a = await dt(i.file, i.args, {
      cwd: i.cwd,
      env: i.env,
      extendEnv: !1,
      timeout: b,
      preserveOutputOnError: !1,
      stdin: "ignore",
    });
  if (a.code !== 0)
    return (a.exitCode === 1 || a.exitCode === 129) && !a.timedOut && !a.maxBufferExceeded
      ? []
      : null;
  let c = a.stdout.split("\x00"),
    d = [];
  for (let r = 0; r + 1 < c.length; r += 2) {
    let f = c[r],
      p = c[r + 1] ?? "",
      g = p.indexOf(`
`);
    if ((f === "system" || f === "global" || f === "command") && g !== -1)
      d.push([p.slice(0, g), p.slice(g + 1)]);
  }
  return d;
}
function P(e, { args: t, envPins: n, base: o, pin: l, run: u, timeoutMs: i }, a) {
  return u([...t, ...zn, ...a], {
    cwd: e,
    env: es({ ...n, ...YEn }, { repository: l, base: o }),
    ...(o !== void 0 && { extendEnv: !1 }),
    timeout: i,
    maxBuffer: O,
  });
}
async function h(e, t, n) {
  let {
    code: o,
    stdout: l,
    stderr: u,
    maxBufferExceeded: i,
  } = await P(e, n, ["config", t, "--includes", "-z", "--list"]);
  if (i === !0 || Buffer.byteLength(l) >= O) return null;
  let a = u.replace(/\n+$/, ""),
    c = a.search(/^fatal: /m),
    d = c === -1 ? a : a.slice(c);
  if (
    o === 128 &&
    /^fatal: unable to read config file '[^\n]*config(?:\.worktree)?': No such file or directory$/.test(
      d,
    )
  )
    return [];
  if (
    t === "--worktree" &&
    o === 128 &&
    /^fatal: --worktree cannot be used with multiple working trees unless the config\nextension worktreeConfig is enabled\. Please read "CONFIGURATION FILE"\nsection in "git help worktree" for details$/.test(
      d,
    )
  )
    return [];
  if (t === "--worktree" && o === 129 && /unknown option `worktree'/.test(u)) return [];
  if (o !== 0) return null;
  let r = l
    .split("\x00")
    .filter((f) => f !== "")
    .map((f) => {
      let p = f.indexOf(`
`);
      return p === -1 ? [f, null] : [f.slice(0, p), f.slice(p + 1)];
    });
  return r.some(([f]) => f.includes("\uFFFD")) ? null : r;
}
function W([e, t]) {
  return (t === null ? e : `${e}=${t}`)
    .split(`
`)
    .flatMap((n) => {
      let o = n.indexOf("=");
      return o === -1 ? [] : [n.slice(0, o).trim()];
    });
}
var tBo = ["CHERRY_PICK_HEAD", "REVERT_HEAD"],
  V = 2;
async function qUr(e, t, n) {
  let o = new Set();
  if (t.length === 0 || !(await dTt(e))) return o;
  let l = await Promise.all(t.map((i) => n(["show-ref", "--exists", i]))),
    u = !1;
  for (let [i, a] of l.entries())
    if (a === 0) o.add(t[i]);
    else if (a !== V) u = !0;
  return o.size === 0 && u ? null : o;
}
export {
  DXn,
  o7t,
  dSt,
  QUo,
  Pra,
  YGs,
  cSt,
  LXn,
  ort,
  r7t,
  Bql,
  rrt,
  ZUo,
  qEn,
  YEn,
  eBo,
  Dde,
  uSt,
  NJ,
  M3e,
  Ora,
  kte,
  fSt,
  tBo,
  qUr,
};
