// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Nd } from "/$bunfs/root/chunk-97d0q4ja.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { _W } from "/$bunfs/root/chunk-xs6bnakv.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var nJt = "x-ccr-ticket-session";
var u = new W(() => ({}));
async function bYe(e, n) {
  let { turns: t } = u.of(F().host);
  return t === void 0 ? e.map((r) => n(r)) : t.mapInTurns(e, n);
}
function Pqs(e, n) {
  let { turns: t } = u.of(F().host);
  return t?.startListing === void 0 ? n() : t.startListing(e, n);
}
var a = 64,
  g = 20,
  m = new Set([
    "mcp_invalid_oauth_token",
    "mcp_unauthorized_after_token_refresh",
    "mcp_oauth_token_refresh_failed",
    "mcp_oauth_no_refresh_token",
  ]);
class p {
  connections = new Map();
  toolLists = new Nd({ max: a });
  resourceLists = new Nd({ max: a });
  resourceTemplateLists = new Nd({ max: a });
  commandLists = new Nd({ max: a });
  reauthInFlight = new Map();
  settledCachedDialFailures = new Map();
  refusedCachedRows = new Set();
  namesSentByLiveClient = new WeakMap();
  nextRequestIds = new Map();
  lapsedCcrSignIns = new Set();
  removedNames = new Set();
  removedConfigs = new WeakSet();
  uncodedCcrRefusals = new Set();
  urlsOnDrainingHosts = new Set();
  urlsOfContainersThatStopSoon = new Set();
  containerRestartsByUrl = new Map();
  toolContainerAskedFor = void 0;
  liveClients = new Set();
  ccrTicketSource = void 0;
  ccrMemoryCallHeaders = void 0;
  ccrProxyCallHeaders = void 0;
  ccrToolPortCallHeaders = void 0;
  ccrProjectsCallHeaders = void 0;
  ccrNamedSendHeaders = void 0;
  ccrAnswerText = void 0;
  ccrContainerStopHeaders = void 0;
  ccrKeptSummaryHeaders = void 0;
  ccrProxyCallAnswer = void 0;
  mayNoteCcrDialAnswer(e, n) {
    return (
      n.status === 401 ||
      n.status === 403 ||
      this.lapsedCcrSignIns.has(e) ||
      this.uncodedCcrRefusals.has(e)
    );
  }
  noteCcrDialAnswer(e, n) {
    let t = n.headers.get("X-Mcp-Error-Code") ?? "";
    if (n.status === 401 && m.has(t)) this.lapsedCcrSignIns.add(e);
    else this.lapsedCcrSignIns.delete(e);
    if ((n.status === 401 || n.status === 403) && !m.has(t) && t !== "mcp_unauthorized_no_token")
      this.uncodedCcrRefusals.add(e);
    else this.uncodedCcrRefusals.delete(e);
  }
  lapsedSignInKey(e) {
    return this.lapsedCcrSignIns.has(e) ? e : void 0;
  }
  restoreLapsed(e, n) {
    if (e === n) this.lapsedCcrSignIns.add(n);
  }
  putCcrSessionTicket(e, n) {
    n.delete(nJt);
    let t = e ? this.ccrTicketSource?.sessionTicketFor(n.get("Authorization") ?? void 0) : void 0;
    if (t !== void 0) n.set(nJt, t);
  }
  putCcrMemoryCallHeaders(e) {
    return d(e, this.ccrMemoryCallHeaders?.());
  }
  putCcrProxyCallHeaders(e, n) {
    return d(e, this.ccrProxyCallHeaders?.(n));
  }
  putCcrToolPortCallHeaders(e) {
    return d(e, this.ccrToolPortCallHeaders?.());
  }
  putCcrProjectsCallHeaders(e) {
    return d(e, this.ccrProjectsCallHeaders?.());
  }
  noteToolPortMarks(e, n) {
    if (n.headers.get("x-ccr-tool-container-host-draining") === "1")
      if (
        (this.urlsOnDrainingHosts.add(String(e)),
        n.headers.get("x-ccr-tool-container-stops-soon") === "1")
      )
        this.urlsOfContainersThatStopSoon.add(String(e));
      else this.urlsOfContainersThatStopSoon.delete(String(e));
    let t = n.headers.get("x-ccr-tool-container-restart");
    if (t === "replaced" || (t === "restarted" && !this.containerRestartsByUrl.has(String(e))))
      this.containerRestartsByUrl.set(String(e), t);
  }
  forgetListings() {
    this.toolLists.clear(),
      this.resourceLists.clear(),
      this.resourceTemplateLists.clear(),
      this.commandLists.clear();
  }
  forgetListingsOfManyServers(e = {}) {
    for (let n of [
      ...(e.keepTools ? [] : [this.toolLists]),
      this.resourceLists,
      this.resourceTemplateLists,
      this.commandLists,
    ])
      if (n.size > g) n.clear();
  }
  forgetResourcesAmongManyServers(e) {
    if (this.resourceLists.size > g) this.resourceLists.delete(e);
  }
}
function d(e, n) {
  let t = Object.entries(n ?? {});
  for (let [r, i] of t) e.set(r, i);
  return t.length > 0;
}
function el() {
  let e = lt();
  if (e.connectionCache === null)
    (e.connectionCache = new p()),
      _W(e.connectionCache.connections),
      _W(e.connectionCache.settledCachedDialFailures),
      _W(e.connectionCache.refusedCachedRows),
      _W(e.connectionCache.nextRequestIds),
      _W(e.connectionCache.lapsedCcrSignIns),
      _W(e.connectionCache.removedNames),
      _W(e.connectionCache.uncodedCcrRefusals),
      _W(e.connectionCache.urlsOnDrainingHosts),
      _W(e.connectionCache.urlsOfContainersThatStopSoon),
      _W(e.connectionCache.containerRestartsByUrl);
  return e.connectionCache;
}
function NXl(e, n, t, r) {
  function i(...s) {
    let o = n(...s);
    return C(t(), o, () => {
      let l = r(
        () => e(...s),
        () => t().get(o) === l,
        s,
      );
      return l;
    });
  }
  let c = {
    get: (s) => t().get(s),
    set(s, o) {
      return (t().set(s, o), c);
    },
    has: (s) => t().has(s),
    delete: (s) => t().delete(s),
    clear: () => t().clear(),
  };
  return Object.assign(i, { cache: c });
}
function nzr(e, n, t, r) {
  function i(...s) {
    let [o] = s;
    return C(t(), n(...s), () =>
      o.type === "connected" && o.capabilities?.[r] ? Pqs(o, () => e(...s)) : e(...s),
    );
  }
  return Object.assign(i, {
    cache: {
      get: (s) => t().peek(s),
      set: (s, o) => void t().set(s, o),
      has: (s) => t().has(s),
      delete: (s) => t().delete(s),
      clear: () => t().clear(),
      size: () => t().size,
    },
  });
}
function C(e, n, t) {
  let r = e.get(n);
  if (r !== void 0) return r;
  let i = t();
  return (e.set(n, i), i);
}
export { nJt, bYe, Pqs, el, NXl, nzr };
