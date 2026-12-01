// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { a$e } from "/$bunfs/root/chunk-8y769kdp.js";
var Qie = "/api/claude_code/policy_limits",
  a = "disabled by your organization's policy",
  s =
    "disabled for the rest of this session because an organization with a restricted policy was signed in earlier";
function lLn(o, r, i, e) {
  if (a$e(i).length > 0) return `${o} ${r} ${a}.`;
  if (e !== void 0) return e;
  return `${o} ${r} ${a}. Contact your organization admin to enable ${r === "are" ? "them" : "it"}.`;
}
function ldt(o, r) {
  return `${o} ${r} ${s}. Restart Claude Code to re-evaluate.`;
}
function aKe(o) {
  return `Couldn't verify your organization's policy for ${o.toLowerCase()}. Check your network connection and try again.`;
}
function Bon(o) {
  return `Couldn't load your organization's policy, which governs ${o.toLowerCase()}. The request for ${Qie} got a 404, which usually means a proxy or gateway between you and the API isn't forwarding that path. Ask your network admin to allow it; \`claude doctor\` (or /status in a session) shows which host was asked.`;
}
function RJr(o, r, i) {
  let e = `${o} ${r === "are" ? "aren't" : "isn't"} available`,
    { host: t, httpStatus: n } = i;
  switch (i.errorCode) {
    case "parse_failed":
      return `${e}: Claude Code couldn't read the reply when it asked ${t} for your organization's policy, which usually means a network proxy or web filter answered instead.`;
    case "network_error":
    case "timeout":
      return `${e}: couldn't reach ${t} to load your organization's policy. Check your network or proxy.`;
    case "auth_failed":
      if (n === 403)
        return `${e}: ${t}, or a proxy in front of it, refused the request for your organization's policy (HTTP 403).`;
      return n === 401
        ? `${e}: ${t} didn't accept this session's credentials when Claude Code asked for your organization's policy.`
        : `${e}: no credentials could be attached to the request for your organization's policy.`;
    case "spurious_304":
      return `${e}: the saved copy of your organization's policy belongs to a previous sign-in, and a fresh one hasn't loaded yet.`;
    case "stale_tunnel_credential":
      return `${e}: the machine running claude ssh changed credentials while your organization's policy was loading, and a fresh copy hasn't loaded yet.`;
    case "request_failed":
      if (n === 404)
        return `${e}: the request for your organization's policy got a 404 from ${t}, which usually means a proxy or gateway isn't forwarding ${Qie}.`;
      if (n === 304)
        return `${e}: a caching proxy answered in place of ${t} when Claude Code asked for your organization's policy.`;
      if (n === 407)
        return `${e}: your proxy asked for authentication before it would forward the request for your organization's policy to ${t}.`;
      if (n !== null && (n >= 500 || n === 429))
        return `${e}: your organization's policy couldn't be loaded from ${t} (HTTP ${n}). Try again later.`;
      return n !== null
        ? `${e}: your organization's policy couldn't be loaded from ${t} (HTTP ${n}). Check your proxy settings.`
        : `${e}: the request to ${t} for your organization's policy didn't complete. If you use a proxy, check that it lets ${t} through.`;
  }
}
function uwd(o) {
  return `Couldn't verify your organization's policy for ${o.toLowerCase()}. Check your network connection, then restart Claude Code and try again.`;
}
function fwd(o) {
  return `/${o} is available for your organization but wasn't when this session started. Restart Claude Code to use it.`;
}
function jon(o, r) {
  if (a$e(o).length > 0) return a;
  return r ?? a;
}
function pwd() {
  return `${s} \u2014 restart Claude Code to re-evaluate`;
}
function mwd() {
  return "couldn't verify your organization's policy \u2014 check your network connection and try again";
}
function vDa() {
  return `your organization's policy couldn't be loaded: the request for ${Qie} got a 404, which usually means a proxy or gateway isn't forwarding that path. Ask your network admin to allow it`;
}
export { Qie, lLn, ldt, aKe, Bon, RJr, uwd, fwd, jon, pwd, mwd, vDa };
