// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Kr, hP, HUe, $Gt, u4a } from "/$bunfs/root/chunk-j1694q4f.js";
import { CT, d, b, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { t, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Re, so, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { v0n } from "/$bunfs/root/chunk-3qwvswtn.js";
import { hZ, vz, _rn, nXe, h0n, aEe } from "/$bunfs/root/chunk-nkhw0hes.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { ldo } from "/$bunfs/root/chunk-a75vhypm.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
function q(e) {
  if (e < 60000) return `${Math.round(e / 1000)}s`;
  let n = Math.floor(e / 60000),
    o = Math.round((e % 60000) / 1000);
  return o > 0 ? `${n}m ${o}s` : `${n}m`;
}
function nM(e) {
  let o = (e.startsWith("sk-ant-si-") ? e.slice(10) : e).split(".");
  if (o.length !== 3 || !o[1]) return null;
  try {
    return te(Buffer.from(o[1], "base64url").toString("utf8"));
  } catch {
    return null;
  }
}
function ern(e) {
  let n = e ? nM(e) : null,
    o = n !== null && typeof n === "object" && "aud" in n ? n.aud : void 0;
  return o === "claude-gateway" || (Array.isArray(o) && o.includes("claude-gateway"));
}
function MLn(e) {
  let n = nM(e);
  return n !== null &&
    typeof n === "object" &&
    "session_id" in n &&
    typeof n.session_id === "string"
    ? n.session_id
    : void 0;
}
function Y$(e) {
  let n = nM(e);
  if (n !== null && typeof n === "object" && "exp" in n && typeof n.exp === "number") return n.exp;
  return null;
}
var Q = 300000,
  eQr = 1800000,
  Z = 3,
  D = 60000;
function DLn({
  getAccessToken: e,
  onRefresh: n,
  onExhausted: o,
  label: r,
  refreshBufferMs: i = Q,
  maxFailures: u = Z,
  adaptiveBuffer: c = !1,
  rescheduleFromNewToken: g = !1,
  decodeExpiry: y = Y$,
  formatDelay: A = q,
}) {
  let p = new Map(),
    _ = new Map(),
    k = new Map();
  function S(a) {
    let h = (k.get(a) ?? 0) + 1;
    return (k.set(a, h), h);
  }
  function T(a, h, m = 0, E = !1) {
    let w = y(h);
    if (!w) {
      t(
        `[${r}:token] Could not decode JWT expiry for sessionId=${a}, token prefix=${h.slice(0, 15)}\u2026, keeping existing timer`,
      );
      return;
    }
    let v = p.get(a);
    if (v) clearTimeout(v);
    let F = S(a),
      O = new Date(w * 1000).toISOString(),
      R = nM(h),
      M =
        R !== null && typeof R === "object" && "iat" in R && typeof R.iat === "number" && R.iat < w
          ? (w - R.iat) * 1000
          : 1 / 0,
      j = Math.min(w * 1000 - Date.now(), M - m),
      L = c ? Math.min(i, Math.max(1000, Math.floor(j * 0.2))) : i,
      x = j - L,
      G = Math.max(x, 0);
    if (E && M < 1 / 0) {
      let C = x > 0 ? D : i;
      G = Math.max(x, Math.min(C, M * 0.2));
    } else if (E && x <= 0) G = D;
    if (x <= 0)
      t(
        `[${r}:token] Token for sessionId=${a} expires=${O} (past or within buffer), ${G > 0 ? `refreshing in ${A(G)} (new token already due; pausing to avoid a loop)` : "refreshing immediately"}`,
      );
    else {
      let C = c ? Math.round(L / 1000) : i / 1000;
      t(
        `[${r}:token] Scheduled token refresh for sessionId=${a} in ${A(G)} (expires=${O}, buffer=${C}s)`,
      );
    }
    U(a, Date.now() + G, F);
  }
  let W = 60000;
  function U(a, h, m) {
    _.delete(a);
    let E = performance.now() + h - Date.now();
    function w() {
      if (k.get(a) !== m) return;
      let v = Math.ceil(Math.min(h - Date.now(), E - performance.now()));
      if (v <= 0) {
        P(a, m);
        return;
      }
      let F = setTimeout(w, Math.min(v, W));
      p.set(a, F);
    }
    w();
  }
  function Y(a, h) {
    let m = p.get(a);
    if (m) clearTimeout(m);
    let E = S(a),
      w = Math.max(h * 1000 - i, 30000);
    t(
      `[${r}:token] Scheduled token refresh for sessionId=${a} in ${A(w)} (expires_in=${h}s, buffer=${i / 1000}s)`,
    ),
      U(a, Date.now() + w, E);
  }
  function V(a) {
    let h = p.get(a);
    if (h) clearTimeout(h);
    let m = S(a);
    t(`[${r}:token] Immediate token refresh requested for sessionId=${a}`), P(a, m);
  }
  async function P(a, h) {
    let m;
    try {
      m = await e();
    } catch (w) {
      t(`[${r}:token] getAccessToken threw for sessionId=${a}: ${d(w)}`, { level: "error" });
    }
    if (k.get(a) !== h) {
      t(`[${r}:token] doRefresh for sessionId=${a} stale (gen ${h} vs ${k.get(a)}), skipping`);
      return;
    }
    if (!m) {
      let w = (_.get(a) ?? 0) + 1;
      if (
        (_.set(a, w),
        t(
          `[${r}:token] No OAuth token available for refresh, sessionId=${a} (failure ${w}${Number.isFinite(u) ? `/${u}` : ""})`,
          { level: "error" },
        ),
        J("error", "bridge_token_refresh_no_oauth"),
        w < u)
      ) {
        let v = setTimeout(P, D, a, h);
        p.set(a, v);
        return;
      }
      t(`[${r}:token] Refresh chain exhausted for sessionId=${a} after ${w} consecutive failures`, {
        level: "error",
      }),
        J("error", "bridge_token_refresh_exhausted"),
        o?.(a, "no_oauth_token");
      return;
    }
    if (
      (_.delete(a),
      t(
        `[${r}:token] Refreshing token for sessionId=${a}: new token prefix=${m.slice(0, 15)}\u2026`,
      ),
      l("tengu_bridge_token_refreshed", {}),
      n(a, m),
      g && y(m))
    ) {
      T(a, m, 0, !0);
      return;
    }
    let E = setTimeout(P, eQr, a, h);
    p.set(a, E),
      t(
        g
          ? `[${r}:token] Non-JWT token \u2014 scheduled fallback refresh for sessionId=${a} in ${A(eQr)}`
          : `[${r}:token] Scheduled follow-up refresh for sessionId=${a} in ${A(eQr)}`,
      );
  }
  function B(a) {
    S(a);
    let h = p.get(a);
    if (h) clearTimeout(h), p.delete(a);
    _.delete(a);
  }
  function X() {
    for (let a of k.keys()) S(a);
    for (let a of p.values()) clearTimeout(a);
    p.clear(), _.clear();
  }
  return { schedule: T, scheduleFromExpiresIn: Y, refreshNow: V, cancel: B, cancelAll: X };
}
var KLa = 300000,
  qOe = {
    held: () => Kr(),
    hold: (e) => HUe(e),
    refreshInFlight: () => $Gt(),
    setRefreshInFlight: (e) => u4a(e),
    storageKey: "enterpriseGateway",
  },
  VLa = f(() =>
    qt({
      access_token: Re(),
      expires_in: so(),
      refresh_token: Re().nullish(),
      email: Re()
        .nullish()
        .catch(void 0),
    }),
  ),
  ee = f(() =>
    qt({
      revocation_endpoint: Re()
        .nullish()
        .catch(void 0),
    }),
  );
function Noi(e, n) {
  if (!n) return;
  try {
    if (new URL(n).origin === new URL(e).origin) return n;
  } catch {}
  return;
}
function I7(e, { force: n = !1 } = {}, o = qOe) {
  if (o === qOe && ado()) Foi();
  let r = o.held();
  if (!r?.idpRefreshToken || (!n && r.expiresAt - Date.now() >= KLa)) return Promise.resolve();
  let i = o.refreshInFlight();
  if (i) return i;
  let u = ne(r, r.idpRefreshToken, e, o).finally(() => o.setRefreshInFlight(null));
  return (o.setRefreshInFlight(u), u);
}
function Foi() {
  {
    if (!s.CLAUDE_CODE_USE_GATEWAY) return !1;
    let e = s.ANTHROPIC_BASE_URL,
      n = s.ANTHROPIC_AUTH_TOKEN || v0n();
    if (!e || !n)
      return (
        t(
          `CLAUDE_CODE_USE_GATEWAY is set but ${!e ? "ANTHROPIC_BASE_URL is missing" : "no ANTHROPIC_AUTH_TOKEN and no token on a gateway descriptor / snapshot"}; ignoring`,
          { level: "warn" },
        ),
        !1
      );
    let o = Kr();
    if (hP(o) || o?.jwt === n) return !0;
    let r = o?.url;
    if (!r)
      try {
        r = hZ(e);
      } catch (u) {
        throw new CT(`CLAUDE_CODE_USE_GATEWAY is set but ANTHROPIC_BASE_URL is invalid: ${d(u)}`);
      }
    let i = Y$(n);
    return (
      HUe({
        url: r,
        jwt: n,
        expiresAt: i !== null ? i * 1000 : Number.MAX_SAFE_INTEGER,
        unpinned: !0,
        ...(o?.hostVerdict && { hostVerdict: o.hostVerdict }),
      }),
      !0
    );
  }
  return !1;
}
function ado() {
  return s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST && Kr()?.unpinned === !0;
}
async function ne(e, n, o, r) {
  try {
    let i = e.tokenEndpoint ?? `${e.url}/oauth/token`,
      u = aEe(r === qOe ? await nXe(vz(new URL(i)), o) : void 0, i),
      { data: c } = await ec.post(
        i,
        new URLSearchParams({ grant_type: "refresh_token", refresh_token: n }).toString(),
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": qi() },
          timeout: 1e4,
          maxRedirects: 0,
          ...(u && { httpsAgent: u }),
        },
      ),
      g = VLa().safeParse(c);
    if (!g.success) {
      t("[gateway-refresh] malformed response; will retry later");
      return;
    }
    if (r.held() !== e) {
      t("[gateway-refresh] auth changed mid-refresh; discarding");
      return;
    }
    await H(
      e,
      n,
      () => ({
        url: e.url,
        jwt: g.data.access_token,
        expiresAt: Date.now() + g.data.expires_in * 1000,
        idpRefreshToken: g.data.refresh_token ?? e.idpRefreshToken,
        ...(e.tokenEndpoint && { tokenEndpoint: e.tokenEndpoint }),
        ...(e.revocationEndpoint && { revocationEndpoint: e.revocationEndpoint }),
        ...(e.email && { email: e.email }),
        ...(e.vouchedAtLogin !== void 0 && { vouchedAtLogin: e.vouchedAtLogin }),
        ...(e.organizationUuid !== void 0 && { organizationUuid: e.organizationUuid }),
      }),
      o,
      r,
    ),
      t("[gateway-refresh] refreshed gateway JWT");
  } catch (i) {
    if ($oi(i) === "invalid_grant") {
      if (r.held() !== e) {
        t("[gateway-refresh] auth changed mid-refresh; discarding invalid_grant");
        return;
      }
      t("[gateway-refresh] IdP rejected refresh token; clearing it", { level: "warn" });
      try {
        await H(e, n, (u) => ({ ...u, idpRefreshToken: void 0 }), o, r);
      } catch (u) {
        t(`[gateway-refresh] secureStorage write failed: ${d(u)}`, { level: "warn" });
      }
    } else {
      let u = re(i);
      if (u) t(`[gateway-refresh] ${u}: ${d(i)}`, { level: "warn" });
      else t(`[gateway-refresh] transient failure: ${d(i)}`);
    }
  }
}
function re(e) {
  if (h0n(e) !== void 0) return "certificate changed since sign-in";
  if (d(e).includes(_rn)) return "pin store is a symlink and was refused";
  return;
}
async function H(e, n, o, r, i) {
  let u = o(e);
  if (u.jwt !== e.jwt) i.replacedTokens?.().add(e.jwt);
  try {
    await Vo().mutate((c) => {
      let g = c?.[i.storageKey];
      if (!g) return c;
      let y = i.replacedTokens?.().has(g.jwt) === !0;
      if (g.idpRefreshToken !== n && !y) return ((u = g), c);
      if (i.held() !== e) return c;
      return ((u = o(y ? e : g)), { ...c, [i.storageKey]: u });
    }, r);
  } catch (c) {
    t(
      `[gateway-refresh] secureStorage write failed; applying refreshed credential in-memory only: ${d(c)}`,
      { level: "warn" },
    );
  }
  if (i.held() !== e) {
    t("[gateway-refresh] auth changed during persist; discarding outcome");
    return;
  }
  i.hold(u);
}
function $oi(e) {
  if (!e || typeof e !== "object" || !("isAxiosError" in e) || !e.isAxiosError) return;
  let n = it(it(e, "response"), "data");
  if (typeof n === "object" && n !== null && "error" in n) {
    let o = n.error;
    return typeof o === "string" ? o : void 0;
  }
  return;
}
async function Ywd(e, n, o = qOe) {
  if (!e) return;
  let r = (i) => i?.url === e.url && i.jwt === e.jwt;
  if (r(o.held())) o.hold(null);
  try {
    let i = await Vo().mutate((u) => {
      if (!r(u[o.storageKey])) return u;
      let c = { ...u };
      return (delete c[o.storageKey], c);
    }, n);
    if (!i.success)
      t(
        `[gateway-login] could not remove the discarded credential from secure storage${i.warning ? `: ${i.warning}` : ""}`,
        { level: "warn" },
      );
  } catch (i) {
    t(`[gateway-login] could not remove the discarded credential from secure storage: ${d(i)}`, {
      level: "warn",
    });
  }
}
function Q9o(e, n) {
  return e?.url === n.url && e.tokenEndpoint === n.tokenEndpoint && e.email === n.email;
}
function N(e, n, o) {
  let { [n]: r, ...i } = e ?? {},
    u = o === void 0 ? i : { ...i, [n]: o };
  return Object.keys(u).length > 0 ? { gatewayAllowlistEntries: u } : {};
}
async function Xwd(e, n, o, r, i = qOe) {
  if (Q9o(i.held(), e)) i.hold(n);
  if (r.outcome === "untouched") return;
  let u = Vo();
  try {
    let c = await u.mutate((g) => {
      if (!Q9o(g[i.storageKey], e)) return g;
      let { [i.storageKey]: y, ...A } = g,
        p = r.replaced && { [i.storageKey]: r.replaced };
      if (i !== qOe) return { ...A, ...p };
      let { gatewayAllowlistEntries: _, ...k } = A;
      return { ...k, ...p, ...N(_, vz(new URL(e.url)), r.replacedAllowlistEntry) };
    }, o);
    if (!c.success)
      t(
        `[gateway-login] could not put the previous credential back in secure storage${c.warning ? `: ${c.warning}` : ""}`,
        { level: "warn" },
      );
  } catch (c) {
    t(`[gateway-login] could not put the previous credential back in secure storage: ${d(c)}`, {
      level: "warn",
    });
  }
  try {
    await ldo(
      u,
      (c) => {
        let g = c[i.storageKey];
        if (g?.url !== e.url || g.jwt !== e.jwt) return c;
        let { [i.storageKey]: y, ...A } = c;
        return A;
      },
      o,
    );
  } catch (c) {
    t(
      `[gateway-login] could not remove the undone credential from every credential store: ${d(c)}`,
      { level: "warn" },
    );
  }
}
async function qLa(e, n, o, r, i = !0) {
  if (Q9o(n, e) || (r.outcome !== "untouched" && Q9o(r.replaced, e))) {
    t(
      "[gateway-login] the undone sign-in is for the account still signed in at this gateway; not revoking it",
      { level: "info" },
    );
    return;
  }
  await Z9o(e, o, i);
}
async function Z9o(e, n, o = !0) {
  try {
    let r = aEe(o ? await nXe(vz(new URL(e.url)), n) : void 0, e.url),
      i = e.revocationEndpoint ?? (await oe(e.url, r));
    if (!i) {
      t(
        "[gateway-logout] no revocation endpoint known for this gateway; sign-out ends the session on this machine only",
        { level: "info" },
      );
      return;
    }
    let u = Noi(e.url, i);
    if (!u) {
      t("[gateway-logout] revocation endpoint is not on the gateway host; skipping the revoke", {
        level: "warn",
      });
      return;
    }
    await Promise.all([
      K(u, { token: e.jwt }, r, "session"),
      ...(e.idpRefreshToken
        ? [K(u, { token: e.idpRefreshToken, token_type_hint: "refresh_token" }, r, "refresh token")]
        : []),
    ]);
  } catch (r) {
    t(`[gateway-logout] gateway revoke skipped: ${d(r)}`, { level: "warn" });
  }
}
function I(e) {
  return {
    timeout: 5000,
    signal: AbortSignal.timeout(5000),
    maxRedirects: 0,
    ...(e && { httpsAgent: e }),
  };
}
function z(e) {
  let n = b(e),
    { kind: o, status: r } = oa(e);
  return `${n === "ERR_CANCELED" ? "timeout" : o}, code=${n ?? "none"}, status=${r ?? "none"}`;
}
async function oe(e, n) {
  try {
    let { data: o } = await ec.get(`${e}/.well-known/oauth-authorization-server`, {
        headers: { "User-Agent": qi() },
        ...I(n),
      }),
      r = ee().safeParse(o);
    return r.success ? (r.data.revocation_endpoint ?? void 0) : void 0;
  } catch (o) {
    t(`[gateway-logout] gateway metadata read failed (${z(o)}); continuing with local logout`, {
      level: "warn",
    });
    return;
  }
}
async function K(e, n, o, r) {
  try {
    await ec.post(e, new URLSearchParams(n).toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": qi() },
      ...I(o),
    }),
      t(`[gateway-logout] revoked the gateway ${r}`);
  } catch (i) {
    t(`[gateway-logout] gateway ${r} revoke failed (${z(i)}); continuing with local logout`, {
      level: "warn",
    });
  }
}
async function Jwd(e, n, o, r = qOe) {
  r.hold(e);
  let i = !1,
    u,
    c,
    g = (y) =>
      i
        ? { outcome: "failed", replaced: u, replacedAllowlistEntry: c, message: y }
        : { outcome: "untouched", message: y };
  try {
    let y = await Vo().mutate((A) => {
      let p = vz(new URL(e.url)),
        { [r.storageKey]: _, ...k } = A;
      if (((u = _), (i = !0), r !== qOe)) return { ...k, [r.storageKey]: e };
      let { gatewayAllowlistEntries: S, ...T } = k;
      return ((c = S?.[p]), { ...T, [r.storageKey]: e, ...N(S, p, o) });
    }, n);
    if (!y.success)
      return g(`Failed to persist gateway credential${y.warning ? `: ${y.warning}` : ""}`);
  } catch (y) {
    return g(d(y));
  }
  return { outcome: "saved", replaced: u, replacedAllowlistEntry: c };
}
export {
  nM,
  ern,
  MLn,
  Y$,
  eQr,
  DLn,
  KLa,
  qOe,
  VLa,
  Noi,
  I7,
  Foi,
  ado,
  $oi,
  Ywd,
  Q9o,
  Xwd,
  qLa,
  Z9o,
  Jwd,
};
