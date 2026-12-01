// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { z4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Sd } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { GJs, zJs } from "/$bunfs/root/chunk-f8710gh2.js";
import { WAa } from "/$bunfs/root/chunk-b1p4b5bv.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { randomUUID as c } from "crypto";
var p = "https://browser-intake-us5-datadoghq.com/api/v2/logs",
  g = 30000,
  u = 25,
  l = 1e4,
  n = 100;
function m() {
  return s.CLAUDE_CODE_DD_ERROR_TRACKING_FLUSH_INTERVAL_MS || g;
}
async function f(e) {
  if (!WAa()) {
    t(`dd-error-tracking: compliance verdict now blocks reporting; dropping batch=${e.length}`, {
      level: "warn",
    });
    return;
  }
  if (z4()) return;
  let r = y(e),
    a = new URLSearchParams({
      ddsource: "browser",
      "dd-api-key": zJs,
      "dd-evp-origin": "browser",
      "dd-evp-origin-version": {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.VERSION,
      "dd-request-id": c(),
    });
  try {
    await ec.post(`${p}?${a}`, r, { headers: { "Content-Type": "application/json" }, timeout: l });
  } catch (o) {
    if (Sd(o) && o.response)
      t(`dd-error-tracking: intake responded ${o.response.status} (batch=${e.length})`, {
        level: "warn",
      });
    else t(`dd-error-tracking: intake failed: ${d(o)}`, { level: "warn" });
  }
}
class i {
  reportsEnqueued = 0;
  capSentinelSent = !1;
  cachedUserBucket = void 0;
  sender = GJs({ maxBatchSize: u, getFlushIntervalMs: m, post: f });
}
var E = new W(() => new i());
function Aqo() {
  return E.of(F().host);
}
function Yka() {
  return Aqo().reportsEnqueued >= n;
}
function h(e) {
  return {
    ...e,
    message: `ErrorTrackingCapReached: per-process cap of ${n} hit, dropping further reports`,
    error: {
      kind: "ErrorTrackingCapReached",
      message: `per-process cap of ${n} hit`,
      stack: `ErrorTrackingCapReached
    at enqueueErrorLog (src/services/errorTracking/client.ts)`,
      fingerprint: "cap-reached-sentinel",
      handling: "handled",
    },
    error_frames: void 0,
  };
}
function Xka(e) {
  let r = Aqo();
  if (r.reportsEnqueued >= n) return;
  if ((r.reportsEnqueued++, r.reportsEnqueued === n && !r.capSentinelSent))
    (r.capSentinelSent = !0),
      t(`dd-error-tracking: per-process report cap reached (${n}); dropping further reports`, {
        level: "warn",
      }),
      r.sender.enqueue(h(e));
  else r.sender.enqueue(e);
}
async function Mqd() {
  await Aqo().sender.shutdown();
}
export { Aqo, Yka, Xka, Mqd };
