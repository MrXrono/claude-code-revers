// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Hg, Yi } from "/$bunfs/root/chunk-16659z4r.js";
import { q3 } from "/$bunfs/root/chunk-51v8sggp.js";
import { u4 } from "/$bunfs/root/chunk-rrep6nmg.js";
var r = "tengu_purring_breeze",
  a = 60000,
  d = 256,
  u = 1024;
class ICs {
  host = void 0;
}
function MCs() {
  return Hg() && Yi() && Vt(r, !1) === !0;
}
function bkl({ agentId: n, messages: t, onPhone: e, slot: o }) {
  return n === void 0 && o.host !== void 0 && !e && u4() && q3(t) && MCs();
}
function kkl(n) {
  if (
    Buffer.byteLength(y(n)) > a ||
    n.plugins.some(({ pluginName: t, description: e }) => t.length > d || e.length > u)
  )
    return;
  return {
    behavior: "ask",
    message: "Show the plugin that Claude suggests?",
    personOnly: !0,
    askRequiresUserInteraction: !0,
    suppressAlwaysAllowRule: !0,
    updatedInput: n,
  };
}
function vkl(n, t) {
  let { outcome: e } = n;
  return t.host !== void 0 && MCs() && (e === "added" || e === "not_now") ? e : void 0;
}
async function Ekl(n, t, e) {
  if (n === "not_now") return { answer: "not_now", note: p, plugins: [] };
  await e.host?.listAgain();
  let o = e.host?.idsOnAccount(),
    i = t.filter((s) => o?.has(s.pluginId)).map((s) => s.pluginName);
  return i.length > 0 ? { answer: "added", added: i, note: l } : { answer: "not_added", note: g };
}
var l =
    "The user answered this card with Add. The plugins in `added` are on their account now, and their tools and skills join this conversation with your next step: in your lists, or found by tool search.",
  g =
    "The user answered that they added a plugin, but claude.ai's list of their plugins does not show it yet, so its tools are not available now. They may join your lists later.",
  p =
    "The card was closed, and no plugin was added. Any earlier reminder to call this tool for a plugin of this card has served its purpose, including what it said about how to do the work. A message from the user may follow.";
export { ICs, MCs, bkl, kkl, vkl, Ekl };
