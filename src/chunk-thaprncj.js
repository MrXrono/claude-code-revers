// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, T, u } from "/$bunfs/root/chunk-43ad939j.js";
import { eei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { r0 } from "/$bunfs/root/chunk-8xgdh2e3.js";
var r = {
    init_retry_max_attempts: 3,
    init_retry_base_delay_ms: 500,
    init_retry_jitter_fraction: 0.25,
    init_retry_max_delay_ms: 4000,
    http_timeout_ms: 1e4,
    uuid_dedup_buffer_size: 2000,
    heartbeat_interval_ms: 20000,
    heartbeat_jitter_fraction: 0.1,
    token_refresh_buffer_ms: 300000,
    teardown_archive_timeout_ms: 1500,
    connect_timeout_ms: 15000,
    oauth_retry_max_attempts: 3,
    oauth_retry_base_delay_ms: 2000,
    min_version: "0.0.0",
  },
  _ = f(() =>
    u({
      init_retry_max_attempts: T().int().min(1).max(10).default(3),
      init_retry_base_delay_ms: T().int().min(100).default(500),
      init_retry_jitter_fraction: T().min(0).max(1).default(0.25),
      init_retry_max_delay_ms: T().int().min(500).default(4000),
      http_timeout_ms: T().int().min(2000).default(1e4),
      uuid_dedup_buffer_size: T().int().min(100).max(50000).default(2000),
      heartbeat_interval_ms: T().int().min(5000).max(30000).default(20000),
      heartbeat_jitter_fraction: T().min(0).max(0.5).default(0.1),
      token_refresh_buffer_ms: T().int().min(30000).max(1800000).default(300000),
      teardown_archive_timeout_ms: T().int().min(500).max(2000).default(1500),
      connect_timeout_ms: T().int().min(5000).max(60000).default(15000),
      oauth_retry_max_attempts: T().int().min(0).max(6).default(3),
      oauth_retry_base_delay_ms: T().int().min(100).max(1e4).default(2000),
      min_version: o()
        .refine((e) => {
          try {
            return (r0(e, "0.0.0"), !0);
          } catch {
            return !1;
          }
        })
        .default("0.0.0"),
    }),
  );
async function GOi() {
  let e = await eei("tengu_bridge_repl_v2_config", r),
    t = _().safeParse(e);
  return t.success ? t.data : r;
}
async function bgr() {
  let e = await GOi();
  if (
    e.min_version &&
    r0(
      {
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
      e.min_version,
    )
  )
    return `Your version of Claude Code (${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}) is too old for Remote Control.
Version ${e.min_version} or higher is required. Run \`claude update\` to update.`;
  return null;
}
export { GOi, bgr };
