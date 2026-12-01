// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p, Pi } from "/$bunfs/root/chunk-8q86f8bc.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { UTe } from "/$bunfs/root/chunk-6w9kfknr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { oW, Aw, slo, GR, eZ, jK, Vvt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { hae } from "/$bunfs/root/chunk-q25ar9dv.js";
import { ai, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import {
  k5o,
  rvt,
  vFe,
  EUt,
  x5o,
  fQs,
  b_,
  an,
  br,
  t3o,
  pOe,
  Lne,
  Lio,
  RFe,
  a3o,
  m3o,
  rw,
  Pc,
  wnn,
  T2e,
  Mve,
  kOe,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { MGe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { rtt, Ayn, Cyn, mIt, hIt, $Ar, UAr } from "/$bunfs/root/chunk-3fq1274s.js";
import {
  jFo,
  q8t,
  LZi,
  WFo,
  Y8t,
  X8t,
  o9,
  g3e,
  v0e,
  VFo,
  Mvn,
} from "/$bunfs/root/chunk-nmxv13n0.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
function M() {
  return q8t(a3o, RFe);
}
async function SKd() {
  if (ve() !== "bedrock") return [];
  if (s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST) return [];
  let e = WFo(M(), (d) => d.includes("application-inference-profile"));
  if (e.length === 0) return [];
  l("tengu_bedrock_upgrade_check", { stale_tiers: Pi(e.length) });
  let i;
  try {
    i = await k5o();
  } catch {
    return [];
  }
  let o = EUt(await oW()),
    r = [];
  for (let d of e) {
    let g = ai[d.defaultKey].firstParty,
      m = rvt(i, g, o);
    if (!m) continue;
    if (o9(m) || !br(m)) {
      t(`[bedrock-upgrade] ${g3e(d.tier, "upgrade", [m])}`);
      continue;
    }
    let h = rw(ai[d.pinnedKey].firstParty),
      _ = rw(ai[d.defaultKey].firstParty);
    if (!h || !_) continue;
    r.push({
      tier: d.tier,
      envVar: d.envVar,
      fromKey: d.pinnedKey,
      fromMarketingName: h,
      toKey: d.defaultKey,
      toMarketingName: _,
      toBedrockId: m,
    });
  }
  let y = (
    await Promise.all(
      r.map(async (d) => {
        let g = await NAr(d.toBedrockId, d.tier, { isDefault: !0, versionTooOld: "unavailable" });
        return (
          l("tengu_bedrock_probe_result", {
            tier: p(d.tier),
            model_id: an(d.toBedrockId),
            accessible: g,
          }),
          g ? d : null
        );
      }),
    )
  ).filter((d) => d !== null);
  return (t(`[bedrock-upgrade] tiersWithPin=${e.length} candidates=${y.length}`), y);
}
function wKd(e) {
  return Y8t(e, M());
}
async function bKd() {
  if (ve() !== "bedrock") return [];
  if (s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST) return [];
  let e = jFo(Date.now()),
    i = xt().modelOverrides,
    o = LZi() ? await oW() : void 0,
    r = M(),
    f = X8t(r, i);
  if (f.length === 0) return [];
  l("tengu_bedrock_default_check", { unpinned_tiers: Pi(f.length) });
  let y;
  try {
    y = await k5o();
  } catch {
    y = [];
  }
  let d = o ?? (await oW()),
    g = EUt(d),
    m = f.some((a) => a.tier === "sonnet"),
    h = await Promise.all(
      f.map(async (a) => {
        let A = ai[a.defaultKey],
          b = r[a.tier].documentTarget,
          R = r[a.tier].fromDocument === !0,
          c = b === void 0 ? void 0 : O(b.modelId, y, g),
          u = c ?? v(a.defaultKey, y, g);
        if (!u) return null;
        if (o9(u)) return (t(`[bedrock-fallback] ${g3e(a.tier, "check", [u])}`), null);
        await S(a, u, y, g, i, b, m);
        let k = {},
          E = await NAr(u, a.tier, {
            isDefault: !0,
            ...(r[a.tier].fromDocument && { versionTooOld: "unavailable" }),
            onVerdict: (w, C) => {
              (k.verdict = w), (k.at = C);
            },
          });
        if (
          (l("tengu_bedrock_probe_result", { tier: p(a.tier), model_id: an(u), accessible: E }), E)
        )
          return (Lio(u), null);
        if (k.verdict === "temporary") return null;
        if (k.verdict === "refused") Lne(u, pOe(u), (k.at ?? Date.now()) + rtt);
        let n = await B(a.defaultKey, a.tier, y, g, i, e, b !== void 0, R);
        if (!n) return null;
        if (k.verdict !== "refused") {
          if (
            !(
              n.answeredLive === !0 ||
              n.adminMapped === !0 ||
              (await NAr(n.regionalId, n.crossTier ? "sonnet" : a.tier, { live: !0 }))
            )
          )
            return null;
          if (k.verdict === "denied" && n.adminMapped !== !0)
            Lne(u, pOe(u), Date.now() + rtt), kLd(u, a.tier, "refused");
        }
        let D = b?.name ?? rw(A.firstParty),
          T = rw(ai[n.key].firstParty);
        if (!D || !T) return null;
        return {
          tier: a.tier,
          envVar: a.envVar,
          defaultKey: a.defaultKey,
          defaultName: D,
          ...(c !== void 0 && { documentTargetId: c }),
          fallbackKey: n.key,
          fallbackName: T,
          fallbackBedrockId: n.regionalId,
          ...(n.crossTier && { crossTier: !0 }),
        };
      }),
    ),
    _ = [];
  for (let a of h) if (a !== null) _.push(a);
  return (t(`[bedrock-fallback] unpinnedTiers=${f.length} fallbacks=${_.length}`), _);
}
async function kKd() {
  if (ve() !== "bedrock" || s.CLAUDE_CODE_PROVIDER_MANAGED_BY_HOST || !m3o()) return [];
  await oW(),
    await k5o().catch(() => {
      return;
    });
  let e = await VFo(async (i, o) => {
    let r = {},
      f = await NAr(i, o, {
        isDefault: !0,
        versionTooOld: "unavailable",
        onVerdict: (y) => {
          r.verdict = y;
        },
      });
    return (
      l("tengu_bedrock_probe_result", { tier: p(o ?? "default"), model_id: an(i), accessible: f }),
      f || r.verdict === "temporary"
    );
  }, xt().modelOverrides);
  return (t(`[bedrock-fallback] refutedDocumentDefaults=${e.length}`), e);
}
async function S(e, i, o, r, f, y, d) {
  let g = (c, u) => ({ id: u, name: rw(ai[c].firstParty) ?? ai[c].firstParty }),
    m = (c) => Boolean(f?.[ai[c].firstParty]),
    h = (c) => m(c) && !o9(String(b_()[c])),
    _ = (c) =>
      c.flatMap((u) => {
        let k = v(u, o, r);
        return k && !o9(k) ? [g(u, k)] : [];
      }),
    a = (c, u) => _(v0e(c, u).filter((k) => !m(k))),
    A = v0e(e.defaultKey, e.tier, y !== void 0),
    b = A.find(h),
    R = [
      y === void 0 ? g(e.defaultKey, i) : { id: i, name: y.name },
      ..._((b === void 0 ? A : A.slice(0, A.indexOf(b))).filter((c) => !m(c))),
    ];
  if (b !== void 0) R.push(g(b, String(b_()[b])));
  else if (e.tier === "opus") {
    let c = v(RFe, o, r),
      u = !c ? [] : !o9(c) ? [g(RFe, c)] : d ? a(RFe, "sonnet") : [];
    R.push(...u.map((k) => ({ ...k, crossTier: !0 })));
  }
  t3o("bedrock", e.tier, e.envVar, R),
    await Promise.all(
      R.slice(1).map(async (c) => {
        let u = c.crossTier ? "sonnet" : e.tier,
          k = await P(c.id, u);
        if (k?.state === "refused") Lne(c.id, pOe(c.id), k.at + rtt);
      }),
    ).catch(() => {});
}
function v(e, i, o) {
  let r = ai[e],
    f = rvt(i, r.firstParty, o);
  if (f) return f;
  if (!r.bedrock) return null;
  return vFe(r.bedrock, o);
}
function O(e, i, o) {
  let r = x5o(e);
  return (r === void 0 ? void 0 : fQs(r, i, o)) ?? e;
}
async function B(e, i, o, r, f, y, d = !1, g = !1) {
  let m = [];
  function h(n, D) {
    return n.flatMap((T) => {
      let w = v(T, o, r);
      if (!w) return [];
      if (o9(w))
        return (
          m.push(
            D === i
              ? w
              : T === RFe
                ? `${w} (the cross-tier Sonnet default)`
                : `${w} (a cross-tier older Sonnet)`,
          ),
          []
        );
      return [{ key: T, regionalId: w, probeTier: D }];
    });
  }
  let _ = (n) => Boolean(f?.[ai[n].firstParty]),
    a = (n) => _(n) && !o9(String(b_()[n])),
    A = v0e(e, i, d),
    b = A.find(a),
    R = (b === void 0 ? A : A.slice(0, A.indexOf(b))).filter((n) => !_(n)),
    c = [h(R, i)];
  if (i === "opus" && b === void 0) {
    let n = v(RFe, o, r),
      D = !!n && o9(n);
    if ((c.push(h([RFe], "sonnet")), !D)) c.push(h(v0e(RFe, "sonnet"), "sonnet"));
  }
  if (m.length > 0) t(`[bedrock-fallback] ${g3e(i, "fallback", m)}`);
  let u = new Set(),
    k = (n) => ({
      onVerdict: (D, T) => {
        if (D === "refused") Lne(n.regionalId, pOe(n.regionalId), (T ?? Date.now()) + rtt);
        else if (D === "accessible") {
          if ((Lio(n.regionalId), T === void 0)) u.add(n.regionalId);
        }
      },
    }),
    E = await UAr(
      c,
      (n, D) =>
        NAr(n.regionalId, n.probeTier, {
          ...(D && { live: D }),
          ...(((d && n.key === e) || n.key === RFe) && { isDefault: !0 }),
          ...(g && { versionTooOld: "unavailable" }),
          ...k(n),
        }),
      async (n) => (await P(n.regionalId, n.probeTier))?.state === "refused",
      y,
    );
  if (!E) return b === void 0 ? null : { key: b, regionalId: String(b_()[b]), adminMapped: !0 };
  return {
    key: E.key,
    regionalId: E.regionalId,
    ...(E.probeTier !== i && { crossTier: !0 }),
    ...(u.has(E.regionalId) && { answeredLive: !0 }),
  };
}
async function NAr(e, i, o) {
  let r = await K(i);
  if (r === void 0) return (o?.onVerdict?.("temporary"), !1);
  return (await $Ar("bedrock", await I(r), e, () => L(e, r), o)) === "accessible";
}
async function kLd(e, i, o) {
  try {
    let r = await K(i),
      f = r && (await I(r));
    if (f) await hIt(f, e, o);
  } catch (r) {
    t(`[3p-model-memory] bedrock record failed: ${r}`);
  }
}
async function K(e) {
  try {
    return (e === "haiku" && UTe(s.ANTHROPIC_SMALL_FAST_MODEL_AWS_REGION)) || (await oW());
  } catch {
    return;
  }
}
function I(e) {
  return Cyn("bedrock", () => [
    e,
    s.ANTHROPIC_BEDROCK_BASE_URL,
    s.CLAUDE_CODE_SKIP_BEDROCK_AUTH ? "skip-auth" : void 0,
    ...Txs(),
    Ayn(),
  ]);
}
async function P(e, i) {
  let o = await K(i),
    r = o && (await I(o));
  return r ? mIt(r, e) : void 0;
}
function Txs() {
  let e = xt();
  return [
    hae("AWS_PROFILE"),
    s.AWS_CONFIG_FILE,
    s.AWS_SHARED_CREDENTIALS_FILE,
    s.AWS_ACCESS_KEY_ID,
    s.AWS_ROLE_ARN,
    s.AWS_WEB_IDENTITY_TOKEN_FILE,
    s.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI,
    s.AWS_CONTAINER_CREDENTIALS_FULL_URI,
    e.awsCredentialExport,
    e.awsAuthRefresh,
  ];
}
async function L(e, i) {
  try {
    let [{ AnthropicBedrock: o }, { getProxyFetchOptions: r }] = await Promise.all([
        import("/$bunfs/root/chunk-y6jzf6wd.js"),
        import("/$bunfs/root/chunk-cth2taxh.js"),
      ]),
      f = {
        awsRegion: i,
        maxRetries: 0,
        timeout: 8000,
        fetchOptions: r({
          url: s.ANTHROPIC_BEDROCK_BASE_URL || `https://bedrock-runtime.${i}.amazonaws.com`,
        }),
      },
      y,
      d = MGe(),
      g = s.AWS_BEARER_TOKEN_BEDROCK;
    {
      let { hybridHelperCredential: m } = await import("/$bunfs/root/chunk-t9pqj9gr.js");
      g = (await m("bedrock")) ?? g;
    }
    if (g)
      y = new o({
        ...f,
        apiKey: g,
        defaultHeaders: {
          ...d,
          ...GR(),
          ...eZ(),
          Authorization: `Bearer ${g}`,
          ...(!Aw() && { "X-Api-Key": null }),
        },
      });
    else {
      let m = s.CLAUDE_CODE_SKIP_BEDROCK_AUTH,
        h = Pc(),
        _ = {
          authToken: null,
          defaultHeaders: {
            ...d,
            ...GR(),
            ...eZ(),
            Authorization: null,
            ...(!Aw() && { "X-Api-Key": null }),
          },
          ...jK,
        },
        a = m ? Vvt(wnn()) : void 0,
        A = m || h ? null : await Mve();
      y = A
        ? new o({
            ...f,
            ..._,
            awsAccessKey: A.accessKeyId,
            awsSecretKey: A.secretAccessKey,
            awsSessionToken: A.sessionToken,
          })
        : new o({
            ...f,
            ...(m &&
              !a && { skipAuth: !0, authToken: null, defaultHeaders: { ...d, ...eZ() }, ...jK }),
            ...(m &&
              a && {
                apiKey: a.match(/^Bearer (.+)$/i)?.[1] ?? a,
                defaultHeaders: { ...d, ...eZ(), Authorization: a, ...slo() },
              }),
            ...(!m && _),
            ...(!m && h && { providerChainResolver: T2e("Bedrock").providerChainResolver }),
            ...(!m && !h && { providerChainResolver: kOe(i) }),
          });
    }
    return (await y.messages.create(Mvn(e)), { accessible: !0 });
  } catch (o) {
    if (it(o, "status") === 429) return { accessible: !0 };
    return { accessible: !1, error: o };
  }
}
export { SKd, wKd, bKd, kKd, NAr, kLd, Txs };
