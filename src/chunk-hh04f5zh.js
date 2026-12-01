// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { nt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var fUe = [
    "Agent",
    "Artifact",
    "AskUserQuestion",
    "Bash",
    "ClaudeDesign",
    "CronCreate",
    "CronDelete",
    "CronList",
    "Edit",
    "EndConversation",
    "EnterPlanMode",
    "EnterWorktree",
    "ExitPlanMode",
    "ExitWorktree",
    "Glob",
    "Grep",
    "ListAgents",
    "ListMcpResourcesTool",
    "LSP",
    "Monitor",
    "NotebookEdit",
    "OfferChromeSetup",
    "PowerShell",
    "Projects",
    "propose_skills",
    "PushNotification",
    "Read",
    "ReadMcpResourceDirTool",
    "ReadMcpResourceTool",
    "ReadNotifications",
    "RemoteTrigger",
    "ReportFindings",
    "ScheduleWakeup",
    "SendFeedback",
    "SendMessage",
    "SendUserFile",
    "SendUserMessage",
    "SetGoal",
    "ShareOnboardingGuide",
    "ShowOnboardingRolePicker",
    "Skill",
    "SubagentHandback",
    "TaskCreate",
    "TaskGet",
    "TaskList",
    "TaskStop",
    "TaskUpdate",
    "TodoWrite",
    "ToolSearch",
    "WaitForMcpServers",
    "WebFetch",
    "WebSearch",
    "Workflow",
    "Write",
  ],
  dFn = {
    Task: "Agent",
    KillShell: "TaskStop",
    KillBash: "TaskStop",
    ListPeers: "ListAgents",
    Brief: "SendUserMessage",
    ListMcpResources: "ListMcpResourcesTool",
    ReadMcpResource: "ReadMcpResourceTool",
    ReadMcpResourceDir: "ReadMcpResourceDirTool",
    ProposeGoal: "SetGoal",
  };
function EE(e) {
  return e.includes("*");
}
function gM(e, t) {
  return new a(e).matches(t);
}
class a {
  #e;
  #t;
  #n;
  #o;
  #r = [];
  constructor(e) {
    let t = e.split("*");
    (this.#e = t[0] ?? ""), (this.#t = t.at(-1) ?? ""), (this.#n = t);
  }
  matches(e) {
    let t = this.#e;
    if (this.#n.length === 1) return t === e;
    let n = this.#t,
      r = e.length - n.length;
    if (r < t.length || !e.startsWith(t) || !e.endsWith(n)) return !1;
    this.#o ??= this.#n.slice(1, -1).filter((s) => s !== "");
    let o = t.length;
    for (let [s, i] of this.#o.entries()) {
      if (s === this.#r.length) this.#r.push(new u(i));
      let l = this.#r[s].find(e, o, r);
      if (l === -1) return !1;
      o = l + i.length;
    }
    return !0;
  }
}
function GZo(e, t, n) {
  let r = 0,
    o = 0;
  for (;;) {
    let s = c(e, n, r),
      i = c(t, n, o);
    if (e.charAt(s) !== t.charAt(i) || !gM(e.slice(r, s), t.slice(o, i))) return !1;
    if (s === e.length) return !0;
    (r = s + 1), (o = i + 1);
  }
}
function c(e, t, n) {
  let r = n;
  while (r < e.length && !t.includes(e.charAt(r))) r++;
  return r;
}
function xAt(e, t) {
  return gM(e, t);
}
class u {
  #e;
  #t;
  constructor(e) {
    if (((this.#e = e), e.includes(e.charAt(0), 1))) {
      let t = new Int32Array(e.length);
      for (let n = 1, r = 0; n < e.length; n++) {
        while (r > 0 && e.charCodeAt(n) !== e.charCodeAt(r)) r = t[r - 1] ?? 0;
        if (e.charCodeAt(n) === e.charCodeAt(r)) r++;
        t[n] = r;
      }
      this.#t = t;
    }
  }
  find(e, t, n) {
    let r = this.#e,
      o = this.#t;
    if (o === void 0) {
      let s = e.indexOf(r, t);
      return s + r.length > n ? -1 : s;
    }
    for (let s = t, i = 0; s < n; s++) {
      while (i > 0 && e.charCodeAt(s) !== r.charCodeAt(i)) i = o[i - 1] ?? 0;
      if (e.charCodeAt(s) === r.charCodeAt(i)) i++;
      if (i === r.length) return s - r.length + 1;
    }
    return -1;
  }
}
var d = { ...dFn, Eval: "REPL" };
function Yl(e) {
  let t = uFn();
  return Object.hasOwn(t, e) ? t[e] : e;
}
function san(e) {
  return (e === "Eval" || e === "REPL") && Object.hasOwn(uFn(), e);
}
function lfe(e) {
  let t = [];
  for (let [n, r] of Object.entries(uFn())) if (r === e) t.push(n);
  return t;
}
var mrs = "workspace",
  NZ = `mcp__${mrs}__bash`,
  hrs = `mcp__${mrs}__web_fetch`;
function iTe(e, t) {
  let n = t && Object.hasOwn(t, e) ? t[e] : void 0;
  return n !== void 0 && n !== e ? [e, n] : [e];
}
function WY(e, t) {
  if (!t) return [];
  let n = [];
  for (let [r, o] of Object.entries(t)) if (o === e) n.push(r);
  return n;
}
function grs(e) {
  let t = new a(e);
  return (n) => t.matches(n);
}
function g(e) {
  return e.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
}
function PAt(e, t) {
  let n = e.replaceAll("\\", "\\\\").replace(/[[\]()|+^$]/g, (r) => `\\${r}`);
  if (t?.escapeGlobs) n = n.replaceAll("*", "\\*");
  if (n.startsWith("!") || n.startsWith("#")) n = `\\${n}`;
  return ((n = n.replace(/\s+$/, (r) => Array.from(r, (o) => `\\${o}`).join(""))), n);
}
function zZo(e) {
  return e.replace(/\\([^])/g, (t, n) => (KZo(n) ? n : t));
}
var h = /^[\\[\]!#()|+^$*?\s]$/;
function KZo(e) {
  return h.test(e);
}
var p = /^(?:[A-Za-z]:\\|~\\|\\(?![()!#]))/;
function PGa(e) {
  return p.test(e);
}
function OGa(e) {
  return IGa(e).replaceAll("\\\\", "\\");
}
function IGa(e) {
  return e.replaceAll("\\(", "(").replaceAll("\\)", ")");
}
function c0(e) {
  if (typeof e === "string" && !e.includes("(") && !e.includes(")")) return { kind: "bare" };
  let t = A(e, "("),
    n = R(e, ")");
  if (t === -1 && n === -1) return { kind: "bare" };
  let r = e.substring(0, t);
  if (t === -1 || n <= t || n !== e.length - 1 || /[()]/.test(r)) return { kind: "malformed" };
  return { kind: "call", toolName: r, rawContent: e.substring(t + 1, n) };
}
function dr(e) {
  let t = c0(e);
  if (t.kind !== "call" || !t.toolName) return { toolName: Yl(e) };
  if (t.rawContent === "" || t.rawContent === "*") return { toolName: Yl(t.toolName) };
  let n = OGa(t.rawContent);
  return { toolName: Yl(t.toolName), ruleContent: n };
}
function MGa(e) {
  let t = c0(e);
  return t.kind === "call" && t.toolName ? t.toolName : e;
}
function An(e) {
  if (!e.ruleContent) return e.toolName;
  let t = g(e.ruleContent);
  return `${e.toolName}(${t})`;
}
var Aoe = "!";
function DRd(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if (r === void 0) continue;
    let o = e[n + 1];
    if (r === Aoe && o !== void 0 && !o.startsWith(Aoe) && !o.startsWith("(")) {
      t.push(Aoe + o), n++;
      continue;
    }
    t.push(r);
  }
  return t;
}
function LRd(e) {
  return e.lastIndexOf("(") > e.lastIndexOf(")");
}
function cFn(e) {
  return `Error: the --disallowed-tools rule "${nt(e, 64)}" has an opening parenthesis that is never closed, so a cloud session would drop it. Close the parenthesis and run the command again.`;
}
function Yf(e) {
  if (e.length === 0) return [];
  let t = [];
  for (let n of e) {
    if (!n) continue;
    let r = "",
      o = !1;
    for (let s of n)
      switch (s) {
        case "(":
          (o = !0), (r += s);
          break;
        case ")":
          (o = !1), (r += s);
          break;
        case ",":
          if (o) r += s;
          else {
            if (r.trim()) t.push(r.trim());
            r = "";
          }
          break;
        case " ":
          if (o) r += s;
          else if (r.trim()) t.push(r.trim()), (r = "");
          break;
        default:
          if (r || s.trim()) r += s;
      }
    if (r.trim()) t.push(r.trim());
  }
  return t;
}
function VZo(e) {
  let t = new Set(Yf(e)),
    r = e
      .flatMap((o) => (o ? m(o) : []))
      .filter((o) => {
        let s = c0(o);
        if (
          s.kind !== "call" ||
          s.toolName === "" ||
          !/\)[ ,]/.test(s.rawContent) ||
          /^[\s\uFEFF./~\\]*!/.test(s.rawContent)
        )
          return !1;
        let i = Yf([o])[0];
        return t.has(i) && c0(i).kind === "call";
      });
  return C(r);
}
function ian(e) {
  return [...Yf(e), ...VZo(e)];
}
function yrs(e, t) {
  let n = ian([e]);
  return n.includes(e) && n.every((r) => t.has(r));
}
function m(e) {
  let t = [],
    n = 0,
    r = 0,
    o = !1;
  for (let s = 0; s <= e.length; s++) {
    let i = e[s];
    if (i === "\\") s++;
    else if (i === "(") r++;
    else if (i === ")") (o ||= r === 0), (r = Math.max(r - 1, 0));
    else if (s === e.length || (r === 0 && (i === "," || i === " "))) {
      if (r === 0 && !o) t.push(e.slice(n, s).trim());
      (n = s + 1), (o = !1);
    }
  }
  return t;
}
function A(e, t) {
  for (let n = 0; n < e.length; n++)
    if (e[n] === t) {
      let r = 0,
        o = n - 1;
      while (o >= 0 && e[o] === "\\") r++, o--;
      if (r % 2 === 0) return n;
    }
  return -1;
}
function R(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (e[n] === t) {
      let r = 0,
        o = n - 1;
      while (o >= 0 && e[o] === "\\") r++, o--;
      if (r % 2 === 0) return n;
    }
  return -1;
}
function uFn() {
  return pe() ? d : dFn;
}
export {
  fUe,
  dFn,
  EE,
  gM,
  GZo,
  xAt,
  Yl,
  san,
  lfe,
  mrs,
  NZ,
  hrs,
  iTe,
  WY,
  grs,
  PAt,
  zZo,
  KZo,
  PGa,
  OGa,
  IGa,
  c0,
  dr,
  MGa,
  An,
  Aoe,
  DRd,
  LRd,
  cFn,
  Yf,
  VZo,
  ian,
  yrs,
  uFn,
};
