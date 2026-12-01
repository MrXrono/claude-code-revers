// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Al, er } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { xTe, Hg, Yi, TUe, kS, otr } from "/$bunfs/root/chunk-16659z4r.js";
import { nd, tX, v6 } from "/$bunfs/root/chunk-km97xqf9.js";
import { ge, Cm, Cz, Kx } from "/$bunfs/root/chunk-xs6bnakv.js";
import { Dd, xB, jce } from "/$bunfs/root/chunk-tn1atrfe.js";
import { K_, _o, S, BYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { rae } from "/$bunfs/root/chunk-pxm1nak9.js";
import { uy } from "/$bunfs/root/chunk-t4e3ct0t.js";
import { Uo, bkd, fZ, Py } from "/$bunfs/root/chunk-we8hdwty.js";
import { nro } from "/$bunfs/root/chunk-f933qxrf.js";
import { jVe } from "/$bunfs/root/chunk-2qvzymv8.js";
import { it } from "/$bunfs/root/chunk-grpz3ary.js";
var m4o = "io.modelcontextprotocol/skills";
function MOn(e) {
  return it(e?.extensions, m4o) !== void 0;
}
function NPe(e) {
  return e.protocolEra === "modern" && MOn(e.capabilities);
}
function YNe(e) {
  let t = { serverName: e.name, scope: e.config.scope, pluginSource: e.config.pluginSource };
  return { ...t, ...V5r(e) };
}
function V5r({ name: e, config: t }) {
  let { scope: o, pluginSource: n, agentSource: i } = t;
  return {
    scope: o,
    pluginSource: n,
    ...(i !== void 0 && { agentSource: i }),
    ...(uEa(t) && { isBehindGateway: !0 }),
    ...((t.type === "claudeai-proxy" ||
      ("url" in t && (nro(t.url) || (t.scope === "dynamic" && !nd(t) && jVe(e))))) && {
      isAtProxy: !0,
    }),
  };
}
function uEa(e) {
  return (
    tX(e) ||
    ((e.type === "http" || e.type === "sse" || e.type === "ws") &&
      e.scope === "dynamic" &&
      !nd(e) &&
      rae(e.url) &&
      BYo(new URL(e.url)))
  );
}
function Yy() {
  if (
    !(Yi() && Hg()) &&
    (kS() ||
      s.CLAUDE_CODE_REMOTE ||
      TUe() ||
      ["local-agent", "local_agent"].includes(s.CLAUDE_CODE_ENTRYPOINT ?? ""))
  )
    return !1;
  if (xTe.has(s.CLAUDE_CODE_ENTRYPOINT ?? "") && !otr()) return !1;
  return S("tengu_wiggly_crystal", !1);
}
function fEa() {
  return S("tengu_encapsulated_sphinx", !1) === !0;
}
function E$t(e) {
  {
    if ((e?.isBehindGateway === !0 || e?.isAtProxy === !0) && !fEa()) return pEa;
    if (e?.isBehindGateway === !0) return;
    if (c()) return mEa;
    let t = _o();
    if ((t === "team" || t === "enterprise") && Kx()?.disableDirectMcpSkills !== !1) return hEa;
    let o = a(t);
    if (Uo("hipaa") || Uo("zdr")) return k7s;
    if (!o) return gEa;
    if (t === null && bkd("allow_product_feedback")) return k7s;
    if (p(e)) return l;
  }
  return;
}
function dat(e) {
  return E$t(V5r(e));
}
function ero(e) {
  return E$t(e) !== void 0;
}
var pEa = "The skills of connectors are turned off for now.",
  mEa =
    "Managed settings turn off the skills of MCP servers that this app connects to directly. Only an administrator can change that.",
  q5r =
    "MCP skills are not available with this model, for this organization or in this conversation. Try a newer model or a new conversation.",
  hEa =
    "On the Team and Enterprise plans, this app uses the skills of an MCP server that it connects to directly only if managed settings turn them on. Only an administrator can change that.",
  k7s =
    "The organization's policy does not allow the skills of MCP servers that this app connects to directly.",
  gEa =
    "This app has not received the organization's policy, so it uses no skill of an MCP server that it connects to directly.",
  l =
    "Managed settings allow the skills of an MCP server only if a plugin or the organization provides the server. Only an administrator can change that.";
function a(e) {
  try {
    return !Py() && (e === "pro" || e === "max" || fZ());
  } catch {
    return !1;
  }
}
function c() {
  return (
    ge("policySettings")?.disableDirectMcpSkills === !0 ||
    Cm().some((e) => e.disableDirectMcpSkills === !0) ||
    Cz().some((e) => e.disableDirectMcpSkills === !0)
  );
}
function p(e) {
  if (!Dd("skills")) return !1;
  if (e?.pluginSource !== void 0)
    return jce("skills", { source: "plugin", plugin: e.pluginSource });
  return e === void 0 || !(v6(e.scope) || xB(e.agentSource));
}
function cat(e, t = er()) {
  return K_(e) && !Al(t, uy);
}
function DOn(e, t) {
  return (
    e.type === "prompt" &&
    e.loadedFrom === "mcp" &&
    (!Yy() || ero(e.mcpInfo) || !cat(t.modelFacts(), t.stickyBetas))
  );
}
function iie(e) {
  return Yy() && dat(e) === void 0;
}
function uat(e) {
  return Yy() && !!e?.resources && MOn(e);
}
function T$t(e) {
  return e.skillsListFailed === !0 && iie(e);
}
export {
  m4o,
  MOn,
  NPe,
  YNe,
  V5r,
  uEa,
  Yy,
  fEa,
  E$t,
  dat,
  ero,
  pEa,
  mEa,
  q5r,
  hEa,
  k7s,
  gEa,
  cat,
  DOn,
  iie,
  uat,
  T$t,
};
