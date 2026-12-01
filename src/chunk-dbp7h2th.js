// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lMe } from "/$bunfs/root/chunk-7q9m1w1j.js";
import { rm } from "/$bunfs/root/chunk-g9vxew3r.js";
var u = Math.random;
function dfe(e) {
  return e[Math.floor(u() * e.length)];
}
function aTe(e, o) {
  let s = Math.trunc(o),
    r = [];
  for (let n = 0; s >= 1 && n < e.length; n += s) r.push(e.slice(n, n + s));
  return r;
}
function jl(e, o) {
  let s = [],
    r = [];
  for (let n of e) (o(n) ? s : r).push(n);
  return [s, r];
}
function JIe(e, o = String) {
  let s = {};
  for (let r of e) {
    let n = o(r);
    lMe(s, n, Object.hasOwn(s, n) ? s[n] + 1 : 1);
  }
  return s;
}
function Bi(e, o) {
  return rm(e, typeof o === "function" ? o : (s) => s[o]);
}
function oJe(e, o, s) {
  let r = new Set(o.map((n) => s(n)));
  return e.filter((n) => !r.has(s(n)));
}
function Uz(e, ...o) {
  return e
    .map((s) => ({ item: s, keys: o.map((r) => r(s)) }))
    .sort((s, r) => {
      for (let n = 0; n < o.length; n++) {
        let i = s.keys[n],
          a = r.keys[n];
        if (Number.isNaN(i)) return Number.isNaN(a) ? 0 : 1;
        if (i !== a) return i > a ? 1 : -1;
      }
      return 0;
    })
    .map(({ item: s }) => s);
}
function QZo(e, o) {
  let s = 0,
    r = e.length;
  while (s < r) {
    let n = (s + r) >>> 1;
    if (e[n] < o) s = n + 1;
    else r = n;
  }
  return s;
}
var mF = ["acceptEdits", "auto", "bypassPermissions", "default", "dontAsk", "plan"],
  epo = ["acceptEdits", "plan", "default", "auto"],
  c = [...mF],
  sA = c,
  vV = "manual";
function TE(e) {
  return e === "manual" ? "default" : e;
}
function wS(e) {
  let o = TE(e);
  return c.find((s) => s === o);
}
var rJe = `Cannot set permission mode: must be one of ${mF.join(", ")}`,
  tpo = 32,
  ZZo = /^[A-Za-z0-9_-]{1,64}$/,
  UGa = [
    "tool_host_denied",
    "tool_host_refused",
    "tool_host_no_verdict",
    "tool_host_invalid",
    "file_not_read",
    "file_modified_since_read",
    "edit_string_not_found",
    "edit_file_not_found",
    "card_directory_hook",
    "card_directory_old_build",
    "tool_host_other",
  ],
  OAt = {
    dangerousRemoval: {
      bypassImmune: !0,
      waivableInBypass: !0,
      classifierRouted: !0,
      autoModeDeny: !0,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    backgroundOperator: {
      bypassImmune: !1,
      waivableInBypass: !1,
      classifierRouted: !0,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    suspiciousWindowsPath: {
      bypassImmune: !1,
      waivableInBypass: !1,
      classifierRouted: !0,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    isolatePeerMachines: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    restrictedMode: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    outsideReadsBlocked: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    claudeSettingsFile: {
      bypassImmune: !1,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !0,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    internalHardDeny: {
      bypassImmune: !1,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !0,
    },
    connectorFileSend: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    claudeChatsRead: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !1,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    unfinishedCheck: {
      bypassImmune: !0,
      waivableInBypass: !1,
      classifierRouted: !1,
      autoModeDeny: !1,
      hostPersonOnly: !0,
      localProjectionOnly: !1,
      servedUnplaceable: !1,
    },
    ...{},
    ...{},
    ...{},
  };
function GY(e) {
  return t(e).some((o) => OAt[o]?.bypassImmune === !0);
}
function brs(e) {
  return t(e).some((o) => {
    let s = OAt[o];
    return s?.bypassImmune === !0 && !s.waivableInBypass;
  });
}
function eer(e) {
  return t(e).some((o) => OAt[o]?.servedUnplaceable === !0);
}
function t(e) {
  return [...(e.circuitBreaker !== void 0 ? [e.circuitBreaker] : []), ...(e.also ?? [])];
}
function DW(e) {
  return e.circuitBreaker !== void 0 && OAt[e.circuitBreaker]?.classifierRouted === !0;
}
function p(e) {
  return (e.also ?? []).some((o) => {
    let s = OAt[o];
    return s?.bypassImmune === !0 && !s.classifierRouted;
  });
}
function krs(e, o) {
  return !e.classifierApprovable && !(DW(e) && !p(e) && o);
}
var BGa =
  "Path contains suspicious Windows-specific patterns (alternate data streams, short names, long path prefixes, or three or more consecutive dots) that require manual verification";
function cfe(e) {
  return e.circuitBreaker !== void 0 && OAt[e.circuitBreaker]?.autoModeDeny === !0;
}
function zY(e) {
  return t(e).some((o) => OAt[o]?.hostPersonOnly === !0);
}
function jGa(e) {
  return t(e).some((o) => OAt[o]?.localProjectionOnly === !0);
}
function WGa(e) {
  return e.decideLocation === "pre-ask";
}
function UWt(e, o) {
  return e.behavior !== "allow" && e !== o && !QIe(e);
}
function QIe(e) {
  return e.behavior === "deny" && e.invalidInput === !0;
}
var mFn = [
  "rule",
  "mode",
  "subcommandResults",
  "permissionPromptTool",
  "hook",
  "asyncAgent",
  "sandboxOverride",
  "workingDir",
  "safetyCheck",
  "classifier",
  "other",
];
var GGa = ["browser", "mcp_skill"],
  pUe = "Auto-allowed with sandbox (autoAllowBashIfSandboxed enabled)",
  $Ve = "Read-only command is allowed",
  ter = "Command is read-only and safe to execute",
  ner = "All pipeline commands are individually allowed, some only by the read-only allowlist",
  oer = "Auto mode held this command for the server-side classifier to review",
  vrs = "Auto mode reviews this action before it runs in the cloud environment",
  rer = "Path is outside allowed working directories",
  ser = "--restricted: path outside the working directory",
  P6 =
    "Reads outside the working directories are blocked (permissions.blockReadsOutsideWorkingDirectories). Add the directory with /add-dir, or remove that setting.",
  ZIe =
    "Reads outside the working directories are blocked (permissions.blockFileToolReadsOutsideWorkingDirectories).",
  hFn =
    "Writes outside the working directories are blocked (permissions.blockWritesOutsideWorkingDirectories). Add the directory with /add-dir, or remove that setting.",
  gFn =
    "Writes to Claude Code settings files are blocked while permissions.blockWritesOutsideWorkingDirectories is on, because a settings file can lift that block. While a managed settings folder cannot be resolved, any .json file counts as one.",
  Ers = "permission check needs a working directory; the session has none",
  aan = "permission check needs a config or temp path; the session has none",
  npo = new Map([
    ["python", new Set(["-c"])],
    ["node", new Set(["-e", "--eval", "-p", "--print"])],
    ["nodejs", new Set(["-e", "--eval", "-p", "--print"])],
    ["bun", new Set(["-e", "--eval", "-p", "--print"])],
    ["perl", new Set(["-e", "-E"])],
    ["ruby", new Set(["-e"])],
    ["php", new Set(["-r"])],
    ["bash", new Set(["-c"])],
    ["sh", new Set(["-c"])],
    ["zsh", new Set(["-c"])],
    ["dash", new Set(["-c"])],
    ["ksh", new Set(["-c"])],
    ["lua", new Set(["-e"])],
    ["luajit", new Set(["-e"])],
    ["tsx", new Set(["-e", "--eval", "-p", "--print"])],
    ["deno", new Set(["eval"])],
    ["Rscript", new Set(["-e"])],
    ["julia", new Set(["-e", "-E"])],
    ["osascript", new Set(["-e"])],
  ]);
function u0(e) {
  return e?.type === "safetyCheck" && e.circuitBreaker === "outsideReadsBlocked";
}
function BWt(e, o) {
  return e?.type === "sandboxOverride" && o.blockReadsOutsideWorkingDirectories === !0;
}
function Zw(e) {
  return (
    e.blockReadsOutsideWorkingDirectories === !0 ||
    e.blockFileToolReadsOutsideWorkingDirectories === !0
  );
}
function IAt(e) {
  return [
    e.blockReadsOutsideWorkingDirectories === !0 &&
      "permissions.blockReadsOutsideWorkingDirectories",
    e.blockFileToolReadsOutsideWorkingDirectories === !0 &&
      "permissions.blockFileToolReadsOutsideWorkingDirectories",
  ]
    .filter(Boolean)
    .join(" and ");
}
function fR(e) {
  let o = `${e} names a path that is computed at run time, which cannot be checked against the read block (permissions.blockReadsOutsideWorkingDirectories)`;
  return {
    behavior: "ask",
    message: o,
    decisionReason: {
      type: "safetyCheck",
      reason: o,
      classifierApprovable: !1,
      circuitBreaker: "outsideReadsBlocked",
    },
  };
}
function ufe(e) {
  let o = `${e.replace(/\.$/, "")}; under the read block (permissions.blockReadsOutsideWorkingDirectories) a command the shell parser cannot analyze asks the person`;
  return {
    behavior: "ask",
    message: o,
    decisionReason: {
      type: "safetyCheck",
      reason: o,
      classifierApprovable: !1,
      circuitBreaker: "outsideReadsBlocked",
    },
    suggestions: [],
  };
}
function ier() {
  return {
    behavior: "ask",
    message:
      "This sed script is not on the allowlist and can read or write any file, which cannot be checked against the read block (permissions.blockReadsOutsideWorkingDirectories)",
    decisionReason: {
      type: "safetyCheck",
      reason:
        "This sed script is not on the allowlist and can read or write any file, which cannot be checked against the read block (permissions.blockReadsOutsideWorkingDirectories)",
      classifierApprovable: !1,
      circuitBreaker: "outsideReadsBlocked",
    },
  };
}
var lan = "bashCommandClamp: no clamp rule matches this command",
  aer = "bashCommandClamp fail-closed: permission check crashed",
  mUe = "Classifier unavailable",
  Trs = "Auto mode unavailable \u2014 stopped after repeated responses with no safety verdict",
  ffe = "classifier_switched_off";
var zGa = "Auto mode could not evaluate this action and is blocking it for safety",
  eMe =
    "Auto mode classifier transcript exceeded context window \u2014 falling back to manual approval (try /compact to reduce conversation size)",
  ler =
    "The conversation is too long for auto mode's check, so this needs your approval. Run /compact to shorten the conversation.",
  oui =
    "A call in this response changed (or may have changed) after auto mode reviewed it, so auto mode could not check what would run",
  Ars =
    "Auto mode classifier transcript exceeded context window; will try to compact the conversation before the next request",
  der =
    "The server-side auto mode classifier judged this action dangerous (it gave no explanation)",
  m = new Set([mUe, Trs, eMe, Ars]);
function KGa(e) {
  return m.has(e) ? `Blocked: ${e}` : e;
}
function yFn(e) {
  if (e.reason === mUe || e.reason === Trs) return "unavailable";
  return e.noVerdict ? "no_verdict" : "block";
}
var _Fn = "Memory is paused for this session; only the user can turn it back on.",
  Crs = "memory access blocked by /pause-memory",
  y = [
    "auto_mode_no_check_in_session",
    "auto_mode_stop_no_check_in_session",
    "auto_mode_stop_no_result_for_calls",
    "auto_mode_stop_no_verdict",
  ],
  opo = ["workflow_first_run"],
  Rrs = ["classifier_transcript_too_long", "outside_reads_blocked", "memory_paused", ...y, ...opo];
function dan(e) {
  return e?.type === "subcommandResults" ? (e.typeOnWire ?? e.type) : e?.type;
}
function UVe(e) {
  switch (e?.type) {
    case "classifier":
      return e.noVerdict === !0 && (e.reason === eMe || e.reason === Ars)
        ? "classifier_transcript_too_long"
        : e.hostCode;
    case "hook":
      return e.hostCode;
    case "other":
    case "safetyCheck":
      switch (e.reason) {
        case eMe:
          return "classifier_transcript_too_long";
        case P6:
          return "outside_reads_blocked";
        case _Fn:
        case Crs:
          return "memory_paused";
        default:
          return;
      }
    case "subcommandResults": {
      let o;
      for (let s of e.reasons.values()) {
        let r = UVe(s.decisionReason);
        if (r === "outside_reads_blocked") return r;
        o ??= r;
      }
      return o;
    }
    default:
      return;
  }
}
var d = {
  root: !0,
  home: !0,
  other_critical_path: !0,
  backslash_only: !0,
  variable_path: !0,
  var_root_child: !0,
  placeholder_root_child: !0,
  tmp: !1,
  working_directory: !1,
  mounted_drive_path: !1,
  variable_path_set_in_command: !1,
  derived_var: !1,
  emptyExpansion: !1,
  wholeSubstitution: !1,
  relative_glob_after_cd: !1,
  multi_level_glob: !1,
  unresolvable_target: !1,
  windows_unplaceable_path: !1,
  tooManySubstitutions: !1,
  nestedSpansOverrun: !1,
  unparsed_line: !1,
  inline_shell_unchecked: !1,
};
function _(e) {
  return Object.hasOwn(d, e);
}
function R(e) {
  return _(e) && d[e] ? "wide_removal" : void 0;
}
function cer(e) {
  let o = UVe(e);
  if (o !== void 0) return o;
  switch (e?.type) {
    case "safetyCheck":
      return e.removalRule && R(e.removalRule);
    case "subcommandResults":
      return [...e.reasons.values()].map((s) => cer(s.decisionReason)).find((s) => s !== void 0);
    default:
      return;
  }
}
var rui = "ask rule on hook-rewritten input",
  uer = { type: "asyncAgent", reason: rui },
  sui = {
    type: "asyncAgent",
    reason: "tool requires user interaction; no prompt available in headless mode",
  },
  fer = "no approval surface in this session; permission request denied automatically",
  VGa = { type: "asyncAgent", reason: fer };
function nP(e) {
  return (
    e.shouldAvoidPermissionPrompts === !0 &&
    (e.denyInsteadOfPrompting !== !0 || e.avoidsPromptsByNature === !0)
  );
}
var f =
    "nobody can be asked in this headless run; a call that needs a person's approval was denied automatically",
  qGa = { type: "asyncAgent", reason: f };
function rpo(e) {
  return {
    ...(e.decisionReason !== void 0 && { decisionReason: e.decisionReason }),
    ...(e.matchedAskRule !== void 0 && { matchedAskRule: e.matchedAskRule }),
  };
}
function sJe(e) {
  return e.askRequiresUserInteraction === !0;
}
var YGa = {
    type: "other",
    reason: "MCP tool requires user interaction; not supported via --permission-prompt-tool",
  },
  XGa = {
    type: "other",
    reason:
      "This MCP server's name starts like a claude.ai connector's, so --permission-prompt-tool cannot approve its tools. To use them here, the server needs another name.",
  },
  JGa = {
    type: "other",
    reason:
      "--permission-prompt-tool cannot approve this MCP tool, because another tool of its server gets the same name in Claude Code. To use it here, the server must rename one of them.",
  },
  QGa = {
    type: "other",
    reason:
      "Another MCP server already holds this server's name, its name reads as another server's, or the name could not be saved, so --permission-prompt-tool cannot approve its tools. To use them here, reconnect the server. If this message returns, give the server another name.",
  },
  can = "tool permission stream closed before response received",
  jWt = "canUseTool returned a schema-invalid permission result",
  BVe = "tool permission request failed",
  SFn = "tool permission request aborted",
  iui = "tool permission request not shown",
  per = "tool permission request held back for a queued message",
  ZGa = [
    "answerInputTooLarge",
    "answerChangedCall",
    "answerRuleNotInForce",
    "approvalNotReusable",
    "approvalChangedInput",
    "approvalChangedFiles",
    "filesNotAttached",
    "shellNotInApprovedDirectory",
    "pageAddressUncheckable",
    "refusalStreakStop",
    "personalHooksProblem",
    "reservedInputKey",
    "toolRemovedByPlugin",
    "toolHostCheck",
    "connectorFileCheck",
  ],
  xrs = "Cancelled at the classifier billing notice",
  Prs = "Stopped at the offer to leave auto mode",
  eza = { type: "other", reason: can },
  uan = { type: "other", reason: jWt },
  aui = "permission prompt tool no longer connected",
  tza = { type: "other", reason: aui },
  lui = "permission prompt tool is on server remote-browser under its mode floor",
  nza = { type: "other", reason: lui },
  spo = { type: "other", reason: BVe },
  iJe = { type: "other", reason: SFn },
  oza = { type: "other", reason: iui },
  rza = { type: "other", reason: per };
export {
  dfe,
  aTe,
  jl,
  JIe,
  Bi,
  oJe,
  Uz,
  QZo,
  mF,
  epo,
  sA,
  vV,
  TE,
  wS,
  rJe,
  tpo,
  ZZo,
  UGa,
  OAt,
  GY,
  brs,
  eer,
  DW,
  krs,
  BGa,
  cfe,
  zY,
  jGa,
  WGa,
  UWt,
  QIe,
  mFn,
  GGa,
  pUe,
  $Ve,
  ter,
  ner,
  oer,
  vrs,
  rer,
  ser,
  P6,
  ZIe,
  hFn,
  gFn,
  Ers,
  aan,
  npo,
  u0,
  BWt,
  Zw,
  IAt,
  fR,
  ufe,
  ier,
  lan,
  aer,
  mUe,
  Trs,
  ffe,
  zGa,
  eMe,
  ler,
  oui,
  Ars,
  der,
  KGa,
  yFn,
  _Fn,
  Crs,
  opo,
  Rrs,
  dan,
  UVe,
  cer,
  rui,
  uer,
  sui,
  fer,
  VGa,
  nP,
  qGa,
  rpo,
  sJe,
  YGa,
  XGa,
  JGa,
  QGa,
  can,
  jWt,
  BVe,
  SFn,
  iui,
  per,
  ZGa,
  xrs,
  Prs,
  eza,
  uan,
  aui,
  tza,
  lui,
  nza,
  spo,
  iJe,
  oza,
  rza,
};
