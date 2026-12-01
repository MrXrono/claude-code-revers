// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { K } from "/$bunfs/root/chunk-j1694q4f.js";
import { S } from "/$bunfs/root/chunk-jcvt2azr.js";
import { te } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { US } from "/$bunfs/root/chunk-16659z4r.js";
import { o, u } from "/$bunfs/root/chunk-43ad939j.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { wdt, XLn, xEt, PEt } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { vc } from "/$bunfs/root/chunk-b6qnje9k.js";
import { $r } from "/$bunfs/root/chunk-146dcaqz.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { Y } from "/$bunfs/root/chunk-t7bdwc06.js";
import { Eit } from "/$bunfs/root/chunk-51cgqxjk.js";
import { xx } from "/$bunfs/root/chunk-r6462df1.js";
import { Nl } from "/$bunfs/root/chunk-vwpy417g.js";
import { k } from "/$bunfs/root/chunk-grpz3ary.js";
var d = "https://claude.ai/code/artifact/",
  C4l = { read: null };
function JXn() {
  return K() && S("tengu_inked_lantern", !1) === !0;
}
function QXn() {
  if (!K()) return !1;
  let e = S("tengu_inked_lantern", null);
  return typeof e === "boolean" ? e : US();
}
function EBo(e, n) {
  if (!JXn() || !e.some((i) => mt(i, Nl))) return;
  let t = e.find((i) => i.mcpInfo?.docsConnector === !0 && i.mcpInfo.toolName === wdt);
  return (n.planDoc === void 0 ? t !== void 0 && xx(t) : y7t(n) === void 0)
    ? void 0
    : t?.mcpInfo?.serverName;
}
function y7t({ planDoc: e }) {
  return JXn() && e?.id !== void 0 ? { id: e.id, title: e.title } : void 0;
}
function R4l({ id: e }) {
  return `${d}${e}`;
}
function x4l(e) {
  let n = typeof e === "string" && e.startsWith(d) ? e.slice(d.length) : void 0;
  return n !== void 0 && $r.test(n) ? n : void 0;
}
function TBo({ id: e, title: n }) {
  return n === void 0 ? `the Claude Doc with the id ${e}` : `the Claude Doc "${n}"`;
}
function m(e) {
  return (
    typeof e === "string" &&
    e.trim() !== "" &&
    e.length <= 200 &&
    !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(e)
  );
}
function ABo(e, n, t) {
  let { container: r, ref: i, batch: l = [] } = n;
  if (
    e.mcpInfo?.docsConnector !== !0 ||
    t.agentId !== void 0 ||
    !JXn() ||
    !k(r) ||
    r.kind !== "project"
  )
    return !1;
  let a = Y(t);
  if (EBo(t.options.tools, a) === void 0) return !1;
  if (a.planDoc !== void 0) {
    let p = y7t(a);
    if (p === void 0 || !c(r, ["kind", "id"]) || r.id !== p.id) return !1;
    return e.mcpInfo.toolName === XLn
      ? c(n, ["container", "object", "payload", "verbose"]) && n.object === "utterance"
      : e.mcpInfo.toolName === xEt &&
          c(n, ["container", "ref", "payload", "engine", "verbose"]) &&
          k(i) &&
          c(i, ["object", "id"]) &&
          i.object === "node";
  }
  let { create: s } = r;
  return (
    e.mcpInfo.toolName === wdt &&
    c(n, ["container", "batch", "verbose"]) &&
    Array.isArray(l) &&
    l.length === 0 &&
    c(r, ["kind", "create"]) &&
    k(s) &&
    c(s, ["name", "doc"]) &&
    m(s.name) &&
    (s.doc === void 0 || (k(s.doc) && c(s.doc, ["markdown", "blocks"])))
  );
}
function c(e, n) {
  return Object.keys(e).every((t) => n.includes(t));
}
function uTn(e) {
  try {
    let n = new URL(e.url);
    return n.protocol === "https:" && vc(n.href) && n.pathname === PEt;
  } catch {
    return !1;
  }
}
function vsa(e) {
  let { request_id: n } = Eit(e);
  return n === void 0 ? {} : { "anthropic/requestId": n };
}
var g = new Set(["create", "update"]);
function P4l(e, n) {
  let t = e.mcpInfo;
  if (t === void 0 || t.scope !== "claudeai" || !g.has(t.toolName)) return !1;
  let r = n.find((i) => i.name === t.serverName);
  return (
    r !== void 0 &&
    r.config.scope === "claudeai" &&
    r.config.type === "claudeai-proxy" &&
    uTn(r.config)
  );
}
var y = 65536;
function Esa(e) {
  return e.length <= y && e.includes('"frame"');
}
function O4l(e) {
  for (let n of CBo(e)) {
    if (!Esa(n)) continue;
    let t = qe(
        n,
        `

`,
      ),
      r;
    try {
      r = te(t);
    } catch {
      continue;
    }
    let i = _(r);
    if (i !== null) return i;
  }
  return null;
}
var A = f(() => u({ frame: u({ slug: o().regex($r) }) }));
function _(e) {
  let n = A().safeParse(e);
  return n.success ? n.data.frame.slug : null;
}
function* CBo(e) {
  if (typeof e === "string") {
    yield e;
    return;
  }
  if (!Array.isArray(e)) return;
  for (let n of e)
    if (
      n !== null &&
      typeof n === "object" &&
      "type" in n &&
      n.type === "text" &&
      "text" in n &&
      typeof n.text === "string"
    )
      yield n.text;
}
export { C4l, JXn, QXn, EBo, y7t, R4l, x4l, TBo, ABo, uTn, vsa, P4l, Esa, O4l, CBo };
