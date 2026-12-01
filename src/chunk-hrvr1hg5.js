// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Af, inr } from "/$bunfs/root/chunk-j1694q4f.js";
import {
  ss,
  $t,
  sf,
  km,
  qD,
  Znr,
  Zmo,
  tzt,
  eho,
  nzt,
  tho,
  nho,
  oho,
  rho,
  dRt,
  Zz,
  H,
  Zo,
  I5a,
  zH,
  oor,
  ka,
} from "/$bunfs/root/chunk-xjthbgqx.js";
import { ihd, ahd, ht, bt, $Fe, uPa, N$, nDn, hei, bBt, $K } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { E } from "/$bunfs/root/chunk-8a7artq4.js";
import { Bp, qae } from "/$bunfs/root/chunk-16659z4r.js";
import { CEd, fes, REd, xEd, UXo, PEd } from "/$bunfs/root/chunk-abt44fpx.js";
import { Oy } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Aqo, Yka, Xka } from "/$bunfs/root/chunk-ypt4zf13.js";
import { vIn } from "/$bunfs/root/chunk-b1p4b5bv.js";
import { pJe, Kt } from "/$bunfs/root/chunk-h56r03bj.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
import { createHash as A } from "crypto";
import { release as y } from "os";
var S = "claude-code-error-tracking";
function D(e) {
  return e
    ? {
        version: `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}_${e}`,
        sourcemapGroup: e,
      }
    : {
        version: {
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://code.claude.com/docs/en/overview",
          VERSION: "2.1.333",
          FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
          BUILD_TIME: "2026-11-30T17:08:29Z",
          GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
          HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
          DD_SOURCEMAP_GROUP: "default",
        }.VERSION,
        sourcemapGroup: "none",
      };
}
var O = 30;
function k() {
  let e = Aqo();
  if (e.cachedUserBucket !== void 0) return e.cachedUserBucket;
  let r = N$(),
    o = A("sha256").update(r).digest("hex");
  return ((e.cachedUserBucket = parseInt(o.slice(0, 8), 16) % O), e.cachedUserBucket);
}
function v(e, r) {
  let o = r
    .slice(0, 3)
    .map((n) =>
      xEd(n)
        ? `${n.function ?? "?"}@${n.file}:${n.line ?? "?"}:${n.column ?? "?"}`
        : `${n.function ?? "?"}@${CEd(n.file)}`,
    )
    .join("|");
  return A("sha256")
    .update(`${e}
${o}`)
    .digest("hex")
    .slice(0, 16);
}
var b = new Set(pJe);
function M() {
  try {
    let e = ht();
    if (!e) return;
    let r = bt(Kt(e), { identity: !0 });
    return b.has(r) ? r : "other";
  } catch {
    return;
  }
}
var P = 50;
function U() {
  try {
    let e = $Fe(),
      r = uPa(),
      o = {},
      n = 0;
    for (let [t, i] of Object.entries(e))
      if (typeof i === "boolean" && r.has(t)) {
        if (((o[t] = i), ++n >= P)) break;
      }
    return o;
  } catch {
    return {};
  }
}
function x(e) {
  let r = it(e, "issues");
  if (!Array.isArray(r) || r.length === 0) return;
  let o = r
    .map((n) => it(n, "code"))
    .filter((n) => typeof n === "string" && /^[a-z_]{1,40}$/.test(n));
  return `${r.length} issue(s): ${o.join(",")}`;
}
function L() {}
var B = !L.name.startsWith("errorTrackingIdentifierProbe"),
  w = [
    ["APIUserAbortError", sf],
    ["APIConnectionTimeoutError", qD],
    ["APIConnectionError", km],
    ["BadRequestError", Zmo],
    ["AuthenticationError", tzt],
    ["PermissionDeniedError", eho],
    ["NotFoundError", nzt],
    ["ConflictError", tho],
    ["UnprocessableEntityError", nho],
    ["RateLimitError", oho],
    ["InternalServerError", rho],
    ["APIError", $t],
    ["RetryableError", Znr],
    ["WorkloadIdentityError", Oy],
    ["AnthropicError", ss],
    ["ClaudeError", dRt],
  ],
  R = /_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS$/;
function nJi(e, r = B) {
  let o = typeof e.constructor?.name === "string" ? e.constructor.name.replace(R, "") : void 0,
    n = r && e instanceof dRt && e.name === o,
    c = (
      (typeof e.name === "string" && e.name !== "Error" && !n ? e.name : void 0) ||
      (!r && zH(o) !== void 0 ? o : w.find(([, a]) => e instanceof a)?.[0]) ||
      "Error"
    ).replace(R, "");
  return zH(c) ?? "Error";
}
var j = 20;
function G(e, r, o) {
  let n = UXo(e),
    t = REd(n),
    i = n.slice(0, j),
    c = Zz(e),
    a =
      t && c === void 0
        ? `thrown outside the Claude Code bundle (${o})`
        : ahd(ihd(e, c ?? x(e) ?? e.message ?? String(e))),
    C = PEd({ name: o, message: a }, i),
    { version: l, sourcemapGroup: N } = D(
      {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://code.claude.com/docs/en/overview",
        VERSION: "2.1.333",
        FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
        BUILD_TIME: "2026-11-30T17:08:29Z",
        GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f",
        HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js",
        DD_SOURCEMAP_GROUP: "default",
      }.DD_SOURCEMAP_GROUP,
    ),
    F = v(o, i),
    m = k(),
    u = M(),
    T = typeof Bun < "u" && !0,
    p = Zo(e),
    f = I5a(e),
    g = s.CLAUDE_CODE_ENTRYPOINT === void 0 ? "cli" : (Bp() ?? "other"),
    d = $K(),
    _ = inr(),
    h = hei(),
    I = X(y());
  return {
    ddtags: [
      `service:${S}`,
      "team:claude-code",
      `version:${l}`,
      "env:external",
      `origin:${r}`,
      `platform:${E()}`,
      `os_release:${I}`,
      `user_bucket:${m}`,
      `entrypoint:${g}`,
      `node_version:${process.versions.node}`,
      "bun_version:1.4.6",
      `is_native_runtime:${T}`,
      ...(u ? [`model:${u}`] : []),
      ...(p ? [`error_code:${p}`] : []),
      ...(f !== void 0 ? [`child_exit_status:${f}`] : []),
      ...(d ? [`session_kind:${d}`] : []),
      ...(d ? [`has_attacher:${Af() ? "1" : "0"}`] : []),
      ...(_ ? [`renderer_mode:${_}`] : []),
      ...(h ? [`remote_control_lane:${h}`] : []),
      ...(bBt() ? ["projects_session:1"] : []),
    ].join(","),
    service: S,
    hostname: "claude-code",
    status: "error",
    message: `${o}: ${a}`.slice(0, 4000),
    timestamp: new Date().toISOString(),
    error: {
      kind: o,
      message: a.slice(0, 4000),
      stack: C.slice(0, 16000),
      fingerprint: F,
      handling: r === "logError" ? "handled" : "unhandled",
    },
    version: l,
    sourcemap_group: N,
    env: "external",
    user_bucket: m,
    origin: r,
    host_platform: E(),
    host_os_release: I,
    host_name_redacted: nDn().slice(0, 12),
    entrypoint: g,
    node_version: process.versions.node,
    bun_version: "1.4.6",
    ...(u && { model: u }),
    error_frames: i,
    feature_flags: U(),
  };
}
var K = new Set(["APIUserAbortError", "AuthenticationError", "McpSessionExpiredError"]),
  V = [{ messagePrefix: "File does not exist", topFrameIncludes: "FileReadTool.ts" }],
  W = [
    { topFile: "node:net", topFunction: "internalConnectMultipleTimeout" },
    { topFile: "node:_http_server", topFunction: "#onClose" },
  ];
function z(e) {
  let r = UXo(e, 20),
    o = r[0];
  if (!o || r.some(fes)) return !1;
  return W.some((n) => o.file === n.topFile && o.function === n.topFunction);
}
function Y() {
  return (
    s.CLAUDE_CODE_REMOTE === !0 ||
    Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID) ||
    Boolean(s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE)
  );
}
function q(e, r) {
  if (K.has(r)) return !0;
  if (
    qae() &&
    !Y() &&
    ka(e) &&
    e.code !== void 0 &&
    oor.has(e.code) &&
    (e.syscall === "mkdir" || e.syscall === "open") &&
    E() !== "windows"
  )
    return !0;
  let o = e.message ?? "";
  return V.some(
    (n) =>
      o.startsWith(n.messagePrefix) &&
      (
        e.stack
          ?.split(`
`)
          .find((t) => t.trim().startsWith("at ")) ?? ""
      ).includes(n.topFrameIncludes),
  );
}
function X(e) {
  let r = /^(\d+)\.(\d+)/.exec(e);
  return r ? `${r[1]}.${r[2]}` : "unknown";
}
function z5e(e, r = "logError") {
  try {
    if (!vIn()) return;
    let o = H(e),
      n = nJi(o);
    if (r === "logError" && q(o, n)) return;
    if ((r === "unhandled_rejection" || r === "uncaught_exception") && z(o)) return;
    if (Yka()) return;
    let t = G(o, r, n);
    Xka(t);
  } catch {}
}
export { nJi, z5e };
