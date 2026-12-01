// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import "/$bunfs/root/chunk-c0s22hs4.js";
import { Nm } from "/$bunfs/root/chunk-d7efc7v9.js";
import "/$bunfs/root/chunk-8hr37c78.js";
import "/$bunfs/root/chunk-at5h8wd2.js";
import "/$bunfs/root/chunk-47fzd4y3.js";
import "/$bunfs/root/chunk-6hsxa0h1.js";
import { KX, dvs } from "/$bunfs/root/chunk-y44nw810.js";
import { qmn, O4e, bSr } from "/$bunfs/root/chunk-n3qhbays.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var l = `

The script had been stopped at a deferred call, and that call did not run. Its earlier calls may have run.`;
function i(e, n) {
  return e.type === "user" && Array.isArray(e.message.content)
    ? e.message.content.find((t) => t.type === "tool_result" && t.tool_use_id === n)
    : void 0;
}
function d(e, n) {
  return i(e, n.script?.toolUseID) !== void 0;
}
function c(e, n) {
  let t = i(e, n.script?.toolUseID);
  return t?.type === "tool_result" &&
    t.is_error === !0 &&
    typeof t.content === "string" &&
    !k(e.toolUseResult)
    ? t.content
    : void 0;
}
function y(e, n) {
  let t = e.type === "user" ? c(e, n) : void 0;
  if (t === void 0 || e.type !== "user" || !Array.isArray(e.message.content)) return e;
  let a = i(e, n.script?.toolUseID),
    r = t.replace(dvs, "");
  return {
    ...e,
    ...(e.toolDenialKind !== void 0 && { toolDenialAfterRun: !0 }),
    message: {
      ...e.message,
      content: e.message.content.map((o) => (o === a && r !== t ? { ...o, content: r + l } : o)),
    },
  };
}
function D(e, n, t) {
  let a = n.findLast((s) => d(s, e));
  if (a?.type !== "user" || n.some((s) => i(s, e.toolUseID) !== void 0)) return;
  let r = c(a, e),
    o =
      t.text ??
      (t.aborted
        ? Nm
        : r === void 0
          ? qmn
          : r.replace(l, "").replace(/\w+/g, (s) => (KX(s) ? e.toolName : s))),
    u = O4e(e.toolUseID, "result");
  return t.notSaved === void 0
    ? {
        uuid: u,
        content: [{ type: "tool_result", tool_use_id: e.toolUseID, content: o, is_error: !0 }],
        toolUseResult: bSr(o),
      }
    : { uuid: u, content: [t.notSaved] };
}
export { d as answersTheScript, y as asRefusedAtResume, D as missingResult };
