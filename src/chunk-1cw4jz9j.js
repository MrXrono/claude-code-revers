// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { t0 } from "/$bunfs/root/chunk-n0dakpd3.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomBytes as w } from "crypto";
function tJr(e) {
  let n = Br(e),
    o;
  return {
    getSnapshot: n.getSnapshot,
    subscribe: n.subscribe,
    ask: async (s) => {
      o = s;
      let t = await s;
      if (o === s) n.setState((i) => (Lt(i, t) ? i : t));
    },
  };
}
var W8o = Object.freeze({
  open: Object.freeze([]),
  unplaced: Object.freeze([]),
  asked: Object.freeze([]),
  shownId: null,
  focusedId: null,
  enteredId: null,
  focusRequest: null,
  placements: 0,
  closing: Object.freeze([]),
});
var a = (e) =>
  e.catch(() => {
    return;
  });
function jOe() {
  let e = Promise.resolve();
  return (n) => {
    let o = e.then(n, n);
    return ((e = a(o)), o);
  };
}
var kni = {
    read: () => {
      return;
    },
    follow: () => {},
  },
  SMa = () => ({
    values: Br(new Map()),
    facts: kni,
    kept: new Map(),
    readers: new Map(),
    readersOf: new Map(),
    mounted: new Map(),
    folds: {
      steady: { stale: new Set(), lastAt: Number.NEGATIVE_INFINITY, pending: void 0 },
      live: { stale: new Set(), lastAt: Number.NEGATIVE_INFINITY, pending: void 0 },
    },
    staleListeners: new Set(),
    faultRuns: new Map(),
    bumps: 0,
    versionFloor: 0,
  });
var wMa = () => ({ pending: void 0, pausedAt: void 0 });
function d() {
  return {
    answer: null,
    revision: 0,
    built: void 0,
    keptTools: [],
    inputs: void 0,
    hookFailures: 0,
    isRetryOwed: !1,
    askedFor: void 0,
    addedInstances: new WeakSet(),
    everAdded: new Map(),
    carriedNames: new Set(),
    askedOf: void 0,
    askedAbout: void 0,
    asked: void 0,
    asksPastDenyRules: new Map(),
    askFrames: new WeakSet(),
    isInvalidated: !1,
    pass: void 0,
    raises: 0,
    answeredRaise: 0,
    endedRaise: 0,
  };
}
function y() {
  return {
    pluginLoad: void 0,
    pluginLoadArm: void 0,
    pluginLoadCacheOnly: void 0,
    pluginLoadCacheOnlyArm: void 0,
    pluginLoadsRunning: 0,
    pluginLoadMarks: new WeakMap(),
    hooksLoad: void 0,
    fullLoads: new WeakSet(),
    loadToJudge: void 0,
    landing: { land: void 0, written: new WeakMap(), ended: ze() },
    commands: void 0,
    skills: void 0,
    skillsV5: void 0,
    agents: void 0,
    handedIn: void 0,
    outputStyles: void 0,
    workflows: void 0,
    hookRegistration: void 0,
    listedCopyHashes: new Map(),
    listedCopyUnearned: new Map(),
    listedCopyProofs: new Map(),
    unprovedReads: new WeakSet(),
    signedDigests: new Map(),
    signedPages: [],
    storedPageReads: new WeakSet(),
    signedListTimer: void 0,
    deliveredCopyProofs: new Map(),
    mayProve: { epoch: 0, paths: new Map() },
    refusedUnder: new Map(),
    provedUnder: new Set(),
    organizationInstalls: {
      organization: void 0,
      rows: new Map(),
      reads: new WeakMap(),
      judged: new Set(),
    },
    confirmedMarketplaceCommits: new Set(),
    moduleLoadFailures: new Map(),
    organizationAsk: {
      isHeld: !1,
      isWaited: !1,
      isTold: !1,
      startHooksWait: void 0,
      isBoundSpent: !1,
      hasHeld: !1,
      isCommandHeld: !1,
      heldReresolve: null,
      isMarketplaceHeld: !1,
      asking: null,
      answerWait: null,
    },
    admissionText: null,
    isJudgedAgainTold: !1,
    hookModulesAwaitTrust: !1,
    isWorkerNeverAsked: !1,
    isBuiltinSwitchedByFolder: !1,
    hookRegistrationInFlight: void 0,
    toolList: d(),
    toolOfferMarks: new Map(),
    vcsAsks: new Map(),
    uiOffers: new Map(),
    placeholder: { answer: tJr(void 0) },
    hookRegistrationsInFlight: new Set(),
    pluginVerdicts: new Map(),
    pluginNarrowings: new Map(),
    neverNarrowed: new Set(),
    narrowedKeys: new WeakMap(),
    pluginProvides: new WeakMap(),
    mcpEntriesListed: new Map(),
    partsBeingRebuilt: 0,
    isPartsReloadOwed: !1,
    isJudgedAgainOnBind: !1,
    isPluginBinCheckOwed: !1,
    refusedByCaller: { writer: "", nth: 0, ids: "" },
    verdictNoted: Promise.withResolvers(),
    judgingNow: void 0,
    passSawNow: void 0,
    verdictRoots: new Map(),
    sharedSourcesNow: new Set(),
    listsBehindVerdict: void 0,
    worktreeHooksRefused: [],
    hooksLoadAtStartup: void 0,
    hookRegistrationOwed: !1,
    setupBeforeHooksLoad: void 0,
    hooksUnknownCause: void 0,
    hookRegistrationRanBlind: !1,
    pluginsWithHooks: new Set(),
    folderReadAt: new Map(),
    hookRegistrationEpoch: 0,
    hookSwapEpoch: 0,
    hooksModulesSwitchRead: void 0,
    hooksModulesSwitchFollowing: void 0,
    hooksModulesSwitchRereading: void 0,
    hooksModulesWakeBound: "ahead",
    organizationsStatusLoad: void 0,
    hooksLeftOutByName: [],
    hooksLeftOutByNameChanged: ze(),
    hooksModulesSwitchedOff: Br(new Map()),
    hooksModulesKeptOut: Br(new Map()),
    hooksEnabledIds: Br(void 0),
    hooksEnabledReads: { begun: 0, written: 0 },
    hookRegistrationEnded: ze(),
    ...{},
    hookHotReloadUnsubscribe: void 0,
    hooksModulesSwitchUnwatch: void 0,
    tenantHipaaMarkUnfollow: void 0,
    isGuardSeatEmpty: void 0,
    isCallHookAbsent: void 0,
    keepsAddressGuard: !1,
    exportsModRecords: void 0,
    hookHotReloadSettingsSnapshot: void 0,
    hookHotReloadTierSnapshot: void 0,
    hooksRespawns: new Set(),
    moduleStarts: new Map(),
    appendsInFlight: new Set(),
    answersInFlight: new Set(),
    clockWaits: new Set(),
    exitWaits: new Map(),
    loadedModules: [],
    modulesLive: Br(new Set()),
    swapAsks: new Map(),
    paintingHooks: [],
    moduleSeats: new Map(),
    raiserRanks: new WeakMap(),
    sandboxedLoads: new Map(),
    notices: Br(new Map()),
    openCalls: new Map(),
    withheldCalls: new Set(),
    bareCalls: new Map(),
    withheldWatches: new Map(),
    spawnProvenance: new Map(),
    shapedSpawns: new Set(),
    loopDepths: new Map(),
    unnamedSteered: new Set(),
    ownCalls: new Map(),
    ownMessages: new WeakMap(),
    passes: new Map(),
    registeredAgents: new Map(),
    bareAgentTypes: new Map(),
    recordedBareTypes: new Map(),
    renderVersions: Br(new Map()),
    panes: Br(W8o),
    paneWaits: new Map(),
    placed: ze(),
    titleInvalidated: ze(),
    theme: Br(void 0),
    verbs: void 0,
    themeTurns: { taken: 0, landed: 0, gone: new Map(), reading: jOe(), there: { reading: jOe() } },
    themeImageKey: w(32),
    pluginState: SMa(),
    toastClock: wMa(),
    hoverGroups: Br(new Map()),
    shownAnnotations: Br(new Map()),
    scrollSites: new Map(),
    focusSites: new Map(),
    focusSiteDraws: ze(),
    mountedRasters: new Map(),
    mountedImages: new Map(),
    rasterAdmission: void 0,
    uiLogSink: null,
    pendingUiLog: [],
    armedMonitorKeys: new Set(),
    hooksPassedBy: new Map(),
    marketplaces: new Map(),
    marketplaceRefreshesInFlight: new Map(),
    marketplaceHelperMemo: new Map(),
    addDirReadFoldersMemo: void 0,
    addDirTrustKeys: void 0,
    addDirMarketplacesMemo: void 0,
    addDirDownloadsAnswers: { epoch: -1, inDownloads: new Map() },
    headlessInstallPass: void 0,
    pluginSyncChangeOwed: !1,
    copyRepairAwaitsRefresh: !1,
    enabledPluginsSync: void 0,
    enabledPluginsFetch: void 0,
    enabledPluginsBeingFetched: new Set(),
    installedPluginsMigrated: !1,
    installedPluginsFile: null,
    installedPluginsEpoch: 0,
    recordSpellingsCounted: !1,
    recordSpellingFallbackReported: !1,
    installedPluginsSnapshot: null,
    optionValues: new Map(),
    pluginFetchTurns: new Map(),
    flaggedPlugins: null,
    optionalDependenciesLeftOut: new Map(),
    orphanedVersionGlobExclusions: null,
    recentActivity: [],
    pluginActivityFeatures: new Map(),
    autoUpdateListener: null,
    commandSourceReresolve: null,
    pendingAutoUpdateNotification: null,
    ownInUseMarkerPaths: new Set(),
    ownUpdateFolders: new Set(),
    ownInUseMarkerHandles: new Map(),
    commandProducerDirsDenied: new Set(),
    commandProducerDirsScannedAt: 0,
    commandProducerDirsComparable: null,
    commandProducerDirsNeedCanonicalCandidate: !1,
    commandProducerDirsWslProviderUndeterminable: !1,
    commandProducerDirsChanged: ze(),
    denyJoinedPluginRoot: void 0,
    sandboxBringUp: void 0,
    inUseMarkerCleanup: void 0,
    vouchedManagedPluginIds: new Set(),
    namedByOrganization: { pluginIds: new Set(), listedPluginIds: new Set() },
    hintedPluginIds: new Set(),
    toldRepositoryRefusals: new Set(),
    marketplacesNotInSession: {
      refusals: new Map(),
      accountedFor: void 0,
      lastLoad: void 0,
      roundOver: null,
    },
    seenHintPluginIds: new Set(),
    gitAvailable: void 0,
    operatorDeclaredMemo: void 0,
    repoMarketplacesSetAsideSaid: !1,
    marketplaceResolutionNoticesLogged: new Set(),
    marketplaceAdmissionVerdicts: new Map(),
    hiddenRegistryEntries: { raw: new Map(), v5: new Map() },
    releasedRegistryEntries: { raw: new Set(), v5: new Set() },
    cacheRootComparableMemo: void 0,
    provenLocalRoots: new Map(),
    wslProviderOfPluginsRootMemo: void 0,
    inlinePluginRootsComparableMemo: void 0,
    shownSyncedPlugins: new Map(),
    shownSyncedPluginsLinked: Promise.resolve(),
    shownPluginsLoadsBegun: 0,
    shownPluginsLoadTaken: 0,
  };
}
class l {
  registry = y();
}
var h = new W(() => new l());
function S() {
  return h.of(F().host);
}
function Z() {
  return S().registry;
}
function OSd(e) {
  let { registeredAgents: n, bareAgentTypes: o } = Z();
  return n.has(e) || o.has(e);
}
function u() {
  let { bareAgentTypes: e, recordedBareTypes: n } = Z();
  return [...e, ...n];
}
function bMa(e) {
  return u().some(([, n]) => n === e);
}
function nJr(e) {
  let n = u().filter((o) => o.some((s) => t0(s) === t0(e)));
  return [e, ...n.flat()];
}
function YDn() {
  return Z().pluginLoadCacheOnly;
}
function oJr() {
  Z().commands = void 0;
}
function vni() {
  let e = Z();
  (e.skills = void 0), (e.skillsV5 = void 0);
}
function rJr() {
  Z().agents = void 0;
}
function sJr() {
  Z().outputStyles = void 0;
}
function G8o() {
  Z().workflows = void 0;
}
export { tJr, W8o, jOe, kni, SMa, wMa, Z, OSd, bMa, nJr, YDn, oJr, vni, rJr, sJr, G8o };
