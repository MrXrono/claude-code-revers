// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
var a = new Set([
    "--prefill",
    "--prefill-b64",
    "--deep-link-repo",
    "--deep-link-last-fetch",
    "--deep-link-cwd-b64",
    "--handle-uri",
    "--settings",
    "--managed-settings",
    "--initialize-fields",
    "--setting-sources",
    "--client-data-url",
    "--watch-artifact",
    "--watch-artifact-no-autoreact",
    "--team-name",
    "--agent-id",
    "--agent-name",
    "--agent-color",
    "--parent-session-id",
    "--lead-verify-key",
    "--agent-type",
    "--model",
    "--launch-model-request",
    "--agent",
    "--routine",
    "--effort",
    "--fast-mode",
    "--permission-mode",
    "--inherit-permission-mode",
    "--proactivity",
    "--debug-file",
    "--system-prompt",
    "--system-prompt-file",
    "--append-system-prompt",
    "--append-system-prompt-file",
    "--system-prompt-snapshot",
    "--append-subagent-system-prompt",
    "--append-subagent-system-prompt-file",
    "--plan-mode-instructions",
    "--permission-prompt-tool",
    "--permission-prompts",
    "--json-schema",
    "--fallback-model",
    "--advisor",
    "--agents",
    "--name",
    "-n",
    "--allowedTools",
    "--allowed-tools",
    "--disallowedTools",
    "--disallowed-tools",
    "--tools",
    "--add-dir",
    "--mcp-config",
    "--betas",
    "--file",
    "--channels",
    "--dangerously-load-development-channels",
    "--plugin-dir",
    "--plugin-dir-no-mcp",
    "--plugin-url",
    "--remote-control-session-name-prefix",
    "--exec",
    "-m",
    "--sdk-url",
    "--thinking",
    "--thinking-display",
    "--max-thinking-tokens",
    "--max-turns",
    "--max-budget-usd",
    "--task-budget",
    "--autocompact",
    "--rewind-files",
    "--resume-session-at",
    "--resume-drops-turn",
    "--workload",
    "--output-format",
    "--input-format",
    "--teammate-mode",
    "--messaging-socket-path",
    "--session-id",
    "--environment",
    "--pool",
    "--ref",
    "--on-branch",
    "--correlation-id",
    "--metadata",
    "--forward-home-settings",
    "--project-config-root",
    "--instruction-dirs",
    "--attach-serve",
    "--runner-declares",
    "--session-began-as-copy",
    ...[],
  ]),
  tft = new Set([
    "--allowedTools",
    "--allowed-tools",
    "--disallowedTools",
    "--disallowed-tools",
    "--tools",
    "--add-dir",
    "--mcp-config",
    "--betas",
    "--file",
    "--channels",
    "--dangerously-load-development-channels",
  ]),
  l = new Set([
    "-d",
    "--debug",
    "-r",
    "--resume",
    "--from-pr",
    "-w",
    "--worktree",
    "--teleport",
    "--cloud",
    "--remote",
    "--project",
    "--remote-control",
    "--rc",
    "--prompt-suggestions",
  ]);
function rle(e, n) {
  let t = e[n];
  if (t !== void 0 && l.has(t)) {
    let o = e[n + 1];
    return o !== void 0 && !XTe(o) ? n + 1 : n;
  }
  if (t === void 0 || !a.has(t)) return n;
  let r = n + 1;
  if (tft.has(t)) while (r + 1 < e.length && !XTe(e[r + 1])) r++;
  return r;
}
function XTe(e) {
  return e.length > 1 && e.startsWith("-");
}
function by(e, n = process.argv) {
  return hee(e, n).at(-1);
}
function hee(e, n = process.argv) {
  return d(e, n).map((t) => t.value);
}
function U5a(e, n) {
  return new Set(d(e, n).flatMap((t) => t.indices));
}
function d(e, n) {
  let t = [];
  for (let r = 0; r < n.length; r++) {
    let o = n[r];
    if (o === "--") break;
    if (o?.startsWith(`${e}=`)) {
      t.push({ value: o.slice(e.length + 1), indices: [r] });
      continue;
    }
    if (o === e && r + 1 < n.length) {
      t.push({ value: n[r + 1], indices: [r, r + 1] }), r++;
      continue;
    }
    r = rle(n, r);
  }
  return t;
}
function hA(e, n = process.argv) {
  return Kfe((t) => t === e, n) !== -1;
}
function I5d(e) {
  return hA("--bg", e) || hA("--background", e);
}
function J_e(e = process.argv.slice(2)) {
  return c(e) || !process.stdout.isTTY;
}
function c(e) {
  let n = hA("-p", e) || hA("--print", e),
    t = hA("--init-only", e);
  return n || t || mmi(e);
}
function mmi(e) {
  return Kfe((n) => n.startsWith("--sdk-url"), e) !== -1;
}
function Kfe(e, n = process.argv) {
  for (let t = 0; t < n.length; t++) {
    let r = n[t];
    if (r === "--") break;
    if (r !== void 0 && e(r)) return t;
    t = rle(n, t);
  }
  return -1;
}
function dor(e) {
  let n = e.indexOf("--"),
    t = n === -1 ? e : e.slice(0, n),
    r = [];
  for (let o = 0; o < t.length; o++) {
    let s = t[o];
    r.push(a.has(s) && o + 1 < t.length ? `${s}=${t[o + 1]}` : s), (o = rle(t, o));
  }
  return r;
}
function cor(e = process.argv.slice(2)) {
  let n = fRt(e);
  return n === -1 ? void 0 : e[n];
}
function fRt(e) {
  for (let n = 0; n < e.length; n++) {
    let t = e[n];
    if (t === "--") return n + 1 < e.length ? n + 1 : -1;
    if (!XTe(t)) return n;
    n = rle(e, n);
  }
  return -1;
}
var u = new Set(["attach", "logs", "stop", "kill", "respawn", "rm"]),
  hmi = new Set([
    ...u,
    "daemon",
    "remote",
    "sync",
    "bridge",
    "self-hosted-runner",
    "self-hosted-agent-proxy",
  ]),
  g = new Set([
    "-p",
    "--print",
    "--bg",
    "--background",
    "--routine",
    "-h",
    "--help",
    "-v",
    "-V",
    "--version",
  ]),
  f = new Set([
    "-d2e",
    "--debug-to-stderr",
    "--verbose",
    "-p",
    "--print",
    "--bare",
    "--safe-mode",
    "--init",
    "--init-only",
    "--maintenance",
    "--include-hook-events",
    "--include-partial-messages",
    "--forward-subagent-text",
    "--session-mirror",
    "--await-claim",
    "--hold-repository-while-parked",
    "--await-initialize",
    "--managed-settings-in-initialize",
    "--dangerously-skip-permissions",
    "--allow-dangerously-skip-permissions",
    "--replay-user-messages",
    "--host-auth-is-org-sign-in",
    "--enable-auth-status",
    "--restricted",
    "--allow-other-models",
    "--exclude-dynamic-system-prompt-sections",
    "--include-unsupported-models",
    "-c",
    "--continue",
    "--fork-session",
    "--deep-link-origin",
    "--no-session-persistence",
    "--reply-on-resume",
    "--ide",
    "--desktop",
    "--strict-mcp-config",
    "--disable-slash-commands",
    "--chrome",
    "--no-chrome",
    "--tmux",
    "--enable-auto-mode",
    "--bg",
    "--background",
    "--agents-view-if-allowed",
    "--brief",
    "--ax-screen-reader",
    "--plan-mode-required",
    "--hard-fail",
    ...[],
  ]),
  m = new Set(["--exec", "-m", "--handle-uri"]),
  h = /^[a-f0-9]{8}$/;
function B5a(e = process.argv.slice(2), { behindRootOptions: n = !0 } = {}) {
  let t = fRt(e);
  if (t === -1 || !u.has(e[t])) return -1;
  if (t === 0) return 0;
  if (!n || e[t - 1] === "--") return -1;
  let r = e[t + 1],
    o = r;
  if (r === void 0 || !(h.test(r) || (e[t] === "respawn" && r === "--all"))) return -1;
  for (let s = 0; s < t; s = rle(e, s) + 1) {
    let i = e[s];
    if (y(i) || !p(i)) return -1;
  }
  return t;
}
function p(e) {
  if (f.has(e)) return !0;
  let n = e.indexOf("="),
    t = n === -1 ? e : e.slice(0, n);
  return (a.has(t) && !m.has(t)) || l.has(t);
}
function y(e) {
  return g.has(e) || e.startsWith("--routine=") || /^-[A-Za-z]{2,}$/.test(e);
}
function uor(e) {
  return e.startsWith("cc://") || e.startsWith("cc+unix://");
}
function j5a(e = process.argv.slice(2)) {
  if (e.some((n) => n === "--help" || /^-[^-]*h/.test(n))) return !0;
  for (let n = 0; n < e.length; n = rle(e, n) + 1) if (!p(e[n])) return !0;
  return !1;
}
function QJe(e = process.argv.slice(2)) {
  let n = adn(e);
  return !(
    process.stdout.isTTY ||
    c(n) ||
    by("--input-format", n) === "stream-json" ||
    by("--output-format", n) === "stream-json"
  );
}
function pho(e = process.argv.slice(2)) {
  if (!QJe(e)) return [];
  let n = adn(e),
    t = [];
  for (let r = 0; r < n.length; r = rle(n, r) + 1) {
    let o = n[r];
    if (o === "--" || !XTe(o)) break;
    if (l.has(o) || tft.has(o)) {
      let s = r + (tft.has(o) ? 2 : 1);
      for (let i of n.slice(s, rle(n, r) + 1)) t.push({ flag: o, word: i });
    }
  }
  return t;
}
function mho(e = process.argv.slice(2)) {
  if (!QJe(e)) return [];
  let n = adn(e),
    t = [];
  for (let r = 0; r < n.length; r = rle(n, r) + 1) {
    let o = n[r];
    if (o === "--" || !XTe(o)) break;
    let s = /^-d=?([a-zA-Z][a-zA-Z-]*|\/.+)$/s.exec(o)?.[1];
    if (s !== void 0) t.push(s);
  }
  return t;
}
function adn(e) {
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = b(e[t]),
      o = e.slice(t + 1),
      s = rle([r.at(-1), ...o], 0);
    n.push(...r, ...o.slice(0, s)), (t += s);
  }
  return n;
}
function b(e) {
  if (!/^-[A-Za-z]{2,}$/.test(e)) return [e];
  let n = Array.from(e.slice(1), (r) => `-${r}`),
    t = n.findIndex((r) => a.has(r) || l.has(r));
  return t === -1 || t === n.length - 1 ? n : n.slice(0, t).concat(`${n[t]}=${e.slice(t + 2)}`);
}
var x = /^-|^[A-Za-z][A-Za-z0-9+.-]+:\/\//;
function sle(e) {
  return !x.test(e) && !e.includes("\x00");
}
function hC(e, n) {
  if (!n) return [];
  return sle(n) ? [e, n] : [`${e}=${n}`];
}
export {
  tft,
  rle,
  XTe,
  by,
  hee,
  U5a,
  hA,
  I5d,
  J_e,
  mmi,
  Kfe,
  dor,
  cor,
  fRt,
  hmi,
  B5a,
  uor,
  j5a,
  QJe,
  pho,
  mho,
  adn,
  sle,
  hC,
};
