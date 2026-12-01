// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wU, Pis } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { Ap, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { kJe } from "/$bunfs/root/chunk-3e8h0aht.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { ov, c6 } from "/$bunfs/root/chunk-fpen4vnx.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { nsi } from "/$bunfs/root/chunk-xs6bnakv.js";
import { lae } from "/$bunfs/root/chunk-pjr6yk99.js";
import { tYo, _e, bYo, xao } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Re, bf, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { Xn } from "/$bunfs/root/chunk-967e8gt4.js";
import { f7n, V8t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { C9, Dte, Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { c8l } from "/$bunfs/root/chunk-hcqt3bna.js";
import { Oxs, HAl, SIt, qAr, R6t, Gzi, NAl, UAl } from "/$bunfs/root/chunk-bzdb4w72.js";
import { Fht, xxs } from "/$bunfs/root/chunk-bj0ry0vx.js";
import { zAr } from "/$bunfs/root/chunk-dma8djsb.js";
import { $ht } from "/$bunfs/root/chunk-trhs1g76.js";
import { ove } from "/$bunfs/root/chunk-e2x4a3q7.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Qye } from "/$bunfs/root/chunk-wh1zmpmx.js";
import { rg } from "/$bunfs/root/chunk-4cbfq75c.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { lstat as ce, realpath as B } from "fs/promises";
import { homedir as v } from "os";
import {
  delimiter as ue,
  dirname as de,
  join as h,
  posix as k,
  resolve as pe,
  win32 as A,
} from "path";
import { join as J } from "path";
var Y = f(() =>
  qt({
    timestamp: Re(),
    path: bf(["npm-global", "npm-local", "native"]),
    outcome: bf(["success", "failed"]),
    status: Re(),
    version_from: Re(),
    version_to: Re().nullable(),
    error_code: Re().nullable(),
  }),
);
function S() {
  return J(ot(), ".last-update-result.json");
}
function L() {
  return ut.state("last-update-result");
}
async function E6t(e, n) {
  if (ae() && n) {
    let a = await n.write(L(), y(e), { mode: 438 & ~process.umask() });
    if (!a.ok) t(`Failed to record update result: ${a.error.code}`, { level: "error" });
    return;
  }
  if (K()) return;
  try {
    await Xn().atomicWrite(S(), y(e));
  } catch (a) {
    t(`Failed to record update result: ${a}`, { level: "error" });
  }
}
async function Rxs(e) {
  let n;
  if (ae() && e) {
    let a = await e.read([L()]);
    if (!a.ok)
      return (t(`Failed to read update result: ${a.error.code}`, { level: "error" }), null);
    let r = a.value.items[0];
    if (!r.found) return null;
    n = Buffer.from(r.value).toString("utf8");
  } else {
    if (K()) return null;
    try {
      n = await Xn().read(S());
    } catch (a) {
      if (!q(a)) t(`Failed to read update result: ${a}`, { level: "error" });
      return null;
    }
  }
  try {
    let a = Y().safeParse(te(n));
    return a.success ? a.data : null;
  } catch {
    return null;
  }
}
import { constants as Q } from "fs";
import { access as Z, readFile as ee } from "fs/promises";
import { join as ne } from "path";
var se = "/nonexistent";
async function ie(e) {
  if (!X("bot_protected_tengu_staged_lagoon", { safe: !0 })) return { file: e };
  for (let n of nsi.split(":")) {
    let a = ne(n, e);
    try {
      await Z(a, Q.X_OK);
    } catch {
      continue;
    }
    return { file: a, env: { PATH: nsi, HOME: se }, extendEnv: !1 };
  }
  return null;
}
function oe(e, n) {
  return n.includes(e.id) || e.idLike.some((a) => n.includes(a));
}
class M {
  sources;
  osRelease;
  ownershipAnswers = new Map();
  constructor(e) {
    this.sources = e;
  }
  getOsRelease() {
    return (this.osRelease ??= this.sources.readOsRelease().then(
      (e) => {
        let n = e.match(/^ID=["']?(\S+?)["']?\s*$/m),
          a = e.match(/^ID_LIKE=["']?(.+?)["']?\s*$/m);
        return { id: n?.[1] ?? "", idLike: a?.[1]?.split(" ") ?? [] };
      },
      () => null,
    ));
  }
  detectPacman() {
    return this.ownsExecutable(["arch"], "pacman", ["-Qo"]);
  }
  detectDeb() {
    return this.ownsExecutable(["debian"], "dpkg", ["-S"]);
  }
  detectRpm() {
    return this.ownsExecutable(["fedora", "rhel", "suse"], "rpm", ["-qf"]);
  }
  detectApk() {
    return this.ownsExecutable(["alpine"], "apk", ["info", "--who-owns"]);
  }
  async ownsExecutable(e, n, a) {
    if (this.sources.platform() !== "linux") return !1;
    let r = await this.getOsRelease();
    if (r && !oe(r, e)) return !1;
    let l = await this.sources.launch(n);
    if (l === null) return !1;
    let { file: c, ...o } = l,
      i = this.ownershipAnswers.get(c);
    if (i === void 0)
      (i = this.sources
        .execFileNoThrow(c, [...a, this.sources.execPath()], {
          timeout: 5000,
          useCwd: !1,
          useToolMemoryCgroup: !1,
          ...o,
        })
        .then((u) => {
          if (u.timedOut || u.noChildLeft) this.ownershipAnswers.delete(c);
          if (u.code === 0 && u.stdout)
            return (t(`Detected ${n} installation: ${u.stdout.trim()}`), !0);
          return !1;
        })),
        this.ownershipAnswers.set(c, i);
    return i;
  }
  detectHomebrew() {
    let e = this.sources.platform();
    if (e !== "macos" && e !== "linux" && e !== "wsl") return !1;
    let n = this.sources.execPath();
    if (n.includes("/Caskroom/")) return (t(`Detected Homebrew cask installation: ${n}`), !0);
    return !1;
  }
  getHomebrewCaskName() {
    return this.sources.execPath().match(/\/Caskroom\/([^/]+)\//)?.[1] ?? null;
  }
  detectWinget() {
    if (this.sources.platform() !== "windows") return !1;
    let e = this.sources.execPath();
    for (let n of [/Microsoft[/\\]WinGet[/\\]Packages/i, /Microsoft[/\\]WinGet[/\\]Links/i])
      if (n.test(e)) return (t(`Detected winget installation: ${e}`), !0);
    return !1;
  }
  detectMise() {
    let e = this.sources.execPath();
    if (/[/\\]mise[/\\]installs[/\\]/i.test(e)) return (t(`Detected mise installation: ${e}`), !0);
    return !1;
  }
  detectAsdf() {
    let e = this.sources.execPath();
    if (/[/\\]\.?asdf[/\\]installs[/\\]/i.test(e))
      return (t(`Detected asdf installation: ${e}`), !0);
    return !1;
  }
  async getPackageManager() {
    if (this.detectHomebrew()) return "homebrew";
    if (this.detectWinget()) return "winget";
    if (this.detectMise()) return "mise";
    if (this.detectAsdf()) return "asdf";
    if (await this.detectPacman()) return "pacman";
    if (await this.detectApk()) return "apk";
    if (await this.detectDeb()) return "deb";
    if (await this.detectRpm()) return "rpm";
    return "unknown";
  }
}
var le = new W(
  () =>
    new M({
      platform: E,
      readOsRelease: () => ee("/etc/os-release", "utf8"),
      execFileNoThrow: At,
      launch: ie,
      execPath: () => process.execPath || process.argv[0] || "",
    }),
);
function b() {
  return le.of(F().host);
}
function I() {
  return b().detectPacman();
}
function D() {
  return b().detectDeb();
}
function T() {
  return b().detectRpm();
}
function O() {
  return b().detectApk();
}
function WAr() {
  return b().detectHomebrew();
}
function Ryn() {
  return b().getHomebrewCaskName();
}
function _() {
  return b().detectWinget();
}
function H() {
  return b().detectMise();
}
function U() {
  return b().detectAsdf();
}
function gIt() {
  return b().getPackageManager();
}
function me() {
  let e = process.argv[1] || "",
    n = process.execPath || process.argv[0] || "";
  if (E() === "windows") (e = e.split(A.sep).join(k.sep)), (n = n.split(A.sep).join(k.sep));
  return [e, n];
}
async function he() {
  let [e, n] = me();
  if (rg()) {
    let c = ot().replace(/\\/g, "/").replace(/\/+$/, "") + "/local/node_modules/";
    if (n.startsWith(c)) return "npm-local";
    if (n.includes("/node_modules/@anthropic-ai/")) return "npm-global";
    if (WAr() || _() || H() || U() || (await I()) || (await D()) || (await T()) || (await O()))
      return "package-manager";
    return "native";
  }
  if (HAl()) return "npm-local";
  if (
    [
      "/usr/local/lib/node_modules",
      "/usr/lib/node_modules",
      "/opt/homebrew/lib/node_modules",
      "/opt/homebrew/bin",
      "/usr/local/bin",
      "/.nvm/versions/node/",
    ].some((c) => e.includes(c))
  )
    return "npm-global";
  if (e.includes("/npm/") || e.includes("/nvm/")) return "npm-global";
  let r = await c6("npm config get prefix", { reject: !1 }),
    l = r.exitCode === 0 ? r.stdout.trim() : null;
  if (l && e.startsWith(l)) return "npm-global";
  return "unknown";
}
class j {
  attempted = !1;
}
var G = new W(() => new j());
function Bzi() {
  return G.of(F().host).attempted;
}
async function yIt() {
  return ((G.of(F().host).attempted = !0), await he());
}
async function ge() {
  if (rg()) {
    try {
      return await B(process.execPath);
    } catch {}
    try {
      let e = await Ap("claude");
      if (e) return e;
    } catch {}
    try {
      return (await re().stat(h(v(), ".local/bin/claude")), h(v(), ".local/bin/claude"));
    } catch {}
    return "native";
  }
  try {
    return process.argv[0] || "unknown";
  } catch {
    return "unknown";
  }
}
function be() {
  try {
    if (rg()) return process.execPath || "unknown";
    return process.argv[1] || "unknown";
  } catch {
    return "unknown";
  }
}
function N(e, n) {
  let a = E() === "windows";
  if (!(a ? /^[A-Za-z]:\\(?:[\w.+@\\-]| (?! ))*$/ : /^\/(?:[\w.+@/-]| (?! ))*$/).test(e))
    return `The path above has characters that a terminal or shell may change, so no command is given. Delete ${n}.`;
  return a ? `Run: rmdir "${e}" /s /q` : `Run: rm -rf '${e}'`;
}
async function we() {
  let e = re(),
    n = [];
  if (await SIt()) n.push({ type: "npm-local", path: pe(de(Oxs())) });
  let a = ["@anthropic-ai/claude-code"];
  if (
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.PACKAGE_URL &&
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.PACKAGE_URL !== "@anthropic-ai/claude-code"
  )
    a.push(
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.PACKAGE_URL,
    );
  let r = await At("npm", ["-g", "config", "get", "prefix"], { cwd: kJe(fe(), v()) });
  if (r.code === 0 && r.stdout) {
    let o = r.stdout.trim(),
      i = E() === "windows",
      u = i ? h(o, "claude") : h(o, "bin", "claude"),
      g = !1;
    try {
      await e.stat(u), (g = !0);
    } catch {}
    if (g) {
      let x = !1;
      try {
        if ((await B(u)).includes("/Caskroom/")) x = WAr();
      } catch {}
      if (!x) {
        let p = !1;
        for (let P of a) {
          let w = i ? h(o, "node_modules", P) : h(o, "lib", "node_modules", P);
          try {
            await e.stat(w), (p = !0);
            break;
          } catch {}
        }
        if (p) n.push({ type: "npm-global", path: u });
      }
    } else
      for (let x of a) {
        let p = i ? h(o, "node_modules", x) : h(o, "lib", "node_modules", x);
        try {
          await e.stat(p), n.push({ type: "npm-global-orphan", path: p });
        } catch {}
      }
  }
  let l = h(v(), ".local", "bin", "claude");
  try {
    await e.stat(l), n.push({ type: "native", path: l });
  } catch {}
  if (_e().installMethod === "native") {
    let o = h(v(), ".local", "share", "claude");
    try {
      if ((await e.stat(o), !n.some((i) => i.type === "native")))
        n.push({ type: "native", path: o });
    } catch {}
  }
  return n;
}
function ye(e, n) {
  let a = E() === "windows",
    r = n;
  if (a) r = n.split(A.sep).join(k.sep).toLowerCase();
  return e.some((l) => {
    let c = l;
    if (a) c = l.split(A.sep).join(k.sep).toLowerCase();
    let o = c.replace(/\/+$/, ""),
      i = l.replace(/[/\\]+$/, "");
    return o === r || i === "~/.local/bin" || i === "$HOME/.local/bin";
  });
}
async function xe(e) {
  let n = [],
    a = tYo();
  if (a)
    n.push({
      issue: `otelHeadersHelper is configured but its last invocation failed: ${wU(a, Pis)}`,
      fix: "Run the configured helper manually and confirm it prints a JSON object of string header values. If the value is a file path, confirm the file exists and is executable.",
    });
  let r = _e();
  if (e === "development") return n;
  if (e === "native") {
    let o = (s.PATH || "").split(ue),
      i = v(),
      u = h(i, ".local", "bin"),
      g = h(ove(), "claude");
    if (!(await f7n(g)) && !(await V8t(g).catch(() => !1)))
      n.push({
        issue: `${g} was not created by the native installer (it is not a symlink into the versions/ directory), so auto-update leaves it untouched.`,
        fix: `If you put a launcher wrapper there on purpose, this is expected \u2014 new versions still install under $XDG_DATA_HOME/claude/versions, your launcher decides what runs, and automatic version cleanup is disabled on this machine (the installer cannot tell which version your launcher needs, so it keeps them all). To let Claude Code manage the launcher again, remove ${g} and run \`claude update\`.`,
      });
    if (!ye(o, u))
      if (E() === "windows") {
        let p = u.split(k.sep).join(A.sep);
        n.push({
          issue: `Native installation exists but ${p} is not in your PATH`,
          fix: "Add it by opening: System Properties \u2192 Environment Variables \u2192 Edit User PATH \u2192 New \u2192 Add the path above. Then restart your terminal.",
        });
      } else {
        let p = qAr(),
          w = R6t()[p],
          R = w ? w.replace(v(), "~") : "your shell config file";
        n.push({
          issue: "Native installation exists but ~/.local/bin is not in your PATH",
          fix: `Run: echo 'export PATH="$HOME/.local/bin:$PATH"' >> ${R} then open a new terminal or run: source ${R}`,
        });
      }
  }
  if (!Le(process.env.DISABLE_INSTALLATION_CHECKS)) {
    if (e === "npm-local" && r.installMethod !== "local")
      n.push({
        issue: `Running from local installation but config install method is '${r.installMethod ?? "not set"}'`,
        fix: "Consider using native installation: `claude install`",
      });
    if (e === "native" && r.installMethod !== "native")
      n.push({
        issue: `Running native installation but config install method is '${r.installMethod ?? "not set"}'`,
        fix: "Run `claude install` to update configuration",
      });
  }
  if (e === "npm-global" && (await SIt()))
    n.push({
      issue: "Local installation exists but not being used",
      fix: "Consider using native installation: `claude install`",
    });
  let l = await Gzi(),
    c = await NAl();
  if (e === "npm-local") {
    if (!(await Ap("claude")) && !c)
      if (l)
        n.push({
          issue: "Local installation not accessible",
          fix: `Alias exists but points to invalid target: ${l}. Update alias: alias claude="~/.claude/local/claude"`,
        });
      else
        n.push({
          issue: "Local installation not accessible",
          fix: 'Create alias: alias claude="~/.claude/local/claude"',
        });
  }
  return n;
}
async function Pe() {
  return null;
}
function ve() {
  if (!Me.isSandboxingEnabled()) return [];
  if (Me.canMaskCredentialWarningFire()) Me.checkDependencies();
  let e = Me.getMaskCredentialWarning();
  if (!e) return [];
  return e.split(" \xB7 ").map((n) => {
    if (n.includes("have an empty injectHosts"))
      return {
        issue: n.replace(/\.\s*If the adapter forced this.*$/, ""),
        fix: "If the adapter forced this (a filesystem.allowRead entry re-opened a denied credential path), remove the conflicting allowRead entry or the deny; if a parent/managed settings tier supplied this mask, sentinel-only is its intended posture (that channel cannot grant injection, so an injectHosts set there is stripped on load) and the entry can only be removed in the parent settings; otherwise set injectHosts or remove the entry",
      };
    if (n.includes("degrade to deny on macOS"))
      return {
        issue: n.replace(/\.\s*Note that switching them.*$/, ""),
        fix: "Set sandbox.filesystem.disabled: false in user or managed settings (overrides the policy from Anthropic's feature flags; ignored if managed settings pin the filesystem layer), or remove the mask entries \u2014 a deny provides no protection while the relaxed filesystem policy is active",
      };
    return {
      issue: n.replace(/\s*Enable sandbox\.network\.tlsTerminate.*$/, ""),
      fix: Dte()
        ? "Set sandbox.enabled: true plus sandbox.network.tlsTerminate, or remove the mask entries \u2014 TLS termination is never enabled in scrub-only mode"
        : Me.getWindowsSandboxBackend() === "mxc"
          ? 'The MXC backend does not support sandbox.network.tlsTerminate yet. Remove the mask entries, or set sandbox.windows.backend to "sandboxuser", run claude sandbox install, and enable it'
          : "Enable sandbox.network.tlsTerminate (or remove the mask entries)",
    };
  });
}
function ke() {
  let e = [],
    n = Me.getLinuxGlobPatternWarnings();
  if (n.length > 0) {
    let a = Fht(n);
    e.push({
      issue: "Glob patterns in sandbox settings are not fully supported on Linux and WSL",
      fix: `Found ${n.length} pattern(s): ${a}. Glob patterns in Edit/Read rules and in sandbox.filesystem.denyWrite may be ignored by the sandbox. To block writes from sandboxed commands, add the exact paths to denyWrite.`,
    });
  }
  return e;
}
async function Ae() {
  let e = E();
  if (e !== "linux" && e !== "wsl") return [];
  if (!Me.isSandboxingEnabled()) return [];
  let n = Me.getConfig();
  if (n === void 0 || n.filesystem.disabled) return [];
  let { denyWithinAllow: a } = Me.getFsWriteConfig(),
    r = await Promise.all(
      a.map(async (c) => {
        try {
          let o = await ce(c);
          return o.isFile() && o.size === 0 && (o.mode & 146) === 0 && o.nlink === 1;
        } catch {
          return !1;
        }
      }),
    ),
    l = new Set(a.filter((c, o) => r[o]));
  if (l.size === 0) return [];
  return [
    {
      issue: `Sandbox mask files left behind at write-deny paths: ${Fht([...l])}`,
      fix: 'A session leaves one where it was killed, or where it exited while a sandboxed command was still running. Remove each with `rm <path>` while no other Claude Code session is running in that project \u2014 a 0-byte read-only file where a settings file belongs makes "Yes, and don\'t ask again" fail to save, and the sandbox binds it read-only again on every start',
    },
  ];
}
function Ce() {
  let e = Me.getUnbracketedIpv6DomainWarnings();
  if (e.length === 0) return [];
  return [
    {
      issue: "Sandbox network domain entries have unreliable spellings",
      fix: `Found: ${Fht(e)}. IPv6 literals must be bracketed, with any port 1-65535 and no leading zeros ("[::1]", "[::1]:443"); non-IPv6 entries must not contain wildcards in brackets, extra colons, "@", or path/query characters, and must use their canonical spelling (lowercase, no trailing dot, punycode). Until fixed, enforcement is conservative: a denied entry denies at least what any parseable reading denies (an entry with no parseable reading denies nothing); an allowed entry never allows more than written and may be removed entirely; bracketed IPv6-glob entries apply to in-process checks only, not the sandbox proxy.`,
    },
  ];
}
function Se() {
  let e = Me.getUnbracketedIpv6InjectHostWarnings();
  if (e.length === 0) return [];
  return [
    {
      issue: "Sandbox credential injectHosts entries can never match their destination",
      fix: `Found: ${Fht(e)}. Credential injection matches the bare, canonically-compressed destination address exactly and ignores ports \u2014 rewrite each entry as that bare form (e.g. "::1", "2001:db8::1"). Bracketed, zone-id, or non-canonical IPv6 spellings never match, so the credential is never injected there.`,
    },
  ];
}
async function Ee() {
  if (!C9() || !Me.isPlatformInEnabledList() || !Me.isSandboxEnabledInSettings()) return [];
  let e = await zAr();
  return e === void 0
    ? []
    : [
        {
          issue:
            "The sandbox is turned on but can't start, because of the Windows Secondary Logon service",
          fix: e,
        },
      ];
}
async function xyn({ probeKeychain: e = !1, storageV5: n } = {}) {
  let a = await yIt(),
    r =
      typeof {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      } < "u" &&
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION
        ? `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}${Qye()}`
        : "unknown",
    l = await ge(),
    c = be(),
    o = await we(),
    i = await xe(a),
    { checkInstall: u } = await import("/$bunfs/root/chunk-wf4q2p1w.js");
  for (let m of await u())
    if (m.type === "error")
      i.push({ issue: m.message, fix: "Run claude install to repair the installation." });
  if ((i.push(...ke()), i.push(...Ce()), Me.isSandboxingEnabled()))
    await Me.checkDependenciesAsync();
  let g = xxs();
  if (g) i.push(g);
  if ((i.push(...Se()), i.push(...ve()), i.push(...(await Ae())), i.push(...(await Ee())), e)) {
    let m = await Pe();
    if (m) i.push(m);
  }
  if (a === "native") {
    let m = o.filter(
      (d) => d.type === "npm-global" || d.type === "npm-global-orphan" || d.type === "npm-local",
    );
    for (let d of m)
      if (d.type === "npm-global") {
        let C = "npm -g uninstall @anthropic-ai/claude-code";
        if (
          {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.PACKAGE_URL &&
          {
            ISSUES_EXPLAINER:
              "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.1.333",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2026-11-30T17:08:29Z",
            GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
            HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
            DD_SOURCEMAP_GROUP: "default",
          }.PACKAGE_URL !== "@anthropic-ai/claude-code"
        )
          C += ` && npm -g uninstall ${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.PACKAGE_URL}`;
        i.push({ issue: `Leftover npm global installation at ${d.path}`, fix: `Run: ${C}` });
      } else if (d.type === "npm-global-orphan")
        i.push({
          issue: `Orphaned npm global package at ${d.path}`,
          fix: N(
            d.path,
            `only the folder ${d.path.split(/node_modules[\\/]/).at(-1)} inside the folder that \`npm root -g\` prints`,
          ),
        });
      else if (d.type === "npm-local")
        i.push({
          issue: `Leftover npm local installation at ${d.path}`,
          fix: N(
            d.path,
            "the folder named local in .claude in your home folder, or in the folder that the CLAUDE_CONFIG_DIR environment variable names if it is set",
          ),
        });
  }
  let p = _e().installMethod || "not set",
    P = null;
  if (a === "npm-global") {
    if (((P = (await UAl()).hasPermissions), !P && !xao()))
      i.push({
        issue: "Can't auto-update: npm global folder isn't writable",
        fix: "Run `claude install` to switch to the native installer (no sudo)\nOr reinstall with a sudo-free npm (e.g. via nvm)\nOr `npm config set prefix ~/.npm-global`, add ~/.npm-global/bin to PATH, then reinstall",
      });
  }
  let w = c8l(),
    R = { working: w.working ?? !0, mode: w.mode, systemPath: w.mode === "system" ? w.path : null },
    z = a === "package-manager" ? await gIt() : void 0,
    V = await Rxs(n);
  return {
    installationType: a,
    version: r,
    installationPath: l,
    invokedBinary: c,
    configInstallMethod: p,
    autoUpdates: (() => {
      let m = $ht(a === "native");
      return m ? `disabled (${bYo(m)})` : "enabled";
    })(),
    hasUpdatePermissions: P,
    lastUpdateResult: V,
    multipleInstallations: o,
    warnings: i,
    packageManager: z,
    ripgrepStatus: R,
  };
}
export { E6t, Rxs, WAr, Ryn, gIt, Bzi, yIt, xyn };
