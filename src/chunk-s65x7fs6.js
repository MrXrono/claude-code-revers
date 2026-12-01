// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lln, b4a, K, Tb, Cf, wX } from "/$bunfs/root/chunk-j1694q4f.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ds } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { rA, Qw } from "/$bunfs/root/chunk-km97xqf9.js";
import { dr } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Kh } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { or } from "/$bunfs/root/chunk-yvhjwrbf.js";
import { _9e, nTa } from "/$bunfs/root/chunk-27cr6c2m.js";
import { vkt, R4o, wro, Jk, Uen, zEa, Og, E3r, lh, YP } from "/$bunfs/root/chunk-88t0xg7c.js";
import { RB, BPe } from "/$bunfs/root/chunk-nctk1ycw.js";
import { Cro } from "/$bunfs/root/chunk-gtkb116k.js";
import { hro, Dge } from "/$bunfs/root/chunk-wg26yxyc.js";
var Pld = Symbol("plainOutputIsContext"),
  E = Symbol("onAModsServer"),
  k = Symbol("ofAModsAgent"),
  Ava = Symbol("onAConnector");
class Cva extends Error {
  name = "NoAnswerInTimeError";
}
class Rva extends Error {
  name = "InputTooLargeToSendError";
}
var m = ["projectSettings", "flagSettings", "policySettings"];
function o7(o) {
  let e = Cf();
  if (e === void 0) return;
  let r = "settingsSource" in o ? m.find((n) => n === o.settingsSource) : void 0;
  if (r !== void 0) return { settingsSource: r };
  return "pluginId" in o && typeof o.pluginId === "string" && e.holds(o.pluginId)
    ? { pluginId: o.pluginId }
    : void 0;
}
function a(o) {
  return o.type === "command" || o.type === "prompt";
}
function xva(o) {
  return o.if === void 0 || dr(o.if).ruleContent === void 0;
}
function Pva(o, e) {
  return o.settingsSource === "projectSettings" || !xva(e);
}
function m$t(o, e) {
  return (
    a(e) ||
    ((e.type === "http" || e.type === "prompt" || e.type === "agent" || e.type === "mcp_tool") &&
      o.settingsSource === "projectSettings") ||
    (e.type === "mcp_tool" && o.pluginId !== void 0 && (E in e || Ava in e)) ||
    (e.type === "agent" && o.pluginId !== void 0) ||
    (e.type === "http" && (o.pluginId !== void 0 || o.settingsSource === "policySettings"))
  );
}
function hen(o) {
  let e = Cf();
  if (e === void 0 || lh()) return [];
  let r = E3r();
  return m.flatMap((n) =>
    (
      n === "projectSettings"
        ? zEa() && e.holdsPluginsBesideRepos?.() !== !0
        : r && n !== "policySettings"
    )
      ? []
      : e.settingsHooks(n, o),
  );
}
function _5r(o) {
  return y([o.server, o.tool, o.input ?? {}]);
}
var Foo =
    "a cloud session does not run command, script, HTTP or MCP tool hooks from the shared server it runs on",
  I = new Set(["prompt", "agent", "callback", "function"]);
function P(o) {
  return I.has(o.type);
}
function S5r(o) {
  if (!K()) return o;
  return o.flatMap((e) => {
    let r = o7(e),
      n = e.hooks.filter((i) => P(i) || (r !== void 0 && m$t(r, i)));
    return n.length > 0 ? [{ ...e, hooks: n }] : [];
  });
}
var w = { command: "command", script: "script", http: "HTTP", mcp_tool: "MCP tool" };
function Y9s(o) {
  return {
    permissionRequestResult: {
      behavior: "deny",
      message: `The PermissionRequest ${w[o.type] ?? o.type} hook can't run in this cloud session, so this permission request is denied.`,
    },
    outcome: "blocking",
    hook: o,
  };
}
function gen() {
  let o = J_();
  return (o === "tool_container_daemon" || o === "hosted_worker") && !Kh();
}
function $oo() {
  return s.CLAUDE_CODE_REQUIRED_PLUGINS_HOLD === !0 && gen();
}
var R = "tengu_keen_rabbit";
function qC(o, e) {
  return S5r(x(o, e?.withoutCheckoutHooks === !0));
}
function x(o, e) {
  let r = or("hooks"),
    n = (Tb()?.[o] ?? []).filter(
      (l) =>
        !("pluginRoot" in l && (Lln() === "plugins" || (o === "SessionEnd" && b4a(l.pluginRoot)))),
    );
  if (lh()) return r ? hro(o) : n.filter((l) => !("pluginRoot" in l) && !("deviceOwner" in l));
  let i = g();
  if (r)
    return [
      ...hro(o),
      ...n.filter((l) => "pluginRoot" in l && u(l.pluginId, i) && H(l, i.managedPluginIds) !== !1),
    ];
  let { managedOnly: d, managedPluginIds: h } = i,
    b = E3r(),
    c = YP()?.[o] ?? [];
  return [
    ...(e ? R4o(c, o) : c),
    ...hen(o),
    ...(d ? [] : (wX()?.[o] ?? [])),
    ...n.filter(
      (l) =>
        H(l, h) ??
        ((!("pluginRoot" in l) || u(l.pluginId, i, l.organizationRequires)) &&
          !(b && "deviceOwner" in l)),
    ),
  ];
}
function H(o, e) {
  let r = Cf();
  if (!M(o) || r?.holds(o.pluginId) !== !0) return;
  return (
    !r.standsDown(o.pluginId) &&
    !(Uen() && !e?.has(o.pluginId)) &&
    !(Dge() && r.isPersonsOwn?.({ pluginId: o.pluginId }) !== !1)
  );
}
var p = new WeakMap();
function Old(o, e) {
  p.set(o, e);
}
function Ova(o) {
  return p.get(o)?.() === !0;
}
function lkt(o) {
  return p.has(o);
}
function Iva(o) {
  return Cf()?.standsDown(o) === !1 && !lh() && !Uen();
}
function Ild(o, e) {
  let r = Cf();
  return S5r(
    o.flatMap((n) => {
      if (n.skillRoot === void 0 || r?.holds(n.skillRoot) !== !0) {
        if (!e) return [n];
        let i = n.hooks.filter((d) => d.type === "prompt" && Ova(d));
        return i.length > 0 ? [{ ...n, hooks: i }] : [];
      }
      return n.hooks.every((i) => a(i) || i.type === "http" || k in i) && Iva(n.skillRoot)
        ? [{ ...n, pluginId: n.skillRoot }]
        : [];
    }),
  );
}
function M(o) {
  return "pluginRoot" in o && o.hooks.every((e) => m$t(o, e));
}
function dkt(o) {
  return BPe(o);
}
function g(o = Jk() || or("hooks")) {
  return { managedOnly: o, managedPluginIds: o ? f() : null, keepsRequiredPlugins: o && Wqo() };
}
function f() {
  let o = RB(),
    e = _9e()?.managedPluginIds;
  return e === void 0 || ge("policySettings")?.allowManagedHooksOnly === !0
    ? o
    : new Set([...(o ?? []), ...e]);
}
function Mva() {
  try {
    if (rA() !== !0 && Object.keys(Qw() ?? {}).length === 0) return;
    if (S(R, !0, { withoutOverrides: !0 }) === !1) return;
    let o = vkt(),
      e = o?.disableAllHooks === !0,
      r = o?.allowManagedHooksOnly === !0;
    if (e || r)
      nTa({
        disableAllHooks: e,
        allowManagedHooksOnly: r,
        commandPluginSourcesOff: Cro(),
        managedPluginIds: f() ?? new Set(),
      });
  } catch {
    let o = _9e();
    nTa({
      disableAllHooks: o?.disableAllHooks === !0,
      allowManagedHooksOnly: !0,
      commandPluginSourcesOff: !0,
      managedPluginIds: o?.managedPluginIds ?? new Set(),
    }),
      t(
        "Hooks: could not read the organization's hook restrictions before emptying the managed settings. Only managed hooks run, and plugins fetched by a command stay off, until the next settings fetch is answered or Claude Code restarts.",
        { level: "error" },
      );
  }
}
function Wqo() {
  return $oo() && !or("hooks") && !Uen() && !wro();
}
function u(o, { managedOnly: e, managedPluginIds: r, keepsRequiredPlugins: n }, i = !1) {
  return !e || r?.has(o) === !0 || (i && n);
}
function h$t(o) {
  return u(o, g(!0));
}
function uOn(o, e = !1) {
  return EQ() && !Og() && u(o, g(), e);
}
function EQ() {
  let o = Ds() || or("hooks");
  return !lh() && (!o || RB() !== null);
}
export {
  Pld,
  Ava,
  Cva,
  Rva,
  o7,
  xva,
  Pva,
  m$t,
  hen,
  _5r,
  Foo,
  S5r,
  Y9s,
  gen,
  $oo,
  qC,
  Old,
  Ova,
  lkt,
  Iva,
  Ild,
  dkt,
  Mva,
  Wqo,
  h$t,
  uOn,
  EQ,
};
