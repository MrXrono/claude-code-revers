// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SEo, BPt, Zpn, wEo, emn } from "/$bunfs/root/chunk-7axa4xs2.js";
var nyr = Object.freeze({
  decision: "deny",
  reason:
    "the rules and hooks in your settings could not be checked for this call, so it is refused",
});
var sMi = {
  anthropic: [/^(HOME|XDG_CONFIG_HOME|APPDATA|USERPROFILE)$/],
  aws: [
    /^AWS_\w*(KEY|TOKEN|CRED|ROLE_|AUTH_SCHEME|ACCOUNT_ID|PROFILE|CONFIG_FILE)/,
    /^AWS_\w*(REGION|ENDPOINT|METADATA|CA_BUNDLE|LOGIN_CACHE)/,
    /^(HOME|HOMEDRIVE|HOMEPATH|USERPROFILE)$/,
  ],
  google: [
    /^GOOGLE_(APPLICATION_CREDENTIALS|API_CERTIFICATE_CONFIG|EXTERNAL_ACCOUNT_)/,
    /^(GOOGLE_CLOUD_\w*PROJECT|GCLOUD_PROJECT|CLOUD_ML_REGION)$/,
    /^(CLOUDSDK_\w*(CONFIG|PROJECT|ACCOUNT|AUTH_)|GCE_METADATA_)/,
    /^(GOOGLE_SDK_NODE_LOGGING|METADATA_SERVER_DETECTION|HOME|APPDATA)$/,
  ],
  azure: [
    /^AZURE_(CLIENT_|TENANT_ID|USERNAME|PASSWORD|FEDERATED_|TOKEN_CREDENTIALS)/,
    /^(AZURE_(\w*AUTHORITY|ADDITIONALLY_|IDENTITY_)|AZ(URE|D)_CONFIG_DIR)/,
    /^(IDENTITY_(ENDPOINT|HEADER|SERVER_THUMBPRINT)|(IMDS|MSAL|MSI)_)/,
    /^(DEFAULT_IDENTITY_CLIENT_ID|REGION_NAME|HOME)$/,
  ],
};
var iMi = [
  "LD_PRELOAD",
  "LD_LIBRARY_PATH",
  "LD_AUDIT",
  "DYLD_INSERT_LIBRARIES",
  "DYLD_LIBRARY_PATH",
  "DYLD_FRAMEWORK_PATH",
  "BASH_ENV",
  "ENV",
  "ZDOTDIR",
  "NODE_OPTIONS",
];
function Yfl(e, o = Date.now) {
  let E = Number.NEGATIVE_INFINITY,
    t;
  return (r) => {
    if (t === void 0 || o() - E > e) (E = o()), (t = r());
    return t ?? r();
  };
}
var BZe = (e, o) => e.then(o).catch(() => !0);
var A = /^\s*(1|true|yes|on)\s*$/i;
function aMi(e, o) {
  let E = (t) => sMi[t].some((r) => r.test(o.toUpperCase()));
  return Promise.all([
    E("anthropic") && e.env.get("ANTHROPIC_BASE_URL"),
    E("aws") && e.env.get("CLAUDE_CODE_USE_ANTHROPIC_AWS"),
    E("aws") && e.env.get("CLAUDE_CODE_USE_BEDROCK"),
    E("aws") && e.env.get("CLAUDE_CODE_USE_MANTLE"),
    E("google") && e.env.get("CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD"),
    E("google") && e.env.get("CLAUDE_CODE_USE_VERTEX"),
    E("azure") && e.env.get("CLAUDE_CODE_USE_FOUNDRY"),
  ]).then(
    ([t, ...r]) => Boolean(t) || r.some((_) => A.test(_ || "")),
    () => !0,
  );
}
function pbs(e) {
  let o = BPt(e, "forceHotReloadPrompt");
  return o !== void 0 && o !== !1;
}
function mbs(e) {
  let o = BPt(e, "allowManagedModsOnly");
  return o !== void 0 && o !== !1;
}
function Xfl(e, o) {
  return [
    Object.entries(e.enabledPlugins ?? {}).flatMap(([t, r]) => (wEo(r) ? [t] : [])),
    e.prependPlugins,
    e.appendPlugins,
  ].some((t) => Array.isArray(t) && t.some((r) => typeof r === "string" && Zpn(r) === Zpn(o)));
}
var lMi = [
  "CLAUDE_CODE_MANAGED_SETTINGS_PATH",
  "CLAUDE_CODE_REMOTE_SETTINGS_PATH",
  "CLAUDE_CODE_DISABLE_ADMIN_ENV_UNION",
  "CLAUDE_CODE_MOCK_REMOTE_SETTINGS",
  "CLAUDE_CONFIG_DIR",
  "CLAUDE_SECURESTORAGE_CONFIG_DIR",
  "USE_LOCAL_OAUTH",
  "USE_STAGING_OAUTH",
  "CLAUDE_LOCAL_OAUTH_API_BASE",
];
var dMi = "CLAUDE_CODE_PROCESS_WRAPPER";
function cMi(e) {
  let o = e.processWrapper !== void 0;
  return [...Object.keys(e.env ?? {}), ...(o ? [dMi] : []), ...lMi, ...iMi];
}
var uMi = [
  /^ANTHROPIC_\w*(BASE_URL|UNIX_SOCKET|RESOURCE|CUSTOM_HEADERS)$/,
  /^ANTHROPIC_\w*(PROJECT|LOCATION|REGION|REGION_PREFIX|PROFILE|CONFIG_DIR)$/,
  /^ANTHROPIC_\w*(PROJECT|WORKSPACE|ORGANIZATION|ACCOUNT|RULE)_ID$/,
  /^ANTHROPIC_\w*(API_KEY|AUTH_TOKEN|IDENTITY_TOKEN(_FILE)?|SCOPE)$/,
  /^(_?CLAUDE_CODE_\w*BASE|CLAUDE_\w*BRIDGE\w*)_URL$/,
  /^CLAUDE_CODE_USE_(ANTHROPIC_\w+|BEDROCK|FOUNDRY|GATEWAY|MANTLE|VERTEX)$/,
  /^(CLAUDE_CODE_(SKIP_\w+_AUTH|SIMPLE)$|VERTEX_REGION_)/,
  /^CLAUDE_(CODE|LOCAL|BRIDGE)_\w*(OAUTH|HOST_AUTH|FEDERATION)_/,
  /^CLAUDE_CODE_(\w*CERT|CLIENT_KEY|PROXY_|(EN|DIS)ABLE_(PROXY|HTTPS)_)/,
  /^(CLAUDE_CODE_(API_KEY_\w*|FORCE_WINDOWS_CREDMAN)|USER)$/,
  /^CLAUDE_CODE_EXTRA_(BODY|METADATA)$/,
  /^((HTTPS?|ALL|NO)_PROXY|SSL_CERT_(DIR|FILE)|NODE_EXTRA_CA_CERTS)$/,
  /^((NODE|BUN)_TLS_|BUN_CONFIG_VERBOSE_FETCH$)/,
  /^(HOSTALIASES|LOCALDOMAIN|RES_OPTIONS)$/,
];
var Jfl = (e, o) =>
  uMi.some((E) => E.test(o.toUpperCase())) ||
  cMi(e).some((E) => E.toUpperCase() === o.toUpperCase());
function Qfl(e, o, E, t) {
  return emn(e, `mcp__${o}__${E}`, t);
}
var Zfl = 500;
var PSe = { source: "policy" };
var epl = (e) => SEo(e) || BPt(e, "allowModsToWriteUserSettings") !== !0;
export { nyr, sMi, iMi, Yfl, BZe, aMi, pbs, mbs, Xfl, lMi, dMi, cMi, uMi, Jfl, Qfl, Zfl, PSe, epl };
