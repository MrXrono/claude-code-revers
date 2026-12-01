// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, Cl } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { PV } from "/$bunfs/root/chunk-53yfcdkr.js";
import { ePd } from "/$bunfs/root/chunk-16659z4r.js";
import { Gs } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { AsyncLocalStorage as p } from "async_hooks";
var u = new p();
function dW() {
  return u.getStore();
}
function QXr(e, t) {
  return u.run(e, t);
}
function J4() {
  return u.getStore() !== void 0;
}
function CSd(e) {
  return { ...e, isInProcess: !0 };
}
import { spawnSync as x } from "child_process";
function nF() {
  let e = dW();
  if (e) return e.parentSessionId;
  let t = r();
  return t.dynamicTeamContext?.parentSessionId ?? t.cliParentSessionId;
}
class g {
  cliParentSessionId = void 0;
  dynamicTeamContext = null;
  ambientMarkerProbe = f(C);
  isChildSessionMarkerAmbientInTmux = () => this.ambientMarkerProbe() === "ambient";
  setCliParentSessionId(e) {
    this.cliParentSessionId = e;
  }
  setDynamicTeamContext(e) {
    this.dynamicTeamContext = e;
  }
  setAmbientMarkerProbe(e) {
    this.ambientMarkerProbe = f(e);
  }
}
var T$d = new W(() => new g());
function r() {
  return T$d.of(F().host);
}
function P6d(e) {
  r().setCliParentSessionId(e);
}
function O6d(e) {
  r().setDynamicTeamContext(e);
}
function Tlo() {
  let e = r(),
    t = e.dynamicTeamContext?.parentSessionId;
  if (t !== void 0 && t !== "") return { sessionId: t, via: "teammate" };
  let n = e.cliParentSessionId;
  return n !== void 0 && n !== "" ? { sessionId: n, via: "launch" } : void 0;
}
function I6d() {
  r().setDynamicTeamContext(null);
}
function nR() {
  return r().dynamicTeamContext;
}
function gz() {
  let e = dW();
  if (e) return e.agentId;
  return r().dynamicTeamContext?.agentId;
}
function eI() {
  let e = dW();
  if (e) return e.agentName;
  return r().dynamicTeamContext?.agentName;
}
function Mf(e) {
  let t = dW();
  if (t) return t.teamName;
  let { dynamicTeamContext: n } = r();
  if (n?.teamName) return n.teamName;
  return e?.teamName;
}
function pu() {
  if (dW()) return !0;
  let { dynamicTeamContext: t } = r();
  return !!(t?.agentId && t?.teamName);
}
function zK(e) {
  return e !== void 0 || pu() || s.CLAUDE_CODE_CHILD_SESSION;
}
function Aon() {
  if (s.CLAUDE_CODE_FORCE_SESSION_PERSISTENCE) return !1;
  if (!(s.CLAUDE_CODE_CHILD_SESSION && Cl() && !pu())) return !1;
  return !r().isChildSessionMarkerAmbientInTmux();
}
function mMa() {
  if (!s.CLAUDE_CODE_CHILD_SESSION) return !1;
  if (process.stdin.isTTY || process.stdout.isTTY) return !1;
  if (!ePd()) return !1;
  return r().ambientMarkerProbe() === "absent";
}
function yz() {
  if (s.CLAUDE_CODE_CHILD_SESSION) return !0;
  if (!s.CLAUDECODE) return !1;
  return s.CLAUDE_CODE_SKIP_PROMPT_HISTORY || (!process.stdin.isTTY && !process.stdout.isTTY);
}
function M6d(e) {
  r().setAmbientMarkerProbe(
    e === null
      ? C
      : () => {
          let t = e();
          return t === !0 ? "ambient" : t === !1 ? "absent" : t;
        },
  );
}
function f(e) {
  let t = null;
  return () => {
    if (t === null)
      try {
        t = e();
      } catch {
        t = "unknown";
      }
    return t;
  };
}
function C() {
  if (!s.TMUX) return "absent";
  let e = PV("tmux");
  if (e === null) return "unknown";
  let t;
  try {
    t = x(e, ["show-environment", "-g"], {
      encoding: "utf8",
      timeout: 250,
      stdio: ["ignore", "pipe", "ignore"],
      cwd: void 0,
      env: Gs(),
      windowsHide: !0,
    });
  } catch {
    return "unknown";
  }
  if (t.status !== 0) return "unknown";
  return A$d(t.stdout) ? "ambient" : "absent";
}
function A$d(e) {
  return e
    .split(`
`)
    .some((t) => t.startsWith("CLAUDE_CODE_CHILD_SESSION="));
}
function z$() {
  let e = dW();
  if (e) return e.color;
  return r().dynamicTeamContext?.color;
}
function hMa() {
  let e = dW();
  if (e) return e.planModeRequired;
  let { dynamicTeamContext: t } = r();
  if (t !== null) return t.planModeRequired;
  return s.CLAUDE_CODE_PLAN_MODE_REQUIRED;
}
function QFe(e) {
  if (!e) return !1;
  let { leadAgentId: t, teammates: n } = e;
  return Object.keys(n).some((a) => a !== t);
}
function pY(e) {
  if (!e?.leadAgentId) return !1;
  let t = gz(),
    n = e.leadAgentId;
  if (t === n) return !0;
  if (!t) return !0;
  return !1;
}
function Zlt(e) {
  for (let t of Object.values(e.tasks))
    if (t.type === "in_process_teammate" && t.status === "running") return !0;
  return !1;
}
function Alo(e) {
  for (let t of Object.values(e.tasks))
    if (t.type === "in_process_teammate" && t.status === "running" && !t.isIdle) return !0;
  return !1;
}
function gMa(e, t) {
  let n = [];
  for (let [a, o] of Object.entries(t.tasks))
    if (o.type === "in_process_teammate" && o.status === "running" && !o.isIdle) n.push(a);
  if (n.length === 0) return Promise.resolve();
  return new Promise((a) => {
    let o = n.length,
      d = () => {
        if ((o--, o === 0)) a();
      };
    e((l) => {
      let m = { ...l.tasks };
      for (let c of n) {
        let i = m[c];
        if (i && i.type === "in_process_teammate")
          if (i.isIdle) d();
          else m[c] = { ...i, onIdleCallbacks: [...(i.onIdleCallbacks ?? []), d] };
      }
      return { ...l, tasks: m };
    });
  });
}
export {
  dW,
  QXr,
  J4,
  CSd,
  nF,
  T$d,
  P6d,
  O6d,
  Tlo,
  I6d,
  nR,
  gz,
  eI,
  Mf,
  pu,
  zK,
  Aon,
  mMa,
  yz,
  M6d,
  A$d,
  z$,
  hMa,
  QFe,
  pY,
  Zlt,
  Alo,
  gMa,
};
