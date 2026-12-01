// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
import { uY, gm, lW } from "/$bunfs/root/chunk-c06abttg.js";
import { pqr, mqr } from "/$bunfs/root/chunk-sec5p4sk.js";
import { FG } from "/$bunfs/root/chunk-ex6chwz6.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var f = new Map([
    ["MCP server rejected the session credential", "credential_rejected"],
    ["CLI-owned MCP request not sent: its bearer was withheld", "credential_withheld"],
  ]),
  l = [
    ...mqr,
    ...pqr,
    "compartment_held",
    "compliance_state_unavailable",
    "org_toggle_unavailable",
    "org_type_disabled",
    "plan_required",
    "session_network_off",
    "session_network_off_cowritten",
    "session_network_off_shared_outside",
    "user_type_not_granted",
  ],
  _ = /^[a-z_]+ failed \(HTTP (\d{3})\): (.*)/m;
function aqr(e) {
  let s =
    e.message === "not found" || e.message.startsWith("not found. If this is a public artifact ")
      ? "404"
      : _.exec(e.message)?.[1];
  if (s !== void 0) return Number(s);
  let n = tt(e.message, !1),
    t = k(n) && k(n.error) ? n.error.status : void 0;
  return typeof t === "number" && Number.isInteger(t) && t >= 400 && t <= 599 ? t : void 0;
}
function lqr(e, s) {
  let n = e instanceof gm,
    t = n
      ? aqr(e)
      : !(e instanceof Error) || e.name === "McpError" || e.name === "ProtocolError"
        ? void 0
        : "code" in e && typeof e.code === "number"
          ? e.code
          : "status" in e && typeof e.status === "number"
            ? e.status
            : void 0,
    a = t !== void 0 && Number.isInteger(t) && t >= 100 && t <= 599 ? t : void 0,
    r = n && a !== void 0 ? tt(_.exec(e.message)?.[2], !1) : void 0,
    o = k(r) ? r.reason : void 0,
    i = e instanceof A ? e.telemetryMessage : "",
    d = a !== void 0 || i.startsWith("SdkHttpError "),
    { transport: m, ...u } = FG(e, s);
  return {
    cause: p(
      n ? "tool_error" : e instanceof uY ? e.expiryKind : d ? "http_error" : (f.get(i) ?? lW(e)),
    ),
    ...(a !== void 0 && { http_status: a }),
    ...(typeof o === "string" &&
      o !== "" && { refusal_reason: p(l.find((c) => c === o) ?? "other") }),
    ...u,
  };
}
export { aqr, lqr };
