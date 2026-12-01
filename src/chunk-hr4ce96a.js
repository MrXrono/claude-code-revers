// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { lV, ssn, wjt, a1, At, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Wt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { th } from "/$bunfs/root/chunk-fec5znh0.js";
import { fvr, _Bi, SBi, bBi, kBi, $bl } from "/$bunfs/root/chunk-f59eq5wv.js";
import { Sp } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { sMe } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { rB } from "/$bunfs/root/chunk-7s42x0a7.js";
import { $3e } from "/$bunfs/root/chunk-zp6z0yzh.js";
import { V0e, M4l } from "/$bunfs/root/chunk-vge397dc.js";
import { x9, bHe } from "/$bunfs/root/chunk-45p3c4ek.js";
import { kY } from "/$bunfs/root/chunk-bmr22ktw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { constants as _ } from "fs";
import {
  lstat as A,
  mkdir as w,
  mkdtemp as M,
  open as v,
  opendir as h,
  rm as B,
  writeFile as H,
} from "fs/promises";
import { tmpdir as U } from "os";
import { isAbsolute as Y, join as l } from "path";
var z = 65536,
  D = 1e6,
  j = 33554432,
  K = 65536,
  X = 65536,
  J = 1e6,
  V = 67108864,
  Q = 256,
  Z = 20000,
  ee = 4096,
  te = [
    ["core.commitGraph", "false"],
    ["core.multiPackIndex", "false"],
  ],
  F = { disposition: "skip" },
  b = new Map([
    ["config", { disposition: "copy", kind: "file", maxBytes: D }],
    ["config.worktree", { disposition: "copy", kind: "file", maxBytes: D }],
    ["HEAD", { disposition: "copy", kind: "file", maxBytes: z }],
    ["packed-refs", { disposition: "copy", kind: "file", maxBytes: j }],
    ["shallow", { disposition: "copy", kind: "file", maxBytes: X }],
    ["refs", { disposition: "copy", kind: "dir", maxFileBytes: K, entries: "all" }],
    [
      "info",
      {
        disposition: "copy",
        kind: "dir",
        maxFileBytes: J,
        entries: new Set(["exclude", "attributes", "sparse-checkout", "grafts"]),
      },
    ],
    ["objects", { disposition: "in-place", kind: "dir" }],
    ["index", { disposition: "in-place", kind: "file" }],
    ["commondir", { disposition: "refuse" }],
    ["gitdir", { disposition: "refuse" }],
    ["reftable", { disposition: "refuse" }],
    ...[
      "hooks",
      "logs",
      "branches",
      "remotes",
      "FETCH_HEAD",
      "ORIG_HEAD",
      "MERGE_HEAD",
      "AUTO_MERGE",
      "REBASE_HEAD",
      "CHERRY_PICK_HEAD",
      "REVERT_HEAD",
      "MERGE_AUTOSTASH",
      "COMMIT_EDITMSG",
      "MERGE_MSG",
      "MERGE_MODE",
      "MERGE_RR",
      "SQUASH_MSG",
      "TAG_EDITMSG",
      "rebase-merge",
      "rebase-apply",
      "sequencer",
      "rr-cache",
      "worktrees",
      "modules",
      "lfs",
      "gc.log",
      "gc.pid",
      "description",
      "gitk.cache",
      x9,
      bHe,
    ].map((e) => [e, F]),
  ]),
  ne = /^(?:BISECT_[A-Z_]+|fsmonitor--daemon.*|.+\.lock)$/;
function ie(e) {
  return b.get(e) ?? (ne.test(e) ? F : void 0);
}
var re = [
    /^(?:commit|tag|pull|push|rebase|init|advice|color|column|help|status|fetch|user|branch)\..+$/,
    /^core\.(?:repositoryformatversion|filemode|bare|logallrefupdates|ignorecase|precomposeunicode|symlinks|autocrlf|eol|safecrlf|longpaths|sparsecheckout|sparsecheckoutcone|quotepath|abbrev|checkstat|trustctime|untrackedcache)$/,
    /^remote\..+\.(?:url|pushurl|fetch|promisor|partialclonefilter|tagopt|prune|mirror|gh-resolved)$/,
    /^submodule\.active$/,
    /^submodule\..+\.(?:active|branch|url)$/,
    /^http\.(?:.+\.)?extraheader$/,
    /^maintenance\..+$/,
    /^(?:extensions\.(?:objectformat|partialclone|worktreeconfig)|lfs\.repositoryformatversion)$/,
  ],
  oe = [
    /^http\.(?:.+\.)?(?:sslcainfo|sslcapath|sslverify|proxy)$/,
    /^lfs\..+\.(?:access|locksverify)$/,
    /^merge\.conflictstyle$/,
  ],
  se = new Set(["checkout", "rebase", "merge", "none"]);
async function WRo(e, n, r) {
  let i = Sp(e);
  if (!i?.workTree || i.gitDir !== i.commonDir) return null;
  if (sMe() && th(i.workTree) !== th(e))
    return m("a folder that is no longer the one that was checked", n);
  let { gitDir: o, workTree: a } = i,
    f;
  try {
    let c = await de(o);
    if (typeof c === "string") return m(c, n);
    let u = await pe(l(o, "objects"));
    if (u !== void 0) return m(u, n);
    let p = await ae();
    if (p === null) return m(N, n);
    f = await M(l(p, "ccdiff-"));
    let g = f,
      R = (await ge(o, g, c)) ?? (await me(g, c.has("config.worktree"), o !== l(a, ".git")));
    if (R !== void 0) return (await y(g), m(R, n));
    let T = VAs(g, o, a);
    if (!(await KAs(e, T, r))) return (await y(g), m(Fbl, n));
    return { spawn: T, dispose: () => y(g) };
  } catch (c) {
    if (f !== void 0) await y(f);
    return m(`unexpected error (${d(c)})`, n);
  }
}
var Fbl = "git older than 2.32, or its version unread";
async function KAs(e, n, r) {
  let { stdout: i, code: o } = await dt(Wt(), ["version"], {
    ...n,
    cwd: e,
    timeout: rB,
    abortSignal: r,
    preserveOutputOnError: !1,
    stdin: "ignore",
  }).catch(() => ({ stdout: "", code: 1 }));
  return o === 0 && M4l(V0e(i));
}
var N = "no folder for the copy";
async function ae() {
  if (!sMe()) return U();
  let e = s.CLAUDE_CODE_DIFF_COPY_ROOT;
  if (e === void 0 || !Y(e)) return null;
  return (await w(e, { recursive: !0, mode: 448 }), e);
}
async function y(e) {
  await B(e, { recursive: !0, force: !0 }).catch(() => {
    return;
  });
}
function m(e, n) {
  if ((t(`workspace diff: discovered repository refused (${e})`, { level: "warn" }), n !== void 0))
    le(e, BDd.of(n));
  return null;
}
var BDd = new W(() => new Set()),
  ce = 8,
  I = "",
  fe = /^[a-z0-9-]{1,40}(?:\.<\.\.\.>)?\.[a-z0-9-]{1,40}$/;
function le(e, n) {
  if (!sMe()) return;
  let r = jDd(e);
  if (n.has(r)) return;
  if (n.size >= ce) {
    if (!n.has(I))
      n.add(I),
        process.stderr.write(`${SBi}
`);
    return;
  }
  n.add(r),
    process.stderr.write(`${r}
`);
}
function jDd(e) {
  return `${fvr} ${ue(e)} ${_Bi}`;
}
function ue(e) {
  let n = /^(config entry|config value of|multi-line value for) (.+)$/.exec(e);
  if (n !== null) {
    let i = n[2] ?? "";
    if (!fe.test(i))
      return "Its own git settings (.git/config or .git/config.worktree) have a setting whose name is not shown: it is too long, or not plain letters, digits and dashes.";
    let o = i.includes("<...>")
      ? 'shown in lower case, "<...>" for the middle of its name'
      : "shown in lower case";
    if (n[1] === "config entry")
      return `Its own git settings (.git/config or .git/config.worktree) have the setting "${i}" (${o}), which is not one Claude Code accepts there.`;
    return n[1] === "config value of"
      ? `Its own git settings (.git/config or .git/config.worktree) give the setting "${i}" (${o}) a value that is not one Claude Code accepts there.`
      : `Its own git settings (.git/config or .git/config.worktree) give the setting "${i}" (${o}) a value that runs over several lines.`;
  }
  if (e === N) return bBi;
  if (e === Fbl) return kBi;
  let r = qe(e, " (");
  if (r === "unexpected error")
    return "An unexpected error stopped the check of its .git folder; the session's debug log has the details.";
  return $bl(r)
    ? `The check of its .git folder stopped at: ${r}.`
    : "The check of its .git folder stopped for a reason that is not shown.";
}
function G() {
  return [...wjt(), ...te];
}
function VAs(e, n, r) {
  return {
    env: {
      ...es(kY, { base: Gs(), repository: { gitDir: e, workTree: r, commonDir: e } }),
      ...$3e,
      ...a1(void 0, G()),
      GIT_OBJECT_DIRECTORY: l(n, "objects"),
      GIT_INDEX_FILE: l(n, "index"),
      [ssn]: "1",
    },
    extendEnv: !1,
    gitStartsIn: lV.filesystemRoot(),
  };
}
async function de(e) {
  let n = new Set(),
    r = 0;
  for await (let i of await h(e)) {
    if (++r > Q) return "oversized .git";
    let o = ie(i.name);
    if (o === void 0) return "unknown .git entry";
    switch (o.disposition) {
      case "skip":
        continue;
      case "refuse":
        return `.git/${i.name}`;
      case "copy":
      case "in-place":
        if (i.name === "index") {
          let a = await A(l(e, i.name));
          if (!a.isFile() || a.nlink > 1) return "symlinked, hardlinked or unexpected .git/index";
        } else if ((await S(e, i)) !== o.kind) return `symlinked or unexpected .git/${i.name}`;
        n.add(i.name);
    }
  }
  if (!n.has("config") || !n.has("HEAD")) return "no .git/config or .git/HEAD";
  return n;
}
async function pe(e) {
  let r = await k(e);
  if (r === null) return "symlinked or oversized .git/objects entry";
  for (let i of r)
    if ((await k(l(e, i))) === null) return "symlinked or oversized .git/objects entry";
  if (await ye(l(e, "info", "alternates"))) return ".git/objects/info/alternates";
  return;
}
async function ge(e, n, r) {
  await w(l(n, "refs"), { recursive: !0 });
  let i = { entries: 0, bytes: 0 };
  for (let [o, a] of b) {
    if (a.disposition !== "copy" || !r.has(o)) continue;
    let f = l(e, o),
      c = l(n, o);
    if (a.kind === "file") {
      if ((await P(f, c, a.maxBytes, i)) !== "copied")
        return `unreadable, linked or oversized .git/${o}`;
      continue;
    }
    if ((await w(c, { recursive: !0 }), !(await C(f, c, a.maxFileBytes, i, a.entries))))
      return `unreadable, linked or oversized entry under .git/${o}`;
  }
  return;
}
async function me(e, n, r) {
  let i = new Set(G().map(([a]) => a.toLowerCase()));
  if (r) i.add("core.worktree");
  let o = n ? ["config", "config.worktree"] : ["config"];
  for (let a of o) {
    let f = await At(Wt(), ["config", "--file", l(e, a), "--no-includes", "-z", "--list"], {
      cwd: lV.filesystemRoot().path,
      gitStartsIn: lV.filesystemRoot(),
      timeout: rB,
      maxBuffer: 4000000,
      env: { ...es(kY, { base: Gs() }), ...$3e, GIT_DIR: l(e, "no-repository-here"), [ssn]: "1" },
      extendEnv: !1,
      stdin: "ignore",
    });
    if (f.code !== 0) return `config ${a} unlistable`;
    for (let c of f.stdout.split("\x00")) {
      if (c === "") continue;
      let u = c.indexOf(`
`),
        p = u === -1 ? c : c.slice(0, u),
        g = u === -1 ? "" : c.slice(u + 1);
      if (
        g.includes(`
`)
      )
        return `multi-line value for ${O(p)}`;
      if (!_e(p, g, i)) return `${Ee(p) ? "config value of" : "config entry"} ${O(p)}`;
    }
  }
  return;
}
var x = /^submodule\..+\.update$/;
function Ee(e) {
  return e === "extensions.refstorage" || x.test(e);
}
function _e(e, n, r) {
  if (e === "extensions.refstorage") return n === "files";
  if (x.test(e)) return se.has(n);
  return r.has(e) || re.some((i) => i.test(e)) || (sMe() && oe.some((i) => i.test(e)));
}
function O(e) {
  let n = e.split(".");
  return n.length <= 2 ? e : `${n[0]}.<...>.${n.at(-1)}`;
}
async function C(e, n, r, i, o) {
  let a;
  try {
    a = await h(e);
  } catch (f) {
    return q(f);
  }
  for await (let f of a) {
    if (++i.entries > Z) return !1;
    if (o !== "all" && !o.has(f.name)) continue;
    let c = l(e, f.name),
      u = l(n, f.name),
      p = await S(e, f);
    if (p === "dir" && o === "all") {
      if ((await w(u, { recursive: !0 }), !(await C(c, u, r, i, "all")))) return !1;
    } else if (p === "file") {
      if ((await P(c, u, r, i)) !== "copied") return !1;
    } else return !1;
  }
  return !0;
}
async function S(e, n) {
  if (n.isSymbolicLink()) return "reject";
  if (n.isDirectory()) return "dir";
  if (n.isFile()) return "file";
  try {
    let r = await A(l(e, n.name));
    return r.isSymbolicLink() ? "reject" : r.isDirectory() ? "dir" : r.isFile() ? "file" : "reject";
  } catch {
    return "reject";
  }
}
async function k(e) {
  let n;
  try {
    n = await h(e);
  } catch (o) {
    return q(o) ? [] : null;
  }
  let r = [],
    i = 0;
  for await (let o of n) {
    if (++i > ee) return null;
    let a = await S(e, o);
    if (a === "reject") return null;
    if (a === "dir") r.push(o.name);
  }
  return r;
}
function L() {
  return E() === "windows" ? _.O_RDONLY : _.O_RDONLY | _.O_NONBLOCK | _.O_NOFOLLOW;
}
async function P(e, n, r, i) {
  let o;
  try {
    o = await v(e, L());
  } catch (a) {
    return q(a) ? "absent" : "refused";
  }
  try {
    let a = await o.stat();
    if (!a.isFile() || a.nlink > 1 || a.size > r) return "refused";
    if (((i.bytes += a.size), i.bytes > V)) return "refused";
    let f = Buffer.alloc(a.size),
      c = 0;
    while (c < a.size) {
      let { bytesRead: u } = await o.read(f, c, a.size - c, c);
      if (u === 0) break;
      c += u;
    }
    if (c !== a.size) return "refused";
    return (await H(n, f), "copied");
  } catch {
    return "refused";
  } finally {
    await o.close().catch(() => {
      return;
    });
  }
}
async function ye(e) {
  let n;
  try {
    n = await v(e, L());
  } catch (r) {
    return !q(r);
  }
  try {
    let r = await n.stat();
    return !r.isFile() || r.size > 0;
  } finally {
    await n.close().catch(() => {
      return;
    });
  }
}
export { WRo, Fbl, KAs, BDd, jDd, VAs };
