// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
function iBl(e) {
  return (lt().modToolServerConfigs.add(e), e);
}
function r8t(e) {
  return typeof e === "object" && e !== null && lt().modToolServerConfigs.has(e);
}
function Pkn(e, o) {
  if (
    e !== void 0 &&
    r8t(e) &&
    Reflect.get(o, "type") === Reflect.get(e, "type") &&
    Reflect.get(o, "url") === Reflect.get(e, "url")
  )
    lt().modToolServerConfigs.add(o);
  return o;
}
export { iBl, r8t, Pkn };
