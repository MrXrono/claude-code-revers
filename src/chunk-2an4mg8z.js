// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Lqa, Hqa, opi, $Je, NV, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { x1 } from "/$bunfs/root/chunk-tvdv4xj0.js";
import { Qo, Nf, vF, Ua, M_ } from "/$bunfs/root/chunk-8e8ebty4.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ph } from "/$bunfs/root/chunk-16659z4r.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
import { isAbsolute as u } from "path";
function Spo(e) {
  if (!/^[A-Za-z]:[\\/]/.test(e)) return [];
  let r = M_(e.slice(0, 3));
  if (r == null || !Qo(r)) return [];
  let n = M_(e);
  if (n == null || !Qo(n)) return [];
  let t = vF(r),
    o = vF(n);
  if (t == null || o == null || t !== o) return [];
  return [e, n];
}
function Kh() {
  return s.CLAUDE_CODE_REMOTE_ENVIRONMENT_TYPE === "self_hosted";
}
function Tn() {
  return s.CLAUDE_CODE_REMOTE === !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === void 0;
}
function yu() {
  return (
    (Tn() ||
      (s.CLAUDE_CODE_REMOTE === !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === "anthropic_cloud")) &&
    !Kh()
  );
}
function Qrs() {
  return Tn() || !1;
}
function Per() {
  return s.CLAUDE_CODE_REMOTE === !0 && !We();
}
function Ef() {
  return s.CLAUDE_CODE_REMOTE === !0 && s.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc";
}
function pR() {
  return Tn() || Ef();
}
function Vh() {
  return Ef() && Kh();
}
function Zct() {
  return !1;
}
function axd(e) {
  return Vh() && e === void 0 ? ["memory"] : void 0;
}
function lxd(e, r) {
  return !(
    e &&
    Vh() &&
    Boolean(s.CLAUDE_CODE_REMOTE_SESSION_ID) &&
    !s.CLAUDE_CODE_DISABLE_WORKING_SYNC
  )
    ? "not_admitted"
    : r === x1
      ? "admitted"
      : "moved_directory";
}
function sMe() {
  return Ef() && Lqa();
}
function dxd() {
  return Aza() && !s.CLAUDE_CODE_CHILD_SESSION;
}
function Aza() {
  return Vh() && opi() !== !1;
}
function cxd() {
  return opi() === "default";
}
function AFn() {
  return x1;
}
var i = se(new Map(), (e) => e.clear()),
  d = 60000;
function Oer(e) {
  let r = i.get(e);
  if (r !== void 0 && (r.share !== void 0 || Date.now() - r.askedAt < d)) return r.share ?? e;
  let n = Spo(e)[1];
  return (i.set(e, { share: n, askedAt: Date.now() }), n ?? e);
}
function wpo(e, r) {
  return u(e) && !Nf(e) && !Ua(e, r);
}
function Zrs() {
  return Ef() && Hqa();
}
function lu() {
  return s.CLAUDE_CODE_ENVIRONMENT_KIND === "bridge";
}
function $D() {
  return lu() && !Ph();
}
function ess(e) {
  return e.hostedWorker || (lu() && e.transportPersists !== !1);
}
function lX() {
  return s.CLAUDE_CODE_REMOTE_SESSION_ORIGIN === "review";
}
function f0() {
  return Vh() && lX();
}
function Cza() {
  return f0() ? ["CLAUDE_CODE_SESSION_ACCESS_TOKEN", "CLAUDE_SESSION_INGRESS_TOKEN_FILE"] : [];
}
function uxd(e, r) {
  if (!f0()) return !1;
  if (e === "CLAUDE_CODE_SESSION_ACCESS_TOKEN") {
    if (r !== "") $Je(r);
    return !0;
  }
  if (e === "CLAUDE_CODE_OAUTH_TOKEN") {
    if (r !== "") NV(r);
    return !0;
  }
  return !1;
}
export {
  Spo,
  Kh,
  Tn,
  yu,
  Qrs,
  Per,
  Ef,
  pR,
  Vh,
  Zct,
  axd,
  lxd,
  sMe,
  dxd,
  Aza,
  cxd,
  AFn,
  Oer,
  wpo,
  Zrs,
  lu,
  $D,
  ess,
  lX,
  f0,
  Cza,
  uxd,
};
