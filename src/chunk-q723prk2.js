// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, I, u, Fn } from "/$bunfs/root/chunk-43ad939j.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Jva } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Qt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Hv, nI, g$e } from "/$bunfs/root/chunk-we8hdwty.js";
import { VLn } from "/$bunfs/root/chunk-y08vgvnd.js";
var LVt = f(() => Fn({ name: o().optional() })),
  y = f(() => u({ results: I(LVt()), opt_in_required: M().optional(), message: o().nullish() }));
function Jpt(e) {
  return !Array.isArray(e) && e.opt_in_required === !0;
}
class OZe extends Error {
  constructor(e) {
    super(e);
    this.name = "ConnectorRegistryUnavailableError";
  }
}
var h = 15000,
  R = {
    search: "/api/oauth/organizations/:orgUUID/mcp/connectors/search",
    suggest: "/api/oauth/organizations/:orgUUID/mcp/connectors/suggest",
    list: "/api/oauth/organizations/:orgUUID/mcp/connectors/list",
  };
async function g(e, n, s, i) {
  let l = Jva();
  if (l !== void 0) return _(await l(e, n, s));
  let r = await Qt.post(R[e], n, { auth: "teleport-org", timeout: h, signal: s, credentials: i });
  if (!r.ok)
    throw Error(
      r.reason === "no-auth"
        ? "Not authenticated with a claude.ai account."
        : `connector route unavailable: ${r.reason}`,
    );
  if (r.status >= 400) {
    let a = u({ error: u({ type: o(), message: o() }) }).safeParse(r.data);
    throw Error(
      a.success
        ? `connector route ${r.status} ${a.data.error.type}: ${a.data.error.message}`
        : `connector route ${r.status}`,
    );
  }
  return _(r.data);
}
function _(e) {
  let n = y().safeParse(e);
  if (!n.success) throw Error("malformed connector response");
  if (n.data.opt_in_required)
    return {
      opt_in_required: !0,
      message:
        n.data.message ?? "Enable connector suggestions in your Claude settings to use this.",
    };
  return n.data.results;
}
function C(e) {
  if (Hv("allow_connector_suggest")) return;
  let n = nI("allow_connector_suggest"),
    s = e === "search" ? "Connector search" : "Connector lookup";
  throw (
    m(
      e === "search" ? "connector_suggest_search" : "connector_suggest_lookup",
      n === "org_denied"
        ? "policy_denied"
        : n === "unregistered"
          ? "policy_mirror_unregistered"
          : n === "route_missing"
            ? "policy_route_missing"
            : "policy_cache_miss",
    ),
    new OZe(
      g$e("allow_connector_suggest", s, "is") ?? `${s} is unavailable right now; please try again.`,
    )
  );
}
async function Mcl(e, n, s) {
  C("search");
  let i = await g("search", { keywords: e, include_custom: !0 }, n, s);
  if (!Jpt(i)) c("connector_suggest_search");
  return i;
}
async function Dcl(e, n, s) {
  C("lookup");
  let i = await g("suggest", { uuids: e }, n, s);
  if (!Jpt(i)) c("connector_suggest_lookup");
  return i;
}
function Fhr(e, n, s) {
  if (Jva() !== void 0) return e;
  let i = VLn.peek(s)?.read?.(),
    l = new Set();
  for (let r of n) {
    if (r.type === "disabled") continue;
    let a = r.config,
      p = ("headers" in a ? a.headers?.["X-MCP-Server-ID"] : void 0) ?? i?.[r.name];
    if (p) l.add(p.toLowerCase());
  }
  return e.map((r) => {
    let a = typeof r.installedServerId === "string" ? r.installedServerId : void 0;
    return { ...r, enabledInChat: a !== void 0 && l.has(a.toLowerCase()) };
  });
}
async function Lcl(e, n) {
  let s = await g("list", {}, e, n);
  if (!Jpt(s)) c("connector_suggest_list");
  return s;
}
function xpn(e, n) {
  t(`[connector-suggest] ${e} failed: ${d(n)}`, { level: "error" }),
    m(
      e === "search"
        ? "connector_suggest_search"
        : e === "lookup"
          ? "connector_suggest_lookup"
          : "connector_suggest_list",
      "fetch_failed",
    );
}
export { LVt, Jpt, OZe, Mcl, Dcl, Fhr, Lcl, xpn };
