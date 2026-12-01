// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { _y } from "/$bunfs/root/chunk-j1694q4f.js";
import { le, b$ } from "/$bunfs/root/chunk-jzqawf6h.js";
import { xs } from "/$bunfs/root/chunk-jw4k3cmf.js";
var n = "Error POSTing to endpoint: MCP server not allowed";
function ord(t) {
  if (!(t instanceof Error)) return !1;
  let e = t.message.trimEnd();
  if (e === `Streamable HTTP error: ${n}`) return "code" in t && t.code === 403;
  if (e !== n) return !1;
  return "status" in t
    ? t.status === 403
    : "telemetryMessage" in t &&
        typeof t.telemetryMessage === "string" &&
        t.telemetryMessage.startsWith("SdkHttpError ");
}
function Pit() {
  return (_y() ?? []).find((t) => t.name === xs);
}
function cwa() {
  return b$() ? le().mcpEntryRowNotServed : null;
}
function wze(t) {
  return cwa() === t;
}
export { ord, Pit, cwa, wze };
