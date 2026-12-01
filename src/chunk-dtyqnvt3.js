// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
function z4t(e) {
  return "method" in e && "id" in e && e.id !== null;
}
var M1i = "claudecode/answerWithinMs",
  D1i = 120000;
function L1i(e) {
  if (!z4t(e) || !("method" in e) || e.method !== "ping") return;
  let t = e.params?._meta?.[M1i];
  return typeof t === "number" && t > 0 && t <= D1i ? t : void 0;
}
var oEr = Object.freeze({}),
  rEr = Object.freeze({
    name: "claude-code",
    title: "Claude Code",
    description: "Anthropic's agentic coding tool",
    websiteUrl: "https://claude.com/claude-code",
  });
class FVn extends Error {
  reason;
  constructor(e) {
    super("MCP ping got no answer in time");
    this.reason = e;
    this.name = "McpPingUnansweredError";
  }
}
var s = Symbol("swallow");
class H1i {
  serverName;
  sendMcpMessage;
  isClosed = !1;
  manifestInitializeResult;
  manifestToolsListResult;
  swallowNextInitializedNotification = !1;
  outcome;
  onclose;
  onerror;
  onmessage;
  constructor(e, t, i, n = !1) {
    this.serverName = e;
    this.sendMcpMessage = t;
    (this.manifestInitializeResult = n ? void 0 : i?.initializeResult),
      (this.manifestToolsListResult = i?.toolsListResult),
      (this.outcome = i === void 0 ? "none" : n ? "replayed" : "pending");
  }
  get manifestOutcome() {
    return this.outcome;
  }
  async start() {}
  async send(e) {
    if (this.isClosed) throw Error("Transport is closed");
    let t = this.answerFromManifest(e);
    if (t === s) return;
    if (t !== void 0) {
      queueMicrotask(() => this.onmessage?.(t));
      return;
    }
    let i = await this.sendMcpMessage(this.serverName, e);
    if (this.onmessage) this.onmessage(i);
  }
  async close() {
    if (this.isClosed) return;
    (this.isClosed = !0), this.onclose?.();
  }
  answerFromManifest(e) {
    if (
      this.manifestInitializeResult === void 0 &&
      this.manifestToolsListResult === void 0 &&
      !this.swallowNextInitializedNotification
    )
      return;
    if (!("method" in e)) {
      this.dropManifest("unexpected_message");
      return;
    }
    switch (e.method) {
      case "initialize": {
        let t = this.manifestInitializeResult;
        if (t === void 0 || !("id" in e)) {
          this.dropManifest("unexpected_message");
          return;
        }
        this.manifestInitializeResult = void 0;
        let i = e.params;
        if (
          i === void 0 ||
          typeof i.protocolVersion !== "string" ||
          i.protocolVersion !== t.protocolVersion
        ) {
          this.dropManifest("protocol_version_mismatch");
          return;
        }
        if (!r(i.capabilities)) {
          this.dropManifest("client_capabilities_declared");
          return;
        }
        if (!o(t)) {
          this.dropManifest("malformed_result");
          return;
        }
        return (
          (this.swallowNextInitializedNotification = !0),
          (this.outcome = "replayed"),
          { jsonrpc: "2.0", id: e.id, result: t }
        );
      }
      case "notifications/initialized": {
        if (!this.swallowNextInitializedNotification) {
          this.dropManifest("unexpected_message");
          return;
        }
        return ((this.swallowNextInitializedNotification = !1), s);
      }
      case "tools/list": {
        let t = this.manifestToolsListResult;
        if (
          t === void 0 ||
          !("id" in e) ||
          this.swallowNextInitializedNotification ||
          (e.params !== void 0 && e.params.cursor !== void 0)
        ) {
          this.dropManifest("unexpected_message");
          return;
        }
        if (((this.manifestToolsListResult = void 0), !o(t))) return;
        return { jsonrpc: "2.0", id: e.id, result: t };
      }
      default: {
        this.dropManifest("unexpected_message");
        return;
      }
    }
  }
  dropManifest(e) {
    if (
      ((this.manifestInitializeResult = void 0),
      (this.manifestToolsListResult = void 0),
      (this.swallowNextInitializedNotification = !1),
      this.outcome === "pending")
    )
      this.outcome = e;
  }
}
function r(e) {
  return k(e) && Object.keys(e).length === 0;
}
function o(e) {
  let t = e._meta;
  if (t === void 0) return !0;
  if (!k(t)) return !1;
  let { progressToken: i } = t;
  if (i !== void 0 && typeof i !== "string" && typeof i !== "number") return !1;
  let n = t["io.modelcontextprotocol/related-task"];
  return n === void 0 || (k(n) && typeof n.taskId === "string");
}
class N1i {
  sendMcpMessage;
  isClosed = !1;
  constructor(e) {
    this.sendMcpMessage = e;
  }
  onclose;
  onerror;
  onmessage;
  async start() {}
  async send(e) {
    if (this.isClosed) throw Error("Transport is closed");
    this.sendMcpMessage(e);
  }
  async close() {
    if (this.isClosed) return;
    (this.isClosed = !0), this.onclose?.();
  }
}
export { z4t, M1i, D1i, L1i, oEr, rEr, FVn, H1i, N1i };
