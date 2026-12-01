// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { Pr, zr } from "/$bunfs/root/chunk-j1694q4f.js";
import { b, _n } from "/$bunfs/root/chunk-xjthbgqx.js";
import { U0e } from "/$bunfs/root/chunk-pds458kp.js";
import { ht, bt, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { C7e, rIa, Qa, con, Yvt, Xvt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { ac } from "/$bunfs/root/chunk-c0s22hs4.js";
import { FO, HRe } from "/$bunfs/root/chunk-cgb727be.js";
import { MC } from "/$bunfs/root/chunk-h69jw683.js";
import { Khn } from "/$bunfs/root/chunk-0wtvbwaf.js";
import { eT } from "/$bunfs/root/chunk-atw621c3.js";
import { $a } from "/$bunfs/root/chunk-e2wt5w89.js";
import { H3 } from "/$bunfs/root/chunk-bz62xx7s.js";
import { is } from "/$bunfs/root/chunk-80k2nq3k.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { join as I } from "path";
var y = Gt("/$bunfs/root/loopAutonomousPreamble-07qcyhv4.md");
var w = Gt("/$bunfs/root/loopAutonomousPreamblePersistent-3zqtkrvg.md");
function c() {
  if (s.CLAUDE_CODE_LOOP_PERSISTENT) return !0;
  return S("tengu_kairos_loop_persistent", !1);
}
function Ewl() {
  let e = c() ? w : y,
    t = Khn({ forCloudSession: Boolean(s.CLAUDE_CODE_REMOTE) });
  return t
    ? `${e.trimEnd()}

${t}
`
    : e;
}
function Twl() {
  l("tengu_kairos_loop_persistent_activated", { variant: c() });
}
function a(e = !1) {
  if (!HRe()) return "";
  let o =
    !e && c()
      ? "newly blocked on a decision you won't make alone, you're ending the loop"
      : "newly blocked on a decision you won't make alone, third straight tick with nothing to do, you're ending the loop";
  return `

Use ${FO} when the loop can't move further without the user, or when something landed that they'd want to act on now: ${o}, or a major update arrived (CI went red, a review changes the plan). Progress you made yourself isn't a trigger \u2014 the transcript covers that. One ping per state, not per tick.`;
}
function L() {
  return `# Autonomous loop tick

Run the autonomous check using the loop instructions established earlier in this conversation. If you cannot find them, treat this as a no-op tick. The recurring cron will fire the next tick automatically \u2014 do not call ${Qa} from this tick.${a()}`;
}
function d() {
  let e = ht(),
    t = H3(bt(e), e),
    o = MC(),
    n = o
      ? `send a brief status update for this tick via ${ac}`
      : "write a brief status update for this tick",
    i = t ? `Immediately before re-arming, ${n}.` : `After re-arming, ${n}.`;
  return `

If a ${is} is armed (check ${eT}), keep \`delaySeconds\` at 1200\u20131800s \u2014 the ${is} is the wake signal and this is only the fallback heartbeat. If you were woken by a \`<task-notification>\`, handle the event before deciding whether to re-arm. ${i} ${Xvt({ preArmStatus: t, briefMode: o })} To stop the loop, call ${Qa} with \`stop: true\` and ${$a} the monitor (use ${eT} to find its task ID if no longer in context).`;
}
function R() {
  return `# Autonomous loop tick (dynamic pacing)

Run the autonomous check using the loop instructions established earlier in this conversation. If you cannot find them, treat this as a no-op tick.

You scheduled this tick via the ${Qa} tool (not a recurring cron). To keep the loop alive, call ${Qa} again this turn with \`prompt\` set to the literal sentinel \`${Yvt}\` and \`noop\` set to \`true\` if this tick changed nothing (or \`false\` if it did) \u2014 otherwise the loop ends after this tick.${d()}${a()}`;
}
function g(e) {
  return e === con || e === Yvt;
}
function P(e, t) {
  if (!g(t)) return null;
  Twl();
  let o = t === Yvt ? R() : L();
  if (e.autonomousPreambleDelivered || e.lastLoopFileDelivered !== null) return o;
  return (
    (e.autonomousPreambleDelivered = !0),
    `${Ewl()}

---

${o}`
  );
}
var k = "__autonomous_preamble__",
  DDd = "<<loop.md>>",
  rAs = "<<loop.md-dynamic>>";
function C() {
  return `# /loop tick \u2014 loop.md tasks

Work the tasks from the loop.md contents established earlier in this conversation. If you cannot find them, treat this as a no-op tick. The recurring cron will fire the next tick automatically \u2014 do not call ${Qa} from this tick.${a(!0)}`;
}
function x() {
  return `# /loop tick \u2014 loop.md tasks (dynamic pacing)

Work the tasks from the loop.md contents established earlier in this conversation. If you cannot find them, treat this as a no-op tick.

You scheduled this tick via the ${Qa} tool (not a recurring cron). To keep the loop alive, call ${Qa} again this turn with \`prompt\` set to the literal sentinel \`${rAs}\` and \`noop\` set to \`true\` if this tick changed nothing (or \`false\` if it did) \u2014 otherwise the loop ends after this tick.${d()}${a(!0)}`;
}
function M() {
  return `# /loop tick \u2014 loop.md absent (dynamic pacing)

loop.md is not currently present. Run the autonomous check using the loop instructions established earlier in this conversation.

You scheduled this tick via the ${Qa} tool (not a recurring cron). To keep the loop alive \u2014 and to pick up loop.md if it is recreated \u2014 call ${Qa} again this turn with \`prompt\` set to the literal sentinel \`${rAs}\` and \`noop\` set to \`true\` if this tick changed nothing (or \`false\` if it did) \u2014 otherwise the loop ends after this tick.${d()}${a()}`;
}
var r = 25000,
  m = (r + 1) * 3;
function N(e, t) {
  if (e.length <= r && !t) return e;
  let o = e.lastIndexOf(
    `
`,
    r,
  );
  return `${e.slice(0, o > 0 ? o : r)}

> WARNING: loop.md was truncated to ${r} bytes. Keep the task list concise.`;
}
function D() {
  return v(_()) ?? v(T());
}
function _() {
  return I(zr() ?? Pr(), ".claude", "loop.md");
}
function T() {
  return I(ot(), "loop.md");
}
function v(e) {
  let t;
  try {
    let o = re();
    t =
      rIa(o, e, Number.POSITIVE_INFINITY).verdict === "read"
        ? o.readSync(e, { length: m }).buffer.toString("utf8")
        : null;
  } catch (o) {
    return A(o);
  }
  return t === null ? null : f(e, t);
}
async function u(e) {
  let t;
  try {
    let o = re(),
      { verdict: n } = await C7e(o, e, Number.POSITIVE_INFINITY);
    t = n === "read" ? (await o.readFileBytes(e, m)).toString("utf8") : null;
  } catch (o) {
    return A(o);
  }
  return t === null ? null : f(e, t);
}
function A(e) {
  if (_n(e) || b(e) === "EISDIR") return null;
  throw e;
}
function f(e, t) {
  let o = t.trim();
  if (o.length === 0) return null;
  let n = Buffer.byteLength(t) >= m;
  return { path: e, content: N(o, n) };
}
async function LDd(e) {
  let t = await u(_());
  if (t) return t;
  let o = T();
  if (!e) return u(o);
  let n = await e.read([ut.state("loop-file")]);
  if (!n.ok) return u(o);
  let i = n.value.items[0];
  if (!i.found) return null;
  return f(
    o,
    Buffer.from(i.value.buffer, i.value.byteOffset, i.value.byteLength).toString("utf-8"),
  );
}
function h(e) {
  return e === DDd || e === rAs;
}
function q(e, t) {
  if (!h(t)) return null;
  return O(e, t, D());
}
async function j(e, t, o) {
  if (!h(t)) return null;
  return O(e, t, await LDd(o));
}
function O(e, t, o) {
  let n = t === rAs;
  if (o) {
    let p = n ? x() : C();
    if (e.lastLoopFileDelivered === o.content) return p;
    return (
      (e.lastLoopFileDelivered = o.content),
      `# /loop tick \u2014 tasks from ${o.path}

The user configured a loop-tasks file. Work through the tasks defined below; these are the instructions for this tick and every subsequent tick (the reminder on later fires refers back to this message).

---

${o.content}

---

${p}`
    );
  }
  Twl();
  let i = n ? M() : L();
  if (e.lastLoopFileDelivered === k || e.autonomousPreambleDelivered) return i;
  return (
    (e.lastLoopFileDelivered = k),
    (e.autonomousPreambleDelivered = !0),
    `${Ewl()}

---

${i}`
  );
}
function vzd(e) {
  return g(e) || h(e);
}
function fRo(e) {
  if (h(e)) return "/loop (loop.md)";
  return g(e) ? "/loop" : U0e(e);
}
function Ezd(e, t) {
  return P(e, t) ?? q(e, t) ?? t;
}
async function Tzd(e, t, o) {
  return P(e, t) ?? (await j(e, t, o)) ?? t;
}
export { Ewl, Twl, DDd, rAs, LDd, vzd, fRo, Ezd, Tzd };
