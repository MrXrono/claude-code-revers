// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { We, _y, Ct } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { In, uh, FYo, uue, zne } from "/$bunfs/root/chunk-jcvt2azr.js";
import { AH, tZo } from "/$bunfs/root/chunk-km97xqf9.js";
import { Wn, X$, iEe, rO, AEt, REt, xs, loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { VLn } from "/$bunfs/root/chunk-y08vgvnd.js";
import { ym, D1t, jLn } from "/$bunfs/root/chunk-pxm1nak9.js";
import { uD } from "/$bunfs/root/chunk-n8pccja5.js";
import { Jc } from "/$bunfs/root/chunk-xzkd689e.js";
import { W_, Ev, x4, RIn } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { $n } from "/$bunfs/root/chunk-swy8w906.js";
import { OB, Wd } from "/$bunfs/root/chunk-zma8mkdx.js";
import { Sc } from "/$bunfs/root/chunk-t7bdwc06.js";
import { $N } from "/$bunfs/root/chunk-asgxtdqc.js";
import { Yca } from "/$bunfs/root/chunk-b1mykdmq.js";
import { jhe } from "/$bunfs/root/chunk-fc4rh2as.js";
import { kL } from "/$bunfs/root/chunk-erpdbkdk.js";
import { zG } from "/$bunfs/root/chunk-wnj5abtq.js";
import { Kn } from "/$bunfs/root/chunk-tv3459zj.js";
import { QOn } from "/$bunfs/root/chunk-ttd9rb2s.js";
import { jRd, To, yer } from "/$bunfs/root/chunk-n6wq2tta.js";
import { Nn } from "/$bunfs/root/chunk-2qvzymv8.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var gCn = [
    "cowork",
    "workspace",
    "session-info",
    "mcp-registry",
    "plugins",
    "scheduled-tasks",
    "dispatch",
    "ide",
  ],
  R = /^claude[-_](?:for|in)[-_]chrome$/i;
var v = "places_search",
  b = "places_map_display_v0",
  M = "places_map_display_v1";
var y = "enforce_web_search_mcp_isolation",
  V = "tengu_doorbell_agave";
function qHt(e = null, o) {
  if (e) o?.(e);
  return { current: e, onLatch: o };
}
function A() {
  let { value: e, source: o } = In(V, !0);
  return e === !1 && uh(o);
}
function p() {
  return !A() && RIn(y);
}
function U() {
  return !A() && (RIn(y) || Ev());
}
function oce() {
  return p() || (Ct().lastingConnectorDownloads() === "held" && U());
}
function k7l(e, o) {
  if (o.length === 0) return;
  let r = [...(e.exemptServers ?? gCn)];
  for (let n of o) {
    let t = Nn(n);
    if (!r.includes(t)) r.push(t);
  }
  e.exemptServers = r;
}
var Y = new Set(["web_fetch", "web_search"]),
  L = [
    "product_carousel_display_v0",
    "featured_card_display_v0",
    "places_list_display_v0",
    "recipe_display_v0",
  ],
  G = new Set([
    "image_search",
    "web_search",
    "web_search_fast",
    "web_fetch",
    "us_election_info",
    ...L,
  ]),
  z = new Set([
    "image_annotation",
    "generate_image",
    "conversation_search",
    "recent_chats",
    "read_conversation",
    "end_conversation",
    "welfare_tool",
    "enterprise_analytics",
    "current_time",
    "animate",
    "approximate_location",
    "show_plan_tip",
    "show_recommendation_cards",
    "read_research_report",
    "rename_conversation",
    Yca,
    ...[],
  ]),
  K = new Set(L),
  j = new Set([
    "weather_fetch",
    v,
    b,
    M,
    "fetch_sports_data",
    "comparison_card_display_v0",
    "options_card_display_v0",
    "general_options_card_display_v0",
    "step_card_display_v0",
    "itinerary_display_v0",
    "link_preview_display_v0",
    "message_compose_v1",
    "quiz_display_v0",
    "translation_display_v0",
    "chart_display_v0",
    "offer_next_step_v0",
    "offer_schedule_v0",
    "starter_tasks_display_v0",
    "claude_code_install_display_v0",
    "approved_connectors_display_v0",
    "role_select_display_v0",
  ]);
function C(e) {
  return e && VLn.peek(e)?.read?.();
}
function T(e, o, r, n, t) {
  return (
    e?.some((a) => {
      if (a.name !== r || a.config.scope !== "dynamic" || a.config.type !== "http") return !1;
      let i = loe(a.config) ?? o?.[r];
      return i === void 0 ? t : i === n;
    }) ?? !1
  );
}
var X = [
  {
    name: rO,
    isGenuine: jLn,
    tools: new Set([
      "memory_read",
      "memory_list",
      "memory_search",
      "memory_write",
      "memory_str_replace",
      "memory_append",
      "memory_delete",
    ]),
  },
  { name: xs, isGenuine: zne, tools: uue },
];
function m(e, o) {
  let r = T(e, o, X$, AEt, !0);
  return {
    claudeAi: r,
    widgets: s.CLAUDE_CODE_REMOTE && T(e, o, iEe, REt, !1),
    remoteBrowser:
      s.CLAUDE_CODE_REMOTE &&
      (e ?? []).some((n) => n.name === ym) &&
      (e ?? []).every((n) => n.name !== ym || (n.config.scope === "dynamic" && FYo(n.config))) &&
      D1t(),
    neitherSide: X.filter(({ name: n, isGenuine: t }) => {
      let a = (e ?? []).filter((l) => l.name === n);
      if (!We() || !r || a.length === 0 || !a.every((l) => t(l.name, l.config))) return !1;
      let { value: i, source: c } = In("tengu_groovy_dongarra", []);
      return Array.isArray(i) && i.includes(n) && uh(c);
    }),
  };
}
var q = new Set(["Claude_Preview", "Claude_Browser"]),
  J = ["Claude_Browser__", "claude-in-chrome__", "Claude_in_Chrome__"],
  E = "web-without-latching",
  Q = "launch_extended_search_task";
function u(e, o, r, n) {
  if (e === Sc || e === Kn) return "web";
  if (e === Wd || e === OB || e === zG) return "connectors";
  if (e === $N && o === void 0) return null;
  if (o) {
    let t = Nn(o),
      a = r.includes(t),
      i = To(e)?.toolName ?? e;
    if (
      R.test(t) ||
      q.has(t) ||
      (t === Wn && J.some((c) => i.startsWith(c))) ||
      (t === AH && i.startsWith(tZo) && !i.includes("__"))
    )
      return "web";
    if (n.remoteBrowser && t === ym) return "web";
    if (n.neitherSide.some((c) => c.name === o && c.tools.has(i))) return null;
    if (n.claudeAi && t === X$) {
      if (e === $N) return null;
      if (G.has(i)) return "web";
      if (z.has(i)) return null;
      if (i === Q) return E;
    }
    if (n.widgets && t === iEe) {
      if (e === $N) return null;
      if (K.has(i)) return "web";
      if (j.has(i)) return null;
    }
    if (a && Y.has(i)) return "web";
    if (!a) return "connectors";
  }
  return null;
}
function Z(e, o = gCn, r = _y(), n) {
  return N(e, o, m(r, n));
}
function N(e, o, r) {
  return u(uD(e) ? e.underlyingV1ToolName : e.name, jRd(e), o, g(r, e.mcpInfo));
}
function g(e, o) {
  let r = o?.serverType === "http" && o.scope === "dynamic" ? o.serverName : void 0;
  return {
    ...e,
    remoteBrowser: e.remoteBrowser && r === ym,
    neitherSide: e.neitherSide.filter((n) => n.name === r),
  };
}
function qjo(e, o, r = gCn, n = _y(), t) {
  if (A() || !W_() || (x4() && !RIn(y))) return null;
  let a = new Map(o.map((l) => [l.name, l])),
    i = C(t),
    c = { ...m(n, i), remoteBrowser: !1, neitherSide: [] };
  for (let l of e) {
    if (l.type !== "assistant") continue;
    let _ = l.message?.content;
    if (!Array.isArray(_)) continue;
    for (let d of _) {
      if (
        d === null ||
        typeof d !== "object" ||
        d.type !== "tool_use" ||
        typeof d.name !== "string"
      )
        continue;
      let f = a.get(d.name),
        S = d.name === $N ? B(d.input) : void 0,
        O = d.name === $n ? te(d.input) : void 0,
        I = O
          ? u($n, O, r, c) === "connectors"
            ? "connectors"
            : null
          : S
            ? S.kind === "named"
              ? u($N, S.server, r, c)
              : null
            : f
              ? N(f, r, c)
              : u(d.name, ee(d.name, r), r, c),
        h =
          I === null &&
          f?.isMcp !== !0 &&
          To(d.name) === null &&
          (Jc(d.input) || (f !== void 0 && kL(f)))
            ? "connectors"
            : I;
      if (h !== null && h !== E) return h;
    }
  }
  return null;
}
function ee(e, o) {
  let r = yer(e).map((n) => n.serverName);
  return r.find((n) => !o.includes(Nn(n))) ?? r[0];
}
var D =
    "Web search, web fetch, and browser tools are unavailable in this session under your organization's web search / connector isolation policy, because a folder this session works in holds files downloaded from claude.ai connectors (a connector-downloads folder). Web tools are available in a session whose folders, and the top folders of their git repositories, hold no connector-downloads folder.",
  P =
    "Web search, web fetch, and browser tools are unavailable for now under your organization's web search / connector isolation policy, because Claude Code could not check whether a folder this session works in holds files downloaded from claude.ai connectors (a folder's drive did not answer in time, or the check failed). Web tools come back once a check can tell.",
  k =
    "Web search, web fetch, and browser tools are unavailable under your organization's web search / connector isolation policy, because Claude Code could not read this session's stored record, which says whether a file from a claude.ai connector may have reached it. Start a new session to use web tools.",
  W =
    "Web search, web fetch, and browser tools are unavailable in this session under your organization's web search / connector isolation policy, because this conversation holds connector data: files downloaded from claude.ai connectors were within this session's reach earlier. Start a new session to use web tools.",
  F =
    "Web search, web fetch, and browser tools are unavailable in this session under your organization's web search / connector isolation policy, because a file from a claude.ai connector may have reached this session. Start a new session to use web tools.",
  oe =
    "Web search, web fetch, and browser tools are unavailable for now: this session holds, or may hold, files downloaded from claude.ai connectors, and Claude Code has not yet learned whether your organization keeps web search and connector data apart. Try again later, or start a new session to use web tools right away.",
  ne =
    "Connectors are unavailable for now: this session has used web tools, and Claude Code has not yet learned whether your organization keeps web search and connector data apart. Try again later, or start a new session to use connectors right away.";
function v7l(e) {
  if (e === D || e === W || e === F) return "found";
  if (e === P || e === k) return "unchecked";
  return;
}
function re(e) {
  return e === "web"
    ? "Connectors are unavailable in this session under your organization's web search / connector isolation policy. Start a new session to use connectors."
    : "Web search, web fetch, and browser tools are unavailable in this session under your organization's web search / connector isolation policy. Do not attempt to reach any external URL via another tool (curl, bash, the browser, or otherwise) \u2014 this policy blocks all outbound web access while connector data is in context. Start a new session to use web tools.";
}
var w = { denyMessage: null, classifiedAs: null, activeLatch: null };
function B(e) {
  if (e === null || typeof e !== "object" || Array.isArray(e)) return { kind: "malformed" };
  let o = "server" in e ? e.server : void 0;
  if (o === void 0 || o === "") return { kind: "all" };
  if (typeof o !== "string") return { kind: "malformed" };
  return { kind: "named", server: o };
}
function te(e) {
  if (!De(e)) return;
  let o = e.skill;
  if (typeof o !== "string") return;
  let r = o.trim();
  return QOn(r.startsWith("/") ? r.slice(1) : r)?.server;
}
function se(e, o, r, n = gCn) {
  let t = o ?? _y(),
    a = m(t, r),
    i = B(e);
  if (i.kind === "malformed") return null;
  if (i.kind === "named") {
    if (t !== void 0) {
      if (jhe(t, i.server).filter((_) => _.type === "connected").length === 0) return null;
    }
    return u($N, i.server, n, a);
  }
  if (t === void 0) return "connectors";
  let c = !1;
  for (let l of t) {
    if (l.type !== "connected") continue;
    let _ = u($N, l.name, n, a);
    if (_ === "connectors") return "connectors";
    if (_ === "web") c = !0;
  }
  return c ? "web" : null;
}
function Yjo(e, o, r, n) {
  let t = C(o.session),
    a =
      e.name === $N
        ? se(n, o.options?.mcpClients, t, r.exemptServers)
        : Z(e, r.exemptServers, o.options?.mcpClients ?? _y(), t);
  return a === null && e.isMcp !== !0 && (Jc(n) || kL(e)) ? "connectors" : a;
}
function Xjo(e, o, r, n) {
  let t = o.isolationLatch;
  if (!t || !oce()) return w;
  let a = Yjo(e, o, t, r);
  return H(t, a, n);
}
function E7l(e, o, r, n) {
  let t = r.isolationLatch;
  if (!t || !oce()) return w;
  return H(
    t,
    u(
      e,
      o.serverName,
      t.exemptServers ?? gCn,
      g(m(r.options?.mcpClients ?? _y(), C(r.session)), o),
    ),
    n,
  );
}
function H(e, o, r) {
  if (!o) return w;
  let n = o === E ? "web" : o;
  if (n === "web") {
    let a = Ct(),
      i = a.connectorDownloadsInReach(),
      c = i === "found" ? "found" : (r ?? i),
      l = a.lastingConnectorDownloads() === "held";
    if (c === "found" || a.connectorDataFromEarlierDownload() || l) {
      if (!e.current && o !== E) (e.current = "connectors"), e.onLatch?.("connectors");
      let _ = oe;
      if (p())
        if (c === "found") _ = D;
        else _ = l ? F : W;
      return { denyMessage: _, classifiedAs: n, activeLatch: e.current };
    }
    if (c === "unknown" && e.current !== "connectors")
      return {
        denyMessage: a.lastingConnectorDownloads() === "unread" ? k : P,
        classifiedAs: n,
        activeLatch: e.current,
      };
  }
  let t = e.current;
  if (t && t !== n) return { denyMessage: p() ? re(t) : ne, classifiedAs: n, activeLatch: t };
  if (!t && o !== E) (e.current = n), e.onLatch?.(n);
  return { denyMessage: null, classifiedAs: n, activeLatch: e.current };
}
function AGr(e) {
  if (e !== void 0 && e.current === null && oce())
    (e.current = "connectors"), e.onLatch?.("connectors");
}
function Ube() {
  return p();
}
export { gCn, qHt, oce, k7l, qjo, v7l, Yjo, Xjo, E7l, AGr, Ube };
