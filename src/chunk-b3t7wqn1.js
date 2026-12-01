// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { vV } from "/$bunfs/root/chunk-dbp7h2th.js";
import { mOe, on } from "/$bunfs/root/chunk-jcvt2azr.js";
import { d2a } from "/$bunfs/root/chunk-2zt9v3a9.js";
import { Um, ge, tC } from "/$bunfs/root/chunk-xs6bnakv.js";
import { rs } from "/$bunfs/root/chunk-0pz3wppe.js";
import { jge } from "/$bunfs/root/chunk-abj28dzx.js";
import { Kt } from "/$bunfs/root/chunk-h56r03bj.js";
function fQe(e) {
  return !1;
}
function zsr({
  model: e,
  modelCli: o,
  agent: t,
  agentSelectedByCli: i,
  agents: n,
  effectiveModel: r,
  initialMainLoopModel: c,
  restrictedModel: p,
}) {
  let l = o === "default" || (r === void 0 && c === null);
  if (O() && ((p !== void 0 && !fQe(p)) || (l && (mOe().attribution === "enforced" || R()))))
    return "allowlist";
  if (l && mOe().attribution === "env" && C("ANTHROPIC_DEFAULT_MODEL", e))
    return "settings_env_default";
  let d = N(e) ? "remap" : void 0;
  if (o) return d;
  if (r !== void 0 && t?.model && t.model !== "inherit") {
    let s = tC("agent"),
      S = !i && (s === null || a(s));
    return g(t) || S ? "agent" : d;
  }
  if (r !== void 0) return d;
  let w = !i && a(tC("agent")) && rs().some((s) => !a(s) && ge(s)?.agent !== void 0),
    b =
      t !== void 0 &&
      g(t) &&
      n.some(
        (s) => s.agentType === t.agentType && !g(s) && Boolean(s.model) && s.model !== "inherit",
      );
  if (w || b) return "agent";
  if (h("ANTHROPIC_MODEL")) return "settings_env";
  if (!l && process.env.ANTHROPIC_MODEL) return d;
  return a(tC("model")) ? "settings" : d;
}
function W9a(e) {
  return e || !1;
}
function Ksr(e) {
  let o = v(e),
    t = v({ ...e, settingsModeForwardable: !1 }),
    i = o.permissionMode !== t.permissionMode,
    n = o.permissionMode,
    r = n === "default" ? vV : n;
  return {
    decision: o,
    isModeFromSettings: i,
    ...(i &&
      n !== void 0 && {
        noticeOnRunner: {
          level: n === "plan" ? "warning" : "notice",
          text: `This session runs on a self-hosted runner, where your settings' default permission mode (${r}) doesn't apply. To start in ${r} mode, relaunch with --permission-mode ${r}.`,
          short:
            n === "plan"
              ? "Type /plan: your default mode doesn't apply on a self-hosted runner."
              : `Your settings' default mode (${r}) doesn't apply on a self-hosted runner.`,
        },
      }),
  };
}
function v({
  model: e,
  internal: o,
  explicitMode: t,
  droppedMode: i = !1,
  pinnedDefault: n = !1,
  settingsMode: r,
  settingsModeForwardable: c,
  autoSeedable: p,
  storedDefaultBar: l,
  otherChoiceTyped: d,
  carriedPlanHolds: w,
  repositoryModel: b,
  trustedPlanDisplaced: s,
  settingsNeverForwarded: S = !1,
}) {
  let D = !i && (t === void 0 || (n && t === "default"));
  return { permissionMode: D ? (c ? (D ? r : void 0) : void 0) : t, action: "none" };
}
function N(e) {
  return f().some((o) => {
    let t = ge(o),
      i = M(o);
    return [
      ...Object.values(t?.modelOverrides ?? {}),
      ...d2a.filter((n) => h(n)).flatMap((n) => y(i, n)),
    ].some((n) => A(n, e));
  });
}
function C(e, o) {
  return h(e) && f().some((t) => y(M(t), e).some((i) => A(i, o)));
}
function A(e, o) {
  return u(e) === u(o) || u(on(e)) === u(on(o));
}
function u(e) {
  return Kt(e.trim().toLowerCase()).trim();
}
function R() {
  return rs().some((e) => e !== "policySettings" && ge(e)?.enforceAvailableModels === !0);
}
function O() {
  return (
    ge("policySettings")?.availableModels === void 0 &&
    f().some((e) => {
      let o = ge(e);
      return o?.availableModels !== void 0 || o?.enforceAvailableModels !== void 0;
    })
  );
}
function h(e) {
  return f().some((o) => m(o, e)) && !m("flagSettings", e) && !m("policySettings", e);
}
function m(e, o) {
  return y(M(e), o).length > 0;
}
function M(e) {
  return jge(ge(e)?.env, e);
}
function y(e, o) {
  return Object.entries(e)
    .filter(([t]) => t.toUpperCase() === o)
    .map(([, t]) => t);
}
function g(e) {
  return a(e.source) || e.source === "plugin" || e.fromAdditionalDirectory === !0;
}
function f() {
  return rs().filter(a);
}
function a(e) {
  return e === "localSettings" || (e === "projectSettings" && !Um());
}
export { fQe, zsr, W9a, Ksr };
