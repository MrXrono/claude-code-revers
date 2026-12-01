// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d, b, dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { hl } from "/$bunfs/root/chunk-8e8ebty4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { stat as B } from "fs/promises";
import { homedir as E } from "os";
import { join as a } from "path";
function T() {
  switch ("linux") {
    case "darwin":
      return [
        "Google Chrome.app/Contents/MacOS/Google Chrome",
        "Chromium.app/Contents/MacOS/Chromium",
        "Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "Brave Browser.app/Contents/MacOS/Brave Browser",
      ].flatMap((r) => [a("/Applications", r), a(E(), "Applications", r)]);
    case "win32":
      return ["C:\\Program Files", "C:\\Program Files (x86)", a(E(), "AppData", "Local")].flatMap(
        (r) => [
          a(r, "Google", "Chrome", "Application", "chrome.exe"),
          a(r, "Chromium", "Application", "chrome.exe"),
          a(r, "Microsoft", "Edge", "Application", "msedge.exe"),
        ],
      );
    default:
      return [
        "/usr/bin/google-chrome-stable",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium-browser",
        "/usr/bin/chromium",
        "/usr/local/bin/chromium",
        "/opt/google/chrome/chrome",
      ];
  }
}
async function O(e, r) {
  try {
    let o = await B(e);
    return o.isFile() && (o.mode & 73) !== 0;
  } catch (o) {
    if (r && !dn(o)) throw o;
    return !1;
  }
}
async function h(e) {
  let r = [];
  for (let o of T()) {
    if (hl(o)) continue;
    if (await O(o, e?.strict === !0)) r.push(o);
  }
  return r;
}
import { lstatSync as R } from "fs";
import { isAbsolute as y, join as f, relative as x, sep as v } from "path";
var D = "/mnt/skills",
  I = "examples/artifact-emulator",
  zha = "scripts/bootstrap.py",
  L = "tengu_cobalt_plinth_hornbeam",
  c = { base: D, ownerUid: 0 };
function AKr() {
  return f(c.base, I);
}
function Kha(e) {
  let r = x(c.base, e);
  if (r === "" || r === ".." || r.startsWith(`..${v}`) || y(r)) return "outside_mount";
  let o = r.split(v),
    m = c.base;
  for (let u = 0; u <= o.length; u++) {
    if (u > 0) m = f(m, o[u - 1]);
    let i;
    try {
      i = R(m);
    } catch (A) {
      let w = b(A);
      return w === "ENOENT" || w === "ENOTDIR" ? "missing" : "unreadable";
    }
    if (i.isSymbolicLink()) return "link";
    if (u === o.length ? !i.isFile() : !i.isDirectory()) return "wrong_type";
    if (i.uid !== c.ownerUid) return "wrong_owner";
    if ((i.mode & 18) !== 0) return "writable";
  }
  return;
}
function M() {
  if (!Tn()) return "not_hosted";
  return Kha(f(AKr(), zha));
}
function _() {
  return U().on;
}
function U() {
  let e = Eo();
  if (e.artifactPreviewEmulator === void 0)
    (e.artifactPreviewEmulator = F()),
      l("tengu_artifact_preview_emulator_gate", {
        on: e.artifactPreviewEmulator.on,
        reason: p(e.artifactPreviewEmulator.reason),
      });
  return e.artifactPreviewEmulator;
}
function F() {
  let e = s.CLAUDE_CODE_ARTIFACT_PREVIEW_EMULATOR;
  if (e === !1) return { on: !1, reason: "pinned_off" };
  let r;
  try {
    r = M();
  } catch (o) {
    t(
      `Artifact preview: could not check the emulator skill's files, so the emulator stays off: ${d(o)}`,
    ),
      (r = "unreadable");
  }
  if (r !== void 0) return { on: !1, reason: r };
  if (e === !0) return { on: !0, reason: "pinned_on" };
  return S(L, !1) === !0 ? { on: !0, reason: "flag_on" } : { on: !1, reason: "flag_off" };
}
var n = null;
function P() {
  return n !== null && !0;
}
function nbt() {
  if (s.CLAUDE_CODE_ARTIFACT_PREVIEW === !1) return !1;
  if (oQ() === "emulator") return !0;
  if (!V()) return !1;
  if (s.CLAUDE_CODE_ARTIFACT_PREVIEW === !0) return !0;
  return W() !== "none" || n?.pinnedChromeInstall() !== void 0;
}
var k = { on: !1 };
function oQ() {
  let e = Eo();
  return (
    (e.artifactPreviewEngine ??=
      s.CLAUDE_CODE_ARTIFACT_PREVIEW !== !1 && k.on && H() ? "emulator" : "local_chrome"),
    e.artifactPreviewEngine
  );
}
function H() {
  return s.CLAUDE_CODE_REMOTE === !0 && _();
}
function V() {
  if (s.CLAUDE_CODE_REMOTE || !P()) return !1;
  return s.CLAUDE_CODE_ARTIFACT_PREVIEW ?? S("tengu_cobalt_plinth_aspen", !1);
}
function n5s() {
  if (n === null) throw Error("artifact preview is not compiled into this build");
  let { findPlaywrightChromes: e } = n,
    r = async (o) =>
      s.BUN_CHROME_PATH ? [s.BUN_CHROME_PATH] : C([...(await e(o)), ...(await h(o))]);
  return {
    chromeCandidates: r,
    resolveChrome: async () => (await r())[0],
    noSandbox: n.needsNoSandbox,
    installHint: n.chromeInstallHint,
    installDir: n.chromeInstallDir,
    pinnedInstall: n.pinnedChromeInstall,
  };
}
function g() {
  return `${s.BUN_CHROME_PATH ?? ""}
${s.PLAYWRIGHT_BROWSERS_PATH ?? ""}`;
}
async function sqd() {
  let e;
  try {
    if (s.CLAUDE_CODE_ARTIFACT_PREVIEW !== void 0 || s.CLAUDE_CODE_REMOTE || !P()) return;
    let r = Eo();
    if (r.artifactPreviewBrowserSearch !== void 0) return;
    (e = { env: g(), state: "pending" }), (r.artifactPreviewBrowserSearch = e);
  } catch (r) {
    t(`Artifact preview: could not start the browser search: ${d(r)}`);
    return;
  }
  try {
    let r = await n5s().chromeCandidates({ strict: !0 });
    e.state = r.length > 0 ? "found" : "none";
  } catch (r) {
    (e.state = "error"), t(`Artifact preview: the startup browser search failed: ${d(r)}`);
  }
}
function W() {
  let e = Eo();
  if (e.artifactPreviewBrowser === void 0)
    (e.artifactPreviewBrowser = G(e.artifactPreviewBrowserSearch)),
      l("tengu_artifact_preview_browser", {
        verdict: p(e.artifactPreviewBrowser.verdict),
        source: p(e.artifactPreviewBrowser.source),
      });
  return e.artifactPreviewBrowser.verdict;
}
function Vha() {
  return Eo().artifactPreviewBrowser;
}
function G(e) {
  if (e === void 0) return { verdict: "unknown", source: "not_started" };
  if (e.env !== g()) return { verdict: "unknown", source: "stale_env" };
  if (e.state === "pending" || e.state === "error") return { verdict: "unknown", source: e.state };
  return { verdict: e.state, source: "session" };
}
export { zha, AKr, Kha, nbt, oQ, n5s, sqd, Vha };
