// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Kr, $ut, FGt, vU, i4a, Uut, JCt, K, SX, qut, zmo } from "/$bunfs/root/chunk-j1694q4f.js";
import { zS } from "/$bunfs/root/chunk-xjthbgqx.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Wp, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { PE, Ofe } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { gt, Gb, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { Rz, $Fa, Jn, ve, dXo, vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Lt, Wh } from "/$bunfs/root/chunk-km97xqf9.js";
import { Bp, US } from "/$bunfs/root/chunk-16659z4r.js";
import { wFn } from "/$bunfs/root/chunk-592bdwx6.js";
import { ZN, KB, wIa, bIa, kIa } from "/$bunfs/root/chunk-t4e3ct0t.js";
import {
  wve,
  nz,
  Y8r,
  mvt,
  d9r,
  WUt,
  Qc,
  ht,
  KUt,
  z_,
  bt,
  rw,
  J3,
  Mie,
  ja,
  ya,
  Pv,
  fo,
  Rt,
  Dp,
  j4,
  QI,
  k7r,
  aei,
  E7r,
  SPa,
  Lnn,
  bPa,
  T7r,
  Ve,
  _e,
  BPa,
  Pao,
  WPa,
  GPa,
  zPa,
  KPa,
  qPa,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { Re, so, la, Ic, ms, qt, Bb } from "/$bunfs/root/chunk-262h6c8g.js";
import { d9l, c9l, u9l, LQn } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { I7 } from "/$bunfs/root/chunk-mhm9rzvq.js";
import { vi } from "/$bunfs/root/chunk-zrbddt86.js";
import { p2r, PZl, OZl } from "/$bunfs/root/chunk-9p3r48qb.js";
import { kid } from "/$bunfs/root/chunk-6n9e6neq.js";
import { p9e, I7s } from "/$bunfs/root/chunk-nctk1ycw.js";
import { j7e, B9o, dKe } from "/$bunfs/root/chunk-z0yrs0gt.js";
import { _Jl, SJl, wJl, kJl } from "/$bunfs/root/chunk-c4k5fp14.js";
import { gAl, yAl } from "/$bunfs/root/chunk-kdps2zc2.js";
import { FWr } from "/$bunfs/root/chunk-zfrrc5rt.js";
import { EIn } from "/$bunfs/root/chunk-gvep5y8h.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { Qe } from "/$bunfs/root/chunk-n69ztfvn.js";
import { Do, IH } from "/$bunfs/root/chunk-h56r03bj.js";
import { qn } from "/$bunfs/root/chunk-c2tms4qc.js";
var ie = f(() => {
  let e = so().nonnegative().max(wFn);
  return qt({
    input_tokens: e,
    output_tokens: e,
    prompt_cache_write_tokens: e,
    prompt_cache_write_1h_tokens: e,
    prompt_cache_read_tokens: e,
  });
});
function se(e) {
  return {
    inputTokens: e.input_tokens,
    outputTokens: e.output_tokens,
    promptCacheWriteTokens: e.prompt_cache_write_tokens,
    promptCacheWrite1hTokens: e.prompt_cache_write_1h_tokens,
    promptCacheReadTokens: e.prompt_cache_read_tokens,
  };
}
var ZRs = f(() =>
  qt({
    client_data: Bb(Ic()).nullish(),
    additional_model_options: ms(
      qt({ model: Re(), name: Re(), description: Re(), disabled_reason: Re().nullish() }).transform(
        ({ model: e, name: o, description: n, disabled_reason: u }) => {
          let g = Rz(Do(e)),
            r = g ? rw(e) : null,
            h = n;
          if (g && r && u == null) {
            let p = n ? (n.startsWith(r) ? n : `${r} \xB7 ${n}`) : r,
              S = d9r(e);
            h = S && !Rt() && !p.includes("per Mtok") ? `${p} \xB7 ${S}` : p;
          }
          return {
            value: e,
            label: u != null ? `${o} (disabled)` : o,
            description: u ? (h ? `${h} \xB7 ${u}` : u) : h,
            ...(u != null && { disabled: !0 }),
          };
        },
      ),
    ).nullish(),
    additional_model_costs: Bb(
      qt({
        input_tokens: so(),
        output_tokens: so(),
        prompt_cache_write_tokens: so(),
        prompt_cache_write_1h_tokens: so().nullish(),
        prompt_cache_read_tokens: so(),
        web_search_requests: so().nullish(),
        long_prompt: ie()
          .extend({ above_prompt_tokens: so().int().positive().safe() })
          .nullish()
          .catch(void 0),
        fast: ie()
          .nullish()
          .catch(void 0),
      }).transform((e) => ({
        inputTokens: e.input_tokens,
        outputTokens: e.output_tokens,
        promptCacheWriteTokens: e.prompt_cache_write_tokens,
        ...(e.prompt_cache_write_1h_tokens != null && {
          promptCacheWrite1hTokens: e.prompt_cache_write_1h_tokens,
        }),
        promptCacheReadTokens: e.prompt_cache_read_tokens,
        ...(e.web_search_requests != null && { webSearchRequests: e.web_search_requests }),
        ...(e.long_prompt != null && {
          longPrompt: {
            abovePromptTokens: e.long_prompt.above_prompt_tokens,
            ...se(e.long_prompt),
          },
        }),
        ...(e.fast != null && { fast: se(e.fast) }),
      })),
    ).nullish(),
    model_access: ms(
      qt({ api_name: Re(), entitled: la(), max_effort_level: Re().nullish() }).transform(
        ({ api_name: e, entitled: o, max_effort_level: n }) => ({
          apiName: e,
          entitled: o,
          ...(n != null && { maxEffortLevel: n }),
        }),
      ),
    ).nullish(),
    org_model_default: qt({
      name: Re(),
      updated_at: Re(),
      data_source: Re(),
      override_user_selection: la(),
      default_effort_level: Re().nullish(),
      override_user_effort: la().nullish(),
    }).nullish(),
    oauth_account: qt({
      account_uuid: Re().nullish(),
      account_email: Re().nullish(),
      organization_uuid: Re().nullish(),
      organization_name: Re().nullish(),
      organization_type: Re().nullish(),
      organization_rate_limit_tier: Re().nullish(),
      user_rate_limit_tier: Re().nullish(),
      seat_tier: Re().nullish(),
    })
      .passthrough()
      .nullish(),
    auto_compact_windows: Bb(Re(), Ic()).nullish(),
    organization_type: Re()
      .nullish()
      .catch(void 0),
    organization_uuid: Re()
      .nullish()
      .catch(void 0),
    narrowed: la().nullish(),
    program_use_case_id: Re().nullish(),
    program_use_cases: Ic().optional(),
    program_use_case_choice: Ic().optional(),
    program_use_case_default_id: Re().nullish().catch(null),
    org_code_review_enabled: la().nullish().catch(null),
  }),
);
function m6t(e = ht()) {
  return {
    entrypoint: (Jn().fetchesClientData && US() ? SX() : void 0) ?? Bp(),
    model: Do(IH(e)),
    ccVersion: {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION,
    organizationUuid: _e().oauthAccount?.organizationUuid ?? null,
  };
}
function Ae(e, o) {
  if (e === o) return !0;
  let n = Do(e);
  if (n === Do(o)) return !0;
  let u = KUt({ permissionMode: "plan", setting: Qc(), mainLoopModel: o }).model;
  if (n === Do(u)) return !0;
  return [o, u].some((g) => {
    let r = kid(g);
    return r !== void 0 && n === Do(r);
  });
}
function ce(e) {
  let o = ht();
  return e === void 0 || Ae(e, o) ? o : e;
}
function Ce() {
  BPa((e) => {
    try {
      return E7r(m6t(ce(e)));
    } catch (o) {
      return (i(o), aei);
    }
  });
}
Ce();
function L() {
  return dXo();
}
function le(e, o) {
  try {
    return yAl(
      e,
      () => m6t(o).model,
      bt,
      () => FWr(nz()?.scope),
    );
  } catch (n) {
    return (i(n), e);
  }
}
function ue(e) {
  return e;
}
function ye() {
  zPa(
    (e, o) => {
      let n = le(e, o),
        u = n;
      try {
        u = PZl(n, o);
      } catch (g) {
        i(g);
      }
      return ue(u);
    },
    (e) => {
      try {
        return OZl(e) || gAl(e);
      } catch (o) {
        return (i(o), !0);
      }
    },
  ),
    KPa((e) => ue(le(null, e)));
}
function vPo() {
  try {
    WPa(() => {
      try {
        return L();
      } catch (e) {
        return (i(e), !0);
      }
    }),
      GPa(() => {
        try {
          return L();
        } catch (e) {
          return (i(e), !1);
        }
      }),
      ye(),
      qPa(() => {
        try {
          if (!L()) return null;
          let e = m6t();
          return { entrypoint: e.entrypoint ?? null, model: e.model, org: e.organizationUuid };
        } catch (e) {
          return (i(e), null);
        }
      }),
      bIa((e) =>
        yAr() ? Yet(e.storageV5, e.credentials, { keepRenderCaches: !0 }) : Promise.resolve(!1),
      );
  } catch (e) {
    i(e);
  }
}
function we(e) {
  return {
    params: { entrypoint: e.entrypoint, model: e.model },
    userAgent: `claude-code/${e.ccVersion}`,
  };
}
function N(e, o) {
  if (!e || !o) return e;
  if (o.account_uuid != null && o.account_uuid !== e.accountUuid) return e;
  let n = {
    organizationType: o.organization_type ?? null,
    organizationRateLimitTier: o.organization_rate_limit_tier ?? null,
    userRateLimitTier: o.user_rate_limit_tier ?? null,
    seatTier: o.seat_tier ?? null,
  };
  if (o.account_email != null) n.emailAddress = o.account_email;
  if (o.organization_uuid != null) n.organizationUuid = o.organization_uuid;
  if (o.organization_name != null) n.organizationName = o.organization_name;
  return { ...e, ...n };
}
function ze(e) {
  if (!e?.account_uuid) return;
  FGt({
    accountUuid: e.account_uuid,
    emailAddress: K() ? void 0 : (e.account_email ?? void 0),
    organizationUuid: e.organization_uuid ?? void 0,
    seatTier: e.seat_tier,
  });
}
function Se(e) {
  let o = e.oauth_account;
  return e.narrowed !== !0 && o?.account_uuid && o.organization_type
    ? Y8r.get(o.organization_type)
    : void 0;
}
function de(e) {
  let o = e.oauth_account,
    n =
      e.narrowed !== !0 && o?.account_uuid
        ? { type: o.organization_type, organization: o.organization_uuid }
        : { type: e.organization_type, organization: e.organization_uuid };
  return {
    plan: n.type === "claude_free" ? "free" : n.type ? Y8r.get(n.type) : void 0,
    organization: n.organization ?? void 0,
  };
}
function ke(e, o, n) {
  if (!n) {
    let r = p9e(),
      h = de(e);
    if ((I7s(o, h.plan, h.organization), p9e() !== r)) vi.notifyChange("policySettings");
  }
  if (o !== null && o !== j4()) return;
  let u = e.oauth_account,
    g = Se(e);
  i4a(
    o === null
      ? null
      : {
          bearerSha256: o,
          answeredAtMs: Date.now(),
          named:
            u?.organization_uuid && g !== void 0
              ? { organizationUuid: u.organization_uuid, subscriptionType: g }
              : null,
        },
  );
}
async function pe(e, o, n) {
  if (ve() === "gateway") {
    if (!s.CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY)
      return (
        t(
          "[Bootstrap] Skipped gateway /v1/models (CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY not set)",
        ),
        {
          response: { additional_model_options: [] },
          viaScopelessOAuth: !1,
          oauthBearerSha256: null,
          wasEndpointMovedAtSend: !1,
          viaOAuth: !1,
          fetchedFromAnthropic: !1,
        }
      );
    let _ = await Be(n);
    return (
      _ && {
        response: _,
        viaScopelessOAuth: !1,
        oauthBearerSha256: null,
        wasEndpointMovedAtSend: !1,
        viaOAuth: !1,
        fetchedFromAnthropic: !1,
      }
    );
  }
  if (gt()) return (t("[Bootstrap] Skipped: Nonessential traffic disabled"), null);
  if (ve() !== "firstParty") return (t("[Bootstrap] Skipped: 3P provider"), null);
  let { params: u, userAgent: g } = we(e),
    r = async (_, w) => {
      t("[Bootstrap] Fetching");
      let d = `${_}/api/claude_cli/bootstrap`,
        A = {
          headers: { "Content-Type": "application/json", "User-Agent": g, ...LQn(), ...w },
          params: u,
          timeout: 5000,
          ...(o !== void 0 && { httpsAgent: o }),
        },
        E = Wh()
          ? await KB(A.timeout, (v) =>
              On.get(d, { ...A, ...v, proxy: !1, maxRedirects: 0, adapter: "http" }),
            )
          : await On.get(d, A),
        R = ZRs().safeParse(E.data);
      if (!R.success)
        return (
          t(`[Bootstrap] Response failed validation: ${R.error.message}`),
          a("api_bootstrap_fetch", "parse_failed"),
          null
        );
      return (t("[Bootstrap] Fetch ok"), R.data);
    },
    h = Pv();
  if (!h && ja())
    try {
      let [_, w] = await Promise.all([dKe(), j7e()]),
        d = s.ANTHROPIC_BASE_URL || w?.baseURL;
      if (SJl() || wJl(d) || kJl())
        return (t("[Bootstrap] Skipped: this session would leave the sign-in it is held to"), null);
      if (_ !== null) {
        B9o("bootstrap", d);
        let A = await r(d || mn().BASE_API_URL, {
          ...w?.extraHeaders,
          Authorization: `Bearer ${await _.getToken()}`,
          "anthropic-beta": Wp,
        });
        return (
          A && {
            response: A,
            viaScopelessOAuth: !1,
            oauthBearerSha256: null,
            wasEndpointMovedAtSend: !1,
            viaOAuth: !1,
            fetchedFromAnthropic: !d || vc(d),
          }
        );
      }
    } catch (_) {
      return (
        t(
          `[Bootstrap] WIF fetch failed: ${On.isAxiosError(_) ? (_.response?.status ?? _.code) : _ instanceof Error ? _.constructor.name : "unknown"}`,
        ),
        a("api_bootstrap_fetch", "wif_unavailable"),
        null
      );
    }
  if (!h && _Jl())
    return (
      t(
        "[Bootstrap] Skipped: this session is held to a profile that gives no token, or is about to be",
      ),
      null
    );
  let p = wve(h);
  if (!fo()?.accessToken && !p)
    return (t("[Bootstrap] Skipped: no usable OAuth, WIF, or API key"), null);
  if (s.ANTHROPIC_UNIX_SOCKET)
    return (
      t("[Bootstrap] Skipped: unix-socket-proxied session"),
      a("api_bootstrap_fetch", "unix_socket_skip"),
      null
    );
  let y = !1,
    k = null,
    B = !1,
    b = !1;
  try {
    let _ = await QI(
      async () => {
        let w = fo()?.accessToken,
          d = Dp(),
          A;
        if (w && (d || !p))
          (y = !d && !p),
            (k = Qe(w)),
            (b = !0),
            (A = { Authorization: `Bearer ${w}`, "anthropic-beta": Wp });
        else if (p) (y = !1), (k = null), (b = !1), (A = { "x-api-key": p });
        else return (t("[Bootstrap] No auth available on retry, aborting"), null);
        return ((B = Wh() && EIn()), r(mn().BASE_API_URL, A));
      },
      { gateToSessionOAuthCredential: K(), credentials: n },
    );
    return (
      _ && {
        response: _,
        viaScopelessOAuth: y,
        oauthBearerSha256: k,
        wasEndpointMovedAtSend: B,
        viaOAuth: b,
        fetchedFromAnthropic: !B,
      }
    );
  } catch (_) {
    let w = On.isAxiosError(_) ? _.response?.status : void 0;
    if (y && w === 403)
      return (
        t("[Bootstrap] Skipped: 403 for OAuth token without profile scope"),
        a("api_bootstrap_fetch", "no_profile_scope_403"),
        null
      );
    throw (
      t(
        `[Bootstrap] Fetch failed: ${On.isAxiosError(_) ? (_.response?.status ?? _.code) : "unknown"}`,
      ),
      m("api_bootstrap_fetch", "request_failed"),
      p2r("s"),
      _
    );
  }
}
function yAr() {
  if (s.ANTHROPIC_UNIX_SOCKET) return !1;
  return Boolean(wve(Pv())) || (Boolean(fo()?.accessToken) && Dp());
}
async function qet(e, o) {
  await Yet(e, o);
}
async function Yet(e, o, { keepRenderCaches: n = !1, renderedClientData: u, httpsAgent: g } = {}) {
  vPo();
  try {
    let r = ve() === "firstParty";
    if (!r) J3(), Mie();
    let h = m6t(),
      p = vU(),
      S = Jn().providerCache,
      y = await pe(h, g, o);
    if ((p2r(y ? "f" : "s"), !y)) return !1;
    if (p !== vU())
      return (
        t("[Bootstrap] Discarding response fetched under a superseded credential"),
        a("api_bootstrap_fetch", "superseded_credential"),
        kIa({ storageV5: e, credentials: o }),
        !1
      );
    return (
      c(
        "api_bootstrap_fetch",
        Wh() ? { bearer_plan_named: de(y.response).plan !== void 0 } : void 0,
      ),
      await he(y, {
        inputs: h,
        writeClientDataSlot: r,
        providerCacheAtRequest: S,
        identityEpochAtRequest: p,
        storageV5: e,
        keepRenderCaches: n,
        renderedClientData: u,
      })
    );
  } catch (r) {
    return (fe(r), !1);
  } finally {
    k7r();
  }
}
async function tKd(e, o, n) {
  vPo();
  try {
    if (ve() !== "firstParty") return;
    let u = m6t(ce(e)),
      g = vU(),
      r = await pe(u, void 0, n);
    if ((p2r(r ? "f" : "s"), !r)) return;
    let h = !1;
    if (
      (await Ve((p) => {
        let S = r.response.oauth_account;
        if (g !== vU() && (!S?.account_uuid || S.account_uuid !== $ut()?.accountUuid))
          return ((h = !0), p);
        let y = N(p.oauthAccount, S)?.organizationUuid ?? null,
          k = E7r({ ...u, organizationUuid: y });
        if (T7r(p.clientDataCacheSlots, k)) return p;
        return {
          ...p,
          clientDataCacheSlots: bPa(p.clientDataCacheSlots, k, {
            data: r.response.client_data ?? null,
            at: Date.now(),
            entrypoint: u.entrypoint ?? null,
            model: u.model,
            org: y,
          }),
        };
      }, o),
      h)
    )
      a("api_bootstrap_fetch", "superseded_credential");
    else c("api_bootstrap_fetch");
  } catch (u) {
    fe(u);
  } finally {
    k7r();
  }
}
function fe(e) {
  if (zS(e)) t(`[Bootstrap] fetch failed: ${e}`, { level: "error" });
  else i(e);
}
async function he(
  {
    response: e,
    viaScopelessOAuth: o,
    viaOAuth: n,
    oauthBearerSha256: u,
    wasEndpointMovedAtSend: g,
    fetchedFromAnthropic: r,
  },
  {
    inputs: h,
    writeClientDataSlot: p,
    providerCacheAtRequest: S,
    identityEpochAtRequest: y,
    storageV5: k,
    keepRenderCaches: B = !1,
    renderedClientData: b,
    answeredAt: _,
    recordMixRecipe: w = !0,
  },
) {
  let d = _e(),
    A = e.narrowed ?? o,
    E = A && e.additional_model_options == null,
    R = A && e.additional_model_costs == null,
    v = A && e.model_access == null,
    H = A && e.org_model_default == null,
    W = A && e.auto_compact_windows == null,
    M = e.client_data ?? null,
    T = E ? (d.additionalModelOptionsCache ?? []) : (e.additional_model_options ?? []),
    G = R
      ? (d.additionalModelCostsCache ?? {})
      : qn(e.additional_model_costs ?? {}, (C) => {
          let z = C.webSearchRequests ?? mvt.webSearchRequests;
          return {
            ...C,
            webSearchRequests: z,
            ...(C.longPrompt && { longPrompt: { ...C.longPrompt, webSearchRequests: z } }),
          };
        }),
    U = v ? (d.modelAccessCache ?? []) : (e.model_access ?? []),
    q = W ? (d.autoCompactWindowsCache ?? null) : (e.auto_compact_windows ?? null);
  if ((ze(e.oauth_account), p && w))
    S.servedMixRecipe = {
      model: h.model,
      recipe: g ? void 0 : M?.tengu_zesty_horizon,
      accountEpoch: vU(),
    };
  if (r && !R) {
    let C = e.additional_model_costs ?? {};
    Jn().fetchedModelCosts = C;
    let z = Object.keys(C).length;
    if (z > 0) c("api_served_list_prices", { count: z });
  }
  if (!A) {
    let C = !n || ya(),
      z = !(n && C)
        ? []
        : e.program_use_cases === void 0 || e.program_use_cases === null
          ? null
          : d9l(e.program_use_cases),
      F = Uut(),
      P = u9l({
        serverNamed: C ? e.program_use_case_id || null : null,
        serverDefault: e.program_use_case_default_id ?? null,
        offered: z,
        mode: c9l(e.program_use_case_choice, z ?? []),
      });
    if ((JCt(P), P !== null)) c("api_program_use_case");
    if (P !== null && P !== F) zmo(ZN);
    wIa();
  }
  let j = vU();
  ke(e, u, g);
  let O = N(d.oauthAccount, e.oauth_account),
    V = e.org_model_default
      ? { ...e.org_model_default, ...(O?.organizationUuid && { orgUuid: O.organizationUuid }) }
      : H
        ? (d.orgModelDefaultCache ?? null)
        : null,
    Y = p && !A && h.entrypoint === "claude-vscode",
    X = e.oauth_account?.organization_uuid ?? void 0,
    J = Y && e.org_code_review_enabled === !1 && !Gb() && X === O?.organizationUuid ? X : void 0,
    Q = Y && d.codeReviewOffOrgUuid !== J,
    I = E7r({ ...h, organizationUuid: O?.organizationUuid ?? h.organizationUuid }),
    Z = d.clientDataCacheSlots?.[I],
    D = Lnn(Z) ? Z : void 0,
    ee = D !== void 0,
    me = Lt(O, d.oauthAccount);
  if (j !== y || !Lt(d.modelAccessCache ?? [], U)) qut().clear();
  let te = p && D !== void 0 && Date.now() - D.at > SPa,
    oe = p && (D === void 0 || !Lt(D.data ?? null, M)),
    x = p && (b !== void 0 ? !Lt(b, M) : oe);
  l("tengu_client_data_cache_key", {
    slot_hit: ee,
    slot_changed: x,
    legacy_fallback: !ee && d.clientDataCache != null,
    slot_stale: te,
  });
  let ne = p,
    re = typeof d.additionalModelOptionsAnsweredAt === "number",
    ge =
      E ||
      (ne
        ? Array.isArray(d.additionalModelOptionsCache) && re && Lt(d.additionalModelOptionsCache, T)
        : !re && Lt(d.additionalModelOptionsCache ?? [], T));
  if (
    !oe &&
    !x &&
    !te &&
    ge &&
    Lt(d.additionalModelCostsCache ?? {}, G) &&
    Lt(d.modelAccessCache ?? [], U) &&
    Lt(d.orgModelDefaultCache ?? null, V) &&
    !Q &&
    (!p || Lt(d.autoCompactWindowsCache ?? null, q)) &&
    me
  ) {
    if ((t("[Bootstrap] Cache unchanged, skipping write"), Pao(I), !v)) $Fa();
    return !0;
  }
  t("[Bootstrap] Cache updated, persisting to disk");
  let ae = !1;
  if (
    (await Ve((C) => {
      if (j !== vU()) return ((ae = !0), C);
      let z = N(C.oauthAccount, e.oauth_account),
        F = E7r({ ...h, organizationUuid: z?.organizationUuid ?? null });
      return {
        ...C,
        clientDataCacheSlots: p
          ? bPa(C.clientDataCacheSlots, F, {
              data: M,
              at: _ ?? Date.now(),
              entrypoint: h.entrypoint ?? null,
              model: h.model,
              org: z?.organizationUuid ?? null,
            })
          : C.clientDataCacheSlots,
        ...(E
          ? {}
          : {
              additionalModelOptionsCache: T,
              additionalModelOptionsAnsweredAt: ne ? Date.now() : void 0,
            }),
        ...(R ? {} : { additionalModelCostsCache: G }),
        ...(v ? {} : { modelAccessCache: U }),
        ...(H ? {} : { orgModelDefaultCache: V }),
        ...(Q && { codeReviewOffOrgUuid: J }),
        autoCompactWindowsCache: p && !W ? q : (C.autoCompactWindowsCache ?? null),
        oauthAccount: z,
      };
    }, k),
    Pao(I),
    ae)
  )
    return !1;
  if (!v) $Fa();
  if (x && !B) J3(), Mie();
  return !0;
}
function VGi(e, o, n) {
  if (!fo()?.accessToken || !Dp()) return !1;
  vPo(), p2r("f");
  let { oauth_account: u, ...g } = e;
  return (
    he(
      {
        response: g,
        viaScopelessOAuth: !1,
        viaOAuth: !0,
        oauthBearerSha256: null,
        wasEndpointMovedAtSend: !1,
        fetchedFromAnthropic: !1,
      },
      {
        inputs: m6t(),
        writeClientDataSlot: !0,
        providerCacheAtRequest: Jn().providerCache,
        identityEpochAtRequest: vU(),
        storageV5: n,
        answeredAt: o,
        keepRenderCaches: !0,
        recordMixRecipe: !1,
      },
    )
      .catch((r) => i(r))
      .finally(k7r),
    J3(),
    Mie(),
    !0
  );
}
var be = f(() =>
  qt({ data: ms(qt({ id: Re(), display_name: Re().nullish(), description: Re().nullish() })) }),
);
async function Be(e) {
  await I7(e);
  let o = Kr();
  if (!o) return null;
  try {
    let n = await On.get(`${o.url}/v1/models`, {
        headers: {
          Authorization: `Bearer ${o.jwt}`,
          "anthropic-version": "2023-06-01",
          "User-Agent": qi(),
        },
        params: { limit: 1000 },
        timeout: 5000,
      }),
      u = be().safeParse(n.data);
    if (!u.success)
      return (t(`[Bootstrap] Gateway /v1/models failed validation: ${u.error.message}`), null);
    let g = u.data.data
      .filter((r) => /(claude|anthropic)/i.test(r.id))
      .filter((r) => {
        let h = Rz(r.id);
        return h === null || WUt(z_(h.firstParty));
      })
      .map((r) => ({
        value: r.id,
        label: PE(r.display_name ?? "") || PE(r.id),
        description: Ofe(r.description ?? ""),
      }));
    return (
      t(`[Bootstrap] Gateway /v1/models \u2192 ${g.length} custom options`),
      { additional_model_options: g }
    );
  } catch (n) {
    return (
      t(
        `[Bootstrap] Gateway /v1/models fetch failed: ${On.isAxiosError(n) ? (n.response?.status ?? n.code) : "unknown"}`,
      ),
      null
    );
  }
}
export { ZRs, m6t, vPo, yAr, qet, Yet, tKd, VGi };
