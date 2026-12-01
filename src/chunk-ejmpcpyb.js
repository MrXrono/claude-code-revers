// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lis, F } from "/$bunfs/root/chunk-j1694q4f.js";
function ir() {
  return Lis.of(F().host);
}
function MW() {
  return ir().mergedSettings;
}
function Bo(t) {
  ir().invalidateAll(t);
}
function Zfo() {
  return ir().pluginBase;
}
function LGa(t) {
  ir().setPluginBase(t);
}
function HGa() {
  return ir().pluginAgentSettingProvider;
}
function NGa(t) {
  ir().pluginAgentSettingProvider = t;
}
function wrs() {
  return ir().subagentStatusLinePluginContext;
}
function FGa(t) {
  ir().subagentStatusLinePluginContext = t;
}
function $Ga() {
  ir().clearPluginBase();
}
export { ir, MW, Bo, Zfo, LGa, HGa, NGa, wrs, FGa, $Ga };
