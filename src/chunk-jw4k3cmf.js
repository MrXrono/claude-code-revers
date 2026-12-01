// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function Obd(e) {
  return e;
}
function Zp(e) {
  return e;
}
class o {
  reconnect = null;
  toggle = null;
  isDisabled = null;
  dialBlockCause = null;
  serversSwitchedOffHere = new Set();
  skippedDynamicServers = [];
  deniedByName = [];
  leftOutByLock = [];
  subagentBroughtOwnArtifactsServer = !1;
  subagentUsesOfDial = new WeakMap();
  cliOwnedConfigs = new WeakSet();
  cliOwnedFirstPartyServerIds = new WeakMap();
  cliOwnedFileUploadSwitches = new WeakMap();
  cliOwnedBearerProviders = new WeakMap();
  cliOwnedAsyncBearerProviders = new WeakMap();
  cliOwnedResponseObservers = new WeakMap();
  cliOwnedRequestHeaderProviders = new WeakMap();
  cliOwnedBeforeRequestHooks = new WeakMap();
  cliOwnedCredentialRequestHeaders = new WeakMap();
  cliOwnedWithheldBearerRefusals = new WeakMap();
  cliOwnedResendDeciders = new WeakMap();
  ccrInjectedConfigs = new WeakSet();
  ccrLaunchMcpUrls = new Map();
  ccrLaunchMcpOrigins = new Map();
  ccrMetaEntries = new WeakSet();
  ccrProjectEntries = new WeakSet();
  ownToolContainerConfigs = new WeakSet();
  ownReplyServerConfigs = new WeakSet();
  modToolServerConfigs = new WeakSet();
  heldConnectorLimits = new Map();
  refusedRefreshServers = new Set();
  hostServersListedAt = new Map();
  clientAuthProviders = new WeakMap();
  clientFirstPartyBearers = new WeakMap();
  clientTasksDeclaredBeforeServerList = new WeakMap();
  clientsBuiltWithTasks = new WeakMap();
  sessionFollowsTasks = !1;
  pluginFeatureFlags = new Map();
  firstToolsListReports = new WeakMap();
  toolsListAhead = new WeakMap();
  stepUpReauthFlights = new Map();
  stepUpReauthExhausted = new Map();
  identityEpoch = 0;
  identityBaseline = void 0;
  identitySeedAttempted = !1;
  identityChangedThisProcess = !1;
  identityTrippedHandler = null;
  identityTripUnowned = !1;
  headlessMcpTeardown = null;
  isRunEnding = null;
  headlessConnectorMountInFlight = void 0;
  headlessConnectorsAtStart = void 0;
  headlessConnectorListInFlight = void 0;
  isPromptFromUnnamedAgent = !1;
  transientRetryPasses = new Map();
  awaitsNextTurnRedial = null;
  searchRedial = null;
  searchRedialFailures = new Map();
  heldSignInOnlyDials = new Set();
  dialedWithoutOAuth = new Map();
  unaskedClients = new WeakSet();
  joinRounds = { count: 0, modules: void 0, answers: new Map() };
  hooksLoadWait = void 0;
  spentHooksLoads = new WeakSet();
  hooksOfListedPlugins = new Map();
  pluginServersLeftOut = new Map();
  pluginServersKeptForHooks = new Set();
  pluginServersNamedByGuards = new Set();
  authCacheRead = null;
  authCacheWriteChain = Promise.resolve();
  rejectedStoredTokens = new Map();
  connectsToRedialWithoutToken = new WeakMap();
  tokenlessRejections = new Map();
  savedAccessTokens = new Map();
  signInClears = new Map();
  signInClearsAsked = new Map();
  signInClearsUnderWay = new Map();
  discoverVerdictsRead = null;
  discoverVerdictsWriteChain = Promise.resolve();
  firstPartyDesignConsentAsks = new Map();
  claudeAiConfigsFetch = null;
  claudeAiConfigsFetchRuns = new WeakMap();
  claudeAiConnectorIdIndex = void 0;
  claudeAiConnectorListStatus = "pending";
  claudeAiConnectorBlockIndex = void 0;
  claudeAiConnectorBlockIndexSeq = 0;
  claudeAiConnectorBlockRows = [];
  claudeAiConnectorListSkippedBySwitch = !1;
  claudeAiConnectorListCutWhileOff = !1;
  connectorBlockHeld = void 0;
  claudeAiConnectorListGeneration = 0;
  claudeAiConnectorListFetchSeq = 0;
  claudeAiConnectorListSettledSeq = 0;
  connectorBlockMissesCounted = new Set();
  connectorBlocksAsSentCounted = new Set();
  connectorBlockFaultsNoted = new Set();
  connectorBlockHopsCounted = new Set();
  connectorBlockHopsRefused = new Set();
  connectorBlockHopsOfDial = new WeakMap();
  claudeAiConfigsFetchTransientFailures = new WeakSet();
  claudeAiConnectorListsRead = new WeakMap();
  pendingCrossOrgNotice = void 0;
  claudeAiConnectedThisSession = new Set();
  needsAuthNoticedThisSession = new Set();
  pendingScopeExpansionNotice = void 0;
  scopeExpansionDisclosed = !1;
  officialUrls = void 0;
  listableUrlLookedUp = !1;
  officialUrlsFetchAwaitsLookup = !1;
  officialUrlsFetch = void 0;
  urlsRegistryCannotList = new Set();
  vscodeClient = null;
  stopVscodePolicyGatesRefresh = null;
  notificationErrorHookedClients = new WeakSet();
  toolRefreshSequences = new WeakMap();
  droppedToolsSeqByConnection = new WeakMap();
  toolsListErrorByResult = new WeakMap();
  discoveryFetchErrors = new WeakMap();
  rawToolsByResult = new WeakMap();
  rawCommandsByResult = new WeakMap();
  rawResourcesByResult = new WeakMap();
  rawFetchedAtByResult = new WeakMap();
  persistedDiscoveryRounds = new WeakSet();
  listChangedRefetchHandlers = new WeakMap();
  toolsListsAfresh = new Map();
  listedWithUpload = new WeakSet();
  listedDeclarations = new WeakMap();
  burnedListingDiscoverPriors = new Set();
  skillsFunnelSeen = new Set();
  skillsFetcher = null;
  discoveryCacheStore = null;
  connectionCache = null;
  cachedFirstDialArmsRan = new WeakSet();
  supersededDials = new WeakSet();
  swrRefreshDialsInFlight = new WeakSet();
  reauthDecisionSink = void 0;
  holdStaleReauthEntry = !1;
  stdioProbeTimeoutMsOverride = void 0;
  oauthCallbackListeners = new Map();
  oauthCallbackSubmitters = new Map();
  activeOAuthFlows = new Map();
  authLost = ze();
  reauthReconnect = ze();
  cachedAdopt = ze();
  cachedDialFailed = ze();
}
var i = new W(() => new o());
function lt() {
  return i.of(F().host);
}
function _Qr(e) {
  let { oauthCallbackSubmitters: n, activeOAuthFlows: r } = lt();
  return n.has(e) || r.has(e);
}
function J7e(e, n) {
  return "url" in n && lt().dialedWithoutOAuth.get(e) === n.url;
}
function SQr(e) {
  return e?.type === "connected" && lt().unaskedClients.has(Zp(e.client));
}
function _dt(e, n) {
  return J7e(e, n) && lt().dialedWithoutOAuth.delete(e);
}
function wQr(e) {
  return lt().clientAuthProviders.has(Zp(e.client));
}
function sEe(e, n) {
  let r = lt();
  if ((r.cliOwnedConfigs.add(e), n?.firstPartyServer !== void 0))
    r.cliOwnedFirstPartyServerIds.set(e, n.firstPartyServer.id),
      r.cliOwnedFileUploadSwitches.set(e, n.firstPartyServer.allowsFileUpload);
  if (n?.getBearerToken) r.cliOwnedBearerProviders.set(e, n.getBearerToken);
  if (n?.resolveBearerToken) r.cliOwnedAsyncBearerProviders.set(e, n.resolveBearerToken);
  if (n?.onResponse) r.cliOwnedResponseObservers.set(e, n.onResponse);
  if (n?.requestHeaders) r.cliOwnedRequestHeaderProviders.set(e, n.requestHeaders);
  if (n?.beforeRequest) r.cliOwnedBeforeRequestHooks.set(e, n.beforeRequest);
  if (n?.credentialRequestHeaders)
    r.cliOwnedCredentialRequestHeaders.set(
      e,
      new Set(n.credentialRequestHeaders.map((t) => t.toLowerCase())),
    );
  if (n?.resendAfter) r.cliOwnedResendDeciders.set(e, n.resendAfter);
  if (n?.withheldBearerRefusal !== void 0)
    r.cliOwnedWithheldBearerRefusals.set(e, n.withheldBearerRefusal);
  return e;
}
function Ibd(e) {
  return typeof e === "object" && e !== null ? lt().cliOwnedWithheldBearerRefusals.get(e) : void 0;
}
function xd(e) {
  return typeof e === "object" && e !== null && lt().cliOwnedConfigs.has(e);
}
function m$e(e) {
  return typeof e === "object" && e !== null ? lt().cliOwnedFirstPartyServerIds.get(e) : void 0;
}
function Mbd(e) {
  if (typeof e !== "object" || e === null) return !0;
  let n = lt().cliOwnedFileUploadSwitches.get(e);
  if (n === void 0) return m$e(e) === void 0;
  return n();
}
function i7o(e) {
  if (typeof e !== "object" || e === null) return !1;
  let n = lt();
  return n.cliOwnedBearerProviders.has(e) || n.cliOwnedAsyncBearerProviders.has(e);
}
function a(e) {
  if (typeof e !== "object" || e === null) return null;
  let n = lt().cliOwnedBearerProviders.get(e);
  if (!n) return null;
  try {
    return n() || null;
  } catch {
    return null;
  }
}
async function Dbd(e) {
  if (typeof e !== "object" || e === null) return null;
  let n = lt().cliOwnedAsyncBearerProviders.get(e);
  if (!n) return a(e);
  try {
    return (await n()) || null;
  } catch {
    return null;
  }
}
async function Lbd(e, n) {
  if (typeof e !== "object" || e === null) return;
  try {
    await lt().cliOwnedBeforeRequestHooks.get(e)?.(n);
  } catch {}
}
function Hbd(e, n) {
  if (typeof e !== "object" || e === null) return {};
  let r = lt().cliOwnedRequestHeaderProviders.get(e);
  if (!r) return {};
  try {
    return r(n);
  } catch {
    return {};
  }
}
function w0a(e, n) {
  return (
    typeof e === "object" &&
    e !== null &&
    (lt().cliOwnedCredentialRequestHeaders.get(e)?.has(n.toLowerCase()) ?? !1)
  );
}
async function b0a(e, n, r) {
  if (typeof e !== "object" || e === null) return !1;
  try {
    let t = lt().cliOwnedResendDeciders.get(e);
    return t === void 0 ? !1 : await t({ status: n.status, headers: n.headers }, r);
  } catch {
    return !1;
  }
}
function Nbd(e, n) {
  if (typeof e !== "object" || e === null) return;
  let r = lt().cliOwnedResponseObservers.get(e);
  if (!r) return;
  try {
    r({
      method: n.method,
      status: n.status,
      headers: n.headers,
      requestHeaders: n.requestHeaders,
      bearerFingerprint: n.bearerFingerprint,
    });
  } catch {}
}
var Wn = "remote-devices",
  eri = "Claude_Browser__request_access",
  tri = "computer_request_access",
  bQr = "device_request_folder_access",
  k0a = "mcp__remote-devices__Claude_Browser__save_download",
  X$ = "claude_ai",
  Fbd = "read_conversation",
  kQr = "mcp__claude_ai__read_conversation",
  $bd = "mcp__claude_ai__conversation_search",
  iEe = "widgets",
  Sdt = "ccr-email",
  Q7e = "visualize",
  Ubd = "6f616b42-0ed8-571e-823f-ee4aca6b7ce9",
  YLn = "cowork",
  Bbd = "send_user_message",
  rO = "memory",
  a7o = "mcp__memory__memory_",
  vQr = "memory_",
  pdo = "a471caf9-e559-5ad8-836c-4e5972877185",
  AEt = "63d0e670-f310-5da6-b45c-86ffaf444223",
  CEt = "758bbc64-7e6c-5dab-a3a5-2a4c7ca423fc",
  REt = "667a974b-0f6b-57fc-8973-52854120fcb3",
  Z7e = new Set(["Claude_Pages", "Claude_Docs"]),
  wdt = "batch",
  XLn = "create",
  EQr = "query",
  TQr = "read",
  xEt = "update",
  bdt = "1a59c906-04da-521d-bda7-7f71b9f9e01c",
  PEt = "/v1/pages/mcp",
  Gx = "2cd180e1-ecb6-5156-82c8-41224ae6346e",
  xs = "claude-artifacts",
  l7o = "/v1/code/mcp/ccr-artifacts",
  kdt = "/api/artifacts/mcp",
  PD = "mcp__remote-devices__device_bash",
  vdt = "mcp__remote-devices__device_stage_files",
  e6 = "mcp__remote-devices__device_commit_files",
  yKe = "mcp__remote-devices__";
function v0a(e) {
  return e.startsWith("mcp__remote-devices__device_") && !e.slice(21).includes("__");
}
var AQr = "mcp__remote-devices__plugin_",
  mdo = { kind: "anthropic/kind", serverId: "anthropic/serverId", origin: "anthropic/plugin" };
function jbd(e, n) {
  let r = n?.[mdo.serverId],
    t = n?.[mdo.origin];
  return e === "remote-devices" && n?.[mdo.kind] === "plugin" && typeof r === "string"
    ? {
        serverId: r,
        ...(typeof t === "string" && { origin: t }),
        ...(n["anthropic/placement"] === "vm" && { placement: "vm" }),
      }
    : void 0;
}
var sae = "ide",
  CQr = `mcp__${sae}__executeCode`,
  s = "office_bridge.listing";
function OEt(e) {
  let n = e._meta,
    r = typeof n === "object" && n !== null && s in n ? n[s] : void 0;
  return r === "stub" || r === "live" ? r : void 0;
}
var RQr = new Set([sae, "remote-devices"]);
function aoe(e) {
  return e.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function JLn(e, n) {
  let r = aoe(e);
  return r.length > 0 && r === aoe(n);
}
function loe(e) {
  if (e.type !== "http") return;
  let n = "headers" in e ? e.headers : void 0;
  for (let [r, t] of Object.entries(n ?? {}))
    if (r.toLowerCase() === "x-mcp-server-id") return t.toLowerCase();
  return;
}
function xQr(e) {
  return loe(e) === "1a59c906-04da-521d-bda7-7f71b9f9e01c";
}
export {
  Obd,
  Zp,
  lt,
  _Qr,
  J7e,
  SQr,
  _dt,
  wQr,
  sEe,
  Ibd,
  xd,
  m$e,
  Mbd,
  i7o,
  Dbd,
  Lbd,
  Hbd,
  w0a,
  b0a,
  Nbd,
  Wn,
  eri,
  tri,
  bQr,
  k0a,
  X$,
  Fbd,
  kQr,
  $bd,
  iEe,
  Sdt,
  Q7e,
  Ubd,
  YLn,
  Bbd,
  rO,
  a7o,
  vQr,
  pdo,
  AEt,
  CEt,
  REt,
  Z7e,
  wdt,
  XLn,
  EQr,
  TQr,
  xEt,
  bdt,
  PEt,
  Gx,
  xs,
  l7o,
  kdt,
  PD,
  vdt,
  e6,
  yKe,
  v0a,
  AQr,
  mdo,
  jbd,
  sae,
  CQr,
  OEt,
  RQr,
  aoe,
  JLn,
  loe,
  xQr,
};
