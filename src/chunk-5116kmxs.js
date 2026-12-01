// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { xo } from "/$bunfs/root/chunk-02075ryk.js";
import { Vd } from "/$bunfs/root/chunk-jwfhjdz9.js";
function xr(n, s) {
  let {
      signalB: i,
      timeoutMs: o,
      refTimer: u,
      timeoutError: l,
      fewListeners: f,
      armTimer: m,
    } = s ?? {},
    t = f ? new AbortController() : xo();
  if (n?.aborted || i?.aborted) return (t.abort(), { signal: t.signal, cleanup: () => {} });
  let e,
    a,
    r = () => {
      if (e !== void 0) clearTimeout(e);
      a?.(), t.abort();
    };
  if (o !== void 0 && m !== void 0) a = m(r, o);
  else if (o !== void 0) {
    let d = Math.min(o, Vd);
    if (
      ((e = l
        ? setTimeout(
            (c) => c.abort(new DOMException("The operation timed out.", "TimeoutError")),
            d,
            t,
          )
        : setTimeout(r, d)),
      !u)
    )
      e.unref?.();
  }
  n?.addEventListener("abort", r), i?.addEventListener("abort", r);
  let b = () => {
    if (e !== void 0) clearTimeout(e);
    a?.(), n?.removeEventListener("abort", r), i?.removeEventListener("abort", r);
  };
  return { signal: t.signal, cleanup: b };
}
export { xr };
