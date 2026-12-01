// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { gA } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ne, Sl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { L6 } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { lm } from "/$bunfs/root/chunk-tn1s37v6.js";
import { A, b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { eh } from "/$bunfs/root/chunk-fpen4vnx.js";
import { BXo, cIe } from "/$bunfs/root/chunk-abt44fpx.js";
import { Qnt, VYt, fkn, DUl, x0r, jyt } from "/$bunfs/root/chunk-zn2zny2j.js";
import { svr } from "/$bunfs/root/chunk-vzpqv27g.js";
import { fa } from "/$bunfs/root/chunk-86xpxr4f.js";
import { W1t } from "/$bunfs/root/chunk-z48wzrc7.js";
import { RKe } from "/$bunfs/root/chunk-yaek9xww.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function aht(e, t) {
  return Object.assign(e, { ownWords: t });
}
function iVn(e) {
  return e instanceof Error && "ownWords" in e && typeof e.ownWords === "string" ? e.ownWords : "";
}
import { spawn as xt } from "child_process";
import { randomUUID as lt } from "crypto";
import {
  lstat as Wt,
  mkdir as Vt,
  readdir as Bt,
  realpath as Ve,
  rename as Yt,
  unlink as Be,
  writeFile as Ze,
} from "fs/promises";
import {
  basename as Ce,
  dirname as ae,
  join as k,
  parse as jt,
  relative as et,
  resolve as ce,
  sep as _e,
} from "path";
var Pe = 50;
function Abl(e, t) {
  return {
    certificateFile: Je(e, "GIT_SSL_CAINFO", t),
    skipVerification: Je(e, "GIT_SSL_NO_VERIFY", t),
  };
}
function Je(e, t, n) {
  let r = [];
  for (let [o, i] of Object.entries(e)) {
    if (i === void 0) continue;
    if (o === t) r.unshift({ name: o, value: i });
    else if (n && o.toUpperCase() === t) r.push({ name: o, value: i });
  }
  return r;
}
function sVn(e) {
  return e.flatMap(([t, n]) => ["-c", `${t}=${n}`]);
}
var ke = { envOverrides: {}, commandScopeEntries: [], fileSeedLines: "" };
function LRo(e) {
  let t = e.operator.certificateFile.length > 0,
    n =
      e.operator.skipVerification.length > 0 ||
      (e.role === "child" && e.serverSetsSkipVerification);
  if (!e.routing)
    return {
      ...ke,
      decision: {
        role: e.role,
        certificateFile: t ? "left_no_routing" : "left_unset",
        skipVerification: n ? "left" : "unset",
        mountEntries: !1,
        mountVerificationPinned: !1,
      },
    };
  switch (e.role) {
    case "prep":
    case "resume":
    case "outcome":
      return Ft(e, t, n);
    case "child":
      return Ht(e, e.routing, n);
    case "hook":
      return It(e, e.routing, t, n);
  }
}
function It(e, t, n, r) {
  let o = n ? "left_operators_hook" : "left_unset";
  if (!e.reachesGitMount)
    return {
      ...ke,
      decision: {
        role: "hook",
        certificateFile: o,
        skipVerification: r ? "left" : "unset",
        mountEntries: !1,
        mountVerificationPinned: !1,
      },
    };
  let i = URL.canParse(t.mountBaseUrl) ? Xe(t) : [],
    a = qe(i, []),
    d = r && i.length > 0;
  return {
    ...ke,
    envOverrides: r ? pe(e.operator.skipVerification) : {},
    commandScopeEntries: d ? [["http.sslVerify", "false"], ...a] : a,
    decision: {
      role: "hook",
      certificateFile: o,
      skipVerification: !r ? "unset" : d ? "moved" : "pinned_off",
      mountEntries: !1,
      mountVerificationPinned: i.length > 0,
    },
  };
}
function Nt(e, t) {
  return ["", `${new URL(e).origin}.`, `${e}.`].map((r) => [`http.${r}sslCAInfo`, t]);
}
function pe(e) {
  let t = {};
  for (let { name: n } of e) t[n] = void 0;
  return t;
}
function Ft(e, t, n) {
  if (!e.target.mountRouted)
    return {
      ...ke,
      decision: {
        role: e.role,
        certificateFile: t ? "left_direct_target" : "left_unset",
        skipVerification: n ? "left" : "unset",
        mountEntries: !1,
        mountVerificationPinned: !1,
      },
    };
  let r = pe(e.operator.skipVerification),
    o = n ? "pinned_off" : "unset";
  if (!t)
    return {
      envOverrides: r,
      commandScopeEntries: [],
      fileSeedLines: "",
      decision: {
        role: e.role,
        certificateFile: "left_unset",
        skipVerification: o,
        mountEntries: !1,
        mountVerificationPinned: !1,
      },
    };
  if (e.trustBundle.status !== "built" || !URL.canParse(e.target.url))
    return {
      envOverrides: r,
      commandScopeEntries: [],
      fileSeedLines: "",
      decision: {
        role: e.role,
        certificateFile:
          e.trustBundle.status !== "built" ? "left_no_trust_bundle" : "left_unparseable_target",
        skipVerification: o,
        mountEntries: !1,
        mountVerificationPinned: !1,
      },
    };
  return {
    envOverrides: { ...pe(e.operator.certificateFile), ...r },
    commandScopeEntries: Nt(e.target.url, e.trustBundle.path),
    fileSeedLines: "",
    decision: {
      role: e.role,
      certificateFile: "moved",
      skipVerification: o,
      mountEntries: !0,
      mountVerificationPinned: !1,
    },
  };
}
function Mt(e) {
  let n = (e.serverCertificateFile ?? e.operator.certificateFile[0]?.value)?.trim();
  if (!n || /[\n\r\0]/.test(n)) return;
  return n;
}
function Ae(e) {
  return `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}
function Xe(e) {
  let t = new Set();
  for (let n of [e.mountBaseUrl, e.pushBaseUrl])
    if (n && URL.canParse(n)) {
      for (let r of [new URL(n).origin, n]) if (!r.includes("=")) t.add(r);
    }
  return [...t];
}
function qe(e, t) {
  return [...e, ...t.map((n) => `https://${n}/`)].map((n) => [`http.${n}.sslVerify`, "true"]);
}
function Ut(e) {
  return e
    .map(([t, n]) => {
      let r = t.slice(5, t.length - 10);
      return `[http ${Ae(r)}]
	sslVerify = ${n}
`;
    })
    .join("");
}
function Ht(e, t, n) {
  let r = e.serverCertificateFile !== void 0 || e.operator.certificateFile.length > 0,
    o = Mt(e),
    i = !r
      ? "left_unset"
      : !e.gitConfigArm
        ? "left_git_config_arm_off"
        : o === void 0
          ? "left_unusable_value"
          : !e.gitReadsEnvironmentConfig
            ? "left_old_git"
            : "moved",
    a = Xe(t),
    d = !n
      ? "unset"
      : e.gitConfigArm && e.gitReadsEnvironmentConfig && a.length > 0
        ? "moved"
        : "left",
    u = [],
    l = "",
    f = {};
  if (i === "moved" && o !== void 0) {
    if (
      (u.push(["http.sslCAInfo", o]),
      (l += `
[http]
	sslCAInfo = ${Ae(o)}
`),
      e.trustBundle.status === "built")
    )
      for (let S of a)
        u.push([`http.${S}.sslCAInfo`, e.trustBundle.path]),
          (l += `[http ${Ae(S)}]
	sslCAInfo = ${Ae(e.trustBundle.path)}
`);
    f = { GIT_SSL_CAINFO: void 0, ...pe(e.operator.certificateFile) };
  }
  if (d === "moved")
    u.push(["http.sslVerify", "false"]),
      (l += `${
        l === ""
          ? `
`
          : ""
      }[http]
	sslVerify = false
`),
      (f = { ...f, GIT_SSL_NO_VERIFY: void 0, ...pe(e.operator.skipVerification) });
  let g = qe(a, e.gitConfigArm ? t.governedHosts : []);
  if ((u.push(...g), g.length > 0))
    l += `${
      l === ""
        ? `
`
        : ""
    }${Ut(g)}`;
  return {
    envOverrides: f,
    commandScopeEntries: u,
    fileSeedLines: l,
    decision: {
      role: "child",
      certificateFile: i,
      skipVerification: d,
      mountEntries: i === "moved" && e.trustBundle.status === "built" && a.length > 0,
      mountVerificationPinned: a.length > 0,
    },
  };
}
var evr = "+refs/heads/*:refs/remotes/origin/*";
function OAs(e) {
  return e.upstreamUrl;
}
function ut(e) {
  if (e) return [];
  let { depth: t } = Me();
  return t === void 0 ? [] : ["--depth", String(t)];
}
function Me() {
  let e = s.CLAUDE_RUNNER_FETCH_DEPTH;
  if (e === void 0) return { depth: Pe, invalid: void 0 };
  if (e === "full" || e === "0") return { depth: void 0, invalid: void 0 };
  let t = Number(e);
  if (Number.isInteger(t) && t > 0) return { depth: t, invalid: void 0 };
  return { depth: Pe, invalid: e };
}
var ft = 120000,
  Ue = 600000,
  tt = 300000;
var Kt = 300000,
  be = 1800000;
function gt() {
  return be;
}
function pt() {
  let e = s.CLAUDE_RUNNER_FETCH_SERVER_PROGRESS_CAP_MS;
  if (e === void 0) return { capMs: Ue, invalid: void 0, clamped: void 0 };
  if (e === "0" || e.toLowerCase() === "off") return { capMs: 0, invalid: void 0, clamped: void 0 };
  let t = Number(e);
  if (Number.isInteger(t) && t > 0) {
    let n = Math.min(Math.max(t, ft), be);
    return { capMs: n, invalid: void 0, clamped: n === t ? void 0 : e };
  }
  return { capMs: Ue, invalid: e, clamped: void 0 };
}
function zt() {
  return Math.round((pt().capMs * gt()) / be);
}
var Ie = 5000,
  ht =
    /^(Counting objects|Compressing objects|Receiving objects|Resolving deltas|Updating files|Checking out files|Filtering content):\s+(\d+)%(?:\s+\((\d+)\/(\d+)\))?(?:, ([\d.]+) (KiB|MiB|GiB))?/,
  mt = /^(Enumerating objects): (\d{1,15})\b/,
  Jt = /^[\d:.]+ \S+ +packet: +sideband< \\1$/,
  Xt = "Receiving objects",
  qt = { KiB: 1024, MiB: 1048576, GiB: 1073741824 },
  Zt = 5000,
  Qt = 500,
  tvr = 600000,
  en = new Set(["worktree"]);
function tn(e, t = !1) {
  let n,
    r,
    o,
    i = 0,
    a,
    d = e.split(/\r|\n/);
  if (t) d = d.slice(1);
  for (let u of d) {
    if (u.length === 0) continue;
    let l = u.startsWith("remote: ");
    if (l) i++;
    else if (Jt.test(u)) a = !0;
    let f = l ? u.slice(8) : u,
      g = ht.exec(f);
    if (g === null) {
      if (l) {
        let _ = mt.exec(f);
        if (_ !== null) {
          let D = Number(_[2]);
          o = { sideband: l, label: L(_, 1), pct: 0, done: D, raw: `remote: ${_[1]}: ${D}` };
        }
      }
      continue;
    }
    let S = L(g, 1),
      v = L(g, 2),
      [, , , E, P, p, O] = g,
      T = {
        sideband: l,
        label: S,
        pct: Math.min(100, Number(v)),
        done: E !== void 0 ? Number(E) : void 0,
        total: P !== void 0 ? Number(P) : void 0,
        bytes: p !== void 0 && O !== void 0 ? Math.round(Number(p) * qt[O]) : void 0,
        raw: `${l ? "remote: " : ""}${S}: ${v}%${E !== void 0 ? ` (${E}/${P})` : ""}`,
      };
    if (((n = T), l)) o = T;
    else r = T;
  }
  return { display: n, client: r, server: o, remoteLines: i, keepAlive: a };
}
var nn = 1000;
function rn(e, t, n) {
  if (e.active) return;
  if (t.display?.sideband) {
    e.active = !0;
    return;
  }
  if (t.remoteLines === 0) return;
  if (e.firstRemoteLineAt === void 0) e.firstRemoteLineAt = n;
  else if (n - e.firstRemoteLineAt >= nn) e.active = !0;
}
function on(e, t) {
  if (e === void 0) return !0;
  if (t.label !== e.label) return !0;
  if (t.done !== void 0 && e.done !== void 0)
    return t.done > e.done || (t.bytes ?? 0) > (e.bytes ?? 0);
  return t.pct > e.pct;
}
function sn(e, t, n) {
  if (e === void 0 || n.label !== e.label) return !t.has(n.label);
  if (n.done !== void 0 && e.done !== void 0) return n.done > e.done;
  if ((n.done === void 0) !== (e.done === void 0)) return !1;
  return n.pct > e.pct;
}
function an(e) {
  return e.label === "Resolving deltas" && e.pct === 100;
}
function cn(e) {
  let t = e.startsWith("remote: "),
    n = t ? e.slice(8) : e;
  return ht.test(n) || (t && mt.test(n));
}
var Ee = 2000;
function ln(e, t, n, r) {
  let o = t ? e.replace(/^[^\r\n]*[\r\n]?/, "") : e,
    i = NAs(o, n, r)
      .split(/\r|\n/)
      .filter((d) => d.length > 0 && !cn(d))
      .join(`
`),
    a = Dt(i);
  return $t.test(a) ? a.slice(0, Ee) : a.slice(-Ee);
}
var Q = 1e4,
  un = 30000,
  He = 3,
  fn = 6,
  he = 5,
  nt = 300,
  rt = 150,
  xe = 2,
  me = 3,
  gn = 1000,
  pn = 15;
function hn() {
  return Boolean(Nr.CLAUDE_RUNNER_FAIL_FAST_FETCH);
}
function mn() {
  return Boolean(Nr.CLAUDE_RUNNER_STALL_GIVEUP);
}
function _n(e) {
  return e
    .split(`
`)
    .some((t) => {
      let n = t.indexOf("Operation too slow");
      if (n === -1) return !1;
      let r = t.slice(0, n);
      return !/\bremote(?: error)?: /.test(r) && /curl 28\b|unable to access '[^']*': $/.test(r);
    });
}
function En() {
  return Boolean(Nr.CCR_DELTA_RESET);
}
var _t = ["couldn't find remote ref"];
function HRo(e) {
  let t = e.toLowerCase();
  return _t.some((n) => t.includes(n));
}
var bn = new RegExp(_t[0].replaceAll("i", "[i\\u0130]"), "gi");
function NRo(e) {
  return e.replace(bn, (t) => `could not${t.slice(8)}`);
}
class ugn extends A {
  constructor(e) {
    super(
      `git fetch failed (permanent): ${e}`,
      "git fetch failed (permanent): ref not found on the remote",
    );
    this.name = "FetchRefNotFoundError";
  }
}
var Ne = new Set();
class nvr extends A {
  constructor(e) {
    super(e, "a left-over checkout of another clone could not be moved aside");
    this.name = "CheckoutNotMovedError";
  }
}
var Cbl = {
    refused_by_git_wrapper: "a wrapper installed as git exited with 75",
    http_429: "the host answered HTTP 429",
  },
  wn = /^fatal: unable to access '.*': the requested url returned error: 429$/;
function Ye(e, t, n) {
  if (/^git \S+ failed \(watchdog:/.test(e)) return;
  if (t === RKe) return "refused_by_git_wrapper";
  if (!/^https?:/i.test(n)) return;
  let r = e.replace(/^git \S+ failed: /, "");
  if (r.length >= Ee) return;
  let o = r
    .toLowerCase()
    .split(/\r|\n/)
    .map((i) => i.trim())
    .filter((i) => i !== "" && !i.startsWith("remote:"));
  return o.length > 0 && o.every((i) => wn.test(i)) ? "http_429" : void 0;
}
class IAs extends A {
  throttle;
  constructor(e, t) {
    super(e, "git fetch failed: throttled on its last attempt");
    (this.name = "FetchThrottledError"), (this.throttle = t);
  }
}
var Hee = [
    "-c",
    `core.hooksPath=${BXo()}`,
    "-c",
    "core.fsmonitor=",
    "-c",
    "core.askPass=",
    "-c",
    "gc.auto=0",
    "-c",
    "maintenance.auto=false",
  ],
  Tet = {
    SELF_HOSTED_RUNNER_POOL_SECRET: void 0,
    SELF_HOSTED_RUNNER_ENVIRONMENT_SECRET: void 0,
    GIT_ALLOW_PROTOCOL: "https:http:ssh",
  },
  Y4e = {
    GIT_NO_LAZY_FETCH: "1",
    GIT_ALLOW_PROTOCOL: "none",
    GIT_SSH_COMMAND: "false",
    GIT_NO_REPLACE_OBJECTS: "1",
    GIT_TERMINAL_PROMPT: "0",
    CLAUDE_CODE_SESSION_ACCESS_TOKEN: void 0,
  },
  eBi = ["-c", "alias.remote-none=", "-c", "fetch.bundleURI="];
async function Rbl(e) {
  let {
      baseDir: t,
      sources: n,
      repositoryPath: r,
      outcomes: o,
      skipValidation: i,
      alwaysFetch: a,
      skipReset: d,
      initWithoutTemplate: u,
      onDebug: l,
      onPhase: f,
      onProgress: g,
      signal: S,
    } = e,
    v = Bn(o ?? []);
  for (let E of n) {
    if (!aVn(E.type)) {
      l(`[byoc:git] Skipping unsupported source type: ${E.type}`);
      continue;
    }
    await Tn({
      baseDir: t,
      source: E,
      repositoryPath: r,
      targetBranch: v.get(E.repo),
      skipValidation: i ?? !1,
      alwaysFetch: a ?? !1,
      skipReset: d ?? !0,
      initWithoutTemplate: u ?? !1,
      onDebug: l,
      onPhase: f,
      onProgress: g,
      signal: S,
    });
  }
}
function aVn(e) {
  return e === "github" || e === "github-ssh" || e === "test-file";
}
async function Tn(e) {
  let t = Date.now();
  try {
    let { repoExisted: n } = await yn(e);
    c("byoc_git_prepare_repo", { repo_existed: n, duration_ms: Date.now() - t });
  } catch (n) {
    throw (m("byoc_git_prepare_repo", "error", { duration_ms: Date.now() - t }), n);
  }
}
async function yn(e) {
  let {
      baseDir: t,
      source: n,
      repositoryPath: r,
      targetBranch: o,
      skipValidation: i,
      alwaysFetch: a,
      skipReset: d,
      initWithoutTemplate: u,
      onDebug: l,
      onPhase: f,
      onProgress: g,
      signal: S,
    } = e,
    v = kt(n),
    E = n.getAuthToken ? v : LAs(v, n.token),
    P = r ?? fgn(t, n);
  if (!P) throw Error(`Could not determine repository directory for: ${n.repo}`);
  if (n.ref && !gA(n.ref)) throw Error(`Invalid ref: ${n.ref}`);
  if (o && !gA(o)) throw Error(`Invalid target branch: ${o}`);
  let p = Date.now();
  l(
    `[byoc:git] Preparing ${n.repo} at ${P} (ref=${n.ref ?? "HEAD"}, auth=${n.getAuthToken ? "git-proxy" : E !== v})`,
  );
  let { invalid: O } = Me();
  if (O !== void 0)
    l(
      `[byoc:git] Ignoring CLAUDE_RUNNER_FETCH_DEPTH='${O}' \u2014 expected 'full', '0', or a positive integer; using default ${Pe}`,
    );
  let T = pt();
  if (T.invalid !== void 0)
    l(
      `[byoc:git] Ignoring CLAUDE_RUNNER_FETCH_SERVER_PROGRESS_CAP_MS='${T.invalid}' \u2014 expected a positive integer (milliseconds), '0' or 'off'; using default ${Ue}`,
    );
  else if (T.clamped !== void 0)
    l(
      `[byoc:git] CLAUDE_RUNNER_FETCH_SERVER_PROGRESS_CAP_MS='${T.clamped}' is ${T.capMs === be ? "above the thirty-minute ceiling" : "below the two-minute floor"}; using ${T.capMs} ms`,
    );
  let _ = {
      repoPath: P,
      gitURL: v,
      authURL: E,
      originURL: OAs(n) ?? E,
      token: n.token,
      getAuthToken: n.getAuthToken,
      governedMount: n.governedMount,
      gitEnvironment: n.gitEnvironment,
      sanitized: n.sanitized,
      initWithoutTemplate: u,
      onDebug: l,
      onPhase: f,
      onProgress: g,
      signal: S,
    },
    D = void 0;
  if (n.staleGitLocks) await dt(_);
  else if (n.staleGitDirLocks) await dt(_, !0);
  if (!i) await We(_, "validateAccess", () => Et(_, n.repo, n.skippedIfThrottled === !0));
  let w = await We(_, "ensureRepository", () => Gn(_, t, D !== void 0, !1)),
    I = await n.claim?.();
  if (a) {
    if (
      (await Fe(_, n.ref, d, w, D).catch(async (h) => {
        if (h instanceof ugn) await I?.();
        throw h;
      }),
      _.isEmpty)
    )
      n.onEmpty?.();
    else if (!w) {
      let { depth: h } = Me();
      if (h !== void 0) n.onShallow?.(h);
    }
  } else if (w && !n.ref) l("[byoc:git] Using prefetched repo as-is (no ref requested)");
  else if (w && n.ref) {
    if (o && (await vt(_, o)))
      return (
        l(`[byoc:git] Task branch ${o} exists on remote, fetching it`),
        await St(_, o, w),
        l(`[byoc:git] Ready: ${n.repo} (${Date.now() - p}ms)`),
        { repoExisted: w }
      );
    if (await Fn(_, n.ref))
      l(`[byoc:git] Ref ${n.ref} resolves locally, skipping fetch`),
        await dv(_, _.repoPath, ["checkout", "--progress", "--force", n.ref]);
    else await Fe(_, n.ref, !1, w);
  } else await Fe(_, n.ref, !1, w);
  if (o) await Nn(_, o, w);
  return (l(`[byoc:git] Ready: ${n.repo} (${Date.now() - p}ms)`), { repoExisted: w });
}
function se(e, t, n, r) {
  e.onDebug(`[byoc:git] phase ${t} ${n}ms${r ? " " + y(r) : ""}`);
  try {
    e.onPhase?.(t, n, r);
  } catch (o) {
    e.onDebug(`[byoc:git] onPhase callback threw: ${C(o)}`);
  }
}
async function We(e, t, n, r) {
  let o = Date.now(),
    i = await n();
  return (se(e, t, Date.now() - o, r), i);
}
var xbl = {
    repo_not_found_or_no_permission: "repository not found or no permission",
    no_credentials: "no credentials for the repository's git host",
    authentication_failed: "authentication failed",
    blocked_by_git_proxy: "blocked by the git proxy",
  },
  Rn = [
    [/^fatal: repository '.*' not found$/, "repo_not_found_or_no_permission"],
    [
      /^fatal: unable to access '.*': the requested url returned error: 404$/,
      "repo_not_found_or_no_permission",
    ],
    [/^error: repository not found\.?$/, "repo_not_found_or_no_permission"],
    [/^fatal: could not read (username|password) for /, "no_credentials"],
    [/^fatal: authentication failed for /, "authentication_failed"],
    [
      /^fatal: unable to access '.*': the requested url returned error: 401$/,
      "authentication_failed",
    ],
    [/^\S+@\S+: permission denied \(publickey(,[a-z0-9,-]+)?\)\.?$/, "authentication_failed"],
  ],
  Sn = /^fatal: unable to access '.*': the requested url returned error: (?!40[14]$)\d+$/;
function vn(e, t) {
  if (/^git \S+ failed \(watchdog:/.test(e)) return;
  let n = e.replace(/^git \S+ failed: /, "");
  if (n.length >= Ee) return;
  let r = n
    .toLowerCase()
    .split(`
`)
    .map((o) => o.trim());
  if (t)
    return r.some((o) => o.startsWith("remote: access denied by the git proxy"))
      ? "blocked_by_git_proxy"
      : void 0;
  if (r.some((o) => Sn.test(o))) return;
  for (let [o, i] of Rn) if (r.some((a) => o.test(a))) return i;
  return;
}
class lVn extends A {
  denial;
  throttle;
  throughAgentProxy;
  repository;
  constructor(e, t, n) {
    let r = `Repository access validation failed after ${He} attempts: `;
    super(r + C(e), "Repository access validation failed");
    aht(this, r + iVn(e)),
      (this.name = "RepositoryAccessError"),
      (this.throughAgentProxy = n.throughAgentProxy);
    let o = URL.canParse(n.gitURL) ? new URL(n.gitURL) : void 0;
    (this.repository = {
      repo: n.repo,
      address:
        o !== void 0 && (o.protocol === "https:" || o.protocol === "http:") && o.hostname !== ""
          ? { scheme: o.protocol.slice(0, -1), host: o.hostname, port: o.port || void 0 }
          : void 0,
    }),
      (this.denial = vn(C(e), t)),
      (this.throttle = this.denial === void 0 ? Ye(C(e), n.lastAttemptExitCode, n.gitURL) : void 0);
  }
}
async function Et(e, t, n, r = ["--heads", e.authURL, "HEAD"]) {
  let o = 2000 + Math.random() * 2000,
    i,
    a = {};
  for (let d = 0; d < He; d++) {
    if (d > 0) {
      let u = n && Ye(C(i), a.exitCode, e.gitURL) !== void 0,
        l = o * (1 << (d - 1)) * (u ? fn : 1);
      e.onDebug(`[byoc:git] Validation retry ${d + 1}/${He}, backing off ${Math.round(l)}ms`),
        await G(l, e.signal, { throwOnAbort: !0 });
    }
    a = {};
    try {
      let u = await dv(e, "", ["ls-remote", ...r], void 0, void 0, a);
      if (d > 0) e.onDebug(`[byoc:git] Validation succeeded on attempt ${d + 1}`);
      return u;
    } catch (u) {
      i = u;
    }
  }
  throw new lVn(i, e.getAuthToken !== void 0, {
    repo: t,
    gitURL: e.gitURL,
    lastAttemptExitCode: a.exitCode,
    throughAgentProxy: e.gitEnvironment?.throughStandaloneAgentProxy === !0,
  });
}
function Pn(e) {
  let t = e.trim().match(/^(url\.(https?:\/\/[^\s@]+)\.pushinsteadof) (\S+)$/i);
  if (!t) return;
  let n = L(t, 2),
    r = L(t, 3),
    o = t[1],
    i = r.match(/^https?:\/\/([^/@\s]+\/[^/\s]+\/[^/\s]+)$/i)?.[1],
    a;
  try {
    a = new URL(n).pathname;
  } catch {
    return;
  }
  if (i === void 0 || !a.endsWith(`/${i}`)) return;
  return o;
}
var bt = "CLAUDE_CODE_SESSION_ACCESS_TOKEN",
  An = `!f() { if test "$1" = get; then printf 'username=x-access-token\\npassword=%s\\n' "$CLAUDE_CODE_SESSION_ACCESS_TOKEN"; fi; }; f`;
function kn(e) {
  let t = e.trim().match(/^(credential\.(https?:\/\/[^\s@]+)\.helper) (.+)$/i);
  if (!t) return;
  let n = L(t, 1),
    r = L(t, 2),
    o = t[3];
  return o === rvr(bt) || o === An ? { key: n, base: r.replace(/\/+$/, "") } : void 0;
}
function Cn(e, t) {
  let n = e.trim().match(/^(url\.(https?:\/\/[^\s@]+)\.insteadof) (\S+)$/i);
  if (!n) return;
  let r = L(n, 3),
    [, o, i] = n,
    a = r.replace(/\.git$/i, "").match(/^https?:\/\/([^/@\s]+\/[^/\s]+\/[^/\s]+)$/i)?.[1];
  if (a === void 0) return;
  return t.some((d) => i === `${d}/${a}`) ? o : void 0;
}
async function Gn(e, t, n, r) {
  let o = {};
  if (
    e.originURL === e.authURL
      ? await dv(
          e,
          e.repoPath,
          ["--git-dir", k(e.repoPath, ".git"), "remote", "set-url", "origin", e.authURL],
          void 0,
          void 0,
          o,
        ).then(
          () => !0,
          () => !1,
        )
      : await Dn(e)
  ) {
    await dv(e, e.repoPath, [
      "--git-dir",
      k(e.repoPath, ".git"),
      "config",
      "--unset-all",
      "remote.origin.pushurl",
    ]).catch(() => {});
    let a = await dv(e, e.repoPath, [
      "--git-dir",
      k(e.repoPath, ".git"),
      "config",
      "--local",
      "--get-regexp",
      "^url\\..*\\.pushinsteadof$",
    ]).catch(() => "");
    for (let f of a.split(`
`)) {
      let g = Pn(f);
      if (g === void 0) continue;
      await dv(e, e.repoPath, [
        "--git-dir",
        k(e.repoPath, ".git"),
        "config",
        "--local",
        "--unset-all",
        g,
      ]).catch(() => {}),
        e.onDebug(
          `[byoc:git] Dropped a stale git-mount push rewrite (${de(g)}) from ${e.repoPath}`,
        );
    }
    let d = await dv(e, e.repoPath, [
        "--git-dir",
        k(e.repoPath, ".git"),
        "config",
        "--local",
        "--get-regexp",
        "^credential\\..*\\.helper$",
      ]).catch(() => ""),
      u = new Set(),
      l = [];
    for (let f of d.split(`
`)) {
      let g = kn(f);
      if (g !== void 0 && !u.has(g.key)) u.add(g.key), l.push(g.base);
    }
    if (l.length > 0) {
      let f = await dv(e, e.repoPath, [
          "--git-dir",
          k(e.repoPath, ".git"),
          "config",
          "--local",
          "--get-regexp",
          "^url\\..*\\.insteadof$",
        ]).catch(() => ""),
        g = new Set();
      for (let S of f.split(`
`)) {
        let v = Cn(S, l);
        if (v === void 0 || g.has(v)) continue;
        g.add(v),
          await dv(e, e.repoPath, [
            "--git-dir",
            k(e.repoPath, ".git"),
            "config",
            "--local",
            "--unset-all",
            v,
          ]).catch(() => {}),
          e.onDebug(
            `[byoc:git] Dropped a stale git-mount fetch rewrite (${de(v)}) from ${e.repoPath}`,
          );
      }
    }
    for (let f of u)
      await dv(e, e.repoPath, [
        "--git-dir",
        k(e.repoPath, ".git"),
        "config",
        "--local",
        "--unset-all",
        f,
      ]).catch(() => {}),
        e.onDebug(
          `[byoc:git] Dropped a stale git-mount credential helper (${de(f)}) from ${e.repoPath}`,
        );
    if (!r) await at(e);
    return (e.onDebug(`[byoc:git] Prefetched repo found at ${e.repoPath}`), !0);
  }
  return (
    e.onDebug(`[byoc:git] No prefetched repo, fresh init at ${e.repoPath}`),
    await fa(Vt(t, { recursive: !0 }), Q, `[runner:stuck] mkdir ${t} (check NFS/CSI mount health)`),
    await dv(e, "", ["init", ...(e.initWithoutTemplate ? ["--template="] : []), e.repoPath]),
    await dv(e, e.repoPath, ["config", "gc.auto", "0"]).catch(() => {}),
    await dv(e, e.repoPath, ["remote", "add", "origin", e.originURL]).catch(() =>
      dv(e, e.repoPath, ["remote", "set-url", "origin", e.originURL]),
    ),
    await at(e),
    !1
  );
}
var ot = 7,
  On = 100,
  wt = {
    GIT_CONFIG_NOSYSTEM: "1",
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_CONFIG_COUNT: "0",
    GIT_CONFIG_PARAMETERS: "",
  },
  dVn = { GIT_CONFIG_GLOBAL: "/dev/null", HOME: BXo(), XDG_CONFIG_HOME: BXo() },
  $n = { ...wt, ...dVn };
async function it(e, t, n, r) {
  return dv(e, t, [...n, "rev-parse", "--git-dir"]).then(
    () => !1,
    (o) => r.test(C(o)),
  );
}
async function st(e, t, n, r, o) {
  let i = {};
  return dv(
    e,
    o ?? "",
    [...(o === void 0 ? ["--git-dir", t] : []), "config", ...n],
    r,
    void 0,
    i,
  ).catch((a) => {
    if (i.exitCode === 1) return;
    if (e.signal?.aborted) throw a;
    throw new A(
      `Could not read remote.origin.url from ${t}/config (${C(a)}). The clone was left as it is: repair that file, or remove the clone when no session is using it; the next session will clone it again.`,
      "Could not read remote.origin.url of the repository's clone",
    );
  });
}
async function Dn(e) {
  let t = k(e.repoPath, ".git"),
    { root: n } = jt(ce(t)),
    r =
      (await it(
        e,
        "",
        ["--git-dir", t],
        /^git rev-parse failed: fatal: not a git repository: '/i,
      )) && (await it(e, n, [], /^git rev-parse failed: fatal: not a git repository \(or any /i)),
    o = await st(e, t, ["--get-all", "remote.origin.url"], void 0, r ? n : void 0);
  if (o === void 0) {
    let a = st(e, t, ["--get-regexp", "^remote\\.origin\\."], wt);
    if (
      await a.then(
        (f) => f === void 0,
        (f) => {
          if (!r || e.signal?.aborted) throw f;
          return !1;
        },
      )
    )
      return !1;
    let u = {};
    if (
      !(await dv(
        e,
        "",
        ["--git-dir", t, "config", "--get-regexp", "^remote\\.origin\\."],
        $n,
        void 0,
        u,
      ).then(
        () => !0,
        (f) => {
          if (e.signal?.aborted) throw f;
          return u.exitCode !== 1 || u.wroteStderr !== !1;
        },
      ))
    )
      return !1;
    await a;
  }
  let i = (o ?? "")
    .split(`
`)
    .filter((a) => a.length > 0);
  if (i.length === 1 && i[0] === e.originURL) return !0;
  for (let a = 1; ; a++) {
    let d = await dv(e, e.repoPath, [
      "--git-dir",
      t,
      "config",
      "--replace-all",
      "remote.origin.url",
      e.originURL,
    ]).then(
      () => {
        return;
      },
      (u) => u ?? Error("git config failed"),
    );
    if (d === void 0)
      return (
        e.onDebug(
          `[byoc:git] remote.origin.url in ${e.repoPath} did not hold the upstream address; corrected`,
        ),
        !0
      );
    if (e.signal?.aborted) throw d;
    if (a === ot)
      throw new A(
        `Could not correct remote.origin.url in ${t}/config after ${ot} tries over about six seconds (${C(d)}). The clone was left as it is; if that error says "could not lock config file" and "File exists", and no git is running there, remove ${t}/config.lock.`,
        "Could not write remote.origin.url of the repository's clone",
      );
    await G(On * 2 ** (a - 1), e.signal, { throwOnAbort: !0 });
  }
}
async function at(e) {
  if (e.originURL !== e.authURL) {
    let t = (
      await dv(e, e.repoPath, [
        "--git-dir",
        k(e.repoPath, ".git"),
        "config",
        "--get-all",
        "remote.origin.fetch",
      ]).catch(() => "")
    )
      .split(`
`)
      .filter((n) => /^\+?refs\/heads\//.test(n));
    if (t.length > 0 && t.every((n) => n === evr)) return;
  }
  await dv(e, e.repoPath, [
    "--git-dir",
    k(e.repoPath, ".git"),
    "config",
    "--replace-all",
    "remote.origin.fetch",
    evr,
    "^\\+?refs/heads/",
  ]).catch((t) => e.onDebug(`[byoc:git] Could not normalize remote.origin.fetch: ${C(t)}`));
}
function Tt(e) {
  if (e.originURL === e.authURL) return { configArgs: [], remote: "origin" };
  let t = `claude-runner-prep-${lt()}`,
    n = At();
  return {
    configArgs: [
      "-c",
      `remote.${t}.url=${e.authURL}`,
      "-c",
      `remote.${t}.fetch=${evr}`,
      ...(n ? ["-c", `remote.${t}.proxy=${n}`] : []),
    ],
    remote: t,
  };
}
async function yt(e, t, n, r) {
  let o = [],
    i,
    a = new AbortController();
  try {
    return await In(e, n, r, t && hn(), Rt, i);
  } finally {
    if ((a.abort(), i !== void 0)) await Be(i).catch(() => {});
  }
}
async function Fe(e, t, n, r, o) {
  let i = t || "HEAD",
    a = () => {
      let E = Tt(e);
      return [...E.configArgs, "fetch", ...ut(r), "--progress", "--no-tags", ...[], E.remote, i];
    },
    d = !n && En(),
    u = !1,
    l =
      d &&
      !u &&
      (await dv(e, e.repoPath, ["rev-parse", "--verify", "--quiet", "HEAD^{commit}"], {
        ...Y4e,
      }).then(
        () => !0,
        () => !1,
      )),
    f = !1,
    g = await yt(e, r, a, async () => ((f = await Mn(e)), !f));
  if (f) {
    if (
      ((e.isEmpty = !0),
      e.onDebug("[byoc:git] Repository is empty, skipping checkout"),
      e.sanitized)
    ) {
      let E = k(e.repoPath, ".git"),
        P = {};
      await dv(e, e.repoPath, ["--git-dir", E, "read-tree", "HEAD"], { ...Y4e }, un, P).then(
        e.sanitized.onIndexFromHead,
        async (p) => {
          if (
            (e.signal?.throwIfAborted(),
            e.onDebug(`[byoc:git] Could not read HEAD into the index: ${C(p)}`),
            typeof P.exitCode !== "number" || P.exitCode > 128)
          )
            await Be(k(E, "index.lock")).catch(() => {});
        },
      );
    }
    return;
  }
  if (!g) throw Error(`git fetch failed for ${e.gitURL}`);
  if (
    (await dv(e, e.repoPath, ["update-ref", "refs/remotes/origin/HEAD", "FETCH_HEAD^{commit}"], {
      ...Y4e,
    }).catch((E) => e.onDebug(`[byoc:git] Could not set origin/HEAD: ${C(E)}`)),
    n)
  ) {
    e.onDebug("[byoc:git] Fetched to FETCH_HEAD, skipping reset-hard (worktree mode)");
    return;
  }
  let S = () =>
      dv(e, e.repoPath, ["update-ref", "--no-deref", "HEAD", "HEAD"], { ...Y4e }).catch(() => {}),
    v = () =>
      dv(e, e.repoPath, [
        "-c",
        "core.checkStat=minimal",
        "-c",
        "core.trustctime=false",
        "reset",
        "--hard",
        "FETCH_HEAD^{commit}",
      ]);
  if (!l) await S();
  await We(
    e,
    "reset",
    async () => {
      if (l)
        try {
          await dv(e, e.repoPath, [
            "-c",
            "core.checkStat=minimal",
            "-c",
            "core.trustctime=false",
            "checkout",
            "-q",
            "--progress",
            "--detach",
            "FETCH_HEAD^{commit}",
          ]);
          return;
        } catch (E) {
          if (e.signal?.aborted) throw E;
          e.onDebug(`[byoc:git] Delta reset failed, falling back to reset --hard: ${C(E)}`),
            await S();
        }
      await v();
    },
    u ? { delta_reset: "withheld" } : void 0,
  );
}
async function dt(e, t = !1) {
  try {
    let n = k(e.repoPath, ".git"),
      r = [n];
    for (let o = r.pop(); o !== void 0; o = r.pop()) {
      e.signal?.throwIfAborted();
      let i = await Bt(o, { withFileTypes: !0 }).catch((a) => {
        if (b(a) !== "ENOENT")
          e.onDebug(
            `[byoc:git] Could not look for stale git lock files in ${et(n, o) || ".git"}: ${C(a)}`,
          );
        return [];
      });
      for (let a of i) {
        let d = k(o, a.name);
        if (a.isDirectory()) {
          if (!t && (o !== n || ["refs", "logs", "worktrees", "reftable"].includes(a.name)))
            r.push(d);
          continue;
        }
        if (!a.name.endsWith(".lock") || !a.isFile()) continue;
        let u = et(n, d);
        try {
          await Be(d), e.onDebug(`[byoc:git] Removed stale ${u} left by a git that was cut short`);
        } catch (l) {
          if (b(l) !== "ENOENT") e.onDebug(`[byoc:git] Could not remove a stale ${u}: ${C(l)}`);
        }
      }
    }
  } catch (n) {
    e.onDebug(`[byoc:git] Could not look for stale git lock files: ${C(n)}`);
  }
}
function Ln(e, t) {
  let n = [];
  if (t && e < xe) n.push("-c", `http.lowSpeedLimit=${gn}`, "-c", `http.lowSpeedTime=${pn}`);
  if (e >= 3) n.push("-c", "http.version=HTTP/1.1");
  return n;
}
function Rt(e, t, n, r, o) {
  return dv(e, e.repoPath, t, n, r, o);
}
async function In(e, t, n, r = !1, o = Rt, i) {
  let a = Date.now(),
    d = gt(),
    u = 4000 + Math.random() * 4000,
    l = r && mn(),
    f = 0,
    g,
    S,
    v = [],
    E = (h) => (h.length <= nt ? h : ne(h, rt) + "\u2026" + Sl(h, nt - rt - 1)),
    P = () => (v.length > 0 ? { attempt_errors: y(v) } : {}),
    p = 0,
    O = 0,
    T = 0,
    _ = (h) => ({
      failfast_aborts: String(p),
      client_aborts: String(O),
      ...(h?.transferBytes !== void 0 && { pack_bytes: String(h.transferBytes) }),
      ...(h?.sawServerProgress === !0 && { server_progress: "true" }),
      ...!1,
    });
  for (let h = 0; h < he; h++) {
    if (h > 0) {
      let W = u * (1 << (h - 1));
      e.onDebug(`[byoc:git] Fetch retry ${h + 1}/${he}, backing off ${Math.round(W)}ms`),
        await G(W, e.signal, { throwOnAbort: !0 });
    }
    let Y = [...Ln(h, r), ...(typeof t === "function" ? t() : t)],
      le =
        h === he - 1 || (l && h === me - 1 && f === me - 1)
          ? { GIT_TRACE_PACKET: "1" }
          : i === void 0 || h >= xe
            ? void 0
            : { GIT_SHALLOW_FILE: i };
    if (le?.GIT_SHALLOW_FILE !== void 0) T++;
    let H = {};
    try {
      let W = d - (Date.now() - a);
      if ((await o(e, Y, le, Math.max(1, W), H), h > 0))
        e.onDebug(`[byoc:git] Fetch succeeded on attempt ${h + 1}`);
      return (se(e, "fetch", Date.now() - a, { attempts: String(h + 1), ..._(H), ...P() }), !0);
    } catch (W) {
      (g = W), (S = H.exitCode);
      let N = C(W);
      e.onDebug(`[byoc:git] Fetch attempt ${h + 1} failed: ${N}`), v.push(E(lm(N)));
      let ue = r && h < xe && _n(N);
      if (H.killReason !== void 0) O++;
      else if (ue) p++;
      if (
        ((f =
          (ue || H.killReason === "silence" || H.killReason === "escalated") &&
          !H.sawClientProgress &&
          !H.sawRemoteActivity
            ? f + 1
            : 0),
        Date.now() - a >= d)
      ) {
        if (
          (e.onDebug(
            `[byoc:git] Fetch cumulative wall-clock ${Date.now() - a}ms \u2265 hard cap \u2014 not retrying`,
          ),
          se(e, "fetch", Date.now() - a, {
            attempts: String(h + 1),
            hard_cap: "true",
            ..._(),
            ...P(),
          }),
          HRo(N))
        )
          throw new ugn(N);
        let V = `git fetch failed (cumulative hard cap after ${h + 1} attempts): `;
        throw aht(Error(V + N), V + iVn(W));
      }
      if (n && HRo(N) && !(await n())) return !1;
      if (HRo(N))
        throw (
          e.onDebug(
            "[byoc:git] Fetch error is permanent (ref not found on a non-empty remote) \u2014 skipping remaining retries",
          ),
          se(e, "fetch", Date.now() - a, {
            attempts: String(h + 1),
            permanent: "true",
            ..._(),
            ...P(),
          }),
          new ugn(N)
        );
      if (l && h === me - 1 && f === me) {
        e.onDebug(
          `[byoc:git] Fetch remote mute on all ${me} attempts (no progress, no remote activity) \u2014 giving up so the session can be reassigned`,
        ),
          se(e, "fetch", Date.now() - a, {
            attempts: String(h + 1),
            exhausted: "true",
            giveup: "mute",
            ..._(),
            ...P(),
          });
        let V = `git fetch failed after ${h + 1} mute attempts (no progress, no remote activity; giving up early for reassignment): `;
        throw aht(Error(V + N), V + iVn(W));
      }
    }
  }
  se(e, "fetch", Date.now() - a, { attempts: String(he), exhausted: "true", ..._(), ...P() });
  let D = `git fetch failed after ${he} attempts: `,
    w = D + C(g),
    I = Ye(C(g), S, e.gitURL);
  throw aht(I !== void 0 ? new IAs(w, I) : Error(w), D + iVn(g));
}
async function Nn(e, t, n) {
  if ((await dv(e, e.repoPath, ["branch", "--show-current"]).catch(() => "")).trim() === t) {
    e.onDebug(`[byoc:git] Already on target branch ${t}`);
    return;
  }
  if (await vt(e, t))
    e.onDebug("[byoc:git] Target branch exists on remote, fetching"), await St(e, t, n);
  else
    e.onDebug(`[byoc:git] Creating local branch ${t} from HEAD`),
      await dv(e, e.repoPath, ["checkout", "-B", t]),
      await dv(e, e.repoPath, ["update-ref", `refs/remotes/origin/${t}`, "HEAD"], { ...Y4e }).catch(
        () => {},
      );
}
async function St(e, t, n) {
  await yt(e, n, () => {
    let r = Tt(e);
    return [...r.configArgs, "fetch", ...ut(n), "--progress", r.remote, t];
  }),
    await dv(e, e.repoPath, ["checkout", "--progress", "--force", "-B", t, "FETCH_HEAD"]);
}
async function vt(e, t) {
  try {
    return (
      (await dv(e, e.repoPath, ["ls-remote", "--heads", e.authURL, `refs/heads/${t}`])).trim()
        .length > 0
    );
  } catch {
    return !1;
  }
}
async function Fn(e, t) {
  try {
    return (await dv(e, e.repoPath, ["rev-parse", "--verify", "--quiet", t], { ...Y4e }), !0);
  } catch {
    return !1;
  }
}
async function Pbl(e, t, n) {
  let r = kt(e),
    o = e.getAuthToken ? r : LAs(r, e.token),
    i = {
      repoPath: "",
      gitURL: r,
      authURL: o,
      originURL: o,
      token: e.token,
      getAuthToken: e.getAuthToken,
      governedMount: e.governedMount,
      gitEnvironment: e.gitEnvironment,
      onDebug: t,
      signal: n,
    };
  if (e.ref && !gA(e.ref)) return;
  let a =
      e.ref &&
      !/^(?:@|tag|\+.*|[\da-fA-F]{40}|[\da-fA-F]{64})$|(?:^|\/)\.|\.lock(?:\/|$)|\.$/.test(e.ref)
        ? e.ref
        : void 0,
    d = (g) =>
      g
        .split(`
`)
        .some((S) =>
          [
            `${a}`,
            `refs/${a}`,
            `refs/tags/${a}`,
            `refs/heads/${a}`,
            `refs/remotes/${a}`,
            `refs/remotes/${a}/HEAD`,
          ].includes(S.split("\t")[1] ?? ""),
        ),
    u = await Et(i, e.repo, e.skippedIfThrottled === !0, a === void 0 ? void 0 : ["--heads", o, a]);
  if (a === void 0 || d(u)) return;
  let l = {},
    f = await dv(i, "", ["ls-remote", o, "HEAD", a], void 0, void 0, l).catch(() => {
      return;
    });
  if ((n?.throwIfAborted(), f !== void 0 && !l.stdoutTruncated && !d(f) && /[\t/]HEAD$/m.test(f)))
    throw new ugn(`couldn't find remote ref ${a}`);
}
async function Mn(e) {
  try {
    return (await dv(e, e.repoPath, ["ls-remote", "--symref", e.authURL, "HEAD"])).trim() === "";
  } catch {
    return !1;
  }
}
var ovr = "SHR_GIT_PROXY_TOKEN",
  tBi = ["-c", "lfs.locksverify=false"];
function nBi(e) {
  return Pt("unused", e);
}
function Pt(e, t) {
  return `!f() { if test "$1" = get; then ${t === bt ? `${svr(t)}; ` : ""}printf 'username=${e}\\npassword=%s\\n' "$${t}"; fi; }; f`;
}
function rvr(e) {
  return Pt("x-access-token", e);
}
function MAs(e) {
  let t = new URL(e).origin;
  return [
    "-c",
    "credential.helper=",
    "-c",
    `credential.${t}.helper=`,
    "-c",
    `credential.${t}.helper=${nBi(ovr)}`,
  ];
}
function At() {
  return (
    process.env.HTTPS_PROXY ||
    process.env.https_proxy ||
    process.env.ALL_PROXY ||
    process.env.all_proxy ||
    ""
  );
}
function DAs(e) {
  let n = ["", `${new URL(e).origin}.`, `${e}.`],
    r = At(),
    o = r ? ["-c", `remote.origin.proxy=${r}`] : [];
  for (let i of n) {
    if (r) o.push("-c", `http.${i}proxy=${r}`);
    o.push("-c", `http.${i}sslVerify=true`);
  }
  return o;
}
var Un = new Set(["fetch", "ls-remote"]);
function Hn(e) {
  for (let t = 0; t < e.length; t++) {
    if (e[t] === "-c" || e[t] === "--git-dir" || e[t] === "-C") {
      t++;
      continue;
    }
    return e[t];
  }
  return;
}
async function dv(e, t, n, r, o = be, i) {
  let a = e.getAuthToken !== void 0,
    d = Hn(n),
    u = d !== void 0 && Un.has(d),
    l = a && u ? e.getAuthToken() : void 0,
    f = r?.GIT_ALLOW_PROTOCOL === "none",
    g = [
      ...Hee,
      ...sVn(e.gitEnvironment?.commandScopeEntries ?? []),
      ...(f ? eBi : []),
      "-c",
      "http.proxyAuthMethod=basic",
      ...(a && u ? DAs(e.gitURL) : []),
      ...(l ? MAs(e.gitURL) : []),
      ...(e.governedMount && u ? tBi : []),
      ...n,
    ],
    S = l ?? e.token,
    v = g.map((J) => Yn(J, e.authURL, e.gitURL, S));
  e.onDebug(`[byoc:git] git ${v.join(" ")} (dir=${t || "."})`);
  let E = !u || a || Boolean(e.token),
    P = {
      ...process.env,
      ...e.gitEnvironment?.envOverrides,
      ...r,
      ...(l ? { [ovr]: l } : void 0),
      CLAUDE_CODE_SESSION_ACCESS_TOKEN: void 0,
      ...(a ? { GIT_CONFIG_GLOBAL: "/dev/null" } : void 0),
      ...(E ? { GIT_CONFIG: void 0 } : void 0),
      GIT_TERMINAL_PROMPT: "0",
      GCM_INTERACTIVE: cIe.GCM_INTERACTIVE,
      LC_ALL: "C",
      GIT_PROGRESS_DELAY: "0",
      ...Tet,
      ...(e.authURL.startsWith("file://") && {
        GIT_ALLOW_PROTOCOL: `file:${Tet.GIT_ALLOW_PROTOCOL}`,
      }),
      GIT_SSH_COMMAND: `${process.env.GIT_SSH_COMMAND || "ssh"} -o BatchMode=yes -o ConnectTimeout=30`,
      ...(f && { GIT_ALLOW_PROTOCOL: "none", GIT_SSH_COMMAND: "false" }),
    };
  if (E) {
    for (let J of Object.keys(P)) if (J.toUpperCase() === "GIT_CONFIG") P[J] = void 0;
  }
  let { signal: p, dispose: O } = xn(e.signal, o),
    T = d !== void 0 && en.has(d) ? tvr : (e.watchdog?.silenceMs ?? ft),
    _ = T,
    D = _,
    w,
    I,
    h = Date.now(),
    Y = e.watchdog?.preTransferCapMs ?? zt(),
    ee,
    le = new Set(),
    H,
    W = Math.min(Y, Kt),
    N,
    ue = !1,
    Ge = { active: !1 },
    V = Date.now();
  try {
    return await new Promise((X, q) => {
      let B = xt("git", g, {
          cwd: t || void 0,
          windowsHide: !0,
          ...eh("helper"),
          env: P,
          stdio: ["ignore", "pipe", "pipe"],
        }),
        Oe = 10485760,
        we = 8192,
        j = 0,
        te = [],
        F = "",
        re = !1,
        Te = 0,
        M = -1,
        ye,
        Re = (R) => {
          if (typeof R === "object" && "unref" in R) R.unref();
          return R;
        },
        oe = !1,
        $e,
        je = (R) => {
          if (w === void 0) w = R;
          B.kill("SIGTERM"),
            ($e ??= Re(
              setTimeout(() => {
                if (oe) return;
                B.kill("SIGKILL"),
                  (w = "escalated"),
                  (oe = !0),
                  q(
                    Object.assign(Error("git did not exit after SIGTERM"), {
                      stdout: Buffer.concat(te).toString("utf8"),
                      stderr: F,
                    }),
                  );
              }, Ie),
            ));
        },
        Lt = 0,
        Se = (R = T) => ((Lt = Date.now() + R), Re(setTimeout((U) => U("silence"), R, je))),
        Z = Se(_);
      B.stdout.on("data", (R) => {
        if (j < 10485760) te.push(R), (j += R.length);
        else if (i) i.stdoutTruncated = !0;
      }),
        B.stderr.on("data", (R) => {
          let U = R.toString("utf8"),
            K = F + U;
          if (K.length > 8192) ue = !0;
          F = K.slice(-8192);
          let ie = tn(U, re),
            { display: x, client: z, server: ve } = ie;
          if (U.length > 0) re = !/[\r\n]$/.test(U);
          if (i !== void 0) {
            if ((rn(Ge, ie, Date.now()), Ge.active)) i.sawRemoteActivity = !0;
          }
          if (z) {
            if (i !== void 0) i.sawClientProgress = !0;
            if (T < tt && an(z)) (T = tt), (D = T), clearTimeout(Z), (Z = Se());
            if (on(I, z)) (h = Date.now()), clearTimeout(Z), (D = T), (Z = Se());
            if (
              ((I = z),
              i !== void 0 &&
                z.bytes !== void 0 &&
                z.label === Xt &&
                z.bytes > (i.transferBytes ?? -1))
            )
              i.transferBytes = z.bytes;
          } else if (ve !== void 0 && I === void 0) {
            if (sn(ee, le, ve)) {
              ee = ve;
              let fe = V + Y - Date.now();
              if (Y > 0 && fe > 0) {
                (H = Date.now()), clearTimeout(Z);
                let ge = Math.min(T, fe),
                  ze = V + _ - Date.now();
                if (((D = ge > ze ? T : _), (Z = Se(Math.max(ge, ze))), i !== void 0))
                  i.sawServerProgress = !0;
              }
            }
            le.add(ve.label);
          }
          if (x) {
            if (x.label !== ye) (ye = x.label), (M = -1);
            let fe = Math.floor(x.pct / 10),
              ge = Date.now() - Te;
            if (ge >= Qt && (ge >= Zt || fe > Math.floor(M / 10))) {
              (Te = Date.now()), (M = x.pct);
              try {
                e.onDebug(`[byoc:git] ${d ?? "git"}: ${x.raw}`), e.onProgress?.(d ?? "git", x);
              } catch {}
            }
          }
        });
      let De = () => {
        if (e.signal?.aborted)
          B.kill("SIGTERM"),
            ($e ??= Re(
              setTimeout(() => {
                if (oe) return;
                B.kill("SIGKILL"), (oe = !0);
                let R = Error("The operation was aborted");
                (R.name = "AbortError"), q(Object.assign(R, { stderr: F }));
              }, Ie),
            ));
        else je("hard-cap");
      };
      if (p.aborted) De();
      else p.addEventListener("abort", De, { once: !0 });
      let Le;
      B.on("error", (R) => {
        Le = R;
      });
      let Ke = (R, U) => {
        if (oe) return;
        if (
          ((oe = !0),
          clearTimeout(Z),
          clearTimeout($e),
          p.removeEventListener("abort", De),
          i !== void 0)
        )
          (i.exitCode = R), (i.wroteStderr = F.length > 0);
        let K = Buffer.concat(te).toString("utf8");
        if (e.signal?.aborted && w === void 0) {
          let x = Error("The operation was aborted");
          return (
            (x.name = "AbortError"),
            q(Object.assign(x, { stdout: K, stderr: F, code: R, signal: U }))
          );
        }
        if (Le) return q(Object.assign(Le, { stdout: K, stderr: F }));
        if (R === 0) return X(K);
        let ie = Error(U !== null ? `git exited on signal ${U}` : `git exited with code ${R}`);
        q(Object.assign(ie, { stdout: K, stderr: F, code: R, signal: U }));
      };
      B.on("close", Ke),
        B.on("exit", (R, U) => {
          if (e.endsAtExit && u) Re(setTimeout((K, ie, x) => K(ie, x), 200, Ke, R, U));
        });
    });
  } catch (J) {
    let X = J;
    if (w !== void 0) {
      let we = I ? ` at ${I.label} ${I.pct}%${I.total ? ` (${I.done}/${I.total})` : ""}` : "",
        j = Date.now(),
        te = j - h,
        F = "",
        re = `no forward progress for ${te}ms (budget ${D}ms)${we}`;
      if (I === void 0 && ee !== void 0 && H !== void 0) {
        let M = ee,
          ye =
            M.done !== void 0
              ? M.pct > 0
                ? ` ${M.pct}% (${M.done}${M.total !== void 0 ? `/${M.total}` : ""})`
                : ` ${M.done}`
              : ` ${M.pct}%`;
        (F = ` \u2014 no pack data received; server-side progress last advanced ${j - H}ms ago at ${M.label}${ye}`),
          (re =
            Y >= _ && j - V >= Y
              ? `pre-transfer cap ${Y}ms reached with no client-side progress${F}`
              : `no client-side progress for ${j - V}ms and server-side progress stopped advancing (budget ${D}ms)${F}`);
      }
      if (I === void 0 && N !== void 0)
        re += ` \u2014 the server's last keep-alive came ${j - N}ms ago (keep-alives can hold an attempt open for ${W}ms at most)`;
      let Te =
        w === "silence"
          ? re
          : w === "hard-cap"
            ? `hard cap ${o}ms after ${j - V}ms${we}${F}`
            : `did not exit within ${Ie}ms of SIGTERM (D-state? \u2014 last forward ${te}ms ago)${we}`;
      e.onDebug(
        `[runner:stuck] git ${v.join(" ")} (dir=${t || "."}) \u2014 ${Te} \u2014 killing subprocess`,
      );
    }
    let q =
        X.stderr !== void 0 && X.stderr.length > 0
          ? ln(X.stderr, ue, e.authURL, S)
          : Dt(NAs(X.stdout || X.message || "", e.authURL, S)).slice(0, Ee),
      B = w !== void 0 ? ` (watchdog: ${w})` : "",
      Oe = `git ${d ?? "?"} failed${B}: `;
    throw aht(Error(Oe + q), Oe);
  } finally {
    if (i !== void 0 && w !== void 0) i.killReason = w;
    O();
  }
}
function FRo(e) {
  return (
    e.startsWith("https://") ||
    e.startsWith("http://") ||
    e.startsWith("ssh://") ||
    (!e.includes("://") && /^[A-Za-z0-9][A-Za-z0-9._-]*@[^:]+:/.test(e))
  );
}
function xn(e, t) {
  let n = new AbortController(),
    r = setTimeout((a) => a.abort(), t, n);
  if (typeof r === "object" && "unref" in r) r.unref();
  let o;
  if (e) {
    if (e.aborted) {
      clearTimeout(r), n.abort();
      let a = () => {};
      return { signal: n.signal, dispose: a, [Symbol.dispose]: a };
    }
    (o = () => {
      clearTimeout(r), n.abort();
    }),
      e.addEventListener("abort", o, { once: !0 });
  }
  n.signal.addEventListener("abort", () => clearTimeout(r));
  let i = () => {
    if ((clearTimeout(r), e && o)) e.removeEventListener("abort", o);
  };
  return { signal: n.signal, dispose: i, [Symbol.dispose]: i };
}
function kt(e) {
  if (e.url) {
    if (!FRo(e.url))
      throw Error("Unsupported git URL protocol (only https/http/ssh/user@host:path allowed)");
    return e.url;
  }
  switch (e.type) {
    case "github":
      return `https://github.com/${e.repo}`;
    case "github-ssh":
      throw Error(
        `github-ssh source for '${e.repo}' is missing url \u2014 SSH URLs are not synthesizable from slug alone`,
      );
    case "test-file":
      return `file://${e.repo}`;
    default:
      throw Error(`Unsupported git source type: ${e.type}`);
  }
}
function LAs(e, t) {
  if (!t) return e;
  if (e.startsWith("git@") || e.startsWith("ssh://")) return e;
  let n;
  try {
    n = new URL(e);
  } catch {
    return e;
  }
  if (n.protocol !== "https:") return e;
  if (t.startsWith("sk-ant-ccsr-")) (n.username = "unused"), (n.password = t);
  else n.username = t;
  return n.toString();
}
function fgn(e, t) {
  if (t.type === "test-file") {
    let r = Ce(t.repo);
    if (!r || r === "." || r === "..") return "";
    return k(e, r);
  }
  let n = t.repo.split("/").filter((r) => r.length > 0);
  if (n.length === 0) return "";
  for (let r of n) if (r === "." || r === "..") return "";
  return k(e, ...Ct(n));
}
function HAs(e) {
  let t = e.repo.split("/").filter((n) => n.length > 0);
  for (let n of t) if (n === "." || n === "..") return "";
  return Ct(t).join("-");
}
var ct = /[:*?[\\]|^address-[0-9a-f]{16}$/iu;
function Ct(e) {
  let t = e.findIndex((o) => ct.test(o));
  if (t === -1) return e;
  let n = e.findLastIndex((o) => o.includes("@") || ct.test(o)),
    r = Qe(e.slice(t, n + 1).join("/")).slice(0, 16);
  return [...e.slice(0, t), `address-${r}`, ...e.slice(n + 1)];
}
function Gt(e, t) {
  let n = ae(ae(ce(t)));
  return Ce(n) === "_sessions" && ce(e).startsWith(ae(n) + _e) ? n : Wn(e, t);
}
function Wn(e, t) {
  let n = ce(e).split(_e),
    r = ce(t).split(_e),
    o = 0;
  while (o < n.length && o < r.length && n[o] === r[o]) o++;
  return o >= 2 ? n.slice(0, o).join(_e) : void 0;
}
async function Obl(e) {
  let {
    canonicalRepoPath: t,
    secondClones: n,
    worktreePath: r,
    ref: o,
    onDebug: i,
    signal: a,
    gitEnvironment: d,
  } = e;
  if (r === t) throw Error("addSessionWorktree: worktreePath must not equal canonicalRepoPath");
  if (Ne.has(r))
    throw new nvr(
      `The session did not start: an earlier start on this runner has not finished moving ${r} aside. Ask whoever runs this runner to check that disk and, once it answers, to restart the runner.`,
    );
  let u = {
      repoPath: t,
      gitURL: "",
      authURL: "",
      originURL: "",
      gitEnvironment: d,
      onDebug: i,
      signal: a,
    },
    l = (await dv(u, t, ["rev-parse", "--verify", "FETCH_HEAD^{commit}"], { ...Y4e })).trim(),
    f;
  try {
    f = (await dv(u, r, ["--git-dir", k(r, ".git"), "rev-parse", "HEAD"], { ...Y4e })).trim();
  } catch (p) {
    if (a?.aborted) throw p;
  }
  let g = (p) => fa(Ve(p), Q, `[runner:stuck] realpath ${p} (check NFS/CSI mount health)`),
    S = async (p) => g(ce(p, (await dv(u, p, ["rev-parse", "--git-common-dir"])).trim())),
    v = async (p) => {
      if (
        !(await g(p).then(
          () => !0,
          (D) => t.startsWith(p + _e) || (dn(D) ? !1 : Promise.reject(D)),
        ))
      )
        return;
      let T = await S(r);
      return [k(await g(ae(r)), Ce(r), ".git"), await S(t)].includes(T) ? void 0 : T;
    };
  if (f === l && n !== void 0) {
    let p = await v(n.folder).catch((O) => {
      a?.throwIfAborted(),
        i(`[byoc:git] look at ${r} failed: ${L6(y(C(O)))}`),
        n.onWarning(
          `could not tell which clone ${r} belongs to, so it is used as it is. If its .git file names a clone other than ${t}, its git push and fetch can go to another git server: copy its changes, then stop the session and start it again.`,
        );
      return;
    });
    if (p !== void 0) {
      let O = `${r}.left-${lt().slice(0, 8)}`,
        T = L6(y(p)),
        _ = (w) => fa(w, Q, `[runner:stuck] move ${r} aside (check NFS/CSI mount health)`),
        D = !1;
      Ne.add(r),
        await _(
          Yt(r, O)
            .finally(() => Ne.delete(r))
            .then(() =>
              n.onWarning(
                D
                  ? `the move of ${r} to ${O} ended after the start had failed. Its .git is not renamed, so do not run git there. If another runner has started the session on this disk since, these are its live files: stop the session before you touch them.`
                  : `the checkout that an earlier start left at ${r} belongs to another clone (${T}), which may be another git server's. It is now at ${O}, and the session starts in a new checkout without its uncommitted changes. Copy the files that you need (do not run git there), then delete it: until then a server-supplied idle limit does not release the session. With --remove-session-state it is deleted when this session stops.`,
              ),
            ),
        ).catch((w) => {
          throw (
            (D = !0),
            new nvr(
              `The session did not start: the checkout that an earlier start left at ${r} belongs to another clone (${T}), which may be another git server's, and could not be renamed to ${O} (${b(w) ?? "the disk gave no answer, so it may be there by now"}). With --remove-session-state its uncommitted changes are deleted now. Otherwise ask whoever runs this runner to copy them out of ${ae(r)}, close what holds that folder or move it away (once the disk answers), and restart the runner.`,
            )
          );
        }),
        (f = void 0),
        await _(x0r(O, ".git", ".git.left")).catch(() =>
          n.onWarning(
            `could not rename the .git in ${O}, so a git push from there can still go to another git server. Do not run git there.`,
          ),
        );
    }
  }
  if (f === l) {
    let p = (await dv(u, r, ["rev-parse", "--absolute-git-dir"])).trim();
    await Ze(
      k(p, "FETCH_HEAD"),
      `${l}
`,
    ).catch(() => {}),
      i(`[byoc:git] Worktree ${r} already at ${l.slice(0, 12)} \u2014 keeping`);
    return;
  }
  i(
    f
      ? `[byoc:git] Worktree ${r} at wrong commit ${f.slice(0, 12)}, clearing before re-add`
      : `[byoc:git] Clearing ${r} before worktree add`,
  ),
    await fa(DUl(r, Gt(t, r)), tvr, `[runner:stuck] rm ${r} (check NFS/CSI mount health)`).catch(
      (p) => {
        i(`[byoc:git] rm ${r} failed (continuing): ${p}`);
      },
    );
  let E = await fa(
    Ot(r).then((p) => VYt(t, p)),
    Q,
    `[runner:stuck] worktree deregister ${t} (check NFS/CSI mount health)`,
  ).then(
    (p) => {
      if (p.outcome === "kept")
        i(`[byoc:git] left the worktree registration of ${r} in place: ${p.reason}`);
      return !0;
    },
    (p) => (i(`[byoc:git] worktree deregister did not finish: ${p}`), !1),
  );
  await Vn(u, t, r, l, E);
  let P = (await dv(u, r, ["rev-parse", "--absolute-git-dir"])).trim();
  await Ze(
    k(P, "FETCH_HEAD"),
    `${l}
`,
  ),
    i(`[byoc:git] Added worktree ${r} at ${l.slice(0, 12)} (detached)`);
}
async function Vn(e, t, n, r, o) {
  let i = () => dv(e, t, ["worktree", "add", "--detach", n, r]);
  try {
    await i();
    return;
  } catch (a) {
    if (!o || !C(a).includes("is a missing but already registered worktree")) throw a;
    let d = await fa(
      Promise.all([Ve(t), Ot(n)]).then(([u, l]) =>
        Qnt(k(u, ".git"), { worktreePath: l, repoSpelled: t }, { locked: "keep" }),
      ),
      Q,
      `[runner:stuck] worktree deregister ${t} (check NFS/CSI mount health)`,
    ).catch((u) => ({ outcome: "kept", reason: C(u) }));
    if (d.outcome !== "dropped")
      throw (
        e.onDebug(
          `[byoc:git] git still registers ${n} with its folder gone, and the registration could not be dropped${d.outcome === "kept" ? `: ${d.reason}` : ""}; not retrying`,
        ),
        a
      );
    e.onDebug(
      `[byoc:git] dropped the registration git still had for ${n} with its folder gone; retrying worktree add`,
    );
  }
  await i();
}
async function Ot(e) {
  let t = await Ve(ae(e)).catch(() => null),
    n = t === null ? null : k(t, Ce(e));
  return n === null || n === e ? [e] : [e, n];
}
async function Ibl(e) {
  let { worktrees: t, onDebug: n } = e;
  for (let { canonicalRepoPath: r, worktreePath: o } of t) {
    let i = { repoPath: r, gitURL: "", authURL: "", originURL: "", onDebug: n };
    if (
      await fa(
        Wt(o).then(
          () => !1,
          (d) => dn(d),
        ),
        Q,
        `[runner:stuck] worktree probe ${o} (check NFS/CSI mount health)`,
      ).catch(() => !1)
    )
      continue;
    try {
      if (!(await W1t(o))) {
        n(`[byoc:git] kept worktree ${o} \u2014 unremovable reparse point`);
        continue;
      }
      let d = await fa(
        fkn(r, o, { trustedRoot: Gt(r, o), deregisterIfStopped: !0, pointerFirst: !0 }),
        tvr,
        `[runner:stuck] remove ${o} (check NFS/CSI mount health)`,
      );
      if (d.outcome === "unanchored") await dv(i, r, ["worktree", "remove", "--force", o]);
      else if (d.outcome !== "removed") {
        n(`[byoc:git] worktree remove ${o} failed: ${jyt(d)}`);
        continue;
      }
      n(`[byoc:git] Removed worktree ${o}`);
    } catch (d) {
      n(`[byoc:git] worktree remove ${o} failed: ${d}`);
    }
  }
  for (let { canonicalRepoPath: r, worktreePath: o } of t)
    await fa(
      VYt(r, o),
      Q,
      `[runner:stuck] worktree deregister ${r} (check NFS/CSI mount health)`,
    ).then(
      (i) => {
        if (i.outcome === "kept")
          n(`[byoc:git] left the worktree registration of ${o} in place: ${i.reason}`);
      },
      (i) => {
        n(`[byoc:git] worktree deregister did not finish: ${i}`);
      },
    );
}
function Bn(e) {
  let t = new Map();
  for (let n of e) {
    let r = n.branches ?? [],
      [o, ...i] = r;
    if (i.length > 0)
      throw Error(`Outcome for ${n.repo} has ${r.length} branches, expected 0 or 1`);
    if (o) t.set(n.repo, o);
  }
  return t;
}
function Yn(e, t, n, r) {
  if (e === t && e !== n) return de(e);
  if (e.includes("://") && e.includes("@")) return de(e);
  if (r && e.includes(r)) return e.split(r).join("<token>");
  return e;
}
function NAs(e, t, n) {
  if (t && /:\/\/[^/]*@/.test(t)) e = e.split(t).join(de(t));
  if (n) e = e.split(n).join("<token>");
  return e
    .replace(/sk-ant-ccsr-[A-Za-z0-9_.-]+/g, "<token>")
    .replace(/sk-ant-[A-Za-z0-9_.-]+/g, "<token>")
    .replace(/github_pat_[A-Za-z0-9_]+/g, "<token>")
    .replace(/gh[psour]_[A-Za-z0-9]+/g, "<token>")
    .replace(
      /gl(?:pat|dt|rt|ft|soat|oas|agent|ptt|cbt|imt|ffct)-[A-Za-z0-9_=-]+(?:\.[0-9a-z]{9})?/g,
      "<token>",
    );
}
function de(e) {
  let t;
  try {
    t = new URL(e);
  } catch {}
  if (t && (t.username || t.password)) {
    let o = t.search || "",
      i = t.hash || "";
    return `${t.protocol}//<token>@${t.host}${t.pathname}${o}${i}`;
  }
  if (t) return e;
  let n = e.indexOf("@"),
    r = e.indexOf("://");
  if (r >= 0 && n > r) return e.slice(0, r + 3) + "<token>" + e.slice(n);
  return e;
}
function C(e) {
  return e instanceof Error ? e.message : String(e);
}
var $t = /^(remote:\s+)?(fatal|error):/i;
function Dt(e) {
  if (!e) return "";
  let t = [];
  for (let r of e.split(`
`))
    if ($t.test(r)) t.push(r);
  if (t.length === 0) return e;
  let n = t.join(`
`);
  if (e.startsWith(n)) return e;
  return (
    n +
    `
` +
    e
  );
}
export {
  Abl,
  sVn,
  LRo,
  aht,
  iVn,
  evr,
  OAs,
  tvr,
  HRo,
  NRo,
  ugn,
  nvr,
  Cbl,
  IAs,
  Hee,
  Tet,
  Y4e,
  eBi,
  Rbl,
  aVn,
  xbl,
  lVn,
  dVn,
  Pbl,
  ovr,
  tBi,
  nBi,
  rvr,
  MAs,
  DAs,
  dv,
  FRo,
  LAs,
  fgn,
  HAs,
  Obl,
  Ibl,
  NAs,
};
