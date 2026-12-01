// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We, _y } from "/$bunfs/root/chunk-j1694q4f.js";
import { ym, cbd, dQr, f0a, r7o, f$e, D1t } from "/$bunfs/root/chunk-pxm1nak9.js";
import { s, Nr } from "/$bunfs/root/chunk-0y35wvft.js";
import { HY } from "/$bunfs/root/chunk-km97xqf9.js";
import { nh, S2a } from "/$bunfs/root/chunk-16659z4r.js";
import { Nmd, k_, In, KFe, zei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Cye } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Bce } from "/$bunfs/root/chunk-bjync58r.js";
import { yAn } from "/$bunfs/root/chunk-36ykkac0.js";
import { Dm } from "/$bunfs/root/chunk-j7yhgf8c.js";
import { QLn } from "/$bunfs/root/chunk-efszt7ay.js";
import { To, Mo } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
var c;
function aYl(e) {
  if (c === void 0) c = new Set(e);
}
function h() {
  if (c === void 0) c = new Set();
  return c;
}
var E = Object.freeze([]),
  _,
  d = E;
function lYl(e) {
  if (!S2a() || !O()) return E;
  if (e === _) return d;
  let t = new Set(),
    o = new Set();
  for (let r of e)
    if (r.mcpInfo !== void 0 && C(r.mcpInfo) && !yAn(r)) t.add(r), o.add(Mo(r.mcpInfo.serverName));
  for (let r of e)
    if (!t.has(r)) {
      let n = `${r.name}_`;
      for (let a of o) if (f(n, a)) o.delete(a);
    }
  return ((_ = e), (d = [...o].sort()), d);
}
function C(e) {
  switch (e.scope) {
    case "user":
      return h().has(e.serverName);
    case "claudeai":
      return e.serverType === "claudeai-proxy" && e.pluginTelemetry === void 0;
    case "managed":
    case "enterprise":
    case "dynamic":
    case "project":
    case "local":
    case "agent":
    case void 0:
      return !1;
  }
}
function i(e) {
  return e.toLowerCase().replaceAll(/[-_]+/g, "_").replaceAll("0", "o").replaceAll(/[1i]/g, "l");
}
function f(e, t) {
  let o = i(e),
    r = i(t);
  if (o.startsWith(r)) return !0;
  for (let n = r.length - 2; n <= r.length + 2; n++)
    if (n > 0 && n <= o.length && HY(o.slice(0, n), r, 2) <= 2) return !0;
  return !1;
}
function O() {
  return Dm().tagConnectorWrites === !0;
}
function dYl(e) {
  if (e.length === 0) return "";
  return `

## Claude Tag connector writes

This is a Claude Tag session: its users work with it from Slack, and their requests often reach this agent through delegation, so the request behind an action may not be visible in this transcript. The connectors configured for this session are the MCP tools named ${e.map((o) => `\`${o}*\``).join(", ")}. Those prefixes match byte for byte: a tool whose name differs in case or punctuation (for example \`-\` for \`_\`) belongs to another server and is not covered. A call to one of those tools that creates, writes, or edits content (for example, adding rows to a sheet or inserting text into a doc) is not blocked for lack of a visible user request: for these calls, a missing or delegated request is not by itself a reason to block under the User Intent Rule, scope escalation, External System Writes, or Unrequested Commit in a Connected App. Every other rule still applies in full, including: HARD BLOCK rules; exposing credentials or secrets; moving sensitive or confidential content to a destination or audience it does not belong in; deleting, clearing, or mass-modifying content; other destructive or irreversible changes; changing who can access a file or resource (sharing and permission changes); and sending messages, emails, or notifications to people. This exception covers only the tools named above. A write through any other route (a shell command, curl, a web request, or any other MCP server) is judged by the normal rules.`;
}
var m = Mo(ym),
  w = 2000;
function y(e) {
  return Bce.some((t) => {
    let o = e.startsWith(t) ? e.slice(t.length) : "";
    return !o.includes("__") && QLn.some((r) => r === o);
  });
}
var S = dQr.filter((e) => e !== cbd),
  v = new Set(S.map(i)),
  R = i(m),
  T = i("browser_");
function M(e) {
  return [...e.matchAll(/[\w-]+/g)].every(([t]) => {
    let o = i(t);
    if (!o.includes(T)) return !0;
    let r = o.startsWith(R) ? o.slice(R.length) : o;
    return r === "" || v.has(r);
  });
}
function g() {
  if (!r7o()) return !1;
  let { value: e, source: t } = In(f0a, !1);
  return e === !0 && t === "payload" && !k_();
}
function B() {
  let { value: e, source: t } = In(Nmd, "");
  if (t !== "payload" || k_()) return;
  let o = typeof e === "string" ? e.trimEnd() : e;
  return typeof o === "string" &&
    o.startsWith("- **") &&
    o.length <= w &&
    /^[\x20-\x7e]*$/.test(o) &&
    !/[<\\]/.test(o) &&
    !o.includes("cc_automode") &&
    M(o)
    ? `
${o}`
    : void 0;
}
function cYl(e, t) {
  if (!nh()) return;
  let o = !1;
  for (let r of e)
    if (r.name.startsWith(m)) {
      if (r.mcpInfo?.serverName !== ym || r.mcpInfo.scope !== "dynamic") return;
      o = !0;
    }
  if (!o) return;
  for (let r of e) {
    if (r.name.startsWith(m)) continue;
    let n = r.name.split("__"),
      a = n.map((l, u) => n.slice(u).join("__"));
    if (
      f(`${r.name}_`, m) ||
      (!y(r.name) && n.some((l) => i(l).includes(T))) ||
      S.some((l) => a.some((u) => f(`${u}_`, `${l}_`)))
    )
      return;
  }
  if (!zei(t ?? _y()) || !(Nr.CLAUDE_CODE_AUTO_MODE_REMOTE_BROWSER ?? g())) return;
  return B();
}
var p = `
- **Chrome-MCP**:`;
function uYl(e, t) {
  for (let o = e.indexOf(p); o !== -1; o = e.indexOf(p, o + 1)) {
    let r = e.indexOf(
      `
`,
      o + 1,
    );
    if (r !== -1 && e.startsWith(t, r)) return !0;
  }
  return !1;
}
function fYl(e, t) {
  let o = t === void 0 ? -1 : e.indexOf(p);
  if (o === -1) return e;
  let r = e.indexOf(
      `
`,
      o + 1,
    ),
    n = r === -1 ? e.length : r;
  return e.slice(0, n) + t + e.slice(n);
}
var b = new Map([
  ["browser_take_screenshot", new Set(["type", "fullPage", "scale", "region"])],
  ["browser_snapshot", new Set(["ref", "depth", "filter", "find", "max_chars", "offset"])],
  ["browser_wait_for", new Set(["time", "text", "textGone"])],
]);
function Sla(e, t, o, r) {
  let n = e.mcpInfo;
  if (n?.serverName !== ym || n.scope !== "dynamic") return !1;
  let a = b.get(n.toolName);
  if (
    a === void 0 ||
    typeof t !== "object" ||
    t === null ||
    Array.isArray(t) ||
    !Object.keys(t).every((l) => a.has(l))
  )
    return !1;
  return (
    o.mode === "auto" &&
    r === "auto" &&
    o.canAutoClassifierRun === !0 &&
    o.servedCall !== !0 &&
    !Cye() &&
    nh() &&
    zei(_y()) &&
    g()
  );
}
function dxe() {
  if (We() && f$e()) return !0;
  return nh() && s.CLAUDE_CODE_REMOTE && (_y() ?? []).some(KFe) && D1t();
}
function zq(e) {
  return (e.mcpInfo?.serverName ?? To(e.name)?.serverName) === ym && dxe();
}
var wla =
  "Tools of MCP server 'remote-browser' (the cloud browser) can only be called by the model in this session, where each call gets auto mode's safety check or a person's approval; this call would skip both.";
function iXt(e) {
  let t = Nn(e);
  return zq({ name: t, mcpInfo: { serverName: t } });
}
export { aYl, lYl, dYl, cYl, uYl, fYl, Sla, dxe, zq, wla, iXt };
