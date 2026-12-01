// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { c2s, L1r, zia } from "/$bunfs/root/chunk-annz7vqe.js";
import { Ojr } from "/$bunfs/root/chunk-6h1wc1zb.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function KCs(e, t) {
  if (t) return "program";
  return c2s(e) ? "modelOfAppTool" : "model";
}
function m() {
  return Vt("tengu_expressive_quail", !1) === !0;
}
function u(e) {
  if (e === "modelOfAppTool" && m()) return !0;
  return Xf() && Vt("tengu_eventual_noodle", !1) === !0;
}
function UVn() {
  return u("program");
}
function d(e) {
  return typeof e === "object" && e !== null && "type" in e && e.type === "text";
}
async function W1i(e, t, f) {
  let n = typeof t === "function" ? t() : t;
  if (!u(n)) return;
  if (
    n === "modelOfAppTool" &&
    !u("model") &&
    (zia(e.structuredContent, L1r) !== void 0 || (k(e._meta) && Mr(e._meta, Ojr) !== void 0))
  )
    return;
  let o = await f([...e.content.filter((r) => !d(r)), ...e.content.filter(d)]),
    p = n === "modelOfAppTool",
    i = o.content.filter((r) => r.type !== "text" || r.text.trim() !== "");
  if (i.length === 0) {
    if (o.content.length > 0) a("mcp_content_over_structured", "blank_text", { isAppTool: p });
    return;
  }
  return (
    c("mcp_content_over_structured", { isAppTool: p }),
    n !== "program" && m() ? { ...o, content: i } : o
  );
}
export { KCs, UVn, W1i };
