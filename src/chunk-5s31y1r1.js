// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { F, lr, zCt, ye, _u, We } from "/$bunfs/root/chunk-j1694q4f.js";
import { c, m, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { EM } from "/$bunfs/root/chunk-mf6byc4a.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { rs, kf } from "/$bunfs/root/chunk-0pz3wppe.js";
import { En, Um, ge } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Oxa, Yhd, vvt, ya, Une, ri, mT } from "/$bunfs/root/chunk-jcvt2azr.js";
import { Ue } from "/$bunfs/root/chunk-gmhbw3vw.js";
import { se } from "/$bunfs/root/chunk-feqb8s76.js";
function NJt() {
  if (!s.CLAUDE_CODE_REMOTE) return rma() ? ZZn() : void 0;
  if (!h()) return;
  let e = s.CLAUDE_PROJECT_UUID ?? s.CLAUDE_CODE_SPEND_PROJECT ?? g.peek(F())?.taggedId;
  if (e === void 0) return { project: void 0, written: void 0, ignored: [] };
  let n = c2r(e);
  return n === void 0
    ? { project: void 0, written: void 0, ignored: ["harness"] }
    : { project: { taggedId: n, source: "harness" }, written: n, ignored: [], serverStated: !0 };
}
function rma() {
  return !s.CLAUDE_CODE_REMOTE && !We() && h();
}
function h() {
  {
    let e = vvt({ anthropicAuthEnabled: ya(), oauthScopes: Une(EM) ? [EM] : [] });
    return Yhd({ isSubscriber: e });
  }
  return !1;
}
function sma() {
  try {
    let e = NJt(),
      n = e === void 0 ? R : `${e.project?.taggedId}|${e.project?.source}|${e.ignored.join(",")}`;
    if (e !== void 0 && n !== b.last) {
      let { project: r, ignored: o } = e;
      if (o.length > 0)
        if (
          (t(`Attribution Project: ignored a value that names no Project (from ${o.join(", ")})`, {
            level: "warn",
          }),
          r === void 0)
        )
          m("attribution_project", "not_a_project_id");
        else a("attribution_project", "not_a_project_id");
      else if (r !== void 0) c("attribution_project");
      if (r !== void 0) t(`Attribution Project: ${r.taggedId} (from ${r.source})`);
    }
    return ((b.last = n), e?.project);
  } catch (e) {
    if (b.last !== I)
      (b.last = I),
        m("attribution_project", "resolution_failed"),
        i(Ze(H(e), "attribution Project resolution failed"));
    return;
  }
}
function ZZn(e = c2r) {
  let n = [],
    r = g.peek(F())?.taggedId;
  if (r !== void 0)
    return {
      project: { taggedId: r, source: "harness" },
      written: r,
      ignored: n,
      serverStated: !0,
    };
  let o = s.CLAUDE_CODE_ATTRIBUTION_PROJECT;
  if (o !== void 0 && o.trim() !== "") {
    let u = e(o);
    if (u !== void 0)
      return { project: { taggedId: u, source: "harness" }, written: o.trim(), ignored: n };
    n.push("harness");
  }
  let d = rs(),
    j = d.includes("userSettings") && Um(),
    f,
    l = null;
  for (let u of d.toReversed()) {
    if (u === "projectSettings" && j) continue;
    if (ge(u)?.attributionProject === void 0) continue;
    if (kf.has(u)) {
      if (f === void 0)
        if (ye()) {
          let p = lr(),
            E = zCt();
          f = p !== null && mT(p) && (E === null || mT(E));
        } else f = ri();
      if (!f) continue;
    }
    l = u;
    break;
  }
  let S = l === null ? void 0 : ge(l)?.attributionProject;
  if (l !== null && typeof S === "string" && S.trim() !== "") {
    let u = O[l],
      p = e(S);
    if (p !== void 0) return { project: { taggedId: p, source: u }, written: S.trim(), ignored: n };
    n.push(u);
  }
  let _ = ge("policySettings")?.attributionProjectPolicy,
    A = typeof _ === "object" && _ !== null && "default" in _ ? _.default : void 0;
  if (typeof A === "string" && A.trim() !== "") {
    let u = e(A);
    if (u !== void 0)
      return { project: { taggedId: u, source: "admin_default" }, written: A.trim(), ignored: n };
    n.push("admin_default");
  }
  return { project: void 0, written: void 0, ignored: n };
}
function c2r(e) {
  let n = e.trim();
  if (D.test(n)) {
    let o = BigInt(`0x${n.replaceAll("-", "")}`),
      d = "";
    while (o > 0n) (d = P[Number(o % 58n)] + d), (o /= 58n);
    return `claude_proj_01${d.padStart(T, P[0])}`;
  }
  if (!Oxa.test(n)) return;
  let r = 0n;
  for (let o of n.slice(-T)) r = r * 58n + BigInt(P.indexOf(o));
  return r <= C ? n : void 0;
}
function kRn(e) {
  let { project: n, written: r, ignored: o, serverStated: d } = e;
  if (n === void 0) return;
  if (d) return { name: r ?? n.taggedId, origin: "set by the server for this session" };
  let [j] = o,
    f = j === void 0 ? "" : `; ignored the invalid ${eeo(j)}`;
  return { name: r ?? n.taggedId, origin: `${L4s(n.source)}${f}` };
}
function eeo(e) {
  switch (e) {
    case "harness":
      return "CLAUDE_CODE_ATTRIBUTION_PROJECT";
    case "admin_default":
      return "your organization's default Project";
    case "flag":
      return "attributionProject in --settings";
    default:
      return `attributionProject in ${L4s(e)}`;
  }
}
function L4s(e) {
  switch (e) {
    case "harness":
      return "CLAUDE_CODE_ATTRIBUTION_PROJECT";
    case "admin_default":
      return "your organization's default";
    case "user":
      return Ms(En("userSettings") ?? "~/.claude/settings.json");
    case "project":
      return ".claude/settings.json";
    case "local":
      return ".claude/settings.local.json";
    case "flag":
      return _u()?.attributionProject === void 0 ? "--settings" : "set with /project";
    case "managed":
      return "managed settings";
  }
}
var O = {
    userSettings: "user",
    projectSettings: "project",
    localSettings: "local",
    flagSettings: "flag",
    policySettings: "managed",
  },
  D = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
  P = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
  T = 22,
  C = (1n << 128n) - 1n,
  R = "not sent",
  I = "failed",
  g = new Ue(() => ({}));
function fZl(e) {
  if (g.peek(F())?.left) return !1;
  let n = typeof e === "string" ? c2r(e) : void 0;
  if (n === void 0) {
    if (e !== void 0) a("attribution_project", "not_a_project_id");
    return !1;
  }
  return ((g.of(F()).taggedId = n), !0);
}
function pZl() {
  g.drop(F());
}
function mZl() {
  let e = g.of(F());
  (e.taggedId = void 0), (e.left = !0);
}
var b = se({ last: void 0 }, (e) => {
  e.last = void 0;
});
export { NJt, rma, sma, ZZn, c2r, kRn, eeo, L4s, fZl, pZl, mZl };
