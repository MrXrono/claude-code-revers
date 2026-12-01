// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lne } from "/$bunfs/root/chunk-fnbapgj3.js";
import { vt } from "/$bunfs/root/chunk-3e8h0aht.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ap, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bw, TXt } from "/$bunfs/root/chunk-y7e82nq1.js";
import { iTn, Fde, p7t, _Bo } from "/$bunfs/root/chunk-zwb7rzez.js";
import { ov, c6 } from "/$bunfs/root/chunk-fpen4vnx.js";
import { dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { HXo, my } from "/$bunfs/root/chunk-y3ygk339.js";
import { CNo, MLt } from "/$bunfs/root/chunk-b5wnjpke.js";
import { NHt } from "/$bunfs/root/chunk-7snf7641.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { randomBytes as D } from "crypto";
import { basename as P, dirname as h, isAbsolute as x, join as W } from "path";
var $U = 800,
  A = {
    darwin: "osascript -e 'get POSIX path of (the clipboard as \xABclass furl\xBB)'",
    win32: ["powershell", "-NoProfile", "-Command", "Get-Clipboard"],
  },
  f = 2;
function F() {
  let r = W(h(my()), `${HXo}${D(16).toString("hex")}`, "clipboard.png"),
    o = Cr([r]),
    a = `set fp to open for access POSIX file ${`"${r.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`} with write permission`,
    n = "",
    p =
      '"$(command -v powershell.exe 2>/dev/null || echo /mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe)"',
    d = {
      darwin: {
        checkImage: "osascript -e 'the clipboard as \xABclass PNGf\xBB'",
        saveImage: `osascript -e 'set png_data to (the clipboard as \xABclass PNGf\xBB)' -e ${Cr([a])} -e 'write png_data to fp' -e 'close access fp'`,
        noImageExitCode: null,
      },
      linux: {
        checkImage: null,
        saveImage: `"$(command -v powershell.exe 2>/dev/null || echo /mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe)" -NoProfile -NonInteractive -Sta -Command 'Add-Type -AssemblyName System.Windows.Forms; $i = [System.Windows.Forms.Clipboard]::GetImage(); if ($null -eq $i) { exit 1 }; try { $ms = New-Object System.IO.MemoryStream; $i.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png); [Convert]::ToBase64String($ms.ToArray()) } catch { [char]33 }' 2>/dev/null | tr -d '\\r' | base64 -d > ${o} || exit 1; [ -s ${o} ] || exit ${f}`,
        noImageExitCode: f,
      },
      win32: {
        checkImage: null,
        saveImage: [
          "powershell",
          "-NoProfile",
          "-NonInteractive",
          "-Sta",
          "-Command",
          `$ErrorActionPreference = 'Stop'; try { Add-Type -AssemblyName System.Windows.Forms; $img = [System.Windows.Forms.Clipboard]::GetImage() } catch { exit ${f} }; if ($null -eq $img) { exit ${f} }; $img.Save(, [System.Drawing.Imaging.ImageFormat]::Png)`,
        ],
        noImageExitCode: f,
      },
    };
  return { commands: d.linux || d.linux, screenshotPath: r };
}
var S = 30000;
async function b(e) {
  let r = { reject: !1, timeout: S };
  if (typeof e === "string") return c6(e, r);
  let [o, ...l] = e;
  return ov(o, l, r);
}
var y = ["xclip", "-selection", "clipboard", "-o", "-t"],
  C = [
    { list: [...y, "TARGETS"], read: y },
    { list: ["wl-paste", "--list-types"], read: ["wl-paste", "--type"] },
  ],
  T = ["png", "jpeg", "jpg", "webp", "gif", "bmp"];
async function B() {
  let e = s.WAYLAND_DISPLAY ? C.toReversed() : C;
  for (let { list: r, read: o } of e) {
    let l = await dt(r[0], r.slice(1), { timeout: 3000 });
    if (l.code !== 0) continue;
    let a = l.stdout.split(`
`),
      n = T.map((d) => "image/" + d).find((d) => a.includes(d));
    if (n === void 0) return null;
    let p = await dt(o[0], [...o.slice(1), n], {
      timeout: S,
      encoding: "latin1",
      stripFinalNewline: !1,
    });
    return p.code === 0 ? Buffer.from(p.stdout, "latin1") : null;
  }
  return null;
}
async function mvo() {
  if (E() !== "linux" || CNo() || !iTn()) return null;
  if (s.WAYLAND_DISPLAY) return (await Ap("wl-paste")) ? null : "wl-clipboard";
  return s.DISPLAY && !(await Ap("xclip")) ? "xclip" : null;
}
async function _cl() {
  return !1;
}
async function m4e(e) {
  if (!iTn()) return null;
  let r;
  try {
    r = F();
  } catch (a) {
    return (i(a), m("clipboard_read", "construct_failed"), null);
  }
  let { commands: o, screenshotPath: l } = r;
  try {
    let a = ["darwin", "win32"].includes("linux") ? null : await B();
    if (a === null) {
      if (
        !["macos", "windows", "wsl"].includes(E()) ||
        (o.checkImage !== null && (await b(o.checkImage)).exitCode !== 0)
      )
        return null;
      await re().mkdir(h(l), { mode: 448 });
      let g = await b(o.saveImage);
      if (g.exitCode === o.noImageExitCode) return null;
      if (g.exitCode !== 0)
        return (m("clipboard_read", g.timedOut ? "save_timed_out" : "save_failed"), null);
      a = await re().readFileBytes(l);
    }
    if (a.length >= 2 && a[0] === 66 && a[1] === 77) a = await (await Fde())(a).png().toBuffer();
    let n = await p7t(a, a.length, "png", e, { directWebpMaxBytes: _() }),
      p = n.buffer.toString("base64"),
      d = TXt(p);
    return (c("clipboard_read"), { base64: p, mediaType: d, dimensions: n.dimensions });
  } catch {
    return (m("clipboard_read", "read_failed"), null);
  } finally {
    let a = re();
    await a.unlink(l).catch(() => {}), await a.rmdir(h(l)).catch(() => {});
  }
}
async function v() {
  try {
    let e = A.linux;
    if (!e) return (await MLt()).trim();
    let r = await b(e);
    if (r.exitCode !== 0 || !r.stdout) return null;
    return r.stdout.trim();
  } catch (e) {
    return (
      t(`Failed to read image path from clipboard: ${e instanceof Error ? e.message : String(e)}`, {
        level: "error",
      }),
      null
    );
  }
}
var Tpn = /\.(png|jpe?g|gif|webp)$/i,
  R = new RegExp(Tpn.source.slice(0, -1), "i");
function L(e) {
  if ((e.startsWith('"') && e.endsWith('"')) || (e.startsWith("'") && e.endsWith("'")))
    return e.slice(1, -1);
  return e;
}
var I = /^(?:[A-Za-z]:\\|\\\\)/;
function N(e) {
  if (E() === "wsl" && I.test(e)) return e;
  return e.replace(/\\(.)/g, "$1");
}
function _Ss(e) {
  return N(L(e.trim()));
}
function TPi(e) {
  return Tpn.test(_Ss(e));
}
function Scl(e) {
  return R.test(e.replaceAll("\\", ""));
}
function APi(e) {
  let r = _Ss(e);
  if (Tpn.test(r)) return r;
  return null;
}
function CPi(e) {
  let r = APi(e);
  if (r === null || x(r) || I.test(r)) return r;
  return r === P(r) && !r.includes("\r") ? r : null;
}
async function wcl(e, r, o) {
  let l = CPi(e);
  if (!l) return null;
  let a = l;
  if (E() === "wsl" && I.test(a)) a = await new NHt(s.WSL_DISTRO_NAME).toLocalPath(a);
  let n;
  try {
    if (x(a)) n = await o(a);
    else {
      let u = await v();
      if (u && a === P(u)) n = await o(u);
    }
  } catch (u) {
    return (
      t(`Failed to read pasted image file ${a}: ${u instanceof Error ? u.message : String(u)}`, {
        level: "error",
      }),
      null
    );
  }
  if (n === "refused") return "refused";
  if (!n || n === "absent") return null;
  if (n.length === 0) return (t(`Image file is empty: ${a}`, { level: "warn" }), null);
  if (n.length >= 2 && n[0] === 66 && n[1] === 77) n = await (await Fde())(n).png().toBuffer();
  let p = Bw(n);
  if (p === null)
    return (
      t(`Pasted path has image extension but content is not a supported image: ${a}`, {
        level: "warn",
      }),
      null
    );
  let d = p.split("/")[1] || "png",
    g = await p7t(n, n.length, d, r, { directWebpMaxBytes: _() }),
    w = g.buffer.toString("base64");
  return { path: a, base64: w, mediaType: `image/${g.mediaType}`, dimensions: g.dimensions };
}
function RPi(e) {
  if (e.includes("\x00")) return !0;
  let r = e.slice(0, 4096);
  if (r.length < 32) return !1;
  let o = 0;
  for (let l of r) if (l === "\uFFFD") o++;
  return o / r.length > 0.05;
}
function _() {
  return vt() ? void 0 : _Bo(lne);
}
export { $U, mvo, _cl, m4e, Tpn, _Ss, TPi, Scl, APi, CPi, wcl, RPi };
