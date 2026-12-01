// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Yf } from "/$bunfs/root/chunk-hh04f5zh.js";
var e = "self_hosted_runner_";
function wvo(n) {
  return n.startsWith(e);
}
function $hr(n) {
  return Yf([...n]).some(wvo);
}
function HPi(n) {
  return Yf([n])
    .filter((t) => !wvo(t))
    .join(",");
}
function NPi(n) {
  if (n === void 0) return !1;
  let t = typeof n === "string" ? n : String(n);
  return Yf([t]).some(wvo);
}
function Hcl(n) {
  let t = n.tools;
  if (t === void 0) return n;
  let o = typeof t === "string" ? t : String(t);
  if (!NPi(o)) return typeof t === "string" ? n : { ...n, tools: o };
  return { ...n, tools: HPi(o) };
}
export { wvo, $hr, HPi, NPi, Hcl };
