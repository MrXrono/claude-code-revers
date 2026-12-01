// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yl, san, lfe, iTe, WY } from "/$bunfs/root/chunk-hh04f5zh.js";
import { Qts } from "/$bunfs/root/chunk-1mz2b839.js";
import { gke, sqr } from "/$bunfs/root/chunk-zpb0rbm9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { YUt, EMn } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tn } from "/$bunfs/root/chunk-n8pccja5.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { Zts } from "/$bunfs/root/chunk-4kn6frdf.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var l = { ArtifactComments: "Artifact", ArtifactData: "Artifact", ArtifactCheck: "Artifact" },
  m = {
    Artifact: {
      comments: "ArtifactComments",
      reply: "ArtifactComments",
      resolve: "ArtifactComments",
      watch: "ArtifactComments",
      unwatch: "ArtifactComments",
      status: "ArtifactComments",
      resume_replies: "ArtifactComments",
      read_db: "ArtifactData",
      write_db: "ArtifactData",
      verify: "ArtifactCheck",
      preview: "ArtifactCheck",
    },
  };
function j3s(e) {
  return Object.hasOwn(l, e) ? l[e] : void 0;
}
function g(e, n) {
  if (!Object.hasOwn(m, e)) return;
  let r = it(n, "action"),
    i = m[e];
  return typeof r === "string" && Object.hasOwn(i, r) ? i[r] : void 0;
}
function W3s(e) {
  return typeof e === "object" &&
    e !== null &&
    "command" in e &&
    typeof e.command === "string" &&
    e.command !== ""
    ? e.command
    : void 0;
}
function aod(e) {
  let n = W3s(e);
  if (n === void 0) return;
  return typeof e === "object" &&
    e !== null &&
    "description" in e &&
    typeof e.description === "string"
    ? { command: n, description: e.description }
    : { command: n };
}
function Uto(e, n) {
  return e === is && W3s(n) !== void 0 ? Ee : void 0;
}
import { basename as _ } from "path";
function kit(e, n) {
  return !e || Bto(Yl(n), e, Wxn.has("PreToolUse"));
}
function oqr(e) {
  if (!e || e === "*") return;
  let n = u(e, Wxn.has("PreToolUse"));
  return n === void 0 ? void 0 : C(n.flatMap((r) => [r, ...lfe(r)]));
}
function u(e, n, r, i = !1) {
  if (!(n ? /^[a-zA-Z0-9_|, -]+$/ : /^[a-zA-Z0-9_|]+$/).test(e)) return;
  return e
    .split(n ? /[|,]/ : "|")
    .map((o) => o.trim())
    .filter(Boolean)
    .flatMap((o) => (i ? [o] : iTe(Yl(o), r)));
}
function lod(e, n) {
  if (!n || n === "*") return "fits_all";
  let r = yKo(e, n);
  return u(r, Wxn.has(e)) === void 0 ? { pattern: r } : "names";
}
function mSa(e, n, r) {
  return (i) =>
    Bto(
      i,
      yKo(e.hook_event_name, n),
      Wxn.has(e.hook_event_name),
      r,
      void 0,
      "tool_input" in e ? e.tool_input : void 0,
    );
}
function yKo(e, n) {
  if (e !== "PreModelSwitch" && e !== "PostModelSwitch") return n;
  let r = n.replace(/\[[12]m\](?=\s*(?:[|,]|$))/gi, "");
  return r.trim() === "" ? n : r;
}
function jxn(e) {
  switch (e.hook_event_name) {
    case "PreToolUse":
    case "PostToolUse":
    case "PostToolUseFailure":
    case "PermissionRequest":
    case "PermissionDenied":
    case "PreSkillShellCommand":
      return e.tool_name;
    case "UserPromptExpansion":
      return e.command_name;
    case "SessionStart":
      return e.source;
    case "Setup":
      return e.trigger;
    case "PreCompact":
    case "PostCompact":
      return e.trigger;
    case "PreModelSwitch": {
      let n = YUt(e.to_model);
      return EMn(n) ? n : void 0;
    }
    case "PostModelSwitch": {
      let n = YUt(e.to_model);
      return EMn(n) ? n : void 0;
    }
    case "Notification":
      return e.notification_type;
    case "SessionEnd":
      return e.reason;
    case "StopFailure":
      return e.error;
    case "SubagentStart":
      return e.agent_type;
    case "SubagentStop":
      return e.agent_type;
    case "TeammateIdle":
    case "TaskCreated":
    case "TaskCompleted":
      return;
    case "Elicitation":
      return e.mcp_server_name;
    case "ElicitationResult":
      return e.mcp_server_name;
    case "ConfigChange":
      return e.source;
    case "DirectoryAdded":
      return e.source;
    case "InstructionsLoaded":
      return e.load_reason;
    case "FileChanged":
      return _(e.file_path);
    default:
      return;
  }
}
var Wxn = new Set([
  "PreToolUse",
  "PostToolUse",
  "PostToolUseFailure",
  "PermissionRequest",
  "PermissionDenied",
  "UserPromptExpansion",
  "SessionStart",
  "SessionEnd",
  "Setup",
  "PreCompact",
  "PostCompact",
  "PreModelSwitch",
  "PostModelSwitch",
  "Notification",
  "SubagentStart",
  "SubagentStop",
  "Elicitation",
  "ElicitationResult",
  "ConfigChange",
  "InstructionsLoaded",
  "DirectoryAdded",
  "PreSkillShellCommand",
]);
function T(e, n) {
  let r = n === void 0 ? void 0 : tn(n, e);
  if (r !== void 0) return r.mcpInfo === void 0 ? r.familyParentToolName : void 0;
  return j3s(e);
}
function G3s(e) {
  return e?.mcpInfo?.cliOwned === !0 || e?.mcpInfo?.standsInForBuiltIn === !0;
}
function z3s(e, n, r) {
  let i = [],
    s = T(e, n);
  if (s !== void 0) i.push(s);
  let o = n === void 0 ? void 0 : tn(n, e);
  if (o !== void 0) {
    if (o.mcpInfo === void 0 || G3s(o)) i.push(...(o.hookMatcherFamilyNames?.(r) ?? []));
  } else {
    let c = g(e, r);
    if (c !== void 0) i.push(c);
  }
  return i;
}
function Bto(e, n, r, i, s, o) {
  if (!n || n === "*") return !0;
  let c = u(n, r, i),
    f = z3s(e, s, o);
  if (c !== void 0)
    return (
      c.includes(e) ||
      (san(e) && u(n, r, void 0, !0)?.includes(e) === !0) ||
      f.some((a) => c.includes(a))
    );
  try {
    let a = sqr(n);
    if (a.test(e)) return !0;
    if (Zts.test(n) && f.some((d) => a.test(d))) return !0;
    if (
      s !== void 0 &&
      G3s(tn(s, e)) &&
      (f.length > 2 ? f.some((d) => a.test(d)) : f.length > 0 && a.test(f.at(-1) ?? ""))
    )
      return !0;
    for (let d of lfe(e)) {
      if (san(d) && !new RegExp(String.raw`(?:\\[bB]|\b)${d}\b`).test(n)) continue;
      if (a.test(d)) return !0;
    }
    for (let d of WY(e, i)) if (a.test(d)) return !0;
    return !1;
  } catch (a) {
    if (a instanceof gke) throw a;
    return (t(`Invalid regex pattern in hook matcher: ${n}`), !1);
  }
}
function hSa(e, n, r, i, s) {
  let o = i.hook_event_name;
  return (
    n === void 0 ||
    !e ||
    gSa(i, n, e).some((c) =>
      Bto(c, yKo(o, e), Wxn.has(o), s, r, "tool_input" in i ? i.tool_input : void 0),
    )
  );
}
function gSa(e, n, r) {
  let i = e.hook_event_name,
    [s] = (i.startsWith("Subagent") && Qts(`classic.${i}`, e)) || [];
  return s?.namesOf(n, r) ?? [n];
}
export { j3s, W3s, aod, Uto, kit, oqr, lod, mSa, yKo, jxn, Wxn, G3s, z3s, Bto, hSa, gSa };
