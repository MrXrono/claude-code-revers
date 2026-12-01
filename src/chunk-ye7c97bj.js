// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Go, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { xn } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { rr, Ud, jO } from "/$bunfs/root/chunk-hftskd6q.js";
import { kCe } from "/$bunfs/root/chunk-80fdvzwc.js";
import { eLe, Tg } from "/$bunfs/root/chunk-s2an2jyh.js";
import { T$t } from "/$bunfs/root/chunk-b61y9gkf.js";
var u = new Set([
  "INVALID_CONFIG",
  "UNCONFIGURED",
  "AUTH_HEADER_REJECTED",
  "HEADERS_HELPER_AUTH_REJECTED",
  "CLI_OWNED_BEARER_REJECTED",
  "FIRST_PARTY_AUTH_REJECTED",
  "CLAUDEAI_BEARER_REJECTED",
  "ENDPOINT_NOT_FOUND",
  "CONNECT_TIMEOUT",
  "CONNECT_SUSPENDED",
  "CREDENTIAL_STORE_UNAVAILABLE",
  "POLICY_BLOCKED",
  "APPROVAL_REQUIRED",
  "DISABLED",
  "IDENTITY_CHANGED",
  "SHUTTING_DOWN",
]);
function Nfs(e) {
  let o = eLe(e.name, e.config, { detail: "origin" }),
    n = e.errorCode,
    s = (r) => Tg(e.name, e.config, r);
  if (n !== void 0 && u.has(n)) return e.error !== void 0 ? s(e.error) : n;
  if (n) {
    let r = a(n);
    return o ? `${r} at ${o}` : r;
  }
  return e.error !== void 0 ? s(e.error) : "";
}
function a(e) {
  let o = Number(e);
  return e === "23"
    ? "request timed out"
    : Number.isInteger(o) && o >= 100 && o <= 599
      ? `HTTP ${e}`
      : e;
}
function vlr(e) {
  let { errorCode: o, displayDetail: n } = e,
    s = (i) => jO(Tg(e.name, e.config, i));
  if (o && !u.has(o)) {
    let i = a(o),
      c = e.error,
      l = c === void 0 ? i : c === i || c.startsWith(`${i}: `) ? c : `${i}: ${c}`;
    return s(n ? `${l} ${n}` : l);
  }
  let r = e.error ?? o ?? "",
    f = n ? `${r} ${n}`.trim() : r;
  return f === "" ? f : s(f);
}
function tun(e, o, n, s) {
  switch (e.client.type) {
    case "connected":
      if (e.client.discoveryBearerRejected)
        return {
          message: `Reconnected to ${rr(o)}, but your claude.ai session token was rejected. Run /login, then reconnect.`,
          success: !1,
        };
      if (e.client.toolsListError) {
        if (n.persistsOffBox)
          return (
            t(
              `mcp reconnect tools/list failed for ${xn(o)}: ${Tg(o, e.client.config, e.client.toolsListError)}`,
              { level: "error" },
            ),
            {
              message: `Reconnected to ${rr(o)}, but couldn't load its tools (detail withheld on this connection).`,
              success: !1,
            }
          );
        return {
          message: `Reconnected to ${rr(o)}, but couldn't load its tools: ${Ud(Tg(o, e.client.config, e.client.toolsListError))}`,
          success: !1,
        };
      }
      if (T$t(e.client))
        return {
          message: `Reconnected to ${rr(o)}, but couldn't load all its skills. Run claude --debug for details.`,
          success: !0,
        };
      return { message: `Reconnected to ${rr(o)}.`, success: !0 };
    case "needs-auth":
      return {
        message: s?.hasHeadersHelper
          ? `${rr(o)} requires authentication. Use 'Authenticate' if the upstream server uses OAuth, or check the headersHelper script and use 'Reconnect'.`
          : `${rr(o)} requires authentication. Use the 'Authenticate' option.`,
        success: !1,
      };
    case "failed": {
      let r = Nfs(e.client);
      if (n.persistsOffBox) {
        if (r) t(`mcp reconnect failed for ${xn(o)}: ${r}`, { level: "error" });
        return {
          message: `Couldn't reconnect to ${rr(o)}${r ? " (detail withheld on this connection)" : ""}.`,
          success: !1,
        };
      }
      return {
        message: r ? `Couldn't reconnect to ${rr(o)}: ${Ud(r)}` : `Couldn't reconnect to ${rr(o)}.`,
        success: !1,
      };
    }
    case "disabled":
      return {
        message:
          e.client.heldBy === void 0
            ? `Unknown result when reconnecting to ${rr(o)}.`
            : `${kCe(o, e.client.heldBy)}.`,
        success: !1,
      };
    default:
      return { message: `Unknown result when reconnecting to ${rr(o)}.`, success: !1 };
  }
}
function $2t(e, o, n) {
  let s = n.config ? Tg(o, n.config, d(e)) : d(e);
  if (e instanceof Go) return Ud(d(e), void 0, "none");
  if (n.persistsOffBox)
    return (
      t(`mcp reconnect error for ${xn(o)}: ${s}`, { level: "error" }),
      `Couldn't reconnect to ${rr(o)} (detail withheld on this connection).`
    );
  return `Couldn't reconnect to ${rr(o)}: ${Ud(s)}`;
}
function pxt(e, o, n, s) {
  let r = s.config ? Tg(o, s.config, d(e)) : d(e);
  if (e instanceof Go) return Ud(d(e), void 0, "none");
  if (s.persistsOffBox)
    return (
      t(`mcp ${n} failed for ${xn(o)}: ${r}`, { level: "error" }),
      `Couldn't ${n} MCP server "${rr(o)}" (detail withheld on this connection).`
    );
  return `Couldn't ${n} MCP server "${rr(o)}": ${Ud(r)}`;
}
export { Nfs, vlr, tun, $2t, pxt };
