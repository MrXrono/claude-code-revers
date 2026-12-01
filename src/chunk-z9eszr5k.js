// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { je } from "/$bunfs/root/chunk-8em4d3fw.js";
import { G7 } from "/$bunfs/root/chunk-551rmmxf.js";
import { Zwe, f_ } from "/$bunfs/root/chunk-2j7ebmn1.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { zPe, bd, H$t, $l } from "/$bunfs/root/chunk-mkmtpesx.js";
import { ko } from "/$bunfs/root/chunk-spp0288m.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { Mz } from "/$bunfs/root/chunk-dj981q8k.js";
import { GRe } from "/$bunfs/root/chunk-zm88j3pk.js";
import { Ug } from "/$bunfs/root/chunk-va6jkwmn.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
var R = new Set([
  "agent.offer",
  "agent.report",
  "attribution.text",
  "command.describe",
  "env.get",
  "prompt.section",
  "tool.describe",
  "tool.offer",
  "vcs.detect",
  "vcs.isolate",
  "vcs.list",
  "vcs.release",
  "vcs.status",
]);
function EG(o, e, t, n) {
  if (
    !R.has(o) ||
    s.CLAUDE_CODE_DISABLE_LONE_SEC_DEFAULT_SHORTCUT ||
    Z().hooksRespawns.size > 0 ||
    Mz()
  )
    return !1;
  let a = f_(o, e, { among: t }),
    r = a.filter((d) => !Ug(d));
  return r.length < a.length && (r.length === 0 || !GRe(o, n, r));
}
function OWe(o) {
  let e = Z(),
    t = o === "session.append" && e.appendsInFlight.size > 0;
  return (o === "session.append" || o === "prompt.attachment") &&
    !t &&
    !s.CLAUDE_CODE_DISABLE_LONE_SEC_DEFAULT_SHORTCUT &&
    e.hooksRespawns.size === 0 &&
    !Mz()
    ? e.loadedModules.filter((a) => !Ug(a))
    : e.loadedModules;
}
var m = se(ko(), (o) => o.set(void 0));
function h({ environmentId: o = -1 }) {
  return m.get() !== void 0 && Z().sandboxedLoads.has(o);
}
var P = {
    "fs.read": "container",
    "fs.write": "container",
    "fs.list": "container",
    "fs.exists": "container",
    "fs.stat": "container",
    "process.run": "container",
    "process.spawn": "container",
    "http.fetch": "container",
    "http.stream": "container",
    "env.get": "container",
    "store.get": "container",
    "store.set": "container",
    "store.delete": "container",
    "store.keys": "container",
    "session.authorize": "container",
    "env.set": "container",
    "process.hookEnv": "container",
    "session.info": "container",
    "session.machine": "container",
    "settings.read": "session",
    "config.list": "session",
    "config.set": "session",
    "flag.value": "session",
    "vcs.detect": "session",
    "vcs.diff": "session",
    "vcs.list": "session",
    "vcs.status": "session",
    "fs.remove": "host",
    "fs.rename": "host",
    "fs.copy": "host",
    "feedback.review": "refused",
    "feedback.draft": "refused",
    "feedback.discard": "refused",
    "session.awake": "refused",
    "session.waitUntil": "refused",
    "session.load": "refused",
    "fs.ancestors": "host",
    "wasm.compile": "host",
    ...{},
    ...{},
    "audio.play": "host",
    "audio.speak": "host",
    "vcs.isolate": "host",
    "vcs.release": "host",
    "model.complete": "host",
    "model.stream": "host",
    "model.classify": "host",
    "model.fork": "host",
    "mcp.call": "host",
    "mcp.connect": "host",
    "interface.call": "host",
    "session.cwd": "host",
    "session.root": "host",
    "session.model": "host",
    "session.turns": "host",
    "session.id": "host",
    "session.messages": "host",
    "session.repo": "host",
    "session.surface": "host",
    "session.surfaces": "host",
    "session.identity": "host",
    "session.usage": "host",
    "session.version": "host",
    "session.redact": "host",
    "session.compact": "host",
    "session.send": "host",
    "session.append": "host",
    "turn.abort": "host",
    "turn.background": "host",
    "decision.ask": "host",
    "prompt.submit": "host",
    "prompt.read": "host",
    "prompt.media": "host",
    "prompt.fill": "host",
    "prompt.paint": "host",
    "prompt.suggest": "host",
    "prompt.compose": "host",
    "tool.list": "host",
    "tool.call": "host",
    "tool.check": "host",
    "tool.register": "host",
    "agent.spawn": "host",
    "agent.call": "host",
    ...{},
    "agent.list": "host",
    "agent.limits": "host",
    "agent.register": "host",
    "ui.ask": "host",
    "command.list": "host",
    "command.register": "host",
    "command.run": "host",
    "registration.dispose": "host",
    "telemetry.log": "host",
    "telemetry.mark": "host",
    "ui.toast": "host",
    "ui.status": "host",
    "ui.log": "host",
    "ui.notice": "host",
    "ui.notify": "host",
    "ui.cancelNotify": "host",
    "ui.invalidate": "host",
    "ui.open": "host",
    "ui.close": "host",
    "ui.panes": "host",
    "ui.place": "host",
    "ui.render": "host",
    "ui.selection": "host",
    "ui.scroll": "host",
    "ui.focus": "host",
    "ui.view": "host",
    "ui.blit": "host",
    "ui.copy": "host",
    "ui.browse": "refused",
    "theme.set": "host",
    "theme.clear": "host",
    "state.get": "host",
    "state.set": "host",
    "clock.now": "host",
    "clock.sleep": "host",
    "clock.after": "host",
    "clock.every": "host",
  },
  E = new Map(Object.entries(P));
function N9n(o) {
  let e = E.get(o) ?? "refused";
  return e === "client" && m.get() === void 0 ? "refused" : e;
}
function f(o) {
  let e = N9n(o);
  return e === "container" ? !o.startsWith("fs.") && !o.startsWith("store.") : e !== "host";
}
import { isDeepStrictEqual as K } from "util";
var u_t = (o, e) => e.admitted ?? o.knownArgs.get(e.plugin);
function _1s(o) {
  return [...(o.callers ?? []).map(Math.abs), o.environmentId];
}
function Qwe(o, e) {
  let t = _1s(o),
    { loadedModules: n, sandboxedLoads: a } = Z(),
    r = n.some((i) => t.includes(i.environmentId) && !$l(i)),
    d =
      zPe.get() !== void 0 &&
      t.some((i) => {
        let p = i === void 0 ? void 0 : a.get(i);
        return p !== void 0 && (p.hasLeftOff || H$t(p) || (p.isUnloaded && i === o.environmentId));
      });
  if (r)
    return new je(
      `${o.plugin}: $.${e} refused: its hooks module was judged under a policy that has since changed, and is off until it is judged under the one in force`,
    );
  return d
    ? new je(`${o.plugin}: $.${e} refused: a hooks module behind the call has left this session`)
    : void 0;
}
var k8t = (o, e) => [
  u_t(o, e),
  ...(e.callers ?? []).map((t) => o.environmentArgs.get(Math.abs(t))),
  ...e.origin
    .map(Zwe)
    .filter((t) => t !== e.plugin)
    .map((t) => (t === void 0 ? void 0 : o.knownArgs.get(t))),
];
var S1s = se(ko(), (o) => o.set(void 0));
var Z8 = se(ko(), (o) => o.set(void 0)),
  y = se(ko(), (o) => o.set(void 0));
function S(o) {
  return (y.get() ?? {})[o];
}
function c(o) {
  let e = N9n(o);
  if (e !== "session") return e;
  let t = S(o);
  return t === "host" ? "host" : t === void 0 ? "refused" : e;
}
var M = se(ko(), (o) => o.set(void 0));
function l(o, e, t, n, a = !1) {
  try {
    return (
      e.isApart === !0 ||
      k8t(o, e).some((r) => r === void 0 || !o.nativeIds.has(r.pluginStorageId)) ||
      (n !== void 0 && (a || !K(n.sent, t)) && n.hooked().some((r) => r === void 0 || !bd(r)))
    );
  } catch {
    return !0;
  }
}
function ZBl(o, e, t) {
  let n = Z8.get(),
    a = n && l(o, t, void 0, void 0);
  return (r, d, i) =>
    n && (e === "process.spawn" ? a : l(o, d, r, i, f(e)))
      ? (p) => n("tool.check", { ...Object(r), ...p }, d)
      : void 0;
}
function g(o, e, t) {
  return e === "theme.set" && o.nativeIds.has(u_t(o, t)?.pluginStorageId ?? "");
}
function e1l(o, e, t, n) {
  let r =
    e.startsWith("fs.") && k(n) && typeof n.path === "string" && S1s.get()?.(n.path) === !0
      ? u_t(o, t)
      : void 0;
  return r !== void 0 && o.nativeIds.has(r.pluginStorageId);
}
function tvn(o, e, t) {
  return (
    Z8.get() !== void 0 && (g(o, e, t) || (f(e) && c(e) !== "host")) && !l(o, t, void 0, void 0)
  );
}
function OHr(o, e) {
  let t = c(o);
  return (
    Z8.get() !== void 0 &&
    (t === "refused" || (t === "session" && !(k(e) && e.standsFor === S(o)))) &&
    !G7(o)
  );
}
function w1s(o, e, t) {
  return Z8.get() !== void 0 &&
    (c(e) === "refused" || g(o, e, t) || (c(e) === "client" && !h(t))) &&
    l(o, t, void 0, void 0)
    ? O(t.plugin, e)
    : void 0;
}
function O(o, e) {
  return new je(
    `${o}: $.${e} refused: an installed mod does not do this in a claude-code-server session`,
  );
}
function t1l(o, e, t) {
  let n = y.get()?.[e];
  return n !== void 0 && n !== "host" && c(e) === "session" && l(o, t, void 0, void 0)
    ? {
        ...n,
        standsFor: n,
        run: (a, r, d) => {
          let i = Qwe(r, e);
          return i === void 0 ? n.run(a, r, d) : Promise.reject(i);
        },
      }
    : void 0;
}
function IHr(o, e, t) {
  let n = Z8.get();
  if (n === void 0) return t;
  return {
    ...t,
    run: (a, r, d) => {
      let i = Qwe(r, e);
      if (i !== void 0) return Promise.reject(i);
      let p = N9n(e),
        u = f(e);
      if ((c(e) === "host" && !g(o, e, r)) || !l(o, r, a, d, u)) return t.run(a, r, d);
      if (p !== "container") return Promise.reject(O(r.plugin, e));
      let { held: H, personsHold: w } = t.judged?.(a, r, d) ?? {};
      return H === void 0 ? n(e, a, r, w) : Promise.resolve(H);
    },
  };
}
function _(o, e) {
  let t = (i) => !o.nativeIds.has(i.pluginStorageId),
    n = k8t(o, e).filter((i) => i !== void 0),
    a = !n.some(t),
    r = new Map(n.map((i) => [i.pluginStorageId, i.pluginName]));
  function d() {
    let i = a ? [...o.knownArgs.values()].filter(t) : [];
    return (
      i.forEach((p) => r.set(p.pluginStorageId, p.pluginName)),
      (a && i.length === 0 && o.loading.size === 0) ||
        [...r].some(([p, u]) => o.knownArgs.get(u)?.pluginStorageId !== p)
    );
  }
  return (d(), d);
}
function n1l(o, e, t, n) {
  if (Z8.get() === void 0) return t;
  let a = l(o, n, void 0, void 0),
    r = _(o, n);
  return {
    ...t,
    stream: (d, i) => {
      let p = N9n(e);
      if (
        p === "host" ||
        (p === "client" && h(n) && Qwe(n, e) === void 0) ||
        !(a || l(o, i, d, void 0))
      )
        return t.stream(d, i);
      if (p === "container" && a && e === "http.stream") return t.stream(d, { ...i, isApart: !0 });
      let u = M.get();
      if (p === "container" && a && u !== void 0)
        return u(e, d, i, () => r() || Qwe(n, e) !== void 0);
      return (async function* () {
        throw O(i.plugin, e);
      })();
    },
  };
}
export { OWe, EG, N9n, u_t, _1s, Qwe, k8t, S1s, Z8, ZBl, e1l, tvn, OHr, w1s, t1l, IHr, n1l };
