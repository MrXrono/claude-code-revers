// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ie, A } from "/$bunfs/root/chunk-xjthbgqx.js";
import { ON, XHe } from "/$bunfs/root/chunk-5fm962k2.js";
import { yf } from "/$bunfs/root/chunk-tz6y0ezq.js";
import { xr } from "/$bunfs/root/chunk-5116kmxs.js";
function u(i, r, n, o = "connection", a) {
  let e = () =>
    a?.aborted
      ? new Ie(`${o} for '${n}' aborted`)
      : Object.assign(
          new A(
            ON(n) ? XHe("failed_retrying") : `${o} for '${n}' timed out connecting`,
            "MCP lazy dial timed out connecting",
          ),
          { mcpErrorSource: "downstream_unreachable" },
        );
  if (r.aborted)
    return (
      i.catch(() => {}),
      Promise.reject(
        a?.aborted
          ? new Ie(`${o} for '${n}' aborted before connect`)
          : new A(`${o} for '${n}' aborted before connect`, "MCP lazy dial aborted before connect"),
      )
    );
  return new Promise((t, s) => {
    let c = () => s(e());
    r.addEventListener("abort", c, { once: !0 }),
      i.then(
        (l) => {
          r.removeEventListener("abort", c), t(l);
        },
        (l) => {
          r.removeEventListener("abort", c), s(l);
        },
      );
  });
}
async function L9(i, r) {
  let n = r.timeoutMs ?? yf(),
    { signal: o, cleanup: a } = xr(r.signal, { timeoutMs: n, refTimer: !0 });
  try {
    return await u(i, o, r.serverName, r.context, r.signal);
  } finally {
    a();
  }
}
var d = 5000,
  m = 300000;
function CGo(i) {
  let r = i?.baseHoldMs ?? d,
    n = i?.maxHoldMs ?? m,
    o = new Map(),
    a = (e, t) => {
      let s = o.get(e);
      return s !== void 0 && t < s.holdUntil;
    };
  return {
    shouldSkip(e, t = Date.now()) {
      return a(e, t);
    },
    recordFailure(e, t = Date.now()) {
      if (a(e, t)) return;
      let c = (o.get(e)?.count ?? 0) + 1,
        l = Math.min(n, r * 2 ** (c - 1));
      o.set(e, { count: c, holdUntil: t + l });
    },
    recordSuccess(e) {
      o.delete(e);
    },
    holdUntil(e) {
      return o.get(e)?.holdUntil;
    },
  };
}
export { L9, CGo };
