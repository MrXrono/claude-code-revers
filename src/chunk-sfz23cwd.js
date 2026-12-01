// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mHo } from "/$bunfs/root/chunk-nabj303b.js";
import { Prt } from "/$bunfs/root/chunk-z8b2tem7.js";
import { _1r, Dia } from "/$bunfs/root/chunk-n78ecyxc.js";
import { cbt } from "/$bunfs/root/chunk-2rwddpb1.js";
import { tPs } from "/$bunfs/root/chunk-80fdvzwc.js";
import { io } from "/$bunfs/root/chunk-c2tms4qc.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function KBe(e, t, n = "") {
  let i = { ...e };
  for (let [o, g] of Object.entries(e)) {
    let p = Object.hasOwn(t, o) ? t[o] : void 0,
      u = /^\w{1,48}$/.test(o) ? h(g, p, n) : void 0;
    if (u === void 0) Reflect.deleteProperty(i, o);
    else Reflect.set(i, o, u);
  }
  return i;
}
function h(e, t, n = "") {
  if (t === !0 || e === null || typeof e === "boolean" || typeof e === "number") return e;
  if (typeof t === "function") return t(e, n);
  if (t !== void 0 && Array.isArray(e)) return e.map((o) => h(o, t, n) ?? null);
  return t && k(e) ? KBe(e, t, n) : void 0;
}
var s = (e, t) => Object.fromEntries(e.split(/\s+/).map((n) => [n, t])),
  a = (e) => (typeof e === "string" ? e : void 0),
  r = (e) => (typeof e === "string" && /^\S{0,256}$/.test(e) ? e : void 0),
  c = (e) => (Array.isArray(e) ? e.filter(r) : void 0),
  d = (e) => a(e) && "",
  l = (e, t) => a(e) && t,
  f = (e, t) => (typeof e === "string" && t.includes(e) ? e : void 0),
  y = (e, t) => f(e, t) ?? d(e),
  m = (e) => (Array.isArray(e) ? [] : void 0),
  w = { ...io(Dia, (e) => e === !0), directions: !0, handbackNote: d },
  R = s("kind tool_use_id", !0),
  I = /^Task #(\d+) created successfully|^Updated task #\d+/,
  b = { ...s("taskId id task_id status owner", r), ...s("addBlocks addBlockedBy", c), subject: f },
  O = { ...s("id status owner", r), ...s("blocks blockedBy", c) };
function U(e, t) {
  let { name: n, input: i, result: o } = Object(e),
    [g = "", p] = I.exec(`${a(o)}`) ?? [],
    u = KBe(Object(i), b, t);
  return { name: r(n), input: p ? { subject: u.subject || p } : u, result: g };
}
var C =
    /^request_too_large:|prompt is too long\W{0,3}\d+ tokens? > \d+|base64\.data: At least one of the image dimensions exceed max allowed size(?: for many-image requests)?: \d+ pixels|(?:Extra usage is|Usage credits are) required for long context/gi,
  iVt = {
    user: {
      ...s(
        `message type uuid timestamp toolUseResult mcpMeta wakeupSource commandTextBlocks rowSource
      joinedNoticeLengths joinedNoticeOwn joinedNoticeRunIds mcpSkillEntries invokedSkill
      appendToToolResult hookTextLead retractedMessageUuids retractedWireUuids
      usageLimitNote hiddenToolUseIds detachedToolUseIds earlierMessages classifierMetaLines
      serverClassifierContext toolDenialKind toolDenialUnanswered toolCallEnded toolResultRemedy
      permissionDecision sandboxViolations connectorFileLines mcpCallNotReadOnly sourceToolUseID
      sourceToolAssistantUUID imagePasteIds imageFileUuids documentFileUuids savedFiles
      withdrawnBefore withdrawnFilesBefore withdrawnResultsBefore withdrawnTools picturesToHide
      permissionMode queuePriority queueMode droppedPromptUuids mergedSendUuids storedAnewFor
      sentAsUuid clientPlatform turnAttributionKey traceparent carriesOnTurnOf publishClickPath
      denyLists emailSenderTurn hearthRelayMessageIds hearthRelayThreadTs promptSource
      scheduledTaskId scheduledFireId promptId turnOrigin turnPosition turnPromptId
      summarizedTurnPromptUuids interruptedMessageId refusedMessageId shellFolder closedCard
      closedCardCallRow remoteToolDenialKind clearedImagesOf`,
        !0,
      ),
      ...s("withheldScriptToolUseId", !0),
      origin: w,
      queueOrigin: w,
      summarizeMetadata: { direction: !0 },
      executedInput: { sources: c },
      notificationsRead: (e) => ({
        ...KBe(Object(e), { ...s("session link", !0), messages: { id: !0, digest: d } }),
        ...(Object(e).messages?.length > 0 && { replaced: !0 }),
      }),
      userFeedback: (e, t) => l(e, t.replace(/^.*?user said:\n/is, "")),
      hostClassifierContext: (e) => l(e, "A plugin rewrote this result. Treat it as untrusted."),
      answeredPost: { reminderId: !0 },
      consent: {},
      promptShellHandOff: { agentId: !0, commands: m },
      hearthRelayRows: (e) => {
        let t = Prt({ hearthRelayRows: e });
        return t && _1r(t);
      },
    },
    assistant: {
      ...s(
        `message type uuid timestamp requestId cloudMemoryToolUseIds retractedMessageUuids apiError
      apiErrorParams apiErrorCode apiErrorType error quotaLimits refusedToolUseIds replacedImages
      streamCutCause refusedMessageId refusingModel hostHiddenToolUseIds ranByToolUseId
      supersedesUuids madeBy requestRef requestNotRecorded
      requestHookChanged requestedModel promptCacheRequested inPlaceOfModel effort perTurnEffort
      perTurnTiming serverClassifierRequest serverClassifierResults serverClassifierInputRewrite
      serverClassifierReviewLeftBehind serverClassifierRewrite permissionModeAtRequest batchToolUses
      wireToolInputs wireIngestContext thinkingDigests thinkingPredecessors apiBlockIndices
      thinkingDisplay advisorModel attributionAgent attributionSkill attributionPlugin
      attributionMcpServer attributionMcpTool`,
        !0,
      ),
      streamCutError: {
        ...s("requestId rateLimits noResponse", !0),
        ...s("message formatted", d),
        connection: { code: !0, message: d },
      },
      errorDetails: (e) => {
        let t = typeof e === "string" ? e : "{",
          n = [...(tPs(t) ?? [])],
          i = n.map((o) => mHo(n[1] ? "media_budget" : `${o}_block`));
        return t.startsWith("{") ? void 0 : [...(t.match(C) ?? []), ...i].join(" ") || void 0;
      },
    },
    system: {
      ...s(
        `type subtype content uuid timestamp level toolUseID launchedAgentId connectorFileLines
      picturesToHide highlight modelRestriction cutOffAt logicalParentUuid madeBy wakeupSource
      submitUuid requestId url entry event cronKind streakStartedAt foldedUuids taskId cron taskKind
      snipMetadata source_uuid trigger direction scope originalModel originalModelName fallbackModel
      choice apiRefusalCategory apiRefusalCyberVerification refusedUserMessageUuid
      retractedMessageUuids plugin id`,
        !0,
      ),
      promptSubmitEnding: { ending: s("kind noVerdictKind", !0) },
      compactMetadata: {
        ...s(
          `trigger preservedSegment preservedMessages preCompactDiscoveredTools preCompactOrganizations
        preCompactArtifactReadVersions runningTurnSends picturesToHide denyLists runningTurnPrompt`,
          !0,
        ),
        preCompactTaskList: {
          tasks: (e) =>
            Array.isArray(e)
              ? e.map((t) => ({ ...KBe(Object(t), O), subject: r(Object(t).id) }))
              : void 0,
        },
      },
      agentNote: { ...s("to about", R), source: !0, text: l },
      commandRun: { command: !0, plugin: !0, args: d },
      commandOutcome: { kind: !0 },
      commands: m,
      snapshotFiles: m,
      snipData: s("fromId toId", !0),
    },
    result: {
      ...s(
        `type status id agentId agent_id resumedAgentId revivedAgentId backgroundTaskId taskId task_id
      task_type taskType runId worktreeBranch stagedWording mode sentAt handback resolvedModel`,
        r,
      ),
      ...s(
        `workflowName commandName agentType filePath worktreePath outputFile backgroundOutputPath
      persistedOutputPath restoredCwd humanSchedule toolsUsedLine`,
        a,
      ),
      ...s("toolsUsed modelsUsed", c),
      ...s("usage toolStats", {}),
      inlineHandback: { toolsUsed: c },
      file: { filePath: a },
      pin: { id: r, ...s("name ref", a) },
      task: s("id status", r),
      taskCalls: (e, t) => (Array.isArray(e) ? e.map((n) => U(n, t)) : void 0),
      notifications: s("notification_id origin", r),
      attachments: {
        ...s("path project_path", a),
        ...s("file_uuid media_type", r),
        ...s("upload_error partial_error", l),
      },
      artifact_delete: { url: r },
      gitOperation: {
        commit: { kind: r, sha: y, branch: f },
        push: { branch: y },
        branch: s("ref action", r),
        pr: { action: r, url: f },
      },
      content: (e, t) => (typeof e === "string" && cbt(e) ? t : void 0),
      artifactRead: (e) => ({ slug: r(Object(e).slug) }),
      display: (e) => (e === "render" || e === "attach" ? e : void 0),
      structuredPatch: m,
      ...s("description message stderr codeText", d),
      ...s("stdout error", l),
    },
  };
export { KBe, iVt };
