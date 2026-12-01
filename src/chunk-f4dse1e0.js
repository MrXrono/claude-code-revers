// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Af } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { zW } from "/$bunfs/root/chunk-09sg9z2y.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Y8 } from "/$bunfs/root/chunk-b5wnjpke.js";
var y = ["APPVEYOR", "BUILDKITE", "CIRCLECI", "GITHUB_ACTIONS", "GITLAB_CI", "TRAVIS"];
function c(e, r, t) {
  let i = !1;
  if (r === void 0) {
    if (/^--(?:no-colors?|color=(?:false|never))$/m.test(t)) return !1;
    i = /^--color(?:s|=true|=always)?$/m.test(t);
  } else {
    let o = parseInt(r, 10);
    if (o === 0 || r === "false") return !1;
    i = !Number.isNaN(o) || r === "" || r === "true";
  }
  if (/^--color=(?:256|16m|full|truecolor)$/m.test(t)) return !0;
  let { TERM: n = "", TERM_PROGRAM: u, TEAMCITY_VERSION: a } = e;
  if (n === "dumb") return i;
  if (e.CI !== void 0) return i || e.CI_NAME === "codeship" || y.some((o) => o in e);
  if (a !== void 0) {
    let o = a.split(".", 3),
      [l = "", p = ""] = o;
    return l === "9"
      ? o.length === 3 && /^\d+$/.test(p) && Number(p) > 0
      : o.length > 1 && /^\d\d+$/.test(l);
  }
  return (
    i ||
    e.COLORTERM !== void 0 ||
    u === "iTerm.app" ||
    u === "Apple_Terminal" ||
    /^(?:rxvt|screen|vt(?:100|220)|xterm)/i.test(n) ||
    /ansi|color|cygwin|linux|-256$/i.test(n)
  );
}
function I(e, r, t) {
  let { FORCE_HYPERLINK: i } = r;
  if (i) return parseInt(i, 10) !== 0;
  let n = _();
  if (n) {
    if (/^--(?:no-hyperlinks?|hyperlink=(?:false|never))$/m.test(n)) return !1;
    if (/^--hyperlink=(?:true|always)$/m.test(n)) return !0;
  }
  if (r.NETLIFY) return !0;
  if ((e && !e.isTTY) || !c(r, t, n)) return !1;
  if ("WT_SESSION" in r && !r.TMUX && r.TERM_PROGRAM !== "tmux") return !0;
  if (r.CI || r.TEAMCITY_VERSION) return !1;
  let [u, a] = d(r.TERM_PROGRAM_VERSION);
  switch (r.TERM_PROGRAM ?? "") {
    case "iTerm.app":
      return u > 3 || (u === 3 && a >= 1);
    case "WezTerm":
      return u >= 20200620;
    case "vscode":
      return u > 1 || (u === 1 && a >= 72);
    case "ghostty":
      return !0;
  }
  let { VTE_VERSION: o } = r;
  if (o) {
    let [l, p] = d(o);
    return o !== "0.50.0" && o !== "5000" && (l > 0 || p >= 50);
  }
  return r.TERM === "alacritty";
}
var m = { supportsHyperlink: I };
function _() {
  let e = "";
  for (let r of process.argv) {
    if (r === "--") break;
    if (/^--(?:no-)?(?:color|hyperlink).*$/.test(r))
      e += `${r}
`;
  }
  return e;
}
function d(e = "") {
  return /^\d{3,4}$/.test(e)
    ? [0, Math.floor(Number(e) / 100)]
    : [parseInt(e, 10), parseInt(e.split(".", 2)[1] ?? "", 10)];
}
var O = s.FORCE_COLOR,
  R = ["ghostty", "Hyper", "kitty", "alacritty", "iTerm.app", "iTerm2", "rex", "WarpTerminal"];
function kZe(e) {
  let r = Af()?.hyperlinks;
  if (r !== void 0) return r;
  let i = (e?.env ?? process.env).FORCE_HYPERLINK;
  if (!i) return;
  return !(ui(i) || parseInt(i, 10) === 0);
}
function AA(e) {
  let r = kZe(e);
  if (r !== void 0) return r;
  let t = e?.env ?? process.env;
  if (e?.stdoutSupported ?? m.supportsHyperlink(process.stdout, t, O)) return !0;
  let n = t.TERM_PROGRAM;
  if (n && R.includes(n)) return !0;
  if (t.TERMINAL_EMULATOR === "JetBrains-JediTerm") return !0;
  if (t.WT_SESSION && n !== "tmux" && !t.TMUX) return !0;
  if (n === "tmux") {
    let [o, l] = (t.TERM_PROGRAM_VERSION ?? "").split("."),
      p = parseInt(o ?? "", 10),
      T = parseInt(l ?? "", 10);
    if (p > 3 || (p === 3 && T >= 4)) return !0;
  }
  let u = t.LC_TERMINAL;
  if (u && R.includes(u)) return !0;
  if (t.TERM?.includes("kitty")) return !0;
  return !1;
}
function Sal(e) {
  return jpr(e) && !f() && uGn();
}
function yko(e) {
  return jpr(e) && (f() || uGn());
}
function jpr(e) {
  return /^https?:\/\//i.test(e) && !zW.test(e);
}
function f() {
  return Af() !== null || s.CLAUDE_CODE_SESSION_KIND === "bg";
}
function uGn() {
  if (f()) {
    let n = Af();
    return n?.mayWriteHyperlinks ?? n?.hyperlinks ?? !1;
  }
  let e = kZe();
  if (e !== void 0) return e;
  let r = s.TERM ?? "",
    t = r === "dumb" || (r === "" && E() !== "windows"),
    i = Boolean(s.STY) || (r.startsWith("screen") && !s.TMUX);
  return process.stdout.isTTY === !0 && !t && !i && !Y8();
}
export { kZe, AA, Sal, yko, jpr, uGn };
