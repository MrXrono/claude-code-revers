// @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.333
import { o, ce, u } from "/$bunfs/root/chunk-43ad939j.js";
import { a } from "/$bunfs/root/chunk-a897rq0n.js";
import { f } from "/$bunfs/root/chunk-rp9hb2e8.js";
import { K9s, Uqo, iOn, akt } from "/$bunfs/root/chunk-razd1qav.js";
import { t } from "/$bunfs/root/chunk-j2pvqqjj.js";
import { LS } from "/$bunfs/root/chunk-38tv0nzg.js";
import { Oe, tt } from "/$bunfs/root/chunk-d7jxdbsq.js";
var c = "anthropic/toolHostInterface";
function err() {
  return Dho();
}
function Dho() {
  let { version: e } = Uqo;
  return { version: e, min_version: K9s(LS.CLAUDE_CODE_MCP_SERVE_INTERFACE_MIN_VERSION, e) };
}
function p1d() {
  let e = err(),
    n = LS.CLAUDE_CODE_MCP_SERVE_INTERFACE_MIN_VERSION;
  if (n !== void 0 && e?.min_version !== n)
    a("mcp_serve_tool_output", "launch_min_version_ignored", {
      launch_min_version: n,
      ...(e && {
        daemon_interface_version: e.version,
        daemon_interface_min_version: e.min_version,
      }),
    });
  return { experimental: e === void 0 ? {} : { [c]: e } };
}
var l = 100;
function m1d(e, n) {
  let s = Oe(n) ? n[c] : void 0;
  if (s === void 0) return;
  let r = err();
  if (r === void 0) return;
  let i = typeof s === "string" && s.length <= l ? iOn(tt(s, !1)) : void 0,
    d =
      i === void 0
        ? "unreadable"
        : { peer_too_old: "session_too_old", self_too_old: "daemon_too_old", agreed: void 0 }[
            akt(r, i).kind
          ];
  if (d === void 0) return;
  let _ = `${e} was not run: ${i === void 0 ? "this server could not read the version of the interface that its caller stated with the call" : d === "session_too_old" ? `this session speaks version ${i.version} of the interface to this server, which works with version ${r.min_version} or later` : `this session works with version ${i.min_version} or later of the interface to this server, which speaks version ${r.version}`}. Retrying won't help: tell the user.`;
  return (
    t(`MCP server: ${_}`, { level: "warn" }),
    a("mcp_serve_tool_output", `caller_interface_${d}`, {
      daemon_interface_min_version: r.min_version,
    }),
    { isError: !0, content: [{ type: "text", text: _ }], _meta: { [c]: { refused: d, range: r } } }
  );
}
var A = f(() => u({ refused: o(), range: ce().optional() }));
export { err, Dho, p1d, m1d };
