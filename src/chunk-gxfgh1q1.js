// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ye, K, We, zJe } from "/$bunfs/root/chunk-j1694q4f.js";
import { p$e, xD } from "/$bunfs/root/chunk-bbcnyp22.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Put } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { Cr } from "/$bunfs/root/chunk-4pavbvss.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
var h4s =
  "no hooks module loads in a claude-code-server tenant, whose process serves many people, but one the binary carries, or one linked on its tool container and run in a sandboxed host";
var _ =
  "no hooks module loads in a tool server's daemon, which can hold the person's token and runs its caller's shell commands";
function Ww() {
  if (sd()) return _;
  return K() ? h4s : void 0;
}
var Ppa = () => LS.ENVRUNNER_TOOL_SERVER !== void 0 || LS.ENVRUNNER_SKIP_CLAUDE_CODE !== void 0,
  $st = () => LS.CLAUDE_CODE_MCP_SERVE_CHILD !== void 0 || Ppa();
var jC = () => $st() && !sd();
function LZn() {
  return $st() ? { CLAUDE_CODE_MCP_SERVE_CHILD: "1" } : {};
}
var g4s = () =>
    s.CLAUDE_CODE_REMOTE === !0 &&
    ye() &&
    Ww() === void 0 &&
    zJe() === void 0 &&
    !jC() &&
    s.CLAUDE_CODE_ENVIRONMENT_KIND !== "bridge" &&
    xD().status === "ok",
  u = () => $st() || Ww() !== void 0,
  t = () => !1,
  C = /^(?:https?|wss?):\/\/[\w.:-]+\/v1\/code\/sessions\/(?:cse|session)_([\w-]+)\/?$/;
function Opa() {
  let e = s.CLAUDE_CODE_REMOTE_SDK_URL ?? "",
    o = s.CLAUDE_CODE_REMOTE_SESSION_ID?.replace(/^(cse|session)_/, "");
  return (
    s.CLAUDE_CODE_REMOTE === !0 &&
    (s.CLAUDE_CODE_ENVIRONMENT_KIND ?? "byoc") === "byoc" &&
    o !== void 0 &&
    C.exec(e)?.[1] === o &&
    p$e(e) === null
  );
}
var i = () => Opa() && !u();
function p$(e = {}) {
  let o = LZn();
  if (
    Object.keys(o).length > 0 ||
    !s.CLAUDE_CODE_REMOTE ||
    zJe() !== void 0 ||
    We() ||
    Le(e.CLAUDE_CODE_REMOTE) ||
    t()
  )
    return o;
  if (!g4s() && !(i() && xD().status === "absent")) return { CLAUDE_CODE_MCP_SERVE_CHILD: "1" };
  return Le(e.CLAUDE_CODE_EVAL_CONFINED) ? {} : { CLAUDE_CODE_REMOTE: "true" };
}
function BJl() {
  let e = p$();
  return e.CLAUDE_CODE_REMOTE && !g4s() ? { CLAUDE_CODE_MCP_SERVE_CHILD: "1" } : e;
}
function bGo() {
  let e = p$();
  for (let o of ["CLAUDE_CODE_ENVIRONMENT_KIND", "CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE"]) {
    let n = s[o];
    if (e.CLAUDE_CODE_REMOTE && n && /^[\w-]+$/.test(n)) e[o] = n;
  }
  return e;
}
var kGo = () => "CLAUDE_CODE_REMOTE" in p$() && i(),
  Ipa = (e) => t() || (!e && kGo());
function y4s(e = []) {
  let o = Object.entries(bGo()).map(([d, a]) => `${d}=${a}`);
  if (o.length === 0) return [...e];
  if (e.length > 1) return ["env", ...o, ...e];
  let n = ["/bin/sh", "-c", 'exec "$SHELL" "$@"', "sh"],
    E = e.length === 0 ? ["-l"] : ["-c", ...e];
  return [`exec ${Cr(["env", ...o, ...n, ...E])}`];
}
var r = "owed",
  vGo = (e) => e === r || e === "swept",
  Wzr = () => LZn().CLAUDE_CODE_MCP_SERVE_CHILD ?? (Object.keys(p$()).length > 0 ? r : void 0),
  HZn = (e, o) => ([e, o || e].every(vGo) ? r : "1"),
  p =
    "Claude Code cannot apply your organization's rules here. Run it outside this session's cloud environment.",
  jJl = () => Put(p, 2);
export { h4s, Ww, Ppa, $st, jC, LZn, g4s, Opa, p$, BJl, bGo, kGo, Ipa, y4s, vGo, Wzr, HZn, jJl };
