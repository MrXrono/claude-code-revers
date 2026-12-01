// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { MBe } from "/$bunfs/root/chunk-hrnqk66g.js";
var ops = { accountKey: null, ownMessageIds: [], wireAccountId: null };
function B1n() {
  return {
    ...MBe(),
    taskDecorations: {},
    agentRowHidden: void 0,
    agentRowDraws: {},
    prStatus: null,
    prNeedsAuth: !1,
    expandedView: "none",
    replTab: "convo",
    panelFileView: null,
    diffPanelVisible: !1,
    paneHoldsToasts: !1,
    coordinatorTaskIndex: -1,
    workflowFooterIndex: 0,
    viewSelectionMode: "none",
    queueEditIndex: null,
    footerSelection: null,
    footerLinks: [],
    remoteSessionUrl: void 0,
    projectsSelfIdentity: ops,
    remoteConnectionStatus: "connecting",
    remoteModeSessions: {},
    remoteBootstrap: null,
    remoteBackgroundTasks: [],
    remoteWorkflowRuns: [],
    remoteForegroundTask: "none",
    remoteWorkerReportedGone: !1,
    workerInventory: null,
    hasRemoteReplyChannel: !1,
    replBridgeAutoOnByDefault: !1,
    replBridgeConnected: !1,
    replBridgeReconnecting: !1,
    replBridgeConnectUrl: void 0,
    replBridgeSessionUrl: void 0,
    replBridgeEnvironmentId: void 0,
    replBridgeSessionId: void 0,
    setupIssues: {
      sandboxDeniesOnAnotherHostCount: 0,
      modelDeprecationWarning: null,
      modelRestrictedWarning: null,
      unknownModelWindowWarning: null,
      securityWarnings: [],
      existingClaudeSubscription: null,
    },
    notifications: { current: null, queue: [], pinned: [] },
    autoUpdaterResult: null,
    activeOverlays: new Set(),
  };
}
export { ops, B1n };
