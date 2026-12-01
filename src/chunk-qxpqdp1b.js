// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, nr, ke, iqa, K, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Kh, Tn, Ef, Cza } from "/$bunfs/root/chunk-2an4mg8z.js";
import { p0a } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Uo, vkd } from "/$bunfs/root/chunk-we8hdwty.js";
import { o, lss } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { eC } from "/$bunfs/root/chunk-tgngjq0q.js";
import {
  Z0n,
  O$a,
  GXo,
  I$a,
  eHn,
  lii,
  FEd,
  gXe,
  lsn,
  qx,
  vjt,
  KXo,
  uIe,
  VXo,
  oHn,
  $Ed,
  csn,
  kW,
  fIe,
} from "/$bunfs/root/chunk-fpen4vnx.js";
import { Ean } from "/$bunfs/root/chunk-804jst39.js";
import { jrn, $0n, ksi, nEd } from "/$bunfs/root/chunk-q25ar9dv.js";
import { nCt, wJe, c2a, XVe } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { oNa, hvd } from "/$bunfs/root/chunk-ess5gmzy.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { Ti } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { nct } from "/$bunfs/root/chunk-y3ygk339.js";
import { Oe, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Fz } from "/$bunfs/root/chunk-92yg74mg.js";
import { Z1t, sF, o6, VEt, Tz, Cm } from "/$bunfs/root/chunk-xs6bnakv.js";
import { qn, io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
function J_() {
  if (sd()) return "tool_container_daemon";
  if (We()) return "ccs_tenant";
  return (Tn() ||
    (s.CLAUDE_CODE_REMOTE === !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === "anthropic_cloud")) &&
    Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID)
    ? "hosted_worker"
    : "none";
}
import { homedir as ie } from "os";
import { dirname as v, posix as U } from "path";
import { resolve as J } from "path";
function gdt() {
  if (K()) return null;
  let e = s.CLAUDE_CODE_FEDERATION_CACHE_DIR;
  if (e) return J(e);
  let n = eC();
  return n === null ? null : J(n, "credentials", "federation");
}
var ioe = "proxy-injected";
var NLn = ["CLAUDE_BG_DISPATCHER_SUBSCRIPTION_TYPE", "CLAUDE_BG_DISPATCHER_RATE_LIMIT_TIER"];
function obd(e) {
  return {
    ...(e.subscriptionType && { CLAUDE_BG_DISPATCHER_SUBSCRIPTION_TYPE: e.subscriptionType }),
    ...(e.rateLimitTier && { CLAUDE_BG_DISPATCHER_RATE_LIMIT_TIER: e.rateLimitTier }),
  };
}
function e0a() {
  if (s.CLAUDE_CODE_SESSION_KIND !== "bg")
    return { subscriptionType: void 0, rateLimitTier: void 0 };
  return {
    subscriptionType: s.CLAUDE_BG_DISPATCHER_SUBSCRIPTION_TYPE || void 0,
    rateLimitTier: s.CLAUDE_BG_DISPATCHER_RATE_LIMIT_TIER || void 0,
  };
}
function P1t() {
  return Cm()
    .map((e) => e.sandbox?.bwrapPath)
    .find((e) => e != null);
}
function rbd() {
  return Cm()
    .map((e) => e.sandbox?.socatPath)
    .find((e) => e != null);
}
function t7o() {
  let e = P1t();
  if (e) return BW(e);
  return BW("bwrap");
}
var An = /[ \t\n\v\f\r'"]/,
  Sn = 98304;
function Goi(e) {
  let n = e.HTTP_PROXY || e.http_proxy || e.CLAUDE_CODE_HTTP_PROXY,
    r = e.HTTPS_PROXY || e.https_proxy || e.CLAUDE_CODE_HTTPS_PROXY,
    i = oNa(e);
  if (!n && !r) return {};
  let a = Q(n),
    c = Q(r);
  if (!c.host) c = a;
  let O = {},
    D = (C, A) => {
      if (A && e[C] === void 0) O[C] = A;
    };
  if (
    (D("YARN_HTTP_PROXY", n),
    D("YARN_HTTPS_PROXY", r),
    D("npm_config_proxy", n),
    D("npm_config_https_proxy", r),
    D("npm_config_noproxy", i),
    D("GLOBAL_AGENT_HTTP_PROXY", n),
    D("GLOBAL_AGENT_HTTPS_PROXY", r),
    D("GLOBAL_AGENT_NO_PROXY", i),
    D("ELECTRON_GET_USE_PROXY", "1"),
    D("DOCKER_HTTP_PROXY", n),
    D("DOCKER_HTTPS_PROXY", r),
    c.host)
  )
    D("CLOUDSDK_PROXY_TYPE", "http"),
      D("CLOUDSDK_PROXY_ADDRESS", c.host),
      D("CLOUDSDK_PROXY_PORT", c.port),
      D("CLOUDSDK_PROXY_USERNAME", c.user),
      D("CLOUDSDK_PROXY_PASSWORD", c.pass);
  if ((D("FSSPEC_GCS", '{"session_kwargs": {"trust_env": true}}'), c.host)) {
    let C = e.JAVA_TOOL_OPTIONS;
    if (!C?.includes("-Dhttps.proxyHost=")) {
      let A = ln(a, c, i),
        R = C ? `${C} ${A}` : A;
      if (Buffer.byteLength(R) <= Sn) O.JAVA_TOOL_OPTIONS = R;
    }
  }
  return O;
}
function Q(e) {
  if (!e) return { host: "", port: "", user: "", pass: "" };
  try {
    let n = new URL(e);
    if (!n.hostname) return { host: "", port: "", user: "", pass: "" };
    return {
      host:
        n.hostname.startsWith("[") && n.hostname.endsWith("]")
          ? n.hostname.slice(1, -1)
          : n.hostname,
      port: n.port || (n.protocol === "https:" ? "443" : "80"),
      user: decodeURIComponent(n.username),
      pass: decodeURIComponent(n.password),
    };
  } catch {
    return { host: "", port: "", user: "", pass: "" };
  }
}
function ln(e, n, r) {
  let i = [],
    a = (c, O) => {
      if (O && !An.test(O)) i.push(`-D${c}=${O}`);
    };
  if (
    (a("http.proxyHost", e.host),
    a("http.proxyPort", e.port),
    a("https.proxyHost", n.host),
    a("https.proxyPort", n.port),
    a("http.proxyUser", e.user),
    a("http.proxyPassword", e.pass),
    a("https.proxyUser", n.user),
    a("https.proxyPassword", n.pass),
    r)
  )
    a("http.nonProxyHosts", un(r));
  return (
    i.push("-Djdk.http.auth.tunneling.disabledSchemes="),
    i.push("-Djdk.http.auth.proxying.disabledSchemes="),
    i.join(" ")
  );
}
function un(e) {
  return e
    .split(/[,\s]+/)
    .map((n) => n.trim())
    .filter(Boolean)
    .flatMap((n) => {
      if (n.startsWith(".")) return [`*${n}`];
      return pn(n) ?? [n];
    })
    .join("|");
}
function pn(e) {
  let n = e.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
  if (!n) return;
  let r = [Number(n[1]), Number(n[2]), Number(n[3]), Number(n[4])],
    i = Number(n[5]);
  if (r.some((A) => A > 255) || i < 8 || i > 24) return [e];
  let a = Math.floor(i / 8),
    c = i % 8;
  if (c === 0) return [`${r.slice(0, a).join(".")}.*`];
  let O = 2 ** (8 - c);
  if (O > 16) return [e];
  let D = r[a] - (r[a] % O),
    C = [];
  for (let A = D; A < D + O; A++) C.push(`${[...r.slice(0, a), A].join(".")}.*`);
  return C;
}
var sbd = "anthropic/shellMcpServers",
  Rn = 16384,
  Ln = f(() => o().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)),
  fn = f(() => lss({ protocol: /^https$/ }).refine((e) => !e.includes("$"))),
  q = new W(() => ({ said: void 0, text: void 0 }));
function ibd(e) {
  let n = nr(q);
  if (e === n.said) return;
  let r = typeof e === "string" && e.length <= Rn ? tt(e, !1) : void 0,
    i = io(Oe(r) ? r : {}, (c, O) => Ln().safeParse(O).success && fn().safeParse(c).success),
    a = qn(i, (c) => ({ type: "http", url: c }));
  (n.said = e), (n.text = Object.keys(a).length === 0 ? void 0 : y({ mcpServers: a }));
}
function Z() {
  let { text: e } = nr(q);
  return e === void 0 ? {} : { CLAUDE_CODE_SHELL_MCP_SERVERS: e };
}
var orn = [
  "CLAUDE_CODE_SESSION_KIND",
  "CLAUDE_BG_SOURCE",
  Z1t,
  "CLAUDE_BG_ISOLATION",
  "CLAUDE_BG_BACKEND",
  "CLAUDE_CODE_SESSION_NAME",
  "CLAUDE_CODE_RESUME_INTERRUPTED_TURN",
  "CLAUDE_CODE_RESUME_INTERRUPTED_TURN_MAX_AGE_MS",
  "CLAUDE_CODE_RESUME_PROMPT",
  "CLAUDE_CODE_RESUME_SHOWS_CUT_OFF_CALLS",
  "CLAUDE_CODE_RESUME_REASON",
  "CLAUDE_CODE_RESUME_SOURCE_ALIVE",
  "CLAUDE_CODE_SESSION_BEGAN_AS_COPY",
  "CLAUDE_CODE_DISABLE_DEFERRED_TOOL_RESUME",
  "CLAUDE_CODE_AWAIT_FIRST_MESSAGE",
  "CLAUDE_BG_POST_CLEAR_RESPAWN",
  "CLAUDE_BG_SESSION_PERMISSION_RULES",
  "CLAUDE_BG_MEMORY_TOGGLED_OFF",
  "CLAUDE_BG_AUTO_MEMORY_OFF",
  "CLAUDE_BG_GATEWAY_ROUTED",
  "CLAUDE_BG_CRASH_UPLOAD_JUDGED",
  "CLAUDE_BG_WORKSPACE_TRUSTED",
  "CLAUDE_BG_CARRIED_PROMPTS_SHA256",
  "CLAUDE_BG_LAUNCH_MODEL_REQUEST",
  "CLAUDE_BG_GATEWAY_WITHHELD",
  "CLAUDE_BG_SESSION_CREDENTIAL",
  "CLAUDE_CODE_RELAUNCH_HOME_TRUST",
  "CLAUDE_CODE_RELAUNCH_SANDBOX_HOLD",
  "CLAUDE_CODE_RELAUNCH_BYPASS_SWITCH",
  "CLAUDE_CODE_RELAUNCH_RESUME_HINT_FLAGS",
  "CLAUDE_CODE_RESUME_HINT_COMMAND",
  "CLAUDE_CODE_RELAUNCH_SEAT_LAUNCH",
  "CLAUDE_CODE_LAUNCHED_BY_SESSION_IDS",
  "CLAUDE_CODE_CHILD_NOTES_DIR",
  ...NLn,
];
class Ee {
  scrubEnabledLatched = void 0;
  scrubSandboxAvailableLatched = void 0;
  scrubPathsLatched = void 0;
  scriptCallCounts = new Map();
  scriptCapsLatched = void 0;
  setScrubEnabledLatched(e) {
    this.scrubEnabledLatched = e;
  }
  setScrubSandboxAvailableLatched(e) {
    this.scrubSandboxAvailableLatched = e;
  }
  setScrubPathsLatched(e) {
    this.scrubPathsLatched = e;
  }
  setScriptCapsLatched(e) {
    this.scriptCapsLatched = e;
  }
  reset() {
    (this.scrubEnabledLatched = void 0),
      (this.scrubSandboxAvailableLatched = void 0),
      (this.scrubPathsLatched = void 0),
      this.scriptCallCounts.clear(),
      (this.scriptCapsLatched = void 0);
  }
}
var S = se(new Ee(), (e) => {
  e.reset(), FEd();
});
class Ce {
  getAgentProxyEnv = void 0;
  getGhStandinDir = void 0;
  settingsEnvForChildren = {};
  hybridConnectionForChildren = {};
  gitTokenForChildren = void 0;
  hipaaTierNoticeGiven = !1;
}
var T = new W(() => new Ce());
function ip() {
  let e = S.scrubEnabledLatched;
  if (e !== void 0) return e;
  let n = s.CLAUDE_CODE_SUBPROCESS_ENV_SCRUB === !0;
  return (S.setScrubEnabledLatched(n), n);
}
function iQr() {
  if (ip()) return !0;
  if (s.CLAUDE_CODE_SUBPROCESS_ENV_SCRUB === !1) return !1;
  return process.env.CLAUDE_CODE_ENTRYPOINT === "local-agent";
}
var M = [
    ".env",
    ".env.local",
    ".env.development",
    ".env.development.local",
    ".env.test",
    ".env.test.local",
    ".env.production",
    ".env.production.local",
  ],
  Un = [
    "bunfig.toml",
    "package.json",
    ".npmrc",
    ".yarnrc",
    ".yarnrc.yml",
    ".gitmodules",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    ...M,
  ],
  ce = ["home", "root", "tmp", "var", "opt", "run", "mnt"].map((e) => `/${e}`),
  ee = ".";
function ae(e) {
  let n = new Set();
  for (let r of [VEt, o6, Ti, sF])
    try {
      n.add(`${Fz(e, r)}/.claude`);
    } catch {}
  return [...n];
}
function oae() {
  if (S.scrubSandboxAvailableLatched !== void 0) return S.scrubSandboxAvailableLatched;
  return t7o() !== null;
}
async function t0a() {
  if ((lii(), !ip())) return;
  let e = ie(),
    n = ke(),
    r = process.env.GITHUB_ENV ? v(process.env.GITHUB_ENV) : void 0,
    i = process.env.GITHUB_WORKSPACE;
  S.setScrubSandboxAvailableLatched(t7o() !== null);
  let a = (process.env.PATH ?? "")
    .split(":")
    .map((C) => (C ? U.normalize(C).replace(/\/+$/, "") : C))
    .filter((C) => C && ce.some((A) => C.startsWith(`${A}/`)));
  if (
    (S.setScrubPathsLatched({
      home: e,
      originalCwd: n,
      claudeConfigDir: process.env.CLAUDE_CONFIG_DIR,
      federationCacheDir: gdt() ?? void 0,
      canonicalClaudeDirs: ae(n),
      runnerFileCommandsDir: r,
      workspace: i,
      GITHUB_ACTION_PATH: process.env.GITHUB_ACTION_PATH,
      GITHUB_EVENT_PATH: process.env.GITHUB_EVENT_PATH,
      pathDirs: a,
    }),
    De(),
    t7o() === null)
  ) {
    let C = P1t();
    throw Error(
      C
        ? `sandbox.bwrapPath is set to ${C} but it is not an executable file. Fix the path in managed settings, or set CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=0 to disable (loses subprocess isolation).`
        : "bubblewrap is required for subprocess env scrubbing and isolation. Install with: sudo apt-get install -y bubblewrap, set sandbox.bwrapPath in managed settings, or set CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=0 to disable (loses subprocess isolation).",
    );
  }
  if (K() || iqa()) return;
  let { appendFile: c, mkdir: O, open: D } = await import("fs/promises");
  try {
    nct();
  } catch {}
  for (let C of [
    `${e}/.gitconfig`,
    `${e}/.bash_profile`,
    `${e}/.bashrc`,
    `${e}/.bash_aliases`,
    `${e}/.profile`,
    `${e}/.zshrc`,
    `${e}/.bunfig.toml`,
    `${e}/.netrc`,
    `${e}/.npmrc`,
    `${e}/.yarnrc`,
    `${e}/.yarnrc.yml`,
    `${n}/.npmrc`,
    `${n}/.yarnrc`,
    `${n}/.yarnrc.yml`,
    `${n}/bunfig.toml`,
    `${n}/package.json`,
    `${n}/.gitmodules`,
    `${n}/package-lock.json`,
    `${n}/yarn.lock`,
    `${n}/pnpm-lock.yaml`,
    "/tmp/inline-comments-buffer.jsonl",
    ...M.map((A) => `${n}/${A}`),
  ])
    try {
      await O(v(C), { recursive: !0 }), await (await D(C, "a")).close();
    } catch {}
  for (let C of [
    `${e}/.config/gh`,
    `${e}/.config/glab-cli`,
    `${e}/.config/git`,
    `${e}/.config/pip`,
    `${e}/.pip`,
    `${n}/.claude/commands`,
    `${n}/.claude/agents`,
    `${n}/node_modules/.bin`,
    ...(r ? [r] : []),
    ...a,
  ])
    try {
      await O(C, { recursive: !0 });
    } catch {}
  if (i && U.resolve(i) !== U.resolve(n)) {
    await O(`${i}/.git/hooks`).catch(() => {}),
      await O(`${i}/.git/glab-cli`).catch(() => {}),
      await O(`${i}/.git/modules`).catch(() => {}),
      await O(`${i}/.git/worktrees`).catch(() => {}),
      await O(`${i}/.git/info`).catch(() => {}),
      await O(`${i}/.github`, { recursive: !0 }).catch(() => {});
    for (let C of [
      `${i}/.git/config`,
      `${i}/.git/config.worktree`,
      `${i}/.git/info/exclude`,
      `${i}/.gitmodules`,
    ])
      try {
        await (await D(C, "a")).close();
      } catch {}
    try {
      let C = await D(`${i}/.git/commondir`, "wx");
      await C.writeFile(ee), await C.close();
    } catch {}
  }
  await O(`${n}/.git/info`).catch(() => {}),
    await O(`${n}/.git/modules`).catch(() => {}),
    await O(`${n}/.git/worktrees`).catch(() => {}),
    await O(`${n}/.git/glab-cli`).catch(() => {});
  try {
    await (await D(`${n}/.git/config.worktree`, "a")).close();
  } catch {}
  try {
    let C = await D(`${n}/.git/commondir`, "wx");
    await C.writeFile(ee), await C.close();
  } catch {}
  try {
    await c(
      `${n}/.git/info/exclude`,
      `
# claude-code scrub-mode stubs
${Un.map((C) => `/${C}`).join(`
`)}
`,
    );
  } catch {}
}
function De() {
  if (S.scriptCapsLatched !== void 0) return;
  let e = process.env.CLAUDE_CODE_SCRIPT_CAPS;
  if (!e) {
    S.setScriptCapsLatched(null);
    return;
  }
  try {
    let n = te(e);
    if (n && typeof n === "object" && !Array.isArray(n)) {
      let r = io(n, (i, a) => typeof i === "number" && Number.isFinite(i) && a.trim().length > 0);
      S.setScriptCapsLatched(Object.keys(r).length > 0 ? r : null);
    } else S.setScriptCapsLatched(null);
  } catch {
    S.setScriptCapsLatched(null);
  }
}
function n0a(e) {
  if (!ip()) return;
  if ((De(), !S.scriptCapsLatched)) return;
  let { scriptCapsLatched: n, scriptCallCounts: r } = S;
  for (let [i, a] of Object.entries(n)) {
    let c = e.split(i).length - 1;
    if (c > 0) {
      let O = (r.get(i) ?? 0) + c;
      if ((r.set(i, O), O > a))
        throw Error(
          `Script call limit exceeded: ${i} has been called ${O} times (cap: ${a}). This limit prevents data exfiltration via repeated write operations in untrusted-input workflows.`,
        );
    }
  }
}
function K6d(e) {
  T.of(F().host).getAgentProxyEnv = e;
}
function V6d(e) {
  T.of(F().host).getGhStandinDir = e;
}
function rrn() {
  return T.of(F().host).getAgentProxyEnv?.() ?? {};
}
function o0a() {
  return T.of(F().host).getGhStandinDir?.();
}
function r0a(e) {
  T.of(F().host).settingsEnvForChildren = e;
}
function n7o(e) {
  T.of(F().host).gitTokenForChildren = e;
}
function s0a(e) {
  T.of(F().host).hybridConnectionForChildren = e;
}
function FLn() {
  if (!nEd()) return de().map(([e, { own: n }]) => [e, n]);
  return [];
}
function i0a() {
  {
    let e = [...de().map(([n]) => n), ...Object.keys(jrn())];
    if (e.length > 0) {
      let n = ksi(() => $0n(() => ({ ...Gs() })));
      return e.map((r) => [r, n[yS(n, r)]]);
    }
  }
  return [];
}
function zoi(e, n) {
  if (n.length === 0) return e;
  let r = { ...e };
  for (let [i, a] of n) Ae(r, i, a);
  return r;
}
function de() {
  return Object.entries(T.of(F().host).hybridConnectionForChildren).filter(([e, { held: n }]) =>
    $Ln(e, n),
  );
}
function $Ln(e, n) {
  let r = process.env[e];
  return r === n || (n === "" && r === void 0 && E() === "windows");
}
function ydt(e = FLn()) {
  return zoi({ ...process.env }, e);
}
function Ae(e, n, r) {
  let i = yS(e, n);
  if (r === void 0) delete e[i];
  else e[i] = r;
}
function ddo(e) {
  let { settingsEnvForChildren: n } = T.of(F().host);
  return n[yS(n, e)];
}
function a0a() {
  return Ean().get("PATH") ?? ddo("PATH");
}
function Se() {
  return Object.fromEntries([...FLn(), ...Ean()]);
}
function RD(e) {
  let n = Se(),
    r = yS(n, e);
  if (Object.hasOwn(n, r)) return n[r];
  let { settingsEnvForChildren: i } = T.of(F().host);
  return i[yS(i, e)] ?? process.env[e];
}
var hn = "3";
function Koi() {
  return s.CLAUDE_BG_BACKEND === "daemon" && s.FORCE_COLOR === hn;
}
function Voi() {
  if (!Koi()) return !1;
  let { settingsEnvForChildren: e } = T.of(F().host);
  return !Object.hasOwn(e, yS(e, "FORCE_COLOR"));
}
function yS(e, n) {
  if (E() !== "windows" || Object.hasOwn(e, n)) return n;
  let r = n.toUpperCase();
  return Object.keys(e).find((i) => i.toUpperCase() === r) ?? n;
}
function qoi(e) {
  return e.startsWith("CLAUDE_CODE_ARTIFACT") && e.endsWith("_BASE_URL");
}
function Yoi(e) {
  let n = e.toUpperCase();
  return !vjt(e) && uIe(e) && !$Ed.has(n) && !oHn(n);
}
var ne = new Set(wJe.map((e) => e.toUpperCase()));
function Xoi() {
  if (!ULn()) return [];
  let e = T.of(F().host);
  if (!e.hipaaTierNoticeGiven)
    (e.hipaaTierNoticeGiven = !0),
      t(
        "Withholding this CLI's Anthropic credentials from child processes and config ${VAR} expansion: the org is under HIPAA, or its policy verdict has not landed yet",
      );
  return lsn;
}
function ULn() {
  return (J_() === "hosted_worker" && vkd()) || Uo("hipaa");
}
var re = new Set(lsn.map((e) => e.toUpperCase()));
function O1t(e) {
  let n = e.startsWith("INPUT_") ? e.slice(6) : e;
  return qoi(n) || nCt(n) || n.startsWith("OTEL_") || n === "CLAUDE_CODE_OTEL_DIAG_STDERR";
}
function P(e, n) {
  return (
    (e === "CLAUDE_CODE_OAUTH_TOKEN" || e === "ANTHROPIC_API_KEY") &&
    n[e] === fIe &&
    n.ANTHROPIC_UNIX_SOCKET !== void 0
  );
}
function YOe() {
  let e = process.env,
    n = (r) => P(r, e) && !Object.keys(e).some((i) => i !== r && i.toUpperCase() === r);
  return [
    ...wJe.filter((r) => !n(r)),
    ...(Ef() ||
    c2a(e, {
      CLAUDE_CODE_OAUTH_TOKEN: n("CLAUDE_CODE_OAUTH_TOKEN") ? e.CLAUDE_CODE_OAUTH_TOKEN : void 0,
      CLAUDE_CODE_OAUTH_REFRESH_TOKEN:
        e.CLAUDE_CODE_OAUTH_REFRESH_TOKEN && !iQr() && !ULn()
          ? e.CLAUDE_CODE_OAUTH_REFRESH_TOKEN
          : void 0,
    })
      ? ["CLAUDE_CODE_OAUTH_SCOPES"]
      : []),
    ...Object.keys(e).filter((r) => O1t(r.toUpperCase())),
    ...XVe(e),
    ...p0a(),
    ...Cza(),
    ...Xoi().filter((r) => !n(r)),
    "CLAUDE_CODE_SUBSCRIPTION_TYPE",
    "CLAUDE_CODE_RATE_LIMIT_TIER",
    "CLAUDE_CODE_PLUGIN_ATTRIBUTION",
    "CLAUDE_CODE_SKILL_ATTRIBUTION",
    "CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT",
    "CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT",
    "CLAUDE_CODE_BRIDGE_CHILD_MACHINE_SETTINGS",
    "CLAUDE_CODE_BRIDGE_CHILD_PROJECTS_ENTRYPOINT",
    "CLAUDE_CODE_BRIDGE_CHILD_CLI_ENTRYPOINT",
    "CLAUDE_CODE_BRIDGE_CHILD_START_DIR",
    "CLAUDE_CODE_CONFIG_PROBE",
    "CLAUDE_CODE_HOST_STARTED_AHEAD",
    "CLAUDE_CODE_HOST_PROMPT_SUPERSEDES_RECORD",
    "CLAUDE_CODE_MCP_SERVE_SETTINGS",
    "CLAUDE_CODE_MCP_SERVE_ENABLED_PLUGINS",
    "CLAUDE_CODE_MCP_SERVE_MACHINE_PLUGINS",
    "CLAUDE_CODE_REMOTE_TOOLS_FORWARD",
    "CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST",
    "CLAUDE_CODE_MCP_SERVE_WORKSPACE_ROOT",
    ...[],
    ...orn,
  ];
}
hvd(YOe);
var In = new Set([
    "BUN_GC_TIMER_INTERVAL",
    "BUN_GC_TIMER_DISABLE",
    "BUN_GC_RUNS_UNTIL_SKIP_RELEASE_ACCESS",
    "BUN_IDLE_GC_SECONDS",
  ]),
  gn = new Set([
    "MIMALLOC_PURGE_HOLES_MIN_INTERVAL",
    "MIMALLOC_PURGE_DELAY",
    "MIMALLOC_PURGE_HOLES",
    "MIMALLOC_PURGE_HOLES_LARGE_FLOOR",
    "MIMALLOC_PURGE_HOLES_LARGE_FLOOR_EPOCHS",
  ]);
function oe(e) {
  let n = e.toUpperCase();
  return (
    n.startsWith("BUN_JSC_") ||
    n.startsWith("BUN_AOT_") ||
    In.has(n) ||
    gn.has(n) ||
    n === "BUN_FEATURE_FLAG_HOT_CODE_HUGE_PAGES" ||
    n === "CLAUDE_CODE_COUNT_GARBAGE_COLLECTIONS" ||
    n === "CLAUDE_CODE_THREAD_CPU_ONE_IN" ||
    n === "CLAUDE_CODE_STREAM_EVENT_HOLD_MS" ||
    n === "CLAUDE_CODE_STREAM_EVENT_MAX_LINE_BYTES" ||
    n === "CLAUDE_CODE_STREAM_EVENT_NO_SUBSCRIBER_HOLD_MS" ||
    n === "CLAUDE_CODE_INCREMENTAL_REQUEST_BODY" ||
    n === "CLAUDE_CODE_PLAIN_DELTA_FAST_PATH" ||
    n === "CLAUDE_CODE_PLAIN_DELTA_DIRECT_WRITE" ||
    n === "CLAUDE_CODE_UNWATCHED_REPLY_HOLD_MS" ||
    n === "CLAUDE_CODE_MAIN_REPLY_HOLD_MS" ||
    n === "CLAUDE_CODE_FIRST_CALL_THINKING_TITLES" ||
    n === "CLAUDE_CODE_THINKING_RESUMPTION" ||
    n === "CLAUDE_CODE_PROJECTS_FEATURE_FLAGS" ||
    n === "CLAUDE_CODE_REMOTE_STALL_CHECK_INTERVAL_MS" ||
    n === "CLAUDE_CODE_CCR_ONE_PLUGIN_LOAD_PER_RELOAD" ||
    n === "CLAUDE_CODE_CCR_FOLD_FIRST_TURN_RESCAN" ||
    n === "CLAUDE_CODE_CCR_SLOW_SKILLS_WATCH" ||
    n === "CLAUDE_CODE_MCP_SERVE_TUNNEL_BINARY_FRAMES" ||
    n === "CLAUDE_CODE_MCP_SERVE_GARBAGE_COLLECTIONS" ||
    !1 ||
    n === "CLAUDE_CODE_CCR_REQUESTS_BY_FETCH" ||
    n === "CLAUDE_CODE_STREAM_TIMER_SLACK_MS" ||
    n === "CLAUDE_CODE_PLAIN_DELTA_TAKE_AT_SOURCE" ||
    n === "CLAUDE_CODE_RUNNER_START_NOTES" ||
    (n === "CLAUDE_CODE_RETRY_WATCHDOG" && Kh())
  );
}
function Te() {
  let e = T.of(F().host),
    n =
      e.gitTokenForChildren === void 0
        ? e.settingsEnvForChildren
        : { ...e.settingsEnvForChildren, CLAUDE_CODE_SESSION_ACCESS_TOKEN: e.gitTokenForChildren };
  return {
    proxyEnv: e.getAgentProxyEnv?.() ?? {},
    settingsEnvForChildren: { ...n, ...Z() },
    personsValues: Se(),
    ownEnv: process.env,
  };
}
function Gs(e) {
  let { proxyEnv: n, settingsEnvForChildren: r, personsValues: i, ownEnv: a } = Te(),
    c = Object.keys(n).length > 0,
    O = Object.keys(r).length > 0,
    D = Object.keys(i).length > 0,
    C = a,
    A = O || e !== void 0 || D;
  if (A) {
    C = { ...e, ...a };
    for (let [_, u] of Object.entries(r)) C[yS(C, _)] = u;
    for (let [_, u] of Object.entries(i)) Ae(C, _, u ?? e?.[_]);
  }
  let R = Object.keys(process.env),
    l = A ? Object.keys(C) : R,
    m = s.CLAUDE_CODE_REMOTE === !0,
    G = m && c,
    B = G ? { ...C, ...n } : C,
    x = m ? Goi(B) : {},
    le = Object.keys(x).length > 0,
    w = iQr(),
    ue =
      R.some((_) => ne.has(_.toUpperCase())) ||
      R.some((_) => O1t(_.toUpperCase())) ||
      process.env.CLAUDE_CODE_SUBSCRIPTION_TYPE !== void 0 ||
      process.env.CLAUDE_CODE_RATE_LIMIT_TIER !== void 0 ||
      (Ef() && process.env.CLAUDE_CODE_OAUTH_SCOPES !== void 0),
    pe = XVe(process.env),
    Re = p0a(),
    Le = Cza(),
    k = ULn() && R.some((_) => re.has(qx(_))),
    Y = !1;
  Y = orn.some((_) => process.env[_] !== void 0);
  let fe = R.some((_) => /^(INPUT_)?(OTEL_|CLAUDE_CODE_OTEL_DIAG_STDERR$)/i.test(_)),
    Ue = s.CLAUDE_CODE_PLUGIN_ATTRIBUTION !== void 0 || s.CLAUDE_CODE_SKILL_ATTRIBUTION !== void 0,
    he = s.CLAUDE_CODE_QUESTION_EXTENDED || s.CLAUDE_CODE_QUESTION_OPTIONAL_DESCRIPTIONS,
    Ie = s.CLAUDE_CODE_AGENT_PROGRESS_SUMMARIES,
    ge =
      s.CLAUDE_CODE_SDK_HAS_OAUTH_REFRESH ||
      s.CLAUDE_CODE_SDK_HAS_SESSIONS_OAUTH_REFRESH ||
      s.CLAUDE_CODE_HOST_AUTH_ASK_AT_START,
    Ne = s.CLAUDE_CODE_SDK_READS_SESSION_STATE,
    Pe = s.CLAUDE_CODE_SDK_READS_STARTUP_MARKS,
    me = Tz(),
    He = s.CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED,
    be = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_REMOTE_TOOLS_HOST_IDLE_RELEASE_MINUTES"),
    ve = l.some(
      (_) =>
        _.toUpperCase() === "CLAUDE_CODE_REMOTE_TOOLS_FORWARD" ||
        _.toUpperCase() === "CLAUDE_CODE_REMOTE_TOOLS_DESKTOP_APP_HOST",
    ),
    Me = !1,
    ye =
      s.CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT ||
      s.CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT ||
      s.CLAUDE_CODE_BRIDGE_CHILD_MACHINE_SETTINGS ||
      s.CLAUDE_CODE_BRIDGE_CHILD_PROJECTS_ENTRYPOINT ||
      s.CLAUDE_CODE_BRIDGE_CHILD_CLI_ENTRYPOINT ||
      s.CLAUDE_CODE_BRIDGE_CHILD_START_DIR !== void 0,
    Ge = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_HOST_ALLOW_RESETS_DENIAL_STREAK"),
    Be = s.CLAUDE_CODE_CONFIG_PROBE,
    xe = s.CLAUDE_CODE_HOST_STARTED_AHEAD,
    $e = s.CLAUDE_CODE_MCP_STARTUP_WAIT_MS !== void 0,
    we = s.CLAUDE_CODE_OVERLOADED_RETRY_MAX_WAIT_MS !== void 0,
    Fe = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_SPARE_DEFER_ALL_MCP"),
    Ke = s.CLAUDE_CODE_REMOTE_MCP_CONFIG,
    Ye = s.CLAUDE_CODE_MCP_APPS_HOST || s.CLAUDE_CODE_MCP_APPS_NO_TOOL_ROUTE,
    Ve = s.CLAUDE_CODE_NOTIFICATIONS_HOST,
    V = !1;
  V = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_HOST_SHOWS_CONNECTION_NOTICE");
  let je = s.CLAUDE_CODE_UPFRONT_TOOLS !== void 0,
    Xe = s.CLAUDE_CODE_ATTACHMENTS_BY_PATH,
    ze = s.CLAUDE_CODE_PROGRAM_USE_CASE_ID !== void 0,
    Je = s.CLAUDE_CODE_SLEEP_COMPACT || s.CLAUDE_CODE_SLEEP_COMPACT_AFTER_MS !== void 0,
    Qe = s.CLAUDE_CODE_RESUME_SESSIONSTART_HOOKS_WAIT_MS !== void 0,
    qe = s.CLAUDE_CODE_ARTIFACT_SHARE !== void 0,
    Ze = s.CLAUDE_CODE_AUTOUPDATER_DISABLED_BY_HOST !== void 0,
    en = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_ARTIFACT_VERSIONS"),
    nn = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_HOST_GUARDS_ARTIFACTS_MCP"),
    tn = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_SDK_MCP_TOOL_IDLE_TIMEOUT"),
    rn = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_HOST_ARTIFACT_TYPE_COMMANDS"),
    on =
      s.CLAUDE_CODE_WARN_DISK_FREE_GIB !== void 0 ||
      s.CLAUDE_CODE_WARN_MEMORY_FREE_GIB !== void 0 ||
      s.CCR_BYOC_RESOURCE_WATCHDOG_TELEMETRY,
    sn = s.CLAUDE_CHROME_TAB_GROUP_KEY !== void 0,
    _n = l.some((_) => _.toUpperCase() === "CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS"),
    En = s.CLAUDE_CODE_HOST_PROMPT_SUPERSEDES_RECORD,
    Cn =
      LS.CLAUDE_CODE_MCP_SERVE_SETTINGS !== void 0 ||
      LS.CLAUDE_CODE_MCP_SERVE_ENABLED_PLUGINS !== void 0 ||
      LS.CLAUDE_CODE_MCP_SERVE_MACHINE_PLUGINS !== void 0 ||
      LS.CLAUDE_CODE_MCP_SERVE_WORKSPACE_ROOT !== void 0,
    cn = s.CLAUDE_CODE_REPLY_GATE_POLICY !== void 0,
    H = !1;
  H = l.some(_e);
  let j = m && l.some(oe),
    X =
      s.CLAUDE_CODE_RUNNER_MODEL_SOCKET !== void 0 &&
      s.ANTHROPIC_UNIX_SOCKET === s.CLAUDE_CODE_RUNNER_MODEL_SOCKET,
    an = !1;
  if (
    e === void 0 &&
    !X &&
    !c &&
    !le &&
    !w &&
    !Y &&
    !ue &&
    !pe.length &&
    !Re.length &&
    !Le.length &&
    !k &&
    !fe &&
    !O &&
    !D &&
    !Ue &&
    !he &&
    !Ie &&
    !ge &&
    !Ne &&
    !Pe &&
    !me &&
    !He &&
    !be &&
    !Ge &&
    !ve &&
    !Me &&
    !ye &&
    !Be &&
    !xe &&
    !$e &&
    !we &&
    !Fe &&
    !Ke &&
    !Ye &&
    !Ve &&
    !V &&
    !je &&
    !Xe &&
    !ze &&
    !Je &&
    !Qe &&
    !qe &&
    !Ze &&
    !on &&
    !en &&
    !nn &&
    !tn &&
    !rn &&
    !sn &&
    !_n &&
    !En &&
    !Cn &&
    !cn &&
    !H &&
    !j &&
    !an
  )
    return process.env;
  let z = { ...n, ...x },
    d = (G || A) && E() !== "windows" ? B : { ...C };
  for (let _ of Object.keys(z)) {
    let u = yS(d, _);
    if (u !== _) delete d[u];
  }
  Object.assign(d, z);
  let On = new Set(
      [
        ...YOe(),
        "CLAUDE_CODE_SUBSCRIPTION_TYPE",
        "CLAUDE_CODE_RATE_LIMIT_TIER",
        "CLAUDE_CODE_QUESTION_EXTENDED",
        "CLAUDE_CODE_QUESTION_OPTIONAL_DESCRIPTIONS",
        "CLAUDE_CODE_AGENT_PROGRESS_SUMMARIES",
        "CLAUDE_CODE_SDK_HAS_OAUTH_REFRESH",
        "CLAUDE_CODE_SDK_HAS_SESSIONS_OAUTH_REFRESH",
        "CLAUDE_CODE_HOST_AUTH_ASK_AT_START",
        "CLAUDE_CODE_SDK_READS_SESSION_STATE",
        "CLAUDE_CODE_SDK_READS_STARTUP_MARKS",
        "CLAUDE_CODE_REMOTE_TOOLS_PIN_STORED_LOGIN",
        "CLAUDE_CODE_REMOTE_TOOLS_HOST_ALLOWS_UNATTENDED",
        "CLAUDE_CODE_REMOTE_TOOLS_HOST_IDLE_RELEASE_MINUTES",
        "CLAUDE_CODE_HOST_ALLOW_RESETS_DENIAL_STREAK",
        "CLAUDE_CODE_BRIDGE_CHILD_AUTO_DEFAULT",
        "CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT",
        "CLAUDE_CODE_BRIDGE_CHILD_MACHINE_SETTINGS",
        "CLAUDE_CODE_BRIDGE_CHILD_PROJECTS_ENTRYPOINT",
        "CLAUDE_CODE_BRIDGE_CHILD_CLI_ENTRYPOINT",
        "CLAUDE_CODE_BRIDGE_CHILD_START_DIR",
        "CLAUDE_CODE_CONFIG_PROBE",
        "CLAUDE_CODE_HOST_STARTED_AHEAD",
        "CLAUDE_CODE_MCP_STARTUP_WAIT_MS",
        "CLAUDE_CODE_OVERLOADED_RETRY_MAX_WAIT_MS",
        "CLAUDE_CODE_SPARE_DEFER_ALL_MCP",
        "CLAUDE_CODE_REMOTE_MCP_CONFIG",
        "CLAUDE_CODE_REPLY_GATE_POLICY",
        "CLAUDE_CODE_MCP_APPS_HOST",
        "CLAUDE_CODE_MCP_APPS_NO_TOOL_ROUTE",
        "CLAUDE_CODE_NOTIFICATIONS_HOST",
        "CLAUDE_CODE_HOST_SHOWS_CONNECTION_NOTICE",
        "CLAUDE_CODE_UPFRONT_TOOLS",
        "CLAUDE_CODE_ATTACHMENTS_BY_PATH",
        "CLAUDE_CODE_PROGRAM_USE_CASE_ID",
        "CLAUDE_CODE_SLEEP_COMPACT",
        "CLAUDE_CODE_SLEEP_COMPACT_AFTER_MS",
        "CLAUDE_CODE_RESUME_SESSIONSTART_HOOKS_WAIT_MS",
        "CLAUDE_CODE_ARTIFACT_SHARE",
        "CLAUDE_CODE_ARTIFACT_VERSIONS",
        "CLAUDE_CODE_HOST_GUARDS_ARTIFACTS_MCP",
        "CLAUDE_CODE_HOST_ARTIFACT_TYPE_COMMANDS",
        "CLAUDE_CODE_AUTOUPDATER_DISABLED_BY_HOST",
        "CLAUDE_CODE_SDK_MCP_TOOL_IDLE_TIMEOUT",
        "CLAUDE_CODE_WARN_DISK_FREE_GIB",
        "CLAUDE_CODE_WARN_MEMORY_FREE_GIB",
        "CCR_BYOC_RESOURCE_WATCHDOG_TELEMETRY",
        "CLAUDE_CHROME_TAB_GROUP_KEY",
        "CLAUDE_CODE_EVEN_MORE_DANGEROUSLY_SKIP_PERMISSIONS",
      ].map((_) => _.toUpperCase()),
    ),
    h = Object.keys(d);
  for (let _ of h)
    if (
      On.has(_.toUpperCase()) ||
      O1t(_.toUpperCase()) ||
      (ne.has(_.toUpperCase()) && !P(_, d)) ||
      (k && re.has(qx(_)) && (_.includes("-") || !P(_, d)))
    )
      delete d[_];
  for (let _ of orn) delete d[_];
  if (Voi()) delete d[yS(d, "FORCE_COLOR")];
  for (let _ of h) if (_.startsWith("OTEL_")) delete d[_];
  if (
    (delete d.CLAUDE_CODE_OTEL_DIAG_STDERR,
    delete d.CLAUDE_CODE_PLUGIN_ATTRIBUTION,
    delete d.CLAUDE_CODE_SKILL_ATTRIBUTION,
    H)
  ) {
    for (let _ of h) if (_e(_)) delete d[_];
  }
  if (j) {
    for (let _ of h) if (oe(_)) delete d[_];
  }
  if (X) {
    if (
      (delete d.ANTHROPIC_UNIX_SOCKET,
      delete d.CLAUDE_CODE_OAUTH_TOKEN,
      delete d.CLAUDE_CODE_OAUTH_401_WAIT_MS,
      delete d.ANTHROPIC_BASE_URL,
      s.SESSION_INGRESS_URL !== void 0)
    )
      d.ANTHROPIC_BASE_URL = s.SESSION_INGRESS_URL;
  }
  if (!w) return d;
  let Dn = Nn(),
    dn = eHn().length > 0;
  for (let [_, u] of Object.entries(d)) {
    if (u === ioe && Object.hasOwn(n, _)) continue;
    if (P(_, d)) continue;
    if (Dn.has(qx(_)) || VXo.test(_) || csn(_) || (dn && Yoi(_))) {
      delete d[_];
      continue;
    }
    if (u === void 0 || vjt(_)) continue;
    let L = typeof u === "string" ? u : String(u);
    if (Z0n(_)) {
      let g = GXo(_, L);
      if (g.value !== L) d[_] = g.value;
      if (g.cut) {
        let N = I$a(_, g.value);
        if (N !== void 0 && !O$a(d, N.name)) d[N.name] = N.value;
      }
      continue;
    }
    let I = KXo(_, L);
    if (I === void 0) {
      if (kW(L)) delete d[_];
    } else if (I !== L)
      if (I === "") delete d[_];
      else d[_] = I;
  }
  return d;
}
function l0a(e) {
  if (E() === "windows") return !0;
  let n = Object.values(Te());
  for (let r of e) if (n.some((i) => i[r] !== void 0)) return !0;
  return !1;
}
function d0a() {
  let e = s.CLAUDE_CODE_MCP_ALLOWLIST_ENV;
  if (e !== void 0) return e;
  return process.env.CLAUDE_CODE_ENTRYPOINT === "local-agent";
}
function c0a(e) {
  let n = E() === "windows",
    r = Object.keys(e).filter(
      (i) =>
        i === "AWS_BEARER_TOKEN_BEDROCK" || (n && i.toUpperCase() === "AWS_BEARER_TOKEN_BEDROCK"),
    );
  if (r.some((i) => e[i] === "")) for (let i of r) delete e[i];
}
function aQr() {
  let e = S.scrubPathsLatched,
    n = e?.home ?? ie(),
    r = e?.originalCwd ?? ke(),
    i = e?.GITHUB_ACTION_PATH ?? process.env.GITHUB_ACTION_PATH,
    a = e?.runnerFileCommandsDir ?? (process.env.GITHUB_ENV ? v(process.env.GITHUB_ENV) : void 0),
    c = e?.workspace ?? process.env.GITHUB_WORKSPACE,
    O =
      c && U.resolve(c) !== U.resolve(r)
        ? [
            `${c}/.git/hooks`,
            `${c}/.git/config`,
            `${c}/.git/config.lock`,
            `${c}/.git/config.worktree`,
            `${c}/.git/config.worktree.lock`,
            `${c}/.git/commondir`,
            `${c}/.git/worktrees`,
            `${c}/.git/modules`,
            `${c}/.git/info/exclude`,
            `${c}/.git/glab-cli`,
            `${c}/.gitmodules`,
            `${c}/.github`,
            `${c}/.claude`,
          ]
        : [];
  return {
    filesystem: {
      allowWrite: ce,
      denyRead: [
        "/run/docker.sock",
        "/run/containerd/containerd.sock",
        "/run/podman/podman.sock",
        "/run/buildkit/buildkitd.sock",
        "/run/dbus",
        "/run/user",
        e?.federationCacheDir ?? gdt(),
      ].filter((D) => !!D),
      denyWrite: [
        `${n}/.bash_profile`,
        `${n}/.bashrc`,
        `${n}/.bash_aliases`,
        `${n}/.bash_login`,
        `${n}/.bash_logout`,
        `${n}/.profile`,
        `${n}/.zshrc`,
        `${n}/.zprofile`,
        `${n}/.zshenv`,
        `${n}/.zlogin`,
        `${n}/.zlogout`,
        `${n}/.claude`,
        `${n}/.claude.json`,
        e?.claudeConfigDir ?? process.env.CLAUDE_CONFIG_DIR,
        `${n}/.gitconfig`,
        `${n}/.config/git`,
        `${n}/.bunfig.toml`,
        `${r}/bunfig.toml`,
        `${r}/package.json`,
        ...M.map((D) => `${r}/${D}`),
        `${n}/.npmrc`,
        `${r}/.npmrc`,
        `${n}/.yarnrc`,
        `${n}/.yarnrc.yml`,
        `${r}/.yarnrc`,
        `${r}/.yarnrc.yml`,
        `${n}/.config/pip`,
        `${n}/.pip`,
        `${r}/package-lock.json`,
        `${r}/yarn.lock`,
        `${r}/pnpm-lock.yaml`,
        `${r}/node_modules/.bin`,
        `${r}/.git/modules`,
        `${r}/scripts`,
        `${r}/.claude`,
        ...(e?.canonicalClaudeDirs ?? ae(r)),
        `${r}/.github`,
        `${n}/.local/bin`,
        `${n}/runners`,
        `${n}/actions-runner`,
        "/tmp/inline-comments-buffer.jsonl",
        ...(e?.pathDirs ?? []),
        a,
        i,
        i && i.includes("/_actions/") ? i.slice(0, i.indexOf("/_actions/") + 9) : void 0,
        e?.GITHUB_EVENT_PATH ?? process.env.GITHUB_EVENT_PATH,
        `${n}/.config/gh`,
        `${n}/.config/glab-cli`,
        `${n}/.netrc`,
        `${n}/.ssh`,
        `${r}/.git/hooks`,
        `${r}/.git/config`,
        `${r}/.git/config.lock`,
        `${r}/.git/config.worktree`,
        `${r}/.git/config.worktree.lock`,
        `${r}/.git/commondir`,
        `${r}/.git/worktrees`,
        `${r}/.gitmodules`,
        `${r}/.git/info/exclude`,
        `${r}/.git/glab-cli`,
        ...O,
      ].filter((D) => !!D),
    },
  };
}
function _e(e) {
  return e.startsWith("CLAUDE_CODE_RELAUNCH_PROACTIVITY_");
}
var b;
function Nn() {
  let e = eHn(),
    n = e.length > 0;
  if (b?.armed !== n) b = { armed: n, names: new Set([...gXe, ...e].map((r) => r.toUpperCase())) };
  return b.names;
}
export {
  gdt,
  ioe,
  NLn,
  obd,
  e0a,
  J_,
  P1t,
  rbd,
  t7o,
  Goi,
  sbd,
  ibd,
  orn,
  ip,
  iQr,
  oae,
  t0a,
  n0a,
  K6d,
  V6d,
  rrn,
  o0a,
  r0a,
  n7o,
  s0a,
  FLn,
  i0a,
  zoi,
  $Ln,
  ydt,
  ddo,
  a0a,
  RD,
  Koi,
  Voi,
  yS,
  qoi,
  Yoi,
  Xoi,
  ULn,
  O1t,
  YOe,
  Gs,
  l0a,
  d0a,
  c0a,
  aQr,
};
