// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { p, me } from "/$bunfs/root/chunk-8q86f8bc.js";
import { A, H, d, b, q, oa, Uoe } from "/$bunfs/root/chunk-xjthbgqx.js";
import { Ir } from "/$bunfs/root/chunk-m8fd4txa.js";
import { G, rn, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { ze } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F, nr, s8, $6, yy, Cmo, We, Ed } from "/$bunfs/root/chunk-j1694q4f.js";
import { Ut, t, y, re } from "/$bunfs/root/chunk-j2pvqqjj.js";
import {
  nja,
  oUe,
  Ndi,
  hCd,
  gfo,
  xW,
  rja,
  jXe,
  iWt,
  aja,
  kNn,
  nos,
  WQo,
  oos,
  bCd,
  oAt,
  yfo,
  rAt,
  lja,
  eX,
  Wh,
} from "/$bunfs/root/chunk-km97xqf9.js";
import { KB, ZC } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Wp, mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import {
  _pd,
  L5o,
  yio,
  wio,
  bio,
  Cpd,
  vQs,
  Pc,
  Zio,
  ja,
  Qm,
  fl,
  U3o,
  L$,
  Fxa,
  cy,
  fo,
  fT,
  rue,
  QO,
  iw,
  V3o,
  q3o,
  dH,
  aao,
  rp,
  dao,
  P2e,
  Rt,
  Cd,
  Z3,
  Pvt,
  h7e,
  QI,
  yao,
  klt,
  lBt,
  oYo,
  dye,
  iYo,
  Er,
  $s,
  S,
  EYo,
  I7r,
  M7r,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { ut } from "/$bunfs/root/chunk-damdrea3.js";
import { l, dl } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { ve, _l, cXo } from "/$bunfs/root/chunk-b6qnje9k.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { YL, _Z, Y1t } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { pH, qkd } from "/$bunfs/root/chunk-nygg6d2r.js";
import { gkd, Uo, ykd } from "/$bunfs/root/chunk-we8hdwty.js";
import { zge } from "/$bunfs/root/chunk-n0pkg9j9.js";
import {
  HYr,
  lve,
  dve,
  P6o,
  VXs,
  NYr,
  Mkt,
  KAa,
  Bud,
  qXs,
  YXs,
  jud,
  AIn,
  yso,
  ktn,
  JXs,
  QXs,
  ZXs,
  O6o,
  qAa,
  YAa,
  FYr,
  eJs,
  Fat,
  XAa,
  Sso,
  JAa,
  tJs,
  cve,
  QAa,
  D9e,
  vtn,
  $Yr,
  Bj,
  I6o,
  Etn,
  UYr,
  BYr,
  HB,
  jj,
  eCa,
  nUt,
  W_,
  cT,
  bso,
  oJs,
  NQ,
  tCa,
  rJs,
  jYr,
  sJs,
  kso,
  vso,
  iJs,
  nCa,
  WYr,
  oCa,
  D6o,
  aJs,
  oUt,
  iCa,
  aCa,
  Tso,
  GYr,
  L6o,
  Ttn,
  lJs,
  hCa,
  Ev,
  fFe,
  N6o,
  dJs,
  vCa,
  ECa,
  Lx,
} from "/$bunfs/root/chunk-9pjxn5gm.js";
import { jAa } from "/$bunfs/root/chunk-b1p4b5bv.js";
import { Nud } from "/$bunfs/root/chunk-gvep5y8h.js";
import { pve } from "/$bunfs/root/chunk-mkxnexwf.js";
import { Qie } from "/$bunfs/root/chunk-n0k9zr9k.js";
import { Vx } from "/$bunfs/root/chunk-g3ctvadg.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { R_ } from "/$bunfs/root/chunk-5pa5wwth.js";
import { gKa, bn } from "/$bunfs/root/chunk-hyt2v425.js";
import { De, it } from "/$bunfs/root/chunk-grpz3ary.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
import { U, C } from "/$bunfs/root/chunk-g9vxew3r.js";
import { ae } from "/$bunfs/root/chunk-6n1fz86k.js";
import { statSync as vi } from "fs";
import { unlink as Ci, writeFile as Si } from "fs/promises";
function v6o() {
  if (Wh()) return Nud();
  if (s.CLAUDE_CODE_OAUTH_TOKEN) return "env_var";
  let e = Cmo("CLAUDE_CODE_OAUTH_TOKEN_FILE_DESCRIPTOR");
  if (e !== void 0) return e;
  if (s.ANTHROPIC_API_KEY) return "env_var";
  return Cmo("CLAUDE_CODE_API_KEY_FILE_DESCRIPTOR") ?? "none";
}
function Be(e, r, n = {}) {
  let o = setInterval(e, r);
  if (n.unref) o.unref?.();
  return { [Symbol.dispose]: () => clearInterval(o) };
}
var Qt = 3,
  Zt = 0.1;
function ei() {
  let e = S("tengu_zippy_gosling", 0);
  return typeof e === "number" && Number.isFinite(e) ? e : 0;
}
function E6o(e) {
  let r = Math.max(yy(), $6() ?? 0);
  return !zge() && Date.now() - r > e;
}
function DYr(e, r, n = {}) {
  let o = Math.round(r * (1 - (n.jitterRatio ?? Zt) * Math.random())),
    h = 0,
    f = null,
    _ = null,
    g = Be(v, o, n);
  function E() {
    if ((f?.(), (f = null), _ !== null)) clearTimeout(_), (_ = null);
  }
  function R() {
    (h = 0), E(), e();
  }
  function v() {
    let P = ei();
    if (!(P > 0 && E6o(P)) || h >= Qt) {
      R();
      return;
    }
    h++,
      (f ??= s8(() => {
        _ ??= setTimeout(() => {
          g[Symbol.dispose](), (g = Be(v, o, n)), R();
        }, 0);
      }));
  }
  return {
    [Symbol.dispose]: () => {
      g[Symbol.dispose](), E();
    },
  };
}
var ti = [
  ["text/html", "html"],
  ["application/json", "json"],
  ["text/json", "json"],
  ["text/", "text"],
];
function Ge(e) {
  let r = e.toLowerCase();
  return ti.find(([n]) => r.includes(n))?.[1] ?? "other";
}
function I9e(e) {
  if (!De(e)) return !1;
  return Vx(e["request-id"]);
}
function M9e(e) {
  if (!De(e)) return {};
  return { requestIdPresent: I9e(e), responseContentType: Ge(String(e["content-type"] ?? "")) };
}
function T6o(e) {
  let r = it(e, "response");
  return De(r) ? M9e(r.headers) : {};
}
var gt = [
    "ENOTFOUND",
    "EAI_AGAIN",
    "ECONNREFUSED",
    "ECONNRESET",
    "ETIMEDOUT",
    "EHOSTUNREACH",
    "ENETUNREACH",
    "EPIPE",
    "ERR_TLS_HANDSHAKE_STALLED",
    "CERT_ERROR",
    "ABORTED",
    "OTHER",
  ],
  yt = [
    "invalid_request_error",
    "authentication_error",
    "permission_error",
    "not_found_error",
    "rate_limit_error",
  ],
  HXs = [
    "ip_not_in_allowed_range",
    "claude_code_key_creator_not_member",
    "organization_disabled",
    "organization_on_hold",
    "restricted_regime_endpoint",
    "oauth_not_allowed_for_organization",
    "oauth_scope_insufficient",
    "token_expired",
    "oauth_application_deactivated",
    "oauth_token_no_organization",
    "oauth_token_no_account",
    "oauth_account_not_member",
  ],
  vud = [
    "token_expired",
    "token_revoked",
    "token_invalid",
    "credential_invalid",
    "org_access_revoked",
    "workspace_revoked",
    "application_deactivated",
    "token_no_organization",
    "token_no_account",
    "account_not_member",
  ];
function Z$t(e) {
  let r = e?.response,
    n = r?.data?.error;
  if (!n || typeof n !== "object") return {};
  let o = typeof n.type === "string" ? n.type : void 0,
    h = n.details?.error_code,
    f =
      typeof h === "string"
        ? h
        : typeof n.error_code === "string"
          ? n.error_code
          : typeof n.code === "string"
            ? n.code
            : void 0,
    _ = typeof n.message === "string" ? n.message : void 0,
    g =
      f === void 0 && _ !== void 0 && (o === "authentication_error" || o === "permission_error")
        ? ii(_)
        : void 0;
  return {
    serverErrorType: o === void 0 ? void 0 : yt.includes(o) ? o : "other",
    serverErrorCode: f === void 0 ? void 0 : HXs.includes(f) ? f : "other",
    ...(g !== void 0 && { serverAuthDenial: g }),
    ...(I9e(r?.headers) && { serverErrorStamped: !0 }),
  };
}
function Dat(e) {
  return e.serverErrorStamped === !0 && e.serverErrorType !== "other" ? e.serverErrorType : void 0;
}
function ii(e) {
  if (e.startsWith("Organization access has been revoked")) return "org_access_revoked";
  if (e.startsWith("Workspace access has been revoked")) return "workspace_revoked";
  if (/^OAuth (?:access )?token has been revoked\b/.test(e)) return "token_revoked";
  if (/^OAuth (?:access )?token has expired\b/.test(e)) return "token_expired";
  if (e.startsWith("OAuth access token is invalid") || e.startsWith("Invalid bearer token"))
    return "token_invalid";
  if (e.startsWith("OAuth token application has been deactivated"))
    return "application_deactivated";
  if (e.startsWith("Account is no longer a member of the organization"))
    return "account_not_member";
  if (e.startsWith("Token lacks associated organization")) return "token_no_organization";
  if (e.startsWith("Token lacks associated account")) return "token_no_account";
  if (e.startsWith("Credential is invalid")) return "credential_invalid";
  return "other";
}
var ri = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
function x$(e) {
  if (e instanceof Error) return ri.test(e.name) ? e.name : "Error";
  return e === null ? "null" : typeof e;
}
class St {
  settings = void 0;
  policy = void 0;
  settingsBarrier = void 0;
  policyBarrier = void 0;
  isDefaultCommand = void 0;
  openStartupBlocks = 0;
  policyGate = void 0;
  settingsReader = void 0;
  orgGateShadow = void 0;
  orgGateShadowSettle = void 0;
  orgGateShadowLogged = !1;
  unregisterOrgGateShadowExitFlush = void 0;
  logged = !1;
  unregisterExitFlush = void 0;
}
var ni = new W(() => new St());
function Ve(e = performance.now()) {
  return Ed() ? void 0 : Math.round(e);
}
function _t(e, r) {
  return e === void 0 || r === void 0 ? void 0 : Math.max(e, r);
}
function Q(e) {
  try {
    let r = nr(ni);
    if (r.logged) return;
    (r.unregisterExitFlush ??= Ut(() => Q((n) => $e(n, "exit")))), e(r);
  } catch (r) {
    i(H(r));
  }
}
function Eud(e) {
  Q((r) => {
    r.isDefaultCommand ??= e;
  });
}
function Ne(e) {
  Q((r) => {
    r.policyGate ??= e;
  });
}
function Tud(e) {
  Q((r) => {
    r.settingsReader ??= e;
  });
}
function Aud(e, r) {
  Q((n) => {
    (n.orgGateShadow ??= e), (n.orgGateShadowSettle ??= r);
  });
}
var Ke = new Set(["ineligible", "superseded"]);
function YPe(e, r) {
  Q((n) => {
    let o = n[e];
    if (o !== void 0 && !Ke.has(o.source)) return;
    (n[e] = { ...r, settledMs: Ve() }), Ue(n);
  });
}
function Stn(e, r, { since: n, supersede: o = !1 } = {}) {
  Q((h) => {
    Et(h, e, r, n, o), Ue(h);
  });
}
function NXs(e, { supersede: r = !1 } = {}) {
  let n = performance.now(),
    o = !1;
  return (
    Q((h) => {
      h.openStartupBlocks++, (o = !0);
    }),
    (h) =>
      Q((f) => {
        if (!o) return;
        (o = !1), f.openStartupBlocks--, Et(f, e, h, n, r), Ue(f);
      })
  );
}
function Et(e, r, n, o, h) {
  let f = r === "settings" ? "settingsBarrier" : "policyBarrier";
  if (e[f] !== void 0 && !h) return;
  let _ = performance.now();
  e[f] = {
    result: typeof n === "function" ? n() : n,
    waitMs: o === void 0 ? 0 : Math.round(_ - o),
    crossedMs: Ve(_),
  };
}
function fso() {
  let e = Promise.resolve();
  return (
    Q((r) => {
      let n = fe(r.policyGate);
      (e = dl(Pt, wt(r, "exit", n)).catch((o) => {
        i(H(o));
      })),
        kt(r, n, "exit");
    }),
    e
  );
}
function Cud() {
  Q((e) => $e(e, "first_prompt"));
}
function Ue(e) {
  if (
    e.settings &&
    e.policy &&
    e.settingsBarrier &&
    e.policyBarrier &&
    !Ke.has(e.settings.source) &&
    !Ke.has(e.policy.source) &&
    e.openStartupBlocks === 0
  )
    $e(e, "both_resolved");
}
var Pt = "tengu_managed_config_ready",
  oi = "tengu_org_config_gate_shadow";
function $e(e, r) {
  let n = fe(e.policyGate);
  l(Pt, wt(e, r, n)), kt(e, n, r);
}
function kt(e, r, n) {
  if (e.orgGateShadow === void 0 || e.orgGateShadowLogged) return;
  if (n !== "exit" && e.orgGateShadowSettle !== void 0) {
    if (e.unregisterOrgGateShadowExitFlush !== void 0) return;
    (e.unregisterOrgGateShadowExitFlush = Ut(async () => He(e, fe(e.policyGate), "exit"))),
      e
        .orgGateShadowSettle()
        .catch(() => {})
        .then(() => He(e, fe(e.policyGate), "settled"));
    return;
  }
  He(e, r, n);
}
function He(e, r, n) {
  if (e.orgGateShadow === void 0 || e.orgGateShadowLogged) return;
  (e.orgGateShadowLogged = !0), e.unregisterOrgGateShadowExitFlush?.();
  try {
    l(oi, {
      ...e.orgGateShadow({ settings: e.settings, policy: e.policy, policyGateFields: r }),
      shadow_trigger: p(n),
    });
  } catch (o) {
    i(
      new A(
        `org-config gate: the shadow verdict readers threw (${x$(o)})`,
        "org-config gate: the shadow verdict readers threw",
      ),
    );
  }
}
function wt(e, r, n) {
  (e.logged = !0), e.unregisterExitFlush?.();
  let { settings: o, policy: h, settingsBarrier: f, policyBarrier: _ } = e;
  return {
    trigger: p(r),
    emitted_ms: Ve(),
    is_default_command: e.isDefaultCommand,
    settled_ms: _t(o?.settledMs, h?.settledMs),
    barrier_crossed_ms: _t(f?.crossedMs, _?.crossedMs),
    ...vt("settings", o),
    ...Ct("settings", f),
    ...fe(e.settingsReader),
    ...vt("policy", h),
    ...Ct("policy", _),
    ...n,
  };
}
function fe(e) {
  if (e === void 0) return {};
  try {
    return e();
  } catch (r) {
    return (
      i(
        new A(
          `org-config gate: a registered gate-field reader threw (${x$(r)})`,
          "org-config gate: a registered gate-field reader threw",
        ),
      ),
      {}
    );
  }
}
function vt(e, r) {
  return {
    [`${e}_source`]: r ? p(r.source) : p("pending"),
    [`${e}_had_cache`]: r?.hadCache,
    [`${e}_awaited`]: r?.awaited,
    [`${e}_fetch_ms`]: r?.fetchMs,
    [`${e}_settled_ms`]: r?.settledMs,
  };
}
function Ct(e, r) {
  return {
    [`${e}_barrier`]: r ? p(r.result) : p("not_reached"),
    [`${e}_barrier_wait_ms`]: r?.waitMs,
  };
}
function FXs({ kind: e, answer: r, account: n }) {
  if (r === void 0) return "no_answer";
  try {
    let { result: o } = jXe({
      jws: r.jws,
      kind: e,
      orgUuid: n?.organizationUuid || void 0,
      accountUuid: n?.accountUuid || void 0,
      workspaceUuid: n?.workspaceUuid || void 0,
      unanchoredClaims: "accept",
      bodySha: r.bodySha(),
      nowMs: Date.now(),
      roots: eX(),
    });
    return o === "valid" || o === "unsigned" ? o : "invalid";
  } catch {
    return "invalid";
  }
}
async function At({
  kind: e,
  cachePath: r,
  bodySha: n,
  orgUuid: o,
  accountUuid: h,
  workspaceUuid: f,
  readOrgPin: _,
  onJudged: g,
}) {
  try {
    let E = await bCd(r),
      R = Date.now(),
      v = performance.now(),
      P = {
        jws: E?.jws,
        kind: e,
        orgUuid: o,
        accountUuid: h,
        workspaceUuid: f,
        bodySha: n,
        nowMs: R,
        roots: eX(),
      },
      T = jXe({ ...P, unanchoredClaims: "refuse" }),
      k =
        (T.result === "aud_mismatch" && o === void 0) ||
        (T.result === "sub_mismatch" && h === void 0)
          ? jXe({ ...P, unanchoredClaims: "accept" })
          : T,
      w = Math.round((performance.now() - v) * 1000),
      I = si({
        held: { orgUuid: o, accountUuid: h, workspaceUuid: f },
        readOrgPin: _,
        verification: k,
      });
    try {
      g(I);
    } catch (V) {
      t(`signed-cache: telling the loader failed: ${d(V)}`, { level: "error" });
    }
    l("tengu_signed_cache_shadow", {
      cache: p(e),
      result: p(T.result),
      age_s: T.ageSeconds,
      cert_hours_left: T.certHoursLeft,
      verify_micros: w,
      has_org_uuid: o !== void 0,
      has_account_uuid: h !== void 0,
      has_workspace_uuid: f !== void 0,
      ws_unanchored: T.wsUnanchored === !0,
      absence: T.absence === !0,
      states_lifetime: T.statesLifetime === !0,
      stored_copy: p(oAt(I)),
    });
  } catch (E) {
    t(`Signed cache: shadow check failed (${e}) - ${d(E)}`);
  }
}
function si({ held: e, readOrgPin: r, verification: n }) {
  try {
    return lja({ verification: n, held: e, pinnedOrgs: r() });
  } catch (o) {
    return (
      t(`signed-cache: the organization pin could not be read: ${d(o)}`, { level: "error" }),
      { trusted: !1, reason: "org_pin_unknown" }
    );
  }
}
function $Xs({
  kind: e,
  cachePath: r,
  bodySha: n,
  readStoredAccount: o,
  readOrgPin: h,
  onJudged: f,
}) {
  try {
    let _ = o();
    At({
      kind: e,
      cachePath: r,
      bodySha: n,
      orgUuid: _?.organizationUuid || void 0,
      accountUuid: _?.accountUuid || void 0,
      workspaceUuid: _?.workspaceUuid || void 0,
      readOrgPin: h,
      onJudged: f,
    }).catch(() => {});
  } catch {}
}
function UXs({ kind: e, jws: r, trustedPrincipal: n, gate: o }) {
  try {
    if (r === void 0) return;
    let { result: h } = jXe({
      jws: r,
      kind: e,
      orgUuid: n.orgUuid,
      accountUuid: n.accountUuid,
      workspaceUuid: n.workspaceUuid,
      unanchoredClaims: "refuse",
      bodySha: rja,
      nowMs: Date.now(),
      roots: eX(),
    });
    if (h !== "aud_mismatch" && h !== "sub_mismatch") return;
    l("tengu_signed_cache_principal_change", {
      cache: p(e),
      differs: p(h === "aud_mismatch" ? "aud" : "sub"),
      stored_copy_gate: p(o),
    });
  } catch (h) {
    t(`signed-cache: live principal check failed: ${d(h)}`);
  }
}
import { request as di } from "http";
import { request as ci } from "https";
var ai = "tengu_foamy_rabbit";
function pso() {
  if (!Y1t() && (s.https_proxy || s.HTTPS_PROXY)) return !1;
  return Ir(ai, !0);
}
var TAa = { "Cache-Control": "no-cache", Pragma: "no-cache" };
function BXs(e) {
  return `${e}${Qie}`;
}
var li = 120000,
  ui = "ERR_TLS_HANDSHAKE_STALLED";
function pi(e) {
  e.destroy(
    Object.assign(
      Error(
        "The TLS handshake with the server did not finish in the time allowed. Check the network or proxy.",
      ),
      { code: ui },
    ),
  );
}
function hi(e) {
  return {
    request(r, n) {
      if (r.protocol !== "https:") return di(r, n);
      let o = ci(r, n),
        h = o.setTimeout.bind(o),
        f,
        _ = !1;
      o.setTimeout = (...P) => {
        if (_) return h(...P);
        return ((f = P), o);
      };
      let g,
        E,
        R = () => {
          if (!_) (E = performance.now()), (g = setTimeout(pi, e, o)), g.unref();
        },
        v = () => {
          if (((_ = !0), clearTimeout(g), f)) {
            let [P, ...T] = f,
              k = E === void 0 ? 0 : performance.now() - E;
            h(P && Math.max(P, Math.min(k, e / 2)), ...T);
          }
        };
      return (
        o.once("socket", (P) => {
          if (
            o.reusedSocket ||
            (!P.connecting && "secureConnecting" in P && P.secureConnecting === !1)
          ) {
            v();
            return;
          }
          if ((P.once("secureConnect", v), P.connecting)) P.once("connect", R);
          else R();
        }),
        o.once("close", () => clearTimeout(g)),
        o
      );
    },
  };
}
async function A6o(e) {
  let r = await On.get(e.endpoint, {
      headers: {
        "User-Agent": qi(),
        ...TAa,
        ...(e.ifNoneMatch !== void 0 && { "If-None-Match": `"${e.ifNoneMatch}"` }),
        ...(e.clientCapabilities !== void 0 && {
          "anthropic-client-capabilities": e.clientCapabilities,
        }),
        ...e.authHeaders,
      },
      timeout: e.timeoutMs,
      maxRedirects: 0,
      adapter: "http",
      ...(pso() && { proxy: !1 }),
      ...(e.endpoint.startsWith("https:") &&
        e.socketPath === void 0 && { transport: hi(e.handshakeBoundMs ?? li) }),
      validateStatus: e.acceptAny2xx
        ? (_) => (_ >= 200 && _ < 300) || _ === 304
        : (_) => _ === 200 || _ === 304,
      ...(e.socketPath !== void 0 && { socketPath: e.socketPath }),
      ...(e.signal !== void 0 && { signal: e.signal }),
      ...(e.httpsAgent !== void 0 && { httpsAgent: e.httpsAgent }),
    }).catch((_) => {
      if (On.isAxiosError(_) && _.code === "ECONNABORTED" && _.request?.res)
        _.code = "ERR_BAD_RESPONSE";
      throw _;
    }),
    n = r.headers ?? {},
    o = iWt(n),
    h = n[bio],
    f = vQs(typeof h === "string" ? h : void 0);
  if (r.status === 304)
    return {
      kind: "not_modified",
      signature: o,
      requestIdPresent: I9e(n),
      tunnelCredentialEpoch: f,
    };
  return {
    kind: "ok",
    data: r.data,
    signature: o,
    contentType: String(n["content-type"] ?? "").toLowerCase(),
    requestIdPresent: I9e(n),
    tunnelCredentialEpoch: f,
  };
}
function bt(e) {
  if (!On.isAxiosError(e)) return;
  let r = e.response?.headers?.[bio];
  return vQs(typeof r === "string" ? r : void 0);
}
var fi = new Set(gt);
function mi(e) {
  return fi.has(e);
}
var gi = new Set(["ECONNABORTED", "ERR_CANCELED"]);
function Lt(e) {
  if (e === void 0) return;
  if (mi(e)) return e;
  if (qkd(e)) return "CERT_ERROR";
  if (gi.has(e)) return "ABORTED";
  return;
}
function bIn(e) {
  let r = e !== null && typeof e === "object" && "cause" in e ? e.cause : void 0;
  return Lt(b(e)) ?? Lt(b(r)) ?? "OTHER";
}
var yi = new W(() => ze());
function Tt() {
  return yi.of(F().host);
}
function jXs() {
  Tt().emit();
}
function Ot(e) {
  return Tt().subscribe(e);
}
class Ft {
  run = null;
}
var _i = new W(() => new Ft());
function Mt() {
  return _i.of(F().host);
}
async function WXs() {
  await Mt().run?.();
}
function It(e) {
  let r = Mt();
  return (
    (r.run = e),
    () => {
      if (r.run === e) r.run = null;
    }
  );
}
var tt = () => s.CLAUDE_CODE_MANAGED_CONFIG_PREFETCH === !0;
function AAa(e) {
  tt = e;
}
var rt = 1e4,
  CAa = rt + 2000,
  Kt = 5,
  Ei = 3600000,
  Dt = [15000, 15000, 30000, 60000, 180000, 600000],
  xt = 0.2,
  Ri = 60000;
function Xe() {
  return S("tengu_shimmying_stardust", !1);
}
var Rud = 60000;
function Pi(e) {
  return e === "load" ? "other" : e;
}
function Bt(e) {
  return e === "accelerated_retry" || e === "api_success_trigger" || e === "api_refusal_trigger";
}
var ki = 30000,
  eUt = 5000,
  bFd = 86400000,
  wi = "computer_use_apps_v1";
function kFd(e, r) {
  let n = e || void 0;
  if (!dye()) return n;
  return iYo(n, r ?? ($Yr() ? Ai() : Le()));
}
function Le() {
  if ($Yr()) return;
  let e = aCa();
  if (e !== null) {
    let r = Date.now() - e;
    return r >= 0 ? r : void 0;
  }
  try {
    let r = Date.now() - Math.trunc(vi(HB()).mtimeMs);
    return r >= 0 ? r : void 0;
  } catch {
    return;
  }
}
function Ai() {
  let e = YAa();
  if (e === null) return;
  let r = Date.now() - e;
  return r >= 0 ? r : void 0;
}
var je = Date.now();
function Gt(e) {
  let r = Bj();
  if (!r) return e;
  JAa(e.compliance_taints);
  let n = C([...r.compliance_taints, ...e.compliance_taints.filter((o) => !gkd(o))]).slice(0, AIn);
  if (n.length === r.compliance_taints.length) return r;
  return { ...r, compliance_taints: n };
}
function Vt() {
  return BXs(jj() ? "http://localhost" : mn().BASE_API_URL);
}
function nt() {
  return Vt();
}
function ge() {
  if (jj()) return "local machine (via claude ssh tunnel)";
  try {
    return new URL(nt()).host;
  } catch {
    return "unknown host";
  }
}
function oe(e) {
  return xW(Ttn(e));
}
function Ht(e, r) {
  return e?.computer_use_apps === void 0 ? r : void 0;
}
function ave() {
  return W_() && bso() === null;
}
function bi() {
  if (jj())
    return { authType: s.CLAUDE_CODE_OAUTH_TOKEN ? "oauth" : "api_key", apiKeyFromHelper: !1 };
  let e = null,
    r = "none";
  try {
    let h = fT(() => L$({ skipRetrievingKeyFromApiKeyHelper: !0 }));
    (e = h.key), (r = h.source);
  } catch {}
  let n = r === "apiKeyHelper",
    o = Boolean(e) || n;
  if (!o && fT(ja)) return { authType: "wif", apiKeyFromHelper: !1 };
  if (Rt() && fo()?.accessToken) return { authType: "oauth", apiKeyFromHelper: !1 };
  return o
    ? { authType: "api_key", apiKeyFromHelper: n }
    : { authType: "oauth", apiKeyFromHelper: !1 };
}
function Li(e, r) {
  if (jj()) return "proxy";
  switch (e.authType) {
    case "api_key":
      return e.apiKeyFromHelper ? "helper_key" : "static_key";
    case "oauth":
      return r.sentStoredLogin === void 0
        ? void 0
        : r.sentStoredLogin
          ? "stored_login"
          : "injected_token";
    case "wif":
      return;
  }
}
function Wt() {
  if (jj()) return s.CLAUDE_CODE_OAUTH_TOKEN ? "CLAUDE_CODE_OAUTH_TOKEN" : "none";
  return fT(fl).source;
}
function Ti() {
  if (jj()) return { proxy_in_use: !1, proxy_is_loopback: !1 };
  let e;
  try {
    e = _Z(nt());
  } catch {
    return { proxy_in_use: !1, proxy_is_loopback: !1 };
  }
  if (e === void 0) return { proxy_in_use: !1, proxy_is_loopback: !1 };
  let r = YL(e);
  return { proxy_in_use: !0, proxy_is_loopback: r !== void 0 && R_(r.hostname) };
}
async function Oi(e, r, n, o, h, f, _, g = Kt, { hedge: E = !1, prefetched: R } = {}) {
  let v = null,
    P = (k, w = !1) => Nt(e, r, n, o, _, k, w),
    T = !1;
  for (let k = 1; k <= g + 1; k++) {
    let w = R ?? klt(P);
    if (((R = void 0), E && k === 1)) {
      let N = await lBt({
        first: w,
        send: (Y) => P(Y, !0),
        isAnswer: (Y, B) =>
          Y.success ||
          (Y.skipRetry === !0 && !(B && Y.errorCode === "auth_failed" && Y.httpStatus === 401)),
        stillWanted: tt,
        retryFollows: g > 0,
      });
      (v = N.result), (T ||= N.hedged);
    } else v = await w.attempt;
    if (((v.attempts = k), T)) v.hedged = !0;
    if (v.success || v.skipRetry || k > g) return v;
    f(v);
    let I = We() ? yao : void 0,
      V = pH(k, void 0, I?.retryMaxDelayMs, void 0, I?.retryBaseDelayMs);
    if ((t(`Policy limits: Retry ${k}/${g} after ${V}ms`), await G(V, h), h?.aborted)) return v;
  }
  return v;
}
async function Nt(e, r, n, o, h, f, _ = !1) {
  let g,
    E,
    R = !1,
    v = 0,
    P = Pvt(h.recoveries),
    T = jj(),
    k = null,
    w = null,
    I = !1,
    V = null,
    N,
    Y = null;
  try {
    let B = nt(),
      O = yio(),
      J = async () => {
        await rJs(o, n);
        let j = et(),
          K = await fT(() => Z3(gfo() ? {} : { envBearerFallbackFor: B })),
          ce = Qm();
        if (
          ((V =
            ce !== void 0 && !Rt() && K.headers.Authorization === `Bearer ${ce}` ? dve(ce) : null),
          K.error)
        )
          return ((I = !0), (k = null), (w = null), K);
        tCa();
        let u = NQ();
        (N = N6o()), (Y = kso());
        let te = u === null ? null : se(u);
        return (
          (I = j !== te),
          (k = I ? null : te),
          (w = k !== null && ye(u) ? Te(u) : V !== null && Pc() ? qt(V) : null),
          K
        );
      };
    if (!T) {
      g = await P2e({ credentials: n });
      let j = await J();
      if (j.error)
        return {
          success: !1,
          errorCode: "auth_failed",
          authUnavailableReason: j.reasonCode,
          tokenRefreshOutcome: g,
          skipRetry: !dao(g, void 0),
        };
      O = j.headers;
      let K = fo();
      R = Boolean(
        K?.accessToken && K.refreshToken && O.Authorization === `Bearer ${K.accessToken}`,
      );
    }
    let de = kFd(e, r),
      ee = async () => {
        if ((v++, v > 1)) P = Pvt(h.recoveries);
        let j = v === 1 || T ? O : (await J()).headers;
        return A6o({
          endpoint: B,
          authHeaders: j,
          ifNoneMatch: de,
          clientCapabilities: wi,
          timeoutMs: rt,
          ...(We() && { handshakeBoundMs: yao.policyHandshakeBoundMs }),
          socketPath: T,
          signal: f,
        });
      },
      M = T
        ? await ee()
        : await QI(ee, {
            credentials: n,
            gateToSessionOAuthCredential: !0,
            oauthRefreshLatch: h,
            signal: f,
            onForcedRefreshOutcome: (j) => {
              (E = { outcome: j }), (h.lastOutcome = j);
            },
          });
    if (M.kind === "not_modified") {
      if (!de || !e)
        return (
          t("Policy limits: 304 to an unconditional request"),
          {
            success: !1,
            errorCode: "request_failed",
            httpStatus: 304,
            skipRetry: !0,
            principalKeyAtWire: k,
            askedKeyAtWire: w,
            principalMovedAtWire: I,
            stampAtWire: N,
            retriedAfter401: v > 1,
          }
        );
      if (!M.requestIdPresent && dye())
        return (
          t(
            "Policy limits: 304 without Anthropic's request id \u2014 an intermediary's answer, keeping cached restrictions",
          ),
          {
            success: !1,
            errorCode: "request_failed",
            httpStatus: 304,
            skipRetry: !0,
            requestIdPresent: !1,
            principalKeyAtWire: k,
            askedKeyAtWire: w,
            principalMovedAtWire: I,
            stampAtWire: N,
            retriedAfter401: v > 1,
          }
        );
      if (v === 1 && !_) h7e(h, P);
      return (
        t("Policy limits: Using cached restrictions (304)"),
        {
          success: !0,
          response: null,
          signature: M.signature,
          requestIdPresent: !0,
          principalKeyAtWire: k,
          askedKeyAtWire: w,
          principalMovedAtWire: I,
          bearerDigestAtWire: Y,
          stampAtWire: N,
          retriedAfter401: v > 1,
          ...(V !== null && v === 1 && { sentEnvBearerDigest: V }),
          ...(M.tunnelCredentialEpoch !== void 0 && {
            tunnelCredentialEpoch: M.tunnelCredentialEpoch,
          }),
        }
      );
    }
    let z = L6o(M.data);
    if (!z.success) {
      let j = Fi(z.error.issues[0]?.path[0]),
        K = Ge(M.contentType);
      return (
        t(`Policy limits: Invalid response format - field=${j} ct=${K} - ${z.error.message}`),
        {
          success: !1,
          errorCode: "parse_failed",
          parseErrorField: j,
          parseErrorContentType: K,
          responseContentType: K,
          requestIdPresent: M.requestIdPresent,
          skipRetry: Xe(),
          principalKeyAtWire: k,
          askedKeyAtWire: w,
          principalMovedAtWire: I,
          stampAtWire: N,
          retriedAfter401: v > 1,
        }
      );
    }
    h7e(h, P);
    let Z = yso(M.data);
    if (Z > 0)
      return (
        t(`Policy limits: Fetched with ${Z} malformed compliance_taints element(s) dropped`),
        {
          success: !0,
          response: z.data,
          parseErrorField: "compliance_taints",
          lossyComplianceTaints: !0,
          signature: M.signature,
          principalKeyAtWire: k,
          askedKeyAtWire: w,
          principalMovedAtWire: I,
          bearerDigestAtWire: Y,
          stampAtWire: N,
          retriedAfter401: v > 1,
          ...(V !== null && { sentEnvBearerDigest: V }),
          ...(M.tunnelCredentialEpoch !== void 0 && {
            tunnelCredentialEpoch: M.tunnelCredentialEpoch,
          }),
        }
      );
    return (
      t("Policy limits: Fetched successfully"),
      {
        success: !0,
        response: z.data,
        signature: M.signature,
        principalKeyAtWire: k,
        askedKeyAtWire: w,
        principalMovedAtWire: I,
        bearerDigestAtWire: Y,
        stampAtWire: N,
        retriedAfter401: v > 1,
        ...(V !== null && { sentEnvBearerDigest: V }),
        ...(M.tunnelCredentialEpoch !== void 0 && {
          tunnelCredentialEpoch: M.tunnelCredentialEpoch,
        }),
      }
    );
  } catch (B) {
    let { kind: O, status: J, message: de } = oa(B),
      ee = { ...Z$t(B), ...T6o(B) },
      M = E !== void 0 ? E.outcome : R && h.attempted ? h.lastOutcome : void 0,
      z = bt(B),
      Z = {
        ...(v > 0 && {
          principalKeyAtWire: k,
          askedKeyAtWire: w,
          principalMovedAtWire: I,
          stampAtWire: N,
        }),
        ...(z !== void 0 && { tunnelCredentialEpoch: z }),
      };
    switch (
      (t(`Policy limits: fetch failed (${O}${J ? ` ${J}` : ""}) from ${ge()} \u2014 ${de}`), O)
    ) {
      case "auth":
        return {
          success: !1,
          errorCode: "auth_failed",
          httpStatus: J,
          tokenRefreshOutcome: g,
          skipRetry: !(J === 401 && R && dao(g, E)),
          retriedAfter401: v > 1,
          forcedRefreshOutcome: M,
          sentStoredLogin: R,
          ...ee,
          ...Z,
        };
      case "timeout":
        return { success: !1, errorCode: "timeout", errno: bIn(B), retriedAfter401: v > 1, ...Z };
      case "network":
        return {
          success: !1,
          errorCode: "network_error",
          errno: bIn(B),
          skipRetry: L5o(b(B)),
          retriedAfter401: v > 1,
          ...Z,
        };
      default:
        return {
          success: !1,
          errorCode: "request_failed",
          httpStatus: J,
          skipRetry: Uoe(J) || L5o(b(B)),
          retriedAfter401: v > 1,
          forcedRefreshOutcome: M,
          ...(O === "http" && J === void 0 && { noResponse: !0, errno: bIn(B) }),
          ...ee,
          ...Z,
        };
    }
  }
}
async function RAa(e, { timeoutMs: r } = {}) {
  if (ve() !== "firstParty" || !_l()) return null;
  try {
    let n = {
        endpoint: Vt(),
        authHeaders: { Authorization: `Bearer ${e}`, "anthropic-beta": Wp },
        timeoutMs: rt,
        acceptAny2xx: !0,
      },
      o = r === void 0 ? await A6o(n) : await KB(r, ({ signal: f }) => A6o({ ...n, signal: f }));
    if (o.kind === "not_modified")
      return (t("Policy limits (bearer read): 304 to an unconditional request"), null);
    let h = L6o(o.data);
    if (!h.success)
      return (
        t(`Policy limits (bearer read): invalid response format \u2014 ${h.error.message}`), null
      );
    return h.data;
  } catch (n) {
    let { kind: o, status: h, message: f } = oa(n);
    return (
      t(`Policy limits (bearer read): fetch failed (${o}${h ? ` ${h}` : ""}) \u2014 ${f}`), null
    );
  }
}
function Fi(e) {
  if (e === void 0) return "root";
  return e === "restrictions" || e === "compliance_taints" || e === "defaults" ? e : "other";
}
function qe() {
  return {
    has_custom_base_url: cXo(),
    via_unix_socket: jj() !== void 0,
    has_unix_socket: s.ANTHROPIC_UNIX_SOCKET !== void 0,
    has_auth_token: Boolean(Qm()),
    has_api_key_helper: Boolean(cy()),
    api_key_prefix: p(fT(U3o)),
  };
}
var Mi = [
  "EACCES",
  "EPERM",
  "EROFS",
  "ENOSPC",
  "EDQUOT",
  "ENOENT",
  "ENOTDIR",
  "EISDIR",
  "EMFILE",
  "ENFILE",
  "EBUSY",
];
function $t(e) {
  return e !== void 0 && Mi.includes(e) ? e : "other";
}
function be(e) {
  return $t(b(e));
}
function Ii(e) {
  let r = "telemetryCode" in e ? e.telemetryCode : void 0;
  return $t(r === "UnexpectedAbsent" || r === gKa ? "ENOENT" : r);
}
function Qe() {
  return ut.state("policy-limits");
}
var Ze = 1048576;
async function xAa(e) {
  if (!ae() || e === void 0 || !W_() || D9e()) return;
  try {
    let r = QXs(),
      n = await e.read([{ key: Qe(), offset: 0, length: Ze + 1 }]);
    if (!n.ok) {
      t(`Policy limits: prime read failed: ${n.error.code}; raw cache read stays`);
      return;
    }
    let o = n.value.items[0];
    if (!o.found) {
      lJs(e, null);
      return;
    }
    if (o.totalBytes > Ze) {
      t("Policy limits: prime skipped (oversize cache); raw cache read stays");
      return;
    }
    let h = GYr(Buffer.from(o.value).toString("utf-8"));
    lJs(e, h === null ? null : oJs(h, ZXs(r)));
  } catch (r) {
    t(`Policy limits: prime failed: ${d(r)}`);
  }
}
class PAa {
  storageV5;
  credentials;
  used = !1;
  constructor(e = {}) {
    (this.storageV5 = e.storageV5), (this.credentials = e.credentials);
  }
  adoptStartupServices(e) {
    if (e.storageV5 === void 0 && e.credentials === void 0) return "nothing to adopt";
    if (this.storageV5 !== void 0 || this.credentials !== void 0) return "already composed";
    if (this.used) return "already used";
    return ((this.storageV5 = e.storageV5), (this.credentials = e.credentials), "adopted");
  }
  oauthRefreshLatch = { attempted: !1, recoveries: { begun: 0, running: 0 } };
  prefetchSlot = new oYo();
  renewOAuthRefreshLatch() {
    this.oauthRefreshLatch = {
      attempted: !1,
      lastOutcome: this.oauthRefreshLatch.lastOutcome,
      recoveries: { begun: 0, running: 0 },
    };
  }
  prefetch() {
    if (!W_()) return;
    let e = et();
    if (e === null) return;
    let r = BYr() ? null : bso(),
      n = r === ktn ? null : r,
      o = n ? oe(n) : void 0,
      { credentials: h, storageV5: f, oauthRefreshLatch: _ } = this;
    this.prefetchSlot.set(
      {
        checksum: o,
        generation: this.sessionGeneration,
        diskEpoch: Etn(),
        endpointHost: ge(),
        storageV5: f,
        credentials: h,
        principalKey: e,
      },
      (g) => Nt(Ht(n, o), dye() ? Le() : void 0, h, f, _, g),
      (g) => g.success || g.httpStatus === 404,
    );
  }
  poller = null;
  cleanupRegistered = !1;
  loadingCompletePromise = null;
  loadingCompleteResolve = null;
  loadingTimeoutId = null;
  abortController = new AbortController();
  firstPromptStateLogged = !1;
  cacheWriteFailureLogged = !1;
  sessionGeneration = 0;
  serverConfirmedGeneration = -1;
  verdictPrincipalIdentity = null;
  verdictKey = null;
  verdictPrincipalKind = null;
  askedKey = null;
  cyclesInFlight = 0;
  unsettledCycles = new Set();
  principalCheckOwed = !1;
  unclassifiedRecheckTimer = null;
  stopCredentialWatch = null;
  stopTunnelEpochWatch = null;
  stopRegimeRefusalWatch = null;
  stopKeyApprovalWatch = null;
  stopFlagWatch = null;
  regimeRefusalRefetch = null;
  regimeRefusalRefetchStartedAtMs = void 0;
  tunnelEpochSeen = void 0;
  tunnelVerdictEpoch = void 0;
  tunnelRepolledForEpoch = void 0;
  principalCheckQueued = !1;
  signedCacheShadowChecked = !1;
  storedCopyShadow = void 0;
  storedCopyReported = !1;
  storedCopyAtStart = void 0;
  liveAnswer = void 0;
  livePrincipalChecked = !1;
  cacheClearEpoch = 0;
  verdictlessRetry = null;
  verdictlessRetryStep = 0;
  stopNetworkWatch = null;
  verdictlessEpisode = null;
  startupLoadState = "not_started";
  startupLoadClaimed = !1;
  startupLoadGeneration = 0;
  prefetchAdmittedGeneration = -1;
  startupLoadErrorCode;
  startupLoadCredentialState;
  startupLoadOutcomeReason;
  startupLoadHttpStatus;
  startupLoadServerErrorType;
  startupLoadServerErrorCode;
  startupLoadServerAuthDenial;
  startupLoadLastAttempt;
  latestLoad;
  startupAwaitResult = "not_awaited";
  gateSnapshotThisRun;
  coldStartFirstWaitAtMs = void 0;
  coldStartWaitedMs = 0;
  recordStartupAwaitResult(e) {
    this.startupAwaitResult = e;
  }
  get coldStartTimedOut() {
    return this.startupAwaitResult === "timed_out";
  }
  async awaitColdStartVerdict() {
    let e = performance.now();
    this.coldStartFirstWaitAtMs ??= e;
    let r = Math.max(0, Math.round(this.coldStartFirstWaitAtMs + eUt - e)),
      n;
    try {
      await rn(this.waitForLoad(), r, "policy_limits_cold_await"), (n = "completed");
    } catch {
      n = "timed_out";
    }
    if (
      ((this.coldStartWaitedMs += performance.now() - e), this.startupAwaitResult !== "timed_out")
    )
      this.recordStartupAwaitResult(n);
    return n;
  }
  get coldStartVerdictWait() {
    return this.coldStartFirstWaitAtMs === void 0
      ? null
      : { waitedMs: this.coldStartWaitedMs, firstAtMs: this.coldStartFirstWaitAtMs };
  }
  async admitPrefetched(e) {
    let r = (n) => (
      t(`Policy limits: host prefetch not admitted (${n})`), { admitted: !1, refused: n }
    );
    try {
      if (!W_()) return r("ineligible");
      if (
        this.startupLoadClaimed ||
        this.cyclesInFlight > 0 ||
        this.serverConfirmedGeneration === this.sessionGeneration
      )
        return r("already_loading");
      if (this.prefetchAdmittedGeneration === this.sessionGeneration) return r("already_admitted");
      let n = NQ();
      if (
        n === null ||
        n.kind !== "org" ||
        n.unclassified === !0 ||
        n.descriptor !== `org:${e.orgUuid.toLowerCase()}` ||
        n.bearerDigest === void 0 ||
        n.bearerDigest !== e.bearerDigest
      )
        return r("principal_mismatch");
      let o = ge();
      if (e.endpointHost !== o) return r("endpoint_mismatch");
      let h = Date.now() - e.fetchedAtMs;
      if (!Number.isFinite(e.fetchedAtMs) || h < -Rud || h > Rud) return r("stale");
      let f = L6o(e.data);
      if (!f.success) return r("unparseable");
      if (yso(e.data) > 0) return r("lossy_taints");
      let _ = f.data,
        g = this.sessionGeneration,
        E = Bj() !== null;
      (this.used = !0),
        (this.prefetchAdmittedGeneration = g),
        Ne(() => this.managedConfigPolicyGateFields()),
        FYr(_),
        this.recordVerdictPrincipal(n);
      let R = Etn(),
        v = await this.saveCachedResponse(_, g, aja(e.signature), n, "prior_evidence");
      if (this.sessionGeneration !== g) {
        if (
          (YPe("policy", { source: "superseded", hadCache: E, awaited: !1 }),
          v !== "stale" && v !== "skipped")
        )
          await this.deleteCacheFile(), I6o();
        return (this.dropUnconfirmedSessionCache(), r("superseded"));
      }
      if (
        (YPe("policy", { source: "cache", hadCache: E, awaited: !1 }), v === "saved" && Etn() === R)
      )
        UYr();
      return (
        t(
          `Policy limits: admitted the host's prefetch as this session's prior-evidence verdict (${Object.keys(_.restrictions).length} restriction(s), ${_.compliance_taints?.length ?? 0} taint(s), persisted=${v})`,
        ),
        { admitted: !0 }
      );
    } catch (n) {
      return (i(n), r("error"));
    }
  }
  ensureLoadRequested(e) {
    let r =
      this.startupLoadClaimed &&
      this.startupLoadState === "not_started" &&
      !this.loadingCompletePromise &&
      W_();
    if (this.startupLoadClaimed && !r) return;
    this.initializeLoadingPromise(), this.load(e).catch((n) => i(n));
  }
  stop() {
    if (
      (this.sessionGeneration++,
      (this.latestLoad = void 0),
      (this.gateSnapshotThisRun = void 0),
      this.prefetchSlot.clear(),
      (this.verdictPrincipalIdentity = null),
      (this.verdictPrincipalKind = null),
      (this.verdictKey = null),
      (this.askedKey = null),
      (this.cyclesInFlight = 0),
      (this.principalCheckOwed = !1),
      this.unclassifiedRecheckTimer !== null)
    )
      clearTimeout(this.unclassifiedRecheckTimer), (this.unclassifiedRecheckTimer = null);
    this.stopCredentialWatch?.(),
      (this.stopCredentialWatch = null),
      this.stopTunnelEpochWatch?.(),
      (this.stopTunnelEpochWatch = null),
      this.stopRegimeRefusalWatch?.(),
      (this.stopRegimeRefusalWatch = null),
      this.stopKeyApprovalWatch?.(),
      (this.stopKeyApprovalWatch = null),
      this.stopFlagWatch?.(),
      (this.stopFlagWatch = null),
      (this.regimeRefusalRefetchStartedAtMs = void 0),
      this.renewOAuthRefreshLatch(),
      I6o(),
      Tso(),
      this.stopBackgroundPolling(),
      this.abortController.abort(),
      (this.abortController = new AbortController()),
      O6o(null),
      tJs(null),
      QAa(),
      this.releaseLoadingPromise();
  }
  releaseLoadingPromise() {
    if (
      (this.loadingCompleteResolve?.(),
      (this.loadingCompletePromise = null),
      (this.loadingCompleteResolve = null),
      this.loadingTimeoutId !== null)
    )
      clearTimeout(this.loadingTimeoutId), (this.loadingTimeoutId = null);
  }
  initializeLoadingPromise(e) {
    if (this.loadingCompletePromise) return;
    if (W_())
      this.loadingCompletePromise = new Promise((r) => {
        this.loadingCompleteResolve = r;
        let n = () => {
          if (this.loadingCompleteResolve !== r) return;
          this.loadingTimeoutId = setTimeout(
            (o) => {
              if (this.loadingCompleteResolve === o)
                t("Policy limits: Loading promise timed out, resolving anyway"),
                  this.loadingCompleteResolve(),
                  (this.loadingCompleteResolve = null);
            },
            ki,
            r,
          );
        };
        if (e === void 0) n();
        else e.then(n, n);
      });
  }
  async waitForLoad() {
    if (this.loadingCompletePromise) await this.loadingCompletePromise;
  }
  async saveCachedResponse(e, r, n, o, h) {
    if (this.sessionGeneration !== r)
      return (
        t("Policy limits: skipped saving a fetch that outlived the account session"), "stale"
      );
    if (D9e()) return "skipped";
    if (!HYr(o))
      return (
        t(
          "Policy limits: no server-attributable principal for this credential; the verdict is used for the session and not persisted",
        ),
        "skipped"
      );
    let f;
    try {
      f = await this.writeStampForSave(e, o, h);
    } catch (g) {
      return (
        this.recordCacheWriteFailure(g instanceof Error ? g.message : "unknown error", be(g)),
        "failed"
      );
    }
    if (f === null) return "failed";
    let _ = oe(e);
    if (ae() && this.storageV5 !== void 0) {
      let g, E;
      try {
        let R = await this.storageV5.write(Qe(), y(Ttn(e), null, 2), {
          publishDiscipline: "inPlace",
          mode: 384,
        });
        if (R.ok)
          return (
            t(`Policy limits: Saved to ${HB()}`), await kNn(HB(), n), await this.sealSavedBody(f, _)
          );
        (g = bn(R.error)), (E = Ii(R.error));
      } catch (R) {
        (g = d(R)), (E = be(R));
      }
      return (Tso(), this.recordCacheWriteFailure(g, E), "failed");
    }
    try {
      let g = HB();
      await Si(g, y(Ttn(e), null, 2), { encoding: "utf-8", mode: 384 }),
        t(`Policy limits: Saved to ${g}`),
        await kNn(g, n);
    } catch (g) {
      return (
        Tso(),
        this.recordCacheWriteFailure(g instanceof Error ? g.message : "unknown error", be(g)),
        "failed"
      );
    }
    return this.sealSavedBody(f, _);
  }
  async sealSavedBody(e, r) {
    try {
      await e.rewrite();
    } catch (n) {
      let o = await Mkt(HB());
      if ((oUt(o), o.kind !== "ok" || o.stamp.identity !== e.identity || o.stamp.sha !== r)) {
        if (o.kind !== "ok") {
          let h = await this.readDiskBody();
          if (
            (h.kind === "unreadable" || (h.kind === "body" && h.checksum === r)) &&
            !(await this.removeBodyLeavingStamp())
          ) {
            let _ = await Mkt(HB());
            if ((oUt(_), _.kind !== "ok")) await e.vouch();
          }
        }
        return (
          this.recordCacheWriteFailure(n instanceof Error ? n.message : "unknown error", be(n)),
          "failed"
        );
      }
    }
    return (aJs(r, e.evidence, e.confirmedAt), "saved");
  }
  async readDiskBody() {
    let e = !1,
      r;
    try {
      r = await ZC(re(), HB(), Ze, (o) => {
        e = o.isFile();
      });
    } catch (o) {
      return { kind: q(o) ? "none" : "unreadable" };
    }
    if (e) return { kind: "unreadable" };
    let n = r === null ? null : GYr(r);
    return n === null ? { kind: "none" } : { kind: "body", checksum: oe(n) };
  }
  async removeBodyLeavingStamp() {
    if ((Tso(), await WQo(HB()), ae() && this.storageV5 !== void 0))
      try {
        await this.storageV5.delete(Qe());
      } catch {}
    try {
      return (await Ci(HB()), !0);
    } catch (e) {
      return q(e);
    }
  }
  async removeUnstampedBody() {
    if (D9e()) return;
    let e = await Mkt(HB());
    if ((oUt(e), e.kind === "absent")) await this.removeBodyLeavingStamp();
  }
  async removeSupersededLegacyBody(e, r) {
    if (!hCa(e)) return;
    let n = await Mkt(HB());
    if ((oUt(n), n.kind !== "absent")) return;
    let o = await this.readDiskBody();
    if (o.kind !== "body" || o.checksum !== r) return;
    t(
      "Policy limits: removed an unstamped cache this credential cannot restamp after the server superseded it",
    ),
      await this.removeBodyLeavingStamp();
  }
  async writeStampForSave(e, r, n) {
    let o = HB(),
      h = await Mkt(o);
    if ((oUt(h), NYr(h)))
      return (
        t(
          `Policy limits: the cache stamp could not be read just now (${h.code}); nothing persisted this cycle`,
        ),
        null
      );
    let f = KAa({
      principal: r,
      bodySha: oe(e),
      confirmedAt: Date.now(),
      bodyTaints: e.compliance_taints,
      previous: VXs(h, D6o()),
      authority: n,
    });
    return (
      await qXs(o, f),
      {
        identity: f.identity,
        evidence: P6o(f),
        confirmedAt: f.confirmed_at,
        rewrite: () => qXs(o, f),
        vouch: async () => {
          await YXs(o, f);
        },
      }
    );
  }
  async restampConfirmedCache(e, r, n, o, h, f) {
    if (this.sessionGeneration !== o || !HYr(n) || r === void 0 || iCa() !== r) return;
    let _ = this.cacheClearEpoch,
      g = await Mkt(HB());
    if ((oUt(g), g.kind !== "absent" && !(g.kind === "ok" && g.stamp.sha === r))) return;
    let E = KAa({
      principal: n,
      bodySha: r,
      confirmedAt: !dye() ? Date.now() : g.kind === "ok" ? g.stamp.confirmed_at : f,
      bodyTaints: e.compliance_taints,
      previous: VXs(g, D6o()),
      authority: h,
    });
    if ((await YXs(HB(), E), this.cacheClearEpoch !== _)) {
      await this.deleteCacheFile();
      return;
    }
    if (this.sessionGeneration !== o) return;
    aJs(r, P6o(E), E.confirmed_at);
  }
  recordCacheWriteFailure(e, r) {
    if ((t(`Policy limits: Failed to save - ${e}`), !this.cacheWriteFailureLogged))
      (this.cacheWriteFailureLogged = !0),
        l("tengu_policy_limits_cache_write_failed", { errno: p(r) });
  }
  async fetchAndLoad(e, r, n = !1) {
    let o = this.sessionGeneration;
    this.cyclesInFlight++;
    let h = this.runFetchCycle(e, r, n);
    this.unsettledCycles.add(h);
    try {
      await h;
    } finally {
      this.unsettledCycles.delete(h), this.endCycle(o);
    }
  }
  async _settleCyclesForTesting() {
    while (this.unsettledCycles.size > 0) await Promise.allSettled([...this.unsettledCycles]);
  }
  endCycle(e) {
    if (this.sessionGeneration !== e) return;
    if ((this.cyclesInFlight--, this.cyclesInFlight === 0 && this.principalCheckOwed))
      (this.principalCheckOwed = !1), this.onCredentialMayHaveChanged();
  }
  async runFetchCycle(e, r, n) {
    this.used = !0;
    let o = e === "policy_limits_load" && !this.startupLoadClaimed;
    if (o) (this.startupLoadClaimed = !0), (this.startupLoadGeneration = this.sessionGeneration);
    if ((Ne(() => this.managedConfigPolicyGateFields()), !W_())) {
      this.prefetchSlot.clear(), YPe("policy", { source: "ineligible", hadCache: !1, awaited: n });
      return;
    }
    if (o) this.startupLoadState = "in_flight";
    let h = BYr() ? null : bso(),
      f = h === ktn ? null : h,
      _ = h === null ? void 0 : nCa(),
      g = Etn(),
      E = Le(),
      R = Date.now(),
      v = NQ(),
      P = v === null ? "" : lve(v),
      T = !Bt(r);
    if (f && !Bj()) Sso(f);
    let k = Bj();
    if (
      f &&
      k !== null &&
      this.verdictPrincipalIdentity === null &&
      this.serverConfirmedGeneration !== this.sessionGeneration
    )
      if (ye(v) && WYr() === "match" && oCa() === lve(v) && oe(k) === oe(f))
        this.recordVerdictPrincipal(v);
      else this.ensureCredentialWatch();
    if (f) YPe("policy", { source: "cache", hadCache: !0, awaited: n });
    let w = f ? oe(f) : void 0,
      I = this.cacheClearEpoch;
    if (!this.signedCacheShadowChecked) {
      if (
        ((this.signedCacheShadowChecked = !0),
        (this.storedCopyAtStart = D9e()
          ? "not_read"
          : { enforced: oUe(), gateAnswer: iJs(), hadCopy: f !== null }),
        w !== void 0 && !D9e())
      )
        $Xs({
          kind: "policy-limits",
          cachePath: HB(),
          bodySha: w,
          readStoredAccount: Cd,
          readOrgPin: pve,
          onJudged: (u) => {
            this.storedCopyShadow = u;
          },
        });
    }
    let V = bi(),
      N = V.authType,
      Y = Date.now(),
      B = this.abortController.signal,
      O = this.sessionGeneration,
      J = cve(),
      de = () => {
        let u = cve();
        return u !== null && u.success && u !== J;
      },
      ee = !1,
      M = !1,
      z = (u) => {
        if (((ee = !0), !u.success && de())) return;
        this.recordFetchOutcome(O, I, u, P, T);
      },
      Z = () =>
        z({ success: !1, errorCode: "request_failed", httpStatus: null, host: ge(), retrying: !1 });
    if (e === "policy_limits_load" && this.prefetchSlot.pending) {
      let u = await iw(this.credentials);
      if (u !== "store" || s.CLAUDE_CODE_OAUTH_TOKEN) rue();
      if (q3o(u)) await dH(F().host, this.credentials);
      v = NQ();
    }
    let j = v === null ? null : se(v),
      K = ge(),
      ce =
        e === "policy_limits_load"
          ? this.prefetchSlot.take(
              (u) =>
                u.checksum === w &&
                u.generation === O &&
                u.diskEpoch === g &&
                u.endpointHost === K &&
                u.storageV5 === this.storageV5 &&
                u.credentials === this.credentials &&
                u.principalKey === j,
            )
          : void 0;
    try {
      let u = await Oi(
        Ht(f, w),
        E,
        this.credentials,
        this.storageV5,
        B,
        (L) => {
          if (o && this.startupLoadState === "in_flight")
            this.startupLoadLastAttempt = {
              errorCode: L.errorCode ?? "request_failed",
              httpStatus: L.httpStatus ?? void 0,
              serverErrorType: Dat(L),
              serverErrorCode: Ye(L),
              serverAuthDenial: Je(L),
            };
          if (cve()?.success) return;
          this.recordFetchOutcome(
            O,
            I,
            {
              success: !1,
              host: K,
              httpStatus: L.httpStatus ?? null,
              errorCode: L.errorCode ?? "request_failed",
              retrying: !0,
            },
            P,
            T,
          );
        },
        this.oauthRefreshLatch,
        Bt(r) ? 0 : We() ? yao.maxRetries : Kt,
        { hedge: n && tt(), prefetched: ce },
      );
      if (this.sessionGeneration !== O || B.aborted) {
        if (o && this.startupLoadState === "in_flight") this.failStartupLoad("session_changed");
        YPe("policy", { source: "superseded", hadCache: f !== null, awaited: n }),
          t("Policy limits: Discarding a fetch that outlived the account session"),
          a(e, "cycle_aborted");
        return;
      }
      let te = NQ(),
        le = te === null ? null : se(te),
        Oe = u.principalKeyAtWire === void 0 ? le : u.principalKeyAtWire,
        Fe = u.success && this.isStaleTunnelCredentialEpoch(u.tunnelCredentialEpoch);
      if (Fe)
        t(
          "Policy limits: this answer came back under an older claude ssh credential epoch than one already seen; not installing it",
        );
      let X = u.principalMovedAtWire === !0 || Oe !== le;
      if (!X && u.askedKeyAtWire !== void 0 && u.askedKeyAtWire !== null)
        this.askedKey = u.askedKeyAtWire;
      if (X)
        t(
          "Policy limits: the credential changed principal during the fetch; this response is used for the session but not persisted or attributed",
        ),
          (v = null);
      else if (j !== le)
        t(
          "Policy limits: the credential changed principal before the request went out; attributing the response to the principal it authenticated as",
        ),
          (v = te);
      if (Etn() !== g)
        t("Policy limits: the disk snapshot predates an account-boundary hold; not installable"),
          (f = null);
      let Ce = u.success && u.response === null && !f,
        D = u.success && !Ce && !Fe;
      if (!D)
        this.observeTunnelCredentialEpoch(
          u.tunnelCredentialEpoch,
          u.success ? "a stale policy answer" : "a refused policy request",
          !1,
        );
      let ie = Fe
          ? "stale_tunnel_credential"
          : Ce
            ? "spurious_304"
            : (u.errorCode ?? "request_failed"),
        Me = D ? void 0 : ie,
        ot = Li(V, u),
        st = ot === "injected_token" ? aao() : void 0,
        at = {
          errorCode: ie,
          httpStatus: u.httpStatus,
          serverErrorType: u.serverErrorType,
          serverErrorCode: u.serverErrorCode,
          serverAuthDenial: u.serverAuthDenial,
          tokenRefreshOutcome: u.tokenRefreshOutcome,
          forcedRefreshOutcome: u.forcedRefreshOutcome,
          authUnavailableReason: u.authUnavailableReason,
          authType: N,
          credentialOrigin: ot,
          injectedTokenRecovery: st,
          noResponse: u.noResponse,
        },
        he = EYo(at),
        Ie = D ? void 0 : he,
        dt =
          D || u.serverErrorStamped === !0 || !dye()
            ? Ie
            : EYo({
                ...at,
                serverErrorType: void 0,
                serverErrorCode: void 0,
                serverAuthDenial: u.httpStatus === 401 ? u.serverAuthDenial : void 0,
              }),
        ct = I7r(
          D
            ? { succeeded: !0, responseKind: u.response === null ? "not_modified" : "body" }
            : {
                succeeded: !1,
                failure:
                  u.authUnavailableReason !== void 0
                    ? "no_credentials"
                    : ie === "timeout"
                      ? "timeout"
                      : ie === "network_error" || u.noResponse
                        ? "network"
                        : ie === "parse_failed"
                          ? "parse"
                          : u.httpStatus !== void 0
                            ? "http"
                            : "other",
                httpStatus: u.httpStatus,
                serverErrorType: u.serverErrorType,
                serverErrorCode: u.serverErrorCode,
                serverAuthDenial: u.serverAuthDenial,
                credentialState: Ie,
                tokenRefreshOutcome: u.tokenRefreshOutcome,
                forcedRefreshOutcome: u.forcedRefreshOutcome,
                errno: u.errno,
                responseContentType: u.responseContentType ?? u.parseErrorContentType,
                requestIdPresent: u.requestIdPresent,
              },
        ),
        Se = Date.now(),
        Yt = WYr(),
        Ee = oUe(),
        zt = iJs(),
        lt = Ee ? _ : rAt(this.storedCopyShadow),
        Jt = yfo({ enforced: Ee, gateAnswer: zt, hadCopy: f !== null }, this.storedCopyShadow),
        pt = !this.storedCopyReported;
      if (((this.storedCopyReported = !0), (M = D), o))
        (this.startupLoadState = D ? "succeeded" : "failed"),
          (this.startupLoadErrorCode = Me),
          (this.startupLoadCredentialState = dt),
          (this.startupLoadOutcomeReason = ct),
          (this.startupLoadHttpStatus = D ? void 0 : (u.httpStatus ?? void 0)),
          (this.startupLoadServerErrorType = D ? void 0 : Dat(u)),
          (this.startupLoadServerErrorCode = D ? void 0 : Ye(u)),
          (this.startupLoadServerAuthDenial = D ? void 0 : Je(u)),
          (this.startupLoadLastAttempt = void 0);
      if (e === "policy_limits_load" && this.sessionGeneration === O)
        this.latestLoad = D
          ? { succeeded: !0 }
          : {
              succeeded: !1,
              errorCode: Me,
              credentialState: dt,
              httpStatus: u.httpStatus ?? void 0,
              serverErrorType: Dat(u),
              serverErrorCode: Ye(u),
              serverAuthDenial: Je(u),
            };
      let Re = { source: D ? "fetch" : "error", hadCache: f !== null, awaited: n, fetchMs: Se - Y };
      if (!D) YPe("policy", Re);
      let Pe,
        ht = !1;
      if (
        !u.success &&
        (!u.skipRetry || u.errorCode === "parse_failed") &&
        r !== "api_refusal_trigger" &&
        Xe()
      ) {
        Pe = this.staleFallbackSource();
        let L = r !== "api_success_trigger";
        if (Pe === null) {
          if (((ht = this.armVerdictlessRetry()), L)) this.armNetworkKick();
        } else if (!this.hasLiveVerdict() && L) this.armNetworkKick();
      }
      let pe = D ? (u.response ?? f) : null;
      if (
        ((this.liveAnswer = pe === null ? void 0 : { jws: u.signature, bodySha: () => oe(pe) }),
        D && u.signature !== void 0 && lt !== void 0 && !this.livePrincipalChecked)
      )
        (this.livePrincipalChecked = !0),
          UXs({
            kind: "policy-limits",
            jws: u.signature,
            trustedPrincipal: lt,
            gate: Ee ? "enforced" : "shadow",
          });
      if (
        (l("tengu_policy_limits_fetch", {
          duration_ms: Se - Y,
          ms_since_startup: Se - je,
          success: D,
          had_cache: f !== null,
          cache_stamp: p(Yt),
          stored_copy: pt ? p(Jt) : void 0,
          stored_copy_gate: pt ? p(Ee ? "enforced" : "shadow") : void 0,
          cache_age_ms: E,
          attempts: u.attempts,
          prefetched: ce !== void 0,
          hedged: u.hedged === !0,
          restrictions_denied_count: pe
            ? U(Object.values(pe.restrictions), (L) => !L.allowed)
            : void 0,
          compliance_taint_count: pe ? (pe.compliance_taints?.length ?? 0) : void 0,
          is_load: e === "policy_limits_load",
          awaited: n,
          auth_type: p(N),
          error_code: me(Me),
          token_source: p(Wt()),
          credential_road: p(v6o()),
          ...qe(),
          auth_unavailable_reason: me(u.authUnavailableReason),
          token_refresh_outcome: N === "oauth" ? me(u.tokenRefreshOutcome) : void 0,
          forced_refresh_outcome: N === "oauth" ? me(u.forcedRefreshOutcome) : void 0,
          retried_after_401: u.retriedAfter401 ?? !1,
          http_status: u.httpStatus,
          parse_error_field: me(u.parseErrorField),
          parse_error_content_type: me(u.parseErrorContentType),
          server_error_type: me(u.serverErrorType),
          server_error_code: me(u.serverErrorCode),
          server_auth_denial: me(u.serverAuthDenial),
          injected_token_recovery: me(D ? void 0 : st),
          credential_state: me(Ie),
          outcome_reason: p(ct),
          response_kind: D ? p(u.response === null ? "not_modified" : "body") : void 0,
          request_id_present: u.requestIdPresent,
          response_content_type: me(u.responseContentType),
          fetch_trigger: p(r),
          verdictless_retry_scheduled: ht,
          error_errno: me(u.errno),
          ...Ti(),
        }),
        !D)
      ) {
        z({
          success: !1,
          host: K,
          httpStatus: u.httpStatus ?? null,
          errorCode: ie,
          retrying: !1,
          credentialState: he,
          ...(u.serverErrorCode !== void 0 && { serverErrorCode: u.serverErrorCode }),
        });
        let L = Pe !== void 0 ? Pe : this.staleFallbackSource();
        if (L) {
          t(
            Ce
              ? "Policy limits: 304 with no outstanding ETag \u2014 using stale cache"
              : "Policy limits: Using stale cache after fetch failure",
          );
          let Ae = Gt(L);
          if ((Sso(Ae), this.disposeVerdictlessRetryTimer(), !this.hasLiveVerdict()))
            this.noteUnverifiedCycle(ie, !0);
          a(e, Ce ? "spurious_304" : "stale_cache_used", { credential_state: p(he) });
          return;
        }
        if (
          (u.httpStatus === 404 || u.httpStatus === 304) &&
          Bj() === null &&
          !vtn() &&
          !S("tengu_rustling_orbit", !1)
        ) {
          t(
            `Policy limits: ${u.httpStatus} with no cache, no restrictions for this session (not persisted)`,
          ),
            vso(),
            XAa(),
            (this.serverConfirmedGeneration = O),
            this.disposeVerdictlessRetryTimer(),
            this.disarmNetworkKick(),
            this.recordVerdictPrincipal(v),
            a(e, u.httpStatus === 404 ? "route_missing_fail_open" : "unsolicited_304_fail_open", {
              credential_state: p(he),
            });
          return;
        }
        this.noteUnverifiedCycle(ie, !1), m(e, ie, { credential_state: p(he) });
        return;
      }
      let ke = u.response;
      if (ke === null || ke === void 0) {
        if (!f) {
          Z(), YPe("policy", { ...Re, source: "error" }), m(e, "unexpected_error");
          return;
        }
        t("Policy limits: Cache still valid (304 Not Modified)");
        let L = f,
          Ae = f.compliance_taints,
          ft = this.serverConfirmedGeneration === O ? (Bj()?.compliance_taints ?? []) : [],
          xe = yso(Ttn(f)) > 0;
        if (xe && ft.some((mt) => !Ae.includes(mt)))
          (L = { ...f, compliance_taints: C([...ft, ...Ae]).slice(0, AIn) }),
            t("Policy limits: lossy cached compliance_taints \u2014 kept the session taint set");
        if (X) vso();
        else sJs(u.stampAtWire, u.bearerDigestAtWire);
        if (X || xe) FYr(L);
        else O6o(L);
        if (
          (eJs(X ? null : (u.sentEnvBearerDigest ?? null)),
          this.settleTunnelCredentialEpoch(u.tunnelCredentialEpoch),
          (this.serverConfirmedGeneration = O),
          this.onLiveVerdict(r),
          this.recordVerdictPrincipal(v),
          z({ success: !0, host: K }),
          !D9e() && HYr(v))
        )
          try {
            if (
              (await nos(HB(), u.signature, { keptVerifiable: Ndi() }),
              !(await oos(HB(), this.cacheClearEpoch !== I)) && !X)
            )
              await this.restampConfirmedCache(
                L,
                w,
                v,
                O,
                xe ? "prior_evidence" : "confirmed",
                E === void 0 ? 0 : Math.floor(R - E),
              );
          } catch {}
        YPe("policy", Re), c(e);
        return;
      }
      let ne = ke;
      if (u.lossyComplianceTaints) {
        let L = [...(Bj()?.compliance_taints ?? []), ...(f?.compliance_taints ?? [])];
        if (L.length > 0)
          (ne = { ...ne, compliance_taints: C([...ne.compliance_taints, ...L]).slice(0, AIn) }),
            t("Policy limits: lossy compliance_taints \u2014 kept the known taint set");
      }
      if (X) vso();
      else sJs(u.stampAtWire, u.bearerDigestAtWire);
      if (X || u.lossyComplianceTaints) FYr(ne);
      else O6o(ne);
      qAa(Se),
        eJs(X ? null : (u.sentEnvBearerDigest ?? null)),
        this.settleTunnelCredentialEpoch(u.tunnelCredentialEpoch),
        (this.serverConfirmedGeneration = O),
        this.onLiveVerdict(r),
        this.recordVerdictPrincipal(v),
        z({ success: !0, host: K });
      let Xt = Etn(),
        we = X
          ? "stale"
          : await this.saveCachedResponse(
              ne,
              O,
              ne === ke ? u.signature : void 0,
              v,
              u.lossyComplianceTaints ? "prior_evidence" : "confirmed",
            );
      if (
        (YPe("policy", Re),
        we === "skipped" &&
          !HYr(v) &&
          !X &&
          !D9e() &&
          f !== null &&
          w !== void 0 &&
          WYr() === "legacy" &&
          w !== oe(ne))
      )
        await this.removeSupersededLegacyBody(f, w);
      if (this.sessionGeneration !== O) {
        if (we !== "stale" && we !== "skipped") {
          let L = await this.deleteCacheFile();
          if ((I6o(), !L))
            t(
              "Policy limits: could not remove a dead fetch's cache write; disk adoption suppressed until the next save",
            );
        }
        if ((this.dropUnconfirmedSessionCache(), o && this.startupLoadState === "succeeded"))
          this.failStartupLoad("session_changed");
        a(e, "cycle_aborted");
        return;
      }
      if (we === "saved" && Etn() === Xt) UYr();
      if (
        (t(
          Object.keys(ne.restrictions).length > 0
            ? "Policy limits: Applied new restrictions successfully"
            : "Policy limits: No restrictions (cached empty)",
        ),
        u.lossyComplianceTaints)
      )
        a(e, "lossy_compliance_taints");
      else c(e);
    } catch {
      let u = this.sessionGeneration !== O,
        te = M && !ee;
      if (te && e === "policy_limits_load" && !u)
        this.latestLoad = {
          succeeded: !1,
          errorCode: void 0,
          credentialState: void 0,
          httpStatus: void 0,
          serverErrorType: void 0,
          serverErrorCode: void 0,
          serverAuthDenial: void 0,
        };
      if (o && (this.startupLoadState === "in_flight" || te))
        this.failStartupLoad(u ? "session_changed" : "unexpected_error");
      if (
        (YPe("policy", { source: u ? "superseded" : "error", hadCache: f !== null, awaited: n }),
        u || B.aborted)
      ) {
        a(e, "cycle_aborted");
        return;
      }
      if (!ee) Z();
      let le = this.staleFallbackSource();
      if (le) {
        t("Policy limits: Using stale cache after error");
        let Oe = Gt(le);
        if ((Sso(Oe), this.disposeVerdictlessRetryTimer(), !this.hasLiveVerdict()))
          this.noteUnverifiedCycle("unexpected_error", !0);
        a(e, "stale_cache_used");
        return;
      }
      this.noteUnverifiedCycle("unexpected_error", !1), m(e, "unexpected_error");
    }
  }
  failStartupLoad(e) {
    (this.startupLoadState = "failed"),
      (this.startupLoadErrorCode = e),
      (this.startupLoadCredentialState = void 0),
      (this.startupLoadOutcomeReason = void 0),
      (this.startupLoadHttpStatus = void 0),
      (this.startupLoadServerErrorType = void 0),
      (this.startupLoadServerErrorCode = void 0),
      (this.startupLoadServerAuthDenial = void 0),
      (this.startupLoadLastAttempt = void 0);
  }
  hasLiveVerdict() {
    let e = Bj();
    return e !== null && e !== ktn && this.serverConfirmedGeneration === this.sessionGeneration;
  }
  armVerdictlessRetry() {
    if (this.verdictlessRetry !== null) return !0;
    let e = this.verdictlessRetryStep,
      r = Dt[e];
    if (r === void 0 || !W_()) return !1;
    this.verdictlessRetryStep = e + 1;
    let n = Math.round(r * (1 - xt + 2 * xt * Math.random())),
      o = this.sessionGeneration;
    t(
      `Policy limits: no verdict \u2014 accelerated retry ${e + 1}/${Dt.length} in ${Math.round(n / 1000)}s`,
    );
    let h = DYr(
      () => {
        if ((h[Symbol.dispose](), this.verdictlessRetry === h)) this.verdictlessRetry = null;
        if (this.sessionGeneration !== o) return;
        if (Bj() !== null) return;
        this.poll("accelerated_retry").catch((f) => i(f));
      },
      n,
      { unref: !0, jitterRatio: 0 },
    );
    return ((this.verdictlessRetry = h), !0);
  }
  disposeVerdictlessRetryTimer() {
    this.verdictlessRetry?.[Symbol.dispose](), (this.verdictlessRetry = null);
  }
  armNetworkKick() {
    if (this.stopNetworkWatch !== null) return;
    let e = this.sessionGeneration,
      r = Ot(() => {
        queueMicrotask(() => {
          if (this.stopNetworkWatch !== r) return;
          try {
            this.kickOnNetworkSuccess(e);
          } catch (n) {
            i(n);
          }
        });
      });
    this.stopNetworkWatch = r;
  }
  disarmNetworkKick() {
    this.stopNetworkWatch?.(), (this.stopNetworkWatch = null);
  }
  kickOnNetworkSuccess(e) {
    if (this.sessionGeneration !== e) {
      this.disarmNetworkKick();
      return;
    }
    if (this.cyclesInFlight > 0) return;
    if ((this.disarmNetworkKick(), !W_() || this.hasLiveVerdict())) return;
    t("Policy limits: the API answered a request \u2014 re-fetching the org policy now"),
      this.poll("api_success_trigger").catch((r) => i(r));
  }
  resetAcceleratedRecovery() {
    this.disposeVerdictlessRetryTimer(), (this.verdictlessRetryStep = 0), this.disarmNetworkKick();
  }
  noteUnverifiedCycle(e, r) {
    if (this.verdictlessEpisode === null)
      this.verdictlessEpisode = {
        sinceMs: Date.now(),
        errorCode: e,
        failedCycles: 1,
        staleServed: r,
      };
    else this.verdictlessEpisode.failedCycles++;
  }
  onLiveVerdict(e) {
    this.resetAcceleratedRecovery();
    let r = this.verdictlessEpisode;
    if (r === null) return;
    this.verdictlessEpisode = null;
    let n = Date.now(),
      o = Pi(e),
      h = r.errorCode;
    l("tengu_policy_limits_verdict_recovered", {
      ms_since_startup: n - je,
      ms_verdictless: n - r.sinceMs,
      recovered_by: p(o),
      startup_error_code: p(h),
      attempts_before_recovery: r.failedCycles,
      was_stale_served: r.staleServed,
      fast_retry_enabled: Xe(),
    });
  }
  gateSnapshot() {
    return this.policyGateSnapshot();
  }
  policyGateSnapshot() {
    if (this.gateSnapshotThisRun !== void 0) return this.gateSnapshotThisRun;
    let e = cT(),
      r = e === void 0,
      n = e === "custom_base_url" ? cT({ skipBaseUrlCheck: !0 }) === void 0 : r,
      o = Lx() !== null,
      h = r ? Le() : void 0,
      f = this.hasLiveVerdict(),
      _ = {
        ineligibleReason: e,
        eligible: r,
        eligibleIfBaseUrlGateRemoved: n,
        hasCache: o,
        cacheAgeMs: h,
        liveVerdict: f,
        wouldFailClosed: r && !f && (!o || (jj() === void 0 && (h ?? 1 / 0) > bFd)),
        loadState: this.startupLoadState,
        loadFromEarlierGeneration:
          this.startupLoadClaimed && this.startupLoadGeneration !== this.sessionGeneration,
        loadErrorCode: this.startupLoadErrorCode,
        loadCredentialState: this.startupLoadCredentialState,
        loadOutcomeReason: r ? this.startupLoadOutcomeReason : M7r(V3o(e)),
        loadHttpStatus: this.startupLoadHttpStatus,
        loadLastAttempt: this.startupLoadLastAttempt,
        latestLoad: this.latestLoad,
        loadServerErrorType: this.startupLoadServerErrorType,
        loadServerErrorCode: this.startupLoadServerErrorCode,
        loadServerAuthDenial: this.startupLoadServerAuthDenial,
        awaitResult: this.startupAwaitResult,
      };
    return (
      (this.gateSnapshotThisRun = _),
      queueMicrotask(() => {
        this.gateSnapshotThisRun = void 0;
      }),
      _
    );
  }
  signatureFacts() {
    let e = this.storedCopyAtStart;
    return {
      storedCopy: e === void 0 || e === "not_read" ? "not_read" : yfo(e, this.storedCopyShadow),
      liveSigned: FXs({ kind: "policy-limits", answer: this.liveAnswer, account: Cd() }),
    };
  }
  managedConfigPolicyGateFields() {
    let e = this.policyGateSnapshot(),
      r = qe();
    return {
      policy_ineligible_reason: me(e.ineligibleReason),
      policy_eligible_if_base_url_gate_removed: e.eligibleIfBaseUrlGateRemoved,
      policy_cache_age_ms: e.cacheAgeMs,
      policy_would_fail_closed: e.wouldFailClosed,
      policy_live_verdict: e.liveVerdict,
      policy_load_state: p(e.loadState),
      policy_error_code: me(e.loadErrorCode),
      policy_credential_state: me(e.loadCredentialState),
      policy_outcome_reason: me(e.loadOutcomeReason),
      policy_has_auth_token: r.has_auth_token,
      policy_has_api_key_helper: r.has_api_key_helper,
      policy_has_custom_base_url: r.has_custom_base_url,
      policy_api_provider: p(ve()),
      policy_http_status: e.loadHttpStatus,
      policy_server_error_type: me(e.loadServerErrorType),
      policy_server_error_code: me(e.loadServerErrorCode),
      policy_server_auth_denial: me(e.loadServerAuthDenial),
    };
  }
  logCacheStateAtFirstPrompt() {
    if (this.firstPromptStateLogged) return;
    this.firstPromptStateLogged = !0;
    let e = this.policyGateSnapshot(),
      r = p(jAa());
    l("tengu_policy_limits_cache_state_at_first_prompt", {
      eligible: e.eligible,
      ineligible_reason: me(e.ineligibleReason),
      eligible_if_base_url_gate_removed: e.eligibleIfBaseUrlGateRemoved,
      has_cache: e.hasCache,
      cache_age_ms: e.cacheAgeMs,
      would_fail_closed: e.wouldFailClosed,
      live_verdict: e.liveVerdict,
      token_source: p(Wt()),
      credential_road: p(v6o()),
      ...qe(),
      ms_since_startup: Date.now() - je,
      load_state: p(e.loadState),
      startup_fetch_error_code: me(e.loadErrorCode),
      startup_credential_state: me(e.loadCredentialState),
      outcome_reason: me(e.loadOutcomeReason),
      startup_await_result: p(e.awaitResult),
      error_reporting_gate: r,
    });
  }
  async load({ startupAwaited: e = !1, singleAttempt: r = !1 } = {}) {
    if (r && this.cyclesInFlight > 0) {
      await Promise.allSettled([...this.unsettledCycles]);
      return;
    }
    return this.loadFor(r ? "accelerated_retry" : "load", e);
  }
  async loadFor(e, r = !1) {
    if (((this.used = !0), this.ensureCredentialWatch(), W_() && !this.loadingCompletePromise))
      this.loadingCompletePromise = new Promise((o) => {
        this.loadingCompleteResolve = o;
      });
    let n = this.loadingCompleteResolve;
    try {
      if ((await this.fetchAndLoad("policy_limits_load", e, r), W_()))
        this.startBackgroundPolling();
    } finally {
      if (n) {
        if ((n(), this.loadingCompleteResolve === n)) {
          if (((this.loadingCompleteResolve = null), this.loadingTimeoutId))
            clearTimeout(this.loadingTimeoutId), (this.loadingTimeoutId = null);
        }
      }
    }
  }
  async refresh({ observedBoundary: e = !1 } = {}) {
    (this.used = !0), this.stop(), this.ensureCredentialWatch(), this.initializeLoadingPromise();
    let r = W_();
    if (e) await this.removeUnstampedBody();
    else if (!(await this.deleteCacheFile()))
      t(
        "Policy limits: could not remove the previous account's cache; disk adoption stays suppressed",
      );
    if ((this.dropUnconfirmedSessionCache(), !r)) return;
    await this.loadFor("login_refresh"), t("Policy limits: Refreshed after auth change");
  }
  async clearCache() {
    if (
      ((this.used = !0),
      this.stop(),
      (this.verdictlessEpisode = null),
      this.ensureCredentialWatch(),
      !(await this.deleteCacheFile()))
    )
      t(
        "Policy limits: could not remove the previous account's cache; disk adoption stays suppressed",
      );
    this.dropUnconfirmedSessionCache();
  }
  recordFetchOutcome(e, r, n, o, h) {
    if (this.sessionGeneration === e && this.cacheClearEpoch === r) tJs(n, o, h);
  }
  staleFallbackSource() {
    if (BYr()) return Bj();
    return bso() ?? Bj();
  }
  dropUnconfirmedSessionCache() {
    if (Bj() !== null && this.serverConfirmedGeneration !== this.sessionGeneration) O6o(null);
  }
  async deleteCacheFile() {
    if ((this.cacheClearEpoch++, D9e())) return !1;
    if ((oUt(await Mkt(HB())), !(await this.removeBodyLeavingStamp()))) return !1;
    let r = await Mkt(HB());
    if (r.kind === "unusable") return !0;
    let n = VXs(r, D6o());
    if (n.seen.length === 0 && !n.incomplete) await jud(HB());
    else await YXs(HB(), Bud(n));
    return !0;
  }
  recordVerdictPrincipal(e) {
    if (e === null || ye(e)) {
      if (
        ((this.verdictPrincipalIdentity = e === null ? null : lve(e)),
        (this.verdictPrincipalKind = e === null ? null : e.kind),
        (this.verdictKey = e === null ? null : se(e)),
        e !== null)
      )
        this.askedKey = null;
    } else this.verdictKey = se(e);
    this.ensureCredentialWatch(), this.onCredentialMayHaveChanged();
  }
  isVerdictOfLiveCredential() {
    return this.verdictKey !== null && et() === this.verdictKey;
  }
  ensureCredentialWatch() {
    if (this.stopCredentialWatch === null)
      this.stopCredentialWatch = wio(this.onCredentialMayHaveChanged);
    if (this.stopTunnelEpochWatch === null)
      this.stopTunnelEpochWatch = Cpd(this.onTunnelCredentialEpoch);
    if (this.stopRegimeRefusalWatch === null)
      this.stopRegimeRefusalWatch = It(this.refetchAfterRegimeRefusal);
    if (this.stopKeyApprovalWatch === null)
      this.stopKeyApprovalWatch = Fxa(this.onCredentialMayHaveChanged);
    if (this.stopFlagWatch === null)
      this.stopFlagWatch = Er(() => {
        if (D6o().seen.length > 0 && Bj() !== null && $s()) this.onCredentialMayHaveChanged();
      });
  }
  refetchAfterRegimeRefusal = () => {
    if (Uo("hipaa")) return Promise.resolve();
    if (this.regimeRefusalRefetch !== null) return this.regimeRefusalRefetch;
    let e = Date.now(),
      r =
        this.regimeRefusalRefetchStartedAtMs === void 0
          ? void 0
          : e - this.regimeRefusalRefetchStartedAtMs,
      n = r === void 0 || r < 0 || r >= Ri;
    if (n)
      (this.regimeRefusalRefetchStartedAtMs = e),
        t(
          "Policy limits: the API refused a request for an organization policy this session has not loaded \u2014 re-fetching it now",
        );
    return (
      (this.regimeRefusalRefetch = ue(
        (n ? this.poll("api_refusal_trigger") : Promise.resolve()).then(() =>
          Promise.allSettled([...this.unsettledCycles]),
        ),
        eUt,
      )
        .catch((o) => i(o))
        .then(() => {
          this.regimeRefusalRefetch = null;
        })),
      this.regimeRefusalRefetch
    );
  };
  onTunnelCredentialEpoch = (e) => {
    this.observeTunnelCredentialEpoch(e, "a model response", !0);
  };
  observeTunnelCredentialEpoch(e, r, n) {
    if (e === void 0 || jj() === void 0) return;
    let o = this.tunnelEpochSeen !== void 0;
    if (this.tunnelEpochSeen === void 0 || e > this.tunnelEpochSeen)
      (this.tunnelEpochSeen = e), dJs(e);
    if (this.tunnelVerdictEpoch !== void 0 && e <= this.tunnelVerdictEpoch) return;
    if (!o && this.tunnelVerdictEpoch === void 0) return;
    let h = Bj() !== null,
      f = n && this.tunnelRepolledForEpoch !== this.tunnelEpochSeen && this.cyclesInFlight === 0;
    if (!h && !f) return;
    if (
      (t(
        `Policy limits: the claude ssh launcher injects a different credential than the one this policy was fetched with (${r}); ${h ? "withholding client-only keys" : "no verdict held"}${f ? ", re-polling" : ""}`,
      ),
      h)
    )
      vso();
    if (f)
      (this.tunnelRepolledForEpoch = this.tunnelEpochSeen),
        l("tengu_policy_limits_principal_changed", {
          next_kind: p("none"),
          reason: p("tunnel_credential"),
        }),
        this.fetchAndLoad("policy_limits_poll", "credential_change").catch((_) => i(_));
  }
  settleTunnelCredentialEpoch(e) {
    if (e === void 0 || jj() === void 0) return;
    if (
      ((this.tunnelVerdictEpoch = e), this.tunnelEpochSeen === void 0 || e > this.tunnelEpochSeen)
    )
      (this.tunnelEpochSeen = e), dJs(e);
  }
  isStaleTunnelCredentialEpoch(e) {
    return (
      e !== void 0 && this.tunnelEpochSeen !== void 0 && e < this.tunnelEpochSeen && jj() !== void 0
    );
  }
  onCredentialMayHaveChanged = () => {
    if (this.principalCheckQueued) return;
    (this.principalCheckQueued = !0),
      queueMicrotask(() => {
        this.checkPrincipal().catch((e) => {
          i(e);
        });
      });
  };
  async checkPrincipal(e = "credential_change") {
    let r = this.sessionGeneration;
    try {
      if (this.verdictPrincipalIdentity === null && Bj() === null && nUt() !== void 0)
        return "unchanged";
      try {
        await rp(this.credentials);
      } catch {}
      if (jYr() && QO() === "store")
        try {
          await rJs(this.storageV5, this.credentials);
        } catch (E) {
          t(`Policy limits: stored login origin or account record unreadable (${d(E)})`);
        }
    } finally {
      this.principalCheckQueued = !1;
    }
    if (this.sessionGeneration !== r) return "superseded";
    let n = Fat();
    if (n === "replaced" && Pc()) return this.askAsHostManagedEnvBearer(e);
    if (n === "replaced" || n === "gone")
      return (
        t(
          "Policy limits: the env bearer the loaded policy was fetched with is no longer the wire credential; reloading as an account change",
        ),
        l("tengu_policy_limits_principal_changed", {
          next_kind: p("none"),
          reason: p("env_bearer"),
        }),
        this.refresh({ observedBoundary: !0 }).catch((E) => i(E)),
        "changed"
      );
    let o = NQ();
    if (o !== null && !ye(o)) this.scheduleUnclassifiedRecheck();
    if (!ye(o)) {
      if (o !== null && Bj() !== null && se(o) !== this.verdictKey && QO() === "store") {
        if (this.cyclesInFlight > 0) return ((this.principalCheckOwed = !0), "unchanged");
        let E = Te(o);
        if (E !== this.askedKey)
          return (
            t(
              "Policy limits: the stored login in use is not the one the loaded policy was fetched with, and its account record has not settled; asking the server with it (keyed on the token until the record settles)",
            ),
            this.repollFor(o, E, "unattributed", e)
          );
      }
      if (o === null && n === null && Zio() && W_()) return this.askAsHostManagedEnvBearer(e);
      return "unchanged";
    }
    let h = lve(o),
      f = this.verdictPrincipalKind === "token" && o.kind === "token";
    if (this.verdictPrincipalIdentity !== null && h !== this.verdictPrincipalIdentity && !f) {
      if (hCd()) {
        let E = Te(o),
          R = this.cyclesInFlight > 0;
        if (R && E === this.askedKey) return ((this.principalCheckOwed = !0), "unchanged");
        if (!R && E !== this.askedKey)
          return (
            t(
              `Policy limits: the credential now belongs to a different principal than the loaded policy; ${nja} keeps the loaded verdict while the new principal's policy is fetched`,
            ),
            l("tengu_policy_limits_principal_changed", {
              next_kind: p(o.kind),
              reason: p("identity_kept"),
            }),
            (this.askedKey = E),
            this.fetchAcrossBoundaryKeepingVerdict(e).catch((v) => i(v)),
            "changed"
          );
      }
      return (
        t(
          "Policy limits: the credential now belongs to a different principal than the loaded policy; reloading as an account change",
        ),
        l("tengu_policy_limits_principal_changed", { next_kind: p(o.kind), reason: p("identity") }),
        this.refresh({ observedBoundary: !0 }).catch((E) => i(E)),
        "changed"
      );
    }
    if (this.cyclesInFlight > 0) return ((this.principalCheckOwed = !0), "unchanged");
    let _ = se(o),
      g = Te(o);
    if (g === this.askedKey) return "unchanged";
    if (this.verdictPrincipalIdentity === null) {
      if (Bj() === null) {
        if (!W_() || this.loadingCompleteResolve !== null) return "unchanged";
        return (
          (this.askedKey = g),
          this.releaseLoadingPromise(),
          this.initializeLoadingPromise(),
          this.loadFor(e).catch((E) => i(E)),
          "started"
        );
      }
      return this.repollFor(o, g, "unattributed", e);
    }
    if (_ !== this.verdictKey) {
      let E = (o.admitsOnly === !0) !== (this.verdictKey?.endsWith(jt) ?? !1),
        R = E
          ? o.admitsOnly === !0
            ? "snapshot_fallback"
            : "store_restored"
          : o.bearerDigest !== void 0 || f
            ? "bearer"
            : "reclassified";
      return (
        t(
          E
            ? `Policy limits: the login moved between the credential store and the daemon's snapshot of it (${R}); keeping the verdict and re-polling`
            : "Policy limits: a new bearer for the loaded policy (a declared organization's new bearer, one keyed on itself replacing another, a healed store); keeping the verdict and re-polling",
        ),
        this.repollFor(o, g, R, e)
      );
    }
    return "unchanged";
  }
  scheduleUnclassifiedRecheck() {
    if (this.unclassifiedRecheckTimer !== null) return;
    (this.unclassifiedRecheckTimer = setTimeout(() => {
      (this.unclassifiedRecheckTimer = null), this.onCredentialMayHaveChanged();
    }, Di)),
      this.unclassifiedRecheckTimer.unref?.();
  }
  askAsHostManagedEnvBearer(e) {
    if (this.cyclesInFlight > 0) return ((this.principalCheckOwed = !0), "unchanged");
    let r = qt(dve(Qm() ?? ""));
    if (r === this.askedKey) return "unchanged";
    if (Bj() !== null)
      return (
        (this.askedKey = r),
        l("tengu_policy_limits_principal_changed", { next_kind: p("none"), reason: p("bearer") }),
        this.fetchAndLoad("policy_limits_poll", e).catch((n) => i(n)),
        "repolled"
      );
    if (this.loadingCompleteResolve !== null) return "unchanged";
    return (
      (this.askedKey = r),
      this.releaseLoadingPromise(),
      this.initializeLoadingPromise(),
      this.loadFor(e).catch((n) => i(n)),
      "started"
    );
  }
  repollFor(e, r, n, o) {
    return (
      (this.askedKey = r),
      l("tengu_policy_limits_principal_changed", { next_kind: p(e.kind), reason: p(n) }),
      this.fetchAndLoad("policy_limits_poll", o).catch((h) => i(h)),
      "repolled"
    );
  }
  async fetchAcrossBoundaryKeepingVerdict(e) {
    let r = this.sessionGeneration,
      n = this.verdictPrincipalIdentity;
    I6o(),
      Tso(),
      vso(),
      this.prefetchSlot.clear(),
      this.renewOAuthRefreshLatch(),
      this.cyclesInFlight++;
    try {
      if ((await this.removeUnstampedBody().catch((o) => i(o)), this.sessionGeneration === r))
        await this.fetchAndLoad("policy_limits_poll", e).catch((o) => i(o));
    } finally {
      this.endCycle(r);
    }
    if (this.sessionGeneration !== r || this.verdictPrincipalIdentity !== n) return;
    t(
      "Policy limits: the new principal's fetch installed nothing; dropping the previous principal's verdict as an account change",
    ),
      await this.refresh({ observedBoundary: !0 });
  }
  async poll(e = "hourly_poll") {
    if (!W_()) return;
    let r = Bj(),
      n = r ? y(r) : null;
    try {
      if ((await this.checkPrincipal(e)) !== "unchanged") return;
      if (this.cyclesInFlight > 0) return;
      await this.fetchAndLoad("policy_limits_poll", e);
      let o = Bj();
      if ((o ? y(o) : null) !== n) t("Policy limits: Changed during background poll");
    } catch {}
  }
  startBackgroundPolling() {
    if (((this.used = !0), this.poller !== null)) return;
    if (!W_()) return;
    if (((this.poller = DYr(() => void this.poll(), Ei, { unref: !0 })), !this.cleanupRegistered))
      (this.cleanupRegistered = !0), Ut(() => this.stopBackgroundPolling());
  }
  stopBackgroundPolling() {
    this.poller?.[Symbol.dispose](), (this.poller = null), this.resetAcceleratedRecovery();
  }
}
class xud {
  client = void 0;
}
var vFd = new W(() => new xud());
function _e() {
  return vFd.of(F().host);
}
function x() {
  let e = _e();
  return ((e.client ??= new PAa()), e.client);
}
function OAa(e) {
  let r = _e();
  if (r.client === void 0) {
    r.client = new PAa(e);
    return;
  }
  let n = r.client.adoptStartupServices(e);
  switch (n) {
    case "nothing to adopt":
      t("Policy limits: default client already constructed; start-up composition skipped");
      return;
    case "already used":
      t(
        "Policy limits: start-up composition came after the bare default client was used; it keeps running without the backend and credentials store",
        { level: "warn" },
      ),
        l("tengu_policy_limits_late_composition", {});
      return;
    case "already composed":
      t("Policy limits: default client already composed; later start-up composition skipped");
      return;
    case "adopted":
      t("Policy limits: start-up services adopted by the default client");
      return;
    default:
  }
}
function Hqd(e) {
  x().recordStartupAwaitResult(e);
}
async function mso() {
  let e = performance.now(),
    r;
  try {
    let n = x();
    n.ensureLoadRequested({ startupAwaited: !0 }), (r = await n.awaitColdStartVerdict());
  } catch (n) {
    i(n), (r = "timed_out");
  }
  return (Stn("policy", r, { since: e }), r);
}
function C6o() {
  return x().coldStartTimedOut;
}
function GXs() {
  return x().gateSnapshot();
}
function IAa() {
  let e = GXs();
  if (!e.eligible) return { answer: "not_asked", reason: e.loadOutcomeReason };
  if (!Ev()) return { answer: fFe() && zXs() ? "live" : "unconfirmed" };
  if (e.hasCache) return { answer: "placeholder" };
  if (e.loadState === "failed" && !e.loadFromEarlierGeneration)
    return { answer: "none_failed", reason: e.loadOutcomeReason };
  return { answer: e.latestLoad?.succeeded === !1 ? "none_failed" : "none_pending" };
}
function MAa() {
  return x().coldStartVerdictWait;
}
function tUt() {
  Stn("policy", "not_awaited");
  try {
    if (W_()) x().ensureLoadRequested({ startupAwaited: !1 });
  } catch (e) {
    i(e);
  }
}
async function Lat() {
  let e = performance.now();
  try {
    if (!ave()) return (tUt(), "skipped");
  } catch (r) {
    return (i(r), Stn("policy", "timed_out", { since: e }), "timed_out");
  }
  return mso();
}
function Nqd() {
  return x();
}
async function Fqd() {
  let e = _e().client;
  if (e !== void 0) await e._settleCyclesForTesting();
}
function $qd() {
  x().stop(), UYr(), vCa(), (_e().client = void 0), ykd(), ECa(), _pd(), eCa();
}
function R6o(e) {
  x().initializeLoadingPromise(e);
}
function Ye(e) {
  return Dat(e) !== void 0 ? e.serverErrorCode : void 0;
}
function Je(e) {
  return Dat(e) !== void 0 ? e.serverAuthDenial : void 0;
}
function DAa() {
  return x().signatureFacts();
}
function Jp() {
  return x().waitForLoad();
}
function LAa() {
  x().logCacheStateAtFirstPrompt();
}
function Uqd(e) {
  return x().admitPrefetched(e);
}
function zXs() {
  return _e().client?.isVerdictOfLiveCredential() ?? !1;
}
function wtn(e = {}) {
  return x().load(e);
}
function HAa() {
  x().prefetch();
}
function Hat() {
  return x().refresh();
}
function NAa() {
  return x().clearCache();
}
function Bqd() {
  x().startBackgroundPolling();
}
function jqd() {
  x().stopBackgroundPolling();
}
function Wqd() {
  x().stop();
}
var Di = JXs + 1000;
function ye(e) {
  return e !== null && e.unclassified !== !0;
}
var jt = ":admits-only";
function se(e) {
  let r = lve(e),
    n = e.bearerDigest === void 0 ? r : `${r}:${e.bearerDigest}`;
  return e.admitsOnly === !0 ? `${n}${jt}` : n;
}
function et() {
  let e = NQ();
  return e === null ? null : se(e);
}
function qt(e) {
  return `env-bearer:${e}`;
}
function Te(e) {
  let r = fo()?.accessToken;
  return `${se(e)}#${r ? dve(r) : ""}`;
}
export {
  v6o,
  E6o,
  DYr,
  I9e,
  M9e,
  T6o,
  HXs,
  vud,
  Z$t,
  Dat,
  x$,
  Eud,
  Tud,
  Aud,
  YPe,
  Stn,
  NXs,
  fso,
  Cud,
  FXs,
  $Xs,
  UXs,
  pso,
  TAa,
  BXs,
  A6o,
  bIn,
  jXs,
  WXs,
  AAa,
  CAa,
  Rud,
  eUt,
  bFd,
  kFd,
  ave,
  RAa,
  xAa,
  PAa,
  xud,
  vFd,
  OAa,
  Hqd,
  mso,
  C6o,
  GXs,
  IAa,
  MAa,
  tUt,
  Lat,
  Nqd,
  Fqd,
  $qd,
  R6o,
  DAa,
  Jp,
  LAa,
  Uqd,
  zXs,
  wtn,
  HAa,
  Hat,
  NAa,
  Bqd,
  jqd,
  Wqd,
};
