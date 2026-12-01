// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Exo, Txo } from "/$bunfs/root/chunk-qg4qcnzv.js";
import { Vz, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { Zp } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { oje, vCe, FFs, $Fs, jme } from "/$bunfs/root/chunk-80fdvzwc.js";
import { Rte } from "/$bunfs/root/chunk-hahse2p4.js";
import { fq, ewe } from "/$bunfs/root/chunk-hhdhzf5y.js";
import { MTr, a6t } from "/$bunfs/root/chunk-g9z5rq5x.js";
import { Lgn, q4t } from "/$bunfs/root/chunk-qqdewe52.js";
import { hze } from "/$bunfs/root/chunk-rrep6nmg.js";
class w {
  urlFlows = new Map();
  deps;
  client;
  constructor(t, e) {
    (this.deps = t), (this.client = e);
  }
  hasCompletionChannel() {
    return this.client?.getProtocolEra?.() !== "modern";
  }
  rebind(t) {
    this.deps = t;
  }
  handle = async (t, e) => {
    let { signal: o } = e,
      { serverName: i } = this.deps;
    if (Rte({ name: i }) !== void 0) return { action: "cancel" };
    let n = "transportErrorState" in e ? e.transportErrorState : this.deps.transportErrorState;
    if (n) n.pendingElicitations++;
    Ge(i, `Received elicitation request: ${Lgn(t.params)}`);
    let { params: r } = t,
      s = y(r);
    l("tengu_mcp_elicitation_shown", { mode: p(s) });
    try {
      let a = await this.deps.runElicitationHooks(i, r, o);
      if (a)
        return (
          Ge(i, `Elicitation resolved by hook: ${q4t(s, a)}`),
          l("tengu_mcp_elicitation_response", { mode: p(s), action: p(a.action), byHook: !0 }),
          c("mcp_elicitation_handle"),
          a
        );
      let u = r.mode === "url" && this.hasCompletionChannel() ? r.elicitationId : void 0,
        { result: d, flow: E } = await this.ask(r, o, s, u, n);
      if (d === a6t) return (c("mcp_elicitation_handle"), d);
      Ge(i, `Elicitation response: ${q4t(s, d)}`);
      let f = await this.deps.runElicitationResultHooks(i, d, o, s, u);
      if (f.action !== d.action)
        l("tengu_mcp_elicitation_result_hook", { mode: p(s), action: p(f.action) });
      if (r.mode === "url" && d.action === "accept" && f.action !== "accept")
        this.abandonWaiting(u, E);
      return (c("mcp_elicitation_handle"), f);
    } catch (a) {
      return (
        fc(i, `Elicitation error: ${a}`),
        m("mcp_elicitation_handle", "handler_error"),
        { action: "cancel" }
      );
    } finally {
      if (n) n.pendingElicitations--, (n.lastElicitationClosedAt = Date.now());
    }
  };
  complete = (t) => {
    let e = this.urlFlows.get(t);
    if (!e || e.size === 0) return !1;
    for (let o of e) (o.completed = !0), o.closeWaiting?.();
    return !0;
  };
  abandonWaiting(t, e) {
    e?.closeWaiting?.(), this.forget(t, e);
  }
  async ask(t, e, o, i, n) {
    if (e.aborted || hze()) return { result: { action: "cancel" }, flow: void 0 };
    let { serverName: r, requestDialog: s } = this.deps,
      a = MTr(e),
      u = !1,
      d;
    if (i !== void 0) {
      d = { completed: !1, closeWaiting: void 0 };
      let g = this.urlFlows.get(i);
      if (g) g.add(d);
      else this.urlFlows.set(i, new Set([d]));
    }
    let E = Array.from(n?.activeCallWatchdogs ?? [], (g) => g.holdForQuestion?.()),
      f = await s(
        fq,
        {
          serverName: r,
          params: t,
          ...(t.mode === "url" && i === void 0 && { userConfirmsCompletion: !0 }),
          ...(a && { canWait: a }),
        },
        {
          place: "under",
          signal: e,
          onAnsweredOverBridge: () => {
            u = !0;
          },
          ...(a && { alsoHideWhile: ["draft"] }),
        },
      ).finally(() => {
        for (let g of E) g?.();
      });
    if (!e.aborted) l("tengu_mcp_elicitation_response", { mode: p(o), action: p(f.action) });
    if (a && f.action === "cancel" && !e.aborted)
      return (this.forget(i, d), { result: a6t, flow: void 0 });
    if (t.mode === "url" && f.action === "accept" && d && !u)
      if (d.completed) this.forget(i, d);
      else this.showWaiting(t, i, d, e, n);
    else this.forget(i, d);
    return { result: f, flow: d };
  }
  async showWaiting(t, e, o, i, n) {
    let r = new AbortController();
    if (((o.closeWaiting = () => r.abort()), n)) n.pendingElicitations++;
    try {
      await this.deps.requestDialog(
        ewe,
        {
          serverName: this.deps.serverName,
          params: t,
          waitingState: { actionLabel: "Skip confirmation" },
        },
        { signal: AbortSignal.any([r.signal, i]), succeeds: !0 },
      );
    } finally {
      if (n) n.pendingElicitations--, (n.lastElicitationClosedAt = Date.now());
    }
    this.forget(e, o);
  }
  forget(t, e) {
    if (t === void 0 || e === void 0) return;
    let o = this.urlFlows.get(t);
    if (!o) return;
    if ((o.delete(e), o.size === 0)) this.urlFlows.delete(t);
  }
}
function y(t) {
  return t.mode === "url" ? "url" : "form";
}
var R = new WeakMap();
function h(t, e) {
  let o = R.get(t);
  if (o) return (o.rebind(e), o);
  let i = new w(e, t);
  return (R.set(t, i), i);
}
function _2d(t) {
  let e = Txo.safeParse(t?.[Exo]);
  return e.success ? { taskId: e.data.taskId } : null;
}
function S2d(t, e, o, i) {
  if (Rte({ name: e }) !== void 0) return;
  let n = h(t, {
    serverName: e,
    requestDialog: o,
    transportErrorState: i,
    runElicitationHooks: _Er,
    runElicitationResultHooks: SEr,
  });
  try {
    t.setRequestHandler("elicitation/create", (r, s) => n.handle(r, { signal: s.mcpReq.signal })),
      t.setNotificationHandler("notifications/elicitation/complete", (r) => {
        let { elicitationId: s } = r.params;
        if (
          (Ge(e, `Received elicitation completion notification: ${s}`),
          jme(oje(), {
            message: `MCP server "${e}" confirmed elicitation ${s} complete`,
            notificationType: "elicitation_complete",
          }).catch(vCe),
          !n.complete(s))
        )
          Ge(e, `Ignoring completion notification for unknown elicitation: ${s}`);
      });
  } catch {
    return;
  }
}
function sji({ connected: t, params: e, signal: o, requestDialog: i, transportErrorState: n }) {
  return h(Zp(t.client), {
    serverName: t.name,
    requestDialog: i,
    transportErrorState: t.transportErrorState,
    runElicitationHooks: _Er,
    runElicitationResultHooks: SEr,
  }).handle({ params: e }, { signal: o, transportErrorState: n });
}
async function _Er(t, e, o) {
  let i = oje();
  if (i.project === null && !K()) throw new Vz();
  try {
    let n = e.mode === "url" ? "url" : "form",
      r = "url" in e ? e.url : void 0,
      s = "elicitationId" in e ? e.elicitationId : void 0,
      { elicitationResponse: a, blockingError: u } = await FFs({
        session: i,
        serverName: t,
        message: e.message,
        requestedSchema: "requestedSchema" in e ? e.requestedSchema : void 0,
        signal: o,
        mode: n,
        url: r,
        elicitationId: s,
      });
    if (u) return { action: "decline" };
    if (a) return { action: a.action, content: a.content };
    return;
  } catch (n) {
    fc(t, `Elicitation hook error: ${n}`);
    return;
  }
}
async function SEr(t, e, o, i, n) {
  let r = oje();
  if (r.project === null && !K()) throw new Vz();
  try {
    let { elicitationResultResponse: s, blockingError: a } = await $Fs({
      session: r,
      serverName: t,
      action: e.action,
      content: e.content,
      signal: o,
      mode: i,
      elicitationId: n,
    });
    if (a)
      return (
        jme(r, {
          message: `Elicitation response for server "${t}": decline`,
          notificationType: "elicitation_response",
        }).catch(vCe),
        { action: "decline" }
      );
    let u = s ? { action: s.action, content: s.content ?? e.content } : e;
    return (
      jme(r, {
        message: `Elicitation response for server "${t}": ${u.action}`,
        notificationType: "elicitation_response",
      }).catch(vCe),
      u
    );
  } catch (s) {
    return (
      fc(t, `ElicitationResult hook error: ${s}`),
      jme(r, {
        message: `Elicitation response for server "${t}": ${e.action}`,
        notificationType: "elicitation_response",
      }).catch(vCe),
      e
    );
  }
}
export { _2d, S2d, sji, _Er, SEr };
