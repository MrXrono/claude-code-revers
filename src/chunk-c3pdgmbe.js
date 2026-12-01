// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { J9r, ya, fo } from "/$bunfs/root/chunk-jcvt2azr.js";
var r = 86400000,
  n = 3 * r;
function Bar() {
  if (ve() !== "firstParty" || !ya()) return null;
  let e = fo();
  if (!e?.refreshToken || !J9r(e.refreshTokenExpiresAt)) return null;
  let t = e.refreshTokenExpiresAt;
  if (typeof e.expiresAt === "number" && e.expiresAt > t + n) return null;
  return new Date(t);
}
function o1n() {
  let e = Bar();
  if (e === null) return null;
  let t = e.getTime() - Date.now();
  if (t > n || t <= 0) return null;
  return { daysLeft: Math.ceil(t / r) };
}
export { Bar, o1n };
