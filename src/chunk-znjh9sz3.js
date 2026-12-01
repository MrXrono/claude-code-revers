// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { Gp, LV, We, Gmo, g5a } from "/$bunfs/root/chunk-j1694q4f.js";
import { _f, ja, In, S, Vt, Alt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { oy, BTe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { kGt } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { nh, HH, Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { eos } from "/$bunfs/root/chunk-km97xqf9.js";
import { Kh } from "/$bunfs/root/chunk-2an4mg8z.js";
import { ONa, fae } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { nv } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { lrn, Ekd, s0n } from "/$bunfs/root/chunk-we8hdwty.js";
import { ll } from "/$bunfs/root/chunk-831b47zw.js";
import { J_ } from "/$bunfs/root/chunk-qxpqdp1b.js";
import { Yse, d6r } from "/$bunfs/root/chunk-t3j4zcrq.js";
import { Do } from "/$bunfs/root/chunk-h56r03bj.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var d = "force";
function a6r() {
  try {
    if (nv()) return !1;
    if (ve() !== "firstParty") return !1;
    let e = fae("ENABLE_TOOL_SEARCH");
    if (e === d) return !0;
    if (ONa() !== d) return !1;
    if (Le(fae("CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS"))) return !1;
    return e === void 0 || !E(e);
  } catch (e) {
    return (t(`isToolSearchForceOverride: settings read failed: ${e}`, { level: "error" }), !1);
  }
}
function E(e) {
  if (e.startsWith("auto:")) {
    let o = oy(e.slice(5));
    return !isNaN(o) && o >= 100;
  }
  return ui(e);
}
function Ska() {
  return !ja() && Yse();
}
function wka() {
  try {
    return (
      nv() &&
      !s.CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS &&
      !Gmo() &&
      lrn("allow_tool_search") === !0 &&
      Ekd() &&
      Ska() &&
      (J_() === "hosted_worker" ? !Kh() && HH() : J_() === "none" && !s.CLAUDE_CODE_REMOTE)
    );
  } catch (e) {
    return (t(`isToolSearchAllowedUnderCompliance: ${e}`, { level: "error" }), !1);
  }
}
function e9s() {
  let e = s0n(),
    o = nv() || ((Gmo() || (e && !eos())) && d6r());
  if (o) g5a();
  return o;
}
function pqo() {
  return e9s() ? !wka() : s.CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS && !a6r();
}
var b =
  'ToolSearch with query "select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp"'.replace(
    /"$/,
    ',mcp__claude-in-chrome__browser_batch"',
  );
function p(e) {
  return e.replace(
    'ToolSearch with query "select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp"',
    b,
  );
}
var _ =
    "Add task-specific tools to the same call when the task obviously needs them: read_console_messages / read_network_requests for debugging, form_input for forms, gif_creator for recordings, javascript_tool for page scripting.",
  m = `# Claude in Chrome browser automation

You have access to browser automation tools (mcp__claude-in-chrome__*) for interacting with web pages in Chrome. Follow these guidelines for effective browser automation.`,
  T = `## Loading deferred tools

If the mcp__claude-in-chrome__* tools are deferred (must be loaded via ToolSearch before use), load every tool you expect to need in ONE ToolSearch call \u2014 the select query accepts a comma-separated list \u2014 never one call per tool. Start with the core set:

${'ToolSearch with query "select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp"'}

${_}`,
  h = `## GIF recording

When performing multi-step browser interactions that the user may want to review or share, use mcp__claude-in-chrome__gif_creator to record them.

You must ALWAYS:
* Capture extra frames before and after taking actions to ensure smooth playback
* Name the file meaningfully to help the user identify it later (e.g., "login_process.gif")

## Console log debugging

You can use mcp__claude-in-chrome__read_console_messages to read console output. Console output may be verbose. If you are looking for specific log entries, use the 'pattern' parameter with a regex-compatible pattern. This filters results efficiently and avoids overwhelming output. For example, use pattern: "[MyApp]" to filter for application-specific logs rather than reading all console output.

## Alerts and dialogs

IMPORTANT: Do not trigger JavaScript alerts, confirms, prompts, or browser modal dialogs through your actions. These browser dialogs block all further browser events and will prevent the extension from receiving any subsequent commands. Instead, when possible, use console.log for debugging and then use the mcp__claude-in-chrome__read_console_messages tool to read those log messages. If a page has dialog-triggering elements:
1. Avoid clicking buttons or links that may trigger alerts (e.g., "Delete" buttons with confirmation dialogs)
2. If you must interact with such elements, warn the user first that this may interrupt the session
3. Use mcp__claude-in-chrome__javascript_tool to check for and dismiss any existing dialogs before proceeding

If you accidentally trigger a dialog and lose responsiveness, inform the user they need to manually dismiss it in the browser.

## Avoid rabbit holes and loops

When using browser automation tools, stay focused on the specific task. If you encounter any of the following, stop and ask the user for guidance:
- Unexpected complexity or tangential browser exploration
- Browser tool calls failing or returning errors after 2-3 attempts
- No response from the browser extension
- Page elements not responding to clicks or input
- Pages not loading or timing out
- Unable to complete the browser task despite multiple approaches

Explain what you attempted, what went wrong, and ask how the user would like to proceed. Do not keep retrying the same failing browser action or explore unrelated pages without checking in first.

## Tab context and session startup

IMPORTANT: At the start of each browser automation session, call mcp__claude-in-chrome__tabs_context_mcp first to get information about the user's current browser tabs. Use this context to understand what the user might want to work with before creating new tabs.

Never reuse tab IDs from a previous/other session. Follow these guidelines:
1. Only reuse an existing tab if the user explicitly asks to work with it
2. Otherwise, create a new tab with mcp__claude-in-chrome__tabs_create_mcp
3. If a tool returns an error indicating the tab doesn't exist or is invalid, call tabs_context_mcp to get fresh tab IDs
4. When a tab is closed by the user or a navigation error occurs, call tabs_context_mcp to see what tabs are available`,
  y = `${m}

${T}

${h}`,
  O = `${m}

${h}`,
  Wsd = `**IMPORTANT: If the Chrome browser tools are deferred (must be loaded via ToolSearch before use), load them with ToolSearch before calling them, and batch every tool you expect to need into ONE ToolSearch call (the select query accepts a comma-separated list). Do NOT load tools one at a time; each separate ToolSearch call wastes a full round-trip.**

Start a browser task whose tools are not yet loaded with a single call loading the core set:

ToolSearch with query "select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__read_page,mcp__claude-in-chrome__tabs_create_mcp,mcp__claude-in-chrome__tabs_close_mcp"

${_} Only issue a second ToolSearch if the task later needs a tool you did not anticipate.`;
function VZt(e) {
  return e ? y : O;
}
function t9s(e, o) {
  let r = /^claude-([a-z]+)-(\d+(?:-\d+)*)$/.exec(e),
    n = r?.[1],
    a = r?.[2];
  if (!n || !a) return !1;
  let l = o.find(([i]) => i === n)?.[1];
  if (!l) return !1;
  let u = a.split("-").map(Number);
  for (let i = 0; i < Math.max(u.length, l.length); i++) {
    let f = (u[i] ?? 0) - (l[i] ?? 0);
    if (f !== 0) return f > 0;
  }
  return !0;
}
function bka(e) {
  if (!e.startsWith("auto:")) return null;
  let o = e.slice(5),
    r = oy(o);
  if (isNaN(r))
    return (
      t(`Invalid ENABLE_TOOL_SEARCH value "${e}": expected auto:N where N is a number.`), null
    );
  return Math.max(0, Math.min(100, r));
}
function w(e) {
  if (!e) return !1;
  return e === "auto" || e.startsWith("auto:");
}
function Lce() {
  if (pqo()) return "standard";
  if (a6r()) return "tst";
  let e = process.env.ENABLE_TOOL_SEARCH,
    o = e ? bka(e) : null;
  if (o === 0) return "tst";
  if (o === 100) return "standard";
  if (w(e)) return "tst-auto";
  if (Le(e)) return "tst";
  if (ui(e)) return "standard";
  return "tst";
}
var C = [
    "claude-3-opus",
    "claude-3-sonnet",
    "claude-3-haiku",
    "claude-3-5-sonnet",
    "claude-3-5-haiku",
    "claude-3-7-sonnet",
  ],
  A = [
    ["opus", [4, 5]],
    ["sonnet", [4, 5]],
    ["haiku", [4, 5]],
  ];
function Nke(e) {
  if (ve() !== "vertex") return !1;
  let o = Do(e).replace(/[@-]\d{8}$/, "");
  if (/^claude-3(-|$)/.test(o)) return !0;
  return /^claude-(opus|sonnet|haiku)-\d/.test(o) && !t9s(o, A);
}
function R() {
  try {
    let e = S("tengu_tool_search_unsupported_models", null);
    if (Array.isArray(e)) return e;
  } catch {}
  return C;
}
var c = [];
function x(e) {
  if (!k(e)) return e;
  let o = Gp(),
    r = o !== void 0 ? o : LV();
  if (typeof r === "string") {
    let n = r.toLowerCase();
    for (let a of Object.keys(e))
      if (a !== "*" && a.length > 0 && n.includes(a.toLowerCase())) return e[a];
  }
  return e["*"];
}
function tH() {
  let e = new Set();
  try {
    let o = x(S("tengu_non_deferrable_builtins", null));
    if (Array.isArray(o)) {
      for (let r of o) if (typeof r === "string") e.add(r);
    }
  } catch {}
  try {
    let o = Alt("non_deferrable_builtins");
    if (Array.isArray(o)) {
      for (let r of o) if (typeof r === "string") e.add(r);
    }
  } catch {}
  if (e.size === 0) return c;
  return [...e];
}
function Gsd() {
  return Vt("tengu_shiny_stardust", !1);
}
var g = new Map(),
  kka = 400;
function mqo() {
  let e = Vt("tengu_snug_nautilus", null);
  if (typeof e !== "object" || e === null || !("whenToUse" in e) || e.whenToUse !== !0)
    return { whenToUse: !1, defer: c, sentences: g };
  return {
    whenToUse: !0,
    defer:
      "defer" in e && Array.isArray(e.defer) ? e.defer.filter((o) => typeof o === "string") : c,
    sentences:
      "sentences" in e && typeof e.sentences === "object" && e.sentences !== null
        ? new Map(
            Object.entries(e.sentences).flatMap(([o, r]) => {
              let n = kGt(r);
              return n !== null && n.length <= kka ? [[o, n]] : [];
            }),
          )
        : g,
  };
}
var L = "tengu_drifting_heron";
function zsd() {
  return Vt(L, !0) !== !1;
}
function Ksd(e) {
  return We() && e(Gp());
}
var v = "tengu_fancy_milner";
function n9s() {
  return _f() && Vt(v, !0) !== !1;
}
function qZt(e) {
  let o = e.toLowerCase(),
    r = R();
  for (let n of r) if (o.includes(n.toLowerCase())) return !1;
  return !0;
}
function Hce(e) {
  if (qZt(e)) return !0;
  let o = S("tengu_swift_pelican", null);
  return ve() === "firstParty" && Array.isArray(o) && BTe(e, o);
}
function Zit(e) {
  let o = p(e);
  return o !== e && Vt("tengu_tranquil_starlight", !1) ? o : e;
}
function j_() {
  let e = Lce();
  if (e === "standard") {
    if (ll().claim("tool_search_optimistic_decision"))
      t(
        `[ToolSearch:optimistic] mode=${e}, ENABLE_TOOL_SEARCH=${s.ENABLE_TOOL_SEARCH}, result=false`,
      );
    return !1;
  }
  if (ll().claim("tool_search_optimistic_decision"))
    t(`[ToolSearch:optimistic] mode=${e}, ENABLE_TOOL_SEARCH=${s.ENABLE_TOOL_SEARCH}, result=true`);
  return !0;
}
function o9s() {
  return S("tengu_surface_failed_mcp_servers", !0);
}
function l$t() {
  let e = s.CLAUDE_CODE_SORTED_OTTER;
  if (e !== void 0) return e;
  return S("tengu_sorted_otter", !1);
}
function Vsd() {
  let { value: e, source: o } = In("tengu_precious_koala", "off"),
    r = typeof e === "string" ? e.trim().toLowerCase() : e,
    n = nh();
  return { inForce: r === "everywhere" || (r === "hosted" && n), flagSource: o, coworkSurface: n };
}
function qsd() {
  return S("tengu_modular_marble", !1) === !0;
}
function Ysd() {
  return Xf() && S("tengu_sunny_perlis", !1) === !0;
}
export {
  a6r,
  Ska,
  wka,
  e9s,
  pqo,
  Wsd,
  VZt,
  t9s,
  bka,
  Lce,
  Nke,
  tH,
  Gsd,
  kka,
  mqo,
  zsd,
  Ksd,
  n9s,
  qZt,
  Hce,
  Zit,
  j_,
  o9s,
  l$t,
  Vsd,
  qsd,
  Ysd,
};
