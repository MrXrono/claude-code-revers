// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { c } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { US, Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn } from "/$bunfs/root/chunk-2an4mg8z.js";
import { iit, ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { Z2 } from "/$bunfs/root/chunk-nmxv13n0.js";
var o =
    "Browser extension is not connected. The user's last message came from the Claude mobile app, where Claude in Chrome cannot be set up, so give no setup or troubleshooting steps unless they ask. In one or two short sentences, tell them you could not reach Claude in Chrome, then carry on another way if you can (cloud browser or web search, for example), and offer to try again once they are at a computer with Chrome open and the Claude in Chrome extension signed in. Unless they say Chrome is now open, do not call a Claude in Chrome tool again in this reply.",
  $ji =
    "If the user prefers, continue with alternatives (cloud browser, web search, or ask them to do the browser step themselves).",
  Uji =
    " If the user belongs to more than one organization, the extension must also be signed in to the same organization as this conversation. To change the extension's organization, the user logs out in the extension's settings, then logs in and selects this conversation's organization. Logging out erases the shortcuts and scheduled tasks saved in the extension, so suggest it only if the other checks did not help and the user is in more than one organization, and tell the user about that loss first.";
function XEr() {
  let e = `Browser extension is not connected. Chrome on the user's computer could not be reached from this session: that computer may be closed or asleep, Chrome may not be running there, the Claude extension may not be installed there (${Z2}), or this session may not be able to connect to Chrome. Ask the user to make sure that computer is awake and Chrome is open there with the Claude extension, then retry. If it still fails, ask the user to check that the extension is signed in to the same claude.ai account they use here.${Uji}`;
  return Xf() ? `${e} ${$ji}` : e;
}
var Bji =
    "The link between Claude and the user's browser failed on Anthropic's side. The failure says nothing about that browser or the Claude extension. This call did nothing on any page.",
  Wxo = "tengu_twinkly_moler";
function JEr() {
  if ((Tn() || US()) && Xf() && iit(ta().lastTurnClientPlatform) && S("tengu_glowing_pancake", !1))
    return (c("chrome_phone_answer"), o);
  return;
}
function IEl(e) {
  return () => {
    let t = e(),
      n = ta();
    return (n.disconnectedAnswerCount++, n.disconnectedAnswerTexts.add(t), t);
  };
}
function jji() {
  return ta().disconnectedAnswerCount;
}
function QEr(e) {
  return ta().disconnectedAnswerTexts.has(e);
}
function Gxo() {
  let e = ta();
  return e.disconnectedAnswerCount > 0 || e.notConnectedSeenByPriorWorker;
}
function MEl() {
  ta().notConnectedSeenByPriorWorker = !0;
}
export { $ji, Uji, XEr, Bji, Wxo, JEr, IEl, jji, QEr, Gxo, MEl };
