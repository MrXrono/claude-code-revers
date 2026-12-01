// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, M, j, I, u, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { Yln, a8, uee, EU } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { SS, INn, hu, mO } from "/$bunfs/root/chunk-km97xqf9.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { an, YQ } from "/$bunfs/root/chunk-jcvt2azr.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { TQr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Bt } from "/$bunfs/root/chunk-1qref4py.js";
import { nR, pu } from "/$bunfs/root/chunk-dkyakv15.js";
import { wt, vv } from "/$bunfs/root/chunk-e94tej22.js";
import { mt, Cn } from "/$bunfs/root/chunk-n8pccja5.js";
import { __ } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { qO, Jo } from "/$bunfs/root/chunk-t7bdwc06.js";
import { dFe } from "/$bunfs/root/chunk-yhn4vepf.js";
import { FN, pba, Ix, vZt } from "/$bunfs/root/chunk-y5yhn7bn.js";
import { Fi } from "/$bunfs/root/chunk-s6zqq01x.js";
import { X1e, ptt, Jqn, v6e, ER, pIs, LIs, Twe, sDo } from "/$bunfs/root/chunk-80fdvzwc.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { _L, dBo, nTn } from "/$bunfs/root/chunk-c0f92sje.js";
import { UGs } from "/$bunfs/root/chunk-h783r0rr.js";
import { C4l, JXn, EBo, y7t, R4l, x4l, TBo } from "/$bunfs/root/chunk-bnb4aewh.js";
import { uf } from "/$bunfs/root/chunk-rx607c1h.js";
import { Bg } from "/$bunfs/root/chunk-px5mn7p7.js";
import { Fte, _Gr } from "/$bunfs/root/chunk-phh1c2sn.js";
import { vSa, u4 } from "/$bunfs/root/chunk-rrep6nmg.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { vn } from "/$bunfs/root/chunk-tvkg5ts3.js";
var se = "bot_protected_tengu_steady_quilt",
  ie = 8;
function F4e() {
  return X(se, { safe: !0 });
}
function eEs(n, e, r) {
  return !INn(e) || e === "plan" || n === "plan" || (r && SS(n, e) !== void 0);
}
function N2n(n, e) {
  if (n.paneTeardown !== void 0 || !F4e()) return n.permissionMode;
  return eEs(n.permissionMode, e, n.modePickedByPerson === !0) ? n.permissionMode : e;
}
function iNi(n, e, r) {
  let d = r(n);
  if (!F4e()) return d;
  for (let s = 0; d !== n && s < ie; s++) {
    if (d === e || eEs(d, e, !0)) return d;
    d = r(d);
  }
  return e;
}
function U(n, e, r) {
  e.update(n, (d) => ({
    ...d,
    awaitingPlanApproval: r !== null,
    pendingPlanApproval: r ? { requestId: r.requestId, answered: !1 } : void 0,
  }));
}
function wyl(n, e, r, d) {
  let s = r.get(n);
  if (!s || !Bg(s) || !s.awaitingPlanApproval) return null;
  switch (dBo(s.pendingPlanApproval, e)) {
    case "mismatch":
    case "plan_digest_mismatch":
      return (
        t(
          `[InProcessTeammate] Plan approval response ${y(e.requestId)} does not name the pending plan request ${y(s.pendingPlanApproval?.requestId)}; resolving the wait as a rejection`,
          { level: "warn" },
        ),
        a("plan_approval", "request_binding_mismatch"),
        U(n, r, null),
        nTn(e)
      );
    case "unbound":
      a("plan_approval", "verdict_unbound");
      break;
    case "bound":
      c("plan_approval");
      break;
    case "already_answered":
      return null;
  }
  if (!e.approved) return (U(n, r, null), e);
  let h = le(e.permissionMode),
    g = s.modePickedByPerson && F4e() ? s.permissionMode : void 0,
    T =
      g === void 0
        ? h
        : g === "plan"
          ? (SS(h, "default") ?? "default")
          : (SS(g, h) ?? SS(h, g) ?? g);
  return (
    r.update(n, (b) => ({
      ...b,
      awaitingPlanApproval: !1,
      pendingPlanApproval: void 0,
      permissionMode: T,
      planHeldAfterSpawn: !1,
    })),
    UGs(s.identity.teamName, s.identity.agentName, T, d),
    e
  );
}
function le(n) {
  let e = hu(mO(n ?? "default"));
  if (e === "bypassPermissions" && HR()) return "default";
  if (e === "auto" && !__()) return "default";
  return e;
}
function fwr({
  recipientName: n,
  leaderMode: e,
  leaderAutoPickedByLevel: r,
  proactivityLevel: d,
  tasks: s,
}) {
  let w = Object.values(s).some((g) => V(g, n)) ? e : Twe(e, d, r),
    h = hu(w);
  return h === "plan" ? "default" : h;
}
function byl({ granted: n, spawnPlanOpen: e, prePlanMode: r = "default", planEnteredBy: d }) {
  if (e) return n;
  let s = d === void 0 && r !== "bypassPermissions" ? "default" : r;
  return SS(s, n) ?? SS(n, s) ?? "default";
}
function kyl(n, e) {
  return Object.values(e).some(
    (r) =>
      Bg(r) &&
      r.status === "running" &&
      r.identity.agentName === n &&
      r.identity.planModeRequired &&
      !r.planHeldAfterSpawn,
  );
}
function V(n, e) {
  return (
    Bg(n) &&
    n.status === "running" &&
    n.identity.agentName === e &&
    n.paneTeardown === void 0 &&
    n.identity.resumableAgentId !== void 0
  );
}
class O extends Error {
  constructor(n) {
    super(n);
    this.name = "PlanPreconditionError";
  }
}
function pwr(n) {
  if (!n || YQ() !== "default") return "";
  return `

If this plan can be broken down into multiple independent tasks, consider spawning named teammates with the ${wt} tool (pass a \`name\`) to parallelize the work.`;
}
var K = `Use this tool when you are in plan mode and have finished writing your plan to the plan file and are ready for user approval.

## How This Tool Works
- You should have already written your plan to the plan file specified in the plan mode system message
- This tool does NOT take the plan content as a parameter - it will read the plan from the file you wrote
- This tool simply signals that you're done planning and ready for the user to review and approve
- The user will see the contents of your plan file when they review it

## When to Use This Tool
IMPORTANT: Only use this tool when the task requires planning the implementation steps of a task that requires writing code. For research tasks where you're gathering information, searching files, reading files or in general trying to understand the codebase - do NOT use this tool.

## Before Using This Tool
Ensure your plan is complete and unambiguous:
- If you have unresolved questions about requirements or approach, use ${Jo} first (in earlier phases)
- Once your plan is finalized, use THIS tool to request approval

**Important:** Do NOT use ${Jo} to ask "Is this plan okay?" or "Should I proceed?" - that's exactly what THIS tool does. ExitPlanMode inherently requests user approval of your plan.

## Examples

1. Initial task: "Search for and understand the implementation of vim mode in the codebase" - Do not use the exit plan mode tool because you are not planning the implementation steps of a task.
2. Initial task: "Help me implement yank mode for vim" - Use the exit plan mode tool after you have finished planning the implementation steps of the task.
3. Initial task: "Add a new feature to handle user authentication" - If unsure about auth method (OAuth, JWT, etc.), use ${Jo} first, then use exit plan mode tool after clarifying the approach.
`,
  Q = `Use this tool when you are in plan mode and your plan is ready for the user to approve.

- Pass the whole plan as \`plan\`, in Markdown. This session has no plan file, so do not write the plan to a file.
- The user sees the plan on an approval card and approves or declines it. Do NOT ask "Is this plan okay?" or "Should I proceed?" in any other way: that is what this tool does.
- If they approve, plan mode ends and you carry out the plan as approved.
- If they decline, you stay in plan mode: find out what they want changed, revise the plan, and call this tool again.
`,
  Z = `Use this tool when you are in plan mode and your plan is ready for the user to approve.

- Plan mode's reminder says where this session's plan goes. If that is a Claude Doc, call this tool with no argument: the user has the Doc beside the chat, and a copy on the card could not be edited and would disagree with the Doc after their first change. Otherwise pass the whole plan as \`plan\`, in Markdown; this session has no plan file, so do not write the plan to a file.
- The user approves or declines on a card. Do NOT ask "Is this plan okay?" or "Should I proceed?" in any other way: that is what this tool does.
- If they approve, plan mode ends and you carry out the plan as approved. For a Doc, that is the Doc as it reads when they approve, their edits included, so read it before you start.
- If they decline, you stay in plan mode: find out what they want changed, revise the plan in the same place (the same Doc, or a new \`plan\`), and call this tool again.
`;
var de = f(() =>
    u({
      tool: j(["Bash"]).describe("The tool this prompt applies to"),
      prompt: o().describe(
        'Semantic description of the action, e.g. "run tests", "install dependencies"',
      ),
    }),
  ),
  ne = f(() =>
    Ne({
      allowedPrompts: I(de()).optional().describe("Deprecated: no longer used."),
    }).passthrough(),
  ),
  pe = {
    type: "object",
    properties: {
      plan: { type: "string", description: "The whole plan, in Markdown, as the user will see it" },
    },
    required: ["plan"],
    additionalProperties: !1,
  },
  ee = 32768,
  ue = {
    type: "object",
    properties: {
      plan: {
        type: "string",
        description:
          "The whole plan, in Markdown, as the user will see it. Leave it out when plan mode's reminder has you keep the plan in a Claude Doc.",
      },
    },
    additionalProperties: !1,
  },
  bt = f(() =>
    ne().extend({
      plan: o().optional().describe("The plan content (injected by normalizeToolInput from disk)"),
      planFilePath: o().optional().describe("The plan file path (injected by normalizeToolInput)"),
    }),
  ),
  me = f(() =>
    u({
      plan: o().nullable().describe("The plan that was presented to the user"),
      isAgent: M(),
      filePath: o().optional().describe("The file path where the plan was saved"),
      hasTaskTool: M()
        .optional()
        .describe("Whether the Agent tool is available in the current context"),
      planWasEdited: M()
        .optional()
        .describe(
          "True when the user edited the plan (CCR web UI or Ctrl+G); determines whether the plan is echoed back in tool_result",
        ),
      awaitingLeaderApproval: M()
        .optional()
        .describe("When true, the teammate has sent a plan approval request to the team leader"),
      requestId: o().optional().describe("Unique identifier for the plan approval request"),
    }),
  );
function B(n) {
  if (n.teammateContext) return n.teammateContext;
  let e = nR();
  return e?.agentId && e.teamName ? e : void 0;
}
var te =
  "A pending suggestion that the user typed themselves is part of what they approved. The Doc lists each suggestion as an `s` entry under `suggestions`, and the text that it would change carries that entry's `n` as `s`; the user typed the ones whose entry has mine='1', no `editors`, and either no `via` or a `via` of 'frame' or 'frame_outside'. For this approval, unlike the Doc's own notice on suggestions, read the plan with each of those taken: its `ins`, or its block with suggest='ins', is in the plan; its `del`, or its block with suggest='del', is struck from it; its block with any other suggest value stands as the suggestion would leave it. The user approved the Doc with those suggestions in it, so work that leaves them out would drop changes that they believe they approved. Any other suggestion, whether someone else's or one that Claude laid for them (any other `via`: 'mcp' is you, 'assistant' is the Doc's own assistant), is a proposal that the user has not accepted: leave it out of the work, and name it when you say what changed.";
function oe(n, e, r) {
  let d = `The approved plan is ${TBo(n)}, as the user left it when they approved. They may have changed it after you last wrote it, up to that moment, so what you remember writing may not be what they approved.`;
  return r === void 0
    ? `${d}

Before your todo list or any other step, read the Doc: first call ${e} with only \`ref\` {"object":"project","id":"${n.id}"}, which lists its tabs and the id of each tab's body (\`content.id\`); then read each body with \`ref\` {"object":"node","id":"<content.id>"} and \`container\` {"kind":"project","id":"${n.id}"}. A whole view cannot show what is no longer there, so read each body once more, with the same \`ref\` and \`container\` and with \`payload\` {"kind":"view","sinceRev":<the \`rev\` in the answer to your last write to that body>}: that view holds only what changed since you wrote, and marks each block that the user removed as \`<gone/>\`. A step that they struck out is their instruction like any other: carrying it out because you remember writing it would undo their edit. Work to the Doc: where it differs from your draft, the Doc is the user's instruction, and following your draft would drop their corrections while they believe that the work follows their plan. ${te} If you have not started the work yet, say in one line what they changed, or that nothing changed, then start.

If the read fails, try it once more. If it still fails, do not work from memory: tell the user that you could not read the approved plan, and ask whether to go ahead with it as you last wrote it.`
    : `${d} Where it differs from what you last wrote, the user changed it: a step that is missing was removed on purpose, and carrying it out because you remember writing it would undo their edit. Work to the Doc as it reads here: it is the user's instruction, and following your draft would drop their corrections while they believe that the work follows their plan. ${te} If you have not started the work yet, say in one line what they changed, or that nothing changed, then start.

${r}`;
}
var Upe = Cn({
  registryToolId: "7dd67d58-1e1f-5950-83b4-fdf7c0c9ce28",
  name: Nl,
  searchHint: "present plan for approval and start coding (plan mode only)",
  backgrounding: "never",
  maxResultSizeChars: 1e5,
  async description() {
    return "Prompts the user to exit plan mode and start coding";
  },
  async prompt() {
    if (!v6e()) return K;
    return JXn() ? Z : Q;
  },
  get inputSchema() {
    return ne();
  },
  get inputJSONSchema() {
    if (!v6e()) return;
    return JXn() ? ue : pe;
  },
  get outputSchema() {
    return me();
  },
  userFacingName() {
    return "";
  },
  whenToUse: `When you are in plan mode, your plan is ready and you are about to ask whether to proceed, use it and not a question, in plain text or through ${Jo}.`,
  shouldDefer: !0,
  isEnabled() {
    return pu() ? vSa() : u4();
  },
  isConcurrencySafe() {
    return !0;
  },
  isReadOnly() {
    return !1;
  },
  requiresUserInteraction() {
    if (pu()) return !1;
    return !0;
  },
  renderToolUseMessage() {
    return null;
  },
  create(n) {
    return {
      async validateInput(e) {
        let r = n;
        if (
          r.agentContext.agentType === "subagent" &&
          r.agentContext.isBuiltIn === !0 &&
          r.agentContext.subagentName === vv &&
          (B(r) || r.permissions().mode === "plan")
        )
          return {
            result: !1,
            message:
              "A fork cannot exit plan mode; that belongs to the session that forked it. Finish your part and report back.",
            errorCode: 2,
          };
        if (B(r)) return { result: !0 };
        if (v6e() && r.agentId)
          return {
            result: !1,
            message:
              "Only the main conversation can ask for plan approval in this session. Give your plan in your final message.",
            errorCode: 3,
          };
        let s = r.permissions().mode;
        if (s !== "plan")
          return (
            l("tengu_exit_plan_mode_called_outside_plan", {
              model: an(r.modelFacts().model),
              mode: p(s),
              hasExitedPlanModeInSession: Yln(),
            }),
            {
              result: !1,
              message: `You are not in plan mode. To enter plan mode, call the ${qO} tool first. If your plan was already approved, continue with implementation.`,
              errorCode: 1,
            }
          );
        if (v6e()) {
          let w = y7t(r.permissions());
          if (w !== void 0)
            return Object.keys(e).length === 0
              ? { result: !0 }
              : {
                  result: !1,
                  message: `This session's plan is ${TBo(w)}, and the user approves the Doc as it stands. Put any change into the Doc, then call this tool with no argument.`,
                  errorCode: 6,
                };
          let h = "plan" in e ? e.plan : void 0;
          if (typeof h !== "string" || h.trim() === "" || Object.keys(e).length > 1)
            return {
              result: !1,
              message:
                EBo(r.tools, r.permissions()) === void 0
                  ? "Pass the whole plan as non-empty text in the `plan` argument, and pass no other argument. This session has no plan file to read it from."
                  : "No plan Doc is recorded for this session: none was created, or it was created with arguments other than the ones that plan mode's reminder shows. If you created none, create it with exactly that call and then call this tool with no argument. If you already created one, pass the whole plan as non-empty text in `plan` as the only argument, so that the user is not left with two Docs.",
              errorCode: 4,
            };
          let g = Buffer.byteLength(y(e));
          if (g > ee)
            return {
              result: !1,
              message: `The plan is ${g} bytes as JSON, over the ${ee} that the user's approval card can carry. A quote, backslash or line break counts as two bytes, and a non-ASCII character as two to four. Shorten the plan and call this tool again.`,
              errorCode: 5,
            };
        }
        return { result: !0 };
      },
      async checkPermissions(e) {
        if (B(n)) return { behavior: "allow", updatedInput: ER(Nl, e) };
        let r = "plan" in e ? void 0 : y7t(n.permissions());
        return {
          behavior: "ask",
          message: "Exit plan mode?",
          updatedInput:
            r === void 0
              ? e
              : {
                  plan: `${
                    r.title === void 0
                      ? "This plan is a Claude Doc"
                      : `**${r.title.replace(/[!-/:-@[-`{-~]/g, "\\$&")}**

This plan is the Claude Doc of the same name`
                  } that Claude made in this chat. To change the plan, edit the Doc before you answer. If you approve, Claude carries out the Doc as it reads at that moment; if you decline, Claude keeps planning.`,
                  planFilePath: R4l(r),
                },
        };
      },
      async call(e, { onProgress: r, runEngine: d }) {
        let s = n,
          w = null,
          h = null;
        [w, h] = await Promise.all([
          import("/$bunfs/root/chunk-7gh0he15.js"),
          import("/$bunfs/root/chunk-ays11d62.js"),
        ]);
        let g = !!s.agentId,
          T = v6e(),
          b = y7t(s.permissions()),
          D = JXn() && "planFilePath" in e ? x4l(e.planFilePath) : void 0,
          k =
            D !== void 0 && D !== b?.id
              ? { id: D, title: void 0 }
              : D !== void 0 || !("plan" in e)
                ? b
                : void 0,
          z = s.tools.find((i) => i.mcpInfo?.docsConnector === !0 && i.mcpInfo.toolName === TQr),
          Y = z?.name ?? "the Claude Docs connector's read tool",
          N =
            (k && oe(k, Y, void 0)) ??
            ("plan" in e && typeof e.plan === "string" ? e.plan : void 0);
        if (T && N === void 0)
          throw new O(
            "The approval arrived without the plan, so plan mode was not exited. Call this tool again with the whole plan in the `plan` argument.",
          );
        let P = Ix(s.agentId);
        if (!T) FN(P), X1e([P], s.agentId), ptt(P);
        let R = N ?? (await vZt(s.agentId, s.storageV5)),
          _;
        if (N !== void 0 && P) {
          if ((Jqn(Bt, { file_path: P }), (_ = await pba(P, N, s.storageV5)), !T))
            if (_ === void 0) c("plan_edit_save");
            else if (_.savedTo !== void 0)
              (P = _.savedTo), a("plan_edit_save", "moved_to_default_folder");
            else m("plan_edit_save", "not_saved");
          LIs(s.storageV5);
        }
        let S = B(s),
          F = S ? Object.values(s.tasks() ?? {}).find((i) => V(i, S.agentName)) : void 0,
          J = s.teammateContext !== void 0 && s.permissions().mode === "plan";
        if (J && F === void 0)
          throw new O(
            "This teammate's task could not be found, so plan mode was not exited. Ask the lead to approve your plan.",
          );
        let ae = J && F?.permissionMode === "plan";
        if (S && (S.planModeRequired || ae)) {
          if (!R)
            throw new O(
              `No plan file found at ${P}. Please write your plan to this file before calling ExitPlanMode.`,
            );
          let { agentName: i, teamName: A } = S,
            x = _Gr("plan_approval", Fte(i, A || "default")),
            E = {
              type: "plan_approval_request",
              from: i,
              timestamp: new Date().toISOString(),
              planFilePath: P,
              planContent: R,
              requestId: x,
            };
          if (
            (await _L(
              "team-lead",
              { from: i, text: y(E), timestamp: new Date().toISOString() },
              A,
              s.storageV5,
            )) === void 0
          )
            throw new O(
              "Failed to write the plan approval request to the lead's inbox \u2014 plan not submitted; try again",
            );
          if (F) U(F.id, s.taskRegistry, { requestId: x });
          else
            So().teamPermissions.pendingPlanApproval = {
              requestId: x,
              answered: !1,
              planDigest: sDo(R),
            };
          return {
            data: { plan: R, isAgent: !0, filePath: P, awaitingLeaderApproval: !0, requestId: x },
          };
        }
        let G = null;
        {
          let i = s.permissions().prePlanMode ?? "default";
          if (i === "auto" && !(h?.canPlanReturnToAutoMode(i) ?? !1)) {
            let A = h?.getAutoModeUnavailableReason() ?? "circuit-breaker";
            (G = h?.getAutoModeUnavailableNotification(A) ?? "auto mode unavailable"),
              t(
                `[auto-mode gate @ ExitPlanModeV2Tool] prePlanMode=${i} but plan may not return to it (reason=${A}) \u2014 falling back to default on plan exit`,
                { level: "warn" },
              );
          }
        }
        if (G)
          r?.({
            type: "notification",
            notification: {
              key: "auto-mode-gate-plan-exit-fallback",
              text: `plan exit \u2192 default \xB7 ${G}`,
              priority: "immediate",
              color: "warning",
              timeoutMs: 1e4,
            },
          });
        let H = s.permissions();
        if (H.mode === "plan" && s.teammateContext === void 0) {
          a8(!0), uee(!0);
          let i = H.prePlanMode ?? "default";
          {
            if (i === "auto" && !(h?.canPlanReturnToAutoMode(i) ?? !1)) i = "default";
            let L = i === "auto",
              v = w?.isAutoModeActive() ?? !1;
            if ((w?.setAutoModeActive(L), v && !L)) EU(!0);
          }
          let A = i === "auto",
            x = H.strippedDangerousRules,
            E = i,
            q;
          if (
            (s.setToolPermissionContext((L) => {
              let v = L;
              if (A) v = h?.stripDangerousPermissionsForAutoMode(v) ?? v;
              else if (x) v = h?.restoreDangerousPermissions(v) ?? v;
              if (i === "bypassPermissions") {
                let W = h?.guardPermissionModeChange(i, L);
                if (W === void 0 || !W.ok) (E = "default"), (q = W?.error);
              }
              return { ...v, mode: E, prePlanMode: void 0, planEnteredBy: void 0 };
            }),
            E !== i)
          ) {
            if (
              (t(
                "[ExitPlanModeV2Tool] prePlanMode=bypassPermissions is no longer available \u2014 falling back to default on plan exit",
                { level: "warn" },
              ),
              q)
            )
              r?.({
                type: "notification",
                notification: {
                  key: "bypass-unavailable-plan-exit-fallback",
                  text: `plan exit \u2192 default \xB7 ${q}`,
                  priority: "immediate",
                  color: "warning",
                  timeoutMs: 1e4,
                },
              });
          }
          dFe({ from: "plan", to: E, trigger: "exit_plan_mode" }, s.agentContext);
        }
        let C;
        if (k && !g && S === void 0) {
          let i = C4l.read;
          if (k.id !== b?.id) a("plan_doc_read", "not_on_record");
          else if (!z) a("plan_doc_read", "no_read_tool");
          else if (!i) a("plan_doc_read", "no_reader");
          else C = await d?.(i, { id: k.id, tool: z });
        }
        let re = Fi() && s.tools.some((i) => mt(i, wt)) && !pIs(vn, s.tools);
        return {
          data: {
            plan: k && C?.text !== void 0 ? oe(k, Y, C.text) : R,
            isAgent: g,
            filePath: T || (_ && !_.savedTo) ? void 0 : P,
            hasTaskTool: re || void 0,
            planWasEdited: (N !== void 0 && !T) || void 0,
          },
          ...(C?.attachments.length && { newMessages: C.attachments }),
          ...(_ && !T && { newMessages: [uf(_.notice, "warning")] }),
        };
      },
    };
  },
  mapToolResultToToolResultBlockParam(
    {
      isAgent: n,
      plan: e,
      filePath: r,
      hasTaskTool: d,
      planWasEdited: s,
      awaitingLeaderApproval: w,
      requestId: h,
    },
    g,
  ) {
    if (w)
      return {
        type: "tool_result",
        content: `Your plan has been submitted to the team lead for approval.

Plan file: ${r}

**What happens next:**
1. Wait for the team lead to review your plan
2. You will receive a message in your inbox with approval/rejection
3. If approved, you can proceed with implementation
4. If rejected, refine your plan based on the feedback

**Important:** Do NOT proceed until you receive approval. Check your inbox for response.

Request ID: ${h}`,
        tool_use_id: g,
      };
    if (n)
      return {
        type: "tool_result",
        content:
          'User has approved the plan. There is nothing else needed from you now. Please respond with "ok"',
        tool_use_id: g,
      };
    if (!e || e.trim() === "")
      return {
        type: "tool_result",
        content: "User has approved exiting plan mode. You can now proceed.",
        tool_use_id: g,
      };
    let T = pwr(Boolean(d)),
      b = s ? "Approved Plan (edited by user)" : "Approved Plan";
    return {
      type: "tool_result",
      content: `User has approved your plan. You can now start coding. Start with updating your todo list if applicable${
        r === void 0
          ? s
            ? `

The edit could not be saved to the plan file, so work from the text below.`
            : ""
          : `

Your plan has been saved to: ${r}
You can refer back to it if needed during implementation.`
      }${T}

## ${b}:
${e}`,
      tool_use_id: g,
    };
  },
});
export { F4e, eEs, N2n, iNi, wyl, fwr, byl, kyl, pwr, Upe };
