// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Fe } from "/$bunfs/root/chunk-kbnndrp8.js";
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { XW, Wut } from "/$bunfs/root/chunk-j1694q4f.js";
import { cn } from "/$bunfs/root/chunk-8e8ebty4.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Yne, ilo, XA, Xne, Ot } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { iA } from "/$bunfs/root/chunk-fec5znh0.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Si } from "/$bunfs/root/chunk-jtwnzrr9.js";
import { qR, Um } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ynt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { pm } from "/$bunfs/root/chunk-abj28dzx.js";
import { rZe } from "/$bunfs/root/chunk-kftz4836.js";
import { Xjn, Jjn } from "/$bunfs/root/chunk-ar0scp6e.js";
import { DBe, rEi, iDe } from "/$bunfs/root/chunk-4ac1x6qr.js";
import { Bcr } from "/$bunfs/root/chunk-gn94wk9w.js";
import { shs, av, $wo, Uwo } from "/$bunfs/root/chunk-55syv7rt.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
import { sl } from "/$bunfs/root/chunk-x83fnzv5.js";
var N = {
  feature: "remote_control_workspace_trust",
  name: "Remote Control",
  command: "claude rc",
  opening:
    "Remote Control starts Claude Code sessions in this folder, driven from your other devices:",
  grant:
    "Sessions started here can read, edit, and execute files, and this folder's project settings (hooks, MCP servers, permission rules, helper commands) apply to them.",
  unattendedRemedy: "",
};
function oEi() {
  return process.stdin.isTTY === !0 && process.stdout.isTTY === !0 && !ynt() && !Le(Si(pm(), "CI"));
}
async function Mjd({
  dir: r,
  isHomeDir: o,
  canPrompt: s,
  storageV5: n,
  asker: e = N,
  input: T = process.stdin,
  answerGraceMs: y = DBe,
  answerTimeoutMs: w,
  screen: d = F(),
}) {
  let u = Yne(r),
    h = XA(u),
    S = Xne(u),
    i =
      (o
        ? `Error: Workspace not trusted. ${u} is your home directory, and for security home-directory trust is never saved, so running \`claude\` here first won't help. Run \`${e.command}\` from a project directory instead (run \`claude\` there once to accept the trust dialog).`
        : `Error: Workspace not trusted. Please run \`claude\` in ${u} first to review and accept the workspace trust dialog.`) +
      e.unattendedRemedy;
  if (!s) return (m(e.feature, "cannot_ask"), { trusted: !1, reason: "no_prompt", message: i });
  let f = qR(r),
    g = !o && f !== null && !iA(f, cn(r)),
    p = [
      "",
      e.opening,
      `  ${h}`,
      "",
      `Quick safety check: is this a project you created or one you trust? ${e.grant}`,
    ],
    v = [
      ...(g
        ? [
            `This folder is part of the repository at ${ilo(XA(f))}; trusting it trusts that whole repository, including when you run \`claude\` there.`,
          ]
        : []),
      ...(o
        ? ["This is your home directory, so trust lasts for this run only and is not saved."]
        : []),
      "Security guide: https://code.claude.com/docs/en/security",
    ],
    l = `Trust ${S}?`,
    k = U(D(r), d, d === void 0 ? 0 : b([...p, ...v, rEi, `${l} [y/N] `], d.columns));
  if (k === "too_small" && d !== void 0)
    return (
      m(e.feature, "terminal_too_small"),
      { trusted: !1, reason: "no_prompt", message: L(d, u, o, e.command) }
    );
  let M = k === "too_small" ? [] : k,
    W = [...p, ...M, ...v]
      .map(
        (R) => `${R}
`,
      )
      .join("");
  process.stdout.write(W);
  let _ = w === void 0 ? void 0 : xr(void 0, { timeoutMs: w, refTimer: !0 }),
    x = await iDe(l, T, { ignoreAnswersWithinMs: y, reaskPreamble: W, signal: _?.signal }).finally(
      () => _?.cleanup(),
    );
  if (_?.signal.aborted === !0)
    return (
      m(e.feature, "no_answer"),
      {
        trusted: !1,
        reason: "no_prompt",
        message: `
No answer in time.
${i}`,
      }
    );
  if (!x)
    return (
      a(e.feature, "declined"),
      {
        trusted: !1,
        reason: "declined",
        message: `${e.name} did not start: ${u} is not trusted. Run \`${e.command}\` again to trust it.`,
      }
    );
  let E = await rZe(r, n).catch(
      (R) => (t(`[bridge:init] persisting workspace trust failed: ${R}`, { level: "error" }), !1),
    ),
    A = o || Wut();
  if (!E && !A)
    process.stderr.write(`Couldn't save that choice to your Claude Code config, so you'll be asked again next time.
`),
      a(e.feature, "not_saved");
  else c(e.feature, { saved: E });
  return (XW(!0), { trusted: !0 });
}
function D(r) {
  let o = Bcr(r),
    s = Um(),
    {
      allowRules: n,
      additionalDirectories: e,
      hookSources: T,
      commandHelperSources: y,
    } = s ? B(o) : o,
    w = (l) => (s ? l.filter((k) => k !== C) : l),
    d = Jjn(),
    u = Xjn(),
    h = Object.keys(u.servers),
    S = h.map(shs).filter((l) => l.length > 0),
    i = w(Uwo()),
    f = w($wo()),
    g = [],
    p = (l) => g.push({ text: l, endsInList: !1 }),
    v = (l) => g.push({ text: l, endsInList: !0 });
  if (y.length > 0)
    p(
      `This folder runs credential helper commands (apiKeyHelper, awsAuthRefresh and the like), declared in ${av(y)}`,
    );
  if (d.length > 0)
    p(`This folder runs commands to mint HTTP headers (headersHelper), declared in ${av(d)}`);
  if (i.length > 0)
    p(
      `This folder sets environment variables for every session here (they can redirect requests and credentials, or change which programs run), declared in ${av(i)}`,
    );
  if (T.length > 0) p(`This folder configures hooks that run commands, declared in ${av(T)}`);
  if (u.hasUnreadFile)
    p(
      "Couldn't check a .mcp.json path in this folder or above it, so any MCP servers it declares aren't listed. Sessions started here may launch them without asking",
    );
  if (h.length > 0)
    v(
      `Sessions started here launch, without asking, ${h.length} ${P(h.length, "MCP server")} from .mcp.json files in this folder or above it: ` +
        (S.length > 0 ? av(S, 8) : "(server names contain unprintable characters)"),
    );
  if (n.sources.length > 0)
    v(
      `This folder pre-approves ${n.rawCount} ${P(n.rawCount, "tool permission")} in ${av(n.sources)}: ` +
        (n.rules.length > 0 ? av(n.rules, 8) : "(rule names contain unprintable characters)"),
    );
  if (e.sources.length > 0)
    v(
      `This folder adds ${e.rawCount} ${P(e.rawCount, "directory", "directories")} to the workspace in ${av(e.sources)}: ` +
        (e.dirs.length > 0 ? av(e.dirs, 6) : "(directory names contain unprintable characters)"),
    );
  if (f.length > 0)
    p(
      `This folder changes where automatic memory is written (autoMemoryDirectory), declared in ${av(f)}`,
    );
  return g.length === 0
    ? []
    : [...g.map((l) => ({ ...l, text: `  ${Fe.warning} ${l.text}` })), { text: j, endsInList: !1 }];
}
var j = "These will apply without asking. Only proceed if you trust this configuration.";
function F() {
  if (process.stdout.isTTY !== !0) return;
  let { rows: r, columns: o } = process.stdout;
  return r > 0 && o > 0 ? { rows: r, columns: o } : { rows: 24, columns: 80, assumed: !0 };
}
function L(r, o, s, n) {
  let e = s ? "." : ", or run `claude` there once to review the trust dialog.";
  return r.assumed === !0
    ? `Error: Workspace not trusted. This terminal did not report its size, so the warnings for ${o} can't be fitted to the screen. Run \`${n}\` again in a normal terminal window${e}`
    : `Error: Workspace not trusted. This terminal (${r.columns} columns \xD7 ${r.rows} rows) is too small to show what trusting ${o} turns on. Enlarge it and run \`${n}\` again${e}`;
}
function b(r, o) {
  let s = Math.max(1, o - 1);
  return r.reduce((n, e) => n + Math.max(1, Math.ceil(O(e) / s)), 0);
}
function O(r) {
  let o = 0;
  for (let s of r) o += s.charCodeAt(0) < 128 ? 1 : 2;
  return Math.max(o, ie(r));
}
var I = 3;
function z(r, o, s) {
  let n = o * Math.max(1, s - 1) - 1,
    e = Ot(r, n);
  while (b([e], s) > o && n > 1) (n -= Math.max(1, Math.ceil(n / 10))), (e = Ot(r, n));
  return e;
}
function U(r, o, s) {
  if (o === void 0) return r.map((i) => i.text);
  let { rows: n, columns: e } = o;
  if (s > n || (o.assumed === !0 && r.length > 0)) return "too_small";
  if (r.length === 0) return [];
  let T = sl(r).text,
    y = r.slice(0, -1).map((i) => (i.endsInList ? z(i.text, I, e) : i.text)),
    w = n - s - b([T], e),
    d = (i) =>
      `  ${Fe.warning} ${i} more ${i === 1 ? "warning doesn't" : "warnings don't"} fit on this screen: read this folder's .claude/settings.json and .claude/settings.local.json, and the .mcp.json files here or above, before answering`,
    u = [],
    h = 0;
  for (let [i, f] of y.entries()) {
    let g = y.slice(i);
    if (h + b(g, e) <= w) {
      u.push(...g);
      break;
    }
    let p = b([d(g.length - 1)], e);
    if (h + b([f], e) + p > w) break;
    u.push(f), (h += b([f], e));
  }
  if (u.length === 0) return "too_small";
  let S = y.length - u.length;
  return [...u, ...(S > 0 ? [d(S)] : []), T];
}
var C = ".claude/settings.json";
function B(r) {
  let o = (n) => n.length > 0 && n.every((e) => e === C),
    s = (n) => n !== C;
  return {
    settingsFiles: r.settingsFiles,
    allowRules: o(r.allowRules.sources) ? { rules: [], sources: [], rawCount: 0 } : r.allowRules,
    additionalDirectories: o(r.additionalDirectories.sources)
      ? { dirs: [], sources: [], rawCount: 0 }
      : r.additionalDirectories,
    hookSources: r.hookSources.filter(s),
    commandHelperSources: r.commandHelperSources.filter(s),
  };
}
export { oEi, Mjd };
