// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { TYe, WHe } from "/$bunfs/root/chunk-h4ftnyhr.js";
import { jzl, Y7n } from "/$bunfs/root/chunk-nmxv13n0.js";
import { mSi, hSi } from "/$bunfs/root/chunk-0xsb5wj3.js";
import { Aqe } from "/$bunfs/root/chunk-123bzdsd.js";
var D = new Set([
  "userSettings",
  "localSettings",
  "flagSettings",
  "projectSettings",
  "policySettings",
]);
function u_i(e) {
  let g = e.createSession ?? mSi,
    l = e.createSender ?? hSi,
    d = e.isServingMuted ?? TYe,
    r = d(),
    s = g({
      launchDir: e.launchDir,
      memory: e.memory,
      getTools: e.getTools,
      respond: (o, t) => e.manager()?.respondToForwardedHook(o, t) ?? !1,
      release: (o) => e.manager()?.releaseForwardedHook(o),
      onLine: e.onLine,
      ...(e.trustAccepted && { trustAccepted: e.trustAccepted }),
      isMuted: () => r,
    }),
    n = l({
      launchDir: e.launchDir,
      memory: e.memory,
      cloudSessionId: e.cloudSessionId,
      session: s,
      sendControlRequest: (o, t) => {
        let c = e.manager();
        if (c === null)
          return Promise.reject(Error("[RemoteSessionManager] Cannot send: not connected"));
        return c.sendControlRequest(o, t);
      },
      syncRoot: e.syncRoot,
      servingMuted: r,
      onLine: e.onLine,
      storageV5: e.storageV5,
    }),
    m = (e.onServingMuteRecheck ?? WHe)(() => {
      try {
        let o = d();
        if (o === r) return;
        if (o) (r = !0), n.servingMute(!0);
        else n.servingMute(!1), (r = !1);
      } catch (o) {
        i(o);
      }
    }),
    S = e.registerCleanup(() => n.unregister(Y7n)),
    v = e.subscribeSettingsChanges((o) => {
      if (D.has(o)) n.settingsChanged();
    }),
    p = s.onStoppedWhileRunning(() => n.requestRegistration("stopped_while_running")),
    k = (e.subscribeConsent ?? ((o) => jzl(e.memory.consentAnnounced, o)))((o) =>
      n.consentDecided(o),
    ),
    a = (o) => () => {
      try {
        n.requestRegistration(o);
      } catch (t) {
        i(t);
      }
    },
    h = e.memory.noteAttached(e.launchDir),
    u = !1;
  return {
    callbacks: {
      onForwardedHookCallback: (o) => {
        s.handleForwardedHook(o);
        let t = Aqe(o.callbackId)?.instanceId,
          { registeredInstanceId: c, instanceId: y } = n.snapshot();
        if (t !== void 0 && (t === c || t === y)) n.activity();
      },
      onForwardedHookCancelled: (o, t) => {
        s.handleCancelled(o, t);
      },
    },
    onStreamConnected: a("connected"),
    onWorkerInit: a("init"),
    onWorkerUp: a("worker_up"),
    onTurnInFlight: () => n.turnInFlight(),
    onTurnEnded: () => n.turnEnded(),
    beforeSend: () => n.ensureRegistered(),
    snapshot: () => n.snapshot(),
    dispose: () => {
      if (u) return;
      (u = !0), h(), m(), v(), p(), k(), S();
      let o = n.unregister(Y7n);
      n.dispose();
      let t = e.registerCleanup(() => o);
      o.then(t, t), s.dispose();
    },
  };
}
export { u_i };
