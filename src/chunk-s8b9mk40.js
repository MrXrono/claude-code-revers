// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ns } from "/$bunfs/root/chunk-806ccjhe.js";
import { Bg } from "/$bunfs/root/chunk-px5mn7p7.js";
function QBe(e, n) {
  let a;
  for (let s of Object.values(n))
    if (Bg(s) && s.identity.agentId === e) {
      if (s.status === "running") return s;
      if (!a) a = s;
    }
  return a;
}
function cgr(e, n) {
  let a = QBe(e, n);
  if (a) return { status: "found", task: a };
  let s = Object.values(n)
      .filter(Bg)
      .filter((t) => t.identity.resumableAgentId === e),
    o = s.find((t) => t.status === "running") ?? s[0];
  if (o) return { status: "found", task: o };
  let i = new Map();
  for (let t of Object.values(n)) {
    if (!Bg(t) || t.identity.agentName !== e) continue;
    let d = i.get(t.identity.agentId);
    if (!d || (d.status !== "running" && t.status === "running")) i.set(t.identity.agentId, t);
  }
  let u = [...i.values()],
    m = u.filter((t) => t.status === "running"),
    r = m.length > 0 ? m : u;
  if (r.length === 1 && r[0] !== void 0) return { status: "found", task: r[0] };
  if (r.length > 1)
    return {
      status: "ambiguous",
      candidates: r.map((t) => t.identity.agentId),
      anyLive: r.some((t) => !ns(t.status)),
    };
  return { status: "not_found" };
}
function rul(e) {
  return Npn(e)
    .filter((n) => n.status === "running")
    .map((n) => n.identity.agentId);
}
function Npn(e) {
  return Object.values(e).filter(Bg);
}
export { QBe, cgr, rul, Npn };
