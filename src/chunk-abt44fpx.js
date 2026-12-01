// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { bW, Pco, cii, rHn, eh, qEd } from "/$bunfs/root/chunk-fpen4vnx.js";
import { ur } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, Ze, H, b, ka } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { _ut } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Ut, nm, t, vb, ts } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { zn, eCt, tCt } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { TJe } from "/$bunfs/root/chunk-d9z23gry.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { YXo, hTt } from "/$bunfs/root/chunk-8ssfjg98.js";
import { YAt, mR } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { SO } from "/$bunfs/root/chunk-y7w6vvz5.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { constants as hn } from "buffer";
import { basename as se } from "path";
import { homedir as _t } from "os";
import { sep as ht } from "path";
function ues() {
  return !1;
}
function Aco(e) {
  return;
}
var q0n = "<user-code>";
function Et() {
  try {
    return _t();
  } catch {
    return "";
  }
}
var Ce = "cli",
  Ie = new Set(["cli.js", Ce, "sdk.mjs", "browser-sdk.js", "agentSdk.js"]),
  Pe = "compiled.js",
  be = /^chunk-[0-9a-z]+\.js$/;
function ve(e) {
  return e[0] === "/" && be.test(e.slice(1));
}
function Fe(e) {
  return ve(e) || e === "/" + Pe || (e[0] === "/" && Ie.has(e.slice(1)));
}
function CEd(e) {
  return ve(e) ? "/" + Ce : e;
}
var Ge = /^(?:\/(?:\$bunfs|~BUN)|\/?[A-Za-z]:[\\/](?:\$bunfs|~BUN))[\\/]/;
function Le(e) {
  let n = e.startsWith("file://") ? e.slice(7) : e;
  return Ge.test(n);
}
function Tt(e) {
  let n = e;
  if (n.startsWith("file://")) n = n.slice(7);
  if (Le(n)) return tii(n);
  if (n.startsWith("/snapshot/")) n = n.slice(10);
  let r = Et();
  if (r && n.startsWith(r + ht)) n = "~" + n.slice(r.length);
  return n;
}
var Z = ["src/", "packages/"];
function St(e) {
  let n = e;
  if (!n.startsWith("../") && !n.startsWith("..\\")) return null;
  while (n.startsWith("../") || n.startsWith("..\\")) n = n.slice(3);
  let r = n.replaceAll("\\", "/");
  for (let o of Z) if (r.startsWith(o)) return r;
  return null;
}
var Ot = /^(?=.{1,256}$)(?:node_modules\/@)?(?:[\w-][\w.-]*\/)+[\w-][\w.-]*\.[cm]?[jt]sx?$/;
var xt = /^(?=.{1,512}$)(?:[\w@-][\w@.-]*\/)+[\w@-][\w@.-]*$/,
  Nt =
    /^(?=.{1,128}$)(?:(?:[gs]et )?(?!\d|.*\.\d)[\w$.#<>[\]]+|::bunternal::|(?:module|global|eval) code)$/;
function tii(e) {
  let n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return n === -1 ? e : e.slice(n + 1);
}
function fes(e) {
  return Fe(e.file) || Z.some((n) => e.file.startsWith(n));
}
var yt = ["node:", "bun:", "internal:"],
  wt = new Set([
    "native",
    "unknown",
    "ws",
    "undici",
    "node-fetch",
    "isomorphic-fetch",
    "vercel_fetch",
    "utf-8-validate",
  ]);
function ke(e) {
  return wt.has(e) || yt.some((n) => e.startsWith(n));
}
function T$a(e) {
  return ke(e.file);
}
function REd(e) {
  let n = e.find((r) => !T$a(r));
  if (n === void 0) return e.length >= Me;
  if (n.file === "/" + Pe) return e.some((r) => r.file === q0n);
  return n.file === q0n || n.file.startsWith("node_modules/");
}
function xEd(e) {
  return Fe(e.file) && (e.function == null || e.function === "<anonymous>");
}
function Re(e) {
  let n = e.split(/[/\\]/),
    r = -1;
  for (let c = n.length - 1; c >= 0; c--)
    if (n[c] === "node_modules") {
      r = c;
      break;
    }
  if (r === -1 || r >= n.length - 1) return null;
  let o = n[r + 1],
    d;
  if (o.startsWith("@")) {
    if (r + 2 >= n.length) return null;
    d = `${o}/${n[r + 2]}`;
  } else d = o;
  let u = n.at(-1);
  if (!u) return null;
  return `node_modules/${d}/${u}`;
}
function Rt(e) {
  let n = e,
    r = !1,
    o = Tt(n),
    d = tii(o),
    u = null;
  if (r) {
    let f = n.startsWith("file://") ? n.slice(7) : n,
      g = Ge.exec(f);
    if (g) {
      let m = f.slice(g[0].length).replaceAll("\\", "/");
      u = m.startsWith("root/") && xt.test(m) ? m.slice(5) : null;
    }
  }
  let c = Re(o) ?? (u === null ? null : Re(u));
  if (
    (Ie.has(d) && (c === null || c.startsWith("node_modules/@anthropic-ai/"))) ||
    (Le(n) && be.test(d))
  )
    return "/" + d;
  let l = r ? (St(o) ?? (u !== null && Z.some((f) => u.startsWith(f)) ? u : null)) : null;
  if (l !== null && Ot.test(l)) return l;
  if (ke(o)) return o;
  if (!r) return q0n;
  return c ?? d;
}
function Ct(e) {
  let n = e.trim();
  if (!n.startsWith("at ")) return null;
  let r = n.slice(3),
    o = r.indexOf(" ("),
    d,
    u;
  if (o !== -1 && r.endsWith(")")) (d = r.slice(0, o).trim()), (u = r.slice(o + 2, -1));
  else u = r.trim();
  if (d) {
    if (
      ((d = d.replace(/^async\s+/, "").replace(/^new\s+/, "")),
      (d = d.replace(/\s*\[as\s+[^\]]+\]$/, "")),
      !d)
    )
      d = void 0;
  }
  let c = u.match(/^(.*):(\d+):(\d+)$/);
  if (!c) return null;
  let l = L(c, 1),
    [, , f, g] = c,
    m = Rt(l);
  if (d && !Nt.test(d)) d = q0n;
  return { file: m, line: Number(f), column: Number(g), function: m === q0n && d ? q0n : d };
}
var Me = 50;
function UXo(e, n = Me) {
  let r = [];
  for (let o of Cco(e).split(`
`)) {
    let d = Ct(o);
    if (d) {
      if ((r.push(d), r.length >= n)) break;
    }
  }
  return r;
}
function Cco(e) {
  let n = typeof e.stack === "string" ? e.stack : "",
    r = typeof e.message === "string" ? e.message : "",
    o = It(n, e.name, r);
  return o === -1 ? n : n.slice(o + 1);
}
function It(e, n, r) {
  let o = (u) =>
    u !== "" &&
    e.startsWith(`${u}
`);
  if (r !== "") {
    let u = typeof n === "string" && n !== "" ? `${n}: ${r}` : "";
    if (u !== "" && o(u)) return u.length;
    let c = `: ${r}`,
      l = e.indexOf(`${c}
`);
    return l > 0 &&
      !e.slice(0, l).includes(`
`)
      ? l + c.length
      : n === "" && o(r)
        ? r.length
        : -1;
  }
  let d =
    n === void 0
      ? "Error"
      : typeof n === "string"
        ? n
        : typeof n === "number" || typeof n === "boolean" || typeof n === "bigint" || n === null
          ? String(n)
          : "";
  return o(d) ? d.length : -1;
}
function A$a(e) {
  let n = typeof e.stack === "string" ? e.stack : "",
    r = Cco(e),
    d =
      r.length < n.length && n.endsWith(r)
        ? r.replace(/\n$/, "").split(`
`)
        : [];
  return d.every((u) => u.trimStart().startsWith("at ")) ? d : [];
}
function nii(e, n) {
  try {
    let r = A$a(e),
      o = e.name === "" ? n : `${e.name}: ${n}`;
    (e.stack = [o, ...r].join(`
`)),
      (e.message = n);
  } catch {}
  return e;
}
function PEd(e, n) {
  return [
    `${e.name}: ${e.message}`,
    ...n.map((r) => {
      let o = `${r.file}${r.line ? `:${r.line}` : ""}${r.column ? `:${r.column}` : ""}`;
      return r.function ? `    at ${r.function} (${o})` : `    at ${o}`;
    }),
  ].join(`
`);
}
import { isAbsolute as Pt, parse as bt, sep as vt } from "path";
class lV {
  #e;
  constructor(e) {
    this.#e = e;
  }
  get path() {
    return this.#e;
  }
  static filesystemRoot() {
    return new lV(bt(process.execPath).root || vt);
  }
  static forTests(e) {
    if (!Pt(e)) throw Error("a test start folder must be absolute");
    return new lV(e);
  }
}
function De(e, n, r, o) {
  let d = { ...o };
  for (let u of Object.keys(o)) if (/^(?:OLD)?PWD$/i.test(u)) delete d[u];
  return { cwd: e.path, args: ["-C", n, ...r], env: d };
}
var ssn = "CLAUDE_CODE_FOUND_REPOSITORY_GIT";
import { mkdir as Gt } from "fs/promises";
import { homedir as Lt } from "os";
import {
  basename as He,
  delimiter as z,
  dirname as Q,
  isAbsolute as kt,
  resolve as ee,
} from "path";
var Y0n = `f() { git --git-dir="$1" for-each-ref --format='%(objectname)'; }; f`;
import { delimiter as Ft } from "path";
function Sjt(e) {
  return e.includes(Ft) ? null : e;
}
function isn() {
  return s.CLAUDE_CODE_REMOTE || s.CLAUDE_CODE_PLUGIN_PREFER_HTTPS;
}
var xz = "--upload-pack=git-upload-pack",
  X0n = ["-c", `core.alternateRefsCommand=${Y0n}`],
  Rco = {
    config: [
      "-c",
      "fetch.writeCommitGraph=false",
      "-c",
      "fetch.bundleURI=",
      "-c",
      "transfer.bundleURI=false",
    ],
    options: ["--no-tags", "--no-write-fetch-head", "--refmap=", "--no-recurse-submodules"],
  },
  OEd = ["-c", "fetch.unpackLimit=0", "-c", "transfer.unpackLimit=0"],
  C$a = [
    ["log.showSignature", "false"],
    ["format.pretty", "medium"],
  ],
  R$a = [
    ["gc.auto", "0"],
    ["maintenance.auto", "false"],
  ],
  x$a = [["diff.autoRefreshIndex", "false"]],
  pes = [
    ["safe.bareRepository", "explicit"],
    ["core.fsmonitor", ""],
  ];
function BXo() {
  return E() === "windows" ? "\\\\.\\NUL" : "/dev/null";
}
var Mt = /^core\.hooksPath=(?:\/dev\/null|\\\\\.\\nul)$/i,
  Dt = [
    "applypatch-msg",
    "pre-applypatch",
    "post-applypatch",
    "pre-commit",
    "pre-merge-commit",
    "prepare-commit-msg",
    "commit-msg",
    "post-commit",
    "pre-rebase",
    "post-checkout",
    "post-merge",
    "pre-push",
    "pre-receive",
    "update",
    "proc-receive",
    "post-receive",
    "post-update",
    "reference-transaction",
    "push-to-checkout",
    "pre-auto-gc",
    "post-rewrite",
    "sendemail-validate",
    "fsmonitor-watchman",
    "p4-changelist",
    "p4-prepare-changelist",
    "p4-post-changelist",
    "p4-pre-submit",
    "post-index-change",
  ],
  oii = Dt.map((e) => [`hook.${e}.enabled`, "false"]),
  $t = "tengu_cozy_parasol";
function Ht() {
  return Ir($t, !0);
}
var Bt = "bot_protected_tengu_hashed_peach";
function Wt() {
  return Ir(Bt, !0);
}
function wjt() {
  return [
    ["core.fsmonitor", ""],
    ["core.hooksPath", BXo()],
    ["core.askPass", ""],
    ["protocol.ext.allow", "never"],
    ...(Ht() ? [["core.alternateRefsCommand", Y0n]] : []),
    ["submodule.recurse", "false"],
    ...C$a,
    ...(Wt() ? [["log.mailmap", "false"]] : []),
    ...R$a,
    ...x$a,
    ...oii,
  ];
}
var jt = new Set(["core.hooksPath", "core.askPass", "submodule.recurse", ...oii.map(([e]) => e)]),
  rii = { GIT_NO_LAZY_FETCH: "1", GIT_NO_REPLACE_OBJECTS: "1", GIT_TERMINAL_PROMPT: "0", ...eCt };
function P$a(e, { allowGitTerminalPrompt: n = !1 } = {}) {
  return io(rii, (r, o) => !(n && o === "GIT_TERMINAL_PROMPT") && !ne(e, o));
}
var Yt = 8,
  W = new Map();
function F$e(
  e,
  n,
  r,
  o = r.GIT_CONFIG_COUNT,
  { allowRepoGitHooks: d = !1, allowGitTerminalPrompt: u = !1, hooksAlsoLose: c, cwd: l } = {},
) {
  let f = He(e).toLowerCase();
  if (!/^git(\.exe|\.cmd|\.bat|\.com)?$/.test(f)) return null;
  let g = d ? wjt().filter(([_]) => !jt.has(_)) : wjt(),
    m = Number(o),
    p = W.get(m);
  if (
    p?.pairs.length !== g.length ||
    p.pairs.some((_, O) => _.key !== g[O][0] || _.value !== g[O][1])
  ) {
    if (
      ((p = {
        pairs: g.map(([_, O]) => ({ key: _, value: O, head: `${_}=`, whole: `${_}=${O}` })),
        env: a1(o, g),
      }),
      W.size >= Yt)
    )
      W.clear();
    W.set(m, p);
  }
  let x = new Set(iii(n).map((_) => n[_].slice(0, n[_].indexOf("=") + 1))),
    y = [];
  for (let { head: _, whole: O } of p.pairs) if (!x.has(_)) y.push("-c", O);
  let C = l ? jXo(n, r, l) : null;
  return {
    args: y.concat(C?.args ?? [], Xt(n)),
    env: {
      ...r,
      ...cii(r, { runsUserHooks: d, startsNoHelper: Kt(n, r), hooksAlsoLose: c }),
      ...P$a(r, { allowGitTerminalPrompt: u }),
      ...p.env,
      ...C?.env,
      GIT_PROXY_COMMAND: r.GIT_PROXY_COMMAND ?? "",
    },
  };
}
var te = () => null;
function IEd(e) {
  te = e;
}
var Vt =
  /^(?:blame|cat-file|check-attr|check-ignore|diff|diff-files|diff-index|diff-tree|grep|log|ls-files|rev-list|show|status)$/;
function jXo(e, n, r) {
  let o = Be(e) ?? "";
  return (Vt.test(o) || (o === "rev-parse" && e.some((d) => d.startsWith(":")))) &&
    (!ne(n, "GIT_NO_LAZY_FETCH") || /^(?:1|true|yes|on)$/i.test(n.GIT_NO_LAZY_FETCH ?? ""))
    ? te(e, n, r)
    : null;
}
var dIe = (e = 128) => e !== 0 && te([], {}, "/") !== null,
  Jt = new Set([
    "cat-file",
    "check-attr",
    "check-ignore",
    "config",
    "diff",
    "diff-files",
    "diff-index",
    "diff-tree",
    "for-each-ref",
    "grep",
    "hash-object",
    "log",
    "ls-files",
    "ls-tree",
    "merge-base",
    "reflog",
    "rev-list",
    "rev-parse",
    "show",
    "show-ref",
    "status",
    "symbolic-ref",
  ]);
function Kt(e, n) {
  let r = Be(e);
  return (
    r !== void 0 &&
    Jt.has(r) &&
    ["GIT_NO_LAZY_FETCH", ...Object.keys(eCt)].every(
      (o) => !ne(n, o) || /^(?:1|true|yes|on)$/i.test(kE(n, o) ?? ""),
    )
  );
}
var sii = new Set([
  "-C",
  "--git-dir",
  "--work-tree",
  "--namespace",
  "--super-prefix",
  "--config-env",
  "--attr-source",
  "--exec-path",
]);
function Be(e) {
  let n = 0;
  while (n < e.length) {
    let r = L(e, n);
    if ((r === "-c" || sii.has(r)) && n + 1 < e.length) n += 2;
    else if (r.startsWith("-")) n += 1;
    else return r;
  }
  return;
}
function iii(e) {
  let n = [],
    r = 0;
  while (r < e.length) {
    let o = L(e, r);
    if (o === "-c" && r + 1 < e.length) n.push(r + 1), (r += 2);
    else if (sii.has(o) && r + 1 < e.length) r += 2;
    else if (o.startsWith("-")) r += 1;
    else break;
  }
  return n;
}
function Xt(e) {
  let n = [...e];
  for (let r of iii(n)) if (Mt.test(n[r])) n[r] = `core.hooksPath=${BXo()}`;
  return n;
}
var cIe = { GIT_TERMINAL_PROMPT: "0", GIT_ASKPASS: "", GCM_INTERACTIVE: "never" };
function MEd(e) {
  let n = {};
  for (let [r, o] of SO(cIe)) if (kE(e, r) === void 0) n[r] = o;
  return n;
}
function Xye(e = process.env) {
  return {
    ...e,
    ...d6(e, (n, r) => Object.hasOwn(cIe, n) && r !== n),
    ...cIe,
    ...a1(kE(e, "GIT_CONFIG_COUNT"), [["credential.interactive", "false"]], e),
  };
}
function d6(e, n) {
  let r = {};
  for (let o of Object.keys(e)) if (n(o.toUpperCase(), o)) r[o] = void 0;
  return r;
}
function kE(e, n) {
  if (e[n] !== void 0 || E() !== "windows") return e[n];
  for (let [r, o] of Object.entries(e)) if (r.toUpperCase() === n && o !== void 0) return o;
  return;
}
function ne(e, n) {
  if (Object.hasOwn(e, n)) return !0;
  return E() === "windows" && Object.keys(e).some((r) => r.toUpperCase() === n);
}
function a1(e, n, r) {
  let o = Number(e),
    d = Number.isInteger(o) && o > 0 ? o : 0,
    u = { GIT_CONFIG_COUNT: String(d + n.length) };
  if (
    (n.forEach(([c, l], f) => {
      (u[`GIT_CONFIG_KEY_${d + f}`] = c), (u[`GIT_CONFIG_VALUE_${d + f}`] = l);
    }),
    r === void 0)
  )
    return u;
  return { ...d6(r, (c, l) => Object.hasOwn(u, c) && !Object.hasOwn(u, l)), ...u };
}
function mes(e) {
  return a1(kE(e, "GIT_CONFIG_COUNT"), [["safe.bareRepository", "explicit"]], e);
}
var bjt = ["-c", "core.sshCommand=ssh -o BatchMode=yes -o StrictHostKeyChecking=yes"],
  Zt = "-o BatchMode=yes -o StrictHostKeyChecking=yes",
  zt = "-o BatchMode=yes",
  Ue = "-batch";
function qt(e, n) {
  switch (e) {
    case "ssh":
      return n ? Zt : zt;
    case "plink":
      return Ue;
    case "other":
      return;
  }
}
function asn(e, n) {
  let r = E() === "windows" ? e.replace(/\\/g, "/") : e;
  return `CDPATH= cd -- ${Cr([r])} 2>/dev/null || cd / || exit 1; ${n}`;
}
function VKe() {
  let e = "";
  try {
    e = Lt();
  } catch {}
  return kt(e) ? e : ee("/");
}
function WXo(e, n) {
  if (e !== void 0 && e !== "auto") return e;
  let r = Qt(n)
    .toLowerCase()
    .replace(/\.exe$/, "");
  return ["ssh", "plink", "tortoiseplink"].includes(r) ? r : "auto";
}
function Qt(e) {
  let n = "",
    r,
    o = !0;
  for (let u = 0; u < e.length; u++) {
    let c = e.charAt(u),
      l;
    if (r === void 0 && /[ \t\n\r]/.test(c)) o = !1;
    else if (r === void 0 && (c === "'" || c === '"')) r = c;
    else if (c === r) r = void 0;
    else if (c === "\\" && r !== "'") {
      if ((u++, u >= e.length)) return "";
      l = e[u];
    } else l = c;
    if (o && l !== void 0) n += l;
  }
  if (r !== void 0) return "";
  let d = E() === "windows" ? /[\\/]/ : /\//;
  return (
    n
      .split(d)
      .filter((u) => u !== "")
      .at(-1) ?? ""
  );
}
function We(e, n) {
  return {
    ...e,
    ...d6(e, (r) => r === "GIT_SSH_COMMAND" || r === "GIT_SSH"),
    GIT_SSH: void 0,
    GIT_SSH_COMMAND: n,
  };
}
function J0n(e, n, { strictHostKeys: r = !0 } = {}) {
  let { chosen: o, named: d } = re(e, n),
    u = qt(d === void 0 ? "ssh" : en(e, d), r);
  if (u === void 0 || (u === Ue && tn(o))) return { command: o, env: e };
  let c = `${o} ${u}`;
  return { command: c, env: We(e, c) };
}
function re(e, n) {
  let r = q(kE(e, "GIT_SSH_COMMAND")) ?? q(n),
    o = q(kE(e, "GIT_SSH"));
  return { chosen: r ?? Cr([o ?? "ssh"]), named: r !== void 0 ? nn(r) : o };
}
function DEd(e, n) {
  let r = kE(e, "GIT_SSH_VARIANT"),
    { chosen: o, named: d } = re(e, n);
  return (r === void 0 || r === "auto") &&
    d !== void 0 &&
    !["ssh", "plink", "tortoiseplink"].includes(je(d))
    ? o
    : void 0;
}
async function LEd(e, n) {
  if (E() !== "windows") return e;
  let r = kE(e, "GIT_SSH_COMMAND");
  if (r !== void 0) return r.trim() === "" ? e : J0n(e, void 0, { strictHostKeys: !1 }).env;
  let o = await n(["config", "--null", "--get", "core.sshCommand"]),
    d = o.exitCode === 0 && o.stdout.includes("\x00") ? qe(o.stdout, "\x00") : void 0;
  if (d?.trim() === "") return e;
  return J0n(e, d, { strictHostKeys: !1 }).env;
}
function q(e) {
  return e !== void 0 && e.trim() !== "" ? e : void 0;
}
function en(e, n) {
  let r = kE(e, "GIT_SSH_VARIANT");
  if (r !== void 0 && r !== "auto")
    return r === "plink"
      ? "plink"
      : ["putty", "tortoiseplink", "simple"].includes(r)
        ? "other"
        : "ssh";
  let o = je(n);
  return o === "ssh" || o === "plink" ? o : "other";
}
function je(e) {
  return He(e.trim().replace(/\\/g, "/"))
    .toLowerCase()
    .replace(/\.exe$/, "");
}
function tn(e) {
  let n = e.trim().match(/^(?:"[^"]*"|'[^']*'|\S+)/)?.[0] ?? "";
  return /(?:^|\s)-batch(?:\s|$)/.test(e.trim().slice(n.length));
}
function nn(e) {
  let n = e.trim().match(/^(?:"([^"]*)"|'([^']*)'|(\S+))/);
  return n?.[1] ?? n?.[2] ?? n?.[3] ?? "";
}
var rn = [
  "-c",
  "protocol.ext.allow=never",
  "-c",
  "protocol.fd.allow=never",
  "-c",
  "protocol.git.allow=never",
  "-c",
  "protocol.ftp.allow=never",
  "-c",
  "protocol.ftps.allow=never",
];
function on(e) {
  return { ...e, ...d6(e, (n) => n === "GIT_ALLOW_PROTOCOL"), GIT_ALLOW_PROTOCOL: void 0 };
}
function sn(e) {
  let n = kE(e, "GIT_ALLOW_PROTOCOL");
  if (n === void 0) return [];
  let r = new Set(n.split(":"));
  return ["https", "http", "ssh", "file"]
    .filter((o) => !r.has(o))
    .flatMap((o) => ["-c", `protocol.${o}.allow=never`]);
}
function dn(e) {
  return [...rn, ...sn(e)];
}
var un = ["-c", "init.defaultRefFormat=files"],
  $e = { GIT_DEFAULT_REF_FORMAT: "files" },
  cn = ["-c", "core.longpaths=true"];
function ln(e = Xye(an()), n) {
  let r = [...dn(e), ...un, ...cn],
    o = kE(e, "GIT_SSH_VARIANT"),
    d =
      o === void 0 || o === "auto"
        ? {
            ...e,
            ...d6(e, (u) => u === "GIT_SSH_VARIANT"),
            GIT_SSH_VARIANT: WXo(n.variant, re(e, n.command).chosen),
          }
        : e;
  return {
    pinArgs: r,
    inCheckoutArgs: [...zn, ...bjt, ...r],
    env: {
      ...We(on(d), asn(VKe(), J0n(d, n.command).command)),
      ...d6(e, (u, c) => Object.hasOwn(eCt, u) && c !== u),
      ...eCt,
      ...d6(e, (u, c) => Object.hasOwn($e, u) && c !== u),
      ...$e,
    },
  };
}
function an() {
  let e = new Set(tCt),
    n = process.env;
  return { ...n, ...d6(n, (r) => e.has(r)), ...Object.fromEntries([...e].map((r) => [r, void 0])) };
}
function hXe(e, n) {
  let r = ln(void 0, n);
  return { ...r, env: { ...r.env, GIT_CEILING_DIRECTORIES: Ye(Q(e)) } };
}
function xco(e) {
  let n = {};
  for (let r of [...Object.keys(cIe), "GIT_CEILING_DIRECTORIES"]) {
    let o = e[r];
    if (o !== void 0) n[r] = o;
  }
  return n;
}
function Ye(e) {
  let n = Sjt(ee(e));
  if (n === null)
    throw new A(
      `Cannot run git under ${ee(e)}: its path contains "${z}", which git's discovery ceiling (a "${z}"-separated list) cannot express. Use a location without "${z}" for this directory (the plugins cache \u2014 CLAUDE_CODE_PLUGIN_CACHE_DIR \u2014 or the temporary directory \u2014 TMPDIR \u2014 whichever this path is under).`,
      "git working directory path contains the PATH delimiter; git discovery ceiling inexpressible",
    );
  return n;
}
async function Q0n(e, n) {
  let r = Q(e);
  return (
    await Gt(r, { recursive: !0 }), { cwd: r, env: { ...n, GIT_CEILING_DIRECTORIES: Ye(Q(r)) } }
  );
}
var Ve = 9,
  fn =
    /^(?<opening>(?:(?:\/usr\/bin\/)?env(?: -u \w+)+ )?\/bin\/sh -c 'exec 9<"\$1" && shift && exec "\$@"' srt-args )\/proc\/(?<pid>\d+)\/fd\/(?<fd>\d+)/;
function HEd(e) {
  let n = TJe() ? fn.exec(e) : null;
  if (n === null || Number(n.groups?.pid) !== process.pid) return { command: e };
  let r = e.slice(n[0].length);
  return {
    command: `${n.groups?.opening}/proc/self/fd/${Ve}${r}`,
    bwrapProfileFd: Number(n.groups?.fd),
  };
}
function aii(e, n) {
  if (n === void 0) return e === void 0 ? [] : [e];
  let r = Array(Ve - 4).fill("ignore");
  return [e ?? "ignore", ...r, n];
}
import { closeSync as pn, openSync as gn } from "fs";
var hes = /[\\/](cmd|(mingw64|ucrt64|clangarm64)[\\/]bin)[\\/]git\.exe$/i;
function Je() {
  if (E() !== "windows") return !1;
  try {
    return (pn(gn("\\\\.\\CONOUT$", "r+")), !0);
  } catch {
    return !1;
  }
}
var mn = 1000,
  _n = 60;
function ges(
  e,
  {
    abortSignal: n,
    timeout: r = 10 * _n * mn,
    input: o,
    stdio: d = ["ignore", "pipe", "pipe"],
    useToolMemoryCgroup: u,
    onExit: c,
  } = {},
) {
  n?.throwIfAborted();
  using l = vb`exec: ${e.slice(0, 200)}`;
  try {
    let f = qEd(e, {
      env: process.env,
      maxBuffer: 1e6,
      timeout: r,
      cwd: _ut(),
      stdio: d,
      reject: !1,
      input: o,
      useToolMemoryCgroup: u,
    });
    if ((c?.(f.exitCode), !f.stdout)) return null;
    return f.stdout.trim() || null;
  } catch {
    return null;
  }
}
var ie = 1000,
  de = 60,
  pTt = "/proc/self/fd/3";
function At(e, n, r = { timeout: 10 * de * ie, preserveOutputOnError: !0, useCwd: !0 }) {
  return tt(() =>
    dt(e, n, {
      allowRepoGitHooks: r.allowRepoGitHooks,
      gitHooksAlsoLose: r.gitHooksAlsoLose,
      allowGitTerminalPrompt: r.allowGitTerminalPrompt,
      abortSignal: r.abortSignal,
      timeout: r.timeout,
      preserveOutputOnError: r.preserveOutputOnError,
      cwd: r.cwd ?? (r.useCwd && !mR() ? _ut() : void 0),
      env: r.env,
      extendEnv: r.extendEnv,
      stdin: r.stdin,
      input: r.input,
      stdout: r.stdout,
      stderr: r.stderr,
      maxBuffer: r.maxBuffer,
      stripFinalNewline: r.stripFinalNewline,
      useToolMemoryCgroup: r.useToolMemoryCgroup,
      toolCgroupClass: r.toolCgroupClass,
      waitForExitAfterKill: r.waitForExitAfterKill,
      killOutright: r.killOutright,
      leftRunning: r.leftRunning,
      withoutControllingTerminal: r.withoutControllingTerminal,
      sharesConsole: r.sharesConsole,
      inheritFd: r.inheritFd,
      gitStartsIn: r.gitStartsIn,
    }),
  );
}
async function tt(e) {
  try {
    return await e();
  } catch (n) {
    return (i(n), { stdout: "", stderr: "", code: 1, error: H(n).message });
  }
}
function dt(e, n, r) {
  return tt(() => (r === void 0 ? et(e, n) : et(e, n, r)));
}
function ce(e) {
  if (e <= 1) return;
  try {
    process.kill(-e, "SIGTERM");
  } catch {}
}
var En = 6000,
  Tn = 2000;
function Sn(e, n, r) {
  let o,
    d = () => {
      ce(n),
        (o = setTimeout(
          ({ stdout: u, stderr: c }) => {
            u?.destroy(), c?.destroy();
          },
          Tn,
          e,
        ));
    };
  if (r.aborted) d();
  else r.addEventListener("abort", d, { once: !0 });
  return () => {
    r.removeEventListener("abort", d), clearTimeout(o);
  };
}
var On = 5000;
function xn(e, n, r, o, d) {
  let u,
    c = !1,
    l = () => {
      if (e.exitCode !== null || e.signalCode !== null) return;
      Promise.resolve()
        .then(() => o(n))
        .catch(() => !1)
        .then((f) => {
          if (c) return;
          if (!f) {
            d.abort(r.reason);
            return;
          }
          u = setTimeout(
            (g, m, { stdout: p, stderr: x }) => {
              g.abort(m), p?.destroy(), x?.destroy();
            },
            On,
            d,
            r.reason,
            e,
          );
        });
    };
  if (r.aborted) l();
  else r.addEventListener("abort", l, { once: !0 });
  return () => {
    (c = !0), r.removeEventListener("abort", l), clearTimeout(u);
  };
}
async function Nn(e, n) {
  if (e.pid === void 0 || e.exitCode !== null || e.signalCode !== null) return;
  await ue(new Promise((r) => e.once("exit", () => r())), n);
}
function oe(e) {
  return (
    b(e) === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER" ||
    it(e, "isMaxBuffer") === !0 ||
    it(e, "name") === "MaxBufferError"
  );
}
var F = {
  cwd: "execFileNoThrow spawn rejected: null byte in cwd",
  file: "execFileNoThrow spawn rejected: null byte in executable path",
  argv: "execFileNoThrow spawn rejected: null byte in argv",
  envName: "execFileNoThrow spawn rejected: null byte in env name",
  envValue: "execFileNoThrow spawn rejected: null byte in env value",
};
function yn(e, n, r, o, d, u) {
  let c = `the runtime rejected ${nt(se(e))} because`;
  if (typeof r === "string" && r.includes("\x00"))
    return { telemetry: F.cwd, local: `${c} the working directory contains a null byte (\\0)` };
  if (e.includes("\x00"))
    return { telemetry: F.file, local: `${c} the executable path contains a null byte (\\0)` };
  let l = n.findIndex((p) => typeof p === "string" && p.includes("\x00"));
  if (l !== -1)
    return {
      telemetry: F.argv,
      local: `${c} the argument at index ${l} (zero-based) contains a null byte (\\0)`,
    };
  let f = Object.entries({ ...d, ...o }).filter(([, p]) => p !== void 0),
    g = f.find(([p]) => p.includes("\x00"));
  if (g !== void 0)
    return {
      telemetry: F.envName,
      local: `${c} the name of environment variable ${ze(g[0])} contains a null byte (\\0)${Ke(g, u)}`,
    };
  let m = f.find(([, p]) => typeof p === "string" && p.includes("\x00"));
  return (
    m && {
      telemetry: F.envValue,
      local: `${c} the value of environment variable ${ze(m[0])} contains a null byte (\\0)${Ke(m, u)}`,
    }
  );
}
function Ke([e, n], r) {
  return r[e] === n
    ? "; every program this process starts will fail the same way until that variable is removed from its environment"
    : " (in the env passed for this command)";
}
var Xe = 200;
function An(e) {
  return e === 1 ? "1 character" : `${e} characters`;
}
function nt(e) {
  return ts(e)
    .slice(1, -1)
    .replace(/[^\x20-\x7e]/g, (n) => `\\u${n.charCodeAt(0).toString(16).padStart(4, "0")}`);
}
function ze(e) {
  let n = e.indexOf("="),
    r = n === -1 ? e : e.slice(0, n),
    o = r.length > Xe,
    d = `"${nt(o ? r.slice(0, Xe) : r)}"${o ? "\u2026" : ""}`;
  return n === -1 ? d : `${d} (then '=' and ${An(e.length - n - 1)}, not shown)`;
}
var wn = new Set(["EPIPE", "ECONNRESET", "ENOTCONN", "EOF"]);
function Rn(e) {
  let n = {},
    { stdin: r } = e;
  if (!r) return n;
  return (
    r.removeAllListeners("error"),
    r.on("error", (o) => {
      let d = b(o) ?? "unknown";
      if (wn.has(d)) return;
      (n.truncatedBy ??= d), e.kill();
    }),
    n
  );
}
function Cn(e, n) {
  if (e.shortMessage) return e.shortMessage;
  if (typeof e.signal === "string") return e.signal;
  return String(n);
}
function In(e, n) {
  if (
    !ka(n) ||
    n.code === void 0 ||
    typeof n.syscall !== "string" ||
    !n.syscall.startsWith("spawn") ||
    e.exitCode !== void 0 ||
    e.timedOut ||
    e.isCanceled ||
    b(e) === n.code
  )
    return;
  return `Command failed with ${n.code}: ${e.command}
${n.message}`;
}
var Pn = 3,
  bn = 1e8;
function Qe(e, n) {
  if (e instanceof Uint8Array && n === "utf8-keep-bom")
    return Buffer.from(e.buffer, e.byteOffset, e.byteLength).toString("utf8");
  let r =
    e instanceof Uint8Array ? Buffer.from(e).toString("latin1") : typeof e === "string" ? e : "";
  return n === "utf8-keep-bom" ? Buffer.from(r, "latin1").toString("utf8") : r;
}
async function et(
  e,
  n,
  {
    abortSignal: r,
    timeout: o = 10 * de * ie,
    preserveOutputOnError: d = !0,
    cwd: u,
    env: c,
    extendEnv: l,
    maxBuffer: f,
    shell: g,
    stdin: m,
    input: p,
    stdout: x,
    stderr: y,
    stripFinalNewline: C,
    encoding: _,
    allowRepoGitHooks: O,
    gitHooksAlsoLose: rt,
    allowGitTerminalPrompt: ot,
    gitReadsUnpinned: st,
    gitStartsIn: le,
    useToolMemoryCgroup: ut = !0,
    toolCgroupClass: ct = "helper",
    waitForExitAfterKill: lt = !1,
    killOutright: ae = !1,
    leftRunning: j = !1,
    onStdoutData: fe,
    inheritFd: pe,
    bwrapProfileFd: ge,
    withoutControllingTerminal: at = !1,
    sharesConsole: ft = !1,
    tellBeforeKill: Y,
    abortEndsProcessGroup: pt = !1,
  } = { timeout: 10 * de * ie, preserveOutputOnError: !0, maxBuffer: 1e6 },
) {
  if (mR()) return { stdout: "", stderr: YAt, code: 126, error: YAt };
  let G = e,
    me = process.env,
    T = F$e(
      G,
      n,
      c === void 0 ? me : l === !1 ? c : { ...me, ...c },
      c && "GIT_CONFIG_COUNT" in c ? c.GIT_CONFIG_COUNT : s.GIT_CONFIG_COUNT,
      {
        allowRepoGitHooks: O,
        allowGitTerminalPrompt: ot,
        hooksAlsoLose: rt,
        cwd: st ? void 0 : u || ".",
      },
    );
  if (T !== null && hTt(G, T.env)) return { stdout: "", stderr: YXo, code: 127, error: YXo };
  let w = T !== null && le instanceof lV && u !== void 0 ? De(le, u, T.args, T.env) : null;
  if (T !== null && c?.[ssn] !== void 0 && w === null) {
    let a = `${se(e)} was not started: a found repository's git must start outside the repository's folder`;
    return (t(a, { level: "error" }), { stdout: "", stderr: a, code: 1, error: a });
  }
  let gt = w?.args ?? T?.args ?? n,
    mt = w?.cwd ?? u,
    { env: V, extendEnv: _e } = rHn(
      {
        env: w?.env ?? T?.env ?? c,
        ...(w !== null ? { extendEnv: !1 } : l === void 0 ? {} : { extendEnv: l }),
      },
      T !== null && w === null && l !== !1,
    ),
    J = at && E() !== "windows";
  if (J && nm()) {
    let a = `${se(e)} was not started because Claude Code was exiting; try again after it restarts`;
    return { stdout: "", stderr: a, code: 1, error: a };
  }
  let h,
    I,
    he,
    Ee,
    Te,
    K = Y !== void 0 && r !== void 0 ? new AbortController() : void 0,
    X,
    Se = E() === "linux" ? { noChildLeft: !0 } : {},
    k = Se,
    Oe,
    N = _ === "utf8-keep-bom" ? (f ?? bn) : void 0;
  try {
    let a = Pco(G, gt, {
      signal: K?.signal ?? r,
      timeout: o,
      ...(ae && { killSignal: "SIGKILL" }),
      cwd: mt,
      env: V,
      shell: g,
      ...(pe === void 0 && ge === void 0
        ? {
            stdin: m,
            ...(x === void 0 ? {} : { stdout: x }),
            ...(y === void 0 ? {} : { stderr: y }),
          }
        : { stdio: [m, x, y, ...aii(pe, ge)] }),
      ...(N !== void 0
        ? { maxBuffer: Math.min(N * Pn, hn.MAX_STRING_LENGTH) }
        : f === void 0
          ? {}
          : { maxBuffer: f }),
      ...(C === void 0 ? {} : { stripFinalNewline: C }),
      ...(_ !== void 0 && _ !== "utf8" && { encoding: "latin1" }),
      ...(T !== null ? { extendEnv: !1 } : _e === void 0 ? {} : { extendEnv: _e }),
      ...(ut ? eh(ct) : {}),
      ...(J && { detached: !0 }),
      ...(ft && Je() && { windowsHide: !1 }),
      ...(j && {
        timeout: void 0,
        cleanup: !1,
        stdin: "ignore",
        stdout: "ignore",
        stderr: "ignore",
        detached: !1,
      }),
      reject: !1,
    });
    if (
      ((k = a.pid === void 0 ? Se : {}),
      Y !== void 0 && r !== void 0 && K !== void 0 && a.pid !== void 0)
    )
      Ee = xn(a, a.pid, r, Y, K);
    if (((I = J ? a.pid : void 0), I !== void 0)) {
      let S = I;
      if (pt && r !== void 0) Te = Sn(a, S, r);
      let R = () => ce(S),
        P = Ut(R),
        U = bW(R, { alwaysLast: !0 });
      he = () => {
        P(), U();
      };
    }
    if (
      (a.once("error", (S) => {
        Oe = S;
      }),
      (X = p === void 0 ? void 0 : Rn(a)),
      p !== void 0 && a.pid !== void 0)
    )
      a.stdin?.end(p);
    if (fe)
      a.stdout?.on("data", (S) => {
        try {
          fe(S.toString());
        } catch (R) {
          i(R);
        }
      });
    if (j) a.unref();
    if (((h = await (j ? ue(a, o) : a)), h === void 0))
      return {
        stdout: "",
        stderr: "",
        code: 1,
        error: "still running when the wait ended",
        timedOut: !0,
      };
    let B = ae && oe(h);
    if (B) a.kill("SIGKILL");
    if (lt && h.exitCode === void 0 && (r?.aborted === !0 || h.timedOut || B)) await Nn(a, En);
  } catch (a) {
    let { message: B, shortMessage: S, originalMessage: R } = a,
      P = S === void 0 ? B : (R ?? "the spawn threw a value that is not an Error");
    if (ka(a))
      return (
        t(`execFileNoThrow spawn failed: ${b(a)} ${P}`, { level: "error" }),
        { stdout: "", stderr: "", code: 1, ...k }
      );
    else if (oe(a))
      return (
        t(`execFileNoThrow maxBuffer exceeded: ${P}`, { level: "error" }),
        { stdout: "", stderr: "", code: 1, maxBufferExceeded: !0 }
      );
    else {
      let U = process.env,
        v =
          b(a) === "ERR_INVALID_ARG_VALUE"
            ? yn(G, n, u, V, l === !1 && V !== void 0 ? void 0 : U, U)
            : void 0;
      if (v) t(`execFileNoThrow spawn refused: ${v.local}`, { level: "error" });
      let Ae = H(a);
      i(
        Ze(
          v === void 0 && S === void 0 ? Ae : nii(Ae, v?.telemetry ?? P),
          v?.telemetry ?? "execFileNoThrow unexpected rejection",
        ),
      );
    }
    return { stdout: "", stderr: "", code: 1 };
  } finally {
    if ((Ee?.(), Te?.(), he?.(), I !== void 0 && (h === void 0 || h.exitCode === void 0))) ce(I);
  }
  if (X?.truncatedBy !== void 0) {
    let a = `stdin write failed: ${X.truncatedBy}`;
    return (
      t(`execFileNoThrow ${a}`, { level: "error" }), { stdout: "", stderr: "", code: 1, error: a }
    );
  }
  let M = Qe(h.stdout, _),
    D = Qe(h.stderr, _);
  if (N !== void 0 && (M.length > N || D.length > N))
    return d
      ? {
          stdout: M.slice(0, N),
          stderr: D.slice(0, N),
          code: 1,
          error: `Command failed: ${h.command}
maxBuffer exceeded`,
          maxBufferExceeded: !0,
        }
      : { stdout: "", stderr: "", code: 1, maxBufferExceeded: !0 };
  if (!h.failed) return { stdout: M, stderr: D, code: 0, exitCode: 0 };
  let xe = oe(h) ? { maxBufferExceeded: !0 } : {},
    Ne = h.timedOut ? { timedOut: !0 } : {};
  if (!d)
    return {
      stdout: "",
      stderr: "",
      code: h.exitCode ?? 1,
      exitCode: h.exitCode,
      ...xe,
      ...Ne,
      ...k,
    };
  let ye = h.exitCode ?? 1;
  return {
    stdout: M,
    stderr: D,
    code: ye,
    error: In(h, Oe) ?? Cn(h, ye),
    exitCode: h.exitCode,
    ...xe,
    ...Ne,
    ...k,
  };
}
export {
  ues,
  Aco,
  q0n,
  CEd,
  tii,
  fes,
  T$a,
  REd,
  xEd,
  UXo,
  Cco,
  A$a,
  nii,
  PEd,
  lV,
  ssn,
  Y0n,
  Sjt,
  isn,
  xz,
  X0n,
  Rco,
  OEd,
  C$a,
  R$a,
  x$a,
  pes,
  BXo,
  oii,
  wjt,
  rii,
  P$a,
  F$e,
  IEd,
  jXo,
  dIe,
  sii,
  iii,
  cIe,
  MEd,
  Xye,
  d6,
  kE,
  a1,
  mes,
  bjt,
  asn,
  VKe,
  WXo,
  J0n,
  DEd,
  LEd,
  hXe,
  xco,
  Q0n,
  HEd,
  aii,
  hes,
  ges,
  pTt,
  At,
  dt,
};
