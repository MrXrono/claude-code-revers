// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Dti } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { yLt, Dn } from "/$bunfs/root/chunk-vtkgx540.js";
import { Bg } from "/$bunfs/root/chunk-px5mn7p7.js";
class SG extends Error {
  subtype;
  constructor(e, t) {
    super(
      `control_request '${e}' got no response after ${t / 1000}s \u2014 the worker may still apply it`,
    );
    this.subtype = e;
  }
}
class W5e extends Error {
  subtype;
  constructor(e) {
    super("Request was not delivered to the cloud session");
    this.subtype = e;
  }
}
class $yt extends W5e {
  message = "the session is paused; send a message to resume it";
  name = "";
}
class ikn extends Error {
  errorCode;
  constructor(e, t) {
    super(e);
    this.errorCode = t;
  }
}
function ZF(e) {
  if (e instanceof Ie) return "aborted";
  if (e instanceof SG) return "timeout";
  if (e instanceof W5e) return "not_delivered";
  if (
    e instanceof Error &&
    (e.message.endsWith("Disconnected") || e.message.endsWith("Connection to remote lost"))
  )
    return "disconnected";
  if (
    e instanceof Error &&
    (e.message.endsWith("not connected") || e.message.includes("Cannot send:"))
  )
    return "not_connected";
  return "server_error";
}
async function $Yt(e, t) {
  try {
    let r = await t();
    return (c(e), r);
  } catch (r) {
    if (r instanceof $yt) a(e, "paused");
    else if (r instanceof Ie) a(e, "aborted");
    else m(e, ZF(r));
    throw r;
  }
}
function iUl(e) {
  if (e.subtype === "error" && typeof e.error === "string")
    return new ikn(
      e.error,
      Dti.find((r) => r === e.error_code),
    );
  let t =
    e.subtype === "error"
      ? "non-string error"
      : `subtype ${typeof e.subtype === "string" ? "unrecognized" : typeof e.subtype}`;
  return new ikn(`Malformed control_response from worker (${t})`);
}
function o(e) {
  let t = Bg(e) ? e : void 0,
    r = !t && Dn(e) ? e : void 0;
  return { teammate: t, localAgent: r };
}
function Uyt(e, t) {
  return o(e ? t[e] : void 0);
}
function aUl(e) {
  let { teammate: t, localAgent: r } = o(e);
  return (t ?? r)?.id ?? at();
}
function tNo(e) {
  return Dn(e) && e.retain && !e.diskLoaded;
}
function lUl({
  viewedTask: e,
  transcript: t,
  mainIsBusy: r,
  mainConversationId: d,
  holdUntilTranscriptRead: u = !1,
}) {
  let { teammate: s, localAgent: i } = o(e),
    n = s ?? i;
  return {
    task: n,
    isMain: !n,
    isTeammate: !!s,
    messages: u && tNo(i) ? yLt.messages : t.messages,
    inProgressToolUseIDs: t.inProgressToolUseIDs,
    conversationKey: n ? n.id : d,
    isLoading: n ? n.status === "running" && !n.isIdle : r,
  };
}
export { SG, W5e, $yt, ikn, ZF, $Yt, iUl, Uyt, aUl, tNo, lUl };
