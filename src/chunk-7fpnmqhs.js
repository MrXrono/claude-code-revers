// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t, y } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { zv, Zer, qh, Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { Xt } from "/$bunfs/root/chunk-2f28sjd2.js";
import { zj, Kj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { rOe } from "/$bunfs/root/chunk-fz70pk35.js";
import { Xve, qB, Jve } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { qi, E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var D = "2023-06-01";
function tio(e) {
  return {
    Authorization: `Bearer ${e}`,
    "Content-Type": "application/json",
    "anthropic-version": D,
    "anthropic-client-platform": E_(),
    "User-Agent": qi(),
  };
}
function qIn(e) {
  return e !== null && typeof e === "object" && "terminal" in e && e.terminal === !0;
}
function N(e) {
  if (
    e === null ||
    typeof e !== "object" ||
    !("error" in e) ||
    e.error === null ||
    typeof e.error !== "object"
  )
    return !1;
  let r = e.error,
    n = "type" in r ? r.type : void 0,
    f = "resource_type" in r ? r.resource_type : void 0,
    a = "reason" in r ? r.reason : void 0;
  return (
    (n === "not_found_error" && f === "session_grouping") ||
    a === "public_grouping_hosted_only" ||
    a === "feature_disabled"
  );
}
function U(e) {
  if (e === 401) return "oauth_rejected";
  if (e === 408 || e === 429 || e >= 500) return "transient";
  return "rejected";
}
async function m5o(e, r, n, f, a, u, i, m, _, c, o) {
  let h = `${e}/v1/code/sessions`,
    l = { cwd: i ?? fe(), ...(m && { model: m }) };
  if (u && "gitRepoUrl" in u) {
    let { buildGitSessionContext: g } = await import("/$bunfs/root/chunk-90qev2nb.js"),
      { sources: b, outcomes: v, report: C } = await g(u.gitRepoUrl, u.branch, u.defaultBranch);
    if (C.branchDropped && C.warnMessage) {
      let E = `${C.branchDropped}:${u.gitRepoUrl}:${u.branch}`;
      if (!c || c.lastKey !== E) {
        if (c) c.lastKey = E;
        t(`[code-session] ${C.warnMessage}`);
      }
    } else if (c) c.lastKey = null;
    if (b.length > 0 || v.length > 0)
      (l.sources = b), (l.outcomes = v), (l.reuse_outcome_branches = !0);
  }
  let s;
  try {
    s = await fb.post(
      h,
      {
        title: n,
        bridge: {},
        ...(a?.length && { tags: a }),
        ...(_ && { session_grouping_id: _ }),
        config: l,
      },
      { headers: tio(r), timeout: f, validateStatus: (g) => g < 500 },
    );
  } catch (g) {
    return (t(`[code-session] Session create request failed: ${d(g)}`), null);
  }
  if (s.status !== 200 && s.status !== 201) {
    let g = zj(s.data);
    t(`[code-session] Session create failed ${s.status}${g ? `: ${g}` : ""}`);
    let b = Kj(s.data);
    if (s.status === 401) {
      if (qB(s.config)) return null;
      o?.();
    }
    if (s.status >= 400 && s.status < 500 && N(s.data))
      return { terminal: !0, reason: "grouping_rejected", status: s.status, detail: b };
    switch (U(s.status)) {
      case "oauth_rejected":
        return { terminal: !1, reason: "oauth_rejected" };
      case "transient":
        return null;
      case "rejected":
        return { terminal: !0, reason: "request_rejected", status: s.status, detail: b };
    }
  }
  let p = s.data;
  if (
    !p ||
    typeof p !== "object" ||
    !("session" in p) ||
    !p.session ||
    typeof p.session !== "object" ||
    !("id" in p.session) ||
    typeof p.session.id !== "string" ||
    !p.session.id.startsWith("cse_") ||
    !Zer(p.session.id)
  )
    return (
      t(`[code-session] No usable session.id (cse_*) in response: ${y(p).slice(0, 200)}`),
      { terminal: !0, reason: "malformed_response", status: s.status, detail: void 0 }
    );
  return p.session.id;
}
function oOe(e) {
  return e !== null && "terminal" in e && e.terminal === !0;
}
function WQ(e) {
  return typeof e === "object" && e !== null && "terminal" in e && e.terminal === !1;
}
function Xce(e) {
  let r = w(e);
  if (r !== void 0 && "resource" in r) {
    let n = r.resource;
    if (n === "untrusted_device" || n === "session_stale_relogin") return n;
  }
  return;
}
function Xqd(e) {
  let r = w(e);
  return r !== void 0 &&
    "resource" in r &&
    r.resource === "untrusted_device" &&
    "sub_reason" in r &&
    r.sub_reason === "bound_unattested"
    ? "bound_unattested"
    : void 0;
}
function GQ(e) {
  if (Xce(e) === "untrusted_device") {
    let r = w(e),
      n = r !== void 0 && "sub_reason" in r ? r.sub_reason : void 0;
    if (n === void 0 || n === null || n === "") return { kind: "token_refused" };
    if (typeof n !== "string")
      return { kind: "unrecognized", subReason: `(${typeof n}, not a string)` };
    switch (n) {
      case "bound_unattested":
        return { kind: "token_refused" };
      case "served_call_unsigned":
        return { kind: "signature_wanted", subReason: n };
      default:
        if (Jve(n)) return { kind: "unrecognized", subReason: n };
        return (
          t(
            `[code-session] a 403's sub_reason is too long or not snake_case, so a placeholder is passed on. As sent (${n.length} characters; cleaned, first 64): ${Xt(n, 64)}`,
          ),
          { kind: "unrecognized", subReason: "(string, too long or not snake_case)" }
        );
    }
  }
  return;
}
var B = "trusted_device_required";
function Zkt(e) {
  return e.kind === "token_refused" || (e.kind === "unrecognized" && e.subReason === B);
}
function evt(e) {
  return e.kind !== "signature_wanted";
}
var I8r = { kind: "signature_wanted", subReason: "served_call_unsigned" };
function tvt(e) {
  let r = w(e);
  if (r === void 0) return;
  let n = { ...r };
  return { reason: x(n.reason), resource: x(n.resource), subReason: x(n.sub_reason) };
}
function x(e) {
  if (e === void 0 || e === null || e === "") return "";
  return typeof e === "string" && Jve(e) ? e : void 0;
}
function w(e) {
  return e !== null &&
    typeof e === "object" &&
    "error" in e &&
    e.error !== null &&
    typeof e.error === "object"
    ? e.error
    : void 0;
}
async function YJs(e, r, n, f, a, u, i) {
  if (!R(e, "/bridge")) return { terminal: !0, reason: "invalid_session_id" };
  let m = `${r}/v1/code/sessions/${e}/bridge`,
    _ = tio(n);
  if (a) _["X-Trusted-Device-Token"] = a;
  let c;
  try {
    c = await fb.post(m, i === void 0 ? {} : { expected_epoch: i.expectedEpoch }, {
      headers: _,
      timeout: f,
      validateStatus: (l) => l < 500,
    });
  } catch (l) {
    return (t(`[code-session] /bridge request failed: ${d(l)}`), null);
  }
  if (c.status !== 200) {
    let l = zj(c.data);
    if ((t(`[code-session] /bridge failed ${c.status}${l ? `: ${l}` : ""}`), c.status === 401)) {
      if (qB(c.config)) return null;
      u?.();
    }
    if (i !== void 0 && c.status === 409) {
      let p = w(c.data),
        g = i.expectedEpoch,
        b = [
          k(p !== void 0 && "expected_epoch" in p ? p.expected_epoch : void 0),
          k(p !== void 0 && "actual_epoch" in p ? p.actual_epoch : void 0),
        ];
      i.onRefused(b.includes(g) ? b.find((v) => v !== void 0 && v > g) : void 0);
    }
    let s;
    if (c.status === 403) {
      let p = Xce(c.data);
      if (p === "untrusted_device") {
        let g = GQ(c.data);
        return { terminal: !0, reason: p, ...(g && { refusal: g }) };
      }
      if (p) return { terminal: !0, reason: p };
      if (tvt(c.data)?.resource === "session_security_tier_below_org_policy")
        return { terminal: !0, reason: "session_security_tier_below_org_policy", status: 403 };
      (s = Xve((g) => c.headers?.[g])), t(`[code-session] /bridge 403 source=${s}`);
    }
    switch (U(c.status)) {
      case "oauth_rejected":
        return { terminal: !1, reason: "oauth_rejected" };
      case "transient":
        return null;
      case "rejected":
        return {
          terminal: !0,
          reason: "request_rejected",
          status: c.status,
          ...(tvt(c.data)?.reason === "session_not_bridge" && { sessionNotBridge: !0 }),
          ...(s && { source: s }),
        };
    }
  }
  let o = c.data;
  if (
    o === null ||
    typeof o !== "object" ||
    !("worker_jwt" in o) ||
    typeof o.worker_jwt !== "string" ||
    !("expires_in" in o) ||
    typeof o.expires_in !== "number" ||
    !("api_base_url" in o) ||
    typeof o.api_base_url !== "string" ||
    !("worker_epoch" in o)
  )
    return (
      t(
        `[code-session] /bridge response malformed (need worker_jwt, expires_in, api_base_url, worker_epoch): ${y(o).slice(0, 200)}`,
      ),
      { terminal: !0, reason: "malformed_response", status: 200 }
    );
  let h = k(o.worker_epoch);
  if (h === void 0)
    return (
      t(`[code-session] /bridge worker_epoch invalid: ${y(o.worker_epoch)}`),
      { terminal: !0, reason: "malformed_response", status: 200 }
    );
  return {
    worker_jwt: o.worker_jwt,
    api_base_url: o.api_base_url,
    expires_in: o.expires_in,
    worker_epoch: h,
    mcp_config: F(o),
    ...{},
  };
}
function R(e, r) {
  try {
    return (zv(e, "sessionId"), !0);
  } catch (n) {
    return (t(`[code-session] ${r}: ${d(n)}`), !1);
  }
}
function S(e, r, n, f, a, u = "") {
  let i = a.trustedDeviceToken ? { "X-Trusted-Device-Token": a.trustedDeviceToken } : void 0;
  if (a.useV2) {
    let _ = Xu(f);
    return { url: `${r}/v1/code/sessions/${_}${u}`, headers: { ...tio(n), ...i }, id: _ };
  }
  if (!a.orgUUID) return (t(`[code-session] ${e} ${f}: v1 compat path needs an org UUID`), null);
  let m = qh(f);
  return {
    url: `${r}/v1/sessions/${m}${u}`,
    headers: {
      ...tio(n),
      "anthropic-beta": "ccr-byoc-2025-07-29",
      "x-organization-uuid": a.orgUUID,
      ...i,
    },
    id: m,
  };
}
function j(e, r) {
  return Math.max(1, e - (Date.now() - r));
}
async function zFd(e, r, n, f, a) {
  if (!R(n, "Get")) return "invalid";
  let u = S("Get", e, r, n, a);
  if (!u) return "invalid";
  let { url: i, headers: m, id: _ } = u,
    c = Date.now();
  try {
    let o = await fb.get(i, { headers: m, timeout: f, validateStatus: (s) => s < 500 });
    if (!a.useV2 && rOe(o))
      return (
        t(`[code-session] Get ${_}: /v1/sessions is retired, repeating on /v1/code/sessions`),
        await zFd(e, r, n, j(f, c), { ...a, useV2: !0 })
      );
    if (o.status !== 200) {
      let s = zj(o.data);
      return (t(`[code-session] Get ${_} failed ${o.status}${s ? `: ${s}` : ""}`), o.status);
    }
    if (!a.useV2) {
      let s = o.data;
      return {
        ...s,
        status: s?.status ?? s?.session_status,
        id: typeof s?.id === "string" ? s.id : _,
      };
    }
    let h = o.data,
      l = h?.response_shape ?? h?.session;
    if (l && typeof l.id === "string")
      return {
        ...l,
        updated_at:
          "last_event_at" in l && typeof l.last_event_at === "string" ? l.last_event_at : void 0,
      };
    return (t(`[code-session] Get ${_}: no session.id in 200 response`), o.status);
  } catch (o) {
    return (
      t(`[code-session] Get ${_} failed: ${d(o)}`),
      On.isAxiosError(o) && o.code === "ECONNABORTED" ? "timeout" : "error"
    );
  }
}
async function XJs(e, r, n, f, a) {
  let u = R(n, "GetShare")
    ? S("GetShare", e, r, n, { useV2: !0, trustedDeviceToken: a }, "/share")
    : null;
  if (!u) return { failure: "unsafe_id" };
  try {
    let i = await fb.get(u.url, { headers: u.headers, timeout: f, validateStatus: () => !0 });
    if (i.status === 200) return { body: i.data };
    if ((t(`[code-session] GetShare ${u.id}: ${i.status}`), i.status === 401))
      return { failure: "unauthorized" };
    return { failure: i.status >= 500 ? "server_error" : "client_error" };
  } catch (i) {
    return (
      t(`[code-session] GetShare ${u.id} failed: ${d(i)}`),
      { failure: On.isAxiosError(i) && i.code === "ECONNABORTED" ? "timeout" : "network" }
    );
  }
}
async function tRa(e, r, n, f, a) {
  let u = R(n, "MachineMode")
    ? S("MachineMode", e, r, n, { useV2: !0, trustedDeviceToken: a }, "/machine-permission-mode")
    : null;
  if (!u) return "invalid";
  try {
    let i = await fb.post(
      u.url,
      {
        permission_mode: f.mode,
        worker_epoch: String(f.workerEpoch),
        worker_token_issued_at: String(f.workerTokenIssuedAt),
      },
      { headers: u.headers, timeout: 1e4, validateStatus: () => !0 },
    );
    if (i.status !== 200)
      return (t(`[code-session] permission mode report ${u.id}: ${i.status}`), i.status);
    return { noted: De(i.data) && i.data.noted === !0 };
  } catch (i) {
    return (t(`[code-session] permission mode report ${u.id} failed: ${d(i)}`), "error");
  }
}
async function KFd(e, r, n, f, a, u) {
  if (!R(n, "Update")) return "invalid";
  let i = S("Update", e, r, n, u);
  if (!i) return "invalid";
  let { url: m, headers: _, id: c } = i,
    o = { headers: _, timeout: a, validateStatus: () => !0 },
    h = Date.now();
  try {
    let l = u.useV2 ? await fb.put(m, f, o) : await fb.patch(m, f, o);
    if (!u.useV2 && rOe(l))
      return (
        t(`[code-session] Update ${c}: /v1/sessions is retired, repeating on /v1/code/sessions`),
        await KFd(e, r, n, f, j(a, h), { ...u, useV2: !0 })
      );
    if (l.status !== 200) {
      let s = zj(l.data);
      t(`[code-session] Update ${c} failed ${l.status}${s ? `: ${s}` : ""}`);
    }
    return l.status;
  } catch (l) {
    return (
      t(`[code-session] Update ${c} failed: ${d(l)}`),
      On.isAxiosError(l) && l.code === "ECONNABORTED" ? "timeout" : "error"
    );
  }
}
async function h5o(e, r, n, f, a) {
  return A("Archive", "/archive", e, r, n, f, a, "untrusted_device");
}
async function JJs(e, r, n, f, a) {
  return A("Unarchive", "/unarchive", e, r, n, f, a, "elevated_auth");
}
async function A(e, r, n, f, a, u, i, m) {
  if (!R(a, e)) return "invalid";
  let _ = S(e, n, f, a, i, r);
  if (!_) return "invalid";
  let { url: c, headers: o, id: h } = _,
    l = Date.now();
  try {
    let s = await fb.post(c, {}, { headers: o, timeout: u, validateStatus: () => !0 }),
      p = !i.useV2 && rOe(s) ? S(e, n, f, a, { ...i, useV2: !0 }, r) : null;
    if (p)
      t(`[code-session] ${e} ${h}: /v1/sessions is retired, repeating on /v1/code/sessions`),
        (s = await fb.post(
          p.url,
          {},
          { headers: p.headers, timeout: j(u, l), validateStatus: () => !0 },
        ));
    if ((t(`[code-session] ${e} ${h} status=${s.status}`), s.status === 403)) {
      let g = GQ(s.data);
      if (g !== void 0)
        return m === "elevated_auth" && !evt(g) ? "untrusted_device_no_enroll" : "untrusted_device";
      if (m === "elevated_auth" && Xce(s.data) === "session_stale_relogin")
        return "session_stale_relogin";
    }
    return s.status;
  } catch (s) {
    return (
      t(`[code-session] ${e} ${h} failed: ${d(s)}`),
      On.isAxiosError(s) && s.code === "ECONNABORTED" ? "timeout" : "error"
    );
  }
}
function F(e) {
  if (!("mcp_config" in e)) return;
  let r = e.mcp_config;
  if (
    r !== null &&
    typeof r === "object" &&
    "content" in r &&
    typeof r.content === "string" &&
    r.content.length > 0
  )
    return { content: r.content };
  return;
}
function k(e) {
  let r = typeof e === "string" ? Number(e) : e;
  return typeof r === "number" && Number.isSafeInteger(r) ? r : void 0;
}
export {
  tio,
  qIn,
  m5o,
  oOe,
  WQ,
  Xce,
  Xqd,
  GQ,
  Zkt,
  evt,
  I8r,
  tvt,
  YJs,
  zFd,
  XJs,
  tRa,
  KFd,
  h5o,
  JJs,
};
