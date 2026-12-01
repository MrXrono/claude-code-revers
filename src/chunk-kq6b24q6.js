// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { Gm } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Z } from "/$bunfs/root/chunk-1cw4jz9j.js";
import { WJ } from "/$bunfs/root/chunk-q3pm4hmh.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Tue } from "/$bunfs/root/chunk-d7efc7v9.js";
import { mg } from "/$bunfs/root/chunk-71f4rng9.js";
import { Ps } from "/$bunfs/root/chunk-gbyrvd0p.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { d1 } from "/$bunfs/root/chunk-551rmmxf.js";
import { hHt, BJn } from "/$bunfs/root/chunk-3vhyxxfc.js";
import {
  KCr,
  k_n,
  COs,
  DLd,
  HLd,
  Bxl,
  uLe,
  sIo,
  iIo,
  iwn,
  zt,
  Zl,
  JNs,
  cbn,
  Aq,
  dYt,
  HDr,
  R5e,
  Be,
  Mt,
  zre,
  lHo,
  r8n,
} from "/$bunfs/root/chunk-80fdvzwc.js";
import { d9t } from "/$bunfs/root/chunk-nmxv13n0.js";
import { wXe } from "/$bunfs/root/chunk-ykvwkyyn.js";
import { NHd, qJi } from "/$bunfs/root/chunk-eb1tn1z8.js";
import { NP } from "/$bunfs/root/chunk-ah5jbsjz.js";
import { IOt } from "/$bunfs/root/chunk-ypmwx2ah.js";
import { cq, g4t, w5 } from "/$bunfs/root/chunk-c1c8bhh1.js";
import { Mi } from "/$bunfs/root/chunk-va6jkwmn.js";
import { qen } from "/$bunfs/root/chunk-g094wmcq.js";
import { Nco, cHn } from "/$bunfs/root/chunk-hegzmmhf.js";
import { bg } from "/$bunfs/root/chunk-ya42mwdb.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var W = (e, o) =>
  o ? { drop: o.resultText ?? "blocked by a UserPromptSubmit hook" } : { text: e };
import { randomUUID as Re } from "crypto";
var TKn = (e, o = "UserPromptSubmit", r) =>
  zt({
    type: "hook_additional_context",
    content: [...e],
    hookName: o,
    toolUseID: `hook-${Re()}`,
    hookEvent: "UserPromptSubmit",
    ...(r && { sentAs: r }),
  });
var D = !0;
var AKn = (e, o) => ({
  messages: [{ ...Mt(e, "warning", void 0, D), promptSubmitEnding: { ending: o, promptKept: !1 } }],
  shouldQuery: !1,
  resultText: e,
});
function q(e, o, r) {
  return r === !0
    ? e
    : `${e}

Original prompt: ${o}`;
}
var CKn = { wasCancelled: !0 };
var F = (e) => e.wasCancelled === !0 && (e.blocked === void 0 || e.stopped !== void 0);
var A = (e, o, r) =>
  F(e) ? CKn : { ended: o, stopped: e.stopped, text: r, wasCancelled: e.wasCancelled };
var ee = () =>
  AKn("Prompt blocked: the UserPromptSubmit hooks did not run over the submitted text.", {
    kind: "no_verdict",
    noVerdictKind: "hooks_never_ran",
  });
function r$i(e) {
  let o = e.origin;
  return o?.kind === "plugin" && o.asUser !== !0 ? r8n(e.text, o.name, { midTurn: !1 }) : e.text;
}
var te = (e, o, r) => ({
  proceeds: { text: e, sessionTitle: o, ...(r !== void 0 && r.length > 0 && { context: r }) },
});
var j = (e, o) => ({ ...e, ...(o?.length && { context: o }) });
var Fe = (e, o, r) =>
  !e
    ? { ended: ee() }
    : e.blocked
      ? j(A(e, e.blocked, o.text), o.context)
      : { ...te(r$i(o), r, o.context), wasCancelled: e.wasCancelled };
var oe = (e) => e.aborted;
function re(e) {
  return e && (e.attachment.type !== "hook_success" || e.attachment.content) ? e : void 0;
}
var s$i = "the turn was interrupted while the prompt was checked";
var ne = (e) => e instanceof Gm;
var Ke = (e, o) => Ps(e) === Ps(o?.made);
var v = (e, o) => e || oe(o);
var se =
  "the prompt did not go through prompt.submit (a command, bash mode, an input that did not query, or a failed pass)";
var ADd = (e, o) => e.plugins !== o.plugins;
function ie() {
  let e = new WeakMap(),
    o = 0;
  return {
    of: (r) => {
      let n = e.get(r);
      if (n === void 0) (o += 1), (n = o), e.set(r, n);
      return n;
    },
  };
}
var pe = ie();
function L() {
  let e = BJn("prompt.submit");
  return e.length === 0 && !IOt()
    ? ""
    : JSON.stringify([pe.of(hHt.plugins()), e.map((r) => [r.plugin, r.generation])]);
}
var ATs = (e, o) => ({
  ...Mt(e, "warning", void 0, D),
  promptSubmitEnding: { ending: o, promptKept: !0 },
});
var me = (e) => (e === void 0 ? Tue : `${Tue}: ${e}`);
var CTs = (e, o = {}) => Be({ rowSource: "hook", content: e, isMeta: !0, ...o });
var ue = (e, o, r) => ({ blocked: e, stopped: o, ...(r && { wasCancelled: !0 }) });
var ae = (e, o) => KCr({ promptSource: e ?? "sdk", wakeupSource: o });
function de(e, o) {
  return (
    e.message?.type === "attachment" &&
    e.message.attachment.type === "hook_cancelled" &&
    e.message.attachment.timedOut !== !0 &&
    o.aborted
  );
}
async function RTs({
  text: e,
  typed: o,
  context: r,
  result: n,
  promptSource: s,
  wakeupSource: d,
  composerEnter: p,
  tiers: x,
}) {
  let l,
    c = r.abortController.signal.aborted,
    U = w5();
  try {
    for await (let i of cbn(e, Y(r).mode, r, ae(s, d), x, { enteredAs: s, composerEnter: p })) {
      if (i.message?.type === "progress") continue;
      if (de(i, r.abortController.signal)) c = !0;
      if (i.blockingError) {
        let m = v(c, r.abortController.signal),
          u = i.suppressOriginalPrompt === !0 || o !== e || cq(U) || g4t({ isRunReached: !1 }),
          f = i.blockingError.promptEnding;
        return {
          blocked: AKn(
            q(R5e(i.blockingError), e, u),
            f !== void 0 && "noVerdict" in f
              ? { kind: "no_verdict", noVerdictKind: f.noVerdict, ...lHo(f.reason) }
              : { kind: "blocked_by_hook", ...lHo(f?.reason) },
          ),
          ...(m && { wasCancelled: !0 }),
        };
      }
      if (i.preventContinuation) {
        let m = me(i.stopReason);
        return (
          (n.messages = [
            ...n.messages,
            CTs(m, { hookText: !0 }),
            ATs(m, { kind: "stopped_by_hook", ...lHo(i.stopReason) }),
          ]),
          (n.shouldQuery = !1),
          (n.resultText = m),
          (n.allowedTools = void 0),
          ue(n, m, v(c, r.abortController.signal))
        );
      }
      if (i.sessionTitle) l = i.sessionTitle;
      let b = i.additionalContexts;
      if (b !== void 0 && b.length > 0) n.messages = [...n.messages, TKn(b)];
      let R = re(i.message);
      if (R) n.messages = [...n.messages, R];
    }
  } catch (i) {
    let T = Nco(i, r.abortController.signal),
      b = !ne(i);
    if (!T) throw i;
    t(
      b
        ? "UserPromptSubmit hooks cancelled (interrupted while a hook ran)"
        : "UserPromptSubmit hooks cancelled (control stream closed)",
    );
  }
  return v(c, r.abortController.signal)
    ? { sessionTitle: l, wasCancelled: !0 }
    : { sessionTitle: l };
}
var le = (e) => ({
  ...e,
  messages: [...e.messages],
  allowedTools: e.allowedTools && [...e.allowedTools],
});
var i$i = (e) => HDr(e) !== "" || L() !== "";
var ut = (e) =>
  e === void 0 ||
  e.hooks !== "" ||
  ["prompt.submit", "classic.UserPromptSubmit"].some(
    (o) => BJn(o).some((r) => r.tier !== "builtin") && !at(o),
  );
function at(e) {
  try {
    return e !== "prompt.submit" && Z().isPromptForwardIdle?.() === !0;
  } catch {
    return !1;
  }
}
var h4t = (e) => ({
  permissionMode: Y(e).mode,
  hooks: HDr(e),
  plugins: L(),
  hooksSkippedByTrust: Aq(),
});
function xTs(e, { latch: o }) {
  let r,
    n = !1;
  return () => {
    if (n || (o && r)) return r;
    try {
      r = h4t(e());
    } catch (s) {
      (r = void 0),
        (n = o),
        t(`could not read what screens a prompt now: ${s}`, { level: "error" });
    }
    return r;
  };
}
var Ybr = (e, o) =>
  e.hooks !== o.hooks ||
  e.hooksSkippedByTrust !== o.hooksSkippedByTrust ||
  e.plugins !== o.plugins ||
  (e.permissionMode !== o.permissionMode && o.hooks !== "");
var fe = (e, o) => ({
  scratch: e,
  blocked: o.blocked,
  sessionTitle: o.sessionTitle,
  stopped: o.stopped,
  wasCancelled: o.wasCancelled,
});
function yt({
  typed: e,
  result: o,
  context: r,
  promptSource: n,
  wakeupSource: s,
  composerEnter: d,
}) {
  let p,
    x,
    l = new Map(),
    c = new Set();
  async function U(m, u) {
    let f = u.managedHooksExcluded === !0,
      O = le(f ? (x?.scratch ?? o) : o),
      C = fe(
        O,
        await RTs({
          text: m,
          typed: e,
          context: r,
          result: O,
          promptSource: n,
          wakeupSource: s,
          composerEnter: d,
          tiers: u,
        }),
      );
    return (l.delete(m), l.set(m, C), C);
  }
  function i(m, u) {
    let f = U(m, u);
    return (c.add(f), f.finally(() => c.delete(f)));
  }
  async function T() {
    while (c.size > 0) await Promise.allSettled([...c]);
  }
  function b() {
    let [m, u] = [...l].at(-1) ?? [];
    return u?.blocked !== void 0 && u.stopped === void 0 ? m : void 0;
  }
  async function B(m) {
    let u = await i(m, dYt);
    return ((x = u), (p = u.sessionTitle ?? p), u);
  }
  function R(m) {
    let u = l.get(m);
    if (!u) return;
    return (
      (o.messages = u.scratch.messages),
      (o.allowedTools = u.scratch.allowedTools),
      (o.shouldQuery = u.scratch.shouldQuery),
      (o.resultText = u.scratch.resultText),
      (p = u.sessionTitle ?? p),
      u
    );
  }
  return {
    managed: B,
    pass: i,
    commit: R,
    settled: T,
    blockedText: b,
    managedRun: () => x,
    sessionTitle: () => p,
  };
}
var ce = ({ submission: e, attachments: o, origin: r, turnId: n, shouldWait: s }) => ({
  text: e.text,
  wait: s,
  ...(o.length > 0 && { attachments: o }),
  origin: r,
  ...(n !== void 0 && { turnId: n }),
  ...(e.command !== void 0 && { command: e.command }),
  ...(e.isMeta === !0 && { isMeta: e.isMeta }),
});
function CDd(e) {
  let o = !1;
  return {
    origin: e?.origin,
    isByPerson: d9t(e?.consentedAt),
    settle(r) {
      (o = !0), e?.settle(r);
    },
    settleWhen(r) {
      (o = !0),
        r.then(
          (n) => e?.settle(n),
          () => e?.settle({ drop: se }),
        );
    },
    [Symbol.dispose]() {
      if (!o) (o = !0), e?.settle({ drop: se });
    },
  };
}
function ge(e, o) {
  let r = Mi("prompt.submit");
  return !e || !r ? Promise.resolve() : e(o);
}
function xe(e, o) {
  let r = new Set(o ?? []);
  for (let n of e.toSorted((s, d) => d.index - s.index)) {
    let s = n.returned,
      d = k(s) ? s.context : void 0,
      p = (d1(d) ?? []).filter((l) => !r.has(l));
    if (p.length === 0) continue;
    for (let l of p) r.add(l);
    let x = p.reduce((l, c) => l + c.length, 0);
    t(
      `prompt.submit: ${n.plugin} put ${p.length} context ${p.length === 1 ? "entry" : "entries"} (${x} characters) on its result after next(); not attached, the prompt had entered`,
      { level: "warn" },
    );
  }
}
function Xbr(e) {
  let o = uLe("prompt.submit", e.uuid),
    { text: r, command: n } = e.submission;
  return o === void 0
    ? ye(e)
    : ye(e).then((s) => {
        let { ended: d, proceeds: p } = s,
          x = d === void 0 ? p?.text : s.text;
        return (
          o({
            isChanged: n === void 0 && (x ?? r) !== r,
            isEnded: d !== void 0 && s.stopped === void 0,
          }),
          s
        );
      });
}
async function ye({
  submission: e,
  origin: o,
  bridgeOrigin: r,
  mode: n,
  turnId: s,
  shouldWait: d,
  context: p,
  result: x,
  promptSource: l,
  wakeupSource: c,
  composerEnter: U,
  queued: i,
  isFramedLater: T,
  isStartInput: b,
  enter: B,
  bound: R,
}) {
  if (!b) await WJ.get();
  R?.();
  let { signal: m } = p.abortController,
    u = xTs(() => p, { latch: !1 }),
    f = () => ut(u()) || IOt(),
    O = f(),
    C = () => O || f();
  if (O && m.aborted) return (i?.settle({ drop: s$i }), CKn);
  let y = yt({
      typed: e.text,
      result: x,
      context: p,
      promptSource: l,
      wakeupSource: c,
      composerEnter: U,
    }),
    N = iIo(COs),
    { unplaceable: E } = e,
    H = HLd(async (a, g) => {
      if (E !== void 0 && a !== e.text) return { drop: E };
      let h = await (g.managedHooksOnly ? y.managed(a) : y.pass(a, g));
      if (F(h) && C()) throw wXe(m);
      return W(a, h.blocked);
    }, N.perform),
    V,
    M = await cHn(
      sIo(
        N,
        NHd(qJi(e.input, e.pastedContents), p.modelFacts.model, (a) =>
          iwn({
            signal: m,
            origin: i?.origin,
            isByPerson: i?.isByPerson,
            core: { "prompt.submit": H.core },
            managed: { "prompt.submit": H.managed },
            trace: (g) => {
              if (V) xe(g, V.context);
            },
          }).prompt.submit(
            ce({
              submission: e,
              attachments: a,
              origin: Bxl({
                origin: o,
                bridgeOrigin: r,
                wakeupSource: c,
                mode: n,
                promptSource: l,
              }),
              turnId: s,
              shouldWait: d,
            }),
          ),
        ),
      ),
      m,
    );
  if (M === void 0) {
    await y.settled();
    let a = y.blockedText(),
      g = a === void 0 ? void 0 : y.commit(a),
      _ = g?.blocked,
      h = a !== void 0 && g !== void 0 && _ !== void 0;
    return (
      t(
        "prompt.submit: interrupted while a hook checked the prompt: " +
          (h ? "the block given beneath it stands" : "no verdict"),
      ),
      i?.settle(h ? W(a, _) : { drop: s$i }),
      h ? j(A(g, _, a), H.arrivedContext()) : CKn
    );
  }
  if (M.arrived) {
    let a = M.arrived;
    if (((V = a), a.text !== e.text))
      t(`prompt.submit: text rewritten by a hook (${e.text.length} -> ${a.text.length} chars)`);
    let g = Fe(y.commit(a.text), T ? { ...a, origin: void 0 } : a, y.sessionTitle()),
      h = g.wasCancelled === !0 && C() && g.proceeds ? CKn : g,
      X = ge(B, h);
    return (
      i?.settleWhen(X.then(() => a)),
      X.then(
        () => N.done(a),
        (Pe) => N.failed(Pe),
      ),
      h
    );
  }
  let w = M.answered,
    S = H.runs.last(),
    Q = DLd(w, S?.made);
  t(`prompt.submit: dropped (${Q.drop})`), i?.settle(Q);
  let K = y.managedRun();
  if (K?.blocked) return (y.commit(e.text), A(K, K.blocked, e.text));
  if (E !== void 0 && S?.made.drop === E)
    return { ended: AKn(E, { kind: "no_verdict", noVerdictKind: "rewrite_unplaceable" }) };
  let I = S ? y.commit(S.input) : void 0,
    z = I?.blocked,
    he = w.drop !== void 0 && S !== void 0 && !Ke(w, S),
    Se = H.arrivedContext();
  if (S !== void 0 && I !== void 0 && z !== void 0 && !he) return j(A(I, z, S.input), Se);
  if (m.aborted && (I?.blocked === void 0 || F(I)) && C()) return CKn;
  let J = w.drop !== void 0;
  return {
    ended: AKn(
      J ? `Prompt dropped by a hook: ${zre(w.drop)}` : `Prompt not submitted: ${COs}`,
      J ? { kind: "dropped_by_hook", ...lHo(w.drop) } : { kind: "not_passed_on" },
    ),
  };
}
function OOt() {
  return NP() && !jn();
}
function wt(e, o) {
  if (!e) return "idle-fork";
  return o ? "defer-then-fork" : "abort-then-fork";
}
function Ut(e) {
  let { inFlight: o } = e;
  if (e.isBg) return { ok: !0, via: "detach", inFlight: o };
  if (!e.fleetEnabled) return { ok: !1, reason: "fleet-disabled", inFlight: o };
  if (e.isRemote) return { ok: !1, reason: "remote", inFlight: o };
  if (e.persistenceDisabled) return { ok: !1, reason: "persistence", inFlight: o };
  if (e.isExternalLoading) return { ok: !1, reason: "loading", inFlight: o };
  return { ok: !0, via: wt(e.isLoading, e.betweenCalls), inFlight: o };
}
function a$i(e, o) {
  return !o && !Ot(e);
}
function Ot(e) {
  for (let o = e.length - 1; o >= 0; o--) {
    let r = e[o];
    if (r.type === "assistant") return r.message?.stop_reason === null;
    if (r.type === "user") return !1;
  }
  return !1;
}
function PTs(e) {
  let o = 0;
  for (let r = e.length - 1; r >= 0; r--) {
    let n = e[r];
    if (n.type === "assistant") {
      if (n.message?.stop_reason !== null) return o;
      for (let s of n.message?.content ?? [])
        if (s.type === "text" && typeof s.text === "string") o += s.text.length;
    } else if (n.type === "user") return o;
  }
  return o;
}
function OTs(e, o) {
  let r = e.length;
  for (let s = e.length - 1; s >= 0; s--) {
    let d = e[s];
    if (d.type === "assistant") {
      if (d.message?.stop_reason !== null) break;
      r = s;
    } else if (d.type === "user") break;
  }
  let n = "";
  for (let s = r; s < e.length; s++) {
    let d = e[s];
    if (d.type !== "assistant") continue;
    for (let p of d.message?.content ?? [])
      if (p.type === "text" && typeof p.text === "string") n += p.text;
  }
  return n + (o ?? "");
}
function Jbr(e) {
  let o,
    r = !1;
  return (n) => {
    if (r) return !0;
    try {
      return ((o ??= h4t(e())), Ybr(n.under, o));
    } catch (s) {
      return (
        (r = !0), t(`heldScreening could not read the screening: ${s}`, { level: "error" }), !0
      );
    }
  };
}
function ITs(e, o) {
  let r = 0;
  for (let n of e) {
    if (qen(n)) continue;
    if (
      n.priority === "later" ||
      n.drainOnly === !0 ||
      n.waitsOutStop === !0 ||
      n.screeningPending === !0 ||
      n.answeredPost !== void 0 ||
      (n.promptSubmitted !== void 0 && o !== void 0 && o(n.promptSubmitted)) ||
      n.mode === "bash" ||
      n.mode === "poll-event" ||
      (mg(n.value) && !n.skipSlashCommands)
    )
      r++;
  }
  return r;
}
function KSl(e) {
  return `Still backgrounding after the current tool \u2014 waiting for ${e} running ${P(e, "subagent")} so the work carries over. Press \u2190 again to skip ahead and restart ${e === 1 ? "it" : "them"} from the beginning.`;
}
function WCo(e, o) {
  return `Backgrounding cancelled \u2014 ${e}.${o === void 0 ? "" : ` ${o}`}`;
}
var Qbr = WCo("you have unsent text in the input", "Send it or clear it, then press \u2190 again."),
  VSl = "Still backgrounding after the current tool \u2014 a question is waiting for your answer.",
  MTs = WCo("the turn was stopped");
function ke(e) {
  if (e.type !== "user") return !1;
  let o = e.message?.content;
  return (
    Array.isArray(o) &&
    o[0]?.type === "tool_result" &&
    o.every((r) => r.type === "tool_result" || r.type === "text" || r.type === "image")
  );
}
function Et(e) {
  if (e.type === "system") return !0;
  if (e.type === "assistant") {
    if (e.isApiErrorMessage === !0) return !1;
    let o = e.message?.stop_reason;
    return o === null || o === "tool_use";
  }
  if (e.type === "user") return bg(e);
  return !1;
}
function $hn(e) {
  let o = e.length,
    r = !1;
  while (o > 0) {
    let s = e[o - 1];
    if (s.type === "user")
      if (bg(s)) r ||= ke(s);
      else if (r && ke(s));
      else break;
    else if (s.type === "assistant") {
      if (!Et(s)) break;
      r = !1;
    }
    o--;
  }
  let n = e
    .slice(o)
    .filter((s) => s.type !== "user" && s.type !== "assistant" && s.type !== "system");
  if (o + n.length === e.length) return e;
  return [...e.slice(0, o), ...n];
}
function GCo(e) {
  let o = $hn(e);
  for (let r = o.length - 1; r >= 0; r--) {
    let n = o[r].type;
    if (n === "user" || n === "assistant") return o[r].uuid;
  }
  return;
}
function qSl(e, o) {
  if (e === null || e.length < 1 || e.length > o.length) return !1;
  let r = e.length - 1;
  if (o[r]?.uuid !== e.uuid) return !1;
  for (let n = e.length; n < o.length; n++) {
    let s = o[n].type;
    if (s === "user" || s === "assistant") return !1;
  }
  return !0;
}
function Zbr(e) {
  for (let o = e.length - 1; o >= 0; o--) {
    let r = e[o];
    if (r.type === "user") return !bg(r);
    if (r.type === "assistant") return !1;
  }
  return !1;
}
function ekr(e) {
  return e.ok && e.via !== "detach";
}
function RKn(e) {
  return Ut({
    ...e,
    fleetEnabled: NP(),
    isRemote: jn(),
    persistenceDisabled: Zl() || JNs()?.code === k_n,
  });
}
export {
  TKn,
  AKn,
  CKn,
  r$i,
  s$i,
  ADd,
  ATs,
  CTs,
  RTs,
  i$i,
  h4t,
  xTs,
  Ybr,
  CDd,
  Xbr,
  OOt,
  a$i,
  PTs,
  OTs,
  Jbr,
  ITs,
  KSl,
  WCo,
  Qbr,
  VSl,
  MTs,
  $hn,
  GCo,
  qSl,
  Zbr,
  ekr,
  RKn,
};
