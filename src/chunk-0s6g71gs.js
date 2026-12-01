// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ye, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { eqe, Vpo, F2a, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { $S } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { Ya } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { FR } from "/$bunfs/root/chunk-91sf71kv.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { ckd, Uo } from "/$bunfs/root/chunk-we8hdwty.js";
import { nye, YA, $b, PUt, X8r, y7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Cdo, GQr, KL } from "/$bunfs/root/chunk-tgngjq0q.js";
import { x4, pFe } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { iFe } from "/$bunfs/root/chunk-2ennbej7.js";
import { LQ } from "/$bunfs/root/chunk-fbe3yq1a.js";
import { R9e, Okt } from "/$bunfs/root/chunk-10rnh9g8.js";
import { kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { Gt } from "/$bunfs/root/chunk-wk2fs3n6.js";
var P = ".cloud_sessions_oauth_refresh.lock",
  U = 300000;
async function F(e) {
  try {
    return (await Vo().readAsync(e))?.cloudSessionsOauth ?? null;
  } catch (r) {
    return (
      t(`Failed to read the cloud-sessions OAuth tokens: ${d(r)}`, { level: "error" }), "unreadable"
    );
  }
}
function R(e) {
  try {
    let r = Vo().read()?.cloudSessionsOauth;
    return r !== void 0 && r.organizationUuid === e && Boolean(r.accessToken);
  } catch (r) {
    return (t(`Failed to read the cloud-sessions OAuth tokens: ${d(r)}`, { level: "error" }), !1);
  }
}
function H() {
  try {
    let e = Vo().read()?.cloudSessionsOauth;
    return e?.standalone === !0 && Boolean(e.accessToken)
      ? {
          organizationUuid: e.organizationUuid,
          organizationName: e.organizationName,
          accountEmail: e.accountEmail,
        }
      : void 0;
  } catch (e) {
    t(`Failed to read the cloud-sessions OAuth tokens: ${d(e)}`, { level: "error" });
    return;
  }
}
function M() {
  try {
    return Vo().read()?.cloudSessionsSignInEnded === !0;
  } catch {
    return !1;
  }
}
async function x(e, r) {
  try {
    let l = !1,
      g = await Vo().mutate((u) => {
        if (r?.onlyIf && !r.onlyIf(u.cloudSessionsOauth)) return ((l = !0), u);
        let o = { ...u, cloudSessionsOauth: e };
        return (delete o.cloudSessionsSignInEnded, o);
      });
    return l ? { ...g, raced: !0 } : g;
  } catch (l) {
    return (
      t(`Failed to save the cloud-sessions OAuth tokens: ${d(l)}`, { level: "error" }),
      { success: !1, warning: "Failed to save the cloud-sessions OAuth tokens" }
    );
  }
}
async function v(e) {
  try {
    await Vo().mutate((r) => {
      if (!r.cloudSessionsOauth || !e(r.cloudSessionsOauth)) return r;
      let l = { ...r };
      if ((delete l.cloudSessionsOauth, r.cloudSessionsOauth.standalone === !0))
        l.cloudSessionsSignInEnded = !0;
      return l;
    });
  } catch (r) {
    t(`Failed to clear the cloud-sessions OAuth tokens: ${d(r)}`, { level: "error" });
  }
}
async function y() {
  let e = Vo();
  return (e.invalidateCache?.(), (await e.readAsync())?.cloudSessionsOauth ?? null);
}
async function D({ organizationUuid: e, refusedAccessToken: r, credentials: l }) {
  if ($S()) return { ok: !1, reason: "needs_sign_in" };
  let g = await F(l);
  if (g === "unreadable")
    return { ok: !1, reason: "refresh_failed", detail: "the credential store could not be read" };
  if (!g?.accessToken || g.organizationUuid !== e) return { ok: !1, reason: "needs_sign_in" };
  if (!$b(g.expiresAt) && g.accessToken !== r) return { ok: !0, accessToken: g.accessToken };
  if (K())
    return (
      m("oauth_token_refresh", "cloud_sessions_oauth_refresh_diskless"),
      { ok: !1, reason: "needs_sign_in" }
    );
  try {
    return await Okt(P, async (u) => {
      let o = await y();
      if (!o?.accessToken || o.organizationUuid !== e) return { ok: !1, reason: "needs_sign_in" };
      if (!$b(o.expiresAt) && o.accessToken !== r) return { ok: !0, accessToken: o.accessToken };
      if (!o.refreshToken || !Array.isArray(o.scopes) || o.scopes.length === 0) {
        let n = o.refreshToken;
        return (await v((p) => p.refreshToken === n), { ok: !1, reason: "needs_sign_in" });
      }
      if (u.isCompromised())
        return (
          a("oauth_token_refresh", "cloud_sessions_oauth_refresh_lock_compromised"),
          {
            ok: !1,
            reason: "refresh_failed",
            detail: "another Claude Code process is renewing it right now",
          }
        );
      let f = o.refreshToken;
      try {
        let n = await nye(f, { clientId: o.clientId, scopes: o.scopes, skipProfileFetch: !0 });
        if (!n.refreshToken || !n.expiresAt) {
          if (n.refreshToken && n.refreshToken !== f) await YA(n.refreshToken, o.clientId);
          return {
            ok: !1,
            reason: "refresh_failed",
            detail: "the server's reply had no refresh token or expiry",
          };
        }
        if (!n.scopes.includes(eqe) || (o.standalone === !0 && !F2a(n.scopes)))
          return (
            await YA(n.refreshToken, o.clientId),
            await v((h) => h.refreshToken === f),
            {
              ok: !1,
              reason: "needs_sign_in",
              detail: "refresh response missing the sessions scope",
            }
          );
        let p = await x(
          {
            accessToken: n.accessToken,
            refreshToken: n.refreshToken,
            expiresAt: n.expiresAt,
            scopes: n.scopes.filter((h) => Vpo.some((k) => k === h)),
            clientId: o.clientId,
            organizationUuid: o.organizationUuid,
            ...(o.standalone === !0 && {
              standalone: !0,
              accountEmail: o.accountEmail,
              organizationName: o.organizationName,
            }),
          },
          { onlyIf: (h) => h?.refreshToken === f },
        );
        if (p.raced) {
          await YA(n.refreshToken, o.clientId);
          let h = await y();
          return h?.accessToken && h.organizationUuid === e && !$b(h.expiresAt)
            ? { ok: !0, accessToken: h.accessToken }
            : { ok: !1, reason: "needs_sign_in" };
        }
        if (!p.success)
          t(
            "Cloud-sessions OAuth refresh succeeded but the new token could not be saved; using it for this session only.",
            { level: "error" },
          );
        return { ok: !0, accessToken: n.accessToken };
      } catch (n) {
        if (u.isCompromised()) {
          let p = await y();
          if (p?.accessToken && p.organizationUuid === e && !$b(p.expiresAt))
            return { ok: !0, accessToken: p.accessToken };
          if (!y7(n)) a("oauth_token_refresh", "cloud_sessions_oauth_refresh_lock_compromised");
          return {
            ok: !1,
            reason: "refresh_failed",
            detail: "another Claude Code process is renewing it right now",
          };
        }
        if (PUt(n)) return { ok: !1, reason: "refresh_failed", onHoldMessage: Cdo(X8r(n)) };
        if (y7(n))
          return (
            await v((p) => p.refreshToken === f),
            { ok: !1, reason: "needs_sign_in", detail: "cloud-sessions authorization expired" }
          );
        return (
          t(`Cloud-sessions OAuth refresh failed: ${d(n)}`, { level: "error" }),
          { ok: !1, reason: "refresh_failed", detail: "the renewal request failed" }
        );
      }
    });
  } catch (u) {
    if (u instanceof R9e) a("oauth_token_refresh", "cloud_sessions_oauth_refresh_lock_contention");
    else i(u), m("oauth_token_refresh", "cloud_sessions_oauth_refresh_lock_error");
    return { ok: !1, reason: "refresh_failed", detail: "the renewal could not run; wait a moment" };
  }
}
function Y() {
  return !ye() && s.CLAUDE_CODE_REMOTE !== !0;
}
var B = "Paste code here if prompted > ";
function G(e, { expectedState: r, onCode: l, onCancel: g }) {
  if (!e.input.isTTY || !e.output.isTTY) return;
  FR();
  let u = !1,
    o = !1,
    { createInterface: f } = Gt("readline"),
    n = f({ input: e.input, output: e.output, prompt: B });
  return (
    n.on("SIGINT", () => g()),
    n.on("close", () => {
      if (!u) g();
    }),
    n.on("line", (p) => {
      let h = p.trim();
      if (!h) {
        n.prompt();
        return;
      }
      let k = iFe(h);
      if ("problem" in k) {
        e.output.write(`${k.problem}
`),
          n.prompt();
        return;
      }
      if (r !== void 0 && k.state !== r) {
        e.output.write(`That code is not from this sign-in. Paste the code shown after opening the address above.
`),
          n.prompt();
        return;
      }
      (o = !0), l(k);
    }),
    n.prompt(),
    {
      close: () => {
        if (u) return;
        if (((u = !0), !o))
          e.output.write(`
`);
        n.close();
      },
    }
  );
}
async function V({
  organizationUuid: e,
  standalone: r,
  onBrowserOpening: l,
  terminal: g = { input: process.stdin, output: process.stdout },
}) {
  let u = mn().CLIENT_ID,
    o = r ? void 0 : KL()?.accountEmail,
    f = new LQ(),
    n = !1,
    p = !1,
    h = !1,
    k,
    A,
    w,
    I = !1,
    E = () => {},
    z = new Promise((T, C) => {
      E = C;
    });
  z.catch(() => {});
  try {
    let T = f.startOAuthFlow(
      async (S, N) => {
        l?.(S),
          (A = G(g, {
            expectedState: j(S),
            onCode: (L) => f.handleManualAuthCodeInput(L),
            onCancel: () => {
              if (I) return;
              (p = !0), (h = !0), E(Error("cloud-sessions sign-in cancelled"));
            },
          })),
          await kd(N ?? S);
      },
      {
        loginWithClaudeAi: r !== void 0,
        oauthClient: { clientId: u, scopes: Vpo },
        orgUUID: e,
        loginHint: o,
        skipBrowserOpen: !0,
        successRedirectUrl: mn().CLAUDEAI_SUCCESS_URL,
      },
    );
    T.then((S) => {
      if (h && S.refreshToken) YA(S.refreshToken, u);
    }).catch(() => {}),
      (k = setTimeout(() => {
        (n = !0), (h = !0), E(Error("cloud-sessions sign-in timed out"));
      }, U));
    let C = await Promise.race([T, z]);
    if (((I = !0), A?.close(), r)) return await r.store(C);
    let _ = await W(C, u, e, o);
    if (!_.ok) return (m("cloud_sessions_console_sign_in", _.reason), _);
    w = _.slot;
    let O = await y();
    if (O?.refreshToken && O.refreshToken !== _.slot.refreshToken)
      await YA(O.refreshToken, O.clientId);
    if (!(await x(_.slot)).success)
      return (
        await YA(_.slot.refreshToken, u),
        m("cloud_sessions_console_sign_in", "save_failed"),
        {
          ok: !1,
          reason: "save_failed",
          message: "Could not save the cloud-sessions credential to secure storage. Try again.",
        }
      );
    return (
      (w = void 0), c("cloud_sessions_console_sign_in"), { ok: !0, accessToken: _.slot.accessToken }
    );
  } catch (T) {
    if (((I = !0), (h = !0), w !== void 0)) await YA(w.refreshToken, w.clientId);
    if (n)
      return (
        m("cloud_sessions_console_sign_in", "timed_out"),
        {
          ok: !1,
          reason: "timed_out",
          message: "The browser sign-in for cloud sessions timed out after 5 minutes. Try again.",
        }
      );
    if (p)
      return (
        a("cloud_sessions_console_sign_in", "cancelled"),
        { ok: !1, reason: "cancelled", message: "The sign-in for cloud sessions was cancelled." }
      );
    return (
      t(`Cloud-sessions sign-in failed: ${d(T)}`, { level: "error" }),
      m("cloud_sessions_console_sign_in", "failed"),
      {
        ok: !1,
        reason: "failed",
        message: GQr(T) ?? "The browser sign-in for cloud sessions failed. Try again.",
      }
    );
  } finally {
    if (k !== void 0) clearTimeout(k);
    A?.close(), f.cleanup();
  }
}
function b(e) {
  return Ya(e).replace(/\s+/g, " ");
}
function j(e) {
  try {
    return new URL(e).searchParams.get("state") ?? void 0;
  } catch {
    return;
  }
}
async function W(e, r, l, g) {
  let u = async () => {
    if (e.refreshToken) await YA(e.refreshToken, r);
  };
  if (!e.scopes.includes(eqe))
    return (
      await u(),
      {
        ok: !1,
        reason: "scope_not_granted",
        message:
          "Your Console organization doesn't allow cloud sessions from Claude Code, so the sign-in didn't grant that permission. Cloud sessions stay unavailable with this sign-in.",
      }
    );
  let o = e.tokenAccount?.organizationUuid ?? e.profile?.organization.uuid;
  if (o === void 0)
    return (
      await u(),
      {
        ok: !1,
        reason: "invalid",
        message:
          "The sign-in didn't say which organization it was for, so it can't be used. Try again.",
      }
    );
  if (l !== void 0 && o.toLowerCase() !== l.toLowerCase())
    return (
      await u(),
      {
        ok: !1,
        reason: "other_organization",
        message:
          "The sign-in was for a different organization than your Console sign-in. Sign in again and choose the same organization.",
      }
    );
  if (l === void 0) {
    let f = q(e, o);
    if (f !== null) return (await u(), { ok: !1, ...f });
  }
  if (g !== void 0) {
    let f = (e.tokenAccount?.emailAddress || e.profile?.account.email)?.trim() || void 0;
    if (f === void 0)
      return (
        await u(),
        {
          ok: !1,
          reason: "invalid",
          message:
            "The sign-in didn't say which account it was for, so it can't be used. Try again.",
        }
      );
    if (f.trim().toLowerCase() !== g.trim().toLowerCase())
      return (
        await u(),
        {
          ok: !1,
          reason: "other_account",
          message: `The sign-in was for ${f}, but your Console sign-in is ${g}. Sign in again as ${g}.`,
        }
      );
  }
  if (!e.refreshToken || !e.expiresAt)
    return (
      await u(),
      {
        ok: !1,
        reason: "invalid",
        message:
          "The sign-in came back without a refresh token or an expiry, so it could not be stored. Try again.",
      }
    );
  return {
    ok: !0,
    slot: {
      accessToken: e.accessToken,
      refreshToken: e.refreshToken,
      expiresAt: e.expiresAt,
      scopes: e.scopes.filter((f) => Vpo.some((n) => n === f)),
      clientId: r,
      organizationUuid: l ?? o,
      ...(l === void 0 && {
        standalone: !0,
        accountEmail:
          b(e.tokenAccount?.emailAddress || e.profile?.account.email || "").trim() || void 0,
        organizationName: e.profile && b(e.profile.organization.name),
      }),
    },
  };
}
function q(e, r) {
  return { reason: "invalid", message: "This sign-in is not available here." };
}
function J() {
  if (!x4() || pFe()) return "unknown";
  return Uo("ldr") ? "ldr" : "not_ldr";
}
ckd({
  organizationLabel: J,
  hasStored: R,
  standaloneSignIn: H,
  standaloneSignInEnded: M,
  canSignInHere: Y,
  getValid: D,
  signIn: V,
});
