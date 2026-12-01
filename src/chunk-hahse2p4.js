// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Zp, lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ene } from "/$bunfs/root/chunk-t7bdwc06.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { hos, iUe } from "/$bunfs/root/chunk-km97xqf9.js";
import { H8o, N8o } from "/$bunfs/root/chunk-c06abttg.js";
import { ym } from "/$bunfs/root/chunk-pxm1nak9.js";
import { pe } from "/$bunfs/root/chunk-at5h8wd2.js";
import { bHt, Ote, gAn, l3 } from "/$bunfs/root/chunk-m1qxtex9.js";
import { Gk } from "/$bunfs/root/chunk-n15jq2k2.js";
import { Ojr, kGe } from "/$bunfs/root/chunk-6h1wc1zb.js";
import { Ren } from "/$bunfs/root/chunk-f933qxrf.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
var y = new Set([
  "server/discover",
  "initialize",
  "notifications/initialized",
  "ping",
  "tools/list",
  "tools/call",
  "notifications/cancelled",
  "notifications/roots/list_changed",
]);
function Rte(e) {
  return iUe({ serverName: e.name }) ? new A(hos, "hosted desktop reached past its tools") : void 0;
}
function n1o(e, n) {
  let t = Rte(e);
  if (t === void 0) return;
  let r = n.send.bind(n);
  n.send = async (i, ...u) => {
    if (
      !("method" in i
        ? typeof i.method === "string" && y.has(i.method)
        : !Array.isArray(i) && "id" in i && ("result" in i || "error" in i))
    )
      throw t;
    return r(i, ...u);
  };
}
function R(e) {
  if (Nn(e.name) !== ym) return;
  let n = import.meta.require("/$bunfs/root/chunk-x0x7tm9d.js");
  return n.refusesRemoteBrowserCallOutsideChecks(e.name)
    ? Promise.reject(
        new A(
          n.REMOTE_BROWSER_OUTSIDE_CHECKS_REFUSED,
          "cloud browser called outside its permission check",
        ),
      )
    : void 0;
}
function w(e, n, t, r) {
  if (Ren(e.config))
    return import.meta
      .require("/$bunfs/root/chunk-na0wn0q9.js")
      .refuseRawCallByCopy(e, n, t, {
        signal: r?.signal,
        deadline: r?.timeout == null ? void 0 : Date.now() + r.timeout,
      });
  return;
}
function f5l(e, n) {
  if (Ren(e?.config)) {
    let t = import.meta.require("/$bunfs/root/chunk-na0wn0q9.js");
    return n instanceof t.RawCallRefusedError ? n.refusal : void 0;
  }
  return;
}
var C = Symbol("no time is left of the timeout");
function M(e, n) {
  if (
    n <= 0 ||
    e?.timeout == null ||
    e.resetTimeoutOnProgress === !0 ||
    e.maxTotalTimeout !== void 0
  )
    return e;
  let t = e.timeout - n;
  return t < 1 ? C : { ...e, timeout: t };
}
function g(e, n) {
  return import.meta.require("/$bunfs/root/chunk-na0wn0q9.js").noTimeLeftRefusal(e, n);
}
function l(e, n) {
  let t =
    Rte(e) ??
    (pe()
      ? import.meta.require("/$bunfs/root/chunk-h64x12aq.js").inProcessBuiltinRefusal(e, n)
      : void 0);
  return t && Promise.reject(t);
}
async function _9(e, n, t, r = !1, i = () => !1) {
  let { name: u, arguments: o } = n,
    s =
      l(e, r ? n.name : void 0) ??
      R(e) ??
      (Ene({ name: u, mcpInfo: { serverName: e.name, toolName: u } })
        ? Promise.reject(
            new A(
              "Nothing was saved or uploaded. This browser tool needs a permission check on each call, and this way of calling it skips that check. Only an ordinary tool call can run it.",
              "browser pane file tool called outside its permission check",
            ),
          )
        : void 0),
    d = s === void 0 ? w(e, u, o, t) : void 0,
    a = d === void 0 ? n : { ...n, name: u, ...("arguments" in n && { arguments: d.sent ?? o }) };
  if (d !== void 0) await d.held;
  let m = d === void 0 ? t : M(t, d.waited());
  if (m === C) throw g(e, u);
  let c = await (s ??
    import.meta
      .require("/$bunfs/root/chunk-zmj0s8bc.js")
      .mcpClientModule()
      .invokeToolRaw(e.client, a, m));
  if (e.config !== void 0 && Ote(e.config, c) && !i(c))
    bHt([c.content, c.structuredContent]), l3(c);
  if (kGe(c.structuredContent)) throw new H8o(e.name, a.name);
  if (
    c._meta?.[Ojr] !== void 0 &&
    !(Array.isArray(c.content) && c.content.some((T) => T.type === "text"))
  )
    throw new N8o(e.name, a.name);
  return c;
}
async function Rrt(e, n, t, r) {
  let i = await (l(e) ??
    import.meta
      .require("/$bunfs/root/chunk-zmj0s8bc.js")
      .mcpClientModule()
      .readResourceRaw(e.client, n, t, r));
  if (e.config !== void 0 && Ote(e.config, i)) bHt(i.contents), l3(i);
  return i;
}
async function PTn(e, n) {
  let t = await (l(e) ??
    import.meta
      .require("/$bunfs/root/chunk-zmj0s8bc.js")
      .mcpClientModule()
      .listToolsRaw(e.client, n, e.config));
  if (e.config !== void 0 && Ote(e.config, t)) l3(t);
  return t;
}
var h = f(() => Gk().looseObject({}));
function Bia(e, n, t) {
  let r = (o, s = t) => Zp(e.client).request(o, h(), { ...s, cacheMode: "bypass" }),
    i = () => {
      let { params: o } = n,
        s = o?.name,
        d = o?.arguments,
        a = w(e, typeof s === "string" ? s : "", d, t);
      if (a === void 0) return;
      let m = {
        ...n,
        ...(o !== void 0 && {
          params: {
            ...o,
            ...("name" in o && { name: s }),
            ...("arguments" in o && { arguments: a.sent ?? d }),
          },
        }),
      };
      return a.held.then(() => {
        let c = M(t, a.waited());
        if (c === C) throw g(e, typeof s === "string" ? s : "");
        return r(m, c);
      });
    };
  return (l(e) ?? (n.method === "tools/call" ? (R(e) ?? i()) : void 0) ?? r(n)).then((o) => {
    let { config: s } = e;
    if (s === void 0 || !Ote(s, o)) return o;
    let { method: d } = n;
    if (d === "resources/list" || d === "resources/templates/list") {
      for (let a of [o.resources, o.resourceTemplates]) if (Array.isArray(a)) gAn(s, a);
    } else if (d !== "tools/list" && d !== "prompts/list") bHt(o);
    return (l3(o), o);
  });
}
function p5l(e) {
  return lt().clientsBuiltWithTasks.get(Zp(e.client));
}
function Gq(e, n, t) {
  import.meta
    .require("/$bunfs/root/chunk-zmj0s8bc.js")
    .mcpClientModule()
    .onMcpNotification(e, n, t);
}
function K3e(e, n) {
  Zp(e.client).onclose = n;
}
function jia(e) {
  return Zp(e.client).onclose !== void 0;
}
function m5l(e, n) {
  let t = Zp(e.client),
    r = t.onclose;
  t.onclose = () => {
    r?.(), n();
  };
}
function h5l(e, n) {
  return l(e) ?? Zp(e.client).notification(n);
}
function g5l(e, n) {
  Zp(e.client)?.transport?.onmessage?.(n);
}
export { Rte, n1o, f5l, _9, Rrt, PTn, Bia, p5l, Gq, K3e, jia, m5l, h5l, g5l };
