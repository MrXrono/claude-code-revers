// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B } from "/$bunfs/root/chunk-j1694q4f.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { JC } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yke } from "/$bunfs/root/chunk-qg8922hf.js";
import { O0 } from "/$bunfs/root/chunk-a2y15mh2.js";
import { uLi } from "/$bunfs/root/chunk-69z5kghw.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { lx } from "/$bunfs/root/chunk-j9f67rh1.js";
import { e } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { FQn } from "/$bunfs/root/chunk-prprcq6x.js";
function E_o() {
  return FQn() && JC().sessionOwnerHold?.() === !0
    ? "This session belongs to another account. Send a message to see your options."
    : void 0;
}
function FMe(t) {
  let { shipLocalFences: r } = import.meta.require("/$bunfs/root/chunk-xzfnhgwr.js"),
    o = r.peek(t),
    i = o?.conversation !== B();
  if (o?.binding === void 0 || (i && !O0())) {
    let [a] = uLi.peek(t) ?? [];
    return a === void 0
      ? E_o()
      : `${a.typed} is still starting. Wait for it to finish, then try again.`;
  }
  let s = !o.runsNoTool ? "Type /steward stop" : yke() ? "Run /clear" : "Send a message";
  return `${o.ended || i ? "The watch's limits still hold" : "A watch is on"}. ${s} before moving this session to the background.`;
}
function T_o(t) {
  if (t === 0) return "";
  return `Automatic replies to ${t === 1 ? "Artifact comments" : `comments on ${t} Artifacts`} stop when this session moves to the background. Publish again from the background session to turn them back on.`;
}
function v1n({ running: t, finished: r, rerun: o }) {
  if (t === 0) return "";
  let i = r > 0 ? `; ${r} finished ${P(r, "subagent")} ${r === 1 ? "is" : "are"} kept` : "",
    s = o > 0 ? `; ${o} that finished after a failed one ${o === 1 ? "runs" : "run"} again` : "";
  return `${t} running workflow ${P(t, "subagent")} ${t === 1 ? "restarts" : "restart"} from the beginning${i}${s}.`;
}
function llr(t, r) {
  if (t) return "Background anyway (tasks will be stopped)";
  let o = r.running + r.rerun;
  if (r.running > 0)
    return `Background anyway (${o} ${P(o, "subagent")} ${o === 1 ? "restarts" : "restart"})`;
  return "Background";
}
function Pwi(t) {
  let u = v(19),
    {
      summary: r,
      carryOverCount: o,
      monitorParkCount: i,
      workflowAgents: s,
      onConfirm: a,
      onCancel: k,
    } = t;
  const h = r ? `${r} will be stopped.` : "";
  let m;
  if (u[0] !== i) (m = T_o(i)), (u[0] = i), (u[1] = m);
  else m = u[1];
  const y =
    o > 0 ? `${o} ${o === 1 ? "task carries" : "tasks carry"} over to the background session.` : "";
  let c;
  if (u[2] !== s) (c = v1n(s)), (u[2] = s), (u[3] = c);
  else c = u[3];
  let A;
  if (u[4] !== h || u[5] !== m || u[6] !== y || u[7] !== c)
    (A = [h, m, y, c].filter(Boolean)), (u[4] = h), (u[5] = m), (u[6] = y), (u[7] = c), (u[8] = A);
  else A = u[8];
  let f = A;
  const w = r !== "";
  let l;
  if (u[9] !== w || u[10] !== s) (l = llr(w, s)), (u[9] = w), (u[10] = s), (u[11] = l);
  else l = u[11];
  let p;
  if (u[12] !== f) (p = f.length > 0 && e(n, { children: f.join(" ") })), (u[12] = f), (u[13] = p);
  else p = u[13];
  let O;
  if (u[14] !== k || u[15] !== a || u[16] !== l || u[17] !== p)
    (O = e(lx, {
      title: "Background this session?",
      yes: l,
      no: "Stay",
      onYes: a,
      onNo: k,
      children: p,
    })),
      (u[14] = k),
      (u[15] = a),
      (u[16] = l),
      (u[17] = p),
      (u[18] = O);
  else O = u[18];
  return O;
}
export { E_o, FMe, T_o, v1n, llr, Pwi };
