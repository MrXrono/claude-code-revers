// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { At } from "/$bunfs/root/chunk-abt44fpx.js";
import { vJt } from "/$bunfs/root/chunk-9tghngef.js";
import { rGt } from "/$bunfs/root/chunk-h74qjyr6.js";
var c = "it2";
class u {
  inITerm2 = null;
  it2Command = "it2";
  recordInITerm2(e) {
    this.inITerm2 = e;
  }
  recordIt2Command(e) {
    this.it2Command = e;
  }
}
function I() {
  return {
    cachedDetectionResult: null,
    backendsRegistered: !1,
    inProcessFallbackActive: !1,
    TmuxBackendClass: null,
    ITermBackendClass: null,
    tmuxBackend: null,
    itermBackend: null,
    terminalProbes: new u(),
  };
}
var Ist = I();
var d = s.TMUX,
  T = s.TMUX_PANE;
function Fzr() {
  return !!d;
}
async function zHe() {
  return Fzr();
}
function u4s() {
  return T || null;
}
function f4s() {
  if (!d) return null;
  return qe(d, ",") || null;
}
async function PZn() {
  return (await At(vJt, ["-V"])).code === 0;
}
function Mst(e = Ist) {
  let { terminalProbes: o } = e;
  if (o.inITerm2 !== null) return o.inITerm2;
  let a = s.TERM_PROGRAM,
    i = !!s.ITERM_SESSION_ID,
    l = s.terminal === "iTerm.app",
    n = a === "iTerm.app" || i || l;
  return (o.recordInITerm2(n), n);
}
function Tpa(e = Ist) {
  return e.terminalProbes.it2Command;
}
async function p4s(e = Ist) {
  let o = rGt("SHELL") || "/bin/zsh",
    a = await At(o, ["-lc", `command -v ${c}`], { useCwd: !1, timeout: 2000 }),
    i =
      a.code === 0
        ? (a.stdout
            .split(`
`)
            .map((m) => m.trim())
            .filter(Boolean)
            .at(-1) ?? "")
        : "",
    l = async (m) => At(m, ["session", "list"]),
    n = i || c,
    r = await l(n);
  if (i && r.code !== 0 && (r.code === 127 || /ENOENT/i.test(r.error ?? "")))
    (n = c), (r = await l(n));
  if (r.code !== 0)
    return (
      t(
        `[isIt2CliAvailable] '${n} session list' failed (code=${r.code}): ${r.stderr || r.error || "no stderr"}. ` +
          (i
            ? "it2 was found on PATH \u2014 check that the iTerm2 Python API is enabled " +
              "(Preferences > General > Magic > Enable Python API)."
            : "it2 was not found on PATH (including login-shell PATH)."),
      ),
      !1
    );
  return (e.terminalProbes.recordIt2Command(n), !0);
}
export { Ist, Fzr, zHe, u4s, f4s, PZn, Mst, Tpa, p4s };
