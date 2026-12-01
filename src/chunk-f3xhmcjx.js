// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { e1e } from "/$bunfs/root/chunk-rq057za9.js";
import { w } from "/$bunfs/root/chunk-8q86f8bc.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { kn, Ve, _e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { jg } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Izr } from "/$bunfs/root/chunk-x9w33qz0.js";
import { AN } from "/$bunfs/root/chunk-nx5sdkmr.js";
import { bZn } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { _c } from "/$bunfs/root/chunk-qg8922hf.js";
import { u9, bN } from "/$bunfs/root/chunk-t2kcr1s0.js";
import { bgr } from "/$bunfs/root/chunk-thaprncj.js";
import { B9e } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { IIn, U9e, i8r, wJs } from "/$bunfs/root/chunk-pwjrdk19.js";
import { kgr } from "/$bunfs/root/chunk-m1k7ybhn.js";
import { Tyt } from "/$bunfs/root/chunk-nabj303b.js";
import { Bkt } from "/$bunfs/root/chunk-pf5z4qa4.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
function B() {
  return !_e().remoteDialogSeen;
}
async function Bpn(r, d) {
  await Tyt({ credentials: r, storageV5: d });
  let a = await bZn();
  if (a) {
    if (a.orgPolicyDenied) AN("allow_remote_control", "slash_command");
    return { kind: "error", message: a.reason };
  }
  if (jg()) return { kind: "error", message: Izr };
  let s = await bgr();
  if (s) return { kind: "error", message: s };
  if (!(ae() && r !== void 0 ? await bN(r) : u9())) return { kind: "error", message: B9e };
  if ((await wJs(r), await i8r())) {
    let o = Bkt();
    if (o !== null) return { kind: "error", message: o };
    if (U9e()) return { kind: "error", message: IIn };
    return { kind: "unenrolled-trusted-device" };
  }
  return (t("[bridge] Prerequisites passed, enabling bridge"), null);
}
function WOi() {
  return { askedAs: f(kn()) };
}
async function Vvo({
  setAppState: r,
  requestDialog: d,
  dialogStore: a,
  storageV5: s,
  via: g,
  name: o,
  sessionGroupingId: i,
  consent: u,
  onCalloutRequested: b,
}) {
  kgr(s);
  let c = { action: w("connect"), via: w(g) };
  if (u !== void 0 && f(kn()) !== u.askedAs)
    return (
      t(
        "[bridge:repl] Remote Control consent was given under a different account than is signed in now \u2014 not enabling",
      ),
      { kind: "account_changed" }
    );
  if (a?.getState().open.some((n) => n.kind === e1e.kind)) return { kind: "already_asking" };
  if (B()) {
    let n;
    if (u !== void 0) n = !0;
    else {
      if (!d) return { kind: "cannot_ask" };
      r((m) =>
        m.replBridgeInitialName === o && m.replBridgeSessionGroupingId === i
          ? m
          : { ...m, replBridgeInitialName: o, replBridgeSessionGroupingId: i },
      ),
        b?.();
      let e = WOi(),
        k = await d(e1e, {}, { place: "under" });
      if (((n = k === "enable" && f(kn()) === e.askedAs), k === "enable" && !n))
        t(
          "[bridge:repl] Remote Control callout answered under a different account than it was asked for \u2014 not enabling",
        );
    }
    if (n && u === void 0) Ve((e) => (e.remoteDialogSeen ? e : { ...e, remoteDialogSeen: !0 }), s);
    if (n) l("tengu_bridge_command", c);
    return (
      r((e) => {
        if (n)
          return e.replBridgeEnabled && e.replBridgeExplicit && !e.replBridgeOutboundOnly
            ? e
            : {
                ...e,
                replBridgeEnabled: !0,
                replBridgeExplicit: !0,
                replBridgeOutboundOnly: !1,
                replBridgeError: void 0,
                replBridgeErrorKind: void 0,
                ...(u !== void 0 && { replBridgeInitialName: o, replBridgeSessionGroupingId: i }),
              };
        return e.replBridgeInitialName === void 0 && e.replBridgeSessionGroupingId === void 0
          ? e
          : { ...e, replBridgeInitialName: void 0, replBridgeSessionGroupingId: void 0 };
      }),
      n ? { kind: "enabled" } : { kind: "declined" }
    );
  }
  l("tengu_bridge_command", c);
  let p = !1;
  return (
    r((n) => {
      if (n.replBridgeEnabled && !n.replBridgeOutboundOnly) {
        if (i !== void 0) p = !0;
        return n;
      }
      return {
        ...n,
        replBridgeEnabled: !0,
        replBridgeExplicit: !0,
        replBridgeOutboundOnly: !1,
        replBridgeInitialName: o,
        replBridgeSessionGroupingId: i,
        replBridgeError: void 0,
        replBridgeErrorKind: void 0,
      };
    }),
    p ? { kind: "already_on_project_fixed" } : { kind: "enabled" }
  );
}
async function Nul({ getAppState: r, signal: d, timeoutMs: a, pollMs: s = 200 }) {
  let g = Date.now() + a;
  for (;;) {
    d.throwIfAborted();
    let o = _c();
    if (o !== null && o.outboundOnly !== !0) return "connected";
    let i = r();
    if (!i.replBridgeEnabled || i.replBridgeError !== void 0) return "failed";
    if (Date.now() >= g) return "timed_out";
    await G(s, d);
  }
}
function f(r) {
  return r && `${r.accountUuid}/${r.organizationUuid || ""}`;
}
export { Bpn, WOi, Vvo, Nul };
