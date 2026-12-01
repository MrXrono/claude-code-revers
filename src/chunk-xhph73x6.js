// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { B, Su } from "/$bunfs/root/chunk-j1694q4f.js";
import { U0e } from "/$bunfs/root/chunk-pds458kp.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ys } from "/$bunfs/root/chunk-43b9tehq.js";
import { Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
import { swe } from "/$bunfs/root/chunk-07yqn1sj.js";
import { _Lt } from "/$bunfs/root/chunk-vtkgx540.js";
import { N0e, uXn, n3 } from "/$bunfs/root/chunk-m8g0ky5e.js";
import { KAe, ghn } from "/$bunfs/root/chunk-wjwxgqt1.js";
import { bmn } from "/$bunfs/root/chunk-hgv9qzvv.js";
import { Zzn } from "/$bunfs/root/chunk-07r4q3z1.js";
import { Xmn, cOt, $gl } from "/$bunfs/root/chunk-q5hxh6tw.js";
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Yia, Xia, Gde, Phe, p_, ZRe, exe, xte, DTn } from "/$bunfs/root/chunk-px5mn7p7.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
function hmt() {
  return !s.CLAUDE_DISABLE_ADOPT;
}
var c = 50;
function l(e) {
  let r = [];
  for (let n of Su()) {
    if (e && !e(n)) continue;
    r.push({ label: "scheduled task", detail: `${_Di(n)} \xB7 ${Ei(U0e(n.prompt), c, !0)}` });
  }
  return r;
}
function _Di(e) {
  let r = !e.recurring && N0e(e.cron),
    n = r && uXn(r, new Date(e.createdAt), { oneShot: !0 });
  if (!n) {
    let t = n3(e.cron);
    return t.charAt(0).toLowerCase() + t.slice(1);
  }
  let o = Math.max(0, n.getTime() - Date.now());
  return `${e.kind === "loop" ? "wakes" : "runs once"} in ${Mn(o, { mostSignificantOnly: !0 })}`;
}
function uqt(e, { mcpClients: r, backgroundOnly: n = !1 } = {}) {
  let o = new Set(
      Object.values(e).flatMap((t) =>
        t.type === "local_agent" &&
        t.agentType !== "main-session" &&
        (DTn(t) || t.status === "killed")
          ? [t.agentId]
          : [],
      ),
    ),
    i = (t) => {
      if (ns(t.status) || (n && !p_(t)) || DTn(t)) return !1;
      switch (t.type) {
        case "remote_agent":
        case "dream":
        case "post_turn_memory":
          return !1;
        case "monitor_ws":
          return !t.ambient;
        case "in_process_teammate":
          return !xte(t);
        case "mcp_task":
          return !b(t, r);
        case "local_bash":
          return !(o.has(t.agentId ?? "") || (t.stopsOnExit && y(t.kind)));
        default:
          return !0;
      }
    };
  return [
    ...Object.values(e)
      .filter(i)
      .map((t) => ({
        label: ZRe(t) ? Yia.monitor_mcp : Xia(t.type),
        detail: Ei(Ys(t.description), c, !0),
      })),
    ...l(),
  ];
}
function k(e) {
  return Phe(e) && !KAe(e);
}
function p(e) {
  return Object.values(e)
    .filter(p_)
    .filter((r) => r.type !== "remote_agent" && r.type !== "dream" && r.type !== "post_turn_memory")
    .filter((r) => !k(r));
}
function m(e) {
  if (e.status !== "running" && e.status !== "pending") return !1;
  if (exe(e)) return !1;
  if (
    e.type === "in_process_teammate" &&
    e.evictAfter === 0 &&
    e.currentWorkAbortController === void 0 &&
    xte(e)
  )
    return !1;
  if (e.type === "remote_agent" || e.type === "dream" || e.type === "post_turn_memory") return !1;
  if (e.type === "mcp_task" && e.abortController === void 0) {
    if (e.protocol === "sep2663") {
      if (e.parked === !0) return !1;
      return e.sidecarSessionId !== B() || e.sidecarProjectDir !== swe();
    }
    return !1;
  }
  if (Phe(e)) return !1;
  return !0;
}
function T(e) {
  return KAe(e) && e.frameLive !== void 0;
}
function SDi() {
  return hmt() && !s.CLAUDE_CODE_DISABLE_BG_EXIT_HANDOFF;
}
function h(e) {
  return KAe(e) && ghn(e);
}
function Qpl(e) {
  return Object.values(e).some(h) || $gl() || cOt().size > 0;
}
function Mpe(e) {
  return Object.values(e).some(m);
}
function lq(e, { sessionCrons: r = !0 } = {}) {
  let n = p(e),
    o = r ? Su().length : 0,
    i = C(n.map(d)),
    t = new Set(n.flatMap((u) => (T(u) ? [u.frameLive.slug] : []))),
    a = !hmt() ? 0 : U(C([...Xmn(), ...cOt()]), (u) => !t.has(u));
  if (a > 0 && !i.includes("artifact_watch")) i.push("artifact_watch");
  let f = SDi() ? t.size + a : 0;
  if (o > 0) i.push("session_cron");
  let g = U(Object.values(e), _Lt);
  return {
    count: n.length + o + a,
    restartableCount: g,
    kinds: i,
    drainableMonitors: f,
    carriedMonitors: t.size + a,
  };
}
function d(e) {
  if (Phe(e)) return "artifact_watch";
  return Gde(e) ? "monitor" : e.type;
}
function XPt(e, r) {
  let n = p(e),
    o = l(r?.cronFilter),
    i = n.length + o.length,
    t = C(n.map(d));
  if (o.length > 0) t.push("session_cron");
  let a = [bmn(n), o.length ? `${o.length} ${P(o.length, "loop")}` : ""];
  return { count: i, kinds: t, summary: a.filter(Boolean).join(", ") };
}
function Zpl() {
  let { tasks: e } = Zzn();
  if (e === 0) return;
  return `Detached. ${e} ${P(e, "task")} still running. Run \`claude agents\` to see your background sessions.`;
}
function b(e, r) {
  if (m(e)) return !1;
  let n = r?.find((o) => o.name === e.serverName)?.config.type;
  return n !== void 0 && n !== "stdio" && n !== "sdk";
}
function y(e) {
  return e !== "monitor" || S("tengu_mossy_dijkstra", !0);
}
export { hmt, _Di, uqt, SDi, Qpl, Mpe, lq, XPt, Zpl };
