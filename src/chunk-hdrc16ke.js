// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { SP } from "/$bunfs/root/chunk-xjthbgqx.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { l } from "/$bunfs/root/chunk-z5temhpa.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { le } from "/$bunfs/root/chunk-jzqawf6h.js";
import { d9o, c9o, u9o, f9o, p9o, h9o, _t } from "/$bunfs/root/chunk-146dcaqz.js";
import { mtd } from "/$bunfs/root/chunk-qbpkgq6k.js";
import { Eio } from "/$bunfs/root/chunk-jcvt2azr.js";
import { po } from "/$bunfs/root/chunk-ex21e9rz.js";
import { Qy, Sns, Xjt } from "/$bunfs/root/chunk-hftd0jk1.js";
var eZi = 150000,
  Y1s = 30000;
function LWe() {
  return p(xt().bashOutputMaxChars) ?? Y1s;
}
function r$() {
  let e = p(xt().bashOutputMaxChars);
  if (e !== void 0) return e;
  return Eio("BASH_MAX_OUTPUT_LENGTH", process.env.BASH_MAX_OUTPUT_LENGTH, Y1s, eZi).effective;
}
function gNr({ outputFileSize: e = 0 }) {
  return e > r$() ? e : void 0;
}
function p(e) {
  if (e === void 0) return;
  return Math.min(Math.max(e, Sns), Xjt);
}
var _ = 64;
function A1l(e) {
  let { staged: r, chainPublishIds: n, chainPublishSlots: i } = le().autoEditAttribution,
    o = { ...e, consumed: !1 };
  if ((r.set(e.slug, o), i.set(e.expectedToolUseId, o), n.add(e.expectedToolUseId), n.size > _)) {
    let s = n.values().next().value;
    if (s !== void 0) n.delete(s);
  }
  return o;
}
function _vn(e) {
  return e !== void 0 && le().autoEditAttribution.chainPublishIds.has(e);
}
function g(e) {
  if (e === void 0) return;
  return le().autoEditAttribution.chainPublishSlots.get(e);
}
function tZi(e) {
  return g(e) !== void 0;
}
function C1l(e) {
  let r = g(e),
    n = { roundTrip: r?.roundTrip };
  if (r !== void 0) r.roundTrip = void 0;
  return n;
}
function nZi(e, r) {
  let n = le().autoEditAttribution.staged.get(e);
  if (n === void 0 || n.consumed || r === void 0 || n.expectedToolUseId !== r) return null;
  return n.baseVersion;
}
function R1l(e, r, n) {
  let i = le().autoEditAttribution.staged.get(e);
  if (i === void 0 || i.consumed || r === void 0 || i.expectedToolUseId !== r || i.slug !== e)
    return null;
  let o = Object.keys(n),
    s = Object.keys(i.input);
  if (o.length !== s.length || !s.every((u) => n[u] === i.input[u])) return null;
  return { contentSha256: i.contentSha256 };
}
function x1l(e, r) {
  let n = le().autoEditAttribution.staged.get(e);
  if (n === void 0 || n.consumed || r === void 0 || n.expectedToolUseId !== r) return null;
  return (
    (n.consumed = !0),
    {
      threadId: n.threadId,
      commentId: n.commentId,
      recordVersionEcho: (i) => {
        n.versionEcho = i;
      },
    }
  );
}
function P1l(e) {
  let { staged: r, chainPublishSlots: n } = le().autoEditAttribution;
  if (r.get(e.slug) === e) r.delete(e.slug);
  if (n.get(e.expectedToolUseId) === e) n.delete(e.expectedToolUseId);
}
var f = 3,
  R = 1024,
  E = new Set([
    `ec_${d9o}`,
    c9o,
    `ec_${u9o}`,
    "policy_fetch_failed",
    "policy_route_missing",
    `ec_${f9o}`,
    p9o,
    ...Object.values(h9o),
  ]);
function c(e) {
  return typeof e === "string" ? e.slice(0, R) : "";
}
function S(e) {
  if (typeof e !== "object" || e === null) return "publish\x00\x00\x00";
  let r = "action" in e ? c(e.action) : "",
    n = "file_path" in e ? c(e.file_path) : "",
    i = "url" in e ? c(e.url) : "",
    o = "thread_id" in e ? c(e.thread_id) : "";
  return `${r || "publish"}\x00${n}\x00${i}\x00${o}`;
}
function m(e, r, n) {
  let i = le().rejectBreaker,
    o = S(e),
    s = i.get(o),
    u = s !== void 0 && s.reason === r && s.fingerprint === n ? s.count + 1 : 1;
  if ((i.set(o, { count: u, reason: r, fingerprint: n }), u === f))
    l("tengu_artifact_reject_breaker", { reason: SP(r) });
  return u >= f;
}
var a = `IMPORTANT: Artifact calls for this target have now been rejected ${f} or more times in this session for the same reason. Do not send the same call again: either make the specific change the error describes, or stop calling Artifact for this target and tell the user what is failing and why.`,
  Svn = a.length + 2;
function F8t(e) {
  return e.startsWith(`${a}

`)
    ? e.slice(a.length + 2)
    : e;
}
function yNr(e, r, n) {
  let i = F8t(r),
    o = po(i);
  return m(e, n, o) && !E.has(n)
    ? `${a}

${i}`
    : i;
}
var T = "schema";
function I(e) {
  if (e === void 0) return "";
  return e.issues
    .map((r) => {
      let n = r.code === "unrecognized_keys" ? [...r.keys].sort().join(",") : "";
      return `${r.code}:${r.path.map(String).join(".")}:${n}`;
    })
    .sort()
    .join("|");
}
function h(e) {
  return mtd(e.toolUseId) || _vn(e.toolUseId);
}
function O1l(e, r = {}) {
  let { validationErrorSteer: n, validateInput: i, call: o } = e,
    s = {
      validationErrorSteer: (u, d) =>
        b(u, d, r.schemaSteerOverride?.(u) ?? null, n?.(u, d) ?? null),
      ...(i !== void 0 && { validateInput: x(i, r.onValidateReject) }),
      call: O(o),
    };
  return Object.defineProperties(
    Object.defineProperties({}, Object.getOwnPropertyDescriptors(e)),
    Object.getOwnPropertyDescriptors(s),
  );
}
function b(e, r, n, i) {
  let o = (n !== null ? "override|" : "") + I(r),
    s = m(e, T, o);
  if (n !== null) return n;
  let d = [s ? a : null, i]
    .filter((A) => A !== null)
    .join(`

`);
  return d === "" ? null : d;
}
function x(e, r) {
  return async (n, i) => {
    let o = await e(n, i);
    if (o.result) return o;
    let s = h(i);
    try {
      r?.(n, { ...o }, { unattended: s });
    } catch (u) {
      t(`artifact reject observer threw: ${u instanceof Error ? u.message : typeof u}`, {
        level: "error",
      });
    }
    if (s) return o;
    return { ...o, message: yNr(n, o.message, `ec_${o.errorCode}`) };
  };
}
function O(e) {
  return async (r, n, ...i) => {
    if (h(n)) return e(r, n, ...i);
    let o;
    try {
      o = await e(r, n, ...i);
    } catch (s) {
      if (s instanceof _t) s.message = yNr(r, s.message, s.reasonCode ?? "unknown");
      throw s;
    }
    return (C(), o);
  };
}
function C() {
  le().rejectBreaker.clear();
}
import { STATUS_CODES as P } from "http";
var _Nr = 1e5,
  o7n = Qy - 2000;
function h0e(e) {
  return P[e] ?? "Unknown Status";
}
export {
  eZi,
  Y1s,
  LWe,
  r$,
  gNr,
  A1l,
  _vn,
  tZi,
  C1l,
  nZi,
  R1l,
  x1l,
  P1l,
  Svn,
  F8t,
  yNr,
  O1l,
  _Nr,
  o7n,
  h0e,
};
