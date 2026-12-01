// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { q0i } from "/$bunfs/root/chunk-8hr37c78.js";
import { Nm } from "/$bunfs/root/chunk-d7efc7v9.js";
import { Tr, XK } from "/$bunfs/root/chunk-47fzd4y3.js";
import { hs } from "/$bunfs/root/chunk-6hsxa0h1.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function KX(t) {
  return typeof t === "string" && (hs(t) || t === Tr);
}
var o = /(<tools-used-before-summary>)([^<]*)(<\/tools-used-before-summary>)/g;
function dAo(t) {
  if (typeof t === "string")
    return t.replace(
      o,
      (n, s, e, r) =>
        s +
        e
          .split(", ")
          .filter((i) => !KX(i))
          .join(", ") +
        r,
    );
  return Array.isArray(t)
    ? t.map((n) =>
        k(n)
          ? {
              ...n,
              ...("text" in n && { text: dAo(n.text) }),
              ...("content" in n && { content: dAo(n.content) }),
            }
          : n,
      )
    : t;
}
function kSr(t) {
  let n = k(t) ? t.description : void 0;
  return {
    command: "",
    description: `A step that was refused as a whole; nothing in it ran: ${typeof n === "string" ? n : ""}`,
  };
}
var dvs = /\n\nThe script did not run, [^\n]*$/;
function cAo(t) {
  return t.replace(dvs, "").replace(/\w+/g, (n) => (KX(n) ? Ee : n));
}
function a(t) {
  let [n, ...s] = Array.isArray(t.message.content)
    ? t.message.content.filter((e) => e.type === "tool_result")
    : [];
  return typeof n?.content === "string" &&
    s.length === 0 &&
    t.isVirtual !== !0 &&
    t.toolDenialKind !== void 0 &&
    !XK.includes(t.toolDenialKind) &&
    t.toolDenialAfterRun !== !0 &&
    !n.content.startsWith(Nm)
    ? { ...n, content: cAo(n.content) }
    : void 0;
}
function V0i(t) {
  return dAo(
    typeof t === "string"
      ? t
          .split(`
`)
          .filter((n) => !q0i(n))
          .join(`
`)
      : t,
  );
}
function QGd(t) {
  if ("sessionId" in t) return t;
  if (t.type === "user") {
    let e = a(t);
    return e === void 0 ? t : { ...t, hostContent: [e] };
  }
  if (t.type !== "assistant" || !Array.isArray(t.message.content)) return t;
  let n = t.message.content.flatMap((e) => (e.type === "tool_use" && KX(e.name) ? [e] : [])),
    [s] = n;
  return s === void 0
    ? t
    : {
        ...t,
        hostHiddenToolUseIds: n.map((e) => e.id),
        ...(hs(s.name) &&
          t.isVirtual !== !0 && {
            hostContent: [{ type: "tool_use", id: s.id, name: Ee, input: kSr(s.input) }],
          }),
      };
}
export { KX, dAo, kSr, dvs, cAo, V0i, QGd };
