// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ke, OJe, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { cn, SR, fp } from "/$bunfs/root/chunk-8e8ebty4.js";
import { Xr } from "/$bunfs/root/chunk-ttrycs6v.js";
import { ii } from "/$bunfs/root/chunk-wzbbvanm.js";
import { nm, t, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Wo, It } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Eb } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { bis, gln } from "/$bunfs/root/chunk-43b9tehq.js";
import { Afe, wut, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { EJe } from "/$bunfs/root/chunk-53yfcdkr.js";
import { zn, eS, es } from "/$bunfs/root/chunk-2zt9v3a9.js";
import {
  lV,
  ssn,
  wjt,
  F$e,
  dIe,
  kE,
  a1,
  asn,
  VKe,
  WXo,
  J0n,
  At,
  dt,
} from "/$bunfs/root/chunk-abt44fpx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ber } from "/$bunfs/root/chunk-fec5znh0.js";
import { CV } from "/$bunfs/root/chunk-jrsqz6tb.js";
import {
  Ec,
  fXe,
  z0n,
  e$a,
  t$a,
  n$a,
  mjt,
  lo,
  _s,
  Rw,
  cTt,
  c$a,
  Wt,
  N$e,
  Bh,
  aF,
} from "/$bunfs/root/chunk-f0jcnb9t.js";
import { XR } from "/$bunfs/root/chunk-fzmgw72k.js";
import { Kh, Ef, sMe, AFn, Oer, wpo, Zrs, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Lt, vf } from "/$bunfs/root/chunk-km97xqf9.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { jl } from "/$bunfs/root/chunk-dbp7h2th.js";
import { od } from "/$bunfs/root/chunk-2f28sjd2.js";
import { Mv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ujt, KFa } from "/$bunfs/root/chunk-jyq3j8nn.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { pK, Sp, vx, O3l } from "/$bunfs/root/chunk-fqhmj6dy.js";
import { Zrt, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { mZ } from "/$bunfs/root/chunk-mv90kh52.js";
import {
  QUo,
  Pra,
  LXn,
  ort,
  r7t,
  ZUo,
  qEn,
  eBo,
  Dde,
  uSt,
  NJ,
  Ora,
  kte,
  fSt,
  tBo,
  qUr,
} from "/$bunfs/root/chunk-k5rps2cy.js";
import { $3e } from "/$bunfs/root/chunk-zp6z0yzh.js";
import { fst } from "/$bunfs/root/chunk-93rbhg4c.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kY } from "/$bunfs/root/chunk-bmr22ktw.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { sep as wn } from "path";
function Qe(e) {
  let n = new Map();
  if (!e) return n;
  try {
    let r = te(e);
    if (r && typeof r === "object") {
      for (let [i, o] of Object.entries(r)) if (typeof o === "string") n.set(i, o);
    }
  } catch (r) {
    t(`[repo-checkouts] Failed to parse env map: ${d(r)}`, { level: "error" });
  }
  return n;
}
function MWe() {
  if (Ed()) return new Map();
  let e = Xr().repoCheckouts;
  if (e.checkouts) return e.checkouts;
  let n = s.CLAUDE_CODE_REPO_CHECKOUTS;
  if (!n) {
    let r = ii();
    return ((e.checkouts = new Map(r === null ? [] : [["", r]])), e.checkouts);
  }
  if (((e.checkouts = Qe(n)), Ef())) e.checkouts = bn(e.checkouts);
  return e.checkouts;
}
function l3e(e) {
  if (!Ef()) return e;
  let n = AFn();
  if (!wpo(e, n) || fXe(e, n)) return null;
  let r = SR(e);
  return r !== null && wpo(r, Oer(n)) ? r : null;
}
function bn(e) {
  let n = AFn(),
    r = new Map([...e].filter(([, i]) => wpo(i, n)));
  if (r.size < e.size)
    t(
      `[repo-checkouts] ignored ${e.size - r.size} declared checkout(s) whose path is not absolute or lies on another host`,
      { level: "warn" },
    );
  return r;
}
function XHr() {
  return s.CLAUDE_CODE_REPO_CHECKOUTS ? MWe() : new Map();
}
function et() {
  let e = Xr().repoCheckouts;
  if (e.baseRefs) return e.baseRefs;
  return ((e.baseRefs = Qe(s.CLAUDE_CODE_BASE_REFS)), e.baseRefs);
}
function I1s(e) {
  for (let [n, r] of MWe()) if (e === r || e.startsWith(r + wn)) return n;
  return;
}
async function y1l(e) {
  Xr().repoCheckouts.onMetadataChanged = e;
  for (let [, n] of MWe()) {
    let r = l3e(n);
    if (r !== null) await e$a(r);
  }
  t$a(() => void PQi());
}
async function PQi() {
  let e = MWe();
  if (e.size === 0) return;
  let n = {};
  for (let [i, o] of e) {
    let u = l3e(o);
    if (u === null) continue;
    let l = await n$a(u);
    if (l !== void 0) n[i] = l;
  }
  let r = Xr().repoCheckouts;
  if (Lt(n, r.lastEmittedBranches)) return;
  (r.lastEmittedBranches = n), r.onMetadataChanged?.({ current_branches: n });
}
import { access as Lr, lstat as nn, readFile as Nr, realpath as rn } from "fs/promises";
import {
  basename as Ke,
  dirname as qe,
  isAbsolute as on,
  join as pe,
  relative as sn,
  sep as Dr,
  win32 as Br,
} from "path";
var rB = 5000;
import { isAbsolute as Rn } from "path";
function Y9n(e) {
  let n = {};
  for (let o of ["GIT_CONFIG_GLOBAL", "GIT_CONFIG_SYSTEM"]) {
    let u = kE(e, o);
    if (u !== void 0) n[o] = u;
  }
  let r = kE(e, "GIT_CONFIG_COUNT"),
    i = Number(r);
  if (r === void 0 || !Number.isInteger(i) || i <= 0) return { env: n, count: void 0 };
  n.GIT_CONFIG_COUNT = r;
  for (let o = 0; o < i; o++) {
    let u = kE(e, `GIT_CONFIG_KEY_${o}`);
    if (u === void 0) break;
    n[`GIT_CONFIG_KEY_${o}`] = u;
    let l = kE(e, `GIT_CONFIG_VALUE_${o}`);
    if (l !== void 0) n[`GIT_CONFIG_VALUE_${o}`] = l;
  }
  return { env: n, count: r };
}
var _n =
  /^http\.(?:.*\.)?(?:ssl(?:cainfo|capath|verify|version|cipherlist|backend|try)|schannel(?:checkrevoke|usesslcainfo)|pinnedpubkey|proxysslcainfo)$/i;
function M1s() {
  let { env: e, count: n } = Y9n(fst()),
    r = [];
  for (let i = 0; i < Number(n ?? 0); i++) {
    let o = e[`GIT_CONFIG_KEY_${i}`],
      u = e[`GIT_CONFIG_VALUE_${i}`];
    if (o === void 0) break;
    if (u !== void 0 && _n.test(o)) r.push([o, u]);
  }
  return r.length === 0 ? {} : io(a1(void 0, r), (i) => i !== void 0);
}
function cvn(e, n) {
  return O3l(e, { ...M1s(), ...n });
}
async function tt(e, n, r, i) {
  if (Me.isSandboxingEnabled()) return (a("self_hosted_diff_ignore_check", "sandbox_on"), null);
  let o = fst(),
    u = kE(o, "GIT_CONFIG_PARAMETERS"),
    l = { ...Y9n(o).env, ...(u !== void 0 && { GIT_CONFIG_PARAMETERS: u }) };
  if ([l.GIT_CONFIG_GLOBAL, l.GIT_CONFIG_SYSTEM].some((g) => g !== void 0 && g !== "" && !Rn(g)))
    return (a("self_hosted_diff_ignore_check", "relative_operator_config"), null);
  let f = { GIT_CONFIG_NOSYSTEM: kE(o, "GIT_CONFIG_NOSYSTEM") ?? "0" };
  for (let g of Object.keys(l).length > 0 ? [f, { ...l, ...f }] : [f]) {
    let {
      exitCode: h,
      stdout: w,
      stderr: y,
    } = await i(
      [
        "--literal-pathspecs",
        "--no-optional-locks",
        "ls-files",
        "--others",
        "--exclude-standard",
        "-z",
        "--",
        n,
      ],
      { config: g },
    );
    if (
      h !== 0 ||
      (w !== "" && w !== `${n}\x00`) ||
      /^warning: (?:unable to access |ignoring excessively large pattern )/m.test(y)
    )
      return (a("self_hosted_diff_ignore_check", "no_answer"), null);
    if (w === "") return (c("self_hosted_diff_ignore_check"), null);
  }
  let m = await CV(e, r, { oneName: !0 });
  if (m === null) a("self_hosted_diff_ignore_check", "file_not_read");
  else c("self_hosted_diff_ignore_check");
  return m;
}
import { resolve as En } from "path";
async function zLt(
  e,
  n,
  r = {},
  {
    timeout: i,
    abortSignal: o,
    withoutControllingTerminal: u,
    waitForExitAfterKill: l,
    maxBuffer: f,
    stripFinalNewline: m,
    programs: g,
    input: h,
    lazyFetch: w,
    fetchesFrom: y,
    ownConfigAsJudged: x,
    afterEachRead: _,
    repository: k,
  } = {},
) {
  let R = y === void 0 ? void 0 : vn(y);
  if (R === null)
    return de(
      "remote_name_not_plain",
      "the remote's name must begin with a letter or a digit and contain only letters, digits, '.', '_' and '-'",
    );
  let O = [...n],
    v = x?.map(([T, P]) => [T, P]);
  if (R !== void 0 && !On(O, R))
    throw new A(
      `materializeWorkTree: with fetchesFrom, the arguments must be -c pairs if any, then fetch or ls-remote, then options, then --end-of-options, then that remote's name. Each option must carry its value after '=' (--depth=1), begin with --no-, or be one of ${[...ot].join(", ")}. A fetch needs --no-recurse-submodules. No option may begin with --rec.`,
      "partial-clone lane called with fetchesFrom and a command that is not in the form it requires",
    );
  let F = k ?? vx(e),
    N = g === void 0 ? void 0 : Tn(g),
    B = { value: !1 },
    I = await kte(e, { envPins: r, pin: F, ...Ce(N, _, B) });
  if (B.value) return de("repository_moved_between_reads", at);
  if (!I.ok) return de(I.reason, Dde(I));
  if (o?.aborted) return de("aborted", st);
  return ut(
    dt,
    e,
    O,
    r,
    I.entries,
    {
      timeout: i,
      abortSignal: o,
      withoutControllingTerminal: u,
      waitForExitAfterKill: l,
      maxBuffer: f,
      stripFinalNewline: m,
      repository: F,
    },
    {
      programs: N,
      input: h,
      lazyFetch: w,
      fetchesFrom: R,
      ownConfigAsJudged: v,
      ...(_ !== void 0 && { afterEachRead: _ }),
    },
  );
}
function C8t(e, n, r = {}, i = {}) {
  let o = n[rt(n)];
  if (o === void 0 || !xn.has(o))
    throw new A(
      `gitInOwnWorkTree runs reads only, not git ${o ?? "(no subcommand)"}`,
      "gitInOwnWorkTree called with a non-read git subcommand",
    );
  return ut(At, e, n, r, null, i);
}
function rt(e) {
  return e.findIndex((n, r) => !n.startsWith("-") && (r === 0 || e[r - 1] !== "-c"));
}
var xn = new Set(["diff", "format-patch", "log", "show"]),
  it = ["https", "ssh"];
function D1s(e) {
  return it.includes(Te(e));
}
function Te(e) {
  let n = /^[A-Za-z0-9][A-Za-z0-9+.-]*(?=::)/.exec(e)?.[0];
  if (n !== void 0) return n;
  let r = /^([a-z][a-z0-9+.-]*):\/\//i.exec(e)?.[1];
  if (r !== void 0) return r === "git+ssh" || r === "ssh+git" ? "ssh" : r;
  let i = e.indexOf(":"),
    o = e.indexOf("/");
  return i === -1 || (o !== -1 && o < i) || (E() === "windows" && /^[A-Za-z]:[\\/]/.test(e))
    ? "file"
    : "ssh";
}
var kn = /^fatal: transport '([A-Za-z][A-Za-z0-9+.-]{0,31})' not allowed$/m;
function vn(e) {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(e) ? e : null;
}
var ot = new Set(["--stdin", "--negotiate-only", "--refs", "--heads", "--quiet"]);
function On(e, n) {
  let r = rt(e),
    i = e.indexOf("--end-of-options"),
    o = e.slice(r + 1, i);
  return (
    e.slice(0, r).every((u, l) => l % 2 === 1 || u === "-c") &&
    ["fetch", "ls-remote"].includes(e[r] ?? "") &&
    i > r &&
    o.every((u) => /^--no-[a-z]|^--[a-z][a-z-]*=/.test(u) || ot.has(u)) &&
    (e[r] === "ls-remote" || o.includes("--no-recurse-submodules")) &&
    !o.some((u) => u.startsWith("--rec")) &&
    e[i + 1] === n
  );
}
var An = { stdout: "", stderr: "", code: 1 },
  st = "the operation was cancelled before it started",
  at = "the repository's git directories changed while Claude Code read its git config";
function de(e, n) {
  return {
    stdout: "",
    stderr: `git was not run: ${n}.
`,
    code: 1,
    lane: { kind: "not_started", why: e },
  };
}
function Tn(e) {
  return {
    base: e.base,
    buildInvocation: (n, r) => {
      let i = e.buildInvocation([...n], { dir: r.dir, env: { ...r.env } }),
        o = { file: i.file, args: [...i.args], cwd: i.cwd, env: { ...i.env } };
      if (!EJe(o.file) || F$e(o.file, [], o.env) === null)
        throw new A(
          "programs.buildInvocation must return an absolute path to a file named git",
          "partial-clone lane called with programs whose file is not an absolute path to git",
        );
      if (
        ![[], ["-C", r.dir], ["-C", En(r.dir)]].some((u) => Lt(o.args, [...u, ...n])) ||
        Object.keys(r.env).some((u) =>
          Object.hasOwn(o.env, u) ? o.env[u] !== r.env[u] : !/^(?:OLD)?PWD$/i.test(u),
        ) ||
        Object.keys(o.env).some((u) => !Object.hasOwn(r.env, u))
      )
        throw new A(
          "programs.buildInvocation must return the environment it was handed, less at most PWD and OLDPWD, and the arguments it was handed, with nothing before them but -C and the directory it was handed; it changed the environment or the arguments",
          "partial-clone lane called with programs that do not keep the environment and arguments handed to them",
        );
      return o;
    },
  };
}
function Ie(e, n, r, i) {
  return e === void 0
    ? { file: n(), args: [...r], cwd: i.dir, env: i.env }
    : e.buildInvocation(r, i);
}
function Ce(e, n, r) {
  let i = In(e),
    o = i.run ?? Ora;
  return n === void 0
    ? i
    : {
        ...i,
        run: async (u, l) => {
          if (r.value) return { code: 1, stdout: "", stderr: "" };
          let f = await o(u, l);
          if (!(await n())) r.value = !0;
          return f;
        },
      };
}
function In(e) {
  return e === void 0
    ? {}
    : {
        base: e.base,
        run: (n, { cwd: r, env: i, extendEnv: o, ...u }) =>
          ujt(e.buildInvocation(n, { dir: r, env: i }), { ...u, stdin: "ignore" }),
      };
}
async function ut(
  e,
  n,
  r,
  i,
  o,
  { repository: u, ...l },
  {
    programs: f,
    input: m,
    lazyFetch: g,
    fetchesFrom: h,
    ownConfigAsJudged: w,
    afterEachRead: y,
  } = {},
) {
  let x = m === void 0 ? { stdin: "ignore" } : { input: m },
    k =
      h === void 0
        ? await (() => {
            let P = Ie(f, Wt, r, {
              dir: n,
              env: es(
                { ...i, ...mt(o === null ? [] : pt([], o, [])) },
                { repository: u, base: f?.base, userLocale: !0 },
              ),
            });
            return e(P.file, P.args, {
              ...l,
              cwd: P.cwd,
              env: P.env,
              ...(f !== void 0 && { extendEnv: !1 }),
              ...x,
            });
          })()
        : An;
  if (k.code === 0) return { ...k, lane: { kind: "first_attempt_succeeded" } };
  let R = () => (h === void 0 ? { ...k, lane: { kind: "first_attempt_cut" } } : de("aborted", st));
  if (
    k.timedOut ||
    k.maxBufferExceeded ||
    l.abortSignal?.aborted ||
    (l.withoutControllingTerminal === !0 && nm())
  )
    return R();
  let O = u ?? vx(lo(n) ?? n),
    v = await Fn(n, i, {
      repoFiltersOff: o !== null,
      repository: O,
      programs: f,
      lazyFetch: g,
      fetchesFrom: h,
      ownConfigAsJudged: w,
      afterEachRead: y,
    });
  if (o !== null && l.abortSignal?.aborted) return R();
  if (!v.retry)
    return {
      ...(v.forgone === void 0
        ? k
        : Ae(
            k,
            h === void 0
              ? `No lazy fetch from the promisor remote was attempted: ${v.forgone}.`
              : `The remote ${h} was not contacted: ${v.forgone}.`,
          )),
      lane: { kind: "forgone", why: v.why },
    };
  t(
    h === void 0
      ? `[git] ${n} is a partial clone: retrying with ${g === "off" ? `lazy fetch off, over ${v.transports.join(" or ")}` : "a constrained lazy fetch"}`
      : `[git] ${n}: contacting the remote ${h}, over ${v.transports.join(" or ")}`,
  );
  let F = Ie(f, () => v.git, r, {
      dir: n,
      env: es({ ...i, ...v.env }, { base: v.operatorEnv, repository: O }),
    }),
    N = {
      ...(await e(F.file, F.args, { ...l, cwd: F.cwd, env: F.env, extendEnv: !1, ...x })),
      lane: { kind: "retried" },
    };
  if (N.code === 0) return N;
  let B = v.promisorUrl === void 0 ? void 0 : od(bis(gln(v.promisorUrl)), Pn),
    I = N,
    T = kn.exec(N.stderr)?.[1];
  if (T !== void 0 && !v.transports.includes(T)) {
    let P = v.transports.join(" or ");
    I = Ae(
      I,
      h === void 0
        ? `Nothing was fetched: a partial clone's lazy fetch runs over ${P} only, and the promisor remote the repository's own config names, ${B ?? "one it does not spell out"}, is reached over ${T}${v.promisorUrl !== void 0 && v.transports.includes(Te(v.promisorUrl)) ? ", not the transport that URL spells \u2014 a url.<base>.insteadOf rule in your git configuration, or a second promisor URL in the repository's, would account for that" : ""}.`
        : `The remote ${h} was not contacted: this command runs over ${P} only, and the URL the repository's own config gives it, ${B ?? "one it does not spell out"}, is reached over ${T}${v.promisorUrl !== void 0 && v.transports.includes(Te(v.promisorUrl)) ? `, not the transport that URL spells. A url.<base>.insteadOf rule, or a remote.${h}.url, in your own git configuration would account for that` : ""}.`,
    );
  }
  if (v.userUnscopedExtraHeader)
    I = Ae(
      I,
      h === void 0
        ? `The lazy fetch did not send your unscoped http.extraHeader: it would go to whichever host the repository's own config names as its promisor remote, here ${B ?? "one it does not spell out"}. Only if you recognize and trust that host, scope the header to it (http.<that url>.extraHeader); otherwise leave it as it is.`
        : `The command did not send your unscoped http.extraHeader: it would go to whichever host the repository's own config gives for the remote ${h}, here ${B ?? "one it does not spell out"}. Only if you recognize and trust that host, scope the header to it (http.<that url>.extraHeader); otherwise leave it as it is.`,
    );
  return { ...I, stderrOfGitAlone: N.stderr };
}
var lt =
    /^(?:http\..*|url\..*\.(?:insteadof|pushinsteadof)|remote\..*\.(?:proxy|proxyauthmethod|uploadpack|receivepack|vcs)|credential\..*|core\.(?:sshcommand|askpass|gitproxy|alternaterefscommand|alternaterefsprefixes)|protocol\..*|fetch\.bundleuri|transfer\.bundleuri|bundle\..*|gpg\..*|ssh\..*)$/s,
  ft =
    /^(?:http\.(?:postbuffer|version|lowspeedlimit|lowspeedtime|maxrequests|minsessions|maxrequestbuffer)|protocol\.version)$/s,
  ct = /^alias\.\.?credential-/;
function _1l(e) {
  let n = ort(e);
  return (lt.test(n) && !ft.test(n)) || ct.test(n);
}
var Cn = "tengu_tidy_truffle",
  Pn = { head: 70, tail: 20 };
function Ae(e, n) {
  let r = e.stderr.replace(/\n*$/, "");
  return {
    ...e,
    stderr: `${r}${
      r === ""
        ? ""
        : `
`
    }${n}
`,
  };
}
function pt(e, n, r) {
  return [
    ["credential.helper", ""],
    ...e,
    ["http.extraheader", ""],
    ["core.protectNTFS", "true"],
    ["core.protectHFS", "true"],
    ...r,
    ...ZUo(r7t(n.map(([i]) => i))),
  ];
}
function mt(e, n) {
  return e.length === 0 ? {} : io(a1(n, e), (r) => r !== void 0);
}
async function Fn(
  e,
  n,
  {
    repoFiltersOff: r,
    repository: i,
    programs: o,
    lazyFetch: u,
    fetchesFrom: l,
    ownConfigAsJudged: f,
    afterEachRead: m,
  },
) {
  let g = { value: !1 },
    h = { retry: !1, why: "repository_moved_between_reads", forgone: at },
    w = l ?? (await Dn(e, i, o));
  if (l === void 0 && m !== void 0 && !(await m())) return h;
  if (w === null || w === void 0)
    return { retry: !1, why: w === null ? "no_promisor_remote" : "promisor_remote_unread" };
  let y = Bn(o?.base ?? fst()),
    x = o === void 0 ? Afe("git", y.PATH ?? "") : "";
  if (x === null)
    return {
      retry: !1,
      why: "no_git_on_absolute_path",
      forgone:
        "no git executable is on an absolute PATH entry of the environment Claude Code was launched with",
    };
  let _ = process.env,
    k = kE(_, "GIT_NO_LAZY_FETCH") ?? kE(y, "GIT_NO_LAZY_FETCH");
  if (
    [_, y].some((D) => {
      let j = kE(D, "GIT_NO_LAZY_FETCH");
      return j !== void 0 && Le(j);
    })
  )
    return {
      retry: !1,
      why: "lazy_fetch_switched_off",
      forgone:
        l === void 0
          ? "GIT_NO_LAZY_FETCH is set"
          : "GIT_NO_LAZY_FETCH is set, which switches this command off too",
    };
  let R = [_, y].reduce((D, j) => {
    let ee = kE(j, "GIT_ALLOW_PROTOCOL")?.split(":");
    return ee === void 0 ? D : D.filter((ue) => ee.includes(ue));
  }, it);
  if (R.length === 0)
    return {
      retry: !1,
      why: "no_transport_admitted",
      forgone: "GIT_ALLOW_PROTOCOL admits neither https nor ssh",
    };
  let O = Y9n(y),
    v = await gt(
      e,
      [
        "--get-regexp",
        l === void 0
          ? "^remote\\..*\\.(uploadpack|vcs)$"
          : `^(remote\\..*\\.(uploadpack|vcs)|remotes\\.${Wo(l)})$`,
      ],
      i,
      O.env,
      y,
      o,
    );
  if (m !== void 0 && !(await m())) return h;
  if (!(v.exitCode === 1 && v.error === void 0 && !v.timedOut && !v.maxBufferExceeded)) {
    if (l !== void 0 && v.stdout.split("\x00").some((D) => D.startsWith("remotes."))) return nt(l);
    return {
      retry: !1,
      why: v.code === 0 ? "remote_names_a_program" : "remote_programs_unread",
      forgone:
        v.code === 0
          ? "a remote names an upload-pack or vcs program"
          : "git's configuration could not be read for a remote's upload-pack or vcs program",
    };
  }
  let N = await kte(e, { envPins: n, pin: i, ...Ce(o, m, g) });
  if (g.value) return h;
  if (!N.ok) return { retry: !1, why: N.reason, forgone: Dde(N) };
  if (f !== void 0 && ![f, [...f, ...f]].some((D) => Lt(N.entries, D)))
    return {
      retry: !1,
      why: "config_changed_after_checks",
      forgone: "the repository's git config changed after Claude Code checked it",
    };
  let B = N.entries.find(([D]) => {
    let j = ort(D);
    return (lt.test(j) && !ft.test(j)) || (ct.test(j) && X(Cn, { safe: !0 }));
  });
  if (B !== void 0)
    return {
      retry: !1,
      why: "repository_steers_the_fetch",
      forgone: `the repository's own git config sets ${uSt(B[0])} (${eBo})`,
    };
  if (l !== void 0 && N.entries.some(([D]) => ort(D) === ort(`remotes.${l}`))) return nt(l);
  let I = l === void 0 ? void 0 : Ln(N.entries, l);
  if (I === null)
    return {
      retry: !1,
      why: "named_remote_without_url",
      forgone: `the repository's own git config must set remote.${l}.url, and to no empty value`,
    };
  let T = await fSt(
    e,
    "^(credential\\.(.*\\.)?helper|core\\.sshcommand|ssh\\.variant|http\\.extraheader)$",
    { envPins: { ...n, ...O.env }, base: y, repository: i, buildInvocation: o?.buildInvocation },
  );
  if (m !== void 0 && !(await m())) return h;
  if (T === null)
    return {
      retry: !1,
      why: "user_config_unread",
      forgone: "your own git configuration could not be read",
    };
  let [P, U] = jl(T, ([D]) => D === "core.sshcommand"),
    [V, G] = jl(U, ([D]) => D === "ssh.variant"),
    [H, Y] = jl(G, ([D]) => D === "http.extraheader"),
    z = kE(y, "GIT_SSH_VARIANT"),
    M = V.at(-1)?.[1],
    K = z ?? M,
    Q = J0n(z === void 0 && M !== void 0 ? { ...y, GIT_SSH_VARIANT: M } : y, P.at(-1)?.[1]),
    q = await kte(e, { envPins: n, pin: i, ...Ce(o, m, g) });
  if (g.value) return h;
  if (!q.ok || !Lt(q.entries, N.entries))
    return {
      retry: !1,
      why: q.ok ? "config_changed_during_vet" : q.reason,
      forgone: "the repository's git config changed while it was being vetted",
    };
  return {
    retry: !0,
    operatorEnv: y,
    git: x,
    transports: R,
    env: {
      GIT_NO_LAZY_FETCH: u === "off" || l !== void 0 ? "1" : (k ?? "0"),
      GIT_ALLOW_PROTOCOL: R.join(":"),
      GIT_SSH_COMMAND: asn(VKe(), Q.command),
      GIT_SSH_VARIANT: WXo(K, Q.command),
      GIT_ASKPASS: n.GIT_ASKPASS ?? kE(y, "GIT_ASKPASS") ?? "",
      SSH_ASKPASS: n.SSH_ASKPASS ?? kE(y, "SSH_ASKPASS") ?? "",
      ...O.env,
      ...mt(pt(Y, r ? q.entries : [], [["core.alternateRefsCommand", ":"]]), O.count),
    },
    userUnscopedExtraHeader: H.length > 0,
    promisorUrl: I ?? q.entries.findLast(([D]) => D === `remote.${w}.url`)?.[1] ?? void 0,
  };
}
function nt(e) {
  return {
    retry: !1,
    why: "named_remote_is_a_group",
    forgone: `git's configuration sets remotes.${e}, which makes that name a group of remotes`,
  };
}
function Ln(e, n) {
  let r = e.filter(([i]) => i === `remote.${n}.url`).map(([, i]) => i);
  return r.every((i) => i !== null && i !== "") ? (r[0] ?? null) : null;
}
var Nn = /^remote\.(.*)\.(promisor|partialclonefilter)$/s;
async function Dn(e, n, r) {
  let i = await OQi(e, n, r);
  return i === null || i === void 0 ? i : (i.extension ?? i.remotes[0] ?? null);
}
async function OQi(e, n = vx(e), r) {
  let i = await gt(
    e,
    ["--get-regexp", "^(extensions\\.partialclone|remote\\..*\\.(promisor|partialclonefilter))$"],
    n,
    {},
    r?.base,
    r,
  );
  if (i.code !== 0) return i.exitCode === 1 ? null : void 0;
  let o = null,
    u = [];
  for (let l of i.stdout.split("\x00")) {
    let f = l.indexOf(`
`),
      m = f === -1 ? l : l.slice(0, f),
      g = f === -1 ? "true" : l.slice(f + 1);
    if (m === "extensions.partialclone") {
      o = g === "" ? o : g;
      continue;
    }
    let [, h, w] = Nn.exec(m) ?? [];
    if (
      h !== void 0 &&
      !u.includes(h) &&
      (w === "partialclonefilter" || !["false", "no", "off", "0", ""].includes(g.toLowerCase()))
    )
      u.push(h);
  }
  return { extension: o, remotes: u };
}
function gt(e, n, r, i, o, u) {
  let l = Ie(u, Wt, [...zn, "config", "--includes", "--null", ...n], {
    dir: e,
    env: es(i, { base: o, repository: r }),
  });
  return dt(l.file, l.args, {
    cwd: l.cwd,
    env: l.env,
    ...(o !== void 0 && { extendEnv: !1 }),
    timeout: 5000,
    preserveOutputOnError: !1,
    stdin: "ignore",
  });
}
function Bn(e) {
  let n = { ...e },
    r = E() === "windows";
  for (let i of Object.keys(n)) if (i === "PATH" || (r && i.toUpperCase() === "PATH")) delete n[i];
  return ((n.PATH = wut(Si(e, "PATH") ?? "")), n);
}
async function Pe(e, n, r) {
  if (!QUo()) return [];
  let i = (u, l) => dt(Wt(), u, { ...l, abortSignal: r, stdin: "ignore" });
  if (n.pin !== void 0) {
    let u = await i([...zn, "rev-parse", "--absolute-git-dir"], {
      cwd: e,
      env: es(),
      timeout: rB,
      maxBuffer: 65536,
    });
    if (u.code !== 0 || fp(u.stdout.trim()) !== fp(n.pin.gitDir))
      return (
        t(`[git] Showed no diff for ${e}: git refused this repository, or found a different one`),
        null
      );
  }
  let o = await NJ(e, {
    ...n,
    run: i,
    timeoutMs: rB,
    movesNoLfsObjects: !0,
    refusesUnvettable: Pra(),
  });
  if (o.ok && o.args.join(" ").length <= qEn) return o.args;
  return (
    t(
      `[git] Showed no diff for ${e}: the filters in its git config could not all be checked and switched off (${o.ok ? "too many" : o.reason})`,
    ),
    null
  );
}
import { createHash as zt } from "crypto";
import { lstat as Ue, open as jt, readlink as sr } from "fs/promises";
import { sep as ye } from "path";
function yt(e, n) {
  let r = e?.eol;
  return (
    ht(e?.text) ??
    ht(e?.crlf) ??
    (r === "lf" || r === "crlf"
      ? "always"
      : n?.toLowerCase() === "input" || le(n) === !0
        ? "if-text"
        : "never")
  );
}
function ht(e) {
  switch (e) {
    case "set":
    case "input":
      return "always";
    case "unset":
      return "never";
    case "auto":
      return "if-text";
    default:
      return null;
  }
}
function le(e) {
  switch (e?.toLowerCase()) {
    case "true":
    case "yes":
    case "on":
      return !0;
    case "false":
    case "no":
    case "off":
    case "":
      return !1;
    default: {
      let n = /^\s*[+-]?(?:0x([0-9a-f]+)|(\d+))[kmg]?$/i.exec(e ?? "");
      return n === null ? null : /[^0]/.test(n[1] ?? n[2]);
    }
  }
}
var wt = 13,
  Fe = 10;
function St(e) {
  let n = 0,
    r = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    if (o === wt) {
      if (e[i + 1] !== Fe) return !0;
      i++;
    } else if (o === 0) return !0;
    else if (o === Fe) continue;
    else if (o === 127 || (o < 32 && o !== 8 && o !== 9 && o !== 12 && o !== 27)) r++;
    else n++;
  }
  if (e.at(-1) === 26) r--;
  return n >> 7 < r;
}
function IQi(e) {
  let n = e.indexOf(`\r
`);
  if (n === -1) return null;
  let r = Buffer.allocUnsafe(e.length - 1);
  e.copy(r, 0, 0, n);
  let i = n;
  for (let o = n; o < e.length; o++) if (e[o] !== wt || e[o + 1] !== Fe) r[i++] = e[o];
  return r.subarray(0, i);
}
function bt(e, n, r) {
  if (
    n === "never" ||
    (n === "if-text" &&
      (St(e) ||
        (r !== void 0 &&
          r.includes(`\r
`) &&
          !St(r))))
  )
    return null;
  return IQi(e);
}
function _t(e) {
  let n = e.split("\x00");
  if (n.pop() !== "" || n.length % 3 !== 0) return null;
  let r = new Map();
  for (let i = 0; i < n.length; i += 3) {
    let o = n[i],
      u = r.get(o);
    if (u === void 0) (u = Object.create(null)), r.set(o, u);
    u[n[i + 1]] = n[i + 2];
  }
  return r;
}
import { createHash as vt } from "crypto";
var Gn = 1e6,
  Ot = 67108864,
  Mn = 1024,
  he = { sha1: 20, sha256: 32 },
  Rt = 8388608,
  De = 12,
  Un = 8,
  $n = 20,
  Hn = 24,
  Wn = 36,
  Ne = 40,
  jn = 32768,
  Yn = 16384,
  Be = 4095,
  Et = 16384,
  xt = 8192,
  Kn = new Map([
    [33188, "file"],
    [33261, "executable"],
    [40960, "symlink"],
    [57344, "gitlink"],
  ]),
  Xn = [0, 1, 2, 3],
  Z = 8,
  qn = Buffer.alloc(0),
  Vn = 47,
  kt = 46;
async function Tt(e, n, r) {
  if (r.aborted) return { refused: "aborted" };
  let i = e.length - he[n];
  if (i < De || e.toString("latin1", 0, 4) !== "DIRC") return { refused: "malformed" };
  let o = e.readUInt32BE(4);
  if (o !== 2 && o !== 3 && o !== 4) return { refused: "unsupported" };
  let u = e.readUInt32BE(8);
  if (u > Gn) return { refused: "too-large" };
  let l = e.subarray(0, i);
  if (!Ge(e, i, e.length) && !(await or(l, n)).equals(e.subarray(i)))
    return { refused: "wrong-checksum" };
  if (r.aborted) return { refused: "aborted" };
  let f = [],
    m = [],
    g = [],
    h = De,
    w = 0;
  while (f.length < u) {
    if (f.length % Mn === 0) await Ct();
    if (r.aborted) return { refused: "aborted" };
    m.push(h);
    let x = Zn(l, h, o, he[n], f.at(-1)?.pathBytes ?? qn);
    if (typeof x === "string") return { refused: x };
    if (((w += x.entry.pathBytes.length), w > Ot)) return { refused: "too-large" };
    f.push(x.entry), g.push(x.kept), (h = x.next);
  }
  let y = rr(l, h) ?? ir(l, h, m, g, n);
  if (y !== null) return { refused: y };
  return f.every((x, _) => tr(x.pathBytes) && (_ === 0 || nr(f[_ - 1], x)))
    ? { entries: f }
    : { refused: "malformed" };
}
function Zn(e, n, r, i, o) {
  let u = n + Ne + i;
  if (u + 4 > e.length) return "malformed";
  let l = e.readUInt16BE(u),
    f = (l & Yn) !== 0,
    m = f ? e.readUInt16BE(u + 2) : 0;
  if ((m & ~(Et | xt)) !== 0 || (f && (r === 2 || m === 0))) return "unsupported";
  let g = Kn.get(e.readUInt32BE(n + Hn));
  if (g === void 0 || Ge(e, n + Ne, u)) return "unsupported";
  let h = u + (f ? 4 : 2),
    w = l & Be,
    y = r === 4 ? Qn(e, h, o) : Jn(e, n, h, w);
  if (typeof y === "string") return y;
  if (Math.min(y.pathBytes.length, Be) !== w) return "malformed";
  return {
    entry: {
      pathBytes: y.pathBytes,
      kind: g,
      id: e.toString("hex", n + Ne, u),
      stage: Xn[(l >> 12) & 3],
      isSkipWorktree: (m & Et) !== 0,
      isIntentToAdd: (m & xt) !== 0,
      stat: {
        changedSeconds: e.readUInt32BE(n),
        modifiedSeconds: e.readUInt32BE(n + Un),
        inode: e.readUInt32BE(n + $n),
        size: e.readUInt32BE(n + Wn),
        isAssumedUnchanged: (l & jn) !== 0,
      },
    },
    next: y.next,
    kept: y.kept ?? 0,
  };
}
function Jn(e, n, r, i) {
  let o = i < Be ? r + i : e.indexOf(0, r);
  if (o === -1) return "malformed";
  let u = n + ((o - n + 8) & -8);
  return u <= e.length && Ge(e, o, u) ? { pathBytes: e.subarray(r, o), next: u } : "malformed";
}
function Qn(e, n, r) {
  let i = er(e, n, r.length),
    o = i === null ? -1 : e.indexOf(0, i.next);
  if (i === null || o === -1) return "malformed";
  let u = r.length - i.value;
  if (u + o - i.next > Ot) return "too-large";
  return {
    pathBytes: Buffer.concat([r.subarray(0, u), e.subarray(i.next, o)]),
    next: o + 1,
    kept: u,
  };
}
function er(e, n, r) {
  let i = -1;
  for (let o = n; o < e.length; o++) {
    if (((i = (i + 1) * 128 + (e[o] & 127)), i > r)) return null;
    if ((e[o] & 128) === 0) return { value: i, next: o + 1 };
  }
  return null;
}
function tr(e) {
  let n = 0;
  for (let r = 0; r <= e.length; r++)
    if (r === e.length || e[r] === Vn) {
      let i = r - n;
      if (i === 0 || (e[n] === kt && (i === 1 || (i === 2 && e[n + 1] === kt)))) return !1;
      n = r + 1;
    } else if (e[r] === 0) return !1;
  return !0;
}
function nr(e, n) {
  let r = Buffer.compare(e.pathBytes, n.pathBytes);
  return r < 0 || (r === 0 && e.stage < n.stage);
}
function rr(e, n) {
  let r = n;
  while (r < e.length) {
    if (r + Z > e.length) return "malformed";
    if (e[r] < 65 || e[r] > 90) return "unsupported";
    r += Z + e.readUInt32BE(r + 4);
  }
  return r === e.length ? null : "malformed";
}
function ir(e, n, r, i, o) {
  let u = he[o],
    l = (O) => {
      let v = e.length - Z - 4 - O;
      return (
        v >= De && e.toString("latin1", v, v + 4) === "EOIE" && e.readUInt32BE(v + 4) === 4 + O
      );
    },
    f = Object.values(he).some((O) => O !== u && l(O)),
    m = l(u);
  if (f) return "unsupported";
  let g = [];
  for (let O = n; O < e.length; ) {
    let v = e.readUInt32BE(O + 4);
    g.push({ name: e.toString("latin1", O, O + 4), at: O, size: v }), (O += Z + v);
  }
  let h = g.at(-1),
    w = e.length - Z - 4 - u;
  if (m) {
    if (h?.at !== w || h.name !== "EOIE") return "unsupported";
    let O = vt(o);
    for (let F of g.slice(0, -1)) O.update(e.subarray(F.at, F.at + Z));
    let v = w + Z;
    if (e.readUInt32BE(v) !== n || !O.digest().equals(e.subarray(v + 4, v + 4 + u)))
      return "unsupported";
  }
  let y = g.filter((O) => O.name === "IEOT");
  if (y[0] === void 0) return null;
  if (!m || y.length > 1) return "unsupported";
  let { at: x, size: _ } = y[0],
    k = x + Z;
  if (_ < 4 || (_ - 4) % 8 !== 0 || e.readUInt32BE(k) !== 1) return "unsupported";
  let R = 0;
  for (let O = k + 4; O < k + _; O += 8) {
    if (e.readUInt32BE(O) !== r[R] || (i[R] ?? 0) > 0) return "unsupported";
    R += e.readUInt32BE(O + 4);
  }
  return R === r.length ? null : "unsupported";
}
function Ge(e, n, r) {
  for (let i = n; i < r; i++) if (e[i] !== 0) return !1;
  return !0;
}
async function or(e, n) {
  let r = vt(n);
  for (let i = 0; i < e.length; i += Rt) r.update(e.subarray(i, i + Rt)), await Ct();
  return r.digest();
}
function Ct() {
  return new Promise((e) => setImmediate(e));
}
var ar = 268435456,
  ur = 100663296,
  Yt = 1e7,
  Kt = 67108864,
  ne = 500,
  dr = 40000000,
  lr = 200000000,
  fr = 2000000,
  Pt = 32,
  cr = 5000000,
  Ft = 256,
  pr = 1048576,
  mr = 8000,
  $e = 33188,
  He = 33261,
  We = 40960,
  ze = 57344,
  Nt = 61440,
  je = { file: $e, executable: He, symlink: We, gitlink: ze },
  gr =
    "^(core\\.(autocrlf|filemode|symlinks|trustctime|checkstat|quotepath|sparsecheckout)|sparse\\.expectfilesoutsideofpatterns|extensions\\.objectformat)$";
async function Ye(e, n, r, i, o, u = ye === "\\") {
  let l = { repoDir: e, onWindows: u, spawn: n, signal: o, deadline: Date.now() + i },
    f = Dt.get(n);
  if (f === void 0) (f = Sr(l)), Dt.set(n, f);
  let [m, g] = await Promise.all([f, r.from === "commit" ? _r(l, r.revision) : new Map()]);
  if (!m || !g) return null;
  let { settings: h, index: w } = m;
  if (r.to === "work-tree") m.workTree ??= Rr(l, h, w).catch(() => null);
  let y = r.to === "index" ? { sides: w.sides, unseen: new Set() } : await m.workTree;
  if (!y) return null;
  let { sides: x, unseen: _ } = y,
    k =
      r.from === "index"
        ? new Map(
            [...w.sides, ...Array.from(w.intended).filter(([G]) => !x.has(G))].filter(
              ([G]) => !_.has(G),
            ),
          )
        : g,
    R = [];
  for (let [G, H] of x) {
    let Y = k.get(G);
    if (Y?.mode !== H.mode || Y?.id !== H.id || H.bytes !== void 0) R.push(G);
  }
  for (let G of k.keys()) if (!x.has(G)) R.push(G);
  R.sort();
  let O = new Map();
  if (
    (
      await Promise.all(R.map((G) => qt(l.repoDir, ie(G), O, l.onWindows).catch(() => !0)))
    ).includes(!0)
  )
    return null;
  let F = await vr(l, R);
  if (F === null) return null;
  let N = _e(Buffer.alloc(0), h.objectFormat),
    B = [],
    I = [],
    T = { bytes: 0 },
    P = 0,
    U = lr,
    V = 0;
  for (let G = 0; G < R.length; G += ne) {
    let H = R.slice(G, G + ne);
    if ((await new Promise((z) => setImmediate(z)), we(l))) P = ne;
    let Y =
      P < ne
        ? await Or(
            l,
            H.flatMap((z) =>
              [k.get(z), x.get(z), w.sides.get(z)].flatMap((M) =>
                M !== void 0 && M.mode !== ze && !M.bytes && !M.uncounted && M.id !== N
                  ? [M.id]
                  : [],
              ),
            ),
            T,
          )
        : new Map();
    if (Y === null) return null;
    Y.set(N, "");
    for (let z of H) {
      let M = F.get(z),
        K = k.get(z),
        Q = x.get(z),
        q = w.sides.get(z)?.id ?? "",
        D = Ar(
          Q,
          yt(M, h.autocrlf),
          Y.get(q) ?? (Q?.id === q ? Q.bytes?.toString("latin1") : void 0),
          h.objectFormat,
        );
      if (K?.mode === D?.mode && K?.id === D?.id) continue;
      let [j, ee] = [Gt(K, Y), Gt(D, Y)],
        ue = Fr(z, h.quotesPaths);
      if (
        (B.push(hr(K, D, ue)),
        P >= ne || j === null || ee === null || Mt(K, j, M?.diff) || Mt(D, ee, M?.diff))
      ) {
        I.push(`-	-	${ue}`);
        continue;
      }
      let ve = Math.min(dr, U),
        Oe = { left: ve },
        { added: hn, removed: Sn } = Tr(j, ee, Oe);
      if (
        (I.push(`${hn}	${Sn}	${ue}`),
        P++,
        (U -= ve - Math.max(0, Oe.left)),
        (V += ve - Math.max(0, Oe.left)),
        V > cr)
      ) {
        if (((V = 0), await new Promise((yn) => setImmediate(yn)), we(l))) P = ne;
      }
    }
  }
  return [...B, ...I].join(`
`);
}
function hr(e, n, r) {
  let i = !e ? "A" : !n ? "D" : (e.mode & Nt) !== (n.mode & Nt) ? "T" : "M",
    o = (u) => (u?.mode ?? 0).toString(8).padStart(6, "0");
  return `:${o(e)} ${o(n)} 0000000 0000000 ${i}	${r}`;
}
var Dt = new WeakMap();
async function Sr(e) {
  let n = await yr(e),
    r = n && (await wr(e, n.objectFormat));
  return n && r && { settings: n, index: r };
}
function we({ signal: e, deadline: n }) {
  return e?.aborted === !0 || Date.now() > n;
}
function fe({ repoDir: e, spawn: n, signal: r, deadline: i }, o, u) {
  return dt(Wt(), ["--literal-pathspecs", ...zn, ...o], {
    ...n,
    cwd: e,
    timeout: Math.max(1, i - Date.now()),
    abortSignal: r,
    preserveOutputOnError: !1,
    maxBuffer: ur,
    encoding: "latin1",
    stripFinalNewline: !1,
    ...(u === void 0 ? { stdin: "ignore" } : { input: u }),
  });
}
async function yr(e) {
  let { stdout: n, exitCode: r } = await fe(e, ["config", "-z", "--get-regexp", gr]);
  if (r !== 0 && r !== 1) return null;
  let i = new Map();
  for (let o of n.split("\x00")) {
    let [u = "", l] = o.split(
      `
`,
      2,
    );
    i.set(u, l ?? "true");
  }
  return {
    objectFormat: i.get("extensions.objectformat") === "sha256" ? "sha256" : "sha1",
    autocrlf: i.get("core.autocrlf") ?? null,
    trustsExecutableBit: Se(i.get("core.filemode")),
    hasSymlinks: Se(i.get("core.symlinks")),
    trustsChangeTime: Se(i.get("core.trustctime")),
    checksWholeStat: i.get("core.checkstat")?.toLowerCase() !== "minimal",
    quotesPaths: Se(i.get("core.quotepath")),
    looksAtSkippedFilesThatAreThere:
      le(i.get("core.sparsecheckout")) === !0 &&
      le(i.get("sparse.expectfilesoutsideofpatterns")) !== !0,
  };
}
function Se(e) {
  return le(e) !== !1;
}
async function wr({ spawn: e, signal: n }, r) {
  let i = e.env.GIT_INDEX_FILE;
  if (i === void 0) return null;
  let o;
  try {
    o = await jt(i, vf());
  } catch (u) {
    return b(u) === "ENOENT"
      ? { entries: [], sides: new Map(), intended: new Map(), modifiedSeconds: 0 }
      : null;
  }
  try {
    let u = await o.stat(),
      l = await Mv(o, ar, u.size),
      f = l.overLimit ? null : await Tt(l.bytes, r, n ?? new AbortController().signal);
    if (f === null || "refused" in f) return null;
    let m = f.entries.map((h) => ({
      path: h.pathBytes.toString("latin1"),
      entry: h,
      stat: h.stat,
    }));
    if (!m.every(({ path: h }) => Xt(h))) return null;
    let g = m
      .filter(({ entry: h }) => h.stage === 0)
      .map(({ path: h, entry: w }) => ({
        isIntended: w.isIntentToAdd,
        row: [h, { mode: je[w.kind], id: w.id }],
      }));
    return {
      entries: m,
      sides: new Map(g.filter((h) => !h.isIntended).map((h) => h.row)),
      intended: new Map(g.filter((h) => h.isIntended).map((h) => h.row)),
      modifiedSeconds: Math.floor(u.mtimeMs / 1000),
    };
  } catch {
    return null;
  } finally {
    await o.close().catch(() => {
      return;
    });
  }
}
var br = /^(?:\.git|git~1)[. ]*(?::|$)/i;
function Xt(e, n = ye === "\\") {
  if (/^\/|\/\/|\/$/.test(e)) return !1;
  if (!/\.\.|\.git|git~1|[\\:]/i.test(e)) return !0;
  let r = e.split(/[/\\]/);
  if (r.some((i) => br.test(i))) return !1;
  return n ? !/[:\\]/.test(e) && r.every((i) => mZ(i) !== "..") : !e.split("/").includes("..");
}
async function _r(e, n) {
  let { stdout: r, code: i } = await fe(e, ["ls-tree", "-r", "-z", "--full-tree", n]);
  if (i !== 0) return null;
  let o = new Map();
  for (let u of r.split("\x00")) {
    let l = /^(\d{6}) \S+ ([0-9a-f]{40,64})\t(.+)$/s.exec(u);
    if (l?.[1] !== void 0 && l[2] !== void 0 && l[3] !== void 0)
      o.set(l[3], { mode: parseInt(l[1], 8), id: l[2] });
  }
  if (![...o.keys()].every((u) => Xt(u))) return null;
  return o;
}
async function Rr(e, n, r) {
  let { repoDir: i } = e,
    o = new Map(),
    u = new Set(),
    l = new Map([["", Promise.resolve(!0)]]),
    f = { bytes: 0 },
    m = [];
  for (let [g, h] of r.entries.entries()) {
    let { path: w, entry: y, stat: x } = h;
    if (
      y.stage === 0 &&
      (x.isAssumedUnchanged || (y.isSkipWorktree && !n.looksAtSkippedFilesThatAreThere))
    )
      o.set(w, { mode: je[y.kind], id: y.id });
    else if (w !== r.entries[g - 1]?.path) m.push(h);
  }
  for (let g = 0; g < m.length; g += Ft) {
    if (we(e)) return null;
    let h = m.slice(g, g + Ft),
      w = new Map(
        await Promise.all(
          C(h.map(({ path: _ }) => ie(_))).map(async (_) => [
            _,
            await Vt(i, _, l).catch(() => {
              return;
            }),
          ]),
        ),
      );
    if (e.onWindows && [...w.values()].includes(void 0)) return null;
    let y = await Promise.all(
        h.map(({ path: _ }) =>
          w.get(ie(_)) === !1
            ? "ENOTDIR"
            : w.get(ie(_)) === void 0
              ? "EACCES"
              : Ue(be(i, _)).catch(b),
        ),
      ),
      x = await Promise.all(
        h.map((_, k) =>
          Er(_, y[k], { lookup: e, settings: n, indexModifiedSeconds: r.modifiedSeconds, held: f }),
        ),
      );
    for (let [_, k] of x.entries()) {
      if (k === "cannot-tell") return null;
      if (k === "unseen") u.add(L(h, _).path);
      else if (k !== null) o.set(L(h, _).path, k);
    }
  }
  return { sides: o, unseen: u };
}
function Er({ path: e, entry: n, stat: r }, i, o) {
  let u = { mode: je[n.kind], id: n.id };
  if (i === void 0 || typeof i === "string") {
    if (i !== "ENOENT" && i !== "ENOTDIR") return "unseen";
    return n.isSkipWorktree ? u : null;
  }
  if (i.isDirectory()) return n.kind === "gitlink" ? u : null;
  if (!i.isFile() && !i.isSymbolicLink()) return null;
  let { settings: l } = o,
    f = i.isSymbolicLink() || (!l.hasSymlinks && n.kind === "symlink"),
    m = l.trustsExecutableBit ? (i.mode & 64) !== 0 : n.kind === "executable",
    g = f ? We : m ? He : $e;
  if (n.stage === 0 && g === u.mode && kr(r, i, l, o.indexModifiedSeconds)) return u;
  if (i.isSymbolicLink()) return Bt(e, g, u.id, "link", o);
  let h = i.size <= Yt && o.held.bytes + i.size <= Kt ? i.size : 0;
  return ((o.held.bytes += h), Bt(e, g, u.id, h, o));
}
async function Bt(e, n, r, i, { lookup: o, settings: u, held: l }) {
  let f = be(o.repoDir, e);
  try {
    if (i === "link") {
      let g = await sr(f, { encoding: "buffer" });
      return { mode: n, id: _e(g, u.objectFormat), bytes: g };
    }
    let m = await xr(f, n, r, o, u, i);
    if (m === null || m === "cannot-tell" || !m.bytes) l.bytes -= i;
    return m;
  } catch (m) {
    l.bytes -= i === "link" ? 0 : i;
    let g = b(m);
    return g === "ENOENT" || g === "ENOTDIR" || g === "ELOOP" ? null : "cannot-tell";
  }
}
async function xr(e, n, r, i, { objectFormat: o }, u) {
  let l = await jt(e, vf());
  try {
    let f = await l.stat();
    if (!f.isFile()) return null;
    let { size: m } = f;
    if (m > u) {
      let w = zt(o).update(`blob ${m}\x00`),
        y = Buffer.allocUnsafe(pr);
      for (let x = 0; x < m; ) {
        if (we(i)) return "cannot-tell";
        let { bytesRead: _ } = await l.read(y, 0, y.length, x);
        if (_ === 0) break;
        w.update(y.subarray(0, _)), (x += _);
      }
      return { mode: n, id: w.digest("hex"), uncounted: !0 };
    }
    let { bytes: g } = await Mv(l, m, m),
      h = _e(g, o);
    return h === r &&
      !g.includes(`\r
`)
      ? { mode: n, id: h }
      : { mode: n, id: h, bytes: g };
  } finally {
    await l.close().catch(() => {
      return;
    });
  }
}
function kr(e, n, { trustsChangeTime: r, checksWholeStat: i }, o) {
  return (
    e.size !== 0 &&
    e.size === n.size % 4294967296 &&
    e.modifiedSeconds === Math.floor(n.mtimeMs / 1000) &&
    e.modifiedSeconds < o &&
    (!i ||
      ((!r || e.changedSeconds === Math.floor(n.ctimeMs / 1000)) &&
        (e.inode === 0 || e.inode === n.ino % 4294967296)))
  );
}
function ie(e) {
  return e.slice(0, Math.max(0, e.lastIndexOf("/")));
}
function qt(e, n, r, i) {
  if (n === "") return Promise.resolve(!1);
  let o = r.get(n);
  if (o === void 0)
    (o = qt(e, ie(n), r, i).then(
      (u) =>
        u ||
        Ue(be(e, n)).then(
          (l) => l.isSymbolicLink(),
          (l) => {
            let f = b(l);
            if (f === "ENOENT" || f === "ENOTDIR" || (f === "EACCES" && !i)) return !1;
            throw l;
          },
        ),
    )),
      r.set(n, o);
  return o;
}
function Vt(e, n, r) {
  let i = r.get(n);
  if (i === void 0)
    (i = Vt(e, ie(n), r).then(
      (o) =>
        o &&
        Ue(be(e, n)).then(
          (u) => u.isDirectory(),
          (u) => {
            let l = b(u);
            if (l === "ENOENT" || l === "ENOTDIR") return !1;
            throw u;
          },
        ),
    )),
      r.set(n, i);
  return i;
}
function be(e, n) {
  return Buffer.byteLength(n) === n.length
    ? e + ye + n
    : Buffer.concat([Buffer.from(e + ye), Buffer.from(n, "latin1")]);
}
async function vr(e, n) {
  if (n.length === 0) return new Map();
  let { stdout: r, code: i } = await fe(
    e,
    ["check-attr", "-z", "--stdin", "text", "crlf", "eol", "diff"],
    Buffer.from(n.map((o) => `${o}\x00`).join(""), "latin1"),
  );
  return i === 0 ? _t(r) : null;
}
async function Or(e, n, r) {
  let i = C(n);
  if (i.length === 0) return new Map();
  let o = await fe(
    e,
    ["cat-file", "--batch-check=%(objectname) %(objecttype) %(objectsize)"],
    Buffer.from(
      i
        .map(
          (g) => `${g}
`,
        )
        .join(""),
    ),
  );
  if (o.code !== 0 || / missing$/m.test(o.stdout)) return null;
  let u = o.stdout
      .split(`
`)
      .flatMap((g) => {
        let h = /^([0-9a-f]{40,64}) blob (\d+)$/.exec(g),
          w = Number(h?.[2]);
        if (h?.[1] === void 0 || w > Yt || r.bytes + w > Kt) return [];
        return ((r.bytes += w), [h[1]]);
      }),
    l = new Map();
  if (u.length === 0) return l;
  let { stdout: f, code: m } = await fe(
    e,
    ["cat-file", "--batch"],
    Buffer.from(
      u
        .map(
          (g) => `${g}
`,
        )
        .join(""),
    ),
  );
  if (m !== 0) return null;
  for (let g = 0; g < f.length; ) {
    let h = f.indexOf(
        `
`,
        g,
      ),
      w = /^([0-9a-f]{40,64}) blob (\d+)$/.exec(f.slice(g, h));
    if (h === -1 || w?.[1] === void 0) return null;
    let y = h + 1 + Number(w[2]);
    l.set(w[1], f.slice(h + 1, y)), (g = y + 1);
  }
  return l;
}
function Ar(e, n, r, i) {
  if (e?.bytes === void 0 || e.mode === We) return e;
  let o = bt(
    e.bytes,
    n,
    n === "if-text" &&
      r?.includes(`\r
`)
      ? Buffer.from(r, "latin1")
      : void 0,
  );
  return o === null ? e : { mode: e.mode, id: _e(o, i), bytes: o };
}
function _e(e, n) {
  return zt(n).update(`blob ${e.length}\x00`).update(e).digest("hex");
}
function Gt(e, n) {
  if (e === void 0) return "";
  if (e.mode === ze)
    return `Subproject commit ${e.id}
`;
  if (e.uncounted) return null;
  return e.bytes?.toString("latin1") ?? n.get(e.id) ?? null;
}
function Mt(e, n, r) {
  if ((e?.mode === $e || e?.mode === He) && (r === "set" || r === "unset")) return r === "unset";
  let o = n.indexOf("\x00");
  return o !== -1 && o < mr;
}
function Tr(e, n, r) {
  let [i, o] = Cr(e, n),
    u = { added: $t(o), removed: $t(i) };
  if (((r.left -= (u.added + u.removed) * Pt), r.left < 0)) return u;
  let [l, f] = [Ht(i), Ht(o)],
    m = { added: 0, removed: 0 },
    g = [[0, l.length, 0, f.length]];
  for (let h = g.pop(); h !== void 0; h = g.pop()) {
    let [w = 0, y = 0, x = 0, _ = 0] = h;
    while (w < y && x < _ && l[w] === f[x]) w++, x++;
    while (w < y && x < _ && l[y - 1] === f[_ - 1]) y--, _--;
    let [k, R] = [y - w, _ - x];
    if (k === 0 || R === 0) {
      (m.removed += k), (m.added += R);
      continue;
    }
    let [O, v] = [l.slice(w, y), f.slice(x, _)],
      F = Ut(O, v, r, fr);
    if (F === null) {
      r.left -= (k + R) * Pt;
      let N = r.left < 0 ? [] : Ir(O, v);
      if (N.length > 0) {
        let [B, I] = [w, x];
        for (let [T, P] of N) g.push([B, w + T, I, x + P]), (B = w + T + 1), (I = x + P + 1);
        g.push([B, y, I, _]);
        continue;
      }
      F = Ut(O, v, r, r.left) ?? k + R;
    }
    (m.added += (F + R - k) / 2), (m.removed += (F - R + k) / 2);
  }
  return m;
}
function Ut(e, n, r, i) {
  let o = Math.min(i, r.left),
    u = 0,
    l = Math.min(e.length + n.length, Math.ceil(Math.sqrt(2 * Math.max(0, o)))),
    f = new Int32Array(2 * l + 3),
    m = l + 1;
  for (let g = 0; g <= l && u <= o; g++)
    for (let h = -g; h <= g; h += 2) {
      let [w, y] = [f[m + h - 1], f[m + h + 1]],
        x = h === -g || (h !== g && w < y) ? y : w + 1,
        _ = x;
      while (_ < e.length && _ - h < n.length && e[_] === n[_ - h]) _++;
      if (((f[m + h] = _), (u += 1 + _ - x), _ >= e.length && _ - h >= n.length))
        return ((r.left -= u), g);
    }
  return ((r.left -= u), null);
}
function Ir(e, n) {
  let i = new Map();
  for (let [m, g] of n.entries()) i.set(g, i.has(g) ? -1 : m);
  let o = new Map();
  for (let [m, g] of e.entries()) o.set(g, o.has(g) ? -1 : m);
  let u = [],
    l = [];
  for (let [m, g] of o) {
    let h = i.get(m) ?? -1;
    if (g === -1 || h === -1) continue;
    let w = 0,
      y = l.length;
    while (w < y) {
      let x = (w + y) >> 1;
      if (L(u, l[x]).newAt < h) w = x + 1;
      else y = x;
    }
    u.push({ oldAt: g, newAt: h, previous: w === 0 ? -1 : l[w - 1] }), (l[w] = u.length - 1);
  }
  let f = [];
  for (let m = l.at(-1) ?? -1; m !== -1; m = L(u, m).previous)
    f.push([L(u, m).oldAt, L(u, m).newAt]);
  return f.reverse();
}
function Cr(e, n) {
  let r = Math.min(e.length, n.length),
    i = 0;
  while (i < r && e.charCodeAt(i) === n.charCodeAt(i)) i++;
  i =
    i === 0
      ? 0
      : e.lastIndexOf(
          `
`,
          i - 1,
        ) + 1;
  let o = 0;
  while (o < r - i && e.charCodeAt(e.length - 1 - o) === n.charCodeAt(n.length - 1 - o)) o++;
  let u = e.indexOf(
    `
`,
    e.length - o,
  );
  return (
    (o = o === 0 || u === -1 ? 0 : e.length - u - 1),
    [e.slice(i, e.length - o), n.slice(i, n.length - o)]
  );
}
function $t(e) {
  let n =
    e === "" ||
    e.endsWith(`
`)
      ? 0
      : 1;
  for (let r = 0; r < e.length; r++) if (e.charCodeAt(r) === 10) n++;
  return n;
}
function Ht(e) {
  return e === "" ? [] : (e.match(/[^\n]*\n|[^\n]+$/g) ?? []);
}
var Pr = new Map([
  [7, "\\a"],
  [8, "\\b"],
  [9, "\\t"],
  [10, "\\n"],
  [11, "\\v"],
  [12, "\\f"],
  [13, "\\r"],
  [34, '\\"'],
  [92, "\\\\"],
]);
function Fr(e, n) {
  if (!(n ? /[^\x20-\x7e]|["\\]/ : /[^\x20-\x7e\x80-\xff]|["\\]/).test(e))
    return Buffer.from(e, "latin1").toString("utf8");
  let i = Array.from(e, (o) => {
    let u = o.charCodeAt(0);
    return (
      Pr.get(u) ??
      (u < 32 || u === 127 || (n && u >= 128) ? `\\${u.toString(8).padStart(3, "0")}` : o)
    );
  }).join("");
  return `"${Buffer.from(i, "latin1").toString("utf8")}"`;
}
var R8t = ["--no-optional-locks", "-c", "diff.relative=false", "diff", ...c$a, eS];
var ae = 50,
  Zt = 500,
  uvn = 1e6,
  X9n = 400,
  wot = 500,
  Gr = 8000000;
async function gFo(e, n, r = "auto", i, o, u) {
  if (i === void 0 && !KLt())
    return dn(
      (...h) => gFo(e, n, r, ...h, u),
      () => oe("no-repository", u),
    );
  if (await N1s(n, i, o)) return oe("repository-busy", u);
  if (r === "branch") {
    let h = await Jt(e, n, !0, i, void 0, o);
    return h === null || h === "base-stats-failed" ? oe("diff-failed", u) : h;
  }
  let l = await me("HEAD", n, i, o);
  if (l === null) return (await Ve(n, i, o)) ?? oe("diff-failed", u);
  if (l.stats.filesCount > wot) return { ...l, hunks: new Map(), source: { kind: "working-tree" } };
  if (r === "session")
    return (
      await Promise.all([Ur(l, i), Ee(l, n, i, void 0, !0, o)]),
      { ...l, hunks: new Map(), source: { kind: "working-tree" } }
    );
  let f = await Ee(l, n, i, void 0, !1, o);
  if (r === "branch-point") return (await Mr(e, n, l, f, i, o)) ?? oe("diff-failed", u);
  if (r === "uncommitted" || l.stats.filesCount > 0)
    return { ...l, hunks: new Map(), source: { kind: "working-tree" } };
  let m = await Jt(e, n, !1, i, f, o),
    g = { ...l, hunks: new Map(), source: { kind: "working-tree" } };
  if (m === "base-stats-failed") return an(g, i) ?? oe("diff-failed", u);
  if (m === null || m.stats.filesCount === 0) return g;
  return m;
}
function oe(e, n) {
  return (n?.(e), null);
}
function an(e, n) {
  return (n === void 0 && !QUo()) || e.stats.filesCount > 0 ? e : null;
}
async function Jt(e, n, r, i, o, u) {
  let l = await fn(e, n, i, void 0, u);
  if (l.kind === "error") return r ? Ve(n, i, u) : null;
  let f, m;
  if (l.kind !== "merge-base") {
    if (!r) return null;
    (f = await me("HEAD", n, i, u)),
      (m =
        l.kind === "head-is-base"
          ? { kind: "branch", baseBranch: l.baseBranch, baseRef: "HEAD" }
          : { kind: "working-tree" });
  } else
    (f = await me(l.mergeBase, n, i, u)),
      (m = { kind: "branch", baseBranch: l.baseBranch, baseRef: l.mergeBase });
  if (f === null) return l.kind === "merge-base" ? "base-stats-failed" : Ve(n, i, u);
  if (f.stats.filesCount <= wot) await Ee(f, n, i, o, !1, u);
  return { ...f, hunks: new Map(), source: m };
}
async function Mr(e, n, r, i, o, u) {
  let l = { ...r, hunks: new Map(), source: { kind: "working-tree" } },
    f = { ...l, omitted: { ...r.omitted, exact: !1 } },
    m = gn(o ?? gte());
  if (m === null) return f;
  let g = await fn(e, n, o, m, u);
  if (g.kind !== "merge-base") return g.kind === "error" ? f : l;
  let h = await me(g.mergeBase, n, o, u, wot);
  if (h === null) return an(f, o);
  if (h.stats.filesCount === 0) return l;
  let w = { ...h.stats },
    y = new Map(),
    x = new Map(),
    _ = new Map(),
    k = new Set(),
    R = r.omitted.files === 0 && r.omitted.exact,
    O = new Map();
  for (let [I, T] of h.perFileStats) {
    let P = Re(I, T);
    if (P !== void 0) O.set(P, [I, T]);
  }
  for (let [I, T] of r.perFileStats) {
    let P = h.perFileStats.get(I);
    if (!T.isUntracked) {
      let U = Re(I, T),
        V = P === void 0 || Re(I, P) === U,
        G = V ? T.status : void 0;
      if (T.status === "renamed" && T.previousPath !== void 0) k.add(T.previousPath);
      R &&=
        U !== void 0 &&
        V &&
        T.status !== void 0 &&
        (T.status !== "renamed" || T.previousPath !== void 0);
      let H = P !== void 0 || U === void 0 ? void 0 : O.get(U),
        { previousPath: Y, newPath: z, ...M } = T;
      _.set(I, T);
      let K = { ...(P ?? (T.previousPath === void 0 ? T : M)), uncommittedStatus: G };
      if (H !== void 0 && !r.perFileStats.has(H[0])) {
        y.set(H[0], { ...H[1], uncommittedStatus: G }), x.set(H[0], [I, K]), _.set(H[0], T);
        continue;
      }
      y.set(I, K);
      continue;
    }
    if ((y.set(I, { ...T, uncommittedStatus: T.status }), P === void 0)) w.filesCount += 1;
    else (w.linesAdded -= P.added), (w.linesRemoved -= P.removed);
  }
  for (let [I, T] of h.perFileStats) {
    if (y.size >= ae) break;
    if (!y.has(I)) {
      let P = R && T.status !== void 0 && Re(I, T) !== void 0 ? "none" : void 0;
      y.set(I, { ...T, uncommittedStatus: k.has(T.newPath ?? I) ? "removed" : P });
    }
  }
  let v = new Set(),
    F = new Set();
  for (let I of y.keys())
    for (let T of [r.perFileStats.get(I), h.perFileStats.get(I)]) {
      if (T === void 0) continue;
      if ((v.add(T.newPath ?? I), T.status === "renamed" && T.previousPath !== void 0))
        F.add(T.previousPath);
    }
  let N = new Set(i?.past);
  for (let [I, T] of h.perFileStats) {
    let P = T.newPath ?? I;
    if (!F.has(P)) N.add(P);
  }
  for (let I of v) N.delete(I);
  let B = [...r.perFileStats, ...h.perFileStats].some(
    ([I, T]) => T.newPath === void 0 && I.includes(" => "),
  );
  return {
    stats: w,
    perFileStats: y,
    omitted:
      h.omitted.files === 0 && (N.size === 0 || !B)
        ? { files: N.size, exact: r.omitted.exact && h.omitted.exact }
        : { files: Math.max(0, h.perFileStats.size + h.omitted.files - y.size), exact: !1 },
    hunks: new Map(),
    replacedRows: x,
    headRows: _,
    source: { kind: "branch", baseBranch: g.baseBranch, baseRef: g.mergeBase },
  };
}
function Re(e, n) {
  if (n.newPath !== void 0) return n.newPath;
  let r = n.status === "renamed" || n.status === "copied",
    i;
  if (!e.startsWith('"') && !e.endsWith('"')) i = r ? void 0 : e;
  else {
    let o = L1s(e);
    i = r || o?.length === 1 ? o?.at(-1) : void 0;
  }
  return i?.includes("\uFFFD") ? void 0 : i;
}
async function Ur(e, n) {
  if (e.perFileStats.size === 0) return;
  let r = n ?? gte(),
    i = OJe();
  await Promise.all(
    Array.from(e.perFileStats, async ([o, u]) => {
      try {
        let l = await nn(pe(r, u.newPath ?? ge(o) ?? o));
        if (Math.max(l.mtimeMs, l.ctimeMs) < i) u.preSession = !0;
      } catch {}
    }),
  );
}
async function Ee(e, n, r, i, o = !1, u) {
  let l = ae - e.perFileStats.size;
  if (l <= 0) return ((e.omitted.exact = !1), null);
  let f = i !== void 0 ? i : await Vr(l, n, r, o, u);
  if (((e.omitted.exact &&= f?.exact === !0), f)) {
    for (let [m, g] of f.perFileStats) {
      if (e.perFileStats.has(m)) continue;
      e.perFileStats.set(m, g), (e.stats.filesCount += 1);
    }
    for (let m of f.past) if (!e.perFileStats.has(m)) e.omitted.files += 1;
  }
  return f;
}
async function Ve(e, n, r) {
  if (
    (
      await At(Wt(), ["--no-optional-locks", "rev-parse", "--verify", "--quiet", "HEAD"], {
        timeout: rB,
        preserveOutputOnError: !1,
        abortSignal: e,
        ...J(n, r),
      })
    ).exitCode !== 1
  )
    return null;
  let o = {
      stats: { filesCount: 0, linesAdded: 0, linesRemoved: 0 },
      perFileStats: new Map(),
      omitted: { files: 0, exact: !1 },
      hunks: new Map(),
      source: { kind: "working-tree" },
      noCommits: !0,
    },
    u = await me("--cached", e, n, r);
  if (u === null && n === void 0 && (await DQi())) return null;
  if (u !== null) {
    if (
      ((o.stats = u.stats),
      (o.perFileStats = u.perFileStats),
      (o.omitted = u.omitted),
      u.stats.filesCount > wot)
    )
      return o;
    await $r(o, e, n, r);
  }
  return (await Ee(o, e, n, void 0, !1, r), o);
}
async function $r(e, n, r, i) {
  let o = await un(n, r, i);
  if (((e.omitted.exact &&= o?.omitted.exact === !0), o === null)) return;
  for (let [u, l] of o.perFileStats) {
    let f = e.perFileStats.get(u);
    if (f === void 0) {
      if (l.status === "added")
        if (((e.stats.filesCount += 1), (e.stats.linesAdded += l.added), e.perFileStats.size < ae))
          e.perFileStats.set(u, l);
        else e.omitted.files += 1;
      continue;
    }
    let m = f.isBinary || l.isBinary,
      g = m ? 0 : Math.max(0, f.added + l.added - l.removed);
    (e.stats.linesAdded += g - f.added),
      e.perFileStats.set(u, {
        ...f,
        added: g,
        removed: 0,
        isBinary: m,
        ...(l.status === "removed" && { status: "removed" }),
      });
  }
}
async function un(e, n, r) {
  if (Ze(r)) {
    let u = n === void 0 ? null : await Ye(n, r, { from: "index", to: "work-tree" }, rB, e);
    return u === null ? null : fvn(u, Number.POSITIVE_INFINITY, "within-root");
  }
  let i = await Je(xe(n), e);
  if (i === null) return null;
  let o = await At(Wt(), [...i.filtersOff, ...R8t, "--no-renames", "--raw", "--numstat"], {
    timeout: rB,
    preserveOutputOnError: !1,
    abortSignal: e,
    ...J(n, r, { userLocale: !0, start: i.start }),
  });
  if (o.code !== 0) return null;
  return fvn(o.stdout, Number.POSITIVE_INFINITY, r === void 0 ? "all" : "within-root");
}
function Ze(e) {
  return e !== void 0 && sMe();
}
async function me(e, n, r, i, o = ae) {
  let u,
    { diffListsShort: l } = Ec(),
    f = `${r ?? gte()}\x00${e}`;
  if (i === void 0) {
    let g =
      l.get(f) === !0 ? await se([e, "--raw", "--numstat", "--shortstat"], n, r, i, Gr) : void 0;
    if (g !== void 0 && n?.aborted) return null;
    if (g?.maxBufferExceeded) l.set(f, !1);
    else if (g !== void 0) l.delete(f);
    let h = g?.code === 0 ? g : await se([e, "--shortstat"], n, r, i);
    if (h.code === 0) {
      let w = h.stdout.slice(
          h.stdout.lastIndexOf(`
`) + 1,
        ),
        y = w.includes("\t") ? null : ZHr(w);
      if (y && y.filesCount > wot)
        return { stats: y, perFileStats: new Map(), omitted: { files: y.filesCount, exact: !1 } };
    } else if (g !== void 0) return null;
    u = h === g ? g.stdout : void 0;
  }
  if (Ze(i)) {
    let g =
      r === void 0
        ? null
        : await Ye(
            r,
            i,
            e === "--cached"
              ? { from: "nothing", to: "index" }
              : { from: "commit", revision: e, to: "work-tree" },
            rB,
            n,
          );
    if (g === null) return null;
    u = g;
  } else if (u === void 0) {
    let { stdout: g, code: h } = await se([e, "--raw", "--numstat"], n, r, i);
    if (h !== 0) return null;
    u = g;
  }
  let m = fvn(u, o, i === void 0 ? "all" : "within-root");
  if (m.stats.filesCount > wot) m.omitted.exact = !1;
  else if (i === void 0 && !l.has(f)) l.set(f, !0);
  if (i !== void 0 && m.stats.filesCount > wot)
    return {
      stats: m.stats,
      perFileStats: new Map(),
      omitted: { files: m.perFileStats.size + m.omitted.files, exact: !1 },
    };
  return m;
}
async function se(e, n, r, i, o) {
  let u = [...R8t, ...e, "--"],
    l = { timeout: rB, preserveOutputOnError: !1, abortSignal: n, maxBuffer: o },
    f = await Je(xe(r), n);
  if (f === null) return { stdout: "", stderr: "", code: 1 };
  let { cwd: m, own: g } = f.start;
  if (!g || f.isHeld)
    return At(Wt(), [...f.filtersOff, ...u], {
      ...l,
      ...J(r, i, { userLocale: !0, start: f.start }),
      stdin: "ignore",
    });
  return C8t(m, u, {}, { ...l, ...g });
}
function MQi(e) {
  let n = Sp(e);
  return n !== null && n.workTree !== null && n.gitDir === pe(n.workTree, ".git") ? n : null;
}
function Hr(e) {
  return {
    env: {
      ...es(kY, { base: Gs(), repository: MQi(e) ?? { gitDir: pK, workTree: e, commonDir: pK } }),
      ...$3e,
      ...a1(void 0, wjt()),
      [ssn]: "1",
    },
    extendEnv: !1,
    gitStartsIn: lV.filesystemRoot(),
  };
}
function Wr(e) {
  return {
    env: {
      ...es(kY, { base: Gs(), repository: { gitDir: pK, workTree: e, commonDir: pK } }),
      ...$3e,
      [ssn]: "1",
    },
    extendEnv: !1,
    gitStartsIn: lV.filesystemRoot(),
  };
}
function xe(e) {
  let n = e ?? gte();
  return { cwd: n, own: e === void 0 && LXn(n) };
}
async function Je(e, n) {
  if (!e.own || !QUo()) return { start: e, filtersOff: [], isHeld: !1 };
  let r = e.own.repository ?? vx(e.cwd),
    i = await Pe(e.cwd, { pin: r }, n);
  return i && { start: { ...e, own: { repository: r } }, filtersOff: i, isHeld: !0 };
}
async function DQi() {
  return (await Je(xe(void 0))) === null;
}
function J(e, n, { userLocale: r, start: i = xe(e) } = {}) {
  let { cwd: o, own: u } = i;
  return u ? { env: es(void 0, { userLocale: r, ...u }), cwd: o } : { ...(n ?? Wr(o)), cwd: o };
}
function J9n(e) {
  if (e.noCommits) return "--cached";
  return e.source.kind === "branch" ? e.source.baseRef : "HEAD";
}
async function LQi(e, n = "HEAD", r, i) {
  if (r === void 0 && !KLt()) return dn((...g) => LQi(e, n, ...g));
  if (await N1s(e, r, i)) return null;
  let { stdout: o, code: u } = await se([n, "--shortstat"], e, r, i);
  if (u === 0) {
    let g = ZHr(o);
    if (g && g.filesCount > wot) return { hunks: new Map(), skippedLarge: new Set() };
  }
  let { stdout: l, code: f } = await se([...cTt, n], e, r, i);
  if (f !== 0) return null;
  let m = QHr(l);
  if (n === "--cached") {
    let g = await un(e, r, i);
    if (g === null) return null;
    let h = 0;
    for (let [w, y] of g.perFileStats) m.hunks.delete(w), (h += y.status === "added" ? 1 : 0);
    if (h > 0 && h <= wot) {
      let { stdout: w, code: y } = await se([...cTt, "--no-renames", "--diff-filter=A"], e, r, i);
      if (y !== 0) return null;
      let x = QHr(w);
      for (let [_, k] of x.hunks) m.hunks.set(_, k);
      for (let _ of x.skippedLarge) m.skippedLarge.add(_);
    }
  }
  return m;
}
function SRe() {
  return re().cwd();
}
function JHr({ keepsNone: e = !0 } = {}) {
  let n = SRe(),
    r = Ec().diffCheckoutIsRepo,
    i = r.get(n);
  if (i !== void 0) return i;
  let o = Rw(n) && _s(n);
  if (o !== null || e) r.set(n, o);
  return o;
}
function KLt() {
  let e = JHr();
  return e !== null && LXn(e) !== null;
}
function yFo() {
  let e = JHr({ keepsNone: !1 });
  return e === null || LXn(e) || Ef() || Kh() || Me.isSandboxingEnabled() ? null : e;
}
async function dn(e, n = () => null) {
  let r = yFo(),
    i = r && (await import("/$bunfs/root/chunk-sb86gw5m.js")),
    o = i && (await i.prepareDiscoveredRepoShadow(r));
  return o ? e(r, o.spawn).finally(o.dispose) : n();
}
function gte() {
  return JHr({ keepsNone: !1 }) ?? SRe();
}
async function _Fo(e, n) {
  let { stdout: r, code: i } = await At(
    Wt(),
    ["--no-optional-locks", "rev-parse", "--show-toplevel"],
    {
      timeout: rB,
      preserveOutputOnError: !1,
      abortSignal: e,
      ...(n === void 0 ? J(void 0, void 0) : { ...Hr(n), cwd: n }),
    },
  );
  if (i !== 0 || r.trim() === "") return null;
  return r.trim();
}
function fvn(e, n = ae, r = "all") {
  let i = e
      .split(`
`)
      .filter(Boolean),
    o = i.filter((_) => _.startsWith(":")),
    u = i.filter((_) => !_.startsWith(":") && It(_, "\t") + 1 >= 3),
    l = o.length === u.length,
    f = new Map();
  if (!l)
    for (let [_, k] of o.entries()) {
      let [, R = "", O] = k.split("\t"),
        v = O === void 0 ? R : zr(R, O),
        F = f.get(v);
      if (F === void 0) f.set(v, { indices: [_], next: 0 });
      else F.indices.push(_);
    }
  let m = 0,
    g = 0,
    h = 0,
    w = 0,
    y = new Map(),
    x = new Set();
  for (let [_, k] of u.entries()) {
    let R = k.split("\t"),
      O = R.slice(2).join("\t"),
      v = l ? o[_] : void 0,
      F = f.get(O);
    if (F !== void 0) {
      while (F.next < F.indices.length && F.indices[F.next] < m) F.next++;
      let U = F.indices[F.next];
      if (U !== void 0) F.next++, (m = U + 1), (v = o[U]);
    }
    if (r === "within-root" && !Q9n(O)) continue;
    w++;
    let N = R[0],
      B = R[1],
      I = N === "-" || B === "-",
      T = I ? 0 : parseInt(N ?? "0", 10) || 0,
      P = I ? 0 : parseInt(B ?? "0", 10) || 0;
    if (((g += T), (h += P), y.size < n)) {
      let U = y.has(O);
      y.set(O, {
        added: T,
        removed: P,
        isBinary: I,
        isUntracked: !1,
        ...(v !== void 0 && Yr(v, U)),
      });
    } else if (!y.has(O)) x.add(O);
  }
  return {
    stats: { filesCount: w, linesAdded: g, linesRemoved: h },
    perFileStats: y,
    omitted: { files: x.size, exact: y.size + x.size === u.length },
  };
}
function zr(e, n) {
  if (e.startsWith('"') || n.startsWith('"')) return `${e} => ${n}`;
  let r = 0;
  for (let g = 0; g < e.length && g < n.length && e[g] === n[g]; g++) if (e[g] === "/") r = g + 1;
  let i = r === 0 ? 0 : r - 1,
    o = 0;
  for (let g = e.length - 1, h = n.length - 1; g >= i && h >= i && e[g] === n[h]; g--, h--)
    if (e[g] === "/") o = e.length - g;
  if (r + o === 0) return `${e} => ${n}`;
  let u = e.slice(0, r),
    l = e.slice(e.length - o),
    f = e.slice(r, Math.max(r, e.length - o)),
    m = n.slice(r, Math.max(r, n.length - o));
  return `${u}{${f} => ${m}}${l}`;
}
var jr = { A: "added", D: "removed", R: "renamed", C: "copied" };
function Yr(e, n) {
  let [r, i, o] = e.split("\t"),
    u = r.slice(r.lastIndexOf(" ") + 1)[0],
    l = jr[u] ?? "modified",
    f = ge(o ?? i);
  if (n || f === void 0) return { status: l };
  if (o === void 0) return i.startsWith('"') ? { status: l, newPath: f } : { status: l };
  let m = ge(i);
  return m === void 0 ? { status: l } : { status: l, previousPath: m, newPath: f };
}
function ge(e) {
  let n = e.startsWith('"') ? tbe(e.slice(1, -1)) : e;
  return !XR(n) &&
    !H1s.test(n) &&
    !/\\|^[A-Za-z]:| => /.test(n) &&
    !on(n) &&
    n.split("/").every((i) => mZ(i) !== "..")
    ? n
    : void 0;
}
function Q9n(e) {
  let n = L1s(e);
  return (
    n !== null &&
    n.every(
      (r) =>
        !on(r) &&
        !Br.isAbsolute(r) &&
        !/^[A-Za-z]:/.test(r) &&
        r.split(/[/\\{}]/).every((i) => mZ(i) !== ".."),
    )
  );
}
function L1s(e) {
  if (e.startsWith('"')) {
    let f = Xe(e);
    if (f === -1) return null;
    let m = tbe(e.slice(1, f)),
      g = e.slice(f + 1);
    if (g === "") return [m];
    let h = g.startsWith(" => ") ? g.slice(4) : null;
    if (h === null) return null;
    if (!h.startsWith('"')) return h.includes('"') || h.includes(" => ") ? null : [m, h];
    return Xe(h) === h.length - 1 ? [m, tbe(h.slice(1, -1))] : null;
  }
  let n = e.indexOf(" => ");
  if (n === -1) return e.includes('"') ? null : [e];
  if (e.indexOf(" => ", n + 1) !== -1) return null;
  let r = e.slice(0, n),
    i = e.slice(n + 4);
  if (r.includes('"')) return null;
  if (i.startsWith('"')) return Xe(i) === i.length - 1 ? [r, tbe(i.slice(1, -1))] : null;
  if (i.includes('"')) return null;
  let o = [r, i],
    u = r.indexOf("{"),
    l = i.indexOf("}");
  if (r.indexOf("{", u + 1) !== -1 || i.indexOf("}", l + 1) !== -1) return null;
  if (u !== -1 && l !== -1) {
    let f = r.slice(0, u),
      m = i.slice(l + 1);
    o.push(`${f}${r.slice(u + 1)}${m}`, `${f}${i.slice(0, l)}${m}`);
  }
  return o;
}
function Xe(e) {
  for (let n = 1; n < e.length; n++)
    if (e[n] === "\\") n++;
    else if (e[n] === '"') return n;
  return -1;
}
var H1s = new RegExp(`[${Eb}\\uFFFD]`, "u");
function tbe(e) {
  let n = [],
    r = Array.from(e);
  for (let i = 0; i < r.length; i++) {
    let o = L(r, i);
    if (o !== "\\") {
      n.push(...Buffer.from(o, "utf8"));
      continue;
    }
    let u = r[i + 1] ?? "",
      l = r.slice(i + 1, i + 4).join("");
    if (/^[0-3][0-7]{2}$/.test(l)) {
      n.push(parseInt(l, 8)), (i += 3);
      continue;
    }
    let m = { n: 10, t: 9, r: 13, b: 8, a: 7, f: 12, v: 11, '"': 34, "\\": 92 }[u];
    if (m !== void 0) n.push(m), (i += 1);
    else n.push(92);
  }
  return Buffer.from(n).toString("utf8");
}
function QHr(e) {
  let n = new Map(),
    r = new Set();
  if (!e.trim()) return { hunks: n, skippedLarge: r };
  let i = e.split(/^diff --git /m).filter(Boolean);
  for (let o of i) {
    if (n.size + r.size >= ae) break;
    let u = o.indexOf(`
`),
      l = u === -1 ? o : o.slice(0, u),
      f = l.match(/^a\/(.+) b\/\1$/),
      m = f ?? l.match(/^(?:"a\/((?:[^"\\]|\\.)*)"|a\/(.+?)) (?:"b\/((?:[^"\\]|\\.)*)"|b\/(.+))$/);
    if (!m) continue;
    let g =
      f?.[1] !== void 0
        ? f[1]
        : m[3] !== void 0
          ? tbe(m[3])
          : (m[4] ?? (m[1] !== void 0 ? tbe(m[1]) : (m[2] ?? "")));
    if (o.length > uvn) {
      r.add(g);
      continue;
    }
    let h = o.split(`
`),
      w = [],
      y = null,
      x = 0;
    for (let _ = 1; _ < h.length; _++) {
      let k = h[_] ?? "",
        R = k.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
      if (R) {
        if (y) w.push(y);
        y = {
          oldStart: parseInt(R[1] ?? "0", 10),
          oldLines: parseInt(R[2] ?? "1", 10),
          newStart: parseInt(R[3] ?? "0", 10),
          newLines: parseInt(R[4] ?? "1", 10),
          lines: [],
        };
        continue;
      }
      if (
        y === null &&
        (k.startsWith("index ") ||
          k.startsWith("---") ||
          k.startsWith("+++") ||
          k.startsWith("new file") ||
          k.startsWith("deleted file") ||
          k.startsWith("old mode") ||
          k.startsWith("new mode") ||
          k.startsWith("Binary files"))
      )
        continue;
      if (y && (k.startsWith("+") || k.startsWith("-") || k.startsWith(" ") || k === "")) {
        if (x >= X9n) continue;
        y.lines.push("" + k), x++;
      }
    }
    if (y) w.push(y);
    if (w.length > 0) n.set(g, w);
  }
  return { hunks: n, skippedLarge: r };
}
async function N1s(e, n, r) {
  let i = await N$e(n ?? gte());
  if (!i) return !1;
  let o = [
      "MERGE_HEAD",
      "REBASE_HEAD",
      "CHERRY_PICK_HEAD",
      "REVERT_HEAD",
      "rebase-merge",
      pe("rebase-apply", "rebasing"),
    ],
    [u, l, f, m, g, h] = await Promise.all(
      o.map((x) =>
        Lr(pe(i, x))
          .then(() => !0)
          .catch(() => !1),
      ),
    ),
    w = g || h;
  if (u || f || m || (l && w)) return !0;
  if (Ze(r)) return !1;
  let y = await qUr(
    i,
    w ? [...tBo, "REBASE_HEAD"] : tBo,
    async (x) =>
      (
        await At(Wt(), ["--no-optional-locks", ...x], {
          timeout: rB,
          preserveOutputOnError: !1,
          abortSignal: e,
          ...J(n, r),
        })
      ).exitCode,
  );
  return y !== null && y.size > 0;
}
class ln {
  #e = !1;
  #t = !1;
  get baseResolveOkLogged() {
    return this.#e;
  }
  get baseResolveSadLogged() {
    return this.#t;
  }
  markBaseResolveOkLogged() {
    this.#e = !0;
  }
  markBaseResolveSadLogged() {
    this.#t = !0;
  }
}
var Kr = new W(() => new ln());
async function fn(e, n, r, i, o) {
  let u = Kr.of(e),
    l = await HQi(n, r, i, o);
  if (l.kind === "error") {
    if (!u.baseResolveSadLogged) u.markBaseResolveSadLogged(), a("diff_base_resolve", l.reason);
  } else if (!u.baseResolveOkLogged)
    u.markBaseResolveOkLogged(), c("diff_base_resolve", { outcome: p(l.kind) });
  return l;
}
async function qr(e) {
  let n = await N$e(e);
  return [await mjt(e), n ? await z0n(n) : "main"];
}
async function HQi(e, n, r, i) {
  let o = { timeout: rB, abortSignal: e, ...J(n, i) },
    [u, l] = n === void 0 ? await qr(gte()) : await Promise.all([Bh(n, o), aF(n, o)]);
  if (!u || u === "HEAD") return { kind: "none" };
  let f = r ?? l;
  if (f.startsWith("-") || H1s.test(f) || (r === void 0 && /\.\.|[\s~^:?*[\\]|@\{/.test(f)))
    return { kind: "none" };
  let m = { ...o, preserveOutputOnError: !1 };
  if (i !== void 0 && sMe()) {
    let w = await At(
      Wt(),
      ["--no-optional-locks", "merge-base", "HEAD", `refs/remotes/origin/${f}`],
      m,
    );
    if (w.code === 0 && w.stdout.trim()) return Qt(w.stdout.trim(), f, m);
  }
  if (u === f) return { kind: "head-is-base", baseBranch: f };
  let g = !1,
    h = await pn(f, async (w) => {
      let y = await At(Wt(), w, m);
      if (y.exitCode === 1) g = !0;
      return y;
    });
  if (!h) {
    if (g) return { kind: "none" };
    for (let w of [`refs/remotes/origin/${f}`, `refs/heads/${f}`]) {
      let y = await At(Wt(), ["--no-optional-locks", "show-ref", "--verify", "--quiet", w], m);
      if (y.exitCode === 0 || y.exitCode === void 0)
        return { kind: "error", reason: "merge_base_failed" };
    }
    return { kind: "none" };
  }
  return Qt(h, f, m);
}
async function Qt(e, n, r) {
  let i = await At(Wt(), ["--no-optional-locks", "rev-parse", "HEAD"], r);
  if (i.code !== 0) return { kind: "error", reason: "head_rev_parse_failed" };
  if (i.stdout.trim() === e) return { kind: "head-is-base", baseBranch: n };
  return { kind: "merge-base", mergeBase: e, baseBranch: n };
}
async function Vr(e, n, r, i = !1, o) {
  let u = J(r, o),
    l = u.cwd === gte() && sn(u.cwd, cn(SRe())),
    { stdout: f, code: m } = await At(
      Wt(),
      [
        "--no-optional-locks",
        "ls-files",
        "--others",
        "--exclude-standard",
        "--full-name",
        ...(l ? ["--", l] : []),
      ],
      {
        timeout: rB,
        preserveOutputOnError: !1,
        abortSignal: n,
        ...u,
        env: { ...u.env, ...(l && Zrt) },
      },
    );
  if (m !== 0) return null;
  let g = f
      .split(`
`)
      .filter((R) => R !== ""),
    h = o === void 0 ? g : g.filter(Q9n);
  if (h.length === 0) return { perFileStats: new Map(), past: [], exact: g.length === 0 };
  let w = r ?? gte(),
    y = OJe(),
    x = await Promise.all(
      h.slice(0, Zt).map(async (R) => {
        try {
          let O = await nn(pe(w, ge(R) ?? R));
          return { filePath: R, preSession: Math.max(O.mtimeMs, O.ctimeMs) < y, dated: !0 };
        } catch {
          return { filePath: R, preSession: !1, dated: !1 };
        }
      }),
    ),
    _ = x.filter((R) => !R.preSession);
  if (i) _.push(...x.filter((R) => R.preSession));
  let k = new Map();
  for (let { filePath: R, preSession: O } of _.slice(0, e)) {
    let v = R.startsWith('"') ? ge(R) : void 0;
    k.set(R, {
      added: 0,
      removed: 0,
      isBinary: !1,
      isUntracked: !0,
      status: "added",
      ...(v !== void 0 && { newPath: v }),
      ...(O && { preSession: O }),
    });
  }
  return {
    perFileStats: k,
    past: _.slice(e)
      .filter((R) => R.dated)
      .map((R) => R.filePath),
    exact: _.slice(e).every((R) => R.dated) && h.length === g.length && g.length <= Zt,
  };
}
function ZHr(e) {
  let n = e.match(
    /(\d+)\s+files?\s+changed(?:,\s+(\d+)\s+insertions?\(\+\))?(?:,\s+(\d+)\s+deletions?\(-\))?/,
  );
  if (!n) return null;
  return {
    filesCount: parseInt(n[1] ?? "0", 10),
    linesAdded: parseInt(n[2] ?? "0", 10),
    linesRemoved: parseInt(n[3] ?? "0", 10),
  };
}
var Zr = 3000;
function F1s({ gitDiffRead: e }) {
  if (!e) return !1;
  if (s.CLAUDE_CODE_REMOTE) return !0;
  return lu() && S("tengu_bridge_child_tool_diff", !0);
}
var Jr = 65536;
function S1l(e) {
  return Boolean(s.CLAUDE_CODE_REMOTE) || Buffer.byteLength(e.patch, "utf8") <= Jr;
}
async function w1l(e) {
  let n = lo(qe(e));
  if (!n) return null;
  let r = await rn(n).catch(() => null);
  if (r === null) return null;
  let i = await en(r);
  if (i === null) return null;
  let o = tn(i),
    u = [...(Zrs() ? [] : [ke()]), ...(s.CLAUDE_CODE_REPO_CHECKOUTS ? MWe().values() : [])],
    l = null;
  for (let _ of u) {
    let k = l3e(_);
    if (k === null) continue;
    let R = await en(k);
    if (R === null) continue;
    if (R === i) {
      l = R;
      break;
    }
    let O = tn(R);
    if (l === null && O === o) l = O;
  }
  if (l === null) return null;
  let f = { gitDir: l, workTree: r },
    m = sn(n, e).split(Dr).join("/"),
    g = KFa(),
    h = QUo() ? ["--literal-pathspecs"] : [],
    w = await ce(f, [...h, "--no-optional-locks", "ls-files", "--error-unmatch", "--", m]);
  if (w.exitCode !== 1 && dIe(w.code)) return null;
  if (w.code === 0) {
    let _ = await ei(f, n),
      k = await Pe(r, { repository: mn(f) });
    if (k === null) return null;
    if (k.length > 0) {
      let v = await ce(f, ["check-attr", "-z", "filter", "--", m]),
        F = v.stdout.split("\x00")[2];
      if (v.code !== 0 || F === void 0 || k.includes(`filter.${F}.clean=`)) return null;
    }
    let { stdout: R, code: O } = await ce(f, [...k, ...h, ...R8t, ...cTt, _, "--", m], {
      userLocale: !0,
    });
    if (O !== 0) return null;
    if (!R) return null;
    return { ...Qr(m, R, "modified"), repository: g };
  }
  let y = Kh() ? await tt(e, m, uvn, (_, k) => ce(f, _, k)) : void 0;
  if (y === null) return null;
  let x = await ti(m, e, y);
  if (!x) return null;
  return { ...x, repository: g };
}
function Qr(e, n, r) {
  let i = n.split(`
`),
    o = [],
    u = !1,
    l = 0,
    f = 0;
  for (let m of i) {
    if (m.startsWith("@@")) u = !0;
    if (u) {
      if ((o.push(m), m.startsWith("+") && !m.startsWith("+++"))) l++;
      else if (m.startsWith("-") && !m.startsWith("---")) f++;
    }
  }
  return {
    filename: e,
    status: r,
    additions: l,
    deletions: f,
    changes: l + f,
    patch: o.join(`
`),
  };
}
async function pn(e, n) {
  let r = [];
  for (let l of [`origin/${e}`, e]) {
    let { stdout: f, code: m } = await n(["--no-optional-locks", "merge-base", "HEAD", l]);
    if (m === 0 && f.trim()) r.push(f.trim());
  }
  let [i, o] = r;
  if (!i) return null;
  if (!o || i === o) return i;
  let { code: u } = await n(["--no-optional-locks", "merge-base", "--is-ancestor", i, o]);
  return u === 0 ? o : i;
}
async function en(e) {
  let n = await N$e(e);
  return n === null ? null : rn(n).catch(() => null);
}
function tn(e) {
  let n = qe(e),
    r = qe(n);
  return Ke(e) !== ".git" && Ke(n) === "worktrees" && Ke(r).endsWith(".git") ? r : e;
}
function mn({ gitDir: e, workTree: n }) {
  return [`--git-dir=${e}`, `--work-tree=${n}`];
}
function ce(e, n, { userLocale: r, config: i } = {}) {
  return dt(Wt(), [...mn(e), ...n], {
    cwd: e.workTree,
    timeout: Zr,
    env: es(i, { userLocale: r }),
  });
}
function gn(e) {
  let n = I1s(e),
    r = (n !== void 0 ? et().get(n) : void 0) || s.CLAUDE_CODE_BASE_REF;
  if (!r) return;
  return r.startsWith("-") ? null : r;
}
async function ei(e, n) {
  let r = gn(n);
  function i(l) {
    return ce(e, l);
  }
  if (r === void 0) {
    let l = await z0n(e.gitDir);
    if (l.startsWith("-")) return "HEAD";
    return (await pn(l, i)) ?? "HEAD";
  }
  let { stdout: o, code: u } = await i(["--no-optional-locks", "merge-base", "HEAD", r ?? "HEAD"]);
  if (u === 0 && o.trim()) return o.trim();
  return "HEAD";
}
async function ti(e, n, r) {
  try {
    if (r === void 0 && !(await Ber(n, uvn))) return null;
    let o = (r ?? (await Nr(n, "utf-8"))).split(`
`);
    if (o.length > 0 && o.at(-1) === "") o.pop();
    let u = o.length,
      l = o
        .map((m) => `+${m}`)
        .join(`
`),
      f = `@@ -0,0 +1,${u} @@
${l}`;
    return { filename: e, status: "added", additions: u, deletions: 0, changes: u, patch: f };
  } catch {
    return null;
  }
}
export {
  MWe,
  l3e,
  XHr,
  I1s,
  y1l,
  PQi,
  Y9n,
  M1s,
  cvn,
  zLt,
  C8t,
  D1s,
  _1l,
  OQi,
  rB,
  IQi,
  R8t,
  uvn,
  X9n,
  wot,
  gFo,
  MQi,
  DQi,
  J9n,
  LQi,
  SRe,
  JHr,
  KLt,
  yFo,
  gte,
  _Fo,
  fvn,
  Q9n,
  L1s,
  H1s,
  tbe,
  QHr,
  N1s,
  HQi,
  ZHr,
  F1s,
  S1l,
  w1l,
};
