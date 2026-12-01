// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xk } from "/$bunfs/root/chunk-xzkd689e.js";
import { cD, jA } from "/$bunfs/root/chunk-yw50bzga.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { randomUUID as R } from "crypto";
var S = 1024,
  h = 1024,
  m = 1024,
  c = 32,
  b = 16,
  w = 524288,
  A = 300000;
function p() {
  return jA(cD, void 0, !0);
}
function y() {
  return {
    isWatched: !1,
    hasMoved: !1,
    taken: void 0,
    goneUntoldToMainAgent: void 0,
    unseen: void 0,
    making: void 0,
    makesLaunchDirectory: !1,
    makingLaunch: void 0,
    launchMadeToldBy: new Map(),
    isMadeAgainUntold: !1,
  };
}
var XD = new Ue(() => ({
  id: R(),
  now: () => performance.now(),
  runningRuns: new Map(),
  finishedRuns: new Map(),
  barredRuns: new Map(),
  keptRuns: new Map(),
  askDirectories: new Map(),
  newestDropped: void 0,
  runEnded: ze(),
  readFileState: p(),
  subagentReadFileStates: new Map(),
  changedFilesPasses: new WeakMap(),
  shell: y(),
}));
function BYa(n) {
  return XD.of(n).id;
}
function Khi(n, e) {
  let i = XD.of(n),
    { runningRuns: r, finishedRuns: s, barredRuns: o } = i;
  if (o.has(e)) return "barred";
  if (r.has(e) || s.has(e)) return "started_before";
  return (r.set(e, i.now()), "claimed");
}
var g = (n, e) => (n === void 0 || e === void 0 ? (n ?? e) : Math.max(n, e));
function l(n, e, i, r) {
  n.delete(e), n.set(e, r);
  let [s] = n;
  if (n.size <= i || s === void 0) return;
  return (n.delete(s[0]), s[1]);
}
function Vhi(n, e) {
  let i = XD.of(n);
  if (!i.runningRuns.delete(e)) return;
  (i.newestDropped = g(i.newestDropped, l(i.finishedRuns, e, S, i.now()))), i.runEnded.emit();
}
function jYa(n, e, { call: i, stop: r }, s) {
  let o = XD.of(n),
    { keptRuns: a, finishedRuns: u } = o;
  if (a.has(e)) return s();
  let d = { call: i, answer: s(), stop: r };
  return (
    a.set(e, d),
    d.answer.then(
      (f) => {
        if ((a.delete(e), u.has(e) && Xk(f ?? null) <= w))
          a.set(e, { ...d, stop: () => {}, endedAt: o.now() });
      },
      () => a.delete(e),
    ),
    d.answer
  );
}
function WYa(n, e, i) {
  let { keptRuns: r, now: s } = XD.of(n),
    o = [...r].filter(([, u]) => u.endedAt !== void 0);
  o.forEach(([u, { endedAt: d = 0 }], f) => {
    if (s() - d > A || o.length - f > b) r.delete(u);
  });
  let a = r.get(e);
  return a?.call === i ? a : void 0;
}
function GYa(n, e) {
  let i = XD.of(n),
    r = i.runningRuns.get(e);
  if (r !== void 0) return { state: "running", since_ms: Math.round(i.now() - r) };
  if (i.finishedRuns.has(e)) return { state: "finished" };
  if (!i.barredRuns.has(e)) i.newestDropped = g(i.newestDropped, l(i.barredRuns, e, h, i.now()));
  return { state: "unknown", barred: !0 };
}
function zYa(n, e, i) {
  l(XD.of(n).askDirectories, e, m, i);
}
function KYa(n, e) {
  return XD.of(n).barredRuns.has(e);
}
function VYa(n, e) {
  let { runningRuns: i, finishedRuns: r } = XD.of(n);
  return i.has(e) || r.has(e);
}
function qYa(n, e) {
  return XD.of(n).runningRuns.has(e);
}
function YYa(n, e) {
  return XD.of(n).runEnded.subscribe(e);
}
function XYa(n) {
  return [...XD.of(n).runningRuns.keys()];
}
function JYa(n) {
  let { newestDropped: e, now: i } = XD.of(n);
  return e === void 0 ? void 0 : Math.round(i() - e);
}
function QYa(n, e) {
  let { readFileState: i, subagentReadFileStates: r } = XD.of(n);
  return e === void 0 ? i : r.get(e);
}
function Zor(n, e) {
  let { readFileState: i, subagentReadFileStates: r } = XD.of(n);
  if (e === void 0) return i;
  let s = r.get(e) ?? p();
  r.delete(e), r.set(e, s);
  let [o] = r.keys();
  if (r.size > c && o !== void 0)
    r.delete(o), t(`[mcp serve] more than ${c} subagents: dropped the read record of ${o}`);
  return s;
}
export { XD, BYa, Khi, Vhi, jYa, WYa, GYa, zYa, KYa, VYa, qYa, YYa, XYa, JYa, QYa, Zor };
