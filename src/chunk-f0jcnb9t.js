// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { gA, ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, B, lr, Btr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { H, d, b, q, dn, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { FE, Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import {
  cn,
  Qo,
  Zut,
  Nf,
  B6,
  Ua,
  Td,
  pee,
  T1,
  wu,
  Ab,
  QGt,
  Ji,
} from "/$bunfs/root/chunk-8e8ebty4.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { pX } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Ni } from "/$bunfs/root/chunk-rg4cpfa7.js";
import { ii, fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { kb, Ut, t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Doe } from "/$bunfs/root/chunk-43b9tehq.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { MH, Lr } from "/$bunfs/root/chunk-k5vzsefg.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { zn, eS, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { jXo, dIe, At, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { f6 } from "/$bunfs/root/chunk-n2z8bn4h.js";
import { cr, Gr } from "/$bunfs/root/chunk-rb4mqfhk.js";
import { zer, kTe, FFn, Axd } from "/$bunfs/root/chunk-0ctd58ej.js";
import { Ru, NH } from "/$bunfs/root/chunk-16659z4r.js";
import { my } from "/$bunfs/root/chunk-y3ygk339.js";
import { rM } from "/$bunfs/root/chunk-fzmgw72k.js";
import { lIe } from "/$bunfs/root/chunk-r06tnnca.js";
import { na } from "/$bunfs/root/chunk-afn48vcm.js";
import { vTe } from "/$bunfs/root/chunk-7jg200t7.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var D$e = Symbol("git-repo-negative-result"),
  lt = Symbol("git-repo-unreadable-result");
class te {
  rootByPath = new Nd({ max: 50 });
  canonicalRootByRoot = new Nd({ max: 50 });
  remoteSlugByRoot = new Nd({ max: 50 });
  monorepoRuledOutByRoot = new Nd({ max: 50 });
  monorepoVerdictByDir = new Nd({ max: 50 });
  gitDirByCwd = new Map();
  linkedFromRootByPin = new Nd({ max: 64 });
  hostWorktreeReport;
  lastRemoteHash;
  markersByRoot = new Nd({ max: 50 });
  repositoryByCwd = new Map();
  repositoryDetectionByCwd = new Map();
  remoteHostByCwd = new Map();
  repoClassByCanonicalRoot = new Map();
  linguistGeneratedByPath = new Map();
  wcRootByPath = new Nd({ max: 50 });
  wcTrunkByRoot = new Map();
  wcWorktreesByRoot = new Nd({ max: 50, ttl: 60000 });
  wcRemoteHashByRoot = new Nd({ max: 50 });
  wcHeadByRoot = new Map();
  sessionRepoNameByCwd = new Nd({ max: 50 });
  diffCheckoutIsRepo = new Map();
  diffListsShort = new Nd({ max: 50 });
  rootPins = null;
  identityRootBySessionFolder = new Map();
  gitExecutable = null;
  gitBehindLauncher = null;
  gitLauncherProbe = null;
  gitLauncherVerdictStore = null;
  reportedHookInstallSkips = new Set();
  clear() {
    this.rootByPath.clear(),
      this.canonicalRootByRoot.clear(),
      this.remoteSlugByRoot.clear(),
      this.monorepoRuledOutByRoot.clear(),
      this.monorepoVerdictByDir.clear(),
      this.gitDirByCwd.clear(),
      this.linkedFromRootByPin.clear(),
      (this.hostWorktreeReport = void 0),
      (this.lastRemoteHash = void 0),
      this.markersByRoot.clear(),
      this.repositoryByCwd.clear(),
      this.repositoryDetectionByCwd.clear(),
      this.remoteHostByCwd.clear(),
      this.repoClassByCanonicalRoot.clear(),
      this.linguistGeneratedByPath.clear(),
      this.wcRootByPath.clear(),
      this.wcTrunkByRoot.clear(),
      this.wcWorktreesByRoot.clear(),
      this.wcRemoteHashByRoot.clear(),
      this.wcHeadByRoot.clear(),
      this.sessionRepoNameByCwd.clear(),
      this.diffCheckoutIsRepo.clear(),
      this.diffListsShort.clear(),
      (this.rootPins = null),
      this.identityRootBySessionFolder.clear(),
      (this.gitExecutable = null),
      (this.gitBehindLauncher = null),
      (this.gitLauncherProbe = null),
      (this.gitLauncherVerdictStore = null),
      this.reportedHookInstallSkips.clear();
  }
}
function cXe(e, n, r) {
  let o = e.get(n);
  if (o !== void 0) return o;
  let l = r(n);
  return (e.set(n, l), l);
}
var Je = new W(() => new te());
function Ec() {
  return Je.of(F().host);
}
import { createHash as ti } from "crypto";
import {
  accessSync as ei,
  closeSync as ni,
  constants as Ft,
  fstatSync as ri,
  lstatSync as $e,
  openSync as oi,
  readFileSync as kt,
  readSync as si,
  realpathSync as st,
  statSync as Xt,
} from "fs";
import { lstat as ai, realpath as qt } from "fs/promises";
import { homedir as li } from "os";
import {
  basename as Et,
  dirname as nt,
  isAbsolute as Lt,
  join as k,
  resolve as V,
  sep as A,
} from "path";
import * as I from "path/win32";
var Qe = new Set(["gh pr create -R*", "gh pr create -F*", "gh pr create -H*"]);
function uXe(e) {
  return e.flatMap((n) => (Qe.has(n) ? [`Bash(${n})`] : [`Bash(${n})`, `PowerShell(${n})`]));
}
function ee(e) {
  return e.filter((n) => n !== "PowerShell(git checkout -b *)");
}
var qrn = [
    "git commit *--fil*",
    "git commit -F*",
    "git commit * -F*",
    "git commit *--te*",
    "git commit -t*",
    "git commit * -t*",
    "git commit *--pathspec-fr*",
    "git commit *--no-veri*",
    "git commit *--no-g*",
    "git commit *--am*",
    "git commit *--allow-empty*",
    "git commit *--reu*",
    "git commit *--ree*",
  ],
  Yrn = [
    "git push *--force*",
    "git push -f*",
    "git push * -f*",
    "git push *--de*",
    "git push -d*",
    "git push * -d*",
    "git push * :**",
    'git push *":**',
    "git push *':**",
    "git push * +*",
    'git push *"+*',
    "git push *'+*",
    "git push *--pu*",
    "git push -o*",
    "git push * -o*",
    "git push *--m*",
    "git push *--pru*",
    "git push *--no-veri*",
    "git push *--rece*",
    "git push *--e*",
  ],
  SXo = [
    "gh pr create *--repo*",
    "gh pr create -R*",
    "gh pr create * -R*",
    "gh pr create *--body-file*",
    "gh pr create -F*",
    "gh pr create * -F*",
    "gh pr create *--head*",
    "gh pr create -H*",
    "gh pr create * -H*",
    "gh pr create *--recover*",
  ],
  wXo = ["gh pr create *--base*", "gh pr create * -B*"],
  bXo = ["git *--output*"],
  Xrn = ["git checkout *--f*", "git checkout -f*", "git checkout * -f*"],
  Jrn = [
    "git add --f*",
    "git add * --f*",
    "git add -f*",
    "git add * -f*",
    "git add --c*",
    "git add * --c*",
  ],
  qFa = [
    "gh pr edit *--repo*",
    "gh pr edit -R*",
    "gh pr edit * -R*",
    "gh pr edit *--body-file*",
    "gh pr edit -F*",
    "gh pr edit * -F*",
    "gh pr edit *--base*",
    "gh pr edit -B*",
    "gh pr edit * -B*",
    "gh pr edit http*",
  ],
  Q = "A skill active in this turn",
  ct =
    "The match is on the command text, with quotes resolved on Bash (case-insensitive in PowerShell, so a lowercase short flag can trip an uppercase one), so message, body or path text that merely contains one of these fragments trips it too; reword that text if so.",
  it =
    "If the user explicitly asked for the refused form, say it cannot run inside this skill instead of substituting something else or routing it through another tool.",
  tn = `${Q} refuses \`git commit\` options that read the message from a file or template, skip hooks, amend, reuse a message or allow an empty commit (tokens starting \`--fil\`, \`--te\`, \`--pathspec-fr\`, \`--no-veri\`, \`--no-g\`, \`--am\`, \`--allow-empty\`, \`--reu\`, \`--ree\`, \` -F\`, \` -t\`). The option is refused, not the commit: pass the message inline with \`-m\` as the skill's example shows. ${ct} ${it}`,
  en = `${Q} refuses \`git push\` forms that force, delete, mirror or prune refs, set push options, skip the pre-push hook or name a receive-pack (tokens starting \`--force\`, \` -f\`, \` +\`, \`--de\`, \` -d\`, \` :\`, \`--m\`, \`--pru\`, \`--pu\`, \` -o\`, \`--no-veri\`, \`--rece\`, \`--e\`). A plain push of the branch to the configured remote is fine. The match is on the command text, so a ref name containing one of these fragments trips it too; tell the user rather than rewriting the command to slip past. ${it}`,
  nn = `${Q} runs \`gh pr create\` only in its instructed form and refuses \`--repo\`/\`-R\`, \`--head\`/\`-H\`, \`--body-file\`/\`-F\` and \`--recover\` on it. The option is refused, not opening the pull request: re-run it with the title and body passed inline as the skill's example shows; that retry is the intended fix, not a workaround. ${ct} ${it}`,
  rn = `${Q} refuses \`--base\`/\`-B\` on \`gh pr create\` in PowerShell, where the \`-b\` short form of \`--body\` trips it too: spell it \`--body\`. The option is refused, not opening the pull request: if the default branch is the intended target, re-run it without \`--base\`, with the title and body passed inline as the skill's example shows, and the pull request opens against it. ${ct} ${it}`,
  on = `${Q} refuses \`gh pr edit\` with \`--repo\`/\`-R\`, \`--body-file\`/\`-F\`, \`--base\`/\`-B\` or a URL selector: edit the current branch's PR with the title and body passed inline and no selector. ${ct} ${it}`,
  sn = `${Q} refuses \`--output\` on git commands (it writes to an arbitrary path): drop it and read stdout. ${ct}`,
  an = `${Q} refuses \`git checkout\` with \`--force\`/\`-f\` (tokens starting \`--f\` or \` -f\`): create the branch with a plain \`git checkout -b\`. The match is on the command text, so a branch name containing \`--f\` trips it too. ${it}`,
  ln = `${Q} refuses \`git add\` with \`--force\`/\`-f\` (it stages ignored files such as \`.env\`) or \`--chmod\` (tokens starting \`--f\`, \`-f\`, \`--c\`): stage the paths by name without the option. ${ct} ${it}`;
function rt(e, n) {
  return uXe(e).map((r) => [r, n]);
}
var Osi = Object.fromEntries([
  ...rt(qrn, tn),
  ...rt(Yrn, en),
  ...rt(SXo, nn),
  ...wXo.map((e) => [`PowerShell(${e})`, rn]),
  ...rt(qFa, on),
  ...rt(bXo, sn),
  ...rt(Xrn, an),
  ...rt(Jrn, ln),
]);
import { constants as un } from "fs";
import { lstat as Nt, open as fn, realpath as hn, statfs as gn } from "fs/promises";
import { dirname as ne, join as ut } from "path";
var GKe = { head: "HEAD", objects: "objects", refs: "refs", commondir: "commondir" },
  It = Object.values(GKe);
function se(e) {
  let n = !1,
    r = !1,
    o = !1,
    l = !1;
  for (let u of e) {
    let f = u.isDirectory || u.isSymbolicLink;
    (n ||= u.name === GKe.head && !u.isDirectory),
      (r ||= u.name === GKe.objects && f),
      (o ||= u.name === GKe.refs && f),
      (l ||= u.name === GKe.commondir);
  }
  return n && ((r && o) || l);
}
async function tes(e) {
  let n = await Promise.all(
    It.map((r) =>
      Nt(ut(e, r)).then(
        (o) => ({ name: r, isDirectory: o.isDirectory(), isSymbolicLink: o.isSymbolicLink() }),
        () => null,
      ),
    ),
  );
  return se(n.filter((r) => r !== null));
}
var Gt = /^\.(?:\/\.?)?\n?$/,
  St = 4,
  Isi = [GKe.commondir, "packed-refs", "FETCH_HEAD", "ORIG_HEAD"],
  kXo = ["config", "config.worktree", "config.lock", "config.worktree.lock"],
  ie = [GKe.head, ...kXo],
  pn = [...Isi, "description"];
async function yEd(e) {
  let n = await Promise.all(ie.map((u) => Bt(e, u, "file")));
  if (!n.includes(!0)) return !1;
  let [r, [o, l]] = await Promise.all([
    Promise.all(pn.map((u) => Bt(e, u, "file"))),
    Promise.all([GKe.objects, GKe.refs].map((u) => Bt(e, u, "any"))),
  ]);
  return (
    U(n, (u) => u) > 1 ||
    r.includes(!0) ||
    (o === !0 && l === !0) ||
    (n[ie.indexOf(GKe.head)] === !0 && l === !0)
  );
}
function Bt(e, n, r) {
  return Nt(ut(e, n)).then(
    (o) => r === "any" || !o.isDirectory(),
    (o) => !dn(o),
  );
}
var oe = "gitdir: ",
  mn = 391;
async function Mt(e) {
  return Nt(e).catch((n) => {
    if (["ENOENT", "ENOTDIR"].includes(b(n) ?? "")) return null;
    throw n;
  });
}
async function yn(e) {
  if (pee(e)) return !0;
  if (!["linux", "wsl"].includes(E())) return !1;
  return (await gn(e).catch(() => null))?.type === mn;
}
async function wn(e) {
  let n = await Promise.all(
    It.map(async (r) => {
      let o = await Mt(ut(e, r));
      return o && { name: r, isDirectory: o.isDirectory(), isSymbolicLink: o.isSymbolicLink() };
    }),
  );
  return se(n.filter((r) => r !== null));
}
async function bn(e) {
  let [n, r, o, l] = await Promise.all(It.map((u) => Mt(ut(e, u))));
  if (!n || n.isDirectory()) return "no";
  for (let u of [r, o]) if (!u?.isDirectory() && !u?.isSymbolicLink()) return "no";
  if (!l) return "yes";
  return E() !== "windows" && l.isFile() && l.size <= St ? "if_stub" : "no";
}
async function Rn(e, n) {
  let r = await fn(e, un.O_RDONLY | Lr);
  try {
    let o = await r.stat();
    if (!o.isFile()) return null;
    let l = Buffer.alloc(n),
      { bytesRead: u } = await r.read(l, 0, n, 0);
    return u < Math.min(n, o.size) ? null : l.toString("utf8", 0, u);
  } finally {
    await r.close();
  }
}
async function YFa(e) {
  try {
    let n = [];
    for (let r = await hn(e); ; r = ne(r)) {
      if (await yn(r)) return !1;
      if (await wn(r)) {
        for (let { path: f, taken: h } of n) {
          let g = await Rn(f, oe.length);
          if (g !== null && h(g)) return !1;
        }
        return !0;
      }
      let o = ut(r, ".git"),
        l = await Mt(o),
        u = l?.isDirectory() ? await bn(o) : "no";
      if (u === "yes") return !1;
      if (u === "if_stub") n.push({ path: ut(o, GKe.commondir), taken: (f) => Gt.test(f) });
      if (l?.isFile()) n.push({ path: o, taken: (f) => f.startsWith(oe) });
      if (ne(r) === r) return !1;
    }
  } catch (n) {
    if (!_n(n)) i(H(n));
    return !0;
  }
}
var kn = "bot_protected_tengu_buzzing_sketch";
function nes() {
  return Ir(kn, !0);
}
var vn = "tengu_atomic_garden";
function ae() {
  return Ir(vn, !0);
}
import { open as En } from "fs/promises";
import { join as Pn } from "path";
function L$e(e) {
  return e.includes("\x00");
}
async function XFa(e, n, r, o) {
  let l = await $t(e);
  return l.ok ? iTt(l.text, n, r, o) : null;
}
async function $t(e) {
  try {
    let n = await En(Pn(e, "config"), "r");
    try {
      let o = Buffer.allocUnsafe(8192),
        l = 0;
      while (l < 1e6) {
        if (l === o.length) o = Buffer.concat([o], Math.min(1e6, l * 16));
        let { bytesRead: h } = await n.read(o, l, o.length - l, l);
        if (h === 0) break;
        l += h;
      }
      let u = !1;
      if (l === 1e6) {
        let h = Buffer.allocUnsafe(1),
          { bytesRead: g } = await n.read(h, 0, 1, l);
        u = g > 0;
      }
      let f = o.subarray(0, l).toString("utf-8");
      if (u) {
        let h = f.lastIndexOf(`
`);
        f = h === -1 ? "" : f.slice(0, h);
      }
      return L$e(f) ? { ok: !1, cause: "nul_byte" } : { ok: !0, text: f };
    } finally {
      await n.close();
    }
  } catch {
    return { ok: !1, cause: "read_failed" };
  }
}
function iTt(e, n, r, o) {
  for (let l of zt(e, n, r, o)) return l;
  return null;
}
function JFa(e, n, r, o) {
  return [...zt(e, n, r, o)];
}
function _Ed(e, n, r, o) {
  return [...zt(e, n, r, o, "true")];
}
var Sn = /^([A-Za-z][A-Za-z0-9-]*)\s*(?:[#;].*)?$/;
function* zt(e, n, r, o, l) {
  let u = e.split(`
`),
    f = n.toLowerCase(),
    h = o.toLowerCase(),
    g = !1;
  for (let p of u) {
    let y = p.trim();
    if (y.length === 0 || y[0] === "#" || y[0] === ";") continue;
    if (y[0] === "[") {
      g = Ht(y, f, r);
      continue;
    }
    if (!g) continue;
    let w = le(y);
    if (w && w.key.toLowerCase() === h) yield w.value;
    else if (l !== void 0 && Sn.exec(y)?.[1]?.toLowerCase() === h) yield l;
  }
}
function SEd(e) {
  let n = [],
    r = [],
    o = null;
  for (let l of e.split(`
`)) {
    let u = l.trim();
    if (u.length === 0 || u[0] === "#" || u[0] === ";") continue;
    if (u[0] === "[") {
      o = Ht(u, "include", null) || xn.test(u) ? "include" : Ht(u, "core", null) ? "core" : null;
      continue;
    }
    let f = o === null ? null : le(u);
    if (!f || f.value.length === 0) continue;
    let h = f.key.toLowerCase();
    if (o === "include" && h === "path") n.push(f.value);
    else if (o === "core" && (h === "excludesfile" || h === "attributesfile")) r.push(f.value);
  }
  return { includes: n, files: r };
}
var xn = /^\[includeif[ \t]*"(?:[^"\\]|\\.)*"\]/i;
function le(e) {
  let n = 0;
  while (n < e.length && Dn(e.charAt(n))) n++;
  if (n === 0) return null;
  let r = e.slice(0, n);
  while (n < e.length && (e[n] === " " || e[n] === "\t")) n++;
  if (n >= e.length || e[n] !== "=") return null;
  n++;
  while (n < e.length && (e[n] === " " || e[n] === "\t")) n++;
  let o = Cn(e, n);
  return { key: r, value: o };
}
function Cn(e, n) {
  let r = "",
    o = !1,
    l = n;
  while (l < e.length) {
    let u = e.charAt(l);
    if (!o && (u === "#" || u === ";")) break;
    if (u === '"') {
      (o = !o), l++;
      continue;
    }
    if (u === "\\" && l + 1 < e.length) {
      let f = e.charAt(l + 1);
      if (o) {
        switch (f) {
          case "n":
            r += `
`;
            break;
          case "t":
            r += "\t";
            break;
          case "b":
            r += "\b";
            break;
          case '"':
            r += '"';
            break;
          case "\\":
            r += "\\";
            break;
          default:
            r += f;
            break;
        }
        l += 2;
        continue;
      }
      if (f === "\\") {
        (r += "\\"), (l += 2);
        continue;
      }
    }
    (r += u), l++;
  }
  if (!o) r = Tn(r);
  return r;
}
function Tn(e) {
  let n = e.length;
  while (n > 0 && (e[n - 1] === " " || e[n - 1] === "\t")) n--;
  return e.slice(0, n);
}
function Ht(e, n, r) {
  let o = On(e);
  return o !== null && o.sectionLower === n && o.subsection === r;
}
function On(e) {
  let n = 1;
  while (n < e.length && e[n] !== "]" && e[n] !== " " && e[n] !== "\t" && e[n] !== '"') n++;
  let r = e.slice(1, n).toLowerCase();
  if (n < e.length && e[n] === "]") return { sectionLower: r, subsection: null };
  while (n < e.length && (e[n] === " " || e[n] === "\t")) n++;
  if (n >= e.length || e[n] !== '"') return null;
  n++;
  let o = "";
  while (n < e.length && e[n] !== '"') {
    if (e[n] === "\\" && n + 1 < e.length) {
      let l = e.charAt(n + 1);
      if (l === "\\" || l === '"') {
        (o += l), (n += 2);
        continue;
      }
      (o += l), (n += 2);
      continue;
    }
    (o += e[n]), n++;
  }
  if (n >= e.length || e[n] !== '"') return null;
  if ((n++, n >= e.length || e[n] !== "]")) return null;
  return { sectionLower: r, subsection: o };
}
function Dn(e) {
  return (e >= "a" && e <= "z") || (e >= "A" && e <= "Z") || (e >= "0" && e <= "9") || e === "-";
}
var Fn = "bot_protected_tengu_gentle_flask";
function G0n() {
  return Ir(Fn, !0);
}
import {
  closeSync as wr,
  constants as br,
  fstatSync as _r,
  lstatSync as Rr,
  openSync as kr,
  readlinkSync as vr,
  readSync as Er,
  realpathSync as Pr,
  statSync as Sr,
  unwatchFile as xr,
} from "fs";
import {
  lstat as De,
  readdir as Cr,
  readFile as Rt,
  realpath as Tr,
  stat as bt,
} from "fs/promises";
import { constants as Ln } from "fs";
import * as tt from "fs/promises";
import { constants as ce } from "fs";
function Msi(e) {
  let n = e === "win32" ? 0 : (ce.O_NONBLOCK ?? 0);
  return ce.O_RDONLY | n;
}
async function lI(e, n, r) {
  let o = r?.fromTail === !0 ? "unreadable" : null,
    l;
  try {
    let u = r?.noFollow ? (Ln.O_NOFOLLOW ?? 0) : 0;
    l = await tt.open(e, Msi("linux") | u);
    let f = await l.stat();
    if (!f.isFile()) return o;
    if (r?.requireNlink1 && f.nlink !== 1) return o;
    if (r?.verifyHandlePath) {
      let w = null;
      if (
        ((w = await tt.readlink(`/proc/self/fd/${l.fd}`).catch(() => null)),
        w !== null && w.endsWith(" (deleted)"))
      )
        return o;
      if (w === null) {
        w = await tt.realpath(e);
        let _ = await tt.stat(w);
        if (_.dev !== f.dev || _.ino !== f.ino) return o;
      }
      if (!r.verifyHandlePath(w)) return o;
    }
    if (r?.fromTail === !0) {
      let w = f.size > n ? f.size - n : 0,
        _ = Buffer.alloc(f.size - w),
        x = await de(l, _, w),
        C = Vt(_.subarray(0, x), r.sniffEncoding),
        S = w + x;
      if (w === 0) return { content: C, truncated: !1, end: S };
      let M = C.indexOf(`
`);
      return { content: M === -1 ? "" : C.slice(M + 1), truncated: !0, end: S };
    }
    let h = Math.min(f.size, n + 1),
      g = Buffer.alloc(h),
      p = await de(l, g, 0);
    if (r?.sniffEncoding === !0) {
      let w = f.size > n ? Math.min(p, n) : p,
        _ = g.subarray(0, w),
        x = Vt(_, !0),
        C = f.size > n,
        S = C
          ? `${x}
\u2026[truncated at ${n} bytes of ${f.size} bytes]`
          : x;
      return r.withBytes === !0 ? { content: S, bytes: _, truncated: C } : S;
    }
    let y = Vt(g.subarray(0, p), !1);
    return y.length > n
      ? `${y.slice(0, n)}
\u2026[truncated at ${n} chars of ${f.size} bytes]`
      : y;
  } catch (u) {
    return zKe(u) ? null : o;
  } finally {
    await l?.close().catch(() => {
      return;
    });
  }
}
function zKe(e) {
  let n = b(e);
  return n === "ENOENT" || n === "ENOTDIR";
}
async function de(e, n, r) {
  let o = 0;
  while (o < n.length) {
    let { bytesRead: l } = await e.read(n, o, n.length - o, r + o);
    if (l === 0) break;
    o += l;
  }
  return o;
}
function Vt(e, n) {
  if (n !== !0) return e.toString("utf8");
  let r = vTe(e),
    o = 0;
  if (r === "utf8") {
    let u = e.subarray(0, Math.min(e.length, 512)),
      f = 0,
      h = 0;
    for (let g = 0; g < u.length; g++)
      if (u[g] === 0)
        if (g % 2 === 0) f++;
        else h++;
    if (u.length >= 8 && (f + h) * 4 > u.length) (r = "utf16le"), (o = f > h ? 1 : 0);
  }
  let l = e.subarray(o).toString(r);
  return l.charCodeAt(0) === 65279 ? l.slice(1) : l;
}
import {
  dirname as ht,
  isAbsolute as Or,
  join as v,
  relative as Dr,
  resolve as j,
  sep as _t,
} from "path";
import { realpath as Qn, unwatchFile as tr } from "fs";
import { homedir as er } from "os";
import { basename as Yt, dirname as ft } from "path";
import { constants as An, watch as Bn } from "fs";
import { mkdtemp as Wn, open as pe, rm as Nn } from "fs/promises";
import { join as he } from "path";
var In = 1500,
  Gn = 100,
  Mn = 384,
  Hn = 2,
  Un = new Set(["EMFILE", "ENFILE", "ENOSPC"]);
async function Dsi(e = {}) {
  let n;
  try {
    n = await Wn(he(e.directory ?? my(), "fswatch-probe-"));
  } catch (r) {
    return (t(`[fs.watch probe] no probe dir: ${d(r)}`), "unprobed");
  }
  try {
    return await $n(he(n, "probe"), e);
  } catch (r) {
    return (t(`[fs.watch probe] no probe file: ${d(r)}`), "unprobed");
  } finally {
    await Zn(n);
  }
}
async function $n(e, n) {
  let r = await Vn(e),
    o = { hasFired: !1, wasRefused: !1 },
    l = n.watch ?? Bn,
    u;
  try {
    u = l(e, () => {
      o.hasFired = !0;
    });
  } catch (h) {
    return (t(`[fs.watch probe] watch() threw: ${d(h)}`), ge(h) ? "refused" : "unprobed");
  }
  u.on("error", (h) => {
    (o.wasRefused ||= ge(h)), t(`[fs.watch probe] watcher error: ${d(h)}`);
  });
  try {
    await Kn(r, o, n);
  } finally {
    await jn(u, n);
  }
  let f = Xn(o);
  return (t(`[fs.watch probe] verdict: ${f}`), f);
}
async function Vn(e) {
  let n = await pe(e, "wx", Mn);
  try {
    await n.write("0", 0);
    let { dev: r, ino: o } = await n.stat({ bigint: !0 });
    return { path: e, dev: r, ino: o };
  } finally {
    await n.close();
  }
}
async function Yn(e, n) {
  let r = await pe(e.path, An.O_WRONLY | Lr);
  try {
    let o = await r.stat({ bigint: !0 });
    if (o.dev !== e.dev || o.ino !== e.ino || o.nlink !== 1n)
      throw Error("the probe file was replaced while the probe ran");
    await r.write(String(n), 0);
  } finally {
    await r.close();
  }
}
function ge(e) {
  let n = b(e);
  return n !== void 0 && Un.has(n);
}
async function jn(e, n) {
  await G(me(n) * Hn), e.close();
}
function me(e) {
  return e.rewriteEveryMs ?? Gn;
}
async function Kn(e, n, r) {
  let o = r.budgetMs ?? In,
    l = me(r),
    u = performance.now(),
    f = 0;
  while (!qn(n) && performance.now() - u < o) (f += 1), await Yn(e, f), await G(l);
}
function qn(e) {
  return e.hasFired || e.wasRefused;
}
function Xn(e) {
  return e.hasFired ? "delivers" : e.wasRefused ? "refused" : "silent";
}
async function Zn(e) {
  try {
    await Nn(e, { recursive: !0, force: !0 });
  } catch {
    return;
  }
}
import { watchFile as Jn } from "fs";
function vXo(e, n, r) {
  let o = (l, u) => {
    try {
      r(l, u);
    } catch (f) {
      i(f);
    }
  };
  try {
    Jn(e, n, o);
  } catch (l) {
    i(l);
  }
  return o;
}
var nr = "tengu_brisk_pinecone";
class we {
  on = void 0;
  forget() {
    this.on = void 0;
  }
  isOn() {
    let e = FE();
    if (e === null) return !0;
    return ((this.on ??= e.cached(nr, !0)), this.on);
  }
}
var rr = new we();
function aTt() {
  let e = E();
  return (
    (s.CLAUDE_CODE_CONFIG_WATCH_EVENTS && e === "linux") ||
    ((e === "windows" || e === "macos") && Ru() && rr.isOn())
  );
}
async function ir(e) {
  if (E() !== "windows" || NH()) return !0;
  let n = er(),
    r = await re()
      .realpath(n)
      .catch(() => n),
    o = ft(e).toLowerCase();
  return o === n.toLowerCase() || o === r.toLowerCase();
}
var or = 5000,
  sr = 5000,
  ar = 1e4;
class be {
  verdict = void 0;
  forget() {
    this.verdict = void 0;
  }
  read() {
    return ((this.verdict ??= Dsi({ budgetMs: sr })), this.verdict);
  }
}
var ur = new be();
function z$d(e) {
  if (E() !== "windows") return Promise.resolve(!1);
  return new Promise((n) => Qn.native(e, (r, o) => n(!r && Qo(Ab(o)))));
}
function fr(e, n, r) {
  return lIe(e, r, n);
}
async function ye(e) {
  try {
    let { dev: n, ino: r } = await re().statBigint(e);
    return `${n}:${r}`;
  } catch {
    return "absent";
  }
}
class EXo {
  file;
  options;
  onStat;
  watcher = void 0;
  watchedDirectory = void 0;
  pollListener = void 0;
  pollMs = void 0;
  lastStat = void 0;
  standInTimer = void 0;
  eventLagTimer = void 0;
  gaveUpOnEvents = !1;
  settleTimer = void 0;
  lookAgain = !1;
  arming = !1;
  statsUnderWay = 0;
  closed = !1;
  missedChange = () => {
    (this.eventLagTimer = void 0),
      this.logMissedChange(),
      this.pollInstead(this.watcher, "missed_change", "a change went unnoticed");
    let { fallbackPollMs: e, safetyPollMs: n } = this.options,
      r = Math.ceil(n / e);
    (this.standInTimer = setInterval(() => {
      if (--r <= 0) clearInterval(this.standInTimer);
      if (this.statsUnderWay === 0 && this.settleTimer === void 0) this.statNow("if_changed");
    }, e)),
      this.standInTimer.unref();
  };
  statAfterSettle = () => {
    if (((this.settleTimer = void 0), this.statNow("always"), this.lookAgain))
      (this.lookAgain = !1), this.statSoon();
  };
  constructor(e, n, r) {
    if (((this.file = e), (this.options = n), (this.onStat = r), n.pollOnly)) {
      (this.gaveUpOnEvents = !0), this.poll(n.fallbackPollMs);
      return;
    }
    this.arm();
  }
  close() {
    (this.closed = !0),
      clearTimeout(this.settleTimer),
      clearInterval(this.standInTimer),
      clearTimeout(this.eventLagTimer),
      this.stopPolling(),
      this.dropWatcher();
  }
  async target() {
    try {
      return await re().realpath(this.file);
    } catch {
      return this.file;
    }
  }
  async isLink() {
    try {
      return (await re().lstat(this.file)).isSymbolicLink();
    } catch {
      return !1;
    }
  }
  async arm() {
    this.arming = !0;
    let e = await this.isLink(),
      n = await this.target();
    this.watchedDirectory = await ye(ft(n));
    let r = await z$d(ft(n)),
      o = await ir(n),
      l = E() === "macos" ? await ur.read() : "delivers";
    if (((this.arming = !1), this.closed)) return;
    if (r) {
      (this.gaveUpOnEvents = !0),
        this.pollInstead(void 0, "cannot_watch", "it is on a network share");
      return;
    }
    if (e) {
      (this.gaveUpOnEvents = !0), this.pollInstead(void 0, "is_a_link", "it is a symlink");
      return;
    }
    if (!o) {
      (this.gaveUpOnEvents = !0),
        this.pollInstead(void 0, "cannot_watch", "a person may move the folders above it");
      return;
    }
    if (l === "silent" || l === "refused") {
      (this.gaveUpOnEvents = !0), this.pollInstead(void 0, `fs_watch_${l}`, `fs.watch is ${l}`);
      return;
    }
    let u = Yt(n),
      f = Yt(ft(n)),
      h = E() === "macos" ? n : ft(n);
    try {
      let p = (this.options.watch ?? fr)(h, { persistent: !1 }, (y, w) => {
        if (this.watcher !== p) return;
        if (!w && E() === "windows")
          this.pollInstead(
            p,
            "directory_event",
            "its events overflowed, or its directory was deleted",
          );
        else if (!w || w === u)
          clearTimeout(this.eventLagTimer), (this.eventLagTimer = void 0), this.statSoon();
        else if (y === "rename" && Yt(w) === f)
          this.pollInstead(p, "directory_event", "its directory was probably removed or renamed");
      });
      p.on("error", (y) => this.pollInstead(p, "watcher_error", d(y))), (this.watcher = p);
    } catch (p) {
      this.pollInstead(void 0, "cannot_watch", d(p));
      return;
    }
    t(`Watching ${h} for changes to ${u}`);
    let { safetyPollMs: g } = this.options;
    this.poll(E() === "macos" ? Math.min(g, ar) : g);
  }
  poll(e) {
    this.stopPolling(),
      (this.pollMs = e),
      (this.pollListener = vXo(
        this.file,
        { interval: e, persistent: !1 },
        ({ mtimeMs: n, size: r }) => {
          if (n === 0 && this.settleTimer !== void 0) return;
          if ((this.onStat({ mtimeMs: n, size: r }), this.watcher === void 0)) {
            if (n !== 0) clearInterval(this.standInTimer);
            if ((this.statSoon(), !this.gaveUpOnEvents && !this.arming)) this.arm();
          } else if (
            n !== this.lastStat?.mtimeMs &&
            this.settleTimer === void 0 &&
            this.statsUnderWay === 0
          )
            if (E() === "macos")
              (this.eventLagTimer ??= setTimeout(
                this.missedChange,
                this.options.eventLagGraceMs ?? or,
              )),
                this.eventLagTimer.unref();
            else this.missedChange();
        },
      )),
      (this.lookAgain = !0),
      this.statSoon();
  }
  async logMissedChange() {
    let e = await ye(ft(await this.target()));
    J("warn", "file_watch_missed_change", {
      watched: this.options.label,
      directory: e === "absent" ? "absent" : e === this.watchedDirectory ? "unchanged" : "replaced",
    });
  }
  stopPolling() {
    if (this.pollListener !== void 0)
      tr(this.file, this.pollListener), (this.pollListener = void 0);
  }
  pollInstead(e, n, r) {
    if (e !== this.watcher) return;
    if (
      ((this.gaveUpOnEvents ||= e !== void 0),
      this.dropWatcher(),
      this.pollMs !== this.options.fallbackPollMs)
    )
      t(
        `Cannot watch for changes to ${this.file} (${r}); checking it every ${this.options.fallbackPollMs}ms instead`,
        { level: "warn" },
      ),
        J("warn", "file_watch_fell_back_to_polling", { watched: this.options.label, cause: n }),
        this.poll(this.options.fallbackPollMs);
  }
  statSoon() {
    if (this.closed || this.settleTimer !== void 0) return;
    (this.settleTimer = setTimeout(this.statAfterSettle, this.options.settleMs)),
      this.settleTimer.unref();
  }
  async statNow(e) {
    let n;
    this.statsUnderWay++;
    try {
      let { mtimeMs: r, size: o } = await re().stat(this.file);
      n = { mtimeMs: r, size: o };
    } catch {
      n = { mtimeMs: 0, size: 0 };
    }
    if ((this.statsUnderWay--, this.closed)) return;
    if (e === "if_changed") {
      if (n.mtimeMs === this.lastStat?.mtimeMs && n.size === this.lastStat.size) return;
      this.statSoon();
    }
    this.lastStat = n;
    try {
      this.onStat(n);
    } catch (r) {
      i(r);
    }
  }
  dropWatcher() {
    clearTimeout(this.eventLagTimer), (this.eventLagTimer = void 0), (this.watcher = void 0);
  }
}
class _e {
  guards = null;
  setGuards(e) {
    this.guards = e;
  }
  blocked() {
    if (!this.guards) return !0;
    try {
      return !this.guards.trustProbe();
    } catch {
      return !0;
    }
  }
}
var Lsi = new W(() => new _e());
import { open as dr } from "fs/promises";
import { join as hr } from "path";
var Re = 65536,
  gr = 4096,
  ot = 10,
  pr = 32,
  ke = 94,
  mr = 35,
  yr = /^[0-9a-f]+$/;
async function ve(e, n) {
  let r = Buffer.from(n, "utf-8"),
    o = r.length,
    l,
    u = 0,
    f = 0,
    h = 0,
    g = 0,
    p = 0,
    y = 0,
    w = 0,
    _ = 0,
    x = 0,
    C = 0,
    S = 0,
    M = 0,
    X;
  try {
    (l = await dr(hr(e, "packed-refs"), "r")), (u = (await l.stat()).size);
    let D = Buffer.allocUnsafe(Math.min(Re, u) + 1);
    h = u;
    while (f < h) {
      if (
        ((g = f + Math.floor((h - f) / 2)),
        (y = Math.max(f, g - gr)),
        (w = (await l.read(D, 0, Math.min(Re, u - y), y)).bytesRead),
        (p = g - y),
        p >= w)
      )
        return null;
      if (((D[w] = ot), (_ = p > 0 ? D.lastIndexOf(ot, p - 1) + 1 : 0), _ > 1 && D[_] === ke))
        _ = D.lastIndexOf(ot, _ - 2) + 1;
      if (D[_] === mr) {
        (S = D.indexOf(ot, _)), (f = y + (S < 0 || S >= w ? w : S + 1));
        continue;
      }
      if (x === 0) x = _ + 40 < w && D[_ + 40] === pr ? 40 : 64;
      if (((C = _ + x + 1), C >= w)) return null;
      if (((M = D.compare(r, 0, o, C, Math.min(C + o, w))), M === 0)) {
        if (C + o < w && D[C + o] !== ot) {
          h = y + _;
          continue;
        }
        return ((X = D.toString("ascii", _, _ + x)), yr.test(X) ? X : null);
      }
      if (M < 0) {
        if (((S = D.indexOf(ot, p)), S < 0 || S >= w)) S = w - 1;
        if (S + 1 < w && D[S + 1] === ke) {
          if (((S = D.indexOf(ot, S + 1)), S < 0 || S >= w)) S = w - 1;
        }
        f = y + S + 1;
      } else h = y + _;
    }
    return null;
  } catch {
    return null;
  } finally {
    await l?.close();
  }
}
function Qrn() {
  Ec().gitDirByCwd.clear();
}
async function _H(e) {
  let n = e ?? (vt() ? lr() : ii());
  if (n === null) return null;
  let r = j(n),
    o = Ec().gitDirByCwd.get(r);
  if (o !== void 0) return o;
  return Fe(r, lo(r));
}
async function Sae(e) {
  let n = j(e);
  return Fe(n, _s(n));
}
async function Fe(e, n) {
  let r = Ec().gitDirByCwd;
  if (!n) return (r.set(e, null), null);
  let o = v(n, ".git");
  try {
    if ((await bt(o)).isFile()) {
      let u = await lI(o, wW, { sniffEncoding: !0, withBytes: !0 });
      if (u === null || u.truncated) return (r.set(e, null), null);
      let f = u.content.trim();
      if (f.startsWith("gitdir:")) {
        let h = f.slice(7).trim();
        if (Ua(h, n)) return (r.set(e, null), null);
        let g = j(n, h);
        if (et(h, n)) return (r.set(e, null), null);
        return (r.set(e, g), g);
      }
    }
    return (r.set(e, o), o);
  } catch {
    return (r.set(e, null), null);
  }
}
function lTt(e) {
  try {
    let n = Rr(e);
    if (n.isSymbolicLink()) return "symlink";
    return n.isFile() ? "file" : n.isDirectory() ? "dir" : "special";
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? "absent" : "other";
  }
}
function aV(e) {
  try {
    let n = vr(e, { encoding: "buffer" }),
      r = n.toString("utf-8");
    if (r.includes("\x00") || !Buffer.from(r, "utf-8").equals(n)) return null;
    return r;
  } catch {
    return null;
  }
}
function B7(e, n) {
  if (!pt(e, n)) return !0;
  let r = lTt(e);
  return r === "symlink" || r === "special" || r === "other";
}
function Hsi(e, n) {
  let r = Dr(n, e);
  return !(r === "" || r.startsWith("..") || Or(r));
}
function QL(e, n) {
  if (!Hsi(e, n)) return !0;
  return !pt(e, n);
}
function Fr(e, n) {
  return Ua(e, n);
}
var Ar = /\/+/,
  Br = /\/$/,
  jt = /^\//,
  Wr = /^\//;
function pt(e, n, r = 40, o = n, l = !1, u, f = Number.POSITIVE_INFINITY, h) {
  if (r <= 0) return !1;
  let g = Wr.exec(e),
    p = g ? g[0] : "",
    y = e.slice(p.length).split(Ar),
    w = Math.min(f, y.length);
  for (let [_, x] of y.entries()) {
    if (x === "" || x === ".") continue;
    if (x === "..") {
      if (((p = ht(p)), u && _ >= y.length - w)) u.missingTail = null;
      continue;
    }
    if (((p = v(p, x)), B6(p, o) || T1(p))) return !1;
    let C = h ? Ee(h.kinds, p, lTt) : lTt(p);
    if (u && u.stoppedAt === void 0 && (C === "absent" || C === "other" || (C === "special" && !l)))
      u.stoppedAt = { path: p, kind: C };
    if (C === "other" || (C === "special" && !l)) {
      if (u && C === "other") u.endedUnexamined = !0;
      return !1;
    }
    if (C === "absent" && u && u.missingTail === void 0)
      u.missingTail = _ >= y.length - w ? y.length - _ : null;
    if (C === "symlink") {
      if (u) u.throughLink = !0;
      let S = h ? Ee(h.linkTexts, p, aV) : aV(p);
      if (S === null) return !1;
      if (Fr(S, ht(p))) return !1;
      let M = jt.test(S) ? S : ht(p) + _t + S,
        X = y.slice(_ + 1).join(_t),
        D = X ? (Br.test(M) ? M + X : M + _t + X) : M;
      return pt(D, n, r - 1, o, l, u, Math.min(w, y.length - _ - 1), h);
    }
  }
  if (u && u.missingTail === void 0) u.missingTail = 0;
  return !0;
}
function tct() {
  return { kinds: new Map(), linkTexts: new Map() };
}
function Ee(e, n, r) {
  let o = e.get(n);
  if (o === void 0 && !e.has(n)) (o = r(n)), e.set(n, o);
  return o;
}
function et(e, n, r = n, o = !1, l, u) {
  let f = jt.test(e) ? e : n + _t + e,
    h = j(n, e),
    g = h === f ? l : void 0;
  if (l && !g) l.throughLink = !0;
  if (!pt(f, n, void 0, r, o, g, void 0, u)) {
    if (l) l.missingTail = null;
    return !0;
  }
  if (h === f) return !1;
  if (l) l.missingTail = null;
  return !pt(h, n, void 0, r, o, void 0, void 0, u);
}
function Jg(e, n, r = n, o) {
  return et(e, n, r, !1, void 0, o);
}
function pjt(e, n, r) {
  let o = { missingTail: void 0 };
  return {
    unsafe: et(e, n, n, !1, o, r),
    missingTail: o.missingTail ?? null,
    stoppedAt: o.stoppedAt,
    throughLink: o.throughLink ?? !1,
  };
}
function QFa(e, n) {
  let r = { missingTail: void 0 },
    o = jt.test(e) ? e : n + _t + e;
  if (pt(o, n, void 0, n, !1, r)) return "finished";
  return r.endedUnexamined ? "blind" : "refused";
}
function fXe(e, n) {
  return et(e, n, n, !0);
}
function SH(e) {
  return /^[0-9a-f]{40}$/.test(e) || /^[0-9a-f]{64}$/.test(e);
}
async function AZ(e) {
  try {
    if (QL(v(e, "HEAD"), e)) return null;
    let n = (await Rt(v(e, "HEAD"), "utf-8")).trim();
    if (n.startsWith("ref:")) {
      let r = n.slice(4).trim();
      if (r === oes) {
        let l = await gt(e, ["symbolic-ref", "-q", "--no-recurse", "HEAD"]);
        if (l?.exitCode === 1) {
          let u = await Wue(e, "HEAD");
          return u ? { type: "detached", sha: u } : null;
        }
        if (l === null || l.code !== 0) return null;
        r = l.stdout.trim();
      }
      if (r.startsWith("refs/heads/")) {
        let l = r.slice(11);
        if (!gA(l)) return null;
        return { type: "branch", name: l };
      }
      if (!gA(r)) return null;
      let o = await Wue(e, r);
      return o ? { type: "detached", sha: o } : { type: "detached", sha: "" };
    }
    if (!SH(n)) return null;
    return { type: "detached", sha: n };
  } catch {
    return null;
  }
}
async function Wue(e, n, r = 5) {
  if (r <= 0) return null;
  if (await dTt(e)) {
    if (n !== "HEAD" && (!n.startsWith("refs/") || !gA(n))) return null;
    let u = await gt(e, ["show-ref", "--verify", "--hash", "--end-of-options", n]),
      f = u?.code === 0 ? u.stdout.trim() : null;
    return f !== null && SH(f) ? f : null;
  }
  let o = await Pe(e, n, r);
  if (o) return o;
  let l = await i1(e);
  if (l && l !== e) return Pe(l, n, r);
  return null;
}
async function Pe(e, n, r) {
  try {
    if (QL(v(e, n), e)) return null;
    let o = (await Rt(v(e, n), "utf-8")).trim();
    if (o.startsWith("ref:")) {
      let l = o.slice(4).trim();
      if (!gA(l)) return null;
      return Wue(e, l, r - 1);
    }
    if (!SH(o)) return null;
    return o;
  } catch {}
  if (QL(v(e, "packed-refs"), e)) return null;
  return ve(e, n);
}
var wW = 65536;
async function i1(e) {
  try {
    if (B7(v(e, "commondir"), e)) return null;
    let n = await lI(v(e, "commondir"), wW, { sniffEncoding: !0, withBytes: !0 });
    if (n === null || n.truncated) return null;
    let r = n.content.trim();
    if (Ua(r, e)) return null;
    if (et(r, e)) return null;
    return j(e, r);
  } catch {
    return null;
  }
}
async function Le(e, n, r) {
  if (await dTt(e)) {
    if (!n.startsWith("refs/") || !gA(n)) return null;
    let o = await gt(e, ["symbolic-ref", "-q", "--no-recurse", "--end-of-options", n]),
      l = o?.code === 0 ? o.stdout.trim() : "";
    if (!l.startsWith(r)) return null;
    let u = l.slice(r.length);
    return gA(u) ? u : null;
  }
  try {
    if (QL(v(e, n), e)) return null;
    let o = (await Rt(v(e, n), "utf-8")).trim();
    if (o.startsWith("ref:")) {
      let l = o.slice(4).trim();
      if (l.startsWith(r)) {
        let u = l.slice(r.length);
        if (!gA(u)) return null;
        return u;
      }
    }
  } catch {}
  return null;
}
var oes = "refs/heads/.invalid",
  Nr = 5000,
  Mr = 3;
function Ct() {
  return Lsi.of(F().host).blocked();
}
async function dTt(e) {
  if (QL(v(e, "HEAD"), e)) return !1;
  try {
    let n = (await Rt(v(e, "HEAD"), "utf-8")).trim();
    return n.startsWith("ref:") && n.slice(4).trim() === oes;
  } catch {
    return !1;
  }
}
async function gt(e, n) {
  if (Ct()) return null;
  let r = (await i1(e)) ?? e,
    o = lr(),
    l = o === null ? null : await _H(o);
  if (l === null) return null;
  let [u, f, h] = await Promise.all([Tt(e), Tt(r), Tt((await i1(l)) ?? l)]);
  if (u === null || f === null || h === null || (u !== f && ht(u) !== v(f, "worktrees")))
    return null;
  let [g, p, y] = await Promise.all([
    bt(f, { bigint: !0 }).catch(() => null),
    bt(h, { bigint: !0 }).catch(() => null),
    bt(ht(f), { bigint: !0 }).catch(() => null),
  ]);
  if (g === null || !g.isDirectory()) return null;
  if (
    !(y !== null && g.dev !== 0n && !Ni(g.ino) && !(g.dev === y.dev && g.ino === y.ino)
      ? p !== null && g.dev === p.dev && g.ino === p.ino
      : f === h)
  )
    return null;
  let x = await dt(Wt(), [...zn, ...n], {
    cwd: u,
    timeout: Nr,
    preserveOutputOnError: !1,
    env: es(void 0, { repository: { gitDir: u, commonDir: f, workTree: null } }),
  });
  if (x.exitCode === void 0) z().noteInconclusiveRefRead();
  return x;
}
var xt = 1000,
  Hr = 60000,
  Ur = 200;
function Se() {
  return E() === "windows";
}
var $r = 100;
async function xe(e) {
  try {
    let {
      dev: n,
      ino: r,
      size: o,
      mtimeNs: l,
      ctimeNs: u,
      birthtimeNs: f,
    } = await bt(e, { bigint: !0 });
    return `${n}:${r}:${o}:${l}:${u}:${f}`;
  } catch {
    return "absent";
  }
}
class Ae {
  gitDir = null;
  commonDir = null;
  initialized = !1;
  initPromise = null;
  watchedFiles = [];
  filesCheckedOnRead = new Set();
  lastCheckMs = Number.NEGATIVE_INFINITY;
  checkUnderWay = void 0;
  mustCheckAgain = !1;
  checkFilesNow = () => {
    this.checkFiles("now");
  };
  repoHeadWatches = new Map();
  stateChangeTimers = new Set();
  branchRefPath = null;
  reftable = !1;
  generation = 0;
  cache = new Map();
  computing = new Map();
  inconclusiveRefReads = 0;
  retriesLeft = new Map();
  stateChanged = ze();
  repoBranches = new Map();
  repoWatchers = new Map();
  repoBranchListeners = [];
  async ensureStarted() {
    if (this.initialized) return;
    if (this.initPromise) return this.initPromise;
    return ((this.initPromise = this.start()), this.initPromise);
  }
  cleanupHandle = null;
  async start() {
    let e = this.generation;
    if (vt()) {
      (this.gitDir = null), (this.initialized = !0);
      return;
    }
    let n = await _H(),
      r = n !== null && (await dTt(n));
    if (e !== this.generation) return;
    if (((this.gitDir = n), (this.reftable = r), (this.initialized = !0), !this.cleanupHandle))
      this.cleanupHandle = Ut(async () => {
        this.stopWatching();
      });
    if (!this.gitDir) return;
    let o = await i1(this.gitDir);
    if (e !== this.generation) return;
    if (
      ((this.commonDir = o),
      this.watchPath(v(this.gitDir, "HEAD"), this.gitDir, () => {
        this.onHeadChanged();
      }),
      this.watchPath(
        v(this.commonDir ?? this.gitDir, "config"),
        this.commonDir ?? this.gitDir,
        () => {
          this.invalidate();
        },
      ),
      this.watchPath(
        v(this.commonDir ?? this.gitDir, "refs", "remotes", "origin", "HEAD"),
        this.commonDir ?? this.gitDir,
        () => {
          this.invalidate();
        },
      ),
      this.reftable)
    ) {
      if (
        (this.watchPath(v(this.gitDir, "reftable", "tables.list"), this.gitDir, () => {
          this.onHeadChanged();
        }),
        this.commonDir && this.commonDir !== this.gitDir)
      )
        this.watchPath(v(this.commonDir, "reftable", "tables.list"), this.commonDir, () => {
          this.invalidate();
        });
    }
    await this.watchCurrentBranchRef();
  }
  watchPath(e, n, r) {
    if (QL(e, n)) return;
    this.watchedFiles.push({ path: e, stop: this.watchFile(e, r) });
  }
  watchFile(e, n) {
    if (aTt()) {
      let o = { path: e, onChange: n, seen: xe(e) };
      return (this.filesCheckedOnRead.add(o), () => this.filesCheckedOnRead.delete(o));
    }
    let r = vXo(e, { interval: xt, persistent: !1 }, n);
    return () => xr(e, r);
  }
  checkFiles(e) {
    if (this.checkUnderWay) return ((this.mustCheckAgain ||= e === "now"), this.checkUnderWay);
    if (
      this.filesCheckedOnRead.size === 0 ||
      (e === "ifDue" && performance.now() - this.lastCheckMs < xt)
    )
      return;
    this.lastCheckMs = performance.now();
    let n = new Map();
    for (let { path: o } of this.filesCheckedOnRead) if (!n.has(o)) n.set(o, xe(o));
    let r = Promise.all(
      Array.from(this.filesCheckedOnRead, (o) => this.reportIfChanged(o, na(n, o.path))),
    ).then(() => {
      if (((this.checkUnderWay = void 0), this.mustCheckAgain))
        (this.mustCheckAgain = !1), this.checkFilesNow();
    });
    return ((this.checkUnderWay = ue(r, $r)), this.checkUnderWay);
  }
  async reportIfChanged(e, n) {
    let [r, o] = await Promise.all([e.seen, n]);
    if (o === r || !this.filesCheckedOnRead.has(e)) return;
    e.seen = n;
    try {
      e.onChange();
    } catch (l) {
      i(l);
    }
  }
  async watchCurrentBranchRef() {
    if (!this.gitDir) return;
    let e = this.generation,
      n = this.reftable ? null : await AZ(this.gitDir);
    if (e !== this.generation) return;
    let r = this.commonDir ?? this.gitDir,
      o = n?.type === "branch" ? v(r, "refs", "heads", n.name) : null;
    if (o === this.branchRefPath) return;
    if (this.branchRefPath) {
      for (let { path: l, stop: u } of this.watchedFiles) if (l === this.branchRefPath) u();
      this.watchedFiles = this.watchedFiles.filter((l) => l.path !== this.branchRefPath);
    }
    if (((this.branchRefPath = o), !o)) return;
    this.watchPath(o, r, () => {
      this.invalidate();
    });
  }
  async onHeadChanged() {
    this.invalidate(), await Btr();
    let e = this.branchRefPath;
    if (
      (await this.watchCurrentBranchRef(),
      this.branchRefPath !== e && this.filesCheckedOnRead.size > 0)
    )
      await Promise.all(Array.from(this.filesCheckedOnRead, (n) => n.seen)), this.invalidate();
  }
  invalidate() {
    for (let e of this.cache.values()) e.dirty = !0;
    this.computing.clear(), this.retriesLeft.clear(), this.stateChanged.emit();
  }
  onStateChange(e) {
    let n = this.stateChanged.subscribe(e);
    if (!aTt()) return n;
    let r = setInterval(this.checkFilesNow, xt);
    return (
      r.unref(),
      this.stateChangeTimers.add(r),
      () => {
        clearInterval(r), this.stateChangeTimers.delete(r), n();
      }
    );
  }
  stopWatching() {
    for (let { stop: e } of this.watchedFiles) e();
    for (let { stop: e } of this.repoWatchers.values()) e();
    for (let e of this.repoHeadWatches.values()) e.close();
    this.repoHeadWatches.clear(), (this.watchedFiles = []), (this.branchRefPath = null);
  }
  async get(e, n) {
    for (;;) {
      let r = this.generation;
      await this.ensureStarted();
      let o = this.checkFiles("ifDue");
      if (o) await o;
      let l = this.cache.get(e);
      if (l && !l.dirty) return l.value;
      let u = l ? void 0 : this.computing.get(e);
      if (u?.generation === r && !(u.awaitedTrust && !(this.reftable && Ct()))) {
        let x = await u.value;
        if (r !== this.generation) continue;
        return x;
      }
      if (l) l.dirty = !1;
      let f = this.reftable && Ct(),
        h = this.inconclusiveRefReads,
        g = n(),
        p = { generation: r, awaitedTrust: f, value: g };
      this.computing.set(e, p);
      let y;
      try {
        y = await g;
      } finally {
        if (this.computing.get(e) === p) this.computing.delete(e);
      }
      if (r !== this.generation) continue;
      let w = f || this.retryAfterNoAnswer(e, h),
        _ = this.cache.get(e);
      if (_ && !_.dirty) (_.value = y), (_.dirty = w);
      if (!_) this.cache.set(e, { value: y, dirty: w });
      return y;
    }
  }
  async getDefaultBranchIfKnownAnchored() {
    let e = await this.get("defaultBranchIfKnown", this.computeDefaultBranchIfKnownAnchored);
    if (e === null) return e;
    let n = this.commonDir ?? this.gitDir;
    if (n && (await Wue(n, `refs/remotes/origin/${e}`))) return e;
    let r = this.cache.get("defaultBranchIfKnown");
    if (r) r.dirty = !0;
    return this.get("defaultBranchIfKnown", this.computeDefaultBranchIfKnownAnchored);
  }
  computeDefaultBranchIfKnownAnchored = async () => {
    let e = this.gitDir;
    if (!e) return null;
    let n = this.commonDir ?? e,
      r = await Le(n, "refs/remotes/origin/HEAD", "refs/remotes/origin/");
    if (r && (await Wue(n, `refs/remotes/origin/${r}`))) return r;
    return null;
  };
  async addRepo(e) {
    if (this.repoWatchers.has(e)) return;
    let n = await _H(e);
    if (!n) return;
    let r = await dTt(n);
    if (this.repoWatchers.has(e)) return;
    let o = r ? v(n, "reftable", "tables.list") : v(n, "HEAD");
    if (QL(o, n)) return;
    let l = this.watchFile(o, () => {
      this.repoBranches.delete(e), this.retriesLeft.delete(`repo:${e}`);
      for (let u of this.repoBranchListeners) u();
    });
    if (aTt() && !this.repoHeadWatches.has(o))
      this.repoHeadWatches.set(
        o,
        new EXo(
          o,
          { fallbackPollMs: xt, safetyPollMs: Hr, settleMs: Ur, label: "git_head", pollOnly: Se() },
          this.checkFilesNow,
        ),
      );
    this.repoWatchers.set(e, { gitDir: n, headPath: o, stop: l, reftable: r });
  }
  removeRepo(e) {
    let n = this.repoWatchers.get(e);
    if (!n) return;
    n.stop(),
      this.repoWatchers.delete(e),
      this.repoBranches.delete(e),
      this.retriesLeft.delete(`repo:${e}`);
    let r = [...this.repoWatchers.values()].some((o) => o.headPath === n.headPath);
    if (Se() && !r)
      this.repoHeadWatches.get(n.headPath)?.close(), this.repoHeadWatches.delete(n.headPath);
  }
  onRepoBranchChange(e) {
    return (
      this.repoBranchListeners.push(e),
      () => {
        let n = this.repoBranchListeners.indexOf(e);
        if (n !== -1) this.repoBranchListeners.splice(n, 1);
      }
    );
  }
  async getBranchForRepo(e) {
    let n = this.checkFiles("ifDue");
    if (n) await n;
    if (this.repoBranches.has(e)) return this.repoBranches.get(e);
    let r = this.repoWatchers.get(e);
    if (!r) return;
    let o = r.reftable && Ct(),
      l = this.inconclusiveRefReads,
      u = await AZ(r.gitDir),
      f = u?.type === "branch" ? u.name : null;
    if (!o && !this.retryAfterNoAnswer(`repo:${e}`, l)) this.repoBranches.set(e, f);
    return f;
  }
  noteInconclusiveRefRead() {
    this.inconclusiveRefReads++;
  }
  retryAfterNoAnswer(e, n) {
    if (this.inconclusiveRefReads === n) return !1;
    let r = this.retriesLeft.get(e) ?? Mr;
    if (r === 0) return !1;
    return (this.retriesLeft.set(e, r - 1), !0);
  }
  reset() {
    this.generation++,
      this.stopWatching(),
      this.cleanupHandle?.(),
      (this.cleanupHandle = null),
      this.cache.clear(),
      this.computing.clear(),
      this.retriesLeft.clear(),
      this.stateChanged.clear();
    for (let e of this.stateChangeTimers) clearInterval(e);
    this.stateChangeTimers.clear(),
      (this.lastCheckMs = Number.NEGATIVE_INFINITY),
      (this.checkUnderWay = void 0),
      (this.mustCheckAgain = !1),
      this.repoBranches.clear(),
      this.repoWatchers.clear(),
      (this.repoBranchListeners = []),
      (this.initialized = !1),
      (this.initPromise = null),
      (this.gitDir = null),
      (this.commonDir = null),
      (this.reftable = !1);
  }
  reanchor() {
    this.generation++;
    for (let { stop: e } of this.watchedFiles) e();
    (this.watchedFiles = []),
      (this.branchRefPath = null),
      this.cache.clear(),
      this.computing.clear(),
      this.retriesLeft.clear(),
      (this.initialized = !1),
      (this.initPromise = null),
      (this.gitDir = null),
      (this.commonDir = null),
      (this.reftable = !1);
  }
}
var zr = new W(() => new Ae());
function z() {
  return zr.of(F().host);
}
async function Vr() {
  let e = await _H();
  if (!e) return "";
  let n = await AZ(e);
  if (!n) return "";
  if (n.type === "branch") return (await Wue(e, `refs/heads/${n.name}`)) ?? "";
  return n.sha;
}
async function Ot(e) {
  if (QL(v(e, "config"), e)) return null;
  let n = await $t(e);
  if (!n.ok) return null;
  return iTt(n.text, "remote", "origin", "pushurl") || iTt(n.text, "remote", "origin", "url");
}
async function Yr() {
  let e = await _H();
  if (!e) return null;
  let n = await Ot(e);
  if (n) return n;
  let r = await i1(e);
  if (r && r !== e) return Ot(r);
  return null;
}
var Zrn = ["main", "master"];
async function jr() {
  let e = await _H();
  return e ? z0n(e) : "main";
}
async function z0n(e) {
  return (await Nsi(e)) ?? "main";
}
async function Nsi(e) {
  let n = (await i1(e)) ?? e,
    r = await Le(n, "refs/remotes/origin/HEAD", "refs/remotes/origin/");
  if (r && (await Wue(n, `refs/remotes/origin/${r}`))) return r;
  for (let o of Zrn) if (await Wue(n, `refs/remotes/origin/${o}`)) return o;
  return null;
}
function wEd() {
  return z().get("branch", () => mjt());
}
function res() {
  return z().get("head", Vr);
}
function ZFa() {
  return z().get("remoteUrl", Yr);
}
function bEd() {
  return z().get("defaultBranch", jr);
}
function ses() {
  return z().getDefaultBranchIfKnownAnchored();
}
function e$a(e) {
  return z().addRepo(e);
}
function a5d(e) {
  z().removeRepo(e);
}
function t$a(e) {
  return z().onRepoBranchChange(e);
}
function TXo(e) {
  let n = z();
  return (n.ensureStarted(), n.onStateChange(e));
}
function n$a(e) {
  return z().getBranchForRepo(e);
}
function o$a() {
  z().reset();
}
function Gue() {
  z().reanchor();
}
async function pXe(e) {
  let n = await _H(e);
  if (!n) return null;
  let r = await AZ(n);
  if (!r) return null;
  if (r.type === "branch") return Wue(n, `refs/heads/${r.name}`);
  return r.sha;
}
async function mjt(e) {
  let n = await _H(e);
  if (!n) return "HEAD";
  let r = await AZ(n);
  return r?.type === "branch" ? r.name : "HEAD";
}
var Dt = new Map(),
  Kr = 4096,
  Be = /^commit(?: \((?:amend|initial|merge|cherry-pick|rebase)\))?: /;
async function qr(e) {
  if (QL(v(e, "logs", "HEAD"), e)) return null;
  try {
    let n = await De(v(e, "logs", "HEAD"));
    return n.isFile() ? n.size : null;
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR" ? 0 : null;
  }
}
async function AXo(e) {
  if (vt()) return;
  let n;
  try {
    let r = await _H(e);
    if (r === null) return;
    if (fXe(r, e)) return;
    let o = Pr(r),
      l = Dt.get(o) ?? new Set();
    n = { gitDir: r, realGitDir: o, size: 0, overlapped: l.size > 0 };
    for (let f of l) f.overlapped = !0;
    if ((Dt.set(o, l.add(n)), await dTt(r))) {
      let f = await Ne(r, 1);
      if (f === void 0) {
        esn(n);
        return;
      }
      return ((n.reftableNewest = f[0]?.key ?? null), n);
    }
    let u = await qr(r);
    if (u === null) {
      esn(n);
      return;
    }
    return ((n.size = u), n);
  } catch {
    if (n !== void 0) esn(n);
    return;
  }
}
function esn(e) {
  for (let [n, r] of Dt)
    if (r.delete(e)) {
      if (r.size === 0) Dt.delete(n);
      return;
    }
}
async function r$a(e) {
  if (e.reftableNewest !== void 0) return Xr(e, e.reftableNewest);
  let n = v(e.gitDir, "logs", "HEAD");
  if (e.overlapped || QL(n, e.gitDir)) return;
  let r = await lI(n, Kr, {
    noFollow: !0,
    fromTail: !0,
    requireNlink1: !0,
    verifyHandlePath: (g) => g === v(e.realGitDir, "logs", "HEAD"),
  });
  if (
    r === null ||
    r === "unreadable" ||
    r.end <= e.size ||
    !r.content.endsWith(`
`)
  )
    return;
  let o = r.content.slice(0, -1),
    l = o.slice(
      o.lastIndexOf(`
`) + 1,
    );
  if (l.includes("\uFFFD") || r.end - Buffer.byteLength(l) - 1 !== e.size) return;
  let u = l.indexOf("\t");
  if (u === -1) return;
  let [f = "", h = ""] = l.slice(0, u).split(" ");
  if (!SH(f) || !SH(h) || f === h || !Be.test(l.slice(u + 1))) return;
  return We(e, h);
}
async function Xr(e, n) {
  if (e.overlapped) return;
  let r = await Ne(e.gitDir, 2),
    [o, l] = r ?? [];
  if (
    o === void 0 ||
    o.key === n ||
    (l?.key ?? null) !== n ||
    o.id === l?.id ||
    !Be.test(o.subject)
  )
    return;
  return We(e, o.id);
}
async function We(e, n) {
  let r = await AZ(e.gitDir);
  if (
    (r?.type === "branch" ? await Wue(e.gitDir, `refs/heads/${r.name}`) : r?.sha) !== n ||
    e.overlapped
  )
    return;
  return { commitId: n, ...(r?.type === "branch" && { branch: r.name }) };
}
async function Ne(e, n) {
  let r = await gt(e, [
    "log",
    "--walk-reflogs",
    `--max-count=${n}`,
    "--no-show-signature",
    "--no-mailmap",
    "--no-decorate",
    "--no-color",
    "--date=raw",
    "--format=%H%x09%gd%x09%gs",
    "HEAD",
    "--",
  ]);
  if (r === null || r.exitCode === void 0) return;
  if (r.code !== 0) {
    let l = await gt(e, ["symbolic-ref", "-q", "HEAD"]),
      u = l?.code === 0 ? l.stdout.trim() : "";
    if (!u.startsWith("refs/heads/") || !gA(u)) return;
    return (await gt(e, ["show-ref", "--exists", "--end-of-options", u]))?.exitCode === 2
      ? []
      : void 0;
  }
  let o = [];
  for (let l of r.stdout.split(`
`)) {
    if (l === "") continue;
    let [u = "", f = "", ...h] = l.split("\t");
    if (!SH(u) || f === "") return;
    o.push({ key: l, id: u, subject: h.join("\t") });
  }
  return o;
}
async function s$a(e, n) {
  if (K()) return { repo: !0, sha: null };
  let r = j(e),
    o = lo(r),
    l = cn(j(n));
  if (o === null || !Ji(l, o, { alreadyComparable: !0 }))
    return (await Ce(r, l)) ? { repo: !1 } : { repo: !0, sha: null };
  let [u, f] = await Promise.all([Te(l), Te(o)]);
  if (u === null || f === null || !Ji(u, f, { alreadyComparable: !0 }))
    return { repo: !0, sha: null };
  let h = await _H(r);
  if (h !== null && (await Ie(v(h, "HEAD")))) {
    if (await Ce(r, l, o)) return { repo: !1 };
    return { repo: !0, sha: null };
  }
  return { repo: !0, sha: await pXe(r) };
}
async function Ce(e, n, r) {
  let o = e;
  for (;;) {
    let l = cn(o);
    if (l !== r && !(await Ie(v(o, ".git")))) return !1;
    let u = ht(o);
    if (l === n || u === o) return !0;
    o = u;
  }
}
async function Ie(e) {
  try {
    return (await De(e), !1);
  } catch (n) {
    let r = b(n);
    return r === "ENOENT" || r === "ENOTDIR";
  }
}
async function Te(e) {
  let n = await Tt(e);
  return n === null ? null : cn(n);
}
async function Tt(e) {
  try {
    return await Tr(e);
  } catch {
    return null;
  }
}
async function K0n(e) {
  let n;
  try {
    if (B7(v(e, ".git"), e)) return null;
    let o = (await Rt(v(e, ".git"), "utf-8")).trim();
    if (!o.startsWith("gitdir:")) return null;
    let l = o.slice(7).trim();
    if (Ua(l, e)) return null;
    if (et(l, e)) return null;
    n = j(e, l);
  } catch {
    return null;
  }
  let r = await AZ(n);
  if (!r) return null;
  if (r.type === "branch") return Wue(n, `refs/heads/${r.name}`);
  return r.sha;
}
async function H$e(e) {
  let n = await _H(e);
  if (!n) return null;
  return Sco(n);
}
async function Sco(e, n) {
  let r = await Ot(e);
  if (r) return r;
  let o = n ?? (await i1(e));
  if (o && o !== e) return Ot(o);
  return null;
}
function i$a(e, n) {
  let r = wco(e, n);
  if (!r) return null;
  let o = Oe(r, n?.isFetchAddress);
  if (o) return o;
  let l = Fsi(r);
  return l && l !== r ? Oe(l, n?.isFetchAddress) : null;
}
function wco(e, n) {
  let r = j(e),
    o = n?.afresh ? void 0 : Ec().gitDirByCwd.get(r);
  if (o !== void 0) return o;
  let l = n?.afresh ? _s(r) : lo(r);
  if (!l) return null;
  let u = v(l, ".git");
  try {
    if (!Sr(u).isFile()) return u;
    let f = wH(u, wW)?.trim();
    if (f === void 0 || !f.startsWith("gitdir:")) return f === void 0 ? null : u;
    let h = f.slice(7).trim();
    return Ua(h, l) || et(h, l) ? null : j(l, h);
  } catch {
    return null;
  }
}
function Fsi(e) {
  try {
    if (B7(v(e, "commondir"), e)) return null;
    let n = wH(v(e, "commondir"), wW)?.trim();
    return n === void 0 || Ua(n, e) || et(n, e) ? null : j(e, n);
  } catch {
    return null;
  }
}
var tsn = 1e6;
function Oe(e, n) {
  let r = v(e, "config");
  if (QL(r, e)) return null;
  let o = wH(r, tsn);
  if (o === void 0 || L$e(o)) return null;
  return (!n && iTt(o, "remote", "origin", "pushurl")) || iTt(o, "remote", "origin", "url");
}
function wH(e, n, r = 0) {
  let o;
  try {
    o = kr(e, br.O_RDONLY | MH | r);
    let l = _r(o);
    if (!l.isFile() || l.size > n) return;
    let u = Buffer.allocUnsafe(l.size + 1),
      f = 0;
    while (f <= n) {
      if (f === u.length) u = Buffer.concat([u], n + 1);
      let h = Er(o, u, f, u.length - f, f);
      if (h === 0) break;
      f += h;
    }
    return f > n ? void 0 : u.toString("utf-8", 0, f);
  } catch {
    return;
  } finally {
    if (o !== void 0) wr(o);
  }
}
async function kEd() {
  try {
    let e = await _H();
    if (!e) return 0;
    let n = (await i1(e)) ?? e;
    if (QL(v(n, "worktrees"), n)) return 1;
    return (await Cr(v(n, "worktrees"))).length + 1;
  } catch {
    return 1;
  }
}
import { lstat as Zr } from "fs/promises";
import { isAbsolute as Jr, join as Kt, relative as He, sep as Ge } from "path";
var vEd = /\p{Cc}/u,
  $si = /[\p{Cc}\p{Cf}]/u;
function Yye(e) {
  return Kt(e, ".claude", "worktrees");
}
function nsn(e) {
  return { dir: Yye(e), anchor: e, below: [".claude", "worktrees"] };
}
function Usi(e, n) {
  return { dir: Kt(n, ...e.below), anchor: n, below: e.below };
}
function EEd(e, n) {
  let r = e.split(/[\r\n]/);
  return [
    `fatal: '${n}' is already used by worktree at `,
    `fatal: '${n}' is already checked out at `,
    `fatal: cannot force update the branch '${n}' used by worktree at `,
    `fatal: cannot force update the branch '${n}' checked out at `,
  ].some((o) => r.some((l) => l.startsWith(o)));
}
function TEd(e, n) {
  let r = He(n, e);
  if (r === ".." || r.startsWith(`..${Ge}`) || Jr(r))
    return "a location outside the repository (not shown)";
  return r === "" || r.split(Ge).every((o) => Qr.test(o))
    ? rM(e)
    : "a location inside the repository (not shown)";
}
var Qr = /^[a-zA-Z0-9._+-]+$/;
function Me(e, n) {
  return `${rM(He(e, n))} in the repository`;
}
async function AEd(e, n) {
  let r = [...e.below.map((o, l, u) => Kt(e.anchor, ...u.slice(0, l + 1))), n];
  for (let o of r) {
    let l;
    try {
      l = await Zr(o);
    } catch (u) {
      if (q(u)) continue;
      return {
        ok: !1,
        reason: "lstat_failed",
        message: `Cannot create worktree: failed to lstat ${Me(e.anchor, o)}: it could not be read${b(u) ? ` (${b(u)})` : ""}`,
      };
    }
    if (l.isSymbolicLink())
      return {
        ok: !1,
        reason: "symlink",
        message: `Cannot create worktree: ${Me(e.anchor, o)} is a symlink. A repository-committed symlink at .claude, .claude/worktrees, or .claude/worktrees/<name> could redirect worktree creation outside the repository. Remove the symlink and retry.`,
      };
  }
  return { ok: !0 };
}
function bco(e, n) {
  try {
    let r = $e(e);
    if (r.isSymbolicLink()) {
      let o = aV(e);
      if (o === null) return !1;
      if (Ua(o, n)) return !1;
      if (Jg(o, n)) return !1;
      let l = Xt(e);
      return l.isDirectory() || l.isFile();
    }
    return r.isDirectory() || r.isFile();
  } catch {
    return !1;
  }
}
function Ve(e) {
  if (K()) return D$e;
  let n = Date.now();
  J("info", "find_git_root_started");
  let r = V(e),
    o = r.substring(0, r.indexOf(A) + 1) || A,
    l = 0;
  while (r !== o) {
    let u = f6(r),
      f = k(r, ".git");
    if (((l += u ? 0 : 1), !u && bco(f, r)))
      return (
        J("info", "find_git_root_completed", {
          duration_ms: Date.now() - n,
          stat_count: l,
          found: !0,
        }),
        cn(r)
      );
    let h = nt(r);
    if (h === r) break;
    r = h;
  }
  if ((l++, bco(k(o, ".git"), o)))
    return (
      J("info", "find_git_root_completed", {
        duration_ms: Date.now() - n,
        stat_count: l,
        found: !0,
      }),
      cn(o)
    );
  return (
    J("info", "find_git_root_completed", { duration_ms: Date.now() - n, stat_count: l, found: !1 }),
    D$e
  );
}
function lo(e) {
  let n = cXe(Ec().rootByPath, e, Ve);
  return n === D$e ? null : n;
}
function _s(e) {
  let n = Ve(e);
  return n === D$e ? null : n;
}
async function Bsi(e, n) {
  if (K()) return { gitRoot: null };
  let r = V(n),
    o = r.substring(0, r.indexOf(A) + 1) || A;
  for (;;) {
    if (!f6(r)) {
      let u = await e.stat(kb.workspace(k(r, ".git")), { follow: !1 });
      if (!u.ok || u.value.kind === "link") return;
      if (u.value.kind === "directory" || u.value.kind === "file")
        return { gitRoot: cn(r), entry: u.value.kind };
    }
    if (r === o) return { gitRoot: null };
    let l = nt(r);
    r = l === r ? o : l;
  }
}
function Rw(e) {
  let n = Ec().rootByPath;
  if (n.peek(e) === D$e) n.delete(e);
  return lo(e);
}
async function CXo(e) {
  let n = Rw(e);
  if (n === null) return null;
  try {
    return (await ai(k(n, ".git")), n);
  } catch (r) {
    let o = b(r);
    if (o !== "ENOENT" && o !== "ENOTDIR") return n;
    return (Ec().rootByPath.delete(e), Rw(e));
  }
}
function mXe(e) {
  let n = cn(V(e)),
    r = Ec();
  for (let o of [
    r.rootByPath,
    r.canonicalRootByRoot,
    r.remoteSlugByRoot,
    r.monorepoRuledOutByRoot,
    r.monorepoVerdictByDir,
    r.gitDirByCwd,
    r.markersByRoot,
    r.repositoryByCwd,
    r.repositoryDetectionByCwd,
    r.repoClassByCanonicalRoot,
    r.wcRootByPath,
    r.wcWorktreesByRoot,
  ])
    for (let l of [...o.keys()]) if (Ji(n, cn(V(l)))) o.delete(l);
}
function Zt(e) {
  try {
    let n = k(e, ".git"),
      r = Xt(n).isFile() ? wH(n, wW) : void 0;
    return r === void 0 ? e : Jt(e, r);
  } catch {
    return e;
  }
}
var Ye = /\/\d+\/(?:root|cwd|exe|(?:fd|map_files)\/[^/]+)$/;
function jsi(e) {
  return [...e.kinds.keys()].some(Zut) || [...e.linkTexts.keys()].some((n) => Ye.test(n));
}
function Jt(e, n) {
  try {
    let r = n.trim();
    if (!r.startsWith("gitdir:")) return e;
    let o = r.slice(7).trim();
    if (Ua(o, e)) return e;
    let l = tct();
    if (Jg(o, e, e, l)) return e;
    let u = V(e, o);
    if (B7(k(u, "commondir"), u)) return e;
    let f = wH(k(u, "commondir"), wW)?.trim();
    if (f === void 0) return e;
    if (Ua(f, u)) return e;
    if (Jg(f, u)) return e;
    let h = V(u, f);
    if (V(nt(u)) !== k(h, "worktrees")) return e;
    if (B7(k(u, "gitdir"), u)) return e;
    let g = wH(k(u, "gitdir"), wW)?.trim();
    if (g === void 0) return e;
    if (Ua(g, e)) return e;
    let p = tct();
    if (Jg(g, u, e, p)) return e;
    if (
      (Et(h) === ".git" && Ji(cn(Yye(nt(h))), e, { alreadyComparable: !0 }) ? [l] : [l, p]).some(
        jsi,
      ) &&
      FFn()
    )
      return e;
    if (
      A === "/" &&
      ([u, h].some((_) => _.includes("\\")) ||
        (g.includes("\\") && V(u, g) !== k(e, ".git")) ||
        ([e, g].some((_) => _.includes("\\")) && !nes()))
    )
      return e;
    if (st(V(u, g)) !== k(st(e), ".git")) return e;
    if (Et(h) !== ".git") {
      if (bco(k(h, ".git"), h)) return e;
      return cn(h);
    }
    return cn(nt(h));
  } catch {
    return e;
  }
}
async function ci(e, n) {
  let r = await e.readText(kb.workspace(k(n, ".git")));
  if (!r.ok || !r.value.found) return;
  return Buffer.byteLength(r.value.value) > wW ? n : Jt(n, r.value.value);
}
function Ti(e) {
  let n = lo(e);
  if (!n) return null;
  return cXe(Ec().canonicalRootByRoot, n, Zt);
}
function py(e) {
  let n = _s(e);
  if (!n) return null;
  return Zt(n);
}
function je(e) {
  let n = _s(e);
  if (n !== cn(V(e))) return null;
  try {
    let r = k(n, ".git"),
      o = B7(r, n) ? void 0 : wH(r, wW)?.trim();
    if (!o?.startsWith("gitdir:")) return null;
    let l = o.slice(7).trim();
    if (Ua(l, n) || Jg(l, n)) return null;
    let u = V(n, l);
    if (Nf(u) || (Nf(n) && !nes())) return null;
    let f = st(n),
      h = st(u);
    if (Ji(f, h)) return null;
    let g = Jt(f, `gitdir: ${h}`);
    return g === f ? null : st(g);
  } catch {
    return null;
  }
}
Axd(je);
function a$a(e, n) {
  try {
    st(e);
  } catch (l) {
    return { found: dn(l) ? "folder-gone" : "mismatch" };
  }
  let r = _s(e);
  if (r === null) return { found: "no-repository" };
  let o = je(r);
  if (o === null || _s(o) !== cn(o)) return { found: "mismatch" };
  try {
    return st(n) === o ? { found: "main-matches", main: o } : { found: "mismatch" };
  } catch {
    return { found: "mismatch" };
  }
}
async function l$a(e, n) {
  if (e.hostFiles.serving("workspace") !== "host") return;
  let r = Ec(),
    o = r.rootByPath.peek(n);
  if (o !== void 0) {
    let f = o === D$e ? null : o;
    return { gitRoot: f, canonicalRoot: f === null ? null : r.canonicalRootByRoot.peek(f) };
  }
  let l = await Bsi(e.hostFiles, n);
  if (l === void 0) return;
  let u =
    l.gitRoot === null
      ? { gitRoot: null, canonicalRoot: null }
      : {
          gitRoot: l.gitRoot,
          canonicalRoot: l.entry === "directory" ? l.gitRoot : await ci(e.hostFiles, l.gitRoot),
        };
  return (Wsi(n, u.gitRoot, u.canonicalRoot), u);
}
function Wsi(e, n, r) {
  let o = Ec(),
    l = n ?? D$e,
    u = o.rootByPath.peek(e);
  if (u === void 0) o.rootByPath.set(e, l);
  else if (u !== l) {
    t(
      "git root prime: findGitRoot already holds a different answer for the start path; keeping the first",
      { level: "warn" },
    );
    return;
  }
  if (n === null || r === void 0 || r === null) return;
  let f = o.canonicalRootByRoot.peek(n);
  if (f === void 0) o.canonicalRootByRoot.set(n, r);
  else if (f !== r)
    t(
      "git root prime: findCanonicalGitRoot already holds a different answer for the root; keeping the first",
      { level: "warn" },
    );
}
function hoe(e) {
  let n = lo(e);
  return n !== null && Ti(e) !== n;
}
function RXo(e) {
  let n = _s(e);
  return n !== null && Zt(n) !== n;
}
async function d$a(e) {
  if (vt()) return null;
  let n = await _H(e);
  if (!n || Et(n) === ".git" || Et(nt(n)) !== "worktrees") return null;
  return Et(n);
}
var cTt = ["--no-ext-diff", "--no-textconv"],
  c$a = ["--no-color", "--src-prefix=a/", "--dst-prefix=b/", "--submodule=short"];
function u$a(e) {
  Ec().gitLauncherVerdictStore = e;
}
function Wt() {
  if (K()) return "git";
  let e = Ec();
  if (((e.gitExecutable ??= BW("git") || "git"), e.gitLauncherProbe === null)) {
    let r = e.gitExecutable,
      { stamp: o, program: l } = di(r, e.gitLauncherVerdictStore);
    if (l !== null)
      (e.gitBehindLauncher = { launcher: r, program: l }), (e.gitLauncherProbe = Promise.resolve());
    else {
      let u = hi(r).then((f) => {
        if (f !== null && e.gitLauncherProbe === u) {
          if (((e.gitBehindLauncher = { launcher: r, program: f }), o !== null))
            e.gitLauncherVerdictStore?.keep({ launcher: r, ...o, program: f });
        }
      }, i);
      e.gitLauncherProbe = u;
    }
  }
  let n = e.gitBehindLauncher;
  return n?.launcher === e.gitExecutable && process.env.MSYSTEM === void 0
    ? n.program
    : e.gitExecutable;
}
var Qt = ["mingw64", "ucrt64"];
var pa = [...Qt, "mingw32", "clang64", "clang32", "clangarm64", "usr"],
  ui = ["bin", "cmd", "dev", "etc", "tmp", "usr"];
function fi(e, n) {
  return e.find((r) => {
    let o = r.name.toLowerCase(),
      l = o === n.toLowerCase() || ui.includes(o);
    return !r.isFile() && !(r.isDirectory() && l);
  })?.name;
}
function f$a(e, n) {
  let r = e.gitForWindowsLauncher;
  return r?.launcher === n.launcher &&
    r.size === n.size &&
    r.mtimeMs === n.mtimeMs &&
    r.program === n.program
    ? e
    : { ...e, gitForWindowsLauncher: n };
}
function Ke(e) {
  let n = I.basename(I.dirname(e)).toLowerCase(),
    r = I.basename(I.dirname(I.dirname(e))).toLowerCase();
  return !1;
}
function p$a(e) {
  try {
    let n = Wt();
    return n !== e && Ec().gitExecutable === e ? n : null;
  } catch {
    return null;
  }
}
function di(e, n) {
  if (!Ke(e)) return { stamp: null, program: null };
  let r;
  try {
    let p = re().statSync(e);
    r = { size: p.size, mtimeMs: p.mtimeMs };
  } catch {
    return { stamp: null, program: null };
  }
  let o = n?.kept;
  if (o?.launcher !== e || o.size !== r.size || o.mtimeMs !== r.mtimeMs)
    return { stamp: r, program: null };
  let l = I.join(e, "..", "..");
  if (
    !Qt.some((p) => I.join(l, p, "bin", "git.exe") === o.program) ||
    QGt(o.program, process.cwd())
  )
    return { stamp: r, program: null };
  let f = I.basename(I.dirname(I.dirname(o.program))),
    h;
  try {
    h = re().readdirSync(l);
  } catch {
    return { stamp: r, program: null };
  }
  if (fi(h, f) !== void 0) return { stamp: r, program: null };
  let g;
  try {
    g = re().statSync(o.program).isFile();
  } catch {
    return { stamp: r, program: null };
  }
  return { stamp: r, program: g ? o.program : null };
}
async function hi(e) {
  if (!Ke(e)) return null;
  let n = I.join(e, "..", ".."),
    r = { ...process.env, GIT_EXEC_PATH: void 0 };
  for (let _ of Object.keys(r)) if (_.toUpperCase() === "GIT_EXEC_PATH") r[_] = void 0;
  let o = { cwd: n, env: r, timeout: 1e4 },
    l = await At(e, [...zn, "--exec-path"], o),
    u = I.normalize(l.stdout.trim())
      .replace(/[\\/]+$/, "")
      .toLowerCase(),
    f = Qt.find((_) => I.join(n, _, "libexec", "git-core").toLowerCase() === u);
  if (l.code !== 0 || f === void 0) return null;
  let h = I.join(n, f, "bin", "git.exe");
  if (QGt(h, process.cwd())) return null;
  try {
    if (!(await re().stat(h)).isFile()) return null;
  } catch {
    return null;
  }
  let g = await At(h, [...zn, "version"], o),
    p = /^git version (\d+)\.(\d+)\.\d+\S*\.windows\.\d+/.exec(g.stdout.trim()),
    y = Number(p?.[1]),
    w = Number(p?.[2]);
  return g.code === 0 && (y > 2 || (y === 2 && w >= 26)) ? h : null;
}
var ies = new Ue(() => new Map());
async function gi() {
  let e = Date.now();
  J("info", "is_git_check_started");
  let n = ii(),
    r = n !== null && lo(n) !== null;
  return (J("info", "is_git_check_completed", { duration_ms: Date.now() - e, is_git: r }), r);
}
function Xe() {
  return F();
}
function bH() {
  let e = ies.of(Xe()),
    n = B(),
    r = e.get(n);
  if (r !== void 0) return r;
  let o = gi();
  return (e.set(n, o), o);
}
function kco(e) {
  ies.of(e).clear(), Ec().diffCheckoutIsRepo.clear();
}
function Gsi() {
  kco(Xe());
}
function N$e(e) {
  return _H(e);
}
var m$a = async (e) => lo(e) !== null,
  vco = async () => res(),
  Bh = async (e, n) => {
    if (e === void 0) return wEd();
    let { stdout: r, code: o } = await dt(Wt(), [...zn, "rev-parse", "--abbrev-ref", "HEAD"], {
      cwd: e,
      preserveOutputOnError: !1,
      ...(n ?? { env: es() }),
    });
    return o === 0 ? r.trim() || "HEAD" : "HEAD";
  };
async function xXo(e, n) {
  return (
    (
      await dt(Wt(), [...zn, "show-ref", "--verify", "--quiet", `refs/remotes/origin/${e}`], {
        cwd: n ?? fe(),
        preserveOutputOnError: !1,
        env: es(),
      })
    ).code === 0
  );
}
var aF = async (e, n) => {
    if (e === void 0) return bEd();
    let r = n ?? { env: es() },
      o = await zsi(e, r);
    if (o) return o;
    for (let l of Zrn)
      if (
        (
          await dt(Wt(), [...zn, "show-ref", "--verify", "--quiet", `refs/remotes/origin/${l}`], {
            cwd: e,
            preserveOutputOnError: !1,
            ...r,
          })
        ).code === 0
      )
        return l;
    return "main";
  },
  zsi = async (e, n = { env: es() }) => {
    let { stdout: r, code: o } = await dt(
      Wt(),
      [...zn, "symbolic-ref", "--short", "refs/remotes/origin/HEAD"],
      { cwd: e ?? fe(), preserveOutputOnError: !1, ...n },
    );
    if (o !== 0) return null;
    let l = r.trim().replace(/^origin\//, "");
    if (!l) return null;
    return (
      await dt(Wt(), [...zn, "show-ref", "--verify", "--quiet", `refs/remotes/origin/${l}`], {
        cwd: e ?? fe(),
        preserveOutputOnError: !1,
        ...n,
      })
    ).code === 0
      ? l
      : null;
  },
  pi = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
async function aes(e) {
  let { stdout: n, code: r } = await At(Wt(), [...zn, "config", "--get", e], {
    preserveOutputOnError: !1,
    useCwd: !0,
    env: es(),
  });
  if (r !== 0) return null;
  let o = n.trim();
  return o.length > 0 ? o : null;
}
async function Ksi(e, n) {
  let { stdout: r, code: o } = await At(
      Wt(),
      [...zn, "config", "--global", "--includes", "--get", e],
      { preserveOutputOnError: !1, cwd: n, env: es() },
    ),
    l = r.trim();
  return o === 0 && l.length > 0 ? l : null;
}
async function mi(e) {
  let n = await aes("remote.pushDefault");
  if (n && e.includes(n)) return n;
  if (e.length === 1) return e[0] ?? null;
  return null;
}
async function PXo() {
  let { stdout: e, code: n } = await At(Wt(), [...zn, "remote"], {
    preserveOutputOnError: !1,
    useCwd: !0,
    env: es(),
  });
  if (n !== 0) return [];
  let r = e
      .split(`
`)
      .map((u) => u.trim())
      .filter(Boolean),
    o = new Set();
  if (r.includes("origin")) o.add("origin");
  let l = await mi(r);
  if (l && pi.test(l)) o.add(l);
  return [...o];
}
function OXo(e) {
  return e.flatMap((n) => [`git push ${n} *`, `git push -u ${n} *`]);
}
function uTt(e) {
  return ee(uXe(e)).filter((n) => n.startsWith("PowerShell("));
}
var aIe = async () => ZFa(),
  Vsi = async () => {
    let e = ii(),
      n = e === null ? null : lo(e);
    if (n === null || (await hjt(n))) return null;
    return ZFa();
  };
async function hjt(e) {
  let n;
  try {
    n = li();
  } catch {
    return !1;
  }
  if (!n) return !1;
  if (e === cn(V(n))) return !0;
  let r = await qt(n).then(
    (o) => cn(o),
    () => null,
  );
  return r !== null && e === r;
}
var osn = async () => {
  let [e, n, r] = await Promise.all([Bh(), Vsi(), ses()]);
  return { branch: e, gitRepoUrl: n, defaultBranch: r };
};
function gjt(e) {
  return e == null ? e : e.replace(/:\/\/[^/]*@/, "://***@");
}
function hEe(e) {
  let n = e.trim();
  if (!n || Doe(n) || kTe(n)) return null;
  let r = n.match(/^git@([^:/@]+):(.+?)(?:\.git)?$/);
  if (r && r[1] && r[2]) {
    if (zer(r[2])) return null;
    return `${r[1]}/${r[2]}`.toLowerCase();
  }
  let o = n.match(/^(?:https?|ssh):\/\/(?:[^@/?#]*@)?([^/?#@]+)\/(.+?)(?:\.git)?$/);
  if (o && o[1] && o[2]) {
    let l = o[1],
      u = o[2];
    if (zer(u)) return null;
    if (les() && Xsi(l) && u.startsWith("git/")) {
      let f = u.slice(4),
        h = f.split("/");
      if (h.length >= 3 && h[0] !== void 0 && h[0].includes(".")) return f.toLowerCase();
      return `github.com/${f}`.toLowerCase();
    }
    return `${l}/${u}`.toLowerCase();
  }
  return null;
}
function yi(e) {
  let n = e ? qe(e, ":").toLowerCase() : null;
  if (!n) return "none";
  if (Gr(n) || n.endsWith(`.${cr}`)) return "github";
  if (n.endsWith(".ghe.com") || n.includes("github")) return "ghe";
  if (n === "gitlab.com" || n.includes("gitlab")) return "gitlab";
  if (n === "bitbucket.org" || n.includes("bitbucket")) return "bitbucket";
  if (
    n === "dev.azure.com" ||
    n === "ssh.dev.azure.com" ||
    n.endsWith(".visualstudio.com") ||
    n.endsWith(".azure.com")
  )
    return "azure";
  return "other";
}
async function h$a() {
  if (vt()) return null;
  let [e, n] = await Promise.all([bH(), aIe()]).catch(() => [!1, null]),
    r = n ? hEe(n) : null;
  return { is_git: e, has_remote: r !== null, remote_host_class: yi(r ? qe(r, "/") : null) };
}
function wi(e) {
  try {
    let n = bco(k(e, ".git"), e),
      r = k(n ? k(e, ".git") : e, "config");
    if (QL(r, e)) return lt;
    let o = kt(r, "utf-8");
    return L$e(o) ? lt : o;
  } catch (n) {
    return dn(n) ? D$e : lt;
  }
}
function bi(e) {
  let n = wi(e);
  if (n === lt)
    t(
      `[git] could not read the git config of ${e} (a NUL byte, an unsafe path or a read error), so its origin is unknown`,
    );
  if (typeof n !== "string") return n;
  let r = (o) => {
    let l = iTt(n, "remote", "origin", o);
    return l ? hEe(l) : null;
  };
  return r("pushurl") ?? r("url") ?? D$e;
}
function Ze(e) {
  return cXe(Ec().remoteSlugByRoot, e, bi);
}
function KKe(e) {
  let n = Ze(e);
  return typeof n === "string" ? n : null;
}
function g$a(e) {
  return Ze(e) === lt;
}
var _i = 128000;
function qsi(e, n) {
  try {
    let r = !0;
    try {
      if ($e(k(e, ".git")).isFile()) return { ok: !1, cause: "pointer_file" };
    } catch (u) {
      if (!q(u)) return { ok: !1, cause: "read_failed" };
      r = !1;
    }
    let o = r ? k(e, ".git") : e,
      l = Ri(k(o, "config"), e, n);
    return l.ok ? { ...l, gitDir: o } : l;
  } catch {
    return { ok: !1, cause: "read_failed" };
  }
}
function Ri(e, n, r) {
  if (QL(e, n)) return { ok: !1, cause: "unsafe_path" };
  let o = Xt(e);
  if (!o.isFile()) return { ok: !1, cause: "not_a_file" };
  if (o.size > r) return { ok: !1, cause: "oversize" };
  let l = kt(e, "utf-8");
  return L$e(l) ? { ok: !1, cause: "nul_byte" } : { ok: !0, text: l };
}
function y$a(e) {
  let n = qsi(e, _i);
  return n.ok && !n.text.includes("\x00") ? n.text : null;
}
async function _$a() {
  let e = await aIe(),
    n = Ec();
  if (!e) return ((n.lastRemoteHash = void 0), null);
  let r = `${les()} ${e}`;
  if (n.lastRemoteHash?.key !== r) {
    let o = hEe(e);
    n.lastRemoteHash = {
      key: r,
      hash: o ? ti("sha256").update(o).digest("hex").substring(0, 16) : null,
    };
  }
  return n.lastRemoteHash.hash;
}
var K$d = async () => {
    let { code: e } = await At(Wt(), [...zn, "rev-parse", "@{u}"], {
      preserveOutputOnError: !1,
      env: es(),
    });
    return e === 0;
  },
  S$a = async (e) => {
    let { stdout: n, code: r } = await dt(Wt(), [...zn, "rev-list", "--count", "@{u}..HEAD"], {
      cwd: e,
      preserveOutputOnError: !1,
      env: es(),
    });
    if (!dIe(r)) return r === 0 && parseInt(n.trim(), 10) > 0;
    let { exitCode: o } = await dt(Wt(), [...zn, "merge-base", "--is-ancestor", "@", "@{u}"], {
      cwd: e,
      preserveOutputOnError: !1,
      env: es(),
    });
    return o === 1;
  },
  Eco = async (e) => {
    let n = [...zn, "--no-optional-locks", "status", "--porcelain", eS];
    if (e?.ignoreUntracked) n.push("-uno");
    let { stdout: r, code: o } = await At(Wt(), n, {
      preserveOutputOnError: !1,
      env: es(void 0, { userLocale: !0 }),
    });
    return dIe(o)
      ? (await qt(".")
          .then(async (l) => (await qt(l)) === V())
          .catch(() => !1)) &&
          _s(re().cwd()) === null &&
          !jXo(n, {}, ".")?.isRefused
      : r.trim().length === 0;
  },
  yjt = async (e, n = es(void 0, { userLocale: !0 })) => {
    let r = [...zn, "--no-optional-locks", "status", "--porcelain", eS],
      { stdout: o, code: l } =
        e === void 0
          ? await At(Wt(), r, { preserveOutputOnError: !1, env: n })
          : await dt(Wt(), r, { cwd: e, preserveOutputOnError: !1, env: n });
    if (dIe(l)) throw Error("git could not list the changed files");
    let u = [],
      f = [];
    return (
      o
        .split(/\r?\n/)
        .filter((h) => h.length > 0)
        .forEach((h) => {
          let g = h.substring(0, 2),
            p = h.substring(3);
          if (g === "??") f.push(p);
          else if (p) u.push(p);
        }),
      { tracked: u, untracked: f }
    );
  },
  Tco = async () => kEd();
async function Ysi() {
  try {
    let [e, n, r, o, l, u] = await Promise.all([vco(), Bh(), aIe(), K$d(), Eco(), Tco()]);
    return (
      c("git_status_fetch"),
      {
        commitHash: e,
        branchName: n,
        remoteUrl: r,
        isHeadOnRemote: o,
        isClean: l,
        worktreeCount: u,
      }
    );
  } catch (e) {
    return (m("git_status_fetch", "git_status_fetch_failed"), null);
  }
}
async function w$a() {
  let { parseGitRemote: e } = await import("/$bunfs/root/chunk-z8k8gnfq.js"),
    n = await aIe();
  if (!n) return (t("Local GitHub repo: unknown"), null);
  let r = e(n);
  if (r && Gr(r.host)) {
    let o = `${r.owner}/${r.name}`;
    return (t(`Local GitHub repo: ${o}`), o);
  }
  return (t("Local GitHub repo: unknown"), null);
}
function les() {
  return (
    s.CLAUDE_CODE_REMOTE ||
    (pX(s.CLAUDE_CODE_REMOTE_SESSION_ID ?? "") && s.CLAUDE_CODE_ENVIRONMENT_KIND === void 0)
  );
}
function Xsi(e) {
  let n = e.indexOf(":"),
    r = n === -1 ? e : e.slice(0, n),
    o = n === -1 ? "" : e.slice(n + 1);
  if (o !== "" && !/^\d+$/.test(o)) return !1;
  return r === "localhost" || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(r);
}
var ki = 4096;
function des(e, n, r, o = "none") {
  let l = /\/+/,
    u = n.split(l),
    f = u[0] === "" ? A : u[0] + A,
    h = 0;
  for (let g = 1; g < u.length; g++) {
    let p = L(u, g);
    if (p === "" || p === ".") continue;
    if (p === "..") {
      if (o === "routes-and-unsearchable")
        try {
          e.lstatSync(f.endsWith(A) ? `${f}.` : `${f}${A}.`);
        } catch {
          if (G0n()) return null;
        }
      f = nt(f);
      continue;
    }
    let y = f.endsWith(A) ? f + p : f + A + p;
    if (r !== void 0 ? B6(y, r) : Td(y)) return null;
    let w;
    try {
      w = e.lstatSync(y);
    } catch {
      return null;
    }
    if (o !== "none" && (Zut(y) || (w.isSymbolicLink() && Ye.test(y))) && G0n()) return null;
    if (!w.isSymbolicLink()) {
      f = y;
      continue;
    }
    if (++h > 64) return null;
    let _;
    try {
      _ = e.readlinkSync(y);
    } catch {
      return null;
    }
    if (Qo(_)) return null;
    if (r !== void 0 ? B6(_, r) : Td(_)) return null;
    let x = _.split(l);
    if (Lt(_)) u.splice(0, g + 1, ...x), (f = x[0] === "" ? A : x[0] + A), (g = 0);
    else u.splice(g, 1, ...x), g--;
  }
  return f;
}
var vi = String.raw`[^\S\n\r\u2028\u2029]*`,
  Ei = new RegExp(
    String.raw`(^|\])${vi}(worktree\b|bare\b(?![ \t]*=[ \t]*false[ \t]*(?:[#;]|\r?(?:\n|(?![\s\S])))))`,
    "im",
  );
function Pi(e) {
  let n;
  try {
    n = oi(e, Ft.O_RDONLY | Ft.O_NOFOLLOW | Ft.O_NONBLOCK);
    let r = ri(n);
    if (!r.isFile() || r.nlink !== 1 || r.size > St) return;
    let o = Buffer.allocUnsafe(St + 1),
      l = si(n, o, 0, o.length, 0);
    return l === r.size ? o.toString("utf-8", 0, l) : void 0;
  } catch {
    return;
  } finally {
    if (n !== void 0) ni(n);
  }
}
function IXo(e) {
  return Gt.test(Pi(e) ?? "");
}
function Si(e) {
  if (E() === "windows" || !ae()) return !1;
  try {
    if (!IXo(k(e, "commondir"))) return !1;
    let n = k(e, "config"),
      r = QL(n, e) ? void 0 : wH(n, tsn);
    return r !== void 0 && !L$e(r) && !Ei.test(r);
  } catch {
    return !1;
  }
}
function fTt({ needsHead: e = !1 } = {}) {
  let n = re(),
    r = fe(),
    o = des(n, r, r),
    l = o ?? r;
  l = l.normalize("NFC").toLowerCase();
  let u = l.endsWith(A) ? l : l + A,
    f = (R) => {
      let P = R.toLowerCase();
      return P === l || P.startsWith(u);
    };
  function h(R) {
    if (B6(R, r)) return null;
    if (R.includes("\uFFFD")) return null;
    if (Qo(R)) {
      if (!wu(R)) return null;
      if (!Qo(r)) return { canonical: R.normalize("NFC"), crossOs: !0 };
    }
    let P = des(n, R, r, "routes-and-unsearchable");
    if (P === null) return null;
    if (P.includes("\uFFFD") || (E() !== "macos" && P !== P.normalize("NFC"))) return null;
    return { canonical: P.normalize("NFC"), crossOs: !1 };
  }
  function g(R, P) {
    if (!P && f(R)) return !0;
    for (let O of R.split(P ? /[\\/]+/ : A)) if (O.toLowerCase() === ".git") return !1;
    return !0;
  }
  function p(R, P) {
    try {
      let O = n.lstatSync(k(R, "HEAD"));
      if (P === "gitfile" && O.isSymbolicLink() && E() !== "windows")
        return n.readlinkSync(k(R, "HEAD")).startsWith("refs/");
      if (!O.isFile() || O.size > 4096) return !1;
      let N = kt(k(R, "HEAD"), "utf8").slice(0, 255);
      return /^ref:[ \t]*refs\//.test(N) || /^[0-9a-f]{40}([0-9a-f]{24})?[ \t\n\r]*$/.test(N);
    } catch {
      return !1;
    }
  }
  function y(R) {
    try {
      for (let P of ["objects", "refs"]) {
        let O = k(R, P),
          N = n.lstatSync(O);
        if (N.isSymbolicLink() ? QL(O, R) || !n.statSync(O).isDirectory() : !N.isDirectory())
          return !1;
        ei(O, Ft.X_OK);
      }
      return !0;
    } catch {
      return !1;
    }
  }
  function w(R) {
    try {
      let P = k(R, "HEAD"),
        O = n.lstatSync(P);
      if (!O.isFile() || O.size > 4096) return !1;
      let N = kt(P, "utf8").slice(0, 255);
      if (!/^ref:[ \t]*refs\//.test(N) && !/^[0-9a-f]{40}([0-9a-f]{24})?[ \t\n\r]*$/.test(N))
        return !1;
      return y(R);
    } catch {
      return !1;
    }
  }
  function _(R) {
    if (e) {
      let [P, ...O] = ["HEAD", "refs", "commondir"].map((N) => {
        try {
          return n.lstatSync(k(R, N)).isDirectory() ? "folder" : "other";
        } catch (T) {
          return dn(T) ? "absent" : "other";
        }
      });
      return P === "other" && O.some((N) => N !== "absent");
    }
    try {
      let P = n.lstatSync(k(R, "HEAD"));
      if (P.isFile() || P.isSymbolicLink()) return !0;
    } catch {}
    for (let P of ["objects", "refs"])
      try {
        return (n.lstatSync(k(R, P)), !0);
      } catch (O) {
        if (b(O) === "ENAMETOOLONG") return !0;
      }
    return !1;
  }
  let x = o === r,
    C = !1;
  function S(R) {
    let P = (O, N) => {
      let T = h(O);
      if (T === null) return (a("git_bare_repo_gate", "gitdir_target_uncanonical"), "plantable");
      if (!e && g(T.canonical, T.crossOs))
        return (a("git_bare_repo_gate", "gitdir_target_plantable"), "plantable");
      if (T.crossOs) return (a("git_bare_repo_gate", "gitdir_target_on_wsl"), "plantable");
      if (N === "symlink") {
        let Y;
        try {
          Y = n.lstatSync(T.canonical).isFile();
        } catch {
          return (a("git_bare_repo_gate", "symlink_target_lstat_failed"), "plantable");
        }
        if (Y) return (a("git_bare_repo_gate", "symlink_target_is_file"), "plantable");
      }
      let Z = k(T.canonical, "commondir"),
        mt = T.canonical,
        at;
      try {
        at = n.lstatSync(Z).isFile();
      } catch (Y) {
        if (!dn(Y)) return (a("git_bare_repo_gate", "commondir_lstat_failed"), "plantable");
      }
      if (at === !1) return (a("git_bare_repo_gate", "commondir_not_regular_file"), "plantable");
      if (at) {
        let Y = wH(Z, wW);
        if (Y === void 0)
          return (a("git_bare_repo_gate", "commondir_read_failed_or_oversized"), "plantable");
        let yt = Y.length;
        while (
          yt > 0 &&
          (Y[yt - 1] ===
            `
` ||
            Y[yt - 1] === "\r")
        )
          yt--;
        let wt = Y.slice(0, yt),
          Pt = wt === "" || wt.includes("\x00") ? null : h(Lt(wt) ? wt : T.canonical + A + wt);
        if (Pt === null) return (a("git_bare_repo_gate", "commondir_uncanonical"), "plantable");
        if (Pt.crossOs) return (a("git_bare_repo_gate", "commondir_names_wsl_path"), "plantable");
        if (!e && g(Pt.canonical, !1))
          return (a("git_bare_repo_gate", "commondir_plantable"), "plantable");
        mt = Pt.canonical;
      }
      return p(T.canonical, N) && (N === "gitfile" || y(mt)) ? "trusted" : "none";
    };
    try {
      let O = n.lstatSync(k(R, ".git")),
        N = x;
      if (((x = !1), O.isSymbolicLink())) {
        let T;
        try {
          T = n.readlinkSync(k(R, ".git"));
        } catch {
          return "plantable";
        }
        return P(Lt(T) ? T : R + A + T, "symlink");
      }
      if (O.isFile()) {
        if (O.size > ki) return "oversized";
        try {
          let T = kt(k(R, ".git"), "utf8");
          if (T.includes("\x00")) return "plantable";
          if (!T.startsWith("gitdir: ")) return "none";
          let Z = T.slice(8).replace(/[\r\n]+$/, "");
          return P(Lt(Z) ? Z : R + A + Z, "gitfile");
        } catch {
          return "none";
        }
      }
      if (O.isDirectory()) {
        let T = w(k(R, ".git")),
          Z = !1;
        try {
          n.lstatSync(k(R, ".git", "commondir")), (Z = !0);
        } catch (mt) {
          let at = b(mt),
            Y = at === "EACCES" || at === "EPERM";
          if (!dn(mt) && (T || !Y)) {
            if ((a("git_bare_repo_gate", "commondir_in_git_dir_unseen"), T || !e))
              return "plantable";
            C = !0;
          }
        }
        if (Z && !(T && N && Si(k(R, ".git"))))
          return (a("git_bare_repo_gate", "commondir_in_git_dir"), "plantable");
        return T ? "trusted" : "none";
      }
    } catch {}
    return "none";
  }
  let M = !1,
    X = (R) => {
      let P = S(R);
      if (e && (P === "plantable" || P === "oversized")) return ((M = !0), "none");
      return P;
    };
  switch (X(r)) {
    case "plantable":
      return "gitdir-redirect-plantable";
    case "oversized":
      return "gitdir-file-oversized";
    case "trusted":
      return (c("git_bare_repo_gate"), !1);
    case "none":
      break;
  }
  let D = r;
  for (;;) {
    if (!f6(D) && _(D)) return (a("git_bare_repo_gate", "bare_indicators"), "bare-indicators");
    let R = nt(D);
    if (R === D) break;
    switch (f6(R) ? "none" : X(R)) {
      case "trusted":
        if (C || M) return "gitdir-redirect-plantable";
        return (c("git_bare_repo_gate"), !1);
      case "plantable":
        return "gitdir-redirect-plantable";
      case "oversized":
        return "gitdir-file-oversized";
      case "none":
        break;
    }
    D = R;
  }
  if (C || M) return "gitdir-redirect-plantable";
  return (c("git_bare_repo_gate"), !1);
}
export {
  D$e,
  cXe,
  Ec,
  uXe,
  qrn,
  Yrn,
  SXo,
  wXo,
  bXo,
  Xrn,
  Jrn,
  qFa,
  Osi,
  GKe,
  tes,
  Isi,
  kXo,
  yEd,
  YFa,
  nes,
  L$e,
  XFa,
  iTt,
  JFa,
  _Ed,
  SEd,
  G0n,
  Msi,
  lI,
  zKe,
  Dsi,
  vXo,
  aTt,
  z$d,
  EXo,
  Lsi,
  Qrn,
  _H,
  Sae,
  lTt,
  aV,
  B7,
  Hsi,
  QL,
  tct,
  Jg,
  pjt,
  QFa,
  fXe,
  SH,
  AZ,
  Wue,
  wW,
  i1,
  oes,
  dTt,
  Zrn,
  z0n,
  Nsi,
  wEd,
  res,
  ZFa,
  bEd,
  ses,
  e$a,
  a5d,
  t$a,
  TXo,
  n$a,
  o$a,
  Gue,
  pXe,
  mjt,
  AXo,
  esn,
  r$a,
  s$a,
  K0n,
  H$e,
  Sco,
  i$a,
  wco,
  Fsi,
  tsn,
  wH,
  kEd,
  vEd,
  $si,
  Yye,
  nsn,
  Usi,
  EEd,
  TEd,
  AEd,
  bco,
  lo,
  _s,
  Bsi,
  Rw,
  CXo,
  mXe,
  jsi,
  Ti,
  py,
  a$a,
  l$a,
  Wsi,
  hoe,
  RXo,
  d$a,
  cTt,
  c$a,
  u$a,
  Wt,
  f$a,
  p$a,
  ies,
  bH,
  kco,
  Gsi,
  N$e,
  m$a,
  vco,
  Bh,
  xXo,
  aF,
  zsi,
  aes,
  Ksi,
  PXo,
  OXo,
  uTt,
  aIe,
  Vsi,
  hjt,
  osn,
  gjt,
  hEe,
  h$a,
  KKe,
  g$a,
  qsi,
  y$a,
  _$a,
  K$d,
  S$a,
  Eco,
  yjt,
  Tco,
  Ysi,
  w$a,
  les,
  Xsi,
  des,
  IXo,
  fTt,
};
