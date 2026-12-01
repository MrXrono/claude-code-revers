// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { nc, Ua } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { dI } from "/$bunfs/root/chunk-fpen4vnx.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zn, eS, Kae, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Sjt, F$e, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { _H, Jg, tsn, Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { vx, Ku } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Nos, Aa, vf, $Y } from "/$bunfs/root/chunk-km97xqf9.js";
import { od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { rrt, NJ, fSt } from "/$bunfs/root/chunk-k5rps2cy.js";
import { qk, z0 } from "/$bunfs/root/chunk-5geg76xb.js";
import { Hl } from "/$bunfs/root/chunk-va8axssx.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { createHash as j } from "crypto";
import { lstat as me, open as be } from "fs/promises";
import { dirname as ye, isAbsolute as _e, join as Q, sep as q } from "path";
var yBs = `version https://git-lfs.github.com/spec/v1
`,
  we = 65536,
  Se = 100,
  ke = 20000,
  Ee = 4194304,
  ve = 1e4,
  J = /(?:^|[ \t])filter=lfs(?:[ \t\r]|$)/m,
  xe = 50,
  M = { pointerFiles: 0, truncated: !1 };
async function LUl(e) {
  try {
    let n = await z0(Q(e, ".gitattributes")).catch(() => {
        return;
      }),
      i = n !== void 0 && J.test(n),
      r = { cwd: e, env: Ku(e), timeout: ve, maxBuffer: Ee },
      o = await dt(Wt(), [...zn, "ls-files", "-z", "-t"], { ...r, stdin: "ignore" });
    if (o.code !== 0 && !o.maxBufferExceeded)
      return (
        t(
          `[git-lfs] could not list the index of ${e}: ${o.stderr || o.error || `exit ${o.code}`}`,
          { level: "debug" },
        ),
        M
      );
    let s = o.maxBufferExceeded === !0,
      a = o.stdout.split("\x00");
    a.pop();
    let u = [];
    for (let p of a) {
      if (u.length === ke) {
        s = !0;
        break;
      }
      if (p.length > 2 && p[1] === " " && p[0] !== "S") u.push(p.slice(2));
    }
    let h = new Map();
    if (!i) {
      let p = 0;
      for (let y of u) {
        if (!y.endsWith("/.gitattributes")) continue;
        if (p === xe) break;
        p++;
        let S = await C(e, y, h),
          w =
            S === null
              ? void 0
              : await z0(S).catch(() => {
                  return;
                });
        if (w !== void 0 && J.test(w)) {
          i = !0;
          break;
        }
      }
    }
    if (!i) return M;
    if (u.length === 0) return { pointerFiles: 0, truncated: s };
    let l = await dt(Wt(), [...zn, "check-attr", "-z", "--stdin", "filter"], {
      ...r,
      input: `${u.join("\x00")}\x00`,
    });
    if (l.code !== 0 && !l.maxBufferExceeded)
      return (
        t(
          `[git-lfs] could not read the filter attributes in ${e}: ${l.stderr || l.error || `exit ${l.code}`}`,
          { level: "debug" },
        ),
        { pointerFiles: 0, truncated: s }
      );
    s ||= l.maxBufferExceeded === !0;
    let c = l.stdout.split("\x00"),
      m = [];
    for (let p = 0; p + 3 < c.length; p += 3)
      if (c[p + 1] === "filter" && c[p + 2] === "lfs") m.push(L(c, p));
    let g = m.slice(0, Se);
    s ||= m.length > g.length;
    let f = 0;
    for (let p of g) {
      let y = await C(e, p, h);
      if (y !== null && (await Pe(y))) f++;
    }
    return { pointerFiles: f, truncated: s };
  } catch (n) {
    return (t(`[git-lfs] pointer scan of ${e} skipped: ${d(n)}`, { level: "debug" }), M);
  }
}
var Fe = /^(?![-@~=+])(?:[A-Za-z]:\/)?[\p{L}\p{N}\p{M}_@~+=./-]+$/u;
function HUl(e, { pointerFiles: n, truncated: i }) {
  if (n === 0 && !i) return null;
  let r = q === "\\" ? e.replaceAll(q, "/") : e,
    o = Fe.test(r) ? `run: git -C ${r} lfs pull` : "run `git lfs pull` in that directory";
  if (n === 0)
    return `${e} tracks files in Git LFS and not every LFS-tracked file could be checked: some may have been checked out as Git LFS pointer files instead of their content \u2014 Claude Code never downloads Git LFS content there. To fetch it, ${o}`;
  let s = n !== 1;
  return `${i ? "At least " : ""}${n} ${P(n, "file")} in ${e} ${s ? "were" : "was"} checked out as ${s ? "Git LFS pointer files" : "a Git LFS pointer file"} instead of ${s ? "their" : "its"} content \u2014 Claude Code never downloads Git LFS content there. To fetch it, ${o}`;
}
async function C(e, n, i) {
  let r = n.split("/");
  if (_e(n) || r.some((s) => s === "" || s === "." || s === "..")) return null;
  let o = Q(e, ...r);
  if (r.length > 1) {
    let s = ye(o),
      a = i.get(s);
    if (a === void 0) (a = qk(e, s)), i.set(s, a);
    if ((await a) !== "ok") return null;
  }
  return o;
}
async function Te(e, n, i, { maxBytes: r = 1 / 0, deadlineAt: o = 1 / 0, onUnchecked: s } = {}) {
  let a = await C(e, n, new Map());
  if (a === null) return !1;
  let u;
  try {
    u = await ee(a);
    let h = await u?.stat();
    if (u === void 0 || !h?.isFile()) return !1;
    if (h.size > r) return (s?.(n), !1);
    let l = j("sha256"),
      c = Buffer.alloc(we),
      m = 0;
    for (;;) {
      if (Date.now() > o) return (s?.(n), !1);
      let { bytesRead: f } = await u.read(c, 0, c.length);
      if (((m += f), f === 0 || m > h.size)) break;
      l.update(c.subarray(0, f));
    }
    let g = `${yBs}oid sha256:${l.digest("hex")}
size ${m}
`;
    return (
      m === h.size &&
      j(i.length === 64 ? "sha256" : "sha1")
        .update(`blob ${g.length}\x00${g}`)
        .digest("hex") === i
    );
  } catch {
    return !1;
  } finally {
    await u?.close().catch(() => {
      return;
    });
  }
}
var V = 100;
async function s9n(e, n, i, r) {
  let o = new Set(),
    s = n.filter((a) => !a.includes("\uFFFD"));
  for (let a = 0; a < s.length; a += V) {
    let u = s.slice(a, a + V),
      h = await i(["check-attr", "-z", "filter", "--", ...u]);
    if (h.code !== 0) {
      u.forEach((f) => r?.onUnchecked?.(f));
      continue;
    }
    let l = h.stdout.split("\x00"),
      c = [];
    for (let f = 0; f + 3 < l.length; f += 3)
      if (l[f + 1] === "filter" && l[f + 2] === "lfs") c.push(L(l, f));
    if (c.length === 0) continue;
    let m = await i(["--literal-pathspecs", "diff-files", "--raw", "-z", eS, "--", ...c]);
    if (m.code !== 0) {
      c.forEach((f) => r?.onUnchecked?.(f));
      continue;
    }
    let g = m.stdout.split("\x00");
    for (let f = 0; f + 1 < g.length; f += 2) {
      let [, p, y, S] = /^:(\d+) (\d+) ([0-9a-f]+) /.exec(L(g, f)) ?? [],
        w = L(g, f + 1);
      if (S !== void 0 && p === y && (await Te(e, w, S, r))) o.add(w);
    }
  }
  return o;
}
async function ee(e) {
  if ($Y() === 0) {
    if (!(await me(e).catch(() => null))?.isFile()) return;
  }
  return be(e, vf());
}
async function Pe(e) {
  let n = Buffer.from(yBs, "latin1"),
    i;
  try {
    i = await ee(e);
    let r = Buffer.alloc(n.length);
    return (await i?.read(r, 0, r.length, 0))?.bytesRead === r.length && r.equals(n);
  } catch {
    return !1;
  } finally {
    await i?.close().catch(() => {
      return;
    });
  }
}
import { constants as R } from "fs";
import { lstat as F, open as Le, opendir as Ie, realpath as G } from "fs/promises";
import { dirname as ie, isAbsolute as re, join as _, resolve as W, sep as Ae } from "path";
import { finished as Oe } from "stream/promises";
var Re = 15000,
  z = 512,
  Be = 8,
  Ge = 1e6,
  se = 4096,
  oe = 4096,
  Ne = 8388608,
  De = 74 + 4 * oe,
  te = "submodule inspection deadline",
  Me = "bot_protected_tengu_polished_pie",
  Ce = 100,
  Ue = 268435456,
  $e = 0.75;
async function fRe(e, n) {
  let i = n?.deadlineMs ?? Re;
  try {
    return await rn(ze(e, i), i, te);
  } catch (r) {
    return {
      kind: "unverifiable",
      reason: r instanceof Error && r.message === te ? "timeout" : "unreadable",
    };
  }
}
function Znt(e) {
  if (e.kind === "unverifiable") return { kind: "unverifiable", reason: e.reason, path: e.path };
  let n = [...e.withTrackedChanges, ...e.withUntrackedFiles];
  return n.length > 0 ? { kind: "changes", paths: n } : void 0;
}
function vWe(e) {
  if (e.kind === "changes") {
    let i = e.paths.slice(0, 3).map(ne).filter(Boolean),
      r = e.paths.length - i.length;
    return `changes inside ${e.paths.length === 1 ? "submodule" : "submodules"} ${i.join(", ")}${r > 0 ? ` and ${r} more` : ""}`;
  }
  let n = e.path === void 0 ? void 0 : ne(e.path) || void 0;
  switch (e.reason) {
    case "nested_repository":
      return `${n ?? "a directory"} is a separate git repository inside the worktree, not a submodule checkout`;
    case "gitdir_outside_modules":
      return `submodule ${n ?? "checkout"} points at a git directory outside this worktree's own, or its object alternates or config lead somewhere this worktree cannot vouch for`;
    case "unconfigured_gitlink":
      return `${n ?? "a directory"} is a nested repository recorded in the index but not a configured submodule`;
    case "nested_submodules":
      return `submodule ${n ?? "checkout"} holds submodules of its own, which can't be inspected`;
    case "too_many":
      return `it records more than ${z} submodules, too many to inspect`;
    case "unreadable":
      return n === void 0
        ? "its submodules' state could not be read"
        : `the state of submodule ${n} could not be read`;
    case "timeout":
      return "inspecting its submodules took too long";
  }
}
var We = { head: 24, tail: 16 };
function ne(e) {
  return od(e, We);
}
async function ze(e, n) {
  let i,
    r = {
      endAt: Date.now() + n * $e,
      userFilter: () =>
        (i ??= fSt(e, "^filter\\.lfs\\.(clean|process)$", {
          envPins: {},
          base: es(),
          repository: vx(e),
        })),
    },
    o = { repository: [], env: Ku(e), deadlineMs: n },
    s = await qYt(e, o);
  if (typeof s === "string") return { kind: "unverifiable", reason: s };
  if (s.length === 0) return { kind: "verified", withTrackedChanges: [], withUntrackedFiles: [] };
  let a = await rJi(e, o);
  if (typeof a === "string") return { kind: "unverifiable", reason: a };
  let u = await _H(e);
  if (u === null) return { kind: "unverifiable", reason: "unreadable" };
  let h;
  try {
    h = _(await G(u), "modules");
  } catch {
    return { kind: "unverifiable", reason: "unreadable" };
  }
  let l = { lexical: _(u, "modules"), real: h },
    c = new Set(a),
    m = Hl(Be, (y) => (c.has(y) ? Ye(e, y, l, o, r) : Ze(e, y))),
    g = await Promise.all(s.map((y) => m(y))),
    f = [],
    p = [];
  for (let [y, S] of g.entries()) {
    let w = s[y];
    switch (S) {
      case "absent":
      case "clean":
        break;
      case "tracked":
        f.push(w);
        break;
      case "untracked":
        p.push(w);
        break;
      default:
        return { kind: "unverifiable", reason: S.unverifiable, path: w };
    }
  }
  return { kind: "verified", withTrackedChanges: f, withUntrackedFiles: p };
}
async function rJi(e, n) {
  let i = await N(_(e, ".gitmodules"), Ge);
  switch (i.kind) {
    case "absent":
      return [];
    case "directory":
    case "other":
      return "unreadable";
    case "file":
      break;
  }
  let r = await ae(i.text, "^submodule\\..*\\.path$", e, n);
  return r === "unreadable" ? r : ue(r.map((o) => o.value));
}
async function ae(e, n, i, { repository: r, env: o, deadlineMs: s }) {
  let a = await dt(
      Wt(),
      [...r, ...zn, "config", "--file", "-", "--no-includes", "-z", "--get-regexp", n],
      { cwd: i, env: o, input: e, timeout: s, preserveOutputOnError: !1 },
    ),
    u = a.exitCode === 1 && a.error === void 0 && !a.timedOut && !a.maxBufferExceeded;
  if (a.code !== 0 && !u) return "unreadable";
  let h = [];
  for (let l of a.stdout.split("\x00")) {
    if (l === "") continue;
    let c = l.indexOf(`
`);
    if (c === -1) return "unreadable";
    h.push({ key: l.slice(0, c), value: l.slice(c + 1) });
  }
  return h;
}
async function qYt(e, n, i) {
  return de(e, n, "160000", i);
}
async function NUl(e, n) {
  return de(e, n, "120000");
}
async function de(e, n, i, r) {
  let o = [...n.repository, ...zn, "ls-files", "-s", ...(r === void 0 ? [] : ["-v"]), "-z"],
    s = await dt(n.git ?? Wt(), o, {
      cwd: e,
      env: n.env,
      timeout: n.deadlineMs,
      maxBuffer: Ne,
      preserveOutputOnError: !1,
      stdin: "ignore",
    });
  if (s.maxBufferExceeded) return He(e, o, n, i, r);
  if (s.code !== 0) return "unreadable";
  let a = new H(i, r);
  return (a.push(Buffer.from(s.stdout, "utf8")), a.end());
}
async function He(e, n, { git: i = Wt(), env: r, deadlineMs: o }, s, a) {
  let h = F$e(i, n, r, void 0, { cwd: e }),
    l = new H(s, a);
  try {
    let c = dI(i, h?.args ?? n, {
      cwd: e,
      env: h?.env ?? r,
      timeout: o,
      stdin: "ignore",
      stdout: "pipe",
      stderr: "ignore",
    });
    c.stdout?.on("data", (y) => {
      if (l.push(Buffer.isBuffer(y) ? y : Buffer.from(y, "utf8")) !== void 0) c.kill();
    });
    let m = c.stdout ? Oe(c.stdout).catch(() => {}) : Promise.resolve(),
      g = await c,
      f = !g.timedOut && !g.isCanceled && g.signal === void 0 && g.exitCode === 0;
    if (!f) c.stdout?.destroy();
    await m;
    let p = l.end();
    if (typeof p === "string") return p;
    return f ? p : "unreadable";
  } catch {
    return "unreadable";
  }
}
class H {
  bitsSeen;
  prefix;
  paths = new Set();
  record = "none";
  pending = [];
  pendingBytes = 0;
  verdict = void 0;
  letterBytes;
  constructor(e, n) {
    this.bitsSeen = n;
    (this.prefix = `${e} `), (this.letterBytes = n === void 0 ? 0 : 2);
  }
  push(e) {
    let n = 0;
    while (this.verdict === void 0 && n < e.length) {
      let i = e.indexOf(0, n);
      if (
        this.record === "none" &&
        this.bitsSeen === void 0 &&
        i !== -1 &&
        e.toString("latin1", n, n + this.prefix.length) !== this.prefix
      ) {
        let o = e.indexOf(`\x00${this.prefix}`, i);
        n = (o === -1 ? e.lastIndexOf(0) : o) + 1;
        continue;
      }
      let r = i === -1 ? e.length : i;
      if ((this.append(e.subarray(n, r)), i === -1)) break;
      this.completeRecord(), (n = i + 1);
    }
    return this.verdict;
  }
  end() {
    if (this.verdict !== void 0) return this.verdict;
    if (this.record !== "none") return "unreadable";
    return ue([...this.paths]);
  }
  append(e) {
    if (e.length === 0 || this.record === "other") return;
    if ((this.pending.push(e), (this.pendingBytes += e.length), this.record === "none"))
      this.record = "undecided";
    let n = this.letterBytes + this.prefix.length;
    if (this.record === "undecided" && this.pendingBytes >= n) {
      let i = this.pending.length === 1 ? e : Buffer.concat(this.pending);
      if (
        (this.noteLetter(i.toString("latin1", 0, this.letterBytes)),
        i.toString("latin1", this.letterBytes, n) === this.prefix)
      )
        (this.record = "listed"), (this.pending = [i]);
      else (this.record = "other"), (this.pending = []);
    }
    if (this.record === "listed" && this.pendingBytes > De) this.verdict = "unreadable";
  }
  noteLetter(e) {
    if (this.bitsSeen === void 0) return;
    if (!/^[A-Za-z] $/.test(e)) {
      this.verdict = "unreadable";
      return;
    }
    let n = e[0];
    (this.bitsSeen.assumeUnchanged ||= n === n.toLowerCase()),
      (this.bitsSeen.skipWorktree ||= n.toUpperCase() === "S");
  }
  completeRecord() {
    if (this.record === "undecided" && this.bitsSeen !== void 0) this.verdict ??= "unreadable";
    if (this.record === "listed" && this.verdict === void 0) {
      let e = Buffer.concat(this.pending).toString("utf8"),
        n = e.indexOf("\t");
      if (n === -1) this.verdict = "unreadable";
      else if ((this.paths.add(e.slice(n + 1)), this.paths.size > z)) this.verdict = "too_many";
    }
    (this.record = "none"), (this.pending = []), (this.pendingBytes = 0);
  }
}
function ue(e) {
  let n = new Set();
  for (let i of e) {
    if (i.includes("\uFFFD") || !Xe(i)) return "unreadable";
    if ((n.add(i), n.size > z)) return "too_many";
  }
  return [...n];
}
function Xe(e) {
  if (e.length === 0 || e.length > oe) return !1;
  return e.split("/").every((n) => {
    let i = Aa(n);
    return (
      n.replace(/[. ]+$/, "") !== "" &&
      i !== ".git" &&
      i !== "git~1" &&
      !Nos.test(n) &&
      [...n].every((r) => r !== "\\" && r !== ":" && r !== ";" && r > "\x1F" && r !== "\x7F")
    );
  });
}
async function Ye(e, n, i, r, o) {
  let { deadlineMs: s } = r,
    a = await he(e, n);
  if (a.kind !== "directory")
    return a.kind === "unreadable" ? { unverifiable: "unreadable" } : "absent";
  let u = a.path,
    h = await N(_(u, ".git"), se);
  switch (h.kind) {
    case "absent":
      return ge(u);
    case "directory":
      return { unverifiable: "nested_repository" };
    case "other":
      return { unverifiable: "unreadable" };
    case "file":
      break;
  }
  let l = h.text.trim();
  if (!l.startsWith("gitdir:")) return { unverifiable: "unreadable" };
  let c = l.slice(7).trim();
  if (c === "" || Ua(c, u)) return { unverifiable: "gitdir_outside_modules" };
  let m = W(u, c);
  if (!U(m, i.lexical) && !U(m, i.real)) return { unverifiable: "gitdir_outside_modules" };
  if (Jg(c, u)) return { unverifiable: "gitdir_outside_modules" };
  let g;
  try {
    g = await G(m);
  } catch {
    return { unverifiable: "unreadable" };
  }
  if (!U(g, i.real)) return { unverifiable: "gitdir_outside_modules" };
  try {
    return (await F(_(g, "commondir")), { unverifiable: "gitdir_outside_modules" });
  } catch (k) {
    if (b(k) !== "ENOENT") return { unverifiable: "unreadable" };
  }
  let f = _(g, "objects"),
    p = await ce(f, 0, new Set([f]));
  if (p !== void 0) return { unverifiable: p };
  let y = [_(g, "config"), _(g, "config.worktree")],
    S = new Set(y);
  for (let k of y) {
    let A = await fe(k, e, r, 0, S);
    if (A !== void 0) return { unverifiable: A };
  }
  let w = Sjt(ie(u));
  if (w === null) return { unverifiable: "unreadable" };
  let D = { GIT_CEILING_DIRECTORIES: w, GIT_COMMON_DIR: g },
    T = { repository: [`--git-dir=${g}`, `--work-tree=${u}`], env: es(D), deadlineMs: s };
  if (await Qe(u, T)) return { unverifiable: "nested_submodules" };
  let X = await NJ(u, { repository: T.repository, envPins: D });
  if (!X.ok) return { unverifiable: "unreadable" };
  let O = Ir(Me, !0),
    Y = [...X.args, ...(O ? rrt(["lfs"]) : [])],
    Z = await dt(Wt(), [...T.repository, ...Y, ...zn, ...Kae, ...(O ? ["-z"] : [])], {
      cwd: u,
      env: es(D, { userLocale: !0 }),
      timeout: s,
      preserveOutputOnError: !1,
    });
  if (Z.code !== 0) return { unverifiable: "unreadable" };
  let K = Z.stdout
      .split(
        O
          ? "\x00"
          : `
`,
      )
      .filter((k) => k.length > 0),
    I = K.filter((k) => !k.startsWith("??"));
  if (I.length > 0) {
    if (!O || I.length > Ce || I.some((v) => !v.startsWith(" M "))) return "tracked";
    let k = await o.userFilter(),
      A = I.map((v) => v.slice(3)),
      pe =
        k?.some(([, v]) => v.trim() !== "") && Date.now() < o.endAt
          ? await s9n(
              u,
              A,
              (v) =>
                dt(Wt(), [...T.repository, ...Y, ...zn, ...v], {
                  cwd: u,
                  env: T.env,
                  timeout: Math.max(1, Math.ceil(o.endAt - Date.now())),
                  preserveOutputOnError: !1,
                  stdin: "ignore",
                }),
              { maxBytes: Ue, deadlineAt: o.endAt },
            )
          : new Set();
    if (A.some((v) => !pe.has(v))) return "tracked";
  }
  return K.length > I.length ? "untracked" : "clean";
}
async function Ze(e, n) {
  let i = await _Bs(e, n);
  switch (i) {
    case "absent":
    case "blocked":
      return "absent";
    case "untracked":
      return i;
    case "repository":
      return { unverifiable: "unconfigured_gitlink" };
    case "unreadable":
      return { unverifiable: "unreadable" };
  }
}
function U(e, n) {
  return e.startsWith(n + Ae);
}
var Ke = 5,
  je = 10,
  B = 16,
  qe = /^[A-Za-z]:(?![\\/])/,
  Je = /^(?:\.\.\/+)*/;
function le(e, n) {
  return (
    e.includes("\uFFFD") || qe.test(e) || nc(re(e) ? e : e.replace(Je, "")) || Ua(e, n) || Jg(e, n)
  );
}
async function ce(e, n, i) {
  if (n > Ke || i.size > B) return "gitdir_outside_modules";
  try {
    if (!(await F(e)).isDirectory()) return "gitdir_outside_modules";
  } catch {
    return "unreadable";
  }
  let r = _(e, "info");
  try {
    if (!(await F(r)).isDirectory()) return "gitdir_outside_modules";
  } catch (a) {
    return x(b(a)) ? void 0 : "unreadable";
  }
  try {
    return (await F(_(r, "http-alternates")), "gitdir_outside_modules");
  } catch (a) {
    if (!x(b(a))) return "unreadable";
  }
  let o = await N(_(r, "alternates"), se);
  switch (o.kind) {
    case "absent":
      return;
    case "directory":
    case "other":
      return "unreadable";
    case "file":
      break;
  }
  let s = 0;
  for (let a of o.text.split(`
`)) {
    if (a === "" || a.startsWith("#")) continue;
    if ((s++, s > B || a.startsWith('"') || le(a, e))) return "gitdir_outside_modules";
    let u;
    try {
      u = await G(W(e, a));
    } catch (l) {
      if (x(b(l))) continue;
      return "unreadable";
    }
    if (i.has(u)) continue;
    i.add(u);
    let h = await ce(u, n + 1, i);
    if (h !== void 0) return h;
  }
  return;
}
var Ve = "^(include\\.path|includeif\\..*\\.path|core\\.excludesfile|core\\.attributesfile)$";
async function fe(e, n, i, r, o) {
  if (r > je || o.size > B) return "gitdir_outside_modules";
  let s = await N(e, tsn);
  switch (s.kind) {
    case "absent":
      return;
    case "directory":
    case "other":
      return "unreadable";
    case "file":
      break;
  }
  if (!/include|excludesfile|attributesfile/i.test(s.text)) return;
  let a = await ae(s.text, Ve, n, i);
  if (a === "unreadable") return "unreadable";
  if (a.length > B) return "gitdir_outside_modules";
  let u = ie(e);
  for (let { key: h, value: l } of a) {
    let c = h.startsWith("include");
    if (l === "" || l.startsWith("~") || l.startsWith("%(prefix)/") || (!c && !re(l)) || le(l, u))
      return "gitdir_outside_modules";
    if (!c) continue;
    let m = W(u, l),
      g;
    try {
      g = await G(m);
    } catch (p) {
      if (x(b(p))) continue;
      return "unreadable";
    }
    if (g !== m) return "gitdir_outside_modules";
    if (o.has(g)) continue;
    o.add(g);
    let f = await fe(g, n, i, r + 1, o);
    if (f !== void 0) return f;
  }
  return;
}
async function Qe(e, n) {
  let i = await qYt(e, n);
  if (typeof i === "string") return !0;
  return (await Promise.all(i.map((o) => _Bs(e, o)))).some(
    (o) => o !== "absent" && o !== "blocked",
  );
}
async function _Bs(e, n) {
  let i = await he(e, n);
  if (i.kind !== "directory") return i.kind;
  try {
    return (await F(_(i.path, ".git")), "repository");
  } catch (o) {
    if (!x(b(o))) return "unreadable";
  }
  let r = await ge(i.path);
  return r === "absent" || r === "untracked" ? r : "unreadable";
}
async function ge(e) {
  let n;
  try {
    n = await Ie(e);
  } catch (i) {
    return x(b(i)) ? "absent" : { unverifiable: "unreadable" };
  }
  try {
    return (await n.read()) === null ? "absent" : "untracked";
  } catch {
    return { unverifiable: "unreadable" };
  } finally {
    try {
      await n.close();
    } catch {}
  }
}
async function he(e, n) {
  let i = e;
  for (let r of n.split("/")) {
    i = _(i, r);
    try {
      if (!(await F(i)).isDirectory()) return { kind: "blocked" };
    } catch (o) {
      return x(b(o)) ? { kind: "absent" } : { kind: "unreadable" };
    }
  }
  return { kind: "directory", path: i };
}
function x(e) {
  return e === "ENOENT" || e === "ENOTDIR";
}
async function N(e, n) {
  let i = E() === "windows",
    r;
  if (i)
    try {
      let s = await F(e, { bigint: !0 });
      if (s.isDirectory()) return { kind: "directory" };
      if (!s.isFile()) return { kind: "other" };
      r = { dev: s.dev, ino: s.ino };
    } catch (s) {
      return x(b(s)) ? { kind: "absent" } : { kind: "other" };
    }
  let o;
  try {
    o = await Le(e, i ? R.O_RDONLY : R.O_RDONLY | R.O_NOFOLLOW | R.O_NONBLOCK);
  } catch (s) {
    let a = b(s);
    if (x(a)) return { kind: "absent" };
    return a === "EISDIR" ? { kind: "directory" } : { kind: "other" };
  }
  try {
    let s = await o.stat({ bigint: !0 });
    if (r !== void 0 && (s.dev !== r.dev || s.ino !== r.ino)) return { kind: "other" };
    if (s.isDirectory()) return { kind: "directory" };
    if (!s.isFile() || s.size > BigInt(n)) return { kind: "other" };
    let a = Number(s.size),
      { buffer: u, bytesRead: h } = await o.read(Buffer.alloc(a + 1), 0, a + 1, 0);
    if (h > a) return { kind: "other" };
    return { kind: "file", text: u.toString("utf8", 0, h) };
  } catch {
    return { kind: "other" };
  } finally {
    await o.close();
  }
}
export { yBs, LUl, HUl, s9n, fRe, Znt, vWe, rJi, qYt, NUl, _Bs };
