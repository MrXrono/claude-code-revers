// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ct } from "/$bunfs/root/chunk-cvwep0y9.js";
import { d } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, m } from "/$bunfs/root/chunk-a897rq0n.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { o_ } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { zv, Xu } from "/$bunfs/root/chunk-ttrycs6v.js";
import { fb } from "/$bunfs/root/chunk-89b871z3.js";
import { J7 } from "/$bunfs/root/chunk-bsm28qf6.js";
import { zj, Kj } from "/$bunfs/root/chunk-wmezjsmf.js";
import { Xce } from "/$bunfs/root/chunk-7fpnmqhs.js";
import { SZn, wzr } from "/$bunfs/root/chunk-6gsfse17.js";
import { EN } from "/$bunfs/root/chunk-vkzw1vp9.js";
import { De } from "/$bunfs/root/chunk-grpz3ary.js";
var ygn = /^file_[A-Za-z0-9_]{8,80}$/,
  h = 8000,
  k = 16000,
  y = 64,
  S = 512,
  A = 40,
  E = /^https:\/\/([a-z0-9-]+\.)*slack\.com\/archives\/[\x21-\x7e]+$/;
function b(e, r) {
  let n = o_(e);
  return r
    ? n.replace(/(?![\n\t])[\p{Cc}\p{Zl}\p{Zp}]/gu, " ")
    : n.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, " ").trim();
}
function dht(e) {
  return e
    .replace(/(?!\()\p{Ps}|</gu, "(")
    .replace(/(?!\))\p{Pe}|>/gu, ")")
    .replace(/[\p{Pi}\p{Pf}]/gu, "'")
    .replace(/(?![\p{Sc}\p{Extended_Pictographic}\p{ASCII}])\p{S}/gu, "");
}
function WOt(e) {
  return e === "rc_owner" ? "your user \xB7 Remote Control" : "third-party";
}
async function hBi(e) {
  let { sessionId: r, fileId: n, baseUrl: s, getAccessToken: g, getTrustedDeviceToken: f } = e;
  if (!ygn.test(n))
    return (
      m("bridge_inbox_fetch", "malformed_id"),
      { ok: !1, reason: "malformed", detail: "file_id must be a Files API id (file_\u2026)" }
    );
  try {
    zv(r, "session id");
  } catch {
    return (
      m("bridge_inbox_fetch", "malformed_session_id"),
      { ok: !1, reason: "malformed", detail: "session id contains unsafe characters" }
    );
  }
  let a = g();
  if (!a)
    return (
      t("[bridge] No access token for inbox fetch"),
      m("bridge_inbox_fetch", "no_token"),
      { ok: !1, reason: "no_token" }
    );
  let l = `${s}/v1/code/sessions/${Xu(r)}/inbox/${n}`,
    o;
  try {
    o = await fb.get(l, {
      headers: wzr(a, { trustedDeviceToken: await f?.() }),
      timeout: 1e4,
      maxContentLength: 262144,
      validateStatus: (i) => i < 500,
    });
  } catch (i) {
    return (
      t(`[bridge] inbox fetch request failed: ${d(i)}`),
      m("bridge_inbox_fetch", "request_failed"),
      { ok: !1, reason: "request_failed" }
    );
  }
  if (o.status !== 200) {
    let i = SZn(o.data),
      _ = zj(o.data);
    t(`[bridge] inbox fetch failed ${o.status}${i ? ` [${i}]` : ""}${_ ? `: ${_}` : ""}`);
    let p = o.status === 403 ? Xce(o.data) : void 0,
      I =
        o.status === 404
          ? "not_found"
          : p === "untrusted_device"
            ? "untrusted_device"
            : p === "session_stale_relogin"
              ? "relogin"
              : i === "feature_disabled"
                ? "feature_disabled"
                : o.status === 403
                  ? "forbidden"
                  : "http_error";
    return (m("bridge_inbox_fetch", I), { ok: !1, reason: I, detail: Kj(o.data) });
  }
  let u = N(o.data, r, n);
  if (u === "wrong_session")
    return (
      t("[bridge] inbox fetch: the message names another session \u2014 refusing to relay it"),
      m("bridge_inbox_fetch", "wrong_session"),
      {
        ok: !1,
        reason: "wrong_session",
        detail: "that inbox message is not addressed to this session",
      }
    );
  if (!u)
    return (
      t(
        "[bridge] inbox fetch: 200 with an unusable body (missing message/body, a non-UUID message_id, or a file_id other than the one requested)",
      ),
      m("bridge_inbox_fetch", "malformed_response"),
      { ok: !1, reason: "malformed", detail: "unexpected response shape" }
    );
  return (
    c("bridge_inbox_fetch"),
    {
      ok: !0,
      message: u.message,
      envelopedText: dvr(u.message),
      download: { baseUrl: s, accessToken: a },
    }
  );
}
function dvr(e, r) {
  let n = { message_id: e.messageId, source: e.source, sender_kind: e.senderKind, body: e.body };
  if (e.senderDisplay) n.sender_display = e.senderDisplay;
  if (e.slackPermalink) n.slack_permalink = e.slackPermalink;
  if (e.createdAt) n.received_at = e.createdAt;
  if (r) n.attachments = r;
  let s = k,
    g = `<event source="session-inbox" kind="message.content" from="${e.senderKind}" trust="relay" untrusted-keys="body,sender_display,slack_permalink,attachments">
`,
    f = `
</event>`,
    a = J7("event", JSON.stringify(n));
  if (g.length + a.length + f.length > s) {
    let l = h;
    do
      (l = Math.floor(l / 2)),
        (n.body = D(e.bodyHead, l, e.bodyDroppedAtIngest)),
        (a = J7("event", JSON.stringify(n)));
    while (l > 64 && g.length + a.length + f.length > s);
  }
  return `${g}${a}${f}`;
}
function D(e, r, n = 0) {
  return e.length > r
    ? `${ne(e, r)} [\u2026truncated ${e.length - r + n} chars]`
    : n > 0
      ? `${e} [\u2026truncated ${n} chars]`
      : e;
}
function N(e, r, n) {
  if (!De(e)) return null;
  let s = e.message;
  if (!De(s)) return null;
  if (
    s.file_id !== n ||
    typeof s.message_id !== "string" ||
    ct(s.message_id) === null ||
    typeof s.body !== "string"
  )
    return null;
  if (typeof s.session_id !== "string" || s.session_id === "") return null;
  let g;
  try {
    zv(s.session_id, "session id"), (g = Xu(s.session_id));
  } catch {
    return null;
  }
  if (g !== Xu(r)) return "wrong_session";
  let f = s.message_id.toLowerCase(),
    a = C(s.sender_kind),
    l = a === "rc_owner" ? EN({ file_attachments: s.attachments }) : [],
    o = De(s.slack) ? s.slack : void 0,
    u = o && typeof o.permalink === "string" ? b(o.permalink, !1) : void 0,
    i = typeof s.created_at === "string" ? s.created_at : void 0,
    _ = typeof s.sender_display === "string" ? dht(b(s.sender_display, !1)) : "",
    p = _.length > y ? `${ne(_, y)}\u2026` : _;
  return {
    message: {
      messageId: f,
      senderKind: a,
      senderDisplay: p || void 0,
      ...(l.length > 0 && { attachments: l }),
      source: x(s.source, "SESSION_INBOX_SOURCE_"),
      ...P(b(s.body, !0)),
      slackPermalink: u && u.length <= S && E.test(u) ? u : void 0,
      createdAt:
        i && i.length <= A && /^\d{4}-\d{2}-\d{2}T[0-9:.]+(Z|[+-]\d{2}:\d{2})$/.test(i)
          ? i
          : void 0,
    },
  };
}
var w = ["slack_user", "account", "rc_owner"];
function C(e) {
  let r = x(e, "SESSION_INBOX_SENDER_KIND_");
  return w.find((n) => n === r) ?? "unknown";
}
function x(e, r) {
  if (typeof e !== "string") return "";
  let n = e.startsWith(r) ? e.slice(r.length) : e;
  return /^[A-Za-z_]{1,32}$/.test(n) && !n.endsWith("UNSPECIFIED") ? n.toLowerCase() : "";
}
function P(e) {
  if (e.length <= h) return { body: e, bodyHead: e, bodyDroppedAtIngest: 0 };
  let r = ne(e, h),
    n = e.length - r.length;
  return { body: `${r} [\u2026truncated ${n} chars]`, bodyHead: r, bodyDroppedAtIngest: n };
}
export { ygn, dht, WOt, hBi, dvr };
