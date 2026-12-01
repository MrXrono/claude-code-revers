// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { wQs, M4, V8r, bQs, kRa, Sio, y7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ado, DEt, cri, Cdt, JOe } from "/$bunfs/root/chunk-tgngjq0q.js";
import { n2e } from "/$bunfs/root/chunk-yhn4vepf.js";
import { EYr, TYr, AYr } from "/$bunfs/root/chunk-evzf69j5.js";
import { kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { createServer as L } from "http";
var O = 200,
  E = "Sign-in was canceled or failed. You can close this window.";
class A {
  localServer;
  port = 0;
  promiseResolver = null;
  promiseRejecter = null;
  expectedState = null;
  pendingResponse = null;
  callbackPath;
  codeReceived = !1;
  constructor(e = "/callback") {
    (this.localServer = L()), (this.callbackPath = e);
  }
  async start(e) {
    return new Promise((r, o) => {
      this.localServer.once("error", (s) => {
        m("oauth_callback_listener", "oauth_callback_server_start_failed"),
          o(Error(`Failed to start OAuth callback server: ${s.message}`, { cause: s }));
      }),
        this.localServer.listen(e ?? 0, "127.0.0.1", () => {
          let s = this.localServer.address();
          (this.port = s.port), r(this.port);
        });
    });
  }
  getPort() {
    return this.port;
  }
  hasPendingResponse() {
    return this.pendingResponse !== null;
  }
  async waitForAuthorization(e, r) {
    return new Promise((o, s) => {
      (this.promiseResolver = o),
        (this.promiseRejecter = s),
        (this.expectedState = e),
        this.startLocalListener(r);
    });
  }
  handleSuccessRedirect(e, r) {
    if (!this.pendingResponse) return;
    if (r) {
      r(this.pendingResponse, e),
        (this.pendingResponse = null),
        l("tengu_oauth_automatic_redirect", { custom_handler: !0 });
      return;
    }
    let o = M4(e) ? mn().CLAUDEAI_SUCCESS_URL : mn().CONSOLE_SUCCESS_URL;
    this.pendingResponse.writeHead(302, { Location: o }),
      this.pendingResponse.end(),
      (this.pendingResponse = null),
      l("tengu_oauth_automatic_redirect", {});
  }
  handleErrorRedirect() {
    if (!this.pendingResponse) return;
    this.pendingResponse.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }),
      this.pendingResponse.end(E),
      (this.pendingResponse = null),
      l("tengu_oauth_automatic_redirect_error", {});
  }
  startLocalListener(e) {
    this.localServer.on("request", this.handleRedirect.bind(this)),
      this.localServer.on("error", this.handleError.bind(this)),
      e();
  }
  handleRedirect(e, r) {
    let o = new URL(e.url || "", `http://${e.headers.host || "localhost"}`);
    if (o.pathname !== this.callbackPath) {
      r.writeHead(404), r.end();
      return;
    }
    let s = o.searchParams.get("code") ?? void 0,
      n = o.searchParams.get("state") ?? void 0,
      u = o.searchParams.get("error") ?? void 0;
    if (!s && u && Ado()) {
      this.respondToErrorCallback({
        error: u,
        errorDescription: o.searchParams.get("error_description") ?? void 0,
        errorUri: o.searchParams.get("error_uri") ?? void 0,
        state: n,
        res: r,
      });
      return;
    }
    this.validateAndRespond(s, n, r);
  }
  validateAndRespond(e, r, o) {
    if (r === this.expectedState && this.answerIfCodeReceived(o)) return;
    if (!e) {
      m("oauth_callback_listener", "oauth_callback_no_code"),
        o.writeHead(400),
        o.end("Authorization code not found"),
        this.reject(Error("No authorization code received"));
      return;
    }
    if (this.rejectOnStateMismatch(r, o)) return;
    (this.codeReceived = !0),
      (this.pendingResponse = o),
      c("oauth_callback_listener"),
      this.resolve(e);
  }
  respondToErrorCallback({ error: e, errorDescription: r, errorUri: o, state: s, res: n }) {
    if (this.rejectOnStateMismatch(s, n)) return;
    if (this.answerIfCodeReceived(n)) return;
    let u = r === DEt;
    m(
      "oauth_callback_listener",
      u ? "oauth_callback_account_on_hold" : "oauth_callback_authorize_error",
    );
    let f = u ? Cdt(o) : void 0,
      g = f && cri(f),
      R = g
        ? `

Reference: ${g}`
        : "";
    n.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }),
      n.end(u ? `Your account is on hold. You can close this window.${R}` : E),
      this.reject(new JOe(k(e), r === void 0 ? void 0 : k(r), f));
  }
  answerIfCodeReceived(e) {
    if (!this.codeReceived) return !1;
    return (
      e.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }),
      e.end("Sign-in is already finishing. You can close this window."),
      !0
    );
  }
  rejectOnStateMismatch(e, r) {
    if (e === this.expectedState) return !1;
    return (
      m("oauth_callback_listener", "oauth_callback_state_mismatch"),
      r.writeHead(400),
      r.end("Invalid state parameter"),
      this.reject(Error("Invalid state parameter")),
      !0
    );
  }
  handleError(e) {
    m("oauth_callback_listener", "oauth_callback_server_error"), i(e), this.close(), this.reject(e);
  }
  resolve(e) {
    if (this.promiseResolver)
      this.promiseResolver(e), (this.promiseResolver = null), (this.promiseRejecter = null);
  }
  reject(e) {
    if (this.promiseRejecter)
      this.promiseRejecter(e), (this.promiseResolver = null), (this.promiseRejecter = null);
  }
  close() {
    if (this.pendingResponse) this.handleErrorRedirect();
    if (this.localServer) this.localServer.removeAllListeners(), this.localServer.close();
  }
  [Symbol.dispose]() {
    this.close();
  }
}
function k(e) {
  return ne(e.replace(/[\p{Cc}\p{Cf}\p{Cs}\u2028\u2029]/gu, ""), O);
}
class Rat extends Error {
  constructor() {
    super(
      "That code wasn't accepted. It may be incomplete, expired, already used, or from an earlier sign-in attempt. Sign in again to get a new code.",
    );
    this.name = "AuthCodeRefusedError";
  }
}
class vYr extends Error {
  constructor(e) {
    super("Couldn't start the local listener that receives the browser sign-in. Try again.", {
      cause: e,
    });
    this.name = "CallbackListenerUnavailableError";
  }
}
var g6o =
    "The browser can't return the sign-in to Claude Code automatically. After you sign in, paste the code shown.",
  sud = "Paste code here > ";
class LQ {
  codeVerifier;
  authCodeListener = null;
  manualAuthCodeResolver = null;
  authorizationCodeReceived = Br(!1);
  constructor() {
    this.codeVerifier = EYr();
  }
  async startOAuthFlow(e, r) {
    this.authorizationCodeReceived.setState(() => !1);
    let o = null;
    this.authCodeListener = new A();
    try {
      o = await this.authCodeListener.start();
    } catch (h) {
      (this.authCodeListener = null),
        t(`OAuth callback listener could not start: ${d(h)}`, { level: "error" });
      let p = h instanceof Error ? b(h.cause) : void 0;
      if (!r?.onCallbackListenerUnavailable || p === "EMFILE" || p === "ENFILE") throw new vYr(h);
      r.onCallbackListenerUnavailable();
    }
    let s = TYr(this.codeVerifier),
      n = AYr(),
      u = {
        codeChallenge: s,
        state: n,
        port: o ?? 0,
        loginWithClaudeAi: r?.loginWithClaudeAi,
        inferenceOnly: r?.inferenceOnly,
        orgUUID: r?.orgUUID,
        loginHint: r?.loginHint,
        loginMethod: r?.loginMethod,
        oauthClient: r?.oauthClient,
        alsoRequestScope: r?.settingsOnlyGrant?.scope,
        acceptsCloudSessionsOnlyGrant: r?.acceptsCloudSessionsOnlyGrant,
      },
      f = bQs({ ...u, isManual: !0 }),
      g = o === null ? void 0 : bQs({ ...u, isManual: !1 }),
      R = await this.waitForAuthorizationCode(n, async () => {
        if (g === void 0) await e(f);
        else if (r?.skipBrowserOpen) await e(f, g);
        else await e(f), await kd(g);
      }),
      v = this.authCodeListener?.hasPendingResponse() ?? !1;
    l("tengu_oauth_auth_code_received", { automatic: v });
    try {
      let h = await kRa(R, {
        state: n,
        codeVerifier: this.codeVerifier,
        port: u.port,
        useManualRedirect: !v,
        expiresIn: r?.expiresIn,
        clientId: r?.oauthClient?.clientId,
      });
      if (v) {
        let C = V8r(h.scope),
          _ = r?.settingsOnlyGrant,
          S = _ && C.includes(_.scope) && !M4(C) ? _.successRedirectUrl : r?.successRedirectUrl;
        if (S)
          this.authCodeListener?.handleSuccessRedirect(C, (w) => {
            w.writeHead(302, { Location: S }), w.end();
          });
        else this.authCodeListener?.handleSuccessRedirect(C);
      }
      let p = r?.skipProfileFetch ? null : await Sio(h.access_token);
      if (o === null) a("oauth_login", "callback_listener_unavailable");
      else c("oauth_login");
      return this.formatTokens(h, {
        subscriptionType: p?.subscriptionType ?? null,
        unconfirmedPlan: p?.originStamped !== !0,
        rateLimitTier: p?.rateLimitTier ?? null,
        profile: p?.rawProfile,
        clientId: r?.oauthClient?.clientId,
      });
    } catch (h) {
      let p = !v && y7(h);
      if ((m("oauth_login", p ? "oauth_pasted_code_refused" : "oauth_login_failed"), v))
        this.authCodeListener?.handleErrorRedirect();
      if (!r?.inferenceOnly && !r?.oauthClient)
        n2e({ action: "login", success: !1, authMethod: "oauth", error: h });
      throw p ? new Rat() : h;
    } finally {
      this.authCodeListener?.close();
    }
  }
  async waitForAuthorizationCode(e, r) {
    return new Promise((o, s) => {
      if (((this.manualAuthCodeResolver = o), !this.authCodeListener)) {
        r().catch((n) => {
          (this.manualAuthCodeResolver = null), s(n);
        });
        return;
      }
      this.authCodeListener
        .waitForAuthorization(e, r)
        .then((n) => {
          (this.manualAuthCodeResolver = null),
            this.authorizationCodeReceived.setState(() => !0),
            o(n);
        })
        .catch((n) => {
          (this.manualAuthCodeResolver = null), s(n);
        });
    });
  }
  handleManualAuthCodeInput(e) {
    if (this.manualAuthCodeResolver)
      this.authorizationCodeReceived.setState(() => !0),
        this.manualAuthCodeResolver(e.authorizationCode),
        (this.manualAuthCodeResolver = null),
        this.authCodeListener?.close();
  }
  formatTokens(
    e,
    { subscriptionType: r, unconfirmedPlan: o, rateLimitTier: s, profile: n, clientId: u },
  ) {
    return {
      accessToken: e.access_token,
      refreshToken: e.refresh_token,
      expiresAt: Date.now() + e.expires_in * 1000,
      refreshTokenExpiresAt: wQs(e.refresh_token_expires_in, !0),
      scopes: V8r(e.scope),
      subscriptionType: r,
      ...(r !== null && { subscriptionTypeSource: o ? "profile" : "sign_in" }),
      rateLimitTier: s,
      profile: n,
      clientId: u,
      tokenAccount: e.account
        ? {
            uuid: e.account.uuid,
            emailAddress: e.account.email_address,
            organizationUuid: e.organization?.uuid,
            organizationName: e.organization?.name,
            workspaceId: e.workspace?.id,
            workspaceName: e.workspace?.name,
          }
        : void 0,
    };
  }
  hasReceivedAuthorizationCode() {
    return this.authorizationCodeReceived.getSnapshot();
  }
  get codeReceived() {
    return this.authorizationCodeReceived;
  }
  cleanup() {
    this.authCodeListener?.close(), (this.manualAuthCodeResolver = null);
  }
}
export { Rat, vYr, g6o, sud, LQ };
