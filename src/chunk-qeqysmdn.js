// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { YQ, sr, vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gR, eas, tas, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { VZ, bTe } from "/$bunfs/root/chunk-fec5znh0.js";
import { t_, bb, lP } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { pe, zs } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Tr } from "/$bunfs/root/chunk-47fzd4y3.js";
import { Eo } from "/$bunfs/root/chunk-f5webssj.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { NA } from "/$bunfs/root/chunk-2rwddpb1.js";
import { E$ } from "/$bunfs/root/chunk-6n9e6neq.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Va } from "/$bunfs/root/chunk-s85074e6.js";
import { dNe, a4 } from "/$bunfs/root/chunk-drmxz6gj.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { og } from "/$bunfs/root/chunk-4cbfq75c.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { totalmem as b } from "os";
function Sga(e, n) {
  if (E$({ model: e, leanPrompt: n }))
    return `Content search built on ripgrep. Prefer this over \`grep\`/\`rg\` via ${Ee} \u2014 results integrate with the permission UI and file links.

- Full regex syntax (e.g. "log.*Error", "function\\s+\\w+"). Ripgrep, not grep \u2014 escape literal braces (\`interface\\{\\}\`).
- Filter with \`glob\` (e.g. "**/*.tsx") or \`type\` (e.g. "js", "py", "rust").
- \`output_mode\`: "content" (matching lines), "files_with_matches" (paths only, default), or "count".
- \`multiline: true\` for patterns that span lines.`;
  return `A powerful search tool built on ripgrep

  Usage:
  - ALWAYS use ${vo} for search tasks. NEVER invoke \`grep\` or \`rg\` as a ${Ee} command. The ${vo} tool has been optimized for correct permissions and access.
  - Supports full regex syntax (e.g., "log.*Error", "function\\s+\\w+")
  - Filter files with glob parameter (e.g., "*.js", "**/*.tsx") or type parameter (e.g., "js", "py", "rust")
  - Output modes: "content" shows matching lines, "files_with_matches" shows only file paths (default), "count" shows match counts
${
  YQ() === "default"
    ? `  - Use ${wt} tool (if available) for open-ended searches requiring multiple rounds
`
    : ""
}  - Pattern syntax: Uses ripgrep (not grep) - literal braces need escaping (use \`interface\\{\\}\` to find \`interface{}\` in Go code)
  - Multiline matching: By default patterns match within single lines only. For cross-line patterns like \`struct \\{[\\s\\S]*?field\`, use \`multiline: true\`
`;
}
var Sv = "main";
function Jzo(e, n) {
  if (pe()) {
    let { ReplSessions: r } = import.meta.require("/$bunfs/root/chunk-sxxzg3nx.js");
    return e
      .get(r)
      .get(n ?? Sv)
      ?.scriptGlobalNames();
  }
  return;
}
function wga() {
  if (pe())
    return "\u26A0 This REPL context is new: variables, functions and timers from earlier scripts in this conversation don't exist in it, even those a compaction summary lists as still defined.";
  return "";
}
function T() {
  return { newName: void 0, oldName: void 0 };
}
function C(e) {}
function y() {
  return;
}
var d,
  l,
  p,
  _ = se({ made: !1 }, (e) => {
    e.made = !1;
  });
function O() {
  return a4().state === "on";
}
function zKr() {
  return pe() && !VZ() && jn();
}
function Ka() {
  if (pe()) {
    if (!og() || !m()) return !1;
    let { isEngineCheckDone: e } = import.meta.require("/$bunfs/root/chunk-8sgndr13.js"),
      n = e();
    if (!bga()) return !1;
    return n || m();
  }
  return !1;
}
function m() {
  return pe() && !zKr() && (d ?? O()) && !o2o();
}
var h = se({ logged: !1 }, (e) => {
  e.logged = !1;
});
function g(e, n, r) {
  if (pe()) {
    if (h.logged || (e === "passed" && !r)) return;
    if (((h.logged = !0), e === "passed")) {
      c("repl_engine_check");
      return;
    }
    let u = `REPL mode's engine check failed (${e}); REPL mode is ${n ? "kept off" : "still allowed"}`;
    t(u, { level: "error" }),
      a("repl_engine_check", e, { held: n }),
      i(new A(u, "REPL mode's engine check failed", e));
  }
}
function bga() {
  if (pe()) {
    let {
      doesEngineResultHold: e,
      engineCheckResult: n,
      isEngineCheckDone: r,
    } = import.meta.require("/$bunfs/root/chunk-8sgndr13.js");
    if (!r())
      t(
        "REPL mode: the engine check ran late, at the first read of the mode, because no start-up call (primeReplEngineCheck) had made it",
      );
    let u = n(),
      f = e(u);
    return (g(u, f, !0), !f);
  }
  return !1;
}
function kga() {
  if (pe()) {
    if (og() && y() !== !1) {
      let { doesEngineResultHold: e, engineCheckResult: n } = import.meta.require(
          "/$bunfs/root/chunk-8sgndr13.js",
        ),
        r = n();
      g(r, e(r), !1);
    }
  }
}
function sFt() {
  return zs() ? ene() : Ka();
}
function E3(e) {
  if (pe()) {
    if (!sFt()) return !1;
    try {
      let { willListHiddenToolNames: n } = import.meta.require("/$bunfs/root/chunk-bkhkd04t.js");
      return !n(e);
    } catch (n) {
      return (i(n), !0);
    }
  }
  return !1;
}
function E() {
  return zs() && !Ka();
}
function S() {
  return `To use them, exit and start a new session with ${t_} off: ${dNe(0)} (add --chrome, if you started with it). This conversation can only be continued in ${t_}.`;
}
function Qzo() {
  return E()
    ? `No Chrome or computer use: exit and ${dNe(0, "--resume", "step")} \xB7 ${bb} was on earlier in this run`
    : `No Chrome or computer use: exit and ${dNe(0, void 0, "step")} for a new session without ${bb}`;
}
function vga() {
  return E()
    ? `Claude in Chrome and computer use stay off until you quit Claude Code: ${bb} was on earlier in this run, and a background agent may still be working in it. To use them, exit, ${dNe(0, "--resume", "step")} (add --chrome, if you started with it) and choose this conversation.`
    : `Claude in Chrome and computer use are off, because this session is in ${bb}, which doesn't yet have the safety rules that they need. ${S()}`;
}
function Zzo() {
  return `Claude in Chrome and computer use are off in ${bb}, where the API doesn't yet add its safety rules for them. To use this server, start the session without ${lP}.`;
}
function Jxe() {
  return E()
    ? `Claude in Chrome and computer use are not available until the user quits Claude Code: ${bb} was on earlier in this run, and a background agent may still be working in it. If the user asks for either, tell them why, and to exit, ${dNe(0, "--resume", "step")} (adding --chrome if they started with it) and choose this conversation.`
    : `Claude in Chrome and computer use are not available while this session is in ${bb}, where the API does not yet add its safety rules for them. If the user asks for either, tell them why, and this: ${S()}`;
}
function e2o() {
  return Jxe();
}
function Ega() {
  return Jxe();
}
function t2o() {
  let e = ta().systemPromptSection;
  if (pe() && e !== "")
    try {
      if (E3()) return Jxe();
    } catch (n) {
      i(n);
    }
  return e;
}
function Tga() {
  if (pe()) _.made = !0;
}
function Aga() {
  return _.made;
}
function ene() {
  return pe() && (_.made || Ka());
}
function wQt(e) {
  {
    let n = a4();
    if (n.state === "not_asked")
      return n.turnedOffIn === "shell" || n.turnedOffIn === "settings"
        ? { repl_mode_decision: me(`opt_in_off_${n.turnedOffIn}`) }
        : {};
    return {
      ...(e !== !1 && Ka() && { is_repl_mode: !0 }),
      repl_mode_decision: me(
        n.state === "on"
          ? `opt_in_${n.source === "shell" ? "shell" : "settings"}`
          : `opt_in_refused_${n.why}`,
      ),
    };
  }
  return {};
}
function n2o(e) {}
function o2o() {
  return pe() && (bTe() || !VZ()) && Eo().commandNetworkListsOffered === !0;
}
function Cga() {
  return pe() && og() && !zKr() && (d ?? O()) && o2o() && bga();
}
function Rga(e) {
  if (pe()) {
    if (e) return;
    if (e && (o2o() || !bga() || lFd() === !1)) return;
    if (d === void 0) (l = T()), (p = Ka());
    (d = e), C({ newName: void 0, oldName: e }), eas(!ene());
  }
}
function r2o() {
  if (pe()) {
    if (d === void 0 || l === void 0) return;
    (d = void 0), C(l), (l = void 0), (p = void 0), eas(!ene());
  }
}
function xga() {
  if (pe()) return p ?? Ka();
  return !1;
}
function lFd() {
  return;
}
function fqd() {
  return "";
}
function pqd(e) {
  return "";
}
function mqd() {
  return !1;
}
function hqd() {
  return !1;
}
function h_() {
  return pe() && Ka();
}
function cg() {
  return zs() && gR() !== null;
}
function Hse() {
  if (M()) return !1;
  return pe() && h_() && NA();
}
function M() {
  return !1;
}
function D(e) {
  return pe() && aNe(e) && h_();
}
function s2o(e, n) {
  if (pe() && !jn())
    tas({ entrypoint: "terminal", ownEventsRequested: n === void 0 ? D(e) : n && h_() });
}
function E5s(e) {
  let r = zs();
  tas({
    entrypoint: "print",
    hasStreamingInput: e.hasStreamingInput,
    sdkUrl: e.sdkUrl,
    ownEventsRequested: D(e.permissionMode),
    ownEventsOnly: r || !1,
  });
}
function Pga(e) {
  if (zs()) {
    if (e === void 0 || e === NA() || !h_()) return !1;
    if (e)
      tas({
        entrypoint: "print",
        hasStreamingInput: !1,
        sdkUrl: void 0,
        ownEventsRequested: !0,
        ownEventsOnly: !0,
      });
    else eas(!0);
    return !0;
  }
  return !1;
}
function aNe(e) {
  return pe() && (e === "auto" || e === "bypassPermissions");
}
function U9() {
  return pe() && h_();
}
function rQ(e) {
  if (pe() && Rg(e)) {
    let n = e.filter((r) => !R(r));
    return n.length === e.length ? e : n;
  }
  return e;
}
function R(e) {
  if (e.isMcp === !0) return !0;
  return !mt(e, fr) && !mt(e, Tr) && !mt(e, Va);
}
function sbt(e, n) {
  return pe() && R(e) && Rg(n);
}
function Rg(e) {
  return pe() && U9() && i4(e);
}
function i4(e) {
  return pe() && e.some((n) => n.isMcp !== !0 && mt(n, fr));
}
function KKr(e) {
  return zs() && i4(e);
}
function T5s(e, n) {
  if (pe() && e !== null && Rg(n))
    return e.replaceAll("with the Write tool", "with `write(path, content)` in a REPL script");
  return e;
}
var t8e = new Set([xe, sr, vo, Ee, kt, si]),
  i2o = new Set([...t8e, Bt, st]);
function bQt(e) {
  return s.CLAUDE_CODE_SIMPLE && (e === Bt || e === sr || e === vo || e === si);
}
var kQt = "repl-tool-code.js",
  VKr = 600000,
  x = 30000;
function rke() {
  return x;
}
function oto() {
  let n = Math.min(b(), process.constrainedMemory() || 1 / 0);
  return Math.min(4294967296, Math.max(1073741824, n / 4));
}
var a2o = 100,
  L = 1000;
function Oga() {
  return L;
}
var l2o = 1000,
  oxn = 5000,
  w = 30000,
  v = w;
function rxn() {
  return v;
}
function qKr() {
  return w;
}
var lNe = 7200000;
function rto(e) {
  return e || M() || cg() ? lNe : VKr;
}
var Iga = 30000,
  sxn = 30000;
function ibt() {
  if (pe() && h_()) return A5s;
  return;
}
var A5s = 30000,
  P = 50000;
function C5s() {
  return P;
}
var ixn = 20,
  R5s = 20,
  Mga = 1000,
  N = 250;
function d2o() {
  return N;
}
export {
  Sga,
  Sv,
  Jzo,
  wga,
  zKr,
  Ka,
  bga,
  kga,
  sFt,
  E3,
  Qzo,
  vga,
  Zzo,
  Jxe,
  e2o,
  Ega,
  t2o,
  Tga,
  Aga,
  ene,
  wQt,
  n2o,
  o2o,
  Cga,
  Rga,
  r2o,
  xga,
  lFd,
  fqd,
  pqd,
  mqd,
  hqd,
  h_,
  cg,
  Hse,
  s2o,
  E5s,
  Pga,
  aNe,
  U9,
  rQ,
  sbt,
  Rg,
  i4,
  KKr,
  T5s,
  t8e,
  i2o,
  bQt,
  kQt,
  VKr,
  rke,
  oto,
  a2o,
  Oga,
  l2o,
  oxn,
  rxn,
  qKr,
  lNe,
  rto,
  Iga,
  sxn,
  ibt,
  A5s,
  C5s,
  ixn,
  R5s,
  Mga,
  d2o,
};
