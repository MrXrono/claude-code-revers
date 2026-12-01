// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { cO, fw, XTt } from "/$bunfs/root/chunk-8xgdh2e3.js";
var u = new Set(["update", "install", "doctor"]);
function l({
  currentVersion: e,
  requiredMinimumVersion: r,
  requiredMaximumVersion: n,
  topLevelCommand: a,
}) {
  if (!r && !n) return null;
  if (a !== void 0 && u.has(a)) return null;
  if (!cO(e)) return null;
  if (r) {
    let o = cO(r)?.version;
    if (!o)
      t(`requiredMinimumVersion '${r}' is not a valid semver version \u2014 ignoring`, {
        level: "error",
      });
    else if (!fw(e, o))
      return `Claude Code ${e} is older than the minimum version required by your organization (${r}).
Update Claude Code using your organization's approved method, then try again. If automatic updates are available, \`claude update\` may also work.`;
  }
  if (n) {
    let o = cO(n)?.version;
    if (!o)
      t(`requiredMaximumVersion '${n}' is not a valid semver version \u2014 ignoring`, {
        level: "error",
      });
    else if (!XTt(e, o))
      return `Claude Code ${e} is newer than the maximum version allowed by your organization (${n}).
Your organization requires version ${n} or older. Install an approved version using your organization's approved method. \`claude install <version>\` may also work.`;
  }
  return null;
}
function Kid(e) {
  try {
    let r = e.parent ? e : null;
    while (r?.parent?.parent) r = r.parent;
    let n = ge("policySettings");
    return l({
      currentVersion: {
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
      requiredMinimumVersion: n?.requiredMinimumVersion,
      requiredMaximumVersion: n?.requiredMaximumVersion,
      topLevelCommand: r?.name(),
    });
  } catch (r) {
    return (i(r), null);
  }
}
function Vid() {
  try {
    let e = ge("policySettings");
    return l({
      currentVersion: {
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
      requiredMinimumVersion: e?.requiredMinimumVersion,
      requiredMaximumVersion: e?.requiredMaximumVersion,
      topLevelCommand: void 0,
    });
  } catch (e) {
    return (i(e), null);
  }
}
export { Kid, Vid };
