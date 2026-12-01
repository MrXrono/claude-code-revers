// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import {
  Ugn,
  Bgn,
  jgn,
  $ee,
  Jpe,
  Net,
  nRs,
  WU,
  Wgn,
  ZOt,
  oRs,
  QVn,
  rRs,
  pji,
} from "/$bunfs/root/chunk-qg4qcnzv.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { ke, KD, pqe, PUe, DGt, ye, fP, K } from "/$bunfs/root/chunk-j1694q4f.js";
import { w, p, me, xMe, Gl, ZW } from "/$bunfs/root/chunk-8q86f8bc.js";
import { $e, A, d, b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ot } from "/$bunfs/root/chunk-6w9kfknr.js";
import { cis } from "/$bunfs/root/chunk-mf6byc4a.js";
import { t, y, te, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zb } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { ho } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Gz, s } from "/$bunfs/root/chunk-0y35wvft.js";
import { fc, Ge } from "/$bunfs/root/chunk-hn14mg5e.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { tc } from "/$bunfs/root/chunk-x6psp7ab.js";
import { hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Uae, EV } from "/$bunfs/root/chunk-wc38jjpd.js";
import { _i, Vo } from "/$bunfs/root/chunk-26kyw2j4.js";
import { _Y, K1t } from "/$bunfs/root/chunk-pjr6yk99.js";
import { S, BFe, ED, YN, rY } from "/$bunfs/root/chunk-jcvt2azr.js";
import { o, yfe, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { lt, _Qr } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { qQo, Zr, Pw, Rr } from "/$bunfs/root/chunk-km97xqf9.js";
import { e1t, F8o, zie, iEt, hz, Hu } from "/$bunfs/root/chunk-c06abttg.js";
import { lrn } from "/$bunfs/root/chunk-we8hdwty.js";
import { P7, Aue, mh } from "/$bunfs/root/chunk-vsyqv80r.js";
import { n6t } from "/$bunfs/root/chunk-e8tkm1d1.js";
import { $1e } from "/$bunfs/root/chunk-t93899da.js";
import { kj } from "/$bunfs/root/chunk-gqybr0da.js";
import { Ust, UZn } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { Fen } from "/$bunfs/root/chunk-kbbmkpst.js";
import { N1e, KVn } from "/$bunfs/root/chunk-4a76ve7t.js";
import { uG, rji } from "/$bunfs/root/chunk-nzze6j6q.js";
import { NGo, YQl, JHe, Pf, Fwt, $wt } from "/$bunfs/root/chunk-gtvpf8q6.js";
import { UGr, ACn } from "/$bunfs/root/chunk-p5ycq8v2.js";
import { qre, V8 } from "/$bunfs/root/chunk-fhrecv9m.js";
import { pme } from "/$bunfs/root/chunk-80fdvzwc.js";
import { p7n } from "/$bunfs/root/chunk-nmxv13n0.js";
import { e2r, GQl, zQl, Ypa, MJt } from "/$bunfs/root/chunk-hftskd6q.js";
import { UJ } from "/$bunfs/root/chunk-3kn5camk.js";
import { wEr, XCs, bEr, JCs, QCs, kEr, lji } from "/$bunfs/root/chunk-grcaebgr.js";
import { Rvl } from "/$bunfs/root/chunk-6fm48fdz.js";
import { Ign, V1i, zVn, q1i, Ovl, Y1i, Ivl } from "/$bunfs/root/chunk-0zfgvn16.js";
import { X1i, Mvl, Dvl, J1i } from "/$bunfs/root/chunk-6drgqphm.js";
import { ZCs } from "/$bunfs/root/chunk-3rep0nec.js";
import { F1e, Eji, uRs, MEr } from "/$bunfs/root/chunk-ap85775a.js";
import { zgn, Tji, oqn, rqn, Kgn, Nxo } from "/$bunfs/root/chunk-grkv13wm.js";
import { wRn } from "/$bunfs/root/chunk-41wbve57.js";
import { ZG, kd } from "/$bunfs/root/chunk-dv2ayfr5.js";
import { Qwd } from "/$bunfs/root/chunk-a75vhypm.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { Ce } from "/$bunfs/root/chunk-s6w0h16s.js";
import { C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { randomBytes as It, randomUUID as Pt } from "crypto";
import { createServer as xt } from "http";
import { parse as $t } from "url";
var ft = "require_connector_block_on_plugin_servers";
async function Re(e, r, i) {
  let n = p7n();
  if (n !== null) return n.assertSignInClearOfConnectorBlock(e, r, i);
  He(r);
}
function _e(e, r, i, n) {
  let h = p7n();
  if (h !== null) return h.assertSentHeadersClearOfConnectorBlock(e, r, i, n);
  He(r);
}
function He(e) {
  if ((e.pluginSource !== void 0 || e.agentSource === "plugin") && lrn(ft) !== !1)
    throw new A(
      "Could not check this MCP server against your organization's connector settings, so the sign-in was stopped.",
      "MCP OAuth refused: connector check failed",
    );
}
import { homedir as pt } from "os";
import { isAbsolute as mt } from "path";
function je(e) {
  switch (e) {
    case "projectSettings":
    case "localSettings":
      return "repo";
    case "plugin":
    case "additionalDirectory":
      return "thirdParty";
    case "userSettings":
    case "flagSettings":
    case "policySettings":
    case "built-in":
      return "operator";
    default:
      return e;
  }
}
function _t(e) {
  switch (e) {
    case "project":
    case "local":
      return "repo";
    case "user":
    case "dynamic":
    case "enterprise":
    case "claudeai":
    case "managed":
    case "agent":
      return "operator";
    default:
      return e;
  }
}
function gt(e) {
  return _t(e.scope) === "repo" || (e.agentSource !== void 0 && je(e.agentSource) === "repo");
}
function St(e, r) {
  if (r !== void 0) return !0;
  if (e.scope === "project" || PUe(e) !== void 0) return !0;
  return e.agentSource !== void 0 && je(e.agentSource) !== "operator";
}
async function vt(e, r) {
  if (!r.headersHelper) return null;
  let i = typeof r.pluginPath === "string" && mt(r.pluginPath) ? r.pluginPath : void 0;
  try {
    Ge(e, "Executing headersHelper to get dynamic headers");
    let n = PUe(r),
      h =
        n !== void 0 || (r.scope !== void 0 && gt({ scope: r.scope, agentSource: r.agentSource })),
      g = DGt(r),
      k = n ?? r.declaredIn,
      v = await UGr({
        command: r.headersHelper,
        isRepoResidentConfig: h,
        repoResidentOrigin: k,
        cwd:
          i ??
          (h
            ? (g ?? r.declaredIn ?? ke())
            : r.scope === "dynamic" && r.agentSource === void 0
              ? ((fP() ? null : g) ?? ke())
              : ot()),
        scrubCredentialEnv: St(r, i),
        pluginId: r.pluginSource,
        readEnvAsStarts: (_) => UJ(r, _),
        env: {
          CLAUDE_CODE_MCP_SERVER_NAME: e,
          CLAUDE_CODE_MCP_SERVER_URL: r.url,
          ...(i && { CLAUDE_PLUGIN_ROOT: i }),
        },
      });
    if (v.ok)
      return (
        Ge(e, `Successfully retrieved ${Object.keys(v.headers).length} headers from headersHelper`),
        c("mcp_headers_helper"),
        v.headers
      );
    if (v.reason === "missing_trust") {
      let _ = k === pqe() && k !== ke() && !ED() ? k : null,
        T =
          _ === null
            ? "this workspace has no persisted trust"
            : "the folder that this session was launched in has no persisted trust (the session has moved and still reads that folder's .mcp.json)",
        R = ED()
          ? `${BFe}, so add the server at user scope or in a managed MCP config instead`
          : _ !== null
            ? _ === pt()
              ? "it is the home directory, whose trust is session-only, so launch from a project directory you have trusted"
              : `set projects[${ACn(YN(_))}].hasTrustDialogAccepted to true in ${Gz()}`
            : KD()
              ? "not available to a session rooted at the home directory without a person present (home trust is session-only): run Claude Code interactively here and accept the trust dialog for that session, or work from a project directory you have trusted"
              : `accept the trust dialog here once interactively, or set projects[${ACn(YN())}].hasTrustDialogAccepted in ${Gz()}`;
      if ((Ge(e, `headersHelper not run: ${T}; ${R}.`), ye() && Fen(`mcp headersHelper ${e}`)))
        zb(`MCP server '${ho(e)}': headersHelper not run \u2014 ${T}; ${R}.
`);
      return (
        l("tengu_mcp_headersHelper_missing_trust", {}),
        a("mcp_headers_helper", "missing_trust"),
        null
      );
    }
    throw (m("mcp_headers_helper", v.reason), Error(yt(e, v.reason)));
  } catch (n) {
    return (
      fc(e, `Error getting headers from headersHelper: ${d(n)}`),
      t(`Error getting MCP headers from headersHelper for server '${e}': ${d(n)}`, {
        level: "error",
      }),
      null
    );
  }
}
function kt(e) {
  let r,
    i = {},
    n = [];
  for (let [h, g] of Object.entries(e ?? {})) {
    if (typeof g === "string" && g.includes("${")) r ??= qre();
    let { expanded: k, missingVars: v } = V8(g, void 0, void 0, { remoteSink: !0, blankList: r });
    (i[h] = k), n.push(...v);
  }
  return { staticHeaders: i, missingVars: n };
}
function yt(e, r) {
  switch (r) {
    case "exec_failed":
      return `headersHelper for MCP server '${e}' did not return a valid value`;
    case "parse_failed":
      return `headersHelper for MCP server '${e}' did not return valid JSON`;
    case "non_object":
      return `headersHelper for MCP server '${e}' must return a JSON object with string key-value pairs`;
    case "non_string_value":
      return `headersHelper for MCP server '${e}' returned a non-string header value`;
  }
}
async function jVn(e, r, i) {
  let { staticHeaders: n, missingVars: h } = UJ(r, () => kt(r.headers));
  if (h.length > 0)
    Ge(e, `Header values reference unset environment variables: ${C(h).join(", ")}`);
  let g = await vt(e, r);
  if (r.headersHelper && g === null) i?.();
  let k = { ...n, ...g };
  if (
    Ust() &&
    (UZn() || URL.parse(r.url)?.hostname === wRn.host) &&
    !Object.keys(k).some((v) => v.toLowerCase() === wRn.name.toLowerCase())
  )
    k[wRn.name] = wRn.value;
  return k;
}
function ie(e, r, i, n = !1) {
  let h;
  return async (g, k) => {
    let v = (k?.method ?? "GET").toUpperCase() === "GET",
      _ = g;
    for (let T = 0; ; T++) {
      if (!Ee(r, _)) return await i(_, k);
      h ??= Ke(e, r, n);
      let R = new Headers(await h);
      if (!n) _e(e, r, Object.fromEntries(R), String(_));
      new Headers(k?.headers).forEach((M, F) => R.set(F, M));
      let O = await i(_, { ...k, headers: R, redirect: "manual" }),
        U = O.headers.get("location");
      if (!(O.status >= 300 && O.status < 400) || !U || T === zgn) return O;
      let P = new URL(U, _);
      if (
        !(v
          ? P.protocol === "https:" || P.protocol === "http:"
          : (O.status === 307 || O.status === 308) && Ee(r, P))
      )
        return O;
      _ = P;
    }
  };
}
async function Be(e, r, i) {
  if (p7n()?.isHelperJudgedBeforeSignIn(e, r)) _e(e, r, await jVn(e, r)), i?.throwIfAborted();
}
async function Xe(e, r, i) {
  return Ee(r, i) ? Object.fromEntries(await Ke(e, r, !0)) : {};
}
function We(e, { mayMoveToHttps: r }) {
  let i = r ? oqn : EV;
  return {
    beforeRedirect: (n) => {
      if (!i(Uae(n), e))
        throw (
          m("mcp_oauth_redirect_guard", "not_same_origin"),
          Error("Refused a redirect to another origin")
        );
    },
    adapter: "http",
  };
}
function Ee(e, r) {
  return (!!e.headers || !!e.headersHelper) && EV(String(r), e.url);
}
async function Ke(e, r, i) {
  let n = await jVn(e, r);
  if (!i) _e(e, r, n);
  let h = new Headers();
  for (let [g, k] of Object.entries(n)) h.set(g, k);
  return (h.delete("authorization"), KVn(r.headers, Object.fromEntries(h)), h);
}
function Ve(e, r) {
  let i = typeof e.pluginSource === "string" ? e.pluginSource : void 0;
  return {
    scope: me(qQo().safeParse(e.scope).data),
    isPlugin: e.pluginSource !== void 0,
    plugin_marketplace_kind: me(
      i === void 0 ? void 0 : (Pw(i) ?? (Rr(i) === Zr ? "builtin" : "marketplace")),
    ),
    has_config_client_id: Boolean(e.oauth?.clientId),
    redirect_kind: p(r ? "custom" : "loopback"),
  };
}
var At = 30000,
  wt = "urn:ietf:params:oauth:grant-type:token-exchange",
  Je = "urn:ietf:params:oauth:grant-type:jwt-bearer",
  qe = "urn:ietf:params:oauth:token-type:id-jag",
  Tt = "urn:ietf:params:oauth:token-type:id_token";
function Ye(e, r) {
  let i = Kgn((n, h) => (r?.() ?? fetch)(n, h));
  return async (n, h) => {
    let g = AbortSignal.timeout(At),
      k = e ? AbortSignal.any([g, e]) : g,
      v = { ...h, ...hd({ url: String(n) }), signal: k };
    try {
      return await i(n, v);
    } catch (_) {
      $wt(_, n);
    }
  };
}
var ge = Ye();
function oe(e) {
  try {
    return new URL(e).href.replace(/\/$/, "");
  } catch {
    return e.replace(/\/$/, "");
  }
}
class Y extends Error {
  shouldClearIdToken;
  constructor(e, r) {
    super(e);
    (this.name = "XaaTokenExchangeError"), (this.shouldClearIdToken = r);
  }
}
var Ct =
  /"(access_token|refresh_token|id_token|assertion|subject_token|client_secret)"\s*:\s*"[^"]*"/g;
function ue(e) {
  return (typeof e === "string" ? e : y(e)).replace(Ct, (i, n) => `"${n}":"[REDACTED]"`);
}
var Ot = f(() =>
    u({
      access_token: o().optional(),
      issued_token_type: o().optional(),
      expires_in: yfe.number().optional(),
      scope: o().optional(),
    }),
  ),
  Rt = f(() =>
    u({
      access_token: o().min(1),
      token_type: o().default("Bearer"),
      expires_in: yfe.number().optional(),
      scope: o().optional(),
      refresh_token: o().optional(),
    }),
  );
async function Et(e, r) {
  let i;
  try {
    i = await oRs(e, void 0, r?.fetchFn ?? ge);
  } catch (n) {
    if ($e(n) || F1e(n)) throw n;
    let h = n instanceof Error ? /^HTTP (\d{3}) /.exec(n.message)?.[1] : void 0;
    throw Error(
      `XAA: PRM discovery failed for ${Pf(e)} (${h ? `HTTP ${h}` : n instanceof Error ? n.name : typeof n})`,
    );
  }
  if (!i.resource || !i.authorization_servers?.[0])
    throw Error("XAA: PRM discovery failed: PRM missing resource or authorization_servers");
  if (oe(i.resource) !== oe(e))
    throw Error(
      `XAA: PRM discovery failed: PRM resource mismatch: expected ${Pf(e)}, got ${Pf(i.resource)}`,
    );
  return { resource: i.resource, authorization_servers: i.authorization_servers };
}
async function Ut(e, r) {
  let i;
  try {
    i = await QVn(e, { fetchFn: r?.fetchFn ?? ge, skipIssuerValidation: !0 });
  } catch (n) {
    if ($e(n) || F1e(n)) throw n;
    let h = n instanceof Error ? /^HTTP (\d{3}) /.exec(n.message)?.[1] : void 0;
    throw new A(
      `XAA: AS metadata discovery failed (${h ? `HTTP ${h}` : n instanceof Error ? n.name : typeof n})`,
      "XAA: AS metadata discovery failed",
    );
  }
  if (!i?.issuer || !i.token_endpoint)
    throw Error(`XAA: AS metadata discovery failed: no valid metadata at ${Pf(e)}`);
  if (oe(i.issuer) !== oe(e))
    throw Error(
      `XAA: AS metadata discovery failed: issuer mismatch: expected ${Pf(e)}, got ${Pf(i.issuer)}`,
    );
  if (!URL.canParse(i.token_endpoint) || new URL(i.token_endpoint).protocol !== "https:")
    throw Error(`XAA: refusing non-HTTPS token endpoint: ${Pf(i.token_endpoint)}`);
  return {
    issuer: i.issuer,
    token_endpoint: i.token_endpoint,
    grant_types_supported: i.grant_types_supported,
    token_endpoint_auth_methods_supported: i.token_endpoint_auth_methods_supported,
  };
}
async function Mt(e) {
  let r = e.fetchFn ?? ge,
    i = new URLSearchParams({
      grant_type: wt,
      requested_token_type: qe,
      audience: e.audience,
      resource: e.resource,
      subject_token: e.idToken,
      subject_token_type: Tt,
      client_id: e.clientId,
    });
  if (e.clientSecret) i.set("client_secret", e.clientSecret);
  let n = await r(e.tokenEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: i,
  });
  if (!n.ok) {
    let v = ue(await n.text()).slice(0, 200),
      _ = n.status < 500;
    throw new Y(`XAA: token exchange failed: HTTP ${n.status}: ${v}`, _);
  }
  let h;
  try {
    h = await n.json();
  } catch {
    throw new Y(
      `XAA: token exchange returned non-JSON (captive portal?) at ${Pf(e.tokenEndpoint)}`,
      !1,
    );
  }
  let g = Ot().safeParse(h);
  if (!g.success)
    throw new Y(`XAA: token exchange response did not match expected shape: ${ue(h)}`, !0);
  let k = g.data;
  if (!k.access_token)
    throw new Y(`XAA: token exchange response missing access_token: ${ue(k)}`, !0);
  if (k.issued_token_type !== qe)
    throw new Y(
      `XAA: token exchange returned unexpected issued_token_type: ${k.issued_token_type}`,
      !0,
    );
  return { jwtAuthGrant: k.access_token, expiresIn: k.expires_in, scope: k.scope };
}
async function bt(e) {
  let r = e.fetchFn ?? ge,
    i = e.authMethod ?? "client_secret_basic",
    n = new URLSearchParams({ grant_type: Je, assertion: e.assertion }),
    h = { "Content-Type": "application/x-www-form-urlencoded" };
  if (i === "client_secret_basic") {
    let _ = Buffer.from(
      `${encodeURIComponent(e.clientId)}:${encodeURIComponent(e.clientSecret)}`,
    ).toString("base64");
    (h.Authorization = `Basic ${_}`), uG().record(_);
  } else n.set("client_id", e.clientId), n.set("client_secret", e.clientSecret);
  uG().record(e.clientSecret), uG().record(e.assertion);
  let g = await r(e.tokenEndpoint, { method: "POST", headers: h, body: n });
  if (!g.ok) {
    let _ = ue(await g.text()).slice(0, 200);
    throw Error(`XAA: jwt-bearer grant failed: HTTP ${g.status}: ${_}`);
  }
  let k;
  try {
    k = await g.json();
  } catch {
    throw Error(
      `XAA: jwt-bearer grant returned non-JSON (captive portal?) at ${Pf(e.tokenEndpoint)}`,
    );
  }
  let v = Rt().safeParse(k);
  if (!v.success) throw Error(`XAA: jwt-bearer response did not match expected shape: ${ue(k)}`);
  return v.data;
}
async function Ue(e, r, i = "xaa", n) {
  let h = Ye(n, r.runtimeFetch);
  Ge(i, `XAA: discovering PRM for ${Pf(e)}`);
  let g = await Et(e, { fetchFn: h });
  Ge(
    i,
    `XAA: discovered resource=${Pf(g.resource)} ASes=[${g.authorization_servers.map(Pf).join(", ")}]`,
  );
  let k = r.pinnedAuthorizationServer,
    v =
      k === void 0
        ? g.authorization_servers
        : g.authorization_servers.filter((P) => oe(P) === oe(k));
  if (k !== void 0 && v.length === 0)
    throw new A(
      `XAA: authorization server changed: signed in with ${Pf(k)}, server now names [${g.authorization_servers.map(Pf).join(", ")}]. If this move is expected, run \`claude mcp remove\` for this server and add it again with its client secret.`,
      "XAA: authorization server changed",
    );
  let _,
    T = [];
  for (let P of v) {
    let I;
    try {
      I = await Ut(P, { fetchFn: h });
    } catch (M) {
      if (n?.aborted || F1e(M)) throw M;
      T.push(`${Pf(P)}: ${M instanceof Error ? M.message : String(M)}`);
      continue;
    }
    if (I.grant_types_supported && !I.grant_types_supported.includes(Je)) {
      T.push(
        `${Pf(P)}: does not advertise jwt-bearer grant (supported: ${I.grant_types_supported.join(", ")})`,
      );
      continue;
    }
    _ = I;
    break;
  }
  if (!_)
    throw new A(
      `XAA: no authorization server supports jwt-bearer. Tried: ${T.join("; ")}`,
      `XAA: no authorization server supports jwt-bearer (tried ${v.length})`,
    );
  let R = _.token_endpoint_auth_methods_supported,
    O =
      R && !R.includes("client_secret_basic") && R.includes("client_secret_post")
        ? "client_secret_post"
        : "client_secret_basic";
  Ge(i, `XAA: AS issuer=${Pf(_.issuer)} token_endpoint=${Pf(_.token_endpoint)} auth_method=${O}`),
    Ge(i, "XAA: exchanging id_token for ID-JAG at IdP");
  let U = await Mt({
    tokenEndpoint: r.idpTokenEndpoint,
    audience: _.issuer,
    resource: g.resource,
    idToken: r.idpIdToken,
    clientId: r.idpClientId,
    clientSecret: r.idpClientSecret,
    fetchFn: h,
  });
  Ge(i, "XAA: ID-JAG obtained"), Ge(i, "XAA: exchanging ID-JAG for access_token at AS");
  let x = await bt({
    tokenEndpoint: _.token_endpoint,
    assertion: U.jwtAuthGrant,
    clientId: r.clientId,
    clientSecret: r.clientSecret,
    authMethod: O,
    fetchFn: h,
  });
  return (Ge(i, "XAA: access_token obtained"), { ...x, authorizationServerUrl: _.issuer });
}
var Ie = 30000,
  Dt = 500,
  Ze = 600000,
  Ft = new Set([...Aue, ...P7, "ETIMEDOUT"]);
function Lt(e) {
  if ($e(e)) return !0;
  if (e instanceof Error && e.name === "TimeoutError") return !0;
  let r = mh(e);
  return r !== null && Ft.has(r.code);
}
function Pe(e) {
  let r = e;
  return (r?.name === "ZodError" || r?.name === "$ZodError") && Array.isArray(r?.issues);
}
var Qe = new Set(Object.values($ee)),
  Nt = ["authorization_pending", "expired_token", "slow_down"],
  zt = [...Object.values($ee), ...Nt];
function iLd(e) {
  let r = zt.find((i) => i === e);
  return me(r) ?? w("other");
}
function aLd(e, r) {
  let i =
    r instanceof Error
      ? `${e}
${r.message}`
      : e;
  if (r instanceof Xpe) return "issuer_echo_denied";
  if (r instanceof Net)
    return r.kind === "metadata" ? "issuer_echo_mismatch" : "issuer_response_mismatch";
  if (r instanceof nRs) return "dcr_rejected";
  if (
    i.includes("dynamic client registration") ||
    (r instanceof Jpe && r.code === "invalid_client_metadata")
  )
    return "dcr_failed";
  if (
    (i.includes("trying to load") && i.includes("metadata")) ||
    i.includes("Incompatible auth server")
  )
    return "discovery_failed";
  if (r instanceof Jpe) return "dcr_rejected";
  if (i.includes("Issuer mismatch in authorization server metadata")) return "issuer_echo_mismatch";
  if (i.includes("Issuer mismatch in authorization response")) return "issuer_response_mismatch";
  let n = b(r) ?? b(r instanceof Error ? r.cause : void 0);
  if (n && F8o.has(n)) return "network_failed";
  return "sdk_auth_failed";
}
var Me = 5;
function vvl(e) {
  return Pf(e.origin + e.pathname) + YQl(e);
}
var Ht = new Set(["invalid_refresh_token", "expired_refresh_token", "token_expired"]);
async function Evl(e) {
  if (!e.ok) return e;
  let r = await e.text(),
    i;
  try {
    i = te(r);
  } catch {
    return new Response(r, e);
  }
  if (Bgn.safeParse(i).success) return new Response(r, e);
  let n = jgn.safeParse(i);
  if (!n.success) return new Response(r, e);
  let h = Ht.has(n.data.error)
    ? {
        error: "invalid_grant",
        error_description:
          n.data.error_description ?? `Server returned non-standard error code: ${n.data.error}`,
      }
    : n.data;
  return new Response(y(h), { status: 400, statusText: "Bad Request", headers: e.headers });
}
function cEr(e) {
  return Eji(async (r, i) => {
    try {
      return await et(e, r, i);
    } catch (n) {
      if (i?.signal?.aborted || !Lt(n)) throw n;
      return (await G(Dt, i?.signal ?? void 0), await et(e, r, i));
    }
  }, e.url);
}
async function et(e, r, i) {
  let n = MEr(e, fetch),
    h = Kgn((O, U) => (n ?? fetch)(O, U)),
    g = AbortSignal.timeout(Ie),
    k = i?.method?.toUpperCase() === "POST",
    v = hd({ url: String(r) });
  if (!i?.signal) {
    let O;
    try {
      O = await h(r, { ...i, ...v, signal: g });
    } catch (U) {
      $wt(U, r);
    }
    return k ? Evl(O) : O;
  }
  let _ = new AbortController(),
    T = () => _.abort();
  i.signal.addEventListener("abort", T), g.addEventListener("abort", T);
  let R = () => {
    i.signal?.removeEventListener("abort", T), g.removeEventListener("abort", T);
  };
  if (i.signal.aborted) _.abort();
  try {
    let O = await h(r, { ...i, ...v, signal: _.signal });
    return (R(), k ? Evl(O) : O);
  } catch (O) {
    R(), $wt(O, r);
  }
}
async function ve(e, r, i) {
  let {
    configuredMetadataUrl: n,
    fetchFn: h,
    resourceMetadataUrl: g,
    serverConfigForAnalytics: k,
  } = i;
  if (n) {
    if (!n.startsWith("https://"))
      throw Error(`authServerMetadataUrl must use https:// (got: ${Pf(n)})`);
    let _ = await h(n, { headers: { Accept: "application/json" } });
    if (_.ok) {
      let T;
      try {
        T = await _.json();
      } catch {
        throw Error(`Configured auth server metadata at ${Pf(n)} is not valid JSON`);
      }
      return Ugn.parse(T);
    }
    throw Error(`HTTP ${_.status} fetching configured auth server metadata from ${Pf(n)}`);
  }
  try {
    let { authorizationServerUrl: _, authorizationServerMetadata: T } = await rRs(r, {
      fetchFn: h,
      ...(g && { resourceMetadataUrl: g }),
      skipIssuerMetadataValidation: !0,
    });
    if (T)
      return (
        uEr({
          serverName: e,
          site: "rfc9728_chain",
          expectedIssuer: _,
          receivedIssuer: T.issuer,
          serverConfig: k,
        }),
        T
      );
  } catch (_) {
    if (F1e(_)) throw _;
    if (_ instanceof Xpe) throw _;
    Ge(e, `RFC 9728 discovery failed, falling back: ${Fwt(_, r)}`);
  }
  let v = new URL(r);
  if (v.pathname === "/") return;
  try {
    let _ = await QVn(v, { fetchFn: h, skipIssuerValidation: !0 });
    if (_)
      uEr({
        serverName: e,
        site: "legacy_path_fallback",
        expectedIssuer: v.href,
        receivedIssuer: _.issuer,
        serverConfig: k,
      });
    return _;
  } catch (_) {
    if (_ instanceof Xpe) throw _;
    Ge(e, `Path-aware auth server discovery failed: ${Fwt(_, r)}`);
    return;
  }
}
class Xpe extends A {
  expected;
  received;
  constructor(e, r) {
    super(
      `Issuer echo cross-origin mismatch (RFC 8414 \xA73.3): expected ${y(e)}, received ${y(r)}`,
      "issuer echo cross-origin mismatch (RFC 8414 \xA73.3)",
      "issuer_echo_denied",
    );
    this.expected = e;
    this.received = r;
    this.name = "IssuerEchoCrossOriginError";
  }
}
function Se() {
  try {
    return S("tengu_mcp_issuer_strict_echo", !1) === !0;
  } catch {
    return !1;
  }
}
function jt(e, r) {
  return r === e || (e.endsWith("/") && r === e.slice(0, -1));
}
function Ae(e) {
  try {
    let r = new URL(e);
    if ((r.protocol === "https:" || r.protocol === "http:") && r.origin !== "null") return r;
  } catch {}
  return;
}
function Bt(e, r) {
  let i = Ae(e),
    n = Ae(r);
  if (!i || !n) return "unparseable";
  if (
    i.username !== "" ||
    i.password !== "" ||
    n.username !== "" ||
    n.password !== "" ||
    n.search !== "" ||
    n.hash !== ""
  )
    return "cross_origin";
  return i.origin === n.origin ? "same_origin" : "cross_origin";
}
function Xt(e, r) {
  let i = Ae(e),
    n = Ae(r);
  if (!i || !n) return [];
  let h = [];
  if (i.protocol !== n.protocol) h.push("scheme");
  if (i.username !== n.username || i.password !== n.password) h.push("userinfo");
  if (i.hostname !== n.hostname) h.push("host");
  if (i.port !== n.port) h.push("port");
  if (i.pathname !== n.pathname) h.push("path");
  if (i.search !== n.search) h.push("query");
  if (i.hash !== n.hash) h.push("fragment");
  if (h.length === 0) h.push("normalization_only");
  return h;
}
function uEr({ serverName: e, site: r, expectedIssuer: i, receivedIssuer: n, serverConfig: h }) {
  if (i === void 0) return;
  if (n !== void 0 && jt(i, n)) return;
  let g = n === void 0 ? "unparseable" : Bt(i, n),
    k = Se() ? "enforce" : "observe",
    v = k === "enforce" && g !== "same_origin";
  try {
    let _ = n === void 0 ? ["issuer_missing"] : Xt(i, n),
      T = h ? pme(h) : void 0,
      R = h ? ZW(e, rY(e, h)) : void 0;
    l("tengu_mcp_oauth_issuer_echo_mismatch", {
      site: p(r),
      mode: p(k),
      originRelation: p(g),
      outcome: v ? w("denied") : w("proceeded"),
      ...(_.length > 0 && { mismatchFacets: Gl(_) }),
      expectedIssuerHash: po(i),
      ...(n !== void 0 && { receivedIssuerHash: po(n) }),
      ...(T && { mcpServerBaseUrl: T }),
      ...(R && { mcpServerName: R }),
    });
  } catch (_) {
    try {
      Ge(e, `issuer-echo telemetry failed: ${d(_)}`);
    } catch {}
  }
  if (v) throw new Xpe(i, n);
}
class Tvl extends WU {
  serverName;
  constructor(e) {
    super("Authentication required; client registration is deferred until the user authenticates");
    this.serverName = e;
    this.name = "McpClientRegistrationDeferredError";
  }
}
class WVn extends Error {
  constructor() {
    super("Authentication was cancelled");
    this.name = "AuthenticationCancelledError";
  }
}
function xe(e) {
  try {
    let r = new URL(e);
    return `${r.protocol}//${r.hostname}`;
  } catch {
    return e;
  }
}
function st(e) {
  let r = xe(e);
  return r === "http://127.0.0.1" || r === "http://localhost";
}
function tt(e) {
  if (!e?.clientId || !e.redirectUri || !st(e.redirectUri)) return;
  let r = Number(new URL(e.redirectUri).port);
  return r && e.redirectUri.replace("//127.0.0.1:", "//localhost:") === ZCs(r) ? r : void 0;
}
function it() {
  return s.MCP_OAUTH_CLIENT_METADATA_URL || cis;
}
function be(e) {
  if (!st(e)) return !1;
  try {
    return new URL(e).pathname === "/callback";
  } catch {
    return !1;
  }
}
function Wt(e) {
  return e !== void 0 && (e === cis || e === it());
}
function d2d(e) {
  return lt().oauthCallbackSubmitters.get(e);
}
function c2d(e, r) {
  let i = lt().activeOAuthFlows;
  i.set(e, r),
    r
      .finally(() => {
        if (i.get(e) === r) i.delete(e);
      })
      .catch(() => {});
}
function u2d(e) {
  return lt().activeOAuthFlows.get(e);
}
async function VCs(e, r) {
  let i = Hu(e, r),
    n = (await Vo().readAsync())?.mcpOAuth?.[i];
  if (!n || _Qr(e) || n.accessToken || n.refreshToken || MJt(n.discoveryState)) return;
  try {
    await Vo().mutate((h) => {
      let g = h.mcpOAuth?.[i];
      if (!g || g.accessToken || g.refreshToken || MJt(g.discoveryState)) return h;
      let k = { ...h.mcpOAuth };
      return (delete k[i], { ...h, mcpOAuth: k });
    });
  } catch (h) {
    Ge(e, `clear tokenless stub failed: ${d(h)}`);
  }
}
async function rt({
  serverName: e,
  endpoint: r,
  token: i,
  tokenTypeHint: n,
  clientId: h,
  clientSecret: g,
  accessToken: k,
  authMethod: v = "client_secret_basic",
  configuredHeaders: _,
  checkAddress: T,
}) {
  let R = new URLSearchParams();
  R.set("token", i), R.set("token_type_hint", n);
  let O = { ..._, "Content-Type": "application/x-www-form-urlencoded" },
    U = Object.keys(_).length > 0,
    x = Tji() || U ? We(r, { mayMoveToHttps: !U }) : void 0,
    P = T
      ? {
          adapter: "http",
          beforeRedirect: (I) => {
            x?.beforeRedirect(I), T(I.href ?? "");
          },
        }
      : (x ?? {});
  if (h && g)
    if (v === "client_secret_post") R.set("client_id", h), R.set("client_secret", g);
    else {
      let I = Buffer.from(`${encodeURIComponent(h)}:${encodeURIComponent(g)}`).toString("base64");
      (O.Authorization = `Basic ${I}`), uG().record(I);
    }
  else if (h) R.set("client_id", h);
  else Ge(e, `No client_id available for ${n} revocation - server may reject`);
  try {
    T?.(r),
      await On.post(r, R, { headers: O, ...P, timeout: Ie }),
      Ge(e, `Successfully revoked ${n}`);
  } catch (I) {
    if (On.isAxiosError(I) && I.response?.status === 401 && k)
      Ge(e, `Got 401, retrying ${n} revocation with Bearer auth`),
        R.delete("client_id"),
        R.delete("client_secret"),
        T?.(r),
        await On.post(r, R, { headers: { ...O, Authorization: `Bearer ${k}` }, ...P, timeout: Ie }),
        Ge(e, `Successfully revoked ${n} with Bearer auth`);
    else throw I;
  }
}
async function f2d(e, r) {
  let n = (await Vo().readAsync())?.mcpOAuth?.[Hu(e, r)];
  if (!n?.accessToken && !n?.refreshToken) return;
  return {
    accessToken: n.accessToken || void 0,
    refreshToken: n.refreshToken,
    clientId: n.clientId,
    clientSecret: n.clientSecret,
    ...(n.discoveryState && { discoveryState: e2r(n.discoveryState) }),
  };
}
async function at(e, r, i) {
  let n = uG();
  n.record(i.accessToken), n.record(i.refreshToken), n.record(i.clientSecret);
  let h;
  try {
    await Re(e, r);
    let g = i.discoveryState?.authorizationServerUrl ?? r.url,
      k = await ve(e, g, {
        configuredMetadataUrl: MJt(i.discoveryState) ? void 0 : r.oauth?.authServerMetadataUrl,
        fetchFn: ie(e, r, cEr(r), !0),
        serverConfigForAnalytics: r,
      });
    if (!k) Ge(e, "No OAuth metadata found"), (h = "no_metadata");
    else {
      let v = "revocation_endpoint" in k ? k.revocation_endpoint : null;
      if (!v) Ge(e, "Server does not support token revocation"), (h = "no_revocation_endpoint");
      else if (!rqn(String(v)))
        Ge(e, "The revocation endpoint is not http(s), so no token is revoked there"),
          m("mcp_oauth_redirect_guard", "not_web_address"),
          (h = "revocation_endpoint_not_web");
      else {
        let _ = String(v),
          T = await Xe(e, r, _),
          R =
            ("revocation_endpoint_auth_methods_supported" in k
              ? k.revocation_endpoint_auth_methods_supported
              : void 0) ??
            ("token_endpoint_auth_methods_supported" in k
              ? k.token_endpoint_auth_methods_supported
              : void 0),
          O =
            R && !R.includes("client_secret_basic") && R.includes("client_secret_post")
              ? "client_secret_post"
              : "client_secret_basic";
        if ((Ge(e, `Revoking tokens via ${Pf(_)} (${O})`), i.refreshToken))
          try {
            await rt({
              serverName: e,
              endpoint: _,
              token: i.refreshToken,
              tokenTypeHint: "refresh_token",
              clientId: i.clientId,
              clientSecret: i.clientSecret,
              accessToken: i.accessToken,
              authMethod: O,
              configuredHeaders: T,
              checkAddress: uRs(r),
            });
          } catch (U) {
            Ge(e, `Failed to revoke refresh token: ${d(U)}`), (h = "server_revoke_failed");
          }
        if (i.accessToken)
          try {
            await rt({
              serverName: e,
              endpoint: _,
              token: i.accessToken,
              tokenTypeHint: "access_token",
              clientId: i.clientId,
              clientSecret: i.clientSecret,
              accessToken: i.accessToken,
              authMethod: O,
              configuredHeaders: T,
              checkAddress: uRs(r),
            });
          } catch (U) {
            Ge(e, `Failed to revoke access token: ${d(U)}`), (h = "server_revoke_failed");
          }
      }
    }
  } catch (g) {
    Ge(e, `Failed to revoke tokens: ${d(g)}`),
      (h = g instanceof Xpe ? "issuer_echo_denied" : "server_revoke_failed");
  }
  return h;
}
async function p2d(e, r, i) {
  let n;
  try {
    let h = (await Vo().readAsync())?.mcpOAuth?.[Hu(e, r)],
      g = {
        ...i,
        accessToken: i.accessToken && i.accessToken !== h?.accessToken ? i.accessToken : void 0,
        refreshToken:
          i.refreshToken && i.refreshToken !== h?.refreshToken ? i.refreshToken : void 0,
      };
    if (!g.accessToken && !g.refreshToken) {
      Ge(e, "No replaced tokens to revoke"), c("mcp_oauth_revoke");
      return;
    }
    n = await at(e, r, g);
  } catch (h) {
    Ge(e, `Failed to revoke replaced tokens: ${d(h)}`), (n = "server_revoke_failed");
  }
  if (n) a("mcp_oauth_revoke", n);
  else c("mcp_oauth_revoke");
}
async function m2d(e, r, { preserveStepUpState: i = !1 } = {}) {
  let n = Hu(e, r);
  await using h = await Ovl(e, n);
  K1t();
  using g = V1i(n);
  let k = Vo(),
    v = await hz();
  if (v === _i)
    return (
      Ge(e, "Could not read the credential store to clear tokens"),
      m("mcp_oauth_revoke", "local_read_failed"),
      { cleared: !1, reason: "credential_store_failed" }
    );
  let _ = v?.mcpOAuth?.[n],
    T;
  if (_?.accessToken || _?.refreshToken)
    T = await at(e, r, {
      accessToken: _.accessToken || void 0,
      refreshToken: _.refreshToken,
      clientId: _.clientId,
      clientSecret: _.clientSecret,
      ...(_.discoveryState && { discoveryState: e2r(_.discoveryState) }),
    });
  else Ge(e, "No tokens to revoke");
  let R = !1;
  try {
    if (i && _ && (_.stepUpScope || _.discoveryState || _.clientId)) {
      let O = await k.mutate((U) => {
        let x = U.mcpOAuth?.[n];
        if (x?.accessToken !== _.accessToken || x?.clientId !== _.clientId) return U;
        return {
          ...U,
          mcpOAuth: {
            ...U.mcpOAuth,
            [n]: {
              serverName: e,
              serverUrl: r.url,
              accessToken: "",
              refreshToken: void 0,
              expiresAt: void 0,
              ...(_.clientId && {
                clientId: _.clientId,
                ...(!r.oauth?.clientId && { issuer: x?.issuer }),
                ...(_.redirectUri && { redirectUri: _.redirectUri }),
                ...(_.clientSecret !== void 0 && { clientSecret: _.clientSecret }),
              }),
              ...(_.stepUpScope && { stepUpScope: _.stepUpScope }),
              ...(_.discoveryState && {
                discoveryState: {
                  ...e2r(_.discoveryState),
                  resourceMetadataUrl: _.discoveryState.resourceMetadataUrl,
                  tokenlessRejectedAt: _.discoveryState.tokenlessRejectedAt,
                },
              }),
            },
          },
        };
      });
      (R = O.success),
        Ge(
          e,
          O.success
            ? "Preserved step-up auth state across revocation"
            : `clear local tokens failed: ${O.warning ?? "storage write failed"}`,
        );
    } else if (i) R = (await Avl(e, r)).success;
    else {
      let O = await Qwd(
        k,
        (U) => {
          if (!U.mcpOAuth?.[n]) return U;
          let { [n]: x, ...P } = U.mcpOAuth;
          return { ...U, mcpOAuth: P };
        },
        (U) => !!U.mcpOAuth?.[n],
      );
      if (!O.confirmed && O.reason === "keychain_unreadable")
        return (
          Ge(e, "Could not read the keychain to clear tokens"),
          m("mcp_oauth_revoke", "keychain_unreadable"),
          { cleared: !1, reason: "keychain_unreadable" }
        );
      R = O.confirmed;
    }
  } catch (O) {
    Ge(e, `clear local tokens failed: ${d(O)}`);
  }
  if (!R) T ??= "local_clear_failed";
  if ((N1e(e), T)) a("mcp_oauth_revoke", T);
  else c("mcp_oauth_revoke");
  return R ? { cleared: !0 } : { cleared: !1, reason: "credential_store_failed" };
}
async function Avl(e, r, i) {
  let n = Hu(e, r),
    h;
  using g = V1i(n);
  let k = await Vo().mutate((v) => {
    let _ = v.mcpOAuth?.[n];
    if (!_) return v;
    let T = { ...v.mcpOAuth };
    if (_.clientId && i?.preserveClientRegistration?.(_)) {
      if (!_.accessToken && !_.refreshToken) return v;
      (T[n] = { ..._, accessToken: "", refreshToken: void 0, expiresAt: 0, scope: void 0 }),
        (h = "tokens");
    } else if (i?.keepXaaPin && MJt(_.discoveryState))
      (T[n] = {
        serverName: _.serverName,
        serverUrl: _.serverUrl,
        accessToken: "",
        expiresAt: 0,
        discoveryState: _.discoveryState,
      }),
        (h = "all");
    else delete T[n], (h = "all");
    return { ...v, mcpOAuth: T };
  });
  if (h)
    Ge(
      e,
      h === "tokens"
        ? "Cleared stored tokens (preserved client registration)"
        : "Cleared stored tokens",
    );
  return k;
}
function ct(e, r, i, n) {
  if (i?.success) return;
  let h = n ? "mutate_rejected" : "storage_write_failed",
    g = n ? d(n) : (i?.warning ?? "storage write failed");
  Ge(e, `Token persist failed: ${g}`);
  let k = pme(r);
  l("tengu_mcp_oauth_token_persist_failed", {
    transportType: p(r.type),
    ...(k && { mcpServerBaseUrl: k }),
    reason: p(h),
  });
}
async function ae(e, r) {
  let i = Hu(e, r),
    n = await hz();
  if (n === _i || (r.oauth?.xaa && !n?.mcpOAuthClientConfig?.[i])) return _i;
  return MJt(n?.mcpOAuth?.[i]?.discoveryState);
}
async function Kt(e, r, i, n, h) {
  if (!r.oauth?.xaa) throw Error("XAA: oauth.xaa must be set");
  let g = iEt();
  if (!g)
    throw Error(
      "XAA: no IdP connection configured. Run 'claude mcp xaa setup --issuer <url> --client-id <id> --client-secret' to configure.",
    );
  let k = r.oauth?.clientId;
  if (!k) throw Error(`XAA: server '${e}' needs an AS client_id. Re-add with --client-id.`);
  let _ = (await Cvl(e, r))?.clientSecret;
  if (!_) {
    let U = Hu(e, r),
      x = Object.keys((await Vo().readAsync())?.mcpOAuthClientConfig ?? {}),
      P = NGo(r.headers ?? {});
    throw (
      Ge(e, `XAA: secret lookup miss. wanted=${U} have=[${x.join(", ")}] configHeaders=${y(P)}`),
      Error(`XAA: AS client secret not found for '${e}'. Re-add with --client-secret.`)
    );
  }
  if ((await ae(e, r)) === _i) throw new e1t(e);
  Ge(e, "XAA: starting cross-app access flow");
  let T = await QCs(g.issuer),
    R = (await bEr(g.issuer)) !== void 0,
    O = "idp_login";
  try {
    let U;
    try {
      U = await lji({
        idpIssuer: g.issuer,
        idpClientId: g.clientId,
        idpClientSecret: T,
        callbackPort: g.callbackPort,
        onAuthorizationUrl: i,
        skipBrowserOpen: h,
        abortSignal: n,
      });
    } catch (D) {
      if (n?.aborted) throw new WVn();
      throw D;
    }
    O = "discovery";
    let x = await kEr(g.issuer);
    (O = "token_exchange"), uG().record(_);
    let P = await ae(e, r);
    if (P === _i) throw new e1t(e);
    let I;
    try {
      I = await Ue(
        r.url,
        {
          clientId: k,
          clientSecret: _,
          idpClientId: g.clientId,
          idpClientSecret: T,
          idpIdToken: U,
          idpTokenEndpoint: x.token_endpoint,
          pinnedAuthorizationServer: P,
          runtimeFetch: () => MEr(r, fetch),
        },
        e,
        n,
      );
    } catch (D) {
      if (n?.aborted) throw new WVn();
      if (F1e(D))
        throw Object.assign(new A(`SDK auth failed: ${D.message}`, "SDK auth failed"), {
          cause: D,
        });
      let N = d(D);
      if (D instanceof Y) {
        if (D.shouldClearIdToken)
          await JCs(g.issuer), Ge(e, "XAA: cleared cached id_token after token-exchange failure");
      } else if (
        N.includes("PRM discovery failed") ||
        N.includes("AS metadata discovery failed") ||
        N.includes("no authorization server supports jwt-bearer") ||
        N.includes("authorization server changed")
      )
        O = "discovery";
      else if (N.includes("jwt-bearer")) O = "jwt_bearer";
      throw D;
    }
    let M = Hu(e, r),
      F = uG();
    F.record(I.access_token), F.record(I.refresh_token);
    let z, q;
    try {
      z = await Vo().mutate((D) => {
        let N = D.mcpOAuth?.[M];
        return {
          ...D,
          mcpOAuth: {
            ...D.mcpOAuth,
            [M]: {
              ...N,
              serverName: e,
              serverUrl: r.url,
              accessToken: I.access_token,
              refreshToken: I.refresh_token ?? N?.refreshToken,
              expiresAt: I.expires_in != null ? Date.now() + I.expires_in * 1000 : void 0,
              scope: I.scope,
              clientId: k,
              clientSecret: _,
              discoveryState: Ypa({
                previous: N?.discoveryState,
                issuedBy: I.authorizationServerUrl,
                interactiveSignIn: !0,
              }),
            },
          },
        };
      });
    } catch (D) {
      q = D;
    }
    if (z?.success) Ge(e, "XAA: tokens saved");
    else ct(e, r, z, q);
    l("tengu_mcp_oauth_flow_success", { authMethod: w("xaa"), idTokenCacheHit: R }),
      c("mcp_oauth_flow");
  } catch (U) {
    if (U instanceof WVn) throw U;
    throw (
      m("mcp_oauth_flow", "mcp_oauth_xaa_failed"),
      l("tengu_mcp_oauth_flow_failure", {
        authMethod: w("xaa"),
        xaaFailureStage: p(O),
        idTokenCacheHit: R,
      }),
      U
    );
  }
}
function nt(e) {
  return e === void 0 ? "no issuer" : Pf(e).slice(0, 100);
}
async function K1i(e, r, i, n, h) {
  if (!URL.canParse(r.url)) {
    m("mcp_oauth_flow", "mcp_oauth_no_valid_url");
    let M = "configError" in r && typeof r.configError === "string" ? r.configError : void 0;
    throw new A(
      M ||
        "This server's URL is missing or not a valid URL, so sign-in can't start. Fix the URL in its MCP config (or set the environment variable it uses) and try again.",
      "MCP OAuth refused: no valid server URL",
    );
  }
  try {
    for (let M of h?.declaredEntry ? [r, h.declaredEntry] : [r])
      await Re(e, M, n), await Be(e, M, n);
  } catch (M) {
    throw n?.aborted ? new WVn() : M;
  }
  if (h?.redirectUriOnly) Rvl(h.redirectUri, r);
  if (r.oauth?.xaa) {
    if (!zie())
      throw Error(
        `XAA is not enabled (set CLAUDE_CODE_ENABLE_XAA=1). Remove 'oauth.xaa' from server '${e}' to use the standard consent flow.`,
      );
    l("tengu_mcp_oauth_flow_start", {
      isOAuthFlow: !0,
      authMethod: w("xaa"),
      transportType: p(r.type),
      ...(pme(r) && { mcpServerBaseUrl: pme(r) }),
    }),
      await Kt(e, r, i, n, h?.skipBrowserOpen);
    return;
  }
  let g = Vo(),
    k = Hu(e, r),
    v = (await g.readAsync())?.mcpOAuth?.[k],
    _ = v?.stepUpScope,
    T = v?.discoveryState?.resourceMetadataUrl,
    R = tt(v),
    O;
  if (T)
    try {
      O = new URL(T);
    } catch {
      Ge(e, `Invalid cached resourceMetadataUrl: ${Pf(T)}`);
    }
  let U = { scope: _, resourceMetadataUrl: O },
    x = Pt(),
    P = Ve(r, h?.redirectUri);
  l("tengu_mcp_oauth_flow_start", {
    flowAttemptId: Ce(x),
    isOAuthFlow: !0,
    transportType: p(r.type),
    ...P,
    ...(pme(r) && { mcpServerBaseUrl: pme(r) }),
  });
  let I = !1;
  try {
    let M = r.oauth?.callbackPort,
      F = !!h?.redirectUri,
      z = F ? 0 : (M ?? (await XCs(R))),
      q = h?.redirectUri ?? ZCs(z);
    Ge(
      e,
      F
        ? `Using custom redirectUri: ${Pf(q)} (no localhost listener)`
        : `Using redirect port: ${z}${M ? " (from config)" : R && z === R ? " (reusing registered port)" : ""}`,
    );
    try {
      await Avl(e, r, {
        preserveClientRegistration: (L) => z === tt(L) || L.redirectUri === q,
        keepXaaPin: !0,
      });
    } catch (L) {
      Ge(e, `clear stored credentials failed: ${d(L)}`);
    }
    let D = lt(),
      N = new AbortController();
    if (!F) D.oauthCallbackListeners.get(z)?.abort(), D.oauthCallbackListeners.set(z, N);
    let J = new GVn(e, r, q, !0, i, h?.skipBrowserOpen),
      he = Boolean(r.oauth?.scopes || r.oauth?.authServerMetadataUrl);
    if (U.scope && !he) J.markStepUpPending(U.scope);
    let we = ie(e, r, cEr(r));
    try {
      let L = await ve(e, r.url, {
        configuredMetadataUrl: r.oauth?.authServerMetadataUrl,
        fetchFn: we,
        resourceMetadataUrl: U.resourceMetadataUrl,
        serverConfigForAnalytics: r,
      });
      if (L)
        J.setMetadata(L),
          Ge(e, `Fetched OAuth metadata with scope: ${JHe("scope", dt(L) ?? "") || "NONE"}`);
    } catch (L) {
      if (L instanceof Xpe) throw L;
      Ge(e, `Failed to fetch OAuth metadata: ${Fwt(L, r.url)}`);
    }
    let ne = await J.state(),
      B = null,
      j = null,
      X = null,
      De = null,
      Z = () => {
        if (B) B.removeAllListeners(), B.on("error", () => {}), B.close(), (B = null);
        if (j) clearTimeout(j), (j = null);
        if (X)
          n?.removeEventListener("abort", X), N.signal.removeEventListener("abort", X), (X = null);
        if (D.oauthCallbackListeners.get(z) === N) D.oauthCallbackListeners.delete(z);
        if (D.oauthCallbackSubmitters.get(e) === De) D.oauthCallbackSubmitters.delete(e);
        Ge(e, "MCP OAuth server cleaned up");
      },
      { code: Fe, iss: ut } = await new Promise((L, le) => {
        let fe = !1,
          Ne = (H, W) => {
            if (fe) return;
            (fe = !0), L({ code: H, iss: W });
          },
          Q = (H) => {
            if (fe) return;
            (fe = !0), le(H);
          };
        if (
          ((X = () => {
            Z(), Q(new WVn());
          }),
          n?.aborted || N.signal.aborted)
        ) {
          X();
          return;
        }
        n?.addEventListener("abort", X), N.signal.addEventListener("abort", X);
        {
          let H = (W) => {
            try {
              let V = new URL(W),
                se = V.searchParams.get("code"),
                Te = V.searchParams.get("state"),
                ee = V.searchParams.get("error"),
                de = wEr(V.searchParams.get("iss"));
              if (!se && !ee) return !1;
              if (Te !== ne)
                return (
                  Ge(e, "Ignoring manual callback URL whose state belongs to a different flow"), !1
                );
              if (ee) {
                let pe = V.searchParams.get("error_description") || "";
                return (Z(), Q(Error(`OAuth error: ${ee} - ${pe}`)), !0);
              }
              if (!se) return !1;
              return (Ge(e, "Received auth code via manual callback URL"), Z(), Ne(se, de), !0);
            } catch {
              return !1;
            }
          };
          (De = H), D.oauthCallbackSubmitters.set(e, H), h?.onWaitingForCallback?.(H, z, ne);
        }
        let ze = async () => {
          try {
            Ge(e, "Starting SDK auth"), Ge(e, `Server URL: ${Pf(r.url)}`);
            let H = await Wgn(J, {
              serverUrl: r.url,
              scope: U.scope,
              resourceMetadataUrl: U.resourceMetadataUrl,
              fetchFn: we,
              skipIssuerMetadataValidation: !0,
            });
            if ((Ge(e, `Initial auth result: ${H}`), H !== "REDIRECT"))
              Ge(e, `Unexpected auth result, expected REDIRECT: ${H}`);
          } catch (H) {
            Ge(e, `SDK auth error: ${Fwt(H, r.url)}`),
              Z(),
              Q(
                Object.assign(new A(`SDK auth failed: ${Fwt(H, r.url)}`, "SDK auth failed"), {
                  cause: H,
                }),
              );
          }
        };
        if (F) ze();
        else
          (B = xt((H, W) => {
            let V = $t(H.url || "", !0);
            if (V.pathname === "/callback") {
              let se = V.query.code,
                Te = V.query.state,
                ee = V.query.error,
                de = V.query.error_description,
                pe = V.query.error_uri,
                ht = wEr(V.query.iss);
              if (Te !== ne) {
                W.writeHead(400, { "Content-Type": "text/html" }),
                  W.end(
                    $1e({
                      ok: !1,
                      heading: "Authentication failed",
                      message:
                        "Invalid state parameter. Close this tab and try again from Claude Code.",
                    }),
                  );
                return;
              }
              if (ee) {
                W.writeHead(200, { "Content-Type": "text/html" }),
                  W.end(
                    $1e({
                      ok: !1,
                      heading: "Authentication failed",
                      message: "Close this tab and try again from Claude Code.",
                      detail: `${String(ee)}: ${de ?? ""}`,
                    }),
                  ),
                  Z();
                let Oe = `OAuth error: ${ee}`;
                if (de) Oe += ` - ${de}`;
                if (pe) Oe += ` (See: ${pe})`;
                Q(Error(Oe));
                return;
              }
              if (se)
                W.writeHead(200, { "Content-Type": "text/html" }),
                  W.end(
                    $1e({
                      ok: !0,
                      heading: "Authentication successful",
                      message: "You can close this tab and return to Claude Code.",
                    }),
                  ),
                  Z(),
                  Ne(se, ht);
            } else
              W.writeHead(404, { "Content-Type": "text/html" }),
                W.end(
                  $1e({
                    ok: !1,
                    heading: "Not found",
                    message: `This is the Claude Code MCP OAuth callback listener. It only handles /callback. If your OAuth provider redirected here, the registered redirect_uri must be ${Pf(q)}.`,
                  }),
                );
          })),
            B.on("error", (H) => {
              if ((Z(), H.code === "EADDRINUSE")) {
                let W =
                  E() === "windows" ? `netstat -ano | findstr :${z}` : `lsof -ti:${z} -sTCP:LISTEN`;
                Q(
                  new A(
                    `OAuth callback port ${z} is already in use \u2014 another process may be holding it. ` +
                      `Run \`${W}\` to find it.`,
                    "OAuth callback port already in use",
                  ),
                );
              } else
                Q(
                  new A(
                    `OAuth callback server failed: ${H.message}`,
                    "OAuth callback server failed",
                  ),
                );
            }),
            B.listen(z, "127.0.0.1", () => void ze()),
            B.unref();
        (j = setTimeout(
          (H, W) => {
            H(), W(new A("Authentication timeout", "Authentication timeout"));
          },
          300000,
          Z,
          Q,
        )),
          j.unref();
      });
    (I = !0), Ge(e, "Completing auth flow with authorization code"), uG().record(Fe);
    let Le = {
        serverUrl: r.url,
        authorizationCode: Fe,
        resourceMetadataUrl: U.resourceMetadataUrl,
        fetchFn: ie(e, r, cEr(r)),
        skipIssuerMetadataValidation: !0,
      },
      ce;
    try {
      ce = await Wgn(J, { ...Le, iss: ut });
    } catch (L) {
      if (
        !(L instanceof Net) ||
        L.kind !== "authorization_response" ||
        L.expected === void 0 ||
        !kj()
      )
        throw L;
      let le = pme(r);
      l("tengu_mcp_oauth_iss_compat", {
        flowAttemptId: Ce(x),
        reason: L.received === void 0 ? w("absent") : w("differs"),
        transportType: p(r.type),
        ...(le && { mcpServerBaseUrl: le }),
      }),
        Ge(
          e,
          `Issuer mismatch in authorization response (expected ${nt(L.expected)}, received ${nt(L.received)}). Sign-in continues: the selection of the v1 MCP client turns this check off.`,
        ),
        (ce = await Wgn(J, { ...Le, iss: L.expected }));
    }
    if ((Ge(e, `Auth result: ${ce}`), ce === "AUTHORIZED")) {
      let L = await J.tokens().catch(() => {
        return;
      });
      if ((Ge(e, `Tokens after auth: ${L ? "Present" : "Missing"}`), L))
        Ge(e, `Token expires_in: ${L.expires_in}`);
      l("tengu_mcp_oauth_flow_success", {
        flowAttemptId: Ce(x),
        transportType: p(r.type),
        ...P,
        ...(pme(r) && { mcpServerBaseUrl: pme(r) }),
      }),
        c("mcp_oauth_flow");
    } else throw new A("Unexpected auth result: " + ce, "Unexpected auth result");
  } catch (M) {
    Ge(e, `Error during auth completion: ${Fwt(M, r.url)}`);
    let F = "unknown",
      z,
      q,
      D = d(M),
      N = M instanceof Error ? M.cause : void 0;
    if (M instanceof WVn) F = "cancelled";
    else if (M instanceof Xpe || N instanceof Xpe) F = "issuer_echo_denied";
    else if (M instanceof Net || N instanceof Net)
      F =
        [M, N].find((j) => j instanceof Net)?.kind === "metadata"
          ? "issuer_echo_mismatch"
          : "issuer_response_mismatch";
    else if (/AADSTS\d/.test(D)) F = "entra_specific";
    else if (/redirect[_ ]uri/i.test(D)) F = "redirect_uri_mismatch";
    else if (I && (Pe(M) || Pe(N))) F = "token_response_schema_rejected";
    else if (I) F = "token_exchange_failed";
    else if (D.includes("Authentication timeout")) F = "timeout";
    else if (D.includes("OAuth error:")) F = "provider_denied";
    else if (
      D.includes("already in use") ||
      D.includes("EADDRINUSE") ||
      D.includes("callback server failed") ||
      D.includes("No available port")
    )
      F = "port_unavailable";
    else if (D.includes("SDK auth failed")) F = aLd(D, N);
    let J = [N, M].find((B) => B instanceof nRs),
      he = (N instanceof Error ? N : M instanceof Error ? M : null)?.message.match(
        /^HTTP (\d{3})\b/,
      );
    if (J) q = J.status;
    else if (he) q = Number(he[1]);
    if (N instanceof Jpe) z = N.code;
    if (M instanceof Jpe) {
      if (((z = M.code), M.code === "invalid_client" || M.code === "unauthorized_client")) {
        let B = Hu(e, r);
        try {
          await Vo().mutate((j) => {
            let X = j.mcpOAuth?.[B];
            if (!X) return j;
            return {
              ...j,
              mcpOAuth: { ...j.mcpOAuth, [B]: { ...X, clientId: void 0, clientSecret: void 0 } },
            };
          });
        } catch (j) {
          Ge(e, `clear clientId failed: ${d(j)}`);
        }
      }
    }
    if (
      !/^OAuth error: access_denied(?: |$)/.test(D) &&
      (F === "timeout" || D.includes("OAuth error:"))
    ) {
      let B = Hu(e, r);
      await Vo()
        .mutate((j) => {
          let X = j.mcpOAuth?.[B];
          if (!X?.clientId || X.accessToken || X.refreshToken || X.clientId !== v?.clientId)
            return j;
          return {
            ...j,
            mcpOAuth: { ...j.mcpOAuth, [B]: { ...X, clientId: void 0, clientSecret: void 0 } },
          };
        })
        .catch((j) => Ge(e, `drop clientId failed: ${d(j)}`));
    }
    if (F !== "cancelled") m("mcp_oauth_flow", "mcp_oauth_flow_failed");
    l("tengu_mcp_oauth_flow_error", {
      flowAttemptId: Ce(x),
      reason: p(F),
      error_code: z === void 0 ? void 0 : iLd(z),
      http_status: xMe(q),
      transportType: p(r.type),
      ...P,
      ...(pme(r) && { mcpServerBaseUrl: pme(r) }),
    });
    let ne = Fwt(M, r.url);
    throw ne === d(M) ? M : Error(ne, { cause: M });
  }
}
var Gt = 1000,
  Vt = 5000,
  qt = new Set([
    $ee.InvalidGrant,
    $ee.InvalidClient,
    $ee.UnauthorizedClient,
    $ee.ServerError,
    $ee.TemporarilyUnavailable,
    $ee.TooManyRequests,
  ]);
function fEr(e, r) {
  let i = Kgn(e, Nxo);
  return async (n, h) => {
    let g = await r.rewriteRefusedRefresh(() => r.servedSignIns.send(h, () => i(n, h)), h);
    if (g.status === 401 || g.status === 403) r.sawAuthChallenge = !0;
    if (
      (r.noteServerAnswer(
        n,
        g.status === 401 || (g.status === 403 && ZOt(g).error === "insufficient_scope"),
      ),
      g.status === 401 || g.status === 403)
    )
      r.noteAuthRejection(n, g.status, new Headers(h?.headers).get("authorization"));
    if (!new Headers(h?.headers).has("authorization")) return g;
    if (g.status === 403) {
      let { error: k, scope: v } = ZOt(g);
      if (k === "insufficient_scope" && v) r.markStepUpPending(v);
    } else if (g.status === 401) r.clearStepUpPending();
    return g;
  };
}
class GVn {
  serverName;
  serverConfig;
  redirectUri;
  handleRedirection;
  _codeVerifier;
  _flowDiscoveryState;
  _flowDiscoveryStateAt = 0;
  _flowDiscoveryStateFromConfiguredUrl = !1;
  _metadataEchoMode;
  _authorizationUrl;
  _state;
  _scopes;
  _metadata;
  _refreshInProgress;
  _pendingStepUpScope;
  _servedOverrideAuthorizationServerUrl;
  _servedOverrideDocuments = new WeakMap();
  _discoveredAuthorizationServer;
  _lastServedClientId;
  _lastServedAccessToken;
  _lastServedRefreshToken;
  servedSignIns = new Y1i();
  _lastAuthRejection;
  _presented;
  onAuthorizationUrlCallback;
  skipBrowserOpen;
  constructor(e, r, i = ZCs(), n = !1, h, g) {
    (this.serverName = e),
      (this.serverConfig = r),
      (this.redirectUri = i),
      (this.handleRedirection = n),
      (this.owesHeldSignInOnlyDial = lt().heldSignInOnlyDials.has(e)),
      (this.onAuthorizationUrlCallback = h),
      (this.skipBrowserOpen = g ?? !1),
      (this._presented = uG());
  }
  get redirectUrl() {
    return this.redirectUri;
  }
  get authorizationUrl() {
    return this._authorizationUrl;
  }
  _xaaPin = _i;
  allowInsecureTokenEndpoint = (e, r) => {
    if (
      e.protocol !== "http:" ||
      (r !== "authorization_code" && r !== "refresh_token") ||
      this.serverConfig.oauth?.xaa ||
      this._xaaPin !== void 0 ||
      !kj()
    )
      return !1;
    let i = r === "refresh_token" ? "refresh" : "exchange",
      n = pme(this.serverConfig);
    return (
      l("tengu_mcp_oauth_insecure_token_endpoint_compat", {
        operation: p(i),
        transportType: p(this.serverConfig.type),
        ...(n && { mcpServerBaseUrl: n }),
      }),
      Ge(
        this.serverName,
        `Sending the OAuth ${i === "refresh" ? "token refresh" : "code exchange"} to a token endpoint that is not https (${Pf(e.href).slice(0, 200)}), because the v1 MCP client is selected. Tokens and client secrets are not encrypted on this connection.`,
      ),
      !0
    );
  };
  get clientMetadata() {
    let e = {
        client_name: `Claude Code (${this.serverName})`,
        redirect_uris: [this.redirectUri],
        grant_types: ["authorization_code", "refresh_token"],
        response_types: ["code"],
        token_endpoint_auth_method: "none",
      },
      r = this.getCuratedMetadataScope();
    if (r)
      (e.scope = r), Ge(this.serverName, `Using scope from metadata: ${JHe("scope", e.scope)}`);
    return e;
  }
  get clientMetadataUrl() {
    if ((this.refuseToStartSignIn(), !be(this.redirectUri))) {
      Ge(
        this.serverName,
        `redirectUri ${Pf(this.redirectUri)} is not the document's loopback /callback: withholding CIMD client_id \u2014 registering via DCR`,
      );
      return;
    }
    let e = it();
    if (e !== cis) Ge(this.serverName, `Using CIMD URL from env: ${e}`);
    return e;
  }
  setMetadata(e) {
    (this._metadata = e), (this._metadataEchoMode = Se() ? "enforce" : "observe");
  }
  getCuratedMetadataScope() {
    let e = dt(this._metadata);
    if (e !== void 0) return e;
    if (
      this.serverConfig.oauth?.authServerMetadataUrl &&
      Array.isArray(this._metadata?.scopes_supported)
    )
      return this._metadata.scopes_supported.join(" ");
    return;
  }
  markStepUpPending(e) {
    (this._pendingStepUpScope = e),
      Ge(this.serverName, `Marked step-up pending: ${JHe("scope", e)}`);
  }
  get pendingStepUpScope() {
    return this._pendingStepUpScope;
  }
  get lastAuthRejection() {
    return this._lastAuthRejection;
  }
  noteAuthRejection(e, r, i) {
    let n = this.serverConfig.url;
    if (String(e) === (URL.canParse(n) ? new URL(n).href : n))
      this._lastAuthRejection = {
        status: r,
        accessToken: i?.startsWith("Bearer ") ? i.slice(7) : void 0,
      };
  }
  clearStepUpPending() {
    this._pendingStepUpScope = void 0;
  }
  clearStepUpPendingOnCredentialGone() {
    if (!this.handleRedirection) this.clearStepUpPending();
  }
  sawAuthChallenge = !1;
  authChallengeOpen = !1;
  owesHeldSignInOnlyDial;
  noteServerAnswer(e, r) {
    let i = this.serverConfig.url;
    if (String(e) === (URL.canParse(i) ? new URL(i).href : i))
      (this.authChallengeOpen = r),
        (this.owesHeldSignInOnlyDial =
          r && (this.owesHeldSignInOnlyDial || lt().heldSignInOnlyDials.has(this.serverName)));
  }
  registrationOfferedByDiscovery = !1;
  async readCredentialStore() {
    let e = await hz(
      this.handleRedirection
        ? void 0
        : {
            serverName: this.serverName,
            serverConfig: this.serverConfig,
            challenged: this.authChallengeOpen,
          },
    );
    if (e === _i)
      throw (
        Ge(
          this.serverName,
          "Credential store could not be read (the login keychain may be locked); not reporting credentials as absent",
        ),
        new e1t(this.serverName)
      );
    return e;
  }
  async hasOtherClientThan(e) {
    if (!e) return !1;
    let i = (await Vo().readAsync())?.mcpOAuth?.[Hu(this.serverName, this.serverConfig)];
    return !!i?.clientId && i.clientId !== e;
  }
  refuseToStartSignIn() {
    if (
      !this.handleRedirection &&
      (this.owesHeldSignInOnlyDial || lt().heldSignInOnlyDials.has(this.serverName))
    )
      throw new WU("Authentication required");
  }
  async state() {
    if ((this.refuseToStartSignIn(), !this._state))
      (this._state = It(32).toString("base64url")),
        Ge(this.serverName, "Generated new OAuth state");
    return this._state;
  }
  async clientInformation() {
    let e = await this.resolveClientInformation();
    return (
      this._presented.record(e?.client_secret),
      this._presented.record(rji(e?.client_id, e?.client_secret)),
      e
    );
  }
  async resolveClientInformation() {
    let e = await this.readCredentialStore(),
      r = Hu(this.serverName, this.serverConfig),
      i = e?.mcpOAuthClientConfig?.[r]?.clientSecret,
      n = this.serverConfig.oauth?.clientId,
      h = e?.mcpOAuth?.[r],
      g = this.handleRedirection && Wt(h?.clientId) && !be(this.redirectUri);
    if (g) {
      if (
        (Ge(
          this.serverName,
          `Stored client_id is the CIMD document URL (loopback /callback only); current redirectUri is ${Pf(this.redirectUri)} \u2014 ${n ? "serving the configured client" : "registering via DCR"} instead`,
        ),
        n)
      )
        await this.patchStoredClientEntry(
          r,
          { clientId: n, clientSecret: void 0, redirectUri: this.redirectUri },
          "stale CIMD client_id repair",
        );
    }
    if (h?.clientId && !g) {
      let k = h.redirectUri;
      if (
        this.handleRedirection &&
        (k ? xe(k) !== xe(this.redirectUri) : !this.redirectUri.startsWith("http://localhost"))
      ) {
        let v = k ? Pf(k) : "localhost";
        if (!n) {
          Ge(
            this.serverName,
            `Cached client_id was registered for ${v}; current redirectUri is ${Pf(this.redirectUri)} \u2014 forcing re-DCR`,
          );
          return;
        }
        if (h.clientId !== n)
          return (
            Ge(
              this.serverName,
              `Stored client_id is stale and its redirectUri ${v} predates ${Pf(this.redirectUri)} \u2014 serving the configured client (no registration to redo)`,
            ),
            await this.patchStoredClientEntry(
              r,
              { clientId: n, clientSecret: void 0, redirectUri: this.redirectUri },
              "stale client_id repair",
            ),
            (this._lastServedClientId = n),
            { client_id: n, issuer: h.issuer, client_secret: i }
          );
        Ge(
          this.serverName,
          `Stored redirectUri ${v} predates ${Pf(this.redirectUri)}, but the client_id is the configured one \u2014 serving it (no registration to redo)`,
        ),
          await this.patchStoredClientEntry(
            r,
            { redirectUri: this.redirectUri },
            "stored redirectUri convergence",
          );
      }
      return (
        Ge(this.serverName, "Found client info"),
        (this._lastServedClientId = h.clientId),
        {
          client_id: h.clientId,
          issuer: h.issuer,
          client_secret: h.clientSecret ?? (h.clientId === n ? i : void 0),
        }
      );
    }
    if (n)
      return (
        Ge(this.serverName, "Using pre-configured client ID"),
        (this._lastServedClientId = n),
        { client_id: n, client_secret: i }
      );
    if (
      !this.handleRedirection &&
      this.registrationOfferedByDiscovery &&
      !h?.accessToken &&
      !h?.refreshToken
    )
      throw (
        Ge(
          this.serverName,
          "No client info found; deferring client registration to authentication time",
        ),
        new Tvl(this.serverName)
      );
    Ge(this.serverName, "No client info found");
    return;
  }
  async patchStoredClientEntry(e, r, i) {
    try {
      if (
        !(
          await Vo().mutate((h) => {
            let g = h.mcpOAuth?.[e];
            if (!g) return h;
            return { ...h, mcpOAuth: { ...h.mcpOAuth, [e]: { ...g, ...r } } };
          })
        )?.success
      )
        Ge(this.serverName, `${i} resolved unsuccessful`);
    } catch (n) {
      Ge(this.serverName, `${i} failed: ${d(n)}`);
    }
  }
  async saveClientInformation(e) {
    this._presented.record(e.client_secret),
      this._presented.record(rji(e.client_id, e.client_secret));
    let r = Hu(this.serverName, this.serverConfig);
    try {
      if (
        (
          await Vo().mutate((n) => ({
            ...n,
            mcpOAuth: {
              ...n.mcpOAuth,
              [r]: {
                ...n.mcpOAuth?.[r],
                serverName: this.serverName,
                serverUrl: this.serverConfig.url,
                clientId: e.client_id,
                clientSecret:
                  e.issuer !== void 0 &&
                  e.client_id === n.mcpOAuth?.[r]?.clientId &&
                  n.mcpOAuth?.[r]?.clientSecret === void 0 &&
                  e.client_id === this.serverConfig.oauth?.clientId
                    ? void 0
                    : e.client_secret,
                issuer: e.issuer ?? n.mcpOAuth?.[r]?.issuer,
                redirectUri:
                  !this.handleRedirection && e.client_id === n.mcpOAuth?.[r]?.clientId
                    ? n.mcpOAuth?.[r]?.redirectUri
                    : this.redirectUri,
                accessToken: n.mcpOAuth?.[r]?.accessToken || "",
                expiresAt: n.mcpOAuth?.[r]?.expiresAt,
              },
            },
          }))
        )?.success
      )
        this._lastServedClientId = e.client_id;
      else Ge(this.serverName, "saveClientInformation persist resolved unsuccessful");
    } catch (i) {
      Ge(this.serverName, `saveClientInformation persist failed: ${d(i)}`);
    }
  }
  async tokens() {
    let e = Hu(this.serverName, this.serverConfig),
      r = Ign(e),
      i = this._lastServedClientId,
      h = (await this.readCredentialStore())?.mcpOAuth?.[e];
    if (
      zie() &&
      this.serverConfig.oauth?.xaa &&
      !h?.refreshToken &&
      (!h?.accessToken || (h.expiresAt != null && (h.expiresAt - Date.now()) / 1000 <= 300))
    ) {
      if (!this._refreshInProgress)
        Ge(
          this.serverName,
          h
            ? "XAA: access_token expiring, attempting silent exchange"
            : "XAA: no access_token yet, attempting silent exchange",
        ),
          (this._refreshInProgress = this.xaaRefresh().finally(() => {
            this._refreshInProgress = void 0;
          }));
      try {
        let T = await this._refreshInProgress;
        if (T)
          return (
            (this._lastServedAccessToken = T.access_token),
            this._presented.record(T.access_token),
            this._presented.record(T.refresh_token),
            (this._lastServedRefreshToken = T.refresh_token ?? this._lastServedRefreshToken),
            { ...T, issuer: h?.issuer }
          );
      } catch (T) {
        Ge(this.serverName, `XAA silent exchange failed: ${d(T)}`);
      }
    }
    if (!h) {
      Ge(this.serverName, "No token data found"), this.clearStepUpPendingOnCredentialGone();
      return;
    }
    if (!h.accessToken) {
      Ge(this.serverName, "No access token in storage"), this.clearStepUpPendingOnCredentialGone();
      return;
    }
    if (J1i(e, h.accessToken)) {
      Ge(
        this.serverName,
        "Not sending the stored access token, because the server rejected it earlier in this session",
      );
      return;
    }
    (this._lastServedAccessToken = h.accessToken),
      this._presented.record(h.accessToken),
      this._presented.record(h.refreshToken),
      (this._lastServedRefreshToken = h.refreshToken),
      this.servedSignIns.served(r, h.accessToken, h.refreshToken);
    let g = h.expiresAt != null ? (h.expiresAt - Date.now()) / 1000 : void 0,
      k = this._pendingStepUpScope,
      v = k !== void 0;
    if (v) Ge(this.serverName, `Step-up pending (${JHe("scope", k)}), omitting refresh_token`);
    if (g != null && g <= 0 && !h.refreshToken) {
      Ge(this.serverName, "Token expired without refresh token"),
        this.clearStepUpPendingOnCredentialGone();
      return;
    }
    if (g != null && g <= 300 && h.refreshToken && !v && !zVn(e, r)) {
      if (!this._refreshInProgress)
        Ge(this.serverName, `Token expires in ${Math.floor(g)}s, attempting proactive refresh`),
          (this._refreshInProgress = this.refreshAuthorization(h.refreshToken).finally(() => {
            this._refreshInProgress = void 0;
          }));
      else Ge(this.serverName, "Token refresh already in progress, reusing existing promise");
      try {
        let T = await this._refreshInProgress,
          R = Ign(e) !== r && (await this.hasOtherClientThan(i)),
          O = this.servedSignIns.clearsAt(T?.access_token);
        if (T && Ign(e) === O) {
          let U = R || zVn(e, O) ? { ...T, refresh_token: void 0 } : T;
          return (
            Ge(this.serverName, "Token refreshed successfully"),
            (this._lastServedAccessToken = U.access_token),
            this._presented.record(U.access_token),
            this._presented.record(U.refresh_token),
            (this._lastServedRefreshToken = U.refresh_token ?? this._lastServedRefreshToken),
            { ...U, issuer: h?.issuer }
          );
        }
        Ge(this.serverName, "Token refresh failed, returning current tokens");
      } catch (T) {
        Ge(this.serverName, `Token refresh error: ${Fwt(T, this.serverConfig.url)}`);
      }
    }
    if (Ign(e) !== r) {
      Ge(this.serverName, "Not returning tokens that were cleared"),
        this.clearStepUpPendingOnCredentialGone();
      return;
    }
    let _ = {
      access_token: h.accessToken,
      refresh_token: v || zVn(e, r) ? void 0 : h.refreshToken,
      expires_in: g,
      scope: h.scope,
      token_type: "Bearer",
      issuer: h.issuer,
    };
    return (
      Ge(this.serverName, "Returning tokens"),
      Ge(this.serverName, `Has refresh token: ${!!_.refresh_token}`),
      Ge(this.serverName, g != null ? `Expires in: ${Math.floor(g)}s` : "No expiration specified"),
      _
    );
  }
  async saveTokens(e) {
    this._presented.record(e.access_token), this._presented.record(e.refresh_token);
    let r = e.access_token !== this._lastServedAccessToken,
      i = this._flowDiscoveryStateAt;
    if (r && this.handleRedirection) this._pendingStepUpScope = void 0;
    let n = Hu(this.serverName, this.serverConfig);
    Ge(this.serverName, "Saving tokens"),
      Ge(this.serverName, `Token expires in: ${e.expires_in}`),
      Ge(this.serverName, `Has refresh token: ${!!e.refresh_token}`);
    let h =
        this._servedOverrideAuthorizationServerUrl === void 0
          ? this._discoveredAuthorizationServer
          : {
              authorizationServerUrl: this._servedOverrideAuthorizationServerUrl,
              oauthMetadataFound: !0,
            },
      g = this.servedMetadataUrl() ?? this._discoveredAuthorizationServer?.servedMetadataUrl,
      k = this.servedSignIns.clearsAt(e.access_token, e.refresh_token),
      v,
      _;
    try {
      let T = (R) => ({
        ...R,
        mcpOAuth: {
          ...R.mcpOAuth,
          [n]: {
            ...R.mcpOAuth?.[n],
            serverName: this.serverName,
            serverUrl: this.serverConfig.url,
            accessToken: e.access_token,
            refreshToken: e.refresh_token ?? R.mcpOAuth?.[n]?.refreshToken,
            expiresAt: e.expires_in != null ? Date.now() + e.expires_in * 1000 : void 0,
            scope: e.scope,
            issuer: e.issuer ?? R.mcpOAuth?.[n]?.issuer,
            discoveryState: X1i(
              zQl({
                previous: R.mcpOAuth?.[n]?.discoveryState,
                signIn: h,
                servedMetadataUrl: g,
                interactiveSignIn: this.handleRedirection,
              }),
            ),
          },
        },
      });
      if (
        ((v = await Ivl(
          this.serverName,
          this.serverConfig,
          this.handleRedirection ? void 0 : k,
          T,
        )),
        !v)
      )
        return;
    } catch (T) {
      _ = T;
    }
    if (v?.success) {
      let { dialedWithoutOAuth: T } = lt();
      if (T.get(this.serverName) === this.serverConfig.url) T.delete(this.serverName);
      lt().searchRedialFailures.delete(this.serverName),
        (this._lastServedAccessToken = e.access_token),
        (this._lastServedRefreshToken = e.refresh_token ?? this._lastServedRefreshToken),
        Mvl(n, e.access_token);
    }
    if ((this.logTokenPersistFailed(v, _), r && this._flowDiscoveryStateAt === i))
      (this._flowDiscoveryState = void 0), (this._flowDiscoveryStateAt = 0);
  }
  logTokenPersistFailed(e, r) {
    ct(this.serverName, this.serverConfig, e, r);
  }
  async xaaRefresh() {
    let e = iEt();
    if (!e) return;
    let r = await bEr(e.issuer);
    if (!r) {
      Ge(this.serverName, "XAA: id_token not cached, needs interactive re-auth");
      return;
    }
    let i = this.serverConfig.oauth?.clientId,
      n = await Cvl(this.serverName, this.serverConfig);
    if (!i || !n?.clientSecret) {
      Ge(
        this.serverName,
        "XAA: missing clientId or clientSecret in config \u2014 skipping silent refresh",
      );
      return;
    }
    let h = await ae(this.serverName, this.serverConfig);
    if (h === _i) {
      Ge(this.serverName, "XAA: stored credentials unreadable");
      return;
    }
    let g = h ? void 0 : await Vo().readAsyncStrict?.(void 0, { inaccessibleAs: "failure" });
    if (g === _i) {
      Ge(this.serverName, "XAA: no pin and the keychain is unreadable");
      return;
    }
    let k = h ?? MJt(g?.mcpOAuth?.[Hu(this.serverName, this.serverConfig)]?.discoveryState),
      v = await QCs(e.issuer),
      _;
    try {
      _ = await kEr(e.issuer);
    } catch (T) {
      Ge(this.serverName, `XAA: OIDC discovery failed in silent refresh: ${d(T)}`);
      return;
    }
    this._presented.record(n.clientSecret);
    try {
      let T = await Ue(
          this.serverConfig.url,
          {
            clientId: i,
            clientSecret: n.clientSecret,
            idpClientId: e.clientId,
            idpClientSecret: v,
            idpIdToken: r,
            idpTokenEndpoint: _.token_endpoint,
            pinnedAuthorizationServer: k,
            runtimeFetch: () => MEr(this.serverConfig, fetch),
          },
          this.serverName,
        ),
        R = Hu(this.serverName, this.serverConfig),
        O,
        U;
      try {
        O = await Vo().mutate((x) => {
          let P = x.mcpOAuth?.[R];
          return {
            ...x,
            mcpOAuth: {
              ...x.mcpOAuth,
              [R]: {
                ...P,
                serverName: this.serverName,
                serverUrl: this.serverConfig.url,
                accessToken: T.access_token,
                refreshToken: T.refresh_token ?? P?.refreshToken,
                expiresAt: T.expires_in != null ? Date.now() + T.expires_in * 1000 : void 0,
                scope: T.scope,
                clientId: i,
                clientSecret: n.clientSecret,
                discoveryState: Ypa({
                  previous: P?.discoveryState,
                  issuedBy: T.authorizationServerUrl,
                  interactiveSignIn: !1,
                }),
              },
            },
          };
        });
      } catch (x) {
        U = x;
      }
      return (
        this.logTokenPersistFailed(O, U),
        {
          access_token: T.access_token,
          token_type: "Bearer",
          expires_in: T.expires_in,
          scope: T.scope,
          refresh_token: T.refresh_token,
        }
      );
    } catch (T) {
      if (T instanceof Y && T.shouldClearIdToken)
        await JCs(e.issuer), Ge(this.serverName, "XAA: cleared id_token after exchange failure");
      throw T;
    }
  }
  async redirectToAuthorization(e) {
    let r = this._pendingStepUpScope
        ? void 0
        : this.serverConfig.oauth?.scopes ||
          (this.serverConfig.oauth?.authServerMetadataUrl
            ? this.getCuratedMetadataScope()
            : void 0),
      i = e.searchParams.get("scope"),
      n = r ?? i;
    if (n !== i)
      Ge(
        this.serverName,
        `Overrode authorization scope from ${i ? JHe("scope", i) : "NONE"} to configured: ${n ? JHe("scope", n) : "NONE"}`,
      );
    let h = n === null ? null : lLd(n, this._metadata);
    if (h !== null && h !== i) {
      if ((e.searchParams.set("scope", h), h !== r))
        Ge(this.serverName, "Appended offline_access to authorization scope");
    }
    let g = dLd(e),
      k = e.searchParams.getAll("prompt"),
      v = g ? k.filter((P) => P !== "consent") : k;
    if (v.length !== k.length || v.length > 1) {
      if ((e.searchParams.delete("prompt"), v.length > 0))
        e.searchParams.set("prompt", v.includes("consent") ? "consent" : v.at(-1));
    }
    this._authorizationUrl = e.toString();
    let _ = e.searchParams.get("scope");
    if (
      (Ge(this.serverName, `Authorization URL: ${vvl(e)}`),
      Ge(this.serverName, `Scopes in URL: ${_ ? JHe("scope", _) : "NOT FOUND"}`),
      _)
    )
      (this._scopes = _),
        Ge(this.serverName, `Captured scopes from authorization URL: ${JHe("scope", _)}`);
    else {
      let P = this.getCuratedMetadataScope();
      if (P)
        (this._scopes = P), Ge(this.serverName, `Using scopes from metadata: ${JHe("scope", P)}`);
      else Ge(this.serverName, "No scopes available from URL or metadata");
    }
    if (this._scopes && !this.handleRedirection && this._pendingStepUpScope) {
      let P = Hu(this.serverName, this.serverConfig),
        I = this._scopes,
        M = !1;
      try {
        await Vo().mutate((F) => {
          let z = F.mcpOAuth?.[P];
          if (!z) return F;
          return ((M = !0), { ...F, mcpOAuth: { ...F.mcpOAuth, [P]: { ...z, stepUpScope: I } } });
        });
      } catch (F) {
        Ge(this.serverName, `step-up scope persist failed: ${d(F)}`);
      }
      if (M) Ge(this.serverName, `Persisted step-up scope: ${JHe("scope", I)}`);
    }
    if (!this.handleRedirection) {
      Ge(this.serverName, "Redirection handling is disabled, skipping redirect");
      return;
    }
    let T = e.toString();
    if (!T.startsWith("http://") && !T.startsWith("https://"))
      throw Error("Invalid authorization URL: must use http:// or https:// scheme");
    let R = uRs(this.serverConfig);
    R?.(T),
      R?.(this._metadata?.token_endpoint ?? T),
      Ge(this.serverName, "Redirecting to authorization URL");
    let O = vvl(e);
    if ((Ge(this.serverName, `Authorization URL: ${O}`), this.onAuthorizationUrlCallback))
      this.onAuthorizationUrlCallback(T);
    if (this.skipBrowserOpen) {
      Ge(this.serverName, `Skipping browser open (skipBrowserOpen=true). URL: ${O}`);
      return;
    }
    let U = ZG();
    if (U) Ge(this.serverName, `Skipping browser open (headless environment). URL: ${O}`);
    else Ge(this.serverName, `Opening authorization URL: ${O}`);
    let x = U ? !1 : await kd(T);
    if (
      (l("tengu_mcp_oauth_browser_open", { success: x, headless: U, platform: p(E()) }), !U && !x)
    )
      Ge(this.serverName, "Browser didn't open automatically. URL is shown in UI.");
  }
  async saveCodeVerifier(e) {
    Ge(this.serverName, "Saving code verifier"), (this._codeVerifier = e);
  }
  async codeVerifier() {
    if (!this._codeVerifier)
      throw (Ge(this.serverName, "No code verifier saved"), Error("No code verifier saved"));
    return (
      Ge(this.serverName, "Returning code verifier"),
      this._presented.record(this._codeVerifier),
      this._codeVerifier
    );
  }
  _pendingSdkRefreshes = new Set();
  grantedSdkRefreshCount = 0;
  rewrittenRefusalCount = 0;
  lastRefreshWasRewritten = !1;
  hasServerAnswered = !1;
  async rewriteRefusedRefresh(e, r) {
    let i =
      r?.body instanceof URLSearchParams && r.body.get("grant_type") === "refresh_token"
        ? r.body.get("refresh_token")
        : null;
    if (i === null) {
      let I = await e();
      return (
        (this.hasServerAnswered ||= I.status !== 401 && typeof r?.body === "string" && Nxo(r)), I
      );
    }
    this.lastRefreshWasRewritten = !1;
    let n = this._lastServedAccessToken,
      h = this.grantedSdkRefreshCount,
      g = e().then(async (I) => {
        let M = await I.clone()
          .json()
          .catch(() => {
            return;
          });
        return { response: I, body: M };
      });
    this._pendingSdkRefreshes.add(g);
    let { response: k, body: v } = await g.finally(() => this._pendingSdkRefreshes.delete(g)),
      _ = Bgn.safeParse(v);
    if (k.ok && _.success) return (this.grantedSdkRefreshCount++, k);
    let T = jgn.safeParse(v),
      R = k.ok ? qt : Qe;
    if (!T.success || !(k.ok || k.status === 400 || k.status === 401) || R.has(T.data.error))
      return k;
    let O = r?.signal ?? void 0;
    if (
      !(
        this._pendingSdkRefreshes.size === 0 ||
        (await Promise.race([
          Promise.allSettled(this._pendingSdkRefreshes).then(() => !0),
          G(Vt, O, { unref: !0 }).then(() => !1),
        ]))
      )
    )
      return k;
    await G(Gt, O);
    let x = await (async () => {
        let I = Vo();
        return await (I.readAsyncStrict?.(void 0, { inaccessibleAs: "failureIfTransient" }) ??
          I.readAsync());
      })().catch((I) => (Ge(this.serverName, `Reading the stored sign-in failed: ${d(I)}`), null)),
      P = x === _i ? void 0 : x?.mcpOAuth?.[Hu(this.serverName, this.serverConfig)];
    if (
      O?.aborted ||
      this.grantedSdkRefreshCount !== h ||
      P?.refreshToken !== i ||
      P.accessToken !== n
    )
      return k;
    return (
      Ge(
        this.serverName,
        "The token refresh was refused with an error code that the MCP SDK does not handle, and the stored sign-in has not changed since: asking for a new sign-in",
      ),
      this.rewrittenRefusalCount++,
      (this.lastRefreshWasRewritten = !0),
      new Response(y({ error: $ee.ServerError }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    );
  }
  async invalidateCredentials(e) {
    if (e === "verifier") {
      (this._codeVerifier = void 0),
        Ge(this.serverName, "Invalidated credentials (scope: verifier)");
      return;
    }
    let r = e,
      i = Hu(this.serverName, this.serverConfig),
      n = !1;
    try {
      let h = this._lastServedClientId,
        g = this._lastServedAccessToken,
        k = this._lastServedRefreshToken;
      await Vo().mutate((v) => {
        let _ = v.mcpOAuth?.[i];
        if (!_) return v;
        let T = { ...v.mcpOAuth };
        switch (r) {
          case "all": {
            let R = g != null && !!_.accessToken && _.accessToken !== g,
              O = h != null && _.clientId != null && _.clientId !== h;
            if (R || O)
              return (
                Ge(
                  this.serverName,
                  `invalidateCredentials('all') preserved: ${R ? "foreign token" : "concurrent re-registration"}`,
                ),
                v
              );
            if (!_.clientId && !_.refreshToken && _.accessToken === "") return v;
            T[i] = {
              serverName: _.serverName,
              serverUrl: _.serverUrl,
              accessToken: "",
              expiresAt: _.accessToken || _.refreshToken ? 0 : _.expiresAt,
              ...(_.discoveryState && { discoveryState: _.discoveryState }),
              ...(_.stepUpScope && { stepUpScope: _.stepUpScope }),
            };
            break;
          }
          case "client":
            T[i] = { ..._, clientId: void 0, clientSecret: void 0 };
            break;
          case "tokens": {
            if (!_.accessToken && !_.refreshToken) return v;
            if (
              (k != null && _.refreshToken && _.refreshToken !== k) ||
              (g != null && !!_.accessToken && _.accessToken !== g)
            )
              return (
                Ge(
                  this.serverName,
                  "invalidateCredentials('tokens') preserved: concurrent rotation",
                ),
                v
              );
            T[i] = { ..._, accessToken: "", refreshToken: void 0, expiresAt: 0 };
            break;
          }
          case "discovery": {
            if (!_.discoveryState?.authorizationServerMetadata)
              return (
                Ge(
                  this.serverName,
                  "invalidateCredentials('discovery') preserved: concurrent URL-only re-save",
                ),
                v
              );
            T[i] = { ..._, discoveryState: e2r(_.discoveryState) };
            break;
          }
        }
        return ((n = !0), { ...v, mcpOAuth: T });
      });
    } catch (h) {
      Ge(this.serverName, `invalidateCredentials persist failed: ${d(h)}`);
    }
    if (n) Ge(this.serverName, `Invalidated credentials (scope: ${e})`);
  }
  async saveDiscoveryState(e) {
    if (e.authorizationServerMetadata)
      uEr({
        serverName: this.serverName,
        site: "sdk_auth",
        expectedIssuer: e.authorizationServerUrl,
        receivedIssuer: e.authorizationServerMetadata.issuer,
        serverConfig: this.serverConfig,
      });
    if (this.serverConfig.oauth?.xaa) return;
    (this._flowDiscoveryState = e),
      (this._flowDiscoveryStateAt = Date.now()),
      (this._flowDiscoveryStateFromConfiguredUrl = !1);
    let r = Hu(this.serverName, this.serverConfig);
    Ge(this.serverName, `Saving discovery state (authServer: ${Pf(e.authorizationServerUrl)})`);
    let i = e.authorizationServerMetadata;
    this.registrationOfferedByDiscovery =
      i !== void 0 &&
      (typeof i.registration_endpoint === "string" ||
        (i.client_id_metadata_document_supported === !0 && be(this.redirectUri)));
    let n = {
        authorizationServerUrl: e.authorizationServerUrl,
        oauthMetadataFound: !!e.authorizationServerMetadata,
      },
      h =
        (e.authorizationServerMetadata !== void 0
          ? this._servedOverrideDocuments.get(e.authorizationServerMetadata)
          : void 0) ?? this.servedMetadataUrl();
    this._discoveredAuthorizationServer = { ...n, servedMetadataUrl: h };
    try {
      await Vo().mutate((g) => {
        let k = GQl({
          previous: g.mcpOAuth?.[r]?.discoveryState,
          discovered: n,
          servedMetadataUrl: h,
        });
        return {
          ...g,
          mcpOAuth: {
            ...g.mcpOAuth,
            [r]: {
              ...g.mcpOAuth?.[r],
              serverName: this.serverName,
              serverUrl: this.serverConfig.url,
              accessToken: g.mcpOAuth?.[r]?.accessToken || "",
              expiresAt: g.mcpOAuth?.[r]?.expiresAt,
              discoveryState: {
                ...k,
                resourceMetadataUrl: e.resourceMetadataUrl,
                tokenlessRejectedAt: Dvl(r, g.mcpOAuth?.[r]),
                registrationNotOfferedAt:
                  i === void 0
                    ? g.mcpOAuth?.[r]?.discoveryState?.registrationNotOfferedAt
                    : typeof i.registration_endpoint !== "string" &&
                        i.client_id_metadata_document_supported !== !0
                      ? Date.now()
                      : void 0,
              },
            },
          },
        };
      });
    } catch (g) {
      Ge(this.serverName, `saveDiscoveryState persist failed: ${d(g)}`);
    }
  }
  servePolicyCheckedDiscoveryState(e) {
    if (e?.authorizationServerMetadata && e.authorizationServerUrl)
      try {
        uEr({
          serverName: this.serverName,
          site: "persisted_state",
          expectedIssuer: e.authorizationServerUrl,
          receivedIssuer: e.authorizationServerMetadata.issuer,
          serverConfig: this.serverConfig,
        });
      } catch (r) {
        if (r instanceof Xpe && this._flowDiscoveryState === e)
          (this._flowDiscoveryState = void 0), (this._flowDiscoveryStateAt = 0);
        throw r;
      }
    return e;
  }
  servedMetadataUrl() {
    return this._servedOverrideAuthorizationServerUrl === void 0
      ? void 0
      : this.serverConfig.oauth?.authServerMetadataUrl;
  }
  async discoveryState() {
    this._servedOverrideAuthorizationServerUrl = void 0;
    let e = this.serverConfig.oauth?.authServerMetadataUrl;
    if (this.authChallengeOpen) {
      let v = await this.readCredentialStore();
      if (
        this._pendingStepUpScope !== void 0 ||
        !v?.mcpOAuth?.[Hu(this.serverName, this.serverConfig)]?.refreshToken
      )
        this.refuseToStartSignIn();
    }
    let r = await ae(this.serverName, this.serverConfig);
    if (((this._xaaPin = r), r === _i)) {
      if (this.serverConfig.oauth?.xaa) throw new e1t(this.serverName);
    } else if (r) return { authorizationServerUrl: r };
    if (e) {
      Ge(this.serverName, `Fetching metadata from configured URL: ${Pf(e)}`);
      try {
        let v = await ve(this.serverName, this.serverConfig.url, {
          configuredMetadataUrl: e,
          fetchFn: ie(this.serverName, this.serverConfig, cEr(this.serverConfig)),
        });
        if (v) {
          let _ = { authorizationServerUrl: v.issuer, authorizationServerMetadata: v };
          return (
            (this._servedOverrideAuthorizationServerUrl = v.issuer),
            this._servedOverrideDocuments.set(v, e),
            (this._flowDiscoveryState = _),
            (this._flowDiscoveryStateFromConfiguredUrl = !0),
            this.servePolicyCheckedDiscoveryState(_)
          );
        }
      } catch (v) {
        if (F1e(v)) throw v;
        Ge(
          this.serverName,
          `Failed to fetch from configured metadata URL: ${Fwt(v, this.serverConfig.url)}`,
        );
      }
      if (this._flowDiscoveryStateFromConfiguredUrl)
        this._servedOverrideAuthorizationServerUrl =
          this._flowDiscoveryState?.authorizationServerUrl;
      return this.servePolicyCheckedDiscoveryState(this._flowDiscoveryState);
    }
    if (this._flowDiscoveryState && Date.now() - this._flowDiscoveryStateAt < Ze)
      return this.servePolicyCheckedDiscoveryState(this._flowDiscoveryState);
    let i = this._flowDiscoveryStateAt,
      h = await Vo().readAsync();
    if (
      this._flowDiscoveryState &&
      this._flowDiscoveryStateAt !== i &&
      Date.now() - this._flowDiscoveryStateAt < Ze
    )
      return this.servePolicyCheckedDiscoveryState(this._flowDiscoveryState);
    let g = Hu(this.serverName, this.serverConfig),
      k = h?.mcpOAuth?.[g]?.discoveryState;
    if (k?.authorizationServerUrl) {
      Ge(
        this.serverName,
        `Returning cached discovery state (authServer: ${Pf(k.authorizationServerUrl)})`,
      );
      let v = {
        authorizationServerUrl: k.authorizationServerUrl,
        resourceMetadataUrl: k.resourceMetadataUrl,
        resourceMetadata: k.resourceMetadata,
        authorizationServerMetadata: k.authorizationServerMetadata,
      };
      try {
        this.servePolicyCheckedDiscoveryState(v);
      } catch (_) {
        if (_ instanceof Xpe) {
          if (
            (await this.invalidateCredentials("discovery").catch(() => {}),
            this._flowDiscoveryStateAt === i)
          )
            (this._flowDiscoveryState = void 0), (this._flowDiscoveryStateAt = 0);
        }
        throw _;
      }
      return ((this._flowDiscoveryStateFromConfiguredUrl = !1), (this._flowDiscoveryState = v));
    }
    return this.servePolicyCheckedDiscoveryState(this._flowDiscoveryState);
  }
  async refreshAuthorization(e) {
    if (K()) {
      Ge(this.serverName, "claude-code-server session; skipping refresh");
      return;
    }
    let r = Hu(this.serverName, this.serverConfig),
      i = _Y();
    await re().mkdir(i);
    let n = q1i(i, r),
      h;
    for (let g = 0; g < Me; g++)
      try {
        Ge(this.serverName, `Acquiring refresh lock (attempt ${g + 1})`),
          (h = await tc(n, {
            realpath: !1,
            stale: 60000,
            update: 5000,
            onCompromised: () => {
              Ge(this.serverName, "Refresh lock was compromised");
            },
          })),
          Ge(this.serverName, "Acquired refresh lock");
        break;
      } catch (k) {
        let v = b(k);
        if (v === "ELOCKED") {
          Ge(
            this.serverName,
            `Refresh lock held by another process, waiting (attempt ${g + 1}/${Me})`,
          ),
            await G(1000 + Math.random() * 1000);
          continue;
        }
        Ge(this.serverName, `Failed to acquire refresh lock: ${v}; skipping refresh`);
        return;
      }
    if (!h) {
      Ge(this.serverName, `Could not acquire refresh lock after ${Me} retries; skipping refresh`);
      return;
    }
    try {
      let { tokenData: g, freshTokens: k } = await this.readConcurrentRefreshWinner();
      if (k) return k;
      if (g?.refreshToken)
        (e = g.refreshToken),
          (this._lastServedRefreshToken = g.refreshToken),
          this._presented.record(g.refreshToken);
      let v = this.servedSignIns.clearsAt(e);
      if (zVn(r, v)) {
        Ge(this.serverName, "Sign-in was cleared; skipping refresh");
        return;
      }
      return await this._doRefresh(e, v);
    } finally {
      if (h)
        try {
          await h(), Ge(this.serverName, "Released refresh lock");
        } catch {
          Ge(this.serverName, "Failed to release refresh lock");
        }
    }
  }
  async readConcurrentRefreshWinner() {
    K1t();
    let e = Hu(this.serverName, this.serverConfig),
      r = Ign(e),
      n = (await Vo().readAsync())?.mcpOAuth?.[e];
    if (n?.accessToken) this.servedSignIns.served(r, n.accessToken, n.refreshToken);
    let h = n?.expiresAt != null ? (n.expiresAt - Date.now()) / 1000 : void 0;
    if (n?.accessToken && (h == null || h > 300)) {
      Ge(this.serverName, "Another process landed fresh tokens; using those");
      let g = {
        access_token: n.accessToken,
        refresh_token: n.refreshToken,
        expires_in: h,
        scope: n.scope,
        token_type: "Bearer",
      };
      return { tokenData: n, freshTokens: g };
    }
    return { tokenData: n, freshTokens: void 0 };
  }
  async _doRefresh(e, r) {
    this._presented.record(e);
    let i = 3,
      n = pme(this.serverConfig),
      h = (g, k) => {
        l(g === "success" ? "tengu_mcp_oauth_refresh_success" : "tengu_mcp_oauth_refresh_failure", {
          transportType: p(this.serverConfig.type),
          ...(n && { mcpServerBaseUrl: n }),
          ...(k && { reason: p(k) }),
        });
      };
    for (let g = 1; g <= i; g++) {
      let k;
      try {
        Ge(this.serverName, "Starting token refresh");
        let v = ie(this.serverName, this.serverConfig, cEr(this.serverConfig)),
          _ = Se() ? "enforce" : "observe",
          T = this._metadataEchoMode === _ ? this._metadata : void 0;
        if (!T) {
          let O = await this.discoveryState();
          if (O?.authorizationServerMetadata) T = O.authorizationServerMetadata;
          else if (O?.authorizationServerUrl) {
            Ge(
              this.serverName,
              `Re-discovering metadata from persisted auth server URL: ${Pf(O.authorizationServerUrl)}`,
            );
            let U = O.authorizationServerUrl;
            if (((T = await QVn(U, { fetchFn: v, skipIssuerValidation: !0 })), T))
              uEr({
                serverName: this.serverName,
                site: "refresh_rediscovery",
                expectedIssuer: U,
                receivedIssuer: T.issuer,
                serverConfig: this.serverConfig,
              });
          }
        }
        if (
          !T &&
          !this.serverConfig.oauth?.xaa &&
          (await ae(this.serverName, this.serverConfig)) === void 0
        )
          T = await ve(this.serverName, this.serverConfig.url, {
            configuredMetadataUrl: this.serverConfig.oauth?.authServerMetadataUrl,
            fetchFn: v,
            serverConfigForAnalytics: this.serverConfig,
          });
        if (!T) {
          Ge(this.serverName, "Failed to discover OAuth metadata"),
            h("failure", "metadata_discovery_failed"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_metadata_failed");
          return;
        }
        if (
          ((this._metadata = T),
          (this._metadataEchoMode = Se() ? "enforce" : "observe"),
          (k = await this.clientInformation()),
          !k)
        ) {
          Ge(this.serverName, "No client information available"),
            h("failure", "no_client_info"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_no_client_info");
          return;
        }
        if (kj()) this._xaaPin = await ae(this.serverName, this.serverConfig);
        let R = await pji(new URL(this.serverConfig.url), {
          metadata: T,
          clientInformation: k,
          refreshToken: e,
          resource: new URL(this.serverConfig.url),
          fetchFn: v,
          allowInsecureTokenEndpoint: this.allowInsecureTokenEndpoint,
        });
        if (R)
          return (
            Ge(this.serverName, "Token refresh successful"),
            this.servedSignIns.granted(r, R.access_token, R.refresh_token),
            await this.saveTokens(R),
            h("success"),
            c("mcp_oauth_refresh"),
            zVn(Hu(this.serverName, this.serverConfig), r) ? void 0 : R
          );
        Ge(this.serverName, "Token refresh returned no tokens"),
          h("failure", "no_tokens_returned"),
          m("mcp_oauth_refresh", "mcp_oauth_refresh_no_tokens");
        return;
      } catch (v) {
        if (v instanceof Xpe) {
          Ge(this.serverName, `Token refresh denied by issuer-echo policy: ${d(v)}`),
            h("failure", "issuer_echo_denied"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_issuer_echo_denied");
          return;
        }
        if (v instanceof Jpe && v.code === $ee.InvalidGrant) {
          Ge(this.serverName, `Token refresh failed with invalid_grant: ${v.message}`);
          let { freshTokens: x } = await this.readConcurrentRefreshWinner();
          if (x) return (a("mcp_oauth_refresh", "mcp_oauth_refresh_concurrent_winner"), x);
          Ge(this.serverName, "No valid tokens in storage, clearing stored tokens"),
            h("failure", "invalid_grant"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_invalid_grant"),
            await this.invalidateCredentials("tokens"),
            n6t.emit(this.serverName);
          return;
        }
        if (v instanceof Jpe && (v.code === "invalid_client" || v.code === "unauthorized_client")) {
          Ge(
            this.serverName,
            "Token refresh failed: DCR client expired or invalid; clearing stored client registration",
          );
          let { tokenData: x, freshTokens: P } = await this.readConcurrentRefreshWinner();
          if (P) return (a("mcp_oauth_refresh", "mcp_oauth_refresh_concurrent_winner"), P);
          if (x?.clientId && k && x.clientId !== k.client_id) {
            Ge(this.serverName, "Another process re-registered client; preserving"),
              h("failure", "concurrent_reregister"),
              a("mcp_oauth_refresh", "mcp_oauth_refresh_concurrent_reregister");
            return;
          }
          h("failure", v.code === "unauthorized_client" ? "unauthorized_client" : "invalid_client"),
            m(
              "mcp_oauth_refresh",
              v.code === "unauthorized_client"
                ? "mcp_oauth_refresh_unauthorized_client"
                : "mcp_oauth_refresh_invalid_client",
            ),
            await this.invalidateCredentials("all"),
            n6t.emit(this.serverName);
          return;
        }
        if (Pe(v)) {
          Ge(
            this.serverName,
            `Token refresh failed: token response rejected by SDK schema: ${d(v)}`,
          ),
            h("failure", "token_response_schema_rejected"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_token_response_schema_rejected");
          return;
        }
        let _ = v instanceof e1t,
          T = v instanceof Error && /timeout|timed out|etimedout|econnreset/i.test(v.message),
          R =
            v instanceof Jpe &&
            (v.code === $ee.ServerError ||
              v.code === $ee.TemporarilyUnavailable ||
              v.code === $ee.TooManyRequests ||
              !Qe.has(v.code)),
          O = T || R || _;
        if (!O || g >= i) {
          Ge(this.serverName, `Token refresh failed: ${Fwt(v, this.serverConfig.url)}`),
            h("failure", O ? "transient_retries_exhausted" : "request_failed"),
            m("mcp_oauth_refresh", "mcp_oauth_refresh_request_failed");
          return;
        }
        let U = 1000 * Math.pow(2, g - 1);
        Ge(this.serverName, `Token refresh failed, retrying in ${U}ms (attempt ${g}/${i})`),
          await G(U);
      }
    }
    return;
  }
}
async function h2d() {
  let e = process.env.MCP_CLIENT_SECRET;
  if (e) return e;
  if (!process.stdin.isTTY)
    throw Error(
      "No TTY available to prompt for client secret. Set MCP_CLIENT_SECRET env var instead.",
    );
  return new Promise((r, i) => {
    process.stderr.write("Enter OAuth client secret: "), process.stdin.setRawMode?.(!0);
    let n = "",
      h = (g) => {
        let k = g.toString();
        if (
          k ===
            `
` ||
          k === "\r"
        )
          process.stdin.setRawMode?.(!1),
            process.stdin.removeListener("data", h),
            process.stderr.write(`
`),
            r(n);
        else if (k === "\x03")
          process.stdin.setRawMode?.(!1),
            process.stdin.removeListener("data", h),
            i(Error("Cancelled"));
        else if (k === "\x7F" || k === "\b") n = n.slice(0, -1);
        else n += k;
      };
    process.stdin.on("data", h);
  });
}
async function g2d(e, r, i) {
  let n = Hu(e, r);
  try {
    return await Vo().mutate((h) => ({
      ...h,
      mcpOAuthClientConfig: { ...h.mcpOAuthClientConfig, [n]: { clientSecret: i } },
    }));
  } catch (h) {
    return { success: !1, warning: d(h) };
  }
}
async function y2d(e, r) {
  let i = Hu(e, r);
  await Vo().mutate((n) => {
    if (!n.mcpOAuthClientConfig?.[i]) return n;
    let h = { ...n.mcpOAuthClientConfig };
    return (delete h[i], { ...n, mcpOAuthClientConfig: h });
  });
}
async function Cvl(e, r) {
  let n = await Vo().readAsync(),
    h = Hu(e, r);
  return n?.mcpOAuthClientConfig?.[h];
}
function dt(e) {
  if (!e) return;
  if ("scope" in e && typeof e.scope === "string") return e.scope;
  if ("default_scope" in e && typeof e.default_scope === "string") return e.default_scope;
  return;
}
function lLd(e, r) {
  if (e !== null && e.split(" ").includes("offline_access")) return e;
  if (!r?.scopes_supported?.includes("offline_access")) return e;
  return e === null ? "offline_access" : `${e} offline_access`;
}
var Jt = [
    "login.microsoftonline.com",
    "login.microsoftonline.us",
    "login.partner.microsoftonline.cn",
    "login.chinacloudapi.cn",
  ],
  Yt = [".b2clogin.com", ".ciamlogin.com"];
function dLd(e) {
  try {
    let r = (typeof e === "string" ? new URL(e) : e).hostname;
    return Jt.includes(r) || Yt.some((i) => r.endsWith(i));
  } catch {
    return !1;
  }
}
export {
  jVn,
  iLd,
  aLd,
  vvl,
  Evl,
  cEr,
  Xpe,
  uEr,
  Tvl,
  WVn,
  d2d,
  c2d,
  u2d,
  VCs,
  f2d,
  p2d,
  m2d,
  Avl,
  K1i,
  fEr,
  GVn,
  h2d,
  g2d,
  y2d,
  Cvl,
  lLd,
  dLd,
};
