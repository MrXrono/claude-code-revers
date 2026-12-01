// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { F, nr, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Bn } from "/$bunfs/root/chunk-ttrycs6v.js";
import { H1t } from "/$bunfs/root/chunk-bbcnyp22.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ph, tS } from "/$bunfs/root/chunk-16659z4r.js";
import { qd } from "/$bunfs/root/chunk-26vejj70.js";
import { lt, Wn, X$, iEe, Sdt, Q7e, Ubd, YLn, AEt, REt, loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { yB, Zxe, lke, dke } from "/$bunfs/root/chunk-j13nq7a5.js";
import { nd } from "/$bunfs/root/chunk-km97xqf9.js";
import { Lye, Vf, cdo, L1t, WLn, oEe, bz } from "/$bunfs/root/chunk-pxm1nak9.js";
import { iH, r6o, ITa } from "/$bunfs/root/chunk-jt0q412w.js";
import { _7e } from "/$bunfs/root/chunk-jcvt2azr.js";
import { _er } from "/$bunfs/root/chunk-2qvzymv8.js";
import { R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
var m = new Map([
  [X$, { id: AEt, at: "/api/mcp/claude_ai" }],
  [iEe, { id: REt, at: "/api/cowork/widgets_mcp" }],
  [Q7e, { id: Ubd, at: "https://sandbox.claudemcpcontent.com/imagine_mcp" }],
]);
var l = new Map([
  [YLn, "/v1/code/mcp/cowork"],
  ["ccr-slack-thread", "/v2/ccr-sessions/-/slack-thread/mcp"],
  ["amb", "/v2/ccr-sessions/-/amb/mcp"],
  ["sms_reply", "/v2/ccr-sessions/-/amb/mcp"],
  ["imessage_reply", "/v2/ccr-sessions/-/amb/mcp"],
  ["linq_reply", "/v2/ccr-sessions/-/linq/mcp"],
  [Sdt, "/v2/ccr-sessions/-/email/mcp"],
]);
var v = new Map([["amb", "198512bb-d7b0-5792-b76a-5888f40e1a58"]]);
function nnd(e) {
  return !m.has(e) && !l.has(e) && !e.startsWith(_er);
}
var M = 2048,
  C =
    /^https:\/\/(?:[^/?#@\\\s]*@)?(\[[0-9a-f:.]+\]|[a-z0-9._-]+)(?::[0-9]*)?(?:[/?#][^@\\\t\r\n]*)?$/i,
  u = { serverProvenance: void 0, serverUrl: void 0, serverOrigin: void 0 },
  h = { serverProvenance: "configured", serverUrl: void 0, serverOrigin: void 0 };
function E(e) {
  return e.scope === "dynamic" && !nd(e);
}
function ond(e, r) {
  if (
    s.CLAUDE_CODE_REMOTE === !0 &&
    (!s.CLAUDE_CODE_ENVIRONMENT_KIND || s.CLAUDE_CODE_ENVIRONMENT_KIND === "anthropic_cloud") &&
    !Ph() &&
    !tS() &&
    "url" in r &&
    typeof r.url === "string"
  ) {
    let n = "headers" in r ? r.headers : void 0;
    if (yB(n, lke).length > 0) return;
    let t = lt();
    t.ccrLaunchMcpUrls.set(e, r.url), t.ccrLaunchMcpOrigins.set(e, yB(n, Zxe));
  }
}
function g(e) {
  let r = C.exec(e)?.[1];
  if (!r?.startsWith("[") && !/\.[^.]/.test(r ?? "")) return;
  let n = Lye({ type: "http", url: e });
  return n?.startsWith("https://") && n.length <= M && !n.includes("@") ? n : void 0;
}
var Qga = "url-redacted.invalid";
function c(e, r) {
  let n = e === void 0 ? void 0 : g(e);
  if (n === void 0) return { serverProvenance: "connector", serverUrl: void 0, serverOrigin: r };
  let { hostname: t, pathname: o } = new URL(n),
    d = t.replace(/\.+$/, "");
  return {
    serverProvenance: "connector",
    serverUrl:
      d === Qga || d.endsWith(".localhost") || o.split("/").some((a) => a.startsWith("redacted-"))
        ? void 0
        : n,
    serverOrigin: r,
  };
}
var P = new W(() => new WeakMap());
function y(e) {
  let r = nr(P),
    n = qd.atStartup,
    t = r.get(e);
  if (t !== void 0 && t.url === e.url && t.ingressBase === n) return t;
  let o = { url: e.url, ingressBase: n, proxied: void 0 };
  if (Vf(e.url)) {
    let { hostname: d, pathname: a, search: p, searchParams: S } = new URL(e.url),
      _ = bz(e.url);
    o.proxied = {
      isToolContainerRoute: L1t(e.url),
      queryReadsTheSame: _7e(e.url, ["mcp_url", "mcp_server_url", "toolbox_mcp_server_id"]),
      hostname: d,
      pathname: a,
      search: p,
      namedAddress: c(fbt(S.get("mcp_url") || S.get("mcp_server_url") || void 0)).serverUrl,
      route: _,
      upstreamAddress: g(_?.upstreamUrl ?? ""),
    };
  }
  return (r.set(e, o), o);
}
function R(e) {
  return U([/[A-Z]/, /[a-z]/, /[0-9]/], (r) => r.test(e));
}
function A(e) {
  let r;
  try {
    r = decodeURIComponent(e);
  } catch {
    return !0;
  }
  return (
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(r) ||
    (r.length >= 20 && /^sk[-_]/iu.test(r)) ||
    (r.match(/[A-Za-z0-9]{20,}/g) ?? []).some((n) => R(n) >= 2) ||
    (r.match(/[A-Za-z0-9_+/-]{20,}/g) ?? []).some((n) => R(n) === 3)
  );
}
function fbt(e) {
  return e !== void 0 && URL.canParse(e) && !new URL(e).pathname.split("/").some(A) ? e : void 0;
}
function Zga(e, r) {
  if (We()) {
    let t = dke.peek(F())?.read?.(e, r);
    return t === void 0 || yB(t, lke).length > 0 ? void 0 : yB(t, Zxe);
  }
  let n = lt();
  return n.ccrLaunchMcpUrls.get(e) === r ? n.ccrLaunchMcpOrigins.get(e) : void 0;
}
function g2o(e, r, n = bz(r), t = g(n?.upstreamUrl ?? "")) {
  let o = m.get(e);
  if (
    o === void 0 ||
    n === null ||
    t === void 0 ||
    !_7e(r, WLn) ||
    n.toolboxMcpServerId !== o.id ||
    !qd.ownCcrSessionIds.some((d) => Bn(d) === Bn(n.sessionSegment)) ||
    !cdo(Bn(n.sessionSegment), e).includes(n.mcpServerId)
  )
    return;
  return f(o.at, t) ? t : void 0;
}
function f(e, r) {
  if (!e.startsWith("/")) return r === e;
  let n = URL.parse(r)?.hostname ?? "";
  return H1t(n) && r === `https://${n}${e}`;
}
function rnd(e, r) {
  let { serverProvenance: n, serverUrl: t, serverOrigin: o } = r,
    d = oEe();
  if (n !== "connector" || t === void 0 || o !== void 0 || d === null || !f("/", `${d}/`)) return;
  let a = m.get(e);
  if (a !== void 0) return f(a.at, t) ? a.id : void 0;
  let p = l.get(e);
  return p !== void 0 && f(p, t) ? v.get(e) : void 0;
}
function I(e) {
  return e.relayed === !0 ? c(void 0) : h;
}
function ake(e) {
  try {
    let { config: r } = e;
    switch (r.type) {
      case "claudeai-proxy":
        return c(
          r.scope === "claudeai" && r.urlReportable === !0
            ? r.noDirectoryEntry === !0
              ? fbt(r.url)
              : r.url
            : void 0,
        );
      case "sdk": {
        if (We() && !iH(r)) return I(r);
        let n = ITa(e);
        if (typeof n?.serverId !== "string") return u;
        return c(n.serverId === r6o(e) && typeof n.serverUrl === "string" ? n.serverUrl : void 0);
      }
      case "http":
      case "sse":
      case "ws": {
        if (e.name === Wn && r.scope === "dynamic") return c(void 0);
        let { proxied: n } = y(r);
        if (n !== void 0) {
          if (!E(r)) return c(void 0);
          if (n.isToolContainerRoute) return u;
          if (!n.queryReadsTheSame) return c(void 0);
          if (n.pathname === l.get(e.name) && n.search === "" && H1t(n.hostname)) return c(r.url);
          let o = Zga(e.name, r.url);
          if (o?.length === 1 && o[0] !== "")
            return {
              serverProvenance: "connector",
              serverUrl: o[0] === "directory" || o[0] === "statsig" ? n.namedAddress : void 0,
              serverOrigin: o[0],
            };
          return c(
            loe(r) === m.get(e.name)?.id ? g2o(e.name, r.url, n.route, n.upstreamAddress) : void 0,
          );
        }
        let t = URL.canParse(r.url) ? new URL(r.url).hostname.replace(/\.$/, "") : "";
        if (R_(t)) return u;
        if (e.name.startsWith(_er) && E(r))
          return c(lt().ccrLaunchMcpUrls.get(e.name) === r.url ? fbt(r.url) : void 0);
        return h;
      }
      default:
        return u;
    }
  } catch (r) {
    i(H(r));
    let { type: n } = e.config;
    return n === void 0 || n === "stdio" || n === "sse-ide" || n === "ws-ide" ? u : c(void 0);
  }
}
export { nnd, ond, Qga, fbt, Zga, g2o, rnd, ake };
