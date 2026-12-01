// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { La } from "/$bunfs/root/chunk-6w9kfknr.js";
import { zW, see } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ap, QVe, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { LH } from "/$bunfs/root/chunk-16659z4r.js";
import { Pz } from "/$bunfs/root/chunk-fpen4vnx.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { A7 } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { bk, TW, qHn, OIe } from "/$bunfs/root/chunk-ztabswsf.js";
import { Y$a } from "/$bunfs/root/chunk-gpk13z4a.js";
import { _x } from "/$bunfs/root/chunk-wfkqs3a1.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { Ris } from "/$bunfs/root/chunk-4cbfq75c.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import {
  closeSync as S,
  constants as g,
  openSync as C,
  readFileSync as v,
  writeFileSync as M,
} from "fs";
import { tmpdir as k } from "os";
var $Bs = "tengu_floating_raccoon",
  D = 4194304,
  y = 524288;
function UBs(e) {
  return U(v(`/$bunfs/root/${e}`), [k(), La()]);
}
function U(e, r) {
  let n;
  for (let o of r) {
    if (o === null) continue;
    try {
      return B(e, o);
    } catch (i) {
      n ??= i;
    }
  }
  throw n;
}
function B(e, r) {
  let n = C(r, g.O_RDWR | g.O_EXCL | g.O_DIRECTORY | D | y, 320),
    o;
  try {
    M(n, e), (o = C(`/proc/self/fd/${n}`, g.O_RDONLY | y));
  } finally {
    S(n);
  }
  try {
    let i = { exports: {} };
    return (process.dlopen(i, `/proc/self/fd/${o}`), i.exports);
  } catch (i) {
    throw (S(o), i);
  }
}
var p = se({ settled: !1, embeddedTried: !1, unnamedFileTried: !1, module: null }, (e) => {
  (e.settled = !1), (e.embeddedTried = !1), (e.unnamedFileTried = !1), (e.module = null);
});
function T() {
  if (p.settled) return p.module;
  let e = X($Bs, { safe: !0 }),
    r = e ? "unnamedFileTried" : "embeddedTried";
  if (!p[r])
    try {
      return ((p.module = e ? UBs("clipboard-napi.node") : Y$a()), (p.settled = !0), p.module);
    } catch (a) {
      if (e) t(`clipboard-napi: load from an unnamed file failed: ${d(a)}`, { level: "warn" });
    }
  if (((p[r] = !0), X("tengu_composed_quilt", { safe: !0 }) && !Ris())) return null;
  p.settled = !0;
  let n = "x64-linux",
    i = [n, `${n}-musl`].flatMap((a) => [
      `./vendor/clipboard-napi/${a}/clipboard-napi.node`,
      `../clipboard-napi/${a}/clipboard-napi.node`,
    ]);
  for (let a of i)
    try {
      return ((p.module = Gt(a)), p.module);
    } catch {}
  return null;
}
import { Buffer as R } from "buffer";
import { isAbsolute as q } from "path";
import { spawn as G } from "child_process";
function tHr(e, r, n = 5000, o = "") {
  return new Promise((i) => {
    let a;
    try {
      aA(),
        (a = G(e, r, {
          cwd: void 0,
          detached: !0,
          stdio: ["pipe", "ignore", "ignore"],
          windowsHide: !0,
        }));
    } catch {
      i(null);
      return;
    }
    Pz(a.pid);
    let l = !1;
    function f(u) {
      if (l) return;
      (l = !0), clearTimeout(c), i(u);
    }
    let c = setTimeout(() => {
      a.kill("SIGKILL"), f(null);
    }, n);
    if ((a.once("exit", (u) => f(u)), a.once("error", () => f(null)), a.pid !== void 0))
      a.stdin?.on("error", () => {}).end(o);
    a.unref();
  });
}
function Y8() {
  return Af()?.printsUnknownSequences ?? _x.hasUnknownSequencePrintingBug(s.terminal);
}
import { randomUUID as Y } from "crypto";
var H = `mark-${Y()}:`;
function CWe(e) {
  return e?.startsWith(H) === !0;
}
var u_ = {
  SET_TITLE_AND_ICON: 0,
  SET_ICON: 1,
  SET_TITLE: 2,
  HYPERLINK: 8,
  ITERM2: 9,
  SET_FG_COLOR: 10,
  SET_BG_COLOR: 11,
  CLIPBOARD: 52,
  KITTY: 99,
  RESET_FG_COLOR: 110,
  RESET_BG_COLOR: 111,
  SEMANTIC_PROMPT: 133,
  GHOSTTY: 777,
  PROGRAM_STATUS: 7501,
  TAB_STATUS: 21337,
};
function hBl(e) {
  let r = e.indexOf(";"),
    n = r >= 0 ? e.slice(0, r) : e,
    o = r >= 0 ? e.slice(r + 1) : "",
    i = parseInt(n, 10);
  if (i === u_.SET_TITLE_AND_ICON) return { type: "title", action: { type: "both", title: o } };
  if (i === u_.SET_ICON) return { type: "title", action: { type: "iconName", name: o } };
  if (i === u_.SET_TITLE) return { type: "title", action: { type: "windowTitle", title: o } };
  if (i === u_.HYPERLINK) {
    let a = o.split(";"),
      l = a[0] ?? "",
      f = a.slice(1).join(";");
    if (f === "") return { type: "link", action: { type: "end" } };
    let c = {};
    if (l)
      for (let u of l.split(":")) {
        let b = u.indexOf("=");
        if (b >= 0) c[u.slice(0, b)] = u.slice(b + 1);
      }
    return {
      type: "link",
      action: { type: "start", url: f, params: Object.keys(c).length > 0 ? c : void 0 },
    };
  }
  if (i === u_.TAB_STATUS) return { type: "tabStatus", action: K(o) };
  return { type: "unknown", sequence: `\x1B]${e}` };
}
function A(e) {
  let r = e.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (r)
    return {
      type: "rgb",
      r: parseInt(L(r, 1), 16),
      g: parseInt(L(r, 2), 16),
      b: parseInt(L(r, 3), 16),
    };
  let n = e.match(/^rgb:([0-9a-f]{1,4})\/([0-9a-f]{1,4})\/([0-9a-f]{1,4})$/i);
  if (n) {
    let o = (i) => Math.round((parseInt(i, 16) / (16 ** i.length - 1)) * 255);
    return { type: "rgb", r: o(L(n, 1)), g: o(L(n, 2)), b: o(L(n, 3)) };
  }
  return null;
}
function K(e) {
  let r = {};
  for (let [n, o] of j(e))
    switch (n) {
      case "indicator":
        r.indicator = o === "" ? null : A(o);
        break;
      case "status":
        r.status = o === "" ? null : o;
        break;
      case "status-color":
        r.statusColor = o === "" ? null : A(o);
        break;
    }
  return r;
}
function j(e) {
  let r = [],
    n = "",
    o = "",
    i = !1,
    a = !1;
  for (let l of e)
    if (a) {
      if (i) o += l;
      else n += l;
      a = !1;
    } else if (l === "\\") a = !0;
    else if (l === ";") r.push([n, o]), (n = ""), (o = ""), (i = !1);
    else if (l === "=" && !i) i = !0;
    else if (i) o += l;
    else n += l;
  if (n || i) r.push([n, o]);
  return r;
}
var Lkn = bk + String.fromCharCode(OIe.OSC),
  lot = bk + "\\";
function a8t() {
  return Af()?.terminal ?? s.terminal;
}
function Tde() {
  let e = Af();
  if (e) return e.mux;
  if (s.TMUX) return "tmux";
  if (s.STY) return "screen";
  if (s.ZELLIJ) return "zellij";
  return null;
}
function CNo() {
  return Af()?.ssh ?? !!s.SSH_CONNECTION;
}
function I() {
  let e = Af();
  if (e) {
    if (e.mux !== "tmux" || !e.tmuxSocket) return null;
    return q(e.tmuxSocket) && A7(e.tmuxSocket) ? ["-S", e.tmuxSocket] : null;
  }
  return s.TMUX ? [] : null;
}
function Vyt() {
  let e = a8t();
  if (e === "Apple_Terminal") return "Fn";
  if (e === "iTerm.app") return "Option";
  let r = E() === "macos" || LH() !== null;
  if (Af()?.isVscodeTerm || (e && z.has(e))) return r ? "Option" : "Shift";
  if (e && V.has(e)) return "Shift";
  if (s.LC_TERMINAL === "iTerm2") return "Option";
  return CNo() || Tde() !== null || r ? "Shift (Option in iTerm2, Fn in Terminal.app)" : "Shift";
}
var V = new Set([
    "ghostty",
    "kitty",
    "WezTerm",
    "alacritty",
    "xterm",
    "gnome-terminal",
    "vte-based",
    "konsole",
    "windows-terminal",
    "mintty",
    ...QVe,
  ]),
  z = new Set(["vscode", "cursor", "windsurf", "antigravity", "codium"]),
  x = new RegExp(zW.source, "g");
function NT(...e) {
  let n = a8t() === "kitty" || (e[0] === u_.KITTY && Tde() !== "screen") ? lot : TW,
    o = e.join(qHn).replace(x, " ");
  return `${Lkn}${o}${n}`;
}
function q2(e) {
  let r = Tde();
  if (r === "tmux") return `\x1BPtmux;${e.replaceAll("\x1B", "\x1B\x1B")}\x1B\\`;
  if (r === "screen") return `\x1BP${e.replaceAll("\x1B", "\x1B\x1B")}\x1B\\`;
  return e;
}
class O {
  tool = void 0;
  addonWriteFailed = !1;
  addonWriteSucceeded = !1;
  copyGeneration = 0;
  async probe() {
    if (E() !== "linux" || (typeof this.tool === "string" && this.tool !== "addon")) return;
    let { display: e, waylandDisplay: r } = N();
    if (r && (await Ap("wl-copy"))) {
      this.tool = "wl-copy";
      return;
    }
    if (e) {
      if (await Ap("xclip")) {
        this.tool = "xclip";
        return;
      }
      if (await Ap("xsel")) {
        this.tool = "xsel";
        return;
      }
    }
    if (!this.addonWriteFailed && P() && T()?.setLinuxClipboardText) {
      this.tool = "addon";
      return;
    }
    this.tool = null;
  }
  recordAddonWrite(e) {
    if (e) this.addonWriteSucceeded = !0;
    else this.addonWriteFailed ||= !this.addonWriteSucceeded;
  }
  beginCopy() {
    return ++this.copyGeneration;
  }
  isLatestCopy(e) {
    return e === this.copyGeneration;
  }
  reset() {
    (this.tool = void 0), (this.addonWriteFailed = !1), (this.addonWriteSucceeded = !1);
  }
}
var J = new W(() => new O());
function m() {
  return J.of(F().host);
}
function gRe() {
  if (!CNo())
    switch (E()) {
      case "macos":
      case "windows":
      case "wsl":
        return "native";
      case "linux":
        if (typeof m().tool === "string") return "native";
        break;
    }
  if (I()) return "tmux-buffer";
  return "osc52";
}
function nHr() {
  return m().probe();
}
function gBl() {
  if (E() !== "linux") return "not_linux";
  let { tool: e } = m();
  if (e === void 0) return "not_probed";
  return e ?? "none";
}
function yBl() {
  return s.VTE_VERSION != null;
}
function N() {
  return { display: process.env.DISPLAY, waylandDisplay: process.env.WAYLAND_DISPLAY };
}
function P() {
  let { display: e, waylandDisplay: r } = N();
  if (e) return /^(unix)?:/.test(e);
  return !!r;
}
function Z(e) {
  return /[^\x00-\x7f]/.test(e);
}
function oHr(e) {
  if (!_x.hasOsc52ClipboardUtf8Bug() || !Z(e)) return null;
  return "VS Code 1.123/1.124 will mojibake this paste \u2014 update to \u22651.125";
}
async function Q(e) {
  let r = I();
  if (!r) return !1;
  let n = { input: e, useCwd: !1, timeout: 2000 },
    o = s.LC_TERMINAL ?? "unset",
    i = r.length > 0 ? "attacher socket" : "$TMUX",
    { code: a } = await At("tmux", [...r, "load-buffer", "-w", "-"], n);
  if (
    (t(`clipboard: tmux load-buffer -w - \u2192 exit ${a} (server=${i} LC_TERMINAL=${o})`), a === 0)
  )
    return !0;
  let l = await At("tmux", [...r, "load-buffer", "-"], n);
  return (
    t(`clipboard: retry tmux load-buffer - \u2192 exit ${l.code} (server=${i} LC_TERMINAL=${o})`),
    l.code === 0
  );
}
var _ = 76;
async function V5(e) {
  let r = R.from(e, "utf8").toString("base64"),
    n = CNo(),
    o = E(),
    i = !1;
  if (!n) {
    if (o === "linux" && typeof m().tool !== "string") await m().probe();
    i = et(e);
  }
  await Q(e);
  let a = Tde(),
    l = (i && (o === "linux" || o === "wsl") && _x.isVteBasedTerminal(a8t())) || Y8(),
    f = l ? "none(vte)" : a === "tmux" ? "raw+dcs" : a === "screen" ? "dcs" : "raw";
  if (
    (t(
      `clipboard: setClipboard mux=${a ?? "none"} ssh=${n} native=${i} predicted=${gRe()} emit=${f} bytes=${e.length}`,
    ),
    l)
  )
    return "";
  if (a === "tmux") {
    let c = `${bk}]52;c;${r}${TW}`;
    return c + q2(c);
  }
  if (a === "screen") {
    let c = [];
    for (let u = 0; u < r.length; u += _) c.push(r.slice(u, u + _));
    return `${bk}P${bk}]52;c;${c.join(`${lot}${bk}P`)}${TW}${lot}`;
  }
  return NT(u_.CLIPBOARD, "c", r);
}
var h =
    "[Console]::InputEncoding = [Text.Encoding]::UTF8; Set-Clipboard -Value ([Console]::In.ReadToEnd())",
  tt = "[Console]::OutputEncoding = [Text.Encoding]::UTF8; Get-Clipboard -Raw";
function et(e) {
  let r = { input: e, useCwd: !1, timeout: 2000 };
  switch (E()) {
    case "macos":
      return (At("pbcopy", [], r), !0);
    case "linux": {
      let n = m();
      if (n.tool && n.tool !== "addon") return (nt(n.tool, e), !0);
      if (n.tool === "addon") {
        let o;
        try {
          o = T()?.setLinuxClipboardText(e) === !0;
        } catch {
          o = !1;
        }
        return (n.recordAddonWrite(o), n.probe(), o);
      }
      return !1;
    }
    case "wsl":
      return (At("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", h], r), !0);
    case "windows":
      return (At("powershell", ["-NoProfile", "-NonInteractive", "-Command", h], r), !0);
  }
  return !1;
}
var rt = {
  "wl-copy": [[], ["--primary"]],
  xclip: [
    ["-selection", "clipboard"],
    ["-selection", "primary"],
  ],
  xsel: [
    ["--clipboard", "--input"],
    ["--primary", "--input"],
  ],
};
async function nt(e, r) {
  let n = m(),
    o = n.beginCopy(),
    [i, a] = rt[e];
  if ((await tHr(e, i, 2000, r), n.isLatestCopy(o))) await tHr(e, a, 2000, r);
}
async function MLt(e = "clipboard") {
  if (CNo()) return "";
  let r = { useCwd: !1, timeout: 2000 };
  switch (E()) {
    case "macos": {
      let n = await At("pbpaste", [], r);
      return n.code === 0 ? n.stdout : "";
    }
    case "windows":
    case "wsl": {
      let n = await At(
        E() === "wsl" ? "powershell.exe" : "powershell",
        ["-NoProfile", "-NonInteractive", "-Command", tt],
        r,
      );
      return n.code === 0
        ? n.stdout
            .replace(
              /\r\n/g,
              `
`,
            )
            .replace(/\n$/, "")
        : "";
    }
    case "linux":
    case "unknown": {
      let n = e === "primary",
        o = [
          ["wl-paste", n ? ["--primary", "--no-newline"] : ["--no-newline"]],
          ["xclip", ["-selection", n ? "primary" : "clipboard", "-o"]],
          ["xsel", [n ? "--primary" : "--clipboard", "--output"]],
        ];
      for (let [i, a] of o) {
        let l = await At(i, [...a], r);
        if (l.code === 0) return l.stdout;
      }
      return (await ot(n, r.timeout)) ?? "";
    }
  }
}
async function ot(e, r) {
  if (!P()) return null;
  try {
    return (await T()?.getLinuxClipboardText?.(e, r))?.replace(/\r?\n$|\r$/, "") ?? null;
  } catch (n) {
    return (t(`clipboard: addon read: ${d(n)}`), null);
  }
}
function k9n(e, r) {
  let n = e.replace(x, "");
  if (!n || CWe(n)) return DLt;
  let o = { id: it(n), ...r },
    i = Object.entries(o)
      .map(([a, l]) => `${a}=${l}`)
      .join(":");
  return NT(u_.HYPERLINK, i, n);
}
function it(e) {
  let r = 0;
  for (let n = 0; n < e.length; n++) r = ((r << 5) - r + e.charCodeAt(n)) | 0;
  return (r >>> 0).toString(36);
}
var DLt = NT(u_.HYPERLINK, "", ""),
  Hkn = { PROGRESS: 4 },
  qyt = { CLEAR: 0, SET: 1, ERROR: 2, INDETERMINATE: 3 },
  rHr = `${Lkn}${u_.ITERM2};${Hkn.PROGRESS};${qyt.CLEAR};${TW}`,
  _Bl = `${Lkn}${u_.SET_TITLE_AND_ICON};${TW}`,
  sHr = NT(u_.TAB_STATUS, "indicator=;status=;status-color=");
function RNo() {
  return !1;
}
function SBl(e) {
  let r = [],
    n = (o) =>
      o.type === "rgb"
        ? `#${[o.r, o.g, o.b].map((i) => i.toString(16).padStart(2, "0")).join("")}`
        : "";
  if ("indicator" in e) r.push(`indicator=${e.indicator ? n(e.indicator) : ""}`);
  if ("status" in e)
    r.push(`status=${e.status?.replaceAll("\\", "\\\\").replaceAll(";", "\\;") ?? ""}`);
  if ("statusColor" in e) r.push(`status-color=${e.statusColor ? n(e.statusColor) : ""}`);
  return NT(u_.TAB_STATUS, r.join(";"));
}
var st = 2048,
  at = 192,
  lt = 32;
function wBl(e) {
  let r = e.replace(/[^A-Za-z0-9_.+-]/g, "-").slice(0, lt);
  return r.length > 0 ? r : void 0;
}
function w(e, r) {
  let n = see(e.replace(x, " "), r);
  return R.from(n).toString("base64");
}
function bBl(e) {
  let r = [`state=${e.state}`, "app=claude-code"];
  if (e.id !== void 0) r.push(`id=${e.id}`);
  if (e.state === "blocked" && e.kind) r.push(`kind=${e.kind}`);
  if (
    (e.state === "working" || e.state === "blocked") &&
    e.progress !== void 0 &&
    Number.isFinite(e.progress)
  ) {
    let n = Math.min(100, Math.max(0, Math.round(e.progress)));
    r.push(`progress=${n}`);
  }
  if (e.title) r.push(`title=${w(e.title, at)}`);
  if (e.msg) r.push(`msg=${w(e.msg, st)}`);
  return NT(u_.PROGRAM_STATUS, r.join(":"));
}
var v9n = `${Lkn}${u_.PROGRAM_STATUS};state=clear${TW}`;
function kBl(e) {
  return NT(u_.PROGRAM_STATUS, `state=clear:id=${e}`);
}
export {
  $Bs,
  UBs,
  tHr,
  Y8,
  CWe,
  u_,
  hBl,
  Lkn,
  lot,
  a8t,
  Tde,
  CNo,
  Vyt,
  NT,
  q2,
  gRe,
  nHr,
  gBl,
  yBl,
  oHr,
  V5,
  MLt,
  k9n,
  DLt,
  Hkn,
  qyt,
  rHr,
  _Bl,
  sHr,
  RNo,
  SBl,
  wBl,
  bBl,
  v9n,
  kBl,
};
