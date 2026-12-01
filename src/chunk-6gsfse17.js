// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { d, oa } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qh } from "/$bunfs/root/chunk-ttrycs6v.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { o, M, I, u } from "/$bunfs/root/chunk-43ad939j.js";
import { Dlo, qB } from "/$bunfs/root/chunk-z2nt9qcx.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { zj, Kj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { qi, E_ } from "/$bunfs/root/chunk-q2btnq5p.js";
var P = "2023-06-01",
  KCn = "https://github.com/apps/claude/installations/new",
  T = f(() => u({ subscription_found: M() }));
function SZn(e) {
  if (!e || typeof e !== "object") return;
  let r = "error" in e ? e.error : e;
  if (r && typeof r === "object" && "reason" in r && typeof r.reason === "string") return r.reason;
  return;
}
var x = "ccr-byoc-2025-07-29";
async function eGo(e, r) {
  let {
      sessionId: l,
      repo: i,
      prNumber: p,
      baseUrl: _,
      getAccessToken: k,
      getTrustedDeviceToken: g,
      onUnauthorized: b,
    } = r,
    s = A(e),
    h = k();
  if (!h)
    return (
      t(`[bridge] No access token for ${e}-pr`), m(s, "no_token"), { ok: !1, reason: "no_token" }
    );
  let w = `${_}/v1/code/github/${e}-pull-request`,
    y = { session_id: qh(l), repo: i, pr_number: p },
    a;
  try {
    a = await fb.post(w, y, {
      headers: wzr(h, { trustedDeviceToken: await g?.() }),
      timeout: 1e4,
      validateStatus: (n) => n < 500,
      skipSessionsBearerReport: !0,
    });
  } catch (n) {
    return (
      t(`[bridge] ${e}-pr request failed: ${d(n)}`),
      m(s, "request_failed"),
      { ok: !1, reason: "request_failed" }
    );
  }
  if (!((a.status >= 200 && a.status < 300) || a.status === 409)) {
    let n = SZn(a.data);
    if (a.status === 401 && !n?.startsWith("github_")) {
      if (!qB(a.config)) b?.(Dlo(a.config?.headers?.get?.("Authorization")) ?? h).catch(() => {});
    }
    let R = zj(a.data);
    return (
      t(`[bridge] ${e}-pr failed ${a.status}${n ? ` [${n}]` : ""}${R ? `: ${R}` : ""}`),
      m(s, n === "github_app_not_installed" ? n : "http_error"),
      { ok: !1, reason: n, detail: Kj(a.data) }
    );
  }
  if ((t(`[bridge] ${e}-pr ${i}#${p} ok`), c(s), e === "unsubscribe")) {
    let n = T().safeParse(a.data);
    if (n.success) return { ok: !0, subscriptionFound: n.data.subscription_found };
  }
  return { ok: !0 };
}
function A(e) {
  return e === "subscribe" ? "bridge_pr_subscribe" : "bridge_pr_unsubscribe";
}
function wzr(e, { orgUUID: r, trustedDeviceToken: l } = {}) {
  let i = {
    Authorization: `Bearer ${e}`,
    "Content-Type": "application/json",
    "anthropic-version": P,
    "anthropic-beta": x,
    "anthropic-client-platform": E_(),
    "User-Agent": qi(),
  };
  if (r !== void 0) i["x-organization-uuid"] = r;
  if (l !== void 0) i["X-Trusted-Device-Token"] = l;
  return i;
}
var Hfa = "/worker/record-created-pr";
async function cJl(e) {
  let r = `${e.sessionUrl.replace(/\/+$/, "")}${Hfa}`;
  try {
    return {
      ok: !0,
      status: (
        await fb.post(
          r,
          { owner: e.owner, repo: e.repo, pr_number: e.prNumber, head_ref: e.headRef },
          {
            headers: {
              Authorization: `Bearer ${e.workerToken}`,
              "Content-Type": "application/json",
              "anthropic-version": P,
              "anthropic-client-platform": E_(),
              "User-Agent": qi(),
            },
            timeout: e.timeoutMs,
          },
        )
      ).status,
    };
  } catch (l) {
    let { kind: i, status: p } = oa(l);
    return { ok: !1, kind: i, status: p };
  }
}
var jqs = { timeout: 5000, maxContentLength: 16384, validateStatus: () => !0 };
function uJl({ path: e, body: r }, l, i) {
  let p = `${l.replace(/\/+$/, "")}${e}`,
    _ = {
      ...jqs,
      headers: wzr(i),
      beforeRedirect: () => {
        throw Error("redirect refused");
      },
    };
  return r === void 0 ? fb.get(p, _) : fb.post(p, r, _);
}
var C = f(() => u({ results: I(u({ path: o(), error_reason: o().optional() })) })),
  E = /^chan_[A-Za-z0-9_-]{1,120}$/;
async function fJl(e) {
  let { door: r, items: l, signal: i } = e;
  if (!E.test(r.channelId))
    return (
      m("bridge_project_files_write", "invalid_channel"), { ok: !1, reason: "invalid_channel" }
    );
  let p = r.getBearerToken();
  if (!p) return (m("bridge_project_files_write", "no_token"), { ok: !1, reason: "no_token" });
  let _ = `${r.apiBaseUrl}/v1/code/sessions/${encodeURIComponent(r.sessionId)}/worker/channels/${encodeURIComponent(r.channelId)}/files:write`,
    k = {
      session_id: r.sessionId,
      channel_id: r.channelId,
      worker_epoch: r.getWorkerEpoch(),
      files: l.map((s) => ({ path: s.path, content: s.content.toString("base64") })),
    },
    g;
  try {
    g = await fb.post(_, k, {
      headers: wzr(p),
      timeout: 90000,
      maxBodyLength: 1 / 0,
      signal: i,
      validateStatus: (s) => s < 500,
    });
  } catch (s) {
    if (On.isCancel(s))
      return (m("bridge_project_files_write", "aborted"), { ok: !1, reason: "aborted" });
    return (
      t(`[bridge] project files write request failed: ${d(s)}`),
      m("bridge_project_files_write", "request_failed"),
      { ok: !1, reason: "request_failed" }
    );
  }
  if (g.status !== 200) {
    let s = SZn(g.data);
    return (
      t(`[bridge] project files write refused: status=${g.status}${s ? ` [${s}]` : ""}`),
      m("bridge_project_files_write", "http_error"),
      { ok: !1, reason: "http_error", status: g.status, code: s }
    );
  }
  let b = C().safeParse(g.data);
  if (!b.success)
    return (m("bridge_project_files_write", "bad_response"), { ok: !1, reason: "bad_response" });
  return (c("bridge_project_files_write"), { ok: !0, results: b.data.results });
}
export { KCn, SZn, eGo, wzr, Hfa, cJl, jqs, uJl, fJl };
