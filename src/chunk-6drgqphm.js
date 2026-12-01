// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { lt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { hz, Hu, oMa, bon } from "/$bunfs/root/chunk-c06abttg.js";
import { Wi } from "/$bunfs/root/chunk-4a76ve7t.js";
function wxo() {
  return S("tengu_mcp_signed_out_fallback", !0);
}
var A = 604800000,
  j = 60000;
function h(t) {
  if (t === void 0) return !1;
  let e = Date.now() - t;
  return e > -j && e <= A;
}
function mEr(t, e, o) {
  if (!bon(t, e, o)) return !1;
  if (!wxo()) return !0;
  let l = Hu(t, e),
    s = o?.[l]?.discoveryState?.tokenlessRejectedAt;
  if (s !== void 0 && h(s)) return (lt().tokenlessRejections.set(l, s), !0);
  return oMa(t, e, o);
}
function X1i(t) {
  if (t?.tokenlessRejectedAt === void 0) return t;
  let { tokenlessRejectedAt: e, ...o } = t;
  return o;
}
var m = 60000;
function Mvl(t, e) {
  let o = lt();
  o.rejectedStoredTokens.delete(t),
    o.tokenlessRejections.delete(t),
    o.savedAccessTokens.set(t, { accessToken: e, savedAt: Date.now() });
}
function Dvl(t, e) {
  if (e?.discoveryState?.tokenlessRejectedAt !== void 0)
    return e.discoveryState.tokenlessRejectedAt;
  if (e?.accessToken || e?.refreshToken) return;
  let o = lt().tokenlessRejections.get(t);
  return h(o) ? o : void 0;
}
function J1i(t, e) {
  return wxo() && lt().rejectedStoredTokens.get(t) === e;
}
async function Lvl(t, e, o) {
  let l = o?.lastAuthRejection;
  if (l === void 0 || l.accessToken !== void 0 || (e.type !== "http" && e.type !== "sse") || !wxo())
    return;
  let s = Hu(t, e),
    u = Date.now();
  lt().tokenlessRejections.set(s, u);
  function r(n) {
    return (
      n?.discoveryState !== void 0 &&
      !n.refreshToken &&
      (!n.accessToken || J1i(s, n.accessToken)) &&
      !h(n.discoveryState.tokenlessRejectedAt)
    );
  }
  try {
    if (!r((await Vo().readAsync())?.mcpOAuth?.[s])) return;
    await Vo().mutate((n) => {
      let f = n.mcpOAuth?.[s];
      if (f?.discoveryState === void 0 || !r(f)) return n;
      return {
        ...n,
        mcpOAuth: {
          ...n.mcpOAuth,
          [s]: { ...f, discoveryState: { ...f.discoveryState, tokenlessRejectedAt: u } },
        },
      };
    });
  } catch (n) {
    Ge(t, `Recording that the server requires a sign-in failed: ${d(n)}`);
  }
}
async function Hvl({ name: t, serverRef: e, authProvider: o, isRefreshPath401: l, needsAuth: s }) {
  let u = o?.lastAuthRejection,
    r = u?.accessToken;
  if (
    u?.status !== 401 ||
    r === void 0 ||
    !l ||
    o?.pendingStepUpScope !== void 0 ||
    (e.type !== "http" && e.type !== "sse") ||
    !wxo()
  )
    return;
  let n = Hu(t, e),
    f = lt(),
    k = f.savedAccessTokens.get(n);
  if (k?.accessToken === r && Date.now() - k.savedAt < m) return;
  let g = await hz(),
    i = g === _i ? void 0 : g?.mcpOAuth?.[n];
  if (g === _i || i?.refreshToken || h(i?.discoveryState?.tokenlessRejectedAt)) return;
  f.rejectedStoredTokens.set(n, r);
  let p = { name: t, type: "needs-auth", config: e };
  return (f.connectsToRedialWithoutToken.set(p, s), p);
}
async function Nvl(t, e, o, l) {
  let s = Wi(),
    u = await t(),
    r = lt();
  if (l.type !== "http" && l.type !== "sse") return u;
  let n = Hu(o, l),
    f = r.connectsToRedialWithoutToken.get(u);
  if (f === void 0) {
    if (u.type === "connected") r.tokenlessRejections.delete(n);
    return u;
  }
  if (!e() || Wi() !== s) return (r.rejectedStoredTokens.delete(n), e() ? f() : u);
  Ge(
    o,
    "The server rejected the stored access token and no refresh token is stored; connecting again without a token",
  );
  let k = await t(),
    g = r.rejectedStoredTokens.get(n);
  if (k.type !== "connected") {
    r.rejectedStoredTokens.delete(n);
    let i = k.type === "needs-auth" && !r.connectsToRedialWithoutToken.has(k);
    if ((a("mcp_signed_out_fallback", i ? "sign_in_required" : "not_connected"), i)) return k;
    return e() ? f() : u;
  }
  Ge(o, "Connected without the rejected access token"),
    c("mcp_signed_out_fallback"),
    r.tokenlessRejections.delete(n);
  try {
    await Vo().mutate((i) => {
      let p = i.mcpOAuth?.[n];
      if (p === void 0 || p.refreshToken) return i;
      let T = !!p.accessToken && p.accessToken === g,
        y = X1i(p.discoveryState);
      if (!T && y === p.discoveryState) return i;
      return {
        ...i,
        mcpOAuth: {
          ...i.mcpOAuth,
          [n]: { ...p, ...(T && { accessToken: "", expiresAt: 0 }), discoveryState: y },
        },
      };
    });
  } catch (i) {
    Ge(o, `Deleting the rejected access token failed: ${d(i)}`);
  }
  return k;
}
export { wxo, mEr, X1i, Mvl, Dvl, J1i, Lvl, Hvl, Nvl };
