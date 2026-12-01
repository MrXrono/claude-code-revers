// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Ap, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { At, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { OG, u8l, f8l } from "/$bunfs/root/chunk-1e2y0v42.js";
import { Ikt } from "/$bunfs/root/chunk-anqxe50r.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
import { readdir as x, stat as v } from "fs/promises";
import { homedir as b, platform as _, userInfo as P } from "os";
import { join as u } from "path";
var kN = `mcp__${Ta}__`,
  vte = "ClaudeInChromeDomain",
  l = {
    chrome: {
      name: "Google Chrome",
      macos: {
        appName: "Google Chrome",
        nativeMessagingPath: [
          "Library",
          "Application Support",
          "Google",
          "Chrome",
          "NativeMessagingHosts",
        ],
      },
      linux: {
        binaries: ["google-chrome", "google-chrome-stable"],
        nativeMessagingPath: [".config", "google-chrome", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["Google", "Chrome", "User Data"],
        registryKey: "HKCU\\Software\\Google\\Chrome\\NativeMessagingHosts",
        appPathsExe: "chrome.exe",
      },
    },
    brave: {
      name: "Brave",
      macos: {
        appName: "Brave Browser",
        nativeMessagingPath: [
          "Library",
          "Application Support",
          "BraveSoftware",
          "Brave-Browser",
          "NativeMessagingHosts",
        ],
      },
      linux: {
        binaries: ["brave-browser", "brave"],
        nativeMessagingPath: [".config", "BraveSoftware", "Brave-Browser", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["BraveSoftware", "Brave-Browser", "User Data"],
        registryKey: "HKCU\\Software\\BraveSoftware\\Brave-Browser\\NativeMessagingHosts",
        appPathsExe: "brave.exe",
      },
    },
    arc: {
      name: "Arc",
      macos: {
        appName: "Arc",
        nativeMessagingPath: [
          "Library",
          "Application Support",
          "Arc",
          "User Data",
          "NativeMessagingHosts",
        ],
      },
      linux: { binaries: [], nativeMessagingPath: [] },
      windows: {
        dataPath: ["Arc", "User Data"],
        registryKey: "HKCU\\Software\\ArcBrowser\\Arc\\NativeMessagingHosts",
      },
    },
    chromium: {
      name: "Chromium",
      macos: {
        appName: "Chromium",
        nativeMessagingPath: ["Library", "Application Support", "Chromium", "NativeMessagingHosts"],
      },
      linux: {
        binaries: ["chromium", "chromium-browser"],
        nativeMessagingPath: [".config", "chromium", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["Chromium", "User Data"],
        registryKey: "HKCU\\Software\\Chromium\\NativeMessagingHosts",
      },
    },
    edge: {
      name: "Microsoft Edge",
      macos: {
        appName: "Microsoft Edge",
        nativeMessagingPath: [
          "Library",
          "Application Support",
          "Microsoft Edge",
          "NativeMessagingHosts",
        ],
      },
      linux: {
        binaries: ["microsoft-edge", "microsoft-edge-stable"],
        nativeMessagingPath: [".config", "microsoft-edge", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["Microsoft", "Edge", "User Data"],
        registryKey: "HKCU\\Software\\Microsoft\\Edge\\NativeMessagingHosts",
        appPathsExe: "msedge.exe",
      },
    },
    vivaldi: {
      name: "Vivaldi",
      macos: {
        appName: "Vivaldi",
        nativeMessagingPath: ["Library", "Application Support", "Vivaldi", "NativeMessagingHosts"],
      },
      linux: {
        binaries: ["vivaldi", "vivaldi-stable"],
        nativeMessagingPath: [".config", "vivaldi", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["Vivaldi", "User Data"],
        registryKey: "HKCU\\Software\\Vivaldi\\NativeMessagingHosts",
        appPathsExe: "vivaldi.exe",
      },
    },
    opera: {
      name: "Opera",
      macos: {
        appName: "Opera",
        nativeMessagingPath: [
          "Library",
          "Application Support",
          "com.operasoftware.Opera",
          "NativeMessagingHosts",
        ],
      },
      linux: {
        binaries: ["opera"],
        nativeMessagingPath: [".config", "opera", "NativeMessagingHosts"],
      },
      windows: {
        dataPath: ["Opera Software", "Opera Stable"],
        registryKey: "HKCU\\Software\\Opera Software\\Opera Stable\\NativeMessagingHosts",
        useRoaming: !0,
        appPathsExe: "opera.exe",
      },
    },
  },
  f = ["chrome", "brave", "arc", "edge", "chromium", "vivaldi", "opera"];
function Tsa() {
  let e = E(),
    o = b(),
    a = [];
  for (let i of f) {
    let r = l[i];
    switch (e) {
      case "macos":
        if (r.macos.nativeMessagingPath.length > 0)
          a.push({ path: u(o, ...r.macos.nativeMessagingPath) });
        break;
      case "linux":
      case "wsl":
        if (r.linux.nativeMessagingPath.length > 0)
          a.push({ path: u(o, ...r.linux.nativeMessagingPath) });
        break;
      case "windows":
        break;
    }
  }
  return a;
}
function Asa() {
  let e = [];
  for (let o of f) {
    let a = l[o];
    if (a.windows.registryKey) e.push({ browser: o, key: a.windows.registryKey });
  }
  return e;
}
async function mzs() {
  let e = E();
  for (let o of f) {
    let a = l[o];
    switch (e) {
      case "macos": {
        let i = `/Applications/${a.macos.appName}.app`;
        try {
          if ((await v(i)).isDirectory())
            return (t(`[Claude in Chrome] Detected browser: ${a.name}`), o);
        } catch (r) {
          if (!_n(r)) throw r;
        }
        break;
      }
      case "wsl":
      case "linux": {
        for (let i of a.linux.binaries)
          if (await Ap(i).catch(() => null))
            return (t(`[Claude in Chrome] Detected browser: ${a.name}`), o);
        break;
      }
      case "windows": {
        let i = b();
        if (a.windows.dataPath.length > 0) {
          let r = a.windows.useRoaming ? u(i, "AppData", "Roaming") : u(i, "AppData", "Local"),
            g = u(r, ...a.windows.dataPath);
          try {
            if ((await v(g)).isDirectory())
              return (t(`[Claude in Chrome] Detected browser: ${a.name}`), o);
          } catch (n) {
            if (!_n(n)) throw n;
          }
        }
        break;
      }
    }
  }
  return null;
}
var y = 200;
function Csa(e) {
  let o = ta().trackedTabIds;
  if (o.size >= y && !o.has(e)) o.clear();
  o.add(e);
}
function Rsa(e) {
  return ta().trackedTabIds.has(e);
}
function d(e) {
  return {
    exec_exit_code: e.code,
    exec_failure_kind:
      e.exitCode !== void 0
        ? w("nonzero_exit")
        : e.code === 127
          ? w("not_found")
          : w("spawn_failed_or_killed"),
  };
}
async function V0t(e) {
  if (!/^https?:\/\//i.test(e)) return (m("chrome_open_url", "invalid_url"), !1);
  let o = E(),
    a = await mzs();
  if (!a)
    return (
      t("[Claude in Chrome] No compatible browser found"), m("chrome_open_url", "no_browser"), !1
    );
  let i = l[a];
  switch (o) {
    case "macos": {
      let r = await At("open", ["-a", i.macos.appName, e], { useCwd: !0, cwd: Ikt() });
      if (r.code === 0) return (c("chrome_open_url"), !0);
      return (m("chrome_open_url", "exec_failed", d(r)), !1);
    }
    case "windows": {
      let r = i.windows.appPathsExe,
        g = !1;
      if (r) {
        let h = await u8l(r);
        if (h) {
          if (await f8l(h, [e]))
            return (c("chrome_open_url", { open_method: w("app_paths"), browser: p(a) }), !0);
          g = !0;
        }
      }
      let n = await dt("rundll32", ["url,OpenURL", e], { cwd: OG() });
      if (n.code === 0)
        return (
          c("chrome_open_url", {
            open_method: g
              ? w("rundll32_after_spawn_fail")
              : r
                ? w("rundll32")
                : w("rundll32_no_app_paths_support"),
            browser: p(a),
          }),
          !0
        );
      return (
        m("chrome_open_url", "exec_failed", {
          ...d(n),
          ...(g && { app_paths_spawn_failed: !0 }),
          browser: p(a),
        }),
        !1
      );
    }
    case "wsl":
    case "linux": {
      let r;
      for (let g of i.linux.binaries) {
        let n = await At(g, [e], { useCwd: !0, useToolMemoryCgroup: !1 });
        if (n.code === 0) return (c("chrome_open_url"), !0);
        if (r?.exitCode === void 0 || n.exitCode !== void 0) r = n;
      }
      return (m("chrome_open_url", "exec_failed", r ? d(r) : void 0), !1);
    }
    default:
      return (m("chrome_open_url", "exec_failed"), !1);
  }
}
function RBo() {
  return `/tmp/claude-mcp-browser-bridge-${M()}`;
}
function xBo() {
  if (_() === "win32") return `\\\\.\\pipe\\${C()}`;
  return u(RBo(), `${process.pid}.sock`);
}
async function xsa() {
  if (_() === "win32") return [`\\\\.\\pipe\\${C()}`];
  let e = [],
    o = RBo();
  try {
    let a = await x(o);
    for (let i of a) if (i.endsWith(".sock")) e.push(u(o, i));
  } catch {}
  return e;
}
function C() {
  return `claude-mcp-browser-bridge-${M()}`;
}
function M() {
  try {
    return P().username || "default";
  } catch {
    return s.USER || s.USERNAME || "default";
  }
}
export { kN, vte, Tsa, Asa, mzs, Csa, Rsa, V0t, RBo, xBo, xsa };
