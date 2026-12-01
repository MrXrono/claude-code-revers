// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Sr, CF, RF } from "/$bunfs/root/chunk-cvwep0y9.js";
import { F, B, Dfe, ke, lr, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { Hr } from "/$bunfs/root/chunk-damdrea3.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { mI, cJe } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { readdir as d } from "fs/promises";
import { basename as u, dirname as p, join as s, normalize as f, sep as m } from "path";
function ih() {
  return s(ot(), "projects");
}
function Hke(t) {
  return p(t) === ih() ? u(t) : void 0;
}
function dqo(t) {
  if (typeof t === "string") return Hke(t);
  let { scope: e } = t;
  return e.namespace === "transcript" && e.sessionId === void 0 ? e.projectKey : void 0;
}
class g {
  projectDirCache = new Map();
  agentTranscriptSubdirs = new Map();
  formerProjectDirs = new Set();
  cacheProjectDir(t, e) {
    this.projectDirCache.set(t, e);
  }
  clearProjectDirCache() {
    this.projectDirCache.clear();
  }
  setAgentTranscriptSubdir(t, e) {
    this.agentTranscriptSubdirs.set(t, e);
  }
  clearAgentTranscriptSubdir(t) {
    this.agentTranscriptSubdirs.delete(t);
  }
}
var c = new W(() => new g());
function Ay(t) {
  let e = c.of(F().host),
    n = e.projectDirCache.get(t);
  if (n !== void 0) return n;
  let r = s(ih(), mI(t));
  return (e.cacheProjectDir(t, r), r);
}
function Jit() {
  let t = lr();
  if (t !== null) return Ay(t);
  return cJe() ?? Ay(ke());
}
function J9() {
  return Dfe() ?? Jit();
}
function uka(t) {
  c.of(F().host).formerProjectDirs.add(t);
}
function fka(t) {
  let e = B();
  if (!CF(e)) return t;
  let n = f(t),
    { formerProjectDirs: r } = c.of(F().host);
  for (let i of r) {
    let o = s(i, e) + m;
    if (i !== Jit() && n.startsWith(o)) return s(J9(), e, n.slice(o.length));
  }
  return t;
}
function Yp() {
  return s(J9(), `${B()}.jsonl`);
}
function pka() {
  return J9();
}
function mka(t, e) {
  c.of(F().host).setAgentTranscriptSubdir(t, e);
}
function J8s(t) {
  c.of(F().host).clearAgentTranscriptSubdir(t);
}
function zZt() {
  return s(J9(), B(), "subagents");
}
function i$t(t) {
  return ly(t);
}
function ly(t) {
  let e = c.of(F().host).agentTranscriptSubdirs.get(t),
    n = e ? s(zZt(), e) : zZt();
  return s(n, `agent-${t}.jsonl`);
}
function a$t(t) {
  return RF(t) ? ly(Sr(t)) : void 0;
}
async function Qit(t) {
  let e = Hke(J9());
  if (ae() && t !== void 0 && e !== void 0) return l(t, e, B());
  if (K()) return [];
  let n;
  try {
    n = await d(zZt(), { withFileTypes: !0 });
  } catch {
    return [];
  }
  return n
    .filter((r) => r.isFile() && r.name.startsWith("agent-") && r.name.endsWith(".jsonl"))
    .map((r) => r.name.slice(6, -6));
}
async function l(t, e, n) {
  let r = [];
  try {
    return (
      await Tc(
        (o) =>
          t.listEntries(
            { namespace: "transcript", projectKey: e, sessionId: n },
            { skipKeyStats: !0, skipScopeStats: !0, ...(o !== void 0 && { cursor: o }) },
          ),
        (o) => {
          for (let a of o)
            if (
              a.kind === "key" &&
              a.key.namespace === "transcript" &&
              a.key.agentId !== void 0 &&
              a.key.agentRelPath === void 0 &&
              Hr(a.key.agentId)
            )
              r.push(a.key.agentId);
        },
      )
    ).status === "done"
      ? r
      : [];
  } catch {
    return [];
  }
}
function hka(t, e) {
  let n = {};
  for (let r of Object.values(t)) {
    let i = e[r.id]?.messages;
    if (r.type === "in_process_teammate" && r.identity?.agentId && i && i.length > 0)
      n[r.identity.agentId] = i;
  }
  return n;
}
export { ih, Hke, dqo, Ay, Jit, J9, uka, fka, Yp, pka, mka, J8s, zZt, i$t, ly, a$t, Qit, hka };
