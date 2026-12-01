// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { tl } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { xht } from "/$bunfs/root/chunk-can3styk.js";
import { E2 } from "/$bunfs/root/chunk-d0qm1gnw.js";
function d6t(o) {
  return o === "cache_miss" || o === "route_missing" ? "policy_unread" : "policy_denied";
}
function WTl(o) {
  try {
    let e = tl(xht);
    return e === null || (d6t(e) === "policy_unread" && !o);
  } catch {
    return !1;
  }
}
function GTl(o, e) {
  let n = tl(o);
  if (n !== null) return d6t(n);
  return e() ? "uploads_off" : E2();
}
export { d6t, WTl, GTl };
