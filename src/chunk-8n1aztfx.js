// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ra } from "/$bunfs/root/chunk-nabj303b.js";
import { RR, nk } from "/$bunfs/root/chunk-806ccjhe.js";
function j1e(t, r) {
  return `${Ra(t) ?? ""}/${Ra(r) ?? ""}`;
}
function xRs(t) {
  return Ra(t) ?? "";
}
function ETr({
  serverName: t,
  toolName: r,
  mcpTaskId: o,
  toolUseId: n,
  pollIntervalMs: s,
  abortController: a,
  backgroundedToDeliverMessage: i,
  protocol: p,
  driveAbortController: c,
  ttlExpiresAt: l,
}) {
  let e = RR("mcp_task");
  return {
    ...nk(e, "mcp_task", j1e(t, r), n),
    type: "mcp_task",
    status: "running",
    serverName: t,
    toolName: r,
    mcpTaskId: o ?? e,
    mcpStatus: "working",
    pollIntervalMs: s,
    abortController: a,
    backgroundedToDeliverMessage: i,
    protocol: p,
    driveAbortController: c,
    ttlExpiresAt: l,
  };
}
export { j1e, xRs, ETr };
