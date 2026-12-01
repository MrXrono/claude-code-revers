// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { $e } from "/$bunfs/root/chunk-xjthbgqx.js";
import { jfe } from "/$bunfs/root/chunk-j1694q4f.js";
import { Gj, Na, BQ } from "/$bunfs/root/chunk-51v8sggp.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { J_d, Slo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { Xbe, Hzr, RZn } from "/$bunfs/root/chunk-bky4p69x.js";
import { OI, yG, z8, cf } from "/$bunfs/root/chunk-80fdvzwc.js";
import { hhr } from "/$bunfs/root/chunk-bsf8cpy5.js";
import { OVt } from "/$bunfs/root/chunk-s4p88ntx.js";
import { MEt, Adt } from "/$bunfs/root/chunk-tvkg5ts3.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
var H = `mcp__${Nn(MEt)}__${Nn(Adt)}`,
  O = 1000;
class c {
  promptIndexSeen = -1;
  forwardsSincePrompt = 0;
}
function g(t) {
  return (
    t.bearsNoUntypedMark === !0 &&
    t.ownWord === !0 &&
    t.isMeta !== !0 &&
    Na(t.origin) &&
    t.verifiedSlackHumanTurn !== !0 &&
    !z8((cf(t.value) ?? "").trimStart())
  );
}
function ncl(t, e) {
  try {
    if (e.some(g)) t.get(c).forwardsSincePrompt = 0;
  } catch (o) {
    if (!$e(o)) i(o);
  }
}
function ocl(t) {
  let e = OVt(t, Adt);
  if (!e) return { kind: "unavailable" };
  let o = t.toolState.get(c),
    r = jfe();
  if (r !== o.promptIndexSeen) (o.promptIndexSeen = r), (o.forwardsSincePrompt = 0);
  if ((o.forwardsSincePrompt++, o.forwardsSincePrompt > Xbe().maxDesktopForwards))
    return { kind: "loop-paused", forwards: o.forwardsSincePrompt - 1 };
  return { tool: e };
}
async function rcl({
  tool: t,
  sessionId: e,
  message: o,
  toolUseContext: r,
  canUseTool: h,
  assistantMessage: w,
}) {
  let u = {
      type: "tool_use",
      id: `${r.toolUseId ?? "sendmessage"}_desktop`,
      name: t.name,
      input: { session_id: e, message: o },
      caller: { type: "direct" },
    },
    S = 0,
    P = async (s, n, a, ...x) => {
      let C = Date.now();
      try {
        return await h(
          s,
          n,
          Object.keys(n).length !== 2 || n.session_id !== e || n.message !== o
            ? { ...a, desktopForwardToolUseId: void 0 }
            : a,
          ...x,
        );
      } finally {
        S += Date.now() - C;
      }
    },
    p,
    m = [],
    d = !1;
  for await (let s of yG(
    u,
    w,
    P,
    r.autoModeClassified === !0 && r.toolUseId !== void 0
      ? { ...r, desktopForwardToolUseId: u.id }
      : r,
    () => new Date().toISOString(),
  )) {
    if (OI(s)) continue;
    if (s.message.type === "attachment") {
      if (s.message.attachment.type === "hook_deferred_tool") d = !0;
      else m.push(s.message);
      continue;
    }
    if (s.message.type !== "user") continue;
    let n = s.message.message.content;
    if (!Array.isArray(n)) continue;
    for (let a of n) if (a.type === "tool_result" && a.tool_use_id === u.id) p = a;
  }
  let f = S >= O;
  if (!p)
    return {
      kind: "refused",
      message: d
        ? "a hook deferred Claude Desktop's messaging tool, so nothing was sent; send it again when you are ready (a forwarded send cannot be resumed later)."
        : "the send did not run (interrupted).",
      attachments: m,
      deferredByHook: d,
      blockedWait: f,
    };
  let k = b(p);
  return p.is_error
    ? {
        kind: "refused",
        message: k || "Claude Desktop reported an error.",
        attachments: m,
        deferredByHook: d,
        blockedWait: f,
      }
    : { kind: "sent", detail: k, attachments: m, deferredByHook: d, blockedWait: f };
}
function b(t) {
  let { content: e } = t;
  if (typeof e === "string") return e.trim();
  if (!Array.isArray(e)) return "";
  return e
    .flatMap((o) => (o.type === "text" ? [o.text] : []))
    .join(`
`)
    .trim();
}
class l {
  starter;
  localSends = 0;
  bridgeSends = 0;
}
function hPi(t) {
  let e = t.get(l);
  (e.localSends = 0), (e.bridgeSends = 0), So().receipts.wokeForHold.clear();
}
function scl(t, e) {
  try {
    if (
      e.some((o) =>
        t.options.isNonInteractiveSession
          ? g(o)
          : o.isMeta !== !0 && o.foreignWord === void 0 && BQ(o),
      )
    )
      hPi(t.toolState);
  } catch (o) {
    if (!$e(o)) i(o);
  }
}
function icl(t, e) {
  let o = e?.kind === "peer" ? e : void 0;
  if (
    !(
      o?.senderTaskId !== void 0 ||
      (o?.selfSent === !0 && o.verifiedLocal !== !0) ||
      e?.kind === "observer" ||
      Gj(e)
    )
  )
    t.get(l).starter = o;
}
function y(t) {
  return {
    kind: "paused",
    message: `Not delivered: this session keeps answering other sessions, which looks like an automatic loop. Sending to ${t} is paused until your user's next prompt starts a turn in this session.`,
  };
}
function uvo(t) {
  let e = t.toolState.get(l);
  if (e.starter && Hzr(e.starter)) {
    if ((e.localSends++, e.localSends > Xbe().maxLocalRelays && RZn(e.starter)))
      return y("sessions on this machine");
  }
  return { kind: "admitted", peer: T(t) };
}
function T(t) {
  return J_d(
    t
      .messages()
      .filter(
        (e) =>
          e.type !== "user" || e.origin !== void 0 || !hhr({ ...e, content: e.message.content }),
      ),
  );
}
function fvo(t) {
  let e = T(t),
    o = t.toolState.get(l);
  if (o.starter && Hzr(o.starter)) {
    if ((o.bridgeSends++, RZn(o.starter)))
      return o.bridgeSends > Xbe().maxSelfHops
        ? y("Remote Control and cloud sessions")
        : { kind: "admitted", hopChain: e && (e.hopChain ?? []) };
  }
  return { kind: "admitted", hopChain: e && Slo(e) };
}
export { ncl, ocl, rcl, hPi, scl, icl, uvo, fvo };
