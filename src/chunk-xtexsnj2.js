// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { rA, wV } from "/$bunfs/root/chunk-km97xqf9.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { ge, bZ } from "/$bunfs/root/chunk-xs6bnakv.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { Wb } from "/$bunfs/root/chunk-qgt4bfek.js";
function f({
  eligible: n,
  reason: e,
  machineTiers: t,
  launchEnv: r,
  flagEnv: o,
  servedEnv: a,
  liveEnv: c,
}) {
  if (n === void 0) return "undecided";
  if (n) return "not_applicable";
  let i = e === void 0 ? void 0 : u(e);
  if (i === void 0) return "not_attributed";
  if (t.some((d) => d.allowedProviders !== void 0 || i(d.env ?? {}))) return "machine_admin";
  if (i(r)) return "process_env";
  if (o !== void 0 && i(o)) return "launch_flag";
  if (a !== void 0 && i(a)) return "served_settings";
  return i(c) ? "settings_file" : "not_attributed";
}
function u(n) {
  switch (n) {
    case "third_party_provider":
      return (e) => Wb.some((t) => Le(e[t]));
    case "custom_base_url":
      return (e) => !!e.ANTHROPIC_BASE_URL && !vc(e.ANTHROPIC_BASE_URL);
    case "unpinned_gateway":
      return (e) => Le(e.CLAUDE_CODE_USE_GATEWAY);
    case "hybrid_yields_to_device_policy":
      return (e) => ["third_party_provider", "custom_base_url"].some((t) => u(t)?.(e));
    case "profile_base_url_mismatch":
    case "sandboxed_entrypoint":
    case "claude_tag":
    case "hermetic_remote_session":
    case "host_gateway_not_accepted":
    case "unsupported_subscription":
    case "no_auth":
      return;
  }
}
function Bhs() {
  let n = bZ(),
    e = {};
  for (let t of [...Wb, "CLAUDE_CODE_USE_GATEWAY", "ANTHROPIC_BASE_URL"]) {
    let r = s[t];
    e[t] = r === void 0 || r === !1 ? void 0 : String(r);
  }
  return {
    author: f({
      eligible: rA(),
      reason: wV(),
      machineTiers: n,
      launchEnv: pm(),
      flagEnv: ge("flagSettings")?.env,
      servedEnv: ge("policySettings")?.env,
      liveEnv: e,
    }),
    forcedRefreshFromMachine: n.some((t) => t.forceRemoteSettingsRefresh === !0),
  };
}
function l() {
  return !1;
}
function _({ author: n, forcedRefreshFromMachine: e }) {
  if (!e) return;
  switch (n) {
    case "settings_file":
      return 'A settings file on this machine selects an API provider or endpoint that turns them off. Remove the provider or base URL from the "env" block of your settings files, or contact your administrator.';
    case "served_settings":
      return "The settings served to this machine select an API provider or endpoint that turns them off. Contact your administrator.";
    case "undecided":
      return "Whether this session can receive them could not be decided. Contact your administrator.";
    case "not_applicable":
    case "not_attributed":
    case "machine_admin":
    case "process_env":
    case "launch_flag":
      return;
  }
}
function HKt() {
  if (!l()) return;
  return _(Bhs());
}
export { Bhs, HKt };
