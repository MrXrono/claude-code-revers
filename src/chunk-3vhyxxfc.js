// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ef } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { uct, lF } from "/$bunfs/root/chunk-551rmmxf.js";
import { rxe, LC } from "/$bunfs/root/chunk-cf3fe025.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { yo } from "/$bunfs/root/chunk-wk2fs3n6.js";
var djr = {};
yo(djr, {
  FALLBACK_RENDER_SITE: () => a,
  activeModNames: () => UJn,
  changed: () => u,
  copyInterface: () => n,
  copyPlugin: () => l,
  default: () => djr,
  devtoolsEvents: () => E,
  devtoolsHooks: () => c,
  devtoolsInterfaces: () => I,
  devtoolsRenderSites: () => L,
  failed: () => m,
  hooksOn: () => BJn,
  latest: () => hHt,
  loadedArgsOf: () => LC,
  loadedModuleNamed: () => rxe,
  providersOf: () => VTn,
  publishHookFailure: () => K7t,
  publishInterfaces: () => f3l,
  publishRegistry: () => p3l,
  publishRenderSites: () => m3l,
  snapshots: () => f,
  subscribeHookFailures: () => M2s,
  subscribeRegistry: () => Yde,
});
var UJn = (e) => e.filter((o) => !ef(o.args.pluginStorageId)).map((o) => o.name);
var u = ze();
var m = ze();
var a = {
  event: "ui.render",
  component: "AskUserQuestion",
  drawnBy: "AskUserQuestionPermissionDialog",
};
function f() {
  let e = [],
    o = [a],
    i = [];
  return {
    plugins: () => e,
    setPlugins: (s) => {
      e = s;
    },
    renderSites: () => o,
    setRenderSites: (s) => {
      o = s;
    },
    interfaces: () => i,
    setInterfaces: (s) => {
      i = s;
    },
  };
}
var hHt = se(f(), (e) => e.setPlugins([]));
function VTn(e, o) {
  let { calls: i } = e.args.scan,
    s = [],
    b = hHt
      .interfaces()
      .filter(({ name: t, methods: x }) =>
        s.some((p) => p.startsWith(`${t}.`))
          ? x.some((p) => i.includes(`${t}.${p}`))
          : i.some((p) => p.startsWith(`${t}.`)),
      )
      .map(({ owner: t }) => t);
  return o.filter((t) => t !== e && b.includes(t.name));
}
var K7t = m.emit;
function n(e) {
  return e.owner === void 0
    ? { name: e.name, methods: [...e.methods], suppressedBy: e.suppressedBy }
    : { name: e.name, methods: [...e.methods], owner: e.owner };
}
var l = (e) => ({
  name: e.name,
  events: [...e.events],
  calls: [...e.calls],
  tier: e.tier,
  generation: e.generation,
});
var BJn = (e) =>
  hHt.plugins().flatMap((o) => {
    let i = o.events.find((s) => lF(s, e));
    if (i === void 0) return [];
    return [{ plugin: o.name, tier: o.tier, hook: i, generation: o.generation }];
  });
function E() {
  let e = {};
  for (let o of uct) e[o] = BJn(o);
  return e;
}
var c = () => hHt.plugins().map(l);
var I = () => hHt.interfaces().map(n);
var L = () => hHt.renderSites().map((e) => ({ ...e }));
var f3l = (e) => hHt.setInterfaces(e.map(n));
function p3l(e) {
  hHt.setPlugins(e.map(l)), u.emit(c());
}
var m3l = (e) => hHt.setRenderSites(e.map((o) => ({ ...o })));
var M2s = m.subscribe;
var Yde = u.subscribe;
export { UJn, hHt, VTn, K7t, BJn, f3l, p3l, m3l, M2s, Yde, djr };
