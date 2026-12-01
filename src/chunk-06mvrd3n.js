// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { c7 } from "/$bunfs/root/chunk-gtkb116k.js";
import { $C } from "/$bunfs/root/chunk-xhb9hxkz.js";
import { hg } from "/$bunfs/root/chunk-9ngwrn2e.js";
import { yte } from "/$bunfs/root/chunk-nmxv13n0.js";
var $Xa = {
    interface: "Interface",
    commands: "Commands",
    "model-input": "What Claude sees",
    "skills-and-agents": "Skills and agents",
    notices: "Notices",
    background: "Background",
    security: "Security",
    other: "Other",
  },
  i = { on: "required by your organization", off: "off by your organization" };
function r(e) {
  return e.replace(/^cc-plugin-/, "");
}
var $Bn = { on: `\uD83D\uDD12 ${i.on}`, off: `\uD83D\uDD12 ${i.off}` };
function Y_i(e) {
  if (!e.isBuiltin) return e;
  let n = $C(e.name)?.displayName ?? r(e.name);
  return { ...e, manifest: { ...e.manifest, displayName: n } };
}
function X_i(e) {
  let n = $C(e.name),
    [t = ""] = (e.manifest.description ?? "").split(/[:;,.](?:\s|$)|\s[\u2014(]/, 1),
    o = n?.enabledFromPolicyOnly
      ? e.enabled === !0
      : c7(ge("policySettings")?.enabledPlugins, e.source);
  return {
    summary: n?.summary ?? t,
    group: n?.category ?? "other",
    isOnByDefault: e.manifest.defaultEnabled ?? !0,
    ...(o !== void 0 && { lock: o === !0 ? "on" : "off" }),
  };
}
function J_i({ name: e, config: n }) {
  if (n.scope !== "dynamic") return;
  let t = hg.ownerOfKey(e);
  return n.pluginSource ?? (t === void 0 ? void 0 : yte(t));
}
export { $Xa, $Bn, Y_i, X_i, J_i };
