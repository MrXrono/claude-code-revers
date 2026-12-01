// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { Ze, H } from "/$bunfs/root/chunk-xjthbgqx.js";
import { c, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { qe } from "/$bunfs/root/chunk-09sg9z2y.js";
import { i } from "/$bunfs/root/chunk-hn14mg5e.js";
import { vo } from "/$bunfs/root/chunk-jcvt2azr.js";
import { yI, Xf } from "/$bunfs/root/chunk-16659z4r.js";
import { Wy, EC, HT, mx, T$s } from "/$bunfs/root/chunk-80fdvzwc.js";
import { mt } from "/$bunfs/root/chunk-n8pccja5.js";
import { g_ } from "/$bunfs/root/chunk-h3xamas4.js";
import { vs, ia, Rc, tr, Gi, Eu } from "/$bunfs/root/chunk-w7t30t52.js";
import { jk } from "/$bunfs/root/chunk-tsb49zfq.js";
import { _xs, DAr, wxs } from "/$bunfs/root/chunk-sdxsy96r.js";
import { SL } from "/$bunfs/root/chunk-y6p8k00y.js";
import { Pb, jq, X0e } from "/$bunfs/root/chunk-va6jkwmn.js";
import { Ee } from "/$bunfs/root/chunk-zm5xdeg3.js";
import { xe } from "/$bunfs/root/chunk-r55fmbq0.js";
var _ = 0.16666666666666666,
  k = 200000,
  g = 0.4;
function fcl(o) {
  let e = (t) => o.some((r) => mt(r, t));
  if (!e(xe) || !e(Ee)) return;
  if (!yI()) return;
  let n = e(vo) ? vo : "`grep`";
  return `local_file is for reading only: read the parts you need with ${xe}'s offset and limit, or search it with ${n}. Edits to it never reach the project, and project_write rejects it as local_path. To change the document or make a file from it, run \`cat /path/of/local_file > new-name\` in the working directory, where new-name is a name that no file there has, and work on that file. To save a change, call project_write with the document's path and that file as local_path. If the document is an upload such as a PDF, that saves a new text document and leaves the upload as it is.`;
}
function pcl({ facts: o, configuredWindow: e, messages: n, room: t }) {
  if (!Xf()) return;
  let r = EC(o, e);
  if (!(r > 0)) return;
  if (r > k) {
    if (t === void 0) return;
    let s = o.longContextWindowWithoutOptIn > 0 ? r : Math.min(r, t.threshold);
    return {
      maxTokens: Math.max(0, Math.floor(s * g) - t.claimed()),
      bytesPerToken: o.bytesPerToken,
      claim: t.claim,
    };
  }
  if (!T$s(n)) return;
  return { maxTokens: Math.round(r * _), bytesPerToken: o.bytesPerToken };
}
function mcl(o, e) {
  try {
    let { tools: n } = e.options;
    if (n === void 0 || n.some((h) => mt(h, g_))) return o;
    if (o.attachedProject === DAr(!0))
      return (c("projects_context_block_without_tool"), { ...o, attachedProject: DAr(!1) });
    let t = o.attachedProject === void 0 ? void 0 : _xs.peek(e.session)?.get(o.attachedProject);
    if (t === void 0) {
      if (o.attachedProject) a("projects_context_block_without_tool", "not_rebuilt");
      return o;
    }
    let [r, s, l, , f] = t,
      p = wxs(r, s, l, !1, f);
    return (c("projects_context_block_without_tool"), { ...o, attachedProject: p });
  } catch (n) {
    return (i(Ze(H(n), "project block could not be rebuilt")), o);
  }
}
function u(o) {
  return [o.toolAliases, o.permissions().toolAliases];
}
function IVt(o) {
  let e = u(o).flatMap((t) => Object.entries(t ?? {})),
    n = e.flatMap(([t, r]) => [...(r === g_ ? [t] : []), ...(t === g_ ? [r] : [])]);
  return [g_, ...n, ...e.flatMap(([t, r]) => (n.includes(r) ? [t] : []))];
}
function T(o) {
  let e = o.permissions(),
    n = IVt(o);
  return [...vs(e), ...ia(e)].some(
    (t) =>
      qe(t.ruleValue.ruleContent ?? "", ":").trim() === "path" &&
      n.some((r) => Rc(e, { name: r }, t)),
  );
}
function m(o, e, n) {
  return u(n).some((t) =>
    HT({
      hookEvent: o,
      toolName: g_,
      toolInput: e,
      tools: n.tools,
      toolAliases: t,
      sessionHooks: n.sessionHooksRegistry,
      sessionId: Wy(n, o, n.session.id),
    }),
  );
}
function d(o, e) {
  if (
    IVt(e).some(
      (t, r, s) => jq(t) || X0e(s.length > 1 ? { tool: t } : SL({ name: t }), Pb("tool.check")),
    ) ||
    jk("PostToolBatch") ||
    mx("PostToolBatch", e.sessionHooksRegistry, Wy(e, "PostToolBatch", e.session.id)) ||
    m("PostToolUse", o, e)
  )
    return "hook";
  let n = T(e);
  if (m("PreToolUse", o, e)) return n || IVt(e).length > 1 ? "hook" : "pre_tool_use_hook";
  return n ? "path_rule" : void 0;
}
function hcl(o, e) {
  let n = d(o, e);
  return n === "pre_tool_use_hook" ? "hook" : n;
}
function kpn(o, e, n) {
  let t = o.find((l) => mt(l, g_));
  if (t === void 0) return "tool_not_offered";
  let r = { method: "project_read" };
  if (
    tr(e, t) !== null ||
    Gi(e, t) !== null ||
    Eu(e, t, r, "deny") !== null ||
    Eu(e, t, r, "ask") !== null
  )
    return "read_refused_by_rule";
  let s = d(r, n());
  if (s === "path_rule") return "read_refused_by_rule";
  return s === "hook" ? "read_refused_by_hook" : s;
}
export { fcl, pcl, mcl, IVt, hcl, kpn };
