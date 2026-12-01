// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { A, d, b, q } from "/$bunfs/root/chunk-xjthbgqx.js";
import { dEe } from "/$bunfs/root/chunk-nygg6d2r.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { Wo, P, Sl } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o, T, dss, u, pt } from "/$bunfs/root/chunk-43ad939j.js";
import { gA } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { F } from "/$bunfs/root/chunk-j1694q4f.js";
import { wi, G, ue } from "/$bunfs/root/chunk-rvqzspvp.js";
import { y, te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Str } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { Kj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { mE, jei } from "/$bunfs/root/chunk-jcvt2azr.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { sos, $di, vCd, ECd } from "/$bunfs/root/chunk-km97xqf9.js";
import { EDi } from "/$bunfs/root/chunk-xp6hxqxk.js";
import { lm, pgn } from "/$bunfs/root/chunk-tn1s37v6.js";
import { eh, Pz } from "/$bunfs/root/chunk-fpen4vnx.js";
import { Y0n, dt } from "/$bunfs/root/chunk-abt44fpx.js";
import { Ub } from "/$bunfs/root/chunk-1qref4py.js";
import { Ho } from "/$bunfs/root/chunk-jrsqz6tb.js";
import { drs, Ek } from "/$bunfs/root/chunk-m9h4vw38.js";
import { Xve, Jve } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { aht, FRo } from "/$bunfs/root/chunk-1gagfvtv.js";
import { pfr, url } from "/$bunfs/root/chunk-aj4s85na.js";
import { fa } from "/$bunfs/root/chunk-86xpxr4f.js";
import { uZr } from "/$bunfs/root/chunk-k7e28v9r.js";
import { rU, YKe, Dco, Oz, sU } from "/$bunfs/root/chunk-3z8bwdme.js";
import { qi } from "/$bunfs/root/chunk-q2btnq5p.js";
import { WS } from "/$bunfs/root/chunk-x83fnzv5.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
import { W } from "/$bunfs/root/chunk-tjgnfdgt.js";
var Tn = { all: [], "no-allow": ["allow"], none: sos },
  We = 2097152,
  yor = "CCR_AUTO_MODE_APPLY";
function Emi(e) {
  let n = e.environment_variables ?? {};
  return Object.hasOwn(n, yor) && n[yor] === "1";
}
function Tmi(e) {
  if (!Emi(e))
    return {
      allow: { state: "absent" },
      environment: { state: "absent" },
      soft_deny: { state: "absent" },
    };
  let n = e.environment_variables ?? {};
  return {
    allow: ve(n, $di.allow),
    environment: ve(n, $di.environment),
    soft_deny: ve(n, $di.soft_deny),
  };
}
var szt = "no-allow";
function Ami(e, n) {
  let r = { ...e },
    h = [];
  for (let s of Tn[n]) {
    let t = e[s],
      i = t.state === "decoded" && Array.isArray(t.value) && t.value.length === 0;
    if (t.state !== "absent" && !i) h.push(s);
    r[s] = { state: "absent" };
  }
  return { carried: r, withheld: h };
}
var vn =
  "nothing on this runner needs changing; if an admin of your organization wrote the entry, a line break, some emoji or a blank rule can cause this";
function Cmi(e) {
  let n = {};
  for (let l of sos) {
    let p = e[l];
    if (p.state !== "absent") n[l] = p.state === "decoded" ? p.value : null;
  }
  let { rules: r, refused: h, grantsWithheld: s } = vCd(n),
    t = [],
    i = { refused_entries: 0, unreadable_lists: 0 };
  for (let l of sos) {
    let p = e[l],
      m = h[l];
    if (p.state === "absent" || m === void 0) continue;
    if (m === "unreadable") i.unreadable_lists++;
    else i.refused_entries += m;
    t.push(
      m === "unreadable"
        ? `ignoring the server's autoMode.${l} list for this session: its ${p.carrier} value ${p.state === "decoded" ? "is not an array of strings" : `is not valid JSON text, or is longer than ${We} characters`} (a server-side fault: nothing on this runner needs changing)`
        : `ignoring ${m} of the entries in the server's autoMode.${l} list (${p.carrier}) for this session: null, blank, or containing a control character, an invisible character or markup reserved for the auto mode classifier's prompt; ${s && l !== "soft_deny" ? "any other entries in the list are not applied either (see below)" : "any other entries in the list still apply"} (${vn})`,
    );
  }
  if (s) {
    let l = ["allow", "environment"]
      .filter((p) => e[p].state !== "absent")
      .map((p) => `autoMode.${p}`)
      .join(" or ");
    t.push(
      `not applying any ${l} entries from the server for this session: part or all of its autoMode.environment or autoMode.soft_deny list was ignored (see above), and without it the ${l} entries could allow more than the server meant. Auto mode still works but may block more actions than usual (nothing on this runner needs changing)`,
    );
  }
  return { autoMode: ECd(r), statusLines: t, grantsWithheld: s, refusedCounts: i };
}
function ve(e, n) {
  let r = Object.hasOwn(e, n) ? e[n] : void 0;
  if (r === void 0 || r === "") return { state: "absent" };
  if (typeof r !== "string" || r.length > We) return { state: "undecodable", carrier: n };
  try {
    return { state: "decoded", carrier: n, value: te(r) };
  } catch {
    return { state: "undecodable", carrier: n };
  }
}
class _or extends Error {
  constructor() {
    super("IssueSessionToken: response holds a tools_host that this runner cannot read");
    this.name = "UnreadableToolsHostError";
  }
}
var An = f(() =>
    u({
      tool_server_hosting: pt([T(), o().regex(/^\d+$/).transform(Number)]).pipe(T().int().min(1)),
      api_base_url: o().min(1),
      cwd: o()
        .nullish()
        .transform((e) => e || void 0),
      git_token: o()
        .nullish()
        .transform((e) => e || void 0),
    }),
  ),
  izt = L(
    {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://code.claude.com/docs/en/overview",
      VERSION: "2.1.333",
      FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
      BUILD_TIME: "2026-11-30T17:08:29Z",
      GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
      HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
      DD_SOURCEMAP_GROUP: "default",
    }.VERSION.replace(/^v/, "").split(/[-+]/),
    0,
  ),
  Pn = {
    all: "SERVER_AUTO_MODE_LISTS_ALL",
    "no-allow": "SERVER_AUTO_MODE_LISTS_NO_ALLOW",
    none: "SERVER_AUTO_MODE_LISTS_NONE",
  },
  $n = /^[a-zA-Z0-9_-]+$/,
  Sor = 1e4,
  Nn = 6000,
  Xas = 15000,
  Q5a = 35000,
  wor = 15000,
  Ke = 256,
  In = 65536,
  Cn = "x-ccs-start-ticket";
function ze(e) {
  return typeof e === "string" && e.length <= Ke && $n.test(e);
}
function ne(e, n) {
  if (!ze(e)) throw Error(`Invalid ${n}: contains unsafe characters or exceeds ${Ke} characters`);
  return e;
}
function Ae(e) {
  return {
    "User-Agent": qi(),
    Authorization: `Bearer ${e}`,
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
    "x-self-hosted-runner-version": izt,
  };
}
function ge(e) {
  return {
    "User-Agent": qi(),
    Authorization: `Bearer ${e}`,
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
    "x-self-hosted-runner-version": izt,
  };
}
function _e(e, n) {
  return {
    Authorization: `Bearer ${e}`,
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
    ...(n !== void 0 && { [uZr]: n }),
  };
}
function Pe(e) {
  return typeof e?.date === "string" ? e.date : null;
}
function Be(e) {
  return be(e, "type");
}
function be(e, n) {
  if (
    e !== null &&
    typeof e === "object" &&
    "error" in e &&
    e.error !== null &&
    typeof e.error === "object"
  ) {
    let r = Reflect.get(e.error, n);
    return typeof r === "string" ? r : void 0;
  }
  return;
}
function Ln(e) {
  let n = be(e, "reason");
  return Jve(n) ? n : void 0;
}
function Mn(e) {
  return be(e, "resource");
}
var xn = "self_hosted_runners_disabled_by_org",
  Dn = "dispatch_token_revoked";
function re(e, n, r, h = !1) {
  if (e >= 200 && e < 300) return;
  let s = Kj(n),
    t = Be(n),
    i = { errorType: Jve(t) ? t : void 0, errorReason: Ln(n), serverMessage: s };
  switch (e) {
    case 401:
      throw Object.assign(
        Error(`${r}: Authentication failed (401)${s ? `: ${s}` : ""}. Check your credentials.`),
        { isAuthFailure: !0, httpStatus: e, ...i },
      );
    case 403: {
      let l = Mn(n),
        p = l === xn,
        m = be(n, "sub_reason");
      throw Object.assign(
        Error(
          `${r}: Access denied (403)${s ? `: ${s}` : ""}. ${p ? "The organization is not enabled for self-hosted environments." : "Token may be revoked."}`,
        ),
        {
          isAuthFailure: !0,
          ...(h && { refusedByProxy: !0 }),
          ...(p && { isSelfHostedDisabledByOrg: !0 }),
          ...(l === Dn && { isDispatchTokenRevoked: !0, errorSubReason: Jve(m) ? m : void 0 }),
          httpStatus: e,
          ...i,
        },
      );
    }
    case 404:
      throw Object.assign(Error(s ?? `${r}: Not found (404). The resource may not exist.`), {
        isNotFound: !0,
        httpStatus: e,
        errorType: Be(n),
        resourceType: be(n, "resource_type"),
      });
    case 409:
      if (i.errorType === "session_not_active")
        throw Object.assign(
          Error("Session not active (409): the session was archived or deleted."),
          { isEpochMismatch: !0, isSessionNotActive: !0, httpStatus: e, ...i },
        );
      throw Object.assign(
        Error(
          `${r}: Epoch conflict (409)${s ? `: ${s}` : ""}. Another runner has taken over this session.`,
        ),
        { isEpochMismatch: !0, httpStatus: e, ...i },
      );
    case 429:
      throw Object.assign(Error(`${r}: Rate limited (429). Polling too frequently.`), {
        httpStatus: e,
      });
    default:
      throw Object.assign(Error(`${r}: Failed with status ${e}${s ? `: ${s}` : ""}`), {
        httpStatus: e,
        ...i,
      });
  }
}
function KH(e) {
  if (e !== null && typeof e === "object") {
    let n = e;
    if (typeof n.httpStatus === "number") return n.httpStatus;
    if (typeof n.response?.status === "number") return n.response.status;
  }
  return;
}
function Rmi(e) {
  if (typeof e !== "object" || e === null) return !1;
  let n = e;
  return (
    n.isSessionNotActive === !0 ||
    (KH(e) === 404 && n.errorType === "not_found_error" && n.resourceType === "session")
  );
}
function Z5a(e) {
  return (
    KH(e) === 404 &&
    azt(e).errorType === "not_found_error" &&
    typeof e === "object" &&
    e !== null &&
    "resourceType" in e &&
    e.resourceType === "self_hosted_runner_session_queue"
  );
}
function azt(e) {
  let n = e !== null && typeof e === "object" ? e : {};
  return {
    errorType: "errorType" in n && typeof n.errorType === "string" ? n.errorType : void 0,
    errorReason: "errorReason" in n && typeof n.errorReason === "string" ? n.errorReason : void 0,
    serverMessage:
      "serverMessage" in n && typeof n.serverMessage === "string" ? n.serverMessage : void 0,
  };
}
function Vfe(e) {
  if (e !== null && typeof e === "object") {
    let r = e;
    if (r.name === "AbortError" || r.code === "ERR_CANCELED") return !1;
  }
  if (e instanceof _or) return !1;
  let n = KH(e);
  return n === void 0 || n === 429 || n >= 500;
}
var Un = [500, 1000, 2000],
  Hn = new Set([
    "ECONNRESET",
    "ECONNREFUSED",
    "EPIPE",
    "ERR_SOCKET_CLOSED",
    "ENETUNREACH",
    "EHOSTUNREACH",
    "EAI_AGAIN",
  ]);
async function e3a({ release: e, sessionId: n, onStatus: r, stop: h, waitsMs: s = Un }) {
  for (let [t, i] of s.entries())
    try {
      return await e();
    } catch (l) {
      if (
        !On.isAxiosError(l) ||
        l.response !== void 0 ||
        l.code === void 0 ||
        !Hn.has(l.code) ||
        h.aborted
      )
        throw l;
      if (
        (r(
          `[runner:session] ${n} ReleaseSession got no answer (${l.code}) on try ${t + 1} of ${s.length + 1}; trying again in ${i} ms`,
        ),
        await G(i, h),
        h.aborted)
      )
        throw l;
    }
  return e();
}
var Jas = ["transport", "timeout", "5xx", "429", "4xx"];
function tUn(e) {
  if (dEe(b(e))) return "timeout";
  let n = KH(e);
  if (n === void 0) return "transport";
  if (n >= 500) return "5xx";
  if (n === 429) return "429";
  return "4xx";
}
function bor() {
  return { transport: 0, timeout: 0, "5xx": 0, 429: 0, "4xx": 0 };
}
function Gn({ session_token: e, tools_host: n }) {
  if (!e) throw Error("IssueSessionToken: response missing session_token");
  if (n === void 0 || n === null) return { session_token: e };
  let r = An().safeParse(n);
  if (!r.success) throw new _or();
  return { session_token: e, tools_host: r.data };
}
function Fn(
  { clientLabel: e, lockToAccountId: n, useAnthropicGitProxy: r, serverAutoModeLists: h },
  s,
) {
  return {
    runner_version: izt,
    capabilities: s,
    use_anthropic_git_proxy: r ?? !1,
    server_auto_mode_lists: Pn[h ?? szt],
    ...(e && { client_label: e }),
    ...(n && { lock_to_account_id: n }),
  };
}
function kor(e) {
  function n(t) {
    e.onDebug?.(t);
  }
  let r = 0,
    h = 30,
    s = { "x-self-hosted-runner-capabilities": e.capabilities.join(",") || null };
  return {
    async registerRunner(t = {}, i = Xas) {
      n("[runner:api] POST /v1/code/runners/self-hosted/runners/register");
      let l = await On.post(
        `${e.baseUrl}/v1/code/runners/self-hosted/runners/register`,
        Fn(t, e.capabilities),
        { headers: Ae(e.poolSecret), timeout: i, validateStatus: (p) => p < 500 },
      );
      return (
        re(l.status, l.data, "RegisterRunner"),
        ne(l.data.runner_id, "runner_id"),
        n(`[runner:api] RegisterRunner -> ${l.status} runner_id=${l.data.runner_id}`),
        { ...l.data, server_date: Pe(l.headers) }
      );
    },
    async pollSpawnHints(t, i) {
      let l = await On.post(`${e.baseUrl}/v1/code/runners/self-hosted/spawn-hints/poll`, t, {
        headers: Ae(e.poolSecret),
        timeout: 30000,
        signal: i,
        validateStatus: (w) => w < 500,
      });
      re(l.status, l.data, "PollSpawnHints");
      let p = Pe(l.headers),
        m = (w) => ({
          ...w,
          session_uuid: w.session_uuid ?? "",
          attempt: w.attempt ?? 0,
          work_order_jwt: w.work_order_jwt ?? "",
          sources: w.sources ?? [],
        }),
        _ = l.data.slots,
        S = {
          hints: (l.data.hints ?? []).map(m),
          warm_hints: (l.data.warm_hints ?? []).map(m),
          pending_count: l.data.pending_count ?? 0,
          backing_off_count: l.data.backing_off_count ?? 0,
          circuit_broken_count: l.data.circuit_broken_count ?? 0,
          pool_pending_session_count: l.data.pool_pending_session_count ?? 0,
          pool_active_session_count: l.data.pool_active_session_count ?? 0,
          given_up_count: dss().nonnegative().catch(0).parse(l.data.given_up_count),
          ...(typeof _ === "number" && Number.isInteger(_) && _ >= 1 && { slots: _ }),
          server_date: p,
        };
      return (
        n(
          `[runner:api] PollSpawnHints -> ${l.status} hints=${S.hints.length} warm=${S.warm_hints.length} pending=${S.pending_count} backing_off=${S.backing_off_count} circuit_broken=${S.circuit_broken_count} slots=${S.slots ?? "-"}`,
        ),
        S
      );
    },
    async nackSpawnHint(t, i) {
      n(
        `[runner:api] POST /v1/code/runners/self-hosted/spawn-hints/nack session=${t.session_uuid} attempt=${t.attempt} retryable=${t.retryable}${t.failure_kind ? ` cause=${t.failure_kind}` : ""}`,
      );
      let l = t.error.length > 512 ? t.error.slice(0, 512) : t.error,
        p = await On.post(
          `${e.baseUrl}/v1/code/runners/self-hosted/spawn-hints/nack`,
          { ...t, error: l },
          { headers: Ae(e.poolSecret), timeout: wor, signal: i, validateStatus: (m) => m < 500 },
        );
      return (
        re(p.status, p.data, "NackSpawnHint"),
        n(`[runner:api] NackSpawnHint -> ${p.status}`),
        { gave_up: p.data?.gave_up === !0 }
      );
    },
    async pollWork(t, i, l, p, m, _ = 0) {
      ne(i, "runnerId");
      let S = r;
      r = 0;
      let w = await On.post(
        `${e.baseUrl}/v1/code/runners/self-hosted/runners/${i}/poll`,
        {
          available_capacity: l,
          ...(m !== void 0 && { wake_source: m }),
          ...(_ > 0 && { poll_wait_seconds: _ }),
        },
        {
          headers: ge(t),
          timeout: _ > 0 ? _ * 1000 + Nn : Sor,
          signal: p,
          validateStatus: (D) => D < 500,
        },
      );
      re(w.status, w.data, "PollWork");
      let R = w.data;
      if (typeof R !== "object" || R === null || Array.isArray(R))
        throw Error(
          "PollWork: response body is not a JSON object (an intercepting proxy may have answered) \u2014 rejecting the malformed poll response",
        );
      let I = w.data.assignment_ids;
      if (I !== void 0 && I !== null && !Array.isArray(I))
        throw Error(
          "PollWork: response assignment_ids is not an array \u2014 rejecting the malformed poll response",
        );
      if (Array.isArray(I) && !I.every(ze))
        throw Error(
          "PollWork: response assignment_ids contains a malformed session id \u2014 rejecting the malformed poll response",
        );
      let M = w.data.lease_expires_at;
      if (!Array.isArray(I) && !(typeof M === "string" && Number.isFinite(Date.parse(M))))
        throw Error(
          "PollWork: response has no assignment_ids array and no lease_expires_at date, so it most likely did not come from the API (check any proxy or gateway between this host and the API) \u2014 rejecting the malformed poll response",
        );
      let O = w.data.assignment_ids ?? [];
      if (O.length === 0) {
        if (((r = S + 1), r === 1 || r % h === 0))
          n(`[runner:api] PollWork -> ${w.status} (no work, ${r} consecutive empty polls)`);
      } else n(`[runner:api] PollWork -> ${w.status} assignments=${O.length}`);
      let C = w.data.poll_wait_seconds;
      return {
        ...(typeof C === "number" && Number.isInteger(C) && C >= 1 && { poll_wait_seconds: C }),
        ...(w.data.work_queued === !0 && { work_queued: !0 }),
        assignment_ids: O,
        lease_expires_at: typeof M === "string" ? M : void 0,
        session_assignments: Array.isArray(w.data.session_assignments)
          ? w.data.session_assignments
          : [],
        server_date: Pe(w.headers),
      };
    },
    async issueSessionToken(t, i, l) {
      ne(i, "sessionId");
      let p = `/v1/code/runners/self-hosted/sessions/${encodeURIComponent(i)}/token`;
      n(`[runner:api] POST ${p}`);
      let m = await On.post(
        `${e.baseUrl}${p}`,
        {},
        { headers: ge(t), timeout: 15000, signal: l, validateStatus: (S) => S < 500 },
      );
      re(
        m.status,
        m.data,
        "IssueSessionToken",
        m.status === 403 && Xve((S) => m.headers[S]) === "nonorigin_other",
      );
      let _ = Gn(m.data);
      return (n(`[runner:api] IssueSessionToken -> ${m.status}`), _);
    },
    async reportSessionFailure(t, i, l, p, m) {
      ne(i, "sessionId"),
        n(
          `[runner:api] POST /v1/code/runners/self-hosted/sessions/${i}/report-failure reason=${l}${p ? ` kind=${p}` : ""}${m ? ` cause=${m}` : ""}`,
        );
      let _ = await On.post(
        `${e.baseUrl}/v1/code/runners/self-hosted/sessions/${i}/report-failure`,
        { reason: l, ...(p && { setup_failure_kind: p }), ...(m && { failure_kind: m }) },
        { headers: ge(t), timeout: 15000, validateStatus: (S) => S < 500 },
      );
      return (
        re(_.status, _.data, "ReportSessionFailure"),
        n(
          `[runner:api] ReportSessionFailure -> ${_.status} excluded_count=${_.data.excluded_count} stuck=${_.data.stuck}`,
        ),
        _.data
      );
    },
    async releaseSession(t, i) {
      ne(i, "sessionId"), n(`[runner:api] POST /v1/code/runners/self-hosted/sessions/${i}/release`);
      let l = await On.post(
        `${e.baseUrl}/v1/code/runners/self-hosted/sessions/${i}/release`,
        {},
        { headers: ge(t), timeout: 15000, validateStatus: (m) => m < 500 },
      );
      re(l.status, l.data, "ReleaseSession");
      let p = l.data.released ?? !0;
      return (n(`[runner:api] ReleaseSession -> ${l.status} released=${p}`), { released: p });
    },
    async deregisterRunner(t, i = {}) {
      n(
        `[runner:api] POST /v1/code/runners/self-hosted/deregister reason=${i.reason ?? ""}` +
          (i.drain_hold
            ? ` drain_hold=${i.drain_hold.outcome} held_ms=${i.drain_hold.held_ms} busy_at_release=${i.drain_hold.busy_session_ids_at_release.length}`
            : ""),
      );
      let l = await On.post(
        `${e.baseUrl}/v1/code/runners/self-hosted/deregister`,
        {
          ...(i.reason && { reason: i.reason }),
          ...(i.drain_hold && { drain_hold: i.drain_hold }),
        },
        { headers: ge(t), timeout: 1e4, validateStatus: (p) => p < 500 },
      );
      re(l.status, l.data, "DeregisterRunner"), n(`[runner:api] DeregisterRunner -> ${l.status}`);
    },
    async refreshToken(t) {
      n("[runner:api] POST /v1/code/auth/refresh");
      let i = await On.post(
        `${e.baseUrl}/v1/code/auth/refresh`,
        {},
        { headers: ge(t), timeout: 15000, validateStatus: (l) => l < 500 },
      );
      if (
        (re(
          i.status,
          i.data,
          "RefreshToken",
          i.status === 403 && Xve((l) => i.headers[l]) === "nonorigin_other",
        ),
        !i.data.token)
      )
        throw Error("RefreshToken: response missing token");
      return (n(`[runner:api] RefreshToken -> ${i.status}`), i.data);
    },
    async getSessionRemoteConfig(t, i, l, p) {
      ne(t, "sessionId"), n(`[runner:api] GET /v1/code/sessions/${t}/remote`);
      let m = await On.get(`${e.baseUrl}/v1/code/sessions/${t}/remote`, {
        headers: {
          ...p?.headers,
          ..._e(i),
          "User-Agent": qi(),
          ...s,
          ...(p?.startTicket !== void 0 && { [Cn]: p.startTicket }),
        },
        params: {
          ...(e.usesAgentProxyStandalone && { uses_agent_proxy_standalone: !0 }),
          ...(e.autoModeServerOff && { auto_mode_server_off: !0 }),
        },
        timeout: p?.timeoutMs ?? 15000,
        signal: l,
        validateStatus: (S) => S < 500,
        ...(p?.onWritten && { transport: jei(p.onWritten), maxRedirects: 0 }),
        ...(p?.startTicket !== void 0 && {
          beforeRedirect: () => {
            throw Error(
              "GetSessionRemoteConfig failed: CCR answered with a redirect, which a read with a start ticket does not follow",
            );
          },
        }),
        ...(p?.beforeParsing && {
          maxContentLength: p.beforeParsing.mostBytes,
          responseType: "text",
          transformResponse: (S, w, R) => {
            if (R !== void 0 && R >= 200 && R < 300) p.beforeParsing?.admit(S);
            else if (S.length > In) return S;
            try {
              return te(S);
            } catch {
              return S;
            }
          },
        }),
      });
      re(m.status, m.data, "GetSessionRemoteConfig");
      let _ = m.data;
      return {
        ..._,
        sources: _.sources ?? [],
        push_targets: _.push_targets ?? [],
        claude_code_args: _.claude_code_args ?? {},
        environment_variables: _.environment_variables ?? {},
      };
    },
    async registerWorker(t, i, l, p, m, _ = {}) {
      ne(i, "sessionId"), n(`[runner:api] POST ${t}/v1/code/sessions/${i}/worker/register`);
      let S = await On.post(
        `${t}/v1/code/sessions/${i}/worker/register`,
        { session_id: i },
        {
          headers: { ..._e(l, m), ..._ },
          timeout: 30000,
          signal: p,
          validateStatus: (R) => R < 500,
          ...(Object.keys(_).length > 0 && {
            beforeRedirect: () => {
              throw Error(
                "RegisterWorker failed: CCR answered with a redirect, and a registration that carries a request token does not follow redirects",
              );
            },
          }),
        },
      );
      re(S.status, S.data, "RegisterWorker");
      let w = parseInt(String(S.data.worker_epoch), 10);
      if (isNaN(w))
        throw Error(`RegisterWorker: invalid worker_epoch in response: ${S.data.worker_epoch}`);
      return (n(`[runner:api] RegisterWorker -> ${S.status} worker_epoch=${w}`), w);
    },
    async postWorkerEvents(t, i, l, p, m, _, S, w) {
      ne(i, "sessionId");
      let R = url(i);
      n(`[runner:api] POST ${t}${R} (${m.length} ${P(m.length, "event")})`);
      let I = { worker_epoch: p, events: m.map((D) => ({ payload: D })) },
        M = w ? y(I) : void 0,
        O = w && M !== void 0 ? w(R, M) : void 0,
        C = await On.post(`${t}${R}`, M ?? I, {
          headers: { ..._e(l, S), ...(O !== void 0 && { [pfr]: O }) },
          timeout: 15000,
          signal: _,
          validateStatus: (D) => D < 500,
        });
      re(C.status, C.data, "PostWorkerEvents"), n(`[runner:api] PostWorkerEvents -> ${C.status}`);
    },
    async updateSessionWorkerState(t, i, l, p, m, _, S) {
      ne(i, "sessionId"), n(`[runner:api] PUT ${t}/v1/code/sessions/${i}/worker`);
      let w = await On.put(
        `${t}/v1/code/sessions/${i}/worker`,
        {
          worker_epoch: p,
          ...(typeof m === "string" && { worker_status: m }),
          ...(typeof m === "object" && { connection_status: m.connectionStatus }),
        },
        { headers: _e(l, S), timeout: 15000, signal: _, validateStatus: (R) => R < 500 },
      );
      re(w.status, w.data, "UpdateSessionWorkerState"),
        n(`[runner:api] UpdateSessionWorkerState -> ${w.status}`);
    },
    async heartbeat(t, i, l, p, m) {
      ne(i, "sessionId");
      let _ = await On.post(
        `${t}/v1/code/sessions/${i}/worker/heartbeat`,
        { worker_epoch: p },
        { headers: _e(l), timeout: 1e4, signal: m, validateStatus: (S) => S < 500 },
      );
      re(_.status, _.data, "Heartbeat");
    },
    async forwardDiagnostics(t, i, l, p, m) {
      if ((ne(i, "sessionId"), m.length === 0)) return;
      n(`[runner:api] POST ${t}/v1/code/sessions/${i}/worker/diagnostics (${m.length} lines)`);
      let _ = await On.post(
        `${t}/v1/code/sessions/${i}/worker/diagnostics`,
        { worker_epoch: p, lines: m },
        { headers: _e(l), timeout: 30000, validateStatus: (S) => S < 500 },
      );
      re(_.status, _.data, "ForwardDiagnostics"),
        n(`[runner:api] ForwardDiagnostics -> ${_.status}`);
    },
  };
}
import { createServer as jn } from "http";
var oft = "unknown",
  xmi = /^[A-Za-z0-9_.-]{1,64}$/;
function nUn(e) {
  if (!e || e === "unknown" || !xmi.test(e) || e.startsWith("-") || /^\.{1,2}$/.test(e)) return;
  return e;
}
function gho(e) {
  return Array.from(e.slice(0, 128))
    .map((n) => (/[A-Za-z0-9_.-]/.test(n) ? n : `\\u{${n.codePointAt(0).toString(16)}}`))
    .join("");
}
var Ee = [1, 2.5, 5, 10, 20, 40, 80, 160, 320, 640, 1280];
function t3a() {
  return { buckets: Ee.map(() => 0), count: 0, sum: 0 };
}
function n3a(e, n) {
  (e.sum += n), (e.count += 1);
  for (let r = 0; r < Ee.length; r++) if (n <= L(Ee, r)) e.buckets[r]++;
}
function Pmi(e, n) {
  let r = Date.parse(n ?? "");
  if (new Date(r).toUTCString() !== n) return null;
  let h = Math.floor(r / 1000 - e);
  return h >= 0 ? h : null;
}
function QTe(e) {
  return e.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n");
}
function Ye(e) {
  return e.replace(/[^a-zA-Z0-9_]/g, "_").replace(/^[0-9]/, "_$&");
}
var Xe = "claude_code_self_hosted_runner";
function Wn(e, n = Date.now()) {
  let r = (e.lastPollAt > 0 ? n - e.lastPollAt : performance.now()) / 1000,
    h = `runner_id="${QTe(e.runnerId)}",version="${QTe(e.version)}",client_label="${QTe(e.clientLabel)}"`,
    s = Xe,
    t = "";
  if (
    ((t += `# HELP ${s}_info Self-hosted runner identity (info-style gauge; value is always 1).
`),
    (t += `# TYPE ${s}_info gauge
`),
    (t += `${s}_info{${h}} 1
`),
    (t += `# HELP ${s}_capacity Max concurrent sessions this runner accepts (--capacity).
`),
    (t += `# TYPE ${s}_capacity gauge
`),
    (t += `${s}_capacity ${e.capacity}
`),
    (t += `# HELP ${s}_order_to_registered_seconds Seconds from Anthropic issuing this runner's work order (before your spawn-runner hook ran) to Anthropic accepting its registration, by Anthropic's clock unless a proxy rewrites the reply's Date header. No value on a runner whose own credential is not a work order (a fixed-fleet runner's, or a placeholder that a proxy replaces) or without a usable Date header. A runner that registers after the order's lease (--expected-spawn-seconds) is refused and has no value, so a lease that is too short does not show here.
`),
    (t += `# TYPE ${s}_order_to_registered_seconds gauge
`),
    typeof e.orderToRegisteredSeconds === "number")
  )
    t += `${s}_order_to_registered_seconds ${e.orderToRegisteredSeconds}
`;
  if (
    ((t += `# HELP ${s}_order_to_first_session_seconds Seconds from Anthropic issuing this runner's work order to Anthropic's reply to the poll that gave this runner its first session, by the same clock. No value before then, on a pre-warmed runner, on a runner whose own credential is not a work order (a fixed-fleet runner's, or a placeholder that a proxy replaces) or without a usable Date header.
`),
    (t += `# TYPE ${s}_order_to_first_session_seconds gauge
`),
    typeof e.orderToFirstSessionSeconds === "number")
  )
    t += `${s}_order_to_first_session_seconds ${e.orderToFirstSessionSeconds}
`;
  (t += `# HELP ${s}_active_sessions Sessions currently being handled by this runner.
`),
    (t += `# TYPE ${s}_active_sessions gauge
`),
    (t += `${s}_active_sessions ${e.activeSessions}
`);
  for (let [l, p] of [
    ["sessions_started_total", e.sessionsStarted],
    ["sessions_completed_total", e.sessionsCompleted],
    ["sessions_failed_total", e.sessionsFailed],
    ["sessions_interrupted_total", e.sessionsInterrupted],
  ]) {
    (t += `# HELP ${s}_${l} ${l === "sessions_started_total" ? "Session child processes spawned over the runner's lifetime. One increment per child spawn; a session that is re-spawned (runner restart, re-assignment) counts again. NOT comparable to the orchestrator's spawn_hooks_total (which counts orchestrator spawn-runner hook runs, including warm hints)." : l === "sessions_completed_total" ? "Session child processes that ended cleanly over the runner's lifetime: child exited 0, the server closed the session (archive/delete), or the runner released the slot as a clean handoff (idle release, startup timeout, retire / max-session-age release, server deassign). Drain/SIGTERM and the max-lifetime hard-cap kill are NOT counted (those increment sessions_interrupted_total instead)." : l === "sessions_failed_total" ? "Session child processes that exited with a non-zero code over the runner's lifetime (crash, OOM, spawn error). Does NOT include idle-release or a server deassign the poll loop observed first (those count as completed); a deassign the child notices first via its epoch-409 exit still lands here." : "Session child processes that were terminated for a non-session-outcome reason over its lifetime (drain/SIGTERM, max-lifetime hard-cap kill, released=false backstop, or an external signal). Watchdog and external-signal kills are additionally reported to the server as session failures. Closes the accounting: started - (completed + failed + interrupted) equals the number of session children currently running."}
`),
      (t += `# TYPE ${s}_${l} counter
`);
    for (let [_, S] of p)
      t += `${s}_${l}{client_platform="${QTe(_)}"} ${S}
`;
  }
  if (
    ((t += `# HELP ${s}_locked_account Present (value 1) once the runner is locked to an account; absent while fungible.
`),
    (t += `# TYPE ${s}_locked_account gauge
`),
    e.lockedAccountEmail !== null)
  )
    t += `${s}_locked_account{email="${QTe(e.lockedAccountEmail)}"} 1
`;
  (t += `# HELP ${s}_last_poll_age_seconds Seconds since the last successful pollWork return, or since the process started if none has succeeded yet.
`),
    (t += `# TYPE ${s}_last_poll_age_seconds gauge
`),
    (t += `${s}_last_poll_age_seconds ${r}
`),
    (t += `# HELP ${s}_poll_errors_total PollWork request failures by error kind (transport=no HTTP response; timeout=client deadline; 5xx/429/4xx by status). All five series present from process start so rate() works and absent() means process-down.
`),
    (t += `# TYPE ${s}_poll_errors_total counter
`);
  for (let l of Jas)
    t += `${s}_poll_errors_total{error_kind="${l}"} ${e.pollErrors[l]}
`;
  (t += `# HELP ${s}_initializing_sessions Sessions currently in the init phase (handleSession entry to child system/init).
`),
    (t += `# TYPE ${s}_initializing_sessions gauge
`),
    (t += `${s}_initializing_sessions ${e.initializingSessions}
`),
    (t += `# HELP ${s}_session_init_errors_total Sessions that exited as failed before the child reached init (checkout hook / git prep / token issue / pre-init child crash).
`),
    (t += `# TYPE ${s}_session_init_errors_total counter
`),
    (t += `${s}_session_init_errors_total ${e.sessionInitErrors}
`),
    (t += `# HELP ${s}_session_init_duration_seconds Wall-clock seconds from session assignment to child init (successful inits only).
`),
    (t += `# TYPE ${s}_session_init_duration_seconds histogram
`);
  let i = e.sessionInitDurations;
  for (let l = 0; l < Ee.length; l++)
    t += `${s}_session_init_duration_seconds_bucket{le="${Ee[l]}"} ${i.buckets[l]}
`;
  (t += `${s}_session_init_duration_seconds_bucket{le="+Inf"} ${i.count}
`),
    (t += `${s}_session_init_duration_seconds_sum ${i.sum}
`),
    (t += `${s}_session_init_duration_seconds_count ${i.count}
`),
    (t += `# HELP ${s}_session_start_hook_errors_total SessionStart hooks that reported an error outcome (nonzero exit, validation/spawn failure, or HTTP/MCP error; one per failing hook execution).
`),
    (t += `# TYPE ${s}_session_start_hook_errors_total counter
`),
    (t += `${s}_session_start_hook_errors_total ${e.sessionStartHookErrors}
`),
    (t += `# HELP ${s}_session_idle_seconds Seconds since the session went idle (turn-end or awaiting-action); 0 while a turn is running, background work is pending, or the session is initializing. One series per active session; disappears at session end.
`),
    (t += `# TYPE ${s}_session_idle_seconds gauge
`);
  for (let [l, p] of e.sessionIdle) {
    let m = p === null ? 0 : ((n - p) / 1000).toFixed(3),
      _ = e.sessionClientPlatform.get(l) ?? oft;
    t += `${s}_session_idle_seconds{session_id="${QTe(l)}",client_platform="${QTe(_)}"} ${m}
`;
  }
  (t += `# HELP ${s}_session_turn_state The turn state the server reports for a session whose tools this runner hosts, in the state label; the value is always 1. busy: a worker holds the session. waiting: a question is waiting for the user. rest: no worker, and the last one reported idle. lost: no worker, and the last one did not report idle, or none has started.
`),
    (t += `# TYPE ${s}_session_turn_state gauge
`);
  for (let [l, p] of e.sessionTurnState) {
    let m = e.sessionClientPlatform.get(l) ?? oft;
    t += `${s}_session_turn_state{session_id="${QTe(l)}",client_platform="${QTe(m)}",state="${p}"} 1
`;
  }
  for (let [l, p] of e.childMetrics ?? []) {
    let m = p.help.replace(/\\/g, "\\\\").replace(/\n/g, "\\n");
    (t += `# HELP ${l} ${m}
`),
      (t += `# TYPE ${l} ${p.type}
`);
    for (let [_, S] of p.points)
      t += `${l}${_} ${S}
`;
  }
  return t;
}
function Bn(e, n) {
  let r = (e.childMetrics ??= new Map()),
    h = n;
  for (let s of h.resourceMetrics ?? []) {
    let t = Ve(s.resource?.attributes, "session.id"),
      i = Ve(s.resource?.attributes, "client.platform");
    for (let l of s.scopeMetrics ?? [])
      for (let p of l.metrics ?? []) {
        if (typeof p.name !== "string" || p.name === "") continue;
        let m = Ye(p.name),
          _,
          S,
          w;
        if (p.sum)
          (_ = p.sum.isMonotonic ? "counter" : "gauge"),
            (S = p.sum.isMonotonic && !m.endsWith("_total") ? `${m}_total` : m),
            (w = p.sum.dataPoints);
        else if (p.gauge) (_ = "gauge"), (S = m), (w = p.gauge.dataPoints);
        else continue;
        if (S.startsWith(Xe)) continue;
        let R = r.get(S) ?? { help: p.description ?? "", type: _, points: new Map() };
        for (let I of w ?? []) {
          let M = [],
            O = new Set();
          if (t !== void 0) M.push(["session_id", t]), O.add("session_id");
          if (i !== void 0) M.push(["client_platform", i]), O.add("client_platform");
          for (let X of I.attributes ?? []) {
            if (typeof X.key !== "string") continue;
            let se = qe(X.value);
            if (se === void 0) continue;
            let Z = Ye(X.key);
            if (Z === "" || O.has(Z)) continue;
            O.add(Z), M.push([Z, se]);
          }
          let C = M.length > 0 ? `{${M.map(([X, se]) => `${X}="${QTe(se)}"`).join(",")}}` : "",
            D =
              typeof I.asDouble === "number"
                ? I.asDouble
                : I.asInt !== void 0
                  ? Number(I.asInt)
                  : void 0;
          if (D === void 0 || !Number.isFinite(D)) continue;
          R.points.set(C, D);
        }
        r.set(S, R);
      }
  }
}
function o3a(e, n) {
  let r = e.childMetrics;
  if (r === void 0) return;
  let h = `session_id="${QTe(n)}"`;
  for (let [s, t] of r) {
    for (let i of t.points.keys()) if (i.includes(h)) t.points.delete(i);
    if (t.points.size === 0) r.delete(s);
  }
}
function Ve(e, n) {
  for (let r of e ?? []) if (r.key === n) return qe(r.value);
  return;
}
function qe(e) {
  if (e === void 0) return;
  if (typeof e.stringValue === "string") return e.stringValue;
  if (e.intValue !== void 0) return String(e.intValue);
  if (typeof e.doubleValue === "number") return String(e.doubleValue);
  if (typeof e.boolValue === "boolean") return String(e.boolValue);
  return;
}
function r3a(e, n, r, h, s) {
  let t = jn((l, p) => {
    if (l.method === "POST" && l.url === "/v1/metrics") {
      if (!Kn(l)) {
        p.writeHead(403).end();
        return;
      }
      let R = [],
        I = 0,
        M = !1;
      l.on("data", (O) => {
        if (((I += O.length), I > 1048576)) {
          (M = !0), p.writeHead(413).end(), l.destroy();
          return;
        }
        R.push(O);
      }),
        l.on("end", () => {
          if (M) return;
          try {
            Bn(n, te(Buffer.concat(R).toString("utf8"))), p.writeHead(200).end();
          } catch (O) {
            r(`[runner:warn] /v1/metrics rejected malformed body: ${d(O)}`), p.writeHead(400).end();
          }
        });
      return;
    }
    let m = void 0;
    if (l.method === "GET" && l.url === "/metrics") {
      let R = Wn(n);
      p.writeHead(200, {
        "Content-Type": "text/plain; version=0.0.4; charset=utf-8",
        "Content-Length": Buffer.byteLength(R),
      }),
        p.end(R);
      return;
    }
    if (l.method !== "GET" || l.url !== "/healthz") {
      p.writeHead(404, { "Content-Type": "text/plain" }),
        p.end(`not found
`);
      return;
    }
    let _ = Date.now(),
      S = n.lastPollAt > 0 ? _ - n.lastPollAt : null,
      w = y({
        status: "ok",
        runner_id: n.runnerId,
        active_sessions: n.activeSessions,
        last_poll_at: n.lastPollAt > 0 ? new Date(n.lastPollAt).toISOString() : null,
        last_poll_age_ms: S,
      });
    if (
      (p.writeHead(200, {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(w),
      }),
      p.end(w),
      n.claimVisibility !== void 0)
    ) {
      for (let R of n.claimVisibility.values())
        if (R.visibleMs === void 0) R.visibleMs = Math.max(0, _ - R.pickedUpAt);
    }
  });
  t.unref();
  let i = !1;
  return (
    t.on("error", (l) => {
      if (!t.listening) n.listeningOn = void 0;
      if (!i) (i = !0), a("self_hosted_healthz_listen", "listen_failed");
      r(
        `[runner:warn] /healthz listener failed on port ${e}: ${l.message} \u2014 continuing without health endpoint`,
      );
    }),
    t.listen(e, () => {
      if (((n.listeningOn = t.address()?.port ?? e), !i)) (i = !0), c("self_hosted_healthz_listen");
      r(`[runner:health] /healthz and /metrics listening on :${e}`);
    }),
    t
  );
}
function Kn(e) {
  let n = e.socket.remoteAddress;
  return n === "127.0.0.1" || n === "::1" || n === "::ffff:127.0.0.1";
}
import { constants as Je, fstatSync as $e, openSync as zn, writeSync as Yn } from "fs";
import { isatty as Vn } from "tty";
var Xn = 262144,
  Oe = 5,
  Ze = 100,
  Qe = 500;
function qn(e) {
  let n = 0;
  for (let r = e.indexOf(10); r !== -1; r = e.indexOf(10, r + 1)) n++;
  return n;
}
var [Ne, Ie, nn] = [0, 1, 2],
  tn = 65536,
  Jn = 5000,
  en = ["EPIPE", "ECONNRESET", "ENXIO", "EBADF", "EIO", "ENOSPC", "EINVAL"],
  Zn = `
const { writeSync } = require('fs')
let fd, shared, errnos
onmessage = ({ data }) => {
  if (shared === undefined) {
    ;({ fd, shared, errnos } = data)
    Atomics.store(shared, 3, 1)
    return
  }
  let written = 0
  let errno = 0
  while (written < data.length) {
    // Whole lines of at most PIPE_BUF bytes in one write(2), so that another writer to the same
    // pipe cannot land inside one of them, as with one line per write before; a longer line alone.
    let end = Math.min(written + 4096, data.length)
    if (end < data.length) {
      const lastNewline = data.lastIndexOf(10, end - 1)
      end = lastNewline >= written ? lastNewline + 1 : data.indexOf(10, written) + 1 || data.length
    }
    try {
      written += writeSync(fd, data, written, end - written)
    } catch (e) {
      // The description may be non-blocking: in the runner, code that reads process.stderr at
      // import (the debug package) makes stderr so, and process.stdout where no terminal is
      // named in the environment; another holder may too. Then try again in 5 ms.
      if (e.code === 'EAGAIN') {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5)
      } else if (e.code !== 'EINTR') {
        errno = errnos.indexOf(e.code) + 1 || errnos.length + 1
        break
      }
    }
  }
  Atomics.store(shared, 1, written)
  Atomics.store(shared, 2, errno)
  Atomics.store(shared, 0, ${nn})
  Atomics.notify(shared, 0)
  postMessage(0)
}
`,
  Qn = {
    openOwn(e) {
      try {
        if (Vn(e)) {
          let r = EDi(e);
          return (
            r.fd ?? {
              refused: `the terminal could not be opened a second time: ${r.errno ?? r.reason}`,
              writtenHere: E() === "windows",
            }
          );
        }
        let n = $e(e);
        if (!n.isFIFO())
          return {
            refused: n.isSocket()
              ? "a socket cannot be opened a second time"
              : "only a terminal, or a pipe on Linux, can be opened a second time",
            writtenHere: n.isFile() || n.isCharacterDevice() || E() === "windows",
          };
        return zn(`/proc/self/fd/${e}`, Je.O_WRONLY | Je.O_NONBLOCK | Ho);
      } catch (n) {
        return {
          refused: `it could not be opened a second time: ${b(n) ?? "unknown"}`,
          writtenHere: E() === "windows",
        };
      }
    },
    sameFile(e, n) {
      try {
        let [r, h] = [$e(e), $e(n)];
        return r.dev === h.dev && r.ino === h.ino && r.rdev === h.rdev;
      } catch {
        return !1;
      }
    },
    writeSync: (e, n, r) => Yn(e, n, r),
    writeOnAThread(e, n) {
      let r = new Int32Array(new SharedArrayBuffer(16)),
        h,
        s,
        t;
      try {
        let p = URL.createObjectURL(new Blob([Zn], { type: "application/javascript" }));
        (h = new Worker(p)),
          h.unref?.(),
          (h.onmessage = n),
          (h.onerror = () => {
            h = void 0;
          }),
          h.postMessage({ fd: e, shared: r, errnos: en });
      } catch {
        h = void 0;
      }
      let i = (p) => {
        throw Object.assign(Error("the thread did not write the bytes"), { code: p });
      };
      return {
        write: (p, m) => {
          if (t !== void 0) {
            let S = t;
            (t = void 0), i(S);
          }
          let _ = Atomics.load(r, 0);
          if (_ === nn) {
            let [S, w] = [Atomics.load(r, 1), Atomics.load(r, 2)];
            if ((Atomics.store(r, 0, Ne), w > 0)) {
              let R = en[w - 1] ?? "unknown";
              if (S === 0) i(R);
              t = R;
            }
            return S;
          }
          if (_ === Ie && Atomics.load(r, 3) === 0 && s !== void 0 && performance.now() - s > Jn)
            h?.terminate(), (h = void 0), Atomics.store(r, 0, Ne);
          if (h === void 0)
            throw Object.assign(Error("the thread could not be started"), { code: "NO_THREAD" });
          if (_ === Ne)
            Atomics.store(r, 0, Ie),
              (s = performance.now()),
              h.postMessage(Uint8Array.prototype.slice.call(p, m, m + tn));
          throw Object.assign(Error("the thread has the bytes"), { code: "EINPROGRESS" });
        },
        wait(p) {
          Atomics.wait(r, 0, Ie, p);
        },
      };
    },
    sleep(e) {
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, e);
    },
  };
function vor(e) {
  let n = e.io ?? Qn,
    r = e.clock ?? wi,
    h = (g, k) => {
      let N = n.openOwn(g),
        U = typeof N === "number" ? N : g,
        K = typeof N === "number" || N.writtenHere ? void 0 : n.writeOnAThread(g, () => ee(z)),
        z = {
          name: k,
          fd: U,
          via:
            typeof N === "number"
              ? "a non-blocking descriptor"
              : N.writtenHere
                ? "the descriptor this process was given"
                : "the descriptor this process was given, on a thread of its own",
          because: typeof N === "number" ? void 0 : N.refused,
          write: K?.write ?? ((ae, le) => n.writeSync(U, ae, le)),
          waitForTheThread: K?.wait,
          waiting: [],
          waitingBytes: 0,
          gone: !1,
          unannounced: 0,
          retryMs: Oe,
        };
      return z;
    },
    s = n.sameFile(1, 2),
    t = h(1, s ? "stdout and stderr" : "stdout"),
    i = s ? t : h(2, "stderr"),
    l = s ? [t] : [t, i],
    p = {},
    m = new Set(),
    _ = 0,
    S = !1,
    w = !1;
  function R(g, k) {
    (g.unannouncedSinceMs ??= r.monotonicNow()), (g.unannounced += k), (_ += k);
  }
  function I(g) {
    if (g.unannounced > 0) {
      let k = g.unannounced;
      g.unannounced = 0;
      let N = Math.max(1, Math.ceil((r.monotonicNow() - (g.unannouncedSinceMs ?? 0)) / 1000)),
        U = e.stamp(
          `[runner:log] ${k === 1 ? "1 log line" : `${k} log lines`} to ${g.name} ${k === 1 ? "was" : "were"} dropped over ${N} s: whatever reads ${g.name} was paused or too slow`,
        ),
        K = {
          bytes: Buffer.from(
            U +
              `
`,
          ),
          offset: 0,
          lines: 0,
          announces: k,
        },
        z = g.waitForTheThread === void 0 ? void 0 : M(g);
      return z === void 0
        ? K
        : {
            bytes: Buffer.concat([K.bytes, z.bytes]),
            offset: 0,
            lines: z.lines,
            announces: k,
            notice: U,
          };
    }
    return M(g);
  }
  function M(g) {
    let k = g.waiting.shift();
    if (k === void 0) return;
    if (((g.waitingBytes -= k.bytes.length), g.waitForTheThread === void 0))
      return { bytes: k.bytes, offset: 0, lines: k.lines, announces: 0 };
    let N = [k],
      U = k.bytes.length;
    while (g.waiting[0] !== void 0 && U + g.waiting[0].bytes.length <= tn) {
      let K = g.waiting.shift();
      (g.waitingBytes -= K.bytes.length), (U += K.bytes.length), N.push(K);
    }
    return {
      bytes:
        N.length === 1
          ? k.bytes
          : Buffer.concat(
              N.map((K) => K.bytes),
              U,
            ),
      offset: 0,
      lines: N.reduce((K, z) => K + z.lines, 0),
      announces: 0,
    };
  }
  function O(g, k) {
    if (k.announces > 0) {
      if ((e.onOwnLine?.(k.notice ?? k.bytes.toString().trimEnd()), g.unannounced === 0))
        g.unannouncedSinceMs = void 0;
    }
    g.retryMs = Oe;
  }
  function C(g, k = "stdout") {
    let N = e.stamp(g);
    if ((e.onOwnLine?.(N), !w)) ce.write(k, N);
  }
  function D(g, k) {
    g.waiting.push(k), (g.waitingBytes += k.bytes.length);
    while (g.waitingBytes > Xn && g.waiting.length > 1) {
      let N = WS(g.waiting);
      (g.waitingBytes -= N.bytes.length), R(g, N.lines);
    }
  }
  function X(g) {
    (g.write = (k, N) => n.writeSync(g.fd, k, N)),
      (g.waitForTheThread = void 0),
      (g.via = "the descriptor this process was given"),
      (g.because = `${g.because ?? "it could not be opened a second time"}, and no thread could write to it`),
      C(
        `[runner:warn] The thread that writes this process's ${g.name} could not start, or it stopped, so this process writes there itself. If nothing reads ${g.name}, that can hold this process up. Make sure something reads it, such as the journal or a log file.`,
        g === t ? "stderr" : "stdout",
      );
  }
  function se(g, k, N) {
    let U = !m.has(`${g.name} ${N}`);
    m.add(`${g.name} ${N}`);
    let K =
      k.offset === 0
        ? k
        : { bytes: k.bytes.subarray(k.offset), lines: qn(k.bytes.subarray(k.offset)) };
    if (!Str.has(N)) {
      if (((p[N] = (p[N] ?? 0) + K.lines), U))
        C(
          `[runner:warn] A write to this process's ${g.name} failed (${N}), so some log lines are missing there. This process keeps running. If this error happens again on ${g.name}, it will not be reported.`,
          g === t ? "stderr" : "stdout",
        );
      return;
    }
    g.gone = !0;
    let z = [K, ...g.waiting];
    if (
      ((g.waiting = []),
      (g.waitingBytes = 0),
      (g.unannounced = 0),
      (g.unannouncedSinceMs = void 0),
      C(
        `[runner:warn] Nobody can read this process's ${g.name} anymore (${N}), so nothing more is written there.` +
          (g === t && !i.gone ? " Status lines go to stderr from here on." : ""),
      ),
      g === t && !i.gone)
    ) {
      for (let ae of z) if (ae.lines > 0) D(i, { bytes: ae.bytes, lines: ae.lines });
      ee(i);
    }
  }
  function Z(g) {
    while (!g.gone) {
      g.head ??= I(g);
      let k = g.head;
      if (k === void 0) return;
      let N = "EAGAIN";
      try {
        let U = g.write(k.bytes, k.offset);
        if (((k.offset += U), U > 0)) {
          if (k.offset >= k.bytes.length) (g.head = void 0), O(g, k);
          continue;
        }
      } catch (U) {
        N = b(U) ?? "unknown";
      }
      if (N === "EINTR") continue;
      if (N === "NO_THREAD") {
        X(g);
        continue;
      }
      if (N !== "EAGAIN" && N !== "EINPROGRESS") {
        (g.head = void 0), se(g, k, N);
        continue;
      }
      if (N === "EAGAIN" && k.offset === 0) {
        if (((g.head = void 0), (g.unannounced += k.announces), k.announces === 0))
          g.waiting.unshift({ bytes: k.bytes, lines: k.lines }), (g.waitingBytes += k.bytes.length);
      }
      if (!S && !w && g.cancelRetry === void 0)
        (g.cancelRetry = r.setTimeout(
          () => {
            (g.cancelRetry = void 0), ee(g);
          },
          g.retryMs,
          { unref: !0 },
        )),
          (g.retryMs = Math.min(g.retryMs * 2, Ze));
      return;
    }
  }
  function ee(g) {
    if (!S) Z(g);
  }
  function oe(g) {
    let k = r.monotonicNow() + g;
    for (;;) {
      for (let z of l) ee(z);
      let N = l.some((z) => z.head !== void 0 || z.waiting.length > 0),
        U = k - r.monotonicNow();
      if (!N || U <= 0) return;
      let K = l.find((z) => z.head !== void 0 && z.waitForTheThread !== void 0);
      if (K?.waitForTheThread) K.waitForTheThread(Math.min(U, Ze));
      else n.sleep(Math.min(U, Oe));
    }
  }
  let ie = () => {
      (w = !0), oe(Qe);
    },
    ce = {
      write(g, k) {
        let N = g === "stdout" ? t : i,
          U = N.gone ? i : N;
        if (S || U.gone) return;
        D(U, {
          bytes: Buffer.from(
            k +
              `
`,
          ),
          lines: 1,
        }),
          ee(U);
      },
      stats: () => ({
        queuedBytes: l.reduce(
          (g, k) => g + k.waitingBytes + (k.head ? k.head.bytes.length - k.head.offset : 0),
          0,
        ),
        droppedLines: _,
        failedLines: { ...p },
      }),
      describe: () =>
        "log lines reach " +
        l
          .map(
            (g) =>
              `${g.name}${s ? " (same place)" : ""} through ${g.via}` +
              (g.because === void 0 ? "" : ` (because ${g.because})`),
          )
          .join("; "),
      close() {
        if (S) return;
        (w = !0), oe(Qe), (S = !0), process.off("exit", ie);
        for (let g of l) g.cancelRetry?.();
      },
    };
  return (process.on("exit", ie), ce);
}
import { spawn as mn } from "child_process";
import { constants as lt } from "fs";
import { access as ft, stat as Me } from "fs/promises";
import { join as hn } from "path";
var rn = /[\s@/?#\\:%='"]/g;
function ale(e, n = process.env) {
  let r = lm(e),
    h = [n.https_proxy, n.HTTPS_PROXY, n.http_proxy, n.HTTP_PROXY].flatMap((s) => (s ? et(s) : []));
  if (h.length === 0) return r;
  return (
    h.sort((s, t) => t.length - s.length),
    r.replace(new RegExp(h.map(Wo).join("|"), "gi"), "[REDACTED]")
  );
}
function et(e) {
  let n = e.replace(/^[\s"']*[a-z][a-z\d+.-]*:\/\//i, ""),
    [, r = ""] = /^[^:]*:(.*)@/s.exec(n) ?? [],
    h = r.replace(/(?:%[\da-f]{2})+/gi, (s) =>
      Buffer.from(s.replaceAll("%", ""), "hex").toString(),
    );
  return [r, h]
    .flatMap((s) => [
      s,
      ...s.split(rn),
      ...Array.from(s.matchAll(rn), ({ index: t }) => t + 1)
        .slice(0, 50)
        .map((t) => s.slice(t)),
    ])
    .filter((s) => s.length >= 8 && !/^[a-z]{0,15}$/i.test(s));
}
import { readdirSync as nt, readFileSync as un } from "fs";
import { readFile as tt } from "fs/promises";
var Ce = 4096,
  on = 64;
function Qas(e, n) {
  if (!Number.isInteger(e.pid) || e.pid <= 1) return Promise.resolve(void 0);
  let r = E();
  if (r === "linux" || r === "wsl") {
    let h = ot();
    return Promise.resolve(h && sn(e, h));
  }
  if (r === "windows") return Promise.resolve(void 0);
  return it(n).then(
    (h) => h && sn(e, h),
    () => {
      return;
    },
  );
}
var ke = 3000;
async function dn(e, n) {
  let r = [...e.pinned],
    h = new Map(),
    s,
    t = !1,
    i = E(),
    l;
  if (i === "macos")
    l = ut([process.pid, ...r.map(([m]) => m)], n).then((m) => {
      let _ = rt(m, process.pid, e.pinned);
      if (_ === void 0) {
        t = !0;
        return;
      }
      s = _.ownPgrp;
      for (let [S, w] of _.proven) h.set(S, w);
    });
  else if (i === "linux" || i === "wsl")
    (s = st()),
      (l = an(r, async ([m, _]) => {
        let S = await tt(`/proc/${m}/stat`, "utf8").catch(() => {
          return;
        });
        if (S !== void 0 && rU(S) === _ && !sU(Oz(S))) h.set(m, Dco(S));
      }));
  else
    l = an(r, async ([m, _]) => {
      if ((await Ub(m, _)) === !0) h.set(m, void 0);
    });
  let p = await ue(
    l.then(() => !0),
    n,
  ).catch(() => {
    return;
  });
  return { proven: h, ownPgrp: s, incomplete: t || p !== !0 };
}
function rt(e, n, r) {
  let h = e.get(n);
  if (h === void 0) return;
  let s = new Map();
  for (let [t, i] of r) {
    let l = e.get(t);
    if (l !== void 0 && l.token === i) s.set(t, l.pgrp);
  }
  return { proven: s, ownPgrp: h.pgrp };
}
async function Zas(e, n = ke) {
  let { proven: r, incomplete: h } = await dn(e, n);
  return { live: r.size, incomplete: h };
}
async function Eor(e, n, r = ke) {
  let { proven: h, ownPgrp: s, incomplete: t } = await dn(e, r),
    i = new Set();
  if (s !== void 0) {
    let p = new Set();
    for (let m of h.values())
      if (m !== void 0 && m > 1 && m !== e.rootPid && m !== s && m !== process.pid) p.add(m);
    for (let m of p)
      try {
        process.kill(-m, n), i.add(m);
      } catch {}
  }
  let l = 0;
  for (let [p, m] of h) {
    if (n !== "SIGKILL" && m !== void 0 && i.has(m)) continue;
    try {
      process.kill(p, n), l++;
    } catch {}
  }
  return { proven: h.size, pids: l, groups: i.size, incomplete: t };
}
function sn(e, n) {
  let r = new Map(),
    h = [],
    s;
  for (let m of n.rows) {
    let _ = r.get(m.ppid);
    if (_) _.push(m);
    else r.set(m.ppid, [m]);
    if (m.pid === e.pid) s = m;
    else if (m.pgrp === e.pid) h.push(m);
  }
  let t = e.alive ? s !== void 0 && e.token !== void 0 && s.token !== e.token : s !== void 0,
    i = {
      rootPid: e.pid,
      pinned: new Map(),
      unpinned: 0,
      truncated: !1,
      degraded: n.degraded,
      rootRecycled: t,
    };
  if (t) return i;
  let l = e.alive ? [...h, ...(r.get(e.pid) ?? [])] : h,
    p = new Set([e.pid]);
  for (let m = l.shift(); m !== void 0; m = l.shift()) {
    if (m.pid <= 1 || p.has(m.pid)) continue;
    if (p.size > Ce) {
      i.truncated = !0;
      break;
    }
    if ((p.add(m.pid), m.token === void 0)) i.unpinned++;
    else i.pinned.set(m.pid, m.token);
    l.push(...(r.get(m.pid) ?? []));
  }
  return i;
}
function ot() {
  let e;
  try {
    e = nt("/proc");
  } catch {
    return;
  }
  let n = [];
  for (let r of e) {
    if (!/^\d+$/.test(r)) continue;
    try {
      let h = un(`/proc/${r}/stat`, "utf8"),
        s = YKe(h);
      if (s === void 0 || sU(Oz(h))) continue;
      let t = rU(h);
      n.push({
        pid: Number(r),
        ppid: s,
        pgrp: Dco(h),
        token: t !== void 0 && t.length > 0 ? t : void 0,
      });
    } catch {}
  }
  return { rows: n, degraded: !1 };
}
function st() {
  try {
    return Dco(un("/proc/self/stat", "utf8"));
  } catch {
    return;
  }
}
function cn() {
  return { USER_TYPE: "external", NODE_ENV: "production", LC_ALL: "C", TZ: "UTC" };
}
async function it(e) {
  let n = await dt(
      "ps",
      ["-A", "-o", "pid=", "-o", "ppid=", "-o", "pgid=", "-o", "stat=", "-o", "lstart="],
      { timeout: e, env: cn(), cwd: "/", stripFinalNewline: !1 },
    ),
    r = at(n.stdout);
  return r.length === 0 ? void 0 : { rows: r, degraded: n.code !== 0 };
}
function at(e) {
  let n = [],
    r = e.slice(
      0,
      e.lastIndexOf(`
`) + 1,
    );
  for (let h of r.split(`
`)) {
    let s = /^\s*(\d+)\s+(\d+)\s+(\d+)\s+(\S+)\s+(\S.*?)\s*$/.exec(h),
      t = s?.[4];
    if (s && t !== void 0 && !t.startsWith("Z"))
      n.push({ pid: Number(s[1]), ppid: Number(s[2]), pgrp: Number(s[3]), token: s[5] });
  }
  return n;
}
async function ut(e, n) {
  let r = await dt(
    "ps",
    ["-o", "pid=", "-o", "pgid=", "-o", "stat=", "-o", "lstart=", "-p", e.join(",")],
    { timeout: n, env: cn(), cwd: "/", stripFinalNewline: !1 },
  );
  return ct(r.stdout);
}
function ct(e) {
  let n = new Map(),
    r = e.slice(
      0,
      e.lastIndexOf(`
`) + 1,
    );
  for (let h of r.split(`
`)) {
    let s = /^\s*(\d+)\s+(\d+)\s+(\S+)\s+(\S.*?)\s*$/.exec(h),
      t = s?.[3],
      i = s?.[4];
    if (s && t !== void 0 && i !== void 0 && !t.startsWith("Z"))
      n.set(Number(s[1]), { pgrp: Number(s[2]), token: i });
  }
  return n;
}
async function an(e, n) {
  for (let r = 0; r < e.length; r += on) await Promise.all(e.slice(r, r + on).map(n));
}
function oUn(e) {
  return { CLAUDE_RUNNER_SESSION_UUID: e, CLAUDE_CODE_REMOTE_SESSION_UUID: e };
}
var xe = 5000;
function lzt() {
  return {
    ...process.env,
    SELF_HOSTED_RUNNER_POOL_SECRET: void 0,
    SELF_HOSTED_RUNNER_ENVIRONMENT_SECRET: void 0,
    SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_COMMAND: void 0,
    SELF_HOSTED_RUNNER_PROXY_AUTHORIZATION_FILE: void 0,
  };
}
function yho(e, n = "linux") {
  if (n !== "win32") return;
  switch (e) {
    case "--hooks-dir":
      throw Error(
        "--hooks-dir is not supported on Windows: lifecycle hooks currently require a Linux or macOS host, because they are POSIX executables that the runner spawns directly (no shell, no .cmd/.ps1/.exe resolution). Run the runner on a Linux or macOS host to use hooks, or drop --hooks-dir / SELF_HOSTED_RUNNER_HOOKS_DIR to use the built-in checkout and command behavior. See docs/self-hosted-runners-guide.md \xA7 Lifecycle hooks.",
      );
    case "orchestrator mode":
      throw Error(
        "orchestrator mode is not supported on Windows: it is driven by the spawn-runner lifecycle hook, and lifecycle hooks currently require a Linux or macOS host because they are POSIX executables spawned directly (no shell, no .cmd/.ps1/.exe resolution). Run the orchestrator on a Linux or macOS host; the runners it provisions are unaffected. See docs/self-hosted-runners-guide.md \xA7 Lifecycle hooks.",
      );
  }
}
async function rUn(e, n, r) {
  if (!e) return null;
  let h = hn(e, n),
    s = performance.now() + (r ?? 0),
    t = () => (r === void 0 ? xe : Math.max(1, s - performance.now()));
  try {
    if (!(await fa(Me(h), t(), `stat ${h}`)).isFile()) return null;
    return (await fa(ft(h, lt.X_OK), t(), `access ${h}`), h);
  } catch {
    return null;
  }
}
var els = [
    ["core.fsmonitor", ""],
    ["core.askPass", ""],
    ["log.showSignature", "false"],
    ["tag.forceSignAnnotated", "false"],
    ["init.templateDir", ""],
    ["gpg.ssh.defaultKeyCommand", ""],
    ["push.gpgSign", "false"],
    ["protocol.ext.allow", "never"],
    ["protocol.fd.allow", "never"],
    ["protocol.git.allow", "never"],
    ["protocol.file.allow", "user"],
    ["merge.verifySignatures", "false"],
    ["core.alternateRefsCommand", Y0n],
    ["core.attributesFile", "/dev/null"],
  ],
  sId = {
    GIT_PROXY_COMMAND: "",
    GIT_ALLOW_PROTOCOL: "https:http:ssh",
    GIT_EDITOR: ":",
    GIT_SEQUENCE_EDITOR: ":",
    GIT_SSH_COMMAND: "ssh",
  };
function s3a(e = lzt()) {
  let n;
  for (let [r, h] of Object.entries(sId)) {
    if (e[r] !== void 0) continue;
    (n ??= { ...e }),
      (n[r] =
        r === "GIT_SSH_COMMAND" && e.GIT_SSH !== void 0
          ? `'${e.GIT_SSH.replace(/'/g, "'\\''")}'`
          : h);
  }
  if (iId(e) === "handedOn") (n ??= { ...e }), (n.GIT_ASKPASS = e.SSH_ASKPASS);
  return n ?? e;
}
function iId(e = lzt()) {
  if (e.GIT_ASKPASS !== void 0 || lId("core.askPass", e)) return "own";
  return e.SSH_ASKPASS ? "handedOn" : "none";
}
var mt = 256;
function aId(e = lzt()) {
  let n = /^\s*\+?(\d+)$/.exec(e.GIT_CONFIG_COUNT ?? ""),
    r = n?.[1] !== void 0 ? parseInt(n[1], 10) : 0;
  if (!Number.isSafeInteger(r) || r === 0) return { count: 0, announced: 0 };
  if (r > mt) return { count: 0, discarded: "too-many", announced: r };
  if (e[`GIT_CONFIG_KEY_${r - 1}`] === void 0)
    return { count: 0, discarded: "sparse", announced: r };
  return { count: r, announced: r };
}
function gn(e) {
  return aId(e).count;
}
function lId(e, n = lzt()) {
  let r = gn(n),
    h = e.toLowerCase();
  for (let s = 0; s < r; s++) if ((n[`GIT_CONFIG_KEY_${s}`] ?? "").toLowerCase() === h) return !0;
  return !1;
}
function tls(e, n) {
  let r = [
    ["gpg.program", e.gpg],
    ["gpg.openpgp.program", e.gpg],
    ["gpg.x509.program", e.gpgsm],
  ];
  if (n) r.push(["gpg.ssh.program", e.sshKeygen]);
  return r;
}
function _n(e, n, r) {
  if (!n?.length) return e;
  let h = gn(e),
    s = { ...e },
    t = n.length;
  for (let i = 0; i < h; i++) delete s[`GIT_CONFIG_KEY_${i}`], delete s[`GIT_CONFIG_VALUE_${i}`];
  for (let i = 0; i < h; i++) {
    let l = e[`GIT_CONFIG_KEY_${i}`],
      p = e[`GIT_CONFIG_VALUE_${i}`];
    if (l !== void 0) s[`GIT_CONFIG_KEY_${t + i}`] = l;
    if (p !== void 0) s[`GIT_CONFIG_VALUE_${t + i}`] = p;
  }
  if (
    (n.forEach(([i, l], p) => {
      (s[`GIT_CONFIG_KEY_${p}`] = i), (s[`GIT_CONFIG_VALUE_${p}`] = l);
    }),
    (s.GIT_CONFIG_COUNT = String(t + h)),
    r?.legacyParams)
  ) {
    let i = (m) => `'${m.replace(/'/g, "'\\''")}'`,
      l = n.map(([m, _]) => i(`${m}=${_}`)),
      p = [];
    for (let m = 0; m < h; m++) {
      let _ = e[`GIT_CONFIG_KEY_${m}`];
      if (_ !== void 0) p.push(i(`${_}=${e[`GIT_CONFIG_VALUE_${m}`] ?? ""}`));
    }
    s.GIT_CONFIG_PARAMETERS = [
      ...l,
      ...p,
      ...(e.GIT_CONFIG_PARAMETERS ? [e.GIT_CONFIG_PARAMETERS] : []),
    ].join(" ");
  }
  return s;
}
function wn(e, n, r) {
  let h = n?.commandScopeEntries ?? [],
    s = r && h.some(([t]) => t.includes("=")) ? [] : h;
  return [...(e ?? []), ...s];
}
var Re = 1000,
  ln = 1500,
  Le = 5000,
  Sn = 500,
  ht = Sn + ke,
  gt = 100,
  De =
    "a hook should `exec` or `wait` for its long-running commands, stop a command's child processes too if it stops that command early, and start a daemon with its output redirected: >/dev/null 2>&1";
function Ue(e) {
  return e.signalCode !== null ? `signal ${e.signalCode}` : `status ${e.exitCode}`;
}
function fn(e) {
  return `hook exited (${Ue(e)}) but a process it started still holds its output pipes; not waiting for them to close. The runner has not stopped that process, and it may still be running (${De})`;
}
function Te(e) {
  if (e < 1000) return `${e}ms`;
  if (e % 60000 === 0) return `${e / 60000}min`;
  return e % 1000 === 0 ? `${e / 1000}s` : `${(e / 1000).toFixed(1)}s`;
}
class mRt extends A {
  output;
  exitCode;
  constructor(e, n, r, h = e) {
    super(e, r);
    this.output = h;
    (this.name = "CheckoutHookFailedError"), (this.exitCode = n);
  }
}
var Tor = 108;
class sUn extends A {
  exitCode;
  constructor(e, n) {
    super(e, "checkout hook failed and said another runner would not do better");
    this.exitCode = n;
    this.name = "CheckoutHookTerminalError";
  }
}
class Aor extends A {
  constructor(e) {
    super(e, "checkout hook timed out");
    this.name = "CheckoutHookTimedOutError";
  }
}
async function Omi(e) {
  let r = {
      ...lzt(),
      ...e.gitEnvironment?.envOverrides,
      ...!1,
      CLAUDE_RUNNER_SESSION_ID: e.sessionId.replace(/^cse_/, "session_"),
      ...oUn(Ek(e.sessionId)),
      CLAUDE_RUNNER_REPO_URL: e.repoUrl,
      CLAUDE_RUNNER_REPO_REF: e.repoRef ?? "",
      CLAUDE_RUNNER_CHECKOUT_PATH: e.checkoutPath,
      CLAUDE_RUNNER_API_BASE_URL: e.apiBaseUrl,
      CLAUDE_RUNNER_GIT_MOUNT_URL: e.gitMountUrl,
      CLAUDE_RUNNER_CLIENT_PLATFORM: nUn(e.clientPlatform),
      CLAUDE_CODE_SESSION_ACCESS_TOKEN: e.sessionAccessToken,
    },
    h = (w) => {
      try {
        e.onStatus(w);
      } catch {}
    },
    s = (w) => {
      try {
        e.onDebug(w);
      } catch {}
    };
  h(`[runner:hook] checkout ${lm(e.repoUrl)} -> ${e.checkoutPath} (via ${e.hookPath})`);
  let t = [],
    i = [],
    l = pgn(),
    p = (w) => {
      try {
        e.onStderrLine?.(w);
      } catch {}
    },
    m = !1,
    _ = !1;
  await new Promise((w, R) => {
    let I = mn(e.hookPath, [], {
        cwd: e.cwd,
        env: _n(
          e.gitConfigPins?.length ? s3a(r) : r,
          wn(e.gitConfigPins, e.gitEnvironment, e.gitConfigLegacyParams),
          { legacyParams: e.gitConfigLegacyParams },
        ),
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: !0,
        ...eh("hooks"),
      }),
      M = !1,
      O = [],
      C = () => {
        for (let v of O.splice(0)) clearTimeout(v);
      },
      D = "",
      X = "",
      se = (v, j) => {
        let Y = v.split(`
`),
          H = Y.pop() ?? "";
        for (let J of Y) {
          let Q = ale(J);
          if ((s(`[runner:hook:checkout] ${Q}`), j))
            t.push(
              Q +
                `
`,
            ),
              i.push(
                ale(l(J)) +
                  `
`,
              ),
              p(Q);
        }
        if (j) {
          let J = t.reduce((Q, fe) => Q + fe.length, 0);
          while (J > 4096 && t.length > 1) (J -= WS(t).length), i.shift();
        }
        return H;
      };
    I.stdout.on("data", (v) => {
      (D += v.toString()), (D = se(D, !1));
    }),
      I.stderr.on("data", (v) => {
        (X += v.toString()), (X = se(X, !0));
      });
    let Z = (v, j) => {
        if (M) return;
        if (((M = !0), C(), e.signal?.removeEventListener("abort", B), j !== void 0))
          h(`[runner:hook:checkout] ${j}`), I.stdout.destroy(), I.stderr.destroy();
        if (D) s(`[runner:hook:checkout] ${ale(D)}`);
        if (X) {
          let H = ale(X);
          s(`[runner:hook:checkout] ${H}`), t.push(H), i.push(ale(l(X))), p(H);
        }
        let Y = Sl(i.join(""), 4096);
        if (_) {
          if (Y.trim() !== "") {
            let H = lm(Y);
            h(
              `[runner:hook:checkout] the hook's last output before the time limit: ${H.length > ln ? "\u2026" : ""}${Sl(
                H,
                ln,
              )
                .trimEnd()
                .replace(/\s*[\r\n]+\s*/g, " | ")
                .replace(/[\p{C}\p{Zl}\p{Zp}]/gu, " ")}`,
            );
          }
          R(
            new Aor(
              `checkout hook timed out after ${Te(e.timeoutMs ?? 0)} (the runner's --checkout-hook-timeout-min limit)`,
            ),
          );
        } else if (m) R(Error("checkout hook aborted"));
        else if (v === 0) w();
        else {
          let J = `checkout hook failed (exit ${v}): `,
            Q = J + Y;
          ((me) => R(aht(me, J)))(
            v === null
              ? new A(Q, "checkout hook killed by signal")
              : v === Tor && !e.restartedHere
                ? new sUn(Q, v)
                : new mRt(Q, v, `exited with status ${v}`, Sl(t.join(""), 4096)),
          );
        }
      },
      ee = !1,
      oe = !1,
      ie = !1,
      ce = !1,
      g = () => I.exitCode === null && I.signalCode === null,
      k,
      N = !1,
      U = async (v, j) => {
        let Y = I.pid,
          H = [],
          J = !1;
        if (Y !== void 0 && g()) {
          let we = Qas({ pid: Y, alive: !0, token: void 0 }, Sn);
          k = Promise.all([k, we]).then(([Se, he]) =>
            Se === void 0 || he === void 0
              ? (Se ?? he)
              : { ...he, pinned: new Map([...Se.pinned, ...he.pinned]) },
          );
          let pe = await we;
          if (
            ((J = g() && I.kill(v)),
            (oe ||= J),
            s(
              J
                ? `[runner:hook:checkout] ${j}, sending ${v} to the hook's process tree (pid=${Y})`
                : `[runner:hook:checkout] ${j}, but the hook process could no longer be sent ${v}; what it started still is, as far as it was listed`,
            ),
            pe === void 0)
          )
            H.push(`the process table could not be read before ${v}`);
          else {
            if (pe.unpinned > 0) H.push(`${pe.unpinned} could not be identified`);
            if (pe.truncated) H.push(`it had more than ${Ce} processes`);
            if (pe.degraded) H.push("`ps` failed part-way");
          }
        }
        let Q = await k;
        if (Q === void 0) {
          if (H.length > 0 && v === "SIGTERM")
            h(
              `[runner:hook:checkout] could not read the process table (is /proc mounted? on macOS, is \`ps\` on PATH?), so ${J ? "only the hook process was sent SIGTERM" : "nothing was sent SIGTERM"}; programs the hook started, such as git, may still be running and writing to ${e.checkoutPath}`,
            );
          return;
        }
        let { pids: fe, incomplete: me } = await Eor(Q, v);
        if (H.length > 0)
          h(
            `[runner:hook:checkout] may not have stopped everything the hook started: ${H.join("; ")}`,
          );
        if (v === "SIGTERM") return;
        if (fe > 0)
          h(
            `[runner:hook:checkout] ${fe} program(s) the hook started were still running ${Te(Le)} after SIGTERM and were sent SIGKILL`,
          );
        if (me)
          h(
            "[runner:hook:checkout] could not check which of the hook's programs were still running; some may be",
          );
      },
      K = (v, j) => U(v, j).catch(() => {}),
      z = (v) => {
        O.push(setTimeout((j, Y, H) => j(Y, fn(H)), Re, Z, v, I));
      },
      ae = () => {
        if (!oe && !g() && !ie) {
          ce = !0;
          return;
        }
        let v = g();
        if (v) I.unref();
        Z(
          I.exitCode,
          v
            ? "hook process did not exit after SIGTERM and then SIGKILL (it may be stuck on a disk or network mount); abandoning it, and not waiting for its output pipes to close"
            : N
              ? `hook exited (${Ue(I)}) but programs it started may still be running, and may still write to ${e.checkoutPath}; giving up on them`
              : fn(I),
        );
      },
      le = () => {
        if (!M) O.push(setTimeout((v) => v(), Re, ae));
      },
      x = (v) => {
        if (ee || M) return;
        if (!g()) {
          h(
            `[runner:hook:checkout] ${v}, but the hook has already exited and there is nothing left to stop; still waiting for its output pipes to close, which a process it started may hold, and the slot stays held until then (${De})`,
          );
          return;
        }
        (ee = !0),
          K("SIGTERM", v),
          O.push(
            setTimeout(
              (j, Y) => void j("SIGKILL", "still running after SIGTERM").then(Y),
              Le,
              K,
              le,
            ),
            setTimeout((j) => j(), Le + ht + Re, ae),
          );
      },
      B = () => {
        (m = !0), x("abort received");
      };
    if (e.signal?.aborted) B();
    else e.signal?.addEventListener("abort", B, { once: !0 });
    if (e.timeoutMs !== void 0 && e.timeoutMs > 0)
      O.push(
        setTimeout(
          (v) => {
            if (M || m) return;
            if (!g()) return;
            (_ = !0),
              h(
                `[runner:hook:checkout] timed out after ${Te(v)} (--checkout-hook-timeout-min) \u2014 stopping the hook and failing this session's setup`,
              ),
              x(`timed out after ${Te(v)}`);
          },
          Math.min(e.timeoutMs, 2147483647),
          e.timeoutMs,
        ),
      );
    I.on("error", (v) => {
      if (M) return;
      (M = !0), C(), e.signal?.removeEventListener("abort", B), R(v);
    });
    let V,
      de = () =>
        (V ??= (async () => {
          while (!M) {
            let v = await k;
            if (v === void 0) return;
            let { live: j, incomplete: Y } = await Zas(v);
            if (((N = j > 0 || Y), !N)) return;
            await G(gt);
          }
        })());
    I.on("exit", (v) => {
      de().then(() => {
        if (M) return;
        if (oe) {
          z(v);
          return;
        }
        O.push(
          setTimeout(
            (j, Y, H) => {
              j(
                `[runner:hook:checkout] hook exited (${Ue(Y)}) but a process it started still holds its output pipes. ${H() ? "The slot is not freed" : Y.exitCode === 0 ? "The session does not start" : "The hook's failure is not reported"} until that process ends or closes them. The time limit (--checkout-hook-timeout-min) does not end this wait: it stops only a hook that is still running (${De})`,
              );
            },
            Re,
            h,
            I,
            () => m || _,
          ),
        );
      });
    }),
      I.on("close", (v) => {
        if (((ie = !0), de().then(() => Z(v)), ce)) le();
      });
  });
  let S;
  try {
    S = await fa(Me(e.checkoutPath), xe, `stat ${e.checkoutPath}`);
  } catch (w) {
    if (q(w))
      throw new mRt(
        `checkout hook exited 0 but ${e.checkoutPath} does not exist`,
        0,
        "exited 0 but did not create the checkout directory",
      );
    throw w;
  }
  if (!S.isDirectory())
    throw new mRt(
      `checkout hook exited 0 but ${e.checkoutPath} is not a directory`,
      0,
      "exited 0 but the checkout path is not a directory",
    );
  if (process.env.CLAUDE_RUNNER_SKIP_GIT_VERIFY !== "1")
    try {
      await fa(Me(hn(e.checkoutPath, ".git")), xe, `stat ${e.checkoutPath}/.git`);
    } catch (w) {
      if (q(w))
        throw new mRt(
          `checkout hook succeeded but ${e.checkoutPath}/.git is missing (for non-git SCMs, set CLAUDE_RUNNER_SKIP_GIT_VERIFY=1 in the runner's environment)`,
          0,
          "exited 0 but left no .git in the checkout directory",
        );
      throw w;
    }
}
var pn = 2000;
class bn {
  inFlight = 0;
  increment() {
    this.inFlight++;
  }
  decrement() {
    this.inFlight--;
  }
}
var _t = new W(() => new bn());
function En() {
  return _t.of(F().host);
}
function nls() {
  return En().inFlight;
}
async function Imi(e) {
  let n = {
    ...lzt(),
    ...e.gitEnvironment?.envOverrides,
    CLAUDE_RUNNER_SESSION_ID: e.sessionId.replace(/^cse_/, "session_"),
    ...oUn(Ek(e.sessionId)),
    CLAUDE_RUNNER_EXIT_REASON: e.exitReason,
    CLAUDE_RUNNER_DEBUG_LOG_PATH: e.debugLogPath,
    CLAUDE_RUNNER_WORKSPACE_PATHS: e.workspacePaths.join(":"),
    CLAUDE_RUNNER_API_BASE_URL: e.apiBaseUrl,
    CLAUDE_RUNNER_CLIENT_PLATFORM: nUn(e.clientPlatform),
    CLAUDE_CODE_SESSION_ACCESS_TOKEN: e.sessionAccessToken,
  };
  e.onStatus(
    `[runner:hook] post-session hook starting (session exit: ${e.exitReason}, budget ${e.timeoutMs}ms, via ${e.hookPath})`,
  );
  let r = Date.now(),
    h = () => {},
    s = new Promise((O) => {
      h = O;
    }),
    t = mn(e.hookPath, [], {
      cwd: e.cwd,
      env: _n(
        e.gitConfigPins?.length ? s3a(n) : n,
        wn(e.gitConfigPins, e.gitEnvironment, e.gitConfigLegacyParams),
        { legacyParams: e.gitConfigLegacyParams },
      ),
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: !0,
      ...eh("hooks"),
      detached: !0,
    }),
    i = En();
  i.increment();
  let l = !1,
    p = !1,
    m = [],
    _ = () => {
      if (l) return;
      (l = !0), i.decrement();
      for (let O of m) clearTimeout(O);
      h();
    },
    S = (O) => {
      let C = t.pid;
      if (C === void 0) {
        t.kill(O);
        return;
      }
      if (C <= 1) return;
      try {
        process.kill(-C, O);
      } catch {
        t.kill(O);
      }
    },
    w = e.timeoutMs > 0 ? e.timeoutMs : 1;
  m.push(
    setTimeout(
      (O, C, D, X) => {
        if (C.exitCode !== null || C.signalCode !== null) return;
        (p = !0),
          O(
            `[runner:hook:post-session] timed out after ${D}ms, sending SIGTERM to the hook's process group (pgid=${C.pid})`,
          ),
          X("SIGTERM");
      },
      w,
      e.onDebug,
      t,
      w,
      S,
    ),
    setTimeout(
      (O, C, D) => {
        if (!p) return;
        O(
          `[runner:hook:post-session] still running after SIGTERM, sending SIGKILL to the hook's process group (pgid=${C.pid})`,
        ),
          D("SIGKILL");
      },
      Math.min(w + pn, 2147483647),
      e.onDebug,
      t,
      S,
    ),
    setTimeout(
      (O, C, D) => {
        O(
          `[runner:hook:post-session] resolved without 'close' (${Date.now() - D}ms, grandchild likely holding stdio pipes; ignored)`,
        ),
          C();
      },
      Math.min(w + pn + 1000, 2147483647),
      e.onStatus,
      _,
      r,
    ),
  );
  let R = "",
    I = "",
    M = (O) => {
      let C = O.split(`
`),
        D = C.pop() ?? "";
      for (let X of C) e.onDebug(`[runner:hook:post-session] ${ale(X)}`);
      return D;
    };
  return (
    t.stdout.on("data", (O) => {
      (R += O.toString()), (R = M(R));
    }),
    t.stderr.on("data", (O) => {
      (I += O.toString()), (I = M(I));
    }),
    t.on("error", (O) => {
      e.onStatus(
        `[runner:hook:post-session] spawn error (ignored): ${lm(O instanceof Error ? O.message : String(O))}`,
      ),
        _();
    }),
    t.on("close", (O) => {
      if (R) e.onDebug(`[runner:hook:post-session] ${ale(R)}`);
      if (I) e.onDebug(`[runner:hook:post-session] ${ale(I)}`);
      let C = Date.now() - r;
      if (p) e.onStatus(`[runner:hook:post-session] killed after timeout (${C}ms, ignored)`);
      else if (O !== 0)
        e.onStatus(`[runner:hook:post-session] exited ${O ?? "via signal"} (${C}ms, ignored)`);
      else e.onStatus(`[runner:hook:post-session] done (exit 0, ${C}ms)`);
      _();
    }),
    s
  );
}
import { spawn as St } from "child_process";
import { randomBytes as bt } from "crypto";
import { open as Et, readdir as yt, stat as kt, unlink as je, writeFile as He } from "fs/promises";
import { tmpdir as Rt } from "os";
import { join as Fe } from "path";
var wt = /^[a-z](?:[a-z0-9_]{0,61}[a-z0-9])?$/;
function ols(e) {
  if (!e || !wt.test(e)) return;
  return e;
}
var yn = [
    "session_created",
    "no_runner_registered",
    "hook_failed",
    "runner_lost",
    "runner_reported_failure",
    "resumed",
    "requeued",
    "server_retry",
    "prewarm",
  ],
  i3a = [...yn, "other", "none"];
function a3a(e) {
  if (e === void 0 || e === null || e === "") return "none";
  return yn.find((n) => n === e) ?? "other";
}
var iUn = 5000,
  Tt = 512,
  Mmi = 1000,
  Ge = 65536,
  kn = "user-message: ",
  vt = 300000;
async function At(e, n) {
  let r = Fe(Rt(), `${e}-${bt(6).toString("hex")}`),
    h = await Et(r, "wx", 384);
  try {
    await h.writeFile(n);
  } catch (s) {
    throw (await je(r).catch(() => {}), s);
  } finally {
    await h.close();
  }
  return r;
}
async function Pt(e, n, r, h, s) {
  let t = Fe(e, n.jti);
  try {
    await He(`${t}.jwt`, r, { mode: 384 }),
      await He(`${t}.json`, y(n, null, 2), { mode: 384 }),
      await He(`${t}.stderr`, h, { mode: 384 });
  } catch (i) {
    s(`[runner:orchestrator] debug-dir write failed: ${d(i)}`);
  }
  try {
    let i = Date.now() - vt,
      l = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jwt|json|stderr)$/;
    for (let p of await yt(e)) {
      if (!l.test(p)) continue;
      let m = Fe(e, p),
        _ = await kt(m).catch(() => null);
      if (_?.isFile() && _.mtimeMs < i) await je(m).catch(() => {});
    }
  } catch (i) {
    s(`[runner:orchestrator] debug-dir prune failed: ${d(i)}`);
  }
}
function ye(e) {
  for (let n = 0; n < e.length; n++) {
    let r = e.charCodeAt(n);
    if (r < 32 || (r >= 127 && r <= 159) || r === 8232 || r === 8233) return !0;
  }
  return !1;
}
async function l3a(e) {
  if ((ne(e.claims.jti, "spawn-hint jti"), e.claims.session_id))
    ne(e.claims.session_id, "spawn-hint session_id");
  if (e.claims.pool_id) ne(e.claims.pool_id, "spawn-hint environment_id");
  if (e.claims.account_id) ne(e.claims.account_id, "spawn-hint account_id");
  if (ye(e.claims.account_email)) throw Error("spawn-hint account_email: control character");
  for (let w of e.claims.repo_sources) {
    if (w.url && (!FRo(w.url) || ye(w.url))) throw Error("spawn-hint repo_sources: unsafe git URL");
    if (w.revision && !gA(w.revision)) throw Error("spawn-hint repo_sources: unsafe revision");
  }
  if (
    ye(e.claims.correlation_id) ||
    e.claims.correlation_id.startsWith("-") ||
    /\s/.test(e.claims.correlation_id)
  )
    throw Error("spawn-hint correlation_id: unsafe value");
  if (ye(e.claims.server_time)) throw Error("spawn-hint server_time: unsafe value");
  if (
    typeof e.claims.attempt !== "number" ||
    !Number.isInteger(e.claims.attempt) ||
    e.claims.attempt < 0
  )
    throw Error("spawn-hint attempt: unsafe value");
  let n = nUn(e.claims.client_platform);
  if (e.claims.client_platform && e.claims.client_platform !== oft && n === void 0) {
    let w = gho(e.claims.client_platform);
    e.onDebug(
      `[runner:orchestrator] spawn-hint client_platform rejected by the env-export gate (CLAUDE_RUNNER_CLIENT_PLATFORM left unset): "${w}" (len=${e.claims.client_platform.length})`,
    ),
      (e.claims = { ...e.claims, client_platform: w });
  }
  let r = ols(e.claims.spawn_reason);
  if (e.claims.spawn_reason && r === void 0) {
    let w = gho(e.claims.spawn_reason);
    e.onDebug(
      `[runner:orchestrator] spawn-hint spawn_reason rejected by the env-export gate (CLAUDE_RUNNER_SPAWN_REASON left unset): "${w}" (len=${e.claims.spawn_reason.length})`,
    ),
      (e.claims = { ...e.claims, spawn_reason: w });
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(e.jwt))
    throw Error("spawn-hint work_order_jwt: unsafe character (not base64url + dot)");
  let h = Date.now(),
    s = await At(`work-order-${e.claims.jti}`, e.jwt);
  e.onDebug(`[runner:orchestrator] spawn-runner jti=${e.claims.jti} workOrderFile=${s}`);
  let t = {
      ...process.env,
      SELF_HOSTED_RUNNER_POOL_SECRET: void 0,
      SELF_HOSTED_RUNNER_ENVIRONMENT_SECRET: void 0,
      CLAUDE_RUNNER_WORK_ORDER_FILE: s,
      CLAUDE_RUNNER_ORDER_ID: e.claims.jti,
      CLAUDE_RUNNER_SESSION_ID: drs("session", e.claims.session_id) ?? e.claims.session_id,
      ...oUn(e.claims.session_id),
      CLAUDE_RUNNER_ATTEMPT: String(e.claims.attempt),
      CLAUDE_RUNNER_SPAWN_REASON: r,
      CLAUDE_RUNNER_POOL_ID: e.claims.pool_id,
      CLAUDE_RUNNER_ACCOUNT_EMAIL: e.claims.account_email,
      CLAUDE_RUNNER_ACCOUNT_ID: e.claims.account_id,
      CLAUDE_RUNNER_ORDER_SERVER_TIME: e.claims.server_time,
      CLAUDE_RUNNER_PRIMARY_REPO_URL: e.claims.primary_repo_url,
      CLAUDE_RUNNER_PRIMARY_REPO_REVISION: e.claims.primary_repo_revision,
      CLAUDE_RUNNER_REPO_SOURCES: e.claims.repo_sources.length > 0 ? y(e.claims.repo_sources) : "",
      CLAUDE_RUNNER_CORRELATION_ID: e.claims.correlation_id,
      CLAUDE_RUNNER_CLIENT_PLATFORM: n,
      ...e.labels,
    },
    i = "",
    l,
    p = pgn(),
    m = !1,
    _ = null,
    S = !1;
  try {
    await new Promise((w) => {
      let R;
      try {
        (R = St(e.hookPath, [], {
          cwd: void 0,
          env: t,
          stdio: ["ignore", "pipe", "pipe"],
          detached: !0,
          windowsHide: !0,
        })),
          Pz(R.pid);
      } catch (x) {
        (S = !0), (i = `spawn-runner hook exec failed: ${d(x)}`), w();
        return;
      }
      let I = () => {},
        M,
        O,
        C,
        D,
        X = e.sigkillGraceMs ?? iUn,
        se = !1,
        Z = 65536;
      R.stdout?.setEncoding("utf8"), R.stderr?.setEncoding("utf8");
      let ee = "",
        oe = "",
        ie = !1,
        ce = 0,
        g = !1,
        k = !1,
        N = () => ie && ce > Ge,
        U = (x, B) => {
          let V = x.split(`
`),
            de = V.pop() ?? "";
          for (let v of V) {
            let j = (H) => ale(H).replace(/[\x00-\x08\x0b-\x1f\x7f]/g, ""),
              Y = j(v);
            if (ie) {
              if (
                ((ce += Buffer.byteLength(Y) + 1),
                e.onStatus(
                  N()
                    ? `[runner:orchestrator] spawn-runner jti=${e.claims.jti}: a process the hook left running has written more than ${Ge / 1024} KB since the hook exited; its further output is not logged.`
                    : `[runner:hook:spawn-runner:after-exit jti=${e.claims.jti}] ${Y}`,
                ),
                N())
              )
                return "";
              continue;
            }
            if ((e.onStatus(`[runner:hook:spawn-runner] ${Y}`), B)) {
              let H = p(v);
              if (v.length < Z && v.startsWith(kn)) {
                let J = v.replace(/\r$/, ""),
                  Q = H === v && ale(J) === J && !ye(J);
                if (((l = (Q && J.slice(kn.length).trim()) || void 0), !Q))
                  e.onStatus(
                    `[runner:orchestrator] spawn-runner jti=${e.claims.jti}: the user-message line above was not sent to the session's user, because it holds a control character (such as a color) or looks as if it holds a secret.`,
                  );
              }
              i = (
                i +
                j(H) +
                `
`
              ).slice(-Tt);
            }
          }
          return de;
        };
      R.stdout?.on("data", (x) => {
        if (N()) return;
        let B = x;
        if (g) {
          let V = B.indexOf(`
`);
          if (V < 0) return;
          (g = !1), (B = B.slice(V + 1));
        }
        if (((ee = U(ee + B, !1)), ee.length > Z)) ee = ee.slice(-Z);
      }),
        R.stderr?.on("data", (x) => {
          if (N()) return;
          let B = x;
          if (k) {
            let V = B.indexOf(`
`);
            if (V < 0) return;
            (k = !1), (B = B.slice(V + 1));
          }
          if (((oe = U(oe + B, !0)), oe.length > Z)) oe = oe.slice(-Z);
        });
      let K = (x) =>
        e.onDebug(
          `[runner:orchestrator] spawn-runner jti=${e.claims.jti} output read failed: ${d(x)}`,
        );
      R.stdout?.on("error", K), R.stderr?.on("error", K);
      let z = (x) => {
          if (ie) return;
          clearTimeout(le),
            clearTimeout(D),
            clearTimeout(M),
            clearTimeout(O),
            clearTimeout(C),
            e.signal?.removeEventListener("abort", I);
          for (let [V, de, v] of [
            ["stdout", R.stdout, ee],
            ["stderr", R.stderr, oe],
          ]) {
            if (!v) continue;
            if (x || de?.readableEnded) {
              U(
                v +
                  `
`,
                V === "stderr",
              );
              continue;
            }
            let j = v.length >= Z ? " or more" : "";
            if (
              (e.onStatus(
                `[runner:hook:spawn-runner] (The last ${v.length}${j} characters written to ${V} are not shown: they did not end in a newline, and a process still has ${V} open, so the line may be incomplete. End each message the hook writes with a newline.)`,
              ),
              V === "stdout")
            )
              g = !0;
            else k = !0;
          }
          (ee = ""), (oe = ""), (ie = !0);
          let B = R.exitCode !== null || R.signalCode !== null;
          if (!x && B)
            e.onStatus(
              `[runner:orchestrator] spawn-runner jti=${e.claims.jti} exited, but a process it started still has the hook's stdout or stderr open. Up to ${Ge / 1024} KB more of that output is logged as [runner:hook:spawn-runner:after-exit jti=${e.claims.jti}]. Send a runner's output to a file: once the orchestrator exits, writes there fail.`,
            );
          if (!x) {
            for (let V of [R.stdout, R.stderr])
              if (V && "unref" in V && typeof V.unref === "function") V.unref();
          }
          w();
        },
        ae = (x) => {
          let B = !se;
          if (
            ((se = !0),
            e.onStatus(
              B
                ? `${x}, sending SIGTERM to process tree`
                : `${x}; its process tree was already sent SIGTERM, so it is not sent another`,
            ),
            B && R.pid !== void 0)
          )
            mE(R.pid, "SIGTERM");
        },
        le = setTimeout(
          (x, B, V, de, v, j, Y) => {
            (m = !0),
              Y(`[runner:orchestrator] spawn-runner jti=${B} timed out after ${V}ms`),
              (M = setTimeout(
                (H, J, Q, fe, me) => {
                  if (H.pid !== void 0) mE(H.pid, "SIGKILL");
                  C = setTimeout(
                    (we, pe, Se, he, Rn) => {
                      if (we.exitCode === null && we.signalCode === null)
                        Se(
                          `[runner:orchestrator] spawn-runner jti=${pe} did not exit after SIGKILL within ${Rn}ms (likely D-state); abandoning child and resolving as timed out`,
                        );
                      he(!1);
                    },
                    me,
                    H,
                    J,
                    Q,
                    fe,
                    me,
                  );
                },
                j,
                x,
                B,
                de,
                v,
                j,
              ));
          },
          e.timeoutMs,
          R,
          e.claims.jti,
          e.timeoutMs,
          e.onStatus,
          z,
          X,
          ae,
        );
      if (
        ((I = () => {
          ae(`[runner:orchestrator] spawn-runner jti=${e.claims.jti} aborted by shutdown`),
            (O = setTimeout(
              (x) => {
                if (x !== void 0) mE(x, "SIGKILL");
              },
              X,
              R.pid,
            )),
            O.unref();
        }),
        e.signal?.addEventListener("abort", I, { once: !0 }),
        e.signal?.aborted)
      )
        I();
      R.on("error", (x) => {
        if (ie) return;
        clearTimeout(M),
          clearTimeout(O),
          (S = !0),
          (i = q(x)
            ? "spawn-runner hook missing (ENOENT)"
            : `spawn-runner hook exec failed: ${d(x)}`),
          z(!0);
      }),
        R.once("exit", (x, B) => {
          if (ie) return;
          if (((_ = x), se || B !== null)) return;
          clearTimeout(le),
            e.signal?.removeEventListener("abort", I),
            (D = setTimeout(
              (V) => {
                D = setTimeout((de) => de(!1), 0, V);
              },
              Mmi,
              z,
            ));
        }),
        R.once("close", (x) => {
          if (!ie) _ ??= x;
          z(!0);
        });
    });
  } finally {
    await je(s).catch((w) => e.onDebug(`[runner:orchestrator] failed to delete ${s}: ${d(w)}`));
  }
  if (m && !i) i = `spawn-runner hook timed out after ${e.timeoutMs}ms`;
  if (e.debugDir) await Pt(e.debugDir, e.claims, e.jwt, i, e.onDebug);
  return {
    ok: _ === 0 && !m && !S,
    exitCode: _,
    timedOut: m,
    execError: S,
    stderrTail: i,
    userMessage: l,
    durationMs: Date.now() - h,
  };
}
export {
  yor,
  Emi,
  Tmi,
  szt,
  Ami,
  Cmi,
  _or,
  izt,
  Sor,
  Xas,
  Q5a,
  wor,
  KH,
  Rmi,
  Z5a,
  azt,
  Vfe,
  e3a,
  Jas,
  tUn,
  bor,
  kor,
  oft,
  xmi,
  nUn,
  gho,
  t3a,
  n3a,
  Pmi,
  QTe,
  o3a,
  r3a,
  vor,
  ale,
  Qas,
  Zas,
  Eor,
  oUn,
  lzt,
  yho,
  rUn,
  els,
  sId,
  s3a,
  iId,
  aId,
  lId,
  tls,
  mRt,
  Tor,
  sUn,
  Aor,
  Omi,
  nls,
  Imi,
  ols,
  i3a,
  a3a,
  iUn,
  Mmi,
  l3a,
};
