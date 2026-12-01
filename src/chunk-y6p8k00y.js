// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { P } from "/$bunfs/root/chunk-09sg9z2y.js";
import { Ooe, a } from "/$bunfs/root/chunk-a897rq0n.js";
import { xh } from "/$bunfs/root/chunk-h4qcvbmg.js";
import { xGo } from "/$bunfs/root/chunk-2gz3wrwr.js";
import { Wke } from "/$bunfs/root/chunk-t7bdwc06.js";
import { tr } from "/$bunfs/root/chunk-w7t30t52.js";
import { xx } from "/$bunfs/root/chunk-r6462df1.js";
import { sd } from "/$bunfs/root/chunk-xt4h617p.js";
var m = ["user", "project", "local", "agent"];
function s(o, e) {
  let { mcpInfo: n } = o;
  if (n === void 0) return !1;
  let r = n.effectiveMaxPermission;
  if (r === void 0 ? xGo(n.serverId) === "blocked" : r === "blocked" && u(n)) return !0;
  let i = e?.();
  if (i === void 0) return !1;
  let { mcpServerPolicy: c } = i.alwaysDenyRules,
    p = { ...Wke(i.alwaysDenyRules), ...(f(n) && { mcpServerPolicy: c }) };
  return tr({ ...i, alwaysDenyRules: p }, o) !== null;
}
function u(o) {
  return o.cliOwned !== !0 && o.artifactsServer !== !0 && !l(o);
}
function l(o) {
  return o.pluginSource !== void 0 || m.includes(o.scope);
}
function f(o) {
  let e = o.serverProvenance === "connector" && (o.serverType === "http" || o.serverType === "sse");
  return (o.effectiveMaxPermission === void 0 || l(o)) && !e;
}
var fTn = (o, e, n) => (s(o, n) ? { ceiling: "deny" } : xx(o, e) ? { ceiling: "ask" } : {});
var SL = (o, e) => ({
  tool: xh(o.name),
  ceiling: fTn(o, void 0, e).ceiling,
  isCeilingUnread: void 0,
});
function _St(o) {
  return o.hook.type === "callback" && o.hook.internal === !0;
}
function Z4l(o, e) {
  if (sd()) {
    let n = o.filter(_St),
      r = o.length - n.length;
    if (r > 0)
      t(
        `Hooks: ${r} ${e} ${P(r, "hook")} from settings or plugins not run: claude mcp serve --transport http never runs them (intended)`,
        { level: "warn" },
      ),
        a(Ooe(e), "not_run_in_tool_server_daemon", { num_dropped: r });
    return n;
  }
  return o;
}
export { fTn, SL, _St, Z4l };
