// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kc, Bm } from "/$bunfs/root/chunk-dp4gr656.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var yMa = "remote-control-device-report",
  hk = `<${yMa}/>`,
  Am = [Kc, hk];
function ol(e) {
  return Am.filter((t) => e.includes(t));
}
function C7(e, t = 0) {
  if (typeof e === "string") return [e];
  if (t > 16) return [];
  if (Array.isArray(e)) return e.flatMap((r) => C7(r, t + 1));
  if (!k(e)) return [];
  let { type: n, source: s } = e;
  switch (n) {
    case "text":
      return C7(e.text, t + 1);
    case "tool_result":
      return C7(e.content, t + 1);
    case "search_result":
      return C7([e.title, s, e.content], t + 1);
    case "document":
      return C7(
        [e.title, e.context, ...(k(s) ? [s.type === "text" ? s.data : void 0, s.content] : [])],
        t + 1,
      );
    default:
      return [];
  }
}
function rZ(e) {
  let t = C7(e);
  return Am.filter((n) => t.some((s) => s.includes(n)));
}
function Tu(e, t) {
  return e
    .filter((n) => !t.includes(n))
    .map(
      (n) => `${n}
`,
    )
    .join("");
}
function Vve(e, t) {
  let n = Bm(e.includes(Kc), t);
  return `${n}${Tu(e, n)}`;
}
function UOe(e) {
  let t =
    e?.type === "critical_system_reminder" && typeof e.content === "string"
      ? e.content.split(`
`)
      : [];
  return t.every((n) => Am.includes(n)) ? t : [];
}
function qve(e) {
  let t = e;
  for (let n of Am)
    if (
      t.startsWith(`${n}
`)
    )
      t = t.slice(n.length + 1);
  return t;
}
import { randomBytes as c } from "crypto";
var a = 200,
  l = 64,
  g = 64,
  d = Date.now() - process.uptime() * 1000;
class u {
  outputDir = void 0;
  linkedOutputs = new Map();
  linksInheritedBefore = d;
  inheritedLinkLines = new Map();
  inheritPredecessorLinks(e, t) {
    if (!Number.isFinite(t)) return;
    this.inheritedLinkLines.set(e, Math.max(d, Math.min(Date.now(), t)));
  }
  linksInheritedBeforeFor(e) {
    return Math.max(this.linksInheritedBefore, this.inheritedLinkLines.get(e) ?? 0);
  }
  outputPathBindings = new Map();
  pendingOutputOps = new Set();
  diskOutputs = new Map();
  terminalEmitClaims = new Set();
  runIds = new Map();
  evictedRunIds = new Map();
  monitorSockets = new Map();
  streamedMonitorStops = new Map();
  mcpCallProgress = new WeakMap();
  remoteSessionLogs = new Map();
  tokenReadings = new Map();
  lastAgentRequests = new Map();
  reportedBashTaskDeliveries = new Set();
  bashTaskDeliveryOutcomes = new Map();
  bashTaskSnapshots = new Map();
  bashTaskGetCounts = new Map();
  lastPressureReapAt = 0;
  quietShellOwners = new Map();
  bashTaskGetsByResponse = new Map();
  withdrawShellNotification = void 0;
  onSubagentResume = void 0;
  mainThreadContexts = new Map();
  spawnedByMainThread = new Set();
  agentsThatKnowTheirFiles = new Set();
  inheritedCarriedMarkers = new Map();
  markersFromScripts = new Map();
  markersOfPastRows = new Map();
  markersModsRead = new Set();
  saveMarkersModsRead = void 0;
  attachmentMarkerLeads = new Map();
  parkedTeardowns = new Map();
  runReports = new Map();
  killAgentMonitors = void 0;
  autoReactHumanTurnObserver = void 0;
  frameLiveUserStopObserver = void 0;
  autoReactDeliberateStopObserver = void 0;
  artifactRoomStopObserver = void 0;
  artifactPresenceStopObserver = void 0;
  agentIdleWindowTimers = new Map();
  agentBackgroundSignalResolvers = new Map();
  exclusiveCallQueuedBehind = new Map();
  unfinishedCallsOfResponse = new Map();
  resumesInFlight = new Set();
  stoppedWithNoRecord = new Map();
  chatPinForfeitedAgentIds = new Set();
  startedUnderRunLimit = new Set();
  canUseToolNarrowings = new Map();
  runScopes = new Map();
  runningAgents = new Map();
  endedAgents = new Map();
  runLimitKinds = new Map();
  clientLaunches = new Set();
  taskEvicted = ze();
  agentStrandedMessages = ze();
  agentSpawned = ze();
  agentSettled = ze();
  agentResumeFailed = ze();
  cascadeStopExemptions = new Set();
  heldShellReleases = new Map();
  cascadeSpared = ze();
  constructor() {
    this.taskEvicted.subscribe((e) => {
      this.remoteSessionLogs.delete(e),
        this.tokenReadings.delete(e),
        this.runReports.delete(e),
        this.endedAgents.delete(e),
        this.retireRunId(e);
    });
  }
  retireRunId(e) {
    let t = this.runIds.get(e);
    if (t === void 0) return;
    if (
      (this.runIds.delete(e),
      this.evictedRunIds.delete(e),
      this.evictedRunIds.set(e, t),
      this.evictedRunIds.size > g)
    ) {
      let n = this.evictedRunIds.keys().next().value;
      if (n !== void 0) this.evictedRunIds.delete(n);
    }
  }
  rememberBashTaskSnapshot(e, t, n) {
    if (
      (this.bashTaskSnapshots.delete(e),
      this.bashTaskSnapshots.set(e, { snapshot: t, agentId: n, fetched: !1 }),
      this.bashTaskSnapshots.size > a)
    ) {
      let s = this.bashTaskSnapshots.keys().next().value;
      if (s !== void 0) this.bashTaskSnapshots.delete(s);
    }
  }
  isUnderRunLimit(e) {
    return this.runLimitKinds.has(e) || this.startedUnderRunLimit.has(e);
  }
  countBashTaskGet(e) {
    let t = (this.bashTaskGetCounts.get(e) ?? 0) + 1;
    if (
      (this.bashTaskGetCounts.delete(e),
      this.bashTaskGetCounts.set(e, t),
      this.bashTaskGetCounts.size > a)
    ) {
      let n = this.bashTaskGetCounts.keys().next().value;
      if (n !== void 0) this.bashTaskGetCounts.delete(n);
    }
    return t;
  }
  countBashTaskGetInResponse(e, t, n) {
    let s = this.bashTaskGetsByResponse.get(e) ?? new Map();
    if (
      (this.bashTaskGetsByResponse.delete(e),
      this.bashTaskGetsByResponse.set(e, s),
      this.bashTaskGetsByResponse.size > l)
    ) {
      let o = this.bashTaskGetsByResponse.keys().next().value;
      if (o !== void 0) this.bashTaskGetsByResponse.delete(o);
    }
    let r = s.get(t),
      i = r?.statusKey === n ? r.count + 1 : 1;
    return (s.set(t, { count: i, statusKey: n }), i);
  }
  markBashTaskSnapshotFetched(e) {
    let t = this.bashTaskSnapshots.get(e);
    if (t) this.bashTaskSnapshots.set(e, { ...t, fetched: !0 });
  }
  reset() {
    (this.outputDir = void 0), this.linkedOutputs.clear(), this.outputPathBindings.clear();
    for (let e of this.diskOutputs.values()) e.cancel();
    this.diskOutputs.clear(),
      this.terminalEmitClaims.clear(),
      this.runLimitKinds.clear(),
      this.runIds.clear(),
      this.evictedRunIds.clear(),
      this.remoteSessionLogs.clear(),
      this.tokenReadings.clear(),
      this.lastAgentRequests.clear(),
      this.bashTaskSnapshots.clear(),
      this.bashTaskGetCounts.clear(),
      (this.lastPressureReapAt = 0),
      this.quietShellOwners.clear(),
      this.startedUnderRunLimit.clear(),
      this.bashTaskGetsByResponse.clear(),
      this.reportedBashTaskDeliveries.clear(),
      this.bashTaskDeliveryOutcomes.clear();
  }
  async drainDiskOutputs() {
    for (let e of this.diskOutputs.values()) e.cancel();
    while (this.pendingOutputOps.size > 0) await Promise.allSettled([...this.pendingOutputOps]);
    this.diskOutputs.clear();
  }
}
var p = new W(() => new u());
function yn() {
  return p.of(F().host);
}
var h = 9,
  m = /^([0-9a-z]{9})-[0-9a-f]{8}$/;
function zR(e) {
  let { runIds: t, evictedRunIds: n } = yn();
  return t.get(e) ?? n.get(e);
}
function y(e) {
  let t = zR(e);
  return t === void 0 ? void 0 : j8o(t);
}
function j8o(e) {
  let t = m.exec(e)?.[1];
  return t === void 0 ? void 0 : parseInt(t, 36);
}
function ZXr(e, t = f(e)) {
  yn().runIds.set(e, t);
}
function f(e) {
  return `${Math.max(Date.now(), (y(e) ?? -1) + 1)
    .toString(36)
    .padStart(h, "0")}-${c(4).toString("hex")}`;
}
export { yMa, hk, Am, ol, C7, rZ, Tu, Vve, UOe, qve, yn, zR, j8o, ZXr };
