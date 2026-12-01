// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { yCt, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { $S } from "/$bunfs/root/chunk-km97xqf9.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { drn } from "/$bunfs/root/chunk-tgngjq0q.js";
import { m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { nye, YA, $b, PUt, y7 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { Rat, LQ } from "/$bunfs/root/chunk-fbe3yq1a.js";
import { R9e, Okt } from "/$bunfs/root/chunk-10rnh9g8.js";
async function zmt(n) {
  try {
    return (await Vo().readAsync(n))?.designOauth ?? null;
  } catch (o) {
    return (t(`Failed to read design OAuth tokens: ${d(o)}`, { level: "error" }), null);
  }
}
async function Pbr(n, o) {
  try {
    let c = !1,
      r = await Vo().mutate((e) => {
        if (o?.onlyIf && !o.onlyIf(e.designOauth)) return ((c = !0), e);
        return { ...e, designOauth: n };
      });
    return c ? { ...r, raced: !0 } : r;
  } catch (c) {
    return (
      t(`Failed to save design OAuth tokens: ${d(c)}`, { level: "error" }),
      { success: !1, warning: "Failed to save design OAuth tokens" }
    );
  }
}
async function T(n) {
  try {
    await Vo().mutate((o) => {
      if (!o.designOauth) return o;
      if (!n(o.designOauth)) return o;
      let c = { ...o };
      return (delete c.designOauth, c);
    });
  } catch (o) {
    t(`Failed to clear design OAuth tokens: ${d(o)}`, { level: "error" });
  }
}
var A = ".design_oauth_refresh.lock";
async function p() {
  let n = Vo();
  return (n.invalidateCache?.(), (await n.readAsync())?.designOauth ?? null);
}
async function GFi(n) {
  if ($S()) return { ok: !1, reason: "needs_design_login" };
  let o = await zmt(n);
  if (!o?.accessToken) return { ok: !1, reason: "needs_design_login" };
  if (!$b(o.expiresAt)) return { ok: !0, accessToken: o.accessToken };
  if (K())
    return (
      m("oauth_token_refresh", "design_oauth_refresh_diskless"),
      { ok: !1, reason: "needs_design_login" }
    );
  try {
    return await Okt(A, async (c) => {
      let r = await p();
      if (!r?.accessToken) return { ok: !1, reason: "needs_design_login" };
      if (!$b(r.expiresAt)) return { ok: !0, accessToken: r.accessToken };
      if (!r.refreshToken) {
        let e = r.refreshToken;
        return (await T((l) => l.refreshToken === e), { ok: !1, reason: "needs_design_login" });
      }
      if (!Array.isArray(r.scopes) || r.scopes.length === 0) {
        let e = r.refreshToken;
        return (await T((l) => l.refreshToken === e), { ok: !1, reason: "needs_design_login" });
      }
      if (c.isCompromised())
        return (
          a("oauth_token_refresh", "design_oauth_refresh_lock_compromised"),
          {
            ok: !1,
            reason: "design_refresh_failed",
            detail: "another process is refreshing the design token",
          }
        );
      try {
        let e = await nye(r.refreshToken, {
          clientId: r.clientId,
          scopes: r.scopes,
          skipProfileFetch: !0,
        });
        if (!e.refreshToken || !e.expiresAt) {
          if (e.refreshToken && e.refreshToken !== r.refreshToken)
            await YA(e.refreshToken, r.clientId);
          return {
            ok: !1,
            reason: "design_refresh_failed",
            detail: "refresh response missing refresh_token or expiry",
          };
        }
        if (!yCt.every((u) => e.scopes.includes(u))) {
          await YA(e.refreshToken, r.clientId);
          let u = r.refreshToken;
          return (
            await T((f) => f.refreshToken === u),
            {
              ok: !1,
              reason: "needs_design_login",
              detail: "refresh response missing design scopes",
            }
          );
        }
        let l = r.refreshToken,
          h = await Pbr(
            {
              accessToken: e.accessToken,
              refreshToken: e.refreshToken,
              expiresAt: e.expiresAt,
              scopes: e.scopes.filter((u) => yCt.some((f) => f === u)),
              clientId: r.clientId,
            },
            { onlyIf: (u) => u?.refreshToken === l },
          );
        if (h.raced) {
          await YA(e.refreshToken, r.clientId);
          let u = await p();
          return u?.accessToken && !$b(u.expiresAt)
            ? { ok: !0, accessToken: u.accessToken }
            : { ok: !1, reason: "needs_design_login" };
        }
        if (!h.success)
          t("Design OAuth refresh succeeded but persist failed; continuing with in-memory token.", {
            level: "error",
          });
        return { ok: !0, accessToken: e.accessToken };
      } catch (e) {
        if (c.isCompromised()) {
          let l = await p();
          if (l?.accessToken && !$b(l.expiresAt)) return { ok: !0, accessToken: l.accessToken };
          if (!y7(e)) a("oauth_token_refresh", "design_oauth_refresh_lock_compromised");
          return {
            ok: !1,
            reason: "design_refresh_failed",
            detail: "another process is refreshing the design token",
          };
        }
        if (PUt(e)) return { ok: !1, reason: "account_on_hold" };
        if (y7(e)) {
          let l = r.refreshToken;
          return (
            await T((h) => h.refreshToken === l),
            { ok: !1, reason: "needs_design_login", detail: "design authorization expired" }
          );
        }
        return { ok: !1, reason: "design_refresh_failed", detail: d(e) };
      }
    });
  } catch (c) {
    if (c instanceof R9e) a("oauth_token_refresh", "design_oauth_refresh_lock_contention");
    else i(c), m("oauth_token_refresh", "design_oauth_refresh_lock_error");
    return { ok: !1, reason: "design_refresh_failed", detail: d(c) };
  }
}
function Obr() {
  return s.CLAUDE_CODE_DESIGN_OAUTH_CLIENT_ID ?? mn().DESIGN_CLIENT_ID;
}
function COt() {
  return !Obr().startsWith("00000000-");
}
async function uTs(n, o) {
  let c = yCt.filter((r) => !n.scopes.includes(r));
  if (c.length > 0) {
    if (n.refreshToken) await YA(n.refreshToken, o);
    return {
      ok: !1,
      message: `The authorization server did not grant the design scopes (missing: ${c.join(", ")}) \u2014 the Claude Design app registration may be incomplete or out of date.`,
    };
  }
  if (!n.refreshToken || !n.expiresAt) {
    if (n.refreshToken) await YA(n.refreshToken, o);
    return {
      ok: !1,
      message:
        "The token response was missing a refresh token or expiry \u2014 cannot store a usable design credential.",
    };
  }
  return {
    ok: !0,
    slot: {
      accessToken: n.accessToken,
      refreshToken: n.refreshToken,
      expiresAt: n.expiresAt,
      scopes: n.scopes.filter((r) => yCt.some((e) => e === r)),
      clientId: o,
    },
  };
}
function RCo() {
  return s.isSSH() || s.CLAUDE_CODE_REMOTE === !0 || jn();
}
var w = 300000;
async function Ibr(n, o) {
  if (n?.aborted)
    return { ok: !1, reason: "interrupted", message: "Design login was interrupted." };
  if (!COt())
    return {
      ok: !1,
      reason: "unconfigured",
      message:
        "The Claude Design OAuth client is not configured in this build. Set CLAUDE_CODE_DESIGN_OAUTH_CLIENT_ID to the registered client id, or update to a build with the registered client.",
    };
  if (RCo() && !o?.onManualCode)
    return {
      ok: !1,
      reason: "remote",
      message:
        "This session is remote, so the browser can't reach the local sign-in listener. Run /design-login instead \u2014 it supports pasting the authorization code manually.",
    };
  let c = Obr(),
    r = new LQ(),
    e = !1,
    l = !1,
    h;
  try {
    let u = o?.onAuthUrl;
    o?.onManualCode?.((k, _) => r.handleManualAuthCodeInput({ authorizationCode: k, state: _ }));
    let f = r.startOAuthFlow(
      u
        ? async (k, _) => {
            u(_ ?? k, k);
          }
        : async () => {},
      {
        loginWithClaudeAi: !0,
        oauthClient: { clientId: c, scopes: yCt },
        skipProfileFetch: !0,
        successRedirectUrl: mn().CLAUDEAI_SUCCESS_URL,
        ...(u && { skipBrowserOpen: !0 }),
      },
    );
    f.then((k) => {
      if (l && k.refreshToken) YA(k.refreshToken, c);
    }).catch(() => {});
    let O = await Promise.race([
        f,
        new Promise((k, _) => {
          (h = setTimeout(() => {
            (e = !0), (l = !0), _(Error("design login timed out"));
          }, w)),
            n?.addEventListener(
              "abort",
              () => {
                (l = !0), _(Error("design login interrupted"));
              },
              { once: !0 },
            );
        }),
      ]),
      g = await uTs(O, c);
    if (!g.ok) return { ok: !1, reason: "invalid", message: g.message };
    if (n?.aborted)
      return (
        await YA(g.slot.refreshToken, g.slot.clientId),
        { ok: !1, reason: "interrupted", message: "Design login was interrupted." }
      );
    if (!(await Pbr(g.slot)).success)
      return (
        await YA(g.slot.refreshToken, g.slot.clientId),
        {
          ok: !1,
          reason: "save_failed",
          message:
            "Could not save the design credential to secure storage. Retry, or run /design-login.",
        }
      );
    return { ok: !0, accessToken: g.slot.accessToken };
  } catch (u) {
    if (((l = !0), n?.aborted))
      return { ok: !1, reason: "interrupted", message: "Design login was interrupted." };
    if (e)
      return {
        ok: !1,
        reason: "timed_out",
        message:
          "The browser authorization timed out after 5 minutes. Retry, or run /design-login for the manual flow.",
      };
    if (u instanceof Rat) return { ok: !1, reason: "code_refused", message: u.message };
    let f = drn(u, "This Claude Design account");
    if (f) return { ok: !1, reason: "account_on_hold", message: f };
    return {
      ok: !1,
      reason: "failed",
      cause: d(u),
      message: `The browser authorization failed (${d(u)}). Run /design-login to retry with the manual flow.`,
    };
  } finally {
    if (h !== void 0) clearTimeout(h);
    r.cleanup();
  }
}
export { zmt, Pbr, GFi, Obr, COt, uTs, RCo, Ibr };
