// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { dn } from "/$bunfs/root/chunk-xjthbgqx.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ap, BW, XY, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { cX, rGt, YY } from "/$bunfs/root/chunk-h74qjyr6.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { Me } from "/$bunfs/root/chunk-ng8177a5.js";
import { eqo } from "/$bunfs/root/chunk-ant09e1p.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { mR, aA } from "/$bunfs/root/chunk-j9cpn3ks.js";
import { accessSync as f, constants as c } from "fs";
import { isAbsolute as d } from "path";
async function m(e) {
  try {
    return (f(e, c.X_OK), !0);
  } catch (o) {
    if (E() !== "windows" && d(e) && dn(o)) return !1;
    let { code: r } = await At(e, ["--version"], { timeout: 1000, useCwd: !1 });
    return r === 0;
  }
}
function* a(e, o) {
  let r = [e, rGt("SHELL")].filter(
      (l) => l !== void 0 && (l.includes("bash") || l.includes("zsh")),
    ),
    [n, i] = eqo(s.SHELL ?? "") === "bash" ? ["bash", "zsh"] : ["zsh", "bash"],
    h = ["/bin", "/usr/bin", "/usr/local/bin", "/opt/homebrew/bin"];
  yield* r, yield o(n), yield* [n, i].flatMap((l) => h.map((u) => `${u}/${l}`)), yield o(i);
}
async function p() {
  let e,
    o = rGt("CLAUDE_CODE_SHELL");
  for (let n of a(o, Ap)) {
    let i = await n;
    if (i !== null && (await m(i))) {
      e = i;
      break;
    }
  }
  let r = s.CLAUDE_CODE_SHELL;
  if (r)
    t(
      o !== void 0 && e === o
        ? `Using shell override: ${r}`
        : `CLAUDE_CODE_SHELL="${r}" is not a valid bash/zsh path, falling back to detection`,
    );
  if (!e) {
    let n =
      "No suitable shell found. Claude CLI requires a Posix shell environment. Please ensure you have a valid shell installed and the SHELL environment variable set.";
    throw (t(n, { level: "error" }), Error(n));
  }
  return e;
}
function c1r() {
  if (mR()) return;
  for (let e of a(rGt("CLAUDE_CODE_SHELL"), BW))
    try {
      if (e !== null && XY(e, s.PATH ?? "") !== null) return e;
    } catch {}
  return;
}
function Xzs() {
  return cX().resolvedBashToolShellPath ?? c1r();
}
async function u1r() {
  return (aA(), Ria(cX()));
}
function Ria(e) {
  return (
    (e.bashToolShellPath ??= p().then(
      (o) => ((e.resolvedBashToolShellPath = o), o),
      (o) => {
        throw ((e.bashToolShellPath = null), o);
      },
    )),
    e.bashToolShellPath
  );
}
var Xd = [Ee, kt];
function $O() {
  let e = s.CLAUDE_CODE_USE_POWERSHELL_TOOL;
  if (E() !== "windows") return e === !0;
  if (e !== void 0) return e;
  if (Me.isBashToolWithheldForMxcBackend() || Me.isBashRefusedByMxcBackend()) return !0;
  if (YY() === null) return !0;
  return S("tengu_cobalt_ridge", !1);
}
function gc() {
  if (E() !== "windows") return !0;
  if (Me.isBashToolWithheldForMxcBackend()) return !1;
  return YY() !== null;
}
function xia() {
  let e = Eo();
  return (
    (e.bashTeachesHeredocOnStdin ??=
      s.platform === "darwin" && c1r() === "/bin/bash" && S("tengu_mossy_anvil", !0)),
    e.bashTeachesHeredocOnStdin
  );
}
function f1r(e, o) {
  return Cl() || e || o || !Tn() || S("tengu_wiggly_locket", !1) !== !0;
}
var Pia = `Claude Code on Windows requires either Git for Windows (for bash) or PowerShell. Install one of:
  - Git for Windows: https://git-scm.com/downloads/win
  - PowerShell 7: https://aka.ms/powershell
Or set CLAUDE_CODE_GIT_BASH_PATH to your bash.exe location.`;
function m9() {
  return E() !== "windows" || YY() !== null ? "bash" : "powershell";
}
export { c1r, Xzs, u1r, Ria, Xd, $O, gc, xia, f1r, Pia, m9 };
