// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K, L$n, l6a } from "/$bunfs/root/chunk-j1694q4f.js";
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie } from "/$bunfs/root/chunk-xjthbgqx.js";
import { wi, ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { gsi } from "/$bunfs/root/chunk-j85bstts.js";
import { ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { iK } from "/$bunfs/root/chunk-jgkena3t.js";
function m() {
  let e = l6a(),
    n = e === void 0 ? gsi() : void 0,
    [t, o] =
      e !== void 0
        ? [Math.max(0, Date.now() - e), "session_switch"]
        : n !== void 0
          ? [Math.max(0, Date.now() - n), "spawn_stamp"]
          : [K() ? void 0 : Math.round(process.uptime() * 1000), "process_start"];
  return {
    msSinceSessionStart: t,
    startAnchor: p(o),
    isRemoteSession: Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID),
  };
}
function h(e) {
  let n = L$n();
  if (n.has(e)) return !1;
  return (n.add(e), !0);
}
function TEl(e, n) {
  if (e === 0 || !h("tools_added")) return;
  l("tengu_chrome_tools_added", { ...m(), toolCount: e, discoverySource: p(n) });
}
function qEr(e) {
  if (!h("tool_attempted")) return;
  l("tengu_chrome_tool_attempted", { ...m(), ...(e && { messageClientPlatform: iK(e) }) });
}
function AEl(e) {
  if (!h("bridge_connected")) return;
  l("tengu_chrome_bridge_connected", { ...m(), bridgeStatus: me(e) });
}
function CEl() {
  if (!h("extension_connected")) return;
  l("tengu_chrome_extension_connected", m());
}
function YEr(e) {
  l("tengu_chrome_tool_call_disconnected", { ...m(), tokenAccountMismatch: e });
}
var M = 5000,
  x = 4000,
  _ = 1000,
  b = 4000,
  y = 1000,
  R = 250;
function REl(e) {
  e.browserRosterVersion++, e.browserRosterChanged.emit();
}
async function xEl(e) {
  let n = ta(),
    t = n.bridgeBinding,
    o = t?.socketClient;
  if (
    t === void 0 ||
    o?.listConnectedExtensions === void 0 ||
    o.hasActiveSelection?.() === !0 ||
    !S("tengu_hushed_lantern", !0)
  )
    return !1;
  if (
    !(
      Boolean(t.context.getPersistedDeviceId?.()) ||
      ((
        await ue(
          Promise.resolve().then(() => t.context.getLocalDeviceIds?.()),
          _,
        ).catch(() => {
          return;
        })
      )?.size ?? 0) > 0
    )
  )
    return !1;
  if (n.relayConnectFailed === o && !o.isConnected()) return !1;
  let w = o.listConnectedExtensions.bind(o),
    u = wi.monotonicNow(),
    c = n.noBrowserFound?.client === o && n.noBrowserFound.rosterVersion === n.browserRosterVersion,
    r = c
      ? "none_cached"
      : await gn(B(n, o, w), e, () => new Ie()).catch((f) => {
          if (e.aborted) return "aborted";
          return (i(f), "failed");
        });
  if (r !== "present" && r !== "roster_changed" && !c)
    a("chrome_permission_prompt", `browser_check_${r}`, {
      elapsed_ms: Math.round(wi.monotonicNow() - u),
    });
  return r === "none" || r === "none_short_wait" || r === "none_cached";
}
async function PEl() {
  let e = ta().bridgeBinding?.socketClient;
  if (e?.listConnectedExtensions === void 0) return !1;
  let n = await C(e, e.listConnectedExtensions.bind(e), _).catch((t) => (i(t), "failed"));
  if (n !== "none" && n !== "present") a("chrome_setup_card_answer", `browser_check_${n}`);
  return n === "none";
}
function OEl(e) {
  let n = ta().bridgeBinding?.socketClient;
  return gn(
    ue(Promise.resolve(n?.isConnected() === !0 ? n.peekTargetBrowser?.() : void 0), _),
    e,
    () => new Ie(),
  ).catch(() => {
    return;
  });
}
async function B(e, n, t) {
  let o = wi.now() + M;
  if ((await ue(n.ensureConnected(), x)) !== !0)
    return ((e.relayConnectFailed = n), "connect_failed");
  e.relayConnectFailed = void 0;
  let d = e.browserRosterVersion,
    w = wi.now(),
    u = await C(n, t, _);
  if (u !== "none" || e.browserRosterVersion !== d) return u === "none" ? "roster_changed" : u;
  let c = n.browserReturnWaitMs?.(),
    r = c ?? Math.min(b, o - wi.now() - R);
  if (c === void 0 && r < y) return "no_time_to_wait";
  let f = () => {},
    A = new Promise((E) => {
      f = e.browserRosterChanged.subscribe(E);
    });
  if ((await ue(A, r).finally(() => f()), e.browserRosterVersion !== d)) return "roster_changed";
  let g = await C(n, t, _);
  if (g !== "none" || e.browserRosterVersion !== d) return g === "none" ? "roster_changed" : g;
  if (c === void 0 && wi.now() - w < b) return "none_short_wait";
  return ((e.noBrowserFound = { client: n, rosterVersion: d }), "none");
}
async function C(e, n, t) {
  let o = await ue(n(), t);
  if (!e.isConnected()) return "connection_lost";
  if (o === void 0) return "list_timeout";
  return o.length > 0 ? "present" : "none";
}
export { TEl, qEr, AEl, CEl, YEr, REl, xEl, PEl, OEl };
