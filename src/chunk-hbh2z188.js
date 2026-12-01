// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { ye } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { bO, Ng } from "/$bunfs/root/chunk-43b9tehq.js";
import { Vu } from "/$bunfs/root/chunk-mp3zqwvz.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { lie } from "/$bunfs/root/chunk-8m0jzpk6.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
import { isAbsolute as m, relative as g, sep as y } from "path";
function u(e) {
  let t = Ng(e),
    n = URL.parse(e);
  if (n === null || !/^(?:http|ws)s?:$/.test(n.protocol)) return t;
  let r = `${n.protocol}//${n.host}`;
  return t === bO ? r : r + n.pathname.replace(/%7B/g, "{").replace(/%7D/g, "}");
}
function P(e) {
  let t = e.indexOf("${"),
    n = URL.parse(`${e.slice(0, t)}@slot.invalid`);
  if (t === -1 || (n !== null && n.host !== "slot.invalid")) return u(e);
  let r = e.lastIndexOf("@"),
    [o = ""] = /^(?:http|ws)s?:\/\//i.exec(e) ?? [],
    i = r === -1 ? e : o + e.slice(r + 1);
  return r > t ? bO : Ng(i.replace(/[?#].*$/s, ""));
}
function Uro(e, t) {
  return { path: m(t) ? g(e, t).replaceAll(y, "/") : t.slice(t.indexOf("/") + 1) };
}
function X4o(e, t, n) {
  let r = { event: e, ...(t !== void 0 && { matcher: t }) };
  switch (n.type) {
    case "command":
      return { ...r, type: n.type, command: n.command, ...(n.args !== void 0 && { args: n.args }) };
    case "script":
      return { ...r, type: "command", command: n.file ?? n.script ?? "", args: [] };
    case "http":
      return { ...r, type: n.type, url: u(n.url) };
    case "prompt":
    case "agent":
      return { ...r, type: n.type, prompt: n.prompt };
    case "mcp_tool":
      return { ...r, type: n.type, server: n.server, tool: n.tool };
  }
}
function xkt(e = {}) {
  return Object.entries(e).flatMap(([t, n]) =>
    n.flatMap(({ matcher: r, hooks: o }) => o.map((i) => X4o(t, r, i))),
  );
}
function nIn(e) {
  let t = /^https?:\/\//.test(e) ? u(e) : Ng(e).replace(/^(?!\.\/)/, "./");
  return { name: t, type: "mcpb", target: t };
}
function Bro(e, t) {
  if ("command" in t)
    return {
      name: e,
      type: "stdio",
      target: t.command,
      ...(t.args !== void 0 && { args: t.args }),
    };
  return {
    name: e,
    type: t.type === "sse" || t.type === "ws" ? t.type : "http",
    target: "url" in t ? P(t.url) : "",
  };
}
function jro(e, t) {
  return { name: e, command: t.command, ...(t.args !== void 0 && { args: t.args }) };
}
function Z7s(e) {
  return { name: e.name, command: e.command };
}
var h = 60000,
  Yen = (e) => e.isBuiltin !== !0,
  v = (e) => e.some((t) => t.modulePath !== void 0);
function MB() {
  let e = Z();
  return (
    e.hookRegistrationInFlight ??
    (e.hookRegistrationOwed ? e.hooksLoadAtStartup : void 0) ??
    e.setupBeforeHooksLoad
  );
}
var w = () => Z().neverNarrowed,
  Gce = (e) => typeof Z().pluginVerdicts.get(e.source) === "string",
  Yze = (e) => e.filter((t) => !Gce(t)),
  Wro = (e, t) => t !== void 0 && !e.includes(`|${t}`) && e.map(Vu).includes(Vu(t));
function QG(e, t, n) {
  let { pluginNarrowings: r, narrowedKeys: o } = Z();
  return [...(r.get(e)?.values() ?? [])].every((i) => {
    let s = i[t];
    if (s === void 0 || w().has(e)) return !0;
    let d = o.get(s) ?? new Set(s.map(Ps));
    return (o.set(s, d), d.has(Ps(n)));
  });
}
function Mcd(e, t) {
  return QG(e, "mcpServers", Z().mcpEntriesListed.get(Ps([e, t])));
}
function eXs(e) {
  let { source: t, hooksConfig: n, monitors: r } = e;
  return [...(Z().pluginNarrowings.get(t)?.values() ?? [])].some(
    (s) => s.hooks !== void 0 || s.monitors !== void 0,
  )
    ? {
        ...e,
        hooksConfig:
          n &&
          qn(n, (s, d) =>
            s?.map((a) => ({
              ...a,
              hooks: a.hooks.filter((f) => QG(t, "hooks", X4o(d, a.matcher, f))),
            })),
          ),
        monitors: r?.filter((s) => QG(t, "monitors", Z7s(s))),
      }
    : e;
}
function Dcd(e) {
  let { pluginNarrowings: t } = Z();
  for (let [n, r] of t) {
    for (let o of r.keys()) if (e.get(n)?.includes(o) === !1) r.delete(o);
    if (r.size === 0) t.delete(n);
  }
}
function zce(e) {
  let { pluginVerdicts: t, pluginNarrowings: n } = Z();
  return [...(e === void 0 ? new Set([...t.keys(), ...n.keys()]) : [e])]
    .flatMap((o) =>
      Gce({ source: o })
        ? [Ps(o)]
        : [...(n.get(o)?.values() ?? [])]
            .map(({ modules: i, ...s }) => s)
            .filter((i) => Object.keys(i).length > 0)
            .map((i) => Ps([o, i])),
    )
    .sort()
    .join(`
`);
}
var X3r = (e) => Z().verdictRoots.get(e.source)?.has(e.path) === !1,
  oIn = (e) => Z().pluginVerdicts.has(e.source) && !X3r(e);
function c(e) {
  let { judgingNow: t, passSawNow: n } = Z();
  return v(e)
    ? e.filter((r) => Yen(r) && !oIn(r) && !(n?.has(r.source) === !0 && t?.has(r.source) === !1))
    : [];
}
function tXs(e) {
  let t = c(e);
  return Yze(e).filter((n) => !t.includes(n));
}
var Gro = (e) => (MB() === void 0 ? Yze(e) : tXs(e)),
  Lcd = (e) => (Z().hookSwapEpoch === 0 || Z().partsBeingRebuilt > 0 ? tXs(e) : Gro(e)),
  rIn = (e) =>
    Z().pluginVerdicts.size === 0 && Z().pluginNarrowings.size === 0
      ? e
      : { ...e, enabled: Yze(e.enabled).map(eXs) },
  l = (e) => MB() !== void 0 && c(e.enabled).length > 0;
async function U3(e) {
  let t = setInterval(() => {}, h);
  try {
    return await e();
  } finally {
    clearInterval(t);
  }
}
async function p(e) {
  if (!e()) return;
  let t = Z(),
    n = new Set();
  await U3(async () => {
    for (let r = e() ? MB() : void 0; r !== void 0 && !n.has(r); r = e() ? MB() : void 0) {
      let o = r;
      await Promise.race([o.catch(() => {}).then(() => n.add(o)), t.verdictNoted.promise]);
    }
  });
}
var mTa = (e) => p(() => l(e)),
  J3r = (e, t) =>
    p(() => (t === void 0 ? !Z().pluginVerdicts.has(e) : !oIn({ source: e, path: t })));
async function R4(e) {
  let t = Z();
  if (!ye()) {
    if ((t.hookRegistrationEpoch === 0 && c(e.enabled).length > 0) || l(e)) {
      if (t.listsBehindVerdict === void 0)
        t.listsBehindVerdict = { joined: Promise.withResolvers(), isJoining: !1 };
      else if (t.listsBehindVerdict.isJoining) t.listsBehindVerdict.isReadAhead = !0;
    }
    return { ...e, enabled: Gro(e.enabled).map(eXs) };
  }
  return (await mTa(e), rIn(e));
}
function nXs(e) {
  let t = Z().listsBehindVerdict;
  if (t === void 0 || t.awaitedBy === e) return;
  return ((t.awaitedBy = e), gn(ue(t.joined.promise, lie), e, () => new Ie()).catch(() => {}));
}
function oXs() {
  let e = Z();
  return MB() === void 0 && e.listsBehindVerdict === void 0
    ? void 0
    : p(() => MB() !== void 0).then(
        () => e.listsBehindVerdict && ue(e.listsBehindVerdict.joined.promise, lie),
      );
}
function Xen() {
  let e = Z().worktreeHooksRefused;
  return e.length === 0
    ? void 0
    : e
        .map(({ name: t, reason: n }) => `The WorktreeCreate hook of ${t} stayed out: ${n}.`)
        .join(" ");
}
var N$t = (e, t) => new Set([...(t ?? []), e]);
export {
  Uro,
  X4o,
  xkt,
  nIn,
  Bro,
  jro,
  Z7s,
  Yen,
  MB,
  Gce,
  Yze,
  Wro,
  QG,
  Mcd,
  eXs,
  Dcd,
  zce,
  X3r,
  oIn,
  tXs,
  Gro,
  Lcd,
  rIn,
  U3,
  mTa,
  J3r,
  R4,
  nXs,
  oXs,
  Xen,
  N$t,
};
