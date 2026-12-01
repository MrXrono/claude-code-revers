// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { hn } from "/$bunfs/root/chunk-pdch4ewv.js";
var g = [
  "c4e-ultrareview",
  "claude-design-command",
  "claude-security-plugin",
  "claude-security-review-closing",
  "content-link-long-sessions",
  "default-permission-mode-config",
  "desktop-app",
  "desktop-contextual",
  "desktop-ios-simulator",
  "desktop-shortcut",
  "explanatory-output-style",
  "focus-view",
  "frontend-design-plugin",
  "ide-upsell-external-terminal",
  "install-github-app",
  "install-slack-app",
  "install-slack-app-mcp",
  "memory-command",
  "no-flicker",
  "permissions",
  "plugin-disuse-review",
  "status-line",
  "team-onboarding-share",
  "voice-mode",
  "web-setup-github",
  "workflow-size-prompting",
  "workflow-size-prompting-ambient",
  "you-should-know-plugin",
  ...[],
];
function u(t) {
  return g.includes(t);
}
function wOt(t, o, n) {
  let i = _e().numStartups;
  Ve((e) => {
    let s = e.tipsHistory ?? {};
    if (s[t] === i) return e;
    let r = e.tipLifetimeShownCounts ?? {};
    return {
      ...e,
      tipsHistory: { ...s, [t]: i },
      tipLifetimeShownCounts: { ...r, [t]: (r[t] ?? 0) + 1 },
      ...(n !== void 0 && {
        tipsHistoryByCommand: { ...e.tipsHistoryByCommand, [n]: { tipId: t, numStartups: i } },
      }),
    };
  }, o);
}
function FEs(t, o = _e()) {
  return o.tipsHistory?.[t] !== void 0 || o.tipLifetimeShownCounts?.[t] !== void 0;
}
function Ywr(t, o) {
  if (FEs(t))
    Ve(
      (n) =>
        FEs(t, n)
          ? {
              ...n,
              tipsHistory: hn(n.tipsHistory, t),
              tipLifetimeShownCounts: hn(n.tipLifetimeShownCounts, t),
            }
          : n,
      o,
    );
}
var a = 100;
function bOt(t) {
  let o = _e(),
    n = o.tipsHistoryByCommand?.[t];
  if (typeof n !== "object" || n === null) return {};
  let i = o.numStartups - n.numStartups;
  if (!(i >= 0)) return {};
  return {
    via_tip: !0,
    tip_launches_ago: Math.min(i, a),
    ...(u(n.tipId) && { tip_id: p(n.tipId) }),
  };
}
function jSe(t) {
  return _e().tipLifetimeShownCounts?.[t] ?? 0;
}
function L_l(t) {
  return _e().pluginSuggestionShownCounts?.[t] ?? 0;
}
function E8(t) {
  let o = _e(),
    n = o.tipsHistory?.[t];
  if (!n) return 1 / 0;
  return o.numStartups - n;
}
function H_l(t) {
  return _e().pluginSuggestionDiscoverShownCounts?.[t] ?? 0;
}
function N_l(t, o) {
  if (t.length === 0) return;
  Ve((n) => {
    let i = n.pluginSuggestionDiscoverShownCounts ?? {};
    if (t.every((s) => (i[s] ?? 0) > 0)) return n;
    let e = { ...i };
    for (let s of t) e[s] = (e[s] ?? 0) + 1;
    return { ...n, pluginSuggestionDiscoverShownCounts: e };
  }, o);
}
export { wOt, FEs, Ywr, bOt, jSe, L_l, E8, H_l, N_l };
