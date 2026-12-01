// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { sx } from "/$bunfs/root/chunk-ed1s0yr4.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Q3 } from "/$bunfs/root/chunk-jcvt2azr.js";
import { qL, q1t, hd } from "/$bunfs/root/chunk-hw2hbqqy.js";
import { Zie } from "/$bunfs/root/chunk-vsyqv80r.js";
import { v } from "/$bunfs/root/chunk-j4h06r54.js";
import { g, n, kr } from "/$bunfs/root/chunk-8n4s0vvw.js";
import { Ht } from "/$bunfs/root/chunk-hweee1jf.js";
import { e, r } from "/$bunfs/root/chunk-zwbb8f7v.js";
import { D, _, V } from "/$bunfs/root/chunk-t4sejt9g.js";
import { R } from "/$bunfs/root/chunk-wk2fs3n6.js";
V();
function O() {
  sx("preflight_endpoint"), process.exit(1);
}
var Kcs = 1e4;
function G_i(o) {
  return {
    api: `${o.replace(/\/+$/, "")}/api/hello`,
    oauth: `${new URL(mn().TOKEN_URL).origin}/v1/oauth/hello`,
  };
}
async function z_i(o, { primeProxyAuthHelper: c = !0 } = {}) {
  if (c) await q1t();
  return Promise.all(o.map(H));
}
async function H(o) {
  let c = !1,
    t = performance.now();
  try {
    let p = hd({ url: o });
    c = p.proxy !== void 0;
    let u = await fetch(o, {
      headers: { "User-Agent": Q3() },
      signal: AbortSignal.timeout(Kcs),
      ...p,
    });
    return (
      u.body?.cancel().catch(() => {}),
      {
        outcome: "response",
        url: o,
        status: u.status,
        elapsedMs: Math.round(performance.now() - t),
        usedProxy: c,
      }
    );
  } catch (p) {
    if (p instanceof Error && p.name === "TimeoutError")
      return { outcome: "timeout", url: o, usedProxy: c };
    return {
      outcome: "error",
      url: o,
      error: p,
      elapsedMs: Math.round(performance.now() - t),
      usedProxy: c,
    };
  }
}
async function x() {
  try {
    let { api: o, oauth: c } = G_i(mn().BASE_API_URL),
      u = (await z_i([o, c]))
        .map((s) => {
          let f = new URL(s.url).hostname;
          switch (s.outcome) {
            case "response":
              return s.status === 200
                ? { success: !0 }
                : {
                    success: !1,
                    error: `Failed to connect to ${f}: Status ${s.status}`,
                    usedProxy: s.usedProxy,
                  };
            case "timeout":
              return {
                success: !1,
                error: `Connection to ${f} timed out after ${Kcs / 1000} seconds`,
                usedProxy: s.usedProxy,
              };
            case "error":
              return {
                success: !1,
                error: `Failed to connect to ${f}: ${s.error instanceof Error ? s.error.code || s.error.message : String(s.error)}`,
                sslHint: Zie(s.error) ?? void 0,
                usedProxy: s.usedProxy,
              };
          }
        })
        .find((s) => !s.success);
    if (u)
      l("tengu_preflight_check_failed", {
        isConnectivityError: !1,
        hasErrorMessage: !!u.error,
        isSSLError: !!u.sslHint,
      });
    return u || { success: !0 };
  } catch (o) {
    return (
      i(o),
      l("tengu_preflight_check_failed", { isConnectivityError: !0 }),
      {
        success: !1,
        error: `Connectivity check error: ${o instanceof Error ? o.code || o.message : String(o)}`,
      }
    );
  }
}
function K_i(o) {
  let h = v(14),
    { onSuccess: c } = o,
    [t, p] = _(null),
    [u, s] = _(!0),
    f = qL()?.source,
    y = kr(1000) && u,
    E,
    C;
  if (h[0] === R)
    (E = () => {
      let S = async function S() {
        let T = await x();
        p(T), s(!1);
      };
      S();
    }),
      (C = []),
      (h[0] = E),
      (h[1] = C);
  else (E = h[0]), (C = h[1]);
  D(E, C);
  let w;
  if (h[2] !== c || h[3] !== t?.success)
    (w = () => {
      if (t?.success) c();
    }),
      (h[2] = c),
      (h[3] = t?.success),
      (h[4] = w);
  else w = h[4];
  let b;
  if (h[5] !== c || h[6] !== t) (b = [t, c]), (h[5] = c), (h[6] = t), (h[7] = b);
  else b = h[7];
  D(w, b), kr(O, t && !t.success ? 100 : null);
  let d;
  if (h[8] !== u || h[9] !== t || h[10] !== y)
    (d =
      u && y
        ? e(g, { paddingLeft: 1, children: e(Ht, { message: "Checking connectivity\u2026" }) })
        : !t?.success &&
          !u &&
          r(g, {
            flexDirection: "column",
            gap: 1,
            children: [
              e(n, { color: "error", children: "Unable to connect to Anthropic services" }),
              e(n, { color: "error", children: t?.error }),
              t?.sslHint
                ? r(g, {
                    flexDirection: "column",
                    gap: 1,
                    children: [
                      e(n, { children: t.sslHint }),
                      e(n, {
                        color: "suggestion",
                        children: "See https://code.claude.com/docs/en/network-config",
                      }),
                    ],
                  })
                : r(g, {
                    flexDirection: "column",
                    gap: 1,
                    children: [
                      f && t?.usedProxy
                        ? r(n, {
                            children: [
                              "A proxy is configured via ",
                              f,
                              ". Check that it allows connections to the host above.",
                              " ",
                              e(n, {
                                color: "suggestion",
                                children: "See https://code.claude.com/docs/en/network-config",
                              }),
                            ],
                          })
                        : null,
                      e(n, { children: "Check your internet connection and network settings." }),
                      r(n, {
                        children: [
                          "Claude Code might not be available in your country. Check supported countries at",
                          " ",
                          e(n, {
                            color: "suggestion",
                            children: "https://anthropic.com/supported-countries",
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          })),
      (h[8] = u),
      (h[9] = t),
      (h[10] = y),
      (h[11] = d);
  else d = h[11];
  let A;
  if (h[12] !== d)
    (A = e(g, { flexDirection: "column", gap: 1, paddingLeft: 1, children: d })),
      (h[12] = d),
      (h[13] = A);
  else A = h[13];
  return A;
}
export { Kcs, G_i, z_i, K_i };
