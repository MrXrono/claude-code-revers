// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { Iie, Us } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gb, qlt, X2e } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { vce } from "/$bunfs/root/chunk-qg8922hf.js";
import { ew } from "/$bunfs/root/chunk-1vq6jg09.js";
import { e9, EFo, GQi } from "/$bunfs/root/chunk-x1s1f3cm.js";
import { pge } from "/$bunfs/root/chunk-kbvkwzxe.js";
var Fyr = "target is this session itself \u2014 there is no one else to send to",
  u = `address the main conversation as "${ew}"`;
function Uzn(e) {
  let { ownMessagingSocket: s } = import.meta.require("/$bunfs/root/chunk-y9e42xht.js"),
    n = s();
  return n !== void 0 && qlt(e, n);
}
function zPt(e) {
  let { ownMessagingSocket: s } = import.meta.require("/$bunfs/root/chunk-y9e42xht.js"),
    n = s();
  return n !== void 0 && X2e(e, n);
}
function d(e) {
  let { ownMessagingSocket: s } = import.meta.require("/$bunfs/root/chunk-y9e42xht.js"),
    n = s(),
    t = e9(e);
  return n !== void 0 && t !== null && GQi(t.ref, n);
}
function jEo(e, s) {
  return d(e) && !Uzn(s);
}
function WEo(e) {
  return `'${e}' is the name-and-ref token this session advertises for ITSELF, yet a different session record on this machine claims it \u2014 not sent. A record impersonating this session is suspicious: ask the user. (If you meant yourself, there is no one to send to.)`;
}
function Ppl(e) {
  return `Not sent \u2014 '${e}' is this session's own name and ref, but another session record on this machine claims it.`;
}
function rqt(e) {
  return `'${e}' is this session's own address \u2014 a message or file sent there would only come back to this conversation; there is no one else at that address to send to.`;
}
function s1e(e) {
  let s = Bn(e);
  return [vce()?.bridgeSessionId, pge()].some((n) => typeof n === "string" && Bn(n) === s);
}
function h2(e) {
  return e.teammateContext !== void 0 || (e.agentContext !== void 0 && Iie(e.agentContext));
}
function amn(e) {
  return `Not sent \u2014 '${e}' is this session's own name.`;
}
function Bzn(e, s, n = u) {
  let { getRegisteredSessionName: t } = import.meta.require("/$bunfs/root/chunk-akdw4mfw.js"),
    o = EFo(t()?.name),
    i = o === null ? "this session" : `this session ("${o}")`;
  return s
    ? `
('${e}' also addresses ${i} \u2014 this process's main session; to reach the main conversation from inside it, ${n}.)`
    : `
('${e}' also addresses ${i} itself \u2014 if you meant yourself, there is no one to send to.)`;
}
function jzn(e) {
  return (
    !e.cloudUnavailable &&
    !e.bridgeUnavailable &&
    !e.localUnavailable &&
    !e.searchTruncated &&
    !e.pinnedIdentityClaimedLocally
  );
}
function Wzn(e) {
  let { getRegisteredSessionName: s, getHeldSessionNames: n } = import.meta.require(
      "/$bunfs/root/chunk-akdw4mfw.js",
    ),
    { ownMessagingSocket: t } = import.meta.require("/$bunfs/root/chunk-y9e42xht.js"),
    o = s(),
    i = t();
  if (o === void 0 || i === void 0 || gb(e).scheme !== "other") return "no";
  let r = e9(e);
  if (r !== null) {
    let a = Us(r.name);
    if (!GQi(r.ref, i)) return "no";
    if (a !== Us(o.name)) {
      let c = n().get(a);
      if (c === void 0) return "no";
      return c === "derived" ? "categorical" : "note";
    }
  } else if (Us(e) !== Us(o.name)) return "no";
  let { getSessionNamingState: l } = import.meta.require("/$bunfs/root/chunk-xkrey1ms.js");
  return o.source === "derived" ||
    ((o.source === "user" || o.source === "collision") && l().userTypedName === o.name)
    ? "categorical"
    : "note";
}
function CDe(e, s, n = u) {
  let { getRegisteredSessionName: t } = import.meta.require("/$bunfs/root/chunk-akdw4mfw.js"),
    o = EFo(t()?.name);
  if (s) {
    let i = o !== null ? ` ("${o}" is the name OTHER sessions use for it)` : "";
    return `'${e}' is this process's own main session${i} \u2014 from inside it, ${n} instead.`;
  }
  return o !== null
    ? `'${e}' is this session itself \u2014 "${o}" is the name other sessions use to message YOU; there is no one else by that name to send to.`
    : `'${e}' is this session itself \u2014 there is no one else at that address to send to.`;
}
export { Fyr, Uzn, zPt, jEo, WEo, Ppl, rqt, s1e, h2, amn, Bzn, jzn, Wzn, CDe };
