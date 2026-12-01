// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { US, Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { ym } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { q3 } from "/$bunfs/root/chunk-51v8sggp.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { kN } from "/$bunfs/root/chunk-pctghnyc.js";
import { Dx, _kt } from "/$bunfs/root/chunk-bjync58r.js";
import { YEr, PEl } from "/$bunfs/root/chunk-f0s8hjjz.js";
import { JEr, QEr } from "/$bunfs/root/chunk-kb01eamh.js";
import { Z2 } from "/$bunfs/root/chunk-nmxv13n0.js";
import { y0t } from "/$bunfs/root/chunk-w8e0a1b2.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
import { dp } from "/$bunfs/root/chunk-n6wq2tta.js";
var w =
    "Browser extension is not connected. The user's app may now be showing a card that sets up a browser for Claude. In one or two short sentences, tell them that you need a browser for this, and that they can set up the Claude desktop app or Claude in Chrome in the card below. Give no links or other installation steps, and stop until they reply.",
  m = `Browser extension is not connected. Continue the task in the built-in browser now, with no Chrome setup steps, unless the user asked for Chrome in this conversation, by name or by description (a saved Preferred browser setting does not count), or the task needs something only their Chrome has, such as an open tab. In that case, tell them briefly that Chrome is not connected and that to connect it they open Chrome with the extension (${Z2}) signed in to this Claude account, offer the built-in browser unless they refused it or it cannot help, and stop until they reply.`,
  f = `${y0t}chrome-no-browser`,
  E = new Set(["no_extension_selected", "not_connected"]),
  vEl = "relay_unreachable";
function h({
  agentId: e,
  allowGivenBy: o,
  messages: n,
  toolUseId: t,
  options: { messageClientPlatform: r, refreshTools: d, tools: a },
}) {
  if (e !== void 0 || !(Tn() || US()) || !Xf() || (r !== "web_claude_ai" && r !== "desktop_app"))
    return;
  let l = r === "desktop_app" && S("tengu_cheerful_orbit", !1),
    u = (q3(n) || (o?.toolUseId === t && o?.approver === "user")) && S("tengu_memoized_owl", !1);
  if (!l && !u) return;
  let p = (d?.() ?? a).filter((i) => (Dx(i.name) && !i.name.startsWith(kN)) || dp(i, ym));
  if (p.length === 0) return u ? w : void 0;
  return l && p.every((i) => _kt(i.name)) ? m : void 0;
}
function C(e) {
  return (c(e === m ? "chrome_built_in_browser_answer" : "chrome_setup_card_answer"), e);
}
async function Nji(e, o) {
  let [n, ...t] = e.content ?? [],
    r =
      n?.type === "text" &&
      t.length === 0 &&
      QEr(n.text) &&
      !ta().bridgeBinding?.context.getPersistedDeviceId?.()
        ? h(o)
        : void 0;
  if (r === void 0 || !(await PEl())) return e;
  return { content: [{ type: "text", text: C(r) }] };
}
function gRs(e) {
  return e?.[f] === !0 || E.has(e?.toolCallFailureCause);
}
function Fji(e, o) {
  if (!gRs(e)) return;
  let n = JEr();
  if (n !== void 0) return n;
  let t =
    e?.[f] === !0 && !ta().browserHints?.preferredDeviceId && !s.CLAUDE_CHROME_PAIRED_DEVICE_ID
      ? h(o)
      : void 0;
  if (t === void 0) return;
  return C(t);
}
function EEl(e, o, n) {
  if (US() && o?.toolCallFailureCause !== void 0) YEr(!1);
  let t = Fji(o, n);
  return t === void 0 ? e : [{ type: "text", text: t }];
}
var _ = "Claude in Chrome: the session already uses the picked browser";
async function BEr(e, o, n, { mode: t, modeBeforeRewrite: r, mcpAskForTools: d }, a) {
  return e === "select_browser" &&
    typeof o.deviceId === "string" &&
    Object.keys(o).length === 1 &&
    n.toolUseId !== void 0 &&
    n.permissionRound !== void 0 &&
    (t === "default" || t === "acceptEdits") &&
    r === void 0 &&
    d?.[Ta]?.includes(e) !== !0 &&
    Xf() &&
    (await a()) === o.deviceId
    ? { behavior: "allow", updatedInput: o, decisionReason: { type: "other", reason: _ } }
    : void 0;
}
function jEr(e, o) {
  let n = e?.pipeline?.result;
  if (
    n?.behavior !== "allow" ||
    n.decisionReason?.type !== "other" ||
    n.decisionReason.reason !== _
  )
    return;
  return (
    c("chrome_unchanged_pick"),
    {
      data: `The browser with deviceId ${String(o.deviceId)} is already the one in use, so nothing changed. Call select_browser only to change to another browser.`,
    }
  );
}
export { vEl, Nji, gRs, Fji, EEl, BEr, jEr };
