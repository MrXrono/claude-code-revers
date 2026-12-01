// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Zr, Rr, Ft } from "/$bunfs/root/chunk-km97xqf9.js";
import { ao } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { ko, vae } from "/$bunfs/root/chunk-spp0288m.js";
import { Ww, jC } from "/$bunfs/root/chunk-gxfgh1q1.js";
import { L7s } from "/$bunfs/root/chunk-nctk1ycw.js";
import { Dg } from "/$bunfs/root/chunk-551rmmxf.js";
import { aU } from "/$bunfs/root/chunk-ypspyge0.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var XNd = "scripts/bundle-builtin-hooks-module.ts";
function Cqs(o, e) {
  let r = k(o) ? o[e] : void 0;
  return Object.freeze(
    Object.fromEntries((k(r) ? Object.entries(r) : []).filter((t) => typeof t[1] === "string")),
  );
}
function JNd(o, e) {
  let r = k(o) ? o.scan : void 0;
  if (
    k(r) &&
    Array.isArray(r.hooks) &&
    Array.isArray(r.calls) &&
    (r.nextTo === void 0 || Array.isArray(r.nextTo))
  )
    return r;
  throw new A(
    `the build carried no hooks module scan for ${e}`,
    "the build carried no hooks module scan for a built-in",
  );
}
var QNd = (o, e) =>
  new A(`the hooks module of ${o} cannot ship: ${e}`, "the hooks module of a built-in cannot ship");
var RWo = "hooks/register.ts";
var DXl = (o) => `builtin:${o}/${RWo}`;
var efa = "mods";
var s = "mods/";
import { resolve as g } from "path";
var ezr = () => g(import.meta.dirname, "../../../../../..");
import { dirname as E, relative as h, resolve as T, sep as I } from "path";
var m = "builtin-hooks-module:";
function ZNd(o, e) {
  let r = e.slice(m.length);
  return r.startsWith(s)
    ? `${efa}/${r.slice(s.length)}`
    : h(ezr(), T(E(o), r))
        .split(I)
        .join("/");
}
var tfa = "builtin-hooks-module";
var n = ["state.get", "state.set"],
  _ = {
    mode: !0,
    rules: !0,
    servers: !0,
    plugins: !0,
    name: !0,
    launcher: !0,
    focus: !0,
    link: !0,
    gate: !0,
  },
  dNt = (o) => typeof o === "string" && Object.hasOwn(_, o),
  xWo = (o) =>
    o.plugin !== Dg || !`${o.key}.`.startsWith("gate.")
      ? o.key
      : o.key === "gate" && typeof o.id === "string"
        ? `gate.${o.id}`
        : void 0,
  rZn = (o) =>
    o.plugin === Dg && o.key.startsWith("gate.")
      ? { plugin: o.plugin, key: "gate", id: o.key.slice(5) }
      : o,
  Rqs = (o) => (o.plugin === Dg ? "the engine's own values are read-only" : void 0);
var x = ["env.get", "env.set"];
var nfa = (o) => x.includes(o);
var cNt = (o) => n.includes(o);
var f = (o) => (/^[\w$@-]+$/.test(o) ? o : JSON.stringify(o));
var kst = (o) => `${f(o.plugin)}.${f(o.key)}`;
var LXl = "anthropic";
var PWo = ["anthropic", "collector"];
var eFd = (o) => PWo.includes(o);
var xqs = (o) => [
  ...[o, ...(o.surfaceModules ?? [])].flatMap((e) => [
    { file: e.modulePath, source: e.source },
    ...e.linked,
  ]),
  ...(o.shaderModules ?? []).filter((e) => "source" in e),
];
import { join as le } from "path";
function OWo(o, e) {
  return "folder" in e
    ? { path: e.folder, modulePath: le(e.folder, RWo) }
    : { path: Zr, modulePath: DXl(o) };
}
var DCn = se(ko(), (o) => o.set(void 0));
var ofa = () => DCn.get() !== void 0;
var tzr = (o, e) => Rr(o) === Rr(e) && Ft(o) === Ft(e);
var i = (o) => [...(DCn.get() ?? [])].find(([e]) => tzr(e, o))?.[1];
var l = (o) => i(o)?.locked === !0;
var sZn = (o) => l(o) && Ww() === void 0 && !jC() && !L7s(o);
function iZn(o) {
  if (!aU(o.pluginStorageId)) return !o.isPersons && o.sealed !== "unseated";
  let { pluginName: e } = o,
    r = ao().builtinPlugins.get(e),
    t = r?.hooksModule,
    p = t && OWo(e, t);
  return (
    o.pluginStorageId === `${e}@${Zr}` &&
    (p === void 0
      ? r !== void 0 && vae() !== void 0
      : o.pluginRoot === p.path && o.modulePath === p.modulePath)
  );
}
var HXl = (o) => sZn(o.pluginStorageId) && iZn(o);
export {
  XNd,
  Cqs,
  JNd,
  QNd,
  RWo,
  DXl,
  efa,
  ezr,
  ZNd,
  tfa,
  dNt,
  xWo,
  rZn,
  Rqs,
  nfa,
  cNt,
  kst,
  LXl,
  PWo,
  eFd,
  xqs,
  OWo,
  DCn,
  ofa,
  tzr,
  sZn,
  iZn,
  HXl,
};
