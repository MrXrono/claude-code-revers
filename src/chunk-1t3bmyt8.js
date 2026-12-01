// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { b } from "/$bunfs/root/chunk-xjthbgqx.js";
import { LG } from "/$bunfs/root/chunk-62pqsh4y.js";
import { cua } from "/$bunfs/root/chunk-nb5tkh7r.js";
import { Son } from "/$bunfs/root/chunk-c06abttg.js";
import { U } from "/$bunfs/root/chunk-g9vxew3r.js";
import { AsyncLocalStorage as j } from "async_hooks";
var y = new j();
function yTl(n, d, i, t) {
  return n === void 0 ? y.exit(i) : y.run({ tool: d, toolUseId: n, meta: t }, i);
}
var E = new j();
function _Tl(n, d) {
  return E.run(n, d);
}
function R(n, d, i) {
  let { params: t } = Object(n);
  return Object.assign({}, n, {
    params: Object.assign({}, t, {
      _meta: Object.assign({}, Object(t)._meta, i, { "claudecode/toolUseId": d }),
    }),
  });
}
function STl(n) {
  let { method: d, params: i } = Object(n),
    t = Object(i)._meta?.["claudecode/toolUseId"];
  return d !== "tools/call" || typeof t !== "string" || LG(t) === t ? n : R(n, LG(t));
}
function wTl(n, d, i) {
  let t = { started: 0, ranNothing: [] },
    c = n.send.bind(n);
  return (
    (n.send = (s, f) => {
      if (typeof s !== "object" || s === null || !("method" in s) || s.method !== "tools/call")
        return c(s, f);
      let _ = ++t.started,
        o = "params" in s ? s.params : void 0,
        u = typeof o === "object" && o !== null && "_meta" in o ? o._meta : void 0,
        l =
          typeof u === "object" && u !== null && "claudecode/toolUseId" in u
            ? u["claudecode/toolUseId"]
            : void 0,
        p = l === void 0 ? y.getStore() : void 0,
        r =
          typeof l === "string"
            ? LG(l)
            : p !== void 0 &&
                typeof o === "object" &&
                o !== null &&
                "name" in o &&
                o.name === p.tool
              ? LG(p.toolUseId)
              : void 0,
        g =
          typeof l === "string"
            ? [...i].filter((e) => e.toolUseId !== void 0 && LG(e.toolUseId) === r)
            : [],
        m =
          typeof o === "object" && o !== null && "inputResponses" in o ? o.inputResponses : void 0,
        T =
          typeof m === "object" && m !== null
            ? Object.values(m).map((e) =>
                typeof e === "object" && e !== null && "action" in e ? e.action : void 0,
              )
            : [];
      for (let e of g) {
        if (((e.toolUseId = r), e.ownSends !== void 0)) e.ownSends.started++;
        e.sentDecline =
          g.length !== 1
            ? void 0
            : T.includes("decline") || (!T.includes("accept") && e.sentDecline);
      }
      let a = g.length === 1 ? g[0]?.ownSends : void 0,
        C = r === void 0 || r === l ? s : R(s, r, p?.meta),
        S = E.getStore(),
        O =
          S?.sends === t && typeof o === "object" && o !== null && "name" in o && o.name === S.tool
            ? S.failed
            : void 0,
        { requestSignal: h } = Object(f),
        I =
          O === void 0
            ? f
            : Object.assign({}, f, {
                requestSignal: h instanceof AbortSignal ? AbortSignal.any([h, O]) : O,
              });
      return c(C, I).catch((e) => {
        if (Son.has(b(e) ?? "") || (e instanceof Error && d(e) && !cua(o))) {
          if ((t.ranNothing.push(_), a !== void 0)) a.ranNothing++;
        } else if (a !== void 0) a.failed = (a.failed ?? 0) + 1;
        throw e;
      });
    }),
    t
  );
}
function bTl(n, d, i) {
  if (i !== void 0 && i.started > 0) return i.ranNothing === i.started;
  if (n === void 0 || d === void 0) return !1;
  let t = n.started - d;
  return t > 0 && U(n.ranNothing, (c) => c > d) === t;
}
export { yTl, _Tl, STl, wTl, bTl };
