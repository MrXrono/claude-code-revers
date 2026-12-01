// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { hl } from "/$bunfs/root/chunk-8e8ebty4.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Iw } from "/$bunfs/root/chunk-2f28sjd2.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { yIn } from "/$bunfs/root/chunk-ebg7hwkt.js";
import { Ikt } from "/$bunfs/root/chunk-anqxe50r.js";
import { basename as h } from "path";
import { fileURLToPath as y } from "url";
import { pathToFileURL as g } from "url";
function f(e) {
  return /[,="\p{Cc}]/u.test(e);
}
function c(e, r) {
  if (e === "macos") return { command: "open", args: ["-R", "--", r] };
  if (e === "windows") return { command: "explorer", args: [`/select,${r}`] };
  return {
    command: "dbus-send",
    args: [
      "--session",
      "--print-reply",
      "--dest=org.freedesktop.FileManager1",
      "--type=method_call",
      "/org/freedesktop/FileManager1",
      "org.freedesktop.FileManager1.ShowItems",
      `array:string:${g(r).href.replaceAll(",", "%2C")}`,
      "string:",
    ],
  };
}
var p = { useCwd: !0, useToolMemoryCgroup: !1 },
  x = "tengu_cached_breeze",
  mAa = new Set([
    "https:",
    "http:",
    "vscode:",
    "vscode-insiders:",
    "cursor:",
    "windsurf:",
    "zed:",
    "jetbrains:",
    "idea:",
    "slack:",
    "linear:",
    "notion:",
    "figma:",
  ]);
function m(e) {
  let r;
  try {
    r = new URL(e);
  } catch (o) {
    throw Error(`Invalid URL format: ${e}`);
  }
  if (r.protocol !== "http:" && r.protocol !== "https:")
    throw Error(`Invalid URL protocol: must use http:// or https://, got ${r.protocol}`);
}
function aFe(e) {
  try {
    return (m(e), !0);
  } catch {
    return !1;
  }
}
function kXs(e) {
  return `Couldn't open your browser. Open ${Iw(e)} yourself.`;
}
async function y6o(e) {
  try {
    let o = "xdg-open",
      { code: n } = await At(o, [e], p);
    return n === 0;
  } catch (r) {
    return !1;
  }
}
async function R(e) {
  try {
    let r = E();
    if (r === "macos") {
      let { command: l, args: a } = c("macos", e),
        { code: u } = await At(l, a);
      return u === 0;
    }
    if (r === "windows") {
      if (f(e) && Ir(x, !0))
        return (
          t(
            "[hyperlink] did not open Explorer for a clicked file link: its path holds a comma, equals sign, quote or control character",
            { level: "warn" },
          ),
          !1
        );
      let { command: l, args: a } = c("windows", e),
        { exitCode: u } = await At(l, a);
      return u !== void 0;
    }
    let { command: o, args: n } = c("linux", e),
      { code: i } = await At(o, n);
    return i === 0;
  } catch (r) {
    return !1;
  }
}
async function _6o(e) {
  let r;
  try {
    r = new URL(e);
  } catch {
    return !1;
  }
  let o = r.protocol;
  if (o === "file:") {
    if (r.host !== "") return !1;
    try {
      let n = y(e);
      if (hl(n) || yIn(n)) return !1;
      return await R(n);
    } catch {
      return !1;
    }
  }
  if (!mAa.has(o))
    return (
      t(`[hyperlink] refusing to dispatch clicked link with non-allowlisted scheme ${o}`, {
        level: "warn",
      }),
      !1
    );
  return !gtn(await w(e));
}
function ZG() {
  if (!process.stdout.isTTY) return !0;
  if (s.BROWSER && s.BROWSER !== "true") return !1;
  if (s.SSH_CONNECTION) return !0;
  return d();
}
function d() {
  return E() === "linux" && !s.DISPLAY && !s.WAYLAND_DISPLAY;
}
function gtn(e) {
  return !e.ok && e.reason !== "timeout";
}
async function lFe(e, r) {
  try {
    m(e);
  } catch (o) {
    return { ok: !1, reason: "invalid_url", detail: o instanceof Error ? o.message : String(o) };
  }
  return w(e, r);
}
async function kd(e) {
  return (await lFe(e)).ok;
}
async function O({ beforeStart: e } = {}, ...[r, o, n = { useCwd: !0 }]) {
  if (e !== void 0) await e([r, ...o], n.cwd);
  return k(await At(r, o, { ...n, leftRunning: !0 }));
}
async function w(e, r) {
  try {
    let o = new URL(e).href,
      n = Af()?.browser,
      i = n !== void 0 ? (n ?? void 0) : s.BROWSER,
      l = "linux";
    if (!i && d()) return { ok: !1, reason: "no_display" };
    let a = i || "xdg-open";
    return await O(r, a, [o], E() === "macos" && h(a) === "open" ? { ...p, cwd: Ikt() } : p);
  } catch (o) {
    return { ok: !1, reason: "unknown", detail: o instanceof Error ? o.message : String(o) };
  }
}
function k(e) {
  if (e.code === 0) return { ok: !0 };
  let r = e.error ?? "",
    o = e.stderr || r.replace(/: .*/, "") || `exit ${e.code}`;
  if (e.timedOut === !0) return { ok: !1, reason: "timeout", detail: o };
  if (e.code === 127 || r.includes("ENOENT"))
    return { ok: !1, reason: "opener_missing", detail: o };
  if (r.includes("EACCES") || r.includes("EPERM"))
    return { ok: !1, reason: "spawn_error", detail: o };
  if (e.code > 0) return { ok: !1, reason: "nonzero_exit", detail: o };
  return { ok: !1, reason: "unknown", detail: o };
}
export { mAa, aFe, kXs, y6o, _6o, ZG, gtn, lFe, kd };
