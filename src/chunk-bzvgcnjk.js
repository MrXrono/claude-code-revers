// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, u } from "/$bunfs/root/chunk-43ad939j.js";
import { A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Sd, zx } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ZA, ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { $1e } from "/$bunfs/root/chunk-t93899da.js";
import { EYr, TYr, AYr } from "/$bunfs/root/chunk-evzf69j5.js";
import { ZG } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { KB } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Y$ } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { Et } from "/$bunfs/root/chunk-wk2fs3n6.js";
import { createServer as v } from "http";
var R = ["openid", "profile", "email", "offline_access"],
  P = 1e4,
  O = 30000,
  L = 300000,
  U = 3600000,
  D = 2592000000,
  I = "/gateway-sign-in/callback",
  aKn = `If the page in your browser says that the redirect address is not registered, ask your administrator to add the address that ends in ${I} at your organization's identity provider.`;
function lKn(e) {
  if (!ZG()) return;
  let n = new URL(e).searchParams.get("redirect_uri");
  if (n === null) return;
  let { hostname: i, port: r } = new URL(n),
    s = r || "80";
  return `Your browser must reach port ${s} on this computer. If you work over SSH, forward the port first, from the computer that has the browser: ssh -N -L ${s}:${i}:${s} <this computer>`;
}
var T = "[gateway-idp]",
  S = { maxRedirects: 0, adapter: "http", maxContentLength: 1e6, proxy: !1 },
  vDd = /^[\x21-\x7e]+$/,
  G = new Set(["server_error", "temporarily_unavailable", "authorization_pending", "slow_down"]),
  z =
    "Your organization's identity provider did not send its sign-in details. Ask your administrator to check the issuer address in your organization's sign-in settings.";
class Iee extends A {
  failure;
  constructor(e, n) {
    super(n, "Gateway identity-provider sign-in failed", e);
    this.failure = e;
  }
}
var H = f(() =>
    u({
      authorization_endpoint: o(),
      token_endpoint: o(),
      authorization_response_iss_parameter_supported: ce().optional(),
    }),
  ),
  N = f(() =>
    u({
      access_token: o().min(1),
      id_token: o().nullish(),
      refresh_token: o().nullish(),
      expires_in: ce().optional(),
      scope: o().nullish(),
    }),
  ),
  F = f(() => u({ error: o().regex(/^[a-z_]{1,64}$/) }));
async function yFi(e) {
  let { resolveOidcEndpointSelection: n } = await import("/$bunfs/root/chunk-vanpvs8r.js").then(
      (m) => Et(m.default, 1),
    ),
    i = n(e),
    r;
  switch (i?.via) {
    case "issuer": {
      let s = new URL(".well-known/openid-configuration", `${i.issuer.replace(/\/+$/, "")}/`);
      m(s.href), w(s.href);
      let d;
      try {
        d = (
          await KB(P, (a) =>
            ec.get(s.href, {
              ...a,
              ...S,
              responseType: "json",
              headers: { Accept: "application/json" },
            }),
          )
        ).data;
      } catch (c) {
        t(`${T} discovery failed: ${x(c)}`, { level: "warn" });
        let a = Sd(c) ? c.response?.status : void 0;
        throw new Iee(
          "discovery",
          ZA(c)
            ? "Claude Code could not connect to your organization's identity provider. Check your network. Then try again."
            : a !== void 0 && (a >= 500 || a === 429)
              ? "Your organization's identity provider is not available now. Try again later."
              : z,
        );
      }
      let l = H().safeParse(d);
      if (!l.success) throw new Iee("discovery", z);
      r = {
        authorizationEndpoint: l.data.authorization_endpoint,
        tokenEndpoint: l.data.token_endpoint,
        issuer: i.issuer,
        ...(l.data.authorization_response_iss_parameter_supported === !0 && { sendsIssuer: !0 }),
      };
      break;
    }
    case "explicit":
      r = { authorizationEndpoint: i.authorizationUrl, tokenEndpoint: i.tokenUrl };
      break;
    case void 0:
      throw new Iee(
        "discovery",
        "Your organization's sign-in settings do not name an identity provider. Ask your administrator.",
      );
  }
  return (
    m(r.authorizationEndpoint),
    m(r.tokenEndpoint),
    w(r.authorizationEndpoint),
    w(r.tokenEndpoint),
    r
  );
}
function E(e) {
  let n = e.scopes?.split(/\s+/).filter(Boolean) ?? [];
  if (n.length === 0) return R;
  if (e.bearerTokenType === "access_token")
    return e.appendOfflineAccess !== !1 && !n.includes("offline_access")
      ? [...n, "offline_access"]
      : n;
  return n.includes("openid") ? n : ["openid", ...n];
}
function Y(e, n) {
  if (e.bearerTokenType === "access_token") return n !== void 0 && n.length > 0 ? [...n] : void 0;
  let i = n !== void 0 && n.length > 0 ? n : E(e).filter((r) => r !== "offline_access");
  return C([...i, "openid"]);
}
function fzd(e, n, i) {
  let r = e.bearerTokenType === "access_token",
    s = r ? n.accessToken : n.idToken;
  if (s === void 0 || !vDd.test(s)) return;
  let d = r ? null : Y$(s),
    l = r
      ? n.expiresIn !== void 0
        ? i + n.expiresIn * 1000
        : void 0
      : d !== null
        ? d * 1000
        : void 0,
    c =
      l !== void 0 && !Number.isNaN(l)
        ? Math.min(l, i + D)
        : n.refreshToken !== void 0
          ? i + U
          : void 0;
  return c === void 0 ? void 0 : { bearer: s, expiresAt: c };
}
async function _Fi(e, n) {
  let i = e.redirectHost ?? "127.0.0.1",
    r = AYr(),
    s = EYr(),
    d = v(),
    l = await B(d, i, e.redirectPort ?? 0),
    c = `http://${i}:${l}${I}`,
    a = new URL(n.authorizationEndpoint),
    p = a.searchParams;
  if (
    (p.set("response_type", "code"),
    p.set("client_id", e.clientId),
    p.set("redirect_uri", c),
    p.set("state", r),
    p.set("code_challenge", TYr(s)),
    p.set("code_challenge_method", "S256"),
    p.set("scope", E(e).join(" ")),
    e.resource !== void 0)
  )
    p.set("resource", e.resource);
  if (e.bearerTokenType === "access_token" && a.hostname === "accounts.google.com")
    p.set("access_type", "offline"), p.set("prompt", "consent");
  let g = M(d, `${i}:${l}`, r, n);
  return {
    authorizationUrl: a.href,
    tokens: g.then((h) =>
      b(n.tokenEndpoint, {
        grant_type: "authorization_code",
        code: h,
        redirect_uri: c,
        client_id: e.clientId,
        code_verifier: s,
        ...(e.resource !== void 0 && { resource: e.resource }),
      }),
    ),
    cancel() {
      d.emit("gateway-idp-cancel");
    },
  };
}
async function pzd(e, n, i, r) {
  m(n), w(n);
  let s = Y(e, r),
    d = await b(n, {
      grant_type: "refresh_token",
      refresh_token: i,
      client_id: e.clientId,
      ...(s !== void 0 && { scope: s.join(" ") }),
      ...(e.resource !== void 0 && { resource: e.resource }),
    });
  return { ...d, refreshToken: d.refreshToken ?? i };
}
async function b(e, n) {
  let i = n.grant_type === "refresh_token",
    r,
    s;
  try {
    let a = await KB(O, (p) =>
      ec.post(e, new URLSearchParams(n), {
        ...p,
        ...S,
        responseType: "json",
        headers: { Accept: "application/json" },
        validateStatus: () => !0,
      }),
    );
    (r = a.status), (s = a.data);
  } catch (a) {
    throw (
      t(`${T} token request failed: ${x(a)}`, { level: "warn" }),
      new Iee(
        "transport",
        "Claude Code could not connect to your organization's identity provider. Check your network. Then try again.",
      )
    );
  }
  if (r === 200) {
    let a = N().safeParse(s);
    if (a.success) {
      let { id_token: p, refresh_token: g, expires_in: h, scope: y } = a.data,
        _ = typeof h === "number" && h > 0 ? h : void 0;
      return {
        accessToken: a.data.access_token,
        ...(p && { idToken: p }),
        ...(g && { refreshToken: g }),
        ...(_ !== void 0 && { expiresIn: _ }),
        ...(y && { grantedScopes: y.split(/\s+/).filter(Boolean) }),
      };
    }
  }
  let d = F().safeParse(s),
    l = d.success ? d.data.error : "unknown";
  t(`${T} token endpoint answered ${r} (${l})`, { level: "warn" });
  let c = i && r >= 400 && r < 500 && r !== 408 && r !== 429;
  if (c && l === "invalid_grant")
    throw new Iee("invalid_grant", "Your sign-in to your organization's gateway has ended.");
  if (c && r !== 407 && !G.has(l))
    throw new Iee(
      "renewal_refused",
      "The request to renew your sign-in to your organization's gateway was refused.",
    );
  throw new Iee(
    "token_refused",
    "Claude Code could not get a token from your organization's identity provider after you signed in. You can try again or ask your administrator.",
  );
}
function m(e) {
  if (!URL.canParse(e) || new URL(e).protocol !== "https:")
    throw new Iee(
      "endpoint_not_https",
      "Your organization's identity provider does not use an https address. Ask your administrator.",
    );
}
function w(e) {
  if (zx(e))
    throw new Iee(
      "endpoint_on_anthropic_host",
      "Your organization's sign-in settings name an Anthropic address as the identity provider. Ask your administrator.",
    );
}
function x(e) {
  return Sd(e) ? `${e.code ?? "error"} ${e.response?.status ?? ""}`.trim() : "error";
}
function B(e, n, i) {
  return new Promise((r, s) => {
    e.once("error", (d) => {
      s(
        d.code === "EADDRINUSE"
          ? new Iee(
              "port_busy",
              `Another program is using port ${i}, and the gateway sign-in needs this port. Close that program. Then try again.`,
            )
          : new Iee(
              "listener",
              `Claude Code could not listen on ${n}${i === 0 ? "" : `:${i}`} to receive the sign-in. You can try again or ask your administrator.`,
            ),
      );
    }),
      e.listen(i, n, () => {
        let d = e.address();
        r(d !== null && typeof d === "object" ? d.port : i);
      });
  });
}
function j(e) {
  e.emit("gateway-idp-end", new Iee("timed_out", "The sign-in took too long. Try again."));
}
function M(e, n, i, r) {
  let s = setTimeout(j, L, e);
  return new Promise((d, l) => {
    e.once("gateway-idp-end", (c) => {
      if ((clearTimeout(s), e.close(), typeof c === "string")) d(c);
      else l(c);
    }),
      e.once("error", () =>
        e.emit(
          "gateway-idp-end",
          new Iee(
            "listener",
            "Claude Code can no longer receive the sign-in on this computer. Try again.",
          ),
        ),
      ),
      e.once("gateway-idp-cancel", () =>
        e.emit("gateway-idp-end", new Iee("cancelled", "The sign-in was cancelled.")),
      ),
      e.on("request", (c, a) => {
        if (c.headers.host !== n || !URL.canParse(c.url ?? "/", `http://${n}`)) {
          a.writeHead(400, { Connection: "close" }).end();
          return;
        }
        let p = new URL(c.url ?? "/", `http://${n}`);
        if (p.pathname !== I) {
          a.writeHead(404, { Connection: "close" }).end();
          return;
        }
        if (p.searchParams.get("state") !== i) {
          a.writeHead(400, { Connection: "close" }).end();
          return;
        }
        let [g, ...h] = p.searchParams.getAll("iss"),
          y =
            h.length > 0 ||
            (g === void 0
              ? r.sendsIssuer === !0 && !p.searchParams.has("error")
              : zx(g) ||
                (r.issuer !== void 0 && g.replace(/\/+$/, "") !== r.issuer.replace(/\/+$/, ""))),
          _ = p.searchParams.get("code"),
          k = y || p.searchParams.has("error") || !_;
        a.writeHead(k ? 400 : 200, { "Content-Type": "text/html", Connection: "close" }),
          a.end(
            $1e(
              k
                ? {
                    ok: !1,
                    heading: "Sign-in not finished",
                    message: "Close this tab. Then try again from Claude Code.",
                  }
                : {
                    ok: !0,
                    heading: "Return to Claude Code",
                    message: "Close this tab. Claude Code finishes the sign-in.",
                  },
            ),
          ),
          e.emit(
            "gateway-idp-end",
            y
              ? new Iee(
                  "wrong_issuer",
                  "The answer in your browser did not come from your organization's identity provider, so Claude Code stopped the sign-in. Tell your administrator.",
                )
              : k
                ? new Iee(
                    "denied",
                    "Your organization's identity provider stopped the sign-in in your browser. You can try again or ask your administrator.",
                  )
                : _,
          );
      });
  });
}
export { aKn, lKn, vDd, Iee, yFi, fzd, _Fi, pzd };
