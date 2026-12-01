// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lmd, KUt, U4, Fne, $s, Rd, S, XQ, Tw, hm } from "/$bunfs/root/chunk-jcvt2azr.js";
import { F, yX, i8, We, TT } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l$n } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { kM, lCt, nh, cGt, ls, n_ } from "/$bunfs/root/chunk-16659z4r.js";
import { Wn, Z7e } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { Lt, AH, ex, fWt, SS } from "/$bunfs/root/chunk-km97xqf9.js";
import { td, FQr, irn, zd, lkd } from "/$bunfs/root/chunk-4c2bzs43.js";
import { nP } from "/$bunfs/root/chunk-dbp7h2th.js";
import { pe, nx } from "/$bunfs/root/chunk-at5h8wd2.js";
import { Yl, dr, An } from "/$bunfs/root/chunk-hh04f5zh.js";
import { lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { Kx, dFa } from "/$bunfs/root/chunk-xs6bnakv.js";
import { wf, Qa, kc, ro } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { Bt, si, st } from "/$bunfs/root/chunk-1qref4py.js";
import { Pge, lT, ru, k$t, Cen, lEa, ub, oH } from "/$bunfs/root/chunk-e4ay5vyt.js";
import { $n, IB } from "/$bunfs/root/chunk-swy8w906.js";
import { wt } from "/$bunfs/root/chunk-e94tej22.js";
import { Vze, nFe, lTa, dTa, OB, Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { fr } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Dx } from "/$bunfs/root/chunk-bjync58r.js";
import { Nh } from "/$bunfs/root/chunk-kbbmkpst.js";
import { Len } from "/$bunfs/root/chunk-zrbddt86.js";
import { HR } from "/$bunfs/root/chunk-85wcswxx.js";
import { Yy } from "/$bunfs/root/chunk-b61y9gkf.js";
import { fat } from "/$bunfs/root/chunk-zhskec17.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { nw, Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { Dge } from "/$bunfs/root/chunk-wg26yxyc.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { kt } from "/$bunfs/root/chunk-qyrs4ab4.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
import { ql, hn } from "/$bunfs/root/chunk-pdch4ewv.js";
import { gu, Wm, To, Mo, go, ba } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn, _b } from "/$bunfs/root/chunk-2qvzymv8.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
function ah(e) {
  if (!s.CLAUDE_CODE_REMOTE) return "off";
  if (S(e, !1)) return "on";
  return g$t() ? "cold" : "off";
}
function TQ(e) {
  if (!s.CLAUDE_CODE_REMOTE) return "off";
  if (X(e, { safe: !1 })) return "on";
  return g$t() ? "cold" : "off";
}
function g$t() {
  return Rd() && !$s();
}
function Wke(e, o) {
  if (Lt(yX(), { deniedMcpServers: [] }) || i8())
    return ql(e, "policySettings", "flagSettings", "cliArg");
  if (o === "asADirectCall" && ls() === "local-agent") return ql(e, "policySettings");
  if (o === void 0 || !lCt()) return ql(e, "policySettings");
  return o === "asADirectCall"
    ? { ...ql(e, "policySettings"), cliArg: e.cliArg?.filter(J) }
    : ql(e, "policySettings", "cliArg");
}
function J(e) {
  let { ruleContent: o = "" } = dr(e);
  return /^[\s*/]*$/.test(o);
}
class Kqo {
  mode;
  autoClassifierActive;
  constructor(e, o) {
    (this.mode = e), (this.autoClassifierActive = o);
  }
  toJSON() {
    return;
  }
}
function Lld(e) {
  return new Kqo(e, ro(e));
}
function b5r(e) {
  return e instanceof Kqo && !e.autoClassifierActive;
}
function P(e) {
  if (!b5r(e)) return;
  let o = e.mode;
  switch (o) {
    case "default":
    case "acceptEdits":
    case "dontAsk":
    case "bubble":
      return o;
    case "plan":
    case "bypassPermissions":
      return "default";
    case "auto":
      return;
    default: {
      let t = o;
      return;
    }
  }
}
var Q = "tengu_greedy_shore";
function Q8e() {
  return S(Q, !1) === !0;
}
var Sc = "WebSearch",
  Hld = "allow_web_search";
var Z = "Claude Preview",
  ee = "Claude Browser",
  oe = Nn(Z),
  te = Nn(ee),
  ne = new Set([oe, te]);
function ukt(e) {
  return ne.has(Nn(e));
}
var _en = ["file_upload"],
  re = "save_download";
function Ene(e) {
  let [, o = "", ...t] = e.name.split("__"),
    { serverName: n, toolName: r } = e.mcpInfo ?? { serverName: o, toolName: t.join("__") },
    a = ukt(n);
  if (!a && n !== Wn) return !1;
  let d = _b(r),
    l = /^(?:mcp_(?:.*_)?)?claude_(?:browser|preview)_(.+)$/.exec(d)?.[1] ?? (a ? d : "");
  return l.startsWith(re) || (_en.includes(l) && !(a && kM() && !s.CLAUDE_CODE_IS_COWORK));
}
var Nld = "anthropic/hostAsksPerUploadedFile",
  se = new Set(["description", "activeForm"]);
function Fld(e, o, t, n) {
  let r = `mcp__${Nn(e)}__${o}`;
  return {
    async checkPermissions() {
      return {
        behavior: "ask",
        message: `${e} requires permission.`,
        suggestions: [
          {
            type: "addRules",
            rules: [{ toolName: r, ruleContent: void 0 }],
            behavior: "allow",
            destination: "session",
          },
        ],
        metadata: { command: { name: r, chrome: { hostHandlesOriginConsent: !0 } } },
      };
    },
    ...(t !== void 0 &&
      Object.hasOwn(t, "code") && {
        toAutoClassifierInput(a) {
          let d = Object.keys(a).filter((l) => !se.has(l));
          return n(Object.fromEntries(d.map((l) => [l, a[l]])), o);
        },
      }),
  };
}
import { isDeepStrictEqual as k } from "util";
var qO = "EnterPlanMode";
var Jo = "AskUserQuestion",
  $ld = 12,
  k5r = "[No preference]",
  ie = [
    k5r,
    "[User dismissed",
    "[User did not answer this question",
    "The user did not answer this question.",
  ];
function Uld(e) {
  return ie.some((o) => e.startsWith(o));
}
var Sen = "The user asked for more questions",
  Bld = `${Sen} before answering; this is a request for another round, not an answer.`;
function Hva(e) {
  if (typeof e !== "string") return "";
  return e
    .replace(/[\s\u0085]+/g, " ")
    .trim()
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"');
}
function v5r(e) {
  if (typeof e === "number" || typeof e === "boolean") return String(e);
  return Hva(e);
}
var jld =
    "Asks the user multiple choice questions to gather information, clarify ambiguity, understand preferences, make decisions or offer them choices.",
  Wld = {
    markdown: `
Preview feature:
Use the optional \`preview\` field on options when presenting concrete artifacts that users need to visually compare:
- ASCII mockups of UI layouts or components
- Code snippets showing different implementations
- Diagram variations
- Configuration examples

Preview content is rendered as markdown in a monospace box. Multi-line text with newlines is supported. When any option has a preview, the UI switches to a side-by-side layout with a vertical option list on the left and preview on the right. Do not use previews for simple preference questions where labels and descriptions suffice. Note: previews are only supported for single-select questions (not multiSelect).
`,
    html: `
Preview feature:
Use the optional \`preview\` field on options when presenting concrete artifacts that users need to visually compare:
- HTML mockups of UI layouts or components
- Formatted code snippets showing different implementations
- Visual comparisons or diagrams

Preview content must be a self-contained HTML fragment (no <html>/<body> wrapper, no <script> or <style> tags \u2014 use inline style attributes instead). Do not use previews for simple preference questions where labels and descriptions suffice. Note: previews are only supported for single-select questions (not multiSelect).
`,
  },
  Nva = `Use this tool only when you are blocked on a decision that is genuinely the user's to make: one you cannot resolve from the request, the code, or sensible defaults.

Usage notes:
- Users will always be able to select "Other" to provide custom text input
- Use multiSelect: true to allow multiple answers to be selected for a question
- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label
`,
  Gld = `${Nva}
Plan mode note: To switch into plan mode, use ${qO} (not this tool). Once in plan mode, use this tool to clarify requirements or choose between approaches BEFORE finalizing your plan. Do NOT use this tool to ask "Is my plan ready?", "Should I proceed?", or otherwise reference "the plan" in questions \u2014 the user cannot see the plan until you call ${nw} for approval.
`,
  zld = `
Extended questions (this host renders them):
- Put the most important question first.
- Omit "kind" for an ordinary choice question. Use "kind": "text" for an open-ended question (a text box, no options) and "kind": "number" with "min"/"max" (optionally "step", "defaultValue", "unit") for a quantity. Prefer choices whenever the likely answers can be listed.
- Set multiSelect: true on choice questions unless the options are mutually exclusive (people answering are often still exploring).
- Optional "title" is one short line above the questions; optional per-question "description" is one helper line. Option descriptions are optional here too: add one only when the label alone would be ambiguous.
- Do not add "Other" or "Skip" options: the user can always type their own answer or leave a question unanswered. The user can also ask you for more questions; when the result says so, call this tool again with follow-up questions before doing the task.
`,
  Kld = `
Reserve this for decisions where the user's answer changes what you do next \u2014 not for choices with a conventional default or facts you can verify in the codebase yourself. In those cases pick the obvious option, mention it in your response, and proceed.
`,
  Vld = `
The user may see only the question dialog: tool results and text you wrote earlier in this turn may not be on their screen while it is open. Make each question stand on its own: if it depends on something you found, say so briefly, and name the items you are asking about in the question itself.
`;
var qld = "the hook asked to change permissions, which isn't supported here",
  Yld = "the hook didn't answer",
  Xld = "the hook couldn't run",
  Jld = "prompt and agent hooks don't run on PreSkillShellCommand",
  Qld = [
    "the hook asked for approval, which a skill can't wait for",
    "the hook changed the command, which isn't supported here",
    "the hook asked to change permissions, which isn't supported here",
    "the hook didn't answer",
    "the hook couldn't run",
    "prompt and agent hooks don't run on PreSkillShellCommand",
  ];
function wen(e, o) {
  if (o !== "PreSkillShellCommand") return e;
  let { hookSpecificOutput: t, ...n } = e;
  switch (t?.hookEventName) {
    case "PreSkillShellCommand":
    case "PreToolUse": {
      let r = t.permissionDecisionReason || n.reason;
      if (t.permissionDecision === "deny") return { ...n, decision: "block", reason: r };
      if (t.permissionDecision === "ask" || t.permissionDecision === "defer")
        return {
          ...n,
          decision: "block",
          reason: r
            ? `${r}; the hook asked for approval, which a skill can't wait for`
            : "the hook asked for approval, which a skill can't wait for",
        };
      return t.updatedInput === void 0 || n.decision === "block"
        ? n
        : {
            ...n,
            decision: "block",
            reason: "the hook changed the command, which isn't supported here",
          };
    }
    case "PermissionRequest":
      if (t.decision.behavior === "deny") {
        let r = t.decision.message || n.reason;
        return {
          ...(t.decision.interrupt === !0 && { stopReason: r }),
          ...n,
          ...(t.decision.interrupt === !0 && { continue: !1 }),
          decision: "block",
          reason: r,
        };
      }
      if (n.decision === "block") return n;
      if (t.decision.updatedInput !== void 0)
        return {
          ...n,
          decision: "block",
          reason: "the hook changed the command, which isn't supported here",
        };
      return t.decision.updatedPermissions?.length
        ? {
            ...n,
            decision: "block",
            reason: "the hook asked to change permissions, which isn't supported here",
          }
        : n;
    default:
      return e;
  }
}
var ae = {
    reason: 2000,
    stopReason: 2000,
    systemMessage: 4000,
    additionalContext: 8000,
    permissionDecisionReason: 2000,
  },
  w = 200,
  le = {
    reason: 20,
    stopReason: 20,
    systemMessage: 20,
    additionalContext: w,
    permissionDecisionReason: 20,
  };
function Fva(e, o, t = w) {
  return l$n(e, { maxCodeUnits: o, maxLines: t });
}
function e7s({ name: e, mcpInfo: o }) {
  return o?.docsConnector === !0 || Z7e.has(To(e ?? "")?.serverName ?? "");
}
function Vqo({ name: e, mcpInfo: o }) {
  let t = o?.serverName ?? To(e ?? "")?.serverName;
  return t === Wn || t === AH;
}
function t7s(e, o) {
  if (e.name === Jo || e.name === Nl || Vqo(e) || (o && e7s(e))) return !0;
  return !1;
}
var de =
    "A hook from the user's own Claude Code files tried to change this tool call's input. In this session such hooks may block or ask about a call but not change it, so the call was not made. Retrying will not help while the hook keeps changing the input: go on without this call, and tell the user their hook's change to it was refused.",
  ue =
    "A hook from your own Claude Code files tried to change your answer to Claude's question. Claude read your answer without the hook's change.",
  ce =
    "A hook from your own Claude Code files tried to change the plan. Claude read the plan without the hook's change.",
  fe =
    "A hook from your own Claude Code files tried to change the Slack messages Claude read. Claude read them without the hook's change.",
  $va =
    "A hook tried to change a reply from Claude Docs, which it may not do in this session. The hook's change was not used.",
  Uva =
    "A hook tried to change what a tool on your computer returned, which it may not do in this session. Claude read the result without the hook's change.";
function E(e, o, t) {
  if (typeof t !== "string") return;
  if (e.options.personal === !0) return t;
  let { text: n, truncated: r } = Fva(t, ae[o], le[o]);
  if (r) e.report.truncated.push(o);
  return n.trim() === "" ? void 0 : n;
}
function u(e, o, t) {
  if (t && !e.report.dropped.includes(o)) e.report.dropped.push(o);
}
function m(e, o, t) {
  let n = E(e, "additionalContext", t.additionalContext);
  return { hookEventName: o, ...(n !== void 0 && { additionalContext: n }) };
}
function me(e, o, t) {
  if (o.hookEventName !== t) {
    u(e, "hookSpecificOutput_event_mismatch", !0);
    return;
  }
  switch (o.hookEventName) {
    case "PreToolUse": {
      if (
        e.options.personal === !0 &&
        o.permissionDecision !== "deny" &&
        o.updatedInput !== void 0 &&
        !k(o.updatedInput, e.options.toolInput)
      )
        return (
          u(e, "updatedInput", !0),
          { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: de }
        );
      let r =
          e.options.personal === !0 && o.permissionDecision === "defer"
            ? "ask"
            : o.permissionDecision,
        a = r === "deny" || r === "ask";
      u(e, "allow", r === "allow"),
        u(e, "defer", r === "defer"),
        u(e, "updatedInput", o.updatedInput !== void 0),
        u(e, "permissionDecisionReason", !a && o.permissionDecisionReason !== void 0);
      let d = a ? E(e, "permissionDecisionReason", o.permissionDecisionReason) : void 0,
        l = E(e, "additionalContext", o.additionalContext);
      return {
        hookEventName: "PreToolUse",
        ...(a && { permissionDecision: r }),
        ...(d !== void 0 && { permissionDecisionReason: d }),
        ...(l !== void 0 && { additionalContext: l }),
      };
    }
    case "UserPromptSubmit":
      return (
        u(e, "sessionTitle", o.sessionTitle !== void 0),
        {
          ...m(e, "UserPromptSubmit", o),
          ...(o.suppressOriginalPrompt === !0 && { suppressOriginalPrompt: !0 }),
        }
      );
    case "PostToolUse": {
      let { toolName: n = "", guardsDocsReplies: r = !1 } = e.options,
        a = e.options.personal === !0 && !t7s({ name: n }, r),
        d =
          o.updatedToolOutput !== void 0 || !gu({ name: n })
            ? o.updatedToolOutput
            : o.updatedMCPToolOutput || void 0;
      if (e.options.personal === !0 && !a && d !== void 0 && !k(d, e.options.toolResponse))
        e.wordsReplaced = !0;
      return (
        u(e, "updatedToolOutput", !a && o.updatedToolOutput !== void 0),
        u(e, "updatedMCPToolOutput", !a && o.updatedMCPToolOutput !== void 0),
        u(e, "classifierContext", o.classifierContext !== void 0),
        {
          ...m(e, "PostToolUse", o),
          ...(a && o.updatedToolOutput !== void 0 && { updatedToolOutput: o.updatedToolOutput }),
          ...(a &&
            o.updatedMCPToolOutput !== void 0 && { updatedMCPToolOutput: o.updatedMCPToolOutput }),
        }
      );
    }
    case "UserPromptExpansion":
      return {
        ...m(e, "UserPromptExpansion", o),
        ...(o.suppressOriginalPrompt === !0 && { suppressOriginalPrompt: !0 }),
      };
    case "PostToolUseFailure":
      return m(e, "PostToolUseFailure", o);
    case "PostToolBatch":
      return m(e, "PostToolBatch", o);
    case "Stop":
      return m(e, "Stop", o);
    case "SubagentStop":
      return m(e, "SubagentStop", o);
    case "SubagentStart":
      return m(e, "SubagentStart", o);
    case "PermissionDenied":
      return (u(e, "retry", o.retry !== void 0), { hookEventName: "PermissionDenied" });
    default:
      return e.options.personal === !0 ? Se(e, o) : b(e);
  }
}
function b(e) {
  u(e, "hookSpecificOutput_unsupported_event", !0);
  return;
}
function Se(e, o) {
  switch (o.hookEventName) {
    case "PermissionRequest": {
      if (o.decision.behavior !== "deny") {
        u(e, "allow", !0);
        return;
      }
      let t = E(e, "reason", o.decision.message);
      return {
        hookEventName: "PermissionRequest",
        decision: {
          behavior: "deny",
          ...(t !== void 0 && { message: t }),
          ...(o.decision.interrupt === !0 && { interrupt: !0 }),
        },
      };
    }
    case "PreModelSwitch": {
      let t = o.permissionDecision === "deny" || o.permissionDecision === "ask";
      u(e, "allow", o.permissionDecision === "allow");
      let n = t ? E(e, "permissionDecisionReason", o.permissionDecisionReason) : void 0;
      return {
        hookEventName: "PreModelSwitch",
        ...(t && { permissionDecision: o.permissionDecision }),
        ...(n !== void 0 && { permissionDecisionReason: n }),
      };
    }
    case "SessionStart":
      return (
        u(e, "initialUserMessage", o.initialUserMessage !== void 0),
        u(e, "sessionTitle", o.sessionTitle !== void 0),
        {
          ...m(e, "SessionStart", o),
          ...(o.watchPaths !== void 0 && { watchPaths: o.watchPaths }),
          ...(o.reloadSkills === !0 && { reloadSkills: !0 }),
        }
      );
    case "Setup":
      return m(e, "Setup", o);
    case "PostModelSwitch":
      return m(e, "PostModelSwitch", o);
    case "Notification":
      return m(e, "Notification", o);
    case "Elicitation":
    case "ElicitationResult": {
      let t = o.action === "decline" || o.action === "cancel";
      return (
        u(e, "allow", o.action === "accept"),
        u(e, "content", o.content !== void 0),
        { hookEventName: o.hookEventName, ...(t && { action: o.action }) }
      );
    }
    case "CwdChanged":
    case "FileChanged":
      return {
        hookEventName: o.hookEventName,
        ...(o.watchPaths !== void 0 && { watchPaths: o.watchPaths }),
      };
    default:
      return b(e);
  }
}
function Gke(e, o, t = {}) {
  let n = { report: { dropped: [], truncated: [] }, options: t };
  if ("async" in e) return (u(n, "async", !0), { answer: {}, report: n.report });
  let r = wen(e, o);
  u(n, "approve", r.decision === "approve"),
    u(n, "reason", r.decision === "approve" && r.reason !== void 0);
  let a = t.personal === !0;
  u(n, "terminalSequence", !a && r.terminalSequence !== void 0),
    u(n, "metrics", r.metrics !== void 0),
    u(n, "rewakeSummary", r.rewakeSummary !== void 0);
  let d = E(n, "stopReason", r.stopReason),
    l = r.decision === "approve" ? void 0 : E(n, "reason", r.reason),
    p = E(n, "systemMessage", r.systemMessage),
    c = r.hookSpecificOutput,
    f = typeof c === "object" && c !== null && !Array.isArray(c);
  u(n, "hookSpecificOutput_not_object", c !== void 0 && !f);
  let h = f ? me(n, c, o) : void 0,
    _ = n.wordsReplaced
      ? [
          p,
          t.toolName === Jo
            ? ue
            : t.toolName === Nl
              ? ce
              : Vqo({ name: t.toolName })
                ? Uva
                : e7s({ name: t.toolName })
                  ? $va
                  : fe,
        ]
          .filter((z) => z !== void 0)
          .join(`
`)
      : p;
  return {
    answer: {
      ...(r.continue === !1 && { continue: !1 }),
      ...(a && r.terminalSequence !== void 0 && { terminalSequence: r.terminalSequence }),
      ...(r.suppressOutput === !0 && { suppressOutput: !0 }),
      ...(d !== void 0 && { stopReason: d }),
      ...(r.decision === "block" && { decision: "block" }),
      ...(_ !== void 0 && { systemMessage: _ }),
      ...(l !== void 0 && { reason: l }),
      ...(h !== void 0 && { hookSpecificOutput: h }),
    },
    report: n.report,
  };
}
function jT(e) {
  if ("decision" in e && e.decision === "block") return !0;
  if ("continue" in e && e.continue === !1) return !0;
  let o = "hookSpecificOutput" in e ? e.hookSpecificOutput : void 0;
  return (
    o !== void 0 &&
    typeof o === "object" &&
    o !== null &&
    "permissionDecision" in o &&
    (o.permissionDecision === "deny" || o.permissionDecision === "ask")
  );
}
function Zld(e) {
  if (Uoo(e) || ("continue" in e && e.continue === !1)) return !1;
  let o = "hookSpecificOutput" in e ? e.hookSpecificOutput : void 0;
  return (
    o !== void 0 &&
    typeof o === "object" &&
    o !== null &&
    "permissionDecision" in o &&
    o.permissionDecision === "ask"
  );
}
function Uoo(e) {
  if ("decision" in e && e.decision === "block") return !0;
  let o = "hookSpecificOutput" in e ? e.hookSpecificOutput : void 0;
  return (
    o !== void 0 &&
    typeof o === "object" &&
    o !== null &&
    "permissionDecision" in o &&
    o.permissionDecision === "deny"
  );
}
var _e = new W(() => new Set());
function n7s(e, o) {
  for (let t of o) g().add(go(e, t));
}
function E5r(e) {
  if (!e.startsWith("mcp__")) return !1;
  for (let o of g()) if (e === o || fat(e, { name: o })) return !0;
  return !1;
}
function edd() {
  return g().size > 0;
}
function tdd() {
  for (let e of g()) if (Vqo({ name: e })) return !0;
  return !1;
}
function g() {
  return _e.of(F().host);
}
var he = [],
  T5r = [
    ...he,
    "python",
    "python3",
    "python2",
    "node",
    "deno",
    "tsx",
    "ruby",
    "perl",
    "php",
    "lua",
    "npx",
    "bunx",
    "pnpx",
    "npm run",
    "yarn run",
    "pnpm run",
    "bun run",
    "npm exec",
    "npm x",
    "pnpm exec",
    "pnpm dlx",
    "yarn exec",
    "yarn dlx",
    "bun exec",
    "bun x",
    "bash",
    "sh",
    "ssh",
  ],
  A5r = [...T5r, "zsh", "fish", "eval", "exec", "env", "xargs", "sudo"],
  Boo = new Set([
    "sh",
    "bash",
    "zsh",
    "fish",
    "csh",
    "tcsh",
    "ksh",
    "mksh",
    "dash",
    "ash",
    "hush",
    "rbash",
    "rsh",
    "busybox",
    "toybox",
    "wsl",
    "cmd",
    "powershell",
    "pwsh",
    "env",
    "xargs",
    "command",
    "builtin",
    "noglob",
    "nice",
    "stdbuf",
    "nohup",
    "timeout",
    "time",
    "watch",
    "ionice",
    "chrt",
    "setsid",
    "taskset",
    "strace",
    "ltrace",
    "script",
    "flock",
    "unshare",
    "nsenter",
    "sandbox-exec",
    "sudo",
    "doas",
    "pkexec",
    "su",
    "runuser",
  ]),
  o7s = ["curl", "wget", "kubectl", "aws", "gcloud", "gsutil"],
  r7s = [],
  x = new Set([...o7s, ...r7s]),
  M = {
    kubectl: new Set([
      "exec",
      "apply",
      "create",
      "delete",
      "run",
      "cp",
      "port-forward",
      "proxy",
      "patch",
      "edit",
      "replace",
      "attach",
      "debug",
      "scale",
      "rollout",
      "drain",
      "cordon",
      "taint",
    ]),
    ...!1,
  },
  D = [...A5r, ...[]];
var ge = /\s*((?:\\.|'[^']*'|"(?:\\.|[^"\\])*"|[^\s\\'"])+)(?=\s)/gsy,
  N = /^(?:\w+\+?=|-|\/+\w$|\d[\d.]*[smhd]?$|[^a-z0-9]*$)|[^\w .+@%,:~/-]/i,
  Re = /^(?:-\w*c|\/c)$/i,
  Ce = /^\.(?:\\[\w.+@-]*[\w+@-])+(?=[ \t]|:\*$)/;
function C(e) {
  return e
    .replace(/^.*[\\/]/s, "")
    .toLowerCase()
    .replace(/^(.*?[^\d.])?[\d.]*(?:\.exe)?$/s, "$1");
}
function y(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/[ \t]+/g, " ")
    .replace(/\*[ *]*\*/g, "*")
    .replace(/^(?:"[^"*]*"|'[^'*]*'|[^ *='"])+?(?= |:\*$|$)/, (o) => C(o.replace(/['"]/g, "")))
    .replace(/['"]/g, "");
}
function I(e, o) {
  let t = e.replace(/:\*$/, " *"),
    n = /^(?:\\[*\\]|[^*])*/.exec(t)?.[0] ?? "";
  if (n === t) return !1;
  let r = y(n).split(" "),
    a = r.findLastIndex((f) => !/^(?:-|[^a-z0-9:]*$)/.test(f));
  if (o.includes(r.slice(0, a + 1).join(" "))) return !0;
  let d = [...Boo, ...o],
    l = 0;
  for (let [f, h = ""] of n.matchAll(ge)) {
    let _ = h.replace(/['"]/g, "");
    if (Re.test(_)) return !0;
    if (!N.test(_) && !d.includes(C(_))) return !1;
    l += f.length;
  }
  let p = n.slice(l).trim().replace(/['"]/g, ""),
    c = C(p);
  return (
    N.test(p) ||
    /^(?:[/~\\]|[a-z]:)|(?:^|[\\/])\.\.(?:[\\/]|$)/i.test(p) ||
    (c !== "" && d.some((f) => !f.includes(" ") && f.startsWith(c)))
  );
}
function joo(e, o) {
  if (e !== Ee) return !1;
  if (o === void 0 || o === "") return !0;
  return I(o, A5r) || C5r(o, D);
}
function C5r(e, o) {
  let t = y(e);
  if (t === "*") return !0;
  for (let n of o) {
    let r = n.toLowerCase();
    if (t === r) return !0;
    if (t === `${r}:*` || t === `${r} *`) return !0;
    if (t === `${r}*`) return !0;
    if (t.startsWith(`${r} `) && t.endsWith("*")) {
      let a = t.slice(r.length + 1);
      if (x.has(r)) {
        if (/[$`]/.test(a)) return !0;
        let d = M[r];
        if (d === "all") return !0;
        let l = a
            .replace(/[\s:*]+$/, "")
            .split(/\s+/)
            .filter(Boolean),
          p = 0;
        for (; p < l.length; p++) {
          let f = L(l, p);
          if (!f.startsWith("-")) break;
          if (!f.includes("=") && p + 1 < l.length && !L(l, p + 1).startsWith("-")) p++;
        }
        let c = l[p];
        if (c === void 0) {
          if ((r === "curl" || r === "wget") && l.some((f) => f.includes("://"))) continue;
          return !0;
        }
        if (d?.has(c)) return !0;
        continue;
      }
      if (a.startsWith("-")) {
        let d = a.slice(0, -1);
        if (!(/^python[\d.]*$/.test(r) && /^-m\s+\w+\.[\w.]+(\s*:|\s+)$/.test(d))) return !0;
      }
    }
  }
  return !1;
}
function s7s(e, o) {
  if (e !== kt) return !1;
  if (o === void 0 || o === "") return !0;
  let t = y(o),
    n = [
      ...T5r,
      "pwsh",
      "powershell",
      "cmd",
      "wsl",
      "iex",
      "invoke-expression",
      "icm",
      "invoke-command",
      "start-process",
      "saps",
      "start",
      "start-job",
      "sajb",
      "start-threadjob",
      "invoke-wmimethod",
      "iwmi",
      "invoke-cimmethod",
      "icim",
      "wmic",
      "register-objectevent",
      "register-engineevent",
      "register-wmievent",
      "register-scheduledjob",
      "new-pssession",
      "nsn",
      "enter-pssession",
      "etsn",
      "add-type",
      "new-object",
    ],
    r = o.replace(Ce, (a) => a.replaceAll("\\", "/"));
  if (I(r, n)) return !0;
  for (let a of [...n, "get-module", "gmo", "module"]) {
    if (t === a) return !0;
    if (t === `${a}:*`) return !0;
    if (t === `${a}*`) return !0;
    if (t === `${a} *`) return !0;
    if (t.startsWith(`${a} -`) && t.endsWith("*")) return !0;
  }
  return !1;
}
function wFd(e) {
  return Yl(e) === wt;
}
function ye(e) {
  return e === is;
}
class U {
  verdicts = new Map();
  lookup(e) {
    return this.verdicts.get(e);
  }
  remember(e, o) {
    this.verdicts.set(e, o);
  }
  reset() {
    this.verdicts.clear();
  }
}
var v = new U();
function OPe() {
  return nh() || TT() || Dge() || dFa();
}
function mOn(e, o) {
  let t = `${e}\x00${o ?? ""}`,
    n = v.lookup(t);
  if (n !== void 0) return n;
  let r =
    joo(e, o) ||
    s7s(e, o) ||
    wFd(e) ||
    ye(e) ||
    e === import.meta.require("/$bunfs/root/chunk-s3rdc9qw.js").APPIFACT_REPL_TOOL_NAME;
  return (v.remember(t, r), r);
}
function qqo(e, o, t) {
  return e === "command" && !A(o, t) && TT();
}
function A(e, o) {
  return (e === xe || e === st) && /^(\.\/)?!/.test(o ?? "");
}
function ben(e) {
  let o = ba(e);
  return (
    TT() ||
    E5r(o) ||
    Ene(e) ||
    (nx() && e.mcpInfo === void 0 && e.name === fr) ||
    ((nh() || (We() && cGt())) &&
      (o.startsWith(Wm) ||
        (e.name === $n && Yy()) ||
        XQ(e.name) ||
        ((e.name === Wd || e.name === OB) && Q8e()) ||
        mOn(e.name, void 0))) ||
    (Dge() && mOn(e.name, void 0))
  );
}
function xge(e, o) {
  if (nx() && e === fr) return !0;
  if ((e === Ee || e === kt) && OPe()) return !0;
  if (
    hm() &&
    (e.startsWith(Wm) ||
      e === Kn ||
      e === Sc ||
      e === $n ||
      e === Wd ||
      e === OB ||
      Tw("tool").has(e) ||
      XQ(e))
  )
    return !0;
  if (E5r(e)) return !0;
  return mOn(e, o);
}
function R5r(e) {
  if (e === Ee || e === kt) return OPe() ? void 0 : e;
  if (Dx(e) || xge(e, void 0) || Yqo(e) || hOn(e)) return;
  return e === Bt || e === si ? st : e;
}
var Ae = new Set(Array.from(lkd, (e) => go(zd, e)));
function Yqo(e) {
  return Ae.has(e);
}
function hOn(e) {
  return (
    (e === wf || e === Qa) &&
    (s.CLAUDE_CODE_QUIET_GIRAFFE ?? X("bot_protected_tengu_quiet_giraffe", { safe: !0 }))
  );
}
function x5r(e, o) {
  return o !== !0 && kc() && hOn(e);
}
var Xqo = "subscribe_pr_activity",
  Te = "unsubscribe_pr_activity",
  Oe = [Xqo, Te],
  gOn = [td, "github"];
function ndd(e) {
  return Oe.some((o) => e.endsWith(o));
}
function odd() {
  let [e, ...o] = gOn.map((t) => `\`${Mo(t)}\``);
  return `When your tool list has both a ${e} copy and a ${o.join(" or ")} copy, call the ${e} one.`;
}
var Pe = new Set();
function Bva(e) {
  return An(dr(e));
}
function i7s(e) {
  let o = e.remoteBrowserCardAnswers;
  return o !== void 0 && o.list === e.alwaysAllowRules.session ? o.rules : Pe;
}
function Woo(e, o) {
  let t = o.alwaysAllowRules.session;
  if (e.remoteBrowserCardAnswers === void 0 || t === e.alwaysAllowRules.session) return o;
  let n = i7s(e),
    r = new Set((t ?? []).map(Bva)),
    a = new Set([...n].filter((d) => r.has(d)));
  return {
    ...o,
    remoteBrowserCardAnswers: t === void 0 || a.size === 0 ? void 0 : { rules: a, list: t },
  };
}
var ke = "tengu_tingly_grove";
function a7s() {
  return X(ke, { safe: !0 });
}
function yOn(e) {
  return e.filter((o) => {
    let { toolName: t, ruleContent: n } = Nh(o, "allow");
    return A(t, n);
  });
}
var O = {
  allowed_tools: "allows",
  avoid_prompts: "strip",
  mod_own_call: "strip",
  permission_mode: "strip",
  permission_mode_cap: "keep",
  working_directory: "strip",
  disallowed_tools: "keep",
  bash_command_clamp: "keep",
  sandbox_auto_allow_suspended: "keep",
  effort: "keep",
  model: "keep",
  max_thinking_tokens: "keep",
  flag_settings: "keep",
};
function rie(e) {
  if (!e) return e;
  return e.filter((o) => O[o.kind] === "keep");
}
function jva(e, o) {
  return [...(e ?? []).map((t) => (O[t.kind] === "keep" ? t : { ...t, holds: o })), ...Z8e(e)];
}
function Z8e(e) {
  let o = new Set();
  for (let t of e ?? [])
    if (t.kind === "permission_mode" || t.kind === "permission_mode_cap") o.add(t.mode);
  return [...o].map((t) => ({ kind: "permission_mode_cap", mode: t }));
}
function fkt(e) {
  return [
    ...(e ?? []).filter(
      (o) =>
        o.kind === "disallowed_tools" ||
        o.kind === "bash_command_clamp" ||
        o.kind === "sandbox_auto_allow_suspended",
    ),
    ...Z8e(e),
  ];
}
function we(e, o) {
  return e !== o && SS(e, o) !== void 0 && (e === "dontAsk" || SS(o, e) === void 0);
}
function P5r(e) {
  return {
    hookCaller: void 0,
    agentCall: void 0,
    ...(e.hookCaller !== void 0 && { pluginSteered: !0 }),
  };
}
function D3(e, o) {
  let { getAppState: t } = e,
    n;
  return {
    ...e,
    getAppState: () => {
      let r = t(),
        a = r.toolPermissionContext;
      if (a === void 0) return r;
      if (n?.stored !== a) n = { stored: a, viewed: o(a) };
      return n.viewed === a ? r : { ...r, toolPermissionContext: n.viewed };
    },
  };
}
function G(e, o) {
  return a7s() ? D3(e, o) : e;
}
function E4(e) {
  return G(e, Vze);
}
function V(e, o) {
  return o === e ? e : { ...o, permissionLayers: rie(e.permissionLayers), ...P5r(e) };
}
function Wva(e) {
  return V(e, E4(e));
}
function Gva(e) {
  let o = V(e, G(e, nFe));
  return o === e ? D3(e, (t) => ({ ...t, startedUnderGuard: !0 })) : o;
}
function e9e(e) {
  let { getAppState: o, saveForkParams: t } = e;
  return {
    ...D3(e, nFe),
    saveForkParams: t
      ? (n) => t({ ...n, toolUseContext: { ...n.toolUseContext, getAppState: o } })
      : void 0,
  };
}
function pkt(e) {
  return {
    ...E4(e),
    abortController: xo(),
    toolUseId: void 0,
    permissionPhase: void 0,
    autoModeClassified: void 0,
    ...(pe() && { autoModeDenialLimitRun: void 0, autoModeScriptCheckDeferred: void 0 }),
    permissionLayers: rie(e.permissionLayers),
    ...P5r(e),
  };
}
function zva(e) {
  return e.getAppState?.().mcp?.suppressedClaudeAiConnectors ?? [];
}
function Lb(e) {
  let o = Y(e);
  return o.mode !== "bypassPermissions" && !ex(o.mode, o.isBypassPermissionsModeAvailable);
}
function fD(e) {
  if (Y(e).mode !== "plan") return !1;
  return fS(e);
}
function _On(e) {
  return e.getAppState();
}
function fS(e) {
  return !Lb(e) || Y(e).shouldAvoidPermissionPrompts === !0;
}
function be(e) {
  return e === $n || e.startsWith(`${$n}(`) || e.startsWith(IB);
}
function Le(e) {
  let o = be,
    t = !1,
    n = {},
    r = {};
  for (let [a, d] of Object.entries(e.strippedDangerousRules ?? {}))
    if (d !== void 0) r[a] = [...d];
  for (let [a, d] of Object.entries(e.alwaysAllowRules)) {
    if (d === void 0) continue;
    let l = d.filter((p) => !o(p));
    if (l.length !== d.length) {
      t = !0;
      for (let p of d)
        if (o(p)) {
          let c = (r[a] ??= []);
          if (!c.includes(p)) c.push(p);
        }
    }
    n[a] = l;
  }
  if (!t) return e;
  return Woo(e, { ...e, alwaysAllowRules: n, strippedDangerousRules: r });
}
var Me = "bot_protected_tengu_lively_comet",
  H = new Set([
    ...irn.filter((e) => e !== FQr).map((e) => go(td, e)),
    ...gOn.map((e) => go(e, Xqo)),
  ]);
function j(e) {
  for (let o of ["mcpMount", "cliArg", "mcpServerPolicy"]) {
    let t = e.alwaysAllowRules[o];
    if ((o === "mcpMount" || lu()) && t?.some((n) => H.has(n)) && X(Me, { safe: !0 }))
      e = { ...e, alwaysAllowRules: { ...e.alwaysAllowRules, [o]: t.filter((n) => !H.has(n)) } };
  }
  return e;
}
var De = "bot_protected_tengu_valiant_marble";
function Goo(e) {
  return e.pollEventDeliveryGuard === !0 || e.startedUnderGuard === !0;
}
function Jqo() {
  let e = X(De, { safe: !0 });
  return (o) => e && Goo(o);
}
function zoo(e) {
  if (e().toolPermissionContext?.pollEventDeliveryGuard !== !0) return e;
  return D3({ getAppState: e }, (t) => {
    let n = j(t);
    return Goo(n) ? n : { ...n, startedUnderGuard: !0 };
  }).getAppState;
}
function r7(e) {
  return e.getAppState().toolPermissionContext;
}
function l7s(e) {
  return {
    ...e,
    permissionLayers: e.permissionLayers?.filter((o) => o.kind !== "bash_command_clamp"),
    getAppState: () => ({
      ...e.getAppState(),
      toolPermissionContext: { ...r7(e), bashCommandClamps: [] },
    }),
  };
}
function AQ(e) {
  try {
    return (
      e.session?.userPresence?.nobodyIsHere() === !0 &&
      e.getAppState().toolPermissionContext.mode === "auto" &&
      ah(lmd) === "on"
    );
  } catch (o) {
    return (i(o), !1);
  }
}
function Kva(e) {
  return {
    ...e,
    getAppState: () => ({
      ...e.getAppState(),
      toolPermissionContext: { ...r7(e), blockReadsOutsideWorkingDirectories: void 0 },
    }),
  };
}
function Y(e, o = !1) {
  let t = e.getAppState().toolPermissionContext;
  if (!o && AQ(e)) t = { ...t, shouldAvoidPermissionPrompts: !0, denyInsteadOfPrompting: !0 };
  let n = t !== void 0 && t.pollEventDeliveryGuard === !0;
  if (n) (t = Le(t)), (t = j(t));
  let r = (l) => l.holds?.() ?? !0,
    a = e.permissionLayers?.filter((l) => l.kind === "allowed_tools" || r(l));
  if (!a) return q(e, t);
  let d = a.findLast((l) => l.kind === "working_directory");
  for (let l of a)
    switch (l.kind) {
      case "allowed_tools":
        t = lTa(t, !n && r(l) ? [...l.allowedTools] : yOn(l.allowedTools));
        break;
      case "disallowed_tools":
        t = dTa(t, [...l.disallowedTools]);
        break;
      case "bash_command_clamp":
        t = { ...t, bashCommandClamps: [...(t.bashCommandClamps ?? []), l.rules] };
        break;
      case "avoid_prompts":
        if (!nP(t)) t = { ...t, shouldAvoidPermissionPrompts: !0, avoidsPromptsByNature: !0 };
        break;
      case "sandbox_auto_allow_suspended":
        if (!t.sandboxAutoAllowSuspended) t = { ...t, sandboxAutoAllowSuspended: !0 };
        break;
      case "permission_mode": {
        if (l.mode === "bypassPermissions" && (HR() || !t.isBypassPermissionsModeAvailable)) break;
        t = { ...t, mode: l.mode, planEnteredBy: void 0 };
        break;
      }
      case "working_directory":
        if (l === d && !t.additionalWorkingDirectories.has(l.directory))
          t = {
            ...t,
            additionalWorkingDirectories: new Map([
              ...t.additionalWorkingDirectories,
              [l.directory, { path: l.directory, source: "session" }],
            ]),
          };
        break;
      case "permission_mode_cap":
        break;
      case "mod_own_call":
      case "effort":
      case "model":
      case "max_thinking_tokens":
      case "flag_settings":
        break;
    }
  for (let l of a)
    if (l.kind === "permission_mode_cap")
      t = {
        ...t,
        ...(we(l.mode, t.mode) && { mode: l.mode }),
        ...(l.mode !== "bypassPermissions" && { isBypassPermissionsModeAvailable: !1 }),
      };
  return q(e, s7(e) ? ken(t) : t);
}
function s7(e) {
  return (
    e.agentId === void 0 &&
    e.forRemoteExecution !== !0 &&
    e.forPromptShellCommand === void 0 &&
    e.permissionLayers?.some((o) => o.kind === "mod_own_call") === !0
  );
}
function CB(e) {
  return (
    s7(e) ||
    (e.allowGivenBy?.approver === "hook" && e.allowGivenBy.toolUseId === e.agentCall?.toolUseId)
  );
}
var Ne = [
    "userSettings",
    "projectSettings",
    "localSettings",
    "flagSettings",
    "policySettings",
    "cliArg",
    "session",
    "mcpServerPolicy",
  ],
  B = new WeakMap();
function ken(e) {
  let o = e.alwaysDenyRules,
    t = B.get(o) ?? hn(o, Ne);
  return (B.set(o, t), { ...e, alwaysDenyRules: t });
}
function dy(e) {
  return e.permissionLayers?.some((o) => o.kind === "mod_own_call") === !0
    ? { ...e, permissionLayers: e.permissionLayers.filter((o) => o.kind !== "mod_own_call") }
    : e;
}
var T = new WeakMap();
function Koo(e, o) {
  let t = Y(dy(e)),
    n = typeof o === "object",
    r = n ? o.typedUnder : t.alwaysDenyRules,
    a = T.get(r) ?? [Wke(r, "asTheModelIsChecked"), Wke(r), Wke(r, "asADirectCall")];
  for (let c of [r, ...a]) T.set(c, a);
  let d = a[o === "asADirectCall" ? 2 : 0],
    l = { ...t, alwaysDenyRules: d, alwaysAskRules: {} },
    p = (c) => ({
      ...e,
      rewriteProbe: void 0,
      permissionLayers: e.permissionLayers?.filter((f) => f.kind === "model"),
      getAppState: () => ({ ...e.getAppState(), toolPermissionContext: c }),
    });
  return {
    asItStands: p(l),
    withNoAllow: p({
      ...Voo("default", l),
      alwaysDenyRules: a[n ? 0 : 1],
      alwaysAllowRules: {},
      sandboxAutoAllowSuspended: !0,
    }),
  };
}
function Qqo(e) {
  let o = Y(e).alwaysDenyRules;
  return T.get(o)?.includes(o) === !0;
}
function Vva(e) {
  return {
    ...e,
    permissionLayers: e.permissionLayers?.filter((o) => O[o.kind] !== "allows"),
    getAppState: () => ({
      ...e.getAppState(),
      toolPermissionContext: {
        ...r7(e),
        alwaysAllowRules: {},
        additionalWorkingDirectories: new Map(
          Array.from(r7(e).additionalWorkingDirectories, ([o, t]) => [
            o,
            !n_() || Len(t.path) || Len(t.path, Kx()) ? t : { ...t, source: "projectSettings" },
          ]),
        ),
        sandboxAutoAllowSuspended: !0,
      },
    }),
  };
}
function q(e, o) {
  return Ie(e, Ue(e, ve(e, o === void 0 ? o : fWt(o))));
}
function ve(e, o) {
  if (
    o === void 0 ||
    o.mode !== "auto" ||
    e.forPromptShellCommand === !0 ||
    e.forRemoteExecution === !0
  )
    return o;
  let t = P(e.permissionModeAtRequest);
  return t === void 0 ? o : Voo(t, o);
}
function Ie(e, o) {
  if (e.forPromptShellCommand !== !0 || o === void 0) return o;
  return o.mode === "auto" ? Voo("default", o) : o;
}
function Voo(e, o) {
  return { ...o, mode: e, modeBeforeRewrite: o.modeBeforeRewrite ?? o.mode };
}
function Ue(e, o) {
  if (e.forRemoteExecution !== !0 || o === void 0) return o;
  let {
    blockReadsOutsideWorkingDirectories: t,
    blockFileToolReadsOutsideWorkingDirectories: n,
    blockWritesOutsideWorkingDirectories: r,
    ...a
  } = o;
  return o.mode === "acceptEdits" || o.mode === "bypassPermissions" ? Voo("default", a) : a;
}
function GI(e) {
  let o;
  if (!e) return o;
  for (let t of e) if (t.kind === "effort") o = t.effort;
  return o;
}
function Zqo(e) {
  let o = e.loopModel;
  return ru(Cen(e.getAppState?.() ?? {}, o, e.pickedEffortModel), o, IPe(e));
}
function xL(e) {
  return GI(e.permissionLayers) ?? Zqo(e);
}
function qoo(e, { model: o = e.loopModel, turnEffort: t = GI(e.permissionLayers) } = {}) {
  return ub(o, xL(e), { turnEffort: t, carriedEffort: IPe(e)(U4(o)) ?? null });
}
function jN(e, o) {
  return lT(o?.model ?? e.loopModel) ? oH(qoo(e, o) ?? "high") : void 0;
}
function qva(e) {
  let { sessionEffort: o } = Cen(e.getAppState(), e.loopModel, e.pickedEffortModel);
  return GI(e.permissionLayers) ?? (o?.kind === "level" ? o.value : void 0);
}
function zke(e) {
  return e.permissionLayers?.findLast((o) => o.kind === "model")?.mainLoopModel ?? e.loopModel;
}
function ven(e) {
  return [e.modelFacts.model, zke(e)];
}
function d7s(e) {
  return KUt({
    permissionMode: Y(e).mode,
    setting: e.options.getPlanModeSetting?.(),
    mainLoopModel: e.loopModel,
  }).model;
}
function Tne(e) {
  return e.pickedEffortModel ?? d7s(e);
}
function e4o(e, o, t) {
  return k$t(o, t) ? void 0 : ub(o, lEa(e.getAppState(), o), { carriedEffort: null });
}
function t4o(e, o) {
  return k$t(o, e.loopModel)
    ? { effortValue: xL(e), turnEffort: GI(e.permissionLayers), heldEffortFor: IPe(e) }
    : { effortValue: lEa(e.getAppState(), o), turnEffort: void 0, heldEffortFor: Pge };
}
function IPe(e) {
  return e.sessionFallback !== void 0 && Fne(e.agentContext)
    ? e.sessionFallback.heldEffortFor
    : Pge;
}
function n4o(e) {
  return xL(e) === void 0 ? Zqo({ ...e, sessionFallback: void 0 }) : void 0;
}
function Kke(e) {
  return e.getAppState().sessionEffort;
}
function Yva(e) {
  return (
    e.permissionLayers?.findLast((o) => o.kind === "model")?.mainLoopModel ??
    e.options.mainLoopModel
  );
}
function t9e(e) {
  let o = e.options.thinkingConfig;
  for (let t of e.permissionLayers ?? [])
    if (t.kind === "max_thinking_tokens") o = K(t.maxThinkingTokens);
  return o;
}
function Xva(e) {
  return e.getAppState().thinkingEnabled === !1;
}
function K(e) {
  return e === 0 ? { type: "disabled" } : { type: "enabled", budgetTokens: e };
}
function iat(e) {
  return e.getAppState().ultracode === !0;
}
function Een(e, o) {
  let t = e.modeWhereGuardDidNotStart?.(o);
  return t ? $ce(e, [{ kind: "permission_mode_cap", mode: t }]) : e;
}
function $ce(e, o) {
  if (o.length === 0) return e;
  let t = e.permissionLayers ? [...e.permissionLayers, ...o] : [...o],
    n;
  for (let d of o.toReversed())
    if (d.kind === "model") {
      n = d.mainLoopModel;
      break;
    }
  let r;
  for (let d of o.toReversed())
    if (d.kind === "max_thinking_tokens") {
      r = K(d.maxThinkingTokens);
      break;
    }
  return {
    ...e,
    permissionLayers: t,
    ...((n !== void 0 || r !== void 0) && {
      options: {
        ...e.options,
        ...(n !== void 0 && { mainLoopModel: n }),
        ...(r !== void 0 && { thinkingConfig: r }),
      },
    }),
  };
}
export {
  ah,
  TQ,
  g$t,
  Wke,
  Kqo,
  Lld,
  b5r,
  Q8e,
  Sc,
  Hld,
  ukt,
  _en,
  Ene,
  Nld,
  Fld,
  qO,
  Jo,
  $ld,
  k5r,
  Uld,
  Sen,
  Bld,
  Hva,
  v5r,
  jld,
  Wld,
  Nva,
  Gld,
  zld,
  Kld,
  Vld,
  qld,
  Yld,
  Xld,
  Jld,
  Qld,
  wen,
  Fva,
  e7s,
  Vqo,
  t7s,
  $va,
  Uva,
  Gke,
  jT,
  Zld,
  Uoo,
  n7s,
  E5r,
  edd,
  tdd,
  T5r,
  A5r,
  Boo,
  o7s,
  r7s,
  joo,
  C5r,
  s7s,
  wFd,
  OPe,
  mOn,
  qqo,
  ben,
  xge,
  R5r,
  Yqo,
  hOn,
  x5r,
  Xqo,
  gOn,
  ndd,
  odd,
  Bva,
  i7s,
  Woo,
  a7s,
  yOn,
  rie,
  jva,
  Z8e,
  fkt,
  P5r,
  D3,
  E4,
  Wva,
  Gva,
  e9e,
  pkt,
  zva,
  Lb,
  fD,
  _On,
  fS,
  Goo,
  Jqo,
  zoo,
  r7,
  l7s,
  AQ,
  Kva,
  Y,
  s7,
  CB,
  ken,
  dy,
  Koo,
  Qqo,
  Vva,
  Voo,
  GI,
  Zqo,
  xL,
  qoo,
  jN,
  qva,
  zke,
  ven,
  d7s,
  Tne,
  e4o,
  t4o,
  IPe,
  n4o,
  Kke,
  Yva,
  t9e,
  Xva,
  iat,
  Een,
  $ce,
};
