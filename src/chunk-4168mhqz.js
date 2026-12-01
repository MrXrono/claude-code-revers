// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { at } from "/$bunfs/root/chunk-j1694q4f.js";
import { pn } from "/$bunfs/root/chunk-bsm28qf6.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { ca } from "/$bunfs/root/chunk-321vg657.js";
import { JIe } from "/$bunfs/root/chunk-dbp7h2th.js";
import { NOe } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Mt } from "/$bunfs/root/chunk-80fdvzwc.js";
import { So } from "/$bunfs/root/chunk-canq8wx5.js";
import { eSs } from "/$bunfs/root/chunk-w5btby45.js";
import { PVt } from "/$bunfs/root/chunk-bsf8cpy5.js";
import { WDe, BCo } from "/$bunfs/root/chunk-7da3nsaj.js";
import { MLr } from "/$bunfs/root/chunk-563azynk.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
var M = 500,
  b = 200,
  I = 30,
  j = 3600000,
  q = new Set(["rate-limited", "hop-loop", "hop-runaway"]),
  S = new Set([
    "held",
    "released",
    "shown",
    "expired",
    "denied",
    "refused",
    "unverified",
    "queue_full",
  ]);
function xyi({
  clock: s,
  transcript: t,
  queue: e,
  wakesIdleSession: r = () => !0,
  hidesFoldedNotices: a = !1,
}) {
  {
    let o = T(),
      n = new O(),
      f = () => {
        let d = o;
        o = T();
        for (let l of ["held", "denied", "expired", "delivered", "refused"]) {
          let i = d[l];
          if (i.length === 0) continue;
          let h = i.length;
          t.apply({
            type: "append",
            messages: [
              Mt(
                `Cross-session ${h === 1 ? "message" : `messages (${h})`} ${H(l)}${g(i)}. ${W(l)}`,
                "warning",
              ),
            ],
          }),
            e.enqueue(y(U(l, h, v(i)), n.take(l, i, r()), a));
        }
        if (d.dropped.length > 0) {
          let l = d.dropped.flatMap((c) => c.sends),
            i = l.length,
            h = Q(d.dropped.map((c) => c.dropReason));
          t.apply({
            type: "append",
            messages: [
              Mt(
                `Cross-session ${i === 1 ? "message was" : `messages (${i}) were`} dropped at the recipient session's inbox${g(l)} and not delivered${h ? ` \u2014 ${h}` : ""}. Claude was told not to resend right away.`,
                "warning",
              ),
            ],
          });
          let w = d.dropped.filter((c) => !q.has(c.dropReason)).flatMap((c) => c.sends);
          e.enqueue(y(X(i, v(l), h), n.take("dropped", w, r()), a));
        }
        for (let [, l = []] of Object.entries(
          MLr(d.remote, (i) => `${i.outcome} ${i.stillStored} ${i.earlierDrops.length > 0}`),
        )) {
          let { outcome: i, stillStored: h, earlierDrops: w } = L(l, 0),
            c = {
              outcome: i,
              stillStored: h,
              stillWatched: l.some((m) => m.stillWatched),
              afterDrop: w.length > 0,
            },
            k = l.map((m) => m.sent);
          t.apply({
            type: "append",
            messages: [
              Mt(B(c, k), !a && (i === "released" || i === "shown") ? "notice" : "warning"),
            ],
          });
          let R = l
            .filter(
              (m) =>
                m.mayWake &&
                S.has(i) &&
                (!c.afterDrop || i === "released" || i === "shown") &&
                m.earlierDrops.every((N) => S.has(N)),
            )
            .map((m) => m.sent);
          e.enqueue(y(K(c, k), R.length > 0 && n.take(i, R, r()), a));
        }
      },
      u = null,
      p = () => {
        u?.(),
          (u = s.setTimeout(() => {
            (u = null), f();
          }, M));
      };
    return (
      eSs((d) => {
        if (d.status === "dropped") {
          if (o.dropped.length < b) o.dropped.push(d);
        } else if (d.status === "remote") o.remote.push(d);
        else if (o[d.status].length < b) o[d.status].push(d.sent);
        p();
      }),
      () => {
        eSs(null), u?.(), (u = null);
      }
    );
  }
  return () => {};
}
function T() {
  return { held: [], denied: [], expired: [], delivered: [], refused: [], dropped: [], remote: [] };
}
class O {
  wokeAt = [];
  take(s, t, e) {
    if (!WDe()) return e;
    let { wokeForHold: r } = So().receipts;
    if (["delivered", "released", "shown"].includes(s)) t.forEach((n) => r.delete(n.to));
    if (BCo() === "always") return e && t.length > 0;
    let a = t.filter((n) => s !== "held" || !r.has(n.to)),
      o = Date.now();
    if (
      ((this.wokeAt = this.wokeAt.filter((n) => o - n < j)),
      !e || a.length === 0 || this.wokeAt.length >= I)
    )
      return !1;
    if ((this.wokeAt.push(o), s === "held")) a.forEach((n) => r.add(n.to));
    return !0;
  }
}
function D(s) {
  return NOe(s.to) ? s.to : "";
}
function g(s) {
  let t = new Map();
  for (let o of s) if (!t.get(o.to)?.handle) t.set(o.to, o);
  let e = [...t.values()],
    r = JIe(e, (o) => o.handle ?? ""),
    a = A(
      e.map((o) => {
        let n = D(o);
        if (!o.handle) return n;
        return r[o.handle] === 1 || n === "" ? `@${o.handle}` : `@${o.handle} at ${n}`;
      }),
    );
  return a === "" ? "" : ` (${a})`;
}
function v(s) {
  let t = A(s.map(D));
  return ` (${t === "" ? "" : `${t}; `}msg_id: ${E(
    s.map((e) => e.msgId),
    5,
  )})`;
}
function A(s) {
  let t = C(s.filter((e) => e !== ""));
  return t.length === 0 ? "" : `${P(t.length, "recipient")}: ${E(t, 3)}`;
}
function E(s, t) {
  return `${s.slice(0, t).join(", ")}${s.length > t ? ", \u2026" : ""}`;
}
function H(s) {
  switch (s) {
    case "held":
      return "held by the receiving session";
    case "denied":
      return "denied";
    case "expired":
      return "expired without approval";
    case "delivered":
      return "released after approval";
    case "refused":
      return "refused";
  }
}
function W(s) {
  switch (s) {
    case "held":
      return "Claude in that session hasn't seen it. The usual cause is that the two sessions are in different permission modes: a terminal session then asks for approval there, but the desktop app and non-interactive sessions can't ask, so there the message expires undelivered unless the modes come to match. A session can also be set to hold every message.";
    case "denied":
      return "The recipient's user declined it; it was not delivered.";
    case "expired":
      return "It was never approved, so it wasn't delivered and nothing is waiting in that session. Claude was told.";
    case "delivered":
      return "It was approved and released to that session (final delivery is up to their queue).";
    case "refused":
      return "That session is not accepting cross-session messages (the feature is off there, or a setting or policy there refuses them); it was not delivered.";
  }
}
function U(s, t, e) {
  let r = t === 1 ? "Your message to another session" : `${t} of your messages to another session`,
    a = t === 1 ? "was" : "were",
    o = t === 1 ? "it" : "them";
  switch (s) {
    case "held":
      return `${PVt} ${r} ${a} held by that session${e}. NOT delivered: its Claude has not seen ${o}. Do not report ${o} as delivered, do not wait for a reply, and do not resend while held. The usual cause is that the two sessions run in different permission modes: a terminal session then asks its user to approve, but a Claude Desktop or non-interactive session cannot ask, so there the hold expires undelivered unless the modes come to match. A session can also be set to hold every message. Another notice follows on release, denial or expiry. Tell your user what is held and why, or choose another approach.`;
    case "denied":
      return `${PVt} ${r} ${a} denied by the recipient user${e}. Not delivered to that session's Claude. Do not wait for a reply; continue, or choose another approach.`;
    case "expired":
      return `${PVt} ${r} ${a} not approved before expiry${e}. Not delivered to that session's Claude, and nothing is waiting there. Do not wait for a reply, and do not resend unprompted: while the two sessions' permission modes differ a resend is only held again. Tell your user what was not delivered and why; send ${o} again, edited if that helps, when they ask.`;
    case "delivered":
      return `${PVt} ${r} ${a} approved and released to that session${e}.`;
    case "refused":
      return `${PVt} ${r} ${a} refused${e}: that session is not accepting cross-session messages (the feature is off there, or a setting or policy there refuses them). Not delivered to that session's Claude. Do not wait for a reply and do not resend; tell the user, or choose another approach.`;
  }
}
function Q(s) {
  return C(
    s.map((e) => {
      switch (e) {
        case "rate-limited":
          return "you sent faster than that session accepts";
        case "duplicate":
          return "it repeated your previous message";
        case "hop-loop":
        case "hop-runaway":
          return "a relay loop between sessions was cut";
        case "queue-full":
          return "its queue of undelivered peer messages was full";
        case void 0:
          return "";
      }
    }),
  )
    .filter((e) => e !== "")
    .join("; ");
}
function X(s, t, e) {
  let r =
    s === 1
      ? "one of your messages to another session was"
      : `${s} of your messages to another session were`;
  return `${PVt} Do not resend now: ${r} dropped at that session's inbox${t} and NOT delivered${e ? ` (${e})` : ""}. Treat them as unsent. If the content still matters, fold it into ONE later message after you have finished other work; never retry in a loop.`;
}
function _(s, t, e) {
  switch (s) {
    case "held":
      return `it is holding ${e}`;
    case "released":
      return t ? `it has now accepted ${e}` : `it is no longer holding ${e}`;
    case "shown":
      return `its Claude has now been given ${e}`;
    case "expired":
      return `nobody approved ${e} in time`;
    case "denied":
      return `its user declined ${e}`;
    case "refused":
      return "it does not accept cross-session messages (the feature is off there, or a setting or policy refuses them)";
    case "unverified":
      return "it takes messages only from verified devices, and could not verify the sending device";
    case "rate_limited":
      return "messages came faster than it accepts";
    case "duplicate":
      return "it had just received the same text from this session";
    case "loop":
      return "it cut a relay loop between sessions";
    case "queue_full":
      return "its queue of waiting messages was full";
    case "other":
      return `it dropped ${e}`;
  }
}
var x =
  "The usual cause is that the two sessions are in different permission modes; a session can also be set to hold every message. A terminal session asks its user for approval. A cloud session or the desktop app may show nothing to approve: then it takes a change to that session's permission mode or its crossSessionInbound setting, which is for its user to decide.";
function B(s, t) {
  let { outcome: e, stillStored: r, afterDrop: a } = s,
    o = t.length === 1,
    n = `Cross-session ${o ? "message" : `messages (${t.length})`}`;
  if (e === "taken")
    return `${n} no longer waiting${g(t)}: it is not known whether that session's Claude was given ${o ? "it" : "them"}. Check that session before you send ${o ? "it" : "them"} again.`;
  let f =
      e === "released" && a
        ? `it put the ${o ? "message" : "messages"} in the queue for its Claude`
        : _(e, a, o ? "it" : "them"),
    u = `${g(t)}: that session reports that ${f}.`;
  if (e === "held") return `${n} held${u} ${x}`;
  if (e === "released" || e === "shown")
    return `${n} ${!a ? "released" : e === "shown" ? "delivered after all" : "accepted after all"}${u}`;
  return `${n} not delivered${u}${r || a ? ` That session ${r ? "may still" : "will not"} take ${o ? "it" : "them"} after a restart.` : ""}`;
}
function K(s, t) {
  let { outcome: e, stillStored: r, stillWatched: a, afterDrop: o } = s,
    n = t.length === 1 ? "it" : "them",
    f = `${PVt} ${t.length === 1 ? "Your message" : `${t.length} of your messages`} to a cloud or Remote Control session${v(t)}`,
    u = ` This replaces every earlier notice about ${n}.`;
  if (e === "taken")
    return `${f} ${t.length === 1 ? "is" : "are"} no longer waiting there, and it is not known whether that session's Claude was given ${n}.${u} Do not report ${n} as delivered or as lost. Do not resend unless your user asks: the same work may happen twice. No further notice follows. Tell your user, who can check that session.`;
  let p = `${f}: that session reports that ${_(e, o, n)}.${o ? u : ""}`;
  if (e === "released" || e === "shown")
    return o ? `${p} Tell your user if the same work was also done another way.` : p;
  if (e === "held")
    return `${p} NOT delivered: do not report ${n} as delivered, do not wait for a reply, and do not resend while held. ${x} If that session's mode or setting comes to accept ${n}, the held copy can still be delivered, at once or when that session next restarts: do not resend then, and warn your user that the same work done another way may happen twice. Another notice follows only if this changes within a day of the send, while this session is still running. That notice can come hours late. Tell your user what is held and why, or choose another approach.`;
  let d = a
    ? "Another notice follows only if this changes within a day of the send, while this session is still running. That notice can come hours late."
    : "No further notice follows.";
  if (e === "duplicate")
    return `${p} It dropped this repeat, which does not show what became of the earlier copy. Do not resend unless the latest notice about the earlier copy said that it was not delivered, and named no way for it to be delivered later.${r ? " That session may still take the repeat after a restart." : ""}${a ? ` ${d}` : ""}`;
  let l = r
      ? `Do not resend, even once that session accepts messages again: it may still take ${n} after a restart. Warn your user that a copy, or the same work done another way, may happen twice.`
      : e === "rate_limited" || e === "queue_full"
        ? "Do not resend now. If the content still matters, fold it into ONE later message after you have finished other work."
        : "Nothing is waiting there to approve. Do not resend unless your user asks: the same message is likely to meet the same end.",
    i = o && !r ? ` That session will not take ${n} after a restart either.` : "";
  return `${p} NOT delivered; do not wait for a reply.${i} ${l} ${d} Tell your user, or choose another approach.`;
}
function y(s, t, e) {
  let r = { rowSource: "harness", agentId: at(), skipSlashCommands: !0, isMeta: !0 };
  if (t) return { ...r, mode: "prompt", value: s, priority: e ? "next" : "later" };
  return e
    ? { ...r, mode: "prompt", value: s, passive: !0, priority: "next" }
    : {
        ...r,
        mode: "task-notification",
        value: ca({
          body: `
${pn(s)}`,
        }),
        skipAttachments: !0,
        passive: !0,
        priority: "next",
      };
}
export { xyi };
