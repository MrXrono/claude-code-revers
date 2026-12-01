// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
function a() {
  return "prod";
}
var ZZ = ["", "-staging-oauth", "-local-oauth", "-custom-oauth"];
function g0() {
  if (process.env.CLAUDE_CODE_CUSTOM_OAUTH_URL) return "-custom-oauth";
  switch (a()) {
    case "local":
      return "-local-oauth";
    case "staging":
      return "-staging-oauth";
    case "prod":
      return "";
  }
}
function ltr() {
  return g0() === "-staging-oauth";
}
var ZVe = 31536000;
var N2a = Math.round(ZVe / 86400),
  EM = "user:inference",
  JY = "user:profile",
  eqe = "user:sessions:claude_code",
  Vpo = [JY, eqe];
function F2a(t) {
  return t.length === Vpo.length && Vpo.every((E) => t.includes(E));
}
var tqe = "user:plugins",
  ais = "user:projects:read",
  lis = "user:projects:write",
  dis = "user:privacy_consents:write";
function gCt(t) {
  return Array.isArray(t) && t.includes(EM);
}
var c = "org:create_api_key",
  Wp = "oauth-2025-04-20",
  qpo = [c, JY],
  n = [JY, EM, eqe, "user:mcp_servers", "user:file_upload"];
function t$n() {
  let t = mn(),
    E = [...n];
  if (t.PLUGINS_SCOPE_REGISTERED) E.push(tqe);
  return E;
}
function tfi() {
  let t = C([...qpo, ...t$n()]);
  if (mn().PRIVACY_CONSENTS_SCOPE_REGISTERED) t.push(dis);
  return t;
}
var yCt = ["user:design:read", "user:design:write"],
  r = [ais, lis, dis];
function nfi(t) {
  if (!Array.isArray(t)) return [];
  let E = r;
  return t.filter((e) => E.includes(e));
}
function $2a(t) {
  return C([...t$n(), ...nfi(t)]);
}
var o = {
    BASE_API_URL: "https://api.anthropic.com",
    CONSOLE_AUTHORIZE_URL: "https://platform.claude.com/oauth/authorize",
    CLAUDE_AI_AUTHORIZE_URL: "https://claude.com/cai/oauth/authorize",
    CLAUDE_AI_ORIGIN: "https://claude.ai",
    TOKEN_URL: "https://platform.claude.com/v1/oauth/token",
    API_KEY_URL: "https://api.anthropic.com/api/oauth/claude_cli/create_api_key",
    ROLES_URL: "https://api.anthropic.com/api/oauth/claude_cli/roles",
    CONSOLE_SUCCESS_URL:
      "https://platform.claude.com/buy_credits?returnUrl=/oauth/code/success%3Fapp%3Dclaude-code",
    CLAUDEAI_SUCCESS_URL: "https://platform.claude.com/oauth/code/success?app=claude-code",
    MANUAL_REDIRECT_URL: "https://platform.claude.com/oauth/code/callback",
    CLIENT_ID: "9d1c250a-e61b-44d9-88ed-5944d1962f5e",
    DESIGN_CLIENT_ID: "59637612-477b-4836-a601-b0589eda7704",
    CHATS_CLIENT_ID: "00000000-0000-4000-8000-00000000c4a9",
    OAUTH_FILE_SUFFIX: "",
    PLUGINS_SCOPE_REGISTERED: !0,
    PROJECTS_SCOPES_REGISTERED: !0,
    PRIVACY_CONSENTS_SCOPE_REGISTERED: !0,
    HYBRID_SETTINGS_SCOPE_REGISTERED: !0,
    MCP_PROXY_URL: "https://mcp-proxy.anthropic.com",
    MCP_PROXY_PATH: "/v1/mcp/{server_id}",
  },
  cis = "https://claude.ai/oauth/claude-code-client-metadata",
  S = void 0;
var hGt = [
  "https://beacon.claude-ai.staging.ant.dev",
  "https://claude.fedstart.com",
  "https://claude-staging.fedstart.com",
];
function _Ct() {
  switch (a()) {
    case "local":
      return o;
    case "staging":
      return S ?? o;
    case "prod":
      return o;
  }
}
function lln() {
  let t;
  try {
    t = mn().CLAUDE_AI_ORIGIN;
  } catch {
    t = _Ct().CLAUDE_AI_ORIGIN;
  }
  return `${t}/settings/claude-code`;
}
function mn() {
  let t = _Ct(),
    E = process.env.CLAUDE_CODE_CUSTOM_OAUTH_URL;
  if (E) {
    let _ = E.replace(/\/$/, "");
    if (!hGt.includes(_)) throw Error("CLAUDE_CODE_CUSTOM_OAUTH_URL is not an approved endpoint.");
    t = {
      ...t,
      BASE_API_URL: _,
      CONSOLE_AUTHORIZE_URL: `${_}/oauth/authorize`,
      CLAUDE_AI_AUTHORIZE_URL: `${_}/oauth/authorize`,
      CLAUDE_AI_ORIGIN: _,
      TOKEN_URL: `${_}/v1/oauth/token`,
      API_KEY_URL: `${_}/api/oauth/claude_cli/create_api_key`,
      ROLES_URL: `${_}/api/oauth/claude_cli/roles`,
      CONSOLE_SUCCESS_URL: `${_}/oauth/code/success?app=claude-code`,
      CLAUDEAI_SUCCESS_URL: `${_}/oauth/code/success?app=claude-code`,
      MANUAL_REDIRECT_URL: `${_}/oauth/code/callback`,
      OAUTH_FILE_SUFFIX: "-custom-oauth",
      PLUGINS_SCOPE_REGISTERED: !1,
      PROJECTS_SCOPES_REGISTERED: !1,
      PRIVACY_CONSENTS_SCOPE_REGISTERED: !1,
      HYBRID_SETTINGS_SCOPE_REGISTERED: !1,
      SCOPES_CLEARED_BY: ["CLAUDE_CODE_CUSTOM_OAUTH_URL"],
    };
  }
  let e = process.env.CLAUDE_CODE_OAUTH_CLIENT_ID;
  if (e)
    t = {
      ...t,
      CLIENT_ID: e,
      PLUGINS_SCOPE_REGISTERED: !1,
      PROJECTS_SCOPES_REGISTERED: !1,
      PRIVACY_CONSENTS_SCOPE_REGISTERED: !1,
      HYBRID_SETTINGS_SCOPE_REGISTERED: !1,
      SCOPES_CLEARED_BY: [...(t.SCOPES_CLEARED_BY ?? []), "CLAUDE_CODE_OAUTH_CLIENT_ID"],
    };
  return t;
}
export {
  ZZ,
  g0,
  ltr,
  ZVe,
  N2a,
  EM,
  JY,
  eqe,
  Vpo,
  F2a,
  tqe,
  ais,
  lis,
  dis,
  gCt,
  Wp,
  qpo,
  t$n,
  tfi,
  yCt,
  nfi,
  $2a,
  cis,
  hGt,
  _Ct,
  lln,
  mn,
};
