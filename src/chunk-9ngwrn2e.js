// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { SBa, ein } from "/$bunfs/root/chunk-7x5110ep.js";
import { iH } from "/$bunfs/root/chunk-jt0q412w.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
function Rkt(r) {
  let o = Z().loadedModules.find((p) => p.name === r);
  return o === void 0 || $l(o);
}
var qze = (r, o) => `mcp__${Nn(r)}__${o}`;
var w = ["agent", "claudeai", "enterprise", "local", "managed", "project", "user"];
function X7s() {
  let r = new Map(),
    o = new Map(),
    p = new Set(),
    i = new Map(),
    c = new Map(),
    d = new Map(),
    g = new Map(),
    m = (e, t) => (i.get(t) === e ? t : qze(e, t)),
    f = (e, t) => qze(o.get(e) ?? "", t),
    u = (e, t) => [...(r.get(e)?.keys() ?? [])].find((s) => m(o.get(e) ?? "", s) === t);
  function l(e, t, s) {
    if (s) i.set(t, e);
    else if (i.get(t) === e) i.delete(t), c.set(qze(e, t), t);
    v();
  }
  function v() {
    let e = [...i].map(([n, a]) => [qze(a, n), n]),
      t = Object.fromEntries([...c, ...e]),
      s = () => ({
        names: t,
        calls: Object.fromEntries([...Z().bareCalls].map(([n, a]) => [n, a && qze(a, "")])),
      });
    SBa.set(i.size === 0 ? null : Object.fromEntries(e)), ein.set(i.size + c.size === 0 ? null : s);
  }
  return {
    list: (e) => (Rkt(e) ? [...(r.get(e)?.values() ?? [])] : []),
    own: (e) => {
      let t = r.get(e) ?? new Map();
      return (r.set(e, t), t);
    },
    serverKey: (e) => o.get(e),
    ownerOfKey: (e, t = "") =>
      [...o.entries()].find(
        ([s, n]) => n === e && !(d.has(s) && r.get(s)?.size === 0 && w.includes(t)),
      )?.[0],
    keyed: (e, t) => {
      o.set(e, t), p.add(t);
    },
    minted: (e) => p.has(e),
    bareHolder: (e) => i.get(e),
    landed: l,
    nameOf: m,
    isEmpty: () => o.size === 0,
    remove: (e, t) => {
      let s = u(e, t);
      if (s === void 0)
        return [...(d.get(e) ?? [])].some(
          (n) => !r.get(e)?.has(n) && (f(e, n) === t || c.get(f(e, n)) === t),
        );
      return (
        r.get(e)?.delete(s), d.set(e, new Set(d.get(e)).add(s)), l(o.get(e) ?? "", s, !1), !0
      );
    },
    sawListed: (e, t) => {
      let s = new Map(g.get(e));
      for (let n of t)
        if (n.mcpInfo?.serverName === o.get(e) && u(e, n.name) !== void 0) s.set(n.name, n);
      g.set(e, s);
    },
    lastListed: (e, t) => g.get(e)?.get(t),
    hasRemoved: (e, t) => Rkt(e) && [...(d.get(e) ?? [])].some((s) => f(e, s) === t),
    disposed: () =>
      [...d].flatMap(([e, t]) => [...t].filter((s) => !r.get(e)?.has(s)).map((s) => f(e, s))),
    forget: (e) => {
      for (let t of r.get(e)?.keys() ?? []) l(o.get(e) ?? "", t, !1);
      for (let [t, s] of c) if (f(e, s) === t) c.delete(t);
      v(), r.delete(e), o.delete(e), d.delete(e), g.delete(e);
    },
  };
}
var hg = X7s();
function KI(r, o) {
  if (o.type === "sdk" && iH(o)) return "sdk";
  if (nd(o) || y(r, o.scope)) return "plugin";
  return o.scope;
}
function Eat(r) {
  return {
    name: r.serverName,
    source:
      r.source ??
      (r.pluginTelemetry !== void 0 || y(r.serverName, r.scope ?? "dynamic")
        ? "plugin"
        : r.serverType === "sdk"
          ? "sdk"
          : (r.scope ?? "dynamic")),
  };
}
function y(r, o) {
  return o === "dynamic" && hg.ownerOfKey(r) !== void 0;
}
export { Rkt, qze, X7s, hg, KI, Eat };
