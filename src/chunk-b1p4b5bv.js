// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { ve, Sa } from "/$bunfs/root/chunk-b6qnje9k.js";
import { fl, cy, mm, Une, S, Zm, z4 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { tl, Cso, Lx } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Hz, Pns } from "/$bunfs/root/chunk-8xgdh2e3.js";
var BAa = "tengu_orford_ness",
  o = "2.1.193";
function n() {
  try {
    return S(BAa, !1);
  } catch {
    return !1;
  }
}
function jAa() {
  let e = Lx(),
    r = tl("allow_error_reporting");
  if (r !== null) {
    if (e === null) return "blocked_cache_miss";
    if (r === "cache_miss" || r === "route_missing") return "blocked_no_verdict";
    return e.restrictions.allow_error_reporting?.allowed === !1
      ? "blocked_restriction"
      : "blocked_tainted";
  }
  let t = Cso();
  if (e !== null) return t ? "allowed_taints_clean" : "blocked_unsettled";
  if (mm() && !Une(EM)) return "blocked_scopeless_oauth";
  if (fl().source === "ANTHROPIC_AUTH_TOKEN") return "blocked_auth_token_env";
  if (cy()) return "blocked_api_key_helper";
  return t ? "allowed_untaintable" : "blocked_unsettled";
}
function WAa() {
  let e = jAa();
  return e === "allowed_taints_clean" || e === "allowed_untaintable";
}
function GAa() {
  if (process.env.DISABLE_ERROR_REPORTING) return !0;
  if (K()) return !0;
  if (Zm()) return !0;
  if (z4()) return !0;
  return ve() !== "firstParty" || !Sa();
}
function vIn() {
  if (GAa()) return !1;
  if (
    !Pns(
      Hz(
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
      )?.version ??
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
      o,
    )
  )
    return !1;
  if (!WAa()) return !1;
  return n();
}
export { BAa, jAa, WAa, GAa, vIn };
