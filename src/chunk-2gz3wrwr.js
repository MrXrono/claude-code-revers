// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Cp } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nd, vVe } from "/$bunfs/root/chunk-km97xqf9.js";
import { fl, kn, S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lrn, _Ke, SKe } from "/$bunfs/root/chunk-we8hdwty.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { rEe } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Cx } from "/$bunfs/root/chunk-j4fjspf9.js";
import { s4, kj } from "/$bunfs/root/chunk-gqybr0da.js";
import { v4s } from "/$bunfs/root/chunk-8k17a733.js";
import { ONt } from "/$bunfs/root/chunk-ww2n23v7.js";
import { ZQl, eZl, tZl, nZl, oZl, i2r, ema } from "/$bunfs/root/chunk-41wbve57.js";
import { Hj } from "/$bunfs/root/chunk-f933qxrf.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
function b() {
  return S("tengu_mcp_url_elicitation", !0);
}
function y() {
  return S("tengu_mcp_legacy_url_elicitation", !0) === !0;
}
var x = { [ONt]: {} },
  RGo = { extensions: x };
function Dwt(n) {
  let { tasks: e, extensions: o, ...t } = n;
  if (o === void 0 || !(ONt in o)) return o === void 0 ? t : { ...t, extensions: o };
  let { [ONt]: r, ...u } = o;
  return Object.keys(u).length > 0 ? { ...t, extensions: u } : t;
}
var T = "io.modelcontextprotocol/ui",
  O = "text/html;profile=mcp-app";
function Ust() {
  return s.CLAUDE_CODE_MCP_APPS_HOST === !0;
}
function UZn() {
  return Ust() && s.CLAUDE_CODE_MCP_APPS_NO_TOOL_ROUTE === !0;
}
function w() {
  return {
    roots: { listChanged: !0 },
    elicitation: {},
    ...(Ust() && { extensions: { [T]: { mimeTypes: [O] } } }),
  };
}
function BZn() {
  let n = w();
  return s4() === "v2" && !kj() ? I(n) : n;
}
function I(n) {
  return (sd() ? lt().sessionFollowsTasks : Cx())
    ? { ...n, extensions: { ...n.extensions, ...x } }
    : n;
}
function lRn() {
  let n = BZn();
  if (!b()) return n;
  return { ...n, elicitation: { form: {}, url: {} } };
}
function b4s(n, { denylisted: e }) {
  let o =
      (n.type === void 0 ||
        n.type === "stdio" ||
        n.type === "sse" ||
        n.type === "http" ||
        n.type === "ws") &&
      !rEe(n),
    r =
      y() && !e && o && !("bareElicitationCapability" in n && n.bareElicitationCapability === !0)
        ? lRn()
        : BZn();
  return o ? Dwt(r) : r;
}
function dRn(n) {
  if (n === void 0) return;
  let e = vVe().safeParse(n);
  return e.success ? e.data : "blocked";
}
var h = ["blocked", "ask", "allow", void 0];
function Hpa(n, e) {
  return h.indexOf(n) <= h.indexOf(e) ? n : e;
}
function Vzr(n) {
  if ((n.blocked_by_organization ?? void 0) !== void 0) return n.blocked_by_organization !== !1;
  return (dRn(n.default_max_permission) ?? "blocked") === "blocked";
}
function wQl(n, e = !1, o = !1) {
  let t =
      o ||
      n.some((u) => (u.blocked_by_organization ?? u.default_max_permission ?? void 0) !== void 0),
    r = n.length > 0 && !t;
  return {
    addresses: ZQl((r ? [] : n).map((u) => ({ url: u.url, blocked: Vzr(u) }))),
    cut: e,
    sendsTheFields: t,
    noAnswer: r,
    counted: new Set(),
  };
}
function Npa(n) {
  return (n.blocked_by_organization ?? !1) !== !1 ? "blocked" : dRn(n.default_max_permission);
}
function xGo(n) {
  if (n === void 0) return;
  let e = lt().claudeAiConnectorBlockRows,
    o = e.find((r) => Hj(r.id) === n);
  if (o === void 0) return "unread";
  let t = OJt(o.url);
  return e
    .filter(({ url: r }) => OJt(r) === t)
    .map(Npa)
    .reduce(Hpa);
}
function OJt(n) {
  try {
    return Cp(new URL(n).href, "/");
  } catch {
    return n;
  }
}
function Lwt({ connectorId: n, orgMaxPermission: e } = {}) {
  let o = e !== "allow" ? dRn(e) : void 0;
  if (n === void 0 || o === "blocked") return o;
  let t = xGo(n);
  return t === "blocked" || t === "unread" ? t : (o ?? t);
}
function PGo(n) {
  let { claudeAiConnectorBlockIndex: e, claudeAiConnectorBlockRows: o } = lt(),
    t = o.find((r) => r.id === n);
  return e?.sendsTheFields === !0 && t !== void 0 && Vzr(t);
}
function bQl(n) {
  let e = lt().claudeAiConnectorBlockRows.find((o) => o.id === n);
  return PGo(n) && (e?.blocked_by_organization === !0 || e?.default_max_permission === "blocked");
}
function kQl() {
  return lt().claudeAiConnectorBlockIndex !== void 0;
}
function vQl() {
  return lt().claudeAiConnectorBlockIndex;
}
function Fpa() {
  return lt().claudeAiConnectorListStatus === "pending";
}
function $pa() {
  return lt().claudeAiConnectorListSkippedBySwitch;
}
function HYe() {
  let n = lt().claudeAiConnectorBlockIndex;
  return n !== void 0 && eZl(n.addresses);
}
function IJt(n) {
  let e = lt().claudeAiConnectorBlockIndex;
  return e === void 0 ? void 0 : oZl(e.addresses, n);
}
function EQl(n) {
  let e = lt().claudeAiConnectorBlockIndex;
  return e !== void 0 && tZl(e.addresses, n);
}
function P() {
  return lt().claudeAiConnectorBlockIndex?.cut === !0;
}
function qzr(n) {
  return n === "host" && P();
}
var v = "require_connector_block_on_plugin_servers",
  L = "require_connector_block_on_plugin_servers_count_only",
  k = { off: 0, fault: 0, unattributed: 0, count_only: 1, on: 2 };
function WGe() {
  let n = N();
  try {
    let e = lt();
    if (e.connectorBlockHeld === void 0 && k[n] === 0) return n;
    let o = R(e.connectorBlockHeld?.account);
    if (o !== e.connectorBlockHeld?.account) e.connectorBlockHeld = void 0;
    if (n !== "fault" && n !== "unattributed" && SKe())
      return (
        (e.connectorBlockHeld = n === "off" || o === void 0 ? void 0 : { position: n, account: o }),
        n
      );
    let t = e.connectorBlockHeld?.position;
    return t !== void 0 && k[t] > k[n] ? t : n;
  } catch (e) {
    if (k[n] > 0) B(e);
    return n;
  }
}
function B(n) {
  try {
    let e = !0;
    try {
      let o = lt().connectorBlockFaultsNoted;
      (e = !o.has("position")), o.add("position");
    } catch {}
    if (e) Hwt("The connector block's position could not be read", n);
  } catch {}
}
function R(n) {
  try {
    let e = fl().source === "claude.ai" ? kn() : void 0;
    return e?.organizationUuid ? `${e.accountUuid} ${e.organizationUuid}` : void 0;
  } catch {
    return n;
  }
}
function N() {
  let n = !1;
  try {
    let e = lrn(v),
      o = e === !1 ? lrn(L) : e;
    if (o === void 0) return "fault";
    if (!o) return "off";
    if (((n = !0), _Ke())) return "unattributed";
    return e ? "on" : "count_only";
  } catch (e) {
    if (!n) return "fault";
    return (B(e), "unattributed");
  }
}
function YHe() {
  return WGe() === "on";
}
var Bxe = "Connector list check";
function jxe(n) {
  return nd(n) || n.agentSource === "plugin";
}
function DG(n) {
  return (Fpa() || $pa() || lt().claudeAiConnectorListCutWhileOff) && jxe(n) && "url" in n && YHe();
}
function TQl(n, e) {
  let o = lt().claudeAiConnectorBlockIndex;
  if (o === void 0) return;
  let { counted: t } = o,
    r = [...e].filter(([d]) => !t.has(d));
  if (r.length === 0) return;
  let u = { unreadable: 0, address: 0, host: 0, opaque: 0, service: 0 };
  for (let [d, _] of r) if ((t.add(d), _ !== void 0)) u[_] += 1;
  let f = { mode: p(n), count: r.length };
  l("tengu_mcp_plugin_connector_check", f), c("mcp_plugin_connector_check", f);
  for (let d of nZl)
    if (u[d] > 0) {
      let _ = { mode: p(n), reason: p(d), count: u[d] };
      l("tengu_mcp_plugin_connector_block", _), c("mcp_plugin_connector_block", _);
    }
  if (u.unreadable > 0) g(n, "unreadable", u.unreadable);
  if (o.cut) g(n, "more_pages", r.length);
  if (o.noAnswer) g(n, "no_ceiling", r.length);
  if (o.addresses.blockedRowUnread) g(n, "unreadable_row", r.length);
}
function AQl(n, e, o, t, r) {
  if (!("url" in o) || !jxe(o)) return;
  try {
    let u;
    try {
      u = C(i2r(t, o.url, UZn())).slice(0, ema + 3);
    } catch {}
    lt().connectionCache?.namesSentByLiveClient.set(n, {
      serverName: e,
      url: v4s(o.url),
      names: u,
      hops: r && lt().connectorBlockHopsOfDial.get(r),
    });
  } catch {}
}
function Upa(n, e) {
  return M(n, e).flatMap((o) => {
    if (o.names === void 0) throw Error("The names that an open connection sent were not read");
    return o.names;
  });
}
function M(n, e) {
  let o = lt().connectionCache;
  if (!o?.liveClients.size || !("url" in e) || !jxe(e)) return [];
  let t = v4s(e.url);
  return [...o.liveClients].flatMap((r) => {
    let u = o.namesSentByLiveClient.get(r);
    return u?.serverName === n && u.url === t ? [u] : [];
  });
}
var U = 16;
function CQl(n, e) {
  lt().connectorBlockHopsOfDial.set(n, e);
}
function RQl(n, e, o) {
  if (n.taken === null || o === "" || URL.parse(o)?.href === URL.parse(e)?.href) return;
  if (n.taken.has(o) || n.taken.size < U) n.taken.add(o);
  else n.taken = null;
}
function E(n) {
  return n.some((e) => e?.taken === null) ? "unknown" : C(n.flatMap((e) => [...(e?.taken ?? [])]));
}
function Bpa(n, e) {
  return E(M(n, e).map((o) => o.hops));
}
function xQl(n) {
  return E([lt().connectionCache?.namesSentByLiveClient.get(n)?.hops]);
}
function PQl(n) {
  let e = lt().connectionCache?.namesSentByLiveClient.get(n);
  if (e !== void 0 && e.names === void 0)
    throw Error("The names that a connection sent were not read");
  return e?.names ?? [];
}
function jpa(n, e, o) {
  let t = lt().connectorBlocksAsSentCounted;
  if (t.has(e)) return;
  t.add(e);
  let r = { mode: p(n), reason: p(o), count: 1 };
  l("tengu_mcp_plugin_connector_block", r), c("mcp_plugin_connector_block", r);
}
function OQl(n, e, o) {
  let t = lt().connectorBlockMissesCounted,
    r = o.filter((f) => !t.has(f));
  if (r.length === 0) return;
  for (let f of r) t.add(f);
  let u = { mode: p(n), count: r.length };
  if (
    (l("tengu_mcp_plugin_connector_miss", { ...u, reason: p(e) }),
    e === "env_var" || e === "setting")
  )
    c("mcp_plugin_connector_list_off", { ...u, reason: p(e) });
  else if (e === "no_list") c("mcp_plugin_connector_no_list", u);
  else c("mcp_plugin_connector_local_command", u);
}
function Wpa(n) {
  try {
    let e = lt().connectorBlockFaultsNoted,
      o = `unread ${n}`;
    if (e.has(o)) return;
    if ((e.add(o), n === "fault")) a("mcp_plugin_connector_switch_unread", "read_failed");
    else c("mcp_plugin_connector_switch_unread");
  } catch (e) {
    Hwt("The connector block's count of an unread switch failed", e);
  }
}
function Hwt(n, e) {
  i(
    new A(
      `${n}: ${e instanceof Error ? e.name : typeof e}`,
      "The connector block's check or count failed",
    ),
  );
}
function jZn(n, e, o) {
  let t = n === "on" && e === "check_failed" && HYe(),
    r = lt().connectorBlockFaultsNoted,
    u = `${e} ${t}`;
  if (r.has(u)) return;
  if (
    (r.add(u),
    Hwt(`The connector block's ${e === "check_failed" ? "check" : "count"} failed (mode: ${n})`, o),
    t)
  )
    m("mcp_plugin_connector_check", e, { mode: p(n) });
  else a("mcp_plugin_connector_check", e, { mode: p(n) });
}
function g(n, e, o) {
  let t = { mode: p(n), count: o };
  l("tengu_mcp_plugin_connector_miss", { ...t, reason: p(e) }),
    a("mcp_plugin_connector_check", e, t);
}
export {
  RGo,
  Dwt,
  Ust,
  UZn,
  BZn,
  lRn,
  b4s,
  dRn,
  Hpa,
  Vzr,
  wQl,
  Npa,
  xGo,
  OJt,
  Lwt,
  PGo,
  bQl,
  kQl,
  vQl,
  Fpa,
  $pa,
  HYe,
  IJt,
  EQl,
  qzr,
  WGe,
  YHe,
  Bxe,
  jxe,
  DG,
  TQl,
  AQl,
  Upa,
  CQl,
  RQl,
  Bpa,
  xQl,
  PQl,
  jpa,
  OQl,
  Wpa,
  Hwt,
  jZn,
};
