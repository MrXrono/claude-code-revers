// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { X_e } from "/$bunfs/root/chunk-cvwep0y9.js";
import { On } from "/$bunfs/root/chunk-3az1ma9k.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { Xce } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { F$, nW, znn, xBt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { mve } from "/$bunfs/root/chunk-pwjrdk19.js";
import { _ir } from "/$bunfs/root/chunk-wac1ye0s.js";
var Ogo = "start_refusal_notice",
  p = "no_github_link",
  g = "/customize/connectors";
function Gdn(e) {
  if (e.type !== Ogo) return null;
  let n = e.cause;
  if (typeof n !== "string" || !/^[a-z][a-z0-9_]{0,63}$/.test(n)) return null;
  return { cause: n, actionUrl: w(e.action_url) };
}
function w(e) {
  if (typeof e !== "string" || e === "") return;
  let n;
  try {
    n = new URL(e);
  } catch {
    return;
  }
  return n.protocol === "https:" &&
    n.origin === mn().CLAUDE_AI_ORIGIN &&
    n.username === "" &&
    n.password === ""
    ? n
    : void 0;
}
function R(e, n) {
  if (e?.pathname !== g) return;
  let r = new URL(g, e.origin);
  if (
    (r.searchParams.set("auth_start", "github"),
    r.searchParams.set("auth_start_force", "1"),
    n !== void 0 && X_e(n))
  )
    r.searchParams.set("auth_start_org", n);
  return r.href;
}
function Vsr(e, n, r) {
  if (e.cause === p) {
    let o = R(e.actionUrl, r),
      s = o === void 0 ? "" : ` Connect GitHub: ${o}`;
    return `The cloud session couldn't start (${p}). Its owner has no working GitHub connection in Claude. If that's you, connect or reconnect GitHub in Customize \u2192 Connectors, then send the session a new message. The session can take about 10 minutes to start. If it still hasn't started, archive it and start a new one. If it isn't your session, let its owner know.${s}`;
  }
  return n === void 0
    ? `The cloud session couldn't start (${e.cause}). To see why, open this session from ${mn().CLAUDE_AI_ORIGIN}/code`
    : `The cloud session couldn't start (${e.cause}). To see why, open: ${n}`;
}
var Igo = 100,
  G9a = 500,
  z9a = 16000000;
function Xds(e) {
  let n = e?.sequence_num === void 0 ? void 0 : parseInt(String(e.sequence_num), 10);
  return n !== void 0 && !isNaN(n) ? n : void 0;
}
class Jds extends Error {}
var m = "X-Trusted-Device-Token";
async function tBe(e, n, { recoverDeviceProof: r = !1 } = {}) {
  let { accessToken: o, profile: s } = await F$(n),
    c = { sessionUrl: `${mn().BASE_API_URL}/v1/code/sessions/${e}`, headers: await znn(o, s) };
  if (!r) return c;
  return {
    ...c,
    headersForRenewedDeviceToken: async (a) => ({ ...nW((await F$(n)).accessToken), [m]: a }),
  };
}
function h(e, n, r, o) {
  return On.get(`${e}/events`, {
    headers: n,
    params: r,
    timeout: 15000,
    validateStatus: () => !0,
    maxContentLength: o ?? -1,
  }).catch(() => null);
}
async function y(e, n, r, o) {
  let s = await h(e.sessionUrl, e.headers, n, o),
    c = e.headersForRenewedDeviceToken;
  if (s?.status === 403 && c !== void 0) {
    let u = !1,
      i = await xBt(
        s,
        e.headers[m],
        async (_) => {
          let f = await c(_).then(
            (A) => h(e.sessionUrl, A, n, o),
            () => null,
          );
          if (f === null) throw ((u = !0), Error("no answer"));
          return f;
        },
        "cloud_session",
      );
    if (u) return (t(`[${r}] no answer after renewing the device token`), null);
    if (i.status === 403 && mve() && Xce(i.data) === "untrusted_device")
      throw (
        t(`[${r}] HTTP 403 untrusted_device`),
        new Jds("the service does not accept a trusted-device token from this computer")
      );
    s = i;
  }
  if (!s || s.status !== 200)
    return (
      t(`[${r}] HTTP ${s?.status ?? "error"}`),
      (e.refused =
        !!s && s.status >= 400 && s.status < 500 && s.status !== 408 && s.status !== 429),
      null
    );
  if (s.data === null || typeof s.data !== "object") return (t(`[${r}] non-object 200 body`), null);
  let a = Array.isArray(s.data.data) ? s.data.data : [],
    d = [];
  for (let u = a.length - 1; u >= 0; u--) {
    let i = a[u];
    if (i?.payload)
      d.push({
        payload: i.payload,
        createdAt: i.created_at,
        source: i.source,
        sequenceNum: Xds(i),
        senderAccountId: _ir(i.sent_by_account_id),
      });
  }
  let l = s.data.next_cursor ?? null;
  return {
    events: d,
    firstId: l,
    hasMore: l !== null,
    droppedRows: a.length - d.length,
    newestSequenceNum: Xds(a[0]),
  };
}
async function PRt(e, n = Igo) {
  return y(e, { limit: n, sort_order: "desc" }, "fetchLatestEvents");
}
async function Dzt(e, n, r = Igo, o) {
  return y(e, { limit: r, sort_order: "desc", cursor: n }, "fetchOlderEvents", o);
}
export { Ogo, Gdn, Vsr, Igo, G9a, z9a, Xds, Jds, tBe, PRt, Dzt };
