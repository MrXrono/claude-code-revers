// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { wg, DS } from "/$bunfs/root/chunk-a9ebx05n.js";
import { y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { UL } from "/$bunfs/root/chunk-jcvt2azr.js";
import { LG, ta } from "/$bunfs/root/chunk-62pqsh4y.js";
import { vte } from "/$bunfs/root/chunk-pctghnyc.js";
import { oCe, GU, $le, rCe, Vgn, tLe } from "/$bunfs/root/chunk-3nez1anc.js";
import { GEr } from "/$bunfs/root/chunk-bg56t3xb.js";
import { Uet } from "/$bunfs/root/chunk-zhb0xdgj.js";
import { Ta } from "/$bunfs/root/chunk-efszt7ay.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { createHash as b } from "crypto";
var O = 512,
  x = new Set([
    "find",
    "get_page_text",
    "read_page",
    "read_console_messages",
    "read_network_requests",
  ]),
  R = new Set(["screenshot", "zoom"]);
function jCs(e, n) {
  return x.has(e) || (e === "computer" && R.has(n.action));
}
function zkl(e, n) {
  return jCs(e, n) || (e === "computer" && n.action === "wait");
}
var T = new Set([
  "left_click",
  "right_click",
  "double_click",
  "triple_click",
  "left_click_drag",
  "type",
]);
function E(e) {
  return e === "Return" || e === "Enter";
}
function x1i(e, n) {
  return e === "form_input" ||
    e === "javascript_tool" ||
    (e === "computer" && (T.has(n.action) || (n.action === "key" && E(n.text))))
    ? b("sha256")
        .update(`${e} ${y(n)}`)
        .digest("hex")
        .slice(0, 16)
    : void 0;
}
function Kkl(e, n) {
  return (
    e === "form_input" ||
    e === "javascript_tool" ||
    (e === "computer" && (n.action === "type" || n.action === "key"))
  );
}
var r = new Ue(() => new Map());
function d(e, n) {
  let t = r.of(e),
    o = t.get(n);
  if (o !== void 0) return o;
  let s = {};
  if ((t.set(n, s), t.size > O)) t.delete(t.keys().next().value ?? n);
  return s;
}
function Vkl(e, n, t, o) {
  d(e, n).read = { tabId: t, site: o };
}
function qkl(e, n, t) {
  d(e, n).gateUrl = t;
}
function m(e, n) {
  return r.peek(e)?.get(n)?.gateUrl;
}
function Ykl(e, n) {
  d(e, n).readTried = !0;
}
function Xkl(e, n, t) {
  let o = d(e, n);
  if (o.side !== "skipped") o.side = t;
}
function Jkl(e, n) {
  d(e, n).opensAllowedSite = !0;
}
function Qkl(e, n) {
  return r.peek(e)?.get(n)?.opensAllowedSite === !0;
}
function P1i(e, n) {
  let t = r.peek(e)?.get(n);
  return (
    t?.opensAllowedSite === !0 &&
    t.sent?.siteOnClassifierAllow !== void 0 &&
    t.sent.askedAfterSend !== !0
  );
}
function Zkl(e, n) {
  d(e, n.toolUseId).sent = {
    tabId: typeof n.input.tabId === "number" ? n.input.tabId : void 0,
    judgedByTabSite: n.judgedByTabSite,
    onlyLooks: jCs(n.toolName, n.input),
    act: x1i(n.toolName, n.input),
    siteOnClassifierAllow: n.siteOnClassifierAllow,
  };
}
function g(e, n) {
  let t = r.peek(e)?.get(n)?.sent;
  if (t !== void 0) t.answered = !0;
}
function C(e, n) {
  let t = r.peek(e)?.get(n)?.sent;
  if (t !== void 0) t.askedAfterSend = !0;
}
function evl(e, n) {
  return r.peek(e)?.get(n)?.readTried === !0;
}
function WCs(e, n) {
  return r.peek(e)?.get(n)?.side;
}
function tvl(e, n) {
  let t = r.peek(e)?.get(n)?.sent;
  return t?.onlyLooks === !0 &&
    t.askedAfterSend !== !0 &&
    t.tabId !== void 0 &&
    t.siteOnClassifierAllow !== void 0
    ? { tabId: t.tabId, site: t.siteOnClassifierAllow }
    : void 0;
}
function f(e) {
  return e?.flatMap(({ message: n }) =>
    Array.isArray(n.content) ? n.content.flatMap((t) => (t.type === "tool_use" ? [t.id] : [])) : [],
  );
}
function nvl(e, n) {
  return n === void 0 || f(e)?.some((t) => n.has(t)) !== !1;
}
function ovl(e, n) {
  return f(e)?.[0] ?? n;
}
function rvl(e, n) {
  let t = r.peek(e);
  return f(n)
    ?.map((o) => t?.get(o)?.sent?.act)
    .findLast((o) => o !== void 0);
}
function svl(e, n, t) {
  let o = r.peek(e),
    s = f(n),
    a = s?.[0],
    l = a === void 0 ? void 0 : o?.get(a)?.read;
  if (l === void 0 || l.tabId !== t) return;
  let { site: u } = l,
    p = "reads";
  for (let w of s ?? []) {
    let i = o?.get(w)?.sent;
    if (
      i === void 0 ||
      !i.judgedByTabSite ||
      i.answered !== !0 ||
      i.askedAfterSend === !0 ||
      i.tabId !== t ||
      i.siteOnClassifierAllow !== u
    )
      return;
    if (!i.onlyLooks) p = "acts";
  }
  return { site: u, after: p };
}
var GCs = "claudecode/chromeSite",
  O1i = "claudecode/chromeLateCardSite",
  S = 253,
  c = /^[a-z0-9._-]+$/,
  h = /^\[[0-9a-f:.]+\]$/;
function JOt(e) {
  return e.length <= S && c.test(e);
}
function ivl(e) {
  let n = e.length;
  while (e[n - 1] === ".") n--;
  return h.test(e) || JOt(e.slice(0, n));
}
function I1i(e) {
  if (typeof e !== "string") return !1;
  let n = oCe(e);
  return JOt(n) && (n === e || _(e.slice(n.length + 1)));
}
var avl = new Ue(() => new Map());
function lvl(e, n) {
  if (I1i(n)) ta().resolvedHostByToolUseId.set(e, { host: n });
}
function dvl(e, n) {
  if (
    e.name !== Ta ||
    !UL(e.config) ||
    !k(n) ||
    (n.chrome_site === void 0 && n.chrome_site_port === void 0)
  )
    return;
  let { chrome_site: t, chrome_site_port: o } = n;
  if (
    typeof t !== "string" ||
    t.length > S ||
    !(c.test(t) || h.test(t)) ||
    A(`https://${t}`) !== t ||
    (o !== void 0 && !_(o))
  )
    return { kind: "unreadable" };
  return {
    kind: "named",
    site: o === void 0 ? t : `${t}:${o}`,
    offersGrant: o === void 0 && c.test(t) && n.chrome_offers_site_grant === "true",
  };
}
function cvl(e) {
  if (e.toolUseId === void 0) return;
  g(e.session, e.toolUseId);
  let n = m(e.session, LG(e.toolUseId));
  if (n !== void 0) GEr(Uet(), n, wg(e) !== void 0);
}
function uvl(e, n) {
  if (e.name === Ta && UL(e.config) && n.toolUseId !== void 0) C(n.session, n.toolUseId);
}
function fvl(e, n) {
  let t = $le(n);
  if (e.kind !== "unreadable") {
    let o = rCe(t, e.site);
    return o && { ...o, decideLocation: "pre-ask" };
  }
  if (t.denied.size === 0) return;
  return {
    behavior: "deny",
    message:
      "Claude in Chrome could not tell which site this call would act on, so it could not check the sites that are denied.",
    decisionReason: {
      type: "safetyCheck",
      reason: "Claude in Chrome: unreadable site",
      classifierApprovable: !1,
    },
    decideLocation: "pre-ask",
  };
}
function pvl(e, n, t, o) {
  if (e.kind !== "named") return;
  let { site: s } = e,
    a = M(n, t).some((u) => A(u) !== s),
    l = !a && e.offersGrant && !DS(o) && o.forRemoteExecution !== !0;
  return {
    behavior: "ask",
    message: "Claude in Chrome requires permission.",
    decisionReason: {
      type: "other",
      reason: a
        ? `Claude in Chrome action on ${s}, which may also leave that site`
        : `Claude in Chrome action on ${s}`,
    },
    ...(l
      ? {
          suggestions: [
            {
              type: "addRules",
              rules: [{ toolName: vte, ruleContent: s }],
              behavior: "allow",
              destination: "session",
            },
          ],
        }
      : { suppressAlwaysAllowRule: !0 }),
  };
}
function _(e) {
  return (
    typeof e === "string" && /^[0-9]{1,5}$/.test(e) && String(Number(e)) === e && Number(e) <= 65535
  );
}
function A(e) {
  if (typeof e !== "string" || Vgn(e)) return;
  let n = tLe(e);
  return n && GU(n.host);
}
function M(e, n) {
  if (e === "navigate") return [n.url];
  if (e !== "browser_batch" || !Array.isArray(n.actions)) return [];
  return n.actions.flatMap((t) =>
    k(t) && t.name === "navigate" ? [k(t.input) ? t.input.url : void 0] : [],
  );
}
var G4t = 2000,
  nEr = 15000;
export {
  G4t,
  nEr,
  jCs,
  zkl,
  x1i,
  Kkl,
  Vkl,
  qkl,
  Ykl,
  Xkl,
  Jkl,
  Qkl,
  P1i,
  Zkl,
  evl,
  WCs,
  tvl,
  nvl,
  ovl,
  rvl,
  svl,
  GCs,
  O1i,
  JOt,
  ivl,
  I1i,
  avl,
  lvl,
  dvl,
  cvl,
  uvl,
  fvl,
  pvl,
};
