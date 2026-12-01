// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { s } from "/$bunfs/root/chunk-0y35wvft.js";
import { Ru } from "/$bunfs/root/chunk-16659z4r.js";
import { Tn, lu } from "/$bunfs/root/chunk-2an4mg8z.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { m$e, Gx, loe } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { vNn, nd, tX } from "/$bunfs/root/chunk-km97xqf9.js";
function iH(e) {
  return e !== void 0 && vNn(e.type) && e.scope !== "project" && e.relayed !== !0 && !nd(e);
}
var o6o = "anthropic/claudeAiConnector";
function r6o({ config: e, name: r }) {
  return (e.type === "sdk" ? e.connectorId : void 0) ?? r;
}
function ITa({ config: e, capabilities: r }) {
  let n = r?.experimental?.[o6o];
  return e.type === "sdk" &&
    iH(e) &&
    !K() &&
    !s.CLAUDE_CODE_REMOTE &&
    !s.CLAUDE_CODE_ENVIRONMENT_KIND &&
    Ru() &&
    typeof n === "object" &&
    n !== null
    ? n
    : void 0;
}
function d(e, r) {
  return (
    e.protocol === "https:" &&
    e.username === "" &&
    e.password === "" &&
    vc(e.href) &&
    e.pathname === r
  );
}
function nve(e, { path: r, serverId: n }) {
  try {
    if (s.CLAUDE_CODE_ENVIRONMENT_KIND === "byoc") return !1;
    let t = e.config,
      o = m$e(t);
    if (o !== void 0) {
      let a = o === Gx && Tn();
      if (
        o !== n ||
        t.type !== "http" ||
        K() ||
        (!a && (s.CLAUDE_CODE_REMOTE || (s.CLAUDE_CODE_ENVIRONMENT_KIND && !lu())))
      )
        return !1;
      let p = new URL(t.url);
      return p.search === "" && d(p, r);
    }
    if (t.type === "claudeai-proxy") {
      if (!tX(t)) return !1;
      return d(new URL(t.url), r);
    }
    if (t.type === "sdk") return Bge(e)?.serverId === n;
    let i = s.CLAUDE_CODE_ENVIRONMENT_KIND;
    return (
      s.CLAUDE_CODE_REMOTE === !0 &&
      (!i || i === "anthropic_cloud") &&
      t.type === "http" &&
      t.scope === "dynamic" &&
      !nd(t) &&
      loe(t) === n
    );
  } catch {
    return !1;
  }
}
function Bge(e) {
  try {
    let r = ITa(e),
      n = r6o(e);
    return r?.serverId === n ? { ...r, serverId: n } : void 0;
  } catch {
    return;
  }
}
export { iH, o6o, r6o, ITa, nve, Bge };
