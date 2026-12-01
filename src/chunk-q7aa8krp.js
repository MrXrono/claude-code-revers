// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { En, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ai } from "/$bunfs/root/chunk-b6qnje9k.js";
import { eU } from "/$bunfs/root/chunk-q25ar9dv.js";
import { Aw, GR, eZ, jK, uXr } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { rvt, vFe, vUt, RFe, olt, a3o, d3o, tBt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { X1t, J1t, tIe } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { MGe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { l2t, ky, CX, TO, _cn, Scn, RX, wcn, Sar } from "/$bunfs/root/chunk-jdq3kbjy.js";
import { mle } from "/$bunfs/root/chunk-384qpxma.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { EI } from "/$bunfs/root/chunk-9w6rpszw.js";
import { C2 } from "/$bunfs/root/chunk-2r6zw9fg.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { Li, bs, D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { Ydt } from "/$bunfs/root/chunk-vzsf6v20.js";
import { Et, R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
var fe = [
  {
    type: "text",
    key: "accessKeyId",
    label: "Access key ID",
    placeholder: "AKIA\u2026",
    required: !0,
  },
  { type: "text", key: "secretAccessKey", label: "Secret access key", mask: "*", required: !0 },
  {
    type: "text",
    key: "sessionToken",
    label: "Session token",
    mask: "*",
    hint: () => "Only needed for temporary credentials from STS. Leave empty for long-lived keys.",
  },
];
function G() {
  let p = v(16),
    { goBack: o, goNext: i, updateWizardData: t, wizardData: a, title: d } = ky();
  const c = a.accessKeyId ?? "",
    u = a.secretAccessKey ?? "",
    f = a.sessionToken ?? "";
  let k;
  if (p[0] !== c || p[1] !== u || p[2] !== f)
    (k = { accessKeyId: c, secretAccessKey: u, sessionToken: f }),
      (p[0] = c),
      (p[1] = u),
      (p[2] = f),
      (p[3] = k);
  else k = p[3];
  let [m, g] = _(k),
    y;
  if (
    p[4] !== i ||
    p[5] !== t ||
    p[6] !== m.accessKeyId ||
    p[7] !== m.secretAccessKey ||
    p[8] !== m.sessionToken
  )
    (y = () => {
      t({
        accessKeyId: m.accessKeyId.trim(),
        secretAccessKey: m.secretAccessKey.trim(),
        sessionToken: m.sessionToken.trim() || void 0,
      }),
        i();
    }),
      (p[4] = i),
      (p[5] = t),
      (p[6] = m.accessKeyId),
      (p[7] = m.secretAccessKey),
      (p[8] = m.sessionToken),
      (p[9] = y);
  else y = p[9];
  let S = y;
  const A = d ?? "Set up Amazon Bedrock";
  let E;
  if (p[10] === R) (E = (x, ue) => g((B) => ({ ...B, [x]: ue }))), (p[10] = E);
  else E = p[10];
  let W;
  if (p[11] !== o || p[12] !== S || p[13] !== A || p[14] !== m)
    (W = e(mle, {
      title: A,
      subtitle: "AWS access keys",
      fields: fe,
      values: m,
      onChange: E,
      onSubmit: S,
      onCancel: o,
      submitLabel: "Continue",
    })),
      (p[11] = o),
      (p[12] = S),
      (p[13] = A),
      (p[14] = m),
      (p[15] = W);
  else W = p[15];
  return W;
}
var h = {
  AUTH_METHOD: 0,
  PROFILE: 1,
  BEARER: 2,
  ACCESS_KEY_ID: 3,
  REGION: 4,
  VERIFY: 5,
  PIN_MODELS: 6,
  CONFIRM: 7,
};
function j() {
  let a = v(9),
    { goBack: o, goToStep: i, updateWizardData: t } = ky(),
    d;
  if (a[0] === R)
    (d = [
      { label: "AWS profile (SSO or named profile)", value: "profile" },
      { label: "Bedrock API key (bearer token)", value: "bearer" },
      { label: "Access key + secret", value: "accessKey" },
      { label: "Use credentials already in my environment", value: "environment" },
    ]),
      (a[0] = d);
  else d = a[0];
  let c = d,
    u;
  if (a[1] === R)
    (u = {
      profile: h.PROFILE,
      bearer: h.BEARER,
      accessKey: h.ACCESS_KEY_ID,
      environment: h.REGION,
    }),
      (a[1] = u);
  else u = a[1];
  let f = u,
    p;
  if (a[2] !== i || a[3] !== t)
    (p = (k) => {
      let m = k;
      t({ authMethod: m }), i(f[m]);
    }),
      (a[2] = i),
      (a[3] = t),
      (a[4] = p);
  else p = a[4];
  let g = p,
    y;
  if (a[5] === R)
    (y = e(n, {
      dimColor: !0,
      children:
        "Claude Code uses the standard AWS credential chain. Pick the method you already use with the AWS CLI.",
    })),
      (a[5] = y);
  else y = a[5];
  let S;
  if (a[6] !== o || a[7] !== g)
    (S = r(TO, {
      subtitle: "How do you authenticate to AWS?",
      children: [y, e(yt, { options: c, onChange: g, onCancel: o })],
    })),
      (a[6] = o),
      (a[7] = g),
      (a[8] = S);
  else S = a[8];
  return S;
}
function X() {
  let d = v(8),
    { goToStep: o, updateWizardData: i, wizardData: t } = ky(),
    a = CX("Bedrock API key"),
    c;
  if (d[0] !== o || d[1] !== i)
    (c = (u) => {
      i({ bearerToken: u }), o(h.REGION);
    }),
      (d[0] = o),
      (d[1] = i),
      (d[2] = c);
  else c = d[2];
  let f = c,
    p;
  if (d[3] === R)
    (p = e(n, { children: "Generate a key in the AWS console under Bedrock \u2192 API keys." })),
      (d[3] = p);
  else p = d[3];
  let k;
  if (d[4] !== a || d[5] !== f || d[6] !== t.bearerToken)
    (k = e(EI, {
      ...a,
      enterAction: "continue",
      label: "API key",
      placeholder: "bedrock-api-key-\u2026",
      mask: "*",
      initial: t.bearerToken,
      onSubmit: f,
      children: p,
    })),
      (d[4] = a),
      (d[5] = f),
      (d[6] = t.bearerToken),
      (d[7] = k);
  else k = d[7];
  return k;
}
V();
function gr(ue) {
  return ue[1] !== void 0;
}
function Sr(o) {
  let [B, W] = o;
  return [B, ke.has(B) ? e(n, { dimColor: !0, children: "(hidden)" }) : W];
}
function he(o) {
  let i = {
    CLAUDE_CODE_USE_BEDROCK: "1",
    CLAUDE_CODE_USE_VERTEX: void 0,
    CLAUDE_CODE_USE_FOUNDRY: void 0,
    CLAUDE_CODE_USE_ANTHROPIC_AWS: void 0,
    CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD: void 0,
    AWS_REGION: o.region,
    AWS_PROFILE: void 0,
    AWS_BEARER_TOKEN_BEDROCK: void 0,
    AWS_ACCESS_KEY_ID: void 0,
    AWS_SECRET_ACCESS_KEY: void 0,
    AWS_SESSION_TOKEN: void 0,
    ANTHROPIC_DEFAULT_SONNET_MODEL: void 0,
    ANTHROPIC_DEFAULT_OPUS_MODEL: void 0,
    ANTHROPIC_DEFAULT_HAIKU_MODEL: void 0,
    ANTHROPIC_DEFAULT_FABLE_MODEL: void 0,
    ANTHROPIC_SMALL_FAST_MODEL: void 0,
  };
  switch (o.authMethod) {
    case "profile":
      i.AWS_PROFILE = o.awsProfile;
      break;
    case "bearer":
      i.AWS_BEARER_TOKEN_BEDROCK = o.bearerToken;
      break;
    case "accessKey":
      if (
        ((i.AWS_ACCESS_KEY_ID = o.accessKeyId),
        (i.AWS_SECRET_ACCESS_KEY = o.secretAccessKey),
        o.sessionToken)
      )
        i.AWS_SESSION_TOKEN = o.sessionToken;
      break;
    case "environment":
    case void 0:
      break;
  }
  if (o.pinSonnet) i.ANTHROPIC_DEFAULT_SONNET_MODEL = o.pinSonnet;
  if (o.pinOpus) i.ANTHROPIC_DEFAULT_OPUS_MODEL = o.pinOpus;
  if (o.pinFable) i.ANTHROPIC_DEFAULT_FABLE_MODEL = o.pinFable;
  if (o.pinHaiku) i.ANTHROPIC_DEFAULT_HAIKU_MODEL = o.pinHaiku;
  return i;
}
var ke = new Set(["AWS_BEARER_TOKEN_BEDROCK", "AWS_SECRET_ACCESS_KEY", "AWS_SESSION_TOKEN"]);
function J(o) {
  let u = v(7),
    { onComplete: i } = o,
    { storageV5: t } = Xe(),
    { wizardData: a } = ky(),
    [d, c] = _(null),
    f;
  if (u[0] === R) (f = Ms(En("userSettings") ?? "~/.claude/settings.json")), (u[0] = f);
  else f = u[0];
  let p = f,
    k = he(a),
    m = Object.entries(k).filter(gr),
    g = O(!1),
    S = async () => {
      if (g.current) {
        return;
      }
      g.current = !0;
      let { error: y } = await pr("userSettings", { env: k }, void 0, t);
      if (y) {
        (g.current = !1), c(y.message);
        return;
      }
      l("tengu_bedrock_setup_complete", {
        auth_method: me(a.authMethod),
        pinned_models: Boolean(a.pinSonnet || a.pinOpus || a.pinFable || a.pinHaiku),
        verified: Boolean(a.verifiedIdentity),
      }),
        i(
          `Bedrock configuration saved to ${p}.${a.authMethod === "profile" ? ` When your SSO session expires (typically 8 hours), run \`aws sso login --profile ${a.awsProfile}\` \u2014 Claude Code picks up refreshed credentials automatically.` : ""}`,
        );
    };
  const A = Scn,
    E = m.map(Sr);
  let x;
  if (u[1] !== A || u[2] !== S || u[3] !== d || u[4] !== E || u[5] !== a.verifiedIdentity)
    (x = e(A, {
      settingsPath: p,
      entries: E,
      verifiedIdentity: a.verifiedIdentity,
      saveError: d,
      onSave: S,
    })),
      (u[1] = A),
      (u[2] = S),
      (u[3] = d),
      (u[4] = E),
      (u[5] = a.verifiedIdentity),
      (u[6] = x);
  else x = u[6];
  return x;
}
var Ce = Et(Ydt(), 1);
var L = "Bedrock setup verification timed out";
function Z(o) {
  let i = vUt(o),
    t = (a) => {
      let d = ai[a].bedrock;
      if (d === null)
        throw Error(
          "A DEFAULT_3P_*_KEY points at a model config with bedrock: null \u2014 Bedrock setup has no fallback id for that tier",
        );
      return { needle: ai[a].firstParty, fallback: vFe(d, i) };
    };
  return { sonnet: t(RFe), opus: t(a3o), haiku: t(olt), fable: t(d3o) };
}
async function re(o) {
  if (o.authMethod === "bearer") return Cr(o);
  let i = uXr();
  try {
    let t =
        (await De(o)) ??
        (o.authMethod === "environment" && eU().profile !== void 0 ? await te(o, void 0) : void 0),
      d = {
        ...(await J1t({
          url: `https://bedrock.${o.region}.amazonaws.com`,
          region: o.region,
          requestTimeoutMs: tBt,
        })),
        region: o.region,
        ...(t && { credentials: t }),
      },
      { STSClient: c, GetCallerIdentityCommand: u } = await import(
        "/$bunfs/root/chunk-x0w9hc3w.js"
      ),
      f = await rn(new c(d).send(new u({})), i, L),
      p = f.Arn ?? f.UserId ?? "(unknown)",
      { BedrockClient: k, ListInferenceProfilesCommand: m } = await import(
        "/$bunfs/root/chunk-8stpz16y.js"
      ),
      g = new k(d),
      y = [],
      S;
    do {
      let A = await rn(
        g.send(new m({ ...(S && { nextToken: S }), typeEquals: "SYSTEM_DEFINED" })),
        i,
        L,
      );
      for (let E of A.inferenceProfileSummaries ?? [])
        if (E.inferenceProfileId?.includes("anthropic")) y.push(E.inferenceProfileId);
      S = A.nextToken;
    } while (S);
    return { status: "ok", identity: p, profiles: y };
  } catch (t) {
    return { status: "error", ...Dr(t, o, i) };
  }
}
async function oe(o, i) {
  return Sar(
    () => Ar(o),
    i,
    (t) => (t instanceof Error && (t.message === L || _e(t)) ? "network" : "auth"),
  );
}
async function Ar(o) {
  let [{ AnthropicBedrock: i }, { getProxyFetchOptions: t }] = await Promise.all([
      import("/$bunfs/root/chunk-y6jzf6wd.js"),
      import("/$bunfs/root/chunk-cth2taxh.js"),
    ]),
    a = {
      awsRegion: o.region,
      maxRetries: 0,
      fetchOptions: t({
        url: s.ANTHROPIC_BEDROCK_BASE_URL || `https://bedrock-runtime.${o.region}.amazonaws.com`,
      }),
    },
    d = await Er(o),
    c = MGe(),
    u = {
      authToken: null,
      defaultHeaders: {
        ...c,
        ...GR(),
        ...eZ(),
        Authorization: null,
        ...(!Aw() && { "X-Api-Key": null }),
      },
      ...jK,
    };
  switch (d.kind) {
    case "bearer":
      return new i({
        ...a,
        apiKey: d.token,
        defaultHeaders: {
          ...c,
          ...GR(),
          ...eZ(),
          Authorization: `Bearer ${d.token}`,
          ...(!Aw() && { "X-Api-Key": null }),
        },
      });
    case "sigv4":
      return new i({
        ...a,
        ...u,
        awsAccessKey: d.accessKeyId,
        awsSecretKey: d.secretAccessKey,
        awsSessionToken: d.sessionToken,
      });
    case "default": {
      let f = s.AWS_BEARER_TOKEN_BEDROCK;
      if (f)
        return new i({
          ...a,
          apiKey: f,
          defaultHeaders: {
            ...c,
            ...GR(),
            ...eZ(),
            Authorization: `Bearer ${f}`,
            ...(!Aw() && { "X-Api-Key": null }),
          },
        });
      return new i({ ...a, ...u, providerChainResolver: () => te(o, void 0) });
    }
  }
}
async function Er(o) {
  if (o.authMethod === "bearer") return { kind: "bearer", token: o.bearerToken };
  let i = await De(o);
  if (!i) return { kind: "default" };
  let t = await i();
  return {
    kind: "sigv4",
    accessKeyId: t.accessKeyId,
    secretAccessKey: t.secretAccessKey,
    sessionToken: t.sessionToken,
  };
}
async function Cr(o) {
  let i = Z(o.region).haiku.fallback,
    t = await oe(o, i);
  if (t.ok)
    return {
      status: "ok",
      identity: "Bedrock API key",
      profiles: [],
      note: `Test request to ${i} succeeded.`,
    };
  switch (t.reason) {
    case "auth":
      return {
        status: "error",
        error: "Bedrock didn't accept this API key. Check the key and try again.",
      };
    case "permission":
      return {
        status: "error",
        error:
          "API key was rejected. Your IAM policy may be missing bedrock:CallWithBearerToken or bedrock:InvokeModel.",
      };
    case "model":
      return {
        status: "ok",
        identity: "Bedrock API key",
        profiles: [],
        note: `The key works, but ${i} is not enabled in your account. Pin a model you have access to on the next step.`,
      };
    case "network":
      return {
        status: "error",
        error: `Couldn't reach Bedrock in region "${o.region}". Check the region name and your network.`,
      };
    case "other":
      return { status: "error", error: "The test request didn't work. Check the key and region." };
  }
}
async function De(o) {
  switch (o.authMethod) {
    case "profile":
      return te(o, o.awsProfile);
    case "accessKey":
      return async () => ({
        accessKeyId: o.accessKeyId,
        secretAccessKey: o.secretAccessKey,
        ...(o.sessionToken && { sessionToken: o.sessionToken }),
      });
    case "environment":
      return;
    default:
      return;
  }
}
async function te(o, i) {
  let [{ fromNodeProviderChain: t }, a] = await Promise.all([
      import("/$bunfs/root/chunk-3zh8vvwx.js"),
      tIe({ url: X1t(String(o.region)), requestTimeoutMs: tBt }),
    ]),
    d = a ?? new Ce.FetchHttpHandler({ requestTimeout: tBt }),
    c = t({
      profile: i,
      ignoreCache: !0,
      parentClientConfig: { region: o.region, requestHandler: d },
      clientConfig: { requestHandler: d },
    });
  return (u) => rn(c(u), uXr(), L);
}
function _e(o) {
  return (
    o?.name === "TimeoutError" ||
    (o?.name === "CredentialsProviderError" && (o.message ?? "").startsWith("TimeoutError:"))
  );
}
function Dr(o, i, t) {
  let a = o,
    d = a?.name ?? "Error",
    c = a?.message ?? String(o);
  if (c === L)
    return {
      error: `Timed out after ${Math.ceil(t / 1000)}s waiting for AWS. Check your network and proxy settings; if a credential helper needs longer to prompt you, raise CLAUDE_CODE_AWS_CHAIN_RESOLVE_TIMEOUT_MS.`,
    };
  if (_e(a))
    return {
      error: "A request to AWS timed out. Check your network and proxy settings, then try again.",
    };
  let u = i.authMethod === "profile" ? `aws sso login --profile ${i.awsProfile}` : void 0;
  switch (d) {
    case "CredentialsProviderError":
      return i.authMethod === "profile"
        ? {
            error: `Couldn't load credentials for profile "${i.awsProfile}". If this is an SSO profile, run:`,
            command: u,
          }
        : { error: `No AWS credentials found. ${c}` };
    case "ExpiredTokenException":
    case "TokenRefreshRequired":
      return i.authMethod === "profile"
        ? { error: "SSO session expired. Run:", command: u }
        : { error: `Credentials expired. ${c}` };
    case "ForbiddenException":
      return i.authMethod === "profile"
        ? {
            error: `SSO portal denied access to the role for profile "${i.awsProfile}". The permission set may have been revoked \u2014 check your AWS access portal.`,
          }
        : { error: `Forbidden. ${c}` };
    case "AccessDeniedException":
      return {
        error: `Access denied. Your IAM role needs bedrock:ListInferenceProfiles permission. ${c}`,
      };
    case "UnrecognizedClientException":
    case "InvalidSignatureException":
      return { error: `AWS didn't accept these credentials. ${c}` };
    case "UnknownEndpoint":
    case "ENOTFOUND":
      return {
        error: `Couldn't reach AWS in region "${i.region}". Check the region name and your network.`,
      };
    default:
      return { error: `${d}: ${c}` };
  }
}
function we(o, i) {
  return (o.discoveredProfiles ?? []).filter((t) => t.toLowerCase().includes(i));
}
var Te = {
  reasonLabel: {
    auth: "auth failed",
    permission: "no InvokeModel permission",
    model: "not enabled in this account",
    network: "unreachable",
    other: "request failed",
  },
  intro:
    "Without pinning, Claude Code uses its built-in defaults. When a new model ships, your install will try to call it even if your account has not yet enabled it \u2014 Claude Code will fail to connect to Bedrock until you enable the model or pin to one you have.",
  resolveTierDefaults: (o) => {
    let i = Z(o.region),
      t = vUt(o.region);
    return Object.fromEntries(
      RX.map((a) => [
        a,
        {
          auto: rvt(o.discoveredProfiles ?? [], i[a].needle, t) ?? void 0,
          fallback: i[a].fallback,
        },
      ]),
    );
  },
  listTierCandidates: (o, i) => we(i, o).sort().reverse(),
  pickerSubtitle: (o, i) => {
    let t = we(i, o).length;
    return t > 0
      ? `${t} ${C2[o]} ${P(t, "profile")} in your account \xB7 each tested with a one-token request.`
      : `No ${C2[o]} profiles found in your account.`;
  },
  probe: (o, i) => oe(o, i),
};
function ie() {
  let i = v(2),
    { updateWizardData: o } = ky(),
    t;
  if (i[0] !== o) (t = e(wcn, { provider: Te, onPins: o })), (i[0] = o), (i[1] = t);
  else t = i[1];
  return t;
}
V();
import { readFile as wr } from "fs/promises";
import { homedir as Tr } from "os";
import { join as Pe } from "path";
async function ne() {
  let o = new Set(),
    i = Tr();
  for (let { path: t, re: a } of [
    { path: Pe(i, ".aws", "config"), re: /^\[(?:profile\s+)?([^\]]+)\]/gm },
    { path: Pe(i, ".aws", "credentials"), re: /^\[([^\]]+)\]/gm },
  ])
    try {
      for (let d of (await wr(t, "utf8")).matchAll(a)) {
        let c = d[1]?.trim();
        if (c && !c.startsWith("sso-session ")) o.add(c);
      }
    } catch {}
  return [...o].sort();
}
function Lr() {
  return [];
}
function Kr() {
  return ne().catch(Lr);
}
function xr(Jr) {
  return Jr.toLowerCase().includes("bedrock");
}
function Fr(Le) {
  return { label: Le, value: Le };
}
var U = "__manual__",
  Re = 12;
function ce() {
  let i = v(3),
    [o] = _(Kr),
    t;
  if (i[0] === R)
    (t = e(TO, {
      subtitle: "AWS profile",
      takesEscape: !0,
      children: e(Ht, { message: "Reading ~/.aws/config\u2026" }),
    })),
      (i[0] = t);
  else t = i[0];
  let a;
  if (i[1] !== o)
    (a = e(Li, { fallback: t, children: e(de, { profilesPromise: o }) })), (i[1] = o), (i[2] = a);
  else a = i[2];
  return a;
}
function de(o) {
  let p = v(43),
    { profilesPromise: i } = o,
    t = bs(i),
    { goBack: a, goToStep: d, updateWizardData: c, wizardData: u } = ky(),
    f = t.length > Re,
    k;
  if (p[0] !== t || p[1] !== u.awsProfile)
    (k = u.awsProfile && !t.includes(u.awsProfile)), (p[0] = t), (p[1] = u.awsProfile), (p[2] = k);
  else k = p[2];
  let m = Boolean(k),
    [g, y] = _(t.length === 0 || f || m),
    S;
  if (p[3] !== t || p[4] !== f) (S = f ? t.find(xr) : void 0), (p[3] = t), (p[4] = f), (p[5] = S);
  else S = p[5];
  let A = S,
    E = CX("AWS profile name"),
    x;
  if (p[6] !== d || p[7] !== c)
    (x = (ue) => {
      c({ awsProfile: ue }), d(h.REGION);
    }),
      (p[6] = d),
      (p[7] = c),
      (p[8] = x);
  else x = p[8];
  let B = x;
  if (!g) {
    const W = t.length;
    let M;
    if (p[9] !== t.length) (M = P(t.length, "profile")), (p[9] = t.length), (p[10] = M);
    else M = p[10];
    let I;
    if (p[11] !== t.length || p[12] !== M)
      (I = r(n, {
        dimColor: !0,
        children: ["Found ", W, " ", M, " in ~/.aws/config and ~/.aws/credentials."],
      })),
        (p[11] = t.length),
        (p[12] = M),
        (p[13] = I);
    else I = p[13];
    let N;
    if (p[14] !== t) {
      const C = t.map(Fr);
      let T;
      if (p[16] === R) (T = { label: "Type a different name\u2026", value: U }), (p[16] = T);
      else T = p[16];
      N = [...C, T];
      (p[14] = t), (p[15] = N);
    } else N = p[15];
    let C;
    if (p[17] !== t || p[18] !== u.awsProfile)
      (C = u.awsProfile && t.includes(u.awsProfile) ? u.awsProfile : void 0),
        (p[17] = t),
        (p[18] = u.awsProfile),
        (p[19] = C);
    else C = p[19];
    let T;
    if (p[20] !== B)
      (T = (Ne) => {
        if (Ne === U) y(!0);
        else B(Ne);
      }),
        (p[20] = B),
        (p[21] = T);
    else T = p[21];
    let Y;
    if (p[22] !== a || p[23] !== N || p[24] !== C || p[25] !== T)
      (Y = e(yt, { options: N, defaultValue: C, onChange: T, onCancel: a })),
        (p[22] = a),
        (p[23] = N),
        (p[24] = C),
        (p[25] = T),
        (p[26] = Y);
    else Y = p[26];
    let Ke;
    if (p[27] !== Y || p[28] !== I)
      (Ke = r(TO, { subtitle: "AWS profile", children: [I, Y] })),
        (p[27] = Y),
        (p[28] = I),
        (p[29] = Ke);
    else Ke = p[29];
    return Ke;
  }
  const W = u.awsProfile ?? A;
  let M;
  if (p[30] === R)
    (M = e(n, { children: "The name from ~/.aws/config (after [profile \u2026])." })), (p[30] = M);
  else M = p[30];
  let I;
  if (p[31] !== A || p[32] !== t.length || p[33] !== f)
    (I =
      f &&
      r(n, {
        dimColor: !0,
        children: [
          "Found ",
          t.length,
          " profiles \u2014 too many to list.",
          A && ` Filled in with "${A}".`,
        ],
      })),
      (p[31] = A),
      (p[32] = t.length),
      (p[33] = f),
      (p[34] = I);
  else I = p[34];
  let N;
  if (p[35] === R)
    (N = e(n, {
      dimColor: !0,
      children: "If this is an SSO profile, run `aws sso login --profile NAME` first.",
    })),
      (p[35] = N);
  else N = p[35];
  let C;
  if (p[36] !== I) (C = r(ee, { compact: !0, children: [M, I, N] })), (p[36] = I), (p[37] = C);
  else C = p[37];
  let T;
  if (p[38] !== E || p[39] !== B || p[40] !== W || p[41] !== C)
    (T = e(EI, {
      ...E,
      enterAction: "continue",
      label: "Profile name",
      placeholder: "my-bedrock-profile",
      initial: W,
      onSubmit: B,
      children: C,
    })),
      (p[38] = E),
      (p[39] = B),
      (p[40] = W),
      (p[41] = C),
      (p[42] = T);
  else T = p[42];
  return T;
}
function le() {
  let d = v(8),
    { goNext: o, updateWizardData: i, wizardData: t } = ky(),
    a = CX("AWS region"),
    c;
  if (d[0] !== o || d[1] !== i)
    (c = (u) => {
      i({ region: u }), o();
    }),
      (d[0] = o),
      (d[1] = i),
      (d[2] = c);
  else c = d[2];
  let f = c;
  const p = t.region ?? "us-east-1";
  let k;
  if (d[3] === R)
    (k = r(ee, {
      compact: !0,
      children: [
        e(n, { children: "Where your Bedrock models are enabled." }),
        e(n, {
          dimColor: !0,
          children:
            "Claude Code reads this from AWS_REGION, not ~/.aws/config \u2014 set it explicitly even if your profile has a region.",
        }),
      ],
    })),
      (d[3] = k);
  else k = d[3];
  let m;
  if (d[4] !== a || d[5] !== f || d[6] !== p)
    (m = e(EI, {
      ...a,
      enterAction: "continue",
      label: "Region",
      placeholder: "us-east-1",
      initial: p,
      onSubmit: f,
      children: k,
    })),
      (d[4] = a),
      (d[5] = f),
      (d[6] = p),
      (d[7] = m);
  else m = d[7];
  return m;
}
V();
function pe() {
  let t = v(11),
    { updateWizardData: o, wizardData: i } = ky(),
    a;
  if (t[0] === R) (a = { phase: "checking" }), (t[0] = a);
  else a = t[0];
  let [d, c] = _(a),
    u;
  if (t[1] !== o || t[2] !== i)
    (u = () => {
      let f = !1;
      return (
        re(i).then((p) => {
          if (f) {
            return;
          }
          if (p.status === "ok")
            o({ verifiedIdentity: p.identity, discoveredProfiles: p.profiles });
          else o({ verifiedIdentity: void 0, discoveredProfiles: void 0 });
          c({ phase: "done", result: p });
        }),
        () => {
          f = !0;
        }
      );
    }),
      (t[1] = o),
      (t[2] = i),
      (t[3] = u);
  else u = t[3];
  let k;
  if (t[4] === R) (k = []), (t[4] = k);
  else k = t[4];
  if ((D(u, k), d.phase === "checking")) {
    const m =
      i.authMethod === "bearer"
        ? "Sending a test request to Bedrock\u2026"
        : "Calling AWS STS and Bedrock\u2026";
    let g;
    if (t[5] !== m)
      (g = e(TO, {
        subtitle: "Verifying credentials",
        takesEscape: !0,
        children: e(Ht, { message: m, subtitle: "This may take a few seconds." }),
      })),
        (t[5] = m),
        (t[6] = g);
    else g = t[6];
    return g;
  }
  let { result: y } = d,
    m;
  if (t[7] !== y)
    (m =
      y.status === "ok"
        ? {
            ...y,
            note:
              y.note ??
              (y.profiles.length > 0
                ? `Found ${y.profiles.length} Anthropic inference ${P(y.profiles.length, "profile")} in this region.`
                : "No Anthropic inference profiles found in this region. You can still continue with the built-in model IDs."),
          }
        : y),
      (t[7] = y),
      (t[8] = m);
  else m = t[8];
  let g;
  if (t[9] !== m) (g = e(_cn, { result: m })), (t[9] = m), (t[10] = g);
  else g = t[10];
  return g;
}
var Me = [j, ce, X, G, le, pe, ie, J];
function VBn(o) {
  let d = v(6),
    { onComplete: i, onCancel: t, exitOnCtrlCD: a } = o,
    c;
  if (d[0] !== i) (c = { onComplete: i }), (d[0] = i), (d[1] = c);
  else c = d[1];
  let u;
  if (d[2] !== a || d[3] !== t || d[4] !== c)
    (u = e(l2t, {
      steps: Me,
      stepProps: c,
      onCancel: t,
      exitOnCtrlCD: a,
      title: "Set up Amazon Bedrock",
    })),
      (d[2] = a),
      (d[3] = t),
      (d[4] = c),
      (d[5] = u);
  else u = d[5];
  return u;
}
export { VBn };
