// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { eHn, gXe, vjt, zXo, VXo, csn, kW, c6 } from "/$bunfs/root/chunk-fpen4vnx.js";
import { XZ, wJe, Uss } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, vm, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { Zn } from "/$bunfs/root/chunk-6w9kfknr.js";
import { F, ke, Oln } from "/$bunfs/root/chunk-j1694q4f.js";
import { t, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { wU } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { At, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { iQr, FLn, ydt, yS, Yoi, O1t, YOe } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Ve, _e, TD, Qd } from "/$bunfs/root/chunk-jcvt2azr.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { Rlo } from "/$bunfs/root/chunk-1qref4py.js";
import { g7n, NO } from "/$bunfs/root/chunk-nmxv13n0.js";
import { r8l } from "/$bunfs/root/chunk-ng8177a5.js";
import { WAn, Sxe, NHt, i8l } from "/$bunfs/root/chunk-7snf7641.js";
import { $I } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { r0 } from "/$bunfs/root/chunk-8xgdh2e3.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var q = Uss.flatMap((e) => [e, `INPUT_${e}`]),
  Ee = [
    "AWS_CONTAINER_AUTHORIZATION_TOKEN",
    "ANTHROPIC_IDENTITY_TOKEN",
    "CLOUDSDK_AUTH_ACCESS_TOKEN",
    "GOOGLE_OAUTH_ACCESS_TOKEN",
    "AZURE_CLIENT_CERTIFICATE_PASSWORD",
    "AZURE_PASSWORD",
    "CLAUDE_CODE_CLIENT_KEY_PASSPHRASE",
    "CLAUDE_CODE_CLIENT_KEY",
    "CLAUDE_CODE_CLIENT_CERT",
    "HTTPS_PROXY",
    "HTTP_PROXY",
    "ALL_PROXY",
    "https_proxy",
    "http_proxy",
    "all_proxy",
    "CARGO_REGISTRY_TOKEN",
    "NPM_TOKEN",
    "CODEARTIFACT_AUTH_TOKEN",
    "PIP_INDEX_URL",
    "PIP_EXTRA_INDEX_URL",
    "UV_INDEX_URL",
    "UV_EXTRA_INDEX_URL",
    "UV_DEFAULT_INDEX",
    "UV_INDEX",
    "GOPROXY",
    "GOAUTH",
    "PYPI_TOKEN",
    "TWINE_PASSWORD",
  ],
  Ie = new Set([
    "GH_ENTERPRISE_TOKEN",
    "GITHUB_ENTERPRISE_TOKEN",
    "HF_TOKEN",
    "HUGGING_FACE_HUB_TOKEN",
    "HUGGINGFACEHUB_API_TOKEN",
  ]),
  ge = [
    ...gXe.filter((e) => !Ie.has(e.replace(/^INPUT_/, ""))),
    ...Ee.flatMap((e) => [e, `INPUT_${e}`]),
  ];
function K(e) {
  let n = e.replace(/^INPUT_/, "");
  return (
    O1t(e) ||
    /^GIT_CONFIG_(?:PARAMETERS|(?:KEY|VALUE)_\d+)$/.test(n) ||
    /^CARGO_REGISTRIES_[A-Z0-9_]+_TOKEN$/.test(n) ||
    csn(n) ||
    VXo.test(n)
  );
}
function z(e) {
  try {
    if (e.normalize("NFKC").includes("*") || /%2a/i.test(e)) return !0;
    return e.includes("%") && decodeURIComponent(e).normalize("NFKC").includes("*");
  } catch (n) {
    return !(n instanceof URIError);
  }
}
var we = new Set(),
  Se = new Set(q.map((e) => e.toUpperCase())),
  he = new Set(ge.map((e) => e.toUpperCase()));
function qre() {
  let e = new Set([...YOe().map((n) => n.toUpperCase()), ...Se]);
  return { plain: e, remoteSink: new Set([...e, ...he]) };
}
function bFl(e, n, o) {
  let r = e.toUpperCase();
  return (o ?? qre()).remoteSink.has(r) || K(r) || H(r, n) || j(e, n);
}
function kFl(e) {
  return Ce.has(e.toUpperCase());
}
var Ce = new Set([...wJe.flatMap((e) => [e, `INPUT_${e}`]), ...q].map((e) => e.toUpperCase())),
  ye = new Set(
    [...XZ.filter((e) => e.endsWith("_BASE_URL")), "CLAUDE_CODE_API_BASE_URL"].flatMap((e) => [
      e,
      `INPUT_${e}`,
    ]),
  );
function H(e, n) {
  return n !== void 0 && ye.has(e) && kW(n);
}
function j(e, n) {
  if (!iQr()) return !1;
  return (n !== void 0 && !vjt(e) && zXo(e, n)) || (eHn().length > 0 && Yoi(e));
}
function V8(e, n, o, { remoteSink: r = !1, blankAsLive: u = !1, blankList: I } = {}) {
  if (typeof e === "string" && !e.includes("${"))
    return { expanded: e, missingVars: [], wildcardVars: [], blankedVars: [] };
  let f = [],
    g = [],
    S = [],
    y = n ?? process.env,
    w = {};
  if (n === void 0) w = Object.fromEntries(FLn());
  let _ = n === void 0 || u,
    P = _ ? (I ?? qre()) : void 0,
    v = P === void 0 ? we : r ? P.remoteSink : P.plain,
    B = e.replace(
      /\$\{([A-Za-z_][A-Za-z0-9_]*(?::-[^}]*)?)\}|\$\{[A-Za-z_][A-Za-z0-9_]*:-[^}]*$/g,
      (L, x) => {
        if (x === void 0) return L;
        let D = x.indexOf(":-"),
          h = D === -1 ? x : x.slice(0, D),
          O = D === -1 ? void 0 : x.slice(D + 2),
          A = yS(w, h),
          N = Object.hasOwn(w, A) ? w[A] : y[h],
          b = h.toUpperCase(),
          J = (v.has(b) || (_ && j(h, N)) || (r && (K(b) || H(b, N)))) && (N !== void 0 || r);
        if (J && N !== void 0) S.push(h);
        let M = J ? "" : N;
        if (typeof M === "string") {
          if (z(M)) g.push(h);
          return M;
        }
        if (O !== void 0) return O;
        let k = o?.[h];
        if (typeof k === "string") {
          if (v.has(b) || (_ && (O1t(b) || j(h, k))) || (r && (K(b) || H(b, k))))
            return (S.push(h), "");
          if (z(k)) g.push(h);
          return k;
        }
        return (f.push(h), L);
      },
    );
  if (r && !n && S.length > 0)
    t(
      `MCP server config references credential variable(s) that are never expanded toward a remote server: ${S.join(", ")} (read as empty)`,
      { level: "warn" },
    );
  return { expanded: B, missingVars: f, wildcardVars: g, blankedVars: S };
}
import { realpath as Ne, statfs as be } from "fs/promises";
import { createConnection as Oe } from "net";
import { basename as le, isAbsolute as ve, join as Le, sep as Ue, resolve as U } from "path";
import { homedir as Pe, platform as Q } from "os";
import { join as C } from "path";
var R = Symbol("ide-not-yet-computed");
class Z {
  supportedVSCodeTerminal = R;
  supportedJetBrainsTerminal = R;
  supportedTerminal = R;
  windowsUserProfile = void 0;
  windowsUserProfileByName = void 0;
  vscodeCommandByParentProcess = void 0;
  hostIPByTarget = new Map();
  runningIDEs = null;
  currentSearch = null;
  jetbrainsPluginInstalled = new Map();
  clear() {
    (this.supportedVSCodeTerminal = R),
      (this.supportedJetBrainsTerminal = R),
      (this.supportedTerminal = R),
      (this.windowsUserProfile = void 0),
      (this.windowsUserProfileByName = void 0),
      (this.vscodeCommandByParentProcess = void 0),
      this.hostIPByTarget.clear(),
      this.jetbrainsPluginInstalled.clear(),
      (this.runningIDEs = null),
      this.currentSearch?.abort(),
      (this.currentSearch = null);
  }
}
var Te = new W(() => new Z());
function T() {
  return Te.of(F().host);
}
var De = "claude-code-jetbrains-plugin",
  ee = {
    pycharm: ["PyCharm"],
    intellij: ["IntelliJIdea", "IdeaIC"],
    webstorm: ["WebStorm"],
    phpstorm: ["PhpStorm"],
    rubymine: ["RubyMine"],
    clion: ["CLion"],
    goland: ["GoLand"],
    rider: ["Rider"],
    datagrip: ["DataGrip"],
    appcode: ["AppCode"],
    dataspell: ["DataSpell"],
    aqua: ["Aqua"],
    gateway: ["Gateway"],
    fleet: ["Fleet"],
    androidstudio: ["AndroidStudio"],
  };
function Re(e) {
  let n = Pe(),
    o = [],
    r = ee[e.toLowerCase()];
  if (!r) return o;
  let u = s.APPDATA || C(n, "AppData", "Roaming"),
    I = s.LOCALAPPDATA || C(n, "AppData", "Local");
  switch (Q()) {
    case "darwin":
      if (
        (o.push(
          C(n, "Library", "Application Support", "JetBrains"),
          C(n, "Library", "Application Support"),
        ),
        e.toLowerCase() === "androidstudio")
      )
        o.push(C(n, "Library", "Application Support", "Google"));
      break;
    case "win32":
      if ((o.push(C(u, "JetBrains"), C(I, "JetBrains"), C(u)), e.toLowerCase() === "androidstudio"))
        o.push(C(I, "Google"));
      break;
    case "linux":
      o.push(C(n, ".config", "JetBrains"), C(n, ".local", "share", "JetBrains"));
      for (let f of r) o.push(C(n, "." + f));
      if (e.toLowerCase() === "androidstudio") o.push(C(n, ".config", "Google"));
      break;
    default:
      break;
  }
  return o;
}
async function xe(e) {
  let n = [],
    o = re(),
    r = Re(e),
    u = ee[e.toLowerCase()];
  if (!u) return n;
  let I = u.map((f) => new RegExp("^" + f));
  for (let f of r)
    try {
      let g = await o.readdir(f);
      for (let S of I)
        for (let y of g) {
          if (!S.test(y.name)) continue;
          if (!y.isDirectory() && !y.isSymbolicLink()) continue;
          let w = C(f, y.name);
          if (Q() === "linux") {
            n.push(w);
            continue;
          }
          let _ = C(w, "plugins");
          try {
            await o.stat(_), n.push(_);
          } catch {}
        }
    } catch {
      continue;
    }
  return n.filter((f, g) => n.indexOf(f) === g);
}
async function Ae(e) {
  let n = await xe(e);
  for (let o of n) {
    let r = C(o, De);
    try {
      return (await re().stat(r), !0);
    } catch {}
  }
  return !1;
}
async function ne(e) {
  let n = T().jetbrainsPluginInstalled,
    o = n.get(e);
  if (o) return o;
  let r = Ae(e);
  return (n.set(e, r), r);
}
function ce(e) {
  try {
    return (process.kill(e, 0), !0);
  } catch {
    return !1;
  }
}
function Be() {
  let e = null;
  return () => (e ??= Rlo(process.ppid, 10));
}
function V(e) {
  if (!e) return !1;
  let n = g7n[e];
  return n && n.ideKind === "vscode";
}
function D5e(e) {
  if (!e) return !1;
  let n = g7n[e];
  return n && n.ideKind === "jetbrains";
}
function yWe() {
  let e = T();
  if (e.supportedVSCodeTerminal === R) e.supportedVSCodeTerminal = V(s.terminal);
  return e.supportedVSCodeTerminal;
}
function q$s() {
  let e = T();
  if (e.supportedJetBrainsTerminal === R) e.supportedJetBrainsTerminal = D5e(TD.terminal);
  return e.supportedJetBrainsTerminal;
}
function bde() {
  let e = T();
  if (e.supportedTerminal === R)
    e.supportedTerminal = yWe() || q$s() || Boolean(process.env.FORCE_CODE_TERMINAL);
  return e.supportedTerminal;
}
function Y$s() {
  if (!bde()) return null;
  return s.terminal;
}
function vYt(e = !1) {
  if (s.CLAUDE_CODE_AUTO_CONNECT_IDE === !1) return !1;
  if (Zn()) return e;
  return Boolean(
    _e().autoConnectIde ||
      e ||
      bde() ||
      s.CLAUDE_CODE_SSE_PORT !== void 0 ||
      s.CLAUDE_CODE_AUTO_CONNECT_IDE === !0,
  );
}
async function X$s() {
  try {
    let e = await We();
    return (
      await Promise.all(
        e.map(async (o) => {
          try {
            let u = (await re().readdir(o)).filter((f) => f.name.endsWith(".lock"));
            return (
              await Promise.all(
                u.map(async (f) => {
                  let g = Le(o, f.name);
                  try {
                    let S = await re().stat(g);
                    return { path: g, mtime: S.mtime };
                  } catch {
                    return null;
                  }
                }),
              )
            ).filter((f) => f !== null);
          } catch (r) {
            if (!_n(r)) i(r);
            return [];
          }
        }),
      )
    )
      .flat()
      .sort((o, r) => r.mtime.getTime() - o.mtime.getTime())
      .map((o) => o.path);
  } catch (e) {
    return (i(e), []);
  }
}
async function de(e) {
  try {
    let n = await re().readFile(e, { encoding: "utf-8" }),
      o = [],
      r,
      u,
      I = !1,
      f = !1,
      g;
    try {
      let w = te(n);
      if (w.workspaceFolders) o = w.workspaceFolders;
      (r = w.pid),
        (u = w.ideName),
        (I = w.transport === "ws"),
        (f = w.runningInWindows === !0),
        (g = w.authToken);
    } catch (w) {
      o = n
        .split(`
`)
        .map((_) => _.trim());
    }
    let S = e.split(Ue).pop();
    if (!S) return null;
    let y = S.replace(".lock", "");
    return {
      workspaceFolders: o,
      port: parseInt(y),
      pid: r,
      ideName: u,
      useWebSocket: I,
      runningInWindows: f,
      authToken: g,
    };
  } catch (n) {
    return (t(`Failed to read IDE lockfile ${e}: ${d(n)}`, { level: "error" }), null);
  }
}
async function Y(e, n, o = 500) {
  try {
    return new Promise((r) => {
      let u = Oe({ host: e, port: n, timeout: o });
      u.on("connect", () => {
        u.destroy(), r(!0);
      }),
        u.on("error", () => {
          r(!1);
        }),
        u.on("timeout", () => {
          u.destroy(), r(!1);
        });
    });
  } catch (r) {
    return !1;
  }
}
var ue = "/bin/ps",
  oe = 65536,
  Fe = 40864,
  o7i = "/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe";
async function J$s(e) {
  let { stdout: n, code: o } = await At(e, [
    "-NoProfile",
    "-NonInteractive",
    "-Command",
    "$env:USERPROFILE",
  ]);
  if (o === 0 && n.trim()) return n.trim();
  t("Unable to get Windows USERPROFILE via PowerShell");
  return;
}
async function We() {
  let e = await r8l();
  if (E() === "wsl" && !s.USERPROFILE) {
    let r = T(),
      u = await (WAn()
        ? (r.windowsUserProfile ??= J$s(o7i))
        : (r.windowsUserProfileByName ??= J$s("powershell.exe"))),
      I = u ? Sxe(u) : null;
    if (I) e.push(U(I, ".claude", "ide"));
  }
  let n = new Set(),
    o = [];
  for (let r of e) {
    let u = await Ne(r).catch(() => U(r));
    if (n.has(u)) continue;
    n.add(u), o.push(r);
  }
  return o;
}
async function Me() {
  try {
    let e = await X$s();
    for (let n of e) {
      let o = await de(n);
      if (!o) {
        try {
          await re().unlink(n);
        } catch (I) {
          t(`Failed to delete unreadable IDE lockfile ${n}: ${I}`, { level: "error" });
        }
        continue;
      }
      let r = await me(o.runningInWindows, o.port),
        u = !1;
      if (o.pid) {
        if (!ce(o.pid)) {
          if (E() !== "wsl") u = !0;
          else if (!(await Y(r, o.port))) u = !0;
        }
      } else if (!(await Y(r, o.port))) u = !0;
      if (u)
        try {
          await re().unlink(n);
        } catch (I) {
          t(`Failed to remove stale IDE lockfile ${n}: ${d(I)}`, { level: "error" });
        }
    }
  } catch (e) {
    i(e);
  }
}
async function $e(e, n) {
  try {
    let { installedVersion: o, previouslyInstalled: r } = await Ge(e);
    if (
      (l("tengu_ext_installed", { ide_type: p(e), installed_version: o == null ? void 0 : Qd(o) }),
      c("ide_extension_install"),
      !_e().diffTool)
    )
      await Ve((I) => ({ ...I, diffTool: "auto" }), n);
    return { installed: !0, error: null, installedVersion: o, ideType: e, previouslyInstalled: r };
  } catch (o) {
    l("tengu_ext_install_error", { ide_type: p(e), error_code: vm(o) }),
      m("ide_extension_install", "ide_extension_install_failed");
    let r = o instanceof Error ? o.message : String(o);
    return (
      t(`IDE extension install failed: ${r}`, { level: "error" }),
      { installed: !1, error: r, installedVersion: null, ideType: e }
    );
  }
}
async function Q$s() {
  let e = T();
  if (e.currentSearch) e.currentSearch.abort();
  e.currentSearch = xo();
  let n = e.currentSearch.signal;
  await Me();
  let o = Date.now(),
    r = new Set(),
    u = new NHt(s.WSL_DISTRO_NAME);
  while (Date.now() - o < 30000 && !n.aborted) {
    if (Oln()) {
      await G(1000, n);
      continue;
    }
    let I = await Z$s(!1, r, u);
    if (n.aborted) return null;
    let f = I.filter((g) => g.workspaceContainsCwd);
    if (f.length === 1 && f[0] !== void 0) return (c("ide_detect", { found: !0 }), f[0]);
    await G(1000, n);
  }
  if (!n.aborted) c("ide_detect", { found: !1 });
  return null;
}
function fHo() {
  let e = T();
  if (e.currentSearch) e.currentSearch.abort(), (e.currentSearch = null);
}
function ie(e, n) {
  if ($I(e, n, !1)) return "contains-cwd";
  if ($I(n, e, !1)) return "inside-cwd";
  return "unrelated";
}
function Abn(e) {
  return e.replace(/^[a-zA-Z]:/, (n) => n.toUpperCase());
}
async function Z$s(e, n = new Set(), o = new NHt(s.WSL_DISTRO_NAME)) {
  let r = [];
  try {
    let u = s.CLAUDE_CODE_SSE_PORT ?? null,
      I = Abn(ke().normalize("NFC")),
      f = await X$s(),
      g = await Promise.all(f.map(de)),
      S = Be(),
      y = E() !== "wsl" && bde(),
      w = !e && u ? g.filter((_) => _?.port === u) : [];
    for (let _ of w.length === 1 ? w : g) {
      if (!_) continue;
      let P = "unrelated";
      if (s.CLAUDE_CODE_IDE_SKIP_VALID_CHECK) P = "contains-cwd";
      else if (_.port === u) P = "contains-cwd";
      else
        for (let D of _.workspaceFolders) {
          if (!D) continue;
          let h = D;
          if (E() === "wsl" && _.runningInWindows && s.WSL_DISTRO_NAME) {
            if (!i8l(D, s.WSL_DISTRO_NAME)) continue;
            let N = U(h).normalize("NFC");
            if (ie(I, N) === "contains-cwd") {
              P = "contains-cwd";
              break;
            }
            h = await o.toLocalPath(D);
          }
          let O = Abn(U(h).normalize("NFC")),
            A = ie(I, O);
          if (A === "contains-cwd") {
            P = A;
            break;
          }
          if (A === "inside-cwd" && ve(h)) P = A;
        }
      let v = P !== "unrelated";
      if (!v && !e) continue;
      if (y) {
        if (!(u !== null && _.port === u)) {
          if (!_.pid || !ce(_.pid)) continue;
          if (process.ppid !== _.pid) {
            if (n.has(_.pid)) continue;
            let { ancestors: h, readFailed: O, truncated: A } = await S();
            if (!h.includes(_.pid)) {
              if (!O && !A && E() !== "windows") n.add(_.pid);
              continue;
            }
          }
        }
      }
      let B = _.ideName ? fe(_.ideName) : bde() ? NO(TD.terminal) : "IDE",
        L = await me(_.runningInWindows, _.port),
        x;
      if (_.useWebSocket) x = `ws://${L}:${_.port}`;
      else x = `http://${L}:${_.port}/sse`;
      r.push({
        url: x,
        name: B,
        workspaceFolders: _.workspaceFolders,
        port: _.port,
        isValid: v,
        workspaceContainsCwd: P === "contains-cwd",
        authToken: _.authToken,
        ideRunningInWindows: _.runningInWindows,
      });
    }
  } catch (u) {
    i(u), a("ide_detect", "ide_detect_failed");
  }
  return r;
}
async function vFl(e) {
  await e.notification({ method: "ide_connected", params: { pid: process.pid } });
}
function Cbn(e) {
  return e.some((n) => n.type === "connected" && n.name === "ide");
}
var pe = "anthropic.claude-code";
async function Ke(e) {
  if (V(e)) {
    let n = await eUs(e);
    if (n)
      try {
        if ((await dt(n, ["--list-extensions"], { env: X(), extendEnv: !1 })).stdout?.includes(pe))
          return !0;
      } catch {}
  } else if (D5e(e)) return await ne(e);
  return !1;
}
async function Ge(e) {
  if (V(e)) {
    let n = await eUs(e);
    if (n) {
      let o = await Ye(n),
        r = o !== null;
      if (!o || r0(o, se())) {
        await G(500);
        let u = await dt(n, ["--force", "--install-extension", "anthropic.claude-code"], {
          env: X(),
          extendEnv: !1,
        });
        if (u.code !== 0) throw Object.assign(Error(He(n, u)), { code: `EXIT_${u.code}` });
        o = se();
      }
      return { installedVersion: o, previouslyInstalled: r };
    }
  }
  return { installedVersion: null, previouslyInstalled: !1 };
}
function He(e, n) {
  let o = le(e),
    r =
      n.error && n.error !== String(n.code)
        ? n.error
        : n.exitCode === void 0
          ? `The ${o} command couldn't be run or didn't finish`
          : `The ${o} command exited with status ${n.exitCode}`,
    u = wU(n.stderr, je).trim();
  return u && !r.includes(u)
    ? `${r}
${u}`
    : r;
}
var je = 500;
function X() {
  let e = ydt();
  if (E() === "linux") return { ...e, DISPLAY: "", WAYLAND_DISPLAY: "" };
  return e;
}
function se() {
  return {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://code.claude.com/docs/en/overview",
    VERSION: "2.1.333",
    FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
    BUILD_TIME: "2026-11-30T17:08:29Z",
    GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
    HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
    DD_SOURCEMAP_GROUP: "default",
  }.VERSION;
}
async function Ye(e) {
  let { stdout: n } = await At(e, ["--list-extensions", "--show-versions"], {
      env: X(),
      extendEnv: !1,
    }),
    o =
      n?.split(`
`) || [];
  for (let r of o) {
    let [u, I] = r.split("@");
    if (u === pe && I) return I;
  }
  return null;
}
async function Xe() {
  try {
    if (E() !== "macos") return null;
    let n = process.ppid,
      o = WAn() ? ue : "ps";
    for (let r = 0; r < 10; r++) {
      if (!n || n === 0 || n === 1) break;
      let u = (await At(o, ["-o", "command=", "-p", String(n)])).stdout.trim();
      if (u) {
        let f = {
            "Visual Studio Code.app": "code",
            "Cursor.app": "cursor",
            "Windsurf.app": "windsurf",
            "Devin.app": "devin",
            "Visual Studio Code - Insiders.app": "code",
            "VSCodium.app": "codium",
          },
          g = "/Contents/MacOS/";
        for (let [S, y] of Object.entries(f)) {
          let w = u.indexOf(S + "/Contents/MacOS/");
          if (w !== -1) {
            let _ = w + S.length;
            return u.substring(0, _) + "/Contents/Resources/app/bin/" + y;
          }
        }
      }
      let I = (await At(o, ["-o", "ppid=", "-p", String(n)])).stdout.trim();
      if (!I) break;
      n = parseInt(I);
    }
    return null;
  } catch {
    return null;
  }
}
var Je = { vscode: ["code", "codium"], cursor: ["cursor"], windsurf: ["windsurf", "devin"] };
function EFl(e) {
  let n = e.toLowerCase();
  if (n.includes("windsurf") || n.includes("devin")) return "windsurf";
  if (n.includes("cursor")) return "cursor";
  if (
    !n.includes("insiders") &&
    (n.includes("vscode") ||
      n.includes("vs code") ||
      n.includes("visual studio code") ||
      n.includes("vscodium") ||
      n.includes("code - oss"))
  )
    return "vscode";
  return null;
}
function fe(e) {
  return e.replace(/windsurf/gi, "Devin Desktop");
}
async function eUs(e, n) {
  let o = Je[e];
  if (!o) return null;
  if (e === "vscode" && n) o = n.toLowerCase().includes("vscodium") ? ["codium"] : ["code"];
  let r = T();
  r.vscodeCommandByParentProcess ??= Xe();
  let u = await r.vscodeCommandByParentProcess;
  if (u && o.includes(le(u)))
    try {
      return (await re().stat(u), u);
    } catch {}
  let I = E() === "windows" ? ".cmd" : "";
  return o[0] + I;
}
async function TFl() {
  return (await At("cursor", ["--version"])).code === 0;
}
async function AFl() {
  if ((await At("windsurf", ["--version"])).code === 0) return !0;
  return (await At("devin-desktop", ["--version"])).code === 0;
}
async function CFl() {
  let e = await At("code", ["--help"]);
  return e.code === 0 && Boolean(e.stdout?.includes("Visual Studio Code"));
}
async function ae(e) {
  if (!WAn())
    return (await c6(`ps aux | grep -E "${e}" | grep -v grep`, { reject: !1 })).stdout ?? "";
  let n;
  if (E() === "macos")
    n = (await At(ue, ["aux"])).stdout.split(`
`);
  else {
    let r = re(),
      u = (await r.readdir("/proc")).filter(({ name: f }) => /^\d+$/.test(f)),
      I = await be("/proc").then(
        ({ type: f }) => f === Fe,
        () => !1,
      );
    n = [];
    for (let { name: f } of u) {
      let g = `/proc/${f}/cmdline`,
        S = await (I
          ? Bun.file(g)
              .slice(0, oe)
              .arrayBuffer()
              .then((y) => Buffer.from(y))
          : r.readFileBytes(g, oe)
        ).catch(() => "");
      n.push(S.toString());
    }
  }
  let o = new RegExp(e);
  return n
    .map((r) => r.replaceAll("\x00", " "))
    .filter((r) => o.test(r) && !r.includes("grep"))
    .join(`
`);
}
async function ze() {
  let e = [];
  try {
    let n = E();
    if (n === "macos") {
      let o = await ae(
        "Visual Studio Code|Code Helper|Cursor Helper|Windsurf Helper|Devin Helper|Devin.app|IntelliJ IDEA|PyCharm|WebStorm|PhpStorm|RubyMine|CLion|GoLand|Rider|DataGrip|AppCode|DataSpell|Aqua|Gateway|Fleet|Android Studio",
      );
      for (let [r, u] of Object.entries(g7n))
        for (let I of u.processKeywordsMac)
          if (o.includes(I)) {
            e.push(r);
            break;
          }
    } else if (n === "windows") {
      let u = (
        (
          await c6(
            'tasklist | findstr /I "Code.exe Cursor.exe Windsurf.exe Devin.exe idea64.exe pycharm64.exe webstorm64.exe phpstorm64.exe rubymine64.exe clion64.exe goland64.exe rider64.exe datagrip64.exe appcode.exe dataspell64.exe aqua64.exe gateway64.exe fleet.exe studio64.exe"',
            { reject: !1 },
          )
        ).stdout ?? ""
      ).toLowerCase();
      for (let [I, f] of Object.entries(g7n))
        for (let g of f.processKeywordsWindows)
          if (u.includes(g.toLowerCase())) {
            e.push(I);
            break;
          }
    } else if (n === "linux") {
      let r = (
        await ae(
          "code|cursor|windsurf|devin-desktop|idea|pycharm|webstorm|phpstorm|rubymine|clion|goland|rider|datagrip|dataspell|aqua|gateway|fleet|android-studio",
        )
      ).toLowerCase();
      for (let [u, I] of Object.entries(g7n))
        for (let f of I.processKeywordsLinux)
          if (r.includes(f)) {
            if (u !== "vscode") {
              e.push(u);
              break;
            } else if (!r.includes("cursor") && !r.includes("appcode")) {
              e.push(u);
              break;
            }
          }
    }
  } catch (n) {
    t(`IDE process detection failed: ${n}`, { level: "error" });
  }
  return e;
}
async function r7i() {
  let e = await ze();
  return ((T().runningIDEs = e), e);
}
async function RFl() {
  let e = T().runningIDEs;
  if (e === null) return r7i();
  return e;
}
function gLr(e) {
  let n = e.find((o) => o.type === "connected" && o.name === "ide");
  return s7i(n);
}
function Lnt(e) {
  let n = e.find((u) => u.name === "ide");
  if (!n) return { status: null, ideName: null };
  let o = n.config,
    r = o.type === "sse-ide" || o.type === "ws-ide" ? o.ideName : null;
  if (n.type === "connected") return { status: "connected", ideName: r };
  if (n.type === "pending") return { status: "pending", ideName: r };
  return { status: "disconnected", ideName: r };
}
function s7i(e) {
  let n = e?.config;
  return n?.type === "sse-ide" || n?.type === "ws-ide"
    ? fe(n.ideName)
    : bde()
      ? NO(TD.terminal)
      : null;
}
async function tUs(e, n, o) {
  return import.meta
    .require("/$bunfs/root/chunk-zmj0s8bc.js")
    .mcpClientModule()
    .callIdeRpc(e, n, o);
}
async function xFl(e) {
  try {
    await tUs("closeAllDiffTabs", {}, e);
  } catch (n) {}
}
var EYt = "https://code.claude.com/docs/en/vs-code#install-the-extension";
function nUs() {
  if (s.CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL) return "CLAUDE_CODE_IDE_SKIP_AUTO_INSTALL is set";
  if (!(_e().autoInstallIdeExtension ?? !0)) return "the autoInstallIdeExtension setting is off";
  return null;
}
async function i7i(e, n, o, r, u, I) {
  if ((Q$s().then(e), nUs() === null)) {
    let f = n ?? Y$s();
    if (f) {
      if (n && V(f))
        return $e(f, I)
          .catch((g) => ({
            installed: !1,
            error: g.message || "Installation failed",
            installedVersion: null,
            ideType: f,
          }))
          .then((g) => {
            if ((r(g), g?.installed && !u?.aborted)) Q$s().then(e);
            if (g?.installed === !0 && !g.previouslyInstalled && !oUs()) o(g);
            return g;
          });
      else if (D5e(f))
        Ke(f).then(async (g) => {
          if (g && !oUs()) o(null);
        });
    }
  }
  return null;
}
function me(e, n) {
  let o = T().hostIPByTarget,
    r = `${e}:${n}${WAn() ? "" : ":by-name"}`,
    u = o.get(r);
  if (!u) (u = Ze(e, n)), o.set(r, u);
  return u;
}
function qe(e) {
  let n = e.match(/^\S+\s+00000000\s+(?!00000000)([0-9A-F]{8})(?:\s+\S+){4}\s+00000000\s/im)?.[1];
  return n && [...Buffer.from(n, "hex")].reverse().join(".");
}
async function Ze(e, n) {
  if (s.CLAUDE_CODE_IDE_HOST_OVERRIDE) return s.CLAUDE_CODE_IDE_HOST_OVERRIDE;
  if (E() !== "wsl" || !e) return "127.0.0.1";
  try {
    let o;
    if (WAn()) o = qe(await re().readFile("/proc/net/route", { encoding: "utf8" }));
    else {
      let r = await c6("ip route show | grep -i default", { reject: !1 });
      if (r.exitCode === 0 && r.stdout) o = r.stdout.match(/default via (\d+\.\d+\.\d+\.\d+)/)?.[1];
    }
    if (o !== void 0 && (await Y(o, n))) return o;
  } catch (o) {}
  return "127.0.0.1";
}
function oUs() {
  let e = _e(),
    n = TD.terminal || "unknown";
  return e.hasIdeOnboardingBeenShown?.[n] === !0;
}
export {
  qre,
  bFl,
  kFl,
  V8,
  D5e,
  yWe,
  q$s,
  bde,
  Y$s,
  vYt,
  X$s,
  o7i,
  J$s,
  Q$s,
  fHo,
  Abn,
  Z$s,
  vFl,
  Cbn,
  EFl,
  eUs,
  TFl,
  AFl,
  CFl,
  r7i,
  RFl,
  gLr,
  Lnt,
  s7i,
  tUs,
  xFl,
  EYt,
  nUs,
  i7i,
  oUs,
};
