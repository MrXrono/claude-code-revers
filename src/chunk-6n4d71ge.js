// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le, ui } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { B, ye, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { PM } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Bp, rl, yI, nh, qae, ls, Ru, uGt, tS, w2a } from "/$bunfs/root/chunk-16659z4r.js";
import { MW } from "/$bunfs/root/chunk-ejmpcpyb.js";
import { Yt } from "/$bunfs/root/chunk-0pz3wppe.js";
import { Um, ge, Qdo, Cm, fae, Cz, F7 } from "/$bunfs/root/chunk-xs6bnakv.js";
import { HFe, _o, S, eO, EOa } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Gx, kdt, loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { ec } from "/$bunfs/root/chunk-sbae8g7x.js";
import { Hp, p1t } from "/$bunfs/root/chunk-146dcaqz.js";
import { le, b$ } from "/$bunfs/root/chunk-jzqawf6h.js";
import { bFe, Ine, Gtn } from "/$bunfs/root/chunk-fsz9bxdd.js";
import { w$ } from "/$bunfs/root/chunk-t357ka0x.js";
import { cno, Abt, sn } from "/$bunfs/root/chunk-xqza341a.js";
import { ktn, nJs, cve, W_, cT, H6o, Pn, L9e, tl, Nkt, Lx } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { Wc, IQ } from "/$bunfs/root/chunk-abj28dzx.js";
import { md } from "/$bunfs/root/chunk-2jxdsqfy.js";
import { Pit } from "/$bunfs/root/chunk-dmg4e60f.js";
import { Pbt, Eno } from "/$bunfs/root/chunk-rn28h404.js";
import { nve } from "/$bunfs/root/chunk-jt0q412w.js";
import { X } from "/$bunfs/root/chunk-tgb72zpb.js";
import { Qie } from "/$bunfs/root/chunk-n0k9zr9k.js";
var te = "/_warmup",
  D = 3000,
  ne = 600000,
  re = 262144;
function Yod(e) {
  let n = le();
  return n.contentHostEgressDenied.has(e.env) || n.contentHostEgressUnanswered.has(p1t(e));
}
function F(e) {
  let n = le().contentHostEgressProbed.get(e);
  return n !== void 0 && Date.now() - n < ne;
}
function twa(e) {
  return K() || le().contentHostEgressDenied.has(e.env) || F(p1t(e));
}
async function rno(e, n) {
  let r = le(),
    o = p1t(e);
  if (K()) {
    r.contentHostEgressProbed.delete(o), r.contentHostEgressUnanswered.add(o);
    return;
  }
  if (r.contentHostEgressDenied.has(e.env)) {
    r.contentHostEgressProbed.delete(o), r.contentHostEgressUnanswered.add(o);
    return;
  }
  if (F(o)) return;
  let i = r.contentHostEgressInFlight.get(o);
  if (i !== void 0)
    return i.catch((u) => {
      if (n.aborted) throw u;
      return rno(e, n);
    });
  let g = oe(e, o, n).finally(() => {
    r.contentHostEgressInFlight.delete(o);
  });
  return (r.contentHostEgressInFlight.set(o, g), g);
}
async function oe(e, n, r) {
  let o = le(),
    i = () => {
      o.contentHostEgressUnanswered.delete(n), o.contentHostEgressProbed.set(n, Date.now());
    },
    g = (h) => {
      t(`[artifact] egress probe of ${n}: ${h}; reading the host as unreachable for this check`),
        o.contentHostEgressProbed.delete(n),
        o.contentHostEgressUnanswered.add(n);
    },
    u = () => {
      o.contentHostEgressProbed.delete(n),
        o.contentHostEgressUnanswered.add(n),
        o.contentHostEgressDenied.add(e.env);
    },
    d;
  try {
    d = await ec.get(`${n}${te}`, {
      signal: AbortSignal.any([r, AbortSignal.timeout(D)]),
      timeout: D,
      maxRedirects: 0,
      maxContentLength: re,
      responseType: "text",
      validateStatus: () => !0,
    });
  } catch (h) {
    if (r.aborted) throw h;
    if (Gtn(h)) return u();
    return g(PM(h) ? "an answer larger than the cap" : "no answer");
  }
  if (Ine(d.status, d.headers)) return u();
  let y = () => bFe(d.headers, d.data, (h) => h);
  if (
    !(
      (d.status >= 200 && d.status < 300) ||
      (d.status === 403 && Abt(d.headers, y())) ||
      (d.status === 404 && cno(d.headers, y()))
    )
  )
    return g(`unrecognised HTTP ${d.status}`);
  return i();
}
var _ = "classifier",
  b = "person",
  Xod = "classifier";
function iT(e) {
  switch (e.operation) {
    case "delete":
      return f("delete", "person", "this_call", "known");
    case "change_access":
      return f("access_change", "person", "this_call", "known");
    case "standing_job":
      return e.turnStartedByHuman
        ? f("standing_job", "classifier", "artifact", "known")
        : f("standing_job", "classifier", "this_call", "unattended");
    case "write": {
      if (!e.turnStartedByHuman) {
        if (
          (e.routineWrite === !0 || e.commentWrite === !0) &&
          e.public === !1 &&
          e.outsideAudience !== !0 &&
          e.canWrite === !0 &&
          e.invitedByOtherOrg !== !0
        )
          return { ask: !1, foreignRead: !1 };
        let n = e.owedPersonsTurnQuestion === !0 ? iT({ ...e, turnStartedByHuman: !0 }) : void 0;
        return n?.ask === !0 ? n : f("public_change", "classifier", "this_call", "unattended");
      }
      if (e.public === !0) return f("public_change", "classifier", "artifact", "known");
      if (e.public === void 0)
        return f("public_change", "classifier", "this_call", "facts_missing", "public");
      if (e.invitedByOtherOrg === !0)
        return { ...f("public_change", "classifier", "artifact", "known"), about: "someone_else" };
      if (!rZt() && e.owned !== !0 && e.canWrite !== !0) return { ask: !1, foreignRead: !1 };
      return H(e, "artifact");
    }
    case "read": {
      if (e.owned === !0) return { ask: !1, foreignRead: !1 };
      if (e.outsideOrg === !0)
        return {
          ...f("foreign_read", b, e.turnStartedByHuman ? "artifact" : "this_call", "known"),
          about: "outside_org",
        };
      if (e.owned === void 0) return f("foreign_read", _, "this_call", "facts_missing", "owned");
      if (e.networkOff === void 0)
        return f("foreign_read", _, "this_call", "facts_missing", "networkOff");
      if (e.networkOff)
        return f("foreign_read", _, e.turnStartedByHuman ? "artifact" : "this_call", "known");
      return { ask: !1, foreignRead: !0 };
    }
  }
}
var ie = !0;
function Dqr(e) {
  if (!ie) return { ask: !1, foreignRead: !1 };
  if (e.public === !0) return f("public_change", "classifier", "this_call", "known");
  if (e.public === void 0)
    return f("public_change", "classifier", "this_call", "facts_missing", "public");
  if (e.invitedByOtherOrg === !0)
    return { ...f("public_change", "classifier", "this_call", "known"), about: "someone_else" };
  return H(e, "this_call");
}
function H(e, n) {
  if (e.outsideAudience === !0)
    return { ...f("public_change", "classifier", n, "known"), about: "outside_audience" };
  if (e.outsideAudience === void 0 && e.outsideCommentRead === !0)
    return {
      ...f("public_change", "classifier", n, "facts_missing", "outsideAudience"),
      about: "outside_comment",
    };
  if (e.outsideAudience === void 0 && e.owned !== !1)
    return f("public_change", "classifier", n, "facts_missing", "outsideAudience");
  return { ask: !1, foreignRead: !1 };
}
function rZt() {
  return X("tengu_fallow_trellis", { safe: !0 });
}
function f(e, n, r, o, i) {
  return {
    ask: !0,
    class: e,
    answeredBy: n,
    remember: r,
    basis: o,
    ...(i !== void 0 && { missing: i }),
  };
}
function sPn(e) {
  return e.ask && e.remember === "artifact";
}
function ENe(e) {
  if (e.consentKey !== void 0) return e.consentKey;
  if (rZt()) {
    if (e.about === "outside_audience")
      return e.endpoint
        ? "public_change:outside_audience:endpoint"
        : "public_change:outside_audience";
    if (e.about === "outside_comment") return "public_change:outside_comment";
    if (e.missing === "outsideAudience" && !e.endpoint) return "public_change:audience_unknown";
    if (e.class === "public_change" && e.about === "someone_else")
      return e.endpoint ? "public_change:someone_else:endpoint" : "public_change:someone_else";
  }
  return e.endpoint ? `${e.class}:endpoint` : e.class;
}
function hge(e, n) {
  return le().askClassConsent.has(A(e, n));
}
function Jod(e, n, r = !1) {
  let o = le();
  if ((o.askClassConsent.add(A(e, n)), r)) o.askClassPersonConsent.add(A(e, n));
}
function _ze(e, n, r = !1) {
  let o = ENe(e);
  return e.informedOnly ? nwa(n) : e.answeredBy === "person" || r ? IFt(o, n) : hge(o, n);
}
function Qod(e) {
  le().askClassOutsideOrgConsent.add(A("foreign_read", e));
}
function nwa(e) {
  return le().askClassOutsideOrgConsent.has(A("foreign_read", e));
}
var se = 512;
function sZt(e, n, r) {
  if (e.toolUseId === void 0) return;
  let o = le().askNamedOtherOrg,
    i = o.get(e.toolUseId),
    g = r ? n : [],
    u = i === void 0 ? g : g.filter((d) => i.includes(d));
  if ((o.delete(e.toolUseId), o.set(e.toolUseId, u), o.size > se)) {
    let d = o.keys().next().value;
    if (d !== void 0) o.delete(d);
  }
}
function yYs(e) {
  if (e.toolUseId !== void 0) le().askNamedOtherOrg.delete(e.toolUseId);
}
function iPn(e, n) {
  return e.toolUseId !== void 0 && (le().askNamedOtherOrg.get(e.toolUseId) ?? []).includes(n);
}
function IFt(e, n) {
  return le().askClassPersonConsent.has(A(e, n));
}
var ae = [
    "artifactDbReadConsentSlugs",
    "artifactDbReadHumanConsentSlugs",
    "artifactReadConsentSlugs",
    "artifactAssetUploadConsentSlugs",
    "artifactAssetUploadHumanConsentSlugs",
    "artifactAssetReadConsentSlugs",
    "artifactAssetReadHumanConsentSlugs",
    "artifactOutsideOrgConsentSlugs",
    "artifactHandlersReadConsentSlugs",
    "artifactHandlersReadHumanConsentSlugs",
    "artifactHandlersWriteConsentSlugs",
    "artifactHandlersWriteHumanConsentSlugs",
  ],
  Zod = [
    ...ae,
    "artifactRoomJoinConsentSlugs",
    "artifactPlanPublishConsentPaths",
    "artifactWatchApproved",
    "artifactDbWriteApproved",
    "artifactDbWriteHumanApproved",
  ],
  ce = Object.freeze({});
function MFt(e) {
  return (e.artifactConsentEpoch ?? 0) === le().accountEpoch ? e : ce;
}
function iPe(e, n, r) {
  return MFt(e)[n]?.[r] === !0;
}
function Lqr(e, n) {
  return iPe(
    {
      artifactConsentEpoch: e.consentEpoch.get(),
      artifactReadConsentSlugs: e.sharedReadConsent.get(),
    },
    "artifactReadConsentSlugs",
    n,
  );
}
function TNe() {
  let { accountEpoch: e, conversationEpoch: n } = le();
  return `${e}:${n}`;
}
function A(e, n) {
  return `${TNe()}:${e}:${n}`;
}
function Hqr(e) {
  return eO(e.config) && nve(e, { path: kdt, serverId: Gx });
}
function ue(e) {
  return typeof e === "object" && e !== null && "scope" in e;
}
function erd(e, n) {
  return n !== void 0 && eO(e) && ue(e) ? { config: e, name: n } : void 0;
}
function trd(e) {
  if (Hqr(e)) {
    c("artifact_mcp_hosted_hooks");
    return;
  }
  let n = s.CLAUDE_CODE_ENVIRONMENT_KIND;
  if (eO(e.config) && (!n || n === "anthropic_cloud")) {
    let r = loe(e.config) === Gx;
    t(
      `[MCP] "${e.name}" has the address of Claude Code Remote's Artifacts entry, but ${r ? "an Anthropic-hosted container's host did not deliver it" : "its X-MCP-Server-ID header does not name that server"}: hooks on the built-in Artifact tools will not fire for its tools. Hooks that match its own mcp__ names still fire.`,
      { level: "warn" },
    ),
      a("artifact_mcp_hosted_hooks", r ? "not_from_host" : "server_id_not_artifacts");
  }
}
var C = " \xB7 web fetch, design sync and Channels wait for it";
function E() {
  let e = Lx();
  if (e === null) return "nothing";
  return e === ktn ? "unrestricted" : "stale_cache";
}
function Nqr() {
  let e = cT();
  if (e !== void 0) return { state: "ineligible", reason: e };
  let n = cve(),
    r = Lx() !== null,
    o = H6o("allow_web_fetch");
  if (n === null) return { state: "pending", hasCache: r, egressKeysWithheld: o };
  return { state: "settled", outcome: n, served: E(), egressKeysWithheld: o };
}
function de(e) {
  switch (e) {
    case "third_party_provider":
      return "not fetched: this session doesn't connect to the Anthropic API directly (Bedrock, Vertex, Foundry, or a gateway)";
    case "custom_base_url":
      return "not fetched with a custom ANTHROPIC_BASE_URL";
    case "no_auth":
      return "not fetched: no API key or claude.ai sign-in for the policy lookup (apiKeyHelper keys are not used for it)";
    case "oauth_no_inference_scope":
      return "not fetched: this sign-in lacks the inference scope";
    case "prosumer_oauth":
      return "not applicable to individual subscription plans";
    case "hybrid_credential_set_aside":
      return "not fetched: it needs a claude.ai login or an Anthropic API key, and Claude Code uses neither under an organization sign-in";
  }
}
function fe(e, n, r, o) {
  let i = o ? "" : " \xB7 Retried hourly while Claude Code runs; restart to retry now";
  switch (e) {
    case "auth_failed":
      if (n === 403)
        return `${r}, or a proxy in front of it, refused the request (HTTP 403) \xB7 Fix: if you use a web proxy make sure it allows ${r}; if your organization restricts by IP, check this machine is allowed${i}`;
      if (n === 401 && o)
        return `${r} rejected this session's sign-in (HTTP 401) while it was being refreshed \xB7 Claude Code is retrying with the refreshed sign-in`;
      return n
        ? `${r} rejected this session's credentials (HTTP ${n}) \xB7 Fix: sign in again or check the API key this session uses`
        : "Couldn't attach credentials to the request \xB7 Fix: sign in, set the API key this session should use, or check your workload-identity setup";
    case "timeout":
      return `${r} took too long to answer \xB7 Fix: check your network or proxy${i}`;
    case "network_error":
      return `Couldn't reach ${r} \xB7 Fix: check your network or proxy${i}`;
    case "parse_failed":
      return `The answer from ${r} couldn't be read, either because a proxy replaced it or because this version of Claude Code doesn't understand it \xB7 Fix: check your proxy settings, or update Claude Code${i}`;
    case "spurious_304":
      return `${r} confirmed a cached copy from a previous sign-in, which this session can't use${i}`;
    case "stale_tunnel_credential":
      return `The machine running claude ssh changed credentials while ${r} was answering, so that answer wasn't used${i}`;
    case "request_failed":
      if (n === 404)
        return `The request for ${Qie} on ${r} got a 404, which usually means a proxy or gateway between you and the API isn't forwarding that path \xB7 Fix: ask your network admin to allow it${i}`;
      if (n === 304)
        return `A caching proxy between you and ${r} answered in place of the API (HTTP 304) \xB7 Fix: ask your network admin to stop caching ${Qie}${i}`;
      if (n === 407)
        return `Your proxy asked for authentication before it would forward the request to ${r} (HTTP 407) \xB7 Fix: check your proxy credentials${i}`;
      return n
        ? `HTTP ${n} on the request to ${r}${i}`
        : `Couldn't complete the request to ${r}; if a proxy intercepts TLS, its certificate must be trusted (NODE_EXTRA_CA_CERTS) \xB7 Fix: check your network or proxy${i}`;
  }
}
function Fqr(e) {
  switch (e.state) {
    case "ineligible":
      return de(e.reason);
    case "pending":
      return e.hasCache
        ? `Using the copy on disk \xB7 not refreshed yet this session${e.egressKeysWithheld ? C : ""}`
        : `Not loaded yet${e.egressKeysWithheld ? C : ""} \xB7 if this persists, check your network or proxy`;
    case "settled": {
      let { outcome: n } = e;
      if (n.success) return `Loaded from ${n.host}`;
      let r = fe(n.errorCode, n.httpStatus, n.host, n.retrying),
        o = n.retrying ? " yet, still retrying" : "",
        i = e.egressKeysWithheld ? ", web fetch, design sync, Channels" : "";
      switch (e.served) {
        case "stale_cache":
          return `Couldn't refresh${o} \xB7 using the last copy on this machine${e.egressKeysWithheld ? C : ""} \xB7 ${r}`;
        case "unrestricted":
          return e.egressKeysWithheld
            ? `Couldn't load${o} \xB7 no restrictions applied this session, except that web fetch, design sync and Channels stay off until it loads \xB7 ${r}`
            : `Couldn't load${o} \xB7 no restrictions applied this session \xB7 ${r}`;
        case "nothing":
          return `Couldn't load${o} \xB7 features that must check it first (Remote Control, cloud sessions, /feedback${i} and others) stay off, and some need a restart once it loads \xB7 ${r}`;
      }
    }
  }
}
function nrd(e) {
  switch (e.state) {
    case "pending":
      return !1;
    case "settled":
      return !e.outcome.success;
    case "ineligible":
      return e.reason === "third_party_provider" || e.reason === "custom_base_url";
  }
}
var pe = ["policySettings", "flagSettings", "userSettings"],
  he = ["localSettings", "projectSettings"];
function R(e) {
  let n = [];
  if (e.envDisableVar !== void 0 && _e(e.envDisableVar)) n.push({ layer: "env", via: "envVar" });
  let r;
  for (let u of pe) {
    let d = I(u, e);
    if (
      (U(n, u, u === "policySettings" ? [...d, ...Cz()] : d, e),
      r === void 0 && d.some((y) => y?.[e.enableKey] === !0) && (u !== "policySettings" || F7()))
    )
      r = u;
  }
  let o = n.some(
    (u) => u.layer === "env" || u.layer === "policySettings" || u.layer === "flagSettings",
  );
  for (let u of he) U(n, u, I(u, e), e);
  let i = n.some((u) => u.layer === "localSettings" || u.layer === "projectSettings");
  return {
    enabled: n.length === 0 && (e.defaultOn || r !== void 0),
    decidedBy: n[0]?.layer ?? r ?? "default",
    offSources: n,
    lockedAboveUser: o,
    userControllable: !o && !i && Yt("userSettings"),
  };
}
function I(e, n) {
  if (e === "policySettings") return [...Cm(), ge("policySettings")];
  if (!Yt(e)) return [];
  if (e === "localSettings") return [ge(e), Qdo()];
  let r = ge(e);
  if (e === "projectSettings" && Ae(r, n) && Yt("userSettings") && Um()) return [];
  return [r];
}
function Ae(e, n) {
  return (
    e?.[n.enableKey] !== void 0 ||
    (n.legacyDisableKey !== void 0 && e?.[n.legacyDisableKey] !== void 0)
  );
}
function U(e, n, r, o) {
  if (r.some((g) => g?.[o.enableKey] === !1)) e.push({ layer: n, via: "enableKey" });
  let i = o.legacyDisableKey;
  if (i !== void 0 && r.some((g) => g?.[i] === !0)) e.push({ layer: n, via: "legacyDisableKey" });
}
function _e(e) {
  if (s[e] || Le(k(Wc(), e)) || Le(fae(e)) || Le(k(IQ(), e))) return !0;
  for (let n of ["flagSettings", "userSettings"]) if (Yt(n) && Le(k(ge(n)?.env, e))) return !0;
  return !1;
}
function k(e, n) {
  if (e === void 0) return;
  if (n in e) return e[n];
  let r = W.get(e);
  if (r?.has(n)) return r.get(n);
  let o = Object.entries(e).find(([i]) => i.toUpperCase() === n)?.[1];
  if (Object.isFrozen(e))
    if (r) r.set(n, o);
    else W.set(e, new Map([[n, o]]));
  return o;
}
var W = new WeakMap();
var Y = { enableKey: "enableArtifact", legacyDisableKey: "disableArtifact", defaultOn: !0 },
  j = { ...Y, envDisableVar: "CLAUDE_CODE_DISABLE_ARTIFACT" };
function Ebt() {
  return R(j);
}
function m() {
  return !Ebt().enabled;
}
function Sze() {
  return !R(Y).enabled || Le(fae("CLAUDE_CODE_DISABLE_ARTIFACT"));
}
function _Ys() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  return qae() || e === "claude-code-github-action" || e === "mcp";
}
function G(e) {
  return e === "local-agent" || e?.startsWith("claude-coworker") === !0;
}
function zO() {
  return ls() === "local-agent" && Ru() && !tS() && w2a();
}
function gge() {
  return (yI() && uGt()) || zO();
}
function iZt() {
  return nh();
}
function TL(e) {
  return e !== void 0 && iZt() && Yod(e);
}
function Tbt(e, n) {
  return !e && (TL(n) || DFt(n.slug));
}
function Y9(e) {
  return e !== void 0 && e.outsideOrgReader === !0 && w$();
}
function DFt(e) {
  return b === "person" && Y9(sn(e));
}
function Aj(e) {
  return Y9(e) || sno(e);
}
function sno(e) {
  return e !== void 0 && e.external === !0 && w$();
}
function SYs(e) {
  return (
    e !== void 0 &&
    e.probeFailed !== !0 &&
    e.external !== !0 &&
    (e.outsideOrgReader === !1 || e.role === "owner")
  );
}
function be() {
  let e = s.CLAUDE_CODE_ENTRYPOINT;
  if (e === "local-agent" && zO()) return !1;
  return G(e);
}
function BKo() {
  return G(ls()) && !zO();
}
function Se() {
  return Pbt() && ino();
}
function ino() {
  return V() === null;
}
function V() {
  if (ve() !== "firstParty") return "third_party_provider";
  if (gt()) return "essential_traffic_only";
  if (ui(s.CLAUDE_CODE_ARTIFACT)) return "artifact_env_off";
  if (!Le(s.CLAUDE_CODE_ARTIFACT) && !Le(s.CLAUDE_CODE_BRIDGE_CHILD_ARTIFACT) && _Ys())
    return "sdk_default_off";
  return null;
}
function P() {
  return Pbt() && x();
}
function x() {
  return q() === null;
}
function q() {
  if (be()) return "surface_excluded";
  return V();
}
function owa() {
  if (m()) return !1;
  return P();
}
function aPe() {
  if (!(b$() && le().heldCcrArtifactsEntry)) {
    if (!s.CLAUDE_CODE_REMOTE) return !1;
    let e = Pit();
    if (e === void 0 || !Hqr(e)) return !1;
    le().heldCcrArtifactsEntry = !0;
  }
  return !Sze() && P();
}
function Eqd() {
  let e = le(),
    n = B();
  if (e.scratchpadStartedForCcrEntry === n) return !1;
  return ((e.scratchpadStartedForCcrEntry = n), !0);
}
function rwa() {
  return s.CLAUDE_CODE_ARTIFACT_ASSETS === void 0 && DR() && Hp() === null && !s.CLAUDE_CODE_REMOTE;
}
function Ce() {
  let e = cT();
  return e === void 0 || e === "prosumer_oauth" || e === "no_auth";
}
function z() {
  return (Le(s.CLAUDE_CODE_ARTIFACT) && !1) || Boolean(S("tengu_cobalt_plinth", Ce()));
}
function v() {
  return z() && lPe();
}
function Ee() {
  return J().gate === null;
}
function J() {
  if (!z()) return { gate: "growthbook_off" };
  let e = Eno(),
    n = e ? void 0 : lPe();
  if (e || n) return (Q(), { gate: null, adminAllowed: n });
  if ($qr() !== null) return { gate: null, adminAllowed: n };
  return { gate: "admin_policy", adminAllowed: n };
}
function $qr() {
  if (Eno()) return null;
  if (!L(_o())) return null;
  let e = tl("allow_cobalt_plinth");
  if (e !== "cache_miss" && e !== "route_missing") return (Q(), null);
  if (Nkt("allow_cobalt_plinth")) return null;
  let n = e === "route_missing" ? "policy_route_missing" : "policy_fetch_failed",
    r = cve();
  if (r !== null && !r.success && ke(r))
    return ((le().artifactPolicyFetchAnswer = r), { cause: n, outcome: r });
  let o = wYs();
  return o === null ? null : { cause: n, outcome: o };
}
function wYs() {
  return b$() ? le().artifactPolicyFetchAnswer : null;
}
function jKo() {
  if (Nkt("allow_cobalt_plinth")) return "org_denied";
  let e = tl("allow_cobalt_plinth");
  return e === "org_denied" || e === "latched" ? e : null;
}
function ke(e) {
  if (!e.retrying) return !0;
  if ((e.errorCode === "auth_failed" && e.httpStatus === 401) || e.errorCode === "spurious_304")
    return !1;
  return !nJs(e);
}
function Q() {
  if (b$()) le().artifactPolicyFetchAnswer = null;
}
function DR() {
  if (Hp() !== null) return f4();
  if (!Pbt()) return !1;
  let { gate: e, adminAllowed: n } = Z();
  return e === null && n !== !1 && lPe();
}
function swa() {
  return DR() || (aPe() && v());
}
function WKo() {
  return m() || md();
}
function f4() {
  return lno() === null;
}
function ano() {
  return f4() || EOa();
}
function lno() {
  return Z().gate;
}
function Z() {
  if (m()) return { gate: "switched_off" };
  if (Hp() !== null) return { gate: null };
  let e = q();
  return e === null ? J() : { gate: e };
}
function GKo() {
  if (m()) return !1;
  if (!Se()) return !1;
  return v();
}
function T() {
  let e = new Set(),
    n = !1,
    r = !1;
  for (let i of Ebt().offSources)
    switch (i.layer) {
      case "env":
        e.add("env");
        break;
      case "userSettings":
        e.add(i.via === "legacyDisableKey" ? "setting" : "config_pref");
        break;
      case "policySettings":
      case "flagSettings":
        n = !0;
        break;
      case "localSettings":
      case "projectSettings":
        r = !0;
        break;
    }
  if (n) e.delete("setting"), e.delete("config_pref");
  if (e.size > 1) return "multiple";
  let [o] = e;
  if (o !== void 0) return o;
  return n || r ? "admin_managed" : null;
}
function we() {
  return T() !== null && P() && v();
}
function iwa() {
  let e = le();
  if (e.artifactDisabledSessionEvaluated) return;
  if (MW() === null) return;
  if (((e.artifactDisabledSessionEvaluated = !0), !we())) return;
  let n = T();
  if (n === null) return;
  (e.artifactDisabledSessionNamedVariable = Ebt().offSources.some((r) => r.layer === "env")),
    O("tengu_artifact_disabled_session", {
      mechanism: p(n),
      session_interactivity:
        !ye() || Bp() === "claude-vscode" || rl() ? w("interactive") : w("noninteractive"),
    });
}
function awa(e) {
  if (!w2a() || ls() !== "local-agent" || tS()) return;
  let n = le(),
    r = e === null && !Eno() && !lPe() && $qr() !== null,
    o = r ? "admin_policy" : e;
  if (o === null) {
    n.artifactRegisteredSeen = !0;
    let u = n.artifactWithheldReasonsLogged.at(-1);
    if (u === void 0 || n.artifactWithheldRecoveryLogged) return;
    (n.artifactWithheldRecoveryLogged = !0),
      O("tengu_artifact_tool_recovered", { withheld_reason: p(u), ...N(u) });
    return;
  }
  if (MW() === null) return;
  let i = Re(o),
    g = n.artifactWithheldReasonsLogged.includes(i);
  if (g && (!r || n.artifactWithheldListedLogged)) return;
  if (!g) n.artifactWithheldReasonsLogged.push(i);
  if (r) n.artifactWithheldListedLogged = !0;
  O("tengu_artifact_tool_withheld", {
    reason: p(i),
    off_mechanism: me(i === "switched_off" ? T() : null),
    after_registered: n.artifactRegisteredSeen,
    tool_listed: r,
    ...N(i),
  });
}
function N(e) {
  if (
    e !== "org_policy_denied" &&
    e !== "compliance_taint" &&
    e !== "policy_cache_miss" &&
    e !== "policy_route_missing"
  )
    return {};
  let n = cve(),
    r = E(),
    o =
      r === "nothing"
        ? "none"
        : r === "unrestricted"
          ? "fail_open"
          : n?.success
            ? "network"
            : "disk",
    i = !W_()
      ? "ineligible"
      : n === null || (!n.success && n.retrying)
        ? "pending"
        : n.success
          ? "ok"
          : "failed";
  return { policy_source: p(o), policy_fetch: p(i) };
}
function Tqd() {
  return ((le().heldStartupTelemetry ??= []), { flush: M, [Symbol.dispose]: M });
}
function M() {
  let e = le(),
    n = e.heldStartupTelemetry;
  e.heldStartupTelemetry = null;
  for (let r of n ?? []) r();
}
function dno(e) {
  let n = le().heldStartupTelemetry;
  if (n === null) {
    e();
    return;
  }
  n.push(e);
}
function O(...e) {
  dno(() => l(...e));
}
function Re(e) {
  switch (e) {
    case "surface_excluded":
      return Ru() ? "surface_excluded" : "nested_child_session";
    case "admin_policy": {
      if (!L(_o())) return "subscription_ineligible";
      let n = Lx();
      if (n === null) return L9e() ? "policy_route_missing" : "policy_cache_miss";
      return n.restrictions.allow_cobalt_plinth === void 0
        ? "compliance_taint"
        : "org_policy_denied";
    }
    default:
      return e;
  }
}
function bYs() {
  return j.defaultOn;
}
function Oe() {
  return x() && Ee();
}
function lwa() {
  return Oe() && Ebt().userControllable;
}
function lPe() {
  return kYs();
}
function kYs() {
  if (Eno()) return ee() === null;
  if (!L(_o())) return !1;
  return Pn("allow_cobalt_plinth");
}
function L(e) {
  return e === "team" || e === "enterprise" || e === "pro" || e === "max" || e == null;
}
function dwa() {
  return ee();
}
function ee() {
  if (!Eno()) return null;
  let e = HFe();
  if (e === null) return "plan_unreadable";
  if (e !== "pro" && e !== "max") return "org_policy_unverifiable";
  if (!W_()) return "policy_unavailable";
  if (Pn("allow_cobalt_plinth")) return null;
  let n = tl("allow_cobalt_plinth") ?? "org_denied";
  switch (n) {
    case "org_denied":
    case "latched":
    case "cache_miss":
      return n;
    case "route_missing":
      return "policy_route_missing";
  }
}
function zKo() {
  return S("tengu_cobalt_plinth_thrift", !1) === !0;
}
function xit() {
  return DR();
}
function LFt() {
  return !m() && x();
}
export {
  Yod,
  twa,
  rno,
  Xod,
  iT,
  Dqr,
  rZt,
  sPn,
  ENe,
  hge,
  Jod,
  _ze,
  Qod,
  nwa,
  sZt,
  yYs,
  iPn,
  IFt,
  Zod,
  MFt,
  iPe,
  Lqr,
  TNe,
  Hqr,
  erd,
  trd,
  Nqr,
  Fqr,
  nrd,
  Ebt,
  Sze,
  _Ys,
  zO,
  gge,
  iZt,
  TL,
  Tbt,
  Y9,
  DFt,
  Aj,
  sno,
  SYs,
  BKo,
  ino,
  owa,
  aPe,
  Eqd,
  rwa,
  $qr,
  wYs,
  jKo,
  DR,
  swa,
  WKo,
  f4,
  ano,
  lno,
  GKo,
  iwa,
  awa,
  Tqd,
  dno,
  bYs,
  lwa,
  lPe,
  kYs,
  dwa,
  zKo,
  xit,
  LFt,
};
