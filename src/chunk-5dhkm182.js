// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne, GS, ul } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Re, so, qt } from "/$bunfs/root/chunk-262h6c8g.js";
import { d, b, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { OWt, sX } from "/$bunfs/root/chunk-km97xqf9.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { _0n, brn } from "/$bunfs/root/chunk-nygg6d2r.js";
import { hZ, jkd, yrn, _rn, Udo, nXe, h0n, aEe, Wkd } from "/$bunfs/root/chunk-nkhw0hes.js";
import { qOe, VLa, Noi, $oi, Xwd, qLa, Jwd } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { n2e } from "/$bunfs/root/chunk-yhn4vepf.js";
import { _ar } from "/$bunfs/root/chunk-h3rkamvv.js";
import { Br } from "/$bunfs/root/chunk-yq9ppy7d.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { De, it } from "/$bunfs/root/chunk-grpz3ary.js";
var O = "urn:ietf:params:oauth:grant-type:device_code",
  z = "claude_code",
  U = new Set([
    "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
    "UNABLE_TO_GET_ISSUER_CERT",
    "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
    "DEPTH_ZERO_SELF_SIGNED_CERT",
    "SELF_SIGNED_CERT_IN_CHAIN",
    "CERT_UNTRUSTED",
  ]),
  v = 254,
  k = "Sign-in timed out while waiting for you to continue. Try again.",
  Cyo =
    "Gateway login is required by your organization's policy, but no gateway URL is configured. Contact your IT administrator.",
  Ryo =
    "You haven't connected to this gateway before. Once trusted, it can push settings to this machine that execute commands and change your environment. Only continue if this is your organization's gateway.",
  xyo =
    "The TLS certificate for this gateway has changed since you last connected. Only continue if your administrator has confirmed a certificate rotation.",
  Pyo = "Certificate fingerprint (SHA-256):",
  Oyo = "Yes, trust this gateway",
  Iyo =
    "A browser window should have opened. After signing in with your identity provider, confirm this code on the verification page:",
  Myo = "Browser didn't open? Visit:",
  Dyo =
    "Continue only if this is your account; that organization's settings will then apply to this machine. Otherwise go back: nothing is saved, and you can sign in again.",
  Lyo = "Yes, continue",
  R =
    "The gateway's TLS certificate changed during sign-in: it no longer matches the one you trusted. Aborting without storing credentials; start the sign-in again to review the new certificate.";
function _(e) {
  let { kind: n, status: i, message: r } = oa(e);
  if ((t(`[gateway-login] ${r}`), r.includes(_rn)))
    return "Claude Code's credentials file (where a gateway's TLS pin is kept) is a symlink, which it does not follow. Replace the link with the file itself and try again.";
  if (r.includes(Udo))
    return "Claude Code's credentials file (where a gateway's TLS pin is kept) could not be read. Try again; if it keeps failing, check the file.";
  if (h0n(e) !== void 0) return R;
  if (i !== void 0)
    return `The gateway answered HTTP ${i}.${i >= 500 ? " Wait a few minutes and try again." : ""}`;
  if (n === "network" || n === "timeout")
    return "Couldn't connect to the gateway. Check that you're on your organization's network, then try again.";
  return r;
}
function y(e) {
  let n = it(it(e, "response"), "data");
  if (!De(n)) return;
  let i = n.error_description;
  if (typeof i !== "string") return;
  return ne(GS(i), 300).trim() || void 0;
}
function D(e) {
  let n = b(e) ?? b(it(e, "cause")),
    i = d(e);
  if (_0n(n, i)) return `Could not verify the gateway's TLS certificate. ${brn()}`;
  if (
    !(
      (n !== void 0 && U.has(n)) ||
      /self[- ]?signed certificate|unable to (verify the first|get (local )?issuer) certificate|certificate not trusted/i.test(
        i,
      )
    )
  )
    return null;
  return (
    "Could not verify the gateway's TLS certificate. If your gateway uses a private CA or self-signed certificate: Claude Code reads your OS trust " +
    "store by default on the native binary and Node \u226522.15, so if the CA is " +
    "already installed there, upgrade to a current runtime. Otherwise set " +
    "NODE_EXTRA_CA_CERTS to the CA certificate PEM file before starting \u2014 " +
    "e.g. `export NODE_EXTRA_CA_CERTS=/path/to/ca.pem` \u2014 or add it under " +
    "`env.NODE_EXTRA_CA_CERTS` in your user settings (~/.claude/settings.json)."
  );
}
var L = f(() =>
  qt({
    device_authorization_endpoint: Re().optional(),
    token_endpoint: Re().optional(),
    revocation_endpoint: Re()
      .nullish()
      .catch(void 0),
  }),
);
function T(e, n, i) {
  let r = Noi(e, n);
  if (r) return r;
  if (n)
    t(`[gateway-login] ignoring advertised endpoint ${n} (not same-origin with ${e}); using ${i}`);
  return `${e}${i}`;
}
var x = f(() =>
    qt({
      device_code: Re(),
      user_code: Re(),
      verification_uri: Re(),
      verification_uri_complete: Re().optional(),
      expires_in: so(),
      interval: so().optional(),
      login_notice: Re()
        .optional()
        .catch(void 0),
    }),
  ),
  m =
    "Your organization's settings no longer offer this gateway's sign-in. Run /status for details.";
function S(e, n) {
  return e !== void 0 && (OWt(e) === null || (n && sX()));
}
class WBn {
  credentials;
  openPage;
  store = Br({ state: "url_input" });
  status = this.store;
  generation = 0;
  vouchedAtLogin = !1;
  organizationUuid;
  slot = qOe;
  revoking = Promise.resolve();
  constructor(e, n) {
    this.credentials = e;
    this.openPage = n;
  }
  moveTo(e) {
    this.store.setState(() => e);
  }
  restart() {
    let { state: e } = this.store.getState();
    if (e === "saving" || e === "done" || e === "cancelled") return;
    (this.generation += 1), this.moveTo({ state: "url_input" });
  }
  cancel() {
    if (this.store.getState().state === "done") return;
    (this.generation += 1), this.moveTo({ state: "cancelled" });
  }
  trust() {
    let e = this.store.getState();
    if (e.state !== "trust_prompt") return;
    let n = this.generation;
    Wkd(e.hostname, e.fingerprint, this.credentials)
      .then(() => {
        if (n !== this.generation) return;
        return this.startDeviceAuth(e.url, e.endpoints, e.fingerprint, e.allowlistEntry);
      })
      .catch((i) => {
        if (n !== this.generation) return;
        this.moveTo({ state: "error", message: d(i) });
      });
  }
  confirmAccount() {
    let e = this.store.getState();
    if (e.state !== "confirm_account") return;
    if (e.auth.expiresAt <= Date.now() && !e.auth.idpRefreshToken) {
      this.moveTo({ state: "error", message: k });
      return;
    }
    this.completeLogin(e.auth, e.allowlistEntry, this.generation);
  }
  async connect(e) {
    if (this.store.getState().state !== "url_input") return;
    let n = ++this.generation;
    if (e.namedBy === "organization" && S(e.organizationUuid, e.keepsOrganizationSettings === !0)) {
      this.moveTo({ state: "error", message: m });
      return;
    }
    this.moveTo({ state: "connecting" });
    try {
      let i = hZ(e.url);
      if (((this.slot = qOe), e.keepsOrganizationSettings)) {
        let A = import.meta.require("/$bunfs/root/chunk-qdfgnf15.js");
        this.slot = A.HYBRID_GATEWAY_AUTH_SLOT;
      }
      let r = this.slot === qOe ? await jkd(i, e.internalNetworks, e.namedBy) : void 0;
      if (n !== this.generation) return;
      (this.vouchedAtLogin = r?.basis === "vouched"),
        (this.organizationUuid = e.namedBy === "organization" ? e.organizationUuid : void 0);
      let o = r?.basis === "network" ? r.network : void 0,
        a = r?.basis === "allowlisted" ? r.entry : void 0,
        h = r?.basis === "allowlisted" ? r.judged : o ? await yrn(i, 1e4, o) : void 0;
      if (n !== this.generation) return;
      let g = await ec.get(`${i}/.well-known/oauth-authorization-server`, {
        headers: { "User-Agent": qi() },
        timeout: 1e4,
        ...(r?.basis === "allowlisted" && {
          httpsAgent: aEe(r.judged.fingerprint, i, !0),
          maxRedirects: 0,
        }),
        ...(r === void 0 && { maxRedirects: 0 }),
      });
      if (n !== this.generation) return;
      let s = L().safeParse(g.data),
        c = s.success ? s.data : void 0,
        u = Noi(i, c?.revocation_endpoint);
      if (c?.revocation_endpoint && !u)
        t(
          `[gateway-login] ignoring advertised revocation endpoint ${c.revocation_endpoint} (not same-origin with ${i}); sign-out will not revoke`,
        );
      let l = {
        deviceAuthorizationEndpoint: T(
          i,
          c?.device_authorization_endpoint,
          "/oauth/device_authorization",
        ),
        tokenEndpoint: T(i, c?.token_endpoint, "/oauth/token"),
        ...(u && { revocationEndpoint: u }),
      };
      if (r === void 0) {
        await this.startDeviceAuth(i, l, void 0, void 0);
        return;
      }
      let { hostname: p, fingerprint: w, localAddress: I, remoteAddress: N } = h ?? (await yrn(i));
      if (n !== this.generation) return;
      let E = await nXe(p, this.credentials);
      if (n !== this.generation) return;
      if (E === w) await this.startDeviceAuth(i, l, w, a);
      else
        this.moveTo({
          state: "trust_prompt",
          url: i,
          hostname: p,
          fingerprint: w,
          previouslyPinned: E,
          endpoints: l,
          allowlistEntry: a,
          ...(o && { route: `from ${I} to ${N}, both inside declared ${o}` }),
        });
    } catch (i) {
      if (n !== this.generation) return;
      let r = D(i);
      this.moveTo(
        r ? { state: "error", message: r, detail: d(i) } : { state: "error", message: _(i) },
      );
    }
  }
  async startDeviceAuth(e, n, i, r) {
    let o = ++this.generation;
    this.moveTo({ state: "connecting" });
    try {
      let a = aEe(i, n.deviceAuthorizationEndpoint),
        { data: h } = await ec.post(
          n.deviceAuthorizationEndpoint,
          new URLSearchParams({ surface: z }).toString(),
          {
            headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": qi() },
            timeout: 1e4,
            maxRedirects: 0,
            ...(a && { httpsAgent: a }),
          },
        );
      if (o !== this.generation) return;
      let g = x().safeParse(h);
      if (!g.success)
        throw Error("gateway device authorization endpoint returned malformed response");
      let s = g.data,
        c = s.verification_uri_complete ?? s.verification_uri;
      this.openPage(c),
        this.moveTo({
          state: "polling",
          url: e,
          userCode: s.user_code,
          verificationUri: s.verification_uri,
          browserUrl: c,
          loginNotice: s.login_notice ? Xt(s.login_notice, _ar) : void 0,
        }),
        await this.pollForToken(e, n, s.device_code, s.interval ?? 5, o, i, r);
    } catch (a) {
      if (o !== this.generation) return;
      if ($oi(a) === "slow_down") {
        this.moveTo({
          state: "error",
          message:
            "The gateway is limiting sign-in attempts right now. Wait a few minutes and try again.",
          detail: y(a),
        });
        return;
      }
      this.moveTo({ state: "error", message: _(a), detail: y(a) });
    }
  }
  async pollForToken(e, n, i, r, o, a, h) {
    let { tokenEndpoint: g } = n,
      s = Math.max(1, r);
    while (o === this.generation) {
      if ((await G(s * 1000), o !== this.generation)) return;
      try {
        let c = aEe(a, g),
          { data: u } = await ec.post(
            g,
            new URLSearchParams({ grant_type: O, device_code: i }).toString(),
            {
              headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": qi() },
              timeout: 1e4,
              maxRedirects: 0,
              ...(c && { httpsAgent: c }),
            },
          );
        if (o !== this.generation) return;
        let l = VLa().safeParse(u);
        if (!l.success) throw Error("gateway token endpoint returned malformed response");
        await this.finishLogin(e, n, l.data, o, h);
        return;
      } catch (c) {
        if (o !== this.generation) return;
        let u = $oi(c);
        if (u === "authorization_pending") continue;
        if (u === "slow_down") {
          s += 5;
          continue;
        }
        if (u === "expired_token") {
          this.moveTo({
            state: "error",
            message: "Sign-in timed out before the browser flow completed. Try again.",
          });
          return;
        }
        if (u === "access_denied") {
          this.moveTo({ state: "error", message: "Sign-in was denied in the browser." });
          return;
        }
        this.moveTo({ state: "error", message: _(c), detail: y(c) });
        return;
      }
    }
  }
  async finishLogin(e, n, i, r, o) {
    let a = i.email ?? "",
      h = ne(a, 16 * v),
      g = ul(h),
      s = h.length < a.length || g.length > v ? `${ne(g, v)}\u2026` : g,
      c = {
        url: e,
        jwt: i.access_token,
        expiresAt: Date.now() + i.expires_in * 1000,
        tokenEndpoint: n.tokenEndpoint,
        ...(n.revocationEndpoint && { revocationEndpoint: n.revocationEndpoint }),
        ...(i.refresh_token && { idpRefreshToken: i.refresh_token }),
        ...(s && { email: s }),
        vouchedAtLogin: this.vouchedAtLogin,
        ...(this.organizationUuid !== void 0 && { organizationUuid: this.organizationUuid }),
      };
    if (this.slot === qOe) {
      let { hostname: u, fingerprint: l } = await yrn(e);
      if (r !== this.generation) return;
      let p = await nXe(u, this.credentials);
      if (r !== this.generation) return;
      if (p !== l) {
        this.moveTo({ state: "error", message: R });
        return;
      }
    }
    if (s) {
      this.moveTo({ state: "confirm_account", auth: c, allowlistEntry: o, email: s });
      return;
    }
    await this.completeLogin(c, o, r);
  }
  isWithdrawn() {
    return S(this.organizationUuid, this.slot !== qOe);
  }
  async completeLogin(e, n, i) {
    if (this.isWithdrawn()) {
      (this.revoking = qLa(
        e,
        this.slot.held(),
        this.credentials,
        { outcome: "untouched", message: m },
        this.slot === qOe,
      )),
        this.moveTo({ state: "error", message: m });
      return;
    }
    this.moveTo({ state: "saving", email: e.email });
    let r = this.slot.held(),
      o = await Jwd(e, this.credentials, n, this.slot),
      a = this.isWithdrawn();
    if (o.outcome !== "saved" || i !== this.generation || a) {
      if (
        (await Xwd(e, r, this.credentials, o, this.slot),
        (this.revoking = qLa(e, r, this.credentials, o, this.slot === qOe)),
        o.outcome !== "saved" && i === this.generation)
      )
        t(`[gateway-login] secureStorage write failed: ${o.message}`, { level: "error" }),
          this.moveTo({ state: "error", message: o.message });
      else if (a && i === this.generation) this.moveTo({ state: "error", message: m });
      return;
    }
    n2e({ action: "login", success: !0, authMethod: "oauth" }),
      this.moveTo({ state: "done", email: e.email });
  }
}
export { Cyo, Ryo, xyo, Pyo, Oyo, Iyo, Myo, Dyo, Lyo, WBn };
