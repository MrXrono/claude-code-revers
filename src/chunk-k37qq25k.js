// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { XTe } from "/$bunfs/root/chunk-4ja1j94k.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
function n_r(o, e) {}
function rml() {
  return !1;
}
var mTo = "CLAUDE_CODE_RELAUNCH_RESUME_HINT_FLAGS",
  c = new Set([
    "resume",
    "continue",
    "from-pr",
    "fork-session",
    "session-id",
    "name",
    "teleport",
    "cloud",
    "remote",
    "desktop",
    "environment",
    "pool",
    "project",
    "ref",
    "on-branch",
    "correlation-id",
    "metadata",
    ...[],
    "forward-home-settings",
    "resume-session-at",
    "resume-drops-turn",
    "reply-on-resume",
    "rewind-files",
    "worktree",
    "tmux",
    "background",
    "routine",
    "file",
    "init",
    "init-only",
    "maintenance",
    "prefill",
    "prefill-b64",
    "deep-link-origin",
    "deep-link-repo",
    "deep-link-last-fetch",
    "deep-link-cwd-b64",
    "watch-artifact",
    "watch-artifact-no-autoreact",
  ]),
  p = new Set([
    "agent-id",
    "agent-name",
    "team-name",
    "agent-color",
    "agent-type",
    "parent-session-id",
    "lead-verify-key",
    "plan-mode-required",
    "inherit-permission-mode",
    "launch-model-request",
    "agents-view-if-allowed",
    "attach-serve",
    "session-began-as-copy",
    "messaging-socket-path",
    "project-config-root",
    "instruction-dirs",
    "hold-repository-while-parked",
  ]),
  u = /^-[\w/:@=+-]*$/,
  E = /^[\w./:+][\w./:@=+-]*$/,
  f = /(^|=)\/(dev|proc)\//;
function vDi(o, e) {
  let d = [],
    n = 0;
  while (n < e.length) {
    let i = L(e, n++);
    if (i === "--") break;
    if (!XTe(i)) continue;
    let r = [],
      t = l(o, i);
    if (t) {
      if (t.required) {
        if (n >= e.length) return "";
        r.push(e[n++]);
      } else if (t.optional && n < e.length && !XTe(L(e, n))) r.push(e[n++]);
      if (t.variadic) while (n < e.length && !XTe(L(e, n))) r.push(e[n++]);
    } else {
      let a = i.startsWith("--") ? i.indexOf("=") : -1;
      if (((t = a > 2 ? l(o, i.slice(0, a)) : void 0), !t || !(t.required || t.optional)))
        return "";
    }
    if (p.has(t.name())) return "";
    if (c.has(t.name())) continue;
    if (!u.test(i) || !r.every((a) => E.test(a)) || [i, ...r].some((a) => f.test(a))) return "";
    d.push(i, ...r);
  }
  return d.join(" ");
}
function sml(o) {
  let e = s.CLAUDE_CODE_RELAUNCH_RESUME_HINT_FLAGS;
  if (e === void 0) return;
  return (s.unset("CLAUDE_CODE_RELAUNCH_RESUME_HINT_FLAGS"), vDi(o, e.split(" ")) === e ? e : "");
}
function l(o, e) {
  return o.find((d) => d.short === e || d.long === e);
}
export { n_r, rml, mTo, vDi, sml };
