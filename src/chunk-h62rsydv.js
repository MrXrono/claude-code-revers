// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { c, a, Ur, ti } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { _o, S, lDn, Wei, Gei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Lye } from "/$bunfs/root/chunk-pxm1nak9.js";
import { fY, bon } from "/$bunfs/root/chunk-c06abttg.js";
import { PGo, bQl } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { s0t, xJ, M_t, sj, fhe } from "/$bunfs/root/chunk-nmxv13n0.js";
import { lar, BXa } from "/$bunfs/root/chunk-dbb7sv20.js";
import { GM, aN, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Svl } from "/$bunfs/root/chunk-2aky0eha.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
var k = "tengu_fluttering_rose";
function y() {
  return S(k, !1) === !0;
}
var _ = {
    "plugin-author": "The plugin's author",
    administrator: "Your admin",
    configurer: "Whoever configured this server",
  },
  lus = new Set(["id_jag_with_auto_connect", "auto_connect", "auth_allows_auto_connect"]);
async function aar(e, t, n, d) {
  if (!y() || (n.type !== "sse" && n.type !== "http") || !(await lar(e, t, n))) return;
  let o = lt(),
    l = bon(t, { ...n, redialToRelearnRegistration: void 0 }, await fY())
      ? o.claudeAiConfigsFetch
      : null,
    { listed: i, connectorNames: u, connectors: m } = o2t(l === null ? {} : await l, n),
    r;
  switch (n.scope) {
    case "local":
    case "user":
    case "project":
      r = { kind: "register-app", fixer: "you" };
      break;
    case "enterprise":
    case "managed":
      r = { kind: "register-app", fixer: "administrator" };
      break;
    case "dynamic":
    case "agent":
    case "claudeai":
      r = { kind: "register-app", fixer: nd(n) ? "plugin-author" : "configurer" };
      break;
  }
  let [h] = m;
  if (BXa(e)) r = { kind: "follow-service-setup", fixer: r.fixer };
  else if (m.some((f) => f.ineligibleReason === "connected"))
    r = { kind: "connected", connectorNames: u };
  else if (m.some((f) => lus.has(f.ineligibleReason ?? ""))) r = { kind: "organization-connects" };
  else if (h !== void 0)
    r = {
      kind: "connect",
      connectorNames: u,
      url: (m.length === 1 && h.ineligibleReason ? fhe(h) : null) ?? sj(),
    };
  else if (
    !i &&
    l !== null &&
    o.claudeAiConnectorListSettledSeq === o.claudeAiConnectorListFetchSeq
  ) {
    if (o.officialUrls === void 0 && (d === "mcp_login" || o.officialUrlsFetchAwaitsLookup))
      await Wei();
    await o.officialUrlsFetch;
    let f = Lye(n);
    if (f !== void 0 && Gei(f))
      switch (_o()) {
        case "pro":
        case "max":
          r = { kind: "connect", url: sj(), connectorNames: u };
          break;
        case "team":
        case "enterprise":
          r = { kind: "ask-admin" };
          break;
        case null:
          break;
      }
  }
  let C = { advice: p(r.kind), site: p(d) };
  switch (r.kind) {
    case "connected":
    case "connect":
    case "organization-connects":
      await Ur("mcp_registration_advice", C);
      break;
    case "ask-admin":
    case "register-app":
      await ti("mcp_registration_advice", "no_route_known", C);
      break;
    case "follow-service-setup":
      await ti("mcp_registration_advice", "registration_gone", C);
      break;
  }
  return r;
}
async function UXa(e, t, n) {
  let d = await Q_i(e, n);
  return dus(d === "list_refused" ? "list_unavailable" : d, t);
}
async function Q_i(e, { storageV5: t, credentials: n }, d, o = !1) {
  let l = lt();
  if (l.claudeAiConnectorListStatus !== "settled") return "list_unavailable";
  let i = l.claudeAiConfigsFetch;
  M_t();
  let u = await xJ(n, o),
    { connectorNames: m, connectors: r, unsure: h } = uus(u, e, d);
  if (l.claudeAiConnectorListSettledSeq !== l.claudeAiConnectorListFetchSeq)
    return ((l.claudeAiConfigsFetch ??= i), s0t(u) ? "list_unavailable" : "list_refused");
  let C = import.meta.require("/$bunfs/root/chunk-zmj0s8bc.js").mcpClientModule();
  if (h) {
    let g = cus(e) ?? e;
    for (let v of o2t(u, g).connectorNames) await C.removeMcpAuthCacheEntry(v, t);
    return "address_unclear";
  }
  let f = r.some((g) => g.ineligibleReason === "connected");
  if (!f && r.every((g) => g.eligible === !1)) return "not_connected";
  for (let g of m) await C.removeMcpAuthCacheEntry(g, t);
  return f
    ? "connected"
    : r.some((g) => lus.has(g.ineligibleReason ?? ""))
      ? "needs_no_sign_in"
      : "state_unknown";
}
function byo(e) {
  switch (e.kind) {
    case "connected":
      return "This service doesn't accept sign-ins from Claude Code. It's already connected through your Claude account, and its tools load as a claude.ai connector. If they're missing, restart Claude Code.";
    case "connect":
      return "This service doesn't accept sign-ins from Claude Code. Connect it on claude.ai to use it here.";
    case "organization-connects":
      return "This service doesn't accept sign-ins from Claude Code. Your organization connects it for you on claude.ai. If its tools are missing, ask your admin.";
    case "ask-admin":
      return "This service doesn't accept sign-ins from Claude Code. No claude.ai connector for it is available to you. Your admin can add one or give you access.";
    case "register-app":
      if (s.CLAUDE_CODE_REMOTE)
        return `Claude Code couldn't register with this service. ${Svl(e.fixer !== "plugin-author")}
Connectors are at ${sj()}`;
      return e.fixer === "you"
        ? "This service doesn't accept sign-ins from Claude Code. To fix that, register an app with the service (redirect URL http://localhost:<port>/callback), then remove this server and add it again with the same options plus --client-id <id>, --callback-port <port> and, if the service issues a secret, --client-secret."
        : `This service doesn't accept sign-ins from Claude Code. ${_[e.fixer]} can fix that by registering an app with the service.`;
    case "follow-service-setup":
      return `This service no longer lets Claude Code register to sign in at this address (HTTP 410 Gone). ${e.fixer === "you" ? "Update" : `${_[e.fixer]} can update`} this server's entry by following the service's current setup instructions.`;
  }
}
function dus(e, t) {
  let n = { waited_ms: Date.now() - t };
  switch (e) {
    case "connected":
    case "not_connected":
    case "needs_no_sign_in":
      c("mcp_claudeai_handoff", { ...n, outcome: p(e) });
      break;
    case "state_unknown":
    case "address_unclear":
    case "list_unavailable":
      a("mcp_claudeai_handoff", e, n);
      break;
  }
  return e;
}
function o2t(e, t) {
  let n = GM(t),
    d = io(e, (i) => n !== null && GM(i) === n),
    o = io(aN(d).allowed, (i, u) => !Ri(u) && !(i.type === "claudeai-proxy" && PGo(i.id))),
    l = Object.keys(d).length > 0;
  return {
    listed: l,
    organizationBlocksAll:
      l && Object.values(d).every((i) => i.type === "claudeai-proxy" && bQl(i.id)),
    connectorNames: Object.keys(o),
    connectors: Object.values(o).flatMap((i) => (i.type === "claudeai-proxy" ? [i] : [])),
  };
}
function Z_i(e) {
  return new Set(Object.values(e).flatMap((t) => (t.type === "claudeai-proxy" ? [t.id] : [])));
}
function cus(e) {
  if (!("url" in e) || !URL.parse(e.url)?.search) return;
  let t = lDn(e.url);
  return t.includes("?") ? void 0 : { ...e, url: t };
}
function uus(e, t, n) {
  let d = o2t(e, t),
    o = cus(t);
  if (d.listed || o === void 0) return { ...d, unsure: !1 };
  let l = o2t(
    io(e, (i) => n !== void 0 && i.type === "claudeai-proxy" && !n.has(i.id)),
    o,
  );
  return { ...l, unsure: !l.listed && o2t(e, o).listed };
}
export { lus, aar, UXa, Q_i, byo, dus, o2t, Z_i, cus, uus };
