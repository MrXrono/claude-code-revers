// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { w, p } from "/$bunfs/root/chunk-8q86f8bc.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { c, m, a, ps } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { gt, i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { zv, qh, Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { VOa, tlo } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Hv } from "/$bunfs/root/chunk-we8hdwty.js";
import { gjt } from "/$bunfs/root/chunk-f0jcnb9t.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { QJs, Sve, nio, zj, Kj, nvt } from "/$bunfs/root/chunk-wmezjsmf.js";
import { GQ, evt, tvt } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { hh } from "/$bunfs/root/chunk-nygg6d2r.js";
import { B9e, Hso } from "/$bunfs/root/chunk-4ev3dmtb.js";
import { Lt } from "/$bunfs/root/chunk-km97xqf9.js";
import { vNt } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { qtl } from "/$bunfs/root/chunk-xeeqm9j6.js";
import { rOe } from "/$bunfs/root/chunk-fz70pk35.js";
import { qi, E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
class HU extends Error {
  status;
  errorType;
  suppressible;
  constructor(e, r, f, R = !1) {
    super(e);
    (this.name = "BridgeFatalError"),
      (this.status = r),
      (this.errorType = f),
      (this.suppressible = R);
  }
}
class Dcr extends HU {
  hint;
  constructor(e, r) {
    super(`${e}: ${r}`, 403, "untrusted_device");
    this.hint = r;
  }
}
async function I(e, r, f, R, v, b, A) {
  let T = GQ(R.data);
  if (T === void 0) return R;
  let S = !1;
  if (evt(T)) {
    f(`[bridge:api] ${A}: 403 untrusted_device, enrolling this computer and retrying`);
    let k = await e.recover(v);
    if (k) {
      let P = await b(r(), k),
        n = P.status === 403 ? GQ(P.data) : void 0;
      if (n === void 0) return P;
      (T = n), (S = !0), f(`[bridge:api] ${A}: retry after enrollment also got untrusted_device`);
    }
  }
  throw new Dcr(A, e.hint(T, { justEnrolled: S }));
}
function qvi(e) {
  function r(n) {
    e.onDebug?.(n);
  }
  let f = 0,
    R = 100;
  async function v(n, s) {
    let g = {
        Authorization: `Bearer ${n}`,
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
        "anthropic-beta": VOa.header,
        "x-environment-runner-version": e.runnerVersion,
        "User-Agent": qi(),
      },
      o = s ?? (await e.getTrustedDeviceToken?.());
    if (o) g["X-Trusted-Device-Token"] = o;
    return g;
  }
  function b() {
    let n = e.getAccessToken();
    if (!n) throw Error(B9e);
    return n;
  }
  async function A(n, s, g) {
    let o = g === "enroll_and_retry" ? e.untrustedDevice : void 0,
      u = o ? await e.getTrustedDeviceToken?.() : void 0,
      _ = b(),
      y = await n(_, u);
    if (y.status === 403 && o) return I(o, b, r, y, u, n, s);
    if (y.status !== 401) return y;
    if (!e.onAuth401) return (r(`[bridge:api] ${s}: 401 received, no refresh handler`), y);
    if ((r(`[bridge:api] ${s}: 401 received, attempting token refresh`), await e.onAuth401(_))) {
      r(`[bridge:api] ${s}: Token refreshed, retrying request`);
      let E = b(),
        D = await n(E, u);
      if (D.status === 403 && o) return I(o, b, r, D, u, n, s);
      if (D.status !== 401) return D;
      r(`[bridge:api] ${s}: Retry after refresh also got 401`);
    } else r(`[bridge:api] ${s}: Token refresh failed`);
    return y;
  }
  let T = {
    async registerBridgeEnvironment(n, s) {
      return ps(
        "bridge_environment_register",
        async () => {
          r(`[bridge:api] POST /v1/environments/bridge bridgeId=${n.bridgeId}`);
          let g,
            o = n.getToolHostAdvert?.() ?? { kind: "withdraw" };
          switch (o.kind) {
            case "advertise":
              g = {
                tool_host: "2",
                tool_host_cc_version: o.advert.cliVersion,
                tool_host_platform: o.advert.platform,
              };
              break;
            case "withdraw":
              if (n.reuseEnvironmentId)
                g = {
                  tool_host: "",
                  tool_host_cc_version: "",
                  tool_host_platform: "",
                  tool_host_blocker: "",
                };
              break;
            case "unknown":
              break;
          }
          let u,
            _ = n.getDirectoryBrowseAdvert ? n.getDirectoryBrowseAdvert() : !1;
          if (_ === !0) u = { dir_browse: "1" };
          else if (_ === !1 && n.reuseEnvironmentId) u = { dir_browse: "" };
          let y = await Promise.resolve()
              .then(() => n.getDeviceUuid?.())
              .catch(() => {
                return;
              }),
            h = {
              machine_name: n.machineName,
              ...(n.machineId != null && { machine_id: n.machineId }),
              directory: n.dir,
              branch: n.branch,
              git_repo_url: gjt(n.gitRepoUrl),
              max_sessions: n.maxSessions,
              metadata: {
                worker_type: n.workerType,
                ...(n.machineId != null && { machine_id: n.machineId }),
                ...(y !== void 0 && { device_uuid: y }),
                ...g,
                ...u,
              },
              ...(n.hostProfile && { host: n.hostProfile }),
              ...(n.reuseEnvironmentId && { environment_id: n.reuseEnvironmentId }),
            },
            E = await A(
              async (D, B) =>
                fb.post(`${e.baseUrl}/v1/environments/bridge`, h, {
                  headers: await v(D, B),
                  timeout: 15000,
                  signal: s,
                  validateStatus: (q) => q < 500,
                }),
              "Registration",
              "enroll_and_retry",
            );
          if (E.status === 409 && nvt(E.data) === Hso)
            throw new HU(
              Kj(E.data) ??
                "This folder is already served by another Claude Code on this device. Stop it first.",
              409,
              Hso,
            );
          return (
            x(E.status, E.data, "Registration", E.headers),
            r(
              `[bridge:api] POST /v1/environments/bridge -> ${E.status} environment_id=${E.data.environment_id}`,
            ),
            r(
              `[bridge:api] >>> ${QJs({ ...h, ...(h.host && { host: { tools: h.host.tools.length, mcp: h.host.mcp_servers?.length ?? 0 } }) })}`,
            ),
            r(`[bridge:api] <<< ${QJs(E.data)}`),
            E.data
          );
        },
        C,
      );
    },
    async pollForWork(n, s, g, o, u) {
      zv(n, "environmentId");
      let _ = f;
      f = 0;
      let y = {};
      if (o !== void 0) y.reclaim_older_than_ms = o;
      if (u !== void 0) y.poll_interval_ms = u;
      let h = await fb.get(`${e.baseUrl}/v1/environments/${n}/work/poll`, {
        headers: await v(s),
        params: Object.keys(y).length > 0 ? y : void 0,
        timeout: 1e4,
        signal: g,
        validateStatus: (D) => D < 500,
      });
      if ((x(h.status, h.data, "Poll", h.headers), !h.data)) {
        if (((f = _ + 1), f === 1 || f % R === 0))
          r(
            `[bridge:api] GET .../work/poll -> ${h.status} (no work, ${f} consecutive empty polls)`,
          );
        return null;
      }
      let E = h.data.data?.mode;
      if (E != null) {
        let { id: D, data: B } = h.data;
        return (
          r(
            `[bridge:api] GET .../work/poll -> ${h.status} workId=${Sve(D)} type=${nio(B.type)} mode=${nio(E)} sessionId=${Sve(B.id)}`,
          ),
          h.data
        );
      }
      return (
        r(
          `[bridge:api] GET .../work/poll -> ${h.status} workId=${h.data.id} type=${h.data.data?.type}${h.data.data?.id ? ` sessionId=${h.data.data.id}` : ""}`,
        ),
        r(`[bridge:api] <<< ${QJs(h.data)}`),
        h.data
      );
    },
    async acknowledgeWork(n, s, g, o = s) {
      zv(n, "environmentId"), zv(s, "workId"), r(`[bridge:api] POST .../work/${o}/ack`);
      let u = await fb.post(
        `${e.baseUrl}/v1/environments/${n}/work/${s}/ack`,
        {},
        { headers: await v(g), timeout: 1e4, validateStatus: (_) => _ < 500 },
      );
      x(u.status, u.data, "Acknowledge", u.headers),
        r(`[bridge:api] POST .../work/${o}/ack -> ${u.status}`);
    },
    async stopWork(n, s, g, o, u = s) {
      zv(n, "environmentId"), zv(s, "workId"), r(`[bridge:api] POST .../work/${u}/stop force=${o}`);
      let _ = await fb.post(
        `${e.baseUrl}/v1/environments/${n}/work/${s}/stop`,
        { force: o },
        { headers: await v(g), timeout: 1e4, validateStatus: (y) => y < 500 },
      );
      x(_.status, _.data, "StopWork"), r(`[bridge:api] POST .../work/${u}/stop -> ${_.status}`);
    },
    async deregisterEnvironment(n) {
      zv(n, "environmentId"), r(`[bridge:api] DELETE /v1/environments/bridge/${n}`);
      let s = await A(
        async (g, o) =>
          fb.delete(`${e.baseUrl}/v1/environments/bridge/${n}`, {
            headers: await v(g, o),
            timeout: 1e4,
            validateStatus: (u) => u < 500,
          }),
        "Deregister",
        "pass_through",
      );
      x(s.status, s.data, "Deregister"),
        r(`[bridge:api] DELETE /v1/environments/bridge/${n} -> ${s.status}`);
    },
    async markEnvironmentOffline(n, s) {
      zv(n, "environmentId");
      let g = `/v1/environments/bridge/${n}/offline`;
      r(`[bridge:api] POST ${g}`);
      let o = await fb.post(`${e.baseUrl}${g}`, void 0, {
        headers: await v(s),
        timeout: 5000,
        validateStatus: (u) => u < 500,
      });
      x(o.status, o.data, "MarkOffline"), r(`[bridge:api] POST ${g} -> ${o.status}`);
    },
    async archiveSession(n) {
      zv(n, "sessionId");
      let s = `/v1/code/sessions/${Xu(n)}/archive`,
        g = e.useCcrV2SessionCrud?.() ? [s] : [`/v1/sessions/${qh(n)}/archive`, s];
      for (let o of g) {
        r(`[bridge:api] POST ${o}`);
        let u = await A(
          async (_, y) =>
            fb.post(
              `${e.baseUrl}${o}`,
              {},
              { headers: await v(_, y), timeout: 1e4, validateStatus: (h) => h < 500 },
            ),
          "ArchiveSession",
          "pass_through",
        );
        if (o !== s && rOe(u)) continue;
        if (u.status === 409) {
          r(`[bridge:api] POST ${o} -> 409 (already archived)`);
          return;
        }
        x(u.status, u.data, "ArchiveSession"), r(`[bridge:api] POST ${o} -> ${u.status}`);
        return;
      }
    },
    async reconnectSession(n, s, g) {
      return ps(
        "bridge_session_reconnect",
        async () => {
          zv(n, "environmentId"),
            zv(s, "sessionId"),
            r(`[bridge:api] POST /v1/environments/${n}/bridge/reconnect session_id=${s}`);
          let o = await A(
            async (u, _) =>
              fb.post(
                `${e.baseUrl}/v1/environments/${n}/bridge/reconnect`,
                { session_id: s },
                { headers: await v(u, _), timeout: 1e4, signal: g, validateStatus: (y) => y < 500 },
              ),
            "ReconnectSession",
            "enroll_and_retry",
          );
          x(o.status, o.data, "ReconnectSession"),
            r(`[bridge:api] POST .../bridge/reconnect -> ${o.status}`);
        },
        C,
      );
    },
    async heartbeatWork(n, s, g) {
      zv(n, "environmentId"), zv(s, "workId"), r(`[bridge:api] POST .../work/${s}/heartbeat`);
      let o = await fb.post(
        `${e.baseUrl}/v1/environments/${n}/work/${s}/heartbeat`,
        {},
        { headers: await v(g), timeout: 1e4, validateStatus: (u) => u < 500 },
      );
      return (
        x(o.status, o.data, "Heartbeat"),
        r(
          `[bridge:api] POST .../work/${s}/heartbeat -> ${o.status} lease_extended=${o.data.lease_extended} state=${o.data.state}`,
        ),
        o.data
      );
    },
  };
  function S(n) {
    return n instanceof Error && "status" in n && typeof n.status === "number"
      ? `http_${n.status}`
      : C(n);
  }
  T.refuseToolHost = async (n, s, g, o) => {
    let u = `[bridge:api] POST /v1/code/sessions/${Sve(n)}/tool_hosts/refuse workId=${Sve(s)} code=${g}`;
    try {
      if (ve() !== "firstParty" || gt() || !Hv("allow_remote_control")) {
        r(`${u} not sent`);
        return;
      }
      await ps(
        "bridge_tool_host_refuse",
        async () => {
          zv(n, "sessionId"), r(u);
          let _ = await fb.post(
            `${e.baseUrl}/v1/code/sessions/${Xu(n)}/tool_hosts/refuse`,
            { work_id: s, code: g },
            {
              headers: {
                ...(await v(b())),
                "anthropic-beta": tlo.header,
                "anthropic-client-feature": "ccr",
              },
              timeout: 5000,
              signal: o,
              maxRedirects: 0,
              validateStatus: (y) => y < 500,
            },
          );
          x(_.status, _.data, "RefuseToolHost"), r(`${u} -> ${_.status}`);
        },
        S,
      );
    } catch (_) {
      r(`${u} failed (${S(_)}); not retried`);
    }
  };
  async function k(n) {
    let { "anthropic-beta": s, ...g } = await v(n);
    return { ...g, "anthropic-client-platform": E_(), "anthropic-client-version": e.runnerVersion };
  }
  T.sessionsWatch = {
    async mintResumeToken(n, s) {
      let {
        status: g,
        data: o,
        headers: u,
      } = await fb.get(`${e.baseUrl}/v1/code/sessions?limit=1`, {
        headers: await k(n),
        timeout: 1e4,
        signal: s,
        maxRedirects: 0,
        validateStatus: () => !0,
      });
      r(`[bridge:api] GET /v1/code/sessions?limit=1 -> ${g}`);
      let _ = o !== null && typeof o === "object" && "resume_token" in o ? o.resume_token : void 0;
      return {
        status: g,
        retryAfterMs: hh(u["retry-after"]),
        ...(typeof _ === "string" && { resumeToken: _ }),
      };
    },
    async open(n, s, g) {
      let {
        status: o,
        data: u,
        headers: _,
      } = await fb.get(
        `${e.baseUrl}/v1/code/sessions/watch?include_trigger_sessions=true&exclude_tags=-&notices=host_requests`,
        {
          headers: { ...(await k(n)), Accept: "text/event-stream", "Last-Event-ID": s },
          responseType: "stream",
          timeout: 0,
          signal: g,
          maxRedirects: 0,
          validateStatus: () => !0,
        },
      );
      r(`[bridge:api] GET /v1/code/sessions/watch -> ${o}`);
      let y = _["content-type"];
      if (o === 200 && typeof y === "string" && y.includes("text/event-stream")) {
        let h = _["x-ccr-notices"];
        return {
          status: o,
          body: u,
          hostRequestsNotices:
            typeof h === "string" && h.split(",").some((E) => E.trim() === "host_requests"),
        };
      }
      return (u.destroy(), { status: o, retryAfterMs: hh(_["retry-after"]) });
    },
  };
  async function P(n, s) {
    return { ...(await v(n, s)), "anthropic-beta": tlo.header, "anthropic-client-feature": "ccr" };
  }
  return (
    (T.hostRequests = {
      async poll(n, s, g) {
        zv(n, "environmentId");
        let o = `/v1/code/environments/${n}/host_requests`,
          u = await A(
            async (E, D) =>
              fb.get(`${e.baseUrl}${o}`, {
                headers: await P(E, D),
                params: { wait_ms: s },
                timeout: s + 1e4,
                signal: g,
                maxRedirects: 0,
                validateStatus: (B) => B < 500,
              }),
            "PollHostRequests",
            "enroll_and_retry",
          );
        if (u.status >= 400)
          r(`[bridge:api] GET .../host_requests?wait_ms=${s} -> ${u.status} ${H(u.data)}`);
        x(u.status, u.data, "PollHostRequests", u.headers);
        let _ = u.data,
          y = _ !== null && typeof _ === "object" && "requests" in _ ? _.requests : void 0,
          h = Array.isArray(y) ? y.filter((E) => E !== null && typeof E === "object") : [];
        return (
          r(`[bridge:api] GET .../host_requests?wait_ms=${s} -> ${u.status} requests=${h.length}`),
          h
        );
      },
      async answer(n, s, g, o) {
        zv(n, "environmentId"), zv(s, "requestId");
        let u = `[bridge:api] POST .../host_requests/${Sve(s)}/result ${"refusal" in g ? `refusal=${g.refusal}` : `entries=${g.entries.length}`}`,
          _ = await A(
            async (E, D) =>
              fb.post(`${e.baseUrl}/v1/code/environments/${n}/host_requests/${s}/result`, g, {
                headers: await P(E, D),
                timeout: 1e4,
                signal: o,
                maxRedirects: 0,
                validateStatus: (B) => B < 500,
              }),
            "AnswerHostRequest",
            "enroll_and_retry",
          );
        if (_.status >= 400) r(`${u} -> ${_.status} ${H(_.data)}`);
        x(_.status, _.data, "AnswerHostRequest", _.headers);
        let y = _.data,
          h = y !== null && typeof y === "object" && "delivered" in y && y.delivered === !0;
        return (r(`${u} -> ${_.status} delivered=${h}`), h);
      },
    }),
    T
  );
}
function x(e, r, f, R) {
  if (e === 200 || e === 204) return;
  let v = Kj(r),
    b = N(r);
  switch (e) {
    case 401:
      throw new HU(`${f}: Authentication failed (401)${v ? `: ${v}` : ""}. ${B9e}`, 401, b);
    case 403:
      if (RKt(b)) throw new HU("Remote Control session expired.", 403, b);
      throw new HU(
        `${f}: Access denied (403)${v ? `: ${v}` : ""}. Check your organization permissions.`,
        403,
        b,
        zj(r)?.includes("external_poll_sessions"),
      );
    case 404:
      throw new HU(
        v ?? `${f}: Not found (404). Remote Control may not be available for this organization.`,
        404,
        b,
      );
    case 410:
      throw new HU(v ?? "Remote Control session expired.", 410, b ?? "environment_expired");
    case 429: {
      let A = hh(R?.["retry-after"]);
      throw Object.assign(
        Error(`${f}: Rate limited (429). Polling too frequently.`),
        A !== void 0 ? { status: e, retryAfterMs: A } : { status: e },
      );
    }
    default:
      throw Object.assign(Error(`${f}: Failed with status ${e}${v ? `: ${v}` : ""}`), {
        status: e,
      });
  }
}
function RKt(e) {
  if (!e) return !1;
  return e.includes("expired") || e.includes("lifetime");
}
function Yvi(e) {
  return e.suppressible;
}
function C(e) {
  if (e instanceof HU) return e.status === 401 ? "auth_failed" : "http_error";
  if (e instanceof Error) {
    if (e.message === B9e) return "no_token";
    if ("status" in e && typeof e.status === "number") return "http_error";
  }
  return "request_failed";
}
function H(e) {
  let r = tvt(e)?.resource;
  if (r) return `resource=${r}`;
  let f = N(e);
  return f === void 0 ? "type=<none>" : `type=${nio(f)}`;
}
function N(e) {
  if (e && typeof e === "object") {
    if (
      "error" in e &&
      e.error &&
      typeof e.error === "object" &&
      "type" in e.error &&
      typeof e.error.type === "string"
    )
      return e.error.type;
  }
  return;
}
function cfn(e) {
  return typeof e === "object" && e !== null && "status" in e && typeof e.status === "number"
    ? e.status
    : void 0;
}
function Vjn(e) {
  let r = cfn(e);
  if (r !== void 0) return `status ${r}`;
  return e instanceof Error ? e.name : "unknown";
}
function Xqe(e, r, f) {
  (async () => {
    try {
      await f();
    } catch (R) {
      t(`${e} ${r} failed (${Vjn(R)})`);
    }
  })();
}
var Lcr = 3,
  Wtl = 20,
  V = 60000,
  U = 3600000,
  F = 900000,
  W = 86400000,
  G = 0.25,
  L = 3600000;
function Xms(e, r = Date.now(), f = Math.random) {
  if (typeof e !== "number" || !Number.isFinite(e) || e * 1000 < L) return;
  let R = e * 1000,
    b = Math.min(Math.max(R / 10, F), W) * (1 + G * f());
  return r + R - b;
}
var Gtl = 300000,
  ztl = 3600000,
  Ktl = 3,
  Hcr = 5;
async function Xvi(e, r, { retryWithoutId: f }) {
  try {
    return await e(r);
  } catch (R) {
    if (
      !f ||
      !vNt() ||
      r === void 0 ||
      !(R instanceof HU) ||
      !(R.status === 404 || R.status === 410 || RKt(R.errorType))
    )
      throw R;
    return (
      t(
        `[bridge:init] Registration under ${r} answered ${R.status}; registering with no environment id`,
        { level: "warn" },
      ),
      e(void 0)
    );
  }
}
function Jvi(e, r) {
  let f = Math.round(r);
  if (e) c("bridge_environment_reuse", { age_ms: f });
  else a("bridge_environment_reuse", "declined", { age_ms: f });
}
async function Jms({
  api: e,
  config: r,
  environmentId: f,
  activeSessions: R,
  attempt: v,
  trigger: b,
  signal: A,
}) {
  if (O(b))
    t(
      `[bridge:poll] What this environment advertises changed (${b}); re-registering environment ${f} (attempt ${v})`,
    );
  else if (b === "proactive")
    t(
      `[bridge:poll] Environment secret expires soon; re-registering environment ${f} to renew it (attempt ${v})`,
      { level: "info" },
    );
  else
    t(
      `[bridge:poll] Poll returned ${b === "poll_401" ? 401 : 404}; re-registering environment ${f} (attempt ${v}/${Lcr})`,
      { level: "warn" },
    );
  let T, S, k;
  try {
    let { hostProfile: s, ...g } = r,
      o = await qtl(s);
    r.hostProfile = o;
    let u = r.getToolHostAdvert?.();
    S = u;
    let _ = r.getDirectoryBrowseAdvert?.();
    (k = _),
      (T = await e.registerBridgeEnvironment(
        {
          ...g,
          ...(o && { hostProfile: o }),
          ...(u && { getToolHostAdvert: () => u }),
          ...(r.getDirectoryBrowseAdvert && { getDirectoryBrowseAdvert: () => _ }),
          reuseEnvironmentId: f,
        },
        A,
      ));
  } catch (s) {
    let g = s instanceof Error && s.message === B9e ? 401 : j(s),
      o = g !== void 0;
    if (
      (t(
        `[bridge:poll] Re-registration of ${f} ${o ? "rejected" : "failed transiently"}: ${d(s)}`,
        { level: o ? "error" : "warn" },
      ),
      !o && S !== void 0 && S.kind !== "unknown" && !M(S, r.registeredToolHostAdvert))
    )
      r.registeredToolHostAdvert = "unconfirmed";
    if (
      !o &&
      k !== void 0 &&
      k !== r.registeredDirectoryBrowseAdvert &&
      (k || r.registeredDirectoryBrowseAdvert !== void 0)
    )
      r.registeredDirectoryBrowseAdvert = "unconfirmed";
    if (A.aborted) return { outcome: "transient" };
    if (
      (l("tengu_bridge_env_reregister", {
        attempt: v,
        outcome: o ? w("register_rejected") : w("register_transient"),
        trigger: p(b),
      }),
      g !== void 0)
    ) {
      if (O(b)) a("bridge_env_reregister", "advert_register_rejected");
      else if (b === "proactive") a("bridge_env_reregister", "proactive_register_rejected");
      else m("bridge_env_reregister", "register_rejected");
      return { outcome: "fatal", reason: "register_rejected", status: g, message: d(s) };
    }
    return { outcome: "transient", retryAfterMs: Nwo(s) };
  }
  if (T.environment_id !== f) {
    if (
      (t(`[bridge:poll] Re-registration returned ${T.environment_id}, not ${f}; not adopting it`, {
        level: "warn",
      }),
      l("tengu_bridge_env_reregister", { attempt: v, outcome: w("replaced"), trigger: p(b) }),
      O(b))
    )
      a("bridge_env_reregister", "advert_replaced");
    else if (b === "proactive") a("bridge_env_reregister", "proactive_replaced");
    else m("bridge_env_reregister", "replaced");
    return (
      await e
        .deregisterEnvironment(T.environment_id)
        .catch((s) =>
          t(`[bridge:poll] Failed to delete replacement environment ${T.environment_id}: ${d(s)}`, {
            level: "warn",
          }),
        ),
      { outcome: "fatal", reason: "replaced" }
    );
  }
  Qms(r, S, !0), Zms(r, k, !0);
  let P = [...R.keys()];
  if (
    (l("tengu_bridge_env_reregister", {
      attempt: v,
      outcome: w("reregistered"),
      active_sessions: P.length,
      trigger: p(b),
    }),
    J("info", "bridge_env_reregistered", { attempt: v, active_sessions: P.length, trigger: b }),
    b === "proactive")
  )
    return (
      t(`[bridge:poll] Environment ${f} re-registered in place; secret renewed`, { level: "info" }),
      {
        outcome: "reregistered",
        environmentSecret: T.environment_secret,
        ...(T.environment_secret_expires_in !== void 0 && {
          environmentSecretExpiresIn: T.environment_secret_expires_in,
        }),
        pendingRequeues: [],
      }
    );
  t(`[bridge:poll] Environment ${f} re-registered in place; re-queuing ${P.length} session(s)`, {
    level: "info",
  });
  let n = [];
  for (let s of P) {
    if (A.aborted) break;
    if (!R.has(s)) continue;
    if ((await Ncr(e, f, s, A)) !== "done") n.push(s);
  }
  return {
    outcome: "reregistered",
    environmentSecret: T.environment_secret,
    ...(T.environment_secret_expires_in !== void 0 && {
      environmentSecretExpiresIn: T.environment_secret_expires_in,
    }),
    pendingRequeues: n,
  };
}
async function Vtl({
  api: e,
  config: r,
  environmentId: f,
  activeSessions: R,
  pacing: v,
  signal: b,
}) {
  let A,
    T = "tool_host_advert_changed";
  try {
    let k = r.getToolHostAdvert?.(),
      P = k !== void 0 && k.kind !== "unknown" && !M(k, r.registeredToolHostAdvert),
      n = r.getDirectoryBrowseAdvert?.(),
      s =
        n !== void 0 &&
        n !== r.registeredDirectoryBrowseAdvert &&
        (n || r.registeredDirectoryBrowseAdvert !== void 0);
    if (!P && !s) {
      v.failures = 0;
      return;
    }
    let g = v.notBefore - Date.now();
    if (g > 0 && g <= U) return;
    (T = P ? "tool_host_advert_changed" : "dir_browse_advert_changed"),
      (A = await Jms({
        api: e,
        config: r,
        environmentId: f,
        activeSessions: R,
        attempt: v.failures + 1,
        trigger: T,
        signal: b,
      }));
  } catch (k) {
    if (!b.aborted) i(k);
  }
  let S = A?.outcome === "reregistered" ? A : void 0;
  return (
    (v.failures = S ? 0 : v.failures + 1),
    (v.notBefore = Date.now() + Math.min(V * 2 ** v.failures, U)),
    S ? { registration: S, trigger: T } : void 0
  );
}
function Qms(e, r, f) {
  if (r === void 0 || (r.kind === "unknown" && f)) return;
  let R = e.registeredToolHostAdvert,
    v = r.kind === "advertise" ? { kind: "advertise", advert: r.advert } : { kind: "withdraw" };
  if (((e.registeredToolHostAdvert = v), !M(v, R ?? { kind: "withdraw" })))
    l("tengu_bridge_tool_host_advert", { advertised: v.kind === "advertise" });
}
function Zms(e, r, f) {
  if (r !== void 0) e.registeredDirectoryBrowseAdvert = r;
  else if (!e.getDirectoryBrowseAdvert) return;
  else if (!f) e.registeredDirectoryBrowseAdvert = !1;
  else if (e.registeredDirectoryBrowseAdvert === void 0)
    e.registeredDirectoryBrowseAdvert = "unconfirmed";
}
function O(e) {
  return e === "tool_host_advert_changed" || e === "dir_browse_advert_changed";
}
async function Ncr(e, r, f, R) {
  try {
    return (await e.reconnectSession(r, f, R), "done");
  } catch (v) {
    let b = qjn(v);
    if (
      (t(
        `[bridge:poll] reconnectSession(${f}) after re-registration ${b ? "rejected" : "failed transiently"}: ${d(v)}`,
        { level: "warn" },
      ),
      b)
    )
      return "done";
    return R.aborted ? "aborted" : "retry";
  }
}
function M(e, r) {
  if (r === void 0 || r === "unconfirmed") return !1;
  return e.kind === "advertise" && r.kind === "advertise"
    ? Lt(e.advert, r.advert)
    : e.kind === r.kind;
}
function Nwo(e) {
  return e && typeof e === "object" && "retryAfterMs" in e && typeof e.retryAfterMs === "number"
    ? e.retryAfterMs
    : void 0;
}
function qjn(e) {
  return j(e) !== void 0;
}
function j(e) {
  if (e instanceof HU) return e.status;
  if (
    e &&
    typeof e === "object" &&
    "status" in e &&
    typeof e.status === "number" &&
    e.status >= 400 &&
    e.status < 500 &&
    e.status !== 408 &&
    e.status !== 429
  )
    return e.status;
  return;
}
export {
  HU,
  Dcr,
  qvi,
  RKt,
  Yvi,
  cfn,
  Vjn,
  Xqe,
  Lcr,
  Wtl,
  Xms,
  Gtl,
  ztl,
  Ktl,
  Hcr,
  Xvi,
  Jvi,
  Jms,
  Vtl,
  Qms,
  Zms,
  Ncr,
  Nwo,
  qjn,
};
