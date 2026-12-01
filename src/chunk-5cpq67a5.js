// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { T, j, Ne } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
var Xbo = "x-ccr-session-writers",
  mil = f(() => Ne({ writers: j(["owner_account_only", "not_owner_only"]), statedAtMs: T() }));
function hil(e) {
  if (e === null || e.includes(",")) return;
  let n = new Map();
  for (let o of e.split(";")) {
    let r = o.trim(),
      t = r.indexOf("="),
      s = t === -1 ? "" : r.slice(0, t);
    if (s === "") continue;
    if (n.has(s)) return;
    n.set(s, r.slice(t + 1));
  }
  if (n.get("v") !== "1") return;
  switch (n.get("owner_account_only")) {
    case "true":
      return "owner_account_only";
    case "false":
      return "not_owner_only";
    default:
      return;
  }
}
function hDe(e) {
  return e === "owner_account_only";
}
function pys({
  frameCreatedAt: e,
  sessionWriters: n,
  maxFrameAgeMs: o,
  maxStatementAgeMs: r,
  now: t,
}) {
  if (e === void 0) return "no_frame_stamp";
  if (t - e > o) return "stale_frame";
  if (n === void 0) return "session_writers_unknown";
  if (!hDe(n.writers)) return "session_not_owner_only";
  if (r === void 0) return;
  let s = t - n.statedAtMs;
  return s >= 0 && s <= r ? void 0 : "session_writers_stale";
}
export { Xbo, mil, hil, hDe, pys };
