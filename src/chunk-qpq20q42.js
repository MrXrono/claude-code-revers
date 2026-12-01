// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ke, Otr, jn } from "/$bunfs/root/chunk-j1694q4f.js";
import { ie } from "/$bunfs/root/chunk-km97xqf9.js";
import { Rt, WZs, Vt } from "/$bunfs/root/chunk-jcvt2azr.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { fe } from "/$bunfs/root/chunk-wzbbvanm.js";
import { jr } from "/$bunfs/root/chunk-fec5znh0.js";
import { Ms } from "/$bunfs/root/chunk-h74qjyr6.js";
import { xt } from "/$bunfs/root/chunk-xs6bnakv.js";
import { iI, ve } from "/$bunfs/root/chunk-b6qnje9k.js";
import { Ot, aW, Ei } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Jla } from "/$bunfs/root/chunk-0bp1fm5g.js";
import { Qye, Oes } from "/$bunfs/root/chunk-wh1zmpmx.js";
function RSi(i) {
  if (i >= 70) return "horizontal";
  return "compact";
}
function qRt(i, r) {
  if (ie(i) <= r) return i;
  let t = "/",
    n = "\u2026",
    e = 1,
    o = 1,
    a = i.split(t),
    l = a[0] || "",
    c = a.at(-1) || "",
    m = ie(l),
    d = ie(c);
  if (a.length === 1) return Ot(i, r);
  if (l === "" && e + o + d >= r) return `${t}${Ot(c, Math.max(1, r - o))}`;
  if (l !== "" && e * 2 + o + d >= r) return `${n}${t}${Ot(c, Math.max(1, r - e - o))}`;
  if (a.length === 2) {
    let u = r - e - o - d;
    return `${aW(l, u)}${n}${t}${c}`;
  }
  let p = r - m - d - e - 2 * o;
  if (p <= 0) {
    let u = Math.max(0, r - d - e - 2 * o);
    return `${aW(l, u)}${t}${n}${t}${c}`;
  }
  let g = [];
  for (let u = a.length - 2; u > 0; u--) {
    let f = a[u];
    if (f && ie(f) + o <= p) g.unshift(f), (p -= ie(f) + o);
    else break;
  }
  if (g.length === 0) return `${l}${t}${n}${t}${c}`;
  return `${l}${t}${n}${t}${g.join(t)}${t}${c}`;
}
function _2t() {
  let i =
      s.DEMO_VERSION ??
      `${{ ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues", PACKAGE_URL: "@anthropic-ai/claude-code", README_URL: "https://code.claude.com/docs/en/overview", VERSION: "2.1.333", FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues", BUILD_TIME: "2026-11-30T17:08:29Z", GIT_SHA: "33658db2733e999325ea930e35305517bd435b9f", HOOKS_WORKER_URL: "/$bunfs/root/src/plugins/functionHooks/hooks-worker/hooks-worker.js", DD_SOURCEMAP_GROUP: "default" }.VERSION}${Qye()}${jn() ? ` (${Oes})` : ""}`,
    r = Otr(),
    t = s.DEMO_VERSION
      ? "/code/claude"
      : jn() && (Vt("tengu_violin_wood", !1) || Vt(Jla, !1))
        ? Ms(ke())
        : jr(fe()),
    n = s.CLAUDE_CODE_HIDE_CWD ? "" : r ? `${t} in ${r.replace(/^https?:\/\//, "")}` : t,
    e = ve(),
    o = e !== "firstParty" ? iI[e] : Rt() ? WZs() : "API Usage Billing",
    a = xt().agent;
  return { version: i, cwd: n, billingType: o, agentName: a };
}
function xSi(i, r, t, n) {
  if (ie(n) + 3 + ie(r) > t)
    return { shouldSplit: !0, truncatedModel: Ei(i, t), truncatedBilling: Ei(r, t) };
  return {
    shouldSplit: !1,
    truncatedModel: Ei(i, Math.max(t - ie(r) - 3, 10)),
    truncatedBilling: r,
  };
}
export { RSi, qRt, _2t, xSi };
