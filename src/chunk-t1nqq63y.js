// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { HGt, $Je } from "/$bunfs/root/chunk-j1694q4f.js";
import { G } from "/$bunfs/root/chunk-rvqzspvp.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { lX } from "/$bunfs/root/chunk-2an4mg8z.js";
import { dae, GEt, k$e, zdo } from "/$bunfs/root/chunk-3qwvswtn.js";
import { J } from "/$bunfs/root/chunk-fec5znh0.js";
import { L } from "/$bunfs/root/chunk-adgb9anm.js";
var QTi = [250, 500, 500, 750, 1000];
function g() {
  return s.CLAUDE_SESSION_INGRESS_TOKEN_FILE ?? k$e;
}
function C(r) {
  return (
    s.CLAUDE_CODE_REMOTE &&
    !s.CLAUDE_CODE_SESSION_ACCESS_TOKEN &&
    !s.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR &&
    r.some((e) => e === "--sdk-url" || e.startsWith("--sdk-url=")) &&
    !lX()
  );
}
var I = 250,
  A = 50;
function d() {
  return zdo(dae, "OAuth token").token !== null || zdo(GEt, "API key").token !== null;
}
async function nrl(r, { delaysMs: e = QTi, siblingGraceMs: o = I, siblingStepMs: f = A } = {}) {
  if (!C(r)) return;
  let l = performance.now(),
    S = e.reduce((i, k) => i + k, 0),
    E = g(),
    { token: _, miss: a } = zdo(E, "session ingress token"),
    n = 0;
  while (!_ && n < e.length) {
    let i = L(e, n);
    t(
      `[spare-claim] session ingress token file not readable yet (${a}), re-checking in ${i}ms (${n + 1}/${e.length})`,
      { level: "warn" },
    ),
      await G(i),
      n++,
      ({ token: _, miss: a } = zdo(E, "session ingress token"));
  }
  if (!_) {
    J("error", "cli_worker_lifecycle_claim_token_wait", {
      attempts: n,
      recovered: !1,
      last_miss: a ?? "other",
      waited_ms: Math.round(performance.now() - l),
    });
    return;
  }
  let u = n > 0 ? Math.max(S - (performance.now() - l), o) : o,
    p = performance.now(),
    m = 0,
    c = d();
  while (!c && performance.now() - p < u) await G(f), m++, (c = d());
  if (n > 0 || m > 0)
    J("info", "cli_worker_lifecycle_claim_token_wait", {
      attempts: n,
      recovered: !0,
      sibling_attempts: m,
      sibling_present: c,
      waited_ms: Math.round(performance.now() - l),
    });
}
function orl() {
  let r = !!s.CLAUDE_CODE_WEBSOCKET_AUTH_FILE_DESCRIPTOR;
  if (HGt() !== null) return { recovered: !1, diag: { fd_env_set: r } };
  let { token: e, miss: o } = zdo(g(), "session ingress token");
  if (!e) return { recovered: !1, diag: { fd_env_set: r, last_miss: o ?? "other" } };
  return (
    $Je(e),
    t("Session ingress token re-read from well-known file"),
    { recovered: !0, diag: { fd_env_set: r } }
  );
}
export { QTi, nrl, orl };
