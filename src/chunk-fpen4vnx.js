// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, b, Zo } from "/$bunfs/root/chunk-xjthbgqx.js";
import { FE } from "/$bunfs/root/chunk-m8fd4txa.js";
import { nr, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { VVe, Hss, Gui, xV, Vae, wJe, Uss, XVe, JZ } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { BW, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { PV } from "/$bunfs/root/chunk-53yfcdkr.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { rU, YKe } from "/$bunfs/root/chunk-3z8bwdme.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { xk } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import me from "child_process";
import { EventEmitter as Mt } from "events";
import { constants as Ft } from "os";
class pe {
  count = 0;
  emitted = { afterExit: !1, exit: !1 };
  listeners = { afterExit: [], exit: [] };
  on(e, n) {
    this.listeners[e].push(n);
  }
  removeListener(e, n) {
    let r = this.listeners[e].indexOf(n);
    if (r >= 0) this.listeners[e].splice(r, 1);
  }
  emit(e, n, r) {
    let o = e === "exit" ? [e, "afterExit"] : [e],
      i = 0;
    for (let _ of this.emitted[e] ? [] : o) {
      let u = this.emitted[_] ? [] : this.listeners[_];
      this.emitted[_] = !0;
      for (let a = 0; a < u.length; a++) i += Number(u[a](n, r) === !0);
    }
    return i > 0;
  }
}
var Q = Symbol.for("signal-exit emitter"),
  U =
    Reflect.get(globalThis, Q) ??
    Reflect.get(Object.defineProperty(globalThis, Q, { value: new pe() }), Q),
  G = process,
  h = Object(G),
  { emit: Te, reallyExit: fe } = h,
  { platform: q } = G,
  Dt = ["SIGHUP", "SIGINT", "SIGTERM"],
  ht = [
    "SIGALRM",
    "SIGABRT",
    "SIGVTALRM",
    "SIGXCPU",
    "SIGXFSZ",
    "SIGUSR2",
    "SIGSYS",
    "SIGQUIT",
    "SIGIOT",
  ],
  Ut = ["SIGIO", "SIGPOLL", "SIGPWR", "SIGSTKFLT"],
  bt = [...Dt, ...(q === "win32" ? [] : ht), ...(q === "linux" ? Ut : [])].map((e) => ({
    signal: e,
    listener: $t.bind(null, e),
  })),
  V = !1;
function bW(e, n) {
  if (!V) (V = !0), U.count++, Ie("on"), (h.emit = Gt), (h.reallyExit = yt);
  let r = n?.alwaysLast ? "afterExit" : "exit";
  return (
    U.on(r, e),
    () => {
      U.removeListener(r, e);
      let { afterExit: o, exit: i } = U.listeners;
      if (o.length + i.length === 0) Se();
    }
  );
}
function Gt(e, ...n) {
  if (e === "exit" && typeof n[0] === "number") h.exitCode = n[0];
  let r = Te.call(G, e, ...n);
  if (e === "exit") U.emit("exit", h.exitCode, null);
  return r;
}
function yt(e) {
  return ((h.exitCode = e || 0), U.emit("exit", h.exitCode, null), fe.call(G, h.exitCode));
}
function Se() {
  if (V) (V = !1), Ie("removeListener"), (h.emit = Te), (h.reallyExit = fe), U.count--;
}
function Ie(e) {
  for (let { signal: n, listener: r } of bt)
    try {
      G[e](n, r);
    } catch {}
}
function $t(e) {
  let n = Reflect.get(G, "__signal_exit_emitter__")?.count;
  if (G.listeners(e).length !== U.count + (typeof n === "number" ? n : 0)) return;
  if ((Se(), !U.emit("exit", null, e)))
    G.kill(G.pid, e === "SIGHUP" && q === "win32" ? "SIGINT" : e);
}
import { PassThrough as wt, Readable as Kt } from "stream";
import { setTimeout as vt } from "timers/promises";
var xt = {
  SIGABRT: "Aborted",
  SIGALRM: "Timer",
  SIGBREAK: "Ctrl+Break",
  SIGBUS: "Bad memory access",
  SIGEMT: "Emulator trap",
  SIGFPE: "Arithmetic error",
  SIGHUP: "Hangup",
  SIGILL: "Illegal instruction",
  SIGINT: "Ctrl+C",
  SIGIO: "I/O ready",
  SIGIOT: "Aborted",
  SIGKILL: "Killed",
  SIGPIPE: "Broken pipe",
  SIGPOLL: "I/O ready",
  SIGPROF: "Timer",
  SIGPWR: "Power failure",
  SIGQUIT: "Quit",
  SIGSEGV: "Segmentation fault",
  SIGSTKFLT: "Stack fault",
  SIGSYS: "Bad system call",
  SIGTERM: "Termination",
  SIGTRAP: "Breakpoint",
  SIGUSR1: "User-defined signal",
  SIGUSR2: "User-defined signal",
  SIGVTALRM: "Timer",
  SIGXCPU: "CPU time limit",
  SIGXFSZ: "File size limit",
};
function Oe(e, n) {
  let r = [e, ...n];
  return {
    get command() {
      return r.join(" ");
    },
    get escapedCommand() {
      return r
        .map((o) =>
          typeof o !== "string" || /^[\w.-]+$/.test(o) ? o : `"${o.replaceAll('"', '\\"')}"`,
        )
        .join(" ");
    },
  };
}
function ee({ printed: e, options: { timeout: n, cwd: r = process.cwd() } }, o, i, _, u, a) {
  let { error: d, timedOut: T } = o,
    f = o.exitCode ?? void 0,
    I = o.signal ?? void 0,
    R = I && xt[I],
    S = Object(d).code,
    C = T
      ? `timed out after ${n} milliseconds`
      : u
        ? "was canceled"
        : S !== void 0
          ? `failed with ${S}`
          : I !== void 0
            ? `was killed with ${I} (${R})`
            : f !== void 0
              ? `failed with exit code ${f}`
              : "failed",
    g = Object.prototype.toString.call(d) === "[object Error]" ? Object(d) : void 0,
    N = `Command ${C}: ${e.command}`,
    X = g
      ? `${N}
${g.message}`
      : N,
    z = [X, _, i].filter(Boolean).join(`
`);
  return Object.assign(g ? Ht(g, z) : Error(z), {
    shortMessage: X,
    ...e,
    exitCode: f,
    signal: I,
    signalDescription: R,
    stdout: i,
    stderr: _,
    cwd: r,
    failed: !0,
    timedOut: Boolean(T),
    isCanceled: u,
    killed: a && !T,
  });
}
function Ht(e, n) {
  let r = Object.defineProperties(
    Object.setPrototypeOf(Error(), Object.getPrototypeOf(e)),
    Object.getOwnPropertyDescriptors(e),
  );
  return (
    (r.stack = e.stack?.replace(e.message, () => n)),
    Object.assign(r, { message: n, originalMessage: e.message })
  );
}
var Vt = 5000,
  Yt = -4071;
function Pco(e, n, r) {
  let o = Pe(e, n, r),
    { options: i } = o,
    { timeout: _, killSignal: u = "SIGTERM" } = i;
  if (_ !== void 0 && !(Number.isInteger(_) && _ >= 0))
    throw TypeError(
      `Expected the \`timeout\` option to be a non-negative integer, got \`${_}\` (${typeof _})`,
    );
  let a;
  try {
    let I = he(o);
    a = I ? Ce(I, i.stdio) : me.spawn(o.file, o.args, { ...i, timeout: void 0 });
  } catch (I) {
    let R = Promise.reject(Ue(I, o)),
      { code: S, errno: C } = Object(I),
      g = Ce(
        C === void 0
          ? Object.assign(
              Error(
                "the command, an argument, a variable or the working directory was refused (the value is not shown)",
              ),
              { code: S },
            )
          : I,
        i.stdio,
      );
    return (g.on("error", () => {}), ge(g, () => R));
  }
  let d = new Promise((I, R) => {
    a.on("exit", (S, C) => I({ exitCode: S, signal: C })),
      a.on("error", R),
      a.stdin?.on("error", R);
  });
  if (_) {
    let I;
    d = Promise.race([
      new Promise((R, S) => {
        I = setTimeout(() => {
          try {
            a.kill(u);
          } catch (C) {
            a.emit("error", C);
          }
          S(Object.assign(Error("Timed out"), { timedOut: !0, signal: u }));
        }, _);
      }),
      d,
    ]).finally(() => I.unref?.());
    for (let R of ["exit", "close"]) a.once(R, () => clearTimeout(I));
  }
  if (i.cleanup && !i.detached) {
    let I = bW(() => void a.kill());
    d = d.finally(I);
  }
  let T = a.kill.bind(a);
  if (
    ((a.kill = (I = "SIGTERM", R) => {
      let S = T(I);
      if (
        S &&
        R?.forceKillAfterTimeout !== !1 &&
        (I === Ft.signals.SIGTERM || String(I).toUpperCase() === "SIGTERM")
      )
        setTimeout(T, Vt, "SIGKILL").unref();
      return S;
    }),
    i.input instanceof Kt)
  )
    i.input.pipe(a.stdin);
  else if (i.input !== void 0) a.stdin.end(i.input);
  let f;
  return ge(a, () => (f ??= kt(a, d, o)));
}
function Y(e, n, r) {
  let o = Pe(e, n, r),
    { options: i } = o,
    _;
  try {
    let f = he(o);
    _ = f ? Object({ error: f, status: null, signal: null }) : me.spawnSync(o.file, o.args, i);
  } catch (f) {
    throw Ue(f, o);
  }
  let { error: u, status: a, signal: d } = _,
    T = u === void 0 ? void 0 : "";
  return be(
    o,
    { error: u, exitCode: a, signal: d, timedOut: Object(u).code === "ETIMEDOUT" },
    _.stdout ?? T,
    _.stderr ?? T,
    !1,
    d !== null,
  );
}
function Pe(e, n, r) {
  let o = Re(n) ? n : [],
    i = (Re(n) ? r : (n ?? r)) ?? {},
    _ = { file: e, args: [...o] };
  if (!i.cwd) process.cwd();
  let { stdio: u = [i.stdin, i.stdout, i.stderr] } = i;
  if (i.stdio !== void 0 && [i.stdin, i.stdout, i.stderr].some((d) => d !== void 0))
    throw Error(
      "It's not possible to provide `stdio` in combination with one of `stdin`, `stdout`, `stderr`",
    );
  let a = {
    buffer: !0,
    cleanup: !0,
    encoding: "utf8",
    extendEnv: !0,
    maxBuffer: 1e8,
    reject: !0,
    stripFinalNewline: !0,
    windowsHide: !0,
    ...i,
    ...(_.isVerbatim && { windowsVerbatimArguments: !0 }),
  };
  return {
    ..._,
    printed: Oe(e, o),
    options: {
      ...a,
      env: a.extendEnv ? { ...process.env, ...i.env } : i.env,
      stdio:
        typeof u === "string" ? u : Array.from({ length: Math.max(u.length, 3) }, (d, T) => u[T]),
    },
  };
}
function Re(e) {
  return Array.isArray(e);
}
function ge(e, n) {
  for (let r of ["then", "catch", "finally"])
    Object.defineProperty(e, r, {
      configurable: !0,
      writable: !0,
      value: (...o) => Reflect.apply(Promise.prototype[r], n(), o),
    });
  return e;
}
async function kt(e, n, r) {
  let { options: o } = r,
    i = o.buffer ? Ae(e.stdout, o, o.onStdout) : void 0,
    _ = o.buffer ? Ae(e.stderr, o) : void 0,
    u;
  try {
    u = await Promise.all([n, i?.whole, _?.whole]);
  } catch (a) {
    let { signal: d, timedOut: T } = Object(a);
    u = await Promise.all([{ error: a, signal: d, timedOut: T }, i?.soFar(), _?.soFar()]);
  }
  return be(r, ...u, o.signal?.aborted ?? !1, e.killed);
}
function Ae(e, { encoding: n, maxBuffer: r = 1 / 0 }, o) {
  if (!e) return;
  let i = n === "utf8",
    _ = new TextDecoder(),
    u = [],
    a = "",
    d = r;
  function T(R) {
    let S = R.length > d ? R.slice(0, d) : R;
    if (typeof S === "string") (a += S), o?.(S);
    else u.push(S);
    if (((d -= R.length), d < 0)) throw new De();
  }
  async function f(R) {
    for await (let S of R)
      T(typeof S === "string" ? (i ? S : Buffer.from(S)) : i ? _.decode(S, { stream: !0 }) : S);
    if (i) T(_.decode());
    return i ? a : Buffer.concat(u).toString(n);
  }
  let I = f(e);
  return {
    whole: I,
    async soFar() {
      return (await vt(0), e.destroy(), I.catch(() => (i ? a : Buffer.concat(u))));
    },
  };
}
class De extends Error {
  name = "MaxBufferError";
  constructor() {
    super("maxBuffer exceeded");
  }
}
function he({ file: e, args: n, isVerbatim: r }) {
  return r && n.some((o) => /[\r\n\x1a]/.test(o))
    ? Object.assign(Error("a line end or Ctrl-Z cannot go through cmd.exe"), {
        code: "EINVAL",
        errno: Yt,
        syscall: `spawn ${e}`,
      })
    : void 0;
}
function Ce(e, n) {
  let r = [0, 1, 2].map((a) =>
      ((typeof n === "string" ? n : n[a]) ?? "pipe") === "pipe" ? new wt() : null,
    ),
    [o, i, _] = r,
    u = Object.assign(new Mt(), {
      stdin: o,
      stdout: i,
      stderr: _,
      stdio: r,
      exitCode: null,
      signalCode: null,
      killed: !1,
      kill: () => !1,
      ref() {},
      unref() {},
    });
  return (
    process.nextTick(
      (a, d) => {
        Object(a.stdin).resume?.(),
          a.stdout?.push(null),
          a.stderr?.push(null),
          a.emit("error", d),
          a.emit("close", Object(d).errno ?? null, null);
      },
      u,
      e,
    ),
    Object(u)
  );
}
function Ue(e, n) {
  return ee(n, { error: e }, "", "", !1, !1);
}
function be(e, n, r, o, i, _) {
  let { reject: u, stripFinalNewline: a } = e.options,
    d = a ? Ne(r) : r,
    T = a ? Ne(o) : o;
  if (!n.error && n.exitCode === 0 && n.signal === null)
    return Object.assign(e.printed, {
      exitCode: 0,
      stdout: d,
      stderr: T,
      failed: !1,
      timedOut: !1,
      isCanceled: !1,
      killed: !1,
    });
  let f = ee(e, n, d, T, i, _);
  if (u) throw f;
  return f;
}
function Ne(e) {
  if (e === void 0) return e;
  let n = (o) => (typeof e === "string" ? e.charCodeAt(o) : e[o]),
    r = e.length;
  if (n(r - 1) === 10) r--;
  if (n(r - 1) === 13) r--;
  return typeof e === "string" ? e.slice(0, r) : e.subarray(0, r);
}
var Bt = [
    "ANTHROPIC_API_KEY",
    "CLAUDE_CODE_OAUTH_TOKEN",
    "CLAUDE_CODE_SESSIONS_OAUTH_TOKEN",
    "CLAUDE_CODE_RUNNER_MODEL_SOCKET",
    "CLAUDE_CODE_ARTIFACTS_API_TOKEN",
    "CLAUDE_CODE_MEMORY_API_TOKEN",
    "CLAUDE_CODE_SLACK_TAG_TOKEN",
    "ANTHROPIC_AUTH_TOKEN",
    "ANTHROPIC_FOUNDRY_API_KEY",
    "ANTHROPIC_FOUNDRY_AUTH_TOKEN",
    "ANTHROPIC_AWS_API_KEY",
    "ANTHROPIC_CUSTOM_HEADERS",
    "AWS_SECRET_ACCESS_KEY",
    "AWS_SESSION_TOKEN",
    "AWS_BEARER_TOKEN_BEDROCK",
    "GOOGLE_APPLICATION_CREDENTIALS",
    "GOOGLE_GHA_CREDS_PATH",
    "AZURE_CLIENT_SECRET",
    "IDENTITY_HEADER",
    "MSI_SECRET",
    "AZURE_CLIENT_CERTIFICATE_PATH",
    "AZURE_CLIENT_CERTIFICATE_PASSWORD",
    "AZURE_PASSWORD",
    "AZURE_FEDERATED_TOKEN_FILE",
    "AWS_WEB_IDENTITY_TOKEN_FILE",
    "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
    "AWS_CONTAINER_CREDENTIALS_FULL_URI",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE",
    "CLOUDSDK_AUTH_ACCESS_TOKEN",
    "GOOGLE_OAUTH_ACCESS_TOKEN",
    "CLAUDE_CODE_OAUTH_REFRESH_TOKEN",
    "HF_TOKEN",
    "HUGGING_FACE_HUB_TOKEN",
    "HUGGINGFACEHUB_API_TOKEN",
    "NODE_AUTH_TOKEN",
    "NUGET_AUTH_TOKEN",
    "CARGO_REGISTRY_TOKEN",
    "TWINE_PASSWORD",
    "TWINE_USERNAME",
    "PYPI_TOKEN",
    "PYPI_API_TOKEN",
    "UV_PUBLISH_TOKEN",
    "UV_PUBLISH_PASSWORD",
    "UV_PUBLISH_USERNAME",
    "FLIT_PASSWORD",
    "FLIT_USERNAME",
    "HATCH_INDEX_AUTH",
    "HATCH_INDEX_USER",
    "GEM_HOST_API_KEY",
    "MATURIN_PYPI_TOKEN",
    "MATURIN_PASSWORD",
    "MATURIN_USERNAME",
    "CONAN_LOGIN_USERNAME",
    "CONAN_PASSWORD",
    "ANACONDA_API_TOKEN",
    "BINSTAR_API_TOKEN",
    "VAULT_TOKEN",
    "VAULT_AUTH_TOKEN",
    "VAULT_ROLE_ID",
    "VAULT_SECRET_ID",
    "CONSUL_HTTP_TOKEN",
    "CONSUL_HTTP_AUTH",
    "NOMAD_TOKEN",
    "NOMAD_HTTP_AUTH",
    "CI_REGISTRY_USER",
    "CI_DEPLOY_USER",
    "JF_USER",
    "FASTLANE_SESSION",
    "MATCH_GIT_BASIC_AUTHORIZATION",
    "SONAR_TOKEN",
    "SONARQUBE_SCANNER_PARAMS",
    "SONAR_SCANNER_JSON_PARAMS",
    "SLACK_WEBHOOK_URL",
    "SLACK_WEBHOOK",
    "DISCORD_WEBHOOK",
    "DISCORD_WEBHOOK_URL",
    "TEAMS_WEBHOOK_URL",
    "MS_TEAMS_WEBHOOK_URI",
    "ANTHROPIC_IDENTITY_TOKEN",
    "ANTHROPIC_IDENTITY_TOKEN_FILE",
    "CLOUDSDK_AUTH_ACCESS_TOKEN_FILE",
    "CLOUDSDK_AUTH_AUTHORIZATION_TOKEN_FILE",
    "AZURE_AUTH_LOCATION",
    "ACTIONS_ID_TOKEN_REQUEST_TOKEN",
    "ACTIONS_ID_TOKEN_REQUEST_URL",
    "ACTIONS_RUNTIME_TOKEN",
    "ACTIONS_RUNTIME_URL",
    "ALL_INPUTS",
    "VSS_NUGET_EXTERNAL_FEED_ENDPOINTS",
    "ARTIFACTS_CREDENTIALPROVIDER_EXTERNAL_FEED_ENDPOINTS",
    "VSS_NUGET_ACCESSTOKEN",
    "ARTIFACTS_CREDENTIALPROVIDER_ACCESSTOKEN",
    "COMPOSER_AUTH",
    "OVERRIDE_GITHUB_TOKEN",
    "DEFAULT_WORKFLOW_TOKEN",
    "SSH_SIGNING_KEY",
  ],
  Wt = [
    "AWS_SHARED_CREDENTIALS_FILE",
    "AWS_CONFIG_FILE",
    "CLOUDSDK_CONFIG",
    "AZURE_CONFIG_DIR",
    "KUBECONFIG",
    "NETRC",
    "PGPASSFILE",
    "PGSERVICEFILE",
    "DOCKER_CONFIG",
    "GH_CONFIG_DIR",
    "GNUPGHOME",
    "NPM_CONFIG_USERCONFIG",
    "NPM_CONFIG_GLOBALCONFIG",
    "SSH_AUTH_SOCK",
    "GIT_SSH_COMMAND",
    "GIT_SSH",
    "GIT_ASKPASS",
    "SSH_ASKPASS",
    "SSH_AGENT_PID",
    "TF_CLI_CONFIG_FILE",
    "WGETRC",
    "PIP_CONFIG_FILE",
    "UV_CONFIG_FILE",
    "RCLONE_CONFIG",
    "BOTO_CONFIG",
    "BOTO_PATH",
    "S3CMD_CONFIG",
    "SOPS_AGE_KEY_FILE",
    "ANSIBLE_VAULT_PASSWORD_FILE",
    "ANSIBLE_VAULT_IDENTITY_LIST",
    "ANSIBLE_CONFIG",
    "GOAUTH",
    "SBT_CREDENTIALS",
    "COURSIER_CREDENTIALS",
    "CONSUL_HTTP_TOKEN_FILE",
    "SYSTEM_WGETRC",
    "CLOUDSDK_ROOT_DIR",
    "M2_HOME",
    "MAVEN_HOME",
    "LEIN_HOME",
    "SSLKEYLOGFILE",
    "GIT_CONFIG_GLOBAL",
    "GIT_CONFIG_SYSTEM",
    "XDG_CONFIG_HOME",
    "XDG_CONFIG_DIRS",
    "XDG_CACHE_HOME",
    "XDG_DATA_HOME",
    "XDG_STATE_HOME",
    "XDG_RUNTIME_DIR",
    "HELM_REGISTRY_CONFIG",
    "HELM_REPOSITORY_CONFIG",
    "HELM_CONFIG_HOME",
    "REGISTRY_AUTH_FILE",
    "DOCKER_CERT_PATH",
    "SSL_CLIENT_CERT",
    "GIT_SSL_CERT",
    "GIT_SSL_KEY",
    "PIP_CLIENT_CERT",
    "PGSSLKEY",
    "VAULT_CLIENT_KEY",
    "VAULT_CLIENT_CERT",
    "CONSUL_CLIENT_KEY",
    "CONSUL_CLIENT_CERT",
    "NOMAD_CLIENT_KEY",
    "NOMAD_CLIENT_CERT",
    "PGSSLCERT",
    "PGSYSCONFDIR",
    "CURL_HOME",
    "CARGO_HOME",
    "COMPOSER_HOME",
    "GRADLE_USER_HOME",
    "BUNDLE_CONFIG",
    "BUNDLE_USER_CONFIG",
    "BUNDLE_USER_HOME",
    "BUNDLE_APP_CONFIG",
    "POETRY_CONFIG_DIR",
    "COURSIER_CONFIG_DIR",
    "HEX_HOME",
    "HF_HOME",
    "HF_TOKEN_PATH",
    "HF_STORED_TOKENS_PATH",
    "CONDARC",
    "BUN_CONFIG_FILE",
    "GOENV",
    "NPM_CONFIG_PREFIX",
    "CLOUDSDK_AUTH_CREDENTIAL_FILE_OVERRIDE",
    "CLAUDE_CONFIG_DIR",
    "ANTHROPIC_CONFIG_DIR",
    "ANTHROPIC_PROFILE",
    "CLAUDE_CODE_FEDERATION_CACHE_DIR",
    "CLAUDE_SECURESTORAGE_CONFIG_DIR",
  ],
  Fe = [
    "PIP_INDEX_URL",
    "PIP_EXTRA_INDEX_URL",
    "PIP_FIND_LINKS",
    "UV_INDEX_URL",
    "UV_EXTRA_INDEX_URL",
    "UV_DEFAULT_INDEX",
    "UV_INDEX",
    "UV_FIND_LINKS",
    "UV_PUBLISH_URL",
    "TWINE_REPOSITORY_URL",
    "FLIT_INDEX_URL",
    "HATCH_INDEX_REPO",
    "NPM_CONFIG_REGISTRY",
    "YARN_REGISTRY",
    "YARN_NPM_REGISTRY_SERVER",
    "YARN_NPM_PUBLISH_REGISTRY",
    "COREPACK_NPM_REGISTRY",
    "BUN_CONFIG_REGISTRY",
    "GOPROXY",
  ],
  jt = new Set(Fe),
  Xt =
    /^(?:CARGO_REGISTRIES_[A-Z0-9_]+_INDEX|POETRY_REPOSITORIES_[A-Z0-9_]+_URL|NPM_CONFIG_@[^:]+:REGISTRY)$/i;
function Z0n(e) {
  let n = e
    .toUpperCase()
    .replace(/-/g, "_")
    .replace(/^INPUT_/, "");
  return jt.has(n) || Xt.test(n);
}
function we(e) {
  return Ke[
    e
      .toUpperCase()
      .replace(/-/g, "_")
      .replace(/^INPUT_/, "")
  ];
}
var Ke = {
    PIP_EXTRA_INDEX_URL: "PIP_INDEX_URL",
    PIP_FIND_LINKS: "PIP_INDEX_URL",
    UV_EXTRA_INDEX_URL: "UV_DEFAULT_INDEX",
    UV_INDEX: "UV_DEFAULT_INDEX",
    UV_FIND_LINKS: "UV_DEFAULT_INDEX",
  },
  kjt = "http://index.invalid/",
  ve = { UV_DEFAULT_INDEX: ["UV_INDEX_URL"] };
function O$a(e, n) {
  return [n, ...(ve[n] ?? [])].some((r) => (e[r] ?? "") !== "");
}
var zt = /^[a-z][a-z0-9+.-]*:\/\//i;
function Zt(e) {
  let n = e.startsWith("//"),
    r;
  try {
    r = new URL(n ? `https:${e}` : e);
  } catch {
    let a = e.replace(/^([a-z][a-z0-9+.-]*:)?\/\/[^/?#]*@/i, "$1//");
    return kW(a) ? { text: kjt, cut: !0 } : { text: a, cut: !1, stripped: a !== e };
  }
  let o = r.password !== "" || (r.username !== "" && /(^|\+)https?:$/i.test(r.protocol)),
    i = o;
  if (o) (r.username = ""), (r.password = "");
  let _ = !1;
  if (kW(Jt(r.search))) (r.search = ""), (r.hash = ""), (_ = !0);
  let u = r.href;
  return { text: n ? u.replace(/^https:/, "") : u, cut: _, stripped: i };
}
function Jt(e) {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function GXo(e, n) {
  if (n.trim() === "") return { value: n, cut: !1, stripped: !1 };
  let r = /^(?:INPUT_)?GOPROXY$/i.test(e),
    o = !/^INPUT_/i.test(e) && we(e) !== void 0,
    i = !1,
    _ = !1,
    u = !1,
    a = r ? /(\s*[,|]\s*|\s+)/ : o ? /(\s+)/ : null,
    f = (a === null ? [n] : n.split(a))
      .flatMap((I) => {
        if (u) return [];
        let R = /^[A-Za-z0-9_.-]+=(?=[a-z][a-z0-9+.-]*:\/\/|\/\/)/i.exec(I),
          S = R === null ? "" : R[0],
          C = I.slice(S.length);
        if (!C.startsWith("//") && !zt.test(C)) {
          if (I.trim() !== "" && kW(I)) return ((i = !0), (_ = !0), [r ? "off" : kjt]);
          return [I];
        }
        let g = Zt(C);
        if (((_ ||= g.cut || g.stripped === !0), g.cut || (g.stripped && (r || o)))) {
          if (((i = !0), r)) return ((u = !0), ["off"]);
        }
        return [S + g.text];
      })
      .join("");
  if (r) f = f.replace(/[,|\s]+$/, "");
  if (f !== "" && kW(f)) return { value: r ? "off" : kjt, cut: !0, stripped: !0 };
  return { value: f === "" ? kjt : f, cut: i, stripped: _ };
}
function NEd(e) {
  return Ve(e).respelled;
}
function qKe(e) {
  let n = Ve(e);
  for (let [r, o] of Object.entries(e)) {
    if (o === void 0) continue;
    let i = typeof o === "string" ? o : String(o),
      _ = KXo(r, i);
    if (_ !== void 0 && _ !== i) (n.respelled[r] = _), n.lostCredential.push(r);
  }
  return n;
}
function Ve(e) {
  let n = {},
    r = [];
  for (let [o, i] of Object.entries(e)) {
    if (i === void 0 || !Z0n(o)) continue;
    let _ = typeof i === "string" ? i : String(i),
      u = GXo(o, _);
    if (u.value !== _) {
      if (((n[o] = u.value), u.cut || u.stripped)) r.push(o);
    }
    if (u.cut) {
      let a = I$a(o, u.value);
      if (a !== void 0 && !O$a(e, a.name) && n[a.name] === void 0) n[a.name] = a.value;
    }
  }
  return { respelled: n, lostCredential: r };
}
function I$a(e, n) {
  let r = /^INPUT_/i.test(e) ? void 0 : we(e);
  if (r === void 0) return;
  let o = n
      .split(/\s+|,|\|/)
      .map((_) => _.replace(/^[A-Za-z0-9_.-]+=(?=[a-z][a-z0-9+.-]*:\/\/|\/\/)/i, ""))
      .find((_) => _.startsWith("//") || /^https?:\/\//i.test(_)),
    i = kjt;
  if (o !== void 0)
    try {
      let _ = new URL(o.startsWith("//") ? `https:${o}` : o).origin;
      i = _ === "null" ? kjt : `${_}/`;
    } catch {
      i = kjt;
    }
  return { name: r, value: i };
}
function eHn() {
  return (
    lii(),
    M
      ? Wt.flatMap((e) => [
          e,
          `INPUT_${e}`,
          ...(e.startsWith("NPM_CONFIG_") ? [e.toLowerCase()] : []),
        ])
      : []
  );
}
function lii() {
  let e = process.env.CLAUDE_CODE_SUBPROCESS_ENV_SCRUB;
  M ??= Ge(e) || (Ge(process.env.GITHUB_ACTIONS) && !Qt(e));
}
var M;
function FEd() {
  M = void 0;
}
function Qt(e) {
  return e !== void 0 && /^(?:0|false|no|off)$/i.test(String(e).trim());
}
function Ge(e) {
  let n = e === void 0 ? void 0 : String(e).trim().toLowerCase();
  return n === "1" || n === "true" || n === "yes" || n === "on";
}
var gXe = Bt.flatMap((e) => [e, `INPUT_${e}`]),
  tHn = [
    "ANTHROPIC_API_KEY",
    "ANTHROPIC_AUTH_TOKEN",
    "ANTHROPIC_CUSTOM_HEADERS",
    "CLAUDE_CODE_OAUTH_TOKEN",
    "CLAUDE_CODE_SESSIONS_OAUTH_TOKEN",
    "CLAUDE_CODE_RUNNER_MODEL_SOCKET",
    "CLAUDE_CODE_OAUTH_REFRESH_TOKEN",
    "CLAUDE_CODE_ARTIFACTS_API_TOKEN",
    "CLAUDE_CODE_MEMORY_API_TOKEN",
    "CLAUDE_CODE_SLACK_TAG_TOKEN",
    "ANTHROPIC_FOUNDRY_API_KEY",
    "ANTHROPIC_FOUNDRY_AUTH_TOKEN",
    "ANTHROPIC_AWS_API_KEY",
    "ANTHROPIC_IDENTITY_TOKEN",
    "ANTHROPIC_IDENTITY_TOKEN_FILE",
    "ALL_INPUTS",
  ],
  lsn = tHn.flatMap((e) => [e, `INPUT_${e}`]);
function qx(e) {
  return e.toUpperCase().replaceAll("-", "_");
}
var te = /CONN(ECT(ION)?)?_?STR(ING)?S?(?=$|[_0-9])/i;
function M$a(e) {
  return te.test(e) || te.test(ke(e));
}
var Ye = ["OAuth", "NextAuth"];
function ke(e) {
  return Ye.reduce((n, r) => n.replaceAll(r, r[0] + r.slice(1).toLowerCase()), e)
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1_$2");
}
var qt = ["CONN", "CONNECT", "CONNECTION"].flatMap((e) =>
    ["", "_"].flatMap((n) =>
      ["STR", "STRING", "STRS", "STRINGS"].flatMap((r) => {
        let o = `*${P(`${e}${n}${r}`)}`;
        return [o, `${o}_*`, `${o}[0-9]*`];
      }),
    ),
  ),
  Be = [
    "TOKEN",
    "SECRET",
    "PASSWORD",
    "PASSWD",
    "PASSPHRASE",
    "KEY",
    "AUTH",
    "COOKIE",
    "PAT",
    "DSN",
    "WEBHOOK",
    "CREDENTIAL",
    "CREDENTIALS",
    "CREDS",
    "APIKEY",
    "ACCESSKEY",
    "SECRETKEY",
    "ACCOUNTKEY",
    "PRIVATEKEY",
    "AUTHKEY",
    "SSHKEY",
    "SIGNINGKEY",
    "MASTERKEY",
    "DEPLOYKEY",
    "ENCRYPTIONKEY",
    "PGPASSWORD",
    "SSHPASS",
  ],
  We = ["PWD", "PASS", "JWT"],
  je = ["TOKEN", "SECRET", "PASSWORD", "PASSWD", "PASSPHRASE"],
  Xe = ["KEY", "SECRET", "PASSWORD", "CREDENTIAL"],
  ye = new RegExp(
    `((^|_)(${Be.join("|")}|(${Xe.join("|")})S)|_(${We.join("|")})|(${je.join("|")}))(?=$|[_0-9])`,
    "i",
  ),
  en = ["CLOUDSDK_PROXY_PASSWORD", "GIT_CONFIG_KEY_[0-9]*"],
  tn = /^GIT_CONFIG_KEY_[0-9][A-Za-z0-9_]*$/;
function nn(e) {
  return /^GIT_CONFIG_(?:COUNT|PARAMETERS|(?:KEY|VALUE)_[0-9]+)$/.test(e);
}
function vjt(e) {
  return nn(e) || rn.test(e);
}
var rn =
  /^(?:(?:https?|ftp|all|no)_proxy|npm_config_(?:https?_)?proxy|npm_config_noproxy|yarn_proxy|(?:yarn|global_agent|docker|claude_code)_(?:https?|no)_proxy|cloudsdk_proxy_[a-z]+|electron_get_use_proxy)$/i;
function zXo(e, n) {
  let r = KXo(e, n);
  return r === void 0 ? kW(n) : r !== n;
}
function KXo(e, n) {
  if (_es(e) === "GOFLAGS") return n.length > B ? "" : Fn(n);
  if (!qe.has(_es(e))) return;
  let r = n.length > B ? null : nHn(n);
  if (r === null) return "";
  lii();
  let o = r.map((u, a) => {
    let d = a > 0 && /^(?:-D|--define)$/.test(dsn(r[a - 1])) ? `-D${u}` : tt(dsn(u));
    return { raw: u, word: d, residual: et.test(d), goes: !1 };
  });
  for (let [u, a] of o.entries()) {
    if (a.residual) continue;
    let d = u > 0 ? o[u - 1].word : null,
      T = o[u + 1];
    if (
      ((a.goes =
        a.goes ||
        ln(a.word, d) ||
        (T !== void 0 &&
          !T.residual &&
          !F(T.word) &&
          ne.test(a.word) &&
          kW(`${a.word} ${T.word}`))),
      a.goes && T !== void 0 && !F(T.word) && ne.test(a.word))
    )
      T.goes = !0;
  }
  for (let u = 1; u < o.length; u++) {
    if (cn.test(o[u - 1].word)) o[u].goes = !0;
    if (o[u].goes && !dsn(o[u].raw).startsWith("-") && sn(o[u - 1].word)) o[u - 1].goes = !0;
  }
  let i = o.filter((u) => !u.goes);
  e: while (yes(i.filter((u) => !u.residual).flatMap($e))) {
    let u = i.filter((a) => !a.residual);
    for (let a = 2; a <= 4; a++)
      for (let d = 0; d + a <= u.length; d++) {
        let T = u.slice(d, d + a);
        if (yes(T.flatMap($e))) {
          for (let f of T) f.goes = !0;
          i = i.filter((f) => !f.goes);
          continue e;
        }
      }
    for (let a of u) a.goes = !0;
    i = i.filter((a) => !a.goes);
  }
  if (i.length === o.length) return n;
  let _ = Tn.has(_es(e)) ? on : ze;
  return i.every((u) => _.test(u.raw)) ? i.map((u) => u.raw).join(" ") : "";
}
var ze = /^[A-Za-z0-9_.,:=\/@+~*?-]+$/,
  on = /^[A-Za-z0-9_.,:=\/@+~|*?-]+$/,
  ne =
    /(?:\b(?:Bearer|Basic|token)|authorization\s*[:=]\s*["']?(?:[a-z][a-z0-9_-]*)?|-token\s*[:=])\s*["']?$/i;
function sn(e) {
  return H$a(e) === "" || N$a(e) === "" || _n.test(e) || Qe.test(e);
}
var _n =
    /^(?:-D|--define|-f|--file|-pl|--projects|-rf|--resume-from|-l|--log-file|-t|--toolchains|-gt|--global-toolchains|-itr|--install-toolchains|-P|--activate-profiles|-b|--builder|-T|--threads|-emp|--encrypt-master-password|-ep|--encrypt-password)$/,
  cn = /^(?:-emp|--encrypt-master-password|-ep|--encrypt-password)$/,
  an = /^(?:-emp|--encrypt-master-password|-ep|--encrypt-password)=./s;
function F(e) {
  return (
    /^-D[A-Za-z_][\w.-]*=.+$/s.test(e) ||
    /^-D[A-Za-z_]\w*(?:\.\w+)+=$/.test(e) ||
    /^-D[A-Za-z_][A-Za-z_.]*$/.test(e) ||
    (e.startsWith("-J-") && F(e.slice(2))) ||
    /^--[a-z][a-z0-9-]*(?:=.*)?$/s.test(e) ||
    un.test(e) ||
    /^(?:@|-[A-Za-z]{1,4}\d{0,2}$)/.test(e)
  );
}
var un =
  /^-(?:X(?:mx|ms|ss|mn|rs|int|comp|mixed|batch|diag|debug|future|prof|noclassgc|internalversion|check:jni|share:(?:on|off|auto|dump)|verify(?::[a-z]+)?|log(?::.*)?|loggc:.+|bootclasspath(?:\/[ap])?:.+|runjdwp:.+|dock:.+|startOnFirstThread|showSettings(?::[a-z]+)?)[0-9kKmMgGtT]*$|XX:[+-]?[A-Za-z]\w*(?:=.*)?$|(?:javaagent|agentlib|agentpath):.|verbose(?::[a-z]+)?$|[ed](?:s?a)(?::[a-z][\w$]*(?:\.[\w$]+)*(?:\.\.\.)?)?$|(?:server|client|d64|showversion)$|-(?:add-opens|add-exports|add-reads|add-modules|limit-modules|patch-module|module-path|upgrade-module-path|class-path|enable-native-access|illegal-access|enable-preview|source|release)(?:=.*)?$|(?:cp|classpath|p)$)/s;
function yes(e) {
  return kW(
    e.map((n) => (F(n) ? `; ${n.includes("=") ? n.replace(/^[^=]*=/, "") : ""}` : n)).join(" "),
  );
}
function ln(e, n) {
  let r = Ze(e);
  if (r === null) return xe(e, n);
  let o = /^-D([^=]+)=/.exec(e)[1];
  return (
    dn(e) ||
    nt(o, e.slice(o.length + 3)) ||
    yes(r) ||
    r.some(
      (i, _) =>
        xe(i, _ > 0 ? r[_ - 1] : null) ||
        (_ + 1 < r.length && !F(r[_ + 1]) && ne.test(i) && kW(`${i} ${r[_ + 1]}`)),
    )
  );
}
function $e(e) {
  return Ze(e.word) ?? [e.word];
}
function Ze(e) {
  let n = Je(e);
  if (n === null) return null;
  return (nHn(n) ?? []).map(dsn).filter((r) => !et.test(r));
}
function dn(e) {
  let n = Je(e);
  return n !== null && nHn(n) === null;
}
function Je(e) {
  let n = /^-D[^=]+=\s*(?=-)/.exec(e);
  return n === null ? null : e.slice(n[0].length);
}
function xe(e, n) {
  if (an.test(e)) return !0;
  let r = /^-D([^=]+)=(.+)$/s.exec(e);
  if (r !== null) {
    let [, o, i] = r;
    if (nt(o, i) || kW(i)) return !0;
    if (M === !0)
      return (
        L$a.test(o) ||
        e.includes("\\") ||
        (!pn.test(o) &&
          !(/^sonar\./i.test(o) && !dii(o) && !/key.?store|cert|pkcs|p12|pfx|\.pem$/i.test(o)) &&
          He(i))
      );
    return !1;
  }
  if (kW(e)) return !0;
  if (M === !0) return !En.test(e) && !(n !== null && Qe.test(n)) && He(e);
  return !1;
}
function He(e) {
  return /[\\/]|^[@~]/.test(e);
}
var En =
    /^-(?:X|XX:|javaagent:|agentlib:|agentpath:|verbose|ea\b|da\b|esa$|dsa$|server$|client$|d64$|showversion$|-(?:add-opens|add-exports|add-reads|add-modules|limit-modules|patch-module|module-path|upgrade-module-path|class-path|enable-native-access|illegal-access|enable-preview|source|release)\b|(?:cp|classpath|p)$)/,
  Qe =
    /^-(?:-(?:add-opens|add-exports|add-reads|add-modules|limit-modules|patch-module|module-path|upgrade-module-path|class-path|enable-native-access|source|release)|cp|classpath|p)$/,
  pn =
    /^(?:javax\.net\.ssl\.trustStore|java\.io\.tmpdir|java\.security\.egd|java\.library\.path|jna\.library\.path|java\.class\.path|(?:https?|ftp)\.nonProxyHosts|socksNonProxyHosts|jna\.tmpdir|java\.util\.logging\.config\.file|log4j2?\.configurationFile|logback\.configurationFile|logging\.config|user\.dir|file\.encoding|maven\.multiModuleProjectDirectory|library\.jansi\.path|jansi\.tmpdir)$/i,
  D$a = [
    "JAVA_TOOL_OPTIONS",
    "JDK_JAVA_OPTIONS",
    "_JAVA_OPTIONS",
    "IBM_JAVA_OPTIONS",
    "OPENJ9_JAVA_OPTIONS",
    "MAVEN_OPTS",
    "GRADLE_OPTS",
    "MAVEN_ARGS",
    "MAVEN_CONFIG",
    "ANT_OPTS",
    "ANT_ARGS",
    "JAVA_OPTS",
    "SBT_OPTS",
    "JVM_OPTS",
    "LEIN_JVM_OPTS",
    "ES_JAVA_OPTS",
    "SONAR_SCANNER_OPTS",
    "SONAR_SCANNER_JAVA_OPTS",
  ];
function _es(e) {
  return e
    .toUpperCase()
    .replace(/^INPUT_/, "")
    .replace(/-/g, "_");
}
var Tn = new Set([
    "JAVA_TOOL_OPTIONS",
    "JDK_JAVA_OPTIONS",
    "_JAVA_OPTIONS",
    "IBM_JAVA_OPTIONS",
    "OPENJ9_JAVA_OPTIONS",
  ]),
  qe = new Set(D$a),
  et =
    /^-D(?:(?:(?:https?|ftp)\.proxy(?:User|Password)|socksProxy(?:User|Password)|java\.net\.socks\.(?:username|password))=\S*$|[\w.-]*trust-?store-?password=changeit$)/i;
function nHn(e) {
  let n = [],
    r = "",
    o = !1,
    i = 0;
  while (i < e.length) {
    let _ = e.charAt(i);
    if (
      _ === " " ||
      _ === "\t" ||
      _ ===
        `
` ||
      _ === "\r"
    ) {
      if (o) n.push(r), (r = ""), (o = !1);
      i++;
      continue;
    }
    if (_ === "'" || _ === '"') {
      let u = e.indexOf(_, i + 1);
      if (u === -1) return null;
      (r += e.slice(i + 1, u)), (o = !0), (i = u + 1);
      continue;
    }
    (r += _), (o = !0), i++;
  }
  if (o) n.push(r);
  return n;
}
function k(e) {
  return e.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z])([A-Z][a-z])/g, "$1_$2");
}
var L$a =
  /^(?:maven\.(?:user\.settings|global\.settings|installation\.settings|project\.settings|settings\.security|repo\.local|home)|settings\.security|gradle\.user\.home|sbt\.(?:boot\.credentials|repository\.config|global\.base|ivy\.home|boot\.directory)|user\.home)$/i;
function H$a(e) {
  if (/^-(?:show-version|strict-checksums)$/.test(e)) return null;
  let n =
    /^(?:--?settings|--?global-settings|--?install-settings|--?project-settings|-gs|-is|-ps|-s)(?:=(.+))?$/.exec(
      e,
    ) ?? /^-g?s=?(.+)$/.exec(e);
  return n === null ? null : (n[1] ?? "");
}
function N$a(e) {
  let n = /^-{1,2}(?:ivy|sbt-dir|sbt-boot)(?:=(.+))?$/.exec(e);
  return n === null ? null : (n[1] ?? "");
}
function dsn(e) {
  return e.replace(/^-J(?=-)/, "");
}
function tt(e) {
  return e.replace(/^--define=/, "-D");
}
function Ses(e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let o = e[r];
    if (/^(?:-D|--define)$/.test(o) && r + 1 < e.length) (r += 1), n.push(`-D${e[r]}`);
    else n.push(tt(o));
  }
  return n;
}
function nt(e, n) {
  return rt(e, n) && !/^(?:[\\/~]|[a-z]:[\\/]|file:)/i.test(n);
}
function rt(e, n) {
  let r = e.split(".").at(-1) ?? "";
  return (
    dii(e) &&
    (fn.test(k(e)) ||
      !/(?:user(?:name)?|id|store|file|path|dir|location|url|host|port|alias|type)$/i.test(r)) &&
    !F$a(e, n)
  );
}
var fn = /(?:PASSWORD|PASSWD|SECRET)S?[._-]ID$/i,
  Sn = new Set(["sonar.login", "sonar.token", "sonar.password"]),
  In = /^(?:projectKey|moduleKey|componentKey|ruleKey|resourceKey)$/,
  On = new Set(["sonar.pullrequest.key"]);
function F$a(e, n) {
  let r = e.split(".").at(-1) ?? "";
  return /^(?:\d+[a-z]{0,2}|true|false)$/i.test(n) && !uIe(r.replace(/-/g, "_")) && !re(e);
}
function dii(e) {
  if (Sn.has(e.toLowerCase())) return !0;
  let n = e.split(".").at(-1) ?? "",
    r = k(n)
      .split(/[_-]+/)
      .filter(Boolean)
      .map((i) => i.toUpperCase().replace(/\d+$/, ""))
      .filter(Boolean),
    o = r.at(-1);
  if (!o) return !1;
  if (/^sonar\./i.test(e)) {
    if (o === "SECURED") return !0;
    if ((In.test(n) || On.has(e.toLowerCase())) && !re(e)) return !1;
  }
  if (uIe(n.replace(/-/g, "_")) || re(e) || te.test(k(e).replace(/[.-]/g, "_"))) return !0;
  return o === "USERNAME" || (o === "USER" && r.length > 1);
}
function re(e) {
  let n = k(e)
      .toUpperCase()
      .split(/[._-]+/)
      .filter(Boolean),
    r = n.at(-1) ?? "",
    o = n.at(-2) ?? "";
  return (
    n.slice(0, -1).some((i) => Rn.test(i)) &&
    (!gn.test(r) || (/^IDS?$/.test(r) && /^(?:PASSWORDS?|PASSWD|SECRETS?)$/.test(o)))
  );
}
var Rn = /^(?:PASSWORDS?|PASSWD|PASSPHRASE|SECRETS?|TOKENS?|KEYS?|APIKEY|CREDENTIALS?)$/,
  gn =
    /^(?:USER(?:NAME)?|ID|IDS|STORE|FILE|FILES|PATH|PATHS|DIR|DIRECTORY|LOCATION|URL|URI|HOST|PORT|ALIAS|TYPE|PREFERENCE|SCHEMES?|ENABLED?|DISABLED?|MODE|CLASS|PROVIDER|ALGORITHM|FORMAT|LENGTH|SIZE|BITS|TIMEOUT|TTL|HEADER|NAME|NAMES|PREFIX|SUFFIX|VERSION|ENCODING|POLICY|COUNT|CACHE|SERVICE|ENDPOINT|REGION|SCOPE|SCOPES|AUDIENCE|ISSUER|EXPIRY|EXPIRATION|ROTATION|REQUIRED|OPTIONAL|SECONDS?|SECS?|MS|MILLIS(?:ECONDS)?|MINUTES?|MINS?|HOURS?|DAYS?|AGE|CAPACITY|RATE|INTERVAL|DELAY|PERIOD|DURATION|VALIDITY|LIFETIME|WINDOW|MAX|MIN|LIMIT|THRESHOLD|BUDGET|RETRY|RETRIES|ATTEMPTS)$/;
function uIe(e) {
  let n = e.replace(An, "").replace(/-/g, "_");
  return (ye.test(n) || ye.test(ke(n)) || M$a(n) || VXo.test(n)) && !tn.test(e);
}
var An = /^AUTH0_/i,
  Cn = "[Aa][Uu][Tt][Hh]0_*",
  ot = [
    "BUILD",
    "LOCAL",
    "MIRROR",
    "PATH",
    "WITH",
    "WITHOUT",
    "CACHE",
    "DISABLE",
    "IGNORE",
    "ONLY",
  ],
  Nn = "(?:[A-Za-z0-9]+(?:___[A-Za-z0-9]+)*__)+[A-Za-z]{2,}",
  VXo = new RegExp(`^(?:INPUT_)?BUNDLE_(?!(?:${ot.join("|")})__(?!${Nn}$))\\w*__`, "i"),
  mn = "[Bb][Uu][Nn][Dd][Ll][Ee]_*__*|[Ii][Nn][Pp][Uu][Tt]_[Bb][Uu][Nn][Dd][Ll][Ee]_*__*",
  Pn = ot
    .flatMap((e) => [
      `[Bb][Uu][Nn][Dd][Ll][Ee]_${P(e)}__*`,
      `[Ii][Nn][Pp][Uu][Tt]_[Bb][Uu][Nn][Dd][Ll][Ee]_${P(e)}__*`,
    ])
    .join("|"),
  Ln = new Set([
    "CLAUDE_CODE_CLIENT_KEY",
    "CLAUDE_CODE_API_KEY_HELPER_TTL_MS",
    "CLAUDE_CODE_PROXY_AUTH_HELPER_TTL_MS",
    "CLAUDE_CODE_ENABLE_PROXY_AUTH_HELPER",
    "CLAUDE_CODE_AUTH_FAIL_EXIT_MS",
    "CLAUDE_CODE_ENABLE_TOKEN_USAGE_ATTACHMENT",
    "CLAUDE_CODE_IDLE_TOKEN_THRESHOLD",
    "CLAUDE_CODE_RESUME_TOKEN_THRESHOLD",
    "CLAUDE_CODE_ARG_KEY_SHAPE",
  ]),
  Dn = /^CLAUDE_CODE_SKIP_[A-Z0-9_]+_AUTH$/;
function oHn(e) {
  return Ln.has(e) || Dn.test(e);
}
var $Ed = new Set(["GITHUB_TOKEN", "GH_TOKEN", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN"]),
  st = [
    "INPUT_",
    "ORG_GRADLE_PROJECT_",
    "POETRY_PYPI_TOKEN_",
    "POETRY_HTTP_BASIC_",
    "CARGO_REGISTRIES_",
    "CONAN_LOGIN_USERNAME_",
    "CONAN_PASSWORD_",
  ],
  oe = ["POETRY_HTTP_BASIC_", "CONAN_LOGIN_USERNAME_"],
  hn = new RegExp(`^(?:${st.join("|")})`, "i"),
  Un = new RegExp(`^(?:INPUT_)?(?:${oe.join("|")})`, "i");
function csn(e) {
  let n = e.replace(/-/g, "_");
  return hn.test(n) && (Un.test(n) || /USER(?:_?NAME)?_?[0-9]*$/i.test(n) || uIe(n));
}
var bn = oe
    .flatMap((e) => [
      `${P(e)}*`,
      `${P(`INPUT_${e}`)}*`,
      `${P(`INPUT_${e.replace(/_/g, "-")}`).replace(/^INPUT-/, "INPUT_")}*`,
    ])
    .concat(
      st
        .filter((e) => !oe.includes(e))
        .flatMap((e) =>
          ["USER", "USERNAME", "USER_NAME", "USER-NAME"].flatMap((n) =>
            ["", "[0-9]", "[0-9][0-9]", "[_-][0-9]", "[_-][0-9][0-9]"].map(
              (r) => `${P(e)}*${P(n)}${r}`,
            ),
          ),
        ),
    )
    .join("|"),
  H = "__CLAUDE_CC_KEEP_";
function UEd(e, n = {}) {
  let r = new Set((n.denied ?? []).map((_) => _.toUpperCase())),
    o = new Set((n.masked ?? []).map((_) => _.toUpperCase())),
    i = {};
  for (let [_, u] of Object.entries(e)) {
    if (r.has(_.toUpperCase())) continue;
    if (o.has(_.toUpperCase())) continue;
    if (
      u !== void 0 &&
      u.trim() !== "" &&
      /^[A-Za-z_][A-Za-z0-9_]*$/.test(_) &&
      (Z0n(_) || KXo(_, "") !== void 0)
    )
      i[`${H}${_}`] = u;
  }
  return i;
}
function BEd({ sandboxMasked: e = [] } = {}) {
  let n = e.filter((O) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(O)),
    o = `case "$__cc_name" in (${n.length > 0 ? n.join("|") : "''__cc_none__"}) \\builtin true;; (*) \\builtin false;; esac`,
    i = Be.map(P)
      .concat(Xe.map((O) => P(`${O}S`)))
      .flatMap((O) => [O, `${O}[_0-9]*`, `*_${O}`, `*_${O}[_0-9]*`])
      .concat(
        je.map(P).flatMap((O) => [`*${O}`, `*${O}[_0-9]*`]),
        We.map(P).flatMap((O) => [`*_${O}`, `*_${O}[_0-9]*`]),
      )
      .concat(qt)
      .join("|"),
    _ = [...gXe, ...eHn(), "GITHUB_TOKEN", "GH_TOKEN"],
    u = _.join(" "),
    a = _.map((O) => O.toUpperCase()).join(" "),
    d = `__cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true`,
    T = `__cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac`,
    f = `{ ! ${o} && (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }`,
    I = '\\builtin eval "__cc_set=\\${$__cc_name+x}"; \\builtin test -n "$__cc_set"',
    R = "{ \\builtin compgen -v || \\builtin set; }",
    S = Ye.map((O) => `__cc_fold="\${__cc_fold//${O}/${O[0] + O.slice(1).toLowerCase()}}"`).join(
      "; ",
    ),
    C = (O, y = "__cc_fold") =>
      `__cc_fold="\${${O}}"; ${S}; __cc_split=; __cc_prev=; __cc_i=0; while \\builtin test "$__cc_i" -lt "\${#${y}}"; do __cc_c="\${${y}:$__cc_i:1}"; case "$__cc_prev$__cc_c" in [[:lower:][:digit:]][[:upper:]]) __cc_split="\${__cc_split}_";; [[:upper:]][[:upper:]]) case "\${${y}:$((__cc_i+1)):1}" in [[:lower:]]) __cc_split="\${__cc_split}_";; esac;; esac; __cc_split="$__cc_split$__cc_c"; __cc_prev="$__cc_c"; __cc_i=$((__cc_i+1)); done; case "$__cc_split" in ''|${i}) ${f};; esac`,
    g = C("__cc_name"),
    N =
      "__cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true",
    X = '\\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true',
    z =
      '{ (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }',
    ur = '{ (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }',
    At = Fe.join(" "),
    Ee = [...qe, "GOFLAGS"].join(" "),
    Z = ((O) => `'${O.replace(/'/g, "'\\''")}'`)(kjt),
    Ct = Object.entries(Object.entries(Ke).reduce((O, [y, J]) => ((O[J] ??= []).push(y), O), {}))
      .map(([O, y]) => {
        let J = [O, ...(ve[O] ?? [])].map((Lt) => `\\\${${Lt}:+x}`).join("");
        return `for __cc_name in ${y.join(" ")}; do \\builtin eval "__cc_val=\\\${$__cc_name-}"; \\builtin test "$__cc_val" = ${Z} || \\builtin continue; \\builtin eval "__cc_set=${J}"; \\builtin test -n "$__cc_set" || { __cc_name=${O}; __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; }; \\builtin break; done`;
      })
      .join("; "),
    dr =
      "CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]",
    Nt = `\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; __cc_v="\${__cc_v#${H}}"; case "$__cc_v" in (''|[0-9]*|*[!A-Za-z0-9_]*) ;; (CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]) \\builtin printf '__cc_visit %s\\n' "$__cc_v";; esac; done)"`,
    mt = `\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; case "$__cc_v" in (*[!A-Za-z0-9_]*) ;; (${H}*) \\builtin printf '\\\\builtin unset -v %s\\n' "$__cc_v";; esac; done)"`,
    Pt = `__cc_visit() { ${`__cc_name=$1; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) return 0;; esac; ! ${o} || return 0; \\builtin eval "__cc_k=\\\${${H}$__cc_name+x}; __cc_r=\\\${${H}$__cc_name-}; __cc_val=\\\${$__cc_name-}; __cc_has=\\\${$__cc_name+x}"; if \\builtin test -n "$__cc_k"; then \\builtin test "$__cc_has$__cc_val" = "x$__cc_r" || { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; else \\builtin test -n "$__cc_val" || return 0; case " ${Ee} " in *" $__cc_name "*) { (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; };; *) __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; };; esac; fi; return 0`}; }; for __cc_n in ${At} ${Ee}; do __cc_visit "$__cc_n"; done; ${Nt}; ${Ct}; ${mt}; \\builtin unset -f __cc_visit`;
  return `{ __cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true; __cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true; while \\builtin read -r __cc_line; do __cc_name="\${__cc_line%%=*}"; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) \\builtin continue;; esac; __cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac; case " ${a} " in *" $__cc_upper "*) ${f}; \\builtin continue;; esac; case "$__cc_name" in ${bn}) ${f}; \\builtin continue;; esac; case "$__cc_name" in ${en.join("|")}) ;; ${Cn}) __cc_rest="\${__cc_name#*_}"; case "$__cc_rest" in ${i}) ${f};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${C("__cc_rest")};; esac;; ${i}) ${f};; ${Pn}) __cc_rest="\${__cc_name#*__}"; __cc_rest="\${__cc_rest//___/-}"; case "$__cc_rest" in *__*[A-Za-z][A-Za-z]) ${f};; *) case "$__cc_name" in *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g};; esac;; esac;; ${mn}) ${f};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g};; esac; done < <({ \\builtin compgen -v || \\builtin set; }); for __cc_name in ${u}; do \\builtin eval "__cc_set=\\\${$__cc_name+x}"; \\builtin test -n "$__cc_set" && ${f}; done; ${Pt}; \\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true; \\builtin unset -v __cc_line __cc_name __cc_rest __cc_set __cc_val __cc_r __cc_v __cc_k __cc_has __cc_n __cc_split __cc_fold __cc_prev __cc_i __cc_c __cc_ncm __cc_uc __cc_upper; \\builtin true; } 2>/dev/null`;
}
function $$e(e = {}) {
  let n = { ...process.env, ...e },
    r = new Set($$a(n));
  for (let [o, i] of Object.entries(n))
    if (
      i !== void 0 &&
      !vjt(o) &&
      !Z0n(o) &&
      KXo(o, "") === void 0 &&
      zXo(o, typeof i === "string" ? i : String(i))
    )
      r.add(o);
  return [...r];
}
function $$a(e) {
  let n = new Set([...gXe, ...eHn(), "GITHUB_TOKEN", "GH_TOKEN"]);
  for (let r of Object.keys(e)) if (uIe(r) || csn(r)) n.add(r);
  return [...n];
}
function P(e) {
  return [...e].map((n) => (n.toLowerCase() === n ? n : `[${n}${n.toLowerCase()}]`)).join("");
}
function kW(e) {
  let n = e.length > B ? e.slice(0, B) : e,
    r = (i) => {
      let _ = i.search(/\s/),
        u = _ === -1 ? i : i.slice(0, _),
        a = u.lastIndexOf("@");
      if (a === -1) return !1;
      let d = u.slice(0, a);
      if (Me(d, u.slice(a + 1))) return !1;
      return d.includes(":") || (!/[/?#]/.test(d) && Gn(d));
    },
    o = n.indexOf("://");
  while (o !== -1) {
    if (o > 0 && /[a-z0-9+.-]/i.test(n[o - 1] ?? "")) {
      if (r(n.slice(o + 3))) return !0;
    }
    o = n.indexOf("://", o + 3);
  }
  if (n.startsWith("//") && r(n.slice(2))) return !0;
  return (
    (/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n) &&
      !/^[a-z]:[\\/]/i.test(n) &&
      !yn.test(n) &&
      !Me(
        n.slice(0, n.lastIndexOf("@", n.search(/\s|$/))),
        n.slice(n.lastIndexOf("@", n.search(/\s|$/)) + 1),
      ) &&
      !/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)) ||
    Mn.test(n) ||
    Hn.test(n) ||
    /["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n) ||
    U$a.test(n) ||
    /\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n) ||
    /\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(
      n,
    ) ||
    /\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(
      n,
    )
  );
}
var B = 8192;
function Gn(e) {
  return (
    /^(?:gh[opusr]_|github_pat_|glpat-|xox[abpr]-|sk-|pk-|AKIA|eyJ|ya29\.|npm_)/.test(e) ||
    (e.length >= 20 && /[0-9]/.test(e) && /[a-z]/i.test(e))
  );
}
function Me(e, n) {
  let r = /^([a-z0-9_-]+(?:\.[a-z0-9_-]+)*):\d+([/?#].*)$/is.exec(e);
  if (r?.[2] === void 0) return !1;
  if (/[?#&]/.test(r[2])) return !0;
  if ($n.test(n)) return !1;
  if (e.endsWith("/")) return !0;
  if (/^(?:v?\d|sha\d*:)/i.test(n)) return !0;
  return !xn.test(n);
}
var yn =
    /^(?:[\w.-]+(?::[\w.-]+)?@sha(?:256|384|512):[0-9a-f]{32,}|npm:(?:@[\w.-]+\/)?[\w.-]+@[\w.^~<>=*|+-]*|[a-z_][\w.-]*:[\w.-]+:v?\d[\w.+\[\](),-]*@(?:jar|war|ear|aar|apk|aab|pom|zip|tar|tgz|module|klib|exe|dll|so|dylib)?)$/i,
  $n =
    /^(?:localhost|[a-z0-9_-]+(?:\.[a-z0-9_-]+)*\.(?=[a-z0-9-]*[a-z])[a-z0-9-]+|[a-z0-9_.-]+(?=:\d+(?:[/?#]|$))|\d{1,3}(?:\.\d{1,3}){3}|\[[0-9a-f:.]+\])(?::\d+)?(?:[/?#]|$)/i,
  xn =
    /^(?:(?=[a-z0-9._-]*[a-z])[a-z0-9._-]+|\d{1,3}(?:\.\d{1,3}){3}|\[[0-9a-f:.]+\])(?::\d+)?(?:[/?#]|$)/i,
  U$a = /-----BEGIN [A-Z ]*PRIVATE KEY(?: BLOCK)?-----/,
  Hn =
    /https:\/\/(?:hooks\.slack\.com\/(?:services|workflows|triggers)\/|(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/|[\w.-]+\.webhook\.office\.com\/webhookb2\/)[\w\/@.~-]{16,}/i,
  Mn =
    /(?:(?:^|[;&?#,{]|\/:)\s*|\s)["']?(?!-*jobserver-auth\s*[=:])(?:[a-z0-9_.-]{0,64}(?:password|passwd|pwd|secret|token|(?:account|access|api|private|subscription)[-_]?key|signature|sig|credential)|[a-z0-9_.-]{0,63}[_.-]auth)["']?\s*[=:]\s*["']?(?!(?:true|false|none|null|yes|no|on|off|enabled|disabled|required|optional)(?:$|[;&,\s"']))[^;&,\s"']+/i;
function Fn(e) {
  let n = e.split(/\s+/).filter(Boolean),
    r = !1,
    o = n.map((a) => {
      let d = a.replace(/["']/g, ""),
        T = d.replace(/^--?[\w-]+=/, ""),
        f = /(?:^|[=\s])--?X[= ]?([^\s=]+)=(.*)$/.exec(d),
        I = f ?? (r ? /^()([^\s=-][^\s=]*)=(.*)$/.exec(d) : null);
      if (((r = /(?:^|=)--?X$/.test(d)), I === null))
        return {
          bare: d,
          contribution: T,
          goes: (/(?:^|[=\s])--?X\b/.test(d) && !/(?:^|=)--?X$/.test(d)) || kW(T),
        };
      let R = I.at(-2) ?? "",
        S = R.split("/").at(-1) ?? "",
        C = I.at(-1) ?? "",
        g = f === null ? "" : d.slice(0, f.index);
      return { bare: d, contribution: T, goes: rt(S, C) || kW(C) || kW(R) || (g !== "" && kW(g)) };
    });
  for (let a = 0; a < o.length; a++)
    for (let d = 2; d <= 4 && a + d <= o.length; d++) {
      let T = o.slice(a, a + d);
      if (T.some((f) => f.goes) || T.slice(1).some((f) => f.bare.startsWith("-"))) break;
      if (kW(T.map((f) => f.contribution).join(" "))) {
        for (let f of T) f.goes = !0;
        break;
      }
    }
  o.forEach((a, d) => {
    if (!/(?:^|=)--?X$/.test(a.bare)) return;
    let T = o[d + 1],
      f = T === void 0 || T.goes || a.goes;
    if (((a.goes = f), T !== void 0)) T.goes = f;
  });
  let i = n.map(() => -1),
    _ = -1,
    u = "";
  if (
    (n.forEach((a, d) => {
      if (_ === -1) {
        let T = a[0];
        if ((T === '"' || T === "'") && !(a.length > 1 && a.endsWith(T)))
          (_ = d), (u = T), (i[d] = _);
        return;
      }
      if (((i[d] = _), a.endsWith(u))) _ = -1;
    }),
    _ !== -1)
  )
    o.forEach((a, d) => {
      if (i[d] === _) a.goes = !0;
    });
  if (
    (o.forEach((a, d) => {
      if (a.goes && i[d] !== -1)
        o.forEach((T, f) => {
          if (i[f] === i[d]) T.goes = !0;
        });
    }),
    o.every((a) => !a.goes))
  )
    return e;
  return n.filter((a, d) => !o[d].goes && (i[d] !== -1 || ze.test(a))).join(" ");
}
var fIe = "ssh-placeholder";
function jEd(e) {
  let { CLAUDE_CODE_OAUTH_TOKEN: n, ANTHROPIC_API_KEY: r } = e;
  return (
    !!e.ANTHROPIC_UNIX_SOCKET &&
    !e.ANTHROPIC_AUTH_TOKEN &&
    ((n === "ssh-placeholder" && !r) || (r === "ssh-placeholder" && !n))
  );
}
var it = new Set([
  "GIT_ADVICE",
  "GIT_ALLOC_LIMIT",
  "GIT_ALLOW_PROTOCOL",
  "GIT_ALTERNATE_OBJECT_DIRECTORIES",
  "GIT_ASKPASS",
  "GIT_ATTR_GLOBAL",
  "GIT_ATTR_NOSYSTEM",
  "GIT_ATTR_SOURCE",
  "GIT_ATTR_SYSTEM",
  "GIT_AUTHOR_DATE",
  "GIT_AUTHOR_EMAIL",
  "GIT_AUTHOR_NAME",
  "GIT_CEILING_DIRECTORIES",
  "GIT_COMMITTER_DATE",
  "GIT_COMMITTER_EMAIL",
  "GIT_COMMITTER_NAME",
  "GIT_COMMIT_GRAPH_PARANOIA",
  "GIT_COMMON_DIR",
  "GIT_CONFIG",
  "GIT_CONFIG_COUNT",
  "GIT_CONFIG_GLOBAL",
  "GIT_CONFIG_NOSYSTEM",
  "GIT_CONFIG_PARAMETERS",
  "GIT_CONFIG_SYSTEM",
  "GIT_DEFAULT_HASH",
  "GIT_DEFAULT_REF_FORMAT",
  "GIT_DIFF_OPTS",
  "GIT_DIR",
  "GIT_DISCOVERY_ACROSS_FILESYSTEM",
  "GIT_EDITOR",
  "GIT_EXEC_PATH",
  "GIT_EXTERNAL_DIFF",
  "GIT_EXTERNAL_DIFF_TRUST_EXIT_CODE",
  "GIT_FLUSH",
  "GIT_GLOB_PATHSPECS",
  "GIT_GRAFT_FILE",
  "GIT_HTTP_EXPORT_ALL",
  "GIT_HTTP_KEEPALIVE_COUNT",
  "GIT_HTTP_KEEPALIVE_IDLE",
  "GIT_HTTP_KEEPALIVE_INTERVAL",
  "GIT_HTTP_LOW_SPEED_LIMIT",
  "GIT_HTTP_LOW_SPEED_TIME",
  "GIT_HTTP_MAX_REQUESTS",
  "GIT_HTTP_MAX_REQUEST_BUFFER",
  "GIT_HTTP_MAX_RETRIES",
  "GIT_HTTP_MAX_RETRY_TIME",
  "GIT_HTTP_PROXY_AUTHMETHOD",
  "GIT_HTTP_RETRY_AFTER",
  "GIT_HTTP_USER_AGENT",
  "GIT_ICASE_PATHSPECS",
  "GIT_IMPLICIT_WORK_TREE",
  "GIT_INDEX_FILE",
  "GIT_INDEX_VERSION",
  "GIT_LFS_SKIP_SMUDGE",
  "GIT_LITERAL_PATHSPECS",
  "GIT_MERGE_AUTOEDIT",
  "GIT_MERGE_VERBOSITY",
  "GIT_MMAP_LIMIT",
  "GIT_NAMESPACE",
  "GIT_NOGLOB_PATHSPECS",
  "GIT_NOTES_DISPLAY_REF",
  "GIT_NOTES_REF",
  "GIT_NOTES_REWRITE_MODE",
  "GIT_NOTES_REWRITE_REF",
  "GIT_NO_LAZY_FETCH",
  "GIT_NO_REPLACE_OBJECTS",
  "GIT_OBJECT_DIRECTORY",
  "GIT_OPTIONAL_LOCKS",
  "GIT_PAGER",
  "GIT_PAGER_IN_USE",
  "GIT_PRINT_SHA1_ELLIPSIS",
  "GIT_PROGRESS_DELAY",
  "GIT_PROTOCOL",
  "GIT_PROTOCOL_FROM_USER",
  "GIT_PROXY_COMMAND",
  "GIT_PROXY_SSL_CAINFO",
  "GIT_PROXY_SSL_CERT",
  "GIT_PROXY_SSL_CERT_PASSWORD_PROTECTED",
  "GIT_PROXY_SSL_KEY",
  "GIT_QUARANTINE_PATH",
  "GIT_REDIRECT_STDERR",
  "GIT_REDIRECT_STDIN",
  "GIT_REDIRECT_STDOUT",
  "GIT_REFERENCE_BACKEND",
  "GIT_REFLOG_ACTION",
  "GIT_REF_PARANOIA",
  "GIT_REPLACE_REF_BASE",
  "GIT_SEQUENCE_EDITOR",
  "GIT_SHALLOW_FILE",
  "GIT_SSH",
  "GIT_SSH_COMMAND",
  "GIT_SSH_VARIANT",
  "GIT_SSL_CAINFO",
  "GIT_SSL_CAPATH",
  "GIT_SSL_CERT",
  "GIT_SSL_CERT_PASSWORD_PROTECTED",
  "GIT_SSL_CERT_TYPE",
  "GIT_SSL_CIPHER_LIST",
  "GIT_SSL_KEY",
  "GIT_SSL_KEY_TYPE",
  "GIT_SSL_NO_VERIFY",
  "GIT_SSL_VERSION",
  "GIT_TEMPLATE_DIR",
  "GIT_TERMINAL_PROMPT",
  "GIT_TEST_COMMIT_GRAPH",
  "GIT_TEST_MULTI_PACK_INDEX",
  "GIT_TEST_SPARSE_INDEX",
  "GIT_TEST_SPLIT_INDEX",
  "GIT_TRACE2_REDACT",
  "GIT_TRACE_REFS",
  "GIT_USER_AGENT",
  "GIT_WORK_TREE",
]);
var wn = new Set(wJe.map(qx)),
  _t = new Set([...wJe, ...tHn, ...xV, "CLAUDE_CODE_HOST_CREDS_FILE"].map(qx)),
  Kn = new Set(
    ["CLAUDE_CODE_SESSION_ACCESS_TOKEN", "CLAUDE_CODE_CLIENT_KEY_PASSPHRASE", ...Uss].map(qx),
  ),
  vn = new Set([...Gui, ...Hss]);
function cii(e, { runsUserHooks: n = !1, startsNoHelper: r = !1, hooksAlsoLose: o = [] } = {}) {
  let i = Object.keys(e),
    _ = Object.fromEntries(
      i
        .filter(
          (S) => (n || S.toUpperCase() === "CLAUDE_CODE_HOST_AUTH_ENV_VAR") && e[S] !== void 0,
        )
        .map((S) => [S, e[S]]),
    ),
    u = { ...xk(_, (S, C) => C.toUpperCase()), ..._ },
    a = u.CLAUDE_CODE_HOST_AUTH_ENV_VAR,
    d = { ...u, CLAUDE_CODE_HOST_AUTH_ENV_VAR: a && qx(a) },
    T = JZ(d),
    f = new Set(
      n
        ? [...XVe(d), ...o]
            .map(qx)
            .filter((S) => JZ({ CLAUDE_CODE_HOST_AUTH_ENV_VAR: S }) !== void 0)
        : [],
    ),
    I = n && e.CLAUDE_CODE_OAUTH_TOKEN === fIe && e.ANTHROPIC_UNIX_SOCKET !== void 0,
    R = {};
  for (let S of i) {
    let C = e[S],
      g = qx(S);
    if (C === void 0 || (C === "" && !f.has(g))) continue;
    let N = g.startsWith("INPUT_") ? g.slice(6) : g;
    if (
      N.startsWith("OTEL_") ||
      N.startsWith("ANT_OTEL_") ||
      vn.has(N) ||
      (n
        ? (wn.has(N) && !(I && S === "CLAUDE_CODE_OAUTH_TOKEN")) ||
          ((f.has(g) || f.has(N)) && !ct(S)) ||
          (_t.has(N) && (g !== N || N === "ALL_INPUTS"))
        : _t.has(N) || ((g === T || N === T) && !ct(S)) || (r && Kn.has(N)))
    )
      R[S] = void 0;
  }
  return R;
}
function ct(e) {
  let n = E() === "windows" ? e.toUpperCase() : e;
  return it.has(n) || (n === n.toUpperCase() && VVe.test(n));
}
function ZL() {
  let e = { ...process.env },
    n = cii(e, { startsNoHelper: !0 }),
    r = new Set(XVe(e).map(qx));
  for (let o of Object.keys(e)) if (Object.hasOwn(n, o) || r.has(qx(o))) delete e[o];
  return e;
}
function rHn(e, n = !1) {
  let r = process.env;
  if (
    !({ extendEnv: !0, ...e }.extendEnv || e.env === void 0) ||
    !Le(r.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST)
  )
    return e;
  let i = r.CLAUDE_CODE_HOST_AUTH_ENV_VAR,
    _ = JZ({ CLAUDE_CODE_HOST_AUTH_ENV_VAR: i && qx(i) }),
    u = new Set([...Vae, ...(_ === void 0 ? [] : [_])].map(qx)),
    a = (n && e.env) || { ...r, ...e.env };
  for (let d of Object.keys(a)) if (u.has(qx(d)) && a[d] === r[d]) delete a[d];
  return { ...e, env: a, extendEnv: !1 };
}
import {
  mkdirSync as ce,
  readFileSync as x,
  rmdirSync as ut,
  statSync as Vn,
  writeFileSync as j,
} from "fs";
import { totalmem as Yn } from "os";
import { posix as D } from "path";
function wes(e) {
  let n;
  for (let r of e.split(`
`)) {
    let [o, i, ..._] = r.split(":");
    if (i === void 0 || _.length === 0) continue;
    let u = _.join(":");
    if (i.split(",").includes("memory"))
      return { mountRoot: "/sys/fs/cgroup/memory", path: u, v2: !1 };
    if (o === "0" && i === "") n = u;
  }
  return n === void 0 ? void 0 : { mountRoot: "/sys/fs/cgroup", path: n, v2: !0 };
}
var se = "claude-code-bash",
  kn = "claude-code-keeper",
  lt = 1073741824,
  Bn = lt,
  ie = ["mcp", "lsp", "hooks", "plugin", "tmux", "helper", "agent"];
class dt {
  subscribe = null;
}
var _e = new dt();
function WEd(e) {
  let n = _e.subscribe;
  return ((_e.subscribe = e), n);
}
class Et {
  dir = void 0;
  layout = void 0;
  limit = 0;
  activatedClasses = new Set();
  pendingPids = new Map();
  pendingUnsubscribe = void 0;
  oomKillsSeen = void 0;
}
var U$e = new W(() => new Et());
function ae() {
  let e = nr(U$e);
  if (e.dir !== void 0) return e.dir ?? void 0;
  if (Ed()) {
    e.dir = null;
    return;
  }
  let n = E();
  if (n !== "linux" && n !== "wsl") {
    e.dir = null;
    return;
  }
  let r = s.CLAUDE_CODE_TOOL_MEMORY_LIMIT?.trim().toLowerCase();
  if (r && (ui(r) || r === "none")) {
    e.dir = null;
    return;
  }
  let o = ar(r);
  if (o === void 0 && FE()?.cached("tengu_tool_memory_cgroup", !1) !== !0) return;
  try {
    let i = or(x("/proc/self/cgroup", "utf8"));
    if (!i) throw Error("no memory cgroup hierarchy");
    let _ = cr(o, Yn());
    if (_ === void 0) {
      (e.dir = null),
        t("tool cgroup: disabled (host too small for the default cap)"),
        l("tengu_tool_cgroup", { status: w("host_too_small") });
      return;
    }
    Ot(i, _),
      (e.dir = i.dir),
      (e.layout = i),
      (e.limit = _),
      t(
        `tool cgroup: ${i.dir} ${i.reuse ? "(nested: already capped, reusing our own)" : `limit=${_}`}`,
      ),
      c("shell_memory_cgroup"),
      l(
        "tengu_tool_cgroup",
        i.reuse ? { status: w("nested") } : { status: w("enabled"), limit_bytes: _ },
      );
  } catch (i) {
    (e.dir = null),
      t(`tool cgroup: disabled (${b(i) ?? i})`),
      m("shell_memory_cgroup", Zo(i) ?? "no_hierarchy"),
      l("tengu_tool_cgroup", { status: w("disabled") });
  }
  return e.dir ?? void 0;
}
function Oco(e) {
  if (ae() === void 0) return;
  if (e !== "shell" && pt().has(e)) return;
  let n = nr(U$e),
    r = Wn(n);
  if (r === void 0) return;
  if ((St(n), !n.activatedClasses.has(e)))
    n.activatedClasses.add(e), l("tengu_tool_cgroup", { status: w("class_enabled"), class: p(e) });
  return r;
}
function GEd(e) {
  return typeof nr(U$e).dir === "string" && (e === "shell" || !pt().has(e));
}
function Wn(e, n = { exists: jn, mkdirSync: ce, writeFileSync: j, rmdirSync: ut }) {
  if (e.dir === void 0 || e.dir === null) return;
  try {
    if (n.exists(e.dir)) return e.dir;
    if (e.layout === void 0 || e.layout.reuse) throw Error("enclosing tool cgroup is gone");
    return (
      Ot(e.layout, e.limit, n),
      t(`tool cgroup: ${e.dir} vanished; re-created`),
      l("tengu_tool_cgroup", { status: w("recreated") }),
      e.dir
    );
  } catch (r) {
    (e.dir = null),
      t(`tool cgroup: disabled (dir vanished: ${b(r) ?? r})`),
      l("tengu_tool_cgroup", { status: w("vanished") });
    return;
  }
}
function jn(e) {
  return Vn(e, { throwIfNoEntry: !1 }) !== void 0;
}
function pt() {
  let e = s.CLAUDE_CODE_TOOL_MEMORY_CGROUP_EXCLUDE?.trim(),
    n = Xn(e);
  if (n.has("mcp") || !zn(!e)) return n;
  return new Set([...n, "mcp"]);
}
function Xn(e) {
  if (e) return at(e.split(","));
  let n = FE()?.cached("tengu_tool_cgroup_exclude_classes", null);
  if (Array.isArray(n)) return at(n);
  return new Set(ie);
}
function zn(e) {
  let n = s.CLAUDE_CODE_MCP_MEMORY_CGROUP?.trim().toLowerCase();
  if (n && (ui(n) || n === "none")) return !0;
  return e && FE()?.cached("tengu_mcp_memory_cgroup", null) === !1;
}
function at(e) {
  let n = new Set();
  for (let r of e) {
    let o = typeof r === "string" ? r.trim().toLowerCase() : "";
    if (o === "all-new") {
      ie.forEach((_) => n.add(_));
      continue;
    }
    let i = ie.find((_) => _ === o);
    if (i !== void 0) n.add(i);
  }
  return n;
}
function eh(e) {
  let n = Oco(e);
  return n === void 0 || nr(U$e).layout?.reuse ? {} : { cgroup: n };
}
function uii(e, n, r) {
  let o = eh(e);
  return o.cgroup === void 0 || nr(U$e).layout?.v2 !== !1
    ? { command: n, args: [...r], options: o }
    : {
        command: "/bin/sh",
        args: ["-c", '{ echo 0 >| "$0"/tasks; } 2>/dev/null; exec "$@"', o.cgroup, n, ...r],
        options: {},
      };
}
function zEd(e, n, r) {
  let o = Oco(e);
  if (o === void 0) return { command: n, args: [...r], pending: mTt(), capped: !1 };
  if (BW(n) === null) return { command: n, args: [...r], pending: !0, capped: !1 };
  return {
    pending: !1,
    capped: !0,
    command: "/bin/sh",
    args: ["-c", '{ echo 0 > "$0"/cgroup.procs; } 2>/dev/null; exec "$@"', o, n, ...r],
  };
}
function mTt() {
  return nr(U$e).dir === void 0;
}
var Zn = 64,
  bes = { readStarttime: Qn, writeFileSync: j, readCgroupPids: er, readProcIdentity: qn };
function Ico(e, n, r, o = bes) {
  try {
    if (!n) return;
    ae();
    let i = nr(U$e);
    if (i.dir === null) return;
    let _ = o.readStarttime(n);
    if (_ === void 0) return;
    let u = { cls: e, starttime: _, shouldStayUncapped: r };
    if (i.dir !== void 0) {
      Tt(n, u, o);
      return;
    }
    if ((ft(i, o), i.pendingPids.size >= Zn)) {
      t(`tool cgroup: pending pid ${n} not parked (full)`);
      return;
    }
    i.pendingPids.set(n, u), (i.pendingUnsubscribe ??= _e.subscribe?.(() => Jn()));
  } catch (i) {
    t(`tool cgroup: pending pid not parked (${i})`);
  }
}
function Jn(e = bes) {
  let n = nr(U$e);
  try {
    if ((ae(), n.dir === void 0)) {
      ft(n, e);
      return;
    }
    if (n.dir !== null) for (let [r, o] of n.pendingPids) Tt(r, o, e);
  } catch (r) {
    t(`tool cgroup: late attach skipped (${r})`);
  }
  n.pendingPids.clear(), n.pendingUnsubscribe?.(), (n.pendingUnsubscribe = void 0);
}
function Tt(e, { cls: n, starttime: r, shouldStayUncapped: o }, i) {
  let _ = Oco(n);
  if (_ === void 0 || i.readStarttime(e) !== r) return;
  try {
    if (o?.()) {
      t(`tool cgroup: ${n} pid ${e} left uncapped`);
      return;
    }
    let u = D.join(_, "cgroup.procs");
    i.writeFileSync(u, String(e));
    let a = 1,
      d = nr(U$e).layout;
    if (d !== void 0 && !d.reuse) a += It(e, d.selfDir, u, i, "attached");
    t(`tool cgroup: late-attached ${n} pid ${e} (${a} process${a === 1 ? "" : "es"})`);
  } catch (u) {
    t(`tool cgroup: late attach of pid ${e} failed (${b(u) ?? u})`);
  }
}
function ft(e, n) {
  for (let [r, { starttime: o }] of e.pendingPids)
    if (n.readStarttime(r) !== o) e.pendingPids.delete(r);
}
function Qn(e) {
  try {
    return rU(x(`/proc/${e}/stat`, "utf8"));
  } catch {
    return;
  }
}
function qn(e) {
  try {
    let n = x(`/proc/${e}/stat`, "utf8"),
      r = YKe(n),
      o = rU(n);
    return r === void 0 || o === void 0 ? void 0 : { ppid: r, starttime: o };
  } catch {
    return;
  }
}
function er(e) {
  return x(D.join(e, "cgroup.procs"), "utf8")
    .split(`
`)
    .map((n) => Number.parseInt(n, 10))
    .filter((n) => !Number.isNaN(n));
}
function tr(e) {
  let n = /^oom_kill (\d+)$/m.exec(e);
  return n?.[1] !== void 0 ? Number.parseInt(n[1], 10) : void 0;
}
function ue(e) {
  return D.join(e.dir, e.v2 ? "memory.events" : "memory.oom_control");
}
function K(e) {
  return x(e, "utf8");
}
function le(e, n = K) {
  try {
    return tr(n(e));
  } catch {
    return;
  }
}
function qXo(e = K) {
  let { dir: n, layout: r } = nr(U$e);
  if (!n || r === void 0) return;
  return le(ue(r), e);
}
function kes(e, n = K) {
  let r = nr(U$e),
    o = e ?? r.oomKillsSeen,
    i = qXo(n);
  return (St(r, n, i), o === void 0 || i === void 0 ? void 0 : i > o);
}
function St(e, n = K, r) {
  try {
    let o = e.layout;
    if (!e.dir || o === void 0 || o.reuse) return;
    let i = r ?? le(ue(o), n);
    if (i === void 0) return;
    let _ = e.oomKillsSeen;
    if (((e.oomKillsSeen = i), _ === void 0 || i <= _)) return;
    t(`tool cgroup: OOM killer fired ${i - _} time(s) in ${o.dir} since last check`),
      l("tengu_tool_cgroup", { status: w("oom_kill"), oom_kills: i - _, cgroup_v2: o.v2 });
  } catch (o) {
    t(`tool cgroup: oom_kill check skipped (${o})`);
  }
}
function KEd(e, n = K) {
  let r = Oco(e),
    o = nr(U$e).layout;
  if (r === void 0 || o === void 0) return;
  let i = ue(o);
  return () => le(i, n);
}
function VEd(e, n) {
  let r = Oco(e);
  if (r === void 0) return n;
  return `sh -c '{ echo $PPID > "$1"/cgroup.procs; } 2>/dev/null' sh ${Cr([r])}; ${n}`;
}
function ves(e, n, r = bes) {
  try {
    let o = nr(U$e);
    if (o.dir === void 0) {
      if (o.pendingPids.get(e)?.starttime !== n) return !1;
      return (o.pendingPids.delete(e), t(`tool cgroup: unparked pid ${e}; it stays uncapped`), !0);
    }
    let i = o.layout;
    if (!o.dir || i === void 0 || i.reuse) return !1;
    if (r.readStarttime(e) !== n) return !1;
    let _ = D.join(i.selfDir, "cgroup.procs");
    r.writeFileSync(_, String(e));
    let u = 1 + It(e, i.dir, _, r, "released");
    return (
      t(`tool cgroup: released pid ${e} (${u} process${u === 1 ? "" : "es"}) to ${i.selfDir}`),
      l("tengu_tool_cgroup", { status: w("released"), released_count: u }),
      !0
    );
  } catch (o) {
    return (t(`tool cgroup: release of pid ${e} failed (${b(o) ?? o})`), !1);
  }
}
function It(e, n, r, o, i) {
  let _ = 0;
  for (let { pid: u, starttime: a } of rr(e, n, o)) {
    if (o.readStarttime(u) !== a) {
      t(`tool cgroup: descendant ${u} of pid ${e} exited or was recycled; skipped`);
      continue;
    }
    try {
      o.writeFileSync(r, String(u)), _++;
    } catch (d) {
      t(`tool cgroup: descendant ${u} of pid ${e} not ${i} (${b(d) ?? d})`);
    }
  }
  return _;
}
function rr(e, n, r) {
  let o;
  try {
    o = r.readCgroupPids(n);
  } catch (a) {
    return (t(`tool cgroup: members of ${n} unreadable (${b(a) ?? a}); moving pid ${e} alone`), []);
  }
  let i = new Map();
  for (let a of o) {
    if (a === e) continue;
    let d;
    try {
      d = r.readProcIdentity(a);
    } catch {
      d = void 0;
    }
    if (d === void 0) continue;
    let T = { pid: a, starttime: d.starttime },
      f = i.get(d.ppid);
    if (f) f.push(T);
    else i.set(d.ppid, [T]);
  }
  let _ = [],
    u = [e];
  for (let a = 0; a < u.length; a++) for (let d of i.get(L(u, a)) ?? []) _.push(d), u.push(d.pid);
  return _;
}
function Ot(e, n, r = { mkdirSync: ce, writeFileSync: j, rmdirSync: ut }) {
  if (e.reuse) return;
  let o = !0;
  try {
    r.mkdirSync(e.dir);
  } catch (i) {
    if (b(i) !== "EEXIST") throw i;
    o = !1;
  }
  try {
    r.writeFileSync(D.join(e.dir, e.v2 ? "memory.max" : "memory.limit_in_bytes"), String(n));
  } catch (i) {
    if (o)
      try {
        r.rmdirSync?.(e.dir);
      } catch {}
    throw i;
  }
}
function or(e) {
  let n = wes(e);
  if (!n) return;
  return ir(n.mountRoot, n.path, n.v2 ? D.dirname(n.path) : n.path, n.v2);
}
function sr(e) {
  let n = wes(e);
  if (!n) return;
  let r = n.path.split("/"),
    o = r.indexOf(se);
  if (o < 0) return;
  let i = D.join(n.mountRoot, ...r.slice(0, o));
  return n.v2 ? { dir: D.join(i, kn), create: !0 } : { dir: i, create: !1 };
}
var Rt = { readSelfCgroup: () => x("/proc/self/cgroup", "utf8"), mkdirSync: ce, writeFileSync: j };
function gt(e) {
  let n = E();
  if (n !== "linux" && n !== "wsl") return;
  try {
    let r = sr(e.readSelfCgroup());
    if (r === void 0) return;
    if (r.create)
      try {
        e.mkdirSync(r.dir);
      } catch (o) {
        if (b(o) !== "EEXIST") throw o;
      }
    return r.dir;
  } catch (r) {
    t(`tool cgroup: keeper dir unavailable (${b(r) ?? r})`);
    return;
  }
}
function Pz(e, n = Rt) {
  if (!e) return;
  let r = gt(n);
  if (r === void 0) return;
  try {
    n.writeFileSync(D.join(r, "cgroup.procs"), String(e)),
      t(`tool cgroup: keeper pid ${e} moved to ${r}`);
  } catch (o) {
    t(`tool cgroup: keeper pid ${e} not moved (${b(o) ?? o})`);
  }
}
function fii(e = Rt) {
  let n = gt(e);
  return n === void 0 ? {} : { cgroup: n };
}
function ir(e, n, r, o) {
  let i = n.split("/").includes(se),
    _ = D.join(e, n, ".");
  return i
    ? { dir: _, v2: o, reuse: !0, selfDir: _ }
    : { dir: D.join(e, r, se), v2: o, reuse: !1, selfDir: _ };
}
function _r(e) {
  return Math.floor(e - Math.max(2 * lt, e * 0.15));
}
function cr(e, n) {
  if (e !== void 0) return e;
  let r = _r(n);
  return r >= Bn ? r : void 0;
}
function ar(e) {
  let n = /^(\d+(?:\.\d+)?)\s*([kmgt]?)(?:i?b)?$/i.exec(e?.trim() ?? "");
  if (!n) return;
  let r = Math.floor(Number(n[1]) * 1024 ** " kmgt".indexOf((n[2] || " ").toLowerCase()));
  return r >= 1 ? r : void 0;
}
function v({ useToolMemoryCgroup: e = !0, toolCgroupClass: n = "helper" }) {
  return e ? eh(n) : {};
}
function de() {
  return !1;
}
async function ov(e, n = [], r = {}) {
  aA();
  let { useToolMemoryCgroup: o, toolCgroupClass: i, ..._ } = r,
    u = { ...v({ useToolMemoryCgroup: o, toolCgroupClass: i }), ...rHn(_) };
  if (de()) {
    let a = PV(e);
    if (a === null)
      throw Error(`Command '${e}' not found or is in an unsafe location (current directory)`);
    return Pco(a, n, u);
  }
  return Pco(e, n, u);
}
function dI(e, n = [], r = {}) {
  aA();
  let { useToolMemoryCgroup: o, toolCgroupClass: i, ..._ } = r,
    u = e;
  if (de()) {
    let T = PV(e);
    if (T === null)
      throw Object.assign(
        new A(
          `Command '${e}' not found or is in an unsafe location (current directory)`,
          "safeSpawn: command not found or is in an unsafe location (current directory)",
        ),
        { code: "ENOENT" },
      );
    u = T;
  }
  let a = v({ useToolMemoryCgroup: o, toolCgroupClass: i }),
    d = Pco(u, n, { ...a, ...rHn(_), buffer: !1, reject: !1 });
  if (o !== !1 && a.cgroup === void 0 && mTt()) Ico(i ?? "helper", d.pid);
  return (d.catch(() => {}), d);
}
function sct(e, n = [], r = {}) {
  aA();
  let { useToolMemoryCgroup: o, toolCgroupClass: i, ..._ } = r,
    u = { ...v({ useToolMemoryCgroup: o, toolCgroupClass: i }), ...rHn(_) };
  if (de()) {
    let a = PV(e);
    if (a === null)
      throw Error(`Command '${e}' not found or is in an unsafe location (current directory)`);
    return Y(a, n, u);
  }
  return Y(e, n, u);
}
async function c6(e, n = {}) {
  aA();
  let { useToolMemoryCgroup: r, toolCgroupClass: o, ...i } = n;
  return Pco(e, { ...v({ useToolMemoryCgroup: r, toolCgroupClass: o }), ...rHn(i), shell: !0 });
}
function qEd(e, n = {}) {
  aA();
  let { useToolMemoryCgroup: r, toolCgroupClass: o, ...i } = n;
  return Y(e, { ...v({ useToolMemoryCgroup: r, toolCgroupClass: o }), ...rHn(i), shell: !0 });
}
export {
  bW,
  Pco,
  Z0n,
  kjt,
  O$a,
  GXo,
  NEd,
  qKe,
  I$a,
  eHn,
  lii,
  FEd,
  gXe,
  tHn,
  lsn,
  qx,
  M$a,
  vjt,
  zXo,
  KXo,
  yes,
  D$a,
  _es,
  nHn,
  L$a,
  H$a,
  N$a,
  dsn,
  Ses,
  F$a,
  dii,
  uIe,
  VXo,
  oHn,
  $Ed,
  csn,
  UEd,
  BEd,
  $$e,
  $$a,
  kW,
  U$a,
  fIe,
  jEd,
  cii,
  ZL,
  rHn,
  wes,
  WEd,
  U$e,
  Oco,
  GEd,
  eh,
  uii,
  zEd,
  mTt,
  bes,
  Ico,
  qXo,
  kes,
  KEd,
  VEd,
  ves,
  Pz,
  fii,
  ov,
  dI,
  sct,
  c6,
  qEd,
};
