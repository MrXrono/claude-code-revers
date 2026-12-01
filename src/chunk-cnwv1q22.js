// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Le } from "/$bunfs/root/chunk-5pjhcf5r.js";
import { mn } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { gt } from "/$bunfs/root/chunk-hn14mg5e.js";
import { rl } from "/$bunfs/root/chunk-16659z4r.js";
import {
  Die,
  ja,
  fl,
  Pv,
  Hm,
  ylt,
  _lt,
  fT,
  x2e,
  Rt,
  Qj,
  Zj,
  Gao,
} from "/$bunfs/root/chunk-jcvt2azr.js";
import { iI, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { sO } from "/$bunfs/root/chunk-we8hdwty.js";
import { ID } from "/$bunfs/root/chunk-tgngjq0q.js";
import { Fat, cve, XPe, Pn, x4, dh, tl, Nkt } from "/$bunfs/root/chunk-9pjxn5gm.js";
import { kNt } from "/$bunfs/root/chunk-6qrk6a8t.js";
import { zXs } from "/$bunfs/root/chunk-s0722ngg.js";
import { RJr, jon } from "/$bunfs/root/chunk-n0k9zr9k.js";
var t9 = { policy: "allow_remote_sessions" },
  d = "Cloud sessions use your claude.ai login.",
  m = {
    ANTHROPIC_API_KEY: { noun: "key", fetchedTheLoadedAnswer: () => zXs() },
    ANTHROPIC_AUTH_TOKEN: { noun: "token", fetchedTheLoadedAnswer: () => Fat() === "same" },
  };
function ahe() {
  let t = ve();
  if (t !== "firstParty")
    return `Cloud sessions aren't available with ${iI[t]}. They run on Anthropic's infrastructure and require an Anthropic account.`;
  let { policy: e } = t9,
    { featureLabel: r, verb: u } = XPe(e),
    i = dh(e, r, u);
  if (i === null) return null;
  if (x2e() !== null && !Pv() && sO().length === 0 && Zj(!0).valid)
    return `Cloud sessions need a claude.ai sign-in. ${Gao}`;
  let l = tl(e);
  if (l === "org_denied") {
    let o = x4() && sO().length === 0 ? p() : null;
    if (o === null) return i;
    let c = `${r} ${u} ${jon([])}.`;
    if (o === "apiKeyHelper") return c;
    let { noun: h, fetchedTheLoadedAnswer: _ } = m[o];
    if (!_()) return i;
    return `${c} This session is using ${o}, so Claude Code checked the policy for the organization that ${h} belongs to. ${d}`;
  }
  let n = cve();
  if (l !== "cache_miss" || n === null || n.success || n.httpStatus === 404) return i;
  if (n.retrying)
    return n.errorCode === "auth_failed" && n.httpStatus === 401 && !Nkt(e) && f()
      ? `${i} If that doesn't help, run \`claude auth login\` (or /login in a local session).`
      : i;
  let a = RJr(r, u, n);
  if (n.errorCode !== "auth_failed" || n.httpStatus === 403 || Nkt(e)) return a;
  if (p() !== null) {
    let o = kNt({ prefix: d, suffix: "to use cloud sessions." });
    return `${a} ${o}`;
  }
  if (n.httpStatus === 401 && f())
    return `${a} Run \`claude auth login\` (or /login in a local session), then try again.`;
  if (!Pv() && fT(ja) && n.httpStatus === null && ID() && !Le(!1)) {
    if (_lt()) return `${a} Cloud sessions need a claude.ai sign-in. ${Gao}`;
  }
  return a;
}
function bNr() {
  return tl(t9.policy) === "org_denied";
}
function f() {
  return !Die() && Rt() && fl().source === "claude.ai" && ylt() === null;
}
function p() {
  if (s.ANTHROPIC_UNIX_SOCKET || Le(!1) || !Qj() || Rt()) return null;
  let { key: t, source: e } = Hm();
  if (e === "ANTHROPIC_API_KEY") return t === s.ANTHROPIC_API_KEY ? e : null;
  if (e === "apiKeyHelper") return e;
  return fl().source === "ANTHROPIC_AUTH_TOKEN" ? "ANTHROPIC_AUTH_TOKEN" : null;
}
function v_t() {
  return !gt() && Pn("allow_remote_sessions") && Pn("allow_quick_web_setup");
}
function JLt() {
  return !rl() && v_t();
}
function r7n() {
  return `${mn().CLAUDE_AI_ORIGIN}/connect-github`;
}
function U8t(t = "this repository") {
  let e = r7n(),
    r = JLt()
      ? `Run /web-setup to connect with your GitHub CLI login, or connect on the web at ${e}`
      : `Connect it on the web at ${e}`;
  return `GitHub isn't connected to your Claude account, so ${t} can't be cloned in the cloud. ${r}`;
}
var A = {
    type: "local-jsx",
    name: "web-setup",
    description: "Set up cloud sessions with your GitHub account",
    availability: ["claude-ai"],
    isEnabled: v_t,
    policyGate: t9,
    get isHidden() {
      return !Pn("allow_remote_sessions") || !Pn("allow_quick_web_setup");
    },
  },
  vVd = A;
export { t9, ahe, bNr, v_t, JLt, r7n, U8t, vVd };
