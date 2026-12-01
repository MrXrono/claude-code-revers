// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { ke, f4a, p4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { H, lho } from "/$bunfs/root/chunk-xjthbgqx.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Cfe } from "/$bunfs/root/chunk-z59grn2w.js";
import { homedir as f } from "os";
import { join as n } from "path";
var s = f();
function a(r) {
  if (typeof r !== "string") throw TypeError("Expected a string");
  if (/[/\\\0]/.test(r)) throw Error("Expected a folder name");
  let { env: e, platform: t } = process,
    o = `${r}-nodejs`;
  return {
    cache:
      t === "darwin"
        ? n(s, "Library", "Caches", o)
        : t === "win32"
          ? n(e.LOCALAPPDATA || n(s, "AppData", "Local"), o, "Cache")
          : n(e.XDG_CACHE_HOME || n(s, ".cache"), o),
  };
}
import { join as E } from "path";
var p = a("claude-cli"),
  u = 200;
function l(r) {
  let e = r.replace(/[^a-zA-Z0-9]/g, "-");
  if (e.length <= u) return e;
  return `${e.slice(0, u)}-${Math.abs(Cfe(r)).toString(36)}`;
}
function his() {
  try {
    return re().cwd();
  } catch {
    return ke();
  }
}
function c() {
  return E(p.cache, l(his()));
}
var _Gt = {
  root: () => p.cache,
  baseLogs: () => c(),
  errors: () => E(c(), "errors"),
  mcpLogs: (r) => E(c(), `mcp-logs-${l(r)}`),
};
var dtr = new Set([
  "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC",
  "DISABLE_TELEMETRY",
  "DO_NOT_TRACK",
]);
function but() {
  if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC) return "essential-traffic";
  if (process.env.DISABLE_TELEMETRY) return "no-telemetry";
  if (Le(process.env.DO_NOT_TRACK)) return "no-telemetry";
  return "default";
}
function kut(r) {
  return Boolean(
    r.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC || r.DISABLE_TELEMETRY || Le(r.DO_NOT_TRACK),
  );
}
function gt() {
  return but() === "essential-traffic";
}
function Gb() {
  return but() !== "default";
}
function AUe() {
  if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC)
    return "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC";
  return null;
}
function Ypo() {
  if (process.env.CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC)
    return "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC";
  if (process.env.DISABLE_TELEMETRY) return "DISABLE_TELEMETRY";
  if (Le(process.env.DO_NOT_TRACK)) return "DO_NOT_TRACK";
  return null;
}
function W2a(r) {
  return r.toISOString().replace(/[:.]/g, "-");
}
var g = 100,
  h = 1000;
class m {
  recentErrors = [];
  queue = [];
  droppedBeforeSink = 0;
  sink = null;
  hardFailMode = void 0;
  maxRememberedChars = void 0;
  remember(r) {
    if (this.recentErrors.length >= g) this.recentErrors.shift();
    let e = this.maxRememberedChars;
    this.recentErrors.push(
      e === void 0 || r.error.length <= e
        ? r
        : {
            ...r,
            error: `error text not remembered: it has ${r.error.length} characters, over this process's fixed limit of ${e} per error`,
          },
    );
  }
  dispatch(r) {
    if (this.sink === null) {
      if (this.queue.length >= h) {
        this.droppedBeforeSink++;
        return;
      }
      this.queue.push(r);
      return;
    }
    switch (r.type) {
      case "error":
        this.sink.logError(r.error);
        break;
      case "mcpError":
        this.sink.logMCPError(r.serverName, r.error);
        break;
      case "mcpDebug":
        this.sink.logMCPDebug(r.serverName, r.message);
        break;
    }
  }
  attachSink(r) {
    if (this.sink !== null) return;
    this.sink = r;
    let e = this.queue;
    this.queue = [];
    for (let t of e) this.dispatch(t);
  }
  isHardFailMode() {
    return ((this.hardFailMode ??= process.argv.includes("--hard-fail")), this.hardFailMode);
  }
  reset() {
    (this.recentErrors = []),
      (this.queue = []),
      (this.droppedBeforeSink = 0),
      (this.sink = null),
      (this.hardFailMode = void 0),
      (this.maxRememberedChars = void 0);
  }
}
var AJe = new m();
function G2a(r) {
  AJe.attachSink(r);
}
function i(r) {
  let e = H(r);
  try {
    if (
      Le(process.env.CLAUDE_CODE_USE_BEDROCK) ||
      Le(process.env.CLAUDE_CODE_USE_VERTEX) ||
      Le(process.env.CLAUDE_CODE_USE_FOUNDRY) ||
      Le(process.env.CLAUDE_CODE_USE_ANTHROPIC_AWS) ||
      Le(process.env.CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD) ||
      Le(process.env.CLAUDE_CODE_USE_MANTLE) ||
      process.env.DISABLE_ERROR_REPORTING ||
      gt()
    )
      return;
    let o = { error: lho(e), timestamp: new Date().toISOString() };
    AJe.remember(o), AJe.dispatch({ type: "error", error: e });
  } catch {}
}
function nqe() {
  return [...AJe.recentErrors];
}
function fc(r, e) {
  try {
    AJe.dispatch({ type: "mcpError", serverName: r, error: e });
  } catch {}
}
function Ge(r, e) {
  try {
    AJe.dispatch({ type: "mcpDebug", serverName: r, message: e });
  } catch {}
}
function gis() {
  try {
    return AJe.sink?.keepsMCPDebug?.() ?? !0;
  } catch {
    return !0;
  }
}
function Xpo(r, e) {
  if (!r || !r.startsWith("repl_main_thread")) return !1;
  return e;
}
function z2a(r, e, t) {
  if (!Xpo(e, t)) return;
  let { messages: o, ...d } = r;
  f4a(d), p4a(null);
}
export { his, _Gt, dtr, but, kut, gt, Gb, AUe, Ypo, W2a, AJe, G2a, i, nqe, fc, Ge, gis, Xpo, z2a };
