// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Mn } from "/$bunfs/root/chunk-1fvrae1a.js";
function x8t(t) {
  switch (t) {
    case 429:
      return "Rate limited";
    case 529:
      return "API overloaded";
    case 401:
    case 403:
      return "Authentication failed";
    default:
      return "API error";
  }
}
var i = 60000,
  u = 5000;
function b1l(t, e, r) {
  switch (e.type) {
    case "system": {
      if (e.subtype !== "api_error") return t;
      let s = t?.kind === "api_retry",
        n = r + e.retryInMs;
      return s &&
        t.attempt === e.retryAttempt &&
        t.status === e.error.status &&
        Math.abs(t.nextTryAt - n) < u
        ? t
        : {
            kind: "api_retry",
            since: s ? t.since : r,
            attempt: e.retryAttempt,
            status: e.error.status,
            nextTryAt: n,
          };
    }
    case "sdk_status":
      if (e.status === "compacting")
        return t?.kind === "compacting" ? t : { kind: "compacting", since: r };
      return e.status === null && t?.kind === "compacting" ? void 0 : t;
    case "stream_event":
      return e.event.type === "message_start" ? void 0 : t;
    case "assistant":
    case "query_model_change":
      return;
    default:
      return t;
  }
}
function nNr(t, e) {
  let { wait: r } = t;
  if (r === void 0 || t.status !== "running" || e - r.since < i || !S("tengu_eager_hare", !1))
    return;
  let s = Mn(e - r.since, { mostSignificantOnly: !0 });
  if (r.kind === "compacting") return `compacting its conversation for ${s}`;
  let n = r.nextTryAt - e;
  if (-n >= i)
    return `API requests failing for ${s} (${x8t(r.status)}); the retry was due ${Mn(-n, { mostSignificantOnly: !0 })} ago`;
  let a = n > 0 ? `, next try in ${Mn(n, { mostSignificantOnly: !0 })}` : "";
  return `retrying its API request for ${s} (${x8t(r.status)}, attempt ${r.attempt}${a})`;
}
export { x8t, b1l, nNr };
