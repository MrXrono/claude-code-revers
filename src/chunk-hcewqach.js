// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ie, _At, Los } from "/$bunfs/root/chunk-km97xqf9.js";
import { uu, Vlt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { Eki, qv } from "/$bunfs/root/chunk-90jzmabg.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, q, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { sh } from "/$bunfs/root/chunk-tpf1mmqg.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { QH } from "/$bunfs/root/chunk-v0gafg2n.js";
import { ht, Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { QVe, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Tp } from "/$bunfs/root/chunk-fec5znh0.js";
import { ox } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { qs, bFn, apo, LAt, HAt, lza, BRd } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { Sue, Pe } from "/$bunfs/root/chunk-d8nsajt0.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { zHn } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { fh, WL } from "/$bunfs/root/chunk-gex1cjhc.js";
import { Ai, eo, et, o5, Bqe, g, n, Ro, tDe, ku, wee } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Oi } from "/$bunfs/root/chunk-9pb1vy5f.js";
import { IA } from "/$bunfs/root/chunk-8qtefhks.js";
import { Xe, hi, eN } from "/$bunfs/root/chunk-e02svrb3.js";
import { _Re } from "/$bunfs/root/chunk-pk7j2dq5.js";
import { Kun, Kdr, oDe } from "/$bunfs/root/chunk-s5ynfprb.js";
import { s4e, lko } from "/$bunfs/root/chunk-reqqz82z.js";
import { m0r } from "/$bunfs/root/chunk-2ve8w7yg.js";
import {
  jna,
  Wna,
  kEn,
  Gna,
  zna,
  Kot,
  R9t,
  Kna,
  V$o,
  Vna,
  T3e,
  O9t,
  TEn,
  Vot,
  pNd,
  mNd,
} from "/$bunfs/root/chunk-nvvbxqtp.js";
import { hSe } from "/$bunfs/root/chunk-s82y3e5t.js";
import { xZa, PZa } from "/$bunfs/root/chunk-d3tqjb36.js";
import { aS } from "/$bunfs/root/chunk-st47dq5q.js";
import { $U, _cl, m4e, TPi, Scl, APi, CPi, wcl } from "/$bunfs/root/chunk-ckc2m15q.js";
import { E9n } from "/$bunfs/root/chunk-g3ax5pvp.js";
import { wC } from "/$bunfs/root/chunk-7tegzmrq.js";
import { Ql } from "/$bunfs/root/chunk-3wg0198d.js";
import { $qe, am } from "/$bunfs/root/chunk-ena3eadq.js";
import { kee } from "/$bunfs/root/chunk-p1f0399c.js";
import { de, e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { cbo, ubo, fol, Nur } from "/$bunfs/root/chunk-4a6ck9cd.js";
import { cPt, WE, nGn } from "/$bunfs/root/chunk-85ahdjc2.js";
import { XFi, met } from "/$bunfs/root/chunk-br7fsq18.js";
import { tRo } from "/$bunfs/root/chunk-cdapyfq4.js";
import { Ws } from "/$bunfs/root/chunk-hp6ztmkk.js";
import { be, Se, D, Or, oe, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { du } from "/$bunfs/root/chunk-qd7a6mhx.js";
import { sfd } from "/$bunfs/root/chunk-pf5z4qa4.js";
import { dd, X7, gAd, rin, CBa } from "/$bunfs/root/chunk-789n3rpq.js";
import { Io } from "/$bunfs/root/chunk-sd318h3n.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
function qMe(o, u) {
  let d = Math.max(1, Math.floor(u) || 1),
    f = u > 0 ? uu(o, d, { hard: !0, trim: !1 }) : o,
    p = [],
    h = 0,
    x = -1,
    b = f.split(`
`);
  for (let T = 0; T < b.length; T++) {
    let S = b[T] ?? "";
    if (S.length === 0) {
      if (
        ((x = o.indexOf(
          `
`,
          x + 1,
        )),
        x !== -1)
      ) {
        let F = x;
        p.push(
          $t({
            text: S,
            startOffset: F,
            isPrecededByNewline: vt(o, F, T === 0),
            endsWithNewline: !0,
          }),
        );
      } else {
        let F = o.length;
        p.push(
          $t({
            text: S,
            startOffset: F,
            isPrecededByNewline: vt(o, F, T === 0),
            endsWithNewline: !1,
          }),
        );
      }
      continue;
    }
    let M = o.indexOf(S, h);
    if (M === -1) {
      let F = h;
      p.push(
        $t({
          text: S,
          startOffset: F,
          isPrecededByNewline: vt(o, F, T === 0),
          endsWithNewline: !1,
        }),
      ),
        (h = F + S.length);
      continue;
    }
    h = M + S.length;
    let N = M + S.length,
      j =
        N < o.length &&
        o[N] ===
          `
`;
    if (j) x = N;
    p.push(
      $t({ text: S, startOffset: M, isPrecededByNewline: vt(o, M, T === 0), endsWithNewline: j }),
    );
  }
  return Object.freeze({ text: o, columns: d, lines: Object.freeze(p) });
}
function Vr(o, u) {
  let d = Nn(u, 0, Math.max(0, o.lines.length - 1));
  return o.lines[d] ?? { text: "", startOffset: 0, isPrecededByNewline: !0, endsWithNewline: !1 };
}
function yki(o, u) {
  if (o.lines.length === 0) return { line: 0, column: 0 };
  let d = Nn(u, 0, o.text.length);
  for (let h = 0; h < o.lines.length; h++) {
    let x = L(o.lines, h),
      b = o.lines[h + 1];
    if (d >= x.startOffset && (!b || d < b.startOffset)) {
      let T = d - x.startOffset,
        S;
      if (x.isPrecededByNewline) S = ct(x.text, T);
      else {
        let M = x.text.length - x.text.trimStart().length;
        if (T < M) S = 0;
        else S = ct(x.text.slice(M), T - M);
      }
      return { line: h, column: S };
    }
  }
  let f = o.lines.length - 1,
    p = L(o.lines, f);
  return { line: f, column: ie(p.text) };
}
function _ki(o, u, d) {
  if (o.lines.length === 0) return 0;
  let f = Vr(o, u);
  if (f.text.length === 0 && f.endsWithNewline) return f.startOffset;
  let p = f.isPrecededByNewline ? 0 : f.text.length - f.text.trimStart().length,
    h = Rt(f.text.slice(p), Math.max(0, d)) + p;
  return f.startOffset + h;
}
function ct(o, u) {
  if (u <= 0) return 0;
  if (u >= o.length) return ie(o);
  return ie(o.slice(0, u));
}
function Rt(o, u) {
  if (u <= 0 || o.length === 0) return 0;
  let d = 0,
    f = 0;
  if (_At.test(o)) {
    for (; f < o.length; f++) if (((d += Los(o.charCodeAt(f))), d > u)) break;
    return f;
  }
  for (let { segment: p } of dd().segment(o)) {
    let h = ie(p);
    if (d + h > u) break;
    (d += h), (f += p.length);
  }
  return f;
}
function vt(o, u, d) {
  if (d) return !0;
  return (
    u > 0 &&
    o[u - 1] ===
      `
`
  );
}
function $t(o) {
  return Object.freeze(o);
}
function Nn(o, u, d) {
  return o < u ? u : o > d ? d : o;
}
V();
import { randomBytes as wt } from "crypto";
import {
  copyFile as bt,
  lstat as zr,
  mkdir as Qt,
  readFile as rt,
  writeFile as Nt,
} from "fs/promises";
import { homedir as Mt, platform as mt } from "os";
import { dirname as Yr, join as $e } from "path";
var P = `
`,
  gt = {
    ghostty: "Ghostty",
    kitty: "Kitty",
    "iTerm.app": "iTerm2",
    WezTerm: "WezTerm",
    WarpTerminal: "Warp",
    "windows-terminal": "Windows Terminal",
  };
function ujn() {
  let o = s.VSCODE_GIT_ASKPASS_MAIN ?? "",
    u = s.PATH ?? "";
  return (
    o.includes(".vscode-server") ||
    o.includes(".cursor-server") ||
    o.includes(".windsurf-server") ||
    o.includes(".devin-server") ||
    u.includes(".vscode-server") ||
    u.includes(".cursor-server") ||
    u.includes(".windsurf-server") ||
    u.includes(".devin-server")
  );
}
function Fps() {
  if (!s.terminal || !(s.terminal in gt)) return null;
  return gt[s.terminal] ?? null;
}
function _t() {
  return "";
}
var qr = { shiftEnter: Jr, scrolling: Zr, gpuOff: rMd };
async function $ps(o, u, d) {
  let f = "",
    p = !0;
  switch (s.terminal) {
    case "Apple_Terminal":
      f = await Qr(u, d);
      break;
    case "vscode":
    case "cursor":
    case "windsurf":
      for (let h of TEn()) f += await qr[h](o, Un(), u);
      break;
    case "alacritty":
      f = await Xr(u);
      break;
    case "zed": {
      let h = await es(u);
      (f = h.message), (p = h.installed);
      break;
    }
    case null:
      break;
  }
  return (
    await Ve((h) => {
      if (p && Hn.includes(s.terminal ?? "")) {
        if (h.shiftEnterKeyBindingInstalled === !0) return h;
        return { ...h, shiftEnterKeyBindingInstalled: !0 };
      } else if (s.terminal === "Apple_Terminal") {
        if (h.optionAsMetaKeyInstalled === !0) return h;
        return { ...h, optionAsMetaKeyInstalled: !0 };
      }
      return h;
    }, d),
    f
  );
}
var Dn =
  'iTerm2 \u2192 Settings \u2192 General \u2192 Selection \u2192 check "Applications in terminal may access clipboard"';
async function nMd(o) {
  let u = Pe.dim(Dn);
  try {
    let { stdout: d, code: f } = await At("defaults", [
      "read",
      "com.googlecode.iterm2",
      "AllowClipboardAccess",
    ]);
    if (f === 0 && d.trim() === "1")
      return `${Ws("success", o)("iTerm2 clipboard access is already on")}${P}${P}`;
    let { code: p } = await At("defaults", [
      "write",
      "com.googlecode.iterm2",
      "AllowClipboardAccess",
      "-bool",
      "true",
    ]);
    if (p !== 0)
      return `${Ws("warning", o)("Couldn't update iTerm2 clipboard setting.")}${P}${u}${P}${P}`;
    return `${Ws("success", o)('Turned on "Applications in terminal may access clipboard" in iTerm2')}${P}${Pe.dim("Restart iTerm2 for this to take effect. Undo: defaults write com.googlecode.iterm2 AllowClipboardAccess -bool false")}${P}${P}`;
  } catch (d) {
    return (
      i(d), `${Ws("warning", o)("Couldn't update iTerm2 clipboard setting.")}${P}${u}${P}${P}`
    );
  }
}
function oMd() {
  return _e().shiftEnterKeyBindingInstalled === !0;
}
var Hn = ["vscode", "cursor", "windsurf", "alacritty", "zed"];
function Kn() {
  return s.terminal === "windows-terminal" && !IA().now("kittyKeyboard");
}
function Fqe() {
  if (s.terminal === "Apple_Terminal" && mt() === "darwin") return !0;
  if (s.terminal && s.terminal in gt) return !Kn();
  return Hn.includes(s.terminal ?? "") && oMd();
}
function Ski() {
  return _e().hasUsedBackslashReturn === !0;
}
function AZa(o) {
  if (!_e().hasUsedBackslashReturn) Ve((d) => ({ ...d, hasUsedBackslashReturn: !0 }), o);
}
async function vjd(o, u, d) {
  let f = sfd();
  if (f !== null) return (o(f), null);
  let p =
      s.TERM_PROGRAM === "tmux"
        ? `Inside tmux, Shift+Enter also needs these lines in ~/.tmux.conf:
  ${Pe.bold("set -s extended-keys on")}
  ${Pe.bold("set -as terminal-features 'xterm*:extkeys'")}
Then run ${Pe.bold("tmux source-file ~/.tmux.conf")}, detach and reattach, and restart Claude Code.`
        : null,
    h = p ?? "No configuration needed. Just use Shift+Enter to add newlines.";
  if (
    mt() === "darwin" &&
    s.__CFBundleIdentifier === "com.googlecode.iterm2" &&
    (s.terminal === "iTerm.app" ||
      s.terminal === "tmux" ||
      s.terminal === "screen" ||
      s.terminal === null)
  ) {
    let T = `${await nMd(u.options.theme)}Shift+Enter is natively supported in iTerm2.

${h}${_t()}`;
    return (o(T), null);
  }
  if (Kn())
    return (
      o(`Shift+Enter needs Windows Terminal 1.25 or later, and this looks like an older version.

To add a newline here, press Ctrl+J, or type a backslash and press Enter. For Shift+Enter, update Windows Terminal, or install Windows Terminal Preview if no update reaches 1.25.`),
      null
    );
  if (s.terminal && s.terminal in gt) {
    let b = `Shift+Enter is natively supported in ${gt[s.terminal]}.

${h}${_t()}`;
    return (o(b), null);
  }
  if (!O9t()) {
    let b = s.terminal || "your current terminal",
      T = E(),
      S = "";
    if (T === "macos")
      S = `   \u2022 macOS: Apple Terminal
`;
    let M =
        s.LC_TERMINAL === "iTerm2"
          ? `${P}${P}You seem to be connected from iTerm2 on another computer. For /copy to reach your clipboard there, on that computer open:${P}${Pe.dim(Dn)}`
          : "",
      N = `Terminal setup can't run from ${b}.

This command sets up Shift+Enter for multi-line prompts.
${Pe.dim("You can already use backslash (\\\\) + return to add newlines.")}

To set up the shortcut (optional):
1. Exit tmux/screen temporarily
2. Run /terminal-setup directly in one of these terminals:
${S}   \u2022 IDE: VSCode, Cursor, Devin Desktop, Zed
   \u2022 Other: Alacritty
3. Return to tmux/screen - settings will persist

${Pe.dim("iTerm2, WezTerm, Ghostty, Kitty, Warp, and Windows Terminal support Shift+Enter natively.")}${p === null ? "" : `${P}${P}${p}`}${M}${_t()}`;
    return (o(N), null);
  }
  let x = await $ps(u.session.host, u.options.theme, u.storageV5);
  return (o(x + _t()), null);
}
var ft = "terminal.integrated.mouseWheelScrollSensitivity",
  pt = 3,
  It = "terminal.integrated.gpuAcceleration",
  Zt = "off";
async function wki(o) {
  let u = Un();
  if (!u || ujn()) return null;
  try {
    let d = await rt($e(await Ups.of(o).pathFor(u), "settings.json"), { encoding: "utf-8" }),
      f = HAt(d),
      p = k(f) ? f[ft] : void 0;
    return { editor: u, sensitivity: typeof p === "number" ? p : null, recommended: pt };
  } catch (d) {
    if (!_n(d)) i(d);
    return { editor: u, sensitivity: null, recommended: pt };
  }
}
function Un() {
  switch (s.terminal) {
    case "vscode":
      return "VSCode";
    case "cursor":
      return "Cursor";
    case "windsurf":
      return "Devin Desktop";
    default:
      return null;
  }
}
class Gn {
  pathFor = Io(
    async (o) => {
      let u = (d) =>
        $e(
          Mt(),
          mt() === "win32"
            ? $e("AppData", "Roaming", d, "User")
            : mt() === "darwin"
              ? $e("Library", "Application Support", d, "User")
              : $e(".config", d, "User"),
        );
      if (o === "VSCode") return u("Code");
      if (o === "Devin Desktop") {
        let d = u("Devin");
        return (await Tp(d)) ? d : u("Windsurf");
      }
      return u(o);
    },
    (o) => `${o}:${Mt()}`,
  );
}
var Ups = new W(() => new Gn());
async function Zr(o, u, d) {
  let f = Pe.dim(`For smoother scrolling, set "${ft}": ${pt} in ${u} settings.`);
  if (ujn()) return `${f}${P}`;
  let p = $e(await Ups.of(o).pathFor(u), "settings.json");
  try {
    let h = "{}",
      x = !1;
    try {
      (h = await rt(p, { encoding: "utf-8" })), (x = !0);
    } catch (S) {
      if (!_n(S)) throw S;
    }
    let b = HAt(h);
    if (!k(b))
      return `${Ws("warning", d)(`${u} settings.json isn't a JSON object; not modifying it.`)}${P}${f}${P}`;
    if (ft in b)
      return `${Ws("success", d)(`${u} ${ft} already set; leaving as-is`)}${P}${Pe.dim(`See ${p}`)}${P}`;
    let T = lza(h, ft, pt);
    if (T === h) return `${Ws("warning", d)(`Couldn't update ${u} settings.json.`)}${P}${f}${P}`;
    if (x) {
      let S = `${p}.${wt(4).toString("hex")}.bak`;
      try {
        await bt(p, S);
      } catch {
        return `${Ws("warning", d)(`Couldn't back up ${u} settings.json; not modifying it.`)}${P}${f}${P}`;
      }
    }
    return (
      await Nt(p, T, { encoding: "utf-8" }),
      `${Ws("success", d)(`Set ${u} terminal scroll sensitivity to ${pt}`)}${P}${Pe.dim(`See ${p}`)}${P}`
    );
  } catch (h) {
    return (
      t(
        `Couldn't update ${u} settings.json at ${p}: ${h instanceof Error ? h.message : String(h)}`,
        { level: "error" },
      ),
      `${Ws("warning", d)(`Couldn't update ${u} settings.json.`)}${P}${f}${P}`
    );
  }
}
async function rMd(o, u, d) {
  let f = Pe.dim(
    `To fix garbled text, set "${It}": "${Zt}" in ${u} settings (undo: set it back to "auto").`,
  );
  if (ujn()) return (a("terminal_setup_gpu_accel", "remote_ssh"), `${f}${P}`);
  let p = $e(await Ups.of(o).pathFor(u), "settings.json");
  try {
    let h = "{}",
      x = !1;
    try {
      (h = await rt(p, { encoding: "utf-8" })), (x = !0);
    } catch (S) {
      if (!_n(S)) throw S;
    }
    let b = HAt(h);
    if (!k(b))
      return (
        a("terminal_setup_gpu_accel", "not_json_object"),
        `${Ws("warning", d)(`${u} settings.json isn't a JSON object; not modifying it.`)}${P}${f}${P}`
      );
    if (b[It] === Zt)
      return (
        c("terminal_setup_gpu_accel"),
        `${Ws("success", d)(`${u} GPU acceleration already off; leaving as-is`)}${P}${Pe.dim(`See ${p}`)}${P}`
      );
    let T = lza(h, It, Zt);
    if (T === h)
      return (
        a("terminal_setup_gpu_accel", "write_failed"),
        `${Ws("warning", d)(`Couldn't update ${u} settings.json.`)}${P}${f}${P}`
      );
    if (x) {
      let S = `${p}.${wt(4).toString("hex")}.bak`;
      try {
        await bt(p, S);
      } catch {
        return (
          a("terminal_setup_gpu_accel", "backup_failed"),
          `${Ws("warning", d)(`Couldn't back up ${u} settings.json; not modifying it.`)}${P}${f}${P}`
        );
      }
    }
    return (
      await Nt(p, T, { encoding: "utf-8" }),
      c("terminal_setup_gpu_accel"),
      `${Ws("success", d)(`Turned off ${u} GPU acceleration to fix garbled text`)}${P}${Pe.dim(`Reload the ${u} window to apply. Undo: set "${It}" back to "auto".`)}${P}${Pe.dim(`See ${p}`)}${P}`
    );
  } catch (h) {
    return (
      a("terminal_setup_gpu_accel", "write_failed"),
      t(
        `Couldn't update ${u} settings.json at ${p}: ${h instanceof Error ? h.message : String(h)}`,
        { level: "error" },
      ),
      `${Ws("warning", d)(`Couldn't update ${u} settings.json.`)}${P}${f}${P}`
    );
  }
}
async function Jr(o, u, d) {
  if (ujn())
    return `${Ws("warning", d)(`Can't install keybindings from a remote ${u} session.`)}${P}${P}${u} keybindings must be installed on your local machine, not the remote server.${P}${P}To install the Shift+Enter keybinding:${P}1. Open ${u} on your local machine (not connected to remote)${P}2. Open the Command Palette (Cmd/Ctrl+Shift+P) \u2192 "Preferences: Open Keyboard Shortcuts (JSON)"${P}3. Add this keybinding (the file must be a JSON array):${P}${P}${Pe.dim(`[
  {
    "key": "shift+enter",
    "command": "workbench.action.terminal.sendSequence",
    "args": { "text": "\\u001b\\r" },
    "when": "terminalFocus"
  }
]`)}${P}`;
  let f = await Ups.of(o).pathFor(u),
    p = $e(f, "keybindings.json");
  try {
    await Qt(f, { recursive: !0 });
    let h = "[]",
      x = [],
      b = !1;
    try {
      (h = await rt(p, { encoding: "utf-8" })), (b = !0), (x = HAt(h) ?? []);
    } catch (N) {
      if (!_n(N)) throw N;
    }
    if (b) {
      let N = wt(4).toString("hex"),
        j = `${p}.${N}.bak`;
      try {
        await bt(p, j);
      } catch {
        return `${Ws("warning", d)(`Couldn't back up your ${u} terminal keybindings, so they weren't changed.`)}${P}${Pe.dim(`See ${p}`)}${P}${Pe.dim(`Backup path: ${j}`)}${P}`;
      }
    }
    let T = {
        key: "shift+enter",
        command: "workbench.action.terminal.sendSequence",
        args: { text: "\x1B\r" },
        when: "terminalFocus",
      },
      S = x.find((N) => N.key === T.key && N.command === T.command && N.when === T.when);
    if (S) {
      let N = Pe.dim(`See ${p}`);
      if (S.args?.text === T.args.text)
        return `${Ws("success", d)(`${u} terminal Shift+Enter key binding already configured`)}${P}${N}${P}`;
      return `${Ws("warning", d)(`${u} already has a Shift+Enter terminal binding with different args; leaving it as-is.`)}${P}${N}${P}`;
    }
    let M = BRd(h, T);
    return (
      await Nt(p, M, { encoding: "utf-8" }),
      `${Ws("success", d)(`Installed ${u} terminal Shift+Enter key binding`)}${P}${Pe.dim(`See ${p}`)}${P}`
    );
  } catch (h) {
    throw (
      t(
        `Failed to install ${u} terminal Shift+Enter keybinding: ${h instanceof Error ? h.message : String(h)}`,
        { level: "error" },
      ),
      Error(`Couldn't install the ${u} terminal Shift+Enter key binding`)
    );
  }
}
var Bps =
  'With it on, the Option key no longer types characters such as \xE9, or on some keyboard layouts @, |, [, ], {, } and backslash. To undo it, uncheck "Use Option as Meta key" in Terminal \u2192 Settings \u2192 Profiles \u2192 Keyboard, for your default and startup profiles.';
async function Wn(o) {
  let { code: u } = await At("/usr/libexec/PlistBuddy", [
    "-c",
    `Add :'Window Settings':'${o}':useOptionAsMetaKey bool true`,
    ubo(),
  ]);
  if (u !== 0) {
    let { code: d } = await At("/usr/libexec/PlistBuddy", [
      "-c",
      `Set :'Window Settings':'${o}':useOptionAsMetaKey true`,
      ubo(),
    ]);
    if (d !== 0)
      return (
        t(`Failed to enable Option as Meta key for Terminal.app profile: ${o}`, { level: "error" }),
        !1
      );
  }
  return !0;
}
async function Fn(o) {
  let { code: u } = await At("/usr/libexec/PlistBuddy", [
    "-c",
    `Add :'Window Settings':'${o}':Bell bool false`,
    ubo(),
  ]);
  if (u !== 0) {
    let { code: d } = await At("/usr/libexec/PlistBuddy", [
      "-c",
      `Set :'Window Settings':'${o}':Bell false`,
      ubo(),
    ]);
    if (d !== 0)
      return (
        t(`Failed to disable audio bell for Terminal.app profile: ${o}`, { level: "error" }), !1
      );
  }
  return !0;
}
async function Qr(o, u) {
  let d = !Vot(),
    f = fh();
  if (d && f)
    return `${Ws("success", o)("No Terminal.app changes needed.")}${P}${Pe.dim("Shift+Return already enters a newline on this macOS version, and screen-reader mode leaves the audible bell setting unchanged.")}${P}`;
  try {
    if (!(await fol(u)))
      throw Error("Couldn't back up Terminal.app preferences, so nothing was changed");
    let { stdout: h, code: x } = await At("defaults", [
      "read",
      "com.apple.Terminal",
      "Default Window Settings",
    ]);
    if (x !== 0 || !h.trim()) throw Error("Couldn't read the default Terminal.app profile");
    let { stdout: b, code: T } = await At("defaults", [
      "read",
      "com.apple.Terminal",
      "Startup Window Settings",
    ]);
    if (T !== 0 || !b.trim()) throw Error("Couldn't read the startup Terminal.app profile");
    let S = !1,
      M = h.trim(),
      N = d ? !1 : await Wn(M),
      j = f ? !1 : await Fn(M);
    if (N || j) S = !0;
    let F = b.trim();
    if (F !== M) {
      let ge = d ? !1 : await Wn(F),
        me = f ? !1 : await Fn(F);
      if (ge || me) S = !0;
    }
    if (!S) {
      if (d) throw Error("Failed to disable audio bell for any Terminal.app profile");
      if (f) throw Error("Failed to enable Option as Meta key for any Terminal.app profile");
      throw Error(
        "Failed to enable Option as Meta key or disable audio bell for any Terminal.app profile",
      );
    }
    await At("killall", ["cfprefsd"]), await cbo(u);
    let J = [Ws("success", o)("Configured Terminal.app settings:")];
    if (!d) J.push(Ws("success", o)('- Turned on "Use Option as Meta key"'), Pe.dim(`  ${Bps}`));
    if (!f) J.push(Ws("success", o)("- Turned off the audible bell"));
    else J.push(Pe.dim("- Left the audible bell setting unchanged (screen-reader mode uses it)"));
    let ee = d
      ? Pe.dim("Shift+Return will now enter a newline.")
      : Pe.dim("Option+Enter will now enter a newline.");
    return `${J.join(P)}${P}${ee}${P}${Pe.dim("Restart Terminal.app to apply the changes.")}${P}`;
  } catch (p) {
    t(`Terminal.app setup failed: ${p instanceof Error ? p.message : String(p)}`, {
      level: "error",
    });
    let h = await Nur(u),
      x = d
        ? "Couldn't disable the audible bell in Terminal.app."
        : `Couldn't enable "Use Option as Meta key" in Terminal.app.`;
    if (h.status === "restored") throw Error(`${x} Your settings have been restored from backup.`);
    else if (h.status === "failed")
      throw Error(
        `${x} Couldn't restore from backup. To restore it yourself, run: defaults import com.apple.Terminal ${h.backupPath}`,
      );
    else throw Error(`${x} No backup was available to restore from.`);
  }
}
async function Xr(o) {
  let d = [],
    f = s.XDG_CONFIG_HOME;
  if (f) d.push($e(f, "alacritty", "alacritty.toml"));
  else d.push($e(Mt(), ".config", "alacritty", "alacritty.toml"));
  if (mt() === "win32") {
    let b = s.APPDATA;
    if (b) d.push($e(b, "alacritty", "alacritty.toml"));
  }
  let p = null,
    h = "",
    x = !1;
  for (let b of d)
    try {
      (h = await rt(b, { encoding: "utf-8" })), (p = b), (x = !0);
      break;
    } catch (T) {
      if (!_n(T)) throw T;
    }
  if (!p) p = d[0] ?? null;
  if (!p) throw Error("Couldn't find where Alacritty keeps its config");
  try {
    if (x) {
      if (h.includes('mods = "Shift"') && h.includes('key = "Return"'))
        return `${Ws("success", o)("Alacritty Shift+Enter key binding already configured")}${P}${Pe.dim(`See ${p}`)}${P}`;
      let T = wt(4).toString("hex"),
        S = `${p}.${T}.bak`;
      try {
        await bt(p, S);
      } catch {
        return `${Ws("warning", o)("Couldn't back up your Alacritty config, so nothing was changed.")}${P}${Pe.dim(`See ${p}`)}${P}${Pe.dim(`Backup path: ${S}`)}${P}`;
      }
    } else await Qt(Yr(p), { recursive: !0 });
    let b = h;
    if (
      h &&
      !h.endsWith(`
`)
    )
      b += `
`;
    return (
      (b += `
[[keyboard.bindings]]
key = "Return"
mods = "Shift"
chars = "\\u001B\\r"
`),
      await Nt(p, b, { encoding: "utf-8" }),
      `${Ws("success", o)("Installed Alacritty Shift+Enter key binding")}${P}${Ws("success", o)("Restart Alacritty if Shift+Enter doesn't work yet")}${P}${Pe.dim(`See ${p}`)}${P}`
    );
  } catch (b) {
    throw (
      t(`Failed to install Alacritty keybinding: ${b instanceof Error ? b.message : String(b)}`, {
        level: "error",
      }),
      Error("Couldn't install the Alacritty Shift+Enter key binding")
    );
  }
}
var Jt = ["terminal::SendText", "\x1B\r"];
function Bn(o) {
  return k(o) && o.context === "Terminal" && k(o.bindings) && "shift-enter" in o.bindings;
}
async function es(o) {
  let u = E() === "linux" ? s.XDG_CONFIG_HOME : void 0,
    d = u ? $e(u, "zed") : $e(Mt(), ".config", "zed"),
    f = $e(d, "keymap.json"),
    p = Pe.dim(`See ${f}`),
    h =
      '{ "context": "Terminal", "bindings": { "shift-enter": ["terminal::SendText", "\\u001b\\r"] } }',
    x = Pe.dim(
      `To add the binding yourself, add this block to the keymap array in ${f}:${P}{ "context": "Terminal", "bindings": { "shift-enter": ["terminal::SendText", "\\u001b\\r"] } }`,
    ),
    b = `${Ws("success", o)("Installed Zed Shift+Enter key binding")}${P}${p}${P}`,
    T = `${Ws("warning", o)("Couldn't read your Zed keymap, so it was left unchanged.")}${P}${x}${P}`,
    S = `${Ws("warning", o)("Your Zed keymap isn't a readable list of keybindings, so it was left unchanged.")}${P}${x}${P}`,
    M = Ws("warning", o)("Your Zed keymap is a symbolic link, so it was left unchanged."),
    N = Pe.dim("Then run /terminal-setup."),
    j = `${M}${P}${x}${P}${N}${P}`,
    F = `${M}${P}${Pe.dim(`To add the binding yourself, put this in ${f}:${P}[{ "context": "Terminal", "bindings": { "shift-enter": ["terminal::SendText", "\\u001b\\r"] } }]`)}${P}${N}${P}`;
  try {
    await Qt(d, { recursive: !0 });
    let J = null,
      ee = null;
    try {
      (ee = await zr(f)), (J = await rt(f, { encoding: "utf-8" }));
    } catch (H) {
      if (!_n(H)) throw H;
      if (!q(H) || ee?.isFile()) return { message: T, installed: !1 };
    }
    let ge =
      ee?.isFile() &&
      ee.uid === process.geteuid?.() &&
      ((ee.mode & 56) === 0 || ee.gid === process.getegid?.())
        ? (ee.mode & 511) | 128
        : void 0;
    if (J === null || qs(J).trim() === "") {
      if (ee?.isSymbolicLink()) return { message: F, installed: !1 };
      return (
        await ox(
          f,
          y([{ context: "Terminal", bindings: { "shift-enter": Jt } }], null, 2) +
            `
`,
          { createMode: ge },
        ),
        { message: b, installed: !0 }
      );
    }
    let me = [],
      xe = qs(J),
      ue = LAt(xe, me, { allowTrailingComma: !0 });
    if (me.length > 0 || !Array.isArray(ue)) return { message: S, installed: !1 };
    if (ue.some(Bn))
      return {
        message: `${Ws("success", o)("Zed Shift+Enter key binding already configured")}${P}${p}${P}`,
        installed: !0,
      };
    if (ee?.isSymbolicLink()) return { message: j, installed: !1 };
    let pe = wt(4).toString("hex"),
      se = `${f}.${pe}.bak`;
    try {
      await bt(f, se);
    } catch (H) {
      return (
        t(`Failed to back up Zed keymap: ${H instanceof Error ? H.message : String(H)}`, {
          level: "error",
        }),
        {
          message: `${Ws("warning", o)("Couldn't back up your Zed keymap; not modifying it.")}${P}${x}${P}`,
          installed: !1,
        }
      );
    }
    let ye = ue.findIndex((H) => k(H) && H.context === "Terminal" && k(H.bindings)),
      ne = { insertSpaces: !0, tabSize: 2 },
      Z = null;
    try {
      let H =
        ye >= 0
          ? apo(xe, [ye, "bindings", "shift-enter"], Jt, { formattingOptions: ne })
          : apo(
              xe,
              [ue.length],
              { context: "Terminal", bindings: { "shift-enter": Jt } },
              { formattingOptions: ne, isArrayInsertion: !0 },
            );
      Z = H.length > 0 ? bFn(xe, H) : null;
    } catch (H) {
      t(`Failed to edit Zed keymap: ${H instanceof Error ? H.message : String(H)}`, {
        level: "error",
      });
    }
    let te = [],
      B = Z === null ? null : LAt(Z, te, { allowTrailingComma: !0 });
    if (Z === null || te.length > 0 || !Array.isArray(B) || !B.some(Bn))
      return {
        message: `${Ws("warning", o)("Couldn't update your Zed keymap, so it was left unchanged.")}${P}${x}${P}`,
        installed: !1,
      };
    return (await ox(f, Z, { createMode: ge }), { message: b, installed: !0 });
  } catch (J) {
    throw (
      t(
        `Failed to install Zed Shift+Enter key binding: ${J instanceof Error ? J.message : String(J)}`,
        { level: "error" },
      ),
      Error("Couldn't install the Zed Shift+Enter key binding")
    );
  }
}
var Wt = /[\u001b\u0080-\u009f]/g,
  jn = "\u2060";
function Xt(o, u, d = uu) {
  let f = xt(o) ? o : ts(o),
    p = !1,
    h = d(f, u, { hard: !0, trim: !1, onFitAsked: () => (p = !0) }).split(`
`),
    x = [],
    b = 0,
    T = !0;
  for (let S of h) {
    if (!f.startsWith(S, b)) return { rows: Vn(o, u), degraded: !0, isFitAsked: p };
    let M = b + S.length,
      N = f.startsWith(
        `\r
`,
        M,
      )
        ? 2
        : f[M] ===
              `
` || f[M] === "\r"
          ? 1
          : 0;
    x.push({ text: o.slice(b, M), startOffset: b, isPrecededByNewline: T, endsWithNewline: N > 0 }),
      (T = N > 0),
      (b = M + N);
  }
  return b === o.length
    ? { rows: x, degraded: !1, isFitAsked: p }
    : { rows: Vn(o, u), degraded: !0, isFitAsked: p };
}
function xt(o) {
  return o.search(Wt) === -1;
}
function ts(o) {
  let u = new zHn();
  return o
    .split(`
`)
    .map((d) =>
      d.search(Wt) === -1
        ? d
        : d
            .split("\r")
            .map((f) =>
              f.search(Wt) === -1
                ? f
                : [...u.feed(f), ...u.flush()]
                    .map((p) =>
                      p.type === "sequence" ? jn.repeat(p.value.length) : p.value.replace(Wt, jn),
                    )
                    .join(""),
            )
            .join("\r"),
    )
    .join(`
`);
}
function Vn(o, u) {
  let d = [],
    f = 0;
  for (let p of o.split(/\r\n|[\n\r]/)) {
    let h = 0,
      x = 0;
    for (let { segment: S, index: M } of dd().segment(p)) {
      let N = ie(S);
      if (x + N > u && M > h)
        d.push({
          text: p.slice(h, M),
          startOffset: f + h,
          isPrecededByNewline: h === 0,
          endsWithNewline: !1,
        }),
          (h = M),
          (x = 0);
      x += N;
    }
    let b = f + p.length,
      T = o.startsWith(
        `\r
`,
        b,
      )
        ? 2
        : b < o.length
          ? 1
          : 0;
    d.push({
      text: p.slice(h),
      startOffset: f + h,
      isPrecededByNewline: h === 0,
      endsWithNewline: T > 0,
    }),
      (f = b + T);
  }
  return d;
}
var ns = /^[\p{L}\p{N}\p{M}_]+$/u,
  rs = /[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu,
  en = 32,
  zn = 256,
  ss =
    /(?:^|[^\p{sc=Han}\p{sc=Hira}\p{sc=Kana}\u30FC\uFF70\uFF9E\uFF9F])[\u30FC\uFF70\uFF9E\uFF9F]/u,
  st = /\s/,
  nn =
    "(?:\\[(?:Pasted text|Image|\\.\\.\\.Truncated text|\u2726 Team setup guide) #\\d+(?: \\+\\d+ lines)?\\.*\\]|\\[\u29C9 [^\\]\\n]+\\])",
  is = new RegExp(nn + "$"),
  qn = new RegExp("^" + nn),
  CZa = (o, u) => o[u] === "[" && qn.test(o.slice(u)),
  Zn = new RegExp(nn, "g");
function RZa(o) {
  return o.replace(Zn, (u) => " ".repeat(u.length));
}
var sKt = (o) => ns.test(o),
  Mxt = (o) => st.test(o),
  Pun = (o) => o.length > 0 && !Mxt(o) && !sKt(o);
class zl {
  measuredText;
  selection;
  offset;
  constructor(o, u = 0, d = 0) {
    this.measuredText = o;
    this.selection = d;
    this.offset = Math.max(0, Math.min(this.text.length, u));
  }
  static fromText(o, u, d = 0, f = 0) {
    return new zl(new yt(o, u - 1), d, f);
  }
  getViewportStartLine(o) {
    if (o === void 0 || o <= 0) return 0;
    let { line: u } = this.getPosition(),
      d = this.measuredText.getWrappedText();
    if (d.length <= o) return 0;
    let f = Math.floor(o / 2),
      p = Math.max(0, u - f),
      h = Math.min(d.length, p + o);
    if (h - p < o) p = Math.max(0, h - o);
    return p;
  }
  getRenderedRowStartOffsets(o) {
    let { startLine: u, endLine: d } = this.getViewportLineRange(o);
    return this.measuredText
      .getWrappedLines()
      .slice(u, d)
      .map((f) => f.displayStartOffset);
  }
  getViewportLineRange(o) {
    let u = this.measuredText.getWrappedLines().length,
      d = this.getViewportStartLine(o),
      f = o !== void 0 && o > 0 ? Math.min(u, d + o) : u;
    return { startLine: d, endLine: f };
  }
  render(o, u, d, f, p, h, x, b, T, S) {
    let M = this.measuredText.getWrappedLines(),
      { startLine: N, endLine: j } = this.getViewportLineRange(p);
    if (h !== void 0) {
      let me = Math.min(h, this.offset),
        xe = Math.max(h, this.offset),
        ue = x ? this.findLogicalLineStart(me) : me,
        pe = x ? this.findLogicalLineEnd(xe) : this.measuredText.nextOffset(xe);
      return M.slice(N, j)
        .map((se, ye) => {
          let ne = (b ?? !1) && (se.endsWithNewline || ye + N === M.length - 1),
            { displayText: Z, displayStartOffset: te } = se,
            B = te + Z.length;
          if (pe <= te || ue >= B) {
            if (te === B && ue <= te && (x ? pe >= B : pe > B)) return (b ?? !1) ? "" : d(" ");
            return ne ? Z : Z.trimEnd();
          }
          if (te === B) return (b ?? !1) ? "" : d(" ");
          let H = Math.max(0, ue - te),
            ce = Math.min(Z.length, pe - te);
          if (b ?? !1) {
            let ae = ne ? Z : Z.trimEnd(),
              we = Math.min(H, ae.length),
              Oe = Math.min(ce, ae.length);
            return (
              ae.slice(0, we) +
              Yn(ae, { from: we, to: Oe }, d, { spans: T ?? [], rowStart: te }) +
              ae.slice(Oe)
            );
          }
          return (
            Z.slice(0, H) +
            Yn(Z, { from: H, to: ce }, d, { spans: T ?? [], rowStart: te }) +
            Z.slice(ce).trimEnd()
          );
        })
        .join(`
`);
    }
    let { line: F, column: J } = this.getDrawnPosition(u, S),
      ee = this.measuredText.getWrappedText(),
      ge = this.measuredText.getWrappedLines();
    return ee
      .slice(N, j)
      .map((me, xe) => {
        let ue = xe + N,
          pe = (b ?? !1) && ((ge[ue]?.endsWithNewline ?? !1) || ue === ee.length - 1),
          se = u ? this.maskedRow(ue, u, S) : me;
        if (F !== ue) return pe ? se : se.trimEnd();
        let ye = "",
          ne = o,
          Z = "";
        if (_At.test(se)) {
          let H = Rt(se, J);
          (ye = se.slice(0, H)), (ne = se[H] ?? o), (Z = se.slice(H + 1));
        } else {
          let H = 0,
            ce = !1;
          for (let { segment: ae } of dd().segment(se)) {
            if (ce) {
              Z += ae;
              continue;
            }
            let we = H + ie(ae);
            if (we > J) (ne = ae), (ce = !0);
            else (H = we), (ye += ae);
          }
        }
        let te,
          B = "";
        if (f && ue === ee.length - 1 && this.isAtEnd() && f.text.length > 0) {
          let H = X7(f.text) || f.text.charAt(0);
          te = o ? d(H) : H;
          let ce = f.text.slice(H.length);
          if (ce.length > 0) B = f.dim(ce);
        } else te = o ? d(ne) : ne;
        if (b && !pe && o === "") return (ye + te + B + Z).trimEnd();
        return ye + te + B + (pe ? Z : Z.trimEnd());
      })
      .join(`
`);
  }
  getDrawnPosition(o, u) {
    let d = this.getPosition();
    return o ? { line: d.line, column: ie(this.maskedRow(d.line, o, u, this.offset)) } : d;
  }
  maskedRow(o, u, d, f = 1 / 0) {
    let p = this.measuredText.getWrappedLines(),
      { displayText: h, displayStartOffset: x } = L(p, o),
      b = Array.from(dd().segment(h)),
      T = o === p.length - 1 && !d ? (b.at(-6)?.index ?? 0) : h.length,
      S = Math.max(0, f - x),
      M = Math.min(T, S);
    return u.repeat(U(b, ({ index: N }) => N < M)) + h.slice(T, S);
  }
  left() {
    if (this.offset === 0) return this;
    let o = this.placeholderEndingAt(this.offset);
    if (o) return new zl(this.measuredText, o.start);
    let u = this.measuredText.prevOffset(this.offset);
    return new zl(this.measuredText, u);
  }
  right() {
    if (this.offset >= this.text.length) return this;
    let o = this.placeholderStartingAt(this.offset);
    if (o) return new zl(this.measuredText, o.end);
    let u = this.measuredText.nextOffset(this.offset);
    return new zl(this.measuredText, Math.min(u, this.text.length));
  }
  placeholderEndingAt(o) {
    if (this.text[o - 1] !== "]") return null;
    let u = this.text.slice(0, o).match(is);
    return u ? { start: o - u[0].length, end: o } : null;
  }
  placeholderStartingAt(o) {
    if (this.text[o] !== "[") return null;
    let u = this.text.slice(o).match(qn);
    return u ? { start: o, end: o + u[0].length } : null;
  }
  placeholderContaining(o) {
    for (let u of this.text.matchAll(Zn)) {
      let d = u.index,
        f = d + u[0].length;
      if (o > d && o < f) return { start: d, end: f };
      if (d >= o) break;
    }
    return null;
  }
  snapOutOfPlaceholder(o, u) {
    let d = this.placeholderContaining(o);
    if (!d) return o;
    return u === "start" ? d.start : d.end;
  }
  up(o = this.getPosition().column) {
    let { line: u } = this.getPosition();
    if (u === 0) return this;
    let d = this.measuredText.getWrappedText()[u - 1];
    if (d === void 0) return this;
    let f = ie(d);
    if (o > f) {
      let h = this.getOffset({ line: u - 1, column: f });
      return new zl(this.measuredText, h, 0);
    }
    let p = this.getOffset({ line: u - 1, column: o });
    return new zl(this.measuredText, p, 0);
  }
  down(o = this.getPosition().column) {
    let { line: u } = this.getPosition();
    if (u >= this.measuredText.lineCount - 1) return this;
    let d = this.measuredText.getWrappedText()[u + 1];
    if (d === void 0) return this;
    let f = ie(d);
    if (o > f) {
      let h = this.getOffset({ line: u + 1, column: f });
      return new zl(this.measuredText, h, 0);
    }
    let p = this.getOffset({ line: u + 1, column: o });
    return new zl(this.measuredText, p, 0);
  }
  startOfCurrentLine() {
    let { line: o } = this.getPosition();
    return new zl(this.measuredText, this.getOffset({ line: o, column: 0 }), 0);
  }
  startOfLine() {
    let { line: o, column: u } = this.getPosition();
    if (u === 0 && o > 0)
      return new zl(this.measuredText, this.getOffset({ line: o - 1, column: 0 }), 0);
    return this.startOfCurrentLine();
  }
  endOfLine() {
    let { line: o } = this.getPosition(),
      u = this.getTypingOffset({ line: o, column: this.measuredText.getLineLength(o) });
    if (this.offset >= u && o < this.measuredText.lineCount - 1) {
      let d = this.getTypingOffset({ line: o + 1, column: this.measuredText.getLineLength(o + 1) });
      return new zl(this.measuredText, d, 0);
    }
    return new zl(this.measuredText, u, 0);
  }
  pastEndOfLine() {
    let { line: o, column: u } = this.getPosition(),
      f =
        u >= this.measuredText.getLineLength(o) && o < this.measuredText.lineCount - 1 ? o + 1 : o,
      p = this.measuredText.getOffsetFromPosition({
        line: f,
        column: this.measuredText.getLineLength(f),
      });
    return new zl(this.measuredText, p, 0);
  }
  findLogicalLineStart(o = this.offset) {
    if (o === 0) return 0;
    let u = this.text.lastIndexOf(
      `
`,
      o - 1,
    );
    return u === -1 ? 0 : u + 1;
  }
  findLogicalLineEnd(o = this.offset) {
    let u = this.text.indexOf(
      `
`,
      o,
    );
    return u === -1 ? this.text.length : u;
  }
  getLogicalLineBounds() {
    return { start: this.findLogicalLineStart(), end: this.findLogicalLineEnd() };
  }
  createCursorWithColumn(o, u, d) {
    let f = u - o,
      p = Math.min(d, f),
      h = o + p,
      x = this.measuredText.snapToGraphemeBoundary(h);
    return new zl(this.measuredText, x, 0);
  }
  endOfLogicalLine() {
    return new zl(this.measuredText, this.findLogicalLineEnd(), 0);
  }
  lastCharInLogicalLine() {
    let o = this.findLogicalLineStart(),
      u = this.findLogicalLineEnd(),
      d = u > o ? this.measuredText.prevOffset(u) : o;
    return new zl(this.measuredText, d, 0);
  }
  startOfLogicalLine() {
    return new zl(this.measuredText, this.findLogicalLineStart(), 0);
  }
  firstNonBlankInLogicalLine() {
    let { start: o, end: u } = this.getLogicalLineBounds(),
      f = this.text.slice(o, u).match(/\S/),
      p = o + (f?.index ?? 0);
    return new zl(this.measuredText, p, 0);
  }
  upLogicalLine() {
    let { start: o } = this.getLogicalLineBounds();
    if (o === 0) return new zl(this.measuredText, 0, 0);
    let u = this.offset - o,
      d = o - 1,
      f = this.findLogicalLineStart(d);
    return this.createCursorWithColumn(f, d, u);
  }
  downLogicalLine() {
    let { start: o, end: u } = this.getLogicalLineBounds();
    if (u >= this.text.length) return new zl(this.measuredText, this.text.length, 0);
    let d = this.offset - o,
      f = u + 1,
      p = this.findLogicalLineEnd(f);
    return this.createCursorWithColumn(f, p, d);
  }
  forwardWord() {
    if (this.isAtEnd()) return this;
    let o = this.placeholderStartingAt(this.offset) ?? this.placeholderContaining(this.offset);
    if (o) return new zl(this.measuredText, o.end);
    let { measuredText: u } = this,
      d = u.wordCutNear(this.offset, -1);
    while (d < this.text.length) {
      let f = u.wordCutNear(Math.max(d, this.offset) + en, 1);
      for (let p of u.getReadlineWordBoundaries(d, f))
        if (p.end > this.offset) {
          let h = this.snapOutOfPlaceholder(p.end, "end");
          return new zl(u, h);
        }
      d = f;
    }
    return new zl(this.measuredText, this.text.length);
  }
  backwardWord() {
    if (this.isAtStart()) return this;
    let o = this.placeholderEndingAt(this.offset) ?? this.placeholderContaining(this.offset);
    if (o) return new zl(this.measuredText, o.start);
    let { measuredText: u } = this,
      d = u.wordCutNear(this.offset, 1);
    while (d > 0) {
      let f = u.wordCutNear(Math.min(d, this.offset) - en, -1),
        p = u.getReadlineWordBoundaries(f, d).findLast(({ start: h }) => h < this.offset);
      if (p) {
        let h = this.snapOutOfPlaceholder(p.start, "start");
        return new zl(u, h);
      }
      d = f;
    }
    return new zl(this.measuredText, 0);
  }
  killWord() {
    let o = this.forwardWord();
    if (o.offset === this.offset) return { cursor: this, killed: "" };
    return this.killRange(this.offset, o.offset);
  }
  backwardKillWord() {
    let o = this.backwardWord();
    if (o.offset === this.offset) return { cursor: this, killed: "" };
    return this.killRange(o.offset, this.offset);
  }
  nextVimWord() {
    if (this.isAtEnd()) return this;
    let o = this.placeholderStartingAt(this.offset) ?? this.placeholderContaining(this.offset);
    if (o) return new zl(this.measuredText, this.skipBlanks(o.end));
    let u = this.offset,
      d = (p) => this.measuredText.nextOffset(p),
      f = this.graphemeAt(u);
    if (!f) return this;
    if (this.isOnEmptyLine(u)) u = d(u);
    else if (sKt(f)) while (u < this.text.length && sKt(this.graphemeAt(u))) u = d(u);
    else if (Pun(f)) while (u < this.text.length && Pun(this.graphemeAt(u))) u = d(u);
    return new zl(this.measuredText, this.snapOutOfPlaceholder(this.skipBlanks(u), "end"));
  }
  skipBlanks(o) {
    let u = o;
    while (u < this.text.length && st.test(this.graphemeAt(u)) && !this.isOnEmptyLine(u))
      u = this.measuredText.nextOffset(u);
    return u;
  }
  isOnEmptyLine(o) {
    return (
      this.text[o] ===
        `
` &&
      (o === 0 ||
        this.text[o - 1] ===
          `
`)
    );
  }
  endOfVimWord() {
    if (this.isAtEnd()) return this;
    let o = this.placeholderStartingAt(this.offset) ?? this.placeholderContaining(this.offset);
    if (o && this.offset < o.end - 1) return new zl(this.measuredText, o.end - 1);
    let u = this.text,
      d = this.offset,
      f = (x) => this.measuredText.nextOffset(x);
    if (this.graphemeAt(d) === "") return this;
    d = f(d);
    while (d < u.length && st.test(this.graphemeAt(d))) d = f(d);
    if (d >= u.length) return new zl(this.measuredText, u.length);
    let p = this.graphemeAt(d);
    if (sKt(p))
      while (d < u.length) {
        let x = f(d);
        if (x >= u.length || !sKt(this.graphemeAt(x))) break;
        d = x;
      }
    else if (Pun(p))
      while (d < u.length) {
        let x = f(d);
        if (x >= u.length || !Pun(this.graphemeAt(x))) break;
        d = x;
      }
    let h = this.placeholderStartingAt(d) ?? this.placeholderContaining(d);
    if (h) d = h.end - 1;
    return new zl(this.measuredText, d);
  }
  prevVimWord() {
    if (this.isAtStart()) return this;
    let o = this.placeholderEndingAt(this.offset);
    if (o) return new zl(this.measuredText, o.start);
    let u = this.placeholderContaining(this.offset);
    if (u) return new zl(this.measuredText, u.start);
    let d = this.offset,
      f = (h) => this.measuredText.prevOffset(h);
    d = f(d);
    while (d > 0 && st.test(this.graphemeAt(d))) d = f(d);
    if (d === 0 && st.test(this.graphemeAt(0))) return new zl(this.measuredText, 0);
    let p = this.graphemeAt(d);
    if (sKt(p))
      while (d > 0) {
        let h = f(d);
        if (!sKt(this.graphemeAt(h))) break;
        d = h;
      }
    else if (Pun(p))
      while (d > 0) {
        let h = f(d);
        if (!Pun(this.graphemeAt(h))) break;
        d = h;
      }
    return new zl(this.measuredText, this.snapOutOfPlaceholder(d, "start"));
  }
  nextWORD() {
    let o = this;
    if (this.isOnEmptyLine(this.offset)) o = this.right();
    else while (!o.isOverWhitespace() && !o.isAtEnd()) o = o.right();
    while (o.isOverWhitespace() && !o.isAtEnd() && !this.isOnEmptyLine(o.offset)) o = o.right();
    return o;
  }
  endOfWORD() {
    if (this.isAtEnd()) return this;
    let o = this.placeholderStartingAt(this.offset) ?? this.placeholderContaining(this.offset);
    if (o && this.offset < o.end - 1) return new zl(this.measuredText, o.end - 1);
    let u = this;
    if (!u.isOverWhitespace() && (u.right().isOverWhitespace() || u.right().isAtEnd()))
      return ((u = u.right()), u.endOfWORD());
    if (u.isOverWhitespace()) {
      while (u.isOverWhitespace() && !u.isAtEnd()) u = u.nextWORD();
      let f = u.placeholderStartingAt(u.offset);
      if (f) return new zl(this.measuredText, f.end - 1);
    }
    while (!u.right().isOverWhitespace() && !u.isAtEnd()) u = u.right();
    return u;
  }
  prevWORD() {
    let o = this;
    if (o.left().isOverWhitespace()) o = o.left();
    while (o.isOverWhitespace() && !o.isAtStart()) o = o.left();
    if (!o.isOverWhitespace()) while (!o.left().isOverWhitespace() && !o.isAtStart()) o = o.left();
    return o;
  }
  modifyText(o, u = "") {
    let d = this.offset,
      f = o.offset,
      p = this.text.slice(f),
      h = this.text.slice(0, d) + u + p,
      x = this.findLogicalLineStart(),
      b = x + (this.text.slice(x, d) + u).normalize("NFC").length,
      T = p.indexOf(`
`),
      S = h.length - (T === -1 ? 0 : p.length - T),
      M = new zl(new yt(h, this.measuredText.columns, { from: x, to: S }), b),
      N = b !== d + u.normalize("NFC").length,
      { measuredText: j, offset: F } = M;
    if (N && j.snapToGraphemeBoundary(F) !== F) return new zl(j, j.nextOffset(F));
    return M;
  }
  insert(o) {
    return this.modifyText(this, o);
  }
  del() {
    if (this.isAtEnd()) return this;
    return this.modifyText(this.right());
  }
  backspace() {
    if (this.isAtStart()) return this;
    return this.left().modifyText(this);
  }
  deleteToLineStart(o) {
    if (
      this.offset > 0 &&
      this.text[this.offset - 1] ===
        `
`
    )
      return {
        cursor: this.left().modifyText(this),
        killed: `
`,
      };
    let u = o ?? this.startOfLine();
    return this.killRange(u.offset, this.offset);
  }
  deleteToLineEnd(o) {
    if (
      this.text[this.offset] ===
      `
`
    )
      return {
        cursor: this.modifyText(this.right()),
        killed: `
`,
      };
    return this.killRange(this.offset, (o ?? this.pastEndOfLine()).offset);
  }
  deleteWORDBefore() {
    if (this.isAtStart()) return { cursor: this, killed: "" };
    return this.killRange(this.prevWORD().offset, this.offset);
  }
  killRange(o, u) {
    let d = this.snapOutOfPlaceholder(o, "start"),
      f = this.snapOutOfPlaceholder(u, "end"),
      p = new zl(this.measuredText, d),
      h = new zl(this.measuredText, f);
    return { cursor: p.modifyText(h), killed: this.text.slice(d, f) };
  }
  graphemeAt(o) {
    if (o >= this.text.length) return "";
    let u = this.measuredText.nextOffset(o);
    return this.text.slice(o, u);
  }
  isOverWhitespace() {
    let o = this.text[this.offset] ?? "";
    return /\s/.test(o);
  }
  equals(o) {
    return this.offset === o.offset && this.measuredText === o.measuredText;
  }
  isAtStart() {
    return this.offset === 0;
  }
  isAtEnd() {
    return this.offset >= this.text.length;
  }
  startOfFirstLine() {
    return new zl(this.measuredText, 0, 0);
  }
  startOfLastLine() {
    let o = this.text.lastIndexOf(`
`);
    if (o === -1) return this.startOfLine();
    return new zl(this.measuredText, o + 1, 0);
  }
  goToLine(o) {
    let u = this.text.split(`
`),
      d = Math.min(Math.max(0, o - 1), u.length - 1),
      f = 0;
    for (let p = 0; p < d; p++) f += (u[p]?.length ?? 0) + 1;
    return new zl(this.measuredText, f, 0);
  }
  get text() {
    return this.measuredText.text;
  }
  getPosition() {
    return this.measuredText.getPositionFromOffset(this.offset);
  }
  getOffset(o) {
    let u = this.measuredText.getOffsetFromPosition(o),
      d = this.measuredText.getWrappedLines()[o.line + 1];
    return u === d?.startOffset ? new zl(this.measuredText, u).left().offset : u;
  }
  getTypingOffset(o) {
    let u = this.measuredText.getOffsetFromPosition(o);
    return st.test(this.text[u - 1] ?? "") ? this.getOffset(o) : u;
  }
  findCharacter(o, u, d = 1) {
    let f = u === "f" || u === "t",
      p = u === "t" || u === "T",
      h = 0;
    if (f) {
      let x = this.findLogicalLineEnd(),
        b = this.measuredText.nextOffset(this.offset);
      while (b < x) {
        if (this.graphemeAt(b) === o) {
          if ((h++, h === d)) return p ? Math.max(this.offset, this.measuredText.prevOffset(b)) : b;
        }
        b = this.measuredText.nextOffset(b);
      }
    } else {
      let x = this.findLogicalLineStart();
      if (this.offset <= x) return null;
      let b = this.measuredText.prevOffset(this.offset);
      while (b >= x) {
        if (this.graphemeAt(b) === o) {
          if ((h++, h === d)) return p ? Math.min(this.offset, this.measuredText.nextOffset(b)) : b;
        }
        if (b === x) break;
        b = this.measuredText.prevOffset(b);
      }
    }
    return null;
  }
}
class tn {
  text;
  startOffset;
  isPrecededByNewline;
  endsWithNewline;
  displayText;
  displayStartOffset;
  constructor(o, u, d, f) {
    this.text = o;
    this.startOffset = u;
    this.isPrecededByNewline = d;
    this.endsWithNewline = f;
    (this.displayText = d ? o : o.trimStart()),
      (this.displayStartOffset = u + (o.length - this.displayText.length));
  }
}
class yt {
  columns;
  _wrappedLines;
  rowSource;
  kept;
  text;
  graphemeBoundaries;
  reach = 8;
  constructor(o, u, d) {
    this.columns = u;
    if (d) {
      let f = o.slice(d.from, d.to),
        p = f.normalize("NFC");
      this.text = p === f ? o : o.slice(0, d.from) + p + o.slice(d.to);
    } else this.text = o.normalize("NFC");
  }
  edited(o, u) {
    let d = this.text,
      f = 0;
    for (
      let T =
        d.indexOf(`
`) + 1;
      T > 0 && o.startsWith(d.slice(f, T), f);
      T =
        d.indexOf(
          `
`,
          f,
        ) + 1
    )
      f = T;
    let p = o.length - d.length,
      h = d.length;
    while (h > f) {
      let T = d.lastIndexOf(
        `
`,
        h - 1,
      );
      if (T < f || T + p < f || !o.startsWith(d.slice(T, h), T + p)) break;
      h = T;
    }
    if (f === 0 && h === d.length) return new yt(o, u);
    let x = h + p + 1,
      b = new yt(o, u, { from: f, to: x });
    if (
      ((this.rowSource ??= !xt(d) ? "text" : Vlt(d) ? "line, checked" : "line, unchecked"),
      this.rowSource === "text")
    ) {
      let T = d.slice(f, h);
      if (xt(T) && !Vlt(T)) b.rowSource = "text";
    } else if (this._wrappedLines && u === this.columns && b.text === o) {
      let T = this.rowSource;
      b.kept = { rows: this._wrappedLines, from: f, to: x, shift: p, source: T };
    }
    return b;
  }
  get wrappedLines() {
    let { kept: o, text: u } = this;
    if (o) {
      this.kept = void 0;
      let { from: d, to: f, shift: p, source: h } = o,
        x = u.slice(d, f),
        b = Vlt(x),
        T = xt(x) && (h === "line, checked" || !b) && Xt(x, this.columns);
      if (
        T &&
        !T.degraded &&
        !T.isFitAsked &&
        (h === "line, unchecked" || b || T.rows.every((S) => ie(S.text) <= this.columns))
      ) {
        if (((this.rowSource = h), f <= u.length)) T.rows.pop();
        let S = [
          [o.rows.filter((M) => M.startOffset < d), 0],
          [T.rows, d],
          [o.rows.filter((M) => M.startOffset + p >= f), p],
        ];
        this._wrappedLines = [];
        for (let [M, N] of S)
          for (let j of M) {
            let F = j.startOffset + N;
            this._wrappedLines.push(
              new tn(u.slice(F, F + j.text.length), F, j.isPrecededByNewline, j.endsWithNewline),
            );
          }
      }
    }
    if (!this._wrappedLines) {
      let { rows: d, degraded: f, isFitAsked: p } = Xt(u, this.columns);
      if (f || p) this.rowSource = "text";
      if (f) os(this.columns, this.text.length);
      this._wrappedLines = d.map(
        (h) => new tn(h.text, h.startOffset, h.isPrecededByNewline, h.endsWithNewline),
      );
    }
    return this._wrappedLines;
  }
  graphemeBoundariesAround(o) {
    let { text: u } = this;
    for (;;) {
      let d = this.graphemeBoundaries;
      if (d && (this.reach === 1 / 0 || (o >= (d[0] ?? NaN) && o < (d.at(-1) ?? NaN)))) return d;
      (this.reach *= 8), (this.graphemeBoundaries = void 0);
      let f = Math.max(0, Math.floor(o) - this.reach);
      while (f > 0 && u[f] !== " " && !rin(u, f)) f--;
      let p = Math.min(u.length, o + this.reach);
      if (2 * (p - f) > u.length || this.reach >= u.length)
        (this.reach = 1 / 0), (f = 0), (p = u.length);
      let h = [];
      for (let { index: x } of dd().segment(u.slice(f, p))) if (x > 0 || f === 0) h.push(f + x);
      if (p === u.length) h.push(u.length);
      else h.pop();
      this.graphemeBoundaries = h;
    }
  }
  wordCutNear(o, u) {
    let { text: d } = this;
    for (let f = o; f > 0 && f < d.length && (f - o) * u < zn; f += u) {
      let p = d[f - 1];
      if (
        p ===
          `
` ||
        ((p === " " || p === "\u3001" || p === "\u3002") &&
          !" \u3000\xAD".includes(d.charAt(f)) &&
          rin(d, f - 1) &&
          rin(d, f))
      )
        return f;
    }
    return (u === 1 ? o > 0 : o >= d.length) ? d.length : 0;
  }
  readlineWordBoundariesCache;
  getReadlineWordBoundaries(o = 0, u = this.text.length) {
    let d = this.text.slice(o, u);
    return this.text.length <= 4 * en || d.length > 3 * zn || ss.test(d)
      ? (this.readlineWordBoundariesCache ??= this.wordsOf(this.text, 0))
      : this.wordsOf(d, o);
  }
  wordsOf(o, u) {
    let d = [];
    if (!gAd(o)) {
      let p = -1;
      for (let h = 0; h <= o.length; h++) {
        let x = o.charCodeAt(h),
          b = x | 32;
        if ((x >= 48 && x <= 57) || (b >= 97 && b <= 122)) {
          if (p === -1) p = h;
        } else if (p !== -1) d.push({ start: u + p, end: u + h }), (p = -1);
      }
      return d;
    }
    let f = !1;
    for (let { segment: p, index: h } of CBa().segment(o))
      for (let x of p.matchAll(rs)) {
        let b = u + h + x.index,
          T = this.snapToGraphemeBoundary(b),
          S = b + x[0].length,
          M = this.snapToGraphemeBoundary(S),
          N = M === S ? S : this.nextOffset(M),
          j = d.at(-1);
        if (j && (T < j.end || (T === j.end && f))) j.end = Math.max(j.end, N);
        else d.push({ start: T, end: N });
        f = N !== S;
      }
    return d;
  }
  binarySearchBoundary(o, u, d) {
    let f = 0,
      p = o.length - 1,
      h = d ? this.text.length : 0;
    while (f <= p) {
      let x = Math.floor((f + p) / 2),
        b = o[x];
      if (b === void 0) break;
      if (d)
        if (b > u) (h = b), (p = x - 1);
        else f = x + 1;
      else if (b < u) (h = b), (f = x + 1);
      else p = x - 1;
    }
    return h;
  }
  getWrappedText() {
    return this.wrappedLines.map((o) => o.displayText);
  }
  getWrappedLines() {
    return this.wrappedLines;
  }
  getLine(o) {
    let u = this.wrappedLines;
    return u[Math.max(0, Math.min(o, u.length - 1))];
  }
  getOffsetFromPosition(o) {
    let u = this.getLine(o.line);
    if (u.text.length === 0 && u.endsWithNewline) return u.startOffset;
    let d = u.displayStartOffset - u.startOffset,
      f = o.column + d,
      p = Rt(u.text, f),
      h = u.startOffset + p;
    return this.snapToGraphemeBoundary(h);
  }
  getLineLength(o) {
    let u = this.getLine(o);
    return ie(u.text);
  }
  getPositionFromOffset(o) {
    let u = this.wrappedLines;
    for (let p = 0; p < u.length; p++) {
      let h = u[p];
      if (h === void 0) continue;
      let x = u[p + 1];
      if (o >= h.startOffset && (!x || o < x.startOffset)) {
        let b = o - h.startOffset,
          T;
        if (h.isPrecededByNewline) T = ct(h.text, b);
        else {
          let S = h.displayStartOffset - h.startOffset;
          if (b < S) T = 0;
          else {
            let M = h.displayText,
              N = b - S;
            T = ct(M, N);
          }
        }
        return { line: p, column: Math.max(0, T) };
      }
    }
    let d = u.length - 1,
      f = this.wrappedLines[d];
    return { line: d, column: ie(f.text) };
  }
  get lineCount() {
    return this.wrappedLines.length;
  }
  nextOffset(o) {
    if (o >= this.text.length - 1) return this.text.length;
    if (rin(this.text, o + 1)) return o + 1;
    let u = this.graphemeBoundariesAround(o);
    return this.binarySearchBoundary(u, o, !0);
  }
  prevOffset(o) {
    if (o <= 1) return 0;
    if (rin(this.text, o - 1)) return o - 1;
    let u = this.graphemeBoundariesAround(o - 1);
    return this.binarySearchBoundary(u, o, !1);
  }
  snapToGraphemeBoundary(o) {
    if (o <= 0) return 0;
    if (o >= this.text.length) return this.text.length;
    if (rin(this.text, o)) return o;
    let u = this.graphemeBoundariesAround(o),
      d = 0,
      f = u.length - 1;
    while (d < f) {
      let p = (d + f + 1) >> 1;
      if (u[p] <= o) d = p;
      else f = p - 1;
    }
    return u[d];
  }
}
function Yn(o, { from: u, to: d }, f, { spans: p, rowStart: h }) {
  let x = u,
    b = "";
  for (let T of p) {
    let S = Math.max(x, T.start - h),
      M = Math.min(d, T.end - h);
    if (M <= S) continue;
    (b += (S > x ? f(o.slice(x, S)) : "") + o.slice(S, M)), (x = M);
  }
  return x === u || d > x ? b + f(o.slice(x, d)) : b;
}
function os(o, u) {
  if (!ll().claim("measured_text_wrap_fallback")) return;
  i(
    new A(
      `Wrapped rows do not tile the text (columns=${o}, length=${u}); fell back to plain hard wrapping`,
      "Wrapped rows do not tile the text; fell back to plain hard wrapping",
    ),
  );
}
class jps {
  last;
  measure(o, u) {
    return ((this.last = this.last?.edited(o, u - 1) ?? zl.fromText(o, u).measuredText), this.last);
  }
}
class Jn {
  prewarmed = !1;
  claim() {
    if (this.prewarmed) return !1;
    return ((this.prewarmed = !0), !0);
  }
  reset() {
    this.prewarmed = !1;
  }
}
var jo = new W(() => new Jn());
function Qn() {}
function Xn(o) {
  return !1;
}
var Edr = 3000,
  Tdr = "Press \u2190 again to go back to agents",
  Wps = "Ambiguous \u2190, press again to detach",
  er = 1000,
  Gps = 150,
  as = 150;
function zps() {
  return {
    editedEmptyAtMs: 0,
    armedAtMs: 0,
    absorbAnchorMs: 0,
    lastQualifiedLeftPressMs: 0,
    attachConfirmArmedAtMs: 0,
    absorbLogged: !1,
  };
}
function Kps(o, u, d, f = lko(u), p = s4e()) {
  if (d !== !0) return "reject";
  let h = (b) => b !== 0 && b >= p;
  if (f) {
    if (h(o.absorbAnchorMs) && u - o.absorbAnchorMs < er) return "attach-absorb";
    if (h(o.attachConfirmArmedAtMs) && u - o.attachConfirmArmedAtMs <= 3000)
      return u - o.attachConfirmArmedAtMs >= as ? "fire" : "attach-absorb";
    return "attach-arm";
  }
  if (h(o.lastQualifiedLeftPressMs) && u - o.lastQualifiedLeftPressMs < Gps) return "absorb";
  if (h(o.armedAtMs) && u - o.armedAtMs <= 3000) return "fire";
  if (h(o.absorbAnchorMs) && u - o.absorbAnchorMs < er) return "absorb";
  return h(o.editedEmptyAtMs) && u - o.editedEmptyAtMs < 2000 ? "arm" : "fire";
}
function Vps(o, u, d) {
  switch (u) {
    case "fire":
      if (o.armedAtMs !== 0) o.editedEmptyAtMs = 0;
      (o.armedAtMs = 0),
        (o.attachConfirmArmedAtMs = 0),
        (o.absorbAnchorMs = d),
        (o.lastQualifiedLeftPressMs = d),
        (o.absorbLogged = !1);
      return;
    case "arm":
      (o.armedAtMs = d),
        (o.absorbAnchorMs = d),
        (o.lastQualifiedLeftPressMs = d),
        (o.absorbLogged = !1);
      return;
    case "absorb":
      if (d - o.lastQualifiedLeftPressMs < Gps) o.absorbAnchorMs = d;
      o.lastQualifiedLeftPressMs = d;
      return;
    case "reject":
      return;
    case "attach-arm":
      o.attachConfirmArmedAtMs = d;
      return;
    case "attach-absorb":
      return;
  }
}
function qps(o, u, d) {
  let f = u - s4e();
  switch (o) {
    case "fire":
      return;
    case "arm":
      l("tengu_left_arrow_blocked", { reason: w("editing-quiet") });
      return;
    case "attach-arm":
      l("tengu_left_arrow_blocked", { reason: w("attach-quiet-hint"), ms_since_stamp: f }),
        t(`leftArrowGesture: attach-quiet hint armed (ms_since_stamp=${f})`, { level: "debug" });
      return;
    case "attach-absorb":
      l("tengu_left_arrow_blocked", { reason: w("attach-quiet"), ms_since_stamp: f }),
        t(`leftArrowGesture: attach-quiet silent absorb (ms_since_stamp=${f})`, { level: "debug" });
      return;
    case "reject":
      if (ll().claim("left_arrow_not_solo_reject"))
        l("tengu_left_arrow_blocked", { reason: w("not-solo") });
      return;
    case "absorb":
      if (d.absorbAnchorMs === u || d.absorbLogged) return;
      d.absorbLogged = !0;
      let p = u - d.absorbAnchorMs;
      l("tengu_left_arrow_blocked", { reason: w("absorb"), ms_since_press: p }),
        t(
          `leftArrowGesture: human-cadence press absorbed, too soon after the last \u2190 that fired or showed the hint (ms_since_press=${p})`,
          { level: "debug" },
        );
      return;
  }
}
var fjn = (o, u) => o.filter((d) => d.start < u),
  Yps = (o, u) => o.normalize("NFC") === o && u.text.normalize("NFC") === u.text;
function ls(o, u, d, f) {
  let p = d === "up" || d === "down",
    h = o.cursorOver(u);
  for (;;) {
    let x = p ? h[d](f) : h[d]();
    if (x.equals(h)) return u;
    let b = x.getPosition().line,
      T = Wna(o.text, x.offset),
      S = (p ? [T, u.measuredText.nextOffset(T), u.measuredText.prevOffset(T)] : [T]).find(
        (M) => M !== u.offset && (!p || o.rowOf(M) === b),
      );
    if (S !== void 0) return new zl(u.measuredText, S);
    h = x;
  }
}
function rn({ buffer: o, texts: u, columns: d, side: f }) {
  if (u.length === 0) return;
  let p = V$o(o, u);
  if (!Yps(o, p)) return;
  let { measuredText: h } = zl.fromText(p.text, d),
    x = (T) => new zl(h, R9t(p, T.offset, f)),
    b = (T) => h.getPositionFromOffset(R9t(p, T, f)).line;
  return {
    text: p,
    cursorOver: x,
    rowOf: b,
    lastRow: () => {
      let T = R9t(p, o.length, "before");
      return h.getPositionFromOffset(
        o.endsWith(`
`)
          ? T
          : h.prevOffset(T),
      ).line;
    },
    rowMoved: (T, S, M) => ls({ text: p, cursorOver: x, rowOf: b }, T, S, M),
  };
}
function pjn({
  buffer: o,
  offset: u,
  texts: d,
  columns: f,
  side: p,
  measured: h = zl.fromText(o, f).measuredText,
}) {
  let x = new zl(h, u),
    b = rn({ buffer: o, texts: d, columns: f, side: p });
  if (b === void 0) return { cursor: x, bufferOffset: (T) => T };
  return { cursor: b.cursorOver(x), bufferOffset: (T) => Wna(b.text, T) };
}
var us = () => {};
function ds(o, u) {
  if (o === "") return;
  if (u !== "") {
    WL("deleted");
    return;
  }
  let d =
    o.trim() === ""
      ? o.includes(`
`)
        ? "new line"
        : o.includes("\t")
          ? "tab"
          : "space"
      : o
          .replaceAll(
            `
`,
            " ",
          )
          .trim();
  WL(d);
}
var cs = new Set([
  "insert",
  "clear",
  "enter",
  "center",
  "undefined",
  "mouse",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "f10",
  "f11",
  "f12",
]);
function ISo() {
  return XFi() && Xn("shift");
}
function tr(o) {
  let u = new Map(o);
  return function (d) {
    return (u.get(d) ?? us)(d);
  };
}
function Adr({
  value: o,
  onChange: u,
  onSubmit: d,
  onExit: f,
  onExitMessage: p,
  onEscapeMessage: h,
  historyOnClear: x = !0,
  onSavedOnClear: b,
  onLeftArrowOnEmpty: T,
  leftArrowConfirmHint: S,
  onHistoryUp: M,
  onHistoryDown: N,
  onHistoryReset: j,
  mask: F = "",
  maskWhole: J = !1,
  multiline: ee = !1,
  disableBackslashReturn: ge = !1,
  clearOnSubmit: me = !0,
  keptBySubmit: xe,
  disableCtrlCClear: ue = !1,
  cursorChar: pe,
  preserveTrailingWhitespace: se = !1,
  invert: ye,
  columns: ne,
  leadingPill: Z,
  measuredBuffer: te,
  disableCursorMovementForUpDownKeys: B = !1,
  disableEscapeDoublePress: H = !1,
  maxVisibleLines: ce,
  externalOffset: ae,
  onOffsetChange: we,
  inputFilter: Oe,
  getPastedContents: Ce,
  getInputMode: ke,
  inlineGhostText: Le,
  dim: Q,
  virtualTexts: re,
  isCursorOnCharacter: Ae = !1,
  editRelay: Me,
  commitEdit: Te,
  selectionAnchor: Ee,
  selectionLinewise: Fe = !1,
}) {
  let le = Ai(),
    he = oDe();
  if (XFi()) Qn();
  let Re = ae,
    Be = we,
    Y = Z?.text ?? "",
    St = oe(
      () =>
        te?.text === Y + o && te.columns === ne - 1 ? te : zl.fromText(Y + o, ne).measuredText,
      [te, Y, o, ne],
    ),
    I = new zl(St, Y.length + Re),
    Vt = Le && Q && Le.insertPosition === Re ? { text: Le.text, dim: Q } : void 0,
    zt = Vt !== void 0 && Re >= o.length,
    Je = oe(
      () =>
        re === void 0 || re.length === 0 || o === "" || F !== ""
          ? void 0
          : rn({
              buffer: Y + o,
              texts: Kot(zt ? fjn(re, o.length) : re, Y.length),
              columns: ne,
              side: Ae ? "after" : "before",
            }),
      [re, o, F, Y, zt, ne, Ae],
    ),
    De = !1,
    Ue,
    Ge = !1,
    Yt = O(void 0),
    je;
  function He(C) {
    return Oe && Ue ? Oe(C, Ue) : C;
  }
  let { addNotification: ot, removeNotification: Qe } = Oi(),
    { storageV5: tt } = Xe(),
    [Ne] = _(zps),
    at = "left-arrow-again-for-agents",
    Ot = O({ key: "Ctrl-C", pending: !1 }),
    _r = hSe(
      (C) => {
        (Ot.current.pending = C), p?.(C, Ot.current.key);
      },
      () => f?.(),
      () => {
        if (!ue && o) u(""), Be(0), j?.();
      },
    );
  function Cn(C) {
    if (!Ot.current.pending) Ot.current.key = C;
    _r();
  }
  let Ir = hSe(
    (C) => {
      if (!C) {
        h?.(!1), Qe("escape-again-to-clear");
        return;
      }
      if (!o) return;
      if (h) {
        h(!0);
        return;
      }
      ot({
        key: "escape-again-to-clear",
        kind: "feedback",
        text: "esc again to clear",
        row1Hint: "Esc again to clear",
        priority: "immediate",
      });
    },
    () => {
      if (o) {
        if (x && F === "" && o.trim() !== "") {
          let C = Ce
              ? io(Ce(), (ve) => ve.type === "text" && (ve.unavailable === !0 || ve.inline === !0))
              : void 0,
            K = ke?.(),
            X = K !== void 0 ? cPt(o, K) : o,
            fe = C ? { display: X, pastedContents: C } : X;
          if (K !== void 0) T3e(fe, tt, { submitMode: K });
          else T3e(fe, tt);
          b?.();
        }
        u(""), Be(0), j?.();
      }
    },
  );
  function Mr() {
    if (I.text === Y && o === "") return (Cn("Ctrl-D"), I);
    return I.del();
  }
  function Sn() {
    if (Y !== "" && I.offset === Y.length) return zl.fromText(I.text.slice(Y.length), ne);
    return I.backspace();
  }
  function lt(C, K) {
    let X = C.startsWith(Y) ? C.slice(Y.length) : C;
    return (
      he.dispatch(F === "" ? { type: "kill", text: X, direction: K } : { type: "interrupt" }),
      ds(X, F),
      X
    );
  }
  function qt() {
    let { cursor: C, killed: K } = I.deleteToLineEnd(Ye("pastEndOfLine"));
    return (lt(K, "append"), C);
  }
  function On() {
    let { cursor: C, killed: K } = I.deleteToLineStart(Ye("startOfLine")),
      X = lt(K, "prepend");
    if (F === "" && X.length >= 3)
      ot({
        key: "kill-paste-hint",
        kind: "hint",
        text: "ctrl+y to paste deleted text",
        row1Hint: "ctrl+y to undo delete",
        priority: "immediate",
        timeoutMs: 5000,
      });
    return C;
  }
  function Nr() {
    let { cursor: C, killed: K } = I.killWord();
    return (lt(K, "append"), C);
  }
  function Wr() {
    let { cursor: C, killed: K } = I.backwardKillWord();
    return (lt(K, "prepend"), C);
  }
  function Fr() {
    let { cursor: C, killed: K } = I.deleteWORDBefore();
    return (lt(K, "prepend"), C);
  }
  function Br() {
    let C = He(Kun(he.state));
    if (C.length > 0) {
      let K = I.offset - Y.length,
        X = I.insert(C);
      return (he.dispatch({ type: "yank", start: K, length: C.length }), X);
    }
    return I;
  }
  function Dr() {
    let C = Kdr(he.state);
    if (!C) return I;
    let { text: K, length: X } = C,
      fe = Y.length + C.start,
      ve = He(K);
    he.dispatch({ type: "yankPop" });
    let dt = I.text.slice(0, fe),
      qe = I.text.slice(fe + X),
      kt = dt + ve + qe,
      Lt = fe + ve.length;
    return (he.dispatch({ type: "updateYankLength", length: ve.length }), zl.fromText(kt, ne, Lt));
  }
  let Hr = tr([
      ["a", () => I.startOfLogicalLine()],
      ["b", () => I.left()],
      ["c", () => (Cn("Ctrl-C"), I)],
      ["d", Mr],
      ["e", () => I.endOfLogicalLine()],
      ["f", () => I.right()],
      ["h", Sn],
      ["k", qt],
      ["n", () => vn()],
      ["p", () => Ln()],
      ["u", On],
      ["w", Fr],
      ["y", Br],
    ]),
    Kr = tr([
      ["b", () => I.backwardWord()],
      ["f", () => I.forwardWord()],
      ["d", Nr],
      ["y", Dr],
    ]);
  function Ur({ meta: C, shift: K }) {
    if (ee && !ge && I.offset > 0 && I.text[I.offset - 1] === "\\")
      return (
        AZa(tt),
        I.backspace().insert(
          He(`
`),
        )
      );
    if (C || K)
      return I.insert(
        He(`
`),
      );
    if (ISo())
      return I.insert(
        He(`
`),
      );
    if (d) d(I.text.slice(Y.length)), (De = !0);
    return I;
  }
  function Et() {
    Ne.editedEmptyAtMs = Date.now();
  }
  function En() {
    if (Ne.armedAtMs === 0) return;
    (Ne.armedAtMs = 0), Qe(at);
  }
  function ze() {
    return Je !== void 0 && I.text === Je.text.draft ? Je : void 0;
  }
  function Ye(C) {
    return ze()?.rowMoved(I, C) ?? I[C]();
  }
  function An() {
    return (ze()?.cursorOver(I) ?? I).getPosition().column;
  }
  function Pn(C) {
    let K = je ?? An(),
      X = ze()?.rowMoved(I, C, K) ?? I[C](K);
    return ((Yt.current = { column: K, landed: X, columns: ne }), X);
  }
  function kn() {
    let C = Ye("endOfLine"),
      K = I.text[I.offset],
      X = (fe) => ze()?.rowOf(fe.offset) ?? fe.getPosition().line;
    return je !== void 0 &&
      An() < je &&
      (K ===
        `
` ||
        K === " ") &&
      X(C) > X(I)
      ? I
      : C;
  }
  function Ln() {
    if (B) return (Et(), M?.(), I);
    let C = ze();
    if (
      M &&
      (C
        ? C.rowOf(I.offset) <= C.rowOf(Y.length)
        : I.getPosition().line <= I.measuredText.getPositionFromOffset(Y.length).line)
    )
      return (Et(), M(), I);
    let K = Pn("up");
    if (!K.equals(I)) return K;
    if (ee) {
      let X = I.upLogicalLine();
      if (!X.equals(I)) return X;
    }
    return I;
  }
  function vn() {
    if (B) return (Et(), N?.(), I);
    let C = ze();
    if (
      N &&
      (C ? C.rowOf(I.offset) >= C.lastRow() : I.getPosition().line >= I.measuredText.lineCount - 1)
    )
      return (Et(), N(), I);
    let K = Pn("down");
    if (!K.equals(I)) return K;
    if (ee) {
      let X = I.downLogicalLine();
      if (!X.equals(I)) return X;
    }
    return I;
  }
  function $n(C) {
    if (C.ctrl && /^[kuw]$/.test(C.shortcutKey)) return !0;
    if (C.meta && !C.ctrl && C.shortcutKey === "d") return !0;
    if (C.key === "backspace" && (C.meta || C.superKey || C.ctrl)) return !0;
    if (C.key === "delete" && (C.meta || C.superKey)) return !0;
    return !1;
  }
  function Rn(C) {
    return (C.ctrl || C.meta) && C.shortcutKey === "y";
  }
  function Gr(C, K) {
    switch (C.name) {
      case "escape":
        if (H) return;
        return (Ir(), I);
      case "left":
        if (C.superKey) return Ye("startOfLine");
        if (C.ctrl || C.meta || C.fn) return I.backwardWord();
        if (T && !C.shift && I.text === Y) {
          let X = Date.now(),
            fe = Kps(Ne, X, C.soloKeypress),
            ve = Ne.armedAtMs === 0 ? void 0 : X - Ne.absorbAnchorMs;
          switch ((Vps(Ne, fe, X), qps(fe, X, Ne), fe)) {
            case "fire":
              return (Qe(at), T(ve), I);
            case "arm":
              return (
                ot({
                  key: at,
                  kind: "feedback",
                  text: S ?? "Press \u2190 again",
                  priority: "immediate",
                  timeoutMs: Edr,
                }),
                I
              );
            case "absorb":
              return I;
            case "attach-arm":
              return (
                ot({ key: at, kind: "feedback", text: Wps, priority: "immediate", timeoutMs: Edr }),
                I
              );
            case "attach-absorb":
              return I;
            case "reject":
              return I.left();
          }
        }
        return I.left();
      case "right":
        if (C.superKey) return kn();
        if (C.ctrl || C.meta || C.fn) return I.forwardWord();
        return I.right();
      case "up":
        if (C.shift || C.ctrl || C.meta) return;
        return Ln();
      case "down":
        if (C.shift || C.ctrl || C.meta) return;
        return vn();
      case "backspace":
        if (C.superKey) return On();
        if (C.meta || C.ctrl) return Wr();
        return Sn();
      case "delete":
        if (C.superKey) return qt();
        if (C.meta) return qt();
        return I.del();
      case "home":
        if (C.ctrl) return;
        return Ye("startOfLine");
      case "end":
        if (C.ctrl) return;
        return kn();
      case "pagedown":
        if (le || C.ctrl) return;
        return Ye("endOfLine");
      case "pageup":
        if (le || C.ctrl) return;
        return Ye("startOfLine");
      case "return":
        if (C.ctrl) return;
        return Ur(C);
      case "enter":
        return I.insert(
          He(`
`),
        );
      case "tab":
        return;
    }
    if (ee && C.ctrl && !C.shift && !C.meta && C.name === "j")
      return I.insert(
        He(`
`),
      );
    if (C.ctrl) return Hr(C.shortcutKey);
    if (C.meta) return Kr(C.shortcutKey) ?? I;
    if (cs.has(C.name)) return;
    if (K.length === 0) return;
    if (ke !== void 0 && I.offset === Y.length && nGn(K) && ke() !== WE(K))
      return ((Ge = !0), I.insert(K).left());
    return I.insert(K);
  }
  let Pt;
  function jr(C) {
    if (Pt !== void 0) {
      if (xe?.() === !0) I = Pt;
      Pt = void 0;
    }
    (Ue = C), (Ge = !1);
    let K = Yt.current;
    (Yt.current = void 0),
      (je =
        K?.columns === ne && K.landed.offset === I.offset && K.landed.text === I.text
          ? K.column
          : void 0);
    let X = Oe ? Oe(C.key, C) : C.key;
    if (X === "" && C.key !== "") {
      C.preventDefault();
      return;
    }
    if (!$n(C) && !Rn(C)) he.dispatch({ type: "interrupt" });
    if (!(C.name === "left" && !C.ctrl && !C.meta && !C.fn && !C.superKey && !C.shift)) En();
    let fe = Gr(C, X);
    if (fe === void 0) return;
    if ((C.preventDefault(), !I.equals(fe))) {
      let ve = fe.text.startsWith(Y);
      if (ve && fe.offset < Y.length) fe = new zl(fe.measuredText, Y.length);
      let dt = I.text.slice(Y.length),
        qe = ve ? fe.text.slice(Y.length) : fe.text,
        kt = fe.offset - (ve ? Y.length : 0);
      if (dt !== "" && qe === "") Ne.editedEmptyAtMs = Date.now();
      if (dt !== qe) {
        let Lt = $n(C) ? "kill" : Rn(C) ? "yank" : void 0,
          Mn = () => (Lt === void 0 ? u(qe) : u(qe, { ringAction: Lt }));
        if (Te !== void 0 && !Ge) Te(Mn);
        else Mn();
      }
      if ((Be(kt), Me?.isRecording() === !0 && !Ge))
        Me.record({
          before: { text: dt, cursor: Math.max(0, I.offset - Y.length) },
          after: { text: qe, cursor: kt },
          key: C,
        });
      if (((I = fe), !ve)) (Y = ""), Z?.onDelete();
    }
    if (De) {
      if (((De = !1), me)) (Pt = I), (I = zl.fromText(Y, ne, Y.length));
    }
  }
  let nt = ze(),
    ut = nt?.cursorOver(I) ?? I,
    In = ut.getDrawnPosition(F, J);
  return {
    handleKeyDown: jr,
    renderedValue: ut.render(
      pe,
      F,
      ye,
      Vt,
      ce,
      Ee === void 0 || Ee === null
        ? void 0
        : nt
          ? R9t(nt.text, Y.length + Ee, "after")
          : Y.length + Ee,
      Fe,
      se,
      nt?.text.spans,
      J,
    ),
    offset: Re,
    setOffset: Be,
    cursorLine: In.line - ut.getViewportStartLine(ce),
    cursorColumn: In.column,
    renderedRowStartOffsets: ut.getRenderedRowStartOffsets(ce),
    shown: nt && { text: nt.text, cursorOffset: ut.offset },
    noteKeystrokeEmptied: () => {
      Ne.editedEmptyAtMs = Date.now();
    },
    disarmLeftArrowConfirm: En,
  };
}
var sn = " \u2581\u2582\u2583\u2584\u2585\u2586\u2587\u2588",
  fs = 0.7,
  ps = 1.8,
  ms = 0.15;
function Oun() {
  let o = am();
  return qv((u) => u.voiceState) === "recording" && !o;
}
function MSo() {
  let o = Oun(),
    u = Eki(),
    [d, f, p] = ku(o ? 50 : null),
    h = qv((F) => {
      if (!o || F.voiceState !== "recording") return 1;
      let J = Math.min((F.voiceAudioLevels.at(-1) ?? 0) * ps, 1),
        ee = u.next(J, fs, F.voiceAudioLevels, f);
      return Math.max(1, Math.min(Math.round(ee * (sn.length - 1)), sn.length - 1));
    }),
    x = qv((F) => o && (F.voiceAudioLevels.at(-1) ?? 0) < ms);
  if ((qv((F) => (o && !p ? F.voiceAudioLevels : null)), !o)) return [d, null];
  let b = ((f / 1000) * 90) % 360,
    T = met() ? xZa(b) : b,
    { r: S, g: M, b: N } = x ? { r: 128, g: 128, b: 128 } : PZa(T),
    j = `#${((S << 16) | (M << 8) | N).toString(16).padStart(6, "0")}`;
  return [d, { char: sn[h], hex: j }];
}
var hs = "clipboard-image-hint",
  gs = 1000,
  ws = 30000,
  nr = {
    id: "clipboard-image-hint",
    deps: (o) => [o.isTerminalFocused, o.canPasteImages, o.addNotification, o.clock],
    setup() {
      let o = null,
        u = 0,
        d = null;
      return ({ isTerminalFocused: f, canPasteImages: p, addNotification: h, clock: x }) => {
        let b = o ?? f;
        if (((o = f), !p || !f || b)) return;
        return (
          d?.(),
          (d = x.setTimeout(async () => {
            d = null;
            let T = Date.now();
            if (T - u < ws) return;
            if (await _cl())
              (u = T),
                h({
                  key: hs,
                  kind: "contextual",
                  offeredAs: "hint",
                  text: `Image in clipboard \xB7 ${aS("chat:imagePaste", "Chat", "ctrl+v")} to paste`,
                  priority: "immediate",
                  timeoutMs: 8000,
                  onOfferAnswer: (S) => {
                    if (!S) u = 0;
                  },
                });
          }, gs)),
          () => {
            d?.(), (d = null);
          }
        );
      };
    },
  };
V();
function Cdr(o, u) {
  let [d] = _(() =>
      o.map((p) => {
        let h = p.setup();
        return {
          effect: typeof h === "function" ? h : h.effect,
          dispose: typeof h === "function" ? void 0 : h.dispose,
          deps: null,
          cleanup: void 0,
        };
      }),
    ),
    f = O(u);
  D(() => {
    f.current = u;
    let p = () => f.current,
      h = [];
    o.forEach((x, b) => {
      let T = d[b];
      if (!T) return;
      let S = x.deps ? x.deps(u) : [];
      if (T.deps !== null && bs(T.deps, S)) return;
      h.push({ slot: T, deps: S });
    });
    for (let { slot: x } of h) x.cleanup?.(), (x.cleanup = void 0);
    for (let { slot: x, deps: b } of h) (x.deps = b), (x.cleanup = x.effect(u, p));
  }),
    D(
      () => () => {
        for (let p of d) p.cleanup?.(), (p.cleanup = void 0), (p.deps = null), p.dispose?.();
      },
      [d],
    );
}
function bs(o, u) {
  if (o.length !== u.length) return !1;
  for (let d = 0; d < o.length; d++) if (!Object.is(o[d], u[d])) return !1;
  return !0;
}
var xs = [nr];
function DSo({ isTerminalFocused: o, canPasteImages: u }) {
  let { addNotification: d } = Oi(),
    f = eo();
  Cdr(xs, { isTerminalFocused: o, canPasteImages: u, addNotification: d, clock: f });
}
V();
import { isDeepStrictEqual as Js } from "util";
V();
import { basename as ys, isAbsolute as Ts } from "path";
var Cs = 50,
  Ss = / (?=["']?(?:\/|[A-Za-z]:\\))/,
  Os = /^(?:\/(?!\/)[^ \r\\/]*(?:\\.[^ \r\\/]*)*\/|[A-Za-z]:\\|\\\\)[^\r]*$/,
  Es = /^(["'])(?:\/[^/\r]+\/|[A-Za-z]:\\|\\\\)[^\r]*\1$/,
  As = /[^\\] /,
  rr = /\/TemporaryItems\/.*screencaptureui.*\/Screenshot/i;
function sr() {
  return du(ht());
}
function mjn({
  onPaste: o,
  handleKeyDown: u,
  keepsImagePaths: d,
  onImagePaste: f,
  onUnreadImagePaste: p,
  onImageReadStart: h,
}) {
  let x = eo(),
    b = Se(QH),
    [T, S] = _(!1),
    M = O(!0),
    N = O(!1),
    j = O(!1),
    [F, J] = _(0),
    ee = oe(() => E() === "macos", []),
    ge = oe(() => E() === "wsl", []);
  D(
    () => () => {
      M.current = !1;
    },
    [],
  );
  let me = Or(() => {
    u(
      new o5({
        kind: "key",
        name: "return",
        fn: !1,
        ctrl: !1,
        meta: !1,
        shift: !1,
        option: !1,
        super: !1,
        sequence: "\r",
        raw: "\r",
        col: void 0,
        row: void 0,
      }),
    );
  });
  D(() => {
    if (F === 0) return;
    return x.setTimeout(() => {
      if (((N.current = !1), j.current)) (j.current = !1), me();
    }, 0);
  }, [F, x]);
  let xe = be(() => {
      if (!f || !M.current) return;
      m4e(sr())
        .then((B) => {
          if (B && M.current) f(B.base64, { mediaType: B.mediaType, dimensions: B.dimensions });
        })
        .catch((B) => {
          if (M.current) m("input_image_paste", "clipboard_read_failed"), i(B);
        })
        .finally(() => {
          se();
        });
    }, [f]),
    ue = wee(xe, Cs);
  function pe(B) {
    if (o) {
      o(B);
      return;
    }
    u(
      new o5({
        kind: "key",
        name: void 0,
        fn: !1,
        ctrl: !1,
        meta: !1,
        shift: !1,
        option: !1,
        super: !1,
        sequence: B,
        raw: B,
        col: void 0,
        row: void 0,
      }),
    );
  }
  function se() {
    if (!M.current) return;
    (N.current = !1), (j.current = !1), S(!1);
  }
  function ye() {
    S(!1), J((B) => B + 1);
  }
  function ne(B, H = B.length === 0, ce = B.endsWith("[I") || B.endsWith("[O")) {
    N.current = !0;
    let ae = ce ? B.replace(/\[[IO]$/, "") : B;
    if (H && (ee || ge) && f) {
      h?.(), ue();
      return;
    }
    if (H && f) p?.();
    let we = [],
      Oe = [],
      Ce = Scl(ae)
        ? ae.split(`
`)
        : [];
    for (let ke of Ce) {
      let Le = ke.split(Ss).filter((Q) => Q.trim());
      if (
        Le.length > 1 &&
        !Le.every((Q) => {
          let re = Q.trim();
          return Es.test(re) || (Os.test(re) && (!As.test(re) || TPi(re)));
        })
      ) {
        Oe.push(ke);
        continue;
      }
      for (let Q of Le)
        if (TPi(Q)) Oe.push(we.length), we.push(Q);
        else Oe.push(Q);
    }
    if (f && we.some((ke) => CPi(ke) !== null) && !d?.()) {
      h?.();
      let ke = we.some((re) => rr.test(re)),
        Le = sr(),
        Q = [];
      Promise.all(
        we.map((re) =>
          wcl(re, Le, async (Ae) => {
            let Me = await pNd(
              Ae,
              () => {
                let Te = b?.getState().toolPermissionContext;
                return Te ? [Te, mNd(Te)] : [];
              },
              (Te, Ee) => E9n(Te, Ee, "person"),
            );
            if (typeof Me !== "string") Q.push(Ae);
            return Me;
          }),
        ),
      )
        .then(async (re) => {
          if (Q.length > 0) {
            let { recordPastedFile: Ae } = await import("/$bunfs/root/chunk-qh40sq9d.js");
            await Promise.all(Q.map(Ae));
          }
          return re;
        })
        .then((re) => {
          if (!M.current) return;
          let Ae = re.includes("refused"),
            Me = we.every((le) => Ts(APi(le) ?? "")),
            Te = re.filter((le) => le !== null && le !== "refused"),
            Ee = Te.length === 0 && ke && ee && !Ae && Me,
            Fe = Oe.flatMap((le) => {
              if (typeof le === "string") return [le];
              let he = we[le] ?? "";
              return (re[le] === null || re[le] === "refused") && !(Ee && rr.test(he)) ? [he] : [];
            }).join(`
`);
          if (Te.length > 0) {
            for (let [le, he] of Te.entries()) {
              let Re = ys(he.path);
              f(he.base64, {
                mediaType: he.mediaType,
                filename: Re,
                dimensions: he.dimensions,
                sourcePath: he.path,
                continuesGesture: le > 0,
              });
            }
            if (Fe) pe(Fe);
            se();
          } else if (Ee) {
            if (Fe) pe(Fe);
            ue();
          } else a("input_image_drag", Ae ? "read_withheld" : "read_failed"), pe(ae), se();
        })
        .catch((re) => {
          if (!M.current) return;
          m("input_image_drag", "read_threw"),
            t(`Image paste read failed: ${re instanceof Error ? re.message : String(re)}`, {
              level: "error",
            }),
            pe(ae),
            se();
        });
      return;
    }
    pe(ae), ye();
  }
  function Z(B) {
    B.preventDefault(), S(!0), ne(B.text, B.rawEmpty, B.rawEndedWithFocusTail);
  }
  function te(B) {
    let H = !B.ctrl && (B.shift || B.meta);
    if (N.current && B.name === "return" && !H) {
      B.preventDefault(), (j.current = !0);
      return;
    }
    if ((o || f) && !B.ctrl && B.key.length > $U && !B.defaultPrevented) {
      B.preventDefault(), S(!0);
      let ce = new Bqe(B.key);
      ne(ce.text, ce.rawEmpty, ce.rawEndedWithFocusTail);
      return;
    }
    u(B);
  }
  return { handleKeyDown: te, handlePaste: Z, isPasting: T };
}
V();
function hjn(o) {
  let M = v(3),
    { char: u, index: d, glimmerIndex: f, messageColor: p, shimmerColor: h } = o,
    x = d === f,
    b = Math.abs(d - f) === 1;
  const S = x || b ? h : p;
  let N;
  if (M[0] !== u || M[1] !== S)
    (N = e(n, { color: S, children: u })), (M[0] = u), (M[1] = S), (M[2] = N);
  else N = M[2];
  return N;
}
function Ys(Me) {
  return Me.shimmerColor;
}
function Zs(Te) {
  return Te.highlight?.shimmerColor;
}
function Dt(o) {
  let p = v(23),
    { text: u, highlights: d } = o,
    f;
  if (p[0] !== d || p[1] !== u) {
    j: {
      let h = zna(u, d);
      let x = [[]];
      let b = 0;
      for (const T of h) {
        let S = T.text.split(`
`);
        for (const [M, N] of S.entries()) {
          if (M > 0) x.push([]), (b = b + 1);
          if (N.length > 0) L(x, x.length - 1).push({ text: N, highlight: T.highlight, start: b });
          b = b + N.length;
        }
      }
      if (!d.some(Ys)) {
        f = { lines: x, glimmerAt: void 0 };
        break j;
      }
      let F, J;
      if (p[3] !== d) {
        J = Infinity;
        F = -Infinity;
        for (const ee of d) {
          if (ee.shimmerColor) (J = Math.min(J, ee.start)), (F = Math.max(F, ee.end));
        }
        (p[3] = d), (p[4] = F), (p[5] = J);
      } else (F = p[4]), (J = p[5]);
      let ge = x.flat().filter(Zs);
      let me;
      if (p[6] !== F || p[7] !== x || p[8] !== J || p[9] !== ge)
        (me = {
          lines: x,
          glimmerAt(xe) {
            let ue = J - 10 + (Math.floor(xe / 50) % (F - J + 20));
            return ge.some((pe) => ue >= pe.start - 1 && ue <= pe.start + pe.text.length)
              ? ue
              : $qe;
          },
        }),
          (p[6] = F),
          (p[7] = x),
          (p[8] = J),
          (p[9] = ge),
          (p[10] = me);
      else me = p[10];
      f = me;
    }
    (p[0] = d), (p[1] = u), (p[2] = f);
  } else f = p[2];
  let { lines: se, glimmerAt: ye } = f,
    ne = am(),
    Z = ye !== void 0 && !ne,
    [te, B] = ku(Z ? 50 : null, !0, ye),
    me;
  if (p[11] !== Z || p[12] !== ye || p[13] !== B)
    (me = Z ? ye(B) : $qe), (p[11] = Z), (p[12] = ye), (p[13] = B), (p[14] = me);
  else me = p[14];
  let H = me,
    ce;
  if (p[15] !== H || p[16] !== se) {
    let ae;
    if (p[18] !== H)
      (ae = (we, Oe) =>
        e(
          g,
          {
            children:
              we.length === 0
                ? e(n, { children: " " })
                : we.map((Ce, ke) => {
                    let { color: Le, shimmerColor: Q } = Ce.highlight ?? {};
                    if (Q && Le) {
                      return e(
                        n,
                        {
                          dangerouslyAllowHiddenCharacters: !0,
                          children: Ce.text
                            .split("")
                            .map((re, Ae) =>
                              e(
                                hjn,
                                {
                                  char: re,
                                  index: Ce.start + Ae,
                                  glimmerIndex: H,
                                  messageColor: Le,
                                  shimmerColor: Q,
                                },
                                Ae,
                              ),
                            ),
                        },
                        ke,
                      );
                    }
                    return e(
                      n,
                      {
                        dangerouslyAllowHiddenCharacters: !0,
                        color: Ce.highlight?.color,
                        backgroundColor: Ce.highlight?.backgroundColor,
                        dimColor: Ce.highlight?.dimColor,
                        bold: Ce.highlight?.bold,
                        italic: Ce.highlight?.italic,
                        underline: Ce.highlight?.underline,
                        strikethrough: Ce.highlight?.strikethrough,
                        children: e(Ro, { children: Ce.text }),
                      },
                      ke,
                    );
                  }),
          },
          Oe,
        )),
        (p[18] = H),
        (p[19] = ae);
    else ae = p[19];
    ce = se.map(ae);
    (p[15] = H), (p[16] = se), (p[17] = ce);
  } else ce = p[17];
  let ae;
  if (p[20] !== te || p[21] !== ce)
    (ae = e(g, { ref: te, flexDirection: "column", children: ce })),
      (p[20] = te),
      (p[21] = ce),
      (p[22] = ae);
  else ae = p[22];
  return ae;
}
function yi(at) {
  return at.isCaretCell;
}
function gjn(o) {
  let xe = v(13),
    {
      inputState: u,
      children: d,
      terminalFocus: f,
      invert: p,
      hidePlaceholderText: h,
      cursorCellPainted: x,
      ...b
    } = o,
    { handleKeyDown: T, renderedValue: S, cursorLine: M, cursorColumn: N } = u,
    j =
      b.focus && b.showCursor && b.parkCursor !== !1 ? { line: M, column: N, visible: !x } : void 0,
    {
      handleKeyDown: J,
      handlePaste: ee,
      isPasting: ge,
    } = mjn({
      keepsImagePaths: () => b.getInputMode?.() === "bash",
      onPaste: b.onPaste,
      handleKeyDown: (F) => {
        if ((b.onKeyDownBefore?.(F), F.defaultPrevented || F.didStopImmediatePropagation())) {
          return;
        }
        T(F);
      },
      onImagePaste: b.onImagePaste,
      onUnreadImagePaste: b.onUnreadImagePaste,
      onImageReadStart: b.onImageReadStart,
    }),
    { onIsPastingChange: me } = b;
  D(() => {
    if (me) me(ge);
  }, [ge, me]);
  let ue;
  if (xe[0] === R) (ue = kee()), (xe[0] = ue);
  else ue = xe[0];
  let pe = ue,
    se = et(),
    ye = eN(),
    [ne] = hi(),
    Z;
  if (xe[1] !== ne) (Z = tRo() ?? ne), (xe[1] = ne), (xe[2] = Z);
  else Z = xe[2];
  let te;
  if (xe[3] !== Z) (te = _Re(Z)), (xe[3] = Z), (xe[4] = te);
  else te = xe[4];
  let B = !te,
    { showPlaceholder: H, renderedPlaceholder: ce } = $r({
      placeholder: b.placeholder,
      value: b.value,
      showCursor: b.showCursor && !pe,
      focus: b.focus,
      terminalFocus: f,
      invert: p,
      hidePlaceholderText: h || se,
    }),
    ae = H ? ce : void 0,
    we = b.focus !== !1,
    Oe = O(null);
  wC(Oe, we);
  let Ce = {
      ref: Oe,
      autoFocus: we,
      disabled: !we,
      caret: j,
      onKeyDown: J,
      onPaste: ee,
      allowPrintableKeybindings: b.allowPrintableKeybindings,
    },
    ke = (b.value && b.value.trim().indexOf(" ") === -1) || (b.value && b.value.endsWith(" ")),
    Le = Boolean(b.argumentHint && b.value && ke && b.value.startsWith("/")),
    Q = u.shown,
    re =
      Q && b.showCursor
        ? {
            start: Q.cursorOffset,
            end: Q.cursorOffset + X7(Q.text.text.slice(Q.cursorOffset)).length,
          }
        : void 0,
    Ae;
  if (xe[5] !== Q)
    (Ae = Q !== void 0 && Q.text.spans.some((Me) => Me.start === Q.cursorOffset)),
      (xe[5] = Q),
      (xe[6] = Ae);
  else Ae = xe[6];
  let Te = Ae,
    Fe =
      b.showCursor && b.highlights && !Te
        ? b.highlights.filter(
            (Ee) =>
              Ee.isCaretCell ||
              Ee.dimColor ||
              b.cursorOffset < Ee.start ||
              b.cursorOffset >= Ee.end,
          )
        : b.highlights,
    le = b.leadingPill?.text ?? "",
    Re = le
      ? [
          { start: 0, end: le.length - 1, color: "ide", priority: 30 },
          ...(Fe ?? []).map((he) => ({
            ...he,
            start: he.start + le.length,
            end: he.end + le.length,
          })),
        ]
      : Fe,
    Be = Q ? [...Kna(Re ?? [], Q.text), ...Vna(Q.text, re)] : Re,
    Y = u.renderedRowStartOffsets[u.cursorLine] ?? 0,
    St = (Q?.cursorOffset ?? le.length + b.cursorOffset) < Y,
    I = Be?.some(yi) ?? !1,
    Vt =
      I &&
      ((f && (x || St)) || (!Te && /[\r\n]/.test(b.value.normalize("NFC")[b.cursorOffset] ?? ""))),
    zt =
      St && I && f && u.renderedRowStartOffsets[u.cursorLine + 1] !== Y
        ? {
            start: Y,
            end: Y + X7((Q?.text.text ?? (le + b.value).normalize("NFC")).slice(Y)).length,
          }
        : void 0,
    Ue = Be?.flatMap((Je) => kEn(Je, Je.tintBeneath ?? Je, zt)).flatMap((De) =>
      !De.isCaretCell ? [De] : Vt ? jna(De) : [f ? vr(De, ye, B) : De],
    ),
    Ge = Ue && Ue.length > 0 ? Gna(Ue, S, u.renderedRowStartOffsets) : Ue;
  if (Ge && Ge.length > 0 && !ae && !se) {
    return r(tDe, {
      ...Ce,
      children: [
        e(g, {
          flexShrink: 0,
          "aria-preserve-whitespace": !0,
          children: e(Dt, { text: S, highlights: Ge }),
        }),
        Le &&
          r(n, {
            dimColor: !0,
            wrap: "truncate-end",
            children: [b.value.endsWith(" ") ? "" : " ", b.argumentHint],
          }),
        d,
      ],
    });
  }
  const je = n,
    He = "truncate-end",
    ot = b.dimColor,
    Qe = ae
      ? r(de, {
          children: [le ? e(n, { color: "ide", children: le }) : null, e(Ro, { children: ae })],
        })
      : e(n, {
          "aria-preserve-whitespace": !0,
          dangerouslyAllowHiddenCharacters: !0,
          children: e(Ro, { children: S }),
        }),
    tt = Le && r(n, { dimColor: !0, children: [b.value.endsWith(" ") ? "" : " ", b.argumentHint] });
  let Ne;
  if (xe[7] !== je || xe[8] !== d || xe[9] !== b || xe[10] !== Qe || xe[11] !== tt)
    (Ne = r(je, { wrap: He, dimColor: ot, children: [Qe, tt, d] })),
      (xe[7] = je),
      (xe[8] = d),
      (xe[9] = b),
      (xe[10] = Qe),
      (xe[11] = tt),
      (xe[12] = Ne);
  else Ne = xe[12];
  return e(tDe, { ...Ce, children: Ne });
}
function vr(o, u, d) {
  let f = o.dimColor ? "inactive" : o.color;
  if (f === void 0 && o.backgroundColor === void 0) return o;
  let [p] = new m0r()
    .feed(
      Ws(
        f ?? (d ? "#ffffff" : "#000000"),
        u,
      )(Ws(o.backgroundColor ?? (d ? "#000000" : "#ffffff"), u, "background")("x")),
    )
    .flatMap((h) => (h.type === "text" ? [h.style] : []));
  if (p === void 0 || !Js(p.fg, p.bg)) return o;
  return f === void 0 ? { ...o, backgroundColor: void 0 } : { ...o, color: void 0, dimColor: !1 };
}
function $r({
  placeholder: o,
  value: u,
  showCursor: d,
  focus: f,
  terminalFocus: p,
  invert: h = Sue,
  hidePlaceholderText: x,
}) {
  let b = void 0;
  if (o) {
    if (x) b = d && f && p ? h(" ") : "";
    else if (((b = Pe.dim(o)), d && f && p))
      b = o.length > 0 ? h(o.charAt(0)) + Pe.dim(o.slice(1)) : h(" ");
  }
  let T = u.length === 0 && Boolean(o);
  return { renderedPlaceholder: b, showPlaceholder: T };
}
function Ri(Y) {
  return Y.voiceState;
}
function _i(St) {
  return St;
}
function Ii(I) {
  return I;
}
function kP(o) {
  let f = v(64),
    [u] = hi(),
    d = sh(),
    p;
  if (f[0] === R) (p = kee()), (f[0] = p);
  else p = f[0];
  let h = p,
    x = et(),
    T = qv(Ri) === "recording",
    [S, M] = MSo();
  const N = !!o.onImagePaste;
  let j;
  if (f[1] !== d || f[2] !== N)
    (j = { isTerminalFocused: d, canPasteImages: N }), (f[1] = d), (f[2] = N), (f[3] = j);
  else j = f[3];
  DSo(j);
  let F;
  if (f[4] !== o.focus || f[5] !== o.onSubmit)
    (F = o.focus === !1 ? null : [{ on: "enter", hint: o.onSubmit ? "submit" : "" }]),
      (f[4] = o.focus),
      (f[5] = o.onSubmit),
      (f[6] = F);
  else F = f[6];
  let J;
  if (f[7] === R) (J = { isTyping: !0 }), (f[7] = J);
  else J = f[7];
  Ql(F, J);
  let ee;
  if (f[8] !== M || f[9] !== d)
    (ee = !d ? _i : M ? () => Pe.hex(M.hex)(M.char) : h ? Ii : Sue),
      (f[8] = M),
      (f[9] = d),
      (f[10] = ee);
  else ee = f[10];
  let ge = ee;
  const {
      value: me,
      onChange: xe,
      onSubmit: ue,
      onExit: pe,
      onExitMessage: se,
      onEscapeMessage: ye,
      historyOnClear: ne,
      onSavedOnClear: Z,
      onLeftArrowOnEmpty: te,
      leftArrowConfirmHint: B,
      onHistoryReset: H,
      onHistoryUp: ce,
      onHistoryDown: ae,
      focus: we,
      mask: Oe,
      maskWhole: Ce,
      multiline: ke,
      disableBackslashReturn: Le,
      clearOnSubmit: Q,
      keptBySubmit: re,
      disableCtrlCClear: Ae,
    } = o,
    Me = o.showCursor && !x ? " " : "";
  let Te;
  if (f[11] !== u) (Te = Ws("text", u)), (f[11] = u), (f[12] = Te);
  else Te = f[12];
  const Ee = x ? void 0 : o.virtualTexts;
  let Fe;
  if (
    f[13] !== ge ||
    f[14] !== x ||
    f[15] !== o.clearOnSubmit ||
    f[16] !== o.columns ||
    f[17] !== o.commitEdit ||
    f[18] !== o.cursorOffset ||
    f[19] !== o.disableBackslashReturn ||
    f[20] !== o.disableCtrlCClear ||
    f[21] !== o.disableCursorMovementForUpDownKeys ||
    f[22] !== o.disableEscapeDoublePress ||
    f[23] !== o.editRelay ||
    f[24] !== o.focus ||
    f[25] !== o.getInputMode ||
    f[26] !== o.getPastedContents ||
    f[27] !== o.historyOnClear ||
    f[28] !== o.inlineGhostText ||
    f[29] !== o.inputFilter ||
    f[30] !== o.keptBySubmit ||
    f[31] !== o.leadingPill ||
    f[32] !== o.leftArrowConfirmHint ||
    f[33] !== o.mask ||
    f[34] !== o.maskWhole ||
    f[35] !== o.maxVisibleLines ||
    f[36] !== o.measuredBuffer ||
    f[37] !== o.multiline ||
    f[38] !== o.onChange ||
    f[39] !== o.onChangeCursorOffset ||
    f[40] !== o.onEscapeMessage ||
    f[41] !== o.onExit ||
    f[42] !== o.onExitMessage ||
    f[43] !== o.onHistoryDown ||
    f[44] !== o.onHistoryReset ||
    f[45] !== o.onHistoryUp ||
    f[46] !== o.onLeftArrowOnEmpty ||
    f[47] !== o.onSavedOnClear ||
    f[48] !== o.onSubmit ||
    f[49] !== o.value ||
    f[50] !== Me ||
    f[51] !== Te ||
    f[52] !== Ee
  )
    (Fe = {
      value: me,
      onChange: xe,
      onSubmit: ue,
      onExit: pe,
      onExitMessage: se,
      onEscapeMessage: ye,
      historyOnClear: ne,
      onSavedOnClear: Z,
      onLeftArrowOnEmpty: te,
      leftArrowConfirmHint: B,
      onHistoryReset: H,
      onHistoryUp: ce,
      onHistoryDown: ae,
      focus: we,
      mask: Oe,
      maskWhole: Ce,
      multiline: ke,
      disableBackslashReturn: Le,
      clearOnSubmit: Q,
      keptBySubmit: re,
      disableCtrlCClear: Ae,
      cursorChar: Me,
      preserveTrailingWhitespace: x,
      invert: ge,
      themeText: Te,
      columns: o.columns,
      leadingPill: o.leadingPill,
      measuredBuffer: o.measuredBuffer,
      maxVisibleLines: o.maxVisibleLines,
      disableCursorMovementForUpDownKeys: o.disableCursorMovementForUpDownKeys,
      disableEscapeDoublePress: o.disableEscapeDoublePress,
      externalOffset: o.cursorOffset,
      onOffsetChange: o.onChangeCursorOffset,
      inputFilter: o.inputFilter,
      editRelay: o.editRelay,
      commitEdit: o.commitEdit,
      getPastedContents: o.getPastedContents,
      getInputMode: o.getInputMode,
      inlineGhostText: o.inlineGhostText,
      dim: Pe.dim,
      virtualTexts: Ee,
    }),
      (f[13] = ge),
      (f[14] = x),
      (f[15] = o.clearOnSubmit),
      (f[16] = o.columns),
      (f[17] = o.commitEdit),
      (f[18] = o.cursorOffset),
      (f[19] = o.disableBackslashReturn),
      (f[20] = o.disableCtrlCClear),
      (f[21] = o.disableCursorMovementForUpDownKeys),
      (f[22] = o.disableEscapeDoublePress),
      (f[23] = o.editRelay),
      (f[24] = o.focus),
      (f[25] = o.getInputMode),
      (f[26] = o.getPastedContents),
      (f[27] = o.historyOnClear),
      (f[28] = o.inlineGhostText),
      (f[29] = o.inputFilter),
      (f[30] = o.keptBySubmit),
      (f[31] = o.leadingPill),
      (f[32] = o.leftArrowConfirmHint),
      (f[33] = o.mask),
      (f[34] = o.maskWhole),
      (f[35] = o.maxVisibleLines),
      (f[36] = o.measuredBuffer),
      (f[37] = o.multiline),
      (f[38] = o.onChange),
      (f[39] = o.onChangeCursorOffset),
      (f[40] = o.onEscapeMessage),
      (f[41] = o.onExit),
      (f[42] = o.onExitMessage),
      (f[43] = o.onHistoryDown),
      (f[44] = o.onHistoryReset),
      (f[45] = o.onHistoryUp),
      (f[46] = o.onLeftArrowOnEmpty),
      (f[47] = o.onSavedOnClear),
      (f[48] = o.onSubmit),
      (f[49] = o.value),
      (f[50] = Me),
      (f[51] = Te),
      (f[52] = Ee),
      (f[53] = Fe);
  else Fe = f[53];
  let le = Adr(Fe);
  const he = M != null;
  let Re;
  if (f[54] !== ge || f[55] !== d || f[56] !== T || f[57] !== o || f[58] !== he || f[59] !== le)
    (Re = e(gjn, {
      inputState: le,
      terminalFocus: d,
      highlights: o.highlights,
      invert: ge,
      hidePlaceholderText: T,
      cursorCellPainted: he,
      ...o,
    })),
      (f[54] = ge),
      (f[55] = d),
      (f[56] = T),
      (f[57] = o),
      (f[58] = he),
      (f[59] = le),
      (f[60] = Re);
  else Re = f[60];
  let Be;
  if (f[61] !== S || f[62] !== Re)
    (Be = e(g, { ref: S, children: Re })), (f[61] = S), (f[62] = Re), (f[63] = Be);
  else Be = f[63];
  return Be;
}
export {
  qMe,
  yki,
  _ki,
  ujn,
  Fps,
  $ps,
  nMd,
  oMd,
  Fqe,
  Ski,
  AZa,
  vjd,
  wki,
  Ups,
  rMd,
  Bps,
  CZa,
  RZa,
  sKt,
  Mxt,
  Pun,
  zl,
  jps,
  Edr,
  Tdr,
  Wps,
  Gps,
  zps,
  Kps,
  Vps,
  qps,
  fjn,
  Yps,
  pjn,
  ISo,
  Adr,
  Oun,
  MSo,
  Cdr,
  DSo,
  mjn,
  hjn,
  gjn,
  kP,
};
