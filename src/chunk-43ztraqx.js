// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { Ie, d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ue, gn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { i, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Bxs, EPl, D6e, rte, gp, zM, Ri } from "/$bunfs/root/chunk-80fdvzwc.js";
import { lt, _Qr, J7e, _dt, xd } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { fRn, mRn, hRn, GGe, PNt, T4s, rr, NYe, HGo } from "/$bunfs/root/chunk-hftskd6q.js";
import { Mr } from "/$bunfs/root/chunk-km97xqf9.js";
import { Tk } from "/$bunfs/root/chunk-m9h4vw38.js";
import { _i } from "/$bunfs/root/chunk-26kyw2j4.js";
import { Mdt } from "/$bunfs/root/chunk-pjr6yk99.js";
import { Vf, Nye } from "/$bunfs/root/chunk-pxm1nak9.js";
import { hz, Hu, $Oe, VDn } from "/$bunfs/root/chunk-c06abttg.js";
import { njo } from "/$bunfs/root/chunk-ng8177a5.js";
import { fbe } from "/$bunfs/root/chunk-8g3aqg7n.js";
import { mEr } from "/$bunfs/root/chunk-6drgqphm.js";
import { h3 } from "/$bunfs/root/chunk-8k17a733.js";
import { ON } from "/$bunfs/root/chunk-5fm962k2.js";
import { BZ, OH } from "/$bunfs/root/chunk-5pa5wwth.js";
function I({ config: e }) {
  if (e.type === "claudeai-proxy" || !("url" in e)) return !1;
  let n = URL.parse(e.url)?.hostname ?? "",
    s = BZ(n.replace(/^\[|\]$/g, ""));
  return OH(n) || s === "loopback" || s === "this_network" || s === "unspecified";
}
var T = 1e4,
  G = 300000,
  W = 10,
  k = 600000,
  j = new Set(["http", "sse", "ws", "claudeai-proxy"]),
  J = 8,
  Y = new Set(["/_next/mcp", "/__mcp/sse"]),
  K = new Set([
    "POLICY_BLOCKED",
    "CLAUDEAI_CONNECTORS_DISABLED",
    "DISABLED",
    "UNCONFIGURED",
    "INVALID_CONFIG",
    "IDENTITY_CHANGED",
    "SHUTTING_DOWN",
  ]),
  V = new Set([fRn, mRn, hRn]),
  X = new Set(["AUTH_HEADER_REJECTED", "HEADERS_HELPER_AUTH_REJECTED"]),
  q = new Set(["FIRST_PARTY_AUTH_REJECTED", "CLAUDEAI_BEARER_REJECTED"]),
  N = D6e;
function oSi(e) {
  if (N(e)) return "rate_limited";
  if (e.type === "failed" && X.has(e.errorCode)) return "header_refused";
  return e.type === "needs-auth" ||
    (e.type === "failed" && q.has(e.errorCode)) ||
    (e.type === "connected" && e.discoveryBearerRejected === !0)
    ? "refused"
    : void 0;
}
function vyo(e) {
  return e.type === "connected"
    ? !e.toolsListError && !e.discoveryBearerRejected
    : e.type === "disabled" || O(e);
}
function Eyo({ config: e }) {
  return (
    e.type === "claudeai-proxy" ||
    ("url" in e && (/^(https|wss):$/.test(URL.parse(e.url)?.protocol ?? "") || Vf(e.url)))
  );
}
function UBn(e) {
  return "url" in e.config && (I(e) || !Eyo(e)) && njo();
}
function z({ name: e, config: n }) {
  if (n.type !== "http" && n.type !== "sse" && n.type !== "ws") return !1;
  let s = URL.parse(n.url);
  return (
    s !== null &&
    !s.username &&
    !s.password &&
    !s.search &&
    (s.pathname.replaceAll("/", "").length < J || Y.has(s.pathname)) &&
    (n.type === "ws" || !n.oauth) &&
    !$Oe(n) &&
    !Nye(e, n)
  );
}
function H(e, n) {
  return e.config === n.config || h3(e.config) === h3(n.config);
}
function O(e) {
  return (
    e.type === "failed" &&
    (K.has(e.errorCode) ||
      V.has(e.error) ||
      EPl(e) ||
      GGe(e.error) ||
      PNt(e.error) ||
      NYe(e.error) ||
      HGo(e) ||
      T4s(e) ||
      (e.proxyConnectStatus === 403 &&
        e.config.type !== "claudeai-proxy" &&
        "url" in e.config &&
        Bxs(e.config.url)))
  );
}
async function Q({ name: e, config: n }) {
  if (n.type !== "http" && n.type !== "sse") return "some";
  let s = !Eyo({ name: e, config: n }) && (await VDn(e, n));
  if (s) return s === _i ? "store_unreadable" : "token_stored";
  let l = await hz({ serverName: e, serverConfig: n, challenged: !1 });
  if (l === _i) return "store_unreadable";
  if (mEr(e, n, l?.mcpOAuth)) return "no_sign_in";
  let u = l?.mcpOAuth?.[Hu(e, n)];
  return u?.accessToken || u?.refreshToken || $Oe(n) || Nye(e, n) ? "some" : "none";
}
function w(e) {
  return e === "no_sign_in" || e === "token_stored" || e === "store_unreadable";
}
function rSi(e, n, s = {}) {
  return {
    rows: n,
    allows: ({ name: l, config: u }) => {
      let f = Mr(s, l) ?? (rte.has(u.scope) ? zM(l) : u);
      return f !== null && (f === u || h3(f) === h3(u)) && !xd(u) && !Ri(l) && !gp(l, u);
    },
    dial: async (l, u) => {
      let { client: f } = await e(l.name, { discardDiscovery: !1, onlyRow: l, mayStart: u });
      if (f === l) return "not_dialed";
      let S = oSi(f);
      if (S !== void 0) return S;
      if (f.type === "connected")
        return l.type === "failed" || vyo(f) ? "connected" : "not_connected";
      return f.type === "failed" && !O(f) ? "not_connected" : "not_dialed";
    },
  };
}
function Tyo(e) {
  let n = new Map(),
    s = new Set(),
    l = new WeakMap(),
    u = (r) => {
      let t = Q(r).catch(() => "store_unreadable"),
        o = { held: t, goodUntil: 1 / 0 };
      return (
        l.set(r, o),
        t.then((_) => {
          if (_ === "store_unreadable") o.goodUntil = performance.now() + T;
        }),
        t
      );
    },
    f = (r) => {
      let t = n.get(r.name);
      return t && H(t.row, r) ? t : void 0;
    },
    S = (r) => {
      try {
        let t = e.rows().find((o) => o.name === r.name);
        return (t?.type === "failed" || (t?.type === "needs-auth" && !t.notConnectedOnClaudeAi)) &&
          j.has(t.config.type) &&
          H(t, r) &&
          !O(t) &&
          !_Qr(t.name) &&
          !N(t) &&
          lt().searchRedialFailures.get(t.name)?.rateLimitedRow !== t &&
          (Eyo(t) || z(t)) &&
          !UBn(t) &&
          e.allows(t)
          ? t
          : void 0;
      } catch (t) {
        i(t);
        return;
      }
    },
    E = async (r) => {
      let { name: t, config: o } = r;
      Mdt();
      let _ = await u(r);
      if (w(_)) return _;
      let { heldSignInOnlyDials: h, dialedWithoutOAuth: C } = lt(),
        A = J7e(t, o);
      s.add(t);
      try {
        let D = await e.dial(r, () => {
          if (S(r) !== r) return !1;
          if (!Eyo(r) && "url" in o) C.set(t, o.url);
          return (h.add(t), !0);
        });
        if (!A && e.rows().some((y) => y.name === t && "heldBy" in y)) _dt(t, o);
        return D === "refused" && _ === "none" ? "asks_for_sign_in" : D;
      } finally {
        h.delete(t), s.delete(t);
      }
    },
    F = async (r) => {
      let t = L(r.name)?.count ?? 0,
        o = await E(r).catch((h) => (Ge(r.name, `Re-dial threw: ${d(h)}`), "not_connected")),
        _ = e.rows().find((h) => h.name === r.name);
      if (o === "not_dialed" && _?.type === "connected") o = "connected";
      if (o === "not_connected" && _ && O(_)) o = "not_dialed";
      if (o === "connected") lt().searchRedialFailures.delete(r.name);
      else if (w(o)) x(r.name, t, { leftAlone: !0 });
      else
        x(
          r.name,
          t + (o === "not_dialed" ? 0 : 1),
          o === "rate_limited" ? { rateLimitedRow: _ } : {},
        );
      return o;
    },
    b = {
      allows: (r) => (f(r) ?? S(r)) !== void 0,
      async offers(r) {
        let t = S(r);
        if (t === void 0) return !1;
        let o = l.get(t);
        return !w(await (o && performance.now() < o.goodUntil ? o.held : u(t)));
      },
      waitRanOut: (r) => f(r)?.waitRanOut === !0,
      async redial(r, { cause: t, waitMs: o, signal: _, tools: h }) {
        let C = new Map(),
          A = [];
        for (let R of r) {
          let { name: m } = R,
            g = U(m) === 0,
            v = n.has(m) ? void 0 : S(R);
          if (v !== void 0 && g) n.set(m, { row: v, ends: F(v).finally(() => n.delete(m)) });
          let P = f(R);
          if (P !== void 0) {
            C.set(m, "wait_ran_out");
            let M = P.ends.then((B) => C.set(m, B));
            if (!P.waitRanOut) A.push(M);
          } else if (v !== void 0) {
            let M = L(m);
            C.set(m, M?.count && !M.leftAlone ? "too_soon" : "not_dialed");
          }
        }
        if (C.size === 0) return [];
        try {
          await ue(
            gn(Promise.all(A), _, () => new Ie()),
            o,
          );
        } catch {
          return [];
        }
        let D = [],
          y;
        for (let [R, m] of C) {
          if (m === "connected") continue;
          y ??= m;
          let g = n.get(R);
          if (m === "wait_ran_out" && g && o > 0) g.waitRanOut = !0;
          if (m !== "not_dialed" && !w(m) && (m !== "wait_ran_out" || s.has(R)) && !ON(R))
            D.push(Z(R, m, h?.() ?? []));
        }
        if (y === void 0) c("mcp_search_redial", { cause: p(t) });
        else if (A.length > 0) a("mcp_search_redial", y, { cause: p(t) });
        return D;
      },
    };
  return (
    (lt().searchRedial = b),
    () => {
      let r = lt();
      if (r.searchRedial === b) r.searchRedial = null;
    }
  );
}
function Z(e, n, s) {
  let l = `MCP server "${rr(e)}"`,
    u = Math.ceil(U(e) / 1000),
    f = s.find(
      ({ mcpInfo: E }) => E?.isAuthStub === !0 && E.serverName === e && E.toolName === fbe,
    ),
    S = `The user needs to sign in${f ? ` (${Tk(f.name)} starts that)` : ""}. Continue without this server, and tell them if the task depends on it.`;
  switch (n) {
    case "refused":
      return `Claude Code connected to ${l} again with its existing sign-in and was refused. ${S}`;
    case "header_refused":
      return `Claude Code connected to ${l} again, and it rejected the credential in its configuration (a header or headersHelper). The user needs to update it. Continue without this server, and tell them if the task depends on it.`;
    case "rate_limited":
      return `Claude Code tried to connect to ${l} again, and it answered that it gets too many requests (429). A call or search does not try it again. Continue without this server, and tell the user if the task depends on it.`;
    case "asks_for_sign_in":
      return `Claude Code connected to ${l} again, and it asks for a sign-in. ${S}`;
    case "not_connected":
      return `Claude Code tried to connect to ${l} again and could not. It can be tried again in ${u} s.`;
    case "too_soon":
      return `${l} did not connect when it was last tried, and is not tried again for ${u} s.`;
    case "wait_ran_out":
      return `${l} is still connecting. Try again shortly.`;
  }
}
function L(e) {
  let n = lt().searchRedialFailures.get(e);
  return n !== void 0 && performance.now() - n.endedAt < k ? n : void 0;
}
function U(e) {
  let n = L(e);
  if (n === void 0) return 0;
  let s = n.leftAlone ? T : n.count >= W ? k : Math.min(T * 2 ** Math.max(n.count - 1, 0), G);
  return Math.max(0, n.endedAt + s - performance.now());
}
function x(e, n, s) {
  lt().searchRedialFailures.set(e, { count: n, ...s, endedAt: performance.now() });
}
export { oSi, vyo, Eyo, UBn, rSi, Tyo };
