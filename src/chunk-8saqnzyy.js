// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { ne } from "/$bunfs/root/chunk-09sg9z2y.js";
import { rf } from "/$bunfs/root/chunk-8tzrs4fz.js";
import { Lm, xv, _nn, KFe, BYo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { td } from "/$bunfs/root/chunk-4c2bzs43.js";
import { xd, X$ } from "/$bunfs/root/chunk-jw4k3cmf.js";
import { GLn, _bd, bbd } from "/$bunfs/root/chunk-pxm1nak9.js";
import { Zga, g2o } from "/$bunfs/root/chunk-2gj2hwj5.js";
import { hf } from "/$bunfs/root/chunk-px5mn7p7.js";
import { dpo } from "/$bunfs/root/chunk-2qvzymv8.js";
var a = "claudecode/detachedFromTurn";
function v5l(n, e) {
  let { method: t, params: r } = Object(e),
    i = Object(r)._meta;
  return t !== "tools/call" || !n.startsWith(dpo) || i?.[a] === !1
    ? e
    : Object.assign({}, e, {
        params: Object.assign({}, r, { _meta: Object.assign({}, i, { [a]: !0 }) }),
      });
}
var c = "claudecode/agentId",
  p = "claudecode/agentType",
  u = "claudecode/isObserver",
  f = 128,
  m = 64,
  C = "subagent";
function mj(n) {
  let { name: e, config: t } = n;
  if (e !== td) return !1;
  return xd(t) || (t.scope === "dynamic" && "url" in t && typeof t.url === "string" && GLn(t.url));
}
function xJn(n) {
  let { config: e } = n;
  return mj(n) || (e.scope === "dynamic" && "url" in e && typeof e.url === "string" && _bd(e.url));
}
function Kia(n) {
  let { name: e, config: t } = n;
  return (
    e === X$ &&
    t.type === "http" &&
    Zga(e, t.url) !== void 0 &&
    g2o(e, t.url) !== void 0 &&
    BYo(new URL(t.url)) &&
    !xJn(n)
  );
}
function Via(n, e) {
  if (n.config.type === "sdk" && n.name.startsWith(dpo))
    return {
      [a]: e.innerCall === !0 || e.underInnerCall === !0 || e.hookCaller !== void 0 || _nn(e),
    };
  let t = xv(e.agentId, e.agentContext);
  if (t === void 0) return {};
  if (!(mj(n) || Kia(n))) {
    if (xJn(n)) return { [c]: C, ...(d(t, e) && { [u]: !0 }) };
    if (n.config.scope === "dynamic" && n.config.type === "http" && bbd(n.config.url))
      return d(t, e) ? { [u]: !0 } : {};
    return KFe(n) ? { [c]: t } : {};
  }
  let r = ne(rf(e.agentType ?? ""), f);
  return { [c]: t, ...(r !== "" && { [p]: r }), ...(d(t, e) && { [u]: !0 }) };
}
function d(n, { agentContext: e, taskRegistry: t }) {
  let r = [n],
    i = new Set();
  for (let o = r.pop(); o !== void 0; o = r.pop()) {
    if (i.has(o)) continue;
    if (i.size >= m) return !0;
    i.add(o);
    let s = t.get(o);
    if (s !== void 0 && hf(s)) return !0;
    if (s !== void 0 && "parentAgentId" in s && typeof s.parentAgentId === "string")
      r.push(s.parentAgentId);
    if (!Lm(e)) {
      let g = o === e.agentId ? e.parentAgentId : o === n ? e.agentId : void 0;
      if (g !== void 0) r.push(g);
    }
  }
  return !1;
}
export { v5l, mj, xJn, Kia, Via };
