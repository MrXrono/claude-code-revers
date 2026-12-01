// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ep } from "/$bunfs/root/chunk-w4a9fxt3.js";
import { Hr, PH, ut } from "/$bunfs/root/chunk-damdrea3.js";
import { uk, YPn } from "/$bunfs/root/chunk-6jg5rae5.js";
import { Tc } from "/$bunfs/root/chunk-955dbcg4.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
var be = Symbol("wholeLine");
import { readdir as C, readFile as Fe } from "fs/promises";
import { isAbsolute as h, join as m, relative as w, sep as p } from "path";
function v(i) {
  let e = w(Ep(), i);
  if (e === "" || e.startsWith(`..${p}`) || e === ".." || h(e)) return null;
  let n = e.split(p);
  return n.length < 4 || n[2] !== "subagents" ? null : n;
}
function sel(i) {
  let e = v(i),
    n = e?.at(-1);
  if (!e || !n?.startsWith("agent-") || !n.endsWith(".jsonl")) return null;
  let o = n.slice(6, -6),
    r = e.slice(3, -1);
  if (!PH([e[0], e[1], o]) || (r.length > 0 && !PH(r))) return null;
  let a = ut.transcript(e[0], e[1], o, r.length > 0 ? r : void 0);
  return uk(a) === void 0 ? a : null;
}
async function iel(i, e, { rejectUnlistable: n = !1, withLinks: o = !1 } = {}) {
  let r = ae() && e !== void 0 ? x(i) : null;
  if (e !== void 0 && r !== null) return B(e, r, i, P, n);
  let a = [];
  async function u(d) {
    let c;
    try {
      c = await C(d, { withFileTypes: !0 });
    } catch (s) {
      if (n && !q(s)) throw s;
      return;
    }
    for (let s of c) {
      let l = o && s.isSymbolicLink();
      if ((s.isFile() || l) && s.name.startsWith("agent-") && s.name.endsWith(".jsonl")) {
        let g = s.name.slice(6, -6);
        a.push({ agentId: g, filePath: m(d, s.name), ...(l && { isLink: l }) });
      } else if (s.isDirectory()) await u(m(d, s.name));
    }
  }
  return (await u(i), a);
}
function x(i) {
  let e = w(Ep(), i);
  if (e === "" || e.startsWith(`..${p}`) || h(e)) return null;
  let n = e.split(p);
  if (
    n.length !== 3 ||
    n[0] === void 0 ||
    n[1] === void 0 ||
    n[2] !== "subagents" ||
    !PH([n[0], n[1]])
  )
    return null;
  let o = { namespace: "transcript", projectKey: n[0], sessionId: n[1] };
  return YPn(o) === void 0 ? o : null;
}
var P = 1e4;
async function B(i, e, n, o, r) {
  let a = [],
    u = [e],
    d = new Set([""]),
    c = 0;
  try {
    while (u.length > 0) {
      if (++c > o) throw Error("sub-agent listing incomplete");
      let s = WS(u),
        l = [];
      if (
        (
          await Tc(
            (f) =>
              i.listEntries(s, {
                skipKeyStats: !0,
                skipScopeStats: !0,
                ...(f !== void 0 && { cursor: f }),
              }),
            (f) => {
              for (let t of f)
                if (
                  t.kind === "key" &&
                  t.key.namespace === "transcript" &&
                  t.key.agentId !== void 0 &&
                  Hr(t.key.agentId) &&
                  (t.key.agentRelPath === void 0 || PH(t.key.agentRelPath))
                )
                  a.push({
                    agentId: t.key.agentId,
                    filePath: m(n, ...(t.key.agentRelPath ?? []), `agent-${t.key.agentId}.jsonl`),
                  });
                else if (
                  t.kind === "scope" &&
                  t.scope.namespace === "transcript" &&
                  t.scope.agentRelPath !== void 0 &&
                  PH(t.scope.agentRelPath) &&
                  !d.has(t.scope.agentRelPath.join("/"))
                ) {
                  let y = { ...e, agentRelPath: t.scope.agentRelPath };
                  if (YPn(y) === void 0) d.add(t.scope.agentRelPath.join("/")), l.push(y);
                }
            },
          )
        ).status !== "done"
      )
        throw Error("sub-agent listing incomplete");
      u.unshift(...l);
    }
  } catch (s) {
    if (r) throw s;
    return [];
  }
  return a;
}
export { sel, iel };
