// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { z9o } from "/$bunfs/root/chunk-c0s22hs4.js";
import { eA, $u, EAd, yT, LD, DEe, Z$e, LEe, Rae, bg } from "/$bunfs/root/chunk-ya42mwdb.js";
import { EO } from "/$bunfs/root/chunk-b2bdezrg.js";
var Won = "User denied permission",
  dLn = "User aborted",
  cLn =
    "This tool call was refused and did not run: the permission answer for it could not be matched to this call. Do not run it again unless the user asks you to.",
  EDa =
    "The user doesn't want to proceed with this tool use. The tool use was rejected (eg. if it was a file edit, the new_string was NOT written to the file).",
  Nm =
    "The user doesn't want to proceed with this tool use. The tool use was rejected (eg. if it was a file edit, the new_string was NOT written to the file). STOP what you are doing and wait for the user to tell you how to proceed.",
  hEt = `${Nm} Correction to the text above: this call was stopped while running, not refused before it ran. It may have run in part or in full, and its changes may have been written. No permission prompt was involved. Work it started elsewhere (a remote command, a background process) may still be running, so check before starting the same work again. The instruction to stop and wait still stands.`,
  uLn = `${Nm} Correction to the text above: this call was stopped while running, not refused before it ran. It may have run in part or in full, and files it sends may have reached the connector. Tell the user before sending any of them again. The instruction to stop and wait still stands.`;
function x9o(e) {
  return typeof e === "string" && e.startsWith(EDa) && !e.startsWith(hEt) && !e.startsWith(uLn);
}
var ddt = "User rejected tool use";
function F7e(e) {
  return e.type === "user" && (e.toolUseResult === ddt || bg(e));
}
var fW = "API Error: Request was aborted.",
  gEt = `The user sent a new message while you were working:
`,
  Tue = "Operation stopped by hook";
function P9o(e) {
  return e.startsWith(LD) || e.startsWith(DEe) || e.startsWith(Z$e) || e.startsWith(LEe);
}
var cdt = `

Note: The user's next message may contain a correction or preference. Pay close attention \u2014 if they explain what went wrong or how they'd prefer you to work, consider saving that to memory for future sessions.`;
function noe(e, { toolDenialKind: t, remoteToolDenialKind: o }, s) {
  if (t !== void 0) return s.includes(t);
  if (o === void 0 || !s.includes(o) || typeof e !== "string") return !1;
  let r = e.endsWith(cdt) ? e.slice(0, -cdt.length) : e;
  return r === Nm || r === hEt || r === uLn || Rae.includes(r);
}
function x7(e) {
  if (e.type !== "user" || e.interruptedByShutdown !== !0) return !1;
  let t = e.message?.content;
  return Array.isArray(t) && t.some((o) => o.type === "tool_result");
}
function fLn(e) {
  if (e.interruptedByShutdown !== !0 || !Array.isArray(e.message.content)) return e;
  if (!x7(e))
    return bg(e) ? { ...e, message: { ...e.message, content: [{ type: "text", text: EAd }] } } : e;
  return {
    ...e,
    toolUseResult: yT,
    toolDenialKind: "interrupted",
    message: {
      ...e.message,
      content: e.message.content.map((t) => (t.type === "tool_result" ? { ...t, content: yT } : t)),
    },
  };
}
var Wlo = ` hook feedback:
`,
  TDa = ["Stop", "TeammateIdle", "TaskCreated", "TaskCompleted"];
function xJr(e, t) {
  return `${e}${Wlo}${t}`;
}
var Glo = "[structured-output-enforce]",
  ADa = "",
  Gon = "[projects-reply-gate]",
  zlo = "Linked in your reply but not sent:",
  yEt =
    "The previous response failed to produce a valid tool call. Please retry the tool call now.",
  CDa = "Your tool call was malformed and could not be parsed. Please retry.",
  g1t =
    "[Your previous response had no visible output. Please continue and produce a user-visible response.]",
  Xni =
    "<system-reminder>\nAbout the update above only: other background work is still running. If this update needs no action and holds nothing the user needs to know yet, end your turn now with an empty reply. An empty reply is a valid, complete turn: write no text, not even a line saying that nothing is new, and call no tool in its place, whether to wait, to check for more or to do nothing (such as `true`). Tell them now about a failure, a risk, a surprise, a result they asked to hear about, or a decision you need from them, even if they asked for one summary at the end. If all the work they asked for is now done, say so.\n</system-reminder>",
  zon = "The PermissionDenied hook indicated you may retry this tool call.",
  Jni = "The refusal above is not final for this call:",
  RDa =
    Jni +
    " the PermissionDenied hook set up for this session allows one more try, which goes through the same permission check. If the user asked for what this call does, make it again now. If they did not, leave it, and in your next words to them say that you made this call without being asked and that it was refused before it ran; then go on with what they did ask for.",
  y1t =
    "The turn did not end: a tool call in your last message asked to end it, but another call in that message failed. Deal with the failure, then finish the turn. The calls that succeeded took effect, so do not repeat them.",
  Qni =
    "The turn did not end: a tool call in your last message asked to end it, but another call in that message failed. The calls that succeeded took effect, so do not repeat them.",
  pLn =
    "Your response above was stopped by a safety classifier \u2014 this is not a tool or API error. " +
    "The rest of it was withheld, and tool calls in it that had not finished did not run. Do not produce that content again, even reworded.",
  Zni =
    pLn +
    ' Exception: a tool call whose result reads "Interrupted" was already running when the response was stopped; it may have partially or fully completed.',
  i =
    " Assume the stop was right. Tell the person that an automated safety check stopped the response and don't guess why it happened.",
  xDa = pLn + i,
  PDa = Zni + i + " You can still check how far the interrupted call got.",
  _1t =
    "Output token limit hit. Resume directly \u2014 no apology, no recap of what you were doing. " +
    "Pick up mid-thought if that is where the cut happened. Break remaining work into smaller pieces.",
  PJr =
    "Output token limit hit while you were still reasoning, before this response produced any text or tool call. That reasoning was not kept and is not part of this conversation, so there is nothing to resume. Continue from the conversation above: reason much more briefly and produce your answer or next tool call well within the output limit.",
  eoi =
    "Your response was cut off because it exceeded the output token limit. Continue from where you left off and finish the response. Start a new code fence or table header first if you were inside one.",
  OJr =
    "Output token limit hit. Your caller does not receive an answer in pieces. " +
    "If you were giving your final answer, give the whole answer again, more briefly \u2014 no apology, no mention of the cut-off. " +
    "Otherwise continue the work in smaller pieces.",
  toi =
    "Output token limit hit again. Your caller does not receive an answer in pieces. If you were giving your final answer, give the whole answer in at most half the length of your last attempt: keep every item and cut the detail. Do not shorten text that must stay exact, such as code, data or translations. If it cannot be made that short, say so in your first line, then give what fits. If you were not giving your final answer, continue the work in smaller pieces.",
  Klo =
    "Output token limit hit again, so this summary is too long to finish. Give the whole summary again from the start in one <summary> block of at most about 2,000 words. Think only briefly and leave out the <analysis> block. Keep every section, above all the user's requests and who each came from, pending tasks, current work and next step. Keep security-relevant instructions and limits verbatim, and what any additional instructions ask to keep. Cut other code, quotes and detail.",
  noi =
    "Your response was cut off because it exceeded the output token limit. The cut fell inside a tool call, so that call did not run and nothing of it was kept. Make the call again in a shorter response: split long content across several smaller tool calls. For a long file, write the first part and then append the rest in later calls.",
  l =
    "[Your previous response reached the output limit with no visible output. Please continue and produce a brief user-visible response or tool call right away.]",
  Vlo =
    "Your response above was cut off mid-stream. Resume directly from where it stops \u2014 no apology, no recap. " +
    "If none of it survived, answer the request from the start.",
  ooi =
    "Your response above was cut off mid-stream and only your next message is delivered. " +
    "Write the complete response again from the start \u2014 no apology, no mention of the cut-off.",
  O9o = "Goal check-in: \xAB",
  ODa = "",
  u = [ODa, Glo, ADa, Gon, z9o, zlo, O9o].filter((e) => e.length > 0),
  roi = [_1t, PJr, l, eoi, OJr, toi, Klo, noi, Vlo, ooi],
  E = [yEt, CDa, g1t, Xni, zon, y1t, pLn, Zni, xDa, PDa, ...roi];
function pW(e) {
  if (e.type !== "user" || e.isMeta !== !0) return !1;
  let t = n(e.message?.content);
  if (t === void 0) return !1;
  if (u.some((o) => t.startsWith(o))) return !0;
  if (E.includes(t)) return !0;
  return TDa.some((o) => t.startsWith(`${o}${Wlo}`));
}
function hwd(e) {
  if (!pW(e)) return !1;
  let t = n(e.message?.content);
  return t === Vlo || t === ooi;
}
function IDa(e) {
  return pW(e) && roi.includes(n(e.message?.content) ?? "");
}
function gwd(e) {
  return pW(e) && n(e.message?.content) === g1t;
}
function MDa(e) {
  return pW(e) && n(e.message?.content) === Xni;
}
function ywd(e) {
  return pW(e) && n(e.message?.content) === y1t;
}
function n(e) {
  if (typeof e === "string") return e;
  let t = Array.isArray(e) ? e[0] : void 0;
  if (
    typeof t === "object" &&
    t !== null &&
    "type" in t &&
    t.type === "text" &&
    "text" in t &&
    typeof t.text === "string"
  )
    return t.text;
  return;
}
var lKe = new Set([eA, $u, LD, Nm, EO]);
export {
  Won,
  dLn,
  cLn,
  EDa,
  Nm,
  hEt,
  uLn,
  x9o,
  ddt,
  F7e,
  fW,
  gEt,
  Tue,
  P9o,
  cdt,
  noe,
  x7,
  fLn,
  Wlo,
  TDa,
  xJr,
  Glo,
  ADa,
  Gon,
  zlo,
  yEt,
  CDa,
  g1t,
  Xni,
  zon,
  Jni,
  RDa,
  y1t,
  Qni,
  pLn,
  Zni,
  xDa,
  PDa,
  _1t,
  PJr,
  eoi,
  OJr,
  toi,
  Klo,
  noi,
  Vlo,
  ooi,
  O9o,
  ODa,
  roi,
  pW,
  hwd,
  IDa,
  gwd,
  MDa,
  ywd,
  lKe,
};
