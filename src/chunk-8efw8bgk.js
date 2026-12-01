// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { P9 } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { ygt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { $Ho, Vnt, IYt } from "/$bunfs/root/chunk-36xtpedf.js";
import { k, De } from "/$bunfs/root/chunk-grpz3ary.js";
var s = null;
function OWn(t, e) {
  if (t === P9.kind || t === ygt.kind) return !0;
  if (t === $Ho) return e === "sdk_host";
  if (t === Vnt) return e === "sdk_host";
  if (t === IYt) return e === "sdk_host";
  return e === "sdk_host" && s !== null && s.slackConnectDialogs.some((i) => i.kind === t);
}
function rfr(t) {
  return !OWn(t, "sdk_host") || OWn(t, "remote_control");
}
var c = "anthropic/permissionDisplay";
function ZTi(t) {
  let e = t?.[c];
  if (!De(e)) return;
  let i = (n) => (typeof e[n] === "string" ? e[n] : void 0);
  return { title: i("title"), displayName: i("displayName"), description: i("description") };
}
function sfr(t, e) {
  let i = "requestedSchema" in e ? e.requestedSchema : void 0;
  return {
    serverName: t,
    message: e.message,
    requestedSchema: k(i) ? i : void 0,
    mode: e.mode === "url" ? "url" : "form",
    url: e.mode === "url" ? e.url : void 0,
    elicitationId: e.mode === "url" ? e.elicitationId : void 0,
    permissionDisplay: ZTi(e._meta),
  };
}
function ifr({
  serverName: t,
  message: e,
  requestedSchema: i,
  mode: n,
  url: l,
  elicitationId: d,
  permissionDisplay: o,
}) {
  let r = i?.properties;
  return {
    subtype: "elicitation",
    mcp_server_name: t,
    message: e,
    mode: n,
    url: l,
    elicitation_id: d,
    requested_schema: i,
    property_order: n !== "url" && k(r) ? Object.keys(r) : void 0,
    title: o?.title,
    display_name: o?.displayName,
    description: o?.description,
  };
}
export { OWn, rfr, ZTi, sfr, ifr };
