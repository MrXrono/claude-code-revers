// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var TGr = ["ldr"];
function Vjo(n) {
  if (typeof n.accountUuid !== "string" || n.accountUuid === "") return;
  let i = Array.isArray(n.restricted) ? n.restricted : [],
    e = TGr.filter((t) => i.includes(t));
  return {
    accountUuid: n.accountUuid,
    organizationUuid: typeof n.organizationUuid === "string" ? n.organizationUuid : void 0,
    ...(e.length > 0 && { restricted: e }),
    ...((n.via === "login" || n.via === "console") && { via: n.via }),
  };
}
function qca(n) {
  if (!k(n) || n.type !== "session-owner") return;
  let i = Vjo(n);
  return i && { owner: i, sessionId: n.sessionId };
}
function eqs(n, i) {
  if (!n?.restricted) return i;
  return (
    n.organizationUuid
      ? n.organizationUuid.toLowerCase() === i.organizationUuid?.toLowerCase()
      : !i.organizationUuid && n.accountUuid === i.accountUuid
  )
    ? { ...i, restricted: i.restricted ?? n.restricted }
    : n;
}
export { TGr, Vjo, qca, eqs };
