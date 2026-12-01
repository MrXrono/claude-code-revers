// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { rn } from "/$bunfs/root/chunk-rvqzspvp.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { j$n } from "/$bunfs/root/chunk-6w9kfknr.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { n } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { En, pr } from "/$bunfs/root/chunk-xs6bnakv.js";
import { ai } from "/$bunfs/root/chunk-b6qnje9k.js";
import { jK, BBt, Nlt, Flt } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { eue, olt, l3o, d3o } from "/$bunfs/root/chunk-jcvt2azr.js";
import { MGe } from "/$bunfs/root/chunk-g0dsy2b0.js";
import { Xe } from "/$bunfs/root/chunk-e02svrb3.js";
import { Gn } from "/$bunfs/root/chunk-wepv0qt2.js";
import { l2t, ky, CX, TO, _cn, Scn, RX, wcn, Sar } from "/$bunfs/root/chunk-jdq3kbjy.js";
import { yt } from "/$bunfs/root/chunk-kc3rdbky.js";
import { C2 } from "/$bunfs/root/chunk-2r6zw9fg.js";
import { EI } from "/$bunfs/root/chunk-9w6rpszw.js";
import { Fo } from "/$bunfs/root/chunk-a3mf1gzp.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { ee } from "/$bunfs/root/chunk-32zqv9rx.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { BAr } from "/$bunfs/root/chunk-5p81zjq5.js";
import { Li, bs, D, O, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
var g = {
  AUTH_METHOD: 0,
  SERVICE_ACCOUNT: 1,
  PROJECT: 2,
  REGION: 3,
  VERIFY: 4,
  PIN_MODELS: 5,
  CONFIRM: 6,
};
function U() {
  let c = v(10),
    { goBack: t, goToStep: i, updateWizardData: o, wizardData: a } = ky(),
    u;
  if (c[0] === R)
    (u = [
      { label: "Application Default Credentials (gcloud auth)", value: "adc" },
      { label: "Service account key file", value: "serviceAccount" },
      { label: "Use credentials already in my environment", value: "environment" },
    ]),
      (c[0] = u);
  else u = c[0];
  let d = u,
    f;
  if (c[1] === R)
    (f = { adc: g.PROJECT, serviceAccount: g.SERVICE_ACCOUNT, environment: g.PROJECT }), (c[1] = f);
  else f = c[1];
  let p = f,
    h;
  if (c[2] !== i || c[3] !== o)
    (h = (m) => {
      let L = m;
      o({ authMethod: L }), i(p[L]);
    }),
      (c[2] = i),
      (c[3] = o),
      (c[4] = h);
  else h = c[4];
  let x = h,
    E;
  if (c[5] === R)
    (E = e(n, {
      dimColor: !0,
      children:
        "Claude Code uses the standard GCP credential chain. Pick the method you already use with gcloud or in your deployment.",
    })),
      (c[5] = E);
  else E = c[5];
  let I;
  if (c[6] !== t || c[7] !== x || c[8] !== a.authMethod)
    (I = r(TO, {
      subtitle: "How do you authenticate to Google Cloud?",
      children: [E, e(yt, { options: d, defaultValue: a.authMethod, onChange: x, onCancel: t })],
    })),
      (c[6] = t),
      (c[7] = x),
      (c[8] = a.authMethod),
      (c[9] = I);
  else I = c[9];
  return I;
}
V();
function Qe(T) {
  return T[1] !== void 0;
}
function pe(t) {
  let i = {
    CLAUDE_CODE_USE_VERTEX: "1",
    CLAUDE_CODE_USE_BEDROCK: void 0,
    CLAUDE_CODE_USE_FOUNDRY: void 0,
    CLAUDE_CODE_USE_ANTHROPIC_AWS: void 0,
    CLAUDE_CODE_USE_ANTHROPIC_GOOGLE_CLOUD: void 0,
    CLAUDE_CODE_USE_MANTLE: void 0,
    ANTHROPIC_VERTEX_PROJECT_ID: t.projectId,
    CLOUD_ML_REGION: t.region,
    GOOGLE_APPLICATION_CREDENTIALS: void 0,
    ANTHROPIC_DEFAULT_SONNET_MODEL: void 0,
    ANTHROPIC_DEFAULT_OPUS_MODEL: void 0,
    ANTHROPIC_DEFAULT_HAIKU_MODEL: void 0,
    ANTHROPIC_DEFAULT_FABLE_MODEL: void 0,
    ANTHROPIC_SMALL_FAST_MODEL: void 0,
  };
  if (t.authMethod === "serviceAccount") i.GOOGLE_APPLICATION_CREDENTIALS = t.keyFile;
  if (t.pinSonnet) i.ANTHROPIC_DEFAULT_SONNET_MODEL = t.pinSonnet;
  if (t.pinOpus) i.ANTHROPIC_DEFAULT_OPUS_MODEL = t.pinOpus;
  if (t.pinFable) i.ANTHROPIC_DEFAULT_FABLE_MODEL = t.pinFable;
  if (t.pinHaiku) i.ANTHROPIC_DEFAULT_HAIKU_MODEL = t.pinHaiku;
  return i;
}
function B(t) {
  let d = v(20),
    { onComplete: i } = t,
    { storageV5: o } = Xe(),
    { wizardData: a } = ky(),
    [c, u] = _(null),
    f;
  if (d[0] === R) (f = Ms(En("userSettings") ?? "~/.claude/settings.json")), (d[0] = f);
  else f = d[0];
  let p = f,
    h;
  if (d[1] !== a) (h = pe(a)), (d[1] = a), (d[2] = h);
  else h = d[2];
  let m = h,
    L;
  if (d[3] !== m) (L = Object.entries(m).filter(Qe)), (d[3] = m), (d[4] = L);
  else L = d[4];
  let x = L,
    E = O(!1),
    I;
  if (
    d[5] !== m ||
    d[6] !== i ||
    d[7] !== o ||
    d[8] !== a.authMethod ||
    d[9] !== a.pinFable ||
    d[10] !== a.pinHaiku ||
    d[11] !== a.pinOpus ||
    d[12] !== a.pinSonnet ||
    d[13] !== a.verifiedIdentity
  )
    (I = async () => {
      if (E.current) {
        return;
      }
      E.current = !0;
      let { error: M } = await pr("userSettings", { env: m }, void 0, o);
      if (M) {
        (E.current = !1), u(M.message);
        return;
      }
      l("tengu_vertex_setup_complete", {
        auth_method: me(a.authMethod),
        pinned_models: Boolean(a.pinSonnet || a.pinOpus || a.pinFable || a.pinHaiku),
        verified: Boolean(a.verifiedIdentity),
      }),
        i(
          `Vertex AI configuration saved to ${p}.${a.authMethod === "adc" ? " When your ADC token expires, run `gcloud auth application-default login` \u2014 Claude Code picks up refreshed credentials automatically." : ""}`,
        );
    }),
      (d[5] = m),
      (d[6] = i),
      (d[7] = o),
      (d[8] = a.authMethod),
      (d[9] = a.pinFable),
      (d[10] = a.pinHaiku),
      (d[11] = a.pinOpus),
      (d[12] = a.pinSonnet),
      (d[13] = a.verifiedIdentity),
      (d[14] = I);
  else I = d[14];
  let j = I,
    de;
  if (d[15] !== x || d[16] !== j || d[17] !== c || d[18] !== a.verifiedIdentity)
    (de = e(Scn, {
      settingsPath: p,
      entries: x,
      verifiedIdentity: a.verifiedIdentity,
      saveError: c,
      onSave: j,
    })),
      (d[15] = x),
      (d[16] = j),
      (d[17] = c),
      (d[18] = a.verifiedIdentity),
      (d[19] = de);
  else de = d[19];
  return de;
}
function q() {
  return {
    sonnet: ai[eue].vertex,
    opus: ai[l3o].vertex,
    haiku: ai[olt].vertex,
    fable: ai[d3o].vertex,
  };
}
function ge(t) {
  let i = new Set();
  for (let o of Object.values(ai))
    if (o.vertex !== null && o.vertex.toLowerCase().includes(t)) i.add(o.vertex);
  return [...i].sort().reverse();
}
function he(t) {
  if (t.authMethod === "serviceAccount" && t.keyFile) return { kind: "keyFile", path: t.keyFile };
  return { kind: "default" };
}
var Ze = 12000;
async function Y(t) {
  let i;
  try {
    let c = await BBt(he(t), t.projectId),
      u = (async () => {
        await (await c.getClient()).getAccessToken();
      })();
    await rn(u, Ze, "Timed out waiting for GCP credentials");
    let d;
    try {
      d = (await c.getCredentials()).client_email;
    } catch {
      d = void 0;
    }
    i =
      d ??
      (t.authMethod === "serviceAccount"
        ? `service account (${t.keyFile})`
        : "Application Default Credentials");
  } catch (c) {
    return { status: "error", ...tt(c, t) };
  }
  let o = q().haiku,
    a = await J(t, o);
  if (a.ok) return { status: "ok", identity: i, note: `Test request to ${o} succeeded.` };
  switch (a.reason) {
    case "auth":
      return {
        status: "error",
        error:
          "Got a token, but Vertex AI rejected it. The credential may lack the cloud-platform scope.",
      };
    case "permission":
      return {
        status: "error",
        error: `Permission denied calling Vertex AI in project "${t.projectId}". The principal needs the aiplatform.endpoints.predict permission (Vertex AI User role), and the Vertex AI API must be enabled.`,
      };
    case "model":
      return {
        status: "ok",
        identity: i,
        note: `Credentials work, but ${o} returned not-found in ${t.region}. Pin a model you have access to on the next step, or try the 'global' region.`,
      };
    case "network":
      return {
        status: "error",
        error: `Couldn't reach Vertex AI in region "${t.region}". Check the region name and your network.`,
      };
    case "other":
      return {
        status: "ok",
        identity: i,
        note: `Credentials work, but the test request to ${o} didn't. You can pin a different model on the next step.`,
      };
  }
}
async function J(t, i) {
  return Sar(
    () => et(t),
    i,
    () => "auth",
  );
}
async function et(t) {
  let [{ AnthropicVertex: i }, { getProxyFetchOptions: o }] = await Promise.all([
      import("/$bunfs/root/chunk-mtf5c0ax.js"),
      import("/$bunfs/root/chunk-cth2taxh.js"),
    ]),
    a = await BBt(he(t), t.projectId);
  return Nlt(
    new i({
      region: t.region,
      projectId: t.projectId,
      googleAuth: a,
      maxRetries: 0,
      defaultHeaders: { ...MGe(), ...Flt() },
      ...jK,
      timeout: 15000,
      fetchOptions: o({ url: s.ANTHROPIC_VERTEX_BASE_URL || j$n(t.region) }),
    }),
  );
}
var K = "gcloud auth application-default login";
function tt(t, i) {
  let o = t?.message ?? String(t);
  if (/ENOENT|no such file/i.test(o)) {
    if (i.authMethod === "serviceAccount" && i.keyFile && o.includes(i.keyFile))
      return { error: `Service account key file not found: ${i.keyFile}` };
    let a = s.GOOGLE_APPLICATION_CREDENTIALS
      ? ["GOOGLE_APPLICATION_CREDENTIALS", s.GOOGLE_APPLICATION_CREDENTIALS]
      : s.google_application_credentials
        ? ["google_application_credentials", s.google_application_credentials]
        : void 0;
    if (a && i.authMethod !== "serviceAccount" && o.includes(`The file at ${a[1]} does not exist`))
      return { error: `Key file named by ${a[0]} not found: ${a[1]}` };
  }
  if (/Could not load the default credentials/i.test(o))
    return i.authMethod === "adc"
      ? { error: "No Application Default Credentials found. Run:", command: K }
      : {
          error:
            "No GCP credentials found in the environment. Set GOOGLE_APPLICATION_CREDENTIALS or run gcloud auth application-default login.",
        };
  if (/invalid_grant|Token has been expired|reauth/i.test(o)) {
    if (i.authMethod === "serviceAccount")
      return {
        error:
          "Service account credentials have been revoked or expired. Get a new key file from GCP IAM (IAM \u2192 Service Accounts \u2192 Keys \u2192 Add Key).",
      };
    if (i.authMethod === "adc") return { error: "GCP credentials expired. Run:", command: K };
    return {
      error:
        "GCP credentials in the environment have expired or been revoked. Refresh them (gcloud auth application-default login for ADC, or replace the GOOGLE_APPLICATION_CREDENTIALS key file).",
    };
  }
  if (/Unable to detect a Project Id/i.test(o))
    return {
      error: "Couldn't find a GCP project in the credentials. Go back and set the project ID.",
    };
  if (/Timed out waiting for GCP/i.test(o))
    return {
      error:
        "Timed out resolving GCP credentials (no ADC, no key file, and no GCE metadata server).",
      ...(i.authMethod === "adc" && { command: K }),
    };
  return { error: o };
}
var Ce = {
  reasonLabel: {
    auth: "auth failed",
    permission: "no aiplatform.endpoints.predict permission",
    model: "not enabled in this project",
    network: "unreachable",
    other: "request failed",
  },
  intro:
    "Without pinning, Claude Code uses its built-in defaults. When a new model ships, your install will try to call it even if it is not yet available in your project \u2014 Claude Code will fail to connect to Vertex AI until you enable the model or pin to one you have.",
  resolveTierDefaults: () => {
    let t = q();
    return Object.fromEntries(RX.map((i) => [i, { fallback: t[i] }]));
  },
  listTierCandidates: (t) => ge(t),
  pickerSubtitle: (t) =>
    `Available ${C2[t]} versions on Vertex AI \xB7 each tested with a one-token request.`,
  preferOnSettle: ["current", "fallback"],
  probe: (t, i) => J(t, i),
};
function X() {
  let i = v(2),
    { updateWizardData: t } = ky(),
    o;
  if (i[0] !== t) (o = e(wcn, { provider: Ce, onPins: t })), (i[0] = t), (i[1] = o);
  else o = i[1];
  return o;
}
V();
import { readdir as ot, readFile as ye } from "fs/promises";
import { join as Q } from "path";
async function Z() {
  let t = new Set(),
    i = BAr();
  try {
    let o = Q(i, "configurations");
    for (let a of await ot(o)) {
      if (!a.startsWith("config_")) continue;
      try {
        let c = await ye(Q(o, a), "utf8");
        for (let u of c.matchAll(/^project\s*=\s*(\S+)/gm)) {
          let d = u[1]?.trim();
          if (d) t.add(d);
        }
      } catch {}
    }
  } catch {}
  try {
    let o = te(await ye(Q(i, "application_default_credentials.json"), "utf8"));
    if (o.quota_project_id) t.add(o.quota_project_id);
  } catch {}
  return [...t].sort();
}
function gt() {
  return [];
}
function ft() {
  return Z().catch(gt);
}
function ht(je) {
  return e(Fo.Item, { label: je }, je);
}
var De = "__manual__",
  Ae = 12;
function oe() {
  let i = v(3),
    [t] = _(ft),
    o;
  if (i[0] === R)
    (o = e(TO, {
      subtitle: "GCP project",
      takesEscape: !0,
      children: e(Ht, { message: "Reading ~/.config/gcloud\u2026" }),
    })),
      (i[0] = o);
  else o = i[0];
  let a;
  if (i[1] !== t)
    (a = e(Li, { fallback: o, children: e(re, { projectsPromise: t }) })), (i[1] = t), (i[2] = a);
  else a = i[2];
  return a;
}
function re(t) {
  let p = v(41),
    { projectsPromise: i } = t,
    o = bs(i),
    { goBack: a, goToStep: c, updateWizardData: u, wizardData: d } = ky(),
    f = o.length > Ae,
    h;
  if (p[0] !== o || p[1] !== d.projectId)
    (h = d.projectId && !o.includes(d.projectId)), (p[0] = o), (p[1] = d.projectId), (p[2] = h);
  else h = p[2];
  let m = Boolean(h),
    [L, x] = _(o.length === 0 || f || m),
    E = CX("GCP project ID");
  const I = !L;
  let M;
  if (p[3] !== I) (M = { context: "Confirmation", isActive: I }), (p[3] = I), (p[4] = M);
  else M = p[4];
  Gn("confirm:no", a, M);
  let j;
  if (p[5] !== c || p[6] !== u)
    (j = (de) => {
      u({ projectId: de }), c(g.REGION);
    }),
      (p[5] = c),
      (p[6] = u),
      (p[7] = j);
  else j = p[7];
  let T = j;
  if (!L) {
    const w = o.length;
    let A;
    if (p[8] !== o.length) (A = P(o.length, "project")), (p[8] = o.length), (p[9] = A);
    else A = p[9];
    let S;
    if (p[10] !== o.length || p[11] !== A)
      (S = r(n, {
        dimColor: !0,
        children: ["Found ", w, " ", A, " in your gcloud configurations."],
      })),
        (p[10] = o.length),
        (p[11] = A),
        (p[12] = S);
    else S = p[12];
    let k;
    if (p[13] !== o || p[14] !== d.projectId)
      (k = o.indexOf(d.projectId ?? "")), (p[13] = o), (p[14] = d.projectId), (p[15] = k);
    else k = p[15];
    const N = Math.max(0, k);
    let W;
    if (p[16] !== o || p[17] !== T)
      (W = (jt) => {
        let Ve = o[jt];
        if (Ve === void 0) x(!0);
        else T(Ve);
      }),
        (p[16] = o),
        (p[17] = T),
        (p[18] = W);
    else W = p[18];
    let F;
    if (p[19] !== o) (F = o.map(ht)), (p[19] = o), (p[20] = F);
    else F = p[20];
    let Le;
    if (p[21] === R)
      (Le = e(Fo.Item, { label: "Type a different project\u2026" }, De)), (p[21] = Le);
    else Le = p[21];
    let G;
    if (p[22] !== W || p[23] !== F || p[24] !== N)
      (G = r(Fo, { wrap: !1, defaultFocusIndex: N, onSelect: W, children: [F, Le] })),
        (p[22] = W),
        (p[23] = F),
        (p[24] = N),
        (p[25] = G);
    else G = p[25];
    let Ne;
    if (p[26] !== G || p[27] !== S)
      (Ne = r(TO, { subtitle: "GCP project", children: [S, G] })),
        (p[26] = G),
        (p[27] = S),
        (p[28] = Ne);
    else Ne = p[28];
    return Ne;
  }
  let w;
  if (p[29] === R) (w = e(n, { children: "The project where Vertex AI is enabled." })), (p[29] = w);
  else w = p[29];
  let A;
  if (p[30] !== o.length || p[31] !== f)
    (A =
      f &&
      r(n, { dimColor: !0, children: ["Found ", o.length, " projects \u2014 too many to list."] })),
      (p[30] = o.length),
      (p[31] = f),
      (p[32] = A);
  else A = p[32];
  let S;
  if (p[33] === R)
    (S = e(n, {
      dimColor: !0,
      children: "Find it with `gcloud config get-value project` or in the GCP console header.",
    })),
      (p[33] = S);
  else S = p[33];
  let k;
  if (p[34] !== A) (k = r(ee, { compact: !0, children: [w, A, S] })), (p[34] = A), (p[35] = k);
  else k = p[35];
  let N;
  if (p[36] !== E || p[37] !== T || p[38] !== k || p[39] !== d.projectId)
    (N = e(EI, {
      ...E,
      enterAction: "continue",
      label: "Project ID",
      placeholder: "my-gcp-project",
      initial: d.projectId,
      onSubmit: T,
      children: k,
    })),
      (p[36] = E),
      (p[37] = T),
      (p[38] = k),
      (p[39] = d.projectId),
      (p[40] = N);
  else N = p[40];
  return N;
}
function ie() {
  let c = v(8),
    { goNext: t, updateWizardData: i, wizardData: o } = ky(),
    a = CX("Vertex AI region"),
    u;
  if (c[0] !== t || c[1] !== i)
    (u = (d) => {
      i({ region: d }), t();
    }),
      (c[0] = t),
      (c[1] = i),
      (c[2] = u);
  else u = c[2];
  let f = u;
  const p = o.region ?? "global";
  let h;
  if (c[3] === R)
    (h = r(ee, {
      compact: !0,
      children: [
        e(n, { children: "Where Claude models are served from." }),
        e(n, {
          dimColor: !0,
          children:
            "Use 'global', 'us', or 'eu' for a multi-region endpoint (recommended), or a specific location like us-east5 if you have regional quota.",
        }),
      ],
    })),
      (c[3] = h);
  else h = c[3];
  let m;
  if (c[4] !== a || c[5] !== f || c[6] !== p)
    (m = e(EI, {
      ...a,
      enterAction: "continue",
      label: "Region",
      placeholder: "global",
      initial: p,
      onSubmit: f,
      children: h,
    })),
      (c[4] = a),
      (c[5] = f),
      (c[6] = p),
      (c[7] = m);
  else m = c[7];
  return m;
}
import { homedir as Oe } from "os";
import { join as Pe } from "path";
function ne() {
  let c = v(8),
    { goToStep: t, updateWizardData: i, wizardData: o } = ky(),
    a = CX("Service account key"),
    u;
  if (c[0] !== t || c[1] !== i)
    (u = (d) => {
      let f = d === "~" || d.startsWith("~/") ? Pe(Oe(), d.slice(1)) : d;
      i({ keyFile: f }), t(g.PROJECT);
    }),
      (c[0] = t),
      (c[1] = i),
      (c[2] = u);
  else u = c[2];
  let p = u,
    h;
  if (c[3] === R)
    (h = e(n, {
      children:
        "Download a JSON key from the GCP console under IAM \u2192 Service Accounts \u2192 Keys \u2192 Add key.",
    })),
      (c[3] = h);
  else h = c[3];
  let m;
  if (c[4] !== a || c[5] !== p || c[6] !== o.keyFile)
    (m = e(EI, {
      ...a,
      enterAction: "continue",
      label: "Key file path",
      placeholder: "~/keys/my-project-vertex.json",
      initial: o.keyFile,
      onSubmit: p,
      children: h,
    })),
      (c[4] = a),
      (c[5] = p),
      (c[6] = o.keyFile),
      (c[7] = m);
  else m = c[7];
  return m;
}
V();
function se() {
  let o = v(8),
    { updateWizardData: t, wizardData: i } = ky(),
    a;
  if (o[0] === R) (a = { phase: "checking" }), (o[0] = a);
  else a = o[0];
  let [c, u] = _(a),
    d;
  if (o[1] !== t || o[2] !== i)
    (d = () => {
      let f = !1;
      return (
        Y(i).then((p) => {
          if (f) {
            return;
          }
          if (p.status === "ok") t({ verifiedIdentity: p.identity });
          else t({ verifiedIdentity: void 0 });
          u({ phase: "done", result: p });
        }),
        () => {
          f = !0;
        }
      );
    }),
      (o[1] = t),
      (o[2] = i),
      (o[3] = d);
  else d = o[3];
  let h;
  if (o[4] === R) (h = []), (o[4] = h);
  else h = o[4];
  if ((D(d, h), c.phase === "checking")) {
    let m;
    if (o[5] === R)
      (m = e(TO, {
        subtitle: "Verifying credentials",
        takesEscape: !0,
        children: e(Ht, {
          message: "Calling Google Cloud\u2026",
          subtitle: "This may take a few seconds.",
        }),
      })),
        (o[5] = m);
    else m = o[5];
    return m;
  }
  let m;
  if (o[6] !== c.result) (m = e(_cn, { result: c.result })), (o[6] = c.result), (o[7] = m);
  else m = o[7];
  return m;
}
var ke = [U, ne, oe, ie, se, X, B];
function KBn(t) {
  let c = v(6),
    { onComplete: i, onCancel: o, exitOnCtrlCD: a } = t,
    u;
  if (c[0] !== i) (u = { onComplete: i }), (c[0] = i), (c[1] = u);
  else u = c[1];
  let d;
  if (c[2] !== a || c[3] !== o || c[4] !== u)
    (d = e(l2t, {
      steps: ke,
      stepProps: u,
      onCancel: o,
      exitOnCtrlCD: a,
      title: "Set up Google Vertex AI",
    })),
      (c[2] = a),
      (c[3] = o),
      (c[4] = u),
      (c[5] = d);
  else d = c[5];
  return d;
}
export { KBn };
